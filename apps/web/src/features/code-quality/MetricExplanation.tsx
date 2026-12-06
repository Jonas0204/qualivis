import { css } from '@emotion/css';
import { type MetricRow, qualityMetrics, warningThreshold } from '@qualivis/core';
import { metricExplanations, thresholdKinds } from './metricExplanations';

const explanationStyle = css`
    font-size: 12px;
    line-height: 1.45;
    color: var(--colorText);

    & p {
        margin: 0 0 6px;
    }

    /* The thresholds, always the last paragraph */
    & > p:last-child {
        margin: 0;
        color: var(--colorTextMuted);
    }
`;

const descriptionStyle = css`
    font-weight: 500;
`;

const formulaStyle = css`
    margin: 0 0 6px;
    padding: 6px 8px;
    background-color: var(--colorSurfaceMuted);
    border-left: 3px solid var(--colorPrimary);
    font-family: var(--fontMonospace);
    font-size: 11.5px;
    white-space: pre-wrap;
`;

const notesStyle = css`
    margin: 0 0 6px;
    padding-left: 18px;
`;

/** Up to three decimals, without trailing zeros. */
const formatNumber = (value: number) => String(Math.round(value * 1000) / 1000);

/**
 * What a metric measures, its formula and thresholds. Starts with the short description of the
 * metric.
 */
export const MetricExplanation = ({ row }: { row: MetricRow }) => {
    const explanation = metricExplanations[row.id];
    const thresholds = Object.entries(qualityMetrics[row.id]?.thresholds ?? {});
    const percent = Number.isFinite(row.ratio) ? Math.round(row.ratio * 100) : undefined;

    return (
        <section className={explanationStyle} aria-label={`About ${row.name}`}>
            {row.description && <p className={descriptionStyle}>{row.description}</p>}
            {explanation && (
                <>
                    <p>{explanation.measures}</p>
                    <pre className={formulaStyle}>{explanation.formula.join('\n')}</pre>
                    <ul className={notesStyle}>
                        {explanation.notes.map(note => (
                            <li key={note}>{note}</li>
                        ))}
                    </ul>
                </>
            )}
            <p>
                Threshold here {formatNumber(row.threshold)}
                {percent !== undefined && ` (value ${percent} %)`}: yellow from{' '}
                {formatNumber(row.threshold * warningThreshold)}, red from{' '}
                {formatNumber(row.threshold)}.
                {thresholds.length > 1 &&
                    ` Defaults: ${thresholds
                        .map(([kind, value]) => `${thresholdKinds[kind] ?? kind} ${value}`)
                        .join(', ')}.`}
            </p>
        </section>
    );
};
