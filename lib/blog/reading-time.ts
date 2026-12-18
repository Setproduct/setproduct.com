// Average reading speed for blog prose, in words per minute. The library
// default of 200 reported 14 min for a post that reads in about 10.
const WORDS_PER_MINUTE = 250;

// How many words a reader actually reads in a long post before the skimming
// phase begins. GA4 shows about 40 seconds of average time on blog pages, so a
// flat words-per-minute count is a promise nobody delivers: an 8,000-word post
// at 250 wpm claims over half an hour. After this threshold the rest of the
// text is scanned, not read.
const DEEP_READ_WORDS = 2000;

// Effective speed for the part of a long post past DEEP_READ_WORDS. Set to
// SKIM_WPM, reading 8,000 words lands around 20 min instead of 35.
const SKIM_WORDS_PER_MINUTE = 500;

/**
 * Strips MDX-specific syntax (frontmatter, import/export statements, comments,
 * code fences, tables, links, URLs, HTML/JSX tags and house-style markers)
 * from content before calculating reading time.
 *
 * MDX comments hold the image placeholders and are never rendered, so they
 * must not count as text. Code and tables are scanned rather than read as
 * prose, so they are dropped from the word count.
 */
function stripMdxSyntax(content: string): string {
  // Strip YAML frontmatter (--- ... ---)
  let text = content.replace(/^---[\s\S]*?---\n?/, "");
  // Strip import/export statements
  text = text.replace(/^(import|export)\s+.*$/gm, "");
  // Strip MDX comments ({/* ... */} style), including image placeholders
  text = text.replace(/\{\/\*[\s\S]*?\*\/\}/g, " ");
  // Strip fenced code blocks
  text = text.replace(/^```[\s\S]*?^```/gm, " ");
  // Strip markdown table rows
  text = text
    .split("\n")
    .filter((line) => !/^\s*\|/.test(line))
    .join("\n");
  // Images and links: keep the anchor text, drop the URL
  text = text.replace(/!\[([^\]]*)\]\([^)]*\)/g, " ");
  text = text.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1");
  // Bare URLs
  text = text.replace(/https?:\/\/\S+/g, " ");
  // HTML and JSX tags
  text = text.replace(/<[^>]+>/g, " ");
  // House-style markers and bullets
  text = text.replace(/[❶❷❸❹❺❻❼❽❾❿☞☛→•]/g, " ");
  return text;
}

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export function computeReadingTime(
  markdownContent: string
): { text: string; minutes: number } {
  const cleaned = stripMdxSyntax(markdownContent);
  const words = countWords(cleaned);
  const deepWords = Math.min(words, DEEP_READ_WORDS);
  const skimWords = Math.max(0, words - DEEP_READ_WORDS);
  const minutes = deepWords / WORDS_PER_MINUTE + skimWords / SKIM_WORDS_PER_MINUTE;
  const rounded = Math.max(1, Math.ceil(minutes));
  return {
    text: `${rounded} min read`,
    minutes: rounded,
  };
}
