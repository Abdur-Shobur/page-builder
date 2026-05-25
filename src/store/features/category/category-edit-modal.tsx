'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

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

import { useUpdateCategoryMutation } from './category-api';
import { CategoryFormFields } from './category-form-fields';
import {
	categoryFormSchema,
	type CategoryFormValues,
} from './category-schema';
import type { iCategory } from './category-type';

interface CategoryEditModalProps {
	category: iCategory;
}

export function CategoryEditModal({ category }: CategoryEditModalProps) {
	const [open, setOpen] = useState(false);
	const [updateCategory, { isLoading }] = useUpdateCategoryMutation();

	const form = useForm<CategoryFormValues>({
		resolver: zodResolver(categoryFormSchema),
		defaultValues: {
			name: category.name ?? '',
			description: category.description ?? '',
			status: category.status ?? 'active',
			order: category.order ?? 0,
		},
	});

	useEffect(() => {
		form.reset({
			name: category.name ?? '',
			description: category.description ?? '',
			status: category.status ?? 'active',
			order: category.order ?? 0,
		});
	}, [category, form]);

	async function onSubmit(data: CategoryFormValues) {
		try {
			await updateCategory({ id: category.id, data }).unwrap();
			toast.success('Category updated successfully!');
			setOpen(false);
		} catch (err) {
			const message =
				(err as { data?: { message?: string } })?.data?.message ??
				'Failed to update category';
			toast.error(message);
		}
	}

	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogTrigger asChild>
				<Button size="sm" variant="outline">
					Edit Category
				</Button>
			</DialogTrigger>

			<DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-y-auto">
				<DialogHeader>
					<DialogTitle>Edit Category</DialogTitle>
					<DialogDescription>
						Update your category information.
					</DialogDescription>
				</DialogHeader>

				<form
					id="edit-category-form"
					onSubmit={form.handleSubmit(onSubmit)}
					className="space-y-6"
				>
					<CategoryFormFields control={form.control} formId="edit" />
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
						form="edit-category-form"
						disabled={isLoading}
					>
						{isLoading ? 'Updating...' : 'Update Category'}
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
