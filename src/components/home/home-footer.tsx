import Link from 'next/link';

const links = [
	{ href: '/templates', label: 'Templates' },
	{ href: '/sections', label: 'Sections' },
	{ href: '/pages', label: 'Pages' },
	{ href: '/dashboard/create', label: 'Builder' },
	{ href: '/auth', label: 'Sign in' },
];

export function HomeFooter() {
	return (
		<footer className="border-t bg-muted/30">
			<div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-6">
				<div>
					<p className="font-semibold">Page Builder</p>
					<p className="mt-1 text-sm text-muted-foreground">
						Visual layouts for modern marketing sites.
					</p>
				</div>
				<nav className="flex flex-wrap gap-6">
					{links.map((link) => (
						<Link
							key={link.href}
							href={link.href}
							className="text-sm text-muted-foreground hover:text-foreground"
						>
							{link.label}
						</Link>
					))}
				</nav>
			</div>
			<div className="border-t py-4 text-center text-xs text-muted-foreground">
				© {new Date().getFullYear()} Page Builder. All rights reserved.
			</div>
		</footer>
	);
}
