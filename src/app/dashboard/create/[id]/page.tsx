import { PageBuilder } from '@/store/features/page-build/page-builder';

type PageProps = {
	params: Promise<{ id: string }>;
};

export default async function EditPageBuilderPage({ params }: PageProps) {
	const { id } = await params;
	return <PageBuilder pageId={id} />;
}
