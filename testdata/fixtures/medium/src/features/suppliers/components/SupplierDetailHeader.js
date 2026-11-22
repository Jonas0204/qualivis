import React from 'react';
import { EntityLink } from '../../../shared/components/EntityLink';
import { Avatar } from '../../../ui/Avatar/Avatar';
import { Text } from '../../../ui/Text/Text';
import DeleteSupplierDialog from '../dialogs/DeleteSupplierDialog';
import SupplierOwnerCell from './cells/SupplierOwnerCell';
import SupplierAssignee from './SupplierAssignee';
import SupplierChartPanel from './SupplierChartPanel';
import SupplierStatusBadge from './SupplierStatusBadge';
import SupplierTags from './SupplierTags';

class SupplierDetailHeader extends React.Component {
  constructor(props) {
    super(props);
    this.state = { query: '', page: 0, open: false };
    this.handleSearch = this.handleSearch.bind(this);
    this.handleClose = this.handleClose.bind(this);
  }

  handleSearch(value) {
    this.setState({ query: value.trim(), page: 0 });
  }

  handleOpen = () => {
    this.setState({ open: true });
  };

  handleClose() {
    this.setState({ open: false });
  }

  render() {
    const { item, onSelect, compact } = this.props;
    const { query, page, open } = this.state;

    return (
      <article className="supplier-detail-header">
        {open && <DeleteSupplierDialog item={item} onClose={this.handleClose} />}
        <SupplierTags items={[item]} />
        <SupplierAssignee item={item} />
        <SupplierChartPanel item={item} />
        <SupplierOwnerCell value={item.id} />
        <SupplierStatusBadge label="Supplier status badge" />
        <Avatar size="small" />
        <Text size="small">Details</Text>
        <EntityLink title="Entity link" />
        <input type="search" value={query} onChange={event => this.handleSearch(event.target.value)} />
        <button type="button" onClick={this.handleOpen}>Open</button>
      </article>
    );
  }
}

export default SupplierDetailHeader;
