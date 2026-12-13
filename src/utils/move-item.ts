export const moveItem = <T>(list: T[], from: number, to: number): T[] => {
  if (from < 0 || from >= list.length || to < 0 || to >= list.length)
    return list
  const result = [...list]
  result.splice(to, 0, ...result.splice(from, 1))
  return result
}
