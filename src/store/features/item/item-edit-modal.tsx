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

import { useUpdateItemMutation } from './item-api';
import { ItemFormFields } from './item-form-fields';
import {
	itemFormSchema,
	type ItemFormValues,
} from './item-schema';
import type { iItem } from './item-type';

function itemToFormValues(item: iItem): ItemFormValues {
	return {
		name: item.name,
		status: item.status,
		item_type: item.item_type,
		description: item.description ?? '',
		order: item.order,
		category_id: item.category_id,
		install_process: item.install_process,
		code: item.code?.length ? item.code : [{ path: '', value: '' }],
		live_url: item.live_url ?? '',
		image: item.image,
	};
}

interface ItemEditModalProps {
	item: iItem;
	lockItemType?: boolean;
}

export function ItemEditModal({ item, lockItemType }: ItemEditModalProps) {
	const [open, setOpen] = useState(false);
	const [updateItem, { isLoading }] = useUpdateItemMutation();

	const form = useForm<ItemFormValues>({
		resolver: zodResolver(itemFormSchema),
		defaultValues: itemToFormValues(item),
	});

	useEffect(() => {
		form.reset(itemToFormValues(item));
	}, [item, form]);

	async function onSubmit(data: ItemFormValues) {
		try {
			await updateItem({ id: item.id, data }).unwrap();
			toast.success('Item updated successfully!');
			setOpen(false);
		} catch (err) {
			const message =
				(err as { data?: { message?: string } })?.data?.message ??
				'Failed to update item';
			toast.error(message);
		}
	}

	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogTrigger asChild>
				<Button size="sm" variant="outline">
					Edit
				</Button>
			</DialogTrigger>

			<DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-y-auto">
				<DialogHeader>
					<DialogTitle>Edit Item</DialogTitle>
					<DialogDescription>Update item information.</DialogDescription>
				</DialogHeader>

				<form
					id="edit-item-form"
					onSubmit={form.handleSubmit(onSubmit)}
					className="space-y-6"
				>
					<ItemFormFields
						control={form.control}
						formId="edit"
						lockItemType={lockItemType}
						setValue={form.setValue}
					/>
				</form>

				<DialogFooter>
					<Button
						type="button"
						variant="outline"
						onClick={() => {
							form.reset(itemToFormValues(item));
							setOpen(false);
						}}
						disabled={isLoading}
					>
						Cancel
					</Button>
					<Button type="submit" form="edit-item-form" disabled={isLoading}>
						{isLoading ? 'Updating...' : 'Update Item'}
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
