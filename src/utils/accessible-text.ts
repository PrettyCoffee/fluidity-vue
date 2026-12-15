/**
 * Text content without aria-hidden parts, e.g. the copies rendered by
 * GlitchEffect.
 */
export const accessibleText = (element: Element) => {
  const clone = element.cloneNode(true) as Element
  clone
    .querySelectorAll("[aria-hidden=true]")
    .forEach(hidden => hidden.remove())
  return clone.textContent.trim()
}
