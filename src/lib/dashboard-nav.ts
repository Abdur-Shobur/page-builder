import type { UserRole } from '@/lib/auth-roles';

export type DashboardNavItem = {
	title: string;
	url: string;
};

/** Site owner: manage the shared template/section/page library. */
const ADMIN_NAV: DashboardNavItem[] = [
	{ title: 'Overview', url: '/dashboard' },
	{ title: 'Categories', url: '/dashboard/categories' },
	{ title: 'Sections', url: '/dashboard/sections' },
	{ title: 'Templates', url: '/dashboard/templates' },
	{ title: 'Page layouts', url: '/dashboard/pages' },
	{ title: 'All items', url: '/dashboard/items' },
	{ title: 'Registered users', url: '/dashboard/users' },
];

/** Visitors who signed up: compose pages from the library only. */
const USER_NAV: DashboardNavItem[] = [
	{ title: 'Page Builder', url: '/dashboard/create' },
	{ title: 'My saved pages', url: '/dashboard/my-pages' },
];

export function getDashboardNavForRole(role: UserRole): DashboardNavItem[] {
	return role === 'admin' ? ADMIN_NAV : USER_NAV;
}

export function getDashboardHomeForRole(role: UserRole) {
	return role === 'admin' ? '/dashboard' : '/dashboard/create';
}

export const USER_BUILDER_PATHS = [
	'/dashboard/create',
	'/dashboard/my-pages',
] as const;

/** Admin-only routes (must not use `/dashboard` prefix matching — it breaks `/dashboard/create`). */
const ADMIN_LIBRARY_PREFIXES = [
	'/dashboard/users',
	'/dashboard/categories',
	'/dashboard/items',
	'/dashboard/templates',
	'/dashboard/sections',
	'/dashboard/pages',
] as const;

export function isUserBuilderPath(pathname: string) {
	return USER_BUILDER_PATHS.some(
		(path) => pathname === path || pathname.startsWith(`${path}/`)
	);
}

export function isAdminLibraryPath(pathname: string) {
	if (pathname === '/dashboard') return true;

	return ADMIN_LIBRARY_PREFIXES.some(
		(prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
	);
}
