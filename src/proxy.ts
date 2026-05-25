import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

import type { UserRole } from '@/lib/auth-roles';
import {
	getDashboardHomeForRole,
	isAdminLibraryPath,
	isUserBuilderPath,
} from '@/lib/dashboard-nav';

export default withAuth(
	function proxy(req) {
		const { pathname } = req.nextUrl;
		const role = req.nextauth.token?.role;
		const isAdmin = role === 'admin';

		if (pathname.startsWith('/auth') && req.nextauth.token) {
			const role: UserRole = isAdmin ? 'admin' : 'user';
			return NextResponse.redirect(
				new URL(getDashboardHomeForRole(role), req.url)
			);
		}

		if (!isAdmin && isAdminLibraryPath(pathname)) {
			return NextResponse.redirect(new URL('/dashboard/create', req.url));
		}

		if (isAdmin && isUserBuilderPath(pathname)) {
			return NextResponse.redirect(new URL('/dashboard', req.url));
		}
	},
	{
		callbacks: {
			authorized: ({ token, req }) => {
				const isAuthPage = req.nextUrl.pathname.startsWith('/auth');
				if (isAuthPage) return true;
				return !!token;
			},
		},
		pages: {
			signIn: '/auth',
		},
	}
);

export const config = {
	matcher: [
		'/dashboard',
		'/dashboard/:path*',
		'/auth',
	],
};
