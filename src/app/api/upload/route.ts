import { requireAdmin } from '@/lib/auth-roles';
import { mkdir, writeFile } from 'fs/promises';
import { NextResponse } from 'next/server';
import path from 'path';
import { randomUUID } from 'crypto';

const UPLOAD_DIR = path.join(process.cwd(), 'public', 'uploads', 'items');
const MAX_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = new Set([
	'image/jpeg',
	'image/png',
	'image/webp',
	'image/gif',
]);

const EXT_BY_TYPE: Record<string, string> = {
	'image/jpeg': '.jpg',
	'image/png': '.png',
	'image/webp': '.webp',
	'image/gif': '.gif',
};

export async function POST(request: Request) {
	try {
		const auth = await requireAdmin();
		if ('error' in auth) return auth.error;

		const formData = await request.formData();
		const file = formData.get('file');

		if (!file || !(file instanceof File)) {
			return NextResponse.json(
				{ message: 'No file provided' },
				{ status: 400 }
			);
		}

		if (!ALLOWED_TYPES.has(file.type)) {
			return NextResponse.json(
				{ message: 'Only JPEG, PNG, WebP, and GIF images are allowed' },
				{ status: 400 }
			);
		}

		if (file.size > MAX_SIZE) {
			return NextResponse.json(
				{ message: 'Image must be 5MB or smaller' },
				{ status: 400 }
			);
		}

		await mkdir(UPLOAD_DIR, { recursive: true });

		const ext = EXT_BY_TYPE[file.type] ?? '.jpg';
		const filename = `${randomUUID()}${ext}`;
		const filepath = path.join(UPLOAD_DIR, filename);
		const buffer = Buffer.from(await file.arrayBuffer());

		await writeFile(filepath, buffer);

		return NextResponse.json({
			url: `/uploads/items/${filename}`,
			filename,
		});
	} catch (error) {
		console.error('Upload error:', error);
		return NextResponse.json(
			{ message: 'Failed to upload image' },
			{ status: 500 }
		);
	}
}
