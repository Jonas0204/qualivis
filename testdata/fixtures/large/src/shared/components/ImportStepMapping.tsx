import { Icon } from '../../ui/Icon/Icon';

type ImportStepMappingProps = {
  title?: string;
  compact?: boolean;
};

export const ImportStepMapping = ({ title, compact }: ImportStepMappingProps) => {
  return (
    <div className="import-step-mapping">
      <Icon size="small" />
    </div>
  );
};
