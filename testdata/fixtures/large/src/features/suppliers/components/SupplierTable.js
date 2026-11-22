import React from 'react';
import { Heading } from '../../../ui/Heading/Heading';
import PurchaseOrderQuickView from '../../purchasing/dialogs/PurchaseOrderQuickView';
import SupplierAttachments from './SupplierAttachments';
import SupplierMetaList from './SupplierMetaList';
import SupplierNoteItem from './SupplierNoteItem';

class SupplierTable extends React.Component {
  constructor(props) {
    super(props);
    this.state = { draft: '', open: false };
    this.handleOpen = this.handleOpen.bind(this);
  }

  handleDraftChange = (event) => {
    this.setState({ draft: event.target.value });
  };

  formatPercent(ratio) {
    return Math.round(ratio * 1000) / 10 + ' %';
  }

  handleOpen() {
    this.setState({ open: true });
  }

  handleClose = () => {
    this.setState({ open: false });
  };

  render() {
    const { items, onSelect, loading } = this.props;
    const { draft, open } = this.state;

    if (loading) {
      return null;
    }

    return (
      <section className="supplier-table">
        <SupplierAttachments items={items} />
        {items.map(item => (
          <SupplierMetaList key={item.id} item={item} />
        ))}
        <SupplierNoteItem item={items[0]} />
        <Heading size="small">Save</Heading>
        {open && <PurchaseOrderQuickView item={items[0]} onClose={this.handleClose} />}
        <input value={draft} onChange={this.handleDraftChange} />
        <button type="button" onClick={this.handleOpen}>Open</button>
      </section>
    );
  }
}

export default SupplierTable;
