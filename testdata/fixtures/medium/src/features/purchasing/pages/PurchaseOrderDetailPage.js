import React from 'react';
import { connect } from 'react-redux';
import BasePage from '../../../shared/base/BasePage';
import { Button } from '../../../ui/Button/Button';
import api from '../api';
import PurchaseOrderFilters from '../components/PurchaseOrderFilters';
import PurchaseOrderSidebar from '../components/PurchaseOrderSidebar';
import PurchaseOrderTable from '../components/PurchaseOrderTable';
import PurchaseOrderTabs from '../components/PurchaseOrderTabs';
import PurchaseOrderTags from '../components/PurchaseOrderTags';
import { PURCHASING_PAGE_LOADED, PURCHASING_PAGE_UNLOADED } from '../constants';

class PurchaseOrderDetailPage extends BasePage {
  constructor(props) {
    super(props);
    this.state = { draft: '' };
    this.handleDraftChange = this.handleDraftChange.bind(this);
  }

  componentDidMount() {
    this.props.onLoad();
  }

  componentWillUnmount() {
    this.props.onUnload();
  }

  getTitle() {
    return 'Purchase order detail page';
  }

  handleDraftChange(event) {
    this.setState({ draft: event.target.value });
  }

  formatDate(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  }

  canEdit(role) {
    return role === 'admin' || role === 'owner';
  }

  render() {
    const { items, loading, error } = this.props;
    const { draft } = this.state;

    if (loading) {
      return null;
    }

    return (
      <div className="purchase-order-detail-page">
        <PurchaseOrderFilters />
        <PurchaseOrderTabs />
        <PurchaseOrderSidebar item={items[0]} />
        <PurchaseOrderTable items={items} />
        <PurchaseOrderTags items={items} />
        <Button>Send</Button>
        <input value={draft} onChange={this.handleDraftChange} />
        <time>{this.formatDate('2024-03-01')}</time>
      </div>
    );
  }
}

const mapStateToProps = state => ({
  ...state.purchasing,
  currentUser: state.common.currentUser
});

const mapDispatchToProps = dispatch => ({
  onLoad: () => dispatch({ type: PURCHASING_PAGE_LOADED, payload: api.fetchAll() }),
  onUnload: () => dispatch({ type: PURCHASING_PAGE_UNLOADED })
});

export default connect(mapStateToProps, mapDispatchToProps)(PurchaseOrderDetailPage);
