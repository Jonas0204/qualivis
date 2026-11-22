import React from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { Tag } from '../../../ui/Tag/Tag';
import SupplierCommentItem from './SupplierCommentItem';

export default function SupplierHistoryItem({ item, onSelect, compact }) {
  return (
    <article className="supplier-history-item">
      <SupplierCommentItem item={item} />
      <Icon size="small" />
      <Tag>Save</Tag>
    </article>
  );
}
