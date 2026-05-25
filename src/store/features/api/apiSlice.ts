import { env } from '@/lib';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const baseQuery = fetchBaseQuery({
	baseUrl: '',
});

export const apiSlice = createApi({
	reducerPath: 'api',
	baseQuery,
	endpoints: () => ({}),
	refetchOnReconnect: true,
	refetchOnMountOrArgChange: true,
	refetchOnFocus: env.production ? false : true,
	keepUnusedDataFor: 50000,
	tagTypes: ['Category', 'Item', 'PageBuilder', 'User'],
});
