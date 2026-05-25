'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

import { CategoryCreateModal } from './category-create-modal';
import { CategoryDeleteModal } from './category-delete';
import { CategoryEditModal } from './category-edit-modal';
import { useGetCategoriesQuery } from './category-api';

export default function CategoriesPage() {
	const { data: categories = [], isLoading, isError, refetch } =
		useGetCategoriesQuery();

	if (isLoading) {
		return (
			<div className="container mx-auto p-6">
				<div className="mb-6 flex items-center justify-between">
					<div className="space-y-2">
						<Skeleton className="h-9 w-48" />
						<Skeleton className="h-4 w-64" />
					</div>
					<Skeleton className="h-9 w-36" />
				</div>
				<div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
					{Array.from({ length: 6 }).map((_, i) => (
						<Skeleton key={i} className="h-48 w-full rounded-xl" />
					))}
				</div>
			</div>
		);
	}

	if (isError) {
		return (
			<div className="container mx-auto p-6">
				<Card>
					<CardContent className="flex flex-col items-center justify-center py-12 text-center">
						<h2 className="text-lg font-semibold">Failed to load categories</h2>
						<p className="mt-2 text-sm text-muted-foreground">
							Please check your connection and try again.
						</p>
						<Button className="mt-4" onClick={() => refetch()}>
							Retry
						</Button>
					</CardContent>
				</Card>
			</div>
		);
	}

	return (
		<div className="container mx-auto p-6">
			<div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
				<div>
					<h1 className="text-3xl font-bold tracking-tight">Categories</h1>
					<p className="text-muted-foreground">
						Manage your application categories.
					</p>
				</div>
				<CategoryCreateModal />
			</div>

			{categories.length === 0 ? (
				<Card>
					<CardContent className="flex flex-col items-center justify-center py-12 text-center">
						<h2 className="text-lg font-semibold">No categories found</h2>
						<p className="mt-2 text-sm text-muted-foreground">
							Create your first category to get started.
						</p>
						<div className="mt-4">
							<CategoryCreateModal />
						</div>
					</CardContent>
				</Card>
			) : (
				<div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
					{[...categories]
						.sort((a, b) => a.order - b.order)
						.map((category) => (
							<Card
								key={category.id}
								className="transition-shadow hover:shadow-md"
							>
								<CardContent className="p-5">
									<div className="flex items-start justify-between gap-3">
										<div className="space-y-1">
											<h2 className="text-lg font-semibold">{category.name}</h2>
											<div className="flex flex-wrap gap-2">
												<Badge
													variant={
														category.status === 'active'
															? 'default'
															: category.status === 'inactive'
																? 'secondary'
																: 'destructive'
													}
												>
													{category.status}
												</Badge>
											</div>
										</div>
										<div className="rounded-md border px-2 py-1 text-xs text-muted-foreground">
											Order: {category.order}
										</div>
									</div>

									<p className="mt-4 text-sm leading-relaxed text-muted-foreground">
										{category.description}
									</p>

									<div className="mt-6 flex items-center gap-2">
										<CategoryEditModal category={category} />
										<CategoryDeleteModal category={category} />
									</div>
								</CardContent>
							</Card>
						))}
				</div>
			)}
		</div>
	);
}
