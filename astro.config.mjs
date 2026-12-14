// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
	site: 'https://dev-task.dykennethryan.com',
	integrations: [
		starlight({
			title: 'DevTask~',
			description:
				'Local-first desktop developer scratchpad, encrypted Key Vault, code snippets, offline voice dictation, and todos — built with Tauri v2, React, and Rust.',
			favicon: '/favicon.png',
			logo: {
				src: './src/assets/app-logo.png',
				alt: 'DevTask~ Logo',
			},
			editLink: {
				baseUrl: 'https://github.com/slickwit/dev-task-site/edit/main/',
			},
			social: [
				{
					icon: 'github',
					label: 'GitHub',
					href: 'https://github.com/slickwit/dev-task',
				},
			],
			sidebar: [
				{
					label: 'User Guide',
					items: [
						{ label: 'Getting Started', slug: 'guides/getting-started' },
						{ label: 'Editor & Notes', slug: 'guides/editor-and-notes' },
						{ label: 'Key Vault & Encryption', slug: 'guides/key-vault-and-encryption' },
						{ label: 'Developer Tools & Voice', slug: 'guides/developer-tools' },
						{ label: 'Shortcuts & Themes', slug: 'guides/shortcuts-and-themes' },
					],
				},
				{
					label: 'Contributing',
					items: [
						{ label: 'Development Setup', slug: 'contributing/setup' },
						{ label: 'Architecture & IPC', slug: 'contributing/architecture' },
					],
				},
				{
					label: 'Releases',
					items: [
						{ label: 'Changelog & Downloads', slug: 'releases/changelog' },
					],
				},
			],
			customCss: ['./src/styles/global.css'],
		}),
	],
	vite: {
		plugins: [tailwindcss()],
	},
});
