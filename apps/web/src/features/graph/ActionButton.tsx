import { Button, Icon, Tooltip } from '../../../../../common-components';

type ActionButtonProps = { tooltip: string; icon: string; onClick: () => void };

/** Icon button of the graph action bars. */
export const ActionButton = ({ tooltip, icon, onClick }: ActionButtonProps) => (
    <Tooltip text={tooltip}>
        <Button size="icon" onClick={onClick}>
            <Icon name={icon} />
        </Button>
    </Tooltip>
);
