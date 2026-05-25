import bcrypt from 'bcryptjs';

import { loadEnvFiles } from './load-env';
import { connectDB } from '../src/lib/mongodb';
import { setProjectAdmin } from '../src/lib/single-admin';
import { User } from '../src/models/User';

loadEnvFiles();

async function main() {
	const email = process.argv[2] ?? process.env.ADMIN_EMAIL;
	const password = process.argv[3] ?? process.env.ADMIN_PASSWORD;
	const name = process.argv[4] ?? process.env.ADMIN_NAME ?? 'Admin';

	if (!email || !password) {
		console.error(
			'Usage: npm run seed:admin -- <email> <password> [name]\nOr set ADMIN_EMAIL and ADMIN_PASSWORD in .env.local'
		);
		process.exit(1);
	}

	await connectDB();
	await setProjectAdmin(email);

	const normalizedEmail = email.toLowerCase().trim();
	const existing = await User.findOne({ email: normalizedEmail }).select('+password');

	if (existing) {
		existing.role = 'admin';
		existing.password = await bcrypt.hash(password, 12);
		await existing.save();
		console.log(`Project admin updated: ${normalizedEmail}`);
	} else {
		await User.create({
			name: name.trim(),
			email: normalizedEmail,
			password: await bcrypt.hash(password, 12),
			role: 'admin',
		});
		console.log(`Project admin created: ${normalizedEmail}`);
	}

	console.log('(Any previous admin accounts were changed to user role.)');

	process.exit(0);
}

main().catch((err) => {
	console.error(err);
	process.exit(1);
});
