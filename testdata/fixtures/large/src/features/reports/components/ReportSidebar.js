import React from 'react';
import { PriorityBadge } from '../../../shared/components/PriorityBadge';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { TableCell } from '../../../ui/TableCell/TableCell';
import ReportAssignee from './ReportAssignee';
import ReportCard from './ReportCard';
import ReportLink from './ReportLink';
import ReportTooltip from './ReportTooltip';

class ReportSidebar extends React.Component {
  computeTotal(values) {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  }

  render() {
    const { item, onSelect, compact } = this.props;

    if (!item) {
      return null;
    }

    return (
      <article className="report-sidebar">
        <ReportAssignee item={item} />
        <ReportCard item={item} />
        <ReportTooltip label="Report tooltip" />
        <ReportLink label="Report link" />
        <TableCell size="small" />
        <PriorityBadge title="Priority badge" />
        <UserAvatar />
      </article>
    );
  }
}

export default ReportSidebar;
