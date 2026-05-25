import type { Metadata } from 'next';

import type { PublicItemsResult } from '@/lib/public-items';
import type { ItemType } from '@/store/features/item/item-type';

import { HomeFooter } from './home-footer';
import { HomeHeader } from './home-header';
import { ItemGalleryInfinite } from './item-gallery-infinite';

const META: Record<
	ItemType,
	{ title: string; description: string; heading: string; subtitle: string }
> = {
	template: {
		title: 'Templates',
		heading: 'All templates',
		subtitle: 'Browse full-page templates with SSR and infinite scroll.',
		description: 'Explore ready-made page templates for your next project.',
	},
	section: {
		title: 'Sections',
		heading: 'All sections',
		subtitle: 'Hero, CTA, FAQ, cards, and more — pick blocks for any layout.',
		description: 'Browse reusable section blocks for landing pages.',
	},
	page: {
		title: 'Pages',
		heading: 'All pages',
		subtitle: 'Complete page layouts composed from multiple sections.',
		description: 'Explore full page layouts built with the page builder.',
	},
};

type BrowseTypePageProps = {
	itemType: ItemType;
	initialData: PublicItemsResult;
};

export function BrowseTypePage({ itemType, initialData }: BrowseTypePageProps) {
	const meta = META[itemType];

	return (
		<div className="flex min-h-full flex-col">
			<HomeHeader />
			<main className="flex-1">
				<ItemGalleryInfinite
					id={itemType}
					title={meta.heading}
					description={meta.subtitle}
					itemType={itemType}
					initialData={initialData}
					viewAllHref={undefined}
					compactTop
				/>
			</main>
			<HomeFooter />
		</div>
	);
}

export function browseMetadata(itemType: ItemType): Metadata {
	const meta = META[itemType];
	return {
		title: `${meta.title} | Page Builder`,
		description: meta.description,
	};
}
