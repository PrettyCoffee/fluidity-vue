import { type Colors } from "@/data/themes"

const loadFaviconSvg = () => fetch("/favicon.svg").then(resp => resp.text())

const replaceColor = (
  svg: string,
  name: "bg" | "fg" | "accent1" | "accent2",
  value: string,
) =>
  svg.replaceAll(
    new RegExp(`^(\\s*--${name}:\\s*).*(;)$`, "gm"),
    `$1${value}$2`,
  )

const createSvgBlob = (svg: string) =>
  URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }))

export const syncFaviconColors = async (colors: Colors) => {
  let svg = await loadFaviconSvg()
  if (colors.favicon) {
    svg = replaceColor(svg, "bg", colors.bg)
    svg = replaceColor(svg, "fg", colors.favicon)
    svg = replaceColor(svg, "accent1", colors.favicon)
    svg = replaceColor(svg, "accent2", colors.favicon)
  } else {
    svg = replaceColor(svg, "bg", colors.bg)
    svg = replaceColor(svg, "fg", colors.fg)
    svg = replaceColor(svg, "accent1", colors.accent1)
    svg = replaceColor(svg, "accent2", colors.accent2)
  }

  const favicon = document.querySelector("head link[rel~='icon']")
  favicon?.setAttribute("href", createSvgBlob(svg))
}
