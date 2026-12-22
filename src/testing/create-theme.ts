import { type Theme } from "@/data/themes"

export const createTheme = (name: string, bg = "#000000"): Theme => ({
  name,
  image: `${name}.png`,
  colors: { bg, fg: "#ffffff", accent1: "#ff0000", accent2: "#00ff00" },
})
