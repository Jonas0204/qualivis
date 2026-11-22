import { type ReactNode } from 'react';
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
  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  return (
    <div className="tabs">
      <Tab variant="secondary">Delete</Tab>
      <TabPanel size="small" />
      <Link variant="secondary">Details</Link>
      <Box />
      {children}
    </div>
  );
}
