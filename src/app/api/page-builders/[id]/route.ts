import { requireAuth } from '@/lib/auth-roles';
import { previewsToBlocks, toPageBuilderResponse } from '@/lib/page-builder-mapper';
import { connectDB } from '@/lib/mongodb';
import { PageBuilder } from '@/models/PageBuilder';
import type { iItemPreview } from '@/store/features/item/item-preview-type';
import mongoose from 'mongoose';
import { NextResponse } from 'next/server';

type RouteContext = { params: Promise<{ id: string }> };

async function findOwnedPage(id: string, userId: string) {
	if (!mongoose.Types.ObjectId.isValid(id)) return null;
	await connectDB();
	return PageBuilder.findOne({ _id: id, user_id: userId });
}

export async function GET(_request: Request, context: RouteContext) {
	try {
		const auth = await requireAuth();
		if ('error' in auth) return auth.error;

		const { id } = await context.params;
		const doc = await findOwnedPage(id, auth.session.user.id);

		if (!doc) {
			return NextResponse.json({ message: 'Page not found' }, { status: 404 });
		}

		return NextResponse.json(toPageBuilderResponse(doc));
	} catch (error) {
		console.error('GET page-builder error:', error);
		return NextResponse.json(
			{ message: 'Failed to fetch page' },
			{ status: 500 }
		);
	}
}

export async function PATCH(request: Request, context: RouteContext) {
	try {
		const auth = await requireAuth();
		if ('error' in auth) return auth.error;

		const { id } = await context.params;
		const body = await request.json();
		const { name, blocks } = body as {
			name?: string;
			blocks?: iItemPreview[];
		};

		const doc = await findOwnedPage(id, auth.session.user.id);

		if (!doc) {
			return NextResponse.json({ message: 'Page not found' }, { status: 404 });
		}

		if (name !== undefined) {
			if (!name.trim()) {
				return NextResponse.json(
					{ message: 'Page name cannot be empty' },
					{ status: 400 }
				);
			}
			doc.name = name.trim();
		}

		if (blocks !== undefined) {
			doc.blocks = previewsToBlocks(Array.isArray(blocks) ? blocks : []);
		}

		await doc.save();

		return NextResponse.json(toPageBuilderResponse(doc));
	} catch (error) {
		console.error('PATCH page-builder error:', error);
		return NextResponse.json(
			{ message: 'Failed to update page' },
			{ status: 500 }
		);
	}
}

export async function DELETE(_request: Request, context: RouteContext) {
	try {
		const auth = await requireAuth();
		if ('error' in auth) return auth.error;

		const { id } = await context.params;
		const doc = await findOwnedPage(id, auth.session.user.id);

		if (!doc) {
			return NextResponse.json({ message: 'Page not found' }, { status: 404 });
		}

		await doc.deleteOne();

		return NextResponse.json({ message: 'Page deleted successfully' });
	} catch (error) {
		console.error('DELETE page-builder error:', error);
		return NextResponse.json(
			{ message: 'Failed to delete page' },
			{ status: 500 }
		);
	}
}
