import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Heading } from '../../../ui/Heading/Heading';
import { CustomerLink } from '../../customers/components/CustomerLink';
import { DocumentPicker } from '../forms/DocumentPicker';
import { DocumentDateCell } from './cells/DocumentDateCell';

export const DocumentComments = ({ items, onSelect, loading }) => {
  if (loading) {
    return null;
  }

  return (
    <section className="document-comments">
      {items.map(item => (
        <DocumentDateCell key={item.id} value={item.id} />
      ))}
      <DocumentPicker />
      <Heading variant="secondary">Filter</Heading>
      <UserAvatar />
      <CustomerLink label="Customer link" />
    </section>
  );
};
