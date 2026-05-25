import type { IItemDocument } from '@/models/Item';
import type { iItemPreview } from '@/store/features/item/item-preview-type';
import mongoose from 'mongoose';

type PopulatedCategory = {
	_id: mongoose.Types.ObjectId;
	name: string;
};

export function toItemPreviewResponse(doc: IItemDocument): iItemPreview {
	const category = doc.category_id as unknown as
		| PopulatedCategory
		| mongoose.Types.ObjectId
		| string;

	const categoryId =
		category && typeof category === 'object' && '_id' in category
			? category._id.toString()
			: String(category);

	const categoryName =
		category && typeof category === 'object' && 'name' in category
			? category.name
			: undefined;

	return {
		id: doc._id.toString(),
		name: doc.name,
		image: doc.image,
		item_type: doc.item_type,
		category_id: categoryId,
		categoryName,
		order: doc.order,
		...(doc.description && { description: doc.description }),
		...(doc.live_url && { live_url: doc.live_url }),
	};
}
