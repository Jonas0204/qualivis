import { graphSettings, type Node } from '@qualivis/core';
import { type CSSProperties, type MouseEventHandler, type SVGProps, useContext } from 'react';
import { GraphDefsContext } from './graphDefsContext';

type Shape = Pick<Node, 'type' | 'kind' | 'special' | 'returnsJSX'>;

/** Colour family of a node; `special` (React methods) only applies to inner functions. */
const family = ({ type, special }: Shape) =>
    type === 'component' ? 'component' : special ? 'special' : 'function';

const color = (shape: Shape, variant = '') => `var(--qv-graph-${family(shape)}${variant})`;

type NodeShapeProps = {
    node: Shape;
    radius: number;
    selected?: boolean;
    /** Ring colour of a metric warning or error. */
    ring?: 'warn' | 'error';
    /** Cluster colours; they win over type, selection and ring. */
    fill?: string;
    stroke?: string;
    onOverlayClick?: MouseEventHandler<SVGCircleElement>;
};

export const NodeShape = ({
    node,
    radius,
    selected = false,
    ring,
    fill,
    stroke,
    onOverlayClick,
}: NodeShapeProps) => {
    const { hatch } = useContext(GraphDefsContext);
    const ringStyle = { stroke: stroke ?? (ring ? `var(--qv-${ring})` : color(node)) };
    const hatched = node.type === 'component' && node.kind === 'ClassComponent';

    return (
        <>
            <circle
                r={radius}
                style={{ fill: fill ?? color(node, selected ? '-selected' : '-fill') }}
            />
            {/* biome-ignore lint/a11y/noStaticElementInteractions: mouse only like the legacy graph; keyboard access to the nodes follows in P08-S07 */}
            <circle
                r={radius}
                fill={hatched ? `url(#${hatch})` : 'transparent'}
                strokeWidth={
                    selected
                        ? graphSettings.selectedCircleStrokeWidth
                        : graphSettings.circleStrokeWidth
                }
                style={ringStyle}
                onClick={onOverlayClick}
            />
            {node.returnsJSX && (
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

type PreviewShapeProps = Omit<SVGProps<SVGCircleElement>, 'ref'> & { fn: Shape };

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

/** The "..." where the preview circles no longer fit; coloured like a preview of the node type. */
export const previewDotsStyle = (type: Node['type']): CSSProperties => ({
    fill: color({ type }, '-preview'),
    stroke: color({ type }),
    fontSize: 8,
    textAnchor: 'middle',
});
