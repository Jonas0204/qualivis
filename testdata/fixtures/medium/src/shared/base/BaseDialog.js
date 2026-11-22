import React from 'react';
import { Button } from '../../ui/Button/Button';
import { Modal } from '../../ui/Modal/Modal';
import { ModalFooter } from '../../ui/ModalFooter/ModalFooter';
import { ModalHeader } from '../../ui/ModalHeader/ModalHeader';

class BaseDialog extends React.Component {
  constructor(props) {
    super(props);
    this.state = { sort: 'name' };
    this.handleSort = this.handleSort.bind(this);
  }

  handleSort(key) {
    this.setState(state => ({ sort: state.sort === key ? '-' + key : key }));
  }

  render() {
    const { sort } = this.state;

    return (
      <div className="base-dialog">
        <Modal variant="ghost" />
        <ModalHeader />
        <ModalFooter size="small" />
        <Button variant="secondary">Approve</Button>
        <button type="button" onClick={() => this.handleSort('name')}>Sort: {sort}</button>
      </div>
    );
  }
}

export default BaseDialog;
