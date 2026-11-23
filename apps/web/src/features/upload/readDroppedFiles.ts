import { isExcludedFolder, type ProjectFiles, type SourceFile } from '@qualivis/core';
import { toProjectFiles, uploadFileFilter } from './toProjectFiles';

const isFileEntry = (entry: FileSystemEntry): entry is FileSystemFileEntry => entry.isFile;

const isDirectoryEntry = (entry: FileSystemEntry): entry is FileSystemDirectoryEntry =>
    entry.isDirectory;

const getFile = (entry: FileSystemFileEntry) =>
    new Promise<File>((resolve, reject) => entry.file(resolve, reject));

const readEntriesOnce = (reader: FileSystemDirectoryReader) =>
    new Promise<FileSystemEntry[]>((resolve, reject) => reader.readEntries(resolve, reject));

// Chromium returns at most 100 entries per readEntries call; the legacy app called it only once
// and lost files in large folders (ADR-011 A7). Read until an empty batch arrives.
const readAllEntries = async (reader: FileSystemDirectoryReader) => {
    const entries: FileSystemEntry[] = [];
    let batch: FileSystemEntry[];
    do {
        batch = await readEntriesOnce(reader);
        entries.push(...batch);
    } while (batch.length > 0);
    return entries;
};

/** All file entries below a dropped entry, without entering excluded folders. */
const listFiles = async (entry: FileSystemEntry): Promise<FileSystemFileEntry[]> => {
    if (isFileEntry(entry)) {
        return [entry];
    }
    if (isDirectoryEntry(entry)) {
        if (isExcludedFolder(entry.fullPath)) {
            return [];
        }
        const children = await readAllEntries(entry.createReader());
        const nested = await Promise.all(children.map(listFiles));
        return nested.flat();
    }
    return [];
};

const readEntryFile = async (entry: FileSystemFileEntry): Promise<SourceFile> => ({
    path: entry.fullPath,
    code: await (await getFile(entry)).text(),
});

/**
 * Reads dropped files and folders (recursively) like the legacy `getFilesAsync`: entry paths are
 * `entry.fullPath`, the fallback without `webkitGetAsEntry` uses `'/' + webkitRelativePath` like
 * the folder selection (the legacy app left out the slash).
 * Fallback files come first, then the entries in item order; the core sorts them later.
 * Only source and config files are read. Excluded folders (node_modules, build, dist, .venv,
 * __tests__, __mocks__, .git) are not entered; a python folder with a Python project is listed but
 * nothing in it is read (ADR-011 A18, A19, A29).
 */
export const readDroppedFiles = async (dataTransfer: DataTransfer): Promise<ProjectFiles> => {
    // Items are only readable during the drop event, so collect everything before the first await.
    const fallbackFiles: { file: File; path: string }[] = [];
    const entryLists: Promise<FileSystemFileEntry[]>[] = [];

    for (const item of Array.from(dataTransfer.items)) {
        if (item.kind !== 'file') {
            continue;
        }
        if (typeof item.webkitGetAsEntry === 'function') {
            const entry = item.webkitGetAsEntry();
            if (entry) {
                entryLists.push(listFiles(entry));
            }
            continue;
        }
        const file = item.getAsFile();
        if (file) {
            fallbackFiles.push({ file, path: `/${file.webkitRelativePath}` });
        }
    }

    const entries = (await Promise.all(entryLists)).flat();
    // Python folders are known only once every path is listed, so reading starts afterwards.
    const isRead = uploadFileFilter([
        ...fallbackFiles.map(({ path }) => path),
        ...entries.map(entry => entry.fullPath),
    ]);
    const files = await Promise.all([
        ...fallbackFiles
            .filter(({ path }) => isRead(path))
            .map(async ({ file, path }) => ({ path, code: await file.text() })),
        ...entries.filter(entry => isRead(entry.fullPath)).map(readEntryFile),
    ]);
    return toProjectFiles(files);
};
