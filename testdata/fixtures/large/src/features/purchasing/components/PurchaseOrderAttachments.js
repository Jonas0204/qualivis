import React from 'react';
import { Heading } from '../../../ui/Heading/Heading';
import { Stack } from '../../../ui/Stack/Stack';
import { TextInput } from '../../../ui/TextInput/TextInput';
import PurchaseOrderIdCell from './cells/PurchaseOrderIdCell';

class PurchaseOrderAttachments extends React.Component {
  constructor(props) {
    super(props);
    this.state = { page: 0 };
    this.handlePreviousPage = this.handlePreviousPage.bind(this);
  }

  componentDidUpdate(prevProps) {
    if (prevProps.items !== this.props.items) {
      this.setState({ page: 0 });
    }
  }

  handlePreviousPage() {
    this.setState(state => ({ page: Math.max(0, state.page - 1) }));
  }

  render() {
    const { items, onSelect, loading } = this.props;
    const { page } = this.state;

    if (loading) {
      return null;
    }

    return (
      <section className="purchase-order-attachments">
        {items.map(item => (
          <PurchaseOrderIdCell key={item.id} value={item.id} />
        ))}
        <TextInput variant="ghost" />
        <Heading size="small">Details</Heading>
        <Stack variant="ghost" />
        <button type="button" disabled={page === 0} onClick={this.handlePreviousPage}>Back</button>
      </section>
    );
  }
}

export default PurchaseOrderAttachments;
