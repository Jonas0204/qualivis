import { css, cx } from '@emotion/css';
import { type MetricId, metricIds, qualityMetrics, type View } from '@qualivis/core';
import { QualiSelect, QualiToggle, QualiTooltip, type SelectOption } from '@qualivis/qualicomps';
import { useAtom } from 'jotai';
import { componentIdAtom } from '../../state/componentIdAtom';
import { fullScreenAtom } from '../../state/viewAtoms';
import { ActionButton } from './ActionButton';
import { StopButton } from './StopButton';
import type { GraphScene } from './scene/GraphScene';
import { ZoomPercentButton } from './ZoomPercentButton';

type GraphActionsProps = {
    scene: Pick<GraphScene, 'running' | 'percent' | 'zoomToFit' | 'zoomTo100' | 'halt'>;
    view: View;
    cluster: { available: boolean; visible: boolean; onVisibleChange: (visible: boolean) => void };
    sizeMetric: { value: MetricId; onChange: (metric: MetricId) => void };
};

const barStyle = css`
    position: absolute;
    top: 8px;
    display: flex;
    align-items: center;
    gap: 4px;
    color: var(--colorTextMuted);
`;

const leftStyle = cx(barStyle, css`left: 8px;`);
const rightStyle = cx(barStyle, css`right: 8px;`);

const clusterToggleStyle = css`
    margin-right: 12px;
`;

/** The width of the select field. */
const sizeMetricStyle = css`
    width: 180px;
`;

/** The metrics of the select; component-only metrics make no sense in the component view. */
const sizeMetricOptions = (view: View): SelectOption[] =>
    metricIds
        .filter(id => view === 'app' || !qualityMetrics[id].componentOnly)
        .map(id => ({ value: id, label: qualityMetrics[id].name }));

/**
 * Action bars above the graph: back and stopping the layout
 * on the left; cluster, size metric, zoom and full screen on the right.
 */
export const GraphActions = ({ scene, view, cluster, sizeMetric }: GraphActionsProps) => {
    const [componentId, setComponentId] = useAtom(componentIdAtom);
    const [fullScreen, setFullScreen] = useAtom(fullScreenAtom);

    return (
        <>
            <div className={leftStyle}>
                {view === 'component' && componentId !== undefined && (
                    // Not in a project with one component, which shows its graph without an id,
                    // nor for an id the analysis does not know, which shows the app view.
                    <ActionButton
                        tooltip="Back to app graph"
                        icon="arrow_back"
                        onClick={() => setComponentId(undefined)}
                    />
                )}
                <StopButton running={scene.running} onStop={() => scene.halt()} />
            </div>
            <div className={rightStyle}>
                {cluster.available && (
                    <QualiToggle
                        variant="outline"
                        className={clusterToggleStyle}
                        pressed={cluster.visible}
                        onPressedChange={cluster.onVisibleChange}
                    >
                        Toggle cluster
                    </QualiToggle>
                )}
                <div className={sizeMetricStyle}>
                    <QualiTooltip text="Node size metric">
                        <QualiSelect
                            value={sizeMetric.value}
                            options={sizeMetricOptions(view)}
                            onChange={event =>
                                sizeMetric.onChange(event.currentTarget.value as MetricId)
                            }
                        />
                    </QualiTooltip>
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
