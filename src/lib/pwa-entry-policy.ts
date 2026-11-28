/** Entry pages must not trigger offline downloads for screens not yet selected. */
export function shouldRegisterOfflineSupport(pathname: string): boolean {
  const path = pathname.replace(/\/+$/, '') || '/';
  return !['/', '/home', '/customer', '/provider'].includes(path);
}