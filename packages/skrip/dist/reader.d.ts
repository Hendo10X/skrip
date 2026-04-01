import type { ContentItem, Collection, CollectionMeta } from './types.js';
/**
 * List all collections (subdirectories containing .md files) in the content directory.
 */
export declare function getCollections(contentDir?: string): Promise<CollectionMeta[]>;
/**
 * Get all items in a collection, sorted alphabetically by slug.
 */
export declare function getCollection(name: string, contentDir?: string): Promise<Collection | null>;
/**
 * Get a single content item by collection name and slug.
 */
export declare function getItem(collection: string, slug: string, contentDir?: string): Promise<ContentItem | null>;
//# sourceMappingURL=reader.d.ts.map