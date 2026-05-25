import { requireAdmin } from '@/lib/auth-roles';
import { toCategoryResponse } from '@/lib/category-mapper';
import { connectDB } from '@/lib/mongodb';
import { Category } from '@/models/Category';
import mongoose from 'mongoose';
import { NextResponse } from 'next/server';

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: RouteContext) {
	try {
		const auth = await requireAdmin();
		if ('error' in auth) return auth.error;

		const { id } = await context.params;

		if (!mongoose.Types.ObjectId.isValid(id)) {
			return NextResponse.json({ message: 'Invalid category id' }, { status: 400 });
		}

		const body = await request.json();
		const { name, description, status, order } = body;

		await connectDB();

		if (name?.trim()) {
			const duplicate = await Category.findOne({
				_id: { $ne: id },
				name: { $regex: new RegExp(`^${name.trim()}$`, 'i') },
			});

			if (duplicate) {
				return NextResponse.json(
					{ message: 'A category with this name already exists' },
					{ status: 409 }
				);
			}
		}

		const category = await Category.findByIdAndUpdate(
			id,
			{
				...(name !== undefined && { name: name.trim() }),
				...(description !== undefined && { description: description?.trim() }),
				...(status !== undefined && { status }),
				...(order !== undefined && { order }),
			},
			{ new: true, runValidators: true }
		);

		if (!category) {
			return NextResponse.json({ message: 'Category not found' }, { status: 404 });
		}

		return NextResponse.json(toCategoryResponse(category));
	} catch (error) {
		console.error('PATCH category error:', error);
		return NextResponse.json(
			{ message: 'Failed to update category' },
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
			return NextResponse.json({ message: 'Invalid category id' }, { status: 400 });
		}

		await connectDB();

		const category = await Category.findByIdAndDelete(id);

		if (!category) {
			return NextResponse.json({ message: 'Category not found' }, { status: 404 });
		}

		return NextResponse.json({ message: 'Category deleted successfully' });
	} catch (error) {
		console.error('DELETE category error:', error);
		return NextResponse.json(
			{ message: 'Failed to delete category' },
			{ status: 500 }
		);
	}
}
