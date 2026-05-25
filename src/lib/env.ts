export const env = {
	production: process.env.NODE_ENV === 'production',
	development: process.env.NODE_ENV === 'development',
	baseUrl: process.env.NEXT_PUBLIC_BASE_URL,
};
