import { en } from "zod/locales"
import { z } from "zod/mini"

// zod/mini ships without messages; keep the readable English errors shown on failed imports.
z.config(en())

export const NodeKind = {
  File: "file",
  Folder: "folder",
} as const

export type NodeKind = (typeof NodeKind)[keyof typeof NodeKind]

export const DocumentFormat = {
  Html: "html",
  Markdown: "markdown",
} as const

export type DocumentFormat = (typeof DocumentFormat)[keyof typeof DocumentFormat]

export const NodeIdSchema = z.uuid().brand<"NodeId">()
export type NodeId = z.infer<typeof NodeIdSchema>

type WorkspaceNodeFields = {
  readonly id: NodeId
  readonly parentId: NodeId | null
  readonly name: string
  readonly createdAt: number
  readonly updatedAt: number
}

export type WorkspaceFileNode = WorkspaceNodeFields & {
  readonly kind: typeof NodeKind.File
  readonly pinned?: boolean
}

export type WorkspaceFolderNode = WorkspaceNodeFields & {
  readonly kind: typeof NodeKind.Folder
}

export type WorkspaceNode = WorkspaceFileNode | WorkspaceFolderNode

export type WorkspaceDocument = {
  readonly id: NodeId
  readonly markdown: string
  readonly format: DocumentFormat
  readonly updatedAt: number
}

export type TreeNode = WorkspaceNode & {
  readonly children: readonly TreeNode[]
}

export type WorkspaceSnapshot = {
  readonly nodes: readonly WorkspaceNode[]
  readonly documents: readonly WorkspaceDocument[]
}

const Timestamp = z.int().check(z.nonnegative())

const WorkspaceNodeBaseSchema = z.object({
  id: NodeIdSchema,
  parentId: z.nullable(NodeIdSchema),
  name: z.string().check(z.minLength(1)),
  createdAt: Timestamp,
  updatedAt: Timestamp,
})

const WorkspaceFileNodeSchema = z.extend(WorkspaceNodeBaseSchema, {
  kind: z.literal(NodeKind.File),
  pinned: z._default(z.boolean(), false),
})

const WorkspaceFolderNodeSchema = z.strictObject({
  ...WorkspaceNodeBaseSchema.shape,
  kind: z.literal(NodeKind.Folder),
})

export const WorkspaceNodeSchema = z.discriminatedUnion("kind", [
  WorkspaceFileNodeSchema,
  WorkspaceFolderNodeSchema,
])

export const WorkspaceDocumentSchema = z.object({
  id: NodeIdSchema,
  markdown: z.string(),
  format: z._default(
    z.union([z.literal(DocumentFormat.Html), z.literal(DocumentFormat.Markdown)]),
    DocumentFormat.Markdown,
  ),
  updatedAt: Timestamp,
})

export const WorkspaceSnapshotSchema = z.object({
  nodes: z.array(WorkspaceNodeSchema),
  documents: z.array(WorkspaceDocumentSchema),
})

export function createNodeId(): NodeId {
  return NodeIdSchema.parse(crypto.randomUUID())
}

export function isEditableDocument(document: WorkspaceDocument | null): boolean {
  return document?.format === DocumentFormat.Markdown
}
