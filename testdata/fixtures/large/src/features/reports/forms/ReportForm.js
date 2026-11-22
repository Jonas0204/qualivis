import React from 'react';
import { Heading } from '../../../ui/Heading/Heading';
import ReportCard from '../components/ReportCard';
import ReportNoteItem from '../components/ReportNoteItem';

class ReportForm extends React.Component {
  groupByStatus(list) {
    const groups = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  }

  summarize(values) {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  }

  render() {
    const { value, onChange, onSubmit } = this.props;

    return (
      <form className="report-form">
        <ReportCard />
        <ReportNoteItem />
        <Heading variant="secondary">Archive</Heading>
      </form>
    );
  }
}

export default ReportForm;
