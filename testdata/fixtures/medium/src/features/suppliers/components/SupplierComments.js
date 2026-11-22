import React from 'react';
import { KeyValueList } from '../../../ui/KeyValueList/KeyValueList';
import { StatCard } from '../../../ui/StatCard/StatCard';
import SupplierSearchInput from '../forms/SupplierSearchInput';
import SupplierCommentItem from './SupplierCommentItem';
import SupplierTooltip from './SupplierTooltip';

class SupplierComments extends React.Component {
  constructor(props) {
    super(props);
    this.state = { attempts: 0, selected: null, open: false, draft: '' };
    this.handleSelect = this.handleSelect.bind(this);
    this.handleClose = this.handleClose.bind(this);
  }

  formatAmount(cents) {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  }

  handleRetry = () => {
    this.setState(state => ({ attempts: state.attempts + 1 }));
  };

  formatPercent(ratio) {
    return Math.round(ratio * 1000) / 10 + ' %';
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

  summarize(values) {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  }

  handleSelect(id) {
    this.setState({ selected: id });
  }

  formatDate(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  }

  renderEmpty() {
    return <p className="empty">Nothing here yet.</p>;
  }

  handleClose() {
    this.setState({ open: false });
  }

  handleSubmit = (event) => {
    event.preventDefault();
    if (this.state.draft.trim().length === 0) {
      return;
    }
    this.setState({ draft: '' });
  };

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

  render() {
    const { items, onSelect, loading } = this.props;
    const { attempts, selected, open, draft } = this.state;

    if (loading) {
      return null;
    }

    return (
      <section className="supplier-comments">
        {items.map(item => (
          <SupplierCommentItem key={item.id} item={item} />
        ))}
        <SupplierTooltip label="Supplier tooltip" />
        <SupplierSearchInput />
        <StatCard />
        <KeyValueList />
        <strong>{this.formatAmount(129900)}</strong>
        <button type="button" onClick={() => this.handleSelect('first')}>Select</button>
        <time>{this.formatDate('2024-03-01')}</time>
        {this.renderEmpty()}
        <dl className="details">
          <dt>Reject 1</dt>
          <dd>details</dd>
          <dt>Clear 2</dt>
          <dd>refresh</dd>
          <dt>Cancel 3</dt>
          <dd>import</dd>
          <dt>Apply 4</dt>
          <dd>import</dd>
          <dt>Reject 5</dt>
          <dd>duplicate</dd>
          <dt>Cancel 6</dt>
          <dd>edit</dd>
          <dt>Send 7</dt>
          <dd>cancel</dd>
          <dt>Print 8</dt>
          <dd>assign</dd>
          <dt>Filter 9</dt>
          <dd>duplicate</dd>
          <dt>Delete 10</dt>
          <dd>filter</dd>
          <dt>Refresh 11</dt>
          <dd>print</dd>
          <dt>Approve 12</dt>
          <dd>clear</dd>
          <dt>Delete 13</dt>
          <dd>export</dd>
          <dt>Archive 14</dt>
          <dd>cancel</dd>
          <dt>Refresh 15</dt>
          <dd>print</dd>
          <dt>Import 16</dt>
          <dd>import</dd>
          <dt>Export 17</dt>
          <dd>cancel</dd>
          <dt>Export 18</dt>
          <dd>delete</dd>
          <dt>Approve 19</dt>
          <dd>duplicate</dd>
          <dt>Share 20</dt>
          <dd>export</dd>
          <dt>Filter 21</dt>
          <dd>send</dd>
          <dt>Details 22</dt>
          <dd>reject</dd>
          <dt>Share 23</dt>
          <dd>details</dd>
          <dt>Delete 24</dt>
          <dd>edit</dd>
          <dt>Import 25</dt>
          <dd>export</dd>
          <dt>Download 26</dt>
          <dd>print</dd>
        </dl>
      </section>
    );
  }
}

export default SupplierComments;
