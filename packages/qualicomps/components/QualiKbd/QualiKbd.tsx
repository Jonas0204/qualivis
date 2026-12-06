import type { ReactNode } from 'react';
import { kbdStyle } from './QualiKbd.styles';

type KbdProps = { children: ReactNode };

/** A key or shortcut, e.g. `<QualiKbd>Ctrl</QualiKbd> <QualiKbd>K</QualiKbd>`. */
export const QualiKbd = ({ children }: KbdProps) => <kbd className={kbdStyle}>{children}</kbd>;
