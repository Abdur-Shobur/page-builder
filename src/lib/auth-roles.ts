import type { Session } from 'next-auth';
import { NextResponse } from 'next/server';

import { getAuthSession } from '@/lib/get-session';

export type UserRole = 'user' | 'admin';

export const ADMIN_ROLE: UserRole = 'admin';
export const USER_ROLE: UserRole = 'user';

export function getUserRole(session: Session | null): UserRole {
	return session?.user?.role === ADMIN_ROLE ? ADMIN_ROLE : USER_ROLE;
}

export function isAdmin(session: Session | null): boolean {
	return getUserRole(session) === ADMIN_ROLE;
}

export async function requireAuth() {
	const session = await getAuthSession();
	if (!session?.user?.id) {
		return {
			error: NextResponse.json({ message: 'Unauthorized' }, { status: 401 }),
		} as const;
	}
	return { session } as const;
}

export async function requireAdmin() {
	const result = await requireAuth();
	if ('error' in result) return result;

	if (!isAdmin(result.session)) {
		return {
			error: NextResponse.json({ message: 'Forbidden' }, { status: 403 }),
		} as const;
	}

	return result;
}
