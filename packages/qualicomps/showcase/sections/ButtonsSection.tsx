import {
    type IconSet,
    QualiAvatar,
    QualiBadge,
    QualiButton,
    QualiButtonGroup,
    QualiCard,
    QualiIcon,
    QualiIconProvider,
    QualiKbd,
    QualiSeparator,
    QualiSpinner,
    QualiTooltip,
} from '../../index';

/** An own SVG icon in the text colour, as a host registers it. */
const ownIcons: IconSet = {
    sc_node: {
        viewBox: '0 0 24 24',
        content: (
            <>
                <circle cx={12} cy={12} r={9} fill="none" stroke="currentColor" strokeWidth={2} />
                <circle cx={12} cy={12} r={4} fill="currentColor" />
            </>
        ),
    },
};

/** QualiButton, QualiButtonGroup, QualiTooltip on icon buttons, QualiBadge, QualiKbd, QualiAvatar. */
export const ButtonsSection = () => (
    <QualiCard
        className="sc-wide"
        title="Buttons and labels"
        description="QualiButton, QualiButtonGroup, QualiTooltip, QualiBadge, QualiKbd, QualiAvatar, QualiSeparator"
    >
        <div className="sc-stack">
            <div>
                <p className="sc-caption">Variants</p>
                <div className="sc-row">
                    <QualiButton variant="primary">Analyze project</QualiButton>
                    <QualiButton variant="secondary">Export report</QualiButton>
                    <QualiButton variant="outline">Toggle cluster</QualiButton>
                    <QualiButton>Cancel</QualiButton>
                    <QualiButton variant="danger">Remove view</QualiButton>
                    <QualiButton variant="link">Open docs</QualiButton>
                    <QualiButton variant="primary" disabled>
                        Disabled
                    </QualiButton>
                </div>
            </div>
            <div>
                <p className="sc-caption">Sizes, icons, loading</p>
                <div className="sc-row">
                    <QualiButton variant="outline" size="sm">
                        Small
                    </QualiButton>
                    <QualiButton variant="outline">Medium</QualiButton>
                    <QualiButton variant="outline" size="lg">
                        Large
                    </QualiButton>
                    <QualiButton variant="primary">
                        <QualiIcon name="upload_file" />
                        Browse folder
                    </QualiButton>
                    <QualiButton variant="secondary" disabled>
                        <QualiSpinner size={14} label="Analyzing" />
                        Analyzing…
                    </QualiButton>
                    <QualiSeparator orientation="vertical" />
                    <QualiTooltip text="Back to app graph">
                        <QualiButton size="icon" aria-label="Back to app graph">
                            <QualiIcon name="arrow_back" />
                        </QualiButton>
                    </QualiTooltip>
                    <QualiTooltip text="Zoom to fit">
                        <QualiButton size="icon" variant="outline" aria-label="Zoom to fit">
                            <QualiIcon name="all_out" />
                        </QualiButton>
                    </QualiTooltip>
                    <QualiTooltip text="Enter fullscreen">
                        <QualiButton size="icon-sm" aria-label="Toggle fullscreen">
                            <QualiIcon name="fullscreen" />
                        </QualiButton>
                    </QualiTooltip>
                    <QualiButtonGroup label="Zoom">
                        <QualiButton variant="outline" aria-label="Zoom out">
                            <QualiIcon name="remove" />
                        </QualiButton>
                        <QualiButton variant="outline">100%</QualiButton>
                        <QualiButton variant="outline" aria-label="Zoom in">
                            <QualiIcon name="add" />
                        </QualiButton>
                    </QualiButtonGroup>
                </div>
            </div>
            <div>
                <p className="sc-caption">Icons: Material and own SVG icons (QualiIconProvider)</p>
                <QualiIconProvider icons={ownIcons}>
                    <div className="sc-row">
                        <QualiIcon name="settings" />
                        <QualiIcon name="settings" size={32} />
                        <QualiIcon name="sc_node" />
                        <QualiIcon name="sc_node" size={32} />
                        <QualiButton variant="outline">
                            <QualiIcon name="sc_node" />
                            Own icon
                        </QualiButton>
                    </div>
                </QualiIconProvider>
            </div>
            <div>
                <p className="sc-caption">Badges, keys, avatars</p>
                <div className="sc-row">
                    <QualiBadge>Component</QualiBadge>
                    <QualiBadge variant="primary">12 nodes</QualiBadge>
                    <QualiBadge variant="outline">JSX</QualiBadge>
                    <QualiBadge variant="success">
                        <QualiIcon name="check" />
                        OK
                    </QualiBadge>
                    <QualiBadge variant="warning">Warn</QualiBadge>
                    <QualiBadge variant="danger">Error</QualiBadge>
                    <QualiSeparator orientation="vertical" />
                    <span className="sc-row">
                        <QualiKbd>Ctrl</QualiKbd>
                        <QualiKbd>K</QualiKbd>
                    </span>
                    <QualiSeparator orientation="vertical" />
                    <QualiAvatar name="Ada Lovelace" />
                    <QualiAvatar name="Qualivis" shape="square" />
                    <QualiAvatar name="Grace Hopper" size={28} />
                </div>
            </div>
        </div>
    </QualiCard>
);
