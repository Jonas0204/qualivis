import { Button } from '../ui/Button/Button';
import { Link } from '../ui/Link/Link';
import { Tooltip } from '../ui/Tooltip/Tooltip';
import { SearchResultItem } from './SearchResultItem';

type SearchResultsProps = {
  title?: string;
  compact?: boolean;
};

export const SearchResults = ({ title, compact }: SearchResultsProps) => {
  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  return (
    <div className="search-results">
      <SearchResultItem title="Search result item" />
      <Button variant="secondary">Refresh</Button>
      <Link>Edit</Link>
      <Tooltip variant="secondary">Cancel</Tooltip>
    </div>
  );
};
