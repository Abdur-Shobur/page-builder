import mongoose, { type Document, type Model, Schema } from 'mongoose';

export type CategoryStatus = 'active' | 'inactive' | 'archived';

export interface ICategory {
	name: string;
	description?: string;
	status: CategoryStatus;
	order: number;
}

export interface ICategoryDocument extends ICategory, Document {
	_id: mongoose.Types.ObjectId;
	createdAt: Date;
	updatedAt: Date;
}

const categorySchema = new Schema<ICategoryDocument>(
	{
		name: { type: String, required: true, trim: true },
		description: { type: String, trim: true },
		status: {
			type: String,
			enum: ['active', 'inactive', 'archived'],
			default: 'active',
		},
		order: { type: Number, default: 0, min: 0 },
	},
	{ timestamps: true }
);

categorySchema.index({ name: 1 }, { unique: true });

export const Category: Model<ICategoryDocument> =
	mongoose.models.Category ??
	mongoose.model<ICategoryDocument>('Category', categorySchema);
