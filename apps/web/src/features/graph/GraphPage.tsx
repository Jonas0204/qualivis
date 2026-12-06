import { css } from '@emotion/css';
import { CodeQualityPanel } from '../code-quality/CodeQualityPanel';
import { GraphView } from './GraphView';

const pageStyle = css`
    /* Graph and side column side by side */
    display: flex;
    height: 100%;
    overflow: hidden;
`;

/**
 * The graph page: graph | code quality side by side. Each component sizes itself in the row; full
 * screen hides the panel, and GraphView fits the graph in afterwards.
 */
export const GraphPage = () => (
    <div className={pageStyle}>
        <GraphView />
        <CodeQualityPanel />
    </div>
);
