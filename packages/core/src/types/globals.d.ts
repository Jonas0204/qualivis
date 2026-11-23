// The core runs without DOM/Node libs. Only these host globals are used:
// console.* (legacy logging) and MessageChannel (yielding in analyzeProjectAsync).
declare const console: {
    error(...data: unknown[]): void;
    warn(...data: unknown[]): void;
    log(...data: unknown[]): void;
};

type MessagePortLike = {
    addEventListener(type: 'message', listener: () => void): void;
    start(): void;
    postMessage(message: unknown): void;
    close(): void;
};
declare const MessageChannel: new () => { port1: MessagePortLike; port2: MessagePortLike };
