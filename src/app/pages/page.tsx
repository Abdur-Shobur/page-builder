import { BrowseTypePage, browseMetadata } from '@/components/home/browse-type-page';
import { getPublicItems } from '@/lib/public-items';

export const metadata = browseMetadata('page');

const PAGE_SIZE = 12;

export default async function PagesBrowsePage() {
	const initialData = await getPublicItems({
		type: 'page',
		page: 1,
		limit: PAGE_SIZE,
	});

	return <BrowseTypePage itemType="page" initialData={initialData} />;
}
