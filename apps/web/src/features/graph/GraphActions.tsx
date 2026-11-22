import type { View } from '@qualivis/core';
import { useAtom, useSetAtom } from 'jotai';
import type { CSSProperties } from 'react';
import { Button, Select, Toggle, Tooltip } from '../../../../../common-components';
import { componentIdAtom, fullScreenAtom } from '../../state/viewAtoms';
import { ActionButton } from './ActionButton';
import { sizeMetricOptions } from './useSizeMetric';

type GraphActionsProps = {
    view: View;
    layout: { running: boolean; onStop: () => void };
    cluster: { available: boolean; visible: boolean; onVisibleChange: (visible: boolean) => void };
    sizeMetric: { value: string; onChange: (metric: string) => void };
    zoom: { percent: number; onActualSize: () => void; onFit: () => void };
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

/**
 * Action bars above the graph (legacy graph.component.html:165-218): back and stopping the layout
 * on the left; cluster, size metric, zoom and full screen on the right.
 */
export const GraphActions = ({ view, layout, cluster, sizeMetric, zoom }: GraphActionsProps) => {
    const setComponentId = useSetAtom(componentIdAtom);
    const [fullScreen, setFullScreen] = useAtom(fullScreenAtom);

    return (
        <>
            <div style={styles.left}>
                {view === 'component' && (
                    // useUrlState removes `?id=` from the URL.
                    <ActionButton
                        tooltip="Back to app graph"
                        icon="arrow_back"
                        onClick={() => setComponentId(undefined)}
                    />
                )}
                {/* Not in the legacy app (P08-S09). */}
                {layout.running && (
                    <ActionButton tooltip="Stop layout" icon="stop" onClick={layout.onStop} />
                )}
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
                <Tooltip text="Zoom to 100%">
                    {/* Legacy: below 0.5 % the percent rounds to 0 and showed as 100 %. */}
                    <Button onClick={zoom.onActualSize}>{zoom.percent || 100}%</Button>
                </Tooltip>
                <ActionButton tooltip="Zoom to fit" icon="all_out" onClick={zoom.onFit} />
                <ActionButton
                    tooltip={fullScreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                    icon={fullScreen ? 'fullscreen_exit' : 'fullscreen'}
                    onClick={() => setFullScreen(!fullScreen)}
                />
            </div>
        </>
    );
};
