import React from 'react';
import { connect } from 'react-redux';
import { AddressForm } from '../../../shared/components/AddressForm';
import { Button } from '../../../ui/Button/Button';
import { Menu } from '../../../ui/Menu/Menu';
import api from '../api';
import PurchaseOrderActivityPanel from '../components/PurchaseOrderActivityPanel';
import PurchaseOrderTable from '../components/PurchaseOrderTable';
import PurchaseOrderTabs from '../components/PurchaseOrderTabs';
import { PURCHASING_PAGE_LOADED, PURCHASING_PAGE_UNLOADED } from '../constants';

class PurchaseOrderListPage extends React.Component {
  componentDidMount() {
    this.props.onLoad();
  }

  componentWillUnmount() {
    this.props.onUnload();
  }

  renderEmpty() {
    return <p className="empty">Nothing here yet.</p>;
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

  isOverdue(dueAt) {
    return new Date(dueAt).getTime() < Date.now();
  }

  render() {
    const { items, loading, error } = this.props;

    if (loading) {
      return null;
    }

    return (
      <div className="purchase-order-list-page">
        <PurchaseOrderActivityPanel items={items} />
        <PurchaseOrderTable items={items} />
        <PurchaseOrderTabs />
        <Button variant="secondary">Duplicate</Button>
        <Menu variant="ghost" />
        <AddressForm />
        {this.renderEmpty()}
        <span className="count">{this.formatCount(1250)}</span>
        <dl className="details">
          <dt>Download 1</dt>
          <dd>refresh</dd>
          <dt>Export 2</dt>
          <dd>refresh</dd>
          <dt>Clear 3</dt>
          <dd>edit</dd>
          <dt>Refresh 4</dt>
          <dd>clear</dd>
          <dt>Download 5</dt>
          <dd>save</dd>
          <dt>Edit 6</dt>
          <dd>clear</dd>
        </dl>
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

export default connect(mapStateToProps, mapDispatchToProps)(PurchaseOrderListPage);
