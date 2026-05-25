'use client';

import { Card, CardContent } from '@/components/ui/card';
import { useState } from 'react';
import { CrudCreateModal } from './crud-create-modal';
import { CrudDeleteModal } from './crud-delete';
import { CrudEditModal } from './crud-edit-modal';
import { iCrud } from './crud-type';

export default function CategoriesPage() {
	const [categories, setCategories] = useState<iCrud[]>([
		{
			id: '1',
			name: 'Electronics',
			description: 'Devices and gadgets',
		},
		{
			id: '2',
			name: 'Fashion',
			description: 'Clothing items',
		},
	]);

	return (
		<div className="p-6">
			<div className="mb-6 flex items-center justify-between">
				<h1 className="text-2xl font-bold">Categories</h1>

				<CrudCreateModal />
			</div>

			<div className="grid gap-4 md:grid-cols-3">
				{categories.map((item) => (
					<Card key={item.id}>
						<CardContent className="p-4">
							<h2 className="text-lg font-semibold">{item.name}</h2>

							<p className="mt-2 text-sm text-muted-foreground">
								{item.description}
							</p>

							<div className="mt-4 flex gap-2">
								<CrudEditModal item={item} />
								<CrudDeleteModal item={item} />
							</div>
						</CardContent>
					</Card>
				))}
			</div>
		</div>
	);
}
