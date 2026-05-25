'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
	Field,
	FieldDescription,
	FieldGroup,
	FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { useLoginMutation } from '@/store/features/auth/auth-api';
import { getSession } from 'next-auth/react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';
import { toast } from 'sonner';

export function LoginForm({
	className,
	...props
}: React.ComponentProps<'div'>) {
	const router = useRouter();
	const [login, { isLoading }] = useLoginMutation();
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');

	const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		try {
			await login({ email, password }).unwrap();
			const session = await getSession();
			const isAdmin = session?.user?.role === 'admin';
			toast.success('Welcome back!');
			router.push(isAdmin ? '/dashboard' : '/dashboard/create');
			router.refresh();
		} catch (err) {
			const message =
				(err as { data?: { message?: string } })?.data?.message ??
				'Invalid email or password';
			toast.error(message);
		}
	};

	return (
		<div
			className={cn('flex flex-col gap-6 max-w-md mx-auto', className)}
			{...props}
		>
			<Card className="overflow-hidden p-0">
				<CardContent>
					<form className="p-6 md:p-8" onSubmit={handleSubmit}>
						<FieldGroup>
							<div className="flex flex-col items-center gap-2 text-center">
								<h1 className="text-2xl font-bold">Welcome back</h1>
								<p className="text-balance text-muted-foreground">
									Sign in to your account
								</p>
							</div>
							<Field>
								<FieldLabel htmlFor="email">Email</FieldLabel>
								<Input
									id="email"
									type="email"
									placeholder="m@example.com"
									value={email}
									onChange={(e) => setEmail(e.target.value)}
									required
									disabled={isLoading}
								/>
							</Field>
							<Field>
								<FieldLabel htmlFor="password">Password</FieldLabel>
								<Input
									id="password"
									type="password"
									value={password}
									onChange={(e) => setPassword(e.target.value)}
									required
									disabled={isLoading}
								/>
							</Field>
							<Button type="submit" className="w-full" disabled={isLoading}>
								{isLoading ? 'Signing in...' : 'Sign in'}
							</Button>
							<p className="text-center text-sm text-muted-foreground">
								Don&apos;t have an account?{' '}
								<Link
									href="/auth?tab=register"
									className="underline underline-offset-2"
								>
									Create one
								</Link>
							</p>
						</FieldGroup>
					</form>
				</CardContent>
			</Card>
			<FieldDescription className="px-6 text-center">
				By continuing, you agree to our Terms of Service and Privacy Policy.
			</FieldDescription>
		</div>
	);
}
