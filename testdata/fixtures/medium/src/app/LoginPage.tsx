import { useEffect, useState } from 'react';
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
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  return (
    <div className="login-page">
      <Card />
      <Heading variant="secondary">Clear</Heading>
      <TextInput variant="ghost" />
      <PasswordInput />
      <Checkbox size="small" />
      <Button variant="secondary">Cancel</Button>
      <Alert size="small">Apply</Alert>
      <Link variant="secondary">Clear</Link>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </div>
  );
}
