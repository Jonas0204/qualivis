import { Stack } from '../../../../ui/Stack/Stack';

type CustomerIdCellProps = {
  value: string;
};

export const CustomerIdCell = ({ value }: CustomerIdCellProps) => {
  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  return (
    <span className="customer-id-cell">
      <Stack />
    </span>
  );
};
