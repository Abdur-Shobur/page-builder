import { getPublicItem } from '@/lib/public-items';
import mongoose from 'mongoose';
import { NextResponse } from 'next/server';

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: RouteContext) {
	try {
		const { id } = await context.params;

		if (!mongoose.Types.ObjectId.isValid(id)) {
			return NextResponse.json({ message: 'Invalid item id' }, { status: 400 });
		}

		const item = await getPublicItem(id);

		if (!item) {
			return NextResponse.json({ message: 'Item not found' }, { status: 404 });
		}

		return NextResponse.json(item);
	} catch (error) {
		console.error('GET public item error:', error);
		return NextResponse.json(
			{ message: 'Failed to fetch item' },
			{ status: 500 }
		);
	}
}
