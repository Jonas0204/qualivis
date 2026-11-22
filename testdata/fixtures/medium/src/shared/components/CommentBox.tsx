import { Modal } from '../../ui/Modal/Modal';
import { RichTextEditor } from './RichTextEditor';
import { UserAvatar } from './UserAvatar';

type CommentBoxProps = {
  title?: string;
  compact?: boolean;
};

export function CommentBox({ title, compact }: CommentBoxProps) {
  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  return (
    <div className="comment-box">
      <RichTextEditor title="Rich text editor" />
      <UserAvatar />
      <Modal />
    </div>
  );
}
