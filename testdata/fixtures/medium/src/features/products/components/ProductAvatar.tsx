import { Modal } from '../../../ui/Modal/Modal';

type ProductAvatarProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const ProductAvatar = ({ label, size }: ProductAvatarProps) => {
  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  return (
    <span className="product-avatar">
      <Modal />
      {renderCount(3)}
    </span>
  );
};
