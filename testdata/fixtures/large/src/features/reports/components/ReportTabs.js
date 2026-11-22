import React from 'react';
import { Text } from '../../../ui/Text/Text';
import ReportMetaList from './ReportMetaList';
import ReportPreview from './ReportPreview';

export default function ReportTabs({ onAction, disabled }) {
  return (
    <div role="toolbar" className="report-tabs">
      <ReportPreview />
      <ReportMetaList />
      <Text size="small">Apply</Text>
    </div>
  );
}
