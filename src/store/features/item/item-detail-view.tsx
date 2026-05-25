'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
	ArrowLeftIcon,
	ExternalLinkIcon,
	ImageIcon,
} from 'lucide-react';
import { useEffect, useMemo, useState, type ReactNode } from 'react';

import { buildCodeTree, flattenCodeFiles } from '@/lib/code-tree';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { CodeFolderTree } from '@/store/features/item/code-folder-tree';
import type { iItem } from '@/store/features/item/item-type';

export type ItemDetailViewProps = {
	item: iItem;
	backHref: string;
	backLabel: string;
	showStatus?: boolean;
	actions?: ReactNode;
};

export function ItemDetailView({
	item,
	backHref,
	backLabel,
	showStatus = false,
	actions,
}: ItemDetailViewProps) {
	const codeTree = useMemo(
		() => (item.code?.length ? buildCodeTree(item.code) : []),
		[item.id, item.code]
	);

	const codeFiles = useMemo(() => flattenCodeFiles(codeTree), [codeTree]);

	const [selectedPath, setSelectedPath] = useState<string | null>(null);

	useEffect(() => {
		if (codeFiles.length > 0 && !selectedPath) {
			setSelectedPath(codeFiles[0].path);
		}
	}, [codeFiles, selectedPath]);

	const selectedFile = codeFiles.find((f) => f.path === selectedPath);

	return (
		<div className="flex flex-col gap-6">
			<div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
				<div className="space-y-2">
					<Button variant="ghost" size="sm" className="-ml-2 w-fit" asChild>
						<Link href={backHref}>
							<ArrowLeftIcon className="size-4" />
							{backLabel}
						</Link>
					</Button>
					<h1 className="text-3xl font-bold tracking-tight">{item.name}</h1>
					<div className="flex flex-wrap gap-2">
						<Badge variant="outline">{item.categoryName ?? 'Uncategorized'}</Badge>
						<Badge variant="outline" className="capitalize">
							{item.item_type}
						</Badge>
						{showStatus && (
							<Badge>
								{item.status === 'privet' ? 'private' : item.status}
							</Badge>
						)}
					</div>
					{item.description && (
						<p className="max-w-2xl text-sm text-muted-foreground">
							{item.description}
						</p>
					)}
				</div>
				{(actions || item.live_url) && (
					<div className="flex flex-wrap gap-2">
						{item.live_url && (
							<Button variant="outline" asChild>
								<Link
									href={item.live_url}
									target="_blank"
									rel="noopener noreferrer"
								>
									<ExternalLinkIcon className="size-4" />
									Live preview
								</Link>
							</Button>
						)}
						{actions}
					</div>
				)}
			</div>

			<Card className="overflow-hidden">
				<CardHeader className="pb-3">
					<CardTitle className="text-base font-medium">Preview image</CardTitle>
				</CardHeader>
				<CardContent className="p-0">
					<div
						className={cn(
							'relative w-full bg-muted',
							item.image
								? 'aspect-video max-h-[480px]'
								: 'flex h-48 items-center justify-center'
						)}
					>
						{item.image ? (
							<Image
								src={item.image}
								alt={item.name}
								fill
								className="object-contain"
								sizes="(max-width: 1200px) 100vw"
								priority
							/>
						) : (
							<div className="flex flex-col items-center gap-2 text-muted-foreground">
								<ImageIcon className="size-10 opacity-50" />
								<span className="text-sm">No image</span>
							</div>
						)}
					</div>
				</CardContent>
			</Card>

			<Card className="overflow-hidden">
				<CardHeader className="border-b pb-3">
					<CardTitle className="text-base font-medium">Code files</CardTitle>
				</CardHeader>
				<CardContent className="grid min-h-[420px] grid-cols-1 gap-0 p-0 lg:grid-cols-[280px_1fr]">
					<div className="border-b lg:border-b-0 lg:border-r">
						<div className="border-b px-3 py-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
							Explorer
						</div>
						<div className="max-h-[420px] overflow-y-auto">
							<CodeFolderTree
								tree={codeTree}
								selectedPath={selectedPath}
								onSelect={setSelectedPath}
							/>
						</div>
					</div>

					<div className="flex min-h-[320px] flex-col">
						<div className="flex items-center gap-2 border-b px-4 py-2">
							<FilePathLabel path={selectedFile?.path} />
						</div>
						<div className="flex-1 overflow-auto bg-muted/30 p-4">
							{selectedFile?.content ? (
								<pre className="font-mono text-xs leading-relaxed whitespace-pre-wrap break-words text-foreground sm:text-sm">
									<code>{selectedFile.content}</code>
								</pre>
							) : (
								<p className="text-sm text-muted-foreground">
									Select a file from the tree to view its code.
								</p>
							)}
						</div>
					</div>
				</CardContent>
			</Card>

			{item.install_process && (
				<Card>
					<CardHeader>
						<CardTitle className="text-base font-medium">Install process</CardTitle>
					</CardHeader>
					<CardContent>
						<p className="whitespace-pre-wrap text-sm text-muted-foreground">
							{item.install_process}
						</p>
					</CardContent>
				</Card>
			)}
		</div>
	);
}

function FilePathLabel({ path }: { path?: string }) {
	if (!path) {
		return (
			<span className="truncate text-sm text-muted-foreground">No file selected</span>
		);
	}
	return (
		<span className="truncate font-mono text-sm text-muted-foreground">{path}</span>
	);
}
