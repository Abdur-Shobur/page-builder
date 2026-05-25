import { apiSlice } from '@/store/features/api/apiSlice';
import { signIn, signOut } from 'next-auth/react';

export interface RegisterRequest {
	name: string;
	email: string;
	password: string;
	phone?: string;
	image?: string;
	address?: string;
	bio?: string;
}

export interface LoginRequest {
	email: string;
	password: string;
}

export type UserRole = 'user' | 'admin';

export interface AuthUser {
	id: string;
	name: string;
	email: string;
	phone?: string | null;
	role: UserRole;
}

export interface RegisterResponse {
	message: string;
	user: AuthUser;
}

export const authApi = apiSlice.injectEndpoints({
	endpoints: (builder) => ({
		register: builder.mutation<RegisterResponse, RegisterRequest>({
			query: (body) => ({
				url: '/api/auth/register',
				method: 'POST',
				body,
			}),
		}),
		login: builder.mutation<{ ok: boolean }, LoginRequest>({
			queryFn: async ({ email, password }) => {
				try {
					const result = await signIn('credentials', {
						email,
						password,
						redirect: false,
					});

					if (result?.error) {
						return {
							error: {
								status: 401,
								data: { message: 'Invalid email or password' },
							},
						};
					}

					return { data: { ok: true } };
				} catch {
					return {
						error: {
							status: 500,
							data: { message: 'Login failed. Please try again.' },
						},
					};
				}
			},
		}),
		logout: builder.mutation<{ ok: boolean }, void>({
			queryFn: async () => {
				await signOut({ redirect: false });
				return { data: { ok: true } };
			},
		}),
	}),
});

export const {
	useRegisterMutation,
	useLoginMutation,
	useLogoutMutation,
} = authApi;
