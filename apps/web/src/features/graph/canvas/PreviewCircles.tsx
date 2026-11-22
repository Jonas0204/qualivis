import {
    graphSettings,
    type Node,
    previewCircles,
    previewDots,
    type VisualNode,
} from '@qualivis/core';
import type { MouseEvent as ReactMouseEvent } from 'react';
import { PreviewShape, previewDotsStyle } from './NodeShape';

type PreviewCirclesProps = {
    node: VisualNode;
    onClick?: (fn: Node, node: VisualNode, event: ReactMouseEvent<SVGCircleElement>) => void;
};

/** The functions of an app view node as small circles around it, and "..." where they no longer fit. */
export const PreviewCircles = ({ node, onClick }: PreviewCirclesProps) => {
    const functions = node.functions ?? [];
    const circles = previewCircles(node.width, functions);
    const dots = previewDots(node.width, functions);
    // The "..." sits at the first hidden circle and takes the colours of its function.
    const dotsType = functions[circles.findIndex(circle => circle.hidden)]?.type;

    return (
        <>
            {circles.map((circle, index) => {
                const fn = functions[index];
                return (
                    fn && (
                        <PreviewShape
                            // Index as key: the circles keep the order of the functions.
                            key={index}
                            fn={fn}
                            r={graphSettings.previewCircleRadius}
                            cx={circle.cx}
                            cy={circle.cy}
                            strokeWidth={graphSettings.circleStrokeWidth}
                            opacity={0.5}
                            style={circle.hidden ? { display: 'none' } : undefined}
                            onClick={onClick && (event => onClick(fn, node, event))}
                        >
                            <title>{circle.id}</title>
                        </PreviewShape>
                    )
                );
            })}
            {dots && (
                <text x={dots.x} y={dots.y} opacity={0.5} style={previewDotsStyle(dotsType)}>
                    ...
                </text>
            )}
        </>
    );
};
