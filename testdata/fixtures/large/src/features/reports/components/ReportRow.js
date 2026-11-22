import React from 'react';
import { AuditTrail } from '../../../shared/components/AuditTrail';
import { KpiTile } from '../../../shared/components/KpiTile';
import { Card } from '../../../ui/Card/Card';
import { MetricCard } from '../../analytics/components/MetricCard';
import ReportAvatar from './ReportAvatar';

const ReportRow = ({ item, onSelect, compact }) => {
  const groupByStatus = (list) => {
    const groups = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const renderCount = (count) => {
    return <span className="badge">{count}</span>;
  };

  if (!item) {
    return null;
  }

  return (
    <article className="report-row">
      <ReportAvatar label="Report avatar" />
      <Card size="small" />
      <KpiTile title="Kpi tile" />
      <AuditTrail items={[item]} />
      <MetricCard item={item} />
      {renderCount(3)}
    </article>
  );
};

export default ReportRow;
