// Helpers for page <meta> descriptions.

/**
 * Turns HTML (like a blog's `texto_blog`) into plain text and cuts it to `max` characters
 * on a word boundary, for use as a meta description.
 */
export function excerpt(html = "", max = 155) {
  const text = String(html)
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 60 ? cut.slice(0, lastSpace) : cut).replace(/[\s.,;:]+$/, "")}…`;
}
