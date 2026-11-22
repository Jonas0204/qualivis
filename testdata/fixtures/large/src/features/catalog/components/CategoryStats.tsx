import { CodeBlock } from '../../../shared/components/CodeBlock';
import { CommentList } from '../../../shared/components/CommentList';
import { Icon } from '../../../ui/Icon/Icon';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Link } from '../../../ui/Link/Link';
import { CategoryGeneralFields } from '../forms/CategoryGeneralFields';
import type { Category } from '../types';
import { CategoryAssignee } from './CategoryAssignee';
import { CategorySummary } from './CategorySummary';
import { CategoryTags } from './CategoryTags';

type CategoryStatsProps = {
  item: Category;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function CategoryStats({ item, onSelect, compact }: CategoryStatsProps) {
  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  return (
    <article className="category-stats">
      <CategoryTags items={[item]} />
      <CategoryAssignee item={item} />
      <CategorySummary item={item} />
      <CategoryGeneralFields />
      <Link>Save</Link>
      <IconButton />
      <Icon size="small" />
      <CodeBlock title="Code block" />
      <CommentList items={[item]} />
      {renderCount(3)}
    </article>
  );
}
