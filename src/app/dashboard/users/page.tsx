import { SiteHeader } from '@/components/site-header';
import { UsersPage } from '@/store/features/auth/users-page';

export default function Page() {
	return (
		<>
			<SiteHeader />
			<UsersPage />
		</>
	);
}
