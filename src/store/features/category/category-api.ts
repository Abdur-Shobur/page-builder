import type { CategoryInput } from '@/store/features/category/category-schema';
import type { iCategory } from '@/store/features/category/category-type';
import { apiSlice } from '@/store/features/api/apiSlice';

export const categoryApi = apiSlice.injectEndpoints({
	endpoints: (builder) => ({
		getCategories: builder.query<iCategory[], void>({
			query: () => '/api/categories',
			providesTags: (result) =>
				result
					? [
							...result.map(({ id }) => ({ type: 'Category' as const, id })),
							{ type: 'Category', id: 'LIST' },
						]
					: [{ type: 'Category', id: 'LIST' }],
		}),
		createCategory: builder.mutation<iCategory, CategoryInput>({
			query: (body) => ({
				url: '/api/categories',
				method: 'POST',
				body,
			}),
			invalidatesTags: [{ type: 'Category', id: 'LIST' }],
		}),
		updateCategory: builder.mutation<
			iCategory,
			{ id: string; data: CategoryInput }
		>({
			query: ({ id, data }) => ({
				url: `/api/categories/${id}`,
				method: 'PATCH',
				body: data,
			}),
			invalidatesTags: (_result, _error, { id }) => [
				{ type: 'Category', id },
				{ type: 'Category', id: 'LIST' },
			],
		}),
		deleteCategory: builder.mutation<{ message: string }, string>({
			query: (id) => ({
				url: `/api/categories/${id}`,
				method: 'DELETE',
			}),
			invalidatesTags: (_result, _error, id) => [
				{ type: 'Category', id },
				{ type: 'Category', id: 'LIST' },
			],
		}),
	}),
});

export const {
	useGetCategoriesQuery,
	useCreateCategoryMutation,
	useUpdateCategoryMutation,
	useDeleteCategoryMutation,
} = categoryApi;
