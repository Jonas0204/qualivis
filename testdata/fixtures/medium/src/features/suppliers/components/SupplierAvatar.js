import React from 'react';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Icon } from '../../../ui/Icon/Icon';

const SupplierAvatar = ({ label, size }) => {
  const formatPercent = (ratio) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  return (
    <span className="supplier-avatar">
      <Icon variant="ghost" />
      <UserAvatar />
    </span>
  );
};

export default SupplierAvatar;
