import {
    QualiCard,
    QualiCheckbox,
    QualiLabel,
    QualiRadioGroup,
    QualiSeparator,
    QualiSlider,
    QualiSwitch,
    QualiToggle,
    QualiToggleGroup,
} from '../../index';

/** QualiCheckbox, QualiRadioGroup, QualiSwitch, QualiSlider, QualiToggle, QualiToggleGroup. */
export const ChoicesSection = () => (
    <QualiCard
        title="Choices"
        description="QualiCheckbox, QualiRadioGroup, QualiSwitch, QualiSlider, QualiToggle, QualiToggleGroup"
    >
        <div className="sc-stack">
            <div className="sc-stack">
                <QualiCheckbox label="Show node labels" defaultChecked />
                <QualiCheckbox
                    label="Include test files"
                    description="Files named *.test.* and *.spec.*"
                />
                <QualiCheckbox label="Some folders selected" indeterminate />
                <QualiCheckbox label="Locked setting" disabled defaultChecked />
            </div>
            <QualiSeparator />
            <QualiRadioGroup
                label="Graph view"
                orientation="horizontal"
                defaultValue="app"
                options={[
                    { value: 'app', label: 'App' },
                    { value: 'component', label: 'Component' },
                    { value: 'file', label: 'File', disabled: true },
                ]}
            />
            <QualiSeparator />
            <div className="sc-stack">
                <QualiSwitch label="Fade unrelated nodes" defaultChecked />
                <QualiSwitch label="Live layout" description="Moves nodes while you drag." />
            </div>
            <QualiSeparator />
            <div className="sc-stack">
                <QualiLabel htmlFor="sc-link-distance">Link distance</QualiLabel>
                <QualiSlider id="sc-link-distance" defaultValue={60} />
                <QualiSlider aria-label="Disabled slider" defaultValue={30} disabled />
            </div>
            <QualiSeparator />
            <div className="sc-row">
                <QualiToggle aria-label="Show cluster" defaultPressed>
                    Cluster
                </QualiToggle>
                <QualiToggle variant="outline">Legend</QualiToggle>
                <QualiToggleGroup
                    label="Node shape"
                    defaultValue={['circle']}
                    items={[
                        { value: 'circle', icon: 'circle', ariaLabel: 'Circle' },
                        { value: 'square', icon: 'square', ariaLabel: 'Square' },
                        { value: 'hexagon', icon: 'hexagon', ariaLabel: 'Hexagon' },
                    ]}
                />
                <QualiToggleGroup
                    label="Edges"
                    type="multiple"
                    defaultValue={['imports']}
                    items={[
                        { value: 'imports', label: 'Imports' },
                        { value: 'calls', label: 'Calls' },
                    ]}
                />
            </div>
        </div>
    </QualiCard>
);
