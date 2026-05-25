'use client';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useUploadImageMutation } from '@/store/features/item/item-api';
import {
	ImageIcon,
	Loader2Icon,
	Trash2Icon,
	UploadCloudIcon,
} from 'lucide-react';
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';

const MAX_SIZE = 5 * 1024 * 1024;
const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

interface ImageUploadProps {
	value: string;
	onChange: (url: string) => void;
	disabled?: boolean;
}

export function ImageUpload({ value, onChange, disabled }: ImageUploadProps) {
	const inputRef = useRef<HTMLInputElement>(null);
	const [localPreview, setLocalPreview] = useState<string | null>(null);
	const [isDragging, setIsDragging] = useState(false);
	const [uploadImage, { isLoading }] = useUploadImageMutation();

	const preview = localPreview || value || null;

	useEffect(() => {
		return () => {
			if (localPreview?.startsWith('blob:')) {
				URL.revokeObjectURL(localPreview);
			}
		};
	}, [localPreview]);

	const uploadFile = useCallback(
		async (file: File) => {
			if (!ACCEPTED_TYPES.includes(file.type)) {
				toast.error('Only JPEG, PNG, WebP, and GIF images are allowed');
				return;
			}

			if (file.size > MAX_SIZE) {
				toast.error('Image must be 5MB or smaller');
				return;
			}

			const blobUrl = URL.createObjectURL(file);
			setLocalPreview(blobUrl);

			const formData = new FormData();
			formData.append('file', file);

			try {
				const result = await uploadImage(formData).unwrap();
				onChange(result.url);
				setLocalPreview(null);
				URL.revokeObjectURL(blobUrl);
				toast.success('Image uploaded');
			} catch (err) {
				setLocalPreview(null);
				URL.revokeObjectURL(blobUrl);
				const message =
					(err as { data?: { message?: string } })?.data?.message ??
					'Failed to upload image';
				toast.error(message);
			}
		},
		[onChange, uploadImage]
	);

	const handleFiles = useCallback(
		(files: FileList | null) => {
			const file = files?.[0];
			if (file) uploadFile(file);
		},
		[uploadFile]
	);

	const handleRemove = () => {
		if (localPreview?.startsWith('blob:')) {
			URL.revokeObjectURL(localPreview);
		}
		setLocalPreview(null);
		onChange('');
	};

	const isBusy = disabled || isLoading;

	return (
		<div className="space-y-3">
			<input
				ref={inputRef}
				type="file"
				accept={ACCEPTED_TYPES.join(',')}
				className="sr-only"
				disabled={isBusy}
				onChange={(e) => handleFiles(e.target.files)}
			/>

			{preview ? (
				<div className="relative overflow-hidden rounded-xl border bg-muted/30">
					<div className="relative aspect-[16/9] w-full">
						<Image
							src={preview}
							alt="Item preview"
							fill
							className="object-cover"
							unoptimized={preview.startsWith('blob:')}
						/>
						{isLoading && (
							<div className="absolute inset-0 flex items-center justify-center bg-background/70">
								<Loader2Icon className="size-8 animate-spin text-primary" />
							</div>
						)}
					</div>
					<div className="flex items-center justify-between gap-2 border-t bg-background/80 p-3 backdrop-blur-sm">
						<p className="truncate text-xs text-muted-foreground">
							{isLoading ? 'Uploading...' : value || 'Preview'}
						</p>
						<div className="flex gap-2">
							<Button
								type="button"
								size="sm"
								variant="outline"
								disabled={isBusy}
								onClick={() => inputRef.current?.click()}
							>
								Replace
							</Button>
							<Button
								type="button"
								size="sm"
								variant="destructive"
								disabled={isBusy}
								onClick={handleRemove}
							>
								<Trash2Icon className="size-4" />
								Remove
							</Button>
						</div>
					</div>
				</div>
			) : (
				<div
					role="button"
					tabIndex={0}
					onKeyDown={(e) => {
						if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click();
					}}
					onClick={() => !isBusy && inputRef.current?.click()}
					onDragOver={(e) => {
						e.preventDefault();
						if (!isBusy) setIsDragging(true);
					}}
					onDragLeave={(e) => {
						e.preventDefault();
						setIsDragging(false);
					}}
					onDrop={(e) => {
						e.preventDefault();
						setIsDragging(false);
						if (!isBusy) handleFiles(e.dataTransfer.files);
					}}
					className={cn(
						'flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed px-6 py-10 transition-colors',
						isDragging
							? 'border-primary bg-primary/5'
							: 'border-muted-foreground/25 hover:border-primary/50 hover:bg-muted/40',
						isBusy && 'pointer-events-none opacity-60'
					)}
				>
					<div className="flex size-14 items-center justify-center rounded-full bg-muted">
						{isLoading ? (
							<Loader2Icon className="size-7 animate-spin text-primary" />
						) : (
							<UploadCloudIcon className="size-7 text-muted-foreground" />
						)}
					</div>
					<div className="text-center">
						<p className="text-sm font-medium">
							Drop image here or click to browse
						</p>
						<p className="mt-1 text-xs text-muted-foreground">
							JPEG, PNG, WebP, GIF — max 5MB
						</p>
					</div>
					<Button type="button" variant="secondary" size="sm" disabled={isBusy}>
						<ImageIcon className="size-4" />
						Choose image
					</Button>
				</div>
			)}
		</div>
	);
}
