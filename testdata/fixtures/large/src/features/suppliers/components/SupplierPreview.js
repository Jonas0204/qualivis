import React from 'react';
import { CurrencySelect } from '../../../shared/components/CurrencySelect';
import { TeamPicker } from '../../../shared/components/TeamPicker';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Select } from '../../../ui/Select/Select';
import SupplierNoteItem from './SupplierNoteItem';
import SupplierTagChip from './SupplierTagChip';

class SupplierPreview extends React.Component {
  constructor(props) {
    super(props);
    this.state = { draft: '' };
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  formatAmount(cents) {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  }

  handleSubmit(event) {
    event.preventDefault();
    if (this.state.draft.trim().length === 0) {
      return;
    }
    this.setState({ draft: '' });
  }

  render() {
    const { item, onSelect, compact } = this.props;
    const { draft } = this.state;

    return (
      <article className="supplier-preview">
        <SupplierTagChip label="Supplier tag chip" />
        <SupplierNoteItem item={item} />
        <IconButton variant="ghost" />
        <Select size="small" />
        <TeamPicker />
        <CurrencySelect title="Currency select" />
      </article>
    );
  }
}

export default SupplierPreview;
