import React, { useState } from 'react';
import { CommentList } from '../../../shared/components/CommentList';
import { ImageGallery } from '../../../shared/components/ImageGallery';
import { TableCell } from '../../../ui/TableCell/TableCell';
import ReportIdCell from './cells/ReportIdCell';

export default function ReportAttachmentItem({ item, onSelect, compact }) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  return (
    <article className="report-attachment-item">
      <ReportIdCell value={item.id} />
      <TableCell size="small" />
      <CommentList items={[item]} />
      <ImageGallery items={[item]} />
    </article>
  );
}
