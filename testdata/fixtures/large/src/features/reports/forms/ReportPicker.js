import React, { useState } from 'react';
import { Text } from '../../../ui/Text/Text';

export default function ReportPicker({ value, onChange, onSubmit }) {
  const [selected, setSelected] = useState(null);

  const validate = (values) => {
    const errors = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const handleSelect = (id) => {
    setSelected(id);
  };

  const computeTotal = (values) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  return (
    <form className="report-picker">
      <Text>Delete</Text>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </form>
  );
}
