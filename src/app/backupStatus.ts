import { z } from "zod/mini"

const backupTimestampKey = "mding.lastBackupAt"
const BackupTimestampSchema = z.coerce.number().check(z.int(), z.positive())

export function readLastBackupAt(): number | null {
  return z
    .catch(z.nullable(BackupTimestampSchema), null)
    .parse(localStorage.getItem(backupTimestampKey))
}

export function writeLastBackupAt(timestamp: number): void {
  localStorage.setItem(backupTimestampKey, String(timestamp))
}
