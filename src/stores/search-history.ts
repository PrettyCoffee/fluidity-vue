import { defineStore } from "pinia"

import { LocalStorage } from "@/utils/local-storage"

const maxEntries = 50
const storage = new LocalStorage<string[]>("search-history", [])

export const useSearchHistoryStore = defineStore("search-history", {
  state: () => ({
    entries: storage.get(),
  }),

  actions: {
    add(query: string) {
      const entry = query.trim()
      if (!entry) return
      this.entries = [entry, ...this.entries.filter(e => e !== entry)].slice(
        0,
        maxEntries,
      )
      storage.set(this.entries)
    },
  },
})
