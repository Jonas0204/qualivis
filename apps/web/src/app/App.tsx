import { useAtomValue } from 'jotai';
import { Progress } from '../../../../common-components';
import { GraphPage } from '../features/graph/GraphPage';
import { UploadView } from '../features/upload/UploadView';
import { analysisProgressAtom } from '../state/analysisAtoms';
import { viewModeAtom } from '../state/viewAtoms';
import { AppShell } from './AppShell';
import { useDebugConsole } from './useDebugConsole';
import { useUrlState } from './useUrlState';

export const App = () => {
    const viewMode = useAtomValue(viewModeAtom);
    const progress = useAtomValue(analysisProgressAtom);
    useUrlState();
    useDebugConsole();

    return (
        <AppShell>
            {viewMode === 'graph' && progress !== undefined && (
                <Progress
                    value={progress}
                    label="Analysis"
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        zIndex: 3,
                        height: 4,
                        borderRadius: 0,
                    }}
                />
            )}
            {viewMode === 'upload' && <UploadView />}
            {viewMode === 'graph' && <GraphPage />}
        </AppShell>
    );
};
