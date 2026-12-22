import { type BookmarkGroup } from "@/data/bookmarks"
import { type Search } from "@/data/search"
import { type Theme, type ThemeConfig } from "@/data/themes"
import { schema } from "@/utils/schema"

export interface Backup {
  themeConfig?: ThemeConfig
  themes?: Theme[]
  bookmarks?: BookmarkGroup[]
  search?: Search
}

const themeConfigSchema = schema.object({
  current: schema.string(),
  random: schema.boolean(),
  grain: schema.boolean(),
  clock: schema.boolean(),
  tilt: schema.object({
    followCursor: schema.boolean(),
    x: schema.number(),
    y: schema.number(),
  }),
})

const themeSchema = schema.object({
  name: schema.string(),
  image: schema.string(),
  colors: schema.object({
    bg: schema.string(),
    fg: schema.string(),
    accent1: schema.string(),
    accent2: schema.string(),
    favicon: schema.string().optional(),
  }),
})

const bookmarkItemSchema = schema.object({
  label: schema.string(),
  value: schema.string(),
})

const bookmarkGroupSchema = schema.object({
  id: schema.string(),
  title: schema.string(),
  items: schema.array(bookmarkItemSchema),
})

const searchSchema = schema.object({
  engine: schema.string(),
  engines: schema.record(schema.string()),
  placeholder: schema.string(),
  forwards: schema.record(schema.string()),
})

export const backupSchema = schema.object({
  themeConfig: themeConfigSchema.optional(),
  themes: schema.array(themeSchema).optional(),
  bookmarks: schema.array(bookmarkGroupSchema).optional(),
  search: searchSchema.optional(),
})
