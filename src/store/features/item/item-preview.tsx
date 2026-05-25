'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useGetItemQuery } from '@/store/features/item/item-api';
import { ItemDetailView } from '@/store/features/item/item-detail-view';
import { ItemEditModal } from '@/store/features/item/item-edit-modal';
import { ArrowLeftIcon } from 'lucide-react';

export default function ItemPreview() {
	const params = useParams();
	const id = typeof params.id === 'string' ? params.id : '';

	const { data: item, isLoading, isError, refetch } = useGetItemQuery(id, {
		skip: !id,
	});

	if (!id) {
		return (
			<p className="text-sm text-muted-foreground">Invalid item id.</p>
		);
	}

	if (isLoading) {
		return (
			<div className="space-y-6">
				<Skeleton className="h-8 w-64" />
				<Skeleton className="aspect-video w-full max-w-3xl rounded-xl" />
				<Skeleton className="h-96 w-full rounded-xl" />
			</div>
		);
	}

	if (isError || !item) {
		return (
			<Card>
				<CardContent className="flex flex-col items-center justify-center gap-4 py-12">
					<p className="text-muted-foreground">Item not found or failed to load.</p>
					<div className="flex gap-2">
						<Button variant="outline" asChild>
							<Link href="/dashboard/items">
								<ArrowLeftIcon className="size-4" />
								Back to items
							</Link>
						</Button>
						<Button onClick={() => refetch()}>Retry</Button>
					</div>
				</CardContent>
			</Card>
		);
	}

	const listHref =
		item.item_type === 'template'
			? '/dashboard/templates'
			: item.item_type === 'section'
				? '/dashboard/sections'
				: '/dashboard/pages';

	const listLabel =
		item.item_type === 'template'
			? 'Back to templates'
			: item.item_type === 'section'
				? 'Back to sections'
				: 'Back to pages';

	return (
		<ItemDetailView
			item={item}
			backHref={listHref}
			backLabel={listLabel}
			showStatus
			actions={<ItemEditModal item={item} />}
		/>
	);
}
