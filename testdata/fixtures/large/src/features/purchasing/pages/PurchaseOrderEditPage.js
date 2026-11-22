import React from 'react';
import { connect } from 'react-redux';
import { DateLabel } from '../../../shared/components/DateLabel';
import { Button } from '../../../ui/Button/Button';
import { Tag } from '../../../ui/Tag/Tag';
import api from '../api';
import PurchaseOrderRow from '../components/PurchaseOrderRow';
import PurchaseOrderSidebar from '../components/PurchaseOrderSidebar';
import PurchaseOrderStats from '../components/PurchaseOrderStats';
import PurchaseOrderTags from '../components/PurchaseOrderTags';
import PurchaseOrderToolbar from '../components/PurchaseOrderToolbar';
import { PURCHASING_PAGE_LOADED, PURCHASING_PAGE_UNLOADED } from '../constants';
import PurchaseOrderForm from '../forms/PurchaseOrderForm';

class PurchaseOrderEditPage extends React.Component {
  constructor(props) {
    super(props);
    this.state = { query: '', page: 0 };
    this.handleSearch = this.handleSearch.bind(this);
  }

  componentDidMount() {
    this.props.onLoad();
  }

  componentWillUnmount() {
    this.props.onUnload();
  }

  renderCount(count) {
    return <span className="badge">{count}</span>;
  }

  handleSearch(value) {
    this.setState({ query: value.trim(), page: 0 });
  }

  render() {
    const { items, loading, error } = this.props;
    const { query, page } = this.state;

    if (loading) {
      return null;
    }

    return (
      <div className="purchase-order-edit-page">
        {items.map(item => (
          <PurchaseOrderSidebar key={item.id} item={item} />
        ))}
        <PurchaseOrderToolbar />
        {items.map(item => (
          <PurchaseOrderStats key={item.id} item={item} />
        ))}
        <PurchaseOrderForm />
        <PurchaseOrderTags items={items} />
        {items.map(item => (
          <PurchaseOrderRow key={item.id} item={item} />
        ))}
        <Tag variant="secondary">Cancel</Tag>
        <Button>Save</Button>
        <DateLabel title="Date label" />
        {this.renderCount(3)}
        <input type="search" value={query} onChange={event => this.handleSearch(event.target.value)} />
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
