import { flushPromises, mount, type VueWrapper } from "@vue/test-utils"
import { describe, expect, it } from "vitest"

import { accessibleText, uploadFile } from "@/testing"

import InputFile from "./input-file.vue"

const jsonFile = (content = "{}") =>
  new File([content], "backup.json", { type: "application/json" })
const textFile = () => new File(["text"], "notes.txt", { type: "text/plain" })

const mountComponent = (props: { accept?: string; disabled?: boolean } = {}) =>
  mount(InputFile, {
    props: { label: "Select backup", accept: ".json", ...props },
  })

const input = (wrapper: VueWrapper) => wrapper.find("input[type=file]")

const selectFile = async (wrapper: VueWrapper, file: File) => {
  Object.defineProperty(input(wrapper).element, "files", { value: [file] })
  await input(wrapper).trigger("change")
  await flushPromises()
}

const drag = async (
  wrapper: VueWrapper,
  event: "dragenter" | "drop",
  file: File,
) => {
  await wrapper
    .find("label")
    .trigger(event, { dataTransfer: { files: [file], items: [] } })
  await flushPromises()
}

describe("InputFile", () => {
  it("renders a labelled file input", () => {
    const wrapper = mountComponent()
    expect(input(wrapper).attributes("accept")).toBe(".json")
    expect(accessibleText(input(wrapper).element.closest("label")!)).toBe(
      "Select backup",
    )
  })

  it("emits the content and file of a selected file", async () => {
    const wrapper = mountComponent()
    await uploadFile(input(wrapper), '{"a":1}')
    const [content, file] = wrapper.emitted("change")?.[0] ?? []
    expect(content).toBe('{"a":1}')
    expect((file as File).name).toBe("file.json")
  })

  it.each([
    ["an extension", ".json"],
    ["a MIME type", "application/json"],
    ["a MIME wildcard", "application/*"],
    ["one of several types", "text/csv, .json"],
  ])("accepts a file matching %s", async (_, accept) => {
    const wrapper = mountComponent({ accept })
    await selectFile(wrapper, jsonFile())
    expect(wrapper.emitted("change")).toHaveLength(1)
  })

  it("ignores a file not matching the accepted types", async () => {
    const wrapper = mountComponent({ accept: ".json,image/*" })
    await selectFile(wrapper, textFile())
    expect(wrapper.emitted("change")).toBeUndefined()
  })

  it("marks the input while an accepted file is dragged over it", async () => {
    const wrapper = mountComponent()
    await drag(wrapper, "dragenter", jsonFile())
    expect(input(wrapper).attributes("data-status")).toBe("dragging")

    await wrapper.find("label").trigger("dragleave")
    expect(input(wrapper).attributes("data-status")).toBeUndefined()
  })

  it("does not mark the input while a rejected file is dragged over it", async () => {
    const wrapper = mountComponent()
    await drag(wrapper, "dragenter", textFile())
    expect(input(wrapper).attributes("data-status")).toBeUndefined()
  })

  it("emits the content of a dropped file", async () => {
    const wrapper = mountComponent()
    await drag(wrapper, "drop", jsonFile('{"b":2}'))
    expect(wrapper.emitted("change")?.[0]?.[0]).toBe('{"b":2}')
    expect(input(wrapper).attributes("data-status")).toBe("drop")
  })

  it("ignores a dropped file not matching the accepted types", async () => {
    const wrapper = mountComponent()
    await drag(wrapper, "dragenter", jsonFile())
    await drag(wrapper, "drop", textFile())
    expect(wrapper.emitted("change")).toBeUndefined()
    expect(input(wrapper).attributes("data-status")).toBeUndefined()
  })

  it("ignores selected, dragged and dropped files when disabled", async () => {
    const wrapper = mountComponent({ disabled: true })
    expect(input(wrapper).attributes("disabled")).toBeDefined()

    await selectFile(wrapper, jsonFile())
    await drag(wrapper, "dragenter", jsonFile())
    expect(input(wrapper).attributes("data-status")).toBeUndefined()
    await drag(wrapper, "drop", jsonFile())
    expect(wrapper.emitted("change")).toBeUndefined()
  })
})
