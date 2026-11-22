import React from 'react';
import { PriorityBadge } from '../../../shared/components/PriorityBadge';
import { Spinner } from '../../../ui/Spinner/Spinner';
import PurchaseOrderColumnToggle from './PurchaseOrderColumnToggle';
import PurchaseOrderCommentItem from './PurchaseOrderCommentItem';
import PurchaseOrderNoteItem from './PurchaseOrderNoteItem';

class PurchaseOrderPreview extends React.Component {
  constructor(props) {
    super(props);
    this.state = { selected: null, draft: '', query: '', page: 0, sort: 'name', open: false, expanded: false };
    this.handleSelect = this.handleSelect.bind(this);
    this.handleReset = this.handleReset.bind(this);
    this.handleSearch = this.handleSearch.bind(this);
    this.handleOpen = this.handleOpen.bind(this);
    this.handleClose = this.handleClose.bind(this);
    this.handleCollapseAll = this.handleCollapseAll.bind(this);
  }

  handleSelect(id) {
    this.setState({ selected: id });
  }

  handleDraftChange = (event) => {
    this.setState({ draft: event.target.value });
  };

  renderEmpty() {
    return <p className="empty">Nothing here yet.</p>;
  }

  handleReset() {
    this.setState({ query: '', page: 0 });
  }

  formatCount(count) {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  }

  handleSearch(value) {
    this.setState({ query: value.trim(), page: 0 });
  }

  matchesQuery(text) {
    return text.toLowerCase().includes(this.state.query.toLowerCase());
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

  handleNextPage = () => {
    this.setState(state => ({ page: state.page + 1 }));
  };

  handleOpen() {
    this.setState({ open: true });
  }

  formatDate(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  }

  pickColor(status) {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  }

  canEdit(role) {
    return role === 'admin' || role === 'owner';
  }

  handleClose() {
    this.setState({ open: false });
  }

  handlePreviousPage = () => {
    this.setState(state => ({ page: Math.max(0, state.page - 1) }));
  };

  handleCollapseAll() {
    this.setState({ expanded: false });
  }

  render() {
    const { item, onSelect, compact } = this.props;
    const { selected, draft, query, page, sort, open, expanded } = this.state;

    if (!item) {
      return null;
    }

    return (
      <article className="purchase-order-preview">
        <PurchaseOrderCommentItem item={item} />
        <PurchaseOrderNoteItem item={item} />
        <PurchaseOrderColumnToggle />
        <Spinner variant="ghost" />
        <PriorityBadge title="Priority badge" />
        <button type="button" onClick={() => this.handleSelect('first')}>Select</button>
        <input value={draft} onChange={this.handleDraftChange} />
        <input type="search" value={query} onChange={event => this.handleSearch(event.target.value)} />
        <button type="button" onClick={this.handleOpen}>Open</button>
        <time>{this.formatDate('2024-03-01')}</time>
        <button type="button" disabled={page === 0} onClick={this.handlePreviousPage}>Back</button>
        <dl className="details">
          <dt>Cancel 1</dt>
          <dd>export</dd>
          <dt>Assign 2</dt>
          <dd>save</dd>
          <dt>Save 3</dt>
          <dd>refresh</dd>
          <dt>Share 4</dt>
          <dd>delete</dd>
          <dt>Filter 5</dt>
          <dd>refresh</dd>
          <dt>Share 6</dt>
          <dd>filter</dd>
          <dt>Share 7</dt>
          <dd>approve</dd>
          <dt>Cancel 8</dt>
          <dd>delete</dd>
          <dt>Share 9</dt>
          <dd>delete</dd>
          <dt>Assign 10</dt>
          <dd>share</dd>
          <dt>Download 11</dt>
          <dd>save</dd>
          <dt>Filter 12</dt>
          <dd>share</dd>
          <dt>Share 13</dt>
          <dd>export</dd>
          <dt>Delete 14</dt>
          <dd>download</dd>
          <dt>Export 15</dt>
          <dd>details</dd>
          <dt>Print 16</dt>
          <dd>cancel</dd>
          <dt>Duplicate 17</dt>
          <dd>details</dd>
          <dt>Export 18</dt>
          <dd>download</dd>
          <dt>Share 19</dt>
          <dd>reject</dd>
          <dt>Delete 20</dt>
          <dd>send</dd>
          <dt>Share 21</dt>
          <dd>approve</dd>
          <dt>Save 22</dt>
          <dd>export</dd>
          <dt>Assign 23</dt>
          <dd>apply</dd>
          <dt>Cancel 24</dt>
          <dd>download</dd>
          <dt>Archive 25</dt>
          <dd>save</dd>
          <dt>Share 26</dt>
          <dd>share</dd>
          <dt>Export 27</dt>
          <dd>print</dd>
          <dt>Cancel 28</dt>
          <dd>apply</dd>
        </dl>
      </article>
    );
  }
}

export default PurchaseOrderPreview;
