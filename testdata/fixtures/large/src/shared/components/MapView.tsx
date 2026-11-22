import { memo } from 'react';
import { Icon } from '../../ui/Icon/Icon';

type MapViewProps = {
  title?: string;
  compact?: boolean;
};

export const MapView = memo(function MapView({ title, compact }: MapViewProps) {
  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  return (
    <div className="map-view">
      <Icon variant="ghost" />
    </div>
  );
});
