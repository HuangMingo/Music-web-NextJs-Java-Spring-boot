'use client';

import { Children, createContext, isValidElement, useContext, useEffect, useMemo } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import NextLink from 'next/link';
import { usePathname, useRouter, useSearchParams as useNextSearchParams } from 'next/navigation';

type RouteValue = { params: Record<string, string>; outlet: ReactNode; basePath: string };
type RouteProps = { path: string; element: ReactNode; children?: ReactNode };
type MatchedRoute = RouteValue & { element: ReactNode };
type NavigationOptions = { replace?: boolean; state?: unknown };
type LinkProps = Omit<ComponentProps<typeof NextLink>, 'href'> & { to: string };

const RouteContext = createContext<RouteValue>({ params: {}, outlet: null, basePath: '/' });
const OutletContext = createContext<unknown>(null);
const navigationState = new Map<string, unknown>();

function resolvePath(to: string, pathname: string) {
  if (typeof to !== 'string') return pathname;
  if (to.startsWith('/')) return to;
  const base = pathname.replace(/\/$/, '') || '/';
  if (!to) return base;
  return `${base === '/' ? '' : base}/${to}`;
}

function matchRoute(pattern: string, pathname: string, parentPath = '') {
  if (pattern === '*') return { params: {}, matchedPath: pathname };
  const routePath = pattern.startsWith('/') ? pattern : `${parentPath}/${pattern}`;
  const routeParts = routePath.split('/').filter(Boolean);
  const pathParts = pathname.split('/').filter(Boolean);
  if (routeParts.length > pathParts.length) return null;
  const params: Record<string, string> = {};
  for (let i = 0; i < routeParts.length; i += 1) {
    if (routeParts[i].startsWith(':')) params[routeParts[i].slice(1)] = decodeURIComponent(pathParts[i]);
    else if (routeParts[i] !== pathParts[i]) return null;
  }
  return { params, matchedPath: `/${pathParts.slice(0, routeParts.length).join('/')}` };
}

function findRoute(children: ReactNode, pathname: string, parentPath = ''): MatchedRoute | null {
  for (const route of Children.toArray(children)) {
    if (!isValidElement<RouteProps>(route)) continue;
    const { path, element, children: nested } = route.props;
    const match = matchRoute(path, pathname, parentPath);
    if (!match) continue;
    if (nested) {
      const child = findRoute(nested, pathname, match.matchedPath);
      if (child) {
        return {
          element,
          params: match.params,
          basePath: match.matchedPath,
          outlet: <RouteContext.Provider value={{ params: { ...match.params, ...child.params }, outlet: child.outlet, basePath: match.matchedPath }}>{child.element}</RouteContext.Provider>,
        };
      }
    }
    if (match.matchedPath === pathname || (match.matchedPath === '/' && pathname === '/')) {
      return { element, params: match.params, outlet: null, basePath: match.matchedPath };
    }
  }
  return null;
}

export function Route(_props: RouteProps) { return null; }

export function Routes({ children }: { children: ReactNode }) {
  const pathname = usePathname() || '/';
  const route = findRoute(children, pathname);
  return route ? <RouteContext.Provider value={{ params: route.params, outlet: route.outlet, basePath: route.basePath }}>{route.element}</RouteContext.Provider> : null;
}

export function Outlet({ context }: { context?: unknown }) {
  const { outlet } = useContext(RouteContext);
  return <OutletContext.Provider value={context}>{outlet}</OutletContext.Provider>;
}

export function useOutletContext<T = any>() { return useContext(OutletContext) as T; }
export function useParams() { return useContext(RouteContext).params; }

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
  const { basePath } = useContext(RouteContext);
  return <NextLink href={resolvePath(to, to?.startsWith('/') ? pathname : basePath)} {...props}>{children}</NextLink>;
}

export function NavLink({ to, end, className, children, ...props }: Omit<LinkProps, 'className'> & { end?: boolean; className?: string | ((state: { isActive: boolean }) => string) }) {
  const pathname = usePathname() || '/';
  const { basePath } = useContext(RouteContext);
  const href = resolvePath(to, to?.startsWith('/') ? pathname : basePath);
  const active = end ? pathname === href : pathname === href || (href !== '/' && pathname.startsWith(`${href}/`));
  const value = typeof className === 'function' ? className({ isActive: active }) : className;
  return <NextLink href={href} className={`${value || ''}${active ? ' active' : ''}`.trim()} {...props}>{children}</NextLink>;
}
