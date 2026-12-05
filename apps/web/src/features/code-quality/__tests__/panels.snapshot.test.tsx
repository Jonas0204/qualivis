// The code quality panel of every node of the app view and of every component view against the
// snapshots in testdata/snapshots. If a change is intended, update the files with
// `pnpm test:update`.
import { type AnalysisResult, analyzeProject, buildViewModel, graphSettings } from '@qualivis/core';
import { cleanup } from '@testing-library/react';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { createNodeSelection } from '../../../state/selection';
import { selectionAtom } from '../../../state/selectionAtoms';
import { selectViewGraph } from '../../../state/selectViewGraph';
import { loadFixture, snapshotPath, toSnapshotJson } from '../../../test/fixtures';
import { renderWithState } from '../../../test/renderWithState';
import { initial } from '../../../test/TestProvider';
import { CodeQualityPanel } from '../CodeQualityPanel';

const fixtures = ['mini', 'realworld'] as const;

const text = (element: Element | null) => element?.textContent?.replace(/\s+/g, ' ').trim() ?? null;

/** What the panel shows: header, metrics (name, value, meter, explanation) and icons. */
const readPanel = (container: HTMLElement) => ({
    header: text(container.querySelector('h2')),
    metrics: Array.from(container.querySelectorAll('details'), item => {
        const summary = item.querySelector('[data-level]');
        const [name, value] = summary?.querySelectorAll('span') ?? [];
        return {
            name: text(name ?? null),
            description: text(item.querySelector('section > p')),
            value: text(value ?? null),
            valueText: summary?.querySelector('[role="meter"]')?.getAttribute('aria-valuetext'),
            level: summary?.getAttribute('data-level'),
        };
    }),
    icons: Array.from(container.querySelectorAll('[data-class]'), icon => ({
        class: icon.getAttribute('data-class'),
        icon: text(icon.querySelector('[aria-hidden]')),
        description: text(icon.querySelector('[aria-hidden] + div')),
    })),
});

/** The panel of every node of a view, by node id. */
const readPanels = (result: AnalysisResult, componentId: string | undefined) => {
    const viewGraph = selectViewGraph(result, componentId);
    if (!viewGraph) {
        throw new Error(`no graph for ${componentId}`);
    }
    const { nodes } = buildViewModel(viewGraph.graph, {
        view: viewGraph.view,
        sizeMetric: graphSettings.defaultSizeMetric,
        nodeSizesBasedOnMetrics: true,
    });
    return Object.fromEntries(
        nodes.map(node => {
            const { container } = renderWithState(<CodeQualityPanel />, {
                initialValues: [initial(selectionAtom, [createNodeSelection(node)])],
            });
            const panel = readPanel(container);
            cleanup();
            return [node.id, panel];
        })
    );
};

describe.each(fixtures)('code quality panel snapshot: %s', fixture => {
    beforeAll(() => {
        // The view model logs nodes without a report.
        vi.spyOn(console, 'error').mockImplementation(() => {});
    });
    afterAll(() => {
        vi.restoreAllMocks();
    });

    it('shows the same panels in the app view and in every component view', async () => {
        const result = analyzeProject(loadFixture(fixture));
        const componentIds = Object.entries(result.fileMap).flatMap(([fileName, file]) =>
            Object.entries(file.components ?? {}).flatMap(([name, component]) =>
                component.graph?.nodes.length ? [`${fileName}#${name}`] : []
            )
        );

        await expect(
            toSnapshotJson({
                app: readPanels(result, undefined),
                components: Object.fromEntries(
                    componentIds.map(id => [id, readPanels(result, id)])
                ),
            })
        ).toMatchFileSnapshot(snapshotPath(fixture, 'panels.json'));
    });
});
