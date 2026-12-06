import { QualiAccordion, QualiBreadcrumb, QualiCard, QualiTabs } from '../../index';

/** QualiTabs in both looks, QualiBreadcrumb, QualiAccordion. */
export const NavigationSection = () => (
    <QualiCard title="Navigation" description="QualiTabs, QualiBreadcrumb, QualiAccordion">
        <div className="sc-stack">
            <QualiBreadcrumb
                items={[
                    { label: 'Project', onClick: () => {} },
                    { label: 'src', onClick: () => {} },
                    { label: 'GraphView.tsx' },
                ]}
            />
            <QualiTabs
                label="Panels"
                items={[
                    {
                        id: 'quality',
                        label: 'Code quality',
                        content: 'Metrics of the selected node.',
                    },
                    { id: 'source', label: 'Source', content: 'The file with its highlights.' },
                    { id: 'tree', label: 'Files', content: 'All files of the project.' },
                ]}
            />
            <QualiTabs
                label="View"
                variant="segmented"
                items={[
                    { id: 'app', label: 'App', content: 'All components and their imports.' },
                    { id: 'component', label: 'Component', content: 'One component in detail.' },
                    { id: 'off', label: 'Off', content: '', disabled: true },
                ]}
            />
            <QualiAccordion
                exclusive
                defaultOpen={['loc']}
                items={[
                    {
                        id: 'loc',
                        title: 'Lines of code',
                        content: 'Physical lines without blank lines and comments.',
                    },
                    {
                        id: 'cyclomatic',
                        title: 'Cyclomatic complexity',
                        content: 'Number of independent paths through a function.',
                    },
                    {
                        id: 'maintainability',
                        title: 'Maintainability',
                        content: 'Index from 0 to 171; higher is easier to maintain.',
                    },
                ]}
            />
        </div>
    </QualiCard>
);
