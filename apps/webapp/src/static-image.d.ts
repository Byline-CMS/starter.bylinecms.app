/**
 * Static images imported with `?image` carry intrinsic dimensions, plus AVIF
 * `sources` for raster images (see vite/static-image.ts).
 */
declare module '*?image' {
  const image: {
    src: string
    width: number
    height: number
    sources: { type: string; srcSet: string }[]
  }
  export default image
}
