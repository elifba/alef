<script module lang="ts">
  const paths = {
    github:
      "M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22",
    copy: "M9 9h11v12H9zM5 15H3V3h11v2",
    check: "m4 12 5 5L20 6",
    download: "M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4",
    reset: "M3 10a9 9 0 1 1 2.6 8.4M3 4v6h6",
    close: "m6 6 12 12M6 18 18 6",
    external: "M14 4h6v6m0-6L10 14m0-10H4v16h16v-6",
    chevron: "m5 9 7 7 7-7",
    menu: "M3 6h18M3 12h18M3 18h18",
  } as const

  export type IconName = keyof typeof paths
</script>

<script lang="ts">
  import type { SVGAttributes } from "svelte/elements"

  let {
    name,
    ...attributes
  }: SVGAttributes<SVGSVGElement> & {
    name: IconName
  } = $props()
</script>

<svg
  width="20"
  height="20"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.8"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
  {...attributes}
>
  <path d={paths[name]} />
</svg>
