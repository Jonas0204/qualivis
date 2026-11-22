import React from 'react';
import { Modal } from '../../../ui/Modal/Modal';
import { StatCard } from '../../../ui/StatCard/StatCard';
import ReportExportDialog from '../dialogs/ReportExportDialog';
import ReportImportDialog from '../dialogs/ReportImportDialog';

class ReportActivityPanel extends React.Component {
  constructor(props) {
    super(props);
    this.state = { attempts: 0, draft: '', query: '', page: 0, open: false };
    this.handleOpen = this.handleOpen.bind(this);
    this.handleClose = this.handleClose.bind(this);
  }

  handleRetry = () => {
    this.setState(state => ({ attempts: state.attempts + 1 }));
  };

  handleSubmit = (event) => {
    event.preventDefault();
    if (this.state.draft.trim().length === 0) {
      return;
    }
    this.setState({ draft: '' });
  };

  handleSearch = (value) => {
    this.setState({ query: value.trim(), page: 0 });
  };

  renderEmpty() {
    return <p className="empty">Nothing here yet.</p>;
  }

  handleOpen() {
    this.setState({ open: true });
  }

  handleClose() {
    this.setState({ open: false });
  }

  render() {
    const { items, onSelect, loading } = this.props;
    const { attempts, draft, query, page, open } = this.state;

    if (loading) {
      return null;
    }

    return (
      <section className="report-activity-panel">
        {open && <ReportImportDialog item={items[0]} onClose={this.handleClose} />}
        {open && <ReportExportDialog item={items[0]} onClose={this.handleClose} />}
        <StatCard variant="ghost" />
        <Modal variant="ghost" />
        <button type="submit" onClick={this.handleSubmit}>Save</button>
        <input type="search" value={query} onChange={event => this.handleSearch(event.target.value)} />
        {this.renderEmpty()}
        <button type="button" onClick={this.handleOpen}>Open</button>
      </section>
    );
  }
}

export default ReportActivityPanel;
