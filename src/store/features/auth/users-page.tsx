'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useGetUsersQuery } from '@/store/features/auth/users-api';

export function UsersPage() {
	const { data: users = [], isLoading, isError, refetch } = useGetUsersQuery();

	return (
		<div className="flex flex-col gap-6 px-4 py-6 lg:px-6">
			<div>
				<h1 className="text-2xl font-bold tracking-tight">Users</h1>
				<p className="text-sm text-muted-foreground">
					People who signed up to use the page builder (you are the only admin).
				</p>
			</div>

			{isLoading ? (
				<div className="space-y-3">
					{Array.from({ length: 4 }).map((_, i) => (
						<Skeleton key={i} className="h-16 w-full rounded-lg" />
					))}
				</div>
			) : isError ? (
				<Card>
					<CardContent className="flex flex-col items-center gap-3 py-10">
						<p className="text-sm text-muted-foreground">Failed to load users.</p>
						<Button variant="outline" size="sm" onClick={() => refetch()}>
							Retry
						</Button>
					</CardContent>
				</Card>
			) : (
				<Card>
					<CardHeader>
						<CardTitle>All users</CardTitle>
						<CardDescription>{users.length} total</CardDescription>
					</CardHeader>
					<CardContent className="divide-y">
						{users.map((user) => (
							<div
								key={user.id}
								className="flex flex-col gap-2 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
							>
								<div>
									<p className="font-medium">{user.name}</p>
									<p className="text-sm text-muted-foreground">{user.email}</p>
								</div>
								<Badge variant={user.role === 'admin' ? 'default' : 'outline'}>
									{user.role}
								</Badge>
							</div>
						))}
					</CardContent>
				</Card>
			)}
		</div>
	);
}
