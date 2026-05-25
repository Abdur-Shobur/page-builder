import { User } from '@/models/User';

/** This project has one site owner (admin). Everyone else is a library consumer. */
export async function setProjectAdmin(email: string) {
	const normalizedEmail = email.toLowerCase().trim();

	await User.updateMany(
		{ email: { $ne: normalizedEmail }, role: 'admin' },
		{ role: 'user' }
	);

	return normalizedEmail;
}

export async function getProjectAdmin() {
	return User.findOne({ role: 'admin' }).select('name email');
}
