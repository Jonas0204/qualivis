import { useState } from 'react';
import {
    QualiButton,
    QualiCard,
    QualiDialog,
    QualiDropdownMenu,
    QualiField,
    QualiIcon,
    QualiInput,
    QualiPopover,
    QualiSheet,
    QualiSwitch,
    QualiToast,
    QualiTooltip,
} from '../../index';

/** QualiPopover, QualiDropdownMenu, QualiDialog, alert QualiDialog, QualiSheet, QualiToast, QualiTooltip. */
export const OverlaySection = () => {
    const [dialog, setDialog] = useState(false);
    const [confirm, setConfirm] = useState(false);
    const [sheet, setSheet] = useState(false);
    const [toast, setToast] = useState(false);
    const closeToast = () => setToast(false);

    return (
        <QualiCard
            title="Overlays"
            description="QualiPopover, QualiDropdownMenu, QualiDialog, QualiSheet, QualiToast, QualiTooltip"
        >
            <div className="sc-stack">
                <div className="sc-row">
                    <QualiPopover
                        label="Graph settings"
                        trigger={props => (
                            <QualiButton variant="outline" {...props}>
                                <QualiIcon name="tune" />
                                Settings
                            </QualiButton>
                        )}
                    >
                        {close => (
                            <div className="sc-popover-form">
                                <QualiField label="Label size">
                                    {props => <QualiInput {...props} defaultValue="12 px" />}
                                </QualiField>
                                <QualiSwitch label="Show legend" defaultChecked />
                                <QualiButton variant="primary" size="sm" onClick={close}>
                                    Apply
                                </QualiButton>
                            </div>
                        )}
                    </QualiPopover>
                    <QualiDropdownMenu
                        trigger={props => (
                            <QualiButton variant="outline" {...props}>
                                Actions
                                <QualiIcon name="expand_more" />
                            </QualiButton>
                        )}
                        items={[
                            { type: 'label', label: 'View' },
                            { label: 'Zoom to fit', icon: 'all_out', onSelect: () => {} },
                            {
                                label: 'Save view',
                                icon: 'bookmark_add',
                                shortcut: 'Ctrl+S',
                                onSelect: () => setToast(true),
                            },
                            {
                                label: 'Export SVG',
                                icon: 'download',
                                disabled: true,
                                onSelect: () => {},
                            },
                            { type: 'separator' },
                            {
                                label: 'Remove view',
                                icon: 'delete',
                                danger: true,
                                onSelect: () => setConfirm(true),
                            },
                        ]}
                    />
                    <QualiTooltip text="Opens the source file" side="top">
                        <QualiButton variant="ghost">Hover me</QualiButton>
                    </QualiTooltip>
                </div>
                <div className="sc-row">
                    <QualiButton variant="secondary" onClick={() => setDialog(true)}>
                        Open dialog
                    </QualiButton>
                    <QualiButton variant="secondary" onClick={() => setConfirm(true)}>
                        Alert dialog
                    </QualiButton>
                    <QualiButton variant="secondary" onClick={() => setSheet(true)}>
                        Open sheet
                    </QualiButton>
                    <QualiButton variant="secondary" onClick={() => setToast(true)}>
                        Show toast
                    </QualiButton>
                </div>
            </div>

            <QualiDialog
                open={dialog}
                onClose={() => setDialog(false)}
                title="Which folder is the app?"
                description="Only the files the app uses are analysed."
                footer={
                    <>
                        <QualiButton onClick={() => setDialog(false)}>Cancel</QualiButton>
                        <QualiButton variant="primary" onClick={() => setDialog(false)}>
                            Analyze
                        </QualiButton>
                    </>
                }
            >
                <QualiField label="App folder">
                    {props => <QualiInput {...props} defaultValue="apps/web" />}
                </QualiField>
            </QualiDialog>

            <QualiDialog
                alert
                size="sm"
                open={confirm}
                onClose={() => setConfirm(false)}
                title="Remove this view?"
                description="The saved positions of its nodes are lost."
                footer={
                    <>
                        <QualiButton autoFocus onClick={() => setConfirm(false)}>
                            Keep
                        </QualiButton>
                        <QualiButton variant="danger" onClick={() => setConfirm(false)}>
                            Remove
                        </QualiButton>
                    </>
                }
            />

            <QualiSheet
                open={sheet}
                onClose={() => setSheet(false)}
                title="GraphView.tsx"
                description="src/features/graph"
                footer={<QualiButton onClick={() => setSheet(false)}>Close</QualiButton>}
            >
                <div className="sc-stack">
                    <QualiSwitch label="Highlight imports" defaultChecked />
                    <QualiSwitch label="Show functions" />
                    <p className="sc-mono">Cyclomatic complexity: 7</p>
                </div>
            </QualiSheet>

            <QualiToast
                open={toast}
                onClose={closeToast}
                variant="success"
                title="View saved"
                description="You find it under Saved views."
                action={{ label: 'Undo', onClick: () => {} }}
            />
        </QualiCard>
    );
};
