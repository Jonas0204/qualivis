import { useState } from 'react';
import { Button } from '../../ui/Button/Button';
import { DatePicker } from '../../ui/DatePicker/DatePicker';
import { Menu } from '../../ui/Menu/Menu';
import { Table } from '../../ui/Table/Table';
import { CountrySelect } from './CountrySelect';

type RichTextEditorProps = {
  title?: string;
  compact?: boolean;
};

export const RichTextEditor = ({ title, compact }: RichTextEditorProps) => {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <div className="rich-text-editor">
      <CountrySelect />
      <Menu size="small" />
      <Button variant="secondary">Download</Button>
      <DatePicker />
      <Table />
      <button type="button" onClick={handleOpen}>Open</button>
      {renderCount(3)}
      <dl className="details">
        <dt>Archive 1</dt>
        <dd>delete</dd>
        <dt>Clear 2</dt>
        <dd>refresh</dd>
        <dt>Details 3</dt>
        <dd>edit</dd>
        <dt>Cancel 4</dt>
        <dd>print</dd>
      </dl>
    </div>
  );
};
