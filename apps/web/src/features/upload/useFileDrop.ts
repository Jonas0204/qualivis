import type { ProjectFiles } from '@qualivis/core';
import { type DragEvent, useRef, useState } from 'react';
import { readDroppedFiles } from './readDroppedFiles';

export const useFileDrop = (
    onProject: (project: ProjectFiles) => void,
    onReadError: (error: unknown) => void
) => {
    const [isDraggingOver, setIsDraggingOver] = useState(false);
    // dragenter and dragleave also fire for every child element, so count how deep the drag is.
    const dragDepthRef = useRef(0);

    const dropHandlers = {
        onDragEnter: (event: DragEvent<HTMLElement>) => {
            event.preventDefault();
            dragDepthRef.current += 1;
            setIsDraggingOver(true);
        },
        onDragOver: (event: DragEvent<HTMLElement>) => {
            event.preventDefault();
        },
        onDragLeave: (event: DragEvent<HTMLElement>) => {
            event.preventDefault();
            dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);
            if (dragDepthRef.current === 0) {
                setIsDraggingOver(false);
            }
        },
        onDrop: (event: DragEvent<HTMLElement>) => {
            event.preventDefault();
            dragDepthRef.current = 0;
            setIsDraggingOver(false);
            if (event.dataTransfer.items.length > 0) {
                void readDroppedFiles(event.dataTransfer).then(onProject, onReadError);
            }
        },
    };

    return { isDraggingOver, dropHandlers };
};
