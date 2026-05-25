'use client';

import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { ItemDetailView } from '@/store/features/item/item-detail-view';
import type { iItem } from '@/store/features/item/item-type';

type PublicItemDetailClientProps = {
	item: iItem;
	backHref: string;
	backLabel: string;
};

export function PublicItemDetailClient({
	item,
	backHref,
	backLabel,
}: PublicItemDetailClientProps) {
	return (
		<ItemDetailView
			item={item}
			backHref={backHref}
			backLabel={backLabel}
			actions={
				<Button asChild>
					<Link href="/dashboard/create">Use in builder</Link>
				</Button>
			}
		/>
	);
}
