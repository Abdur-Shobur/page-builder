import {
	LayoutTemplateIcon,
	MousePointerClickIcon,
	SparklesIcon,
	ZapIcon,
} from 'lucide-react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const features = [
	{
		icon: LayoutTemplateIcon,
		title: 'Ready-made templates',
		description:
			'Start from polished full-page layouts and customize every block to match your brand.',
	},
	{
		icon: MousePointerClickIcon,
		title: 'Drag & drop builder',
		description:
			'Add sections visually, reorder with drag handles, and preview images instantly.',
	},
	{
		icon: ZapIcon,
		title: 'Fast SSR catalog',
		description:
			'Public templates and sections load on the server first, then paginate as you scroll.',
	},
	{
		icon: SparklesIcon,
		title: 'Organized library',
		description:
			'Filter by category — templates, pages, and sections stay easy to find.',
	},
];

export function HomeFeatures() {
	return (
		<section id="features" className="scroll-mt-20 border-y bg-muted/30 py-16 sm:py-20">
			<div className="mx-auto max-w-6xl px-4 sm:px-6">
				<div className="mx-auto mb-12 max-w-2xl text-center">
					<h2 className="text-3xl font-bold tracking-tight">Why Page Builder</h2>
					<p className="mt-3 text-muted-foreground">
						Everything you need to ship landing pages without starting from a blank
						canvas.
					</p>
				</div>
				<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
					{features.map((feature) => (
						<Card key={feature.title} className="border bg-background">
							<CardHeader>
								<div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10">
									<feature.icon className="size-5 text-primary" />
								</div>
								<CardTitle className="text-base">{feature.title}</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-muted-foreground">
									{feature.description}
								</p>
							</CardContent>
						</Card>
					))}
				</div>
			</div>
		</section>
	);
}
