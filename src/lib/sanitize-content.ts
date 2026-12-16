import DOMPurify from "isomorphic-dompurify";
// TinyMCE media embeds need iframes; executable attributes and scripts are stripped.
DOMPurify.addHook("afterSanitizeAttributes", (node) => {
  if (node.tagName !== "IFRAME") return;
  const source = node.getAttribute("src") || "";
  if (!/^https?:\/\//i.test(source)) {
    node.remove();
    return;
  }
  node.setAttribute(
    "sandbox",
    "allow-scripts allow-same-origin allow-presentation",
  );
  node.setAttribute("loading", "lazy");
});
export function sanitizeContent(content: string) {
  return DOMPurify.sanitize(content, {
    ADD_TAGS: ["iframe"],
    ADD_ATTR: ["allow", "allowfullscreen", "frameborder", "scrolling"],
  });
}
