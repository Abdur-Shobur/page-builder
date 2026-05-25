'use client';

import { useSession } from 'next-auth/react';
import * as React from 'react';

import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
} from '@/components/ui/sidebar';
import { getDashboardNavForRole } from '@/lib/dashboard-nav';
import type { UserRole } from '@/lib/auth-roles';
import {
	CommandIcon,
	FolderTreeIcon,
	LayoutDashboardIcon,
	LayoutTemplateIcon,
	ListIcon,
	UsersIcon,
} from 'lucide-react';
import Link from 'next/link';

const NAV_ICONS: Record<string, React.ReactNode> = {
	Overview: <LayoutDashboardIcon />,
	'Page Builder': <LayoutTemplateIcon />,
	'My saved pages': <ListIcon />,
	Categories: <FolderTreeIcon />,
	Sections: <ListIcon />,
	Templates: <LayoutTemplateIcon />,
	'Page layouts': <ListIcon />,
	'All items': <ListIcon />,
	'Registered users': <UsersIcon />,
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
	const { data: session } = useSession();
	const role: UserRole = session?.user?.role === 'admin' ? 'admin' : 'user';
	const navItems = getDashboardNavForRole(role).map((item) => ({
		title: item.title,
		url: item.url,
		icon: NAV_ICONS[item.title] ?? <ListIcon />,
	}));

	const user = {
		name: session?.user?.name ?? 'User',
		email: session?.user?.email ?? '',
		avatar: session?.user?.image ?? '',
	};

	return (
		<Sidebar collapsible="offcanvas" {...props}>
			<SidebarHeader className="border-b">
				<SidebarMenu>
					<SidebarMenuItem>
						<SidebarMenuButton
							asChild
							className="data-[slot=sidebar-menu-button]:p-1.5!"
						>
							<Link href="/">
								<CommandIcon className="size-5!" />
								<span className="text-base font-semibold">Page Builder</span>
							</Link>
						</SidebarMenuButton>
					</SidebarMenuItem>
				</SidebarMenu>
				{role === 'admin' && (
					<p className="px-2 pb-2 text-xs text-muted-foreground">
						Site owner — manage the public library
					</p>
				)}
				{role === 'user' && (
					<p className="px-2 pb-2 text-xs text-muted-foreground">
						Build your own pages from the library
					</p>
				)}
			</SidebarHeader>
			<SidebarContent>
				<NavMain items={navItems} />
			</SidebarContent>
			<SidebarFooter>
				<NavUser user={user} />
			</SidebarFooter>
		</Sidebar>
	);
}
