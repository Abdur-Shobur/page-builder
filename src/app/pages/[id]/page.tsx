import {
	generatePublicItemMetadata,
	PublicItemDetailRoute,
} from '@/components/home/public-item-detail-route';

type PageProps = { params: Promise<{ id: string }> };

export async function generateMetadata(props: PageProps) {
	return generatePublicItemMetadata(props, 'page');
}

export default function PageItemDetailPage(props: PageProps) {
	return <PublicItemDetailRoute {...props} itemType="page" />;
}
