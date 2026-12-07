import { searchQueryToken } from "@/data/search"

export const insertPattern = (
  query: string,
  queryPattern: string,
  urlPattern: string,
) => {
  if (!queryPattern.includes(searchQueryToken)) return null
  const [start = "", end = ""] = queryPattern.split(searchQueryToken)
  if (!query.startsWith(start) || !query.endsWith(end)) return null
  return urlPattern.replace(
    searchQueryToken,
    query.slice(start.length, query.length - end.length),
  )
}
