import { Alert } from '../ui/Alert/Alert';
import { Button } from '../ui/Button/Button';
import { Card } from '../ui/Card/Card';
import { Checkbox } from '../ui/Checkbox/Checkbox';
import { Heading } from '../ui/Heading/Heading';
import { Link } from '../ui/Link/Link';
import { PasswordInput } from '../ui/PasswordInput/PasswordInput';
import { TextInput } from '../ui/TextInput/TextInput';

type LoginPageProps = {
  title?: string;
  compact?: boolean;
};

export function LoginPage({ title, compact }: LoginPageProps) {
  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  return (
    <div className="login-page">
      <Card size="small" />
      <Heading>Duplicate</Heading>
      <TextInput />
      <PasswordInput />
      <Checkbox />
      <Button variant="secondary">Clear</Button>
      <Alert>Save</Alert>
      <Link size="small">Duplicate</Link>
    </div>
  );
}
