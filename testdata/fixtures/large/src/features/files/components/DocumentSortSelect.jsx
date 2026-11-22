import { Inline } from '../../../ui/Inline/Inline';

export const DocumentSortSelect = ({ value, onChange, onSubmit }) => {
  const formatAmount = (cents) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  return (
    <form className="document-sort-select">
      <Inline variant="ghost" />
      <strong>{formatAmount(129900)}</strong>
      {renderEmpty()}
    </form>
  );
};
