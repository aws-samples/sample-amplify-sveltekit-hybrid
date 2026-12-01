<!--
	Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
	SPDX-License-Identifier: MIT-0
-->

<script lang="ts">
	import '../app.css';
	import { page } from '$app/state';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	const links = [
		{ href: '/', label: 'Home' },
		{ href: '/features', label: 'Features' },
		{ href: '/about', label: 'About' },
		{ href: '/deals', label: 'Deals' },
		{ href: '/contact', label: 'Contact' }
	];
</script>

<div class="site">
	<header>
		<div class="container header-inner">
			<a class="brand" href="/">AnyCompany Retail</a>
			<nav aria-label="Main">
				<ul>
					{#each links as link (link.href)}
						<li>
							<a
								href={link.href}
								aria-current={page.url.pathname === link.href ? 'page' : undefined}
							>
								{link.label}
							</a>
						</li>
					{/each}
				</ul>
			</nav>
		</div>
	</header>

	<main class="container">
		{@render children()}
	</main>

	<footer>
		<div class="container">
			<p>AnyCompany Retail is a fictional company used to demonstrate AWS Amplify.</p>
		</div>
	</footer>
</div>

<style>
	.site {
		display: flex;
		flex-direction: column;
		min-height: 100dvh;
	}

	.container {
		width: 100%;
		max-width: var(--max-width);
		margin: 0 auto;
		padding-inline: var(--space-3);
	}

	header {
		border-bottom: 1px solid var(--color-border);
	}

	.header-inner {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-2) var(--space-4);
		padding-block: var(--space-3);
	}

	.brand {
		font-size: 1.25rem;
		font-weight: 700;
		color: var(--color-text);
		text-decoration: none;
	}

	nav ul {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-1) var(--space-3);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	nav a {
		color: var(--color-text);
		text-decoration: none;
	}

	nav a:hover,
	nav a[aria-current='page'] {
		color: var(--color-accent);
		text-decoration: underline;
		text-underline-offset: 4px;
	}

	main {
		flex: 1;
		padding-block: var(--space-5);
	}

	footer {
		border-top: 1px solid var(--color-border);
		background: var(--color-surface);
		color: var(--color-text-muted);
		font-size: 0.875rem;
	}

	footer p {
		margin: 0;
		padding-block: var(--space-4);
	}
</style>
