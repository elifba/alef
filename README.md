# Alef

Alef is the home of the shared interface and the planned portal for the Alef family of tools.

| Project                                | Purpose                                         |
| -------------------------------------- | ----------------------------------------------- |
| [Sumi](https://github.com/roktas/sumi) | Create parametric SVG drawings with TypeScript. |
| [Onyx](https://github.com/roktas/onyx) | Create SVG drawings with Ruby.                  |
| [Toji](https://github.com/roktas/toji) | Arrange PDF pages and style prepared PDFs.      |

## Alef UI

[Alef UI](ui/README.md) provides the landing page layout, logo motion, theme control and shared styles. It uses
Svelte 5. Each application supplies its artwork, actions and navigation.

Use Node.js 26 and npm. Run these commands from the repository root.

```sh
npm --prefix ui run setup
npm --prefix ui test
```

Setup installs the locked tools in `.local/var/js/`. The test builds the package there, installs the resulting archive
in an isolated SvelteKit project, checks the component types and verifies the generated HTML. Run
`npm --prefix ui run build` to rebuild only the package.

The [UI license](ui/LICENSE) is GPL-3.0-only. The first components and styles come from
[Toji](https://github.com/roktas/toji/tree/727c6e2/web/src).
