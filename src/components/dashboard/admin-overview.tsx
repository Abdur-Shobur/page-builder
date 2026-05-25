import Link from 'next/link';
import {
	FolderTreeIcon,
	LayoutTemplateIcon,
	ListIcon,
	UsersIcon,
} from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/ui/card';
import type { AdminOverviewStats } from '@/lib/admin-overview';

type AdminOverviewProps = {
	stats: AdminOverviewStats;
};

function StatCard({
	title,
	value,
	description,
	href,
}: {
	title: string;
	value: number;
	description: string;
	href?: string;
}) {
	return (
		<Card>
			<CardHeader className="pb-2">
				<CardDescription>{title}</CardDescription>
				<CardTitle className="text-3xl font-semibold tabular-nums">
					{value}
				</CardTitle>
			</CardHeader>
			<CardContent className="flex items-center justify-between gap-2">
				<p className="text-sm text-muted-foreground">{description}</p>
				{href && (
					<Button variant="outline" size="sm" asChild>
						<Link href={href}>Manage</Link>
					</Button>
				)}
			</CardContent>
		</Card>
	);
}

function formatDate(iso: string) {
	return new Date(iso).toLocaleString(undefined, {
		dateStyle: 'medium',
		timeStyle: 'short',
	});
}

export function AdminOverview({ stats }: AdminOverviewProps) {
	return (
		<div className="flex flex-col gap-6 px-4 py-6 lg:px-6">
			<div>
				<h2 className="text-2xl font-bold tracking-tight">Overview</h2>
				<p className="text-sm text-muted-foreground">
					Site library and registered users at a glance.
				</p>
			</div>

			<div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
				<StatCard
					title="Registered users"
					value={stats.users.total}
					description="Accounts using the page builder"
					href="/dashboard/users"
				/>
				<StatCard
					title="Categories"
					value={stats.categories}
					description="Library groupings"
					href="/dashboard/categories"
				/>
				<StatCard
					title="Library items"
					value={stats.items.total}
					description={`${stats.items.active} active · ${stats.items.inactive} other status`}
					href="/dashboard/items"
				/>
				<StatCard
					title="User saved pages"
					value={stats.userPages.total}
					description="Pages built by registered users"
				/>
			</div>

			<div className="grid gap-4 lg:grid-cols-3">
				<Card>
					<CardHeader>
						<CardTitle className="text-base">Library by type</CardTitle>
						<CardDescription>Items in your public catalog</CardDescription>
					</CardHeader>
					<CardContent className="space-y-3">
						<div className="flex items-center justify-between rounded-lg border px-3 py-2">
							<span className="flex items-center gap-2 text-sm">
								<LayoutTemplateIcon className="size-4 text-muted-foreground" />
								Templates
							</span>
							<Badge variant="secondary">{stats.items.templates}</Badge>
						</div>
						<div className="flex items-center justify-between rounded-lg border px-3 py-2">
							<span className="flex items-center gap-2 text-sm">
								<ListIcon className="size-4 text-muted-foreground" />
								Sections
							</span>
							<Badge variant="secondary">{stats.items.sections}</Badge>
						</div>
						<div className="flex items-center justify-between rounded-lg border px-3 py-2">
							<span className="flex items-center gap-2 text-sm">
								<FolderTreeIcon className="size-4 text-muted-foreground" />
								Page layouts
							</span>
							<Badge variant="secondary">{stats.items.pages}</Badge>
						</div>
						<div className="flex flex-wrap gap-2 pt-1">
							<Button variant="outline" size="sm" asChild>
								<Link href="/dashboard/templates">Templates</Link>
							</Button>
							<Button variant="outline" size="sm" asChild>
								<Link href="/dashboard/sections">Sections</Link>
							</Button>
							<Button variant="outline" size="sm" asChild>
								<Link href="/dashboard/pages">Page layouts</Link>
							</Button>
						</div>
					</CardContent>
				</Card>

				<Card>
					<CardHeader>
						<CardTitle className="flex items-center gap-2 text-base">
							<UsersIcon className="size-4" />
							Recent sign-ups
						</CardTitle>
						<CardDescription>Latest registered users</CardDescription>
					</CardHeader>
					<CardContent>
						{stats.users.recent.length === 0 ? (
							<p className="text-sm text-muted-foreground">No users yet.</p>
						) : (
							<ul className="space-y-3">
								{stats.users.recent.map((user) => (
									<li
										key={user.id}
										className="flex flex-col gap-0.5 border-b pb-3 last:border-0 last:pb-0"
									>
										<p className="text-sm font-medium">{user.name}</p>
										<p className="text-xs text-muted-foreground">{user.email}</p>
										<p className="text-xs text-muted-foreground">
											{formatDate(user.createdAt)}
										</p>
									</li>
								))}
							</ul>
						)}
					</CardContent>
				</Card>

				<Card>
					<CardHeader>
						<CardTitle className="text-base">Recent user pages</CardTitle>
						<CardDescription>Saved page builder work</CardDescription>
					</CardHeader>
					<CardContent>
						{stats.userPages.recent.length === 0 ? (
							<p className="text-sm text-muted-foreground">
								No user pages saved yet.
							</p>
						) : (
							<ul className="space-y-3">
								{stats.userPages.recent.map((page) => (
									<li
										key={page.id}
										className="flex flex-col gap-0.5 border-b pb-3 last:border-0 last:pb-0"
									>
										<p className="text-sm font-medium">{page.name}</p>
										<p className="text-xs text-muted-foreground">
											{page.userName} · {page.blockCount} block
											{page.blockCount !== 1 ? 's' : ''}
										</p>
										<p className="text-xs text-muted-foreground">
											Updated {formatDate(page.updatedAt)}
										</p>
									</li>
								))}
							</ul>
						)}
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
