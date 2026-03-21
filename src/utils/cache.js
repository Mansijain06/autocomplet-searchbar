class AutoCompelteCache {
    constructor() {
        this.cache = new Map();
    }

    get(q) {
        console.log(this.cache);
        return this.cache.get(q);
    }

    set(q, data) {
        this.cache.set(q, data);
    }
}

export const cacheInstance = new AutoCompelteCache();