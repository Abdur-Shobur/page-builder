import type { Metadata } from 'next';

import { HomePage } from '@/components/home/home-page';
import { getPublicItems } from '@/lib/public-items';

export const metadata: Metadata = {
	title: 'Page Builder — Templates, Sections & Visual Editor',
	description:
		'Browse SSR-powered templates and sections. Build landing pages with drag-and-drop blocks, hero sections, CTAs, FAQs, and more.',
};

const PAGE_SIZE = 8;

export default async function Home() {
	const [initialTemplates, initialSections, initialPages] = await Promise.all([
		getPublicItems({ type: 'template', page: 1, limit: PAGE_SIZE }),
		getPublicItems({ type: 'section', page: 1, limit: PAGE_SIZE }),
		getPublicItems({ type: 'page', page: 1, limit: PAGE_SIZE }),
	]);

	return (
		<HomePage
			initialTemplates={initialTemplates}
			initialSections={initialSections}
			initialPages={initialPages}
		/>
	);
}
