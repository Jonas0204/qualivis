import { type ReactNode, useContext } from 'react';
import { type IconSet, IconSetContext } from './iconSet';

export type QualiIconProviderProps = { icons: IconSet; children: ReactNode };

/**
 * Makes own SVG icons available to every QualiIcon inside, by name. A nested provider adds to the icons
 * of the outer one. Pass a constant set, so that the icons are not merged again on every render.
 */
export const QualiIconProvider = ({ icons, children }: QualiIconProviderProps) => {
    const outer = useContext(IconSetContext);
    return <IconSetContext value={{ ...outer, ...icons }}>{children}</IconSetContext>;
};
