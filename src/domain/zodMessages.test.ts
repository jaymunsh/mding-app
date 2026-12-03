import { describe, expect, it } from "vitest"
import { WorkspaceSnapshotSchema } from "./workspace"

describe("workspace schema errors", () => {
  it("keeps readable English messages", () => {
    const result = WorkspaceSnapshotSchema.safeParse({ nodes: "x", documents: [] })
    expect(result.error?.issues[0]?.message).toBe("Invalid input: expected array, received string")
  })
})
