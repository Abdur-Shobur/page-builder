import type { ItemType } from '@/store/features/item/item-type';

export const ITEM_TYPE_LIST_ROUTES: Record<ItemType, string> = {
	template: '/templates',
	section: '/sections',
	page: '/pages',
};

export const ITEM_TYPE_LABELS: Record<ItemType, string> = {
	template: 'Templates',
	section: 'Sections',
	page: 'Pages',
};

export function getPublicItemHref(itemType: ItemType, id: string) {
	return `${ITEM_TYPE_LIST_ROUTES[itemType]}/${id}`;
}
