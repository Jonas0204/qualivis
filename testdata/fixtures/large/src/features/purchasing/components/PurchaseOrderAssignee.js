import React from 'react';
import { TextInput } from '../../../ui/TextInput/TextInput';
import PurchaseOrderAmountCell from './cells/PurchaseOrderAmountCell';
import PurchaseOrderColumnToggle from './PurchaseOrderColumnToggle';

class PurchaseOrderAssignee extends React.Component {
  validate(values) {
    const errors = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  }

  render() {
    const { item, onSelect, compact } = this.props;

    if (!item) {
      return null;
    }

    return (
      <article className="purchase-order-assignee">
        <PurchaseOrderColumnToggle />
        <PurchaseOrderAmountCell value={item.id} />
        <TextInput />
      </article>
    );
  }
}

export default PurchaseOrderAssignee;
