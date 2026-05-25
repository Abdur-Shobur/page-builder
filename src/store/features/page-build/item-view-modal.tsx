'use client';

import { useState } from 'react';
import Image from 'next/image';
import { CheckIcon, PlusIcon } from 'lucide-react';
import { toast } from 'sonner';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from '@/components/ui/dialog';
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { useGetCategoriesQuery } from '@/store/features/category/category-api';
import { useGetItemPreviewsQuery } from '@/store/features/item/item-api';
import type { iItemPreview } from '@/store/features/item/item-preview-type';
import type { ItemType } from '@/store/features/item/item-type';

type TabValue = 'all' | ItemType;

type ItemViewModalProps = {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	canvasItemIds: string[];
	onAddItem: (item: iItemPreview) => void;
};

export function ItemViewModal({
	open,
	onOpenChange,
	canvasItemIds,
	onAddItem,
}: ItemViewModalProps) {
	const [tab, setTab] = useState<TabValue>('all');
	const [categoryId, setCategoryId] = useState('all');

	const itemType = tab === 'all' ? undefined : tab;

	const { data: categories = [] } = useGetCategoriesQuery();
	const { data: items = [], isLoading, isError, refetch } =
		useGetItemPreviewsQuery(
			{
				...(itemType && { type: itemType }),
				...(categoryId !== 'all' && { categoryId }),
			},
			{ skip: !open }
		);

	const handleTabChange = (value: string) => {
		setTab(value as TabValue);
		setCategoryId('all');
	};

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="flex max-h-[90vh] flex-col gap-0 overflow-hidden p-0 sm:max-w-4xl">
				<DialogHeader className="shrink-0 border-b px-6 py-4">
					<DialogTitle>Item library</DialogTitle>
					<DialogDescription>
						Choose from the site library (templates, sections, pages). Click to
						add a block to your personal page.
					</DialogDescription>
				</DialogHeader>

				<div className="flex shrink-0 flex-col gap-4 border-b px-6 py-4">
					<Tabs value={tab} onValueChange={handleTabChange}>
						<TabsList className="grid w-full grid-cols-4">
							<TabsTrigger value="all">All</TabsTrigger>
							<TabsTrigger value="template">Templates</TabsTrigger>
							<TabsTrigger value="page">Pages</TabsTrigger>
							<TabsTrigger value="section">Sections</TabsTrigger>
						</TabsList>
					</Tabs>

					<div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
						<label className="text-sm font-medium">Category</label>
						<Select value={categoryId} onValueChange={setCategoryId}>
							<SelectTrigger className="w-full sm:w-[260px]">
								<SelectValue placeholder="All categories" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="all">All categories</SelectItem>
								{categories.map((cat) => (
									<SelectItem key={cat.id} value={cat.id}>
										{cat.name}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</div>
				</div>

				<div className="min-h-0 flex-1 overflow-y-auto px-6 py-4">
					{isLoading ? (
						<div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
							{Array.from({ length: 6 }).map((_, i) => (
								<Skeleton key={i} className="aspect-[4/3] rounded-lg" />
							))}
						</div>
					) : isError ? (
						<div className="flex flex-col items-center gap-3 py-12 text-center">
							<p className="text-sm text-muted-foreground">
								Failed to load items.
							</p>
							<Button variant="outline" size="sm" onClick={() => refetch()}>
								Retry
							</Button>
						</div>
					) : items.length === 0 ? (
						<p className="py-12 text-center text-sm text-muted-foreground">
							No items found for this filter.
						</p>
					) : (
						<div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
							{items.map((item) => {
								const isOnCanvas = canvasItemIds.includes(item.id);
								return (
									<button
										key={item.id}
										type="button"
										disabled={isOnCanvas}
										onClick={() => {
											onAddItem(item);
											toast.success(`Added "${item.name}" to page`);
										}}
										className={cn(
											'group relative overflow-hidden rounded-lg border text-left transition-colors',
											'hover:border-primary hover:ring-2 hover:ring-primary/20',
											'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
											isOnCanvas && 'cursor-default opacity-60'
										)}
									>
										<div className="relative aspect-[4/3] w-full bg-muted">
											{item.image ? (
												<Image
													src={item.image}
													alt={item.name}
													fill
													className="object-cover"
													sizes="200px"
												/>
											) : (
												<div className="flex h-full items-center justify-center text-xs text-muted-foreground">
													No image
												</div>
											)}
											{isOnCanvas ? (
												<div className="absolute inset-0 flex items-center justify-center bg-background/70">
													<Badge className="gap-1">
														<CheckIcon className="size-3" />
														Added
													</Badge>
												</div>
											) : (
												<div className="absolute inset-0 flex items-center justify-center bg-background/60 opacity-0 transition-opacity group-hover:opacity-100">
													<PlusIcon className="size-8 text-primary" />
												</div>
											)}
										</div>
										<div className="space-y-0.5 p-2">
											<p className="truncate text-sm font-medium">{item.name}</p>
											<p className="truncate text-xs capitalize text-muted-foreground">
												{item.categoryName ?? item.item_type}
											</p>
										</div>
									</button>
								);
							})}
						</div>
					)}
				</div>
			</DialogContent>
		</Dialog>
	);
}
