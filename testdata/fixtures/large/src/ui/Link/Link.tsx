import { type ReactNode, useState } from 'react';
import { Text } from '../Text/Text';

type LinkProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function Link({ children, variant, size }: LinkProps) {
  const [page, setPage] = useState(0);

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  return (
    <div className="link">
      <Text variant="secondary">Reject</Text>
      <button type="button" onClick={handleNextPage}>Next</button>
      {children}
    </div>
  );
}
