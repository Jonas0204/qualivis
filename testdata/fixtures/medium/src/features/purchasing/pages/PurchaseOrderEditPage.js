import React from 'react';
import { connect } from 'react-redux';
import BasePage from '../../../shared/base/BasePage';
import { Icon } from '../../../ui/Icon/Icon';
import api from '../api';
import PurchaseOrderActivityPanel from '../components/PurchaseOrderActivityPanel';
import PurchaseOrderBulkActions from '../components/PurchaseOrderBulkActions';
import PurchaseOrderFilters from '../components/PurchaseOrderFilters';
import PurchaseOrderSidebar from '../components/PurchaseOrderSidebar';
import PurchaseOrderTabs from '../components/PurchaseOrderTabs';
import { PURCHASING_PAGE_LOADED, PURCHASING_PAGE_UNLOADED } from '../constants';

class PurchaseOrderEditPage extends BasePage {
  constructor(props) {
    super(props);
    this.state = { query: '', expanded: false, page: 0 };
  }

  componentDidMount() {
    this.props.onLoad();
  }

  componentWillUnmount() {
    this.props.onUnload();
  }

  componentDidUpdate(prevProps) {
    if (prevProps.items !== this.props.items) {
      this.setState({ page: 0 });
    }
  }

  getTitle() {
    return 'Purchase order edit page';
  }

  matchesQuery(text) {
    return text.toLowerCase().includes(this.state.query.toLowerCase());
  }

  handleToggle = () => {
    this.setState(state => ({ expanded: !state.expanded }));
  };

  formatDate(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  }

  render() {
    const { items, loading, error } = this.props;
    const { query, expanded, page } = this.state;

    if (loading) {
      return null;
    }

    return (
      <div className="purchase-order-edit-page">
        <PurchaseOrderTabs />
        <PurchaseOrderBulkActions />
        <PurchaseOrderFilters />
        <PurchaseOrderActivityPanel items={items} />
        {items.map(item => (
          <PurchaseOrderSidebar key={item.id} item={item} />
        ))}
        <Icon />
        <button type="button" aria-expanded={expanded} onClick={this.handleToggle}>More</button>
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

export default connect(mapStateToProps, mapDispatchToProps)(PurchaseOrderEditPage);
