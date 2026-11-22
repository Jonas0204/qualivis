import React from 'react';
import { CopyableId } from '../../../../shared/components/CopyableId';
import { Geocoder } from '../../../../shared/components/Geocoder';
import { Tag } from '../../../../ui/Tag/Tag';

const SupplierDateCell = ({ value }) => {
  const formatCount = (count) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const parseFilters = (search) => {
    const filters = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  return (
    <span className="supplier-date-cell">
      <Tag variant="secondary">Send</Tag>
      <Geocoder />
      <CopyableId title="Copyable id" />
    </span>
  );
};

export default SupplierDateCell;
