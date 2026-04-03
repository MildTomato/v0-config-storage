import { execSync } from "child_process"

execSync("pnpm add motion@latest", { stdio: "inherit", cwd: "/vercel/share/v0-project" })
