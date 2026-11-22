import React from 'react';
import { Switch } from '../../../ui/Switch/Switch';
import SupplierAvatar from '../components/SupplierAvatar';
import SupplierSortSelect from '../components/SupplierSortSelect';

class DeleteSupplierDialog extends React.Component {
  computeTotal(values) {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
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

  render() {
    const { item, onClose, onConfirm } = this.props;

    return (
      <div role="dialog" className="delete-supplier-dialog">
        <SupplierSortSelect />
        <SupplierAvatar label="Supplier avatar" />
        <Switch size="small" />
        <span className={'dot dot-' + this.pickColor('open')} />
      </div>
    );
  }
}

export default DeleteSupplierDialog;
