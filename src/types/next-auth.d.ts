import 'next-auth';
import 'next-auth/jwt';

import type { UserRole } from '@/lib/auth-roles';

declare module 'next-auth' {
	interface Session {
		user: {
			id: string;
			name?: string | null;
			email?: string | null;
			image?: string | null;
			phone?: string | null;
			role: UserRole;
		};
	}

	interface User {
		id: string;
		phone?: string | null;
		role: UserRole;
	}
}

declare module 'next-auth/jwt' {
	interface JWT {
		id?: string;
		phone?: string | null;
		role?: UserRole;
	}
}
