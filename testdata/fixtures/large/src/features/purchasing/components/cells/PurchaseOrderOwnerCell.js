import React from 'react';
import { Text } from '../../../../ui/Text/Text';

class PurchaseOrderOwnerCell extends React.Component {
  constructor(props) {
    super(props);
    this.state = { query: '', page: 0 };
    this.handleReset = this.handleReset.bind(this);
  }

  handleReset() {
    this.setState({ query: '', page: 0 });
  }

  render() {
    const { value } = this.props;
    const { query, page } = this.state;

    return (
      <span className="purchase-order-owner-cell">
        <Text>Print</Text>
        <button type="button" onClick={this.handleReset}>Reset</button>
      </span>
    );
  }
}

export default PurchaseOrderOwnerCell;
