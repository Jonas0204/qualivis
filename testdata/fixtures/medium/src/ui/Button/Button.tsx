import { forwardRef, type ReactNode, useState } from 'react';
import { Heading } from '../Heading/Heading';
import { Icon } from '../Icon/Icon';
import { Spinner } from '../Spinner/Spinner';

type ButtonProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Button = forwardRef<HTMLElement, ButtonProps>(({ children, variant, size }, ref) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  return (
    <div className="button" ref={ref}>
      <Spinner />
      <Icon size="small" />
      <Heading>Details</Heading>
      {children}
    </div>
  );
});
