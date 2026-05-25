'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LayoutTemplateIcon, Loader2Icon, PlusIcon, Trash2Icon } from 'lucide-react';
import { toast } from 'sonner';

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
import { Skeleton } from '@/components/ui/skeleton';
import {
	useDeletePageBuilderMutation,
	useGetPageBuildersQuery,
} from '@/store/features/page-build/page-builder-api';

export function MyPagesPage() {
	const router = useRouter();
	const { data: pages = [], isLoading, isError, refetch } = useGetPageBuildersQuery();
	const [deletePage, { isLoading: isDeleting }] = useDeletePageBuilderMutation();

	async function handleDelete(id: string, name: string) {
		if (!window.confirm(`Delete "${name}"?`)) return;

		try {
			await deletePage(id).unwrap();
			toast.success('Page deleted');
		} catch {
			toast.error('Failed to delete page');
		}
	}

	return (
		<div className="flex flex-col gap-6 px-4 py-6 lg:px-6">
			<div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
				<div>
					<h1 className="text-2xl font-bold tracking-tight">My Pages</h1>
					<p className="text-sm text-muted-foreground">
						Your personal pages — built from the site library, not the admin
						panel.
					</p>
				</div>
				<Button onClick={() => router.push('/dashboard/create')}>
					<PlusIcon className="size-4" />
					New page
				</Button>
			</div>

			{isLoading ? (
				<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{Array.from({ length: 3 }).map((_, i) => (
						<Skeleton key={i} className="h-40 rounded-xl" />
					))}
				</div>
			) : isError ? (
				<Card className="border-dashed">
					<CardContent className="flex flex-col items-center gap-3 py-12">
						<p className="text-sm text-muted-foreground">Failed to load your pages.</p>
						<Button variant="outline" size="sm" onClick={() => refetch()}>
							Retry
						</Button>
					</CardContent>
				</Card>
			) : pages.length === 0 ? (
				<Card className="border-dashed">
					<CardContent className="flex flex-col items-center gap-4 py-12 text-center">
						<LayoutTemplateIcon className="size-10 text-muted-foreground" />
						<div>
							<p className="font-medium">No saved pages yet</p>
							<p className="mt-1 text-sm text-muted-foreground">
								Create your first page in the builder.
							</p>
						</div>
						<Button asChild>
							<Link href="/dashboard/create">Open page builder</Link>
						</Button>
					</CardContent>
				</Card>
			) : (
				<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{pages.map((page) => (
						<Card key={page.id}>
							<CardHeader>
								<CardTitle className="line-clamp-1 text-lg">{page.name}</CardTitle>
								<CardDescription>
									{page.blocks.length} block
									{page.blocks.length !== 1 ? 's' : ''}
								</CardDescription>
							</CardHeader>
							<CardContent>
								<Badge variant="outline">
									Updated {new Date(page.updatedAt).toLocaleDateString()}
								</Badge>
							</CardContent>
							<CardFooter className="flex gap-2">
								<Button size="sm" asChild>
									<Link href={`/dashboard/create/${page.id}`}>Edit</Link>
								</Button>
								<Button
									size="sm"
									variant="outline"
									disabled={isDeleting}
									onClick={() => handleDelete(page.id, page.name)}
								>
									<Trash2Icon className="size-4" />
									Delete
								</Button>
							</CardFooter>
						</Card>
					))}
				</div>
			)}
		</div>
	);
}
