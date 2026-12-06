import type { VisualIcon } from '@qualivis/core';
import { QualiAlert } from '@qualivis/qualicomps';

const variantOf = { warn: 'warning', error: 'danger' } as const;

/**
 * A hint for an icon of the node: the icon in the colour of its class and the text, with the link
 * as "text (see <a>href</a>)".
 */
export const IconDescription = ({ icon }: { icon: VisualIcon }) => {
    const { text, link } = icon.description;
    return (
        <QualiAlert variant={variantOf[icon.class]} icon={icon.icon}>
            {text}
            {link && (
                <>
                    {' (see '}
                    <a href={link.href} target="_blank" rel="noopener noreferrer">
                        {link.href}
                    </a>
                    {')'}
                </>
            )}
        </QualiAlert>
    );
};
