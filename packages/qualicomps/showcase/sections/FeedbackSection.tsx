import {
    QualiAlert,
    QualiCard,
    QualiMeter,
    QualiProgress,
    QualiSkeleton,
    QualiSpinner,
} from '../../index';

/** QualiAlert in all variants and with its own icon, QualiProgress, QualiMeter, QualiSpinner, QualiSkeleton. */
export const FeedbackSection = () => (
    <QualiCard
        title="Feedback"
        description="QualiAlert, QualiProgress, QualiMeter, QualiSpinner, QualiSkeleton"
    >
        <div className="sc-stack">
            <QualiAlert title="Monorepo found">
                Choose the folder of the app before the analysis.
            </QualiAlert>
            <QualiAlert variant="success" title="Analysis finished">
                148 files, 37 components.
            </QualiAlert>
            <QualiAlert variant="warning" title="High complexity">
                3 components are above the threshold.
            </QualiAlert>
            <QualiAlert variant="danger" title="File could not be read">
                src/analysis/parser.js has a syntax error.
            </QualiAlert>
            <QualiAlert variant="warning" icon="device_hub">
                Inheritance should be avoided.
            </QualiAlert>
            <div>
                <p className="sc-caption">QualiProgress</p>
                <div className="sc-stack">
                    <QualiProgress label="Analysis" value={64} />
                    <QualiProgress label="Layout" />
                </div>
            </div>
            <div>
                <p className="sc-caption">QualiMeter</p>
                <div className="sc-stack">
                    <QualiMeter label="Disk" value={42} />
                    <QualiMeter label="Lines of code" value={34} max={60} variant="success" />
                    <QualiMeter label="Complexity" value={10} max={12} variant="warning" />
                    <QualiMeter label="Parameters" value={25} max={1} variant="danger" />
                </div>
            </div>
            <div className="sc-row">
                <QualiSpinner />
                <QualiSpinner size={24} />
                <span className="sc-row" style={{ flex: 1, gap: 12 }}>
                    <QualiSkeleton width={36} height={36} shape="circle" />
                    <span className="sc-stack" style={{ flex: 1, gap: 6 }}>
                        <QualiSkeleton width="70%" height={12} />
                        <QualiSkeleton width="45%" height={12} />
                    </span>
                </span>
            </div>
        </div>
    </QualiCard>
);
