import { type FormEvent, useState } from 'react';
import { Link } from '../../../ui/Link/Link';
import { ProductSearchInput } from '../forms/ProductSearchInput';

type ProductPriorityIconProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function ProductPriorityIcon({ label, size }: ProductPriorityIconProps) {
  const [draft, setDraft] = useState('');
  const [selected, setSelected] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  return (
    <span className="product-priority-icon">
      <ProductSearchInput />
      <Link size="small">Details</Link>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <dl className="details">
        <dt>Reject 1</dt>
        <dd>refresh</dd>
        <dt>Duplicate 2</dt>
        <dd>save</dd>
        <dt>Download 3</dt>
        <dd>delete</dd>
        <dt>Download 4</dt>
        <dd>send</dd>
        <dt>Archive 5</dt>
        <dd>filter</dd>
        <dt>Archive 6</dt>
        <dd>export</dd>
      </dl>
    </span>
  );
}
