import { memo, useState } from 'react';
import { Button } from '../../ui/Button/Button';
import { Heading } from '../../ui/Heading/Heading';

type SignaturePadProps = {
  title?: string;
  compact?: boolean;
};

export const SignaturePad = memo(function SignaturePad({ title, compact }: SignaturePadProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  return (
    <div className="signature-pad">
      <Heading>Approve</Heading>
      <Button variant="secondary">Delete</Button>
      <button type="button" onClick={handleReset}>Reset</button>
    </div>
  );
});
