import { inject, type InjectionKey, type Ref } from "vue"

export interface TabsContext {
  activeTab: Readonly<Ref<string>>
  select: (value: string) => void
  tabId: (value: string) => string
  panelId: (value: string) => string
}

export const tabsContextKey: InjectionKey<TabsContext> = Symbol("tabs")

export const useTabsContext = (component: string) => {
  const context = inject(tabsContextKey, null)
  if (!context) throw new Error(`${component} must be used inside a Tabs.Group`)
  return context
}
