import { mount, type VueWrapper } from "@vue/test-utils"
import { beforeEach, describe, expect, it } from "vitest"

import { defaultThemeConfig, type ThemeConfig } from "@/data/themes"

import ThemeOptions from "./theme-options.vue"

let wrapper: VueWrapper<InstanceType<typeof ThemeOptions>>

const config = () => wrapper.props("themeConfig")

const input = (label: string) => {
  const match = wrapper
    .findAll("label")
    .find(l => l.text().startsWith(label))
    ?.find("input")
  if (!match?.exists()) throw new Error(`No input labelled "${label}"`)
  return match
}

describe("ThemeOptions", () => {
  beforeEach(() => {
    wrapper = mount(ThemeOptions, {
      props: {
        themeConfig: defaultThemeConfig,
        "onUpdate:themeConfig": (value: ThemeConfig) =>
          wrapper.setProps({ themeConfig: value }),
      },
    })
  })

  it("toggles a random theme on page load", async () => {
    await input("Random theme on page load").setValue(true)
    expect(config()).toStrictEqual({ ...defaultThemeConfig, random: true })
  })

  it("toggles the grain filter", async () => {
    await input("Animated grain filter").setValue(true)
    expect(config()).toStrictEqual({ ...defaultThemeConfig, grain: true })
  })

  it("toggles following the cursor", async () => {
    await input("Image tilt follows the cursor").setValue(false)
    expect(config().tilt).toStrictEqual({
      ...defaultThemeConfig.tilt,
      followCursor: false,
    })
  })

  it("sets the tilt independently of following the cursor", async () => {
    await input("Horizontal image tilt").setValue("0.5")
    await input("Vertical image tilt").setValue("-0.25")
    expect(config().tilt).toStrictEqual({
      followCursor: true,
      x: 0.5,
      y: -0.25,
    })
  })
})
