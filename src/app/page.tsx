"use client";
import { useState } from "react";
import { Upload, FileText, Copy, Printer, Check, X } from "lucide-react";

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [copies, setCopies] = useState("1");
  const [sides, setSides] = useState("one-sided");
  const [pageRange, setPageRange] = useState("");
  const [uploading, setUploading] = useState(false);
  const [msg, setMsg] = useState("");

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    const form = new FormData();
    form.append("file", file);
    form.append("copies", copies);
    form.append("sides", sides);
    form.append("pageRange", pageRange);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: form,
    });

    const result = await res.json();
    setMsg(result.success ? "✅ Printed!" : "❌ Failed: " + result.error);
    setUploading(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-3 sm:p-6">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-xl p-4 sm:p-8">
          <div className="text-center mb-6 sm:mb-8">
            <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-blue-100 rounded-full mb-3 sm:mb-4">
              <Printer className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              Print Document
            </h1>
            <p className="text-sm sm:text-base text-gray-600">
              Upload your file and configure print settings
            </p>
          </div>

          <div className="space-y-4 sm:space-y-6">
            {/* File Upload */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 sm:mb-3">
                <FileText className="inline w-4 h-4 mr-2" />
                Select File
              </label>
              <div className="relative">
                <input
                  type="file"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 sm:p-6 text-center hover:border-blue-400 hover:bg-blue-50 transition-colors">
                  <Upload className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm sm:text-base text-gray-600">
                    {file ? (
                      <span className="text-blue-600 font-medium break-all">
                        {file.name}
                      </span>
                    ) : (
                      <>Tap to select or drag file</>
                    )}
                  </p>
                  <p className="text-xs sm:text-sm text-gray-400 mt-1">
                    PDF, DOC, DOCX, TXT
                  </p>
                </div>
              </div>
            </div>

            {/* Print Settings Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {/* Number of Copies */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2 sm:mb-3">
                  <Copy className="inline w-4 h-4 mr-2" />
                  Copies
                </label>
                <input
                  type="number"
                  placeholder="1"
                  value={copies}
                  onChange={(e) => setCopies(e.target.value)}
                  className="w-full px-3 py-3 sm:px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-base"
                  min="1"
                />
              </div>

              {/* Print Sides */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2 sm:mb-3">
                  Print Sides
                </label>
                <select
                  value={sides}
                  onChange={(e) => setSides(e.target.value)}
                  className="w-full px-3 py-3 sm:px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all appearance-none bg-white text-base"
                >
                  <option value="one-sided">One-Sided</option>
                  <option value="two-sided-long-edge">Two-Sided (Long)</option>
                  <option value="two-sided-short-edge">
                    Two-Sided (Short)
                  </option>
                </select>
              </div>
            </div>

            {/* Page Range */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 sm:mb-3">
                Page Range (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g., 1-3,5,8-10"
                value={pageRange}
                onChange={(e) => setPageRange(e.target.value)}
                className="w-full px-3 py-3 sm:px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-base"
              />
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                Leave empty to print all pages
              </p>
            </div>

            {/* Upload Button */}
            <button
              onClick={handleUpload}
              disabled={!file || uploading}
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-200 disabled:cursor-not-allowed shadow-lg text-base"
            >
              {uploading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                  Uploading & Printing...
                </div>
              ) : (
                <div className="flex items-center justify-center">
                  <Printer className="w-5 h-5 mr-2" />
                  Upload & Print
                </div>
              )}
            </button>

            {/* Status Message */}
            {msg && (
              <div
                className={`p-3 sm:p-4 rounded-lg flex items-start ${
                  msg.includes("✅")
                    ? "bg-green-50 text-green-800 border border-green-200"
                    : "bg-red-50 text-red-800 border border-red-200"
                }`}
              >
                {msg.includes("✅") ? (
                  <Check className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5" />
                ) : (
                  <X className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5" />
                )}
                <span className="font-medium text-sm sm:text-base">{msg}</span>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-6 sm:mt-8 text-gray-500 text-xs sm:text-sm">
          <p>Supported formats: PDF, DOC, DOCX, TXT</p>
        </div>
      </div>
    </main>
  );
}
