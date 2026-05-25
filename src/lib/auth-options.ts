import { connectDB } from '@/lib/mongodb';
import { User } from '@/models/User';
import bcrypt from 'bcryptjs';
import type { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';

export const authOptions: NextAuthOptions = {
	providers: [
		CredentialsProvider({
			name: 'credentials',
			credentials: {
				email: { label: 'Email', type: 'email' },
				password: { label: 'Password', type: 'password' },
			},
			async authorize(credentials) {
				if (!credentials?.email || !credentials?.password) {
					throw new Error('Email and password are required');
				}

				await connectDB();

				const user = await User.findOne({
					email: credentials.email.toLowerCase().trim(),
				}).select('+password');

				if (!user) {
					throw new Error('Invalid email or password');
				}

				const isValid = await bcrypt.compare(
					credentials.password,
					user.password
				);

				if (!isValid) {
					throw new Error('Invalid email or password');
				}

				return {
					id: user._id.toString(),
					name: user.name,
					email: user.email,
					image: user.image ?? null,
					phone: user.phone ?? null,
					role: user.role === 'admin' ? 'admin' : 'user',
				};
			},
		}),
	],
	session: {
		strategy: 'jwt',
		maxAge: 30 * 24 * 60 * 60,
	},
	pages: {
		signIn: '/auth',
	},
	callbacks: {
		async jwt({ token, user }) {
			if (user) {
				token.id = user.id;
				token.phone = user.phone;
				token.role = user.role === 'admin' ? 'admin' : 'user';
			}
			return token;
		},
		async session({ session, token }) {
			if (session.user) {
				session.user.id = token.id as string;
				session.user.phone = (token.phone as string | null) ?? null;
				session.user.role =
					token.role === 'admin' ? 'admin' : 'user';
			}
			return session;
		},
	},
	secret: process.env.NEXTAUTH_SECRET,
};
