import { mount } from "@vue/test-utils"
import { describe, expect, it } from "vitest"

import { accessibleText } from "@/utils/accessible-text"

import TextLink from "./text-link.vue"

const href = "https://example.com/"

describe("TextLink", () => {
  it("renders a link with the label", () => {
    const wrapper = mount(TextLink, { props: { href, label: "Example" } })
    const link = wrapper.get("a")
    expect(link.attributes("href")).toBe(href)
    expect(accessibleText(link.element)).toBe("Example")
  })

  it("passes additional attributes to the link", () => {
    const wrapper = mount(TextLink, {
      props: { href, label: "Example" },
      attrs: { target: "_blank", rel: "noopener" },
    })
    const link = wrapper.get("a")
    expect(link.attributes("target")).toBe("_blank")
    expect(link.attributes("rel")).toBe("noopener")
  })
})
