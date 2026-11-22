import { useState } from 'react';
import { ErrorBoundaryFallback } from '../../../shared/components/ErrorBoundaryFallback';
import { FilePreview } from '../../../shared/components/FilePreview';
import { Stack } from '../../../ui/Stack/Stack';
import { ProductLink } from '../components/ProductLink';
import { ProductSortSelect } from '../components/ProductSortSelect';
import type { Product } from '../types';

type ArchiveProductDialogProps = {
  item: Product;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const ArchiveProductDialog = ({ item, onClose, onConfirm }: ArchiveProductDialogProps) => {
  const [attempts, setAttempts] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  return (
    <div role="dialog" className="archive-product-dialog">
      <ProductSortSelect />
      <ProductLink label="Product link" />
      <Stack size="small" />
      <FilePreview />
      <ErrorBoundaryFallback title="Error boundary fallback" />
    </div>
  );
};
