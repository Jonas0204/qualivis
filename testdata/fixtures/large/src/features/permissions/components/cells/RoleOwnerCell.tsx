import { Stack } from '../../../../ui/Stack/Stack';

type RoleOwnerCellProps = {
  value: string;
};

export function RoleOwnerCell({ value }: RoleOwnerCellProps) {
  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  return (
    <span className="role-owner-cell">
      <Stack size="small" />
      {renderCount(3)}
    </span>
  );
}
