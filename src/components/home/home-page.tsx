import type { PublicItemsResult } from '@/lib/public-items';

import { HomeBrowseTabs } from './home-browse-tabs';
import { HomeCta } from './home-cta';
import { HomeFaq } from './home-faq';
import { HomeFeatures } from './home-features';
import { HomeFooter } from './home-footer';
import { HomeHeader } from './home-header';
import { HomeHero } from './home-hero';
import { HomeSponsors } from './home-sponsors';

type HomePageProps = {
	initialTemplates: PublicItemsResult;
	initialSections: PublicItemsResult;
	initialPages: PublicItemsResult;
};

export function HomePage({
	initialTemplates,
	initialSections,
	initialPages,
}: HomePageProps) {
	return (
		<div className="flex min-h-full flex-col">
			<HomeHeader />
			<main className="flex-1">
				<HomeHero />
				<HomeSponsors />
				<HomeBrowseTabs
					initialTemplates={initialTemplates}
					initialSections={initialSections}
					initialPages={initialPages}
				/>
				<HomeFeatures />
				<HomeCta />
				<HomeFaq />
			</main>
			<HomeFooter />
		</div>
	);
}
