import { QualiButton, QualiIcon, QualiTooltip } from '@qualivis/qualicomps';

type ActionButtonProps = { tooltip: string; icon: string; onClick: () => void };

/** Icon button of the graph action bars. */
export const ActionButton = ({ tooltip, icon, onClick }: ActionButtonProps) => (
    <QualiTooltip text={tooltip}>
        <QualiButton size="icon" onClick={onClick}>
            <QualiIcon name={icon} />
        </QualiButton>
    </QualiTooltip>
);
