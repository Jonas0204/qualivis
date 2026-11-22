import { memo } from 'react';
import { NoteEditor } from '../../../shared/components/NoteEditor';
import { SignaturePad } from '../../../shared/components/SignaturePad';
import { Icon } from '../../../ui/Icon/Icon';
import { IconButton } from '../../../ui/IconButton/IconButton';
import type { PriceList, PriceListInput } from '../types';

type PriceListPickerProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: PriceListInput) => void;
};

export const PriceListPicker = memo(function PriceListPicker({ value, onChange, onSubmit }: PriceListPickerProps) {
  return (
    <form className="price-list-picker">
      <Icon variant="ghost" />
      <IconButton size="small" />
      <SignaturePad />
      <NoteEditor title="Note editor" />
    </form>
  );
});
