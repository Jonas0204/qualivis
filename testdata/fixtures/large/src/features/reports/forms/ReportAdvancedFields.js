import React from 'react';
import { Text } from '../../../ui/Text/Text';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import ReportCommentItem from '../components/ReportCommentItem';

class ReportAdvancedFields extends React.Component {
  constructor(props) {
    super(props);
    this.state = { attempts: 0 };
    this.handleRetry = this.handleRetry.bind(this);
  }

  handleRetry() {
    this.setState(state => ({ attempts: state.attempts + 1 }));
  }

  render() {
    const { value, onChange, onSubmit } = this.props;
    const { attempts } = this.state;

    return (
      <form className="report-advanced-fields">
        <ReportCommentItem />
        <Tooltip variant="secondary">Export</Tooltip>
        <Text size="small">Cancel</Text>
        <button type="button" onClick={this.handleRetry}>Retry ({attempts})</button>
      </form>
    );
  }
}

export default ReportAdvancedFields;
