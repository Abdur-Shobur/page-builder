const sponsors = [
	'Acme Studio',
	'Northline',
	'Pixel & Co',
	'Framehaus',
	'Launchpad',
	'Orbit Labs',
];

export function HomeSponsors() {
	return (
		<section className="py-14 sm:py-16">
			<div className="mx-auto max-w-6xl px-4 sm:px-6">
				<p className="mb-8 text-center text-sm font-medium uppercase tracking-wider text-muted-foreground">
					Trusted by teams building modern sites
				</p>
				<div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
					{sponsors.map((name) => (
						<span
							key={name}
							className="text-lg font-semibold text-muted-foreground/70"
						>
							{name}
						</span>
					))}
				</div>
			</div>
		</section>
	);
}
