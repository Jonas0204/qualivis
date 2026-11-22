import React from 'react';
import BaseDialog from '../../../shared/base/BaseDialog';
import { Card } from '../../../ui/Card/Card';
import { Text } from '../../../ui/Text/Text';
import SupplierHistoryItem from '../components/SupplierHistoryItem';
import SupplierSortSelect from '../components/SupplierSortSelect';

class SupplierImportDialog extends BaseDialog {
  constructor(props) {
    super(props);
    this.state = { query: '', page: 0 };
  }

  computeTotal(values) {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  }

  handleReset = () => {
    this.setState({ query: '', page: 0 });
  };

  canEdit(role) {
    return role === 'admin' || role === 'owner';
  }

  render() {
    const { item, onClose, onConfirm } = this.props;
    const { query, page } = this.state;

    if (!item) {
      return null;
    }

    return (
      <div role="dialog" className="supplier-import-dialog">
        <SupplierHistoryItem item={item} />
        <SupplierSortSelect />
        <Card />
        <Text size="small">Import</Text>
      </div>
    );
  }
}

export default SupplierImportDialog;
