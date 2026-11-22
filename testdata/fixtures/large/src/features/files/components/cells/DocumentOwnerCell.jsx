import { PermissionGate } from '../../../../shared/components/PermissionGate';
import { WidgetFrame } from '../../../../shared/components/WidgetFrame';
import { Button } from '../../../../ui/Button/Button';
import { Text } from '../../../../ui/Text/Text';

export const DocumentOwnerCell = ({ value }) => {
  return (
    <span className="document-owner-cell">
      <Button variant="secondary">Send</Button>
      <Text variant="secondary">Cancel</Text>
      <PermissionGate title="Permission gate" />
      <WidgetFrame title="Widget frame" />
    </span>
  );
};
