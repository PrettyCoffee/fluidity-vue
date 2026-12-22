import { describe, expect, it } from "vitest"

import { schema } from "./schema"

describe("schema", () => {
  describe("string", () => {
    it("accepts strings", () => {
      expect(schema.string().isValid("")).toBeTruthy()
      expect(schema.string().isValid("text")).toBeTruthy()
    })

    it.each([1, true, null, undefined, {}, []])("rejects %o", value => {
      expect(schema.string().isValid(value)).toBeFalsy()
    })
  })

  describe("number", () => {
    it("accepts numbers", () => {
      expect(schema.number().isValid(0)).toBeTruthy()
      expect(schema.number().isValid(-1.5)).toBeTruthy()
    })

    it.each(["1", true, null, undefined, {}, []])("rejects %o", value => {
      expect(schema.number().isValid(value)).toBeFalsy()
    })
  })

  describe("boolean", () => {
    it("accepts booleans", () => {
      expect(schema.boolean().isValid(true)).toBeTruthy()
      expect(schema.boolean().isValid(false)).toBeTruthy()
    })

    it.each(["true", 0, null, undefined, {}, []])("rejects %o", value => {
      expect(schema.boolean().isValid(value)).toBeFalsy()
    })
  })

  describe("array", () => {
    const strings = schema.array(schema.string())

    it("accepts arrays with matching items", () => {
      expect(strings.isValid([])).toBeTruthy()
      expect(strings.isValid(["a", "b"])).toBeTruthy()
    })

    it("rejects arrays with an invalid item", () => {
      expect(strings.isValid(["a", 1])).toBeFalsy()
    })

    it.each(["a", null, undefined, { 0: "a" }])("rejects %o", value => {
      expect(strings.isValid(value)).toBeFalsy()
    })
  })

  describe("object", () => {
    it("accepts any object without a shape", () => {
      expect(schema.object().isValid({})).toBeTruthy()
      expect(schema.object().isValid({ key: 1 })).toBeTruthy()
    })

    it.each(["a", 1, null, undefined])("rejects %o without a shape", value => {
      expect(schema.object().isValid(value)).toBeFalsy()
    })

    const person = schema.object({
      name: schema.string(),
      age: schema.number().optional(),
    })

    it("accepts objects matching the shape", () => {
      expect(person.isValid({ name: "Kim", age: 30 })).toBeTruthy()
    })

    it("allows optional keys to be missing", () => {
      expect(person.isValid({ name: "Kim" })).toBeTruthy()
    })

    it("keeps extra keys", () => {
      expect(person.parse({ name: "Kim", extra: true })).toStrictEqual({
        name: "Kim",
        extra: true,
      })
    })

    it("rejects objects with missing or invalid keys", () => {
      expect(person.isValid({ age: 30 })).toBeFalsy()
      expect(person.isValid({ name: "Kim", age: "30" })).toBeFalsy()
    })
  })

  describe("record", () => {
    const strings = schema.record(schema.string())

    it("accepts records with matching values", () => {
      expect(strings.isValid({})).toBeTruthy()
      expect(strings.isValid({ a: "1", b: "2" })).toBeTruthy()
    })

    it("rejects records with an invalid value", () => {
      expect(strings.isValid({ a: "1", b: 2 })).toBeFalsy()
    })

    it.each(["a", 1, null, undefined, ["a"]])("rejects %o", value => {
      expect(strings.isValid(value)).toBeFalsy()
    })
  })

  describe("optional", () => {
    it("additionally accepts undefined", () => {
      const optional = schema.string().optional()
      expect(optional.isValid("a")).toBeTruthy()
      expect(optional.isValid(undefined)).toBeTruthy()
      expect(optional.isValid(null)).toBeFalsy()
      expect(optional.isValid(1)).toBeFalsy()
    })
  })

  describe("parse", () => {
    it("returns valid values and null otherwise", () => {
      expect(schema.number().parse(1)).toBe(1)
      expect(schema.number().parse("1")).toBeNull()
    })
  })
})
