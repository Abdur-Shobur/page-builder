import Link from 'next/link';

import { UserMenu } from '@/components/user-menu';

const nav = [
	{ href: '/templates', label: 'Templates' },
	{ href: '/sections', label: 'Sections' },
	{ href: '/pages', label: 'Pages' },
	{ href: '#features', label: 'Features' },
	{ href: '#faq', label: 'FAQ' },
];

export function HomeHeader() {
	return (
		<header className="sticky top-0 z-50 border-b bg-background/90 backdrop-blur-md">
			<div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
				<Link href="/" className="text-lg font-bold tracking-tight">
					Page Builder
				</Link>
				<nav className="hidden items-center gap-6 md:flex">
					{nav.map((item) => (
						<Link
							key={item.href}
							href={item.href}
							className="text-sm text-muted-foreground transition-colors hover:text-foreground"
						>
							{item.label}
						</Link>
					))}
				</nav>
				<UserMenu variant="header" />
			</div>
		</header>
	);
}
