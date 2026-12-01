<!--
	Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
	SPDX-License-Identifier: MIT-0
-->

<script lang="ts">
	import { enhance, type SubmitFunction } from '$app/forms';
	import { tick } from 'svelte';
	import RouteBadge from '#lib/RouteBadge.svelte';
	import type { PageProps } from './$types';

	let { form }: PageProps = $props();

	// After a failed enhanced submit, focus stays on the submit button. Move it to the
	// first invalid field so keyboard and screen reader users land on the error.
	const focusFirstError: SubmitFunction = () => async ({ formElement, update }) => {
		await update();
		await tick();
		formElement.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
	};
</script>

<svelte:head>
	<title>Get in touch | AnyCompany Retail</title>
</svelte:head>

<RouteBadge type="server" />
<h1>Get in touch</h1>
<p class="lead">Questions about an order or a product? Send us a message.</p>

<!-- The status container stays in the DOM so screen readers announce the message when it appears. -->
<div role="status">
	{#if form?.success}
		<p class="success">
			Thanks! Your message passed validation. This sample doesn't send or store it.
		</p>
	{/if}
</div>

<!--
	novalidate turns off the browser's own checks (required and type="email"), so an
	invalid form reaches the server and you see the errors from the form action in
	+page.server.ts. Without it, the browser blocks the submit and shows its own tooltip.
	maxlength is not one of those checks: the browser still stops typing at the limit.
-->
<form method="POST" novalidate use:enhance={focusFirstError}>
	<p class="hint">All fields are required.</p>

	<div class="field">
		<label for="name">Name</label>
		<p class="hint" id="name-hint">Up to 100 characters.</p>
		<input
			id="name"
			name="name"
			autocomplete="name"
			maxlength="100"
			required
			value={form?.values?.name ?? ''}
			aria-invalid={form?.errors?.name ? 'true' : 'false'}
			aria-describedby={form?.errors?.name ? 'name-hint name-error' : 'name-hint'}
		/>
		{#if form?.errors?.name}<p class="error" id="name-error">{form.errors.name}</p>{/if}
	</div>

	<div class="field">
		<label for="email">Email</label>
		<input
			id="email"
			name="email"
			type="email"
			autocomplete="email"
			maxlength="254"
			required
			value={form?.values?.email ?? ''}
			aria-invalid={form?.errors?.email ? 'true' : 'false'}
			aria-describedby={form?.errors?.email ? 'email-error' : undefined}
		/>
		{#if form?.errors?.email}<p class="error" id="email-error">{form.errors.email}</p>{/if}
	</div>

	<div class="field">
		<label for="message">Message</label>
		<p class="hint" id="message-hint">Between 10 and 2000 characters.</p>
		<textarea
			id="message"
			name="message"
			rows="6"
			maxlength="2000"
			required
			value={form?.values?.message ?? ''}
			aria-invalid={form?.errors?.message ? 'true' : 'false'}
			aria-describedby={form?.errors?.message ? 'message-hint message-error' : 'message-hint'}
		></textarea>
		{#if form?.errors?.message}<p class="error" id="message-error">{form.errors.message}</p>{/if}
	</div>

	<button type="submit">Send message</button>
</form>

<style>
	.lead {
		font-size: 1.125rem;
		color: var(--color-text-muted);
	}

	form {
		display: grid;
		gap: var(--space-4);
		max-width: 36rem;
		margin-top: var(--space-5);
	}

	.field {
		display: grid;
		gap: var(--space-1);
	}

	label {
		font-weight: 600;
	}

	input,
	textarea {
		width: 100%;
		padding: var(--space-2) var(--space-3);
		border: 1px solid var(--color-text-muted);
		border-radius: var(--radius-sm);
		font: inherit;
		color: var(--color-text);
		background: var(--color-bg);
	}

	[aria-invalid='true'] {
		border-color: var(--color-error);
	}

	.hint {
		margin: 0;
		font-size: 0.875rem;
		color: var(--color-text-muted);
	}

	.error {
		margin: 0;
		font-size: 0.875rem;
		color: var(--color-error);
	}

	.success {
		padding: var(--space-3);
		border-left: 4px solid var(--color-accent);
		border-radius: var(--radius-sm);
		background: var(--color-surface);
	}

	button {
		justify-self: start;
		padding: var(--space-2) var(--space-4);
		border: 2px solid var(--color-accent);
		border-radius: var(--radius-md);
		font: inherit;
		font-weight: 600;
		color: var(--color-on-accent);
		background: var(--color-accent);
		cursor: pointer;
	}
</style>
