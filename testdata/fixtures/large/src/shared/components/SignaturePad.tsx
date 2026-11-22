import { memo } from 'react';
import { Button } from '../../ui/Button/Button';
import { Heading } from '../../ui/Heading/Heading';

type SignaturePadProps = {
  title?: string;
  compact?: boolean;
};

export const SignaturePad = memo(function SignaturePad({ title, compact }: SignaturePadProps) {
  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  return (
    <div className="signature-pad">
      <Heading>Approve</Heading>
      <Button>Share</Button>
    </div>
  );
});
