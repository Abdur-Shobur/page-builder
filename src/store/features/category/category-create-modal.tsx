'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import { useState } from 'react';

import { Button } from '@/components/ui/button';
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from '@/components/ui/dialog';

import { useCreateCategoryMutation } from './category-api';
import { CategoryFormFields } from './category-form-fields';
import {
	categoryFormSchema,
	type CategoryFormValues,
} from './category-schema';

export function CategoryCreateModal() {
	const [open, setOpen] = useState(false);
	const [createCategory, { isLoading }] = useCreateCategoryMutation();

	const form = useForm<CategoryFormValues>({
		resolver: zodResolver(categoryFormSchema),
		defaultValues: {
			name: '',
			description: '',
			status: 'active',
			order: 0,
		},
	});

	async function onSubmit(data: CategoryFormValues) {
		try {
			await createCategory(data).unwrap();
			toast.success('Category created successfully!');
			form.reset();
			setOpen(false);
		} catch (err) {
			const message =
				(err as { data?: { message?: string } })?.data?.message ??
				'Failed to create category';
			toast.error(message);
		}
	}

	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogTrigger asChild>
				<Button>Create Category</Button>
			</DialogTrigger>

			<DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-y-auto">
				<DialogHeader>
					<DialogTitle>Create Category</DialogTitle>
					<DialogDescription>
						Add a new category for your application.
					</DialogDescription>
				</DialogHeader>

				<form
					id="create-category-form"
					onSubmit={form.handleSubmit(onSubmit)}
					className="space-y-6"
				>
					<CategoryFormFields control={form.control} formId="create" />
				</form>

				<DialogFooter>
					<Button
						type="button"
						variant="outline"
						onClick={() => {
							form.reset();
							setOpen(false);
						}}
						disabled={isLoading}
					>
						Cancel
					</Button>
					<Button
						type="submit"
						form="create-category-form"
						disabled={isLoading}
					>
						{isLoading ? 'Creating...' : 'Create Category'}
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
