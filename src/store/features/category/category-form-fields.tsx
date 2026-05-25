'use client';

import { Controller, type Control } from 'react-hook-form';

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

import type { CategoryFormValues } from './category-schema';

export function CategoryFormFields({
	control,
	formId,
}: {
	control: Control<CategoryFormValues>;
	formId: string;
}) {
	return (
		<FieldGroup>
			<Controller
				name="name"
				control={control}
				render={({ field, fieldState }) => (
					<Field data-invalid={fieldState.invalid}>
						<FieldLabel htmlFor={`${formId}-name`}>Category Name</FieldLabel>
						<Input
							{...field}
							id={`${formId}-name`}
							placeholder="Electronics"
							autoComplete="off"
							aria-invalid={fieldState.invalid}
						/>
						{fieldState.invalid && (
							<FieldError errors={[fieldState.error]} />
						)}
					</Field>
				)}
			/>

			<div className="grid gap-3 grid-cols-1 md:grid-cols-2">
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
								<SelectContent>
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
					name="order"
					control={control}
					render={({ field, fieldState }) => (
						<Field data-invalid={fieldState.invalid}>
							<FieldLabel htmlFor={`${formId}-order`}>Display Order</FieldLabel>
							<Input
								{...field}
								id={`${formId}-order`}
								type="number"
								min={0}
								placeholder="0"
								onChange={(e) =>
									field.onChange(
										e.target.value === '' ? 0 : Number(e.target.value)
									)
								}
								aria-invalid={fieldState.invalid}
							/>
							{fieldState.invalid && (
								<FieldError errors={[fieldState.error]} />
							)}
						</Field>
					)}
				/>
			</div>

			<Controller
				name="description"
				control={control}
				render={({ field, fieldState }) => (
					<Field data-invalid={fieldState.invalid}>
						<FieldLabel htmlFor={`${formId}-description`}>
							Description
						</FieldLabel>
						<InputGroup>
							<InputGroupTextarea
								{...field}
								id={`${formId}-description`}
								rows={5}
								className="min-h-24 resize-none"
								placeholder="Write category description..."
								aria-invalid={fieldState.invalid}
							/>
							<InputGroupAddon align="block-end">
								<InputGroupText className="tabular-nums">
									{field.value.length}/100
								</InputGroupText>
							</InputGroupAddon>
						</InputGroup>
						{fieldState.invalid && (
							<FieldError errors={[fieldState.error]} />
						)}
					</Field>
				)}
			/>
		</FieldGroup>
	);
}
