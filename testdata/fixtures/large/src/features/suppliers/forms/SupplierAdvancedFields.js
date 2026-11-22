import React from 'react';
import { EntityLink } from '../../../shared/components/EntityLink';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Alert } from '../../../ui/Alert/Alert';
import { Button } from '../../../ui/Button/Button';
import SupplierIdCell from '../components/cells/SupplierIdCell';
import SupplierColumnToggle from '../components/SupplierColumnToggle';
import SupplierPicker from './SupplierPicker';

export default function SupplierAdvancedFields({ value, onChange, onSubmit }) {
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
    <form className="supplier-advanced-fields">
      <SupplierColumnToggle />
      <SupplierPicker />
      <SupplierIdCell value="–" />
      <Alert>Send</Alert>
      <Button variant="secondary">Reject</Button>
      <UserAvatar />
      <EntityLink />
    </form>
  );
}
