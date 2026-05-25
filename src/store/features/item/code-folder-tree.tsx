'use client';

import { cn } from '@/lib/utils';
import type { CodeTreeNode } from '@/lib/code-tree';
import {
	ChevronDownIcon,
	ChevronRightIcon,
	FileCode2Icon,
	FolderIcon,
	FolderOpenIcon,
} from 'lucide-react';
import { useState } from 'react';

function TreeNode({
	node,
	depth,
	selectedPath,
	onSelect,
}: {
	node: CodeTreeNode;
	depth: number;
	selectedPath: string | null;
	onSelect: (path: string) => void;
}) {
	const [expanded, setExpanded] = useState(depth < 2);
	const isFolder = node.type === 'folder';
	const isSelected = !isFolder && selectedPath === node.path;

	if (isFolder) {
		return (
			<div>
				<button
					type="button"
					onClick={() => setExpanded((v) => !v)}
					className={cn(
						'flex w-full items-center gap-1.5 rounded-md px-2 py-1.5 text-left text-sm hover:bg-muted',
						'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
					)}
					style={{ paddingLeft: `${depth * 12 + 8}px` }}
				>
					{expanded ? (
						<ChevronDownIcon className="size-4 shrink-0 text-muted-foreground" />
					) : (
						<ChevronRightIcon className="size-4 shrink-0 text-muted-foreground" />
					)}
					{expanded ? (
						<FolderOpenIcon className="size-4 shrink-0 text-amber-500" />
					) : (
						<FolderIcon className="size-4 shrink-0 text-amber-500" />
					)}
					<span className="truncate font-medium">{node.name}</span>
				</button>
				{expanded && node.children && (
					<div>
						{node.children.map((child) => (
							<TreeNode
								key={child.path}
								node={child}
								depth={depth + 1}
								selectedPath={selectedPath}
								onSelect={onSelect}
							/>
						))}
					</div>
				)}
			</div>
		);
	}

	return (
		<button
			type="button"
			onClick={() => onSelect(node.path)}
			className={cn(
				'flex w-full items-center gap-1.5 rounded-md px-2 py-1.5 text-left text-sm',
				'hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
				isSelected && 'bg-primary/10 text-primary font-medium'
			)}
			style={{ paddingLeft: `${depth * 12 + 28}px` }}
		>
			<FileCode2Icon className="size-4 shrink-0 text-sky-500" />
			<span className="truncate">{node.name}</span>
		</button>
	);
}

export function CodeFolderTree({
	tree,
	selectedPath,
	onSelect,
}: {
	tree: CodeTreeNode[];
	selectedPath: string | null;
	onSelect: (path: string) => void;
}) {
	if (tree.length === 0) {
		return (
			<p className="p-4 text-sm text-muted-foreground">No code files for this item.</p>
		);
	}

	return (
		<div className="py-2">
			{tree.map((node) => (
				<TreeNode
					key={node.path}
					node={node}
					depth={0}
					selectedPath={selectedPath}
					onSelect={onSelect}
				/>
			))}
		</div>
	);
}
