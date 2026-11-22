import React from 'react';
import { PageHeader } from '../../layout/PageHeader';
import { ErrorState } from '../../ui/ErrorState/ErrorState';
import { Spinner } from '../../ui/Spinner/Spinner';

class BasePage extends React.Component {
  constructor(props) {
    super(props);
    this.state = { selected: null };
    this.handleSelect = this.handleSelect.bind(this);
  }

  handleSelect(id) {
    this.setState({ selected: id });
  }

  renderCount(count) {
    return <span className="badge">{count}</span>;
  }

  render() {
    const { selected } = this.state;

    return (
      <div className="base-page">
        <PageHeader title="Page header" />
        <Spinner variant="ghost" />
        <ErrorState />
        <button type="button" onClick={() => this.handleSelect('first')}>Select</button>
        {this.renderCount(3)}
      </div>
    );
  }
}

export default BasePage;
