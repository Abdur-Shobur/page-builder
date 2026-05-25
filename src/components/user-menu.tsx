'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import {
	LayoutDashboardIcon,
	LogOutIcon,
} from 'lucide-react';
import { toast } from 'sonner';

import {
	Avatar,
	AvatarFallback,
	AvatarImage,
} from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { getDashboardHomeForRole } from '@/lib/dashboard-nav';
import type { UserRole } from '@/lib/auth-roles';
import { useLogoutMutation } from '@/store/features/auth/auth-api';

function initials(name: string) {
	return name
		.split(' ')
		.map((part) => part[0])
		.join('')
		.slice(0, 2)
		.toUpperCase();
}

type UserMenuProps = {
	variant?: 'header' | 'sidebar';
};

export function UserMenu({ variant = 'header' }: UserMenuProps) {
	const { data: session, status } = useSession();
	const router = useRouter();
	const [logout, { isLoading }] = useLogoutMutation();

	if (status === 'loading') {
		return (
			<div
				className={
					variant === 'header'
						? 'size-9 animate-pulse rounded-full bg-muted'
						: 'h-12 animate-pulse rounded-lg bg-muted'
				}
			/>
		);
	}

	if (!session?.user) {
		return (
			<div className="flex items-center gap-2">
				<Button variant="ghost" size="sm" asChild>
					<Link href="/auth">Sign in</Link>
				</Button>
				<Button size="sm" asChild>
					<Link href="/auth?tab=register">Start building</Link>
				</Button>
			</div>
		);
	}

	const role: UserRole = session.user.role === 'admin' ? 'admin' : 'user';
	const dashboardHref = getDashboardHomeForRole(role);
	const name = session.user.name ?? 'User';
	const email = session.user.email ?? '';
	const avatar = session.user.image ?? '';

	const handleLogout = async () => {
		try {
			await logout().unwrap();
			toast.success('Signed out');
			router.push('/');
			router.refresh();
		} catch {
			toast.error('Failed to sign out');
		}
	};

	const trigger =
		variant === 'header' ? (
			<Button
				variant="ghost"
				size="sm"
				className="gap-2 px-2"
				aria-label="Open profile menu"
			>
				<Avatar className="size-8">
					<AvatarImage src={avatar} alt={name} />
					<AvatarFallback className="text-xs">
						{initials(name)}
					</AvatarFallback>
				</Avatar>
				<span className="hidden max-w-[120px] truncate text-sm font-medium sm:inline">
					{name}
				</span>
			</Button>
		) : (
			<Button
				variant="ghost"
				className="h-auto w-full justify-start gap-2 px-2 py-2"
			>
				<Avatar className="size-8 rounded-lg">
					<AvatarImage src={avatar} alt={name} />
					<AvatarFallback className="rounded-lg text-xs">
						{initials(name)}
					</AvatarFallback>
				</Avatar>
				<div className="grid flex-1 text-left text-sm leading-tight">
					<span className="truncate font-medium">{name}</span>
					<span className="truncate text-xs text-muted-foreground">
						{email}
					</span>
				</div>
			</Button>
		);

	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>{trigger}</DropdownMenuTrigger>
			<DropdownMenuContent align="end" className="min-w-56">
				<DropdownMenuLabel className="font-normal">
					<div className="flex flex-col gap-0.5">
						<p className="text-sm font-medium">{name}</p>
						<p className="text-xs text-muted-foreground">{email}</p>
						<p className="text-xs capitalize text-muted-foreground">{role}</p>
					</div>
				</DropdownMenuLabel>
				<DropdownMenuSeparator />
				<DropdownMenuItem asChild>
					<Link href={dashboardHref}>
						<LayoutDashboardIcon className="size-4" />
						Go to dashboard
					</Link>
				</DropdownMenuItem>
				<DropdownMenuSeparator />
				<DropdownMenuItem onClick={handleLogout} disabled={isLoading}>
					<LogOutIcon className="size-4" />
					{isLoading ? 'Signing out...' : 'Log out'}
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
