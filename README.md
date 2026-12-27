# Alef

Alef is the home of the shared interface and the planned portal for the Alef family of tools.

| Project                                | Purpose                                         |
| -------------------------------------- | ----------------------------------------------- |
| [Sumi](https://github.com/elifba/sumi) | Create parametric SVG drawings with TypeScript. |
| [Onyx](https://github.com/elifba/onyx) | Create SVG drawings with Ruby.                  |
| [Toji](https://github.com/elifba/toji) | Arrange PDF pages and style prepared PDFs.      |

## Alef UI

[Alef UI](doc/ui.md) provides the landing page layout, logo motion, theme control and state, footer, icons, copy button,
theme-aware pictures, hero overlay, search, keyboard and focus helpers, bundled fonts and shared styles. It uses
Svelte 5. Each application supplies its artwork, actions and navigation.

Install the [versioned archive](https://github.com/elifba/alef/releases/tag/v0.6.1) of `@elifba/alef` in a consumer
project. Import components from `@elifba/alef/ui`.

```sh
npm install https://github.com/elifba/alef/releases/download/v0.6.1/elifba-alef-0.6.1.tgz
```

## Development

The [UI source](lib/ui) and the [Alef skill](etc/agents/skills/alef/SKILL.md) ship in the same archive. The
[packaging script](libexec/pack.ts) builds it from the repository root.

Use Node.js 26 and npm. Run these commands from the repository root.

```sh
npm run setup
npm test
```

Setup installs the locked tools in `.local/var/js/`. The test builds the package there, installs the resulting archive
in an isolated SvelteKit project, checks the component types and verifies the generated HTML. Run `npm run build` to
rebuild only the package.

To try a local build in a consumer, install the archive with `npm install --offline --no-save` in the directory that
owns the consumer's dependencies. For example, from a Toji checkout with its web dependencies installed, run the
following command. Restart Vite to pick up the local package.

```sh
npm --prefix .local/var/js install --offline --no-save ../alef/.local/var/js/elifba-alef-0.6.1.tgz
```

The [license](LICENSE) is GPL-3.0-only. The first components and styles come from
[Toji](https://github.com/elifba/toji/tree/727c6e2/web/src).
