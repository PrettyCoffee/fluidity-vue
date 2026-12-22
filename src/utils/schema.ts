type RequiredKeys<T extends object> = {
  [K in keyof T]: undefined extends T[K] ? never : K
}[keyof T]

type OptionalKeys<T extends object> = {
  [K in keyof T]: undefined extends T[K] ? K : never
}[keyof T]

type PlainTypes<T> = {
  [K in keyof T]: T[K]
} & {}

/**
 * Resolve to plain types and make optional properties truly optional (`{ key:
 * undefined } vs `{ key?: undefined }`)
 *
 * @examples.
 *
 * - `{ key: undefined }` -> `{ key?: undefined }`
 * - `InferObjectShape<{ key: Schema<string> }>` -> `{ key: string }`
 */
type Resolve<T extends object> = PlainTypes<
  {
    [K in RequiredKeys<T>]: T[K]
  } & {
    [K in OptionalKeys<T>]?: T[K]
  }
>

interface Schema<T> {
  isValid: (value: unknown) => value is T
  parse: (value: unknown) => T | null
  optional: () => Schema<T | undefined>
}

type GetSchemaType<S extends Schema<unknown>> =
  S extends Schema<infer T> ? T : never

const makeSchema = <T>(isValid: (value: unknown) => value is T): Schema<T> => ({
  isValid: isValid,
  parse: (value: unknown) => (isValid(value) ? value : null),
  optional: () =>
    makeSchema<T | undefined>(
      (value: unknown) => isValid(value) || value === undefined,
    ),
})

const boolean = () =>
  makeSchema<boolean>(
    (value: unknown): value is boolean => typeof value === "boolean",
  )

const number = () =>
  makeSchema<number>(
    (value: unknown): value is number => typeof value === "number",
  )

const string = () =>
  makeSchema<string>(
    (value: unknown): value is string => typeof value === "string",
  )

const array = <S extends Schema<unknown>>(schema: S) =>
  makeSchema<GetSchemaType<S>[]>(
    (value): value is GetSchemaType<S>[] =>
      Array.isArray(value) && value.every(item => schema.isValid(item)),
  )

type ObjectShape = Record<string, Schema<unknown>>

type InferObjectShape<S extends ObjectShape> = Resolve<{
  [K in keyof S]: GetSchemaType<S[K]>
}>

const object = <S extends ObjectShape>(shape?: S) =>
  makeSchema<InferObjectShape<S>>((value): value is InferObjectShape<S> => {
    if (typeof value !== "object" || value === null) {
      return false
    }
    if (!shape) return true
    return Object.keys(shape).every(key =>
      shape[key]?.isValid(value[key as keyof typeof value]),
    )
  })

const record = <S extends Schema<unknown>>(schema: S) =>
  makeSchema<Record<string, GetSchemaType<S>>>(
    (value): value is Record<string, GetSchemaType<S>> =>
      typeof value === "object" &&
      value !== null &&
      !Array.isArray(value) &&
      Object.values(value).every(item => schema.isValid(item)),
  )

export const schema = {
  number,
  string,
  boolean,
  array,
  object,
  record,
}
