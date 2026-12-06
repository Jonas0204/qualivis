import { css } from '@emotion/css';
import type { ReactNode } from 'react';
import { Toolbar } from './Toolbar';

const shellStyle = css`
    /* Page layout: sticky toolbar above the content area */
    display: flex;
    flex-direction: column;
    height: 100%;
`;

const contentStyle = css`
    flex: 1;
    position: relative;
    overflow: hidden;
`;

type AppShellProps = { children: ReactNode };

/** Page layout: sticky toolbar above the content area. */
export const AppShell = ({ children }: AppShellProps) => (
    <div className={shellStyle}>
        <Toolbar />
        <div className={contentStyle}>{children}</div>
    </div>
);
