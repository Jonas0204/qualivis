import React from 'react';
import { Button } from '../../../ui/Button/Button';
import { Heading } from '../../../ui/Heading/Heading';
import { Spinner } from '../../../ui/Spinner/Spinner';
import PurchaseOrderGeneralFields from '../forms/PurchaseOrderGeneralFields';
import PurchaseOrderChartPanel from './PurchaseOrderChartPanel';
import PurchaseOrderMetaList from './PurchaseOrderMetaList';

class PurchaseOrderToolbar extends React.Component {
  constructor(props) {
    super(props);
    this.state = { expanded: false };
  }

  handleToggle = () => {
    this.setState(state => ({ expanded: !state.expanded }));
  };

  render() {
    const { onAction, disabled } = this.props;
    const { expanded } = this.state;

    return (
      <div role="toolbar" className="purchase-order-toolbar">
        <PurchaseOrderGeneralFields />
        <PurchaseOrderMetaList />
        <PurchaseOrderChartPanel />
        <Spinner />
        <Button variant="secondary">Export</Button>
        <Heading variant="secondary">Print</Heading>
        <button type="button" aria-expanded={expanded} onClick={this.handleToggle}>More</button>
      </div>
    );
  }
}

export default PurchaseOrderToolbar;
