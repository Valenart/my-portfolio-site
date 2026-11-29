import axios from 'axios';

const CACHE_KEY = 'github:Valenart:languages:v1';
const CACHE_TTL = 60 * 60 * 1000;
let pending;
let memoryCache;

function readCache() {
    try {
        const cached = memoryCache || JSON.parse(localStorage.getItem(CACHE_KEY));
        if (cached && Date.now() - cached.timestamp < CACHE_TTL &&
            cached.percentages && typeof cached.percentages === 'object') return cached.percentages;
    } catch {
        // Storage may be disabled; public requests still work.
    }
    return null;
}

async function loadLanguages() {
    const config = { timeout: 15000 };
    const repos = [];
    for (let page = 1; ; page += 1) {
        const { data } = await axios.get('https://api.github.com/users/Valenart/repos', {
            ...config, params: { per_page: 100, page }
        });
        repos.push(...data);
        if (data.length < 100) break;
    }

    const totals = {};
    // Limit simultaneous requests instead of sending one burst for every repository.
    for (let offset = 0; offset < repos.length; offset += 4) {
        const languages = await Promise.all(repos.slice(offset, offset + 4).map(repo =>
            axios.get(`https://api.github.com/repos/${repo.full_name}/languages`, config)
        ));
        languages.forEach(({ data }) => {
            Object.entries(data).forEach(([language, bytes]) => {
                totals[language] = (totals[language] || 0) + bytes;
            });
        });
    }

    const total = Object.values(totals).reduce((sum, bytes) => sum + bytes, 0);
    const percentages = Object.fromEntries(Object.entries(totals)
        .sort((a, b) => b[1] - a[1]).slice(0, 5)
        .map(([language, bytes]) => [language, ((bytes / total) * 100).toFixed(1)]));
    memoryCache = { timestamp: Date.now(), percentages };
    try {
        localStorage.setItem(CACHE_KEY, JSON.stringify(memoryCache));
    } catch {
        // The in-memory cache also works without browser storage.
    }
    return percentages;
}

export function getGithubLanguages() {
    const cached = readCache();
    if (cached) return Promise.resolve(cached);
    if (!pending) {
        pending = loadLanguages().finally(() => { pending = undefined; });
    }
    return pending;
}
