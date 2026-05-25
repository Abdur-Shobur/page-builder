import { requireAuth } from '@/lib/auth-roles';
import { previewsToBlocks, toPageBuilderResponse } from '@/lib/page-builder-mapper';
import { connectDB } from '@/lib/mongodb';
import { PageBuilder, type IPageBuilderDocument } from '@/models/PageBuilder';
import type { iItemPreview } from '@/store/features/item/item-preview-type';
import { NextResponse } from 'next/server';

export async function GET() {
	try {
		const auth = await requireAuth();
		if ('error' in auth) return auth.error;

		await connectDB();

		const pages = await PageBuilder.find({ user_id: auth.session.user.id })
			.sort({ updatedAt: -1 })
			.lean();

		return NextResponse.json(
			pages.map((doc) => toPageBuilderResponse(doc as IPageBuilderDocument))
		);
	} catch (error) {
		console.error('GET page-builders error:', error);
		return NextResponse.json(
			{ message: 'Failed to fetch pages' },
			{ status: 500 }
		);
	}
}

export async function POST(request: Request) {
	try {
		const auth = await requireAuth();
		if ('error' in auth) return auth.error;

		const body = await request.json();
		const { name, blocks } = body as {
			name?: string;
			blocks?: iItemPreview[];
		};

		if (!name?.trim()) {
			return NextResponse.json(
				{ message: 'Page name is required' },
				{ status: 400 }
			);
		}

		await connectDB();

		const doc = await PageBuilder.create({
			user_id: auth.session.user.id,
			name: name.trim(),
			blocks: previewsToBlocks(Array.isArray(blocks) ? blocks : []),
		});

		return NextResponse.json(toPageBuilderResponse(doc), { status: 201 });
	} catch (error) {
		console.error('POST page-builder error:', error);
		return NextResponse.json(
			{ message: 'Failed to create page' },
			{ status: 500 }
		);
	}
}
