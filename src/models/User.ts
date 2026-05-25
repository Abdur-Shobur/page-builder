import mongoose, { type Document, type Model, Schema } from 'mongoose';

export type UserRole = 'user' | 'admin';

export interface IUser {
	name: string;
	email: string;
	password: string;
	role: UserRole;
	phone?: string;
	image?: string;
	address?: string;
	bio?: string;
}

export interface IUserDocument extends IUser, Document {
	_id: mongoose.Types.ObjectId;
	createdAt: Date;
	updatedAt: Date;
}

const userSchema = new Schema<IUserDocument>(
	{
		name: { type: String, required: true, trim: true },
		email: {
			type: String,
			required: true,
			unique: true,
			lowercase: true,
			trim: true,
		},
		password: { type: String, required: true, select: false },
		role: {
			type: String,
			enum: ['user', 'admin'],
			default: 'user',
		},
		phone: { type: String, trim: true },
		image: { type: String, trim: true },
		address: { type: String, trim: true },
		bio: { type: String, trim: true },
	},
	{ timestamps: true }
);

export const User: Model<IUserDocument> =
	mongoose.models.User ?? mongoose.model<IUserDocument>('User', userSchema);
