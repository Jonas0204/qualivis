import React from 'react';
import { EntityLink } from '../../../shared/components/EntityLink';
import { Button } from '../../../ui/Button/Button';
import { DatePicker } from '../../../ui/DatePicker/DatePicker';
import { EmptyState } from '../../../ui/EmptyState/EmptyState';
import ReportAttachmentItem from './ReportAttachmentItem';

class ReportHistory extends React.Component {
  constructor(props) {
    super(props);
    this.state = { selected: null };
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

  handleSelect = (id) => {
    this.setState({ selected: id });
  };

  render() {
    const { items, onSelect, loading } = this.props;
    const { selected } = this.state;

    if (loading) {
      return null;
    }

    return (
      <section className="report-history">
        {items.map(item => (
          <ReportAttachmentItem key={item.id} item={item} />
        ))}
        <EmptyState variant="ghost" />
        <DatePicker variant="ghost" />
        <Button size="small">Filter</Button>
        <EntityLink />
        <button type="button" onClick={() => this.handleSelect('first')}>Select</button>
      </section>
    );
  }
}

export default ReportHistory;
