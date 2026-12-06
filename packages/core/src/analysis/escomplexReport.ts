/** The part of a typhonjs-escomplex method or class report the analysis reads. */
export type MetricReport = {
    cyclomatic: number;
    paramCount: number;
    sloc: { physical: number; logical: number };
    halstead: { difficulty: number; bugs: number; [key: string]: unknown };
    lineStart?: number;
    lineEnd?: number;
    name?: string;
    aggregate?: MetricReport;
    [key: string]: unknown;
};

/** Full escomplex project report; it stays inside the analysis (buildResult.ts takes the metrics). */
export type EscomplexReport = {
    modules: Array<{
        srcPath: string;
        dependencies: Array<{ path: string }>;
        methods: MetricReport[];
        classes: Array<MetricReport & { name: string; methods: MetricReport[] }>;
        [key: string]: unknown;
    }>;
    [key: string]: unknown;
};
