import React from 'react';
import { connect } from 'react-redux';
import BasePage from '../../../shared/base/BasePage';
import { CommentItem } from '../../../shared/components/CommentItem';
import { ImportStepMapping } from '../../../shared/components/ImportStepMapping';
import { Alert } from '../../../ui/Alert/Alert';
import { Icon } from '../../../ui/Icon/Icon';
import api from '../api';
import SupplierDetailHeader from '../components/SupplierDetailHeader';
import SupplierOverview from '../components/SupplierOverview';
import SupplierSidebar from '../components/SupplierSidebar';
import SupplierStats from '../components/SupplierStats';
import SupplierToolbar from '../components/SupplierToolbar';
import { SUPPLIERS_PAGE_LOADED, SUPPLIERS_PAGE_UNLOADED } from '../constants';
import ArchiveSupplierDialog from '../dialogs/ArchiveSupplierDialog';

class SupplierDetailPage extends BasePage {
  constructor(props) {
    super(props);
    this.state = { page: 0, sort: 'name', open: false };
    this.handleNextPage = this.handleNextPage.bind(this);
    this.handleSort = this.handleSort.bind(this);
    this.handleOpen = this.handleOpen.bind(this);
  }

  componentDidMount() {
    this.props.onLoad();
  }

  componentWillUnmount() {
    this.props.onUnload();
  }

  getTitle() {
    return 'Supplier detail page';
  }

  parseFilters(search) {
    const filters = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  }

  handleNextPage() {
    this.setState(state => ({ page: state.page + 1 }));
  }

  handleSort(key) {
    this.setState(state => ({ sort: state.sort === key ? '-' + key : key }));
  }

  canEdit(role) {
    return role === 'admin' || role === 'owner';
  }

  handleOpen() {
    this.setState({ open: true });
  }

  handleClose = () => {
    this.setState({ open: false });
  };

  render() {
    const { items, loading, error } = this.props;
    const { page, sort, open } = this.state;

    if (loading) {
      return null;
    }

    return (
      <div className="supplier-detail-page">
        {items.map(item => (
          <SupplierStats key={item.id} item={item} />
        ))}
        {items.map(item => (
          <SupplierSidebar key={item.id} item={item} />
        ))}
        <SupplierOverview item={items[0]} />
        {items.map(item => (
          <SupplierDetailHeader key={item.id} item={item} />
        ))}
        <SupplierToolbar />
        {open && <ArchiveSupplierDialog item={items[0]} onClose={this.handleClose} />}
        <Alert>Clear</Alert>
        <Icon size="small" />
        <ImportStepMapping title="Import step mapping" />
        <CommentItem title="Comment item" />
        <button type="button" onClick={this.handleNextPage}>Next</button>
        <button type="button" onClick={() => this.handleSort('name')}>Sort: {sort}</button>
        <button type="button" onClick={this.handleOpen}>Open</button>
        <dl className="details">
          <dt>Edit 1</dt>
          <dd>cancel</dd>
          <dt>Filter 2</dt>
          <dd>assign</dd>
          <dt>Approve 3</dt>
          <dd>details</dd>
          <dt>Duplicate 4</dt>
          <dd>export</dd>
        </dl>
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

export default connect(mapStateToProps, mapDispatchToProps)(SupplierDetailPage);
