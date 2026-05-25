import { apiSlice } from '@/store/features/api/apiSlice';
import type { ItemInput } from '@/store/features/item/item-schema';
import type { iItemPreview } from '@/store/features/item/item-preview-type';
import type { iItem, ItemType } from '@/store/features/item/item-type';

export type ItemPreviewQuery = {
	type?: ItemType;
	categoryId?: string;
};

export const itemApi = apiSlice.injectEndpoints({
	endpoints: (builder) => ({
		getItems: builder.query<iItem[], ItemType | void>({
			query: (type) => ({
				url: '/api/items',
				...(type ? { params: { type } } : {}),
			}),
			providesTags: (result) =>
				result
					? [
							...result.map(({ id }) => ({ type: 'Item' as const, id })),
							{ type: 'Item', id: 'LIST' },
						]
					: [{ type: 'Item', id: 'LIST' }],
		}),
		getItemPreviews: builder.query<iItemPreview[], ItemPreviewQuery | void>({
			query: (arg) => ({
				url: '/api/items/preview',
				params: {
					...(arg?.type && { type: arg.type }),
					...(arg?.categoryId &&
						arg.categoryId !== 'all' && { categoryId: arg.categoryId }),
				},
			}),
			providesTags: [{ type: 'Item', id: 'PREVIEW_LIST' }],
		}),
		getItem: builder.query<iItem, string>({
			query: (id) => `/api/items/${id}`,
			providesTags: (_result, _error, id) => [{ type: 'Item', id }],
		}),
		uploadImage: builder.mutation<{ url: string; filename: string }, FormData>({
			query: (formData) => ({
				url: '/api/upload',
				method: 'POST',
				body: formData,
			}),
		}),
		createItem: builder.mutation<iItem, ItemInput>({
			query: (body) => ({
				url: '/api/items',
				method: 'POST',
				body,
			}),
			invalidatesTags: [
				{ type: 'Item', id: 'LIST' },
				{ type: 'Item', id: 'PREVIEW_LIST' },
			],
		}),
		updateItem: builder.mutation<iItem, { id: string; data: ItemInput }>({
			query: ({ id, data }) => ({
				url: `/api/items/${id}`,
				method: 'PATCH',
				body: data,
			}),
			invalidatesTags: (_result, _error, { id }) => [
				{ type: 'Item', id },
				{ type: 'Item', id: 'LIST' },
				{ type: 'Item', id: 'PREVIEW_LIST' },
			],
		}),
		deleteItem: builder.mutation<{ message: string }, string>({
			query: (id) => ({
				url: `/api/items/${id}`,
				method: 'DELETE',
			}),
			invalidatesTags: (_result, _error, id) => [
				{ type: 'Item', id },
				{ type: 'Item', id: 'LIST' },
				{ type: 'Item', id: 'PREVIEW_LIST' },
			],
		}),
	}),
});

export const {
	useGetItemsQuery,
	useGetItemPreviewsQuery,
	useGetItemQuery,
	useUploadImageMutation,
	useCreateItemMutation,
	useUpdateItemMutation,
	useDeleteItemMutation,
} = itemApi;
