import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { PublicItemDetailPage } from '@/components/home/public-item-detail-page';
import { ITEM_TYPE_LABELS } from '@/lib/item-type-routes';
import { getPublicItem } from '@/lib/public-items';
import type { ItemType } from '@/store/features/item/item-type';

type PublicItemDetailRouteProps = {
	params: Promise<{ id: string }>;
	itemType: ItemType;
};

export async function generatePublicItemMetadata(
	{ params }: Pick<PublicItemDetailRouteProps, 'params'>,
	itemType: ItemType
): Promise<Metadata> {
	const { id } = await params;
	const item = await getPublicItem(id);

	if (!item || item.item_type !== itemType) {
		return { title: 'Not found | Page Builder' };
	}

	return {
		title: `${item.name} | ${ITEM_TYPE_LABELS[itemType]}`,
		description: item.description ?? `View ${itemType} details and code`,
	};
}

export async function PublicItemDetailRoute({
	params,
	itemType,
}: PublicItemDetailRouteProps) {
	const { id } = await params;
	const item = await getPublicItem(id);

	if (!item || item.item_type !== itemType) {
		notFound();
	}

	return <PublicItemDetailPage item={item} />;
}
