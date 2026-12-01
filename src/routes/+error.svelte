<!--
	Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
	SPDX-License-Identifier: MIT-0
-->

<script lang="ts">
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>{page.status} | AnyCompany Retail</title>
</svelte:head>

<h1>{page.status}</h1>
<p>{page.error?.message}</p>
<p><a href="/">Go to the home page</a></p>
