export const accessibleText = (element: Element) => {
  const clone = element.cloneNode(true) as Element
  clone
    .querySelectorAll("[aria-hidden=true]")
    .forEach(hidden => hidden.remove())
  return clone.textContent.trim()
}
