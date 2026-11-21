import type { ProjectFiles } from '@qualivis/core';
import { fireEvent, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
    entryItem,
    fakeDataTransfer,
    fakeFileEntry,
    unreadableFileEntry,
} from '../../../test/fakeFiles';
import { renderWithState } from '../../../test/renderWithState';
import { useFileDrop } from '../useFileDrop';

type DropProbeProps = { onProject: (project: ProjectFiles) => void };

const DropProbe = ({ onProject }: DropProbeProps) => {
    const { isDraggingOver, dropHandlers } = useFileDrop(onProject);
    return (
        <div data-testid="target" {...dropHandlers}>
            <span>child</span>
            <output>{isDraggingOver ? 'over' : 'idle'}</output>
        </div>
    );
};

afterEach(() => {
    vi.restoreAllMocks();
});

describe('useFileDrop', () => {
    it('marks dragging on dragenter and stays marked while moving over child elements', () => {
        const { getByTestId, getByText, getByRole } = renderWithState(
            <DropProbe onProject={vi.fn()} />
        );
        const target = getByTestId('target');
        const child = getByText('child');

        fireEvent.dragEnter(target);
        expect(getByRole('status').textContent).toBe('over');

        // Order of a real browser: enter the child, then leave the parent.
        fireEvent.dragEnter(child);
        fireEvent.dragLeave(target);
        expect(getByRole('status').textContent).toBe('over');

        // Back from the child to the parent.
        fireEvent.dragEnter(target);
        fireEvent.dragLeave(child);
        expect(getByRole('status').textContent).toBe('over');

        fireEvent.dragLeave(target);
        expect(getByRole('status').textContent).toBe('idle');
    });

    it('starts counting anew after a drop', () => {
        const { getByTestId, getByText, getByRole } = renderWithState(
            <DropProbe onProject={vi.fn()} />
        );
        const target = getByTestId('target');

        fireEvent.dragEnter(target);
        fireEvent.dragEnter(getByText('child'));
        fireEvent.drop(target, { dataTransfer: fakeDataTransfer([]) });
        expect(getByRole('status').textContent).toBe('idle');

        fireEvent.dragEnter(target);
        fireEvent.dragLeave(target);
        expect(getByRole('status').textContent).toBe('idle');
    });

    it('reads the dropped files and passes them on', async () => {
        const onProject = vi.fn();
        const { getByTestId, getByRole } = renderWithState(<DropProbe onProject={onProject} />);
        const dataTransfer = fakeDataTransfer([entryItem(fakeFileEntry('/my-app/App.js', 'code'))]);

        fireEvent.dragEnter(getByTestId('target'));
        fireEvent.drop(getByTestId('target'), { dataTransfer });

        expect(getByRole('status').textContent).toBe('idle');
        await waitFor(() =>
            expect(onProject).toHaveBeenCalledWith({
                sources: [{ path: '/my-app/App.js', code: 'code' }],
                configs: [],
            })
        );
    });

    it('logs a read error and passes nothing on', async () => {
        const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);
        const onProject = vi.fn();
        const { getByTestId } = renderWithState(<DropProbe onProject={onProject} />);
        const dataTransfer = fakeDataTransfer([entryItem(unreadableFileEntry('/my-app/App.js'))]);

        fireEvent.drop(getByTestId('target'), { dataTransfer });

        await waitFor(() =>
            expect(consoleError).toHaveBeenCalledWith(
                'Reading files failed:',
                expect.any(DOMException)
            )
        );
        expect(onProject).not.toHaveBeenCalled();
    });

    it('does nothing when the drop has no items', async () => {
        const onProject = vi.fn();
        const { getByTestId } = renderWithState(<DropProbe onProject={onProject} />);

        fireEvent.drop(getByTestId('target'), { dataTransfer: fakeDataTransfer([]) });

        await Promise.resolve();
        expect(onProject).not.toHaveBeenCalled();
    });
});
