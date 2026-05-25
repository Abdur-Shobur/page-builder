'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import * as z from 'zod';

import { Button } from '@/components/ui/button';

import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from '@/components/ui/dialog';

import {
	Field,
	FieldDescription,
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
import { useState } from 'react';

const formSchema = z.object({
	name: z
		.string()
		.min(3, 'Crud name must be at least 3 characters.')
		.max(30, 'Crud name must be at most 30 characters.'),

	description: z
		.string()
		.min(10, 'Description must be at least 10 characters.')
		.max(100, 'Description must be at most 100 characters.'),
});

type CrudFormValues = z.infer<typeof formSchema>;

export function CrudCreateModal() {
	const [open, setOpen] = useState(false);
	const form = useForm<CrudFormValues>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			name: '',
			description: '',
		},
	});

	function onSubmit(data: CrudFormValues) {
		console.log(data);

		toast.success('Crud created successfully!', {
			description: (
				<pre className="mt-2 w-[320px] overflow-x-auto rounded-md bg-code p-4 text-code-foreground">
					<code>{JSON.stringify(data, null, 2)}</code>
				</pre>
			),
			position: 'bottom-right',
		});

		form.reset();
	}

	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogTrigger asChild>
				<Button variant="default">Create Crud</Button>
			</DialogTrigger>
			<DialogContent className="sm:max-w-lg max-h-[80vh] overflow-y-auto">
				<DialogHeader>
					<DialogTitle>Create Crud</DialogTitle>

					<DialogDescription>
						Add a new Crud for your application.
					</DialogDescription>
				</DialogHeader>

				<form id="create-Crud-form" onSubmit={form.handleSubmit(onSubmit)}>
					<FieldGroup>
						{/* Crud NAME */}
						<Controller
							name="name"
							control={form.control}
							render={({ field, fieldState }) => (
								<Field data-invalid={fieldState.invalid}>
									<FieldLabel htmlFor="Crud-name">Crud Name</FieldLabel>

									<Input
										{...field}
										id="Crud-name"
										placeholder="Electronics"
										autoComplete="off"
										aria-invalid={fieldState.invalid}
									/>

									<FieldDescription>
										This will be displayed publicly.
									</FieldDescription>

									{fieldState.invalid && (
										<FieldError errors={[fieldState.error]} />
									)}
								</Field>
							)}
						/>

						{/* DESCRIPTION */}
						<Controller
							name="description"
							control={form.control}
							render={({ field, fieldState }) => (
								<Field data-invalid={fieldState.invalid}>
									<FieldLabel htmlFor="Crud-description">
										Description
									</FieldLabel>

									<InputGroup>
										<InputGroupTextarea
											{...field}
											id="Crud-description"
											rows={5}
											className="min-h-24 resize-none"
											placeholder="Write Crud description..."
											aria-invalid={fieldState.invalid}
										/>

										<InputGroupAddon align="block-end">
											<InputGroupText className="tabular-nums">
												{field.value.length}/100
											</InputGroupText>
										</InputGroupAddon>
									</InputGroup>

									<FieldDescription>
										Short description about this Crud.
									</FieldDescription>

									{fieldState.invalid && (
										<FieldError errors={[fieldState.error]} />
									)}
								</Field>
							)}
						/>
					</FieldGroup>
				</form>

				<DialogFooter>
					<Button
						type="button"
						variant="outline"
						onClick={() => {
							form.reset();
							setOpen(false);
						}}
					>
						Cancel
					</Button>

					<Button type="submit" form="create-Crud-form">
						Create Crud
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
