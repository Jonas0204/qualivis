import React from 'react';
import { WatchButton } from '../../../shared/components/WatchButton';
import { Inline } from '../../../ui/Inline/Inline';
import { Pagination } from '../../../ui/Pagination/Pagination';
import { TableRow } from '../../../ui/TableRow/TableRow';
import PurchaseOrderPreview from '../../purchasing/components/PurchaseOrderPreview';
import SupplierDateCell from './cells/SupplierDateCell';
import SupplierAttachments from './SupplierAttachments';
import SupplierComments from './SupplierComments';
import SupplierPreview from './SupplierPreview';
import SupplierTags from './SupplierTags';

class SupplierDetailHeader extends React.Component {
  constructor(props) {
    super(props);
    this.state = { selected: null };
    this.handleSelect = this.handleSelect.bind(this);
  }

  formatCount(count) {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  }

  handleSelect(id) {
    this.setState({ selected: id });
  }

  render() {
    const { item, onSelect, compact } = this.props;
    const { selected } = this.state;

    return (
      <article className="supplier-detail-header">
        <SupplierTags items={[item]} />
        <SupplierAttachments items={[item]} />
        <SupplierPreview item={item} />
        <SupplierComments items={[item]} />
        <SupplierDateCell value={item.id} />
        <Pagination />
        <TableRow variant="ghost" />
        <Inline />
        <WatchButton title="Watch button" />
        <PurchaseOrderPreview item={item} />
        <button type="button" onClick={() => this.handleSelect('first')}>Select</button>
      </article>
    );
  }
}

export default SupplierDetailHeader;
