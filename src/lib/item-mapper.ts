import type { IItemDocument } from '@/models/Item';
import type { iItem } from '@/store/features/item/item-type';
import mongoose from 'mongoose';

type PopulatedCategory = {
	_id: mongoose.Types.ObjectId;
	name: string;
};

export function toItemResponse(doc: IItemDocument): iItem {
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

	const code = Array.isArray(doc.code)
		? doc.code.map((entry) => ({
				path: String(entry.path ?? ''),
				value: String(entry.value ?? ''),
			}))
		: [];

	return {
		id: doc._id.toString(),
		name: String(doc.name ?? ''),
		description: doc.description ? String(doc.description) : undefined,
		status: doc.status,
		order: Number(doc.order ?? 0),
		code,
		image: String(doc.image ?? ''),
		install_process: String(doc.install_process ?? ''),
		category_id: categoryId,
		categoryName,
		item_type: doc.item_type,
		live_url: String(doc.live_url ?? ''),
	};
}
