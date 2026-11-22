import React from 'react';
import { Alert } from '../../../ui/Alert/Alert';
import { Icon } from '../../../ui/Icon/Icon';

const SupplierSortSelect = ({ value, onChange, onSubmit }) => {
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
    <form className="supplier-sort-select">
      <Icon />
      <Alert size="small">Import</Alert>
    </form>
  );
};

export default SupplierSortSelect;
