import { describe, expect, it } from 'vitest';
import { shouldRegisterOfflineSupport } from './pwa-entry-policy';

describe('data-sensitive doorway offline registration', () => {
  it('does not register offline support on the initial doorway', () => {
    expect(shouldRegisterOfflineSupport('/')).toBe(false);
    expect(shouldRegisterOfflineSupport('/home')).toBe(false);
  });
  it('does not download next-page assets on customer or provider entry', () => {
    expect(shouldRegisterOfflineSupport('/customer')).toBe(false);
    expect(shouldRegisterOfflineSupport('/provider')).toBe(false);
  });
  it('treats trailing-slash entry URLs identically', () => {
    expect(shouldRegisterOfflineSupport('/home/')).toBe(false);
    expect(shouldRegisterOfflineSupport('/customer/')).toBe(false);
    expect(shouldRegisterOfflineSupport('/provider/')).toBe(false);
  });
  it('preserves offline registration after entry navigation', () => {
    expect(shouldRegisterOfflineSupport('/delivery')).toBe(true);
    expect(shouldRegisterOfflineSupport('/dashboard')).toBe(true);
    expect(shouldRegisterOfflineSupport('/provider/dashboard')).toBe(true);
    expect(shouldRegisterOfflineSupport('/driver')).toBe(true);
    expect(shouldRegisterOfflineSupport('/admin/dispatch')).toBe(true);
  });
});