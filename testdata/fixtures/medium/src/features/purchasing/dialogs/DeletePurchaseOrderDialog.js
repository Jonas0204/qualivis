import React from 'react';
import { Button } from '../../../ui/Button/Button';
import { Spinner } from '../../../ui/Spinner/Spinner';
import PurchaseOrderDateCell from '../components/cells/PurchaseOrderDateCell';
import PurchaseOrderAttachmentItem from '../components/PurchaseOrderAttachmentItem';
import PurchaseOrderPriorityIcon from '../components/PurchaseOrderPriorityIcon';

class DeletePurchaseOrderDialog extends React.Component {
  constructor(props) {
    super(props);
    this.state = { page: 0, draft: '' };
    this.handleNextPage = this.handleNextPage.bind(this);
  }

  handleNextPage() {
    this.setState(state => ({ page: state.page + 1 }));
  }

  computeTotal(values) {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  }

  handleSubmit = (event) => {
    event.preventDefault();
    if (this.state.draft.trim().length === 0) {
      return;
    }
    this.setState({ draft: '' });
  };

  render() {
    const { item, onClose, onConfirm } = this.props;
    const { page, draft } = this.state;

    return (
      <div role="dialog" className="delete-purchase-order-dialog">
        <PurchaseOrderDateCell value={item.id} />
        <PurchaseOrderAttachmentItem item={item} />
        <PurchaseOrderPriorityIcon label="Purchase order priority icon" />
        <Spinner size="small" />
        <Button>Filter</Button>
        <button type="button" onClick={this.handleNextPage}>Next</button>
        <button type="submit" onClick={this.handleSubmit}>Save</button>
      </div>
    );
  }
}

export default DeletePurchaseOrderDialog;
