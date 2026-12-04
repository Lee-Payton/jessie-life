import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';

/**
 * Used when git history is missing or untrustworthy. A depth-1 clone has no
 * parent, so `git log` reports that one commit as the last edit of every file.
 * Dates below are committer dates: historical content dates, or 2026-12-04 for
 * pages whose source changed in the SEO metadata commit. Locations and the
 * city copy in lib/service-areas.ts were last edited 2026-12-02.
 */
const FALLBACK_LAST_MODIFIED: Record<string, string> = {
  '/': '2026-09-20',
  '/about': '2026-12-04',
  '/audit': '2026-12-04',
  '/booking-policy': '2026-12-04',
  '/disclaimer': '2026-12-04',
  '/faq': '2026-12-04',
  '/host': '2026-11-30',
  '/host-guide': '2026-11-30',
  '/lab': '2026-12-04',
  '/locations': '2026-12-02',
  '/metabolism': '2026-12-04',
  '/metabolism/rmr-video': '2026-11-30',
  '/metabolism/vo2-max-video': '2026-11-30',
  '/privacy': '2026-12-04',
  '/reboot': '2026-12-04',
  '/south-padre-island/rmr-vo2-testing': '2026-12-02',
  '/austin/rmr-vo2-testing': '2026-12-02',
};

const ROUTE_SOURCES: Record<string, string[]> = {
  '/': ['app/page.tsx'],
  '/about': ['app/about/page.tsx'],
  '/audit': ['app/audit/page.tsx'],
  '/booking-policy': ['app/booking-policy/page.tsx'],
  '/disclaimer': ['app/disclaimer/page.tsx'],
  '/faq': ['app/faq/page.tsx', 'lib/faq.tsx'],
  '/host': ['app/host/page.tsx'],
  '/host-guide': ['app/host-guide/page.tsx'],
  '/lab': ['app/lab/page.tsx'],
  '/locations': ['app/locations/page.tsx'],
  '/metabolism': ['app/metabolism/page.tsx'],
  '/metabolism/rmr-video': ['app/metabolism/rmr-video/page.tsx'],
  '/metabolism/vo2-max-video': ['app/metabolism/vo2-max-video/page.tsx'],
  '/privacy': ['app/privacy/page.tsx'],
  '/reboot': ['app/reboot/page.tsx'],
};

/**
 * City copy (the Dec 2 availability update) lives in lib/service-areas.ts.
 * The shared template is not included, so an Open Graph image edit on the
 * template does not hide that date.
 */
const CITY_PAGE_SOURCES = ['lib/service-areas.ts'];

const gitCache = new Map<string, Date | null>();

function sourcesFor(routePath: string): string[] {
  return ROUTE_SOURCES[routePath] ?? (routePath.endsWith('/rmr-vo2-testing') ? CITY_PAGE_SOURCES : []);
}

function git(args: string[]): string | null {
  try {
    return execFileSync('git', args, {
      cwd: process.cwd(),
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
      timeout: 15000,
      env: { ...process.env, GIT_TERMINAL_PROMPT: '0' },
    }).trim();
  } catch {
    return null;
  }
}

/** True when this commit has no parent object. Shallow clones look like that, and git then dates every file to the boundary commit. */
function isShallowBoundary(hash: string): boolean {
  return git(['cat-file', '-e', `${hash}^`]) === null;
}

function gitLastModified(files: string[]): Date | null {
  const key = files.join('\0');
  if (gitCache.has(key)) return gitCache.get(key) ?? null;

  let date: Date | null = null;
  const gitDir = path.join(process.cwd(), '.git');
  if (files.length > 0 && existsSync(gitDir)) {
    const output = git(['log', '-1', '--format=%H%x09%cI', '--', ...files]);
    if (output) {
      const [hash, iso] = output.split('\t');
      if (hash && iso && !isShallowBoundary(hash)) {
        const parsed = new Date(iso);
        if (!Number.isNaN(parsed.getTime())) date = parsed;
      }
    }
  }

  gitCache.set(key, date);
  return date;
}

function fallbackDate(routePath: string): Date {
  const day = FALLBACK_LAST_MODIFIED[routePath] ?? '2026-11-30';
  return new Date(`${day}T00:00:00.000Z`);
}

/** Git commit date of the route's source files, or the constant map when history is missing. */
export function routeLastModified(routePath: string): Date {
  return gitLastModified(sourcesFor(routePath)) ?? fallbackDate(routePath);
}
