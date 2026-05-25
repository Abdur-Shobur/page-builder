import { apiSlice } from '@/store/features/api/apiSlice';

export type AdminUser = {
	id: string;
	name: string;
	email: string;
	role: 'user' | 'admin';
	phone: string | null;
	createdAt: string;
};

export const usersApi = apiSlice.injectEndpoints({
	endpoints: (builder) => ({
		getUsers: builder.query<AdminUser[], void>({
			query: () => '/api/users',
			providesTags: [{ type: 'User', id: 'LIST' }],
		}),
	}),
});

export const { useGetUsersQuery } = usersApi;
