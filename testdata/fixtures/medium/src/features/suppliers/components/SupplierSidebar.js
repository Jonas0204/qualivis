import React, { useState } from 'react';
import { ImageGallery } from '../../../shared/components/ImageGallery';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { StockItemLink } from '../../inventory/components/StockItemLink';
import SupplierImportDialog from '../dialogs/SupplierImportDialog';
import SupplierRow from './SupplierRow';

export default function SupplierSidebar({ item, onSelect, compact }) {
  const [open, setOpen] = useState(false);

  const computeTotal = (values) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="supplier-sidebar">
      <SupplierRow item={item} />
      {open && <SupplierImportDialog item={item} onClose={handleClose} />}
      <IconButton />
      <ImageGallery items={[item]} />
      <StockItemLink label="Stock item link" />
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
}
