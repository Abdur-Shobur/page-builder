const faqs = [
	{
		q: 'What can I build with Page Builder?',
		a: 'You can compose landing pages using templates, full pages, and individual sections such as hero blocks, CTAs, FAQs, and more.',
	},
	{
		q: 'Are templates and sections free to browse?',
		a: 'Yes. The home page shows public active items with server-rendered previews. Sign in to add them to your own layouts.',
	},
	{
		q: 'How does scrolling load more items?',
		a: 'The first batch is rendered on the server for fast SSR. As you scroll near the bottom, more items load automatically via the public API.',
	},
	{
		q: 'Do I need an account to start?',
		a: 'Browsing is open to everyone. Creating and saving layouts requires signing in and using the dashboard builder.',
	},
];

export function HomeFaq() {
	return (
		<section id="faq" className="scroll-mt-20 border-t bg-muted/20 py-16 sm:py-20">
			<div className="mx-auto max-w-6xl px-4 sm:px-6">
				<div className="mx-auto mb-10 max-w-2xl text-center">
					<h2 className="text-3xl font-bold tracking-tight">FAQ</h2>
					<p className="mt-3 text-muted-foreground">
						Common questions about templates, sections, and the builder.
					</p>
				</div>
				<div className="mx-auto grid max-w-3xl gap-4">
					{faqs.map((faq) => (
						<details
							key={faq.q}
							className="group rounded-lg border bg-background px-5 py-4"
						>
							<summary className="cursor-pointer list-none font-medium marker:content-none [&::-webkit-details-marker]:hidden">
								<span className="flex items-center justify-between gap-4">
									{faq.q}
									<span className="text-muted-foreground transition-transform group-open:rotate-45">
										+
									</span>
								</span>
							</summary>
							<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
								{faq.a}
							</p>
						</details>
					))}
				</div>
			</div>
		</section>
	);
}
