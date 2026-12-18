import readingTime from "reading-time";

// Average reading speed for blog prose, in words per minute. The library
// default of 200 reported 14 min for a post that reads in about 10.
const WORDS_PER_MINUTE = 250;

/**
 * Strips MDX-specific syntax (frontmatter, import/export statements, MDX
 * comments) from content before calculating reading time.
 *
 * MDX comments hold the image placeholders and are never rendered, so they
 * must not count as text. Counting them added minutes to posts in progress.
 */
function stripMdxSyntax(content: string): string {
  // Strip YAML frontmatter (--- ... ---)
  const withoutFrontmatter = content.replace(/^---[\s\S]*?---\n?/, "");
  // Strip import/export statements
  const withoutImports = withoutFrontmatter.replace(
    /^(import|export)\s+.*$/gm,
    ""
  );
  // Strip MDX comments ({/* ... */} style), including image placeholders
  const withoutComments = withoutImports.replace(/\{\/\*[\s\S]*?\*\/\}/g, "");
  return withoutComments;
}

export function computeReadingTime(
  markdownContent: string
): { text: string; minutes: number } {
  const cleaned = stripMdxSyntax(markdownContent);
  const stats = readingTime(cleaned, { wordsPerMinute: WORDS_PER_MINUTE });
  return {
    text: stats.text,
    minutes: Math.max(1, Math.round(stats.minutes)),
  };
}
