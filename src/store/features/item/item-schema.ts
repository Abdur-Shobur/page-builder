import * as z from 'zod';

export const itemCodeSchema = z.object({
	path: z.string().min(1, 'Path is required'),
	value: z.string().min(1, 'Code value is required'),
});

export const itemFormSchema = z.object({
	name: z
		.string()
		.min(3, 'Item name must be at least 3 characters.')
		.max(50, 'Item name must be at most 50 characters.'),
	status: z.enum(['privet', 'active', 'inactive', 'archived']),
	item_type: z.enum(['template', 'page', 'section']),
	description: z
		.string()
		.max(200, 'Description must be at most 200 characters.')
		.optional(),
	order: z.number().min(0),
	category_id: z.string().min(1, 'Category is required'),
	install_process: z.string().min(3, 'Install process is required'),
	code: z.array(itemCodeSchema).min(1, 'At least one code entry is required'),
	live_url: z.string().optional(),
	image: z.string().min(1, 'Image is required'),
});

export type ItemFormValues = z.infer<typeof itemFormSchema>;
export type ItemInput = ItemFormValues;

export const defaultItemFormValues: ItemFormValues = {
	name: '',
	status: 'active',
	item_type: 'section',
	description: '',
	order: 0,
	live_url: '',
	category_id: '',
	install_process: '',
	code: [{ path: '', value: '' }],
	image: '',
};
