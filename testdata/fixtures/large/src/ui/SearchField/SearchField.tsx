import { forwardRef, type ReactNode, useState } from 'react';
import { Icon } from '../Icon/Icon';
import { Image } from '../Image/Image';
import { TextInput } from '../TextInput/TextInput';

type SearchFieldProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const SearchField = forwardRef<HTMLElement, SearchFieldProps>(({ children, variant, size }, ref) => {
  const [open, setOpen] = useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  return (
    <div className="search-field" ref={ref}>
      <TextInput variant="ghost" />
      <Icon variant="ghost" />
      <Image size="small" />
      {children}
    </div>
  );
});
