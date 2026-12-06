import { css } from '@emotion/css';
import type { Unit } from '@qualivis/core';
import { useAtomValue } from 'jotai';
import { selectedIconsAtom, selectedUnitAtom } from '../../state/selectionAtoms';
import { fullScreenAtom } from '../../state/viewAtoms';
import { IconDescription } from './IconDescription';
import { MetricList } from './MetricList';

const panelStyle = css`
    /* The side column of the graph page with the code quality panel */
    flex: 0 0 575px;
    overflow: auto;
    padding: 12px;
    border-left: var(--borderWidth) solid var(--colorBorder);
    background: var(--colorSurface);

    &[hidden] {
        display: none;
    }
`;

const headerStyle = css`
    margin: 0 0 12px;
    font: var(--headingWeight) 16px / 28px var(--fontHeading);
    cursor: default;
`;

const nameStyle = css`
    font: 400 15px / 24px var(--fontBody);
    color: var(--colorTextMuted);
`;

const hintsStyle = css`
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin: 16px 0 0;
    padding: 0;
    list-style: none;
`;

/** A class component shows the metrics of the whole class. */
const isAggregate = (unit: Unit) => unit.type === 'component' && unit.kind === 'ClassComponent';

/**
 * The side column with the metrics and hints of the selected unit. Full screen hides it and
 * keeps it mounted.
 */
export const CodeQualityPanel = () => {
    const fullScreen = useAtomValue(fullScreenAtom);
    const unit = useAtomValue(selectedUnitAtom);
    const icons = useAtomValue(selectedIconsAtom);

    return (
        <aside className={panelStyle} aria-label="Code quality" hidden={fullScreen}>
            <h2 className={headerStyle}>
                Code Quality
                {/* The name only with metrics. */}
                {unit?.metrics && (
                    <span className={nameStyle}>
                        {' '}
                        {unit.label}
                        {isAggregate(unit) ? ' (aggregate)' : ''}
                    </span>
                )}
            </h2>
            <MetricList />
            {icons.length > 0 && (
                <ul className={hintsStyle} aria-label="Hints">
                    {icons.map((icon, index) => (
                        <li
                            // Two icons of a node can have the same kind and text.
                            key={`${index} ${icon.icon} ${icon.description.text}`}
                            data-class={icon.class}
                        >
                            <IconDescription icon={icon} />
                        </li>
                    ))}
                </ul>
            )}
        </aside>
    );
};
