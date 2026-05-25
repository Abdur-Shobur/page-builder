'use client';

import type { PublicItemsResult } from '@/lib/public-items';
import type { ItemType } from '@/store/features/item/item-type';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

import { ItemGalleryInfinite } from './item-gallery-infinite';

type HomeBrowseTabsProps = {
	initialTemplates: PublicItemsResult;
	initialSections: PublicItemsResult;
	initialPages: PublicItemsResult;
};

const TAB_CONFIG: {
	value: 'templates' | 'sections' | 'pages';
	itemType: ItemType;
	title: string;
	description: string;
	dataKey: keyof HomeBrowseTabsProps;
	viewAllHref: string;
}[] = [
	{
		value: 'templates',
		itemType: 'template',
		title: 'Templates',
		description: 'Full-page starting points for your next site.',
		dataKey: 'initialTemplates',
		viewAllHref: '/templates',
	},
	{
		value: 'sections',
		itemType: 'section',
		title: 'Sections',
		description: 'Hero, CTA, FAQ, cards, and reusable blocks.',
		dataKey: 'initialSections',
		viewAllHref: '/sections',
	},
	{
		value: 'pages',
		itemType: 'page',
		title: 'Pages',
		description: 'Complete layouts built from multiple sections.',
		dataKey: 'initialPages',
		viewAllHref: '/pages',
	},
];

export function HomeBrowseTabs(props: HomeBrowseTabsProps) {
	return (
		<section className="border-y bg-muted/20 py-12 sm:py-16">
			<div className="mx-auto max-w-6xl px-4 sm:px-6">
				<div className="mb-8 text-center">
					<h2 className="text-3xl font-bold tracking-tight">Browse the library</h2>
					<p className="mt-2 text-muted-foreground">
						Templates, sections, and pages — click any preview to view details.
					</p>
				</div>

				<Tabs defaultValue="templates" className="w-full">
					<TabsList className="mx-auto grid w-full max-w-lg grid-cols-3">
						<TabsTrigger value="templates">Templates</TabsTrigger>
						<TabsTrigger value="sections">Sections</TabsTrigger>
						<TabsTrigger value="pages">Pages</TabsTrigger>
					</TabsList>

					{TAB_CONFIG.map((tab) => (
						<TabsContent key={tab.value} value={tab.value} className="mt-8">
							<ItemGalleryInfinite
								id={`home-${tab.value}`}
								title={tab.title}
								description={tab.description}
								itemType={tab.itemType}
								initialData={props[tab.dataKey]}
								viewAllHref={tab.viewAllHref}
								embedded
							/>
						</TabsContent>
					))}
				</Tabs>
			</div>
		</section>
	);
}
