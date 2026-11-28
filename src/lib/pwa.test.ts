import { afterEach, describe, expect, it, vi } from 'vitest';
import { registerZwitsPwa } from './pwa';

function browserAt(pathname: string) {
  const register = vi.fn().mockResolvedValue({});
  const getRegistrations = vi.fn().mockResolvedValue([]);
  const browser = { location: { pathname, hostname: 'www.zwits.co.zw', search: '' } };
  const topLevel = { ...browser, self: browser, top: browser };
  vi.stubGlobal('window', topLevel);
  vi.stubGlobal('navigator', { serviceWorker: { register, getRegistrations } });
  vi.stubEnv('PROD', true);
  return { register, getRegistrations, browser: topLevel };
}

afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); });

describe('offline registration wrapper', () => {
  it('leaves new and previously registered workers untouched on first entry', () => {
    const { register, getRegistrations } = browserAt('/');
    registerZwitsPwa();
    expect(register).not.toHaveBeenCalled();
    expect(getRegistrations).not.toHaveBeenCalled();
  });
  it('registers only after leaving the customer entry for a delivery', () => {
    const { register, browser } = browserAt('/customer');
    registerZwitsPwa();
    expect(register).not.toHaveBeenCalled();
    browser.location.pathname = '/delivery';
    registerZwitsPwa();
    expect(register).toHaveBeenCalledWith('/sw.js', { scope: '/' });
  });
  it('preserves direct portal arrival registration', () => {
    const { register } = browserAt('/driver');
    registerZwitsPwa();
    expect(register).toHaveBeenCalledOnce();
  });
  it('still refuses worker registration on preview hosts', async () => {
    const { register, getRegistrations, browser } = browserAt('/driver');
    browser.location.hostname = 'id-preview--example.lovable.app';
    registerZwitsPwa();
    await Promise.resolve();
    expect(register).not.toHaveBeenCalled();
    expect(getRegistrations).toHaveBeenCalledOnce();
  });
});