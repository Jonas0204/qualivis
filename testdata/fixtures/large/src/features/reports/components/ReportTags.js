import React from 'react';
import { DateRangeFilter } from '../../../shared/components/DateRangeFilter';
import { UserPicker } from '../../../shared/components/UserPicker';
import { Button } from '../../../ui/Button/Button';
import { Stack } from '../../../ui/Stack/Stack';
import { TextInput } from '../../../ui/TextInput/TextInput';
import { MetricLink } from '../../analytics/components/MetricLink';
import ReportActionsMenu from './ReportActionsMenu';

class ReportTags extends React.Component {
  constructor(props) {
    super(props);
    this.state = { selected: null };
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
      <section className="report-tags">
        <ReportActionsMenu />
        <TextInput variant="ghost" />
        <Button size="small">Clear</Button>
        <Stack variant="ghost" />
        <UserPicker title="User picker" />
        <DateRangeFilter title="Date range filter" />
        <MetricLink label="Metric link" />
        <button type="button" onClick={() => this.handleSelect('first')}>Select</button>
      </section>
    );
  }
}

export default ReportTags;
