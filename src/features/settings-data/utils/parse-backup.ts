import { schema } from "@/utils/schema"

import { backupSchema, type Backup } from "./backup-schema"
import { pickKeys } from "./pick-keys"

export const parseBackup = (
  text: string,
  selected: (keyof Backup)[],
): Backup | null => {
  let json: unknown
  try {
    json = JSON.parse(text)
  } catch {
    return null
  }
  if (!schema.object().isValid(json)) return null
  return backupSchema.parse(pickKeys(json, selected))
}
