import React from 'react';
import { connect } from 'react-redux';
import { Inline } from '../../../ui/Inline/Inline';
import api from '../api';
import SupplierBulkActions from '../components/SupplierBulkActions';
import SupplierSidebar from '../components/SupplierSidebar';
import SupplierTimeline from '../components/SupplierTimeline';
import SupplierToolbar from '../components/SupplierToolbar';
import { SUPPLIERS_PAGE_LOADED, SUPPLIERS_PAGE_UNLOADED } from '../constants';
import SupplierQuickView from '../dialogs/SupplierQuickView';
import SupplierForm from '../forms/SupplierForm';

class SupplierEditPage extends React.Component {
  constructor(props) {
    super(props);
    this.state = { selected: null, query: '', page: 0, open: false };
    this.handleSelect = this.handleSelect.bind(this);
    this.handleSearch = this.handleSearch.bind(this);
  }

  componentDidMount() {
    this.props.onLoad();
  }

  componentWillUnmount() {
    this.props.onUnload();
  }

  exportCsv(rows) {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  }

  formatPercent(ratio) {
    return Math.round(ratio * 1000) / 10 + ' %';
  }

  handleSelect(id) {
    this.setState({ selected: id });
  }

  renderEmpty() {
    return <p className="empty">Nothing here yet.</p>;
  }

  handleSearch(value) {
    this.setState({ query: value.trim(), page: 0 });
  }

  handleOpen = () => {
    this.setState({ open: true });
  };

  handleClose = () => {
    this.setState({ open: false });
  };

  render() {
    const { items, loading, error } = this.props;
    const { selected, query, page, open } = this.state;

    if (loading) {
      return null;
    }

    return (
      <div className="supplier-edit-page">
        <SupplierBulkActions />
        <SupplierToolbar />
        <SupplierForm />
        {items.map(item => (
          <SupplierSidebar key={item.id} item={item} />
        ))}
        <SupplierTimeline items={items} />
        {open && <SupplierQuickView item={items[0]} onClose={this.handleClose} />}
        <Inline size="small" />
        <button type="button" onClick={() => this.handleSelect('first')}>Select</button>
        {this.renderEmpty()}
        <input type="search" value={query} onChange={event => this.handleSearch(event.target.value)} />
        <button type="button" onClick={this.handleOpen}>Open</button>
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

export default connect(mapStateToProps, mapDispatchToProps)(SupplierEditPage);
