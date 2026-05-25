'use client';

import {
	closestCenter,
	DndContext,
	DragOverlay,
	KeyboardSensor,
	PointerSensor,
	useSensor,
	useSensors,
	type DragEndEvent,
	type DragStartEvent,
} from '@dnd-kit/core';
import {
	arrayMove,
	SortableContext,
	sortableKeyboardCoordinates,
	useSortable,
	verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVerticalIcon, Trash2Icon } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { iItemPreview } from '@/store/features/item/item-preview-type';

function SortableBlock({
	item,
	onRemove,
}: {
	item: iItemPreview;
	onRemove: (id: string) => void;
}) {
	const {
		attributes,
		listeners,
		setNodeRef,
		transform,
		transition,
		isDragging,
	} = useSortable({ id: item.id });

	const style = {
		transform: CSS.Transform.toString(transform),
		transition,
	};

	return (
		<Card
			ref={setNodeRef}
			style={style}
			className={cn(
				'overflow-hidden',
				isDragging && 'z-10 opacity-60 shadow-lg ring-2 ring-primary'
			)}
		>
			<CardContent className="flex gap-0 p-0">
				<button
					type="button"
					className="flex w-10 shrink-0 cursor-grab items-center justify-center border-r bg-muted/50 active:cursor-grabbing"
					{...attributes}
					{...listeners}
				>
					<GripVerticalIcon className="size-4 text-muted-foreground" />
				</button>
				<div className="relative h-36 min-w-0 flex-1 sm:h-44">
					{item.image ? (
						<Image
							src={item.image}
							alt={item.name}
							fill
							className="object-cover"
							sizes="(max-width: 768px) 100vw, 800px"
						/>
					) : (
						<div className="flex h-full items-center justify-center bg-muted text-sm text-muted-foreground">
							No image
						</div>
					)}
				</div>
				<div className="flex w-44 shrink-0 flex-col justify-between border-l p-3 sm:w-52">
					<div className="min-w-0">
						<p className="truncate font-medium">{item.name}</p>
						<p className="truncate text-xs text-muted-foreground capitalize">
							{item.item_type}
							{item.categoryName ? ` · ${item.categoryName}` : ''}
						</p>
					</div>
					<Button
						type="button"
						variant="ghost"
						size="sm"
						className="mt-2 w-fit text-destructive hover:text-destructive"
						onClick={() => onRemove(item.id)}
					>
						<Trash2Icon className="size-4" />
						Remove
					</Button>
				</div>
			</CardContent>
		</Card>
	);
}

function PreviewBlock({ item }: { item: iItemPreview }) {
	return (
		<Card className="overflow-hidden shadow-xl ring-2 ring-primary">
			<div className="relative h-28 w-64">
				{item.image && (
					<Image
						src={item.image}
						alt={item.name}
						fill
						className="object-cover"
						sizes="256px"
					/>
				)}
			</div>
		</Card>
	);
}

type PageBuilderCanvasProps = {
	items: iItemPreview[];
	onReorder: (items: iItemPreview[]) => void;
	onRemove: (id: string) => void;
};

export function PageBuilderCanvas({
	items,
	onReorder,
	onRemove,
}: PageBuilderCanvasProps) {
	const [activeId, setActiveId] = useState<string | null>(null);

	const sensors = useSensors(
		useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
		useSensor(KeyboardSensor, {
			coordinateGetter: sortableKeyboardCoordinates,
		})
	);

	const activeItem = items.find((item) => item.id === activeId);

	function handleDragStart(event: DragStartEvent) {
		setActiveId(String(event.active.id));
	}

	function handleDragEnd(event: DragEndEvent) {
		const { active, over } = event;
		setActiveId(null);

		if (!over || active.id === over.id) return;

		const oldIndex = items.findIndex((item) => item.id === active.id);
		const newIndex = items.findIndex((item) => item.id === over.id);

		if (oldIndex !== -1 && newIndex !== -1) {
			onReorder(arrayMove(items, oldIndex, newIndex));
		}
	}

	if (items.length === 0) {
		return (
			<Card className="border-dashed">
				<CardContent className="flex min-h-[280px] flex-col items-center justify-center gap-2 py-12 text-center">
					<p className="font-medium">Your page is empty</p>
					<p className="max-w-sm text-sm text-muted-foreground">
						Open the item library and click blocks to add image previews here.
						Drag to reorder.
					</p>
				</CardContent>
			</Card>
		);
	}

	return (
		<DndContext
			sensors={sensors}
			collisionDetection={closestCenter}
			onDragStart={handleDragStart}
			onDragEnd={handleDragEnd}
		>
			<SortableContext
				items={items.map((item) => item.id)}
				strategy={verticalListSortingStrategy}
			>
				<div className="flex flex-col gap-4">
					{items.map((item) => (
						<SortableBlock key={item.id} item={item} onRemove={onRemove} />
					))}
				</div>
			</SortableContext>
			<DragOverlay>
				{activeItem ? <PreviewBlock item={activeItem} /> : null}
			</DragOverlay>
		</DndContext>
	);
}
