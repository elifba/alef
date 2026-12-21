# Alef

Alef is the home of the shared interface and the planned portal for the Alef family of tools.

| Project | Purpose |
| --- | --- |
| [Sumi](https://github.com/roktas/sumi) | Create parametric SVG drawings with TypeScript. |
| [Onyx](https://github.com/roktas/onyx) | Create SVG drawings with Ruby. |
| [Toji](https://github.com/roktas/toji) | Arrange PDF pages and style prepared PDFs. |

## Alef UI

The first milestone is a Svelte 5 component library based on Toji. Start with the landing page layout, typography,
colors and theme controls. Toji will supply its PDF actions and Sumi will supply its drawing examples.

The components must work in both Svelte and SvelteKit applications. Each application owns its routes, data and file
handling. The portal will use the same components as the product sites.
