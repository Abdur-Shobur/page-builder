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

import { useDeleteItemMutation } from './item-api';
import type { iItem } from './item-type';

interface ItemDeleteDialogProps {
	item: iItem;
}

export function ItemDeleteModal({ item }: ItemDeleteDialogProps) {
	const [open, setOpen] = useState(false);
	const [deleteItem, { isLoading }] = useDeleteItemMutation();

	async function handleDelete() {
		try {
			await deleteItem(item.id).unwrap();
			toast.success('Item deleted successfully!');
			setOpen(false);
		} catch (err) {
			const message =
				(err as { data?: { message?: string } })?.data?.message ??
				'Failed to delete item';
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
					<DialogTitle>Delete Item</DialogTitle>
					<DialogDescription>
						Are you sure you want to delete{' '}
						<span className="font-semibold text-foreground">{item.name}</span>?
						This action cannot be undone.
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
						{isLoading ? 'Deleting...' : 'Delete Item'}
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
