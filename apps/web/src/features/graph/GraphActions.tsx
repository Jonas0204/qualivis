import { qualityMetrics, type View } from '@qualivis/core';
import { useAtom } from 'jotai';
import type { CSSProperties } from 'react';
import { Select, type SelectOption, Toggle, Tooltip } from '../../../../../common-components';
import { componentIdAtom, fullScreenAtom } from '../../state/viewAtoms';
import { ActionButton } from './ActionButton';
import { StopButton } from './StopButton';
import type { GraphScene } from './scene/GraphScene';
import { ZoomPercentButton } from './ZoomPercentButton';

type GraphActionsProps = {
    scene: Pick<GraphScene, 'running' | 'percent' | 'zoomToFit' | 'zoomTo100' | 'halt'>;
    view: View;
    cluster: { available: boolean; visible: boolean; onVisibleChange: (visible: boolean) => void };
    sizeMetric: { value: string; onChange: (metric: string) => void };
};

const bar: CSSProperties = {
    position: 'absolute',
    top: 8,
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    color: 'var(--colorTextMuted)',
};

const styles = {
    left: { ...bar, left: 8 },
    right: { ...bar, right: 8 },
    clusterToggle: { marginRight: 12 },
    // The width of the legacy mat-select.
    sizeMetric: { width: 180 },
} satisfies Record<string, CSSProperties>;

/** The metrics of the select; component-only metrics make no sense in the component view. */
const sizeMetricOptions = (view: View): SelectOption[] =>
    Object.entries(qualityMetrics)
        .filter(([, metric]) => view === 'app' || !metric.componentOnly)
        .map(([value, metric]) => ({ value, label: metric.name }));

/**
 * Action bars above the graph (legacy graph.component.html:165-218): back and stopping the layout
 * on the left; cluster, size metric, zoom and full screen on the right.
 */
export const GraphActions = ({ scene, view, cluster, sizeMetric }: GraphActionsProps) => {
    const [componentId, setComponentId] = useAtom(componentIdAtom);
    const [fullScreen, setFullScreen] = useAtom(fullScreenAtom);

    return (
        <>
            <div style={styles.left}>
                {componentId !== undefined && (
                    // As in the legacy app not in a project with one component, which shows its
                    // graph without an id. useUrlState removes `?id=` from the URL.
                    <ActionButton
                        tooltip="Back to app graph"
                        icon="arrow_back"
                        onClick={() => setComponentId(undefined)}
                    />
                )}
                <StopButton running={scene.running} onStop={() => scene.halt()} />
            </div>
            <div style={styles.right}>
                {cluster.available && (
                    <Toggle
                        variant="outline"
                        style={styles.clusterToggle}
                        pressed={cluster.visible}
                        onPressedChange={cluster.onVisibleChange}
                    >
                        Toggle cluster
                    </Toggle>
                )}
                <div style={styles.sizeMetric}>
                    <Tooltip text="Node size metric">
                        <Select
                            value={sizeMetric.value}
                            options={sizeMetricOptions(view)}
                            onChange={event => sizeMetric.onChange(event.currentTarget.value)}
                        />
                    </Tooltip>
                </div>
                <ZoomPercentButton percent={scene.percent} onClick={() => scene.zoomTo100()} />
                <ActionButton
                    tooltip="Zoom to fit"
                    icon="all_out"
                    onClick={() => scene.zoomToFit()}
                />
                <ActionButton
                    tooltip={fullScreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                    icon={fullScreen ? 'fullscreen_exit' : 'fullscreen'}
                    onClick={() => setFullScreen(!fullScreen)}
                />
            </div>
        </>
    );
};
