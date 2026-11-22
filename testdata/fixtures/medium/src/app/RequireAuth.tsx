import { type ReactNode } from 'react';
import { Spinner } from '../ui/Spinner/Spinner';

type RequireAuthProps = {
  children?: ReactNode;
};

export function RequireAuth({ children }: RequireAuthProps) {
  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  return (
    <div className="require-auth">
      <Spinner size="small" />
      {renderEmpty()}
      {children}
    </div>
  );
}
