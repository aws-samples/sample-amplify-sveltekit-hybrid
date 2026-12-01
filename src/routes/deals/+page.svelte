<!--
	Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
	SPDX-License-Identifier: MIT-0
-->

<script lang="ts">
	import RouteBadge from '#lib/RouteBadge.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Today's deals | AnyCompany Retail</title>
</svelte:head>

<RouteBadge type="server" />
<h1>Today's deals</h1>
<p class="lead">{data.date} (UTC). The deals change every day.</p>

<ul class="deals" role="list">
	{#each data.deals as deal (deal.name)}
		<li class="deal">
			<div class="swatch" aria-hidden="true"></div>
			<p class="category">{deal.category}</p>
			<h2>{deal.name}</h2>
			<p class="discount">{deal.discount}</p>
		</li>
	{/each}
</ul>

<p class="rendered">Rendered at {data.renderedAt}</p>

<style>
	.lead {
		font-size: 1.125rem;
		color: var(--color-text-muted);
	}

	.deals {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
		gap: var(--space-4);
		margin: var(--space-5) 0;
		padding: 0;
		list-style: none;
	}

	.deal {
		padding-bottom: var(--space-3);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
		overflow: hidden;
	}

	.deal > :not(.swatch) {
		margin-inline: var(--space-3);
	}

	.swatch {
		height: 6rem;
		margin-bottom: var(--space-3);
		background: repeating-linear-gradient(
			135deg,
			var(--color-accent) 0 1rem,
			color-mix(in srgb, var(--color-accent) 70%, var(--color-bg)) 1rem 2rem
		);
	}

	.category {
		margin-bottom: var(--space-1);
		font-size: 0.875rem;
		color: var(--color-text-muted);
	}

	h2 {
		font-size: 1.25rem;
		margin-bottom: var(--space-2);
	}

	.discount {
		margin-bottom: 0;
		font-weight: 700;
		color: var(--color-accent);
	}

	.rendered {
		font-size: 0.875rem;
		color: var(--color-text-muted);
	}
</style>
