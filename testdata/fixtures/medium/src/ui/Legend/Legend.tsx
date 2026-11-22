import { memo, type ReactNode } from 'react';
import { Tag } from '../Tag/Tag';
import { TextArea } from '../TextArea/TextArea';

type LegendProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Legend = memo(function Legend({ children, variant, size }: LegendProps) {
  return (
    <div className="legend">
      <TextArea size="small" />
      <Tag size="small">Reject</Tag>
      {children}
    </div>
  );
});
