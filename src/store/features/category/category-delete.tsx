'use client';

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
import { toast } from 'sonner';

import { useDeleteCategoryMutation } from './category-api';
import type { iCategory } from './category-type';

interface CategoryDeleteDialogProps {
	category: iCategory;
}

export function CategoryDeleteModal({ category }: CategoryDeleteDialogProps) {
	const [open, setOpen] = useState(false);
	const [deleteCategory, { isLoading }] = useDeleteCategoryMutation();

	async function handleDelete() {
		try {
			await deleteCategory(category.id).unwrap();
			toast.success('Category deleted successfully!');
			setOpen(false);
		} catch (err) {
			const message =
				(err as { data?: { message?: string } })?.data?.message ??
				'Failed to delete category';
			toast.error(message);
		}
	}

	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogTrigger asChild>
				<Button variant="destructive" size="sm">
					Delete
				</Button>
			</DialogTrigger>

			<DialogContent className="sm:max-w-md">
				<DialogHeader>
					<DialogTitle>Delete Category</DialogTitle>
					<DialogDescription>
						Are you sure you want to delete{' '}
						<span className="font-semibold text-foreground">
							{category.name}
						</span>
						? This action cannot be undone.
					</DialogDescription>
				</DialogHeader>

				<DialogFooter>
					<Button
						type="button"
						variant="outline"
						onClick={() => setOpen(false)}
						disabled={isLoading}
					>
						Cancel
					</Button>
					<Button
						variant="destructive"
						onClick={handleDelete}
						disabled={isLoading}
					>
						{isLoading ? 'Deleting...' : 'Delete Category'}
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
