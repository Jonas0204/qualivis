// Copied from legacy/angular/src/app/interfaces.ts (Settings) and
// legacy/angular/src/app/services/settings.service.ts:9-19 (defaults); `flowLayout` was `colaLayout` there.
export type Settings = {
    text?: boolean;
    fade?: boolean;
    highlightIndirectNodes?: boolean;
    fullScreen?: boolean;
    flowLayout?: boolean;
    nodeSizesBasedOnMetrics?: boolean;
    autoZoom?: boolean;
    currentSizeMetricErrorHighlighting?: boolean;
    hideOverlappingLabels?: boolean;
};

export const defaultSettings: Required<Settings> = {
    text: true,
    fade: true,
    highlightIndirectNodes: true,
    fullScreen: false,
    flowLayout: true,
    nodeSizesBasedOnMetrics: true,
    autoZoom: true,
    currentSizeMetricErrorHighlighting: false,
    hideOverlappingLabels: true,
};
