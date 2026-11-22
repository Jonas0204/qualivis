import { type ReactNode, useState } from 'react';
import { TextInput } from '../TextInput/TextInput';

type CardFooterProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function CardFooter({ children, variant, size }: CardFooterProps) {
  const [expanded, setExpanded] = useState(false);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <div className="card-footer">
      <TextInput variant="ghost" />
      {children}
    </div>
  );
}
