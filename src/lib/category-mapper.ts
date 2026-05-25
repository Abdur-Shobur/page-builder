import type { ICategoryDocument } from '@/models/Category';
import type { iCategory } from '@/store/features/category/category-type';

export function toCategoryResponse(doc: ICategoryDocument): iCategory {
	return {
		id: doc._id.toString(),
		name: doc.name,
		description: doc.description,
		status: doc.status,
		order: doc.order,
	};
}
