'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRightIcon, Loader2Icon } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { getPublicItemHref } from '@/lib/item-type-routes';
import type { PublicItemsResult } from '@/lib/public-items';
import type { iItemPreview } from '@/store/features/item/item-preview-type';
import type { ItemType } from '@/store/features/item/item-type';

type ItemGalleryInfiniteProps = {
	id: string;
	title: string;
	description: string;
	itemType: ItemType;
	initialData: PublicItemsResult;
	viewAllHref?: string;
	embedded?: boolean;
	compactTop?: boolean;
};

export function ItemGalleryInfinite({
	id,
	title,
	description,
	itemType,
	initialData,
	viewAllHref,
	embedded = false,
	compactTop = false,
}: ItemGalleryInfiniteProps) {
	const [items, setItems] = useState<iItemPreview[]>(initialData.items);
	const [page, setPage] = useState(initialData.page);
	const [hasMore, setHasMore] = useState(initialData.hasMore);
	const [loading, setLoading] = useState(false);
	const sentinelRef = useRef<HTMLDivElement | null>(null);

	const loadMore = useCallback(async () => {
		if (loading || !hasMore) return;

		setLoading(true);
		try {
			const nextPage = page + 1;
			const res = await fetch(
				`/api/public/items?type=${itemType}&page=${nextPage}&limit=${initialData.limit}`
			);

			if (!res.ok) throw new Error('Failed to load');

			const data: PublicItemsResult = await res.json();
			setItems((prev) => [...prev, ...data.items]);
			setPage(data.page);
			setHasMore(data.hasMore);
		} catch {
			setHasMore(false);
		} finally {
			setLoading(false);
		}
	}, [hasMore, loading, page, itemType, initialData.limit]);

	useEffect(() => {
		const node = sentinelRef.current;
		if (!node || !hasMore) return;

		const observer = new IntersectionObserver(
			(entries) => {
				if (entries[0]?.isIntersecting) {
					loadMore();
				}
			},
			{ rootMargin: '200px' }
		);

		observer.observe(node);
		return () => observer.disconnect();
	}, [hasMore, loadMore]);

	return (
		<section
			id={embedded ? undefined : id}
			className={cn(
				'scroll-mt-20',
				embedded ? 'py-0' : compactTop ? 'py-8 sm:py-10' : 'py-16 sm:py-20'
			)}
		>
			<div className={cn(embedded ? '' : 'mx-auto max-w-6xl px-4 sm:px-6')}>
				<div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
					<div>
						<h2
							className={cn(
								'font-bold tracking-tight',
								embedded ? 'text-2xl' : 'text-3xl'
							)}
						>
							{title}
						</h2>
						<p className="mt-2 max-w-2xl text-muted-foreground">{description}</p>
					</div>
					<div className="flex flex-col items-end gap-2">
						<p className="text-sm text-muted-foreground">
							Showing {items.length} of {initialData.total}
						</p>
						{viewAllHref && (
							<Button variant="link" className="h-auto p-0" asChild>
								<Link href={viewAllHref}>
									View all
									<ArrowRightIcon className="size-4" />
								</Link>
							</Button>
						)}
					</div>
				</div>

				{items.length === 0 ? (
					<Card className="border-dashed">
						<CardContent className="py-12 text-center text-muted-foreground">
							No {itemType}s published yet. Check back soon.
						</CardContent>
					</Card>
				) : (
					<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
						{items.map((item) => (
							<Link
								key={item.id}
								href={getPublicItemHref(item.item_type, item.id)}
								className="block"
							>
								<Card className="group h-full overflow-hidden transition-shadow hover:shadow-md">
									<div className="relative aspect-[4/3] bg-muted">
										{item.image ? (
											<Image
												src={item.image}
												alt={item.name}
												fill
												className="object-cover transition-transform group-hover:scale-[1.02]"
												sizes="(max-width: 640px) 100vw, 25vw"
											/>
										) : (
											<div className="flex h-full items-center justify-center text-xs text-muted-foreground">
												No preview
											</div>
										)}
									</div>
									<CardContent className="space-y-2 p-4">
										<div className="flex items-start justify-between gap-2">
											<p className="line-clamp-1 font-medium">{item.name}</p>
											<Badge variant="outline" className="shrink-0 capitalize">
												{item.item_type}
											</Badge>
										</div>
										{item.categoryName && (
											<p className="line-clamp-1 text-xs text-muted-foreground">
												{item.categoryName}
											</p>
										)}
									</CardContent>
								</Card>
							</Link>
						))}
					</div>
				)}

				<div ref={sentinelRef} className="mt-8 flex justify-center py-4">
					{loading && (
						<Loader2Icon className="size-6 animate-spin text-muted-foreground" />
					)}
					{!hasMore && items.length > 0 && (
						<p className="text-sm text-muted-foreground">You&apos;ve seen it all</p>
					)}
				</div>

				{!embedded && (
					<div className="mt-6 text-center">
						<Button variant="outline" asChild>
							<Link href="/dashboard/create">Build with {itemType}s</Link>
						</Button>
					</div>
				)}
			</div>
		</section>
	);
}
