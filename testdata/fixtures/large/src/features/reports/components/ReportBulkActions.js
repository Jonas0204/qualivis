import React from 'react';
import { Skeleton } from '../../../ui/Skeleton/Skeleton';
import { TextInput } from '../../../ui/TextInput/TextInput';
import ReportDateCell from './cells/ReportDateCell';
import ReportCommentItem from './ReportCommentItem';
import ReportTags from './ReportTags';

export default function ReportBulkActions({ onAction, disabled }) {
  return (
    <div role="toolbar" className="report-bulk-actions">
      <ReportTags items={[]} />
      <ReportCommentItem />
      <ReportDateCell value="–" />
      <TextInput />
      <Skeleton size="small" />
    </div>
  );
}
