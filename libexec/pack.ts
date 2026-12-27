import { execFileSync } from "node:child_process"
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { join, resolve } from "node:path"
import pkg from "../package.json" with { type: "json" }

const root = resolve(".local/var/js")
const cwd = mkdtempSync(join(root, "ui."))
try {
  for (const file of ["lib/ui", "LICENSE", "tsconfig.json"]) cpSync(file, join(cwd, file), { recursive: true })
  cpSync("doc/ui.md", join(cwd, "README.md"))
  cpSync("etc/agents/skills/alef", join(cwd, "skills/alef"), { recursive: true })
  const { scripts: _scripts, devDependencies: _dev, ...manifest } = pkg
  writeFileSync(join(cwd, "package.json"), JSON.stringify(manifest, null, 2) + "\n")
  const modules = join(root, "node_modules")
  execFileSync(
    join(modules, "svelte-check/bin/svelte-check"),
    ["--tsconfig", "./tsconfig.json", "--fail-on-warnings"],
    {
      cwd,
      stdio: "inherit",
    },
  )
  execFileSync(join(modules, "@sveltejs/package/svelte-package.js"), ["--input", "lib/ui"], { cwd, stdio: "inherit" })
  const theme = join(cwd, "dist/theme.css")
  const licenses = ["public-sans-ofl.txt", "eb-garamond-ofl.txt"].map(
    (name) => `/*!\n${readFileSync(join("lib/ui/fonts", name), "utf8")}*/\n`,
  )
  writeFileSync(theme, `${licenses.join("")}${readFileSync(theme, "utf8")}`)
  execFileSync("npm", ["pack", "--pack-destination", root], { cwd, stdio: "inherit" })
} finally {
  rmSync(cwd, { recursive: true, force: true })
}
