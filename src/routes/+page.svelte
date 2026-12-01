<!--
	Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
	SPDX-License-Identifier: MIT-0
-->

<script lang="ts">
	import RouteBadge from '#lib/RouteBadge.svelte';

	// Each card gets a CSS shape instead of a photo.
	const categories = [
		{ name: 'Home', text: 'Bedding, lighting, and storage for every room.', shape: 'circle' },
		{ name: 'Outdoors', text: 'Gear for the backyard, the campsite, and the trail.', shape: 'triangle' },
		{ name: 'Electronics', text: 'Headphones, chargers, and smart home devices.', shape: 'square' },
		{ name: 'Kitchen', text: 'Cookware, small appliances, and tableware.', shape: 'pill' }
	];
</script>

<svelte:head>
	<title>AnyCompany Retail</title>
</svelte:head>

<section class="hero">
	<RouteBadge type="static" />
	<h1>Everyday essentials, delivered to your door</h1>
	<p class="subtitle">Shop home, outdoor, electronics, and kitchen goods from one online store.</p>
	<div class="actions">
		<a class="button primary" href="/deals">See today's deals</a>
		<a class="button secondary" href="/contact">Contact us</a>
	</div>
</section>

<section aria-labelledby="categories-heading">
	<h2 id="categories-heading">Featured categories</h2>
	<ul class="cards" role="list">
		{#each categories as category (category.name)}
			<li class="card">
				<div class="swatch" aria-hidden="true"><span class={category.shape}></span></div>
				<h3>{category.name}</h3>
				<p>{category.text}</p>
			</li>
		{/each}
	</ul>
</section>

<style>
	.hero {
		padding-block: var(--space-4) var(--space-6);
	}

	h1 {
		font-size: clamp(2rem, 1.5rem + 2vw, 3rem);
		max-width: 20ch;
	}

	.subtitle {
		font-size: 1.125rem;
		color: var(--color-text-muted);
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-3);
		margin-top: var(--space-4);
	}

	.button {
		display: inline-block;
		padding: var(--space-2) var(--space-4);
		border: 2px solid var(--color-accent);
		border-radius: var(--radius-md);
		font-weight: 600;
		text-decoration: none;
	}

	.primary {
		background: var(--color-accent);
		color: var(--color-on-accent);
	}

	.secondary {
		background: var(--color-bg);
		color: var(--color-accent);
	}

	.button:hover {
		text-decoration: underline;
		text-underline-offset: 4px;
	}

	.cards {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
		gap: var(--space-4);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.card {
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
		overflow: hidden;
	}

	.card h3,
	.card p {
		margin-inline: var(--space-3);
	}

	.card h3 {
		margin-top: var(--space-3);
	}

	.card p {
		color: var(--color-text-muted);
	}

	.swatch {
		display: grid;
		place-items: center;
		height: 8rem;
		background: color-mix(in srgb, var(--color-accent) 15%, var(--color-bg));
	}

	.swatch span {
		width: 4rem;
		height: 4rem;
		background: var(--color-accent);
	}

	.circle {
		border-radius: 50%;
	}

	.triangle {
		clip-path: polygon(50% 0, 100% 100%, 0 100%);
	}

	.square {
		border-radius: var(--radius-sm);
		transform: rotate(12deg);
	}

	.swatch .pill {
		width: 6rem;
		height: 3rem;
		border-radius: var(--radius-pill);
	}
</style>
