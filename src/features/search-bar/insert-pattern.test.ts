import { describe, expect, it } from "vitest"

import { searchQueryToken } from "@/data/search"

import { insertPattern } from "./insert-pattern"

const url = `https://example.com/${searchQueryToken}`
const token = searchQueryToken

describe("insertPattern", () => {
  it.each`
    query         | pattern            | expected
    ${"r/vuejs"}  | ${`r/${token}`}    | ${"https://example.com/vuejs"}
    ${"vue.wiki"} | ${`${token}.wiki`} | ${"https://example.com/vue"}
    ${"a:foo:b"}  | ${`a:${token}:b`}  | ${"https://example.com/foo"}
    ${"r/"}       | ${`r/${token}`}    | ${"https://example.com/"}
    ${"vuejs"}    | ${`r/${token}`}    | ${null}
    ${"vue.wik"}  | ${`${token}.wiki`} | ${null}
    ${"github"}   | ${"github"}        | ${null}
  `(
    "returns $expected for $query with pattern $pattern",
    ({ query, pattern, expected }) => {
      expect(insertPattern(query, pattern, url)).toBe(expected)
    },
  )
})
