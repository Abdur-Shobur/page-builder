import { apiSlice } from '@/store/features/api/apiSlice';
import type { PageBuilderResponse } from '@/lib/page-builder-mapper';
import type { iItemPreview } from '@/store/features/item/item-preview-type';

export type PageBuilderInput = {
	name: string;
	blocks: iItemPreview[];
};

export const pageBuilderApi = apiSlice.injectEndpoints({
	endpoints: (builder) => ({
		getPageBuilders: builder.query<PageBuilderResponse[], void>({
			query: () => '/api/page-builders',
			providesTags: (result) =>
				result
					? [
							...result.map(({ id }) => ({
								type: 'PageBuilder' as const,
								id,
							})),
							{ type: 'PageBuilder', id: 'LIST' },
						]
					: [{ type: 'PageBuilder', id: 'LIST' }],
		}),
		getPageBuilder: builder.query<PageBuilderResponse, string>({
			query: (id) => `/api/page-builders/${id}`,
			providesTags: (_result, _error, id) => [{ type: 'PageBuilder', id }],
		}),
		createPageBuilder: builder.mutation<PageBuilderResponse, PageBuilderInput>({
			query: (body) => ({
				url: '/api/page-builders',
				method: 'POST',
				body,
			}),
			invalidatesTags: [{ type: 'PageBuilder', id: 'LIST' }],
		}),
		updatePageBuilder: builder.mutation<
			PageBuilderResponse,
			{ id: string; data: Partial<PageBuilderInput> }
		>({
			query: ({ id, data }) => ({
				url: `/api/page-builders/${id}`,
				method: 'PATCH',
				body: data,
			}),
			invalidatesTags: (_result, _error, { id }) => [
				{ type: 'PageBuilder', id },
				{ type: 'PageBuilder', id: 'LIST' },
			],
		}),
		deletePageBuilder: builder.mutation<{ message: string }, string>({
			query: (id) => ({
				url: `/api/page-builders/${id}`,
				method: 'DELETE',
			}),
			invalidatesTags: (_result, _error, id) => [
				{ type: 'PageBuilder', id },
				{ type: 'PageBuilder', id: 'LIST' },
			],
		}),
	}),
});

export const {
	useGetPageBuildersQuery,
	useGetPageBuilderQuery,
	useCreatePageBuilderMutation,
	useUpdatePageBuilderMutation,
	useDeletePageBuilderMutation,
} = pageBuilderApi;
