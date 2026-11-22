import { memo, useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';

export const DocumentPriorityIcon = memo(function DocumentPriorityIcon({ label, size }) {
  const [selected, setSelected] = useState(null);

  const handleSelect = (id) => {
    setSelected(id);
  };

  return (
    <span className="document-priority-icon">
      <Icon size="small" />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </span>
  );
});
