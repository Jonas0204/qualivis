import React from 'react';
import { Button } from '../../../ui/Button/Button';
import ReportIdCell from './cells/ReportIdCell';

class ReportCommentItem extends React.Component {
  constructor(props) {
    super(props);
    this.state = { query: '', page: 0 };
    this.handleSearch = this.handleSearch.bind(this);
  }

  handleSearch(value) {
    this.setState({ query: value.trim(), page: 0 });
  }

  render() {
    const { item, onSelect, compact } = this.props;
    const { query, page } = this.state;

    if (!item) {
      return null;
    }

    return (
      <article className="report-comment-item">
        <ReportIdCell value={item.id} />
        <Button size="small">Apply</Button>
        <input type="search" value={query} onChange={event => this.handleSearch(event.target.value)} />
      </article>
    );
  }
}

export default ReportCommentItem;
