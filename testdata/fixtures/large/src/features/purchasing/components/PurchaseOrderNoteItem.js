import React from 'react';
import { DatePicker } from '../../../ui/DatePicker/DatePicker';
import { TableRow } from '../../../ui/TableRow/TableRow';

class PurchaseOrderNoteItem extends React.Component {
  constructor(props) {
    super(props);
    this.state = { query: '', page: 0 };
  }

  handleReset = () => {
    this.setState({ query: '', page: 0 });
  };

  render() {
    const { item, onSelect, compact } = this.props;
    const { query, page } = this.state;

    if (!item) {
      return null;
    }

    return (
      <article className="purchase-order-note-item">
        <TableRow variant="ghost" />
        <DatePicker />
      </article>
    );
  }
}

export default PurchaseOrderNoteItem;
