import { requireAdmin } from '@/lib/auth-roles';
import { connectDB } from '@/lib/mongodb';
import { User } from '@/models/User';
import { NextResponse } from 'next/server';

export async function GET() {
	try {
		const auth = await requireAdmin();
		if ('error' in auth) return auth.error;

		await connectDB();

		const users = await User.find()
			.select('name email role phone createdAt')
			.sort({ createdAt: -1 })
			.lean();

		return NextResponse.json(
			users.map((user) => ({
				id: user._id.toString(),
				name: user.name,
				email: user.email,
				role: user.role === 'admin' ? 'admin' : 'user',
				phone: user.phone ?? null,
				createdAt: user.createdAt,
			}))
		);
	} catch (error) {
		console.error('GET users error:', error);
		return NextResponse.json(
			{ message: 'Failed to fetch users' },
			{ status: 500 }
		);
	}
}
