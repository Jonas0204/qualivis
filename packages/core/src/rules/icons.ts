import type { Metrics, Unit } from '../model/analysis';
import { metricIds } from '../model/qualityMetrics';
import { deprecatedMethods } from '../model/specialMethods';
import { resolveThreshold, thresholdLevel } from './thresholds';

/** Text of an icon with an optional link. */
export type IconDescription = { text: string; link?: { href: string } };

/** An icon of a graph node with its hint text. */
export type VisualIcon = { icon: string; class: 'warn' | 'error'; description: IconDescription };

/** The description as plain text, with the link as "(see href)". */
export const describeIconText = (d: IconDescription): string =>
    d.link ? `${d.text} (see ${d.link.href})` : d.text;

const thresholdTexts = {
    component: {
        warn: 'This component almost exceeds at least one metric threshold. A solution might be to split it into smaller components.',
        error: 'This component exceeds at least one metric threshold. A solution might be to split it into smaller components.',
    },
    function: {
        warn: 'This function almost exceeds at least one metric threshold. A solution might be to split it into smaller functions.',
        error: 'This function exceeds at least one metric threshold. A solution might be to split it into smaller functions.',
    },
};

/** Warning or error over all metrics; the first exceeded threshold ends the check. */
const thresholdIcon = (node: Unit, metrics: Metrics): VisualIcon | undefined => {
    let hasWarning = false;
    let hasError = false;
    for (const id of metricIds) {
        const threshold = resolveThreshold(id, node);
        if (threshold === undefined) {
            continue;
        }
        const level = thresholdLevel(metrics[id] ?? Number.NaN, threshold);
        if (level === 'warn') {
            hasWarning = true;
        } else if (level === 'error') {
            hasError = true;
            break;
        }
    }
    const texts = node.type === 'component' ? thresholdTexts.component : thresholdTexts.function;
    if (hasError) {
        return { icon: 'warning', class: 'error', description: { text: texts.error } };
    }
    return hasWarning
        ? { icon: 'warning', class: 'warn', description: { text: texts.warn } }
        : undefined;
};

/**
 * Icons of a unit in this order: thresholds, empty or helper function, JSX, inheritance,
 * deprecated lifecycle method. None without metrics.
 */
export const getNodeIcons = (node: Unit): VisualIcon[] => {
    const { metrics } = node;
    if (!metrics) {
        return [];
    }
    const icons: VisualIcon[] = [];
    const threshold = thresholdIcon(node, metrics);
    if (threshold) {
        icons.push(threshold);
    }

    if (metrics.logicalLoc === 0) {
        icons.push({
            icon: 'delete',
            class: 'warn',
            description: { text: 'Empty functions should be removed' },
        });
    } else if (
        node.type === 'innerFunction' &&
        node.kind === 'ClassComponent' &&
        !node.isUsingThis &&
        !node.returnsJSX
    ) {
        icons.push({
            icon: 'content_cut',
            class: 'warn',
            description: {
                text: 'This function has no this reference and should be extracted into a helper function.',
            },
        });
    }

    if (node.type === 'innerFunction' && node.returnsJSX && node.id !== 'render') {
        icons.push({
            icon: 'content_cut',
            class: 'warn',
            description: {
                text: 'Functions returning JSX should be components (except for the render function in class components)',
            },
        });
    }

    if (node.type === 'component' && node.extends) {
        icons.push({
            icon: 'device_hub',
            class: 'warn',
            description: {
                text: 'Component composition is recommended over inheritance.',
                link: { href: 'https://reactjs.org/docs/composition-vs-inheritance.html' },
            },
        });
    }

    if (
        node.type === 'innerFunction' &&
        node.kind === 'ClassComponent' &&
        deprecatedMethods.includes(node.id)
    ) {
        icons.push({
            icon: 'report',
            class: 'warn',
            description: {
                text: 'Deprecated React lifecycle method',
                link: {
                    href: 'https://reactjs.org/docs/react-component.html#legacy-lifecycle-methods',
                },
            },
        });
    }

    return icons;
};
