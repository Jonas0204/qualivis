import { cx } from '@emotion/css';
import { useContext } from 'react';
import { IconSetContext } from './iconSet';
import { iconStyle } from './QualiIcon.styles';

export type QualiIconProps = {
    /** Name of an own icon from a QualiIconProvider, otherwise a Material Icons ligature (`settings`). */
    name: string;
    /** Edge length in px (default 20). */
    size?: number;
    className?: string;
};

/**
 * An icon by name: an own SVG icon if a QualiIconProvider above has one of that name, otherwise the
 * Material icon as a ligature (the host page loads the font, the web app in styles/fonts.css).
 * Decorative, so screen readers skip it.
 */
export const QualiIcon = ({ name, size, className }: QualiIconProps) => {
    const svg = useContext(IconSetContext)[name];
    const style = size === undefined ? undefined : { fontSize: size };

    return svg ? (
        <svg
            className={cx('qc-icon', iconStyle, className)}
            viewBox={svg.viewBox}
            aria-hidden="true"
            style={style}
        >
            {svg.content}
        </svg>
    ) : (
        <span className={cx('qc-icon', iconStyle, className)} aria-hidden="true" style={style}>
            {name}
        </span>
    );
};
