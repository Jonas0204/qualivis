import { memo, useState } from 'react';
import { Icon } from '../../ui/Icon/Icon';

type MapViewProps = {
  title?: string;
  compact?: boolean;
};

export const MapView = memo(function MapView({ title, compact }: MapViewProps) {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  return (
    <div className="map-view">
      <Icon variant="ghost" />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </div>
  );
});
