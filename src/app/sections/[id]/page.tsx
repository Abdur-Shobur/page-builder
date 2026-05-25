import {
	generatePublicItemMetadata,
	PublicItemDetailRoute,
} from '@/components/home/public-item-detail-route';

type PageProps = { params: Promise<{ id: string }> };

export async function generateMetadata(props: PageProps) {
	return generatePublicItemMetadata(props, 'section');
}

export default function SectionDetailPage(props: PageProps) {
	return <PublicItemDetailRoute {...props} itemType="section" />;
}
