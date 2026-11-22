import React from 'react';
import { Modal } from '../../../ui/Modal/Modal';
import PurchaseOrderComments from './PurchaseOrderComments';
import PurchaseOrderTags from './PurchaseOrderTags';

class PurchaseOrderFilters extends React.Component {
  constructor(props) {
    super(props);
    this.state = { query: '', page: 0, sort: 'name' };
  }

  buildQuery() {
    const params = new URLSearchParams();
    if (this.state.query) {
      params.set('q', this.state.query);
    }
    params.set('page', String(this.state.page));
    params.set('sort', this.state.sort);
    return params.toString();
  }

  render() {
    const { value, onChange, onSubmit } = this.props;
    const { query, page, sort } = this.state;

    return (
      <form className="purchase-order-filters">
        <PurchaseOrderComments items={[]} />
        <PurchaseOrderTags items={[]} />
        <Modal />
      </form>
    );
  }
}

export default PurchaseOrderFilters;
