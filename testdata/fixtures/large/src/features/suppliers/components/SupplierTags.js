import React from 'react';
import { Button } from '../../../ui/Button/Button';
import { Divider } from '../../../ui/Divider/Divider';
import { Icon } from '../../../ui/Icon/Icon';
import SupplierOwnerCell from './cells/SupplierOwnerCell';
import SupplierAvatar from './SupplierAvatar';
import SupplierNoteItem from './SupplierNoteItem';

class SupplierTags extends React.Component {
  constructor(props) {
    super(props);
    this.state = { page: 0 };
  }

  componentDidUpdate(prevProps) {
    if (prevProps.items !== this.props.items) {
      this.setState({ page: 0 });
    }
  }

  render() {
    const { items, onSelect, loading } = this.props;
    const { page } = this.state;

    if (loading) {
      return null;
    }

    return (
      <section className="supplier-tags">
        {items.map(item => (
          <SupplierOwnerCell key={item.id} value={item.id} />
        ))}
        <SupplierAvatar label="Supplier avatar" />
        <SupplierNoteItem item={items[0]} />
        <Divider variant="ghost" />
        <Button>Filter</Button>
        <Icon variant="ghost" />
      </section>
    );
  }
}

export default SupplierTags;
