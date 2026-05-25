import { redirect } from 'next/navigation';

import { getPublicItemHref } from '@/lib/item-type-routes';
import { getPublicItem } from '@/lib/public-items';

type PageProps = { params: Promise<{ id: string }> };

export default async function PreviewRedirectPage({ params }: PageProps) {
	const { id } = await params;
	const item = await getPublicItem(id);

	if (!item) {
		redirect('/');
	}

	redirect(getPublicItemHref(item.item_type, id));
}
