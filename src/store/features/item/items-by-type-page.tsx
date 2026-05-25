'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { useGetCategoriesQuery } from '@/store/features/category/category-api';
import { useGetItemsQuery } from '@/store/features/item/item-api';
import { ItemCreateModal } from '@/store/features/item/item-create-modal';
import { ItemDeleteModal } from '@/store/features/item/item-delete';
import { ItemEditModal } from '@/store/features/item/item-edit-modal';
import type { ItemType } from '@/store/features/item/item-type';
import { SearchIcon, XIcon } from 'lucide-react';

const PAGE_META: Record<
	ItemType,
	{ title: string; description: string; createLabel: string }
> = {
	template: {
		title: 'Templates',
		description: 'Browse and manage template items for your page builder.',
		createLabel: 'Create Template',
	},
	page: {
		title: 'Pages',
		description: 'Browse and manage full page layouts and compositions.',
		createLabel: 'Create Page',
	},
	section: {
		title: 'Sections',
		description: 'Browse and manage reusable section blocks.',
		createLabel: 'Create Section',
	},
};

function statusVariant(status: string) {
	switch (status) {
		case 'active':
			return 'default' as const;
		case 'inactive':
			return 'secondary' as const;
		case 'archived':
			return 'destructive' as const;
		default:
			return 'outline' as const;
	}
}

type ItemsByTypePageProps = {
	itemType?: ItemType;
};

export default function ItemsByTypePage({ itemType }: ItemsByTypePageProps) {
	const meta = itemType ? PAGE_META[itemType] : null;

	const [search, setSearch] = useState('');
	const [categoryFilter, setCategoryFilter] = useState<string>('all');
	const [statusFilter, setStatusFilter] = useState<string>('all');

	const { data: categories = [] } = useGetCategoriesQuery();
	const { data: items = [], isLoading, isError, refetch } = useGetItemsQuery(
		itemType
	);

	const filteredItems = useMemo(() => {
		const q = search.trim().toLowerCase();

		return [...items]
			.filter((item) => {
				if (categoryFilter !== 'all' && item.category_id !== categoryFilter) {
					return false;
				}
				if (statusFilter !== 'all' && item.status !== statusFilter) {
					return false;
				}
				if (!q) return true;

				return (
					item.name.toLowerCase().includes(q) ||
					item.description?.toLowerCase().includes(q) ||
					item.categoryName?.toLowerCase().includes(q) ||
					item.install_process.toLowerCase().includes(q)
				);
			})
			.sort((a, b) => a.order - b.order);
	}, [items, search, categoryFilter, statusFilter]);

	const hasFilters =
		search.trim() !== '' || categoryFilter !== 'all' || statusFilter !== 'all';

	const clearFilters = () => {
		setSearch('');
		setCategoryFilter('all');
		setStatusFilter('all');
	};

	if (isLoading) {
		return (
			<div className="space-y-6">
				<Skeleton className="h-9 w-48" />
				<Skeleton className="h-10 w-full max-w-xl" />
				<div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
					{Array.from({ length: 6 }).map((_, i) => (
						<Skeleton key={i} className="h-80 w-full rounded-xl" />
					))}
				</div>
			</div>
		);
	}

	if (isError) {
		return (
			<Card>
				<CardContent className="flex flex-col items-center justify-center py-12 text-center">
					<h2 className="text-lg font-semibold">Failed to load items</h2>
					<Button className="mt-4" onClick={() => refetch()}>
						Retry
					</Button>
				</CardContent>
			</Card>
		);
	}

	return (
		<div className="space-y-6">
			<div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
				<div>
					<h1 className="text-3xl font-bold tracking-tight">
						{meta?.title ?? 'Items'}
					</h1>
					<p className="text-muted-foreground">
						{meta?.description ?? 'Manage all page builder items.'}
					</p>
				</div>
				<ItemCreateModal
					defaultItemType={itemType}
					lockItemType={!!itemType}
					triggerLabel={meta?.createLabel ?? 'Create Item'}
					dialogTitle={meta?.createLabel ?? 'Create Item'}
				/>
			</div>

			<div className="flex flex-col gap-3 lg:flex-row lg:items-center">
				<div className="relative flex-1">
					<SearchIcon className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
					<Input
						value={search}
						onChange={(e) => setSearch(e.target.value)}
						placeholder="Search by name, description, category..."
						className="pl-9"
					/>
				</div>
				<Select value={categoryFilter} onValueChange={setCategoryFilter}>
					<SelectTrigger className="w-full lg:w-[200px]">
						<SelectValue placeholder="Category" />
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
				<Select value={statusFilter} onValueChange={setStatusFilter}>
					<SelectTrigger className="w-full lg:w-[160px]">
						<SelectValue placeholder="Status" />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value="all">All statuses</SelectItem>
						<SelectItem value="active">Active</SelectItem>
						<SelectItem value="inactive">Inactive</SelectItem>
						<SelectItem value="archived">Archived</SelectItem>
						<SelectItem value="privet">Private</SelectItem>
					</SelectContent>
				</Select>
				{hasFilters && (
					<Button variant="ghost" size="sm" onClick={clearFilters}>
						<XIcon className="size-4" />
						Clear
					</Button>
				)}
			</div>

			{items.length === 0 ? (
				<Card className="border-dashed">
					<CardContent className="flex flex-col items-center justify-center py-16 text-center">
						<h3 className="text-lg font-semibold">
							No {itemType ? `${itemType}s` : 'items'} yet
						</h3>
						<p className="mt-2 text-sm text-muted-foreground">
							Create your first {itemType ?? 'item'} to get started.
						</p>
						<div className="mt-6">
							<ItemCreateModal
								defaultItemType={itemType}
								lockItemType={!!itemType}
								triggerLabel={meta?.createLabel ?? 'Create Item'}
								dialogTitle={meta?.createLabel ?? 'Create Item'}
							/>
						</div>
					</CardContent>
				</Card>
			) : filteredItems.length === 0 ? (
				<Card className="border-dashed">
					<CardContent className="flex flex-col items-center justify-center py-12 text-center">
						<p className="text-muted-foreground">No results match your search.</p>
						<Button variant="link" className="mt-2" onClick={clearFilters}>
							Clear filters
						</Button>
					</CardContent>
				</Card>
			) : (
				<>
					<p className="text-sm text-muted-foreground">
						Showing {filteredItems.length} of {items.length}{' '}
						{itemType ?? 'item'}
						{items.length !== 1 ? 's' : ''}
					</p>
					<div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
						{filteredItems.map((item) => (
							<Card key={item.id} className="overflow-hidden">
								<div className="relative h-52 w-full bg-muted">
									{item.image ? (
										<Image
											src={item.image}
											alt={item.name}
											fill
											className="object-cover"
											sizes="(max-width: 768px) 100vw, 33vw"
										/>
									) : (
										<div className="flex h-full items-center justify-center text-sm text-muted-foreground">
											No image
										</div>
									)}
								</div>

								<CardHeader>
									<div className="flex items-start justify-between gap-3">
										<div>
											<CardTitle className="line-clamp-1">{item.name}</CardTitle>
											<CardDescription className="mt-1">
												{item.categoryName ?? 'Uncategorized'}
											</CardDescription>
										</div>
										<Badge variant={statusVariant(item.status)}>
											{item.status === 'privet' ? 'private' : item.status}
										</Badge>
									</div>
								</CardHeader>

								<CardContent className="space-y-3">
									{item.description && (
										<p className="line-clamp-2 text-sm text-muted-foreground">
											{item.description}
										</p>
									)}
									<div className="flex flex-wrap gap-2">
										{!itemType && (
											<Badge variant="outline">{item.item_type}</Badge>
										)}
										<Badge variant="outline">Order: {item.order}</Badge>
										{item.code.length > 0 && (
											<Badge variant="outline">
												{item.code.length} file
												{item.code.length !== 1 ? 's' : ''}
											</Badge>
										)}
									</div>
									{item.live_url && (
										<Link
											href={item.live_url}
											target="_blank"
											rel="noopener noreferrer"
											className="text-sm text-primary underline-offset-4 hover:underline"
										>
											View live
										</Link>
									)}
								</CardContent>

								<CardFooter className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
									<Button variant="secondary" size="sm" asChild>
										<Link href={`/dashboard/items/${item.id}`}>View</Link>
									</Button>
									<div className="flex gap-2">
										<ItemEditModal item={item} lockItemType={!!itemType} />
										<ItemDeleteModal item={item} />
									</div>
								</CardFooter>
							</Card>
						))}
					</div>
				</>
			)}
		</div>
	);
}
