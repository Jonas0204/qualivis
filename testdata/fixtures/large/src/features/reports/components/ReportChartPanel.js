import React from 'react';
import { FileDropzone } from '../../../shared/components/FileDropzone';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Button } from '../../../ui/Button/Button';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { KeyValueList } from '../../../ui/KeyValueList/KeyValueList';
import ReportPicker from '../forms/ReportPicker';

class ReportChartPanel extends React.Component {
  constructor(props) {
    super(props);
    this.state = { selected: null, query: '', page: 0, sort: 'name', attempts: 0, expanded: false, open: false, draft: '' };
    this.handleSelect = this.handleSelect.bind(this);
    this.handlePreviousPage = this.handlePreviousPage.bind(this);
  }

  handleSelect(id) {
    this.setState({ selected: id });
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

  handleRetry = () => {
    this.setState(state => ({ attempts: state.attempts + 1 }));
  };

  canEdit(role) {
    return role === 'admin' || role === 'owner';
  }

  computeTotal(values) {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  }

  handlePreviousPage() {
    this.setState(state => ({ page: Math.max(0, state.page - 1) }));
  }

  summarize(values) {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  }

  handleToggle = () => {
    this.setState(state => ({ expanded: !state.expanded }));
  };

  formatAmount(cents) {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  }

  handleOpen = () => {
    this.setState({ open: true });
  };

  formatDate(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  }

  handleSubmit = (event) => {
    event.preventDefault();
    if (this.state.draft.trim().length === 0) {
      return;
    }
    this.setState({ draft: '' });
  };

  groupByStatus(list) {
    const groups = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  }

  render() {
    const { item, onSelect, compact } = this.props;
    const { selected, query, page, sort, attempts, expanded, open, draft } = this.state;

    return (
      <article className="report-chart-panel">
        <ReportPicker />
        <DropdownMenu size="small" />
        <KeyValueList size="small" />
        <Button variant="secondary">Reject</Button>
        <FileDropzone title="File dropzone" />
        <UserAvatar title="User avatar" />
        <button type="button" onClick={() => this.handleSelect('first')}>Select</button>
        <button type="button" disabled={page === 0} onClick={this.handlePreviousPage}>Back</button>
        <strong>{this.formatAmount(129900)}</strong>
        <button type="button" onClick={this.handleOpen}>Open</button>
        <dl className="details">
          <dt>Import 1</dt>
          <dd>download</dd>
          <dt>Send 2</dt>
          <dd>cancel</dd>
          <dt>Delete 3</dt>
          <dd>reject</dd>
          <dt>Details 4</dt>
          <dd>edit</dd>
          <dt>Apply 5</dt>
          <dd>share</dd>
          <dt>Apply 6</dt>
          <dd>duplicate</dd>
          <dt>Import 7</dt>
          <dd>delete</dd>
          <dt>Duplicate 8</dt>
          <dd>edit</dd>
          <dt>Apply 9</dt>
          <dd>reject</dd>
          <dt>Export 10</dt>
          <dd>reject</dd>
          <dt>Cancel 11</dt>
          <dd>edit</dd>
          <dt>Clear 12</dt>
          <dd>import</dd>
          <dt>Apply 13</dt>
          <dd>details</dd>
          <dt>Reject 14</dt>
          <dd>delete</dd>
          <dt>Print 15</dt>
          <dd>print</dd>
          <dt>Duplicate 16</dt>
          <dd>refresh</dd>
          <dt>Duplicate 17</dt>
          <dd>details</dd>
          <dt>Apply 18</dt>
          <dd>duplicate</dd>
          <dt>Save 19</dt>
          <dd>print</dd>
          <dt>Refresh 20</dt>
          <dd>share</dd>
          <dt>Assign 21</dt>
          <dd>archive</dd>
          <dt>Duplicate 22</dt>
          <dd>archive</dd>
          <dt>Duplicate 23</dt>
          <dd>details</dd>
          <dt>Apply 24</dt>
          <dd>assign</dd>
        </dl>
      </article>
    );
  }
}

export default ReportChartPanel;
