import React from 'react';
import { PageHeader } from '../../layout/PageHeader';
import { ErrorState } from '../../ui/ErrorState/ErrorState';
import { Spinner } from '../../ui/Spinner/Spinner';

class BasePage extends React.Component {
  constructor(props) {
    super(props);
    this.state = { expanded: false };
  }

  handleToggle = () => {
    this.setState(state => ({ expanded: !state.expanded }));
  };

  isOverdue(dueAt) {
    return new Date(dueAt).getTime() < Date.now();
  }

  render() {
    const { expanded } = this.state;

    return (
      <div className="base-page">
        <PageHeader />
        <Spinner variant="ghost" />
        <ErrorState />
        <button type="button" aria-expanded={expanded} onClick={this.handleToggle}>More</button>
      </div>
    );
  }
}

export default BasePage;
