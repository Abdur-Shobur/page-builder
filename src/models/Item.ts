import mongoose, { type Document, type Model, Schema } from 'mongoose';

export type ItemStatus = 'privet' | 'active' | 'inactive' | 'archived';
export type ItemType = 'template' | 'page' | 'section';

export interface IItemCode {
	path: string;
	value: string;
}

export interface IItem {
	name: string;
	description?: string;
	status: ItemStatus;
	order: number;
	code: IItemCode[];
	image: string;
	install_process: string;
	category_id: mongoose.Types.ObjectId;
	item_type: ItemType;
	live_url?: string;
}

export interface IItemDocument extends IItem, Document {
	_id: mongoose.Types.ObjectId;
	createdAt: Date;
	updatedAt: Date;
}

const codeSchema = new Schema<IItemCode>(
	{
		path: { type: String, required: true, trim: true },
		value: { type: String, required: true },
	},
	{ _id: false }
);

const itemSchema = new Schema<IItemDocument>(
	{
		name: { type: String, required: true, trim: true },
		description: { type: String, trim: true },
		status: {
			type: String,
			enum: ['privet', 'active', 'inactive', 'archived'],
			default: 'active',
		},
		order: { type: Number, default: 0, min: 0 },
		code: { type: [codeSchema], default: [] },
		image: { type: String, required: true, trim: true },
		install_process: { type: String, required: true, trim: true },
		category_id: {
			type: Schema.Types.ObjectId,
			ref: 'Category',
			required: true,
		},
		item_type: {
			type: String,
			enum: ['template', 'page', 'section'],
			default: 'section',
		},
		live_url: { type: String, trim: true, default: '' },
	},
	{ timestamps: true }
);

itemSchema.index({ name: 1 });

export const Item: Model<IItemDocument> =
	mongoose.models.Item ?? mongoose.model<IItemDocument>('Item', itemSchema);
