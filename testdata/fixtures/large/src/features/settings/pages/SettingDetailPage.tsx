import { useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { PageHeader } from '../../../layout/PageHeader';
import { SavedFilters } from '../../../shared/components/SavedFilters';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Card } from '../../../ui/Card/Card';
import { Icon } from '../../../ui/Icon/Icon';
import { Tag } from '../../../ui/Tag/Tag';
import { SettingChartPanel } from '../components/SettingChartPanel';
import { SettingNotes } from '../components/SettingNotes';
import { SettingTable } from '../components/SettingTable';
import { SettingTimeline } from '../components/SettingTimeline';
import { useSettings } from '../hooks/useSettings';

export default function SettingDetailPage() {
  const { data, isLoading, error } = useSettings();
  const items = data ?? [];
  const [open, setOpen] = useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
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

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="setting-detail-page">
      <PageContent>
        <PageHeader />
        <PageBreadcrumbs />
        <SettingTable items={items} />
        <SettingTimeline items={items} />
        <SettingChartPanel item={items[0]} />
        <SettingNotes items={items} />
        <Icon variant="ghost" />
        <Tag variant="secondary">Edit</Tag>
        <Card />
        <SavedFilters title="Saved filters" />
        <UserAvatar title="User avatar" />
        <span className={'dot dot-' + pickColor('open')} />
      </PageContent>
    </div>
  );
}
