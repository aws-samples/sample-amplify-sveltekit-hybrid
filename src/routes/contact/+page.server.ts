// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: MIT-0

import { fail } from '@sveltejs/kit';
import type { Actions } from './$types';

// Rendered on the server for every request.
export const prerender = false;

// A simple check: something@something.something, with no spaces.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Field = 'name' | 'email' | 'message';

export const actions = {
	default: async ({ request }) => {
		const formData = await request.formData();
		const read = (field: Field) => {
			const value = formData.get(field);
			// A form sent without JavaScript turns each line break into \r\n. Count it as one
			// character, like the browser's maxlength does, so both submit paths validate the same.
			return typeof value === 'string' ? value.replace(/\r\n?/g, '\n').trim() : '';
		};

		const values = { name: read('name'), email: read('email'), message: read('message') };
		const errors: Partial<Record<Field, string>> = {};

		if (values.name.length < 1 || values.name.length > 100) {
			errors.name = 'Enter your name, up to 100 characters.';
		}
		// Check the length first, so the pattern only runs on short input.
		if (values.email.length > 254 || !EMAIL_PATTERN.test(values.email)) {
			errors.email = 'Enter a valid email address, up to 254 characters.';
		}
		if (values.message.length < 10 || values.message.length > 2000) {
			errors.message = 'Enter a message between 10 and 2000 characters.';
		}

		// Send the values back so the user doesn't have to type them again.
		if (Object.keys(errors).length > 0) {
			return fail(400, { errors, values });
		}

		// This sample doesn't send or store the message.
		return { success: true };
	}
} satisfies Actions;
