import Link from 'next/link';
import { ArrowRightIcon, SparklesIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';

export function HomeHero() {
	return (
		<section className="relative overflow-hidden border-b bg-gradient-to-b from-primary/5 via-background to-background">
			<div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
				<div className="mx-auto max-w-3xl text-center">
					<div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1 text-sm text-muted-foreground">
						<SparklesIcon className="size-4 text-primary" />
						Drag-and-drop page builder
					</div>
					<h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
						Build stunning pages with ready-made blocks
					</h1>
					<p className="mt-6 text-lg text-muted-foreground sm:text-xl">
						Browse templates and sections, preview layouts instantly, and
						compose your next landing page in minutes.
					</p>
					<div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
						<Button size="lg" asChild>
							<Link href="/dashboard/create">
								Create for free
								<ArrowRightIcon className="size-4" />
							</Link>
						</Button>
						<Button size="lg" variant="outline" asChild>
							<a href="#templates">Explore templates</a>
						</Button>
					</div>
				</div>
			</div>
		</section>
	);
}
