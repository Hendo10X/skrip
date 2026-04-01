export interface ContentItem {
    slug: string;
    collection: string;
    data: Record<string, unknown>;
    content: string;
    raw: string;
}
export interface CollectionMeta {
    name: string;
    count: number;
}
export interface Collection {
    name: string;
    count: number;
    items: ContentItem[];
}
//# sourceMappingURL=types.d.ts.map