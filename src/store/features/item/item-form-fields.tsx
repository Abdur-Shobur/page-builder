'use client';

import {
	Controller,
	useFieldArray,
	useWatch,
	type Control,
	type UseFormSetValue,
} from 'react-hook-form';

import { Button } from '@/components/ui/button';
import {
	Field,
	FieldError,
	FieldGroup,
	FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import {
	InputGroup,
	InputGroupAddon,
	InputGroupText,
	InputGroupTextarea,
} from '@/components/ui/input-group';
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select';
import { useGetCategoriesQuery } from '@/store/features/category/category-api';
import { Trash2Icon } from 'lucide-react';

import { ImageUpload } from './image-upload';
import type { ItemFormValues } from './item-schema';

export function ItemFormFields({
	control,
	formId,
	lockItemType,
	setValue,
}: {
	control: Control<ItemFormValues>;
	formId: string;
	lockItemType?: boolean;
	setValue?: UseFormSetValue<ItemFormValues>;
}) {
	const { data: categories = [], isLoading: categoriesLoading } =
		useGetCategoriesQuery();

	const itemType = useWatch({ control, name: 'item_type' });

	const { fields, append, remove } = useFieldArray({
		control,
		name: 'code',
	});

	return (
		<FieldGroup>
			<Controller
				name="image"
				control={control}
				render={({ field, fieldState }) => (
					<Field data-invalid={fieldState.invalid}>
						<FieldLabel>Item Image</FieldLabel>
						<ImageUpload
							value={field.value}
							onChange={field.onChange}
							disabled={categoriesLoading}
						/>
						{fieldState.invalid && (
							<FieldError errors={[fieldState.error]} />
						)}
					</Field>
				)}
			/>

			<div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
				<Controller
					name="name"
					control={control}
					render={({ field, fieldState }) => (
						<Field data-invalid={fieldState.invalid}>
							<FieldLabel htmlFor={`${formId}-name`}>Name</FieldLabel>
							<Input
								{...field}
								id={`${formId}-name`}
								placeholder="Item name"
							/>
							{fieldState.invalid && (
								<FieldError errors={[fieldState.error]} />
							)}
						</Field>
					)}
				/>

				{!lockItemType ? (
					<Controller
						name="item_type"
						control={control}
						render={({ field, fieldState }) => (
							<Field data-invalid={fieldState.invalid}>
								<FieldLabel>Item Type</FieldLabel>
								<Select value={field.value} onValueChange={field.onChange}>
									<SelectTrigger>
										<SelectValue placeholder="Select type" />
									</SelectTrigger>
									<SelectContent position="popper">
										<SelectItem value="template">Template</SelectItem>
										<SelectItem value="page">Page</SelectItem>
										<SelectItem value="section">Section</SelectItem>
									</SelectContent>
								</Select>
								{fieldState.invalid && (
									<FieldError errors={[fieldState.error]} />
								)}
							</Field>
						)}
					/>
				) : (
					<Field>
						<FieldLabel>Item Type</FieldLabel>
						<Input
							value={itemType}
							readOnly
							disabled
							className="capitalize bg-muted"
						/>
					</Field>
				)}

				<Controller
					name="category_id"
					control={control}
					render={({ field, fieldState }) => (
						<Field data-invalid={fieldState.invalid}>
							<FieldLabel>Category</FieldLabel>
							<Select
								value={field.value}
								onValueChange={field.onChange}
								disabled={categoriesLoading || categories.length === 0}
							>
								<SelectTrigger>
									<SelectValue
										placeholder={
											categoriesLoading
												? 'Loading categories...'
												: categories.length === 0
													? 'No categories — create one first'
													: 'Select category'
										}
									/>
								</SelectTrigger>
								<SelectContent position="popper">
									{categories.map((cat) => (
										<SelectItem key={cat.id} value={cat.id}>
											{cat.name}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
							{fieldState.invalid && (
								<FieldError errors={[fieldState.error]} />
							)}
						</Field>
					)}
				/>

				<Controller
					name="order"
					control={control}
					render={({ field, fieldState }) => (
						<Field data-invalid={fieldState.invalid}>
							<FieldLabel htmlFor={`${formId}-order`}>Order</FieldLabel>
							<Input
								id={`${formId}-order`}
								type="number"
								min={0}
								value={field.value}
								onChange={(e) =>
									field.onChange(
										e.target.value === '' ? 0 : Number(e.target.value)
									)
								}
							/>
							{fieldState.invalid && (
								<FieldError errors={[fieldState.error]} />
							)}
						</Field>
					)}
				/>

				<Controller
					name="status"
					control={control}
					render={({ field, fieldState }) => (
						<Field data-invalid={fieldState.invalid}>
							<FieldLabel>Status</FieldLabel>
							<Select value={field.value} onValueChange={field.onChange}>
								<SelectTrigger>
									<SelectValue placeholder="Select status" />
								</SelectTrigger>
								<SelectContent position="popper">
									<SelectItem value="privet">Private</SelectItem>
									<SelectItem value="active">Active</SelectItem>
									<SelectItem value="inactive">Inactive</SelectItem>
									<SelectItem value="archived">Archived</SelectItem>
								</SelectContent>
							</Select>
							{fieldState.invalid && (
								<FieldError errors={[fieldState.error]} />
							)}
						</Field>
					)}
				/>

				<Controller
					name="live_url"
					control={control}
					render={({ field, fieldState }) => (
						<Field data-invalid={fieldState.invalid}>
							<FieldLabel htmlFor={`${formId}-live-url`}>
								Live URL <span className="text-muted-foreground">(optional)</span>
							</FieldLabel>
							<Input
								{...field}
								id={`${formId}-live-url`}
								placeholder="https://example.com"
							/>
							{fieldState.invalid && (
								<FieldError errors={[fieldState.error]} />
							)}
						</Field>
					)}
				/>
			</div>

			<div className="space-y-4">
				<div className="flex items-center justify-between">
					<FieldLabel>Code Files</FieldLabel>
					<Button
						type="button"
						variant="outline"
						size="sm"
						onClick={() => append({ path: '', value: '' })}
					>
						Add Code
					</Button>
				</div>

				{fields.map((item, index) => (
					<div
						key={item.id}
						className="relative space-y-3 rounded-lg border p-4"
					>
						<Controller
							name={`code.${index}.path`}
							control={control}
							render={({ field, fieldState }) => (
								<Field data-invalid={fieldState.invalid}>
									<FieldLabel>Path</FieldLabel>
									<Input {...field} placeholder="src/index.ts" />
									{fieldState.invalid && (
										<FieldError errors={[fieldState.error]} />
									)}
								</Field>
							)}
						/>

						<Controller
							name={`code.${index}.value`}
							control={control}
							render={({ field, fieldState }) => (
								<Field data-invalid={fieldState.invalid}>
									<FieldLabel>Code</FieldLabel>
									<InputGroup>
										<InputGroupTextarea
											{...field}
											rows={5}
											className="min-h-24 resize-none font-mono text-sm"
										/>
										<InputGroupAddon align="block-end">
											<InputGroupText>
												{field.value?.length ?? 0} chars
											</InputGroupText>
										</InputGroupAddon>
									</InputGroup>
									{fieldState.invalid && (
										<FieldError errors={[fieldState.error]} />
									)}
								</Field>
							)}
						/>

						<Button
							type="button"
							size="icon"
							variant="destructive"
							onClick={() => remove(index)}
							className="absolute top-2 right-2"
							disabled={fields.length === 1}
						>
							<Trash2Icon className="size-4" />
							<span className="sr-only">Remove</span>
						</Button>
					</div>
				))}
			</div>

			<div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
				<Controller
					name="description"
					control={control}
					render={({ field, fieldState }) => (
						<Field data-invalid={fieldState.invalid}>
							<FieldLabel htmlFor={`${formId}-description`}>
								Description{' '}
								<span className="text-muted-foreground">(optional)</span>
							</FieldLabel>
							<InputGroup>
								<InputGroupTextarea
									{...field}
									id={`${formId}-description`}
									rows={5}
									className="min-h-24 resize-none"
								/>
								<InputGroupAddon align="block-end">
									<InputGroupText>
										{field.value?.length ?? 0}/200
									</InputGroupText>
								</InputGroupAddon>
							</InputGroup>
							{fieldState.invalid && (
								<FieldError errors={[fieldState.error]} />
							)}
						</Field>
					)}
				/>

				<Controller
					name="install_process"
					control={control}
					render={({ field, fieldState }) => (
						<Field data-invalid={fieldState.invalid}>
							<FieldLabel htmlFor={`${formId}-install`}>
								Install Process
							</FieldLabel>
							<InputGroup>
								<InputGroupTextarea
									{...field}
									id={`${formId}-install`}
									rows={5}
									className="min-h-24 resize-none"
									placeholder="Steps to install this item..."
								/>
								<InputGroupAddon align="block-end">
									<InputGroupText>
										{field.value?.length ?? 0} chars
									</InputGroupText>
								</InputGroupAddon>
							</InputGroup>
							{fieldState.invalid && (
								<FieldError errors={[fieldState.error]} />
							)}
						</Field>
					)}
				/>
			</div>
		</FieldGroup>
	);
}
