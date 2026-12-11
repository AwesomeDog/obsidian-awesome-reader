type Immediate = (callback: (...args: never[]) => void, ...args: never[]) => number;
const schedule: Immediate = (callback, ...args) => window.setTimeout(() => callback(...args), 0);
const host = window as unknown as {setImmediate?: Immediate};
host.setImmediate ??= schedule;
