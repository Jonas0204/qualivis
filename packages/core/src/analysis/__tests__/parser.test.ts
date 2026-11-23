import { describe, expect, it } from 'vitest';
import { parse } from '../../legacy/parser';

/** The types of the two branches of `const x = condition ? … : …`. */
const branches = (code: string) => {
    const [statement] = parse(code, '/p/src/a.tsx').program.body;
    const init =
        statement?.type === 'VariableDeclaration' ? statement.declarations[0]?.init : undefined;
    if (init?.type !== 'ConditionalExpression') {
        throw new Error(`no condition: ${code}`);
    }
    return [init.consequent.type, init.alternate.type];
};

// `:` after `(…)` in a condition is either its second branch or the return type of an arrow
// function. No fixture contains it, and @babel/parser 7.29.13 fails with the async ones.
describe('arrow functions with return type in a condition', () => {
    it.each([
        ['async (a: string): Promise<void> => {}', 'ArrowFunctionExpression'],
        ['async (): Promise<void> => {}', 'ArrowFunctionExpression'],
        ['(a: string): void => {}', 'ArrowFunctionExpression'],
        ['f(async (): Promise<void> => {})', 'CallExpression'],
        ['[async (): Promise<void> => {}]', 'ArrayExpression'],
        ['{ f: async (): Promise<void> => {} }', 'ObjectExpression'],
        ['<button onClick={async (): Promise<void> => {}} />', 'JSXElement'],
    ])('parses %s in the first branch', (first, type) => {
        expect(branches(`const x = a ? ${first} : b;`)).toEqual([type, 'Identifier']);
    });

    it.each([
        ['const x = a ? (b) : c => d;', 'Identifier'],
        ['const x = a ? async (b) : c => d;', 'CallExpression'],
    ])('keeps the second branch of %s', (code, first) => {
        expect(branches(code)).toEqual([first, 'ArrowFunctionExpression']);
    });
});
