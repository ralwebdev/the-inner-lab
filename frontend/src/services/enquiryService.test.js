import { afterEach, describe, expect, it, vi } from 'vitest';
import { submitEnquiry } from './enquiryService';

afterEach(() => vi.unstubAllGlobals());
describe('enquiry service', () => {
  it('posts form-encoded data and accepts an acknowledged response', async () => {
    const fetch = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ status: 'success' }) });
    vi.stubGlobal('fetch', fetch);
    await submitEnquiry({ name: 'Alex', course: 'Professional — ₹2,999', consent: 'yes' }, 'https://example.test/exec');
    expect(fetch).toHaveBeenCalledWith('https://example.test/exec', expect.objectContaining({ method: 'POST', body: expect.any(URLSearchParams) }));
    expect(fetch.mock.calls[0][1].body.get('course')).toBe('Professional — ₹2,999');
  });
  it('rejects missing configuration and server errors', async () => {
    await expect(submitEnquiry({}, '')).rejects.toThrow('not been configured');
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => ({ status: 'error', message: 'Invalid' }) }));
    await expect(submitEnquiry({}, 'https://example.test/exec')).rejects.toThrow('Invalid');
  });
});
