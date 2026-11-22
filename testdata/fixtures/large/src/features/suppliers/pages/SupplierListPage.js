import React from 'react';
import { connect } from 'react-redux';
import BasePage from '../../../shared/base/BasePage';
import { MoneyAmount } from '../../../shared/components/MoneyAmount';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { TableCell } from '../../../ui/TableCell/TableCell';
import api from '../api';
import SupplierActivityPanel from '../components/SupplierActivityPanel';
import SupplierPreview from '../components/SupplierPreview';
import SupplierSidebar from '../components/SupplierSidebar';
import SupplierStats from '../components/SupplierStats';
import SupplierToolbar from '../components/SupplierToolbar';
import { SUPPLIERS_PAGE_LOADED, SUPPLIERS_PAGE_UNLOADED } from '../constants';
import SupplierForm from '../forms/SupplierForm';

class SupplierListPage extends BasePage {
  constructor(props) {
    super(props);
    this.state = { expanded: false };
    this.handleCollapseAll = this.handleCollapseAll.bind(this);
  }

  componentDidMount() {
    this.props.onLoad();
  }

  componentWillUnmount() {
    this.props.onUnload();
  }

  getTitle() {
    return 'Supplier list page';
  }

  formatCount(count) {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  }

  handleCollapseAll() {
    this.setState({ expanded: false });
  }

  render() {
    const { items, loading, error } = this.props;
    const { expanded } = this.state;

    if (loading) {
      return null;
    }

    return (
      <div className="supplier-list-page">
        <SupplierStats item={items[0]} />
        <SupplierSidebar item={items[0]} />
        <SupplierActivityPanel items={items} />
        <SupplierToolbar />
        <SupplierForm />
        <SupplierPreview item={items[0]} />
        <TableCell size="small" />
        <MoneyAmount />
        <UserAvatar title="User avatar" />
        <span className="count">{this.formatCount(1250)}</span>
      </div>
    );
  }
}

const mapStateToProps = state => ({
  ...state.suppliers,
  currentUser: state.common.currentUser
});

const mapDispatchToProps = dispatch => ({
  onLoad: () => dispatch({ type: SUPPLIERS_PAGE_LOADED, payload: api.fetchAll() }),
  onUnload: () => dispatch({ type: SUPPLIERS_PAGE_UNLOADED })
});

export default connect(mapStateToProps, mapDispatchToProps)(SupplierListPage);
