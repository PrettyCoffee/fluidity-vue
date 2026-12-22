export const download = (name: string, data: unknown) => {
  const dataString = JSON.stringify(data, null, 2)
  const blob = new Blob([dataString], {
    type: "application/json",
  })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = name
  link.click()
  URL.revokeObjectURL(url)
}
