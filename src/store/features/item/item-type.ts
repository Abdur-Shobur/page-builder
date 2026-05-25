export type ItemType = 'template' | 'page' | 'section';

export interface iItemCode {
	path: string;
	value: string;
}

export interface iItem {
	id: string;
	name: string;
	description?: string;
	status: 'privet' | 'active' | 'inactive' | 'archived';
	order: number;
	code: iItemCode[];
	image: string;
	install_process: string;
	category_id: string;
	categoryName?: string;
	item_type: ItemType;
	live_url: string;
}
