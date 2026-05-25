import { SiteHeader } from '@/components/site-header';
import { MyPagesPage } from '@/store/features/page-build/my-pages-page';

export default function Page() {
	return (
		<>
			<SiteHeader />
			<MyPagesPage />
		</>
	);
}
