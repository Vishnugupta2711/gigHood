import { setWorkerUrl } from 'maplibre-gl'

// maplibre-gl v6 looks for its worker next to its own module, which breaks once bundled; point it at the emitted asset.
setWorkerUrl(new URL('maplibre-gl/dist/maplibre-gl-worker.mjs', import.meta.url).href)
