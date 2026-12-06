import { css } from '@emotion/css';
import { graphSettings, type Unit } from '@qualivis/core';
import { type SVGProps, useContext } from 'react';
import { GraphDefsContext } from './graphDefsContext';

/** What the shape of a node depends on; the legend draws shapes without a unit. */
type Shape =
    | { type: 'component'; kind?: Unit['kind'] }
    | { type: 'innerFunction'; special?: boolean; returnsJSX?: boolean };

/** Colour family of a node; `special` (React methods) only applies to inner functions. */
const family = (shape: Shape) =>
    shape.type === 'component' ? 'component' : shape.special ? 'special' : 'function';

const color = (shape: Shape, variant = '') => `var(--qv-graph-${family(shape)}${variant})`;

type NodeShapeProps = {
    node: Shape;
    radius: number;
    selected?: boolean;
    /** Cluster colours; they win over type and selection. */
    fill?: string;
    stroke?: string;
};

export const NodeShape = ({ node, radius, selected = false, fill, stroke }: NodeShapeProps) => {
    const { hatch } = useContext(GraphDefsContext);
    const ringStyle = { stroke: stroke ?? color(node) };
    const hatched = node.type === 'component' && node.kind === 'ClassComponent';

    return (
        <>
            <circle
                r={radius}
                // The fading sets --qv-node-fill on indirect nodes (writeNodeFade).
                style={{
                    fill: `var(--qv-node-fill, ${fill ?? color(node, selected ? '-selected' : '-fill')})`,
                }}
            />
            <circle
                data-part="overlay"
                r={radius}
                fill={hatched ? `url(#${hatch})` : 'transparent'}
                strokeWidth={
                    selected
                        ? graphSettings.selectedCircleStrokeWidth
                        : graphSettings.circleStrokeWidth
                }
                style={ringStyle}
            />
            {node.type === 'innerFunction' && node.returnsJSX && (
                <circle
                    r={radius - 3}
                    fill="none"
                    strokeWidth={graphSettings.circleStrokeWidth}
                    style={ringStyle}
                />
            )}
        </>
    );
};

type PreviewShapeProps = Omit<SVGProps<SVGCircleElement>, 'ref'> & {
    fn: Extract<Shape, { type: 'innerFunction' }>;
};

/** A function as small circle around its app view node; the legend draws it node-sized, too. */
export const PreviewShape = ({ fn, style, ...circle }: PreviewShapeProps) => (
    <circle
        {...circle}
        style={{
            fill: color(fn, fn.returnsJSX ? '-preview-jsx' : '-preview'),
            stroke: color(fn),
            ...style,
        }}
    />
);

/** The "..." where the preview circles no longer fit; coloured like a function preview. */
export const previewDotsStyle = css`
    fill: ${color({ type: 'innerFunction' }, '-preview')};
    stroke: ${color({ type: 'innerFunction' })};
    font-size: 8px;
    text-anchor: middle;
`;
