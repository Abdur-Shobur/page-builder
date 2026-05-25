import {
	ITEM_TYPE_LABELS,
	ITEM_TYPE_LIST_ROUTES,
} from '@/lib/item-type-routes';
import type { iItem } from '@/store/features/item/item-type';

import { HomeFooter } from './home-footer';
import { HomeHeader } from './home-header';
import { PublicItemDetailClient } from './public-item-detail-client';

export function PublicItemDetailPage({ item }: { item: iItem }) {
	const listHref = ITEM_TYPE_LIST_ROUTES[item.item_type];
	const listLabel = `Back to ${ITEM_TYPE_LABELS[item.item_type]}`;

	return (
		<div className="flex min-h-full flex-col">
			<HomeHeader />
			<main className="flex-1">
				<div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
					<PublicItemDetailClient
						item={item}
						backHref={listHref}
						backLabel={listLabel}
					/>
				</div>
			</main>
			<HomeFooter />
		</div>
	);
}
