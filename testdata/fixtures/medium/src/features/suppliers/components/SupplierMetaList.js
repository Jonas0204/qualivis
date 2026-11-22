import React from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import SupplierSearchInput from '../forms/SupplierSearchInput';
import SupplierSortSelect from './SupplierSortSelect';

class SupplierMetaList extends React.Component {
  renderEmpty() {
    return <p className="empty">Nothing here yet.</p>;
  }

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

  computeTotal(values) {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  }

  render() {
    const { item, onSelect, compact } = this.props;

    return (
      <article className="supplier-meta-list">
        <SupplierSortSelect />
        <SupplierSearchInput />
        <Icon />
        {this.renderEmpty()}
        <span className={'dot dot-' + this.pickColor('open')} />
      </article>
    );
  }
}

export default SupplierMetaList;
