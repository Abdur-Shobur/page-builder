import { BrowseTypePage, browseMetadata } from '@/components/home/browse-type-page';
import { getPublicItems } from '@/lib/public-items';

export const metadata = browseMetadata('template');

const PAGE_SIZE = 12;

export default async function TemplatesPage() {
	const initialData = await getPublicItems({
		type: 'template',
		page: 1,
		limit: PAGE_SIZE,
	});

	return <BrowseTypePage itemType="template" initialData={initialData} />;
}
