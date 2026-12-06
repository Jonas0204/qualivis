import { css } from '@emotion/css';
import type { View } from '@qualivis/core';
import { QualiIcon, QualiIconProvider } from '@qualivis/qualicomps';
import { type GraphIconName, graphIcons } from './icons/graphIcons';

type LegendProps = { view: View };
/** `appIcon`: the symbol of the app view, if it differs (inner functions as preview circles). */
type LegendEntry = { label: string; icon: GraphIconName; appIcon?: GraphIconName };

const nodeEntries: LegendEntry[] = [
    { label: 'Function Component', icon: 'graph_function_component' },
    { label: 'Class Component', icon: 'graph_class_component' },
    {
        label: 'Inner React Function',
        icon: 'graph_inner_react_function',
        appIcon: 'graph_inner_react_function_preview',
    },
    {
        label: 'Inner React JSX Function',
        icon: 'graph_inner_react_jsx_function',
        appIcon: 'graph_inner_react_jsx_function_preview',
    },
    {
        label: 'Inner Function',
        icon: 'graph_inner_function',
        appIcon: 'graph_inner_function_preview',
    },
    {
        label: 'Inner JSX Function',
        icon: 'graph_inner_jsx_function',
        appIcon: 'graph_inner_jsx_function_preview',
    },
];

const linkEntries = (view: View): LegendEntry[] =>
    view === 'component'
        ? [{ label: 'Function Use', icon: 'graph_link' }]
        : [
              { label: 'Composition', icon: 'graph_link' },
              { label: 'Inheritance', icon: 'graph_link_dashed' },
          ];

const legendStyle = css`
    position: absolute;
    right: 0;
    bottom: 0;
    width: 196px;
    padding: 14px 16px;
    border-top: var(--borderWidth) solid var(--colorBorder);
    border-left: var(--borderWidth) solid var(--colorBorder);
    border-top-left-radius: var(--radiusLarge);
    background: var(--qv-legend-bg);
    color: var(--colorText);
    cursor: default;
`;

const entriesStyle = css`
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin: 0;
    padding: 0;
    list-style: none;
`;

const headingStyle = css`
    margin: 0 0 8px;
    font-size: 16px;
    font-weight: 400;
`;

const entryStyle = css`
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    font-weight: 300;
`;

export const Legend = ({ view }: LegendProps) => {
    return (
        <div className={legendStyle}>
            <h3 className={headingStyle}>Legend</h3>
            <QualiIconProvider icons={graphIcons}>
                <ul className={entriesStyle}>
                    {[...nodeEntries, ...linkEntries(view)].map(({ label, icon, appIcon }) => (
                        <li key={label} className={entryStyle}>
                            <QualiIcon name={view === 'app' ? (appIcon ?? icon) : icon} size={26} />
                            {label}
                        </li>
                    ))}
                </ul>
            </QualiIconProvider>
        </div>
    );
};
