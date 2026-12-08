'use client';

// Navigation helpers for existing UI components. Route matching belongs to app/.
import { createContext, useContext, useEffect, useMemo } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import NextLink from 'next/link';
import { useParams as useNextParams, usePathname, useRouter, useSearchParams as useNextSearchParams } from 'next/navigation';

type NavigationOptions = { replace?: boolean; state?: unknown };
type LinkProps = Omit<ComponentProps<typeof NextLink>, 'href'> & { to: string };
const OutletContext = createContext<unknown>(null);
const navigationState = new Map<string, unknown>();

function resolvePath(to: string, pathname: string) {
  if (to.startsWith('/')) return to;
  const base = pathname.startsWith('/personal') ? '/personal' : pathname.replace(/\/$/, '') || '/';
  return to ? `${base === '/' ? '' : base}/${to}` : base;
}

export function OutletProvider({ context, children }: { context: unknown; children: ReactNode }) {
  return <OutletContext.Provider value={context}>{children}</OutletContext.Provider>;
}
export function useOutletContext<T = any>() { return useContext(OutletContext) as T; }
export function useParams() { return useNextParams() as Record<string, string>; }

export function useLocation() {
  const pathname = usePathname() || '/';
  const searchParams = useNextSearchParams();
  const search = searchParams.toString();
  return useMemo(() => ({ pathname, search: search ? `?${search}` : '', state: navigationState.get(pathname) ?? null }), [pathname, search]);
}
export function useSearchParams() { return [useNextSearchParams()]; }
export function useNavigationType() { return 'PUSH'; }

export function useNavigate() {
  const router = useRouter();
  const pathname = usePathname() || '/';
  return (to: string | number, options: NavigationOptions = {}) => {
    if (typeof to === 'number') {
      if (to < 0) router.back();
      else if (to > 0) router.forward();
      return;
    }
    const href = resolvePath(to, pathname);
    if (options.state) navigationState.set(href.split('?')[0], options.state);
    if (options.replace) router.replace(href);
    else router.push(href);
  };
}

export function Navigate({ to, replace = false }: { to: string; replace?: boolean }) {
  const navigate = useNavigate();
  useEffect(() => { navigate(to, { replace }); }, [to, replace]);
  return null;
}

export function Link({ to, children, ...props }: LinkProps) {
  const pathname = usePathname() || '/';
  return <NextLink href={resolvePath(to, pathname)} {...props}>{children}</NextLink>;
}

export function NavLink({ to, end, className, children, ...props }: Omit<LinkProps, 'className'> & { end?: boolean; className?: string | ((state: { isActive: boolean }) => string) }) {
  const pathname = usePathname() || '/';
  const href = resolvePath(to, pathname);
  const isActive = end ? pathname === href : pathname === href || (href !== '/' && pathname.startsWith(`${href}/`));
  const value = typeof className === 'function' ? className({ isActive }) : className;
  return <NextLink href={href} className={`${value || ''}${isActive ? ' active' : ''}`.trim()} {...props}>{children}</NextLink>;
}
