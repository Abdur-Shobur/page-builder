import Link from 'next/link';
import { ArrowRightIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';

export function HomeCta() {
	return (
		<section className="py-16 sm:py-20">
			<div className="mx-auto max-w-6xl px-4 sm:px-6">
				<div className="rounded-2xl bg-primary px-6 py-14 text-center text-primary-foreground sm:px-12">
					<h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
						Ready to build your next page?
					</h2>
					<p className="mx-auto mt-4 max-w-xl text-primary-foreground/85">
						Pick a template, drop in sections, and publish faster with a visual
						workflow your whole team can use.
					</p>
					<div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
						<Button
							size="lg"
							variant="secondary"
							className="text-foreground"
							asChild
						>
							<Link href="/dashboard/create">
								Open page builder
								<ArrowRightIcon className="size-4" />
							</Link>
						</Button>
						<Button
							size="lg"
							variant="outline"
							className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
							asChild
						>
							<Link href="/auth">Create account</Link>
						</Button>
					</div>
				</div>
			</div>
		</section>
	);
}
