import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import { cpSync, globSync, lstatSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { join, resolve } from "node:path"
import { test } from "node:test"
import pkg from "../package.json" with { type: "json" }

test("A static SvelteKit page renders a linked headline, product actions and a theme control from the archive", (t) => {
  const root = resolve("../.local/var/js")
  const cwd = mkdtempSync(join(root, "site."))
  t.after(() => rmSync(cwd, { recursive: true, force: true }))
  cpSync("test/site", cwd, { recursive: true })
  cpSync("tsconfig.json", join(cwd, "tsconfig.json"))
  cpSync("package-lock.json", join(cwd, "package-lock.json"))
  writeFileSync(
    join(cwd, "package.json"),
    JSON.stringify({
      private: true,
      type: "module",
      devDependencies: pkg.devDependencies,
    }),
  )
  const run = (tool: string, ...args: string[]) => execFileSync(tool, args, { cwd, stdio: "inherit" })
  run("npm", "install", "--offline", "--no-audit", "--no-fund", join(root, `elifba-alef-ui-${pkg.version}.tgz`))
  assert.equal(lstatSync(join(cwd, "node_modules/@elifba/alef-ui")).isSymbolicLink(), false)
  const bin = join(cwd, "node_modules/.bin")
  run(join(bin, "svelte-check"), "--tsconfig", "./tsconfig.json", "--fail-on-warnings")
  run(join(bin, "vite"), "build")
  const html = readFileSync(join(cwd, "build/index.html"), "utf8")
  assert.match(html, /Sumi[\s\S]*<h1[^>]*>[\s\S]*<a href="#demo">SVGX<\/a>/)
  assert.match(html, /<button id="demo">Start<\/button>/)
  assert.match(html, /aria-label="Dark theme"/)
  const assets = join(cwd, "build/_app/immutable/assets")
  const css = globSync("*.css", { cwd: assets })
    .map((file) => readFileSync(join(assets, file), "utf8"))
    .join("")
  assert.match(css, /--font-sans:\s*"?Public Sans/)
  assert.match(css, /Copyright 2015 The Public Sans Project Authors/)
  for (const name of ["public-sans", "public-sans-italic"]) {
    const [file] = globSync(name + ".*.woff2", { cwd: assets })
    assert(css.includes(file))
    assert.deepEqual(readFileSync(join(assets, file)), readFileSync("src/lib/fonts/" + name + ".woff2"))
  }
})
