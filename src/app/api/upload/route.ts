import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import os from "os";
import { spawn } from "child_process";

// Ensure uploads dir exists
const ensureUploadsDir = async () => {
  const uploadsPath = path.join(process.cwd(), "public/uploads");
  await mkdir(uploadsPath, { recursive: true });
  return uploadsPath;
};

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const file = formData.get("file") as File;
  const copies = formData.get("copies")?.toString() || "1";
  const sides = formData.get("sides")?.toString() || "one-sided";
  const pageRange = formData.get("pageRange")?.toString();

  if (!file)
    return NextResponse.json({ error: "No file uploaded" }, { status: 400 });

  const buffer = Buffer.from(await file.arrayBuffer());
  const uploadsPath = await ensureUploadsDir();
  const filename = `${Date.now()}-${file.name}`;
  const filepath = path.join(uploadsPath, filename);

  await writeFile(filepath, buffer);

  try {
    await printFile(filepath, copies, sides, pageRange);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: "Print failed", detail: String(error) },
      { status: 500 }
    );
  }
}

function printFile(
  filepath: string,
  copies: string,
  sides: string,
  pageRange?: string
): Promise<void> {
  return new Promise((resolve, reject) => {
    const platform = os.platform();

    const args: string[] = ["-n", copies, "-o", `sides=${sides}`];
    if (pageRange?.trim()) {
      args.push("-o", `page-ranges=${pageRange}`);
    }
    args.push(filepath);

    if (platform === "win32") {
      // 🟡 Not fully supported: Windows doesn't support `lp` like this.
      // Requires a separate implementation using `powershell.exe` and page range parsing.
      reject("Page range and sides options not supported on Windows via lp");
    } else {
      const lp = spawn("lp", args);
      lp.on("close", (code) => {
        code === 0 ? resolve() : reject(`lp exited with code ${code}`);
      });
      lp.on("error", reject);
    }
  });
}
