import { useAtomValue } from 'jotai';
import { GraphPage } from '../features/graph/GraphPage';
import { UploadView } from '../features/upload/UploadView';
import { viewModeAtom } from '../state/viewAtoms';
import { AnalysisProgress } from './AnalysisProgress';
import { AppShell } from './AppShell';
import { useDebugConsole } from './useDebugConsole';
import { useUrlState } from './useUrlState';

export const App = () => {
    const viewMode = useAtomValue(viewModeAtom);
    useUrlState();
    useDebugConsole();

    return (
        <AppShell>
            {viewMode === 'graph' && <AnalysisProgress />}
            {viewMode === 'upload' && <UploadView />}
            {viewMode === 'graph' && <GraphPage />}
        </AppShell>
    );
};
