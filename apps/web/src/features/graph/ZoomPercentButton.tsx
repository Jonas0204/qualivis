import { useSyncExternalStore } from 'react';
import { Button, Tooltip } from '../../../../../common-components';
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
        <Tooltip text="Zoom to 100%">
            {/* Legacy: below 0.5 % the percent rounds to 0 and showed as 100 %. */}
            <Button onClick={onClick}>{value || 100}%</Button>
        </Tooltip>
    );
};
