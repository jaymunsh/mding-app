import { readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"

const appCss = readFileSync(new URL("../styles/app.css", import.meta.url), "utf8")
const indexHtml = readFileSync(new URL("../../index.html", import.meta.url), "utf8")

describe("mobile safe-area styles", () => {
  it("keeps the document detail header below the iOS status bar", () => {
    expect(appCss).toMatch(
      /\.screen-document\s+\.document-header\s*\{[^}]*env\(safe-area-inset-top\)/s,
    )
  })

  it("does not use a translucent iOS status bar over app content", () => {
    expect(indexHtml).not.toContain(
      '<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />',
    )
  })

  it("paints the iOS status bar area with the top bar color instead of blurred content", () => {
    expect(indexHtml).toContain('<div class="top-inset" aria-hidden="true"></div>')
    expect(appCss).toMatch(
      /\.top-inset\s*\{[^}]*position:\s*fixed;[^}]*height:\s*max\(env\(safe-area-inset-top\),\s*12px\);[^}]*background:\s*var\(--surface-secondary\);/s,
    )
    expect(appCss).toMatch(/body\s*\{[^}]*background:\s*var\(--surface-secondary\);/s)
    expect(indexHtml).toContain('<meta name="theme-color" content="#f8f6ef" />')
  })
})
