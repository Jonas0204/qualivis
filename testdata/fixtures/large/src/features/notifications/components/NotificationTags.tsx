import { useState } from 'react';
import { ImageGallery } from '../../../shared/components/ImageGallery';
import { ImportStepReview } from '../../../shared/components/ImportStepReview';
import { Icon } from '../../../ui/Icon/Icon';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Text } from '../../../ui/Text/Text';
import type { Notification } from '../types';
import { NotificationActionsMenu } from './NotificationActionsMenu';
import { NotificationSkeletonRow } from './NotificationSkeletonRow';

type NotificationTagsProps = {
  items: Notification[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const NotificationTags = ({ items, onSelect, loading }: NotificationTagsProps) => {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="notification-tags">
      <NotificationActionsMenu />
      <NotificationSkeletonRow label="Notification skeleton row" />
      <IconButton />
      <Icon variant="ghost" />
      <Text variant="secondary">Refresh</Text>
      <ImportStepReview title="Import step review" />
      <ImageGallery items={items} />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </section>
  );
};
