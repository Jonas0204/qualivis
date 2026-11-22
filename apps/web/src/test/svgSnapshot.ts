/** Numbers with many decimals, e.g. `20.342144725641095` or `1.49e-15`, to three decimals. */
const rounded = (value: string) =>
    value.replace(/-?\d*\.\d+(?:e-?\d+)?/g, n => String(Number(Number(n).toFixed(3))));

/**
 * Markup of an element for snapshots: one element or text per line, attributes and style
 * declarations sorted, numbers rounded. The scene writes attributes after React, so their order
 * would change the snapshot without a change of what is drawn.
 */
export const svgMarkup = (root: Element): string => {
    const lines: string[] = [];
    const attributesOf = (element: Element) =>
        Array.from(element.attributes, ({ name, value }) => {
            const sorted =
                name === 'style'
                    ? value
                          .split(';')
                          .map(part => part.trim())
                          .filter(Boolean)
                          .sort()
                          .join('; ')
                    : value;
            return ` ${name}="${rounded(sorted)}"`;
        })
            .sort()
            .join('');
    const visit = (node: Node, depth: number) => {
        const indent = '  '.repeat(depth);
        if (node.nodeType === node.TEXT_NODE) {
            const text = node.textContent?.trim();
            if (text) {
                lines.push(`${indent}${text}`);
            }
            return;
        }
        if (!(node instanceof Element)) {
            return;
        }
        const open = `${indent}<${node.tagName}${attributesOf(node)}`;
        if (node.childNodes.length === 0) {
            lines.push(`${open} />`);
            return;
        }
        lines.push(`${open}>`);
        for (const child of node.childNodes) {
            visit(child, depth + 1);
        }
        lines.push(`${indent}</${node.tagName}>`);
    };
    visit(root, 0);
    return `${lines.join('\n')}\n`;
};
