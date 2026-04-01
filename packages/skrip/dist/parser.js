function parseValue(str) {
    const s = str.trim();
    if (s === 'true')
        return true;
    if (s === 'false')
        return false;
    if (s === 'null' || s === '~' || s === '')
        return null;
    if (/^-?\d+$/.test(s))
        return parseInt(s, 10);
    if (/^-?\d+\.\d+$/.test(s))
        return parseFloat(s);
    if (s.startsWith('[') && s.endsWith(']')) {
        const inner = s.slice(1, -1).trim();
        if (!inner)
            return [];
        return inner.split(',').map((item) => {
            const t = item.trim();
            return parseValue(t.replace(/^["']|["']$/g, ''));
        });
    }
    return s.replace(/^["']|["']$/g, '');
}
function parseYaml(str) {
    const result = {};
    for (const line of str.split('\n')) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#'))
            continue;
        const colonIdx = trimmed.indexOf(':');
        if (colonIdx === -1)
            continue;
        const key = trimmed.slice(0, colonIdx).trim();
        const valueStr = trimmed.slice(colonIdx + 1).trim();
        result[key] = parseValue(valueStr);
    }
    return result;
}
/**
 * Parse a markdown string with YAML frontmatter.
 * Returns the parsed frontmatter as `data` and the markdown body as `content`.
 *
 * @example
 * const { data, content } = parseFrontmatter(raw)
 * console.log(data.title) // "My Post"
 */
export function parseFrontmatter(raw) {
    const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
    if (!match)
        return { data: {}, content: raw.trim() };
    return {
        data: parseYaml(match[1]),
        content: match[2].trim(),
    };
}
//# sourceMappingURL=parser.js.map