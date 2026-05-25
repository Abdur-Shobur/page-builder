import { BrowseTypePage, browseMetadata } from '@/components/home/browse-type-page';
import { getPublicItems } from '@/lib/public-items';

export const metadata = browseMetadata('section');

const PAGE_SIZE = 12;

export default async function SectionsPage() {
	const initialData = await getPublicItems({
		type: 'section',
		page: 1,
		limit: PAGE_SIZE,
	});

	return <BrowseTypePage itemType="section" initialData={initialData} />;
}
