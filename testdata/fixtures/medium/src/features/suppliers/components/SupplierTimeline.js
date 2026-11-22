import React from 'react';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { FormField } from '../../../ui/FormField/FormField';
import SupplierAssignee from './SupplierAssignee';

class SupplierTimeline extends React.Component {
  constructor(props) {
    super(props);
    this.state = { page: 0, selected: null };
  }

  handleNextPage = () => {
    this.setState(state => ({ page: state.page + 1 }));
  };

  pickColor(status) {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  }

  handleSelect = (id) => {
    this.setState({ selected: id });
  };

  render() {
    const { items, onSelect, loading } = this.props;
    const { page, selected } = this.state;

    if (loading) {
      return null;
    }

    return (
      <section className="supplier-timeline">
        {items.map(item => (
          <SupplierAssignee key={item.id} item={item} />
        ))}
        <FormField variant="ghost" />
        <DropdownMenu variant="ghost" />
        <button type="button" onClick={this.handleNextPage}>Next</button>
        <span className={'dot dot-' + this.pickColor('open')} />
      </section>
    );
  }
}

export default SupplierTimeline;
