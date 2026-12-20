import { flushPromises, type DOMWrapper } from "@vue/test-utils"

export const uploadFile = async (
  input: DOMWrapper<Element>,
  content: string,
) => {
  const file = new File([content], "file.json", { type: "application/json" })
  Object.defineProperty(input.element, "files", { value: [file] })
  await input.trigger("change")
  await flushPromises()
}
