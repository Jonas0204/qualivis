import { fireEvent, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { analysisAtom, initialAnalysisState } from '../../../state/analysisAtoms';
import { fileWithRelativePath, unreadableFile } from '../../../test/fakeFiles';
import { loadFixture } from '../../../test/fixtures';
import { renderWithState } from '../../../test/renderWithState';
import { initial } from '../../../test/TestProvider';
import { runAnalysis } from '../../analysis/runAnalysis';
import { UploadView } from '../UploadView';

vi.mock('../../analysis/runAnalysis', () => ({ runAnalysis: vi.fn() }));

const analyse = vi.mocked(runAnalysis);

const hint = 'Drag and drop or browse a folder';

/** The files of a fixture folder as the browser selects them. */
const fixtureFiles = (fixture: string) =>
    loadFixture(fixture).map(({ path, code }) => fileWithRelativePath(path.slice(1), code));

const drawUpload = () => {
    const rendered = renderWithState(<UploadView />);
    const card = rendered.getByText(hint).closest('label');
    if (!card) {
        throw new Error('upload card not found');
    }
    return { ...rendered, card, input: rendered.getByLabelText(/browse a folder/) };
};

afterEach(() => {
    vi.restoreAllMocks();
    analyse.mockClear();
});

describe('UploadView', () => {
    it('shows the upload card with a folder selection', () => {
        const { container } = renderWithState(<UploadView />);

        expect(container.firstChild).toMatchInlineSnapshot(`
          <div
            style="display: flex; flex-direction: column; justify-content: center; align-items: center; height: 100%; padding: 16px;"
          >
            <label
              style="position: relative; display: flex; flex-direction: column; justify-content: center; align-items: center; width: 100%; height: 100%; max-width: 640px; max-height: 400px; border-width: 2px; border-style: dashed; border-color: var(--colorBorderStrong); border-radius: var(--radiusLarge); background-color: var(--colorSurface); color: var(--colorTextMuted); cursor: pointer; text-align: center; user-select: none; transition: transform 150ms ease-out;"
            >
              <span
                aria-hidden="true"
                class="cc-icon"
                style="font-size: 104px;"
              >
                note_add
              </span>
              <span
                style="font-size: 20px; margin-top: 24px;"
              >
                Drag and drop 
                <br />
                or 
                <br />
                browse a folder
              </span>
              <input
                multiple=""
                style="position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap;"
                type="file"
                webkitdirectory=""
              />
            </label>
          </div>
        `);
    });

    it('shows the analysis error below the card', () => {
        const { getByRole } = renderWithState(<UploadView />, {
            initialValues: [
                initial(analysisAtom, {
                    ...initialAnalysisState,
                    status: 'error',
                    error: 'Analysis failed: Unexpected token (3:4)',
                }),
            ],
        });

        expect(getByRole('alert').textContent).toBe('Analysis failed: Unexpected token (3:4)');
    });

    it('analyses an upload with one package at once, without asking', async () => {
        const { user, input, store, queryByRole } = drawUpload();

        await user.upload(input, [
            fileWithRelativePath('my-app/package.json', '{}'),
            fileWithRelativePath('my-app/src/App.js', 'const App = 1;'),
        ]);

        await waitFor(() =>
            expect(analyse).toHaveBeenCalledWith(
                {
                    sources: [{ path: '/my-app/src/App.js', code: 'const App = 1;' }],
                    configs: [{ path: '/my-app/package.json', code: '{}' }],
                },
                undefined,
                store
            )
        );
        expect(queryByRole('combobox', { name: 'App folder' })).toBeNull();
    });

    it('logs and shows a read error and analyses nothing (ADR-011 A27)', async () => {
        const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);
        const { user, input, findByRole, queryByRole } = drawUpload();

        await user.upload(input, [unreadableFile('my-app/src/App.js')]);

        expect((await findByRole('alert')).textContent).toContain('Reading files failed: ');

        await waitFor(() =>
            expect(consoleError).toHaveBeenCalledWith(
                'Reading files failed:',
                expect.any(DOMException)
            )
        );
        expect(analyse).not.toHaveBeenCalled();

        await user.upload(input, [fileWithRelativePath('my-app/src/App.js', 'const App = 1;')]);
        await waitFor(() => expect(analyse).toHaveBeenCalled());
        expect(queryByRole('alert')).toBeNull();
    });

    it('says so when the upload has no source files and analyses nothing (ADR-011 A27)', async () => {
        const { user, input, findByRole } = drawUpload();

        await user.upload(input, [fileWithRelativePath('my-app/README.md', '# App')]);

        expect((await findByRole('alert')).textContent).toBe(
            'No .js, .jsx, .ts or .tsx files found.'
        );
        expect(analyse).not.toHaveBeenCalled();
    });

    describe('with the monorepo fixture', () => {
        const uploadMonorepo = async () => {
            const rendered = drawUpload();
            await rendered.user.upload(rendered.input, fixtureFiles('monorepo'));
            const combobox = await rendered.findByRole('combobox', { name: 'App folder' });
            return { ...rendered, combobox };
        };

        it('asks for the app folder instead of analysing at once', async () => {
            const { queryByText } = await uploadMonorepo();

            expect(queryByText(hint)).toBeNull();
            expect(analyse).not.toHaveBeenCalled();
        });

        it('analyses the upload with the chosen app folder and shows the card again', async () => {
            const { user, combobox, getByRole, getByText } = await uploadMonorepo();

            await user.selectOptions(combobox, 'web-a (/monorepo/apps/web-a)');
            await user.click(getByRole('button', { name: 'Analyze' }));

            expect(analyse).toHaveBeenCalledTimes(1);
            const [project, appDir] = analyse.mock.calls[0] ?? [];
            expect(appDir).toBe('/monorepo/apps/web-a');
            expect(project?.sources).toContainEqual(
                expect.objectContaining({ path: '/monorepo/apps/web-a/src/main.tsx' })
            );
            // If the analysis fails, its error shows below the card.
            expect(getByText(hint)).toBeTruthy();
        });

        it('shows the upload card again on Cancel', async () => {
            const { user, getByRole, getByText } = await uploadMonorepo();

            await user.click(getByRole('button', { name: 'Cancel' }));

            expect(getByText(hint)).toBeTruthy();
            expect(analyse).not.toHaveBeenCalled();
        });
    });

    it('marks the card on hover and while dragging', () => {
        const { card } = drawUpload();

        fireEvent.pointerEnter(card);
        expect(card.style.transform).toBe('scale(1.05)');
        fireEvent.pointerLeave(card);
        expect(card.style.transform).toBe('');

        fireEvent.dragEnter(card);
        expect(card.style.transform).toBe('scale(1.05)');
    });

    it('reaches the folder selection with the keyboard and marks the card while focused', async () => {
        const { user, card, input } = drawUpload();

        await user.tab();
        expect(document.activeElement).toBe(input);
        expect(card.style.transform).toBe('scale(1.05)');

        await user.tab();
        expect(card.style.transform).toBe('');
    });
});
