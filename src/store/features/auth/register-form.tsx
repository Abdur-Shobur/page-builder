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
import { useRegisterMutation } from '@/store/features/auth/auth-api';
import { signIn } from 'next-auth/react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';
import { toast } from 'sonner';

export function RegisterForm({
	className,
	...props
}: React.ComponentProps<'div'>) {
	const router = useRouter();
	const [register, { isLoading }] = useRegisterMutation();
	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [phone, setPhone] = useState('');

	const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		try {
			await register({
				name,
				email,
				password,
				...(phone.trim() && { phone: phone.trim() }),
			}).unwrap();

			const signInResult = await signIn('credentials', {
				email,
				password,
				redirect: false,
			});

			if (signInResult?.error) {
				toast.success('Account created! Please sign in.');
				router.push('/auth?tab=login');
				return;
			}

			toast.success('Welcome! Use the page builder to create your own layout.');
			router.push('/dashboard/create');
			router.refresh();
		} catch (err) {
			const message =
				(err as { data?: { message?: string } })?.data?.message ??
				'Registration failed. Please try again.';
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
								<h1 className="text-2xl font-bold">Create an account</h1>
								<p className="text-balance text-muted-foreground">
									Sign up to build your own pages using blocks from our library
								</p>
							</div>

							<Field>
								<FieldLabel htmlFor="name">Name</FieldLabel>
								<Input
									id="name"
									type="text"
									placeholder="John Doe"
									value={name}
									onChange={(e) => setName(e.target.value)}
									required
									disabled={isLoading}
								/>
							</Field>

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
									minLength={6}
									disabled={isLoading}
								/>
							</Field>

							<Field>
								<FieldLabel htmlFor="phone">
									Phone <span className="text-muted-foreground">(optional)</span>
								</FieldLabel>
								<Input
									id="phone"
									type="tel"
									placeholder="+1 234 567 8900"
									value={phone}
									onChange={(e) => setPhone(e.target.value)}
									disabled={isLoading}
								/>
							</Field>

							<Button type="submit" className="w-full" disabled={isLoading}>
								{isLoading ? 'Creating account...' : 'Create account'}
							</Button>

							<p className="text-center text-sm text-muted-foreground">
								Already have an account?{' '}
								<Link
									href="/auth?tab=login"
									className="underline underline-offset-2"
								>
									Sign in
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
