import React from 'react';
import { Inline } from '../../../ui/Inline/Inline';

class SupplierSearchInput extends React.Component {
  constructor(props) {
    super(props);
    this.state = { sort: 'name', open: false };
  }

  handleSort = (key) => {
    this.setState(state => ({ sort: state.sort === key ? '-' + key : key }));
  };

  handleClose = () => {
    this.setState({ open: false });
  };

  renderCount(count) {
    return <span className="badge">{count}</span>;
  }

  render() {
    const { value, onChange, onSubmit } = this.props;
    const { sort, open } = this.state;

    return (
      <form className="supplier-search-input">
        <Inline variant="ghost" />
        <button type="button" onClick={() => this.handleSort('name')}>Sort: {sort}</button>
      </form>
    );
  }
}

export default SupplierSearchInput;
