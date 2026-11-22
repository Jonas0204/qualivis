import React from 'react';
import { AddressBlock } from '../../../shared/components/AddressBlock';
import { MarkdownView } from '../../../shared/components/MarkdownView';
import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import PurchaseOrderExportDialog from '../dialogs/PurchaseOrderExportDialog';
import PurchaseOrderImportDialog from '../dialogs/PurchaseOrderImportDialog';
import PurchaseOrderSummary from './PurchaseOrderSummary';

class PurchaseOrderStats extends React.Component {
  constructor(props) {
    super(props);
    this.state = { open: false };
    this.handleClose = this.handleClose.bind(this);
  }

  renderEmpty() {
    return <p className="empty">Nothing here yet.</p>;
  }

  handleOpen = () => {
    this.setState({ open: true });
  };

  handleClose() {
    this.setState({ open: false });
  }

  render() {
    const { item, onSelect, compact } = this.props;
    const { open } = this.state;

    if (!item) {
      return null;
    }

    return (
      <article className="purchase-order-stats">
        <PurchaseOrderSummary item={item} />
        {open && <PurchaseOrderExportDialog item={item} onClose={this.handleClose} />}
        {open && <PurchaseOrderImportDialog item={item} onClose={this.handleClose} />}
        <Tooltip size="small">Print</Tooltip>
        <Button size="small">Print</Button>
        <Icon variant="ghost" />
        <AddressBlock title="Address block" />
        <MarkdownView title="Markdown view" />
        {this.renderEmpty()}
        <button type="button" onClick={this.handleOpen}>Open</button>
      </article>
    );
  }
}

export default PurchaseOrderStats;
