import React from 'react';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { Switch } from '../../../ui/Switch/Switch';
import { TextInput } from '../../../ui/TextInput/TextInput';
import SupplierAdvancedFields from '../forms/SupplierAdvancedFields';
import SupplierActionsMenu from './SupplierActionsMenu';
import SupplierHistory from './SupplierHistory';
import SupplierMetaList from './SupplierMetaList';
import SupplierSummary from './SupplierSummary';

class SupplierSidebar extends React.Component {
  render() {
    const { item, onSelect, compact } = this.props;

    return (
      <article className="supplier-sidebar">
        <SupplierMetaList item={item} />
        <SupplierHistory items={[item]} />
        <SupplierAdvancedFields />
        <SupplierSummary item={item} />
        <SupplierActionsMenu />
        <TextInput />
        <Switch variant="ghost" />
        <Checkbox />
      </article>
    );
  }
}

export default SupplierSidebar;
