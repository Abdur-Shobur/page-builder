import { requireAdmin } from '@/lib/auth-roles';
import { toItemResponse } from '@/lib/item-mapper';
import { connectDB } from '@/lib/mongodb';
import { Item } from '@/models/Item';
import mongoose from 'mongoose';
import { NextResponse } from 'next/server';

const ITEM_TYPES = ['template', 'page', 'section'] as const;

export async function GET(request: Request) {
	try {
		const auth = await requireAdmin();
		if ('error' in auth) return auth.error;

		const { searchParams } = new URL(request.url);
		const type = searchParams.get('type');
		const itemType =
			type && ITEM_TYPES.includes(type as (typeof ITEM_TYPES)[number])
				? (type as (typeof ITEM_TYPES)[number])
				: null;

		await connectDB();

		const items = await Item.find(
			itemType ? { item_type: itemType } : {}
		)
			.populate('category_id', 'name')
			.sort({ order: 1, createdAt: -1 });

		return NextResponse.json(items.map((doc) => toItemResponse(doc)));
	} catch (error) {
		console.error('GET items error:', error);
		return NextResponse.json(
			{ message: 'Failed to fetch items' },
			{ status: 500 }
		);
	}
}

export async function POST(request: Request) {
	try {
		const auth = await requireAdmin();
		if ('error' in auth) return auth.error;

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

		if (!name?.trim() || !image?.trim() || !category_id || !install_process?.trim()) {
			return NextResponse.json(
				{ message: 'Name, image, category, and install process are required' },
				{ status: 400 }
			);
		}

		if (!mongoose.Types.ObjectId.isValid(category_id)) {
			return NextResponse.json(
				{ message: 'Invalid category' },
				{ status: 400 }
			);
		}

		await connectDB();

		const item = await Item.create({
			name: name.trim(),
			description: description?.trim(),
			status: status ?? 'active',
			order: order ?? 0,
			code: code ?? [],
			image: image.trim(),
			install_process: install_process.trim(),
			category_id,
			item_type: item_type ?? 'section',
			live_url: live_url?.trim() ?? '',
		});

		const populated = await Item.findById(item._id).populate(
			'category_id',
			'name'
		);

		return NextResponse.json(toItemResponse(populated!), { status: 201 });
	} catch (error) {
		console.error('POST item error:', error);
		return NextResponse.json(
			{ message: 'Failed to create item' },
			{ status: 500 }
		);
	}
}
