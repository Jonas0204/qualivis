import React from 'react';
import { Inline } from '../../../ui/Inline/Inline';
import SupplierOwnerCell from './cells/SupplierOwnerCell';
import SupplierAvatar from './SupplierAvatar';
import SupplierSortSelect from './SupplierSortSelect';

class SupplierTags extends React.Component {
  constructor(props) {
    super(props);
    this.state = { selected: null, attempts: 0, page: 0 };
    this.handleRetry = this.handleRetry.bind(this);
    this.handleNextPage = this.handleNextPage.bind(this);
  }

  componentDidUpdate(prevProps) {
    if (prevProps.items !== this.props.items) {
      this.setState({ page: 0 });
    }
  }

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

  groupByStatus(list) {
    const groups = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  }

  handleSelect = (id) => {
    this.setState({ selected: id });
  };

  handleRetry() {
    this.setState(state => ({ attempts: state.attempts + 1 }));
  }

  handleNextPage() {
    this.setState(state => ({ page: state.page + 1 }));
  }

  canEdit(role) {
    return role === 'admin' || role === 'owner';
  }

  render() {
    const { items, onSelect, loading } = this.props;
    const { selected, attempts, page } = this.state;

    if (loading) {
      return null;
    }

    return (
      <section className="supplier-tags">
        <SupplierSortSelect />
        {items.map(item => (
          <SupplierOwnerCell key={item.id} value={item.id} />
        ))}
        <SupplierAvatar label="Supplier avatar" />
        <Inline size="small" />
        <button type="button" onClick={() => this.handleSelect('first')}>Select</button>
        <button type="button" onClick={this.handleRetry}>Retry ({attempts})</button>
        <button type="button" onClick={this.handleNextPage}>Next</button>
        <dl className="details">
          <dt>Edit 1</dt>
          <dd>archive</dd>
          <dt>Filter 2</dt>
          <dd>cancel</dd>
          <dt>Save 3</dt>
          <dd>send</dd>
          <dt>Import 4</dt>
          <dd>filter</dd>
          <dt>Delete 5</dt>
          <dd>share</dd>
        </dl>
      </section>
    );
  }
}

export default SupplierTags;
