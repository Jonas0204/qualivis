import { useState } from 'react';
import { KeyValueList } from '../../../ui/KeyValueList/KeyValueList';
import { Table } from '../../../ui/Table/Table';

type ConversationActionsMenuProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const ConversationActionsMenu = ({ onAction, disabled }: ConversationActionsMenuProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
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

  return (
    <div role="toolbar" className="conversation-actions-menu">
      <KeyValueList variant="ghost" />
      <Table size="small" />
      <button type="button" onClick={handleReset}>Reset</button>
      <dl className="details">
        <dt>Export 1</dt>
        <dd>cancel</dd>
        <dt>Approve 2</dt>
        <dd>send</dd>
        <dt>Save 3</dt>
        <dd>send</dd>
        <dt>Export 4</dt>
        <dd>filter</dd>
        <dt>Assign 5</dt>
        <dd>print</dd>
        <dt>Share 6</dt>
        <dd>refresh</dd>
        <dt>Duplicate 7</dt>
        <dd>refresh</dd>
      </dl>
    </div>
  );
};
