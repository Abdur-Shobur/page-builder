'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import { useEffect, useState } from 'react';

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

import { useCreateItemMutation } from './item-api';
import { ItemFormFields } from './item-form-fields';
import {
	defaultItemFormValues,
	itemFormSchema,
	type ItemFormValues,
} from './item-schema';
import type { ItemType } from './item-type';

function getDefaultValues(itemType?: ItemType): ItemFormValues {
	return {
		...defaultItemFormValues,
		...(itemType && { item_type: itemType }),
	};
}

export function ItemCreateModal({
	defaultItemType,
	lockItemType,
	triggerLabel = 'Create Item',
	dialogTitle = 'Create Item',
}: {
	defaultItemType?: ItemType;
	lockItemType?: boolean;
	triggerLabel?: string;
	dialogTitle?: string;
}) {
	const [open, setOpen] = useState(false);
	const [createItem, { isLoading }] = useCreateItemMutation();
	const defaults = getDefaultValues(defaultItemType);

	const form = useForm<ItemFormValues>({
		resolver: zodResolver(itemFormSchema),
		defaultValues: defaults,
	});

	useEffect(() => {
		if (open) {
			form.reset(getDefaultValues(defaultItemType));
		}
	}, [open, defaultItemType, form]);

	async function onSubmit(data: ItemFormValues) {
		try {
			const payload = lockItemType && defaultItemType
				? { ...data, item_type: defaultItemType }
				: data;
			await createItem(payload).unwrap();
			toast.success('Item created successfully!');
			form.reset(getDefaultValues(defaultItemType));
			setOpen(false);
		} catch (err) {
			const message =
				(err as { data?: { message?: string } })?.data?.message ??
				'Failed to create item';
			toast.error(message);
		}
	}

	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogTrigger asChild>
				<Button>{triggerLabel}</Button>
			</DialogTrigger>

			<DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-y-auto">
				<DialogHeader>
					<DialogTitle>{dialogTitle}</DialogTitle>
					<DialogDescription>
						Add a new item with image, category, and code files.
					</DialogDescription>
				</DialogHeader>

				<form
					id="create-item-form"
					onSubmit={form.handleSubmit(onSubmit)}
					className="space-y-6"
				>
					<ItemFormFields
						control={form.control}
						formId="create"
						lockItemType={lockItemType}
						setValue={form.setValue}
					/>
				</form>

				<DialogFooter>
					<Button
						type="button"
						variant="outline"
						onClick={() => {
							form.reset(getDefaultValues(defaultItemType));
							setOpen(false);
						}}
						disabled={isLoading}
					>
						Cancel
					</Button>
					<Button
						type="submit"
						form="create-item-form"
						disabled={isLoading}
					>
						{isLoading ? 'Creating...' : dialogTitle}
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
