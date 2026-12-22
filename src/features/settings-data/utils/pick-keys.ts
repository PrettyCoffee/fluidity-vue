type Result<
  TObject extends Partial<Record<string, unknown>>,
  TSelectedKeys extends keyof TObject,
> = {
  [K in TSelectedKeys]: TObject[K]
}

export const pickKeys = <
  TObject extends Partial<Record<string, unknown>>,
  TSelectedKeys extends keyof TObject,
>(
  source: TObject,
  selected: TSelectedKeys[],
) =>
  Object.fromEntries(
    selected
      .filter(category => source[category] !== undefined)
      .map(category => [category, source[category]]),
  ) as Result<TObject, TSelectedKeys>
