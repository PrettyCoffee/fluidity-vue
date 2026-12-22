import { useUserConfigStore } from "@/stores/user-config"

import { type Backup } from "./backup-schema"

export const applyBackup = (backup: Backup) => {
  const userConfig = useUserConfigStore()
  if (backup.themeConfig) userConfig.setThemeConfig(backup.themeConfig)
  if (backup.themes) userConfig.setThemes(backup.themes)
  if (backup.bookmarks) userConfig.setBookmarks(backup.bookmarks)
  if (backup.search) userConfig.setSearch(backup.search)
}
