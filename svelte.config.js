import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),
	kit: {
		adapter: adapter({
			pages: 'build',
			assets: 'build',
			// GitHub Pages는 없는 주소에 이 파일을 보낸다. 화면은 +error.svelte가 그린다.
			fallback: '404.html',
			precompress: false,
			strict: true
		})
	}
};

export default config;
