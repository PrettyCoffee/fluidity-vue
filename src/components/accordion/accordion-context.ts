import { inject, type InjectionKey, type Ref } from "vue"

export interface AccordionGroupContext {
  activeItem: Readonly<Ref<string | undefined>>
  open: (value: string) => void
  focusNextHeader: (change: number) => void
}

export interface AccordionItemContext {
  value: Readonly<Ref<string>>
  isOpen: Readonly<Ref<boolean>>
  headerId: string
  panelId: string
}

export const accordionGroupContextKey: InjectionKey<AccordionGroupContext> =
  Symbol("accordion-group")

export const accordionItemContextKey: InjectionKey<AccordionItemContext> =
  Symbol("accordion-item")

export const useAccordionGroupContext = () => {
  const context = inject(accordionGroupContextKey, null)
  if (!context)
    throw new Error("Accordion.Item must be used inside an Accordion.Group")
  return context
}

export const useAccordionItemContext = (component: string) => {
  const context = inject(accordionItemContextKey, null)
  if (!context)
    throw new Error(`${component} must be used inside an Accordion.Item`)
  return context
}
