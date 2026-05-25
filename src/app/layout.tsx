import { TooltipProvider } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { RootProviders } from '@/provider';
import type { Metadata } from 'next';
import { Geist, Geist_Mono, Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

const geistSans = Geist({
	variable: '--font-geist-sans',
	subsets: ['latin'],
});

const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
	subsets: ['latin'],
});

export const metadata: Metadata = {
	title: {
		default: 'Page Builder',
		template: '%s | Page Builder',
	},
	description: 'Build beautiful pages with templates, sections, and a visual editor.',
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="en"
			className={cn(
				'h-full',
				'antialiased',
				geistSans.variable,
				geistMono.variable,
				'font-sans',
				inter.variable
			)}
		>
			<body className="min-h-full flex flex-col">
				<RootProviders>
					<TooltipProvider>{children}</TooltipProvider>
				</RootProviders>
			</body>
		</html>
	);
}
