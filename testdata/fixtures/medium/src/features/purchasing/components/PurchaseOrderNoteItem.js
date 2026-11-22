import React from 'react';
import { Button } from '../../../ui/Button/Button';

class PurchaseOrderNoteItem extends React.Component {
  constructor(props) {
    super(props);
    this.state = { selected: null, expanded: false, page: 0 };
    this.handleSelect = this.handleSelect.bind(this);
    this.handleToggle = this.handleToggle.bind(this);
  }

  handleSelect(id) {
    this.setState({ selected: id });
  }

  formatPercent(ratio) {
    return Math.round(ratio * 1000) / 10 + ' %';
  }

  exportCsv(rows) {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  }

  handleToggle() {
    this.setState(state => ({ expanded: !state.expanded }));
  }

  renderEmpty() {
    return <p className="empty">Nothing here yet.</p>;
  }

  handleNextPage = () => {
    this.setState(state => ({ page: state.page + 1 }));
  };

  formatDate(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  }

  render() {
    const { item, onSelect, compact } = this.props;
    const { selected, expanded, page } = this.state;

    if (!item) {
      return null;
    }

    return (
      <article className="purchase-order-note-item">
        <Button size="small">Assign</Button>
        <button type="button" aria-expanded={expanded} onClick={this.handleToggle}>More</button>
        {this.renderEmpty()}
        <time>{this.formatDate('2024-03-01')}</time>
        <dl className="details">
          <dt>Approve 1</dt>
          <dd>print</dd>
          <dt>Apply 2</dt>
          <dd>details</dd>
          <dt>Refresh 3</dt>
          <dd>send</dd>
          <dt>Approve 4</dt>
          <dd>duplicate</dd>
          <dt>Clear 5</dt>
          <dd>assign</dd>
          <dt>Cancel 6</dt>
          <dd>export</dd>
        </dl>
      </article>
    );
  }
}

export default PurchaseOrderNoteItem;
