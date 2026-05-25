import { getPublicItems } from '@/lib/public-items';
import type { ItemType } from '@/store/features/item/item-type';
import { NextResponse } from 'next/server';

const ITEM_TYPES = ['template', 'page', 'section'] as const;

export async function GET(request: Request) {
	try {
		const { searchParams } = new URL(request.url);
		const type = searchParams.get('type');
		const page = Number(searchParams.get('page') ?? '1');
		const limit = Number(searchParams.get('limit') ?? '8');

		const itemType =
			type && ITEM_TYPES.includes(type as ItemType)
				? (type as ItemType)
				: undefined;

		const result = await getPublicItems({
			type: itemType,
			page: Number.isFinite(page) ? page : 1,
			limit: Number.isFinite(limit) ? limit : 8,
		});

		return NextResponse.json(result);
	} catch (error) {
		console.error('GET public items error:', error);
		return NextResponse.json(
			{ message: 'Failed to fetch items' },
			{ status: 500 }
		);
	}
}
