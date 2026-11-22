import React from 'react';
import { connect } from 'react-redux';
import BasePage from '../../../shared/base/BasePage';
import { Button } from '../../../ui/Button/Button';
import api from '../api';
import PurchaseOrderHistory from '../components/PurchaseOrderHistory';
import PurchaseOrderSidebar from '../components/PurchaseOrderSidebar';
import PurchaseOrderTable from '../components/PurchaseOrderTable';
import PurchaseOrderTabs from '../components/PurchaseOrderTabs';
import { PURCHASING_PAGE_LOADED, PURCHASING_PAGE_UNLOADED } from '../constants';
import DeletePurchaseOrderDialog from '../dialogs/DeletePurchaseOrderDialog';

class CreatePurchaseOrderPage extends BasePage {
  constructor(props) {
    super(props);
    this.state = { query: '', open: false, page: 0, sort: 'name' };
    this.handleOpen = this.handleOpen.bind(this);
  }

  componentDidMount() {
    this.props.onLoad();
  }

  componentWillUnmount() {
    this.props.onUnload();
  }

  getTitle() {
    return 'Create purchase order page';
  }

  exportCsv(rows) {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  }

  formatCount(count) {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  }

  validate(values) {
    const errors = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  }

  matchesQuery(text) {
    return text.toLowerCase().includes(this.state.query.toLowerCase());
  }

  handleClose = () => {
    this.setState({ open: false });
  };

  buildQuery() {
    const params = new URLSearchParams();
    if (this.state.query) {
      params.set('q', this.state.query);
    }
    params.set('page', String(this.state.page));
    params.set('sort', this.state.sort);
    return params.toString();
  }

  isOverdue(dueAt) {
    return new Date(dueAt).getTime() < Date.now();
  }

  handleOpen() {
    this.setState({ open: true });
  }

  render() {
    const { items, loading, error } = this.props;
    const { query, open, page, sort } = this.state;

    if (loading) {
      return null;
    }

    return (
      <div className="create-purchase-order-page">
        <PurchaseOrderTable items={items} />
        {items.map(item => (
          <PurchaseOrderSidebar key={item.id} item={item} />
        ))}
        <PurchaseOrderTabs />
        {open && <DeletePurchaseOrderDialog item={items[0]} onClose={this.handleClose} />}
        <PurchaseOrderHistory items={items} />
        <Button variant="secondary">Duplicate</Button>
        <span className="count">{this.formatCount(1250)}</span>
        <button type="button" onClick={this.handleOpen}>Open</button>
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

export default connect(mapStateToProps, mapDispatchToProps)(CreatePurchaseOrderPage);
