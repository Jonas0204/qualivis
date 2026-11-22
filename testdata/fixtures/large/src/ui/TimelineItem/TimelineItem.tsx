import { type ReactNode, useState } from 'react';
import { ColorPicker } from '../ColorPicker/ColorPicker';
import { Inline } from '../Inline/Inline';

type TimelineItemProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function TimelineItem({ children, variant, size }: TimelineItemProps) {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  return (
    <div className="timeline-item">
      <Inline size="small" />
      <ColorPicker />
      <button type="button" onClick={handleOpen}>Open</button>
      {children}
    </div>
  );
}
