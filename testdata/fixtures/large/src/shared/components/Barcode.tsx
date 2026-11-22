import { Icon } from '../../ui/Icon/Icon';
import { TextInput } from '../../ui/TextInput/TextInput';
import { Toolbar } from '../../ui/Toolbar/Toolbar';

type BarcodeProps = {
  title?: string;
  compact?: boolean;
};

export function Barcode({ title, compact }: BarcodeProps) {
  return (
    <div className="barcode">
      <Icon variant="ghost" />
      <Toolbar variant="ghost" />
      <TextInput variant="ghost" />
    </div>
  );
}
