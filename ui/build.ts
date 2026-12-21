import { execFileSync } from "node:child_process"
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { join, resolve } from "node:path"
import pkg from "./package.json" with { type: "json" }

const root = resolve("../.local/var/js")
const cwd = mkdtempSync(join(root, "ui."))
try {
  for (const file of ["src", "LICENSE", "README.md", "tsconfig.json"])
    cpSync(file, join(cwd, file), { recursive: true })
  const { scripts: _scripts, devDependencies: _dev, ...manifest } = pkg
  writeFileSync(join(cwd, "package.json"), JSON.stringify(manifest, null, 2) + "\n")
  const bin = join(root, "node_modules/.bin")
  execFileSync(join(bin, "svelte-check"), ["--tsconfig", "./tsconfig.json", "--fail-on-warnings"], {
    cwd,
    stdio: "inherit",
  })
  execFileSync(join(bin, "svelte-package"), [], { cwd, stdio: "inherit" })
  const theme = join(cwd, "dist/theme.css")
  const license = readFileSync("src/lib/fonts/public-sans-ofl.txt", "utf8")
  writeFileSync(theme, `/*!\n${license}*/\n${readFileSync(theme, "utf8")}`)
  execFileSync("npm", ["pack", "--pack-destination", root], { cwd, stdio: "inherit" })
} finally {
  rmSync(cwd, { recursive: true, force: true })
}
