// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: MIT-0

import type { PageServerLoad } from './$types';

// Rendered on the server for every request.
export const prerender = false;

const DEALS_PER_DAY = 4;

// A fixed list. The number of days since 1970 (in UTC) picks which deals show today.
const deals = [
	{ name: 'Linen bedding set', category: 'Home', discount: '25% off' },
	{ name: 'Camping lantern', category: 'Outdoors', discount: '30% off' },
	{ name: 'Wireless headphones', category: 'Electronics', discount: '20% off' },
	{ name: 'Cast iron skillet', category: 'Kitchen', discount: '15% off' },
	{ name: 'Storage baskets', category: 'Home', discount: 'Buy one, get one free' },
	{ name: 'Hiking daypack', category: 'Outdoors', discount: '20% off' },
	{ name: 'USB-C charger', category: 'Electronics', discount: '35% off' },
	{ name: 'Chef knife', category: 'Kitchen', discount: '25% off' },
	{ name: 'Desk lamp', category: 'Home', discount: '10% off' },
	{ name: 'Smart speaker', category: 'Electronics', discount: '30% off' }
];

export const load: PageServerLoad = ({ setHeaders }) => {
	// Tell the CDN and the browser not to cache this page, so every request renders it again.
	setHeaders({ 'cache-control': 'no-store' });

	const now = new Date();
	const day = Math.floor(now.getTime() / 86_400_000);

	// Move DEALS_PER_DAY places each day, so no deal repeats from one day to the next.
	// This holds while deals.length >= 2 * DEALS_PER_DAY.
	const start = day * DEALS_PER_DAY;
	const todaysDeals = Array.from(
		{ length: DEALS_PER_DAY },
		(_, i) => deals[(start + i) % deals.length]
	);

	return {
		date: now.toLocaleDateString('en-US', { dateStyle: 'full', timeZone: 'UTC' }),
		deals: todaysDeals,
		renderedAt: now.toISOString()
	};
};
