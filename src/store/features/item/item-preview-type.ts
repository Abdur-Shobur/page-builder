import type { ItemType } from '@/store/features/item/item-type';

export interface iItemPreview {
	id: string;
	name: string;
	image: string;
	item_type: ItemType;
	category_id: string;
	categoryName?: string;
	order: number;
	description?: string;
	live_url?: string;
}
