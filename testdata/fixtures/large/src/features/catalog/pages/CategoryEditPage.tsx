import { useEffect, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { EntityPicker } from '../../../shared/components/EntityPicker';
import { VirtualTable } from '../../../shared/components/VirtualTable';
import { DatePicker } from '../../../ui/DatePicker/DatePicker';
import { Table } from '../../../ui/Table/Table';
import { TextInput } from '../../../ui/TextInput/TextInput';
import { CategoryFilters } from '../components/CategoryFilters';
import { CategoryOverview } from '../components/CategoryOverview';
import { CategoryStats } from '../components/CategoryStats';
import { CategoryTable } from '../components/CategoryTable';
import { CategoryTabs } from '../components/CategoryTabs';
import { CategoryAdvancedFields } from '../forms/CategoryAdvancedFields';
import { CategoryGeneralFields } from '../forms/CategoryGeneralFields';
import { useCategories } from '../hooks/useCategories';

export default function CategoryEditPage() {
  const { data, isLoading, error } = useCategories();
  const items = data ?? [];
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    document.title = 'Category edit page';
  }, []);

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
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

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="category-edit-page">
      <PageContent>
        <PageBreadcrumbs title="Page breadcrumbs" />
        <CategoryOverview item={items[0]} />
        <CategoryFilters />
        {items.map(item => (
          <CategoryStats key={item.id} item={item} />
        ))}
        <CategoryTabs />
        <CategoryTable items={items} />
        <CategoryAdvancedFields />
        <CategoryGeneralFields />
        <DatePicker size="small" />
        <Table />
        <TextInput variant="ghost" />
        <VirtualTable items={items} />
        <EntityPicker title="Entity picker" />
        <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      </PageContent>
    </div>
  );
}
