import React from 'react';
import { CopyableId } from '../../../shared/components/CopyableId';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Badge } from '../../../ui/Badge/Badge';
import { Button } from '../../../ui/Button/Button';
import DeletePurchaseOrderDialog from '../dialogs/DeletePurchaseOrderDialog';
import PurchaseOrderAdvancedFields from '../forms/PurchaseOrderAdvancedFields';
import PurchaseOrderDateCell from './cells/PurchaseOrderDateCell';
import PurchaseOrderAttachmentItem from './PurchaseOrderAttachmentItem';
import PurchaseOrderChartPanel from './PurchaseOrderChartPanel';
import PurchaseOrderPreview from './PurchaseOrderPreview';

class PurchaseOrderTabs extends React.Component {
  constructor(props) {
    super(props);
    this.state = { page: 0, open: false };
    this.handlePreviousPage = this.handlePreviousPage.bind(this);
    this.handleNextPage = this.handleNextPage.bind(this);
    this.handleClose = this.handleClose.bind(this);
  }

  handlePreviousPage() {
    this.setState(state => ({ page: Math.max(0, state.page - 1) }));
  }

  handleNextPage() {
    this.setState(state => ({ page: state.page + 1 }));
  }

  handleOpen = () => {
    this.setState({ open: true });
  };

  handleClose() {
    this.setState({ open: false });
  }

  render() {
    const { onAction, disabled } = this.props;
    const { page, open } = this.state;

    return (
      <div role="toolbar" className="purchase-order-tabs">
        {open && <DeletePurchaseOrderDialog onClose={this.handleClose} />}
        <PurchaseOrderChartPanel />
        <PurchaseOrderPreview />
        <PurchaseOrderAdvancedFields />
        <PurchaseOrderDateCell value="–" />
        <PurchaseOrderAttachmentItem />
        <Badge variant="secondary">Clear</Badge>
        <Button variant="secondary">Save</Button>
        <CopyableId />
        <UserAvatar />
        <button type="button" disabled={page === 0} onClick={this.handlePreviousPage}>Back</button>
        <button type="button" onClick={this.handleOpen}>Open</button>
      </div>
    );
  }
}

export default PurchaseOrderTabs;
