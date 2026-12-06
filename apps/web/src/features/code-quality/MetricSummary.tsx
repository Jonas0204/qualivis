import { css } from '@emotion/css';
import type { MetricRow } from '@qualivis/core';
import { type MeterVariant, QualiMeter } from '@qualivis/qualicomps';

const summaryStyle = css`
    /* Fills the summary line of the accordion, next to its arrow. */
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
`;

const labelsStyle = css`
    display: flex;
    justify-content: space-between;
    gap: 12px;
    font-size: 13px;
`;

const nameStyle = css`
    font-weight: 500;
`;

const valueStyle = css`
    font-family: var(--fontMonospace);
    font-weight: 600;
`;

const variantOf: Record<MetricRow['level'], MeterVariant> = {
    ok: 'success',
    warn: 'warning',
    error: 'danger',
};

/**
 * One metric in one line: name and value over a bar that fills
 * to value / threshold, at most 100 %, green, from 80 % yellow, from 100 % red.
 */
export const MetricSummary = ({ row }: { row: MetricRow }) => {
    const hasValue = row.value !== undefined && row.value !== null;
    // No text for a value the report lacks.
    const value = hasValue ? String(row.value) : '';
    return (
        <div className={summaryStyle} data-level={row.level}>
            <div className={labelsStyle}>
                <span className={nameStyle}>{row.name}</span>
                <span className={valueStyle}>{value}</span>
            </div>
            <QualiMeter
                label={row.name}
                value={Number(row.value)}
                max={row.threshold}
                valueText={hasValue ? `${row.value}/${row.threshold}` : undefined}
                variant={variantOf[row.level]}
            />
        </div>
    );
};
