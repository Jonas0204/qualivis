import { useSyncExternalStore } from 'react';
import { ActionButton } from './ActionButton';
import type { Store } from './scene/store';

type StopButtonProps = { running: Store<boolean>; onStop: () => void };

/** Stops the layout; shown only while it runs. Not in the legacy app (P08-S09). */
export const StopButton = ({ running, onStop }: StopButtonProps) => {
    const shown = useSyncExternalStore(running.subscribe, running.get);
    return shown && <ActionButton tooltip="Stop layout" icon="stop" onClick={onStop} />;
};
