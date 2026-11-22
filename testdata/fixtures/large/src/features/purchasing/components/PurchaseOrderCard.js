import React from 'react';
import { ChartCard } from '../../../shared/components/ChartCard';
import { Icon } from '../../../ui/Icon/Icon';
import { Inline } from '../../../ui/Inline/Inline';
import PurchaseOrderActionsMenu from './PurchaseOrderActionsMenu';
import PurchaseOrderTooltip from './PurchaseOrderTooltip';

class PurchaseOrderCard extends React.Component {
  constructor(props) {
    super(props);
    this.state = { expanded: false, query: '', page: 0 };
    this.handleToggle = this.handleToggle.bind(this);
    this.handleReset = this.handleReset.bind(this);
  }

  handleToggle() {
    this.setState(state => ({ expanded: !state.expanded }));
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

  handleReset() {
    this.setState({ query: '', page: 0 });
  }

  render() {
    const { item, onSelect, compact } = this.props;
    const { expanded, query, page } = this.state;

    return (
      <article className="purchase-order-card">
        <PurchaseOrderTooltip label="Purchase order tooltip" />
        <PurchaseOrderActionsMenu />
        <Inline size="small" />
        <Icon variant="ghost" />
        <ChartCard />
        <button type="button" aria-expanded={expanded} onClick={this.handleToggle}>More</button>
        <span className={'dot dot-' + this.pickColor('open')} />
        <button type="button" onClick={this.handleReset}>Reset</button>
      </article>
    );
  }
}

export default PurchaseOrderCard;
