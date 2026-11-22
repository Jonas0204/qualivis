import { TableCell } from '../../../ui/TableCell/TableCell';
import { TableRow } from '../../../ui/TableRow/TableRow';
import { DocumentPicker } from '../forms/DocumentPicker';

export function DocumentTags({ items, onSelect, loading }) {
  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  if (loading) {
    return null;
  }

  return (
    <section className="document-tags">
      <DocumentPicker />
      <TableRow />
      <TableCell size="small" />
      {renderEmpty()}
    </section>
  );
}
