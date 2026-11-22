import { type ReactNode, useState } from 'react';
import { Box } from '../Box/Box';
import { Link } from '../Link/Link';
import { Tab } from '../Tab/Tab';
import { TabPanel } from '../TabPanel/TabPanel';

type TabsProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function Tabs({ children, variant, size }: TabsProps) {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  return (
    <div className="tabs">
      <Tab variant="secondary">Export</Tab>
      <TabPanel size="small" />
      <Link size="small">Save</Link>
      <Box />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      {children}
    </div>
  );
}
