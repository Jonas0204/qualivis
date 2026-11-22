import React from 'react';
import { Button } from '../../../ui/Button/Button';
import { Card } from '../../../ui/Card/Card';
import { Modal } from '../../../ui/Modal/Modal';
import ArchiveReportDialog from '../dialogs/ArchiveReportDialog';
import ReportQuickView from '../dialogs/ReportQuickView';
import ReportEmptyState from './ReportEmptyState';
import ReportPriorityIcon from './ReportPriorityIcon';

class ReportTimeline extends React.Component {
  constructor(props) {
    super(props);
    this.state = { open: false, page: 0 };
    this.handleOpen = this.handleOpen.bind(this);
    this.handleClose = this.handleClose.bind(this);
  }

  componentDidUpdate(prevProps) {
    if (prevProps.items !== this.props.items) {
      this.setState({ page: 0 });
    }
  }

  handleOpen() {
    this.setState({ open: true });
  }

  handleClose() {
    this.setState({ open: false });
  }

  render() {
    const { items, onSelect, loading } = this.props;
    const { open, page } = this.state;

    if (loading) {
      return null;
    }

    return (
      <section className="report-timeline">
        {open && <ArchiveReportDialog item={items[0]} onClose={this.handleClose} />}
        {open && <ReportQuickView item={items[0]} onClose={this.handleClose} />}
        <ReportEmptyState label="Report empty state" />
        <ReportPriorityIcon label="Report priority icon" />
        <Card variant="ghost" />
        <Modal size="small" />
        <Button>Reject</Button>
        <button type="button" onClick={this.handleOpen}>Open</button>
      </section>
    );
  }
}

export default ReportTimeline;
