import { describe, expect, it } from 'vitest';
import { brightenColor, clusterColor, clusterPaint } from '../color';

/** Fill and stroke of the first clusters. */
const paints = [
    { cluster: 0, fill: 'rgb(224, 199, 246)', stroke: 'rgb(150, 63, 226)' },
    { cluster: 1, fill: 'rgb(218, 246, 199)', stroke: 'rgb(128, 226, 63)' },
    { cluster: 2, fill: 'rgb(246, 199, 199)', stroke: 'rgb(226, 63, 63)' },
    { cluster: 3, fill: 'rgb(192, 213, 245)', stroke: 'rgb(41, 114, 223)' },
    { cluster: 4, fill: 'rgb(245, 220, 192)', stroke: 'rgb(223, 137, 41)' },
    { cluster: 5, fill: 'rgb(179, 244, 196)', stroke: 'rgb(28, 186, 70)' },
    { cluster: 6, fill: 'rgb(243, 210, 173)', stroke: 'rgb(164, 99, 24)' },
];

describe('clusterColor', () => {
    it('takes the colour from the palette', () => {
        expect(clusterColor(0)).toBe('#8321d9');
        expect(clusterColor(3)).toBe('#1d5ebf');
        expect(clusterColor(19)).toBe('#4b5573');
    });

    it('is white from index 20 on', () => {
        expect(clusterColor(20)).toBe('white');
        expect(clusterColor(25)).toBe('white');
    });
});

describe('brightenColor', () => {
    it('brightens the cluster colour to fill and stroke', () => {
        for (const { cluster, fill, stroke } of paints) {
            const color = clusterColor(cluster);
            expect(brightenColor(color, 0.75)).toBe(fill);
            expect(brightenColor(color, 0.15)).toBe(stroke);
        }
    });

    it('keeps white white', () => {
        expect(brightenColor('white', 0.75)).toBe('rgb(255, 255, 255)');
    });

    it('returns the colour itself as rgb when nothing is added', () => {
        expect(brightenColor('#d92121', 0)).toBe('rgb(217, 33, 33)');
    });

    it('rejects colour formats that do not occur', () => {
        expect(() => brightenColor('red', 0.5)).toThrow('Unsupported colour: red');
    });
});

describe('clusterPaint', () => {
    it('paints a node of the component view with fill and stroke of its cluster', () => {
        for (const { cluster, fill, stroke } of paints) {
            expect(clusterPaint(cluster, 'component', true)).toEqual({ fill, stroke });
        }
    });

    it('paints nothing without cluster colours, in the app view or without a cluster', () => {
        expect(clusterPaint(1, 'component', false)).toBeUndefined();
        expect(clusterPaint(1, 'app', true)).toBeUndefined();
        expect(clusterPaint(undefined, 'component', true)).toBeUndefined();
    });

    it('paints cluster 0, which is falsy', () => {
        expect(clusterPaint(0, 'component', true)?.fill).toBe(brightenColor('#8321d9', 0.75));
    });
});
