import { isAdmin, requireAuth } from '@/lib/auth-roles';
import { toItemPreviewResponse } from '@/lib/item-preview-mapper';
import { connectDB } from '@/lib/mongodb';
import { Item } from '@/models/Item';
import mongoose from 'mongoose';
import { NextResponse } from 'next/server';

const ITEM_TYPES = ['template', 'page', 'section'] as const;

export async function GET(request: Request) {
	try {
		const auth = await requireAuth();
		if ('error' in auth) return auth.error;

		const { searchParams } = new URL(request.url);
		const type = searchParams.get('type');
		const categoryId = searchParams.get('categoryId');

		const itemType =
			type && ITEM_TYPES.includes(type as (typeof ITEM_TYPES)[number])
				? (type as (typeof ITEM_TYPES)[number])
				: null;

		const filter: Record<string, unknown> = {};

		if (!isAdmin(auth.session)) {
			filter.status = 'active';
		}

		if (itemType) {
			filter.item_type = itemType;
		}

		if (categoryId && mongoose.Types.ObjectId.isValid(categoryId)) {
			filter.category_id = categoryId;
		}

		await connectDB();

		const items = await Item.find(filter)
			.select('name image item_type category_id order')
			.populate('category_id', 'name')
			.sort({ order: 1, createdAt: -1 });

		return NextResponse.json(items.map((doc) => toItemPreviewResponse(doc)));
	} catch (error) {
		console.error('GET items preview error:', error);
		return NextResponse.json(
			{ message: 'Failed to fetch item previews' },
			{ status: 500 }
		);
	}
}
