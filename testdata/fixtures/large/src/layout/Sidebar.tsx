import { Checkbox } from '../ui/Checkbox/Checkbox';
import { SidebarSection } from './SidebarSection';
import { WorkspaceSwitcher } from './WorkspaceSwitcher';

type SidebarProps = {
  title?: string;
  compact?: boolean;
};

export const Sidebar = ({ title, compact }: SidebarProps) => {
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
    <div className="sidebar">
      <SidebarSection />
      <WorkspaceSwitcher />
      <Checkbox variant="ghost" />
    </div>
  );
};
