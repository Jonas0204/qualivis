import React from 'react';
import { TextInput } from '../../../ui/TextInput/TextInput';
import { Toolbar } from '../../../ui/Toolbar/Toolbar';
import { OrderQuickView } from '../../orders/dialogs/OrderQuickView';
import ReportImportDialog from '../dialogs/ReportImportDialog';
import ReportLink from './ReportLink';
import ReportMetaList from './ReportMetaList';
import ReportSkeletonRow from './ReportSkeletonRow';
import ReportTags from './ReportTags';

class ReportFilters extends React.Component {
  constructor(props) {
    super(props);
    this.state = { open: false };
    this.handleClose = this.handleClose.bind(this);
  }

  handleOpen = () => {
    this.setState({ open: true });
  };

  handleClose() {
    this.setState({ open: false });
  }

  render() {
    const { value, onChange, onSubmit } = this.props;
    const { open } = this.state;

    return (
      <form className="report-filters">
        <ReportMetaList />
        {open && <ReportImportDialog onClose={this.handleClose} />}
        <ReportTags items={[]} />
        <ReportSkeletonRow label="Report skeleton row" />
        <ReportLink label="Report link" />
        <Toolbar />
        <TextInput />
        {open && <OrderQuickView onClose={this.handleClose} />}
        <button type="button" onClick={this.handleOpen}>Open</button>
      </form>
    );
  }
}

export default ReportFilters;
