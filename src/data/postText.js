/** URL segment for a post, derived from its title. */
export function slugify(title) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

/** One-line preview of a post body, cut at a word boundary, with //math// markers removed. */
export function excerpt(text, maxLength = 200) {
  const flat = text.replace(/\/\/(.+?)\/\//g, '$1').replace(/\s+/g, ' ').trim()
  if (flat.length <= maxLength) return flat
  return `${flat.slice(0, flat.lastIndexOf(' ', maxLength))}…`
}
