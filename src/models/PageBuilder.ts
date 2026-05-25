import mongoose, { type Document, type Model, Schema } from 'mongoose';

import type { ItemType } from '@/store/features/item/item-type';

export interface IPageBuilderBlock {
	item_id: string;
	name: string;
	image: string;
	item_type: ItemType;
	categoryName?: string;
	order: number;
}

export interface IPageBuilder {
	user_id: mongoose.Types.ObjectId;
	name: string;
	blocks: IPageBuilderBlock[];
}

export interface IPageBuilderDocument extends IPageBuilder, Document {
	_id: mongoose.Types.ObjectId;
	createdAt: Date;
	updatedAt: Date;
}

const blockSchema = new Schema<IPageBuilderBlock>(
	{
		item_id: { type: String, required: true },
		name: { type: String, required: true, trim: true },
		image: { type: String, default: '' },
		item_type: {
			type: String,
			enum: ['template', 'page', 'section'],
			required: true,
		},
		categoryName: { type: String, trim: true },
		order: { type: Number, default: 0, min: 0 },
	},
	{ _id: false }
);

const pageBuilderSchema = new Schema<IPageBuilderDocument>(
	{
		user_id: {
			type: Schema.Types.ObjectId,
			ref: 'User',
			required: true,
			index: true,
		},
		name: { type: String, required: true, trim: true },
		blocks: { type: [blockSchema], default: [] },
	},
	{ timestamps: true }
);

pageBuilderSchema.index({ user_id: 1, updatedAt: -1 });

export const PageBuilder: Model<IPageBuilderDocument> =
	mongoose.models.PageBuilder ??
	mongoose.model<IPageBuilderDocument>('PageBuilder', pageBuilderSchema);
