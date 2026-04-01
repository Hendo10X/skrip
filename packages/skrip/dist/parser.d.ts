export interface ParsedContent {
    data: Record<string, unknown>;
    content: string;
}
/**
 * Parse a markdown string with YAML frontmatter.
 * Returns the parsed frontmatter as `data` and the markdown body as `content`.
 *
 * @example
 * const { data, content } = parseFrontmatter(raw)
 * console.log(data.title) // "My Post"
 */
export declare function parseFrontmatter(raw: string): ParsedContent;
//# sourceMappingURL=parser.d.ts.map