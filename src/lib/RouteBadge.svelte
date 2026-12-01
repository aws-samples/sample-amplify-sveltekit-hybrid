<!--
	Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
	SPDX-License-Identifier: MIT-0
-->

<script lang="ts">
	// Labels the page as static or rendered on the server. Keep `type` in sync with
	// the page's `prerender` option.
	let { type }: { type: 'static' | 'server' } = $props();
</script>

<p class="badge {type}">{type === 'static' ? 'Static page' : 'Rendered on the server'}</p>

<style>
	.badge {
		display: inline-block;
		margin: 0 0 var(--space-3);
		padding: var(--space-1) var(--space-3);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-pill);
		font-size: 0.875rem;
		font-weight: 600;
		color: var(--color-text-muted);
		background: var(--color-surface);
	}

	.server {
		border-color: var(--color-accent);
		color: var(--color-accent);
		background: var(--color-bg);
	}
</style>
