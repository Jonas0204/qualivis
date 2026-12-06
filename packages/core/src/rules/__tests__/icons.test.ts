import { describe, expect, it } from 'vitest';
import { component as componentUnit, fn as functionUnit, metrics } from '../../../test/units';
import type { FunctionUnit, Metrics, Unit } from '../../model/analysis';
import { describeIconText, getNodeIcons } from '../icons';

const fn = (extra: Partial<FunctionUnit> = {}, values: Partial<Metrics> = {}) =>
    functionUnit('handleClick', { metrics: metrics(values), ...extra });

const component = (extra: Partial<Unit> = {}, values: Partial<Metrics> = {}) =>
    componentUnit('App', { metrics: metrics(values), ...(extra as object) });

const iconNames = (node: Unit) => getNodeIcons(node).map(icon => `${icon.icon}/${icon.class}`);

describe('getNodeIcons', () => {
    it('gives no icons for a node below every threshold', () => {
        expect(getNodeIcons(fn())).toEqual([]);
    });

    it('warns at 80 % of a threshold (cyclomatic 7 of 8)', () => {
        expect(getNodeIcons(fn({}, { cyclomatic: 7 }))).toEqual([
            {
                icon: 'warning',
                class: 'warn',
                description: {
                    text: 'This function almost exceeds at least one metric threshold. A solution might be to split it into smaller functions.',
                },
            },
        ]);
    });

    it('reports an error for a function at its threshold', () => {
        const [icon] = getNodeIcons(fn({}, { cyclomatic: 8 }));
        expect(icon).toEqual({
            icon: 'warning',
            class: 'error',
            description: {
                text: 'This function exceeds at least one metric threshold. A solution might be to split it into smaller functions.',
            },
        });
    });

    it('uses the component texts for components', () => {
        const [warn] = getNodeIcons(component({}, { loc: 160 }));
        expect(warn?.description.text).toBe(
            'This component almost exceeds at least one metric threshold. A solution might be to split it into smaller components.'
        );
        const [error] = getNodeIcons(component({}, { loc: 200 }));
        expect(error?.description.text).toBe(
            'This component exceeds at least one metric threshold. A solution might be to split it into smaller components.'
        );
    });

    it('shows only the error when an error comes before a warning', () => {
        // sloc.physical 250 ≥ 200 (error), cyclomatic 25 ≥ 24 = 0.8 × 30 (warning, checked later)
        expect(iconNames(component({}, { loc: 250, cyclomatic: 25 }))).toEqual(['warning/error']);
    });

    it('shows only the error when a warning comes before an error', () => {
        // sloc.physical 170 (warning), cyclomatic 30 (error, checked later)
        expect(iconNames(component({}, { loc: 170, cyclomatic: 30 }))).toEqual(['warning/error']);
    });

    it('marks empty functions, and then not as helper functions', () => {
        const classFunction = fn({ kind: 'ClassComponent', isUsingThis: false, returnsJSX: false });
        expect(getNodeIcons({ ...classFunction, metrics: metrics({ logicalLoc: 0 }) })).toEqual([
            {
                icon: 'delete',
                class: 'warn',
                description: { text: 'Empty functions should be removed' },
            },
        ]);
    });

    it('suggests a helper for a class function without this and without JSX', () => {
        const classFunction = fn({ kind: 'ClassComponent', isUsingThis: false, returnsJSX: false });
        expect(getNodeIcons(classFunction)).toEqual([
            {
                icon: 'content_cut',
                class: 'warn',
                description: {
                    text: 'This function has no this reference and should be extracted into a helper function.',
                },
            },
        ]);
    });

    it('suggests no helper when the function uses this or is not a class function', () => {
        expect(iconNames(fn({ kind: 'ClassComponent', isUsingThis: true }))).toEqual([]);
        expect(iconNames(fn({ kind: 'FunctionComponent', isUsingThis: false }))).toEqual([]);
        expect(iconNames(component({ kind: 'ClassComponent' }))).toEqual([]);
    });

    it('suggests a component instead of a helper for a class function returning JSX', () => {
        const jsxFunction = fn({ kind: 'ClassComponent', isUsingThis: false, returnsJSX: true });
        const texts = getNodeIcons(jsxFunction).map(i => i.description.text);
        expect(texts).toEqual([
            'Functions returning JSX should be components (except for the render function in class components)',
        ]);
    });

    it('suggests a component for functions returning JSX, except render', () => {
        expect(getNodeIcons(fn({ returnsJSX: true }))).toEqual([
            {
                icon: 'content_cut',
                class: 'warn',
                description: {
                    text: 'Functions returning JSX should be components (except for the render function in class components)',
                },
            },
        ]);
        expect(iconNames(fn({ id: 'render', returnsJSX: true }))).toEqual([]);
    });

    it('recommends composition over inheritance', () => {
        expect(getNodeIcons(component({ extends: true }))).toEqual([
            {
                icon: 'device_hub',
                class: 'warn',
                description: {
                    text: 'Component composition is recommended over inheritance.',
                    link: { href: 'https://reactjs.org/docs/composition-vs-inheritance.html' },
                },
            },
        ]);
    });

    it('marks deprecated lifecycle methods of class components', () => {
        const method = fn({ id: 'componentWillMount', kind: 'ClassComponent', isUsingThis: true });
        expect(getNodeIcons(method)).toEqual([
            {
                icon: 'report',
                class: 'warn',
                description: {
                    text: 'Deprecated React lifecycle method',
                    link: {
                        href: 'https://reactjs.org/docs/react-component.html#legacy-lifecycle-methods',
                    },
                },
            },
        ]);
        expect(getNodeIcons({ ...method, kind: 'FunctionComponent' })).toEqual([]);
    });

    it('keeps the order of several icons', () => {
        const node = fn(
            { id: 'componentWillMount', kind: 'ClassComponent', returnsJSX: true },
            { logicalLoc: 0, cyclomatic: 9 }
        );
        expect(iconNames(node)).toEqual([
            'warning/error',
            'delete/warn',
            'content_cut/warn',
            'report/warn',
        ]);
        expect(iconNames(component({ extends: true }, { loc: 250 }))).toEqual([
            'warning/error',
            'device_hub/warn',
        ]);
    });

    it('gives no icons without metrics', () => {
        expect(getNodeIcons(component({ extends: true, metrics: undefined }))).toEqual([]);
    });
});

describe('describeIconText', () => {
    it('appends the link to the text', () => {
        const [inheritance] = getNodeIcons(component({ extends: true }));
        const [deprecated] = getNodeIcons(
            fn({ id: 'componentWillMount', kind: 'ClassComponent', isUsingThis: true })
        );
        expect(inheritance && describeIconText(inheritance.description)).toBe(
            'Component composition is recommended over inheritance. (see https://reactjs.org/docs/composition-vs-inheritance.html)'
        );
        expect(deprecated && describeIconText(deprecated.description)).toBe(
            'Deprecated React lifecycle method (see https://reactjs.org/docs/react-component.html#legacy-lifecycle-methods)'
        );
    });

    it('returns texts without a link unchanged', () => {
        expect(describeIconText({ text: 'Empty functions should be removed' })).toBe(
            'Empty functions should be removed'
        );
    });
});
