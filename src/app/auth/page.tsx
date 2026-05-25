import { redirect } from 'next/navigation';
import { Suspense } from 'react';

import { getUserRole } from '@/lib/auth-roles';
import { getDashboardHomeForRole } from '@/lib/dashboard-nav';
import { getAuthSession } from '@/lib/get-session';
import { AuthTabs } from '@/store/features/auth/auth-tabs';

type AuthPageProps = {
	searchParams: Promise<{ tab?: string }>;
};

export default async function AuthPage({ searchParams }: AuthPageProps) {
	const session = await getAuthSession();

	if (session) {
		redirect(getDashboardHomeForRole(getUserRole(session)));
	}

	const { tab } = await searchParams;
	const defaultTab = tab === 'register' ? 'register' : 'login';

	return (
		<div className="flex min-h-full flex-1 items-center justify-center p-6">
			<Suspense
				fallback={
					<div className="h-96 w-full max-w-md animate-pulse rounded-lg bg-muted" />
				}
			>
				<AuthTabs defaultTab={defaultTab} />
			</Suspense>
		</div>
	);
}
