<!--
	Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
	SPDX-License-Identifier: MIT-0
-->

<script lang="ts">
	import RouteBadge from '#lib/RouteBadge.svelte';

	const benefits = [
		{ title: 'Fast shipping', text: 'Orders leave our warehouse quickly and arrive ready to use.' },
		{ title: 'Easy returns', text: 'Start a return online and send it back with a prepaid label.' },
		{ title: 'Friendly support', text: 'Our support team answers your questions by chat and email.' },
		{ title: 'Rewards program', text: 'Earn points on every order and use them on your next purchase.' },
		{ title: 'Secure payment', text: 'Pay with the method you prefer through an encrypted checkout.' },
		{ title: 'Order tracking', text: 'Follow each order from our warehouse to your door.' }
	];
</script>

<svelte:head>
	<title>Why shop with us | AnyCompany Retail</title>
</svelte:head>

<RouteBadge type="static" />
<h1>Why shop with AnyCompany Retail</h1>
<p class="lead">Everything we do is meant to make shopping online simple.</p>

<ul class="benefits" role="list">
	{#each benefits as benefit (benefit.title)}
		<li>
			<h2>{benefit.title}</h2>
			<p>{benefit.text}</p>
		</li>
	{/each}
</ul>

<style>
	.lead {
		font-size: 1.125rem;
		color: var(--color-text-muted);
	}

	.benefits {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
		gap: var(--space-4);
		margin: var(--space-5) 0 0;
		padding: 0;
		list-style: none;
	}

	li {
		padding: var(--space-4);
		border-top: 4px solid var(--color-accent);
		border-radius: var(--radius-md);
		background: var(--color-surface);
	}

	h2 {
		font-size: 1.25rem;
		margin-bottom: var(--space-2);
	}

	p {
		margin: 0;
	}
</style>
