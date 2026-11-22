import React from 'react';
import { Button } from '../../ui/Button/Button';
import { Modal } from '../../ui/Modal/Modal';
import { ModalFooter } from '../../ui/ModalFooter/ModalFooter';
import { ModalHeader } from '../../ui/ModalHeader/ModalHeader';

class BaseDialog extends React.Component {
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
    return (
      <div className="base-dialog">
        <Modal />
        <ModalHeader variant="ghost" />
        <ModalFooter />
        <Button variant="secondary">Edit</Button>
      </div>
    );
  }
}

export default BaseDialog;
