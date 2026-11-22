import React from 'react';
import { EmailLink } from '../../../shared/components/EmailLink';
import { LoadingOverlay } from '../../../shared/components/LoadingOverlay';
import { Badge } from '../../../ui/Badge/Badge';
import { Stack } from '../../../ui/Stack/Stack';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import SupplierOwnerCell from './cells/SupplierOwnerCell';
import SupplierCard from './SupplierCard';
import SupplierColumnToggle from './SupplierColumnToggle';
import SupplierHistory from './SupplierHistory';

class SupplierOverview extends React.Component {
  constructor(props) {
    super(props);
    this.state = { query: '', page: 0, expanded: false };
  }

  pickColor(status) {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  }

  handleReset = () => {
    this.setState({ query: '', page: 0 });
  };

  summarize(values) {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  }

  handleToggle = () => {
    this.setState(state => ({ expanded: !state.expanded }));
  };

  render() {
    const { item, onSelect, compact } = this.props;
    const { query, page, expanded } = this.state;

    if (!item) {
      return null;
    }

    return (
      <article className="supplier-overview">
        <SupplierCard item={item} />
        <SupplierHistory items={[item]} />
        <SupplierOwnerCell value={item.id} />
        <SupplierColumnToggle />
        <Stack />
        <Tooltip>Share</Tooltip>
        <Badge size="small">Archive</Badge>
        <LoadingOverlay title="Loading overlay" />
        <EmailLink />
        <dl className="details">
          <dt>Details 1</dt>
          <dd>delete</dd>
          <dt>Details 2</dt>
          <dd>import</dd>
          <dt>Save 3</dt>
          <dd>approve</dd>
          <dt>Assign 4</dt>
          <dd>details</dd>
        </dl>
      </article>
    );
  }
}

export default SupplierOverview;
