import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),
	kit: {
		// 404 화면은 어느 깊이의 주소에서든 열리므로 파일 주소를 루트부터 적는다.
		paths: { relative: false },
		// 스크립트와 스타일을 한 파일씩으로 묶는다. 이동 중 조각을 못 받아 책 페이지가 오류로 바뀌는 일이 없고,
		// 처음에 못 받으면 서점 버튼이 있는 정적 화면이 그대로 남는다.
		output: { bundleStrategy: 'single' },
		adapter: adapter({
			pages: 'build',
			assets: 'build',
			fallback: undefined,
			precompress: false,
			strict: true
		})
	}
};

export default config;
