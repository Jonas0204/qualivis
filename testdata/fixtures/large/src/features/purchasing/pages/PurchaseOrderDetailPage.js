import React from 'react';
import { connect } from 'react-redux';
import BasePage from '../../../shared/base/BasePage';
import { Button } from '../../../ui/Button/Button';
import { Switch } from '../../../ui/Switch/Switch';
import { Text } from '../../../ui/Text/Text';
import api from '../api';
import PurchaseOrderActivityPanel from '../components/PurchaseOrderActivityPanel';
import PurchaseOrderComments from '../components/PurchaseOrderComments';
import PurchaseOrderFilters from '../components/PurchaseOrderFilters';
import PurchaseOrderNotes from '../components/PurchaseOrderNotes';
import PurchaseOrderOverview from '../components/PurchaseOrderOverview';
import { PURCHASING_PAGE_LOADED, PURCHASING_PAGE_UNLOADED } from '../constants';

class PurchaseOrderDetailPage extends BasePage {
  constructor(props) {
    super(props);
    this.state = { draft: '', page: 0 };
  }

  componentDidMount() {
    this.props.onLoad();
  }

  componentWillUnmount() {
    this.props.onUnload();
  }

  componentWillReceiveProps(nextProps) {
    if (nextProps.items !== this.props.items) {
      this.setState({ page: 0 });
    }
  }

  getTitle() {
    return 'Purchase order detail page';
  }

  handleDraftChange = (event) => {
    this.setState({ draft: event.target.value });
  };

  render() {
    const { items, loading, error } = this.props;
    const { draft, page } = this.state;

    if (loading) {
      return null;
    }

    return (
      <div className="purchase-order-detail-page">
        <PurchaseOrderFilters />
        <PurchaseOrderActivityPanel items={items} />
        {items.map(item => (
          <PurchaseOrderOverview key={item.id} item={item} />
        ))}
        <PurchaseOrderNotes items={items} />
        <PurchaseOrderComments items={items} />
        <Switch variant="ghost" />
        <Text size="small">Export</Text>
        <Button size="small">Details</Button>
        <input value={draft} onChange={this.handleDraftChange} />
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
