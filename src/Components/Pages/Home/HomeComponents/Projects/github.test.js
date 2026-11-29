jest.mock('axios', () => ({ get: jest.fn() }));

let axios;
let getGithubLanguages;

beforeEach(() => {
    jest.resetModules();
    localStorage.clear();
    axios = require('axios');
    getGithubLanguages = require('./github').getGithubLanguages;
});

test('shares pending requests and caches public language statistics', async () => {
    axios.get.mockResolvedValueOnce({ data: [{ full_name: 'Valenart/example' }] })
        .mockResolvedValueOnce({ data: { JavaScript: 75, CSS: 25 } });
    const first = getGithubLanguages();
    expect(getGithubLanguages()).toBe(first);
    expect(await first).toEqual({ JavaScript: '75.0', CSS: '25.0' });
    expect(await getGithubLanguages()).toEqual({ JavaScript: '75.0', CSS: '25.0' });
    expect(axios.get).toHaveBeenCalledTimes(2);
    expect(axios.get.mock.calls.every(([, config]) => !config.headers)).toBe(true);
});

test('allows retry after GitHub rejects a request', async () => {
    axios.get.mockRejectedValueOnce({ response: { status: 403 } });
    await expect(getGithubLanguages()).rejects.toEqual({ response: { status: 403 } });
    axios.get.mockResolvedValueOnce({ data: [] });
    await expect(getGithubLanguages()).resolves.toEqual({});
});

test('reads all repository pages and returns only the five most used languages', async () => {
    axios.get.mockImplementation(async (url, config) => {
        if (url.endsWith('/repos')) return { data: config.params.page === 1
            ? Array.from({ length: 100 }, (_, i) => ({ full_name: `Valenart/repo${i}` }))
            : [{ full_name: 'Valenart/last' }] };
        return { data: { A: 6, B: 5, C: 4, D: 3, E: 2, F: 1 } };
    });
    const result = await getGithubLanguages();
    expect(Object.keys(result)).toEqual(['A', 'B', 'C', 'D', 'E']);
    expect(axios.get).toHaveBeenCalledTimes(103);
});
