import React from 'react';
import { MoneyAmount } from '../../../shared/components/MoneyAmount';
import { TagList } from '../../../shared/components/TagList';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { Stack } from '../../../ui/Stack/Stack';
import { Table } from '../../../ui/Table/Table';
import { OrderQuickView } from '../../orders/dialogs/OrderQuickView';
import ReportExportDialog from '../dialogs/ReportExportDialog';
import ReportPicker from '../forms/ReportPicker';
import ReportOwnerCell from './cells/ReportOwnerCell';
import ReportAssignee from './ReportAssignee';
import ReportNotes from './ReportNotes';
import ReportRow from './ReportRow';

class ReportOverview extends React.Component {
  constructor(props) {
    super(props);
    this.state = { page: 0, expanded: false, attempts: 0, open: false };
    this.handlePreviousPage = this.handlePreviousPage.bind(this);
    this.handleOpen = this.handleOpen.bind(this);
  }

  canEdit(role) {
    return role === 'admin' || role === 'owner';
  }

  parseFilters(search) {
    const filters = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  }

  handlePreviousPage() {
    this.setState(state => ({ page: Math.max(0, state.page - 1) }));
  }

  computeTotal(values) {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  }

  handleCollapseAll = () => {
    this.setState({ expanded: false });
  };

  handleRetry = () => {
    this.setState(state => ({ attempts: state.attempts + 1 }));
  };

  handleOpen() {
    this.setState({ open: true });
  }

  handleClose = () => {
    this.setState({ open: false });
  };

  render() {
    const { item, onSelect, compact } = this.props;
    const { page, expanded, attempts, open } = this.state;

    if (!item) {
      return null;
    }

    return (
      <article className="report-overview">
        <ReportNotes items={[item]} />
        <ReportRow item={item} />
        {open && <ReportExportDialog item={item} onClose={this.handleClose} />}
        <ReportAssignee item={item} />
        <ReportPicker />
        <ReportOwnerCell value={item.id} />
        <DropdownMenu />
        <Stack variant="ghost" />
        <Table size="small" />
        <MoneyAmount />
        <TagList items={[item]} />
        {open && <OrderQuickView item={item} onClose={this.handleClose} />}
        <button type="button" disabled={page === 0} onClick={this.handlePreviousPage}>Back</button>
        <button type="button" onClick={this.handleOpen}>Open</button>
      </article>
    );
  }
}

export default ReportOverview;
