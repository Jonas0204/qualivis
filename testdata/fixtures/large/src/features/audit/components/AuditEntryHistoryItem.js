import React from 'react';
import { PhoneNumber } from '../../../shared/components/PhoneNumber';
import { Heading } from '../../../ui/Heading/Heading';
import { Select } from '../../../ui/Select/Select';
import { MemberPicker } from '../../users/forms/MemberPicker';

export default function AuditEntryHistoryItem({ item, onSelect, compact }) {
  return (
    <article className="audit-entry-history-item">
      <Heading size="small">Filter</Heading>
      <Select />
      <PhoneNumber />
      <MemberPicker />
    </article>
  );
}
