'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { LayoutTemplateIcon, Loader2Icon, PlusIcon, SaveIcon } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ItemViewModal } from '@/store/features/page-build/item-view-modal';
import { PageBuilderCanvas } from '@/store/features/page-build/page-builder-canvas';
import {
	useCreatePageBuilderMutation,
	useGetPageBuilderQuery,
	useUpdatePageBuilderMutation,
} from '@/store/features/page-build/page-builder-api';
import type { iItemPreview } from '@/store/features/item/item-preview-type';

type PageBuilderProps = {
	pageId?: string;
};

export function PageBuilder({ pageId }: PageBuilderProps) {
	const router = useRouter();
	const [modalOpen, setModalOpen] = useState(false);
	const [canvasItems, setCanvasItems] = useState<iItemPreview[]>([]);
	const [pageName, setPageName] = useState('My page');
	const [loaded, setLoaded] = useState(!pageId);

	const { data: savedPage, isLoading: isLoadingPage } = useGetPageBuilderQuery(
		pageId ?? '',
		{ skip: !pageId }
	);
	const [createPage, { isLoading: isCreating }] = useCreatePageBuilderMutation();
	const [updatePage, { isLoading: isUpdating }] = useUpdatePageBuilderMutation();

	const isSaving = isCreating || isUpdating;
	const canvasItemIds = canvasItems.map((item) => item.id);

	useEffect(() => {
		if (!savedPage || loaded) return;
		setPageName(savedPage.name);
		setCanvasItems(savedPage.blocks);
		setLoaded(true);
	}, [savedPage, loaded]);

	function handleAddItem(item: iItemPreview) {
		if (canvasItemIds.includes(item.id)) return;
		setCanvasItems((prev) => [...prev, item]);
	}

	function handleRemove(id: string) {
		setCanvasItems((prev) => prev.filter((item) => item.id !== id));
	}

	function handleReorder(items: iItemPreview[]) {
		setCanvasItems(items);
	}

	async function handleSave() {
		const name = pageName.trim();
		if (!name) {
			toast.error('Enter a page name before saving');
			return;
		}

		try {
			if (pageId) {
				await updatePage({
					id: pageId,
					data: { name, blocks: canvasItems },
				}).unwrap();
				toast.success('Page saved');
			} else {
				const created = await createPage({
					name,
					blocks: canvasItems,
				}).unwrap();
				toast.success('Page created');
				router.replace(`/dashboard/create/${created.id}`);
			}
		} catch {
			toast.error('Failed to save page');
		}
	}

	if (pageId && (isLoadingPage || !loaded)) {
		return (
			<div className="flex min-h-[320px] items-center justify-center p-6">
				<Loader2Icon className="size-8 animate-spin text-muted-foreground" />
			</div>
		);
	}

	return (
		<div className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-6">
			<div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
				<div className="flex items-center gap-3">
					<div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
						<LayoutTemplateIcon className="size-5 text-primary" />
					</div>
					<div>
						<h1 className="text-2xl font-bold tracking-tight">Page Builder</h1>
						<p className="text-sm text-muted-foreground">
							Pick blocks published by the site owner, arrange them, and save
							your own page.
						</p>
					</div>
				</div>
				<div className="flex flex-wrap gap-2">
					<Button variant="outline" size="sm" asChild>
						<Link href="/dashboard/my-pages">My pages</Link>
					</Button>
					<Button onClick={() => setModalOpen(true)}>
						<PlusIcon className="size-4" />
						Add items
					</Button>
					<Button onClick={handleSave} disabled={isSaving}>
						{isSaving ? (
							<Loader2Icon className="size-4 animate-spin" />
						) : (
							<SaveIcon className="size-4" />
						)}
						{pageId ? 'Save' : 'Save page'}
					</Button>
				</div>
			</div>

			<div className="flex flex-col gap-2">
				<label htmlFor="page-name" className="text-sm font-medium">
					Page name
				</label>
				<Input
					id="page-name"
					value={pageName}
					onChange={(e) => setPageName(e.target.value)}
					placeholder="Landing page draft"
				/>
			</div>

			<PageBuilderCanvas
				items={canvasItems}
				onReorder={handleReorder}
				onRemove={handleRemove}
			/>

			<ItemViewModal
				open={modalOpen}
				onOpenChange={setModalOpen}
				canvasItemIds={canvasItemIds}
				onAddItem={handleAddItem}
			/>
		</div>
	);
}
