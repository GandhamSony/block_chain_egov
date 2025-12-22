
#!/usr/bin/env node

/**
 * Blockchain eGov Application Launcher
 * Run with: node run.js
 */

import { spawn, exec } from "child_process";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectDir = __dirname;

const npmCmd = "npm"; // use npm directly

async function main() {
  try {
    // Check if node_modules exists
    const nodeModulesPath = path.join(projectDir, "node_modules");
    if (!fs.existsSync(nodeModulesPath)) {
      console.log("📦 Installing dependencies...\n");
      await new Promise((resolve, reject) => {
        const installProc = spawn(npmCmd, ["install"], {
          cwd: projectDir,
          stdio: "inherit",
          shell: true,
        });
        installProc.on("close", (code) => {
          if (code === 0) resolve();
          else reject(new Error(`npm install failed with code ${code}`));
        });
      });
    }

    console.log("🚀 Starting development server...\n");

    // Start the dev server
    const devProc = spawn(npmCmd, ["run", "dev"], {
      cwd: projectDir,
      shell: true,
      env: {
        ...process.env,
        PATH: "C:\\Users\\gandh\\OneDrive\\Desktop\\node-v18.18.0-win-x64;" + process.env.PATH,
      },
    });

    // ✅ Open browser immediately (default to common dev port like 5173)
    const defaultPort = 5173; // adjust if your framework uses another port
    console.log(`\n✅ Opening browser at http://localhost:${defaultPort}...\n`);
    exec(`start http://localhost:${defaultPort}`, (error) => {
      if (error) {
        console.log(`⚠️ Please visit: http://localhost:${defaultPort}\n`);
      }
    });

    // Pipe output
    devProc.stdout.on("data", (data) => {
      process.stdout.write(data.toString());
    });

    devProc.stderr.on("data", (data) => {
      process.stderr.write(data.toString());
    });

  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
}

main();
