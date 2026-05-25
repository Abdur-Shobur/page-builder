import type { IPageBuilderDocument } from '@/models/PageBuilder';
import type { iItemPreview } from '@/store/features/item/item-preview-type';

export type PageBuilderResponse = {
	id: string;
	user_id: string;
	name: string;
	blocks: iItemPreview[];
	createdAt: string;
	updatedAt: string;
};

export function blocksToPreviews(
	blocks: IPageBuilderDocument['blocks']
): iItemPreview[] {
	return [...blocks]
		.sort((a, b) => a.order - b.order)
		.map((block) => ({
			id: block.item_id,
			name: block.name,
			image: block.image,
			item_type: block.item_type,
			category_id: '',
			categoryName: block.categoryName,
			order: block.order,
		}));
}

export function previewsToBlocks(items: iItemPreview[]) {
	return items.map((item, index) => ({
		item_id: item.id,
		name: item.name,
		image: item.image,
		item_type: item.item_type,
		...(item.categoryName && { categoryName: item.categoryName }),
		order: index,
	}));
}

export function toPageBuilderResponse(doc: IPageBuilderDocument): PageBuilderResponse {
	return {
		id: doc._id.toString(),
		user_id: doc.user_id.toString(),
		name: doc.name,
		blocks: blocksToPreviews(doc.blocks),
		createdAt: doc.createdAt.toISOString(),
		updatedAt: doc.updatedAt.toISOString(),
	};
}
