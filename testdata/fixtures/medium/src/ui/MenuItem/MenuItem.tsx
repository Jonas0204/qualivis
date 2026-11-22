import { type ReactNode, useState } from 'react';

type MenuItemProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function MenuItem({ children, variant, size }: MenuItemProps) {
  const [page, setPage] = useState(0);

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  return (
    <div className="menu-item">
      <button type="button" onClick={handleNextPage}>Next</button>
      {children}
    </div>
  );
}
