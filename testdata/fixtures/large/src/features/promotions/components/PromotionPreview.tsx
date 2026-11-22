import { useState } from 'react';
import { WidgetFrame } from '../../../shared/components/WidgetFrame';
import { Badge } from '../../../ui/Badge/Badge';
import { Button } from '../../../ui/Button/Button';
import { Text } from '../../../ui/Text/Text';
import { PromotionPicker } from '../forms/PromotionPicker';
import type { Promotion } from '../types';

type PromotionPreviewProps = {
  item: Promotion;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const PromotionPreview = ({ item, onSelect, compact }: PromotionPreviewProps) => {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  return (
    <article className="promotion-preview">
      <PromotionPicker />
      <Button variant="secondary">Duplicate</Button>
      <Text variant="secondary">Assign</Text>
      <Badge variant="secondary">Reject</Badge>
      <WidgetFrame title="Widget frame" />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </article>
  );
};
