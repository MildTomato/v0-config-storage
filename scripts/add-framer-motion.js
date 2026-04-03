import { execSync } from "child_process"

console.log("Installing framer-motion...")
execSync("pnpm add framer-motion@11.12.0", { stdio: "inherit", cwd: "/vercel/share/v0-project" })
console.log("Done!")
