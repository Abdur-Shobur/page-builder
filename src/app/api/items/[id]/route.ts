import { requireAdmin } from '@/lib/auth-roles';
import { toItemResponse } from '@/lib/item-mapper';
import { connectDB } from '@/lib/mongodb';
import { Item } from '@/models/Item';
import mongoose from 'mongoose';
import { NextResponse } from 'next/server';

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: RouteContext) {
	try {
		const auth = await requireAdmin();
		if ('error' in auth) return auth.error;

		const { id } = await context.params;

		if (!mongoose.Types.ObjectId.isValid(id)) {
			return NextResponse.json({ message: 'Invalid item id' }, { status: 400 });
		}

		await connectDB();

		const item = await Item.findById(id).populate('category_id', 'name');

		if (!item) {
			return NextResponse.json({ message: 'Item not found' }, { status: 404 });
		}

		return NextResponse.json(toItemResponse(item));
	} catch (error) {
		console.error('GET item error:', error);
		return NextResponse.json(
			{ message: 'Failed to fetch item' },
			{ status: 500 }
		);
	}
}

export async function PATCH(request: Request, context: RouteContext) {
	try {
		const auth = await requireAdmin();
		if ('error' in auth) return auth.error;

		const { id } = await context.params;

		if (!mongoose.Types.ObjectId.isValid(id)) {
			return NextResponse.json({ message: 'Invalid item id' }, { status: 400 });
		}

		const body = await request.json();
		const {
			name,
			description,
			status,
			order,
			code,
			image,
			install_process,
			category_id,
			item_type,
			live_url,
		} = body;

		if (category_id && !mongoose.Types.ObjectId.isValid(category_id)) {
			return NextResponse.json(
				{ message: 'Invalid category' },
				{ status: 400 }
			);
		}

		await connectDB();

		const item = await Item.findByIdAndUpdate(
			id,
			{
				...(name !== undefined && { name: name.trim() }),
				...(description !== undefined && { description: description?.trim() }),
				...(status !== undefined && { status }),
				...(order !== undefined && { order }),
				...(code !== undefined && { code }),
				...(image !== undefined && { image: image.trim() }),
				...(install_process !== undefined && {
					install_process: install_process.trim(),
				}),
				...(category_id !== undefined && { category_id }),
				...(item_type !== undefined && { item_type }),
				...(live_url !== undefined && { live_url: live_url?.trim() ?? '' }),
			},
			{ new: true, runValidators: true }
		).populate('category_id', 'name');

		if (!item) {
			return NextResponse.json({ message: 'Item not found' }, { status: 404 });
		}

		return NextResponse.json(toItemResponse(item));
	} catch (error) {
		console.error('PATCH item error:', error);
		return NextResponse.json(
			{ message: 'Failed to update item' },
			{ status: 500 }
		);
	}
}

export async function DELETE(_request: Request, context: RouteContext) {
	try {
		const auth = await requireAdmin();
		if ('error' in auth) return auth.error;

		const { id } = await context.params;

		if (!mongoose.Types.ObjectId.isValid(id)) {
			return NextResponse.json({ message: 'Invalid item id' }, { status: 400 });
		}

		await connectDB();

		const item = await Item.findByIdAndDelete(id);

		if (!item) {
			return NextResponse.json({ message: 'Item not found' }, { status: 404 });
		}

		return NextResponse.json({ message: 'Item deleted successfully' });
	} catch (error) {
		console.error('DELETE item error:', error);
		return NextResponse.json(
			{ message: 'Failed to delete item' },
			{ status: 500 }
		);
	}
}
