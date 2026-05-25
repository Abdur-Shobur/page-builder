import { redirect } from 'next/navigation';

import { AdminOverview } from '@/components/dashboard/admin-overview';
import { SiteHeader } from '@/components/site-header';
import { isAdmin } from '@/lib/auth-roles';
import { getAdminOverviewStats } from '@/lib/admin-overview';
import { getAuthSession } from '@/lib/get-session';

export default async function DashboardPage() {
	const session = await getAuthSession();

	if (!session) {
		redirect('/auth');
	}

	if (!isAdmin(session)) {
		redirect('/dashboard/my-pages');
	}

	const stats = await getAdminOverviewStats();

	return (
		<>
			<SiteHeader title="Overview" />
			<AdminOverview stats={stats} />
		</>
	);
}
