<!--
	Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
	SPDX-License-Identifier: MIT-0
-->

<script lang="ts">
	import RouteBadge from '#lib/RouteBadge.svelte';
</script>

<svelte:head>
	<title>About | AnyCompany Retail</title>
</svelte:head>

<RouteBadge type="static" />
<h1>About AnyCompany Retail</h1>

<div class="story">
	<p>
		AnyCompany Retail started as a small shop that sold a few home goods to its neighbors. Customers
		kept asking for more, so the shop added outdoor gear, electronics, and kitchen supplies.
	</p>
	<p>
		As more people moved their shopping online, we built an online store so customers could browse
		every category from home and get their orders delivered to the door.
	</p>
	<p>
		Today we still pick each product with the same question in mind: is this something we would use
		ourselves? If the answer is no, it does not go on our shelves.
	</p>
</div>

<style>
	.story {
		max-width: 65ch;
		font-size: 1.125rem;
	}
</style>
