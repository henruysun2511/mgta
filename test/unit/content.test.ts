import { describe, expect, it } from "vitest";
import { sanitizeContent } from "@/lib/sanitize-content";
describe("existing TinyMCE content", () => {
  it("retains formatting, images, tables and HTTPS media embeds", () => {
    const content =
      '<h2>Title</h2><p><strong>Text</strong></p><table><tr><td>A</td></tr></table><img src="https://example.test/a.png"><iframe src="https://www.youtube.com/embed/test" allowfullscreen></iframe>';
    const html = sanitizeContent(content);
    expect(html).toContain("<h2>Title</h2>");
    expect(html).toContain("<strong>Text</strong>");
    expect(html).toContain("<table>");
    expect(html).toContain("example.test/a.png");
    expect(html).toContain("<iframe");
    expect(html).toContain("sandbox=");
  });
  it("removes executable code and unsafe frame sources", () => {
    const html = sanitizeContent(
      '<script>alert(1)</script><img src=x onerror=alert(1)><iframe src="javascript:alert(1)"></iframe>',
    );
    expect(html).not.toContain("<script");
    expect(html).not.toContain("onerror");
    expect(html).not.toContain("javascript:");
  });
});
