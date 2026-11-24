/** For each list the items found so far, by the start of their path. */
const foundItems = new WeakMap<readonly unknown[], Map<string, unknown>>();

/**
 * The first item whose path starts with `start`, e.g. '/app/src/Button.' finds
 * '/app/src/Button.tsx'. Many imports ask for the same start, so each answer is kept. The list must
 * not change after the first call and always needs the same `pathOf`.
 */
export const findByPathStart = <Item>(
    items: readonly Item[],
    start: string,
    pathOf: (item: Item) => string
): Item | undefined => {
    let found = foundItems.get(items) as Map<string, Item | undefined> | undefined;
    if (!found) {
        found = new Map();
        foundItems.set(items, found);
    }
    if (found.has(start)) {
        return found.get(start);
    }
    const item = items.find(each => pathOf(each).startsWith(start));
    found.set(start, item);
    return item;
};
