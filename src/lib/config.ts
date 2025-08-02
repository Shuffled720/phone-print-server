import path from "path";
import fs from "fs";

export const UPLOAD_DIR = path.join(process.cwd(), "uploads");

export const ALLOWED_TYPES = [".pdf", ".jpg", ".jpeg", ".png"];

// Ensure directory exists
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}
