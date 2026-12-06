import { QualiButton, QualiTooltip } from '@qualivis/qualicomps';
import { useSyncExternalStore } from 'react';
import { countEvent } from '../../lib/perfStats';
import type { Store } from './scene/store';

type ZoomPercentButtonProps = { percent: Store<number>; onClick: () => void };

/**
 * The zoom level, which zooms to 100 % on click. Its own component, so that a zoom renders only
 * this button and not the action bar around it.
 */
export const ZoomPercentButton = ({ percent, onClick }: ZoomPercentButtonProps) => {
    countEvent('render.ZoomPercentButton');
    const value = useSyncExternalStore(percent.subscribe, percent.get);
    return (
        <QualiTooltip text="Zoom to 100%">
            <QualiButton onClick={onClick}>{value}%</QualiButton>
        </QualiTooltip>
    );
};
