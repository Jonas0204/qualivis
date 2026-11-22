import React from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import PurchaseOrderColumnToggle from './PurchaseOrderColumnToggle';
import PurchaseOrderNoteItem from './PurchaseOrderNoteItem';
import PurchaseOrderSortSelect from './PurchaseOrderSortSelect';

class PurchaseOrderComments extends React.Component {
  constructor(props) {
    super(props);
    this.state = { page: 0 };
  }

  componentDidUpdate(prevProps) {
    if (prevProps.items !== this.props.items) {
      this.setState({ page: 0 });
    }
  }

  renderEmpty() {
    return <p className="empty">Nothing here yet.</p>;
  }

  render() {
    const { items, onSelect, loading } = this.props;
    const { page } = this.state;

    if (loading) {
      return null;
    }

    return (
      <section className="purchase-order-comments">
        <PurchaseOrderColumnToggle />
        <PurchaseOrderSortSelect />
        {items.map(item => (
          <PurchaseOrderNoteItem key={item.id} item={item} />
        ))}
        <Badge>Details</Badge>
        {this.renderEmpty()}
      </section>
    );
  }
}

export default PurchaseOrderComments;
