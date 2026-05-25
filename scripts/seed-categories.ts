/**
 * Seed categories from public/category.json into MongoDB.
 *
 * Usage:
 *   npm run seed:categories
 *   npm run seed:categories -- --reset   # delete all categories first
 */
import { readFileSync } from 'fs';
import path from 'path';
import mongoose from 'mongoose';

import { loadEnvFiles } from './load-env';

type CategoryJsonEntry = {
	category: string;
	description: string;
};

async function main() {
	loadEnvFiles();

	const uri = process.env.MONGODB_URI;
	if (!uri) {
		console.error('MONGODB_URI is not set. Add it to .env.local');
		process.exit(1);
	}

	const reset = process.argv.includes('--reset');
	const jsonPath = path.join(process.cwd(), 'public', 'category.json');
	const raw = readFileSync(jsonPath, 'utf8');
	const entries = JSON.parse(raw) as CategoryJsonEntry[];

	const toSeed = entries
		.filter((entry) => entry.category?.trim() && entry.category !== 'All')
		.map((entry, index) => ({
			name: entry.category.trim(),
			description: entry.description?.trim() ?? '',
			status: 'active' as const,
			order: index,
		}));

	if (toSeed.length === 0) {
		console.error('No categories found in category.json');
		process.exit(1);
	}

	console.log(`Connecting to MongoDB...`);
	await mongoose.connect(uri);

	const { Category } = await import('../src/models/Category');

	if (reset) {
		const deleted = await Category.deleteMany({});
		console.log(`Removed ${deleted.deletedCount} existing categories.`);
	}

	const result = await Category.bulkWrite(
		toSeed.map((cat) => ({
			updateOne: {
				filter: { name: cat.name },
				update: { $set: cat },
				upsert: true,
			},
		}))
	);

	const inserted = result.upsertedCount ?? 0;
	const updated = result.modifiedCount ?? 0;
	const matched = result.matchedCount ?? 0;

	console.log('Category seed complete.');
	console.log(`  Source: public/category.json (${toSeed.length} entries, skipped "All")`);
	console.log(`  Upserted: ${inserted}`);
	console.log(`  Updated: ${updated}`);
	console.log(`  Matched: ${matched}`);
	console.log(`  Status: active`);

	await mongoose.disconnect();
}

main().catch((error) => {
	console.error('Seed failed:', error);
	process.exit(1);
});
