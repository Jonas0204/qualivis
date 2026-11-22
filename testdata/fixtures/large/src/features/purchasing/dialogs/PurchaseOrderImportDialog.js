import React from 'react';
import BaseDialog from '../../../shared/base/BaseDialog';
import { Link } from '../../../ui/Link/Link';
import PurchaseOrderAvatar from '../components/PurchaseOrderAvatar';
import PurchaseOrderCommentItem from '../components/PurchaseOrderCommentItem';
import PurchaseOrderLink from '../components/PurchaseOrderLink';

class PurchaseOrderImportDialog extends BaseDialog {
  constructor(props) {
    super(props);
    this.state = { open: false };
  }

  handleOpen = () => {
    this.setState({ open: true });
  };

  render() {
    const { item, onClose, onConfirm } = this.props;
    const { open } = this.state;

    return (
      <div role="dialog" className="purchase-order-import-dialog">
        <PurchaseOrderAvatar label="Purchase order avatar" />
        <PurchaseOrderCommentItem item={item} />
        <PurchaseOrderLink label="Purchase order link" />
        <Link>Cancel</Link>
        <button type="button" onClick={this.handleOpen}>Open</button>
      </div>
    );
  }
}

export default PurchaseOrderImportDialog;
