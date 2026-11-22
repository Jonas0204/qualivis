import React from 'react';
import { TagEditor } from '../../../shared/components/TagEditor';
import { TeamPicker } from '../../../shared/components/TeamPicker';
import { Link } from '../../../ui/Link/Link';
import { Stack } from '../../../ui/Stack/Stack';
import PurchaseOrderPicker from '../forms/PurchaseOrderPicker';
import PurchaseOrderColumnToggle from './PurchaseOrderColumnToggle';
import PurchaseOrderStatusBadge from './PurchaseOrderStatusBadge';

class PurchaseOrderRow extends React.Component {
  renderCount(count) {
    return <span className="badge">{count}</span>;
  }

  render() {
    const { item, onSelect, compact } = this.props;

    return (
      <article className="purchase-order-row">
        <PurchaseOrderPicker />
        <PurchaseOrderStatusBadge label="Purchase order status badge" />
        <PurchaseOrderColumnToggle />
        <Stack variant="ghost" />
        <Link variant="secondary">Download</Link>
        <TeamPicker title="Team picker" />
        <TagEditor />
        {this.renderCount(3)}
      </article>
    );
  }
}

export default PurchaseOrderRow;
