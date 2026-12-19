import { accessibleText } from "./accessible-text"
import type { DOMWrapper } from "@vue/test-utils"

interface Searchable {
  findAll: (selector: string) => DOMWrapper<Element>[]
}

export const findByText = (
  wrapper: Searchable,
  selector: string,
  text: string,
) => {
  const match = wrapper
    .findAll(selector)
    .find(element => accessibleText(element.element) === text)
  if (!match) throw new Error(`No ${selector} with text "${text}"`)
  return match
}
