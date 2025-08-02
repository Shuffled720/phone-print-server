import { exec } from "child_process";
import os from "os";
import path from "path";

export async function printFile(
  filePath: string,
  ext: string,
  printer: string = ""
) {
  return new Promise<void>((resolve, reject) => {
    let command = "";

    const fileName = path.basename(filePath);

    if (os.platform() === "win32") {
      // Windows
      const quotedPath = `"${filePath}"`;
      if (printer) {
        command = `powershell -Command Start-Process -FilePath ${quotedPath} -Verb PrintTo -ArgumentList "${printer}"`;
      } else {
        command = `powershell -Command Start-Process -FilePath ${quotedPath} -Verb Print`;
      }
    } else {
      // macOS / Linux
      if (printer) {
        command = `lp -d "${printer}" "${filePath}"`;
      } else {
        command = `lp "${filePath}"`;
      }
    }

    console.log("Running print command:", command);

    exec(command, (error, stdout, stderr) => {
      if (error) {
        console.error("Print error:", stderr);
        reject(error);
      } else {
        console.log("Printed successfully:", stdout);
        resolve();
      }
    });
  });
}
