import React from 'react';
import { Button } from '../../../ui/Button/Button';
import { Divider } from '../../../ui/Divider/Divider';
import SupplierActionsMenu from './SupplierActionsMenu';
import SupplierHistory from './SupplierHistory';

class SupplierTimeline extends React.Component {
  constructor(props) {
    super(props);
    this.state = { query: '', page: 0 };
    this.handleSearch = this.handleSearch.bind(this);
  }

  handleReset = () => {
    this.setState({ query: '', page: 0 });
  };

  handleSearch(value) {
    this.setState({ query: value.trim(), page: 0 });
  }

  render() {
    const { items, onSelect, loading } = this.props;
    const { query, page } = this.state;

    if (loading) {
      return null;
    }

    return (
      <section className="supplier-timeline">
        <SupplierHistory items={items} />
        <SupplierActionsMenu />
        <Button variant="secondary">Assign</Button>
        <Divider size="small" />
        <button type="button" onClick={this.handleReset}>Reset</button>
        <input type="search" value={query} onChange={event => this.handleSearch(event.target.value)} />
      </section>
    );
  }
}

export default SupplierTimeline;
