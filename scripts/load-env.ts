import { existsSync, readFileSync } from 'fs';
import path from 'path';

/** Load .env.local then .env into process.env (for CLI scripts). */
export function loadEnvFiles() {
	const root = process.cwd();
	for (const file of ['.env.local', '.env']) {
		const envPath = path.join(root, file);
		if (!existsSync(envPath)) continue;

		const content = readFileSync(envPath, 'utf8');
		for (const line of content.split('\n')) {
			const trimmed = line.trim();
			if (!trimmed || trimmed.startsWith('#')) continue;

			const eq = trimmed.indexOf('=');
			if (eq === -1) continue;

			const key = trimmed.slice(0, eq).trim();
			let value = trimmed.slice(eq + 1).trim();

			if (
				(value.startsWith('"') && value.endsWith('"')) ||
				(value.startsWith("'") && value.endsWith("'"))
			) {
				value = value.slice(1, -1);
			}

			if (!(key in process.env)) {
				process.env[key] = value;
			}
		}
	}
}
