import * as z from 'zod';

export const categoryFormSchema = z.object({
	name: z
		.string()
		.min(3, 'Category name must be at least 3 characters.')
		.max(30, 'Category name must be at most 30 characters.'),
	description: z
		.string()
		.max(100, 'Description must be at most 100 characters.'),
	status: z.enum(['active', 'inactive', 'archived']),
	order: z.number().min(0, 'Order must be greater than or equal to 0'),
});

export type CategoryFormValues = z.infer<typeof categoryFormSchema>;

export type CategoryInput = CategoryFormValues;
