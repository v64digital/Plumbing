

export type RouteParams = Record<string, string>;

export interface RouteMatch {
  path: string;
  params: RouteParams;
}

export function getCurrentPath(): string {
  return window.location.pathname || '/';
}

export function navigate(to: string, replace = false): void {
  const url = to.startsWith('http') || to.startsWith('tel:') || to.startsWith('mailto:')
    ? to
    : to;
  if (url.startsWith('http') || url.startsWith('tel:') || url.startsWith('mailto:')) {
    window.location.href = url;
    return;
  }
  if (replace) {
    window.history.replaceState({}, '', url);
  } else {
    window.history.pushState({}, '', url);
  }
  window.dispatchEvent(new PopStateEvent('popstate'));
}

export function matchRoute(pattern: string, path: string): RouteMatch | null {
  const patternParts = pattern.split('/').filter(Boolean);
  const pathParts = path.split('/').filter(Boolean);

  if (patternParts.length !== pathParts.length && !pattern.includes('*')) {
    
  }

  
  if (pattern === path) {
    return { path, params: {} };
  }

  
  if (pattern.includes(':')) {
    const params: RouteParams = {};
    if (patternParts.length !== pathParts.length) return null;
    for (let i = 0; i < patternParts.length; i++) {
      const pp = patternParts[i];
      const vp = pathParts[i];
      if (pp.startsWith(':')) {
        params[pp.slice(1)] = decodeURIComponent(vp);
      } else if (pp !== vp) {
        return null;
      }
    }
    return { path, params };
  }

  
  if (pattern === '*') {
    return { path, params: {} };
  }

  return null;
}

export function usePath(): string {
  
  return getCurrentPath();
}
