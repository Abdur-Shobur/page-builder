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
import { iCrud } from './crud-type';

interface CrudDeleteDialogProps {
	item: iCrud;
}

export function CrudDeleteModal({ item }: CrudDeleteDialogProps) {
	const [open, setOpen] = useState(false);
	const loading = false;
	async function handleDelete() {
		toast.success('Crud deleted successfully!');
		setOpen(false);
	}

	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogTrigger asChild>
				<Button variant="destructive">Delete</Button>
			</DialogTrigger>

			<DialogContent className="sm:max-w-md">
				<DialogHeader>
					<DialogTitle>Delete Crud</DialogTitle>

					<DialogDescription>
						Are you sure you want to delete{' '}
						<span className="font-semibold text-foreground">{item.name}</span>
						?
						<br />
						This action cannot be undone.
					</DialogDescription>
				</DialogHeader>

				<DialogFooter>
					<Button
						type="button"
						variant="outline"
						onClick={() => setOpen(false)}
						disabled={loading}
					>
						Cancel
					</Button>

					<Button
						variant="destructive"
						onClick={handleDelete}
						disabled={loading}
					>
						{loading ? 'Deleting...' : 'Delete Crud'}
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
