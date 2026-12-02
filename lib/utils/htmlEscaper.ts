const replacements: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  "'": '&#39;',
  '"': '&quot;',
}

/** Safely escape HTML entities such as `&`, `<`, `>`, `"`, and `'`. */
export const escape = (input: string) => input.replace(/[&<>'"]/g, (m) => replacements[m])
