import { connectDB } from '@/lib/mongodb';
import { User } from '@/models/User';
import bcrypt from 'bcryptjs';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
	try {
		const body = await request.json();
		const { name, email, password, phone, image, address, bio, role: _role } =
			body;

		// Only the project owner is admin (via seed:admin). Registrations are always users.
		if (_role === 'admin') {
			return NextResponse.json(
				{ message: 'Invalid registration request' },
				{ status: 400 }
			);
		}

		if (!name?.trim() || !email?.trim() || !password) {
			return NextResponse.json(
				{ message: 'Name, email, and password are required' },
				{ status: 400 }
			);
		}

		if (password.length < 6) {
			return NextResponse.json(
				{ message: 'Password must be at least 6 characters' },
				{ status: 400 }
			);
		}

		await connectDB();

		const normalizedEmail = email.toLowerCase().trim();
		const existingUser = await User.findOne({ email: normalizedEmail });

		if (existingUser) {
			return NextResponse.json(
				{ message: 'An account with this email already exists' },
				{ status: 409 }
			);
		}

		const hashedPassword = await bcrypt.hash(password, 12);

		const user = await User.create({
			name: name.trim(),
			email: normalizedEmail,
			password: hashedPassword,
			role: 'user',
			...(phone?.trim() && { phone: phone.trim() }),
			...(image?.trim() && { image: image.trim() }),
			...(address?.trim() && { address: address.trim() }),
			...(bio?.trim() && { bio: bio.trim() }),
		});

		return NextResponse.json(
			{
				message: 'Account created successfully',
				user: {
					id: user._id.toString(),
					name: user.name,
					email: user.email,
					phone: user.phone ?? null,
					role: user.role,
				},
			},
			{ status: 201 }
		);
	} catch (error) {
		console.error('Register error:', error);
		return NextResponse.json(
			{ message: 'Something went wrong. Please try again.' },
			{ status: 500 }
		);
	}
}
