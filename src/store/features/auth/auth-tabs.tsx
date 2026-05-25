'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LoginForm } from '@/store/features/auth/login-form';
import { RegisterForm } from '@/store/features/auth/register-form';
import { useRouter, useSearchParams } from 'next/navigation';

export function AuthTabs({ defaultTab }: { defaultTab: 'login' | 'register' }) {
	const router = useRouter();
	const searchParams = useSearchParams();
	const tab = searchParams.get('tab') === 'register' ? 'register' : defaultTab;

	const onTabChange = (value: string) => {
		router.replace(`/auth?tab=${value}`, { scroll: false });
	};

	return (
		<Tabs value={tab} onValueChange={onTabChange} className="w-full max-w-md">
			<TabsList className="grid w-full grid-cols-2">
				<TabsTrigger value="login">Sign in</TabsTrigger>
				<TabsTrigger value="register">Register</TabsTrigger>
			</TabsList>
			<TabsContent value="login" className="mt-6">
				<LoginForm />
			</TabsContent>
			<TabsContent value="register" className="mt-6">
				<RegisterForm />
			</TabsContent>
		</Tabs>
	);
}
