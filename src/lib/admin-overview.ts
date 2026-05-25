import { connectDB } from '@/lib/mongodb';
import { Category } from '@/models/Category';
import { Item } from '@/models/Item';
import { PageBuilder } from '@/models/PageBuilder';
import { User } from '@/models/User';

export type AdminOverviewStats = {
	users: {
		total: number;
		recent: { id: string; name: string; email: string; createdAt: string }[];
	};
	categories: number;
	items: {
		total: number;
		active: number;
		templates: number;
		sections: number;
		pages: number;
		inactive: number;
	};
	userPages: {
		total: number;
		recent: {
			id: string;
			name: string;
			blockCount: number;
			userName: string;
			updatedAt: string;
		}[];
	};
};

export async function getAdminOverviewStats(): Promise<AdminOverviewStats> {
	await connectDB();

	const [
		userTotal,
		recentUsers,
		categoryTotal,
		itemTotal,
		activeItems,
		templates,
		sections,
		pages,
		pageBuilderTotal,
		recentPageBuilders,
	] = await Promise.all([
		User.countDocuments({ role: 'user' }),
		User.find({ role: 'user' })
			.select('name email createdAt')
			.sort({ createdAt: -1 })
			.limit(5)
			.lean(),
		Category.countDocuments(),
		Item.countDocuments(),
		Item.countDocuments({ status: 'active' }),
		Item.countDocuments({ item_type: 'template' }),
		Item.countDocuments({ item_type: 'section' }),
		Item.countDocuments({ item_type: 'page' }),
		PageBuilder.countDocuments(),
		PageBuilder.find()
			.select('name blocks updatedAt user_id')
			.populate('user_id', 'name')
			.sort({ updatedAt: -1 })
			.limit(5)
			.lean(),
	]);

	return {
		users: {
			total: userTotal,
			recent: recentUsers.map((user) => ({
				id: user._id.toString(),
				name: user.name,
				email: user.email,
				createdAt: user.createdAt.toISOString(),
			})),
		},
		categories: categoryTotal,
		items: {
			total: itemTotal,
			active: activeItems,
			templates,
			sections,
			pages,
			inactive: itemTotal - activeItems,
		},
		userPages: {
			total: pageBuilderTotal,
			recent: recentPageBuilders.map((page) => {
				const owner = page.user_id as unknown as
					| { name?: string }
					| null
					| undefined;

				return {
					id: page._id.toString(),
					name: page.name,
					blockCount: page.blocks?.length ?? 0,
					userName: owner?.name ?? 'Unknown user',
					updatedAt: page.updatedAt.toISOString(),
				};
			}),
		},
	};
}
