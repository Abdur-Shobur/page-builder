export interface iCategory {
	id: string;
	name: string;
	description?: string;
	status: 'active' | 'inactive' | 'archived';
	order: number;
}
