import mongoose from 'mongoose';

function getMongoUri() {
	const uri = process.env.MONGODB_URI;
	if (!uri) {
		throw new Error('Please define MONGODB_URI in your .env file');
	}
	return uri;
}

interface MongooseCache {
	conn: typeof mongoose | null;
	promise: Promise<typeof mongoose> | null;
	indexesSynced?: boolean;
}

const LEGACY_ITEM_INDEXES = [
	'categoryId_1_slug_1',
	'slug_1',
	'categoryId_1',
];

declare global {
	// eslint-disable-next-line no-var
	var mongooseCache: MongooseCache | undefined;
}

const cached: MongooseCache = global.mongooseCache ?? {
	conn: null,
	promise: null,
};

global.mongooseCache = cached;

export async function connectDB() {
	if (!cached.promise) {
		cached.promise = mongoose.connect(getMongoUri(), {
			bufferCommands: false,
		});
	}

	if (!cached.conn) {
		cached.conn = await cached.promise;
	}

	if (!cached.indexesSynced) {
		await syncDatabaseIndexes();
		cached.indexesSynced = true;
	}

	return cached.conn;
}

async function syncDatabaseIndexes() {
	const { Category } = await import('@/models/Category');
	const { Item } = await import('@/models/Item');

	try {
		const collection = mongoose.connection.collection('items');
		const indexes = await collection.indexes();

		for (const index of indexes) {
			const name = index.name;
			if (!name || name === '_id_') continue;

			const isLegacy =
				LEGACY_ITEM_INDEXES.includes(name) ||
				('categoryId' in index.key && 'slug' in index.key);

			if (isLegacy) {
				await collection.dropIndex(name);
				console.info(`Dropped legacy items index: ${name}`);
			}
		}
	} catch (error) {
		console.warn('Could not drop legacy item indexes:', error);
	}

	await Promise.all([Item.syncIndexes(), Category.syncIndexes()]);
}
