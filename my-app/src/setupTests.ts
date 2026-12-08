import "@testing-library/jest-dom/vitest";

// Node 22+ ships its own (disabled) localStorage global, which shadows jsdom's.
// Provide a simple in-memory version so components can use it in tests.
const store = new Map<string, string>();
const memoryStorage: Storage = {
    getItem: (key) => store.get(key) ?? null,
    setItem: (key, value) => {
        store.set(key, value);
    },
    removeItem: (key) => {
        store.delete(key);
    },
    clear: () => store.clear(),
    key: (index) => [...store.keys()][index] ?? null,
    get length() {
        return store.size;
    },
};
globalThis.localStorage = memoryStorage;
