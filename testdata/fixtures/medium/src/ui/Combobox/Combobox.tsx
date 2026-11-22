import { type ReactNode } from 'react';
import { Image } from '../Image/Image';
import { Inline } from '../Inline/Inline';
import { Popover } from '../Popover/Popover';
import { TextInput } from '../TextInput/TextInput';

type ComboboxProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Combobox = ({ children, variant, size }: ComboboxProps) => {
  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  return (
    <div className="combobox">
      <Popover />
      <TextInput size="small" />
      <Image variant="ghost" />
      <Inline variant="ghost" />
      <span className={'dot dot-' + pickColor('open')} />
      <span className="count">{formatCount(1250)}</span>
      {children}
    </div>
  );
};
