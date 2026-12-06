import { useState } from 'react';
import {
    QualiButton,
    QualiCard,
    QualiField,
    QualiInput,
    QualiSelect,
    QualiTextarea,
} from '../../index';

const metrics = [
    { value: 'loc', label: 'Lines of code' },
    { value: 'cyclomatic', label: 'Cyclomatic complexity' },
    { value: 'maintainability', label: 'Maintainability' },
    { value: 'halstead', label: 'Halstead effort', disabled: true },
];

/** QualiField with QualiInput, QualiSelect and QualiTextarea; one field shows an error. */
export const FormSection = () => {
    const [folder, setFolder] = useState('src/app');
    return (
        <QualiCard
            title="Text fields"
            description="QualiField, QualiLabel, QualiInput, QualiSelect, QualiTextarea"
            footer={
                <>
                    <QualiButton>Reset</QualiButton>
                    <QualiButton variant="primary">Save view</QualiButton>
                </>
            }
        >
            <div className="sc-stack">
                <QualiField label="Search files" hint="Matches file names and folders.">
                    {props => <QualiInput {...props} icon="search" placeholder="e.g. GraphView" />}
                </QualiField>
                <QualiField
                    label="App folder"
                    error={folder.trim() === '' ? 'Choose the folder of the app.' : undefined}
                >
                    {props => (
                        <QualiInput
                            {...props}
                            value={folder}
                            onChange={event => setFolder(event.currentTarget.value)}
                        />
                    )}
                </QualiField>
                <QualiField label="Node size metric">
                    {({ invalid, ...props }) => (
                        <QualiSelect
                            {...props}
                            invalid={invalid}
                            options={metrics}
                            defaultValue="loc"
                        />
                    )}
                </QualiField>
                <QualiField label="Notes" hint="Saved with the view.">
                    {props => (
                        <QualiTextarea {...props} placeholder="What stands out in this graph?" />
                    )}
                </QualiField>
            </div>
        </QualiCard>
    );
};
