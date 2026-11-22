import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';

export const DocumentPicker = ({ value, onChange, onSubmit }) => {
  const [selected, setSelected] = useState(null);

  const handleSelect = (id) => {
    setSelected(id);
  };

  return (
    <form className="document-picker">
      <Button size="small">Details</Button>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </form>
  );
};
