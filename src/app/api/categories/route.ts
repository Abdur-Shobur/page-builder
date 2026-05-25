import { requireAdmin } from '@/lib/auth-roles';
import { toCategoryResponse } from '@/lib/category-mapper';
import { connectDB } from '@/lib/mongodb';
import { Category } from '@/models/Category';
import { NextResponse } from 'next/server';

export async function GET() {
	try {
		const auth = await requireAdmin();
		if ('error' in auth) return auth.error;

		await connectDB();

		const categories = await Category.find().sort({ order: 1, createdAt: -1 });

		return NextResponse.json(
			categories.map((doc) => toCategoryResponse(doc))
		);
	} catch (error) {
		console.error('GET categories error:', error);
		return NextResponse.json(
			{ message: 'Failed to fetch categories' },
			{ status: 500 }
		);
	}
}

export async function POST(request: Request) {
	try {
		const auth = await requireAdmin();
		if ('error' in auth) return auth.error;

		const body = await request.json();
		const { name, description, status, order } = body;

		if (!name?.trim()) {
			return NextResponse.json(
				{ message: 'Category name is required' },
				{ status: 400 }
			);
		}

		await connectDB();

		const existing = await Category.findOne({
			name: { $regex: new RegExp(`^${name.trim()}$`, 'i') },
		});

		if (existing) {
			return NextResponse.json(
				{ message: 'A category with this name already exists' },
				{ status: 409 }
			);
		}

		const category = await Category.create({
			name: name.trim(),
			description: description?.trim(),
			status: status ?? 'active',
			order: order ?? 0,
		});

		return NextResponse.json(toCategoryResponse(category), { status: 201 });
	} catch (error) {
		console.error('POST category error:', error);
		return NextResponse.json(
			{ message: 'Failed to create category' },
			{ status: 500 }
		);
	}
}
