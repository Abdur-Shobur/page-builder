import { toItemPreviewResponse } from '@/lib/item-preview-mapper';
import { toItemResponse } from '@/lib/item-mapper';
import { connectDB } from '@/lib/mongodb';
import { Item, type IItemDocument } from '@/models/Item';
import type { iItemPreview } from '@/store/features/item/item-preview-type';
import type { iItem, ItemType } from '@/store/features/item/item-type';

export type PublicItemsResult = {
	items: iItemPreview[];
	page: number;
	limit: number;
	total: number;
	totalPages: number;
	hasMore: boolean;
};

const ITEM_TYPES: ItemType[] = ['template', 'page', 'section'];

export async function getPublicItems({
	type,
	page = 1,
	limit = 8,
}: {
	type?: ItemType;
	page?: number;
	limit?: number;
}): Promise<PublicItemsResult> {
	await connectDB();

	const filter: Record<string, unknown> = { status: 'active' };
	if (type && ITEM_TYPES.includes(type)) {
		filter.item_type = type;
	}

	const safePage = Math.max(1, page);
	const safeLimit = Math.min(Math.max(1, limit), 24);
	const skip = (safePage - 1) * safeLimit;

	const [docs, total] = await Promise.all([
		Item.find(filter)
			.select('name image item_type category_id order')
			.populate('category_id', 'name')
			.sort({ order: 1, createdAt: -1 })
			.skip(skip)
			.limit(safeLimit),
		Item.countDocuments(filter),
	]);

	const totalPages = Math.ceil(total / safeLimit) || 1;

	return {
		items: docs.map((doc) => toItemPreviewResponse(doc)),
		page: safePage,
		limit: safeLimit,
		total,
		totalPages,
		hasMore: safePage < totalPages,
	};
}

export async function getPublicItem(id: string): Promise<iItem | null> {
	await connectDB();

	const doc = await Item.findOne({ _id: id, status: 'active' })
		.populate('category_id', 'name')
		.lean();

	if (!doc) return null;

	return toItemResponse(doc as IItemDocument);
}
