# Alef

Alef is the home of the shared interface and the planned portal for the Alef family of tools.

| Project                                | Purpose                                         |
| -------------------------------------- | ----------------------------------------------- |
| [Sumi](https://github.com/elifba/sumi) | Create parametric SVG drawings with TypeScript. |
| [Onyx](https://github.com/elifba/onyx) | Create SVG drawings with Ruby.                  |
| [Toji](https://github.com/elifba/toji) | Arrange PDF pages and style prepared PDFs.      |

## Alef UI

[Alef UI](ui/README.md) provides the landing page layout, logo motion, theme control and state, footer, icons, copy
button, theme-aware pictures, hero overlay, search, keyboard and focus helpers, bundled fonts and shared styles. It uses
Svelte 5. Each application supplies its artwork, actions and navigation.

Install the [versioned archive](https://github.com/elifba/alef/releases/tag/ui-v0.4.0) in a consumer project.

```sh
npm install https://github.com/elifba/alef/releases/download/ui-v0.4.0/elifba-alef-ui-0.4.0.tgz
```

### Development

Use Node.js 26 and npm. Run these commands from the repository root.

```sh
npm --prefix ui run setup
npm --prefix ui test
```

Setup installs the locked tools in `.local/var/js/`. The test builds the package there, installs the resulting archive
in an isolated SvelteKit project, checks the component types and verifies the generated HTML. Run
`npm --prefix ui run build` to rebuild only the package.

To try a local build in a consumer, install the archive with `npm install --offline --no-save` in the directory that
owns the consumer's dependencies. For example, from a Toji checkout with its web dependencies installed, run the
following command. Restart Vite to pick up the local package.

```sh
npm --prefix .local/var/js install --offline --no-save ../alef/.local/var/js/elifba-alef-ui-0.4.0.tgz
```

The [UI license](ui/LICENSE) is GPL-3.0-only. The first components and styles come from
[Toji](https://github.com/elifba/toji/tree/727c6e2/web/src).
