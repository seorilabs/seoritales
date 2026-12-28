/** 어느 페이지로 들어와도 확인된 서점과 가격으로 이어지는지 검사한다. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { storeOrder } from '../src/lib/ui/preferred-store.ts';

const { books } = JSON.parse(readFileSync('src/lib/tales/tales.json', 'utf8'));
const korean = books.filter((b) => b.collection === 'korean');
const world = books.filter((b) => b.collection === 'world');
const page = (path) => readFileSync(`build${path}index.html`, 'utf8');
const decode = (text) => text.replaceAll('&amp;', '&').replaceAll('&#39;', "'");
const usd = (value) => `$${value.toFixed(2)}`;
const isEbook = (b) => b.statusEbook === 'live' && Boolean(b.asinEbook);
const isPaperback = (b) => b.statusPaperback === 'live' && Boolean(b.asinPaperback);
const published = (b) => isEbook(b) || isPaperback(b) || b.storeLinks.length > 0;

/** 첫 여는 태그부터 마지막 닫는 태그까지. 렌더러가 남기는 빈 주석은 뺀다. */
function section(html, open, close) {
	const start = html.search(open);
	if (start < 0) return null;
	return html.slice(start, html.indexOf(close, start) + close.length).replace(/<!--.*?-->/gs, '');
}
const main = (html) => section(html, /<main\b/, '</main>');
const buyBox = (html) => section(html, /<fieldset\b[^>]*id="buy"/, '</fieldset>');
const schemas = (html) =>
	[...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) =>
		JSON.parse(m[1])
	);
const links = (html) =>
	[...html.matchAll(/<a\b([^>]*)>(.*?)<\/a>/gs)].map(([, attrs, body]) => ({
		href: decode(/href="([^"]*)"/.exec(attrs)?.[1] ?? ''),
		button: /class="btn/.test(attrs),
		text: decode(body.replace(/<[^>]*>/g, ''))
			.replace(/\s+/g, ' ')
			.trim()
	}));
const storeLinks = (html) =>
	links(html)
		.map((link) => link.href)
		.filter((href) => /^https:\/\/(www\.amazon|books\.apple|play\.google)\.com/.test(href));

test('책과 이야기 페이지의 구매 칸은 확인된 서점을 한 번씩만 연결한다', () => {
	for (const book of books.filter(published)) {
		const asins = [isEbook(book) && book.asinEbook, isPaperback(book) && book.asinPaperback].filter(
			Boolean
		);
		for (const path of [`/books/${book.slug}/`, `/stories/${book.slug}/`]) {
			const box = buyBox(page(path));
			assert.ok(box, `${path}: 구매 칸이 없습니다`);
			const hrefs = storeLinks(box);
			assert.deepEqual(storeLinks(main(page(path))), hrefs, `${path}: 구매 칸 밖의 서점 링크`);
			assert.equal(hrefs.length, asins.length + book.storeLinks.length, path);
			assert.equal(new Set(hrefs).size, hrefs.length, path);
			for (const asin of asins)
				assert.ok(
					hrefs.some((href) => href.startsWith(`https://www.amazon.com/dp/${asin}`)),
					`${path}: ${asin}`
				);
			for (const { url } of book.storeLinks) assert.ok(hrefs.includes(url), `${path}: ${url}`);
		}
	}
});

test('쓰는 기기에서 살 수 있는 서점을 앞에 둔다', () => {
	const order = (userAgent, maxTouchPoints = 0) => storeOrder({ userAgent, maxTouchPoints });
	const elsewhere = ['amazon', 'google_play_books', 'apple_books'];
	assert.equal(
		order('Mozilla/5.0 (iPhone; CPU iPhone OS 19_0 like Mac OS X)', 5)[0],
		'apple_books'
	);
	assert.equal(order('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', 5)[0], 'apple_books');
	assert.equal(order('Mozilla/5.0 (Linux; Android 16; Pixel 9)', 5)[0], 'google_play_books');
	assert.equal(order('Mozilla/5.0 (Linux; Android 16; Pixel 9)', 5).at(-1), 'apple_books');
	for (const userAgent of [
		'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
		'Mozilla/5.0 (X11; CrOS x86_64 14541.0.0)',
		'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)'
	])
		assert.deepEqual(order(userAgent), elsewhere, userAgent);
	assert.equal(order('Mozilla/5.0 (Linux; Android 11; KFTRWI) Silk/120', 5)[0], 'amazon');

	// 기기를 모르는 정적 HTML도 Apple 기기 전용 서점을 앞에 두지 않는다.
	const rank = (href) =>
		['www.amazon.com', 'play.google.com', 'books.apple.com'].indexOf(new URL(href).hostname);
	for (const book of books.filter(published)) {
		const ebooks = section(page(`/books/${book.slug}/`), /<div class="stores ebook/, '</div>');
		const ranks = storeLinks(ebooks).map(rank);
		assert.deepEqual(
			ranks,
			ranks.toSorted((x, y) => x - y),
			book.title
		);
	}
});

test('스크립트가 없어도 첫 판형 하나만 선택되어 있다', () => {
	for (const book of books.filter(published)) {
		for (const path of [`/books/${book.slug}/`, `/stories/${book.slug}/`]) {
			const radios = buyBox(page(path)).match(/<input\b[^>]*type="radio"[^>]*>/g) ?? [];
			const checked = radios.map((radio) => /\schecked\b/.test(radio));
			assert.deepEqual(
				checked,
				radios.map((_, i) => i === 0),
				path
			);
		}
	}
});

test('책의 언어와 없는 판형, 판매 중인 권수를 알린다', () => {
	for (const book of books.filter(published)) {
		const html = main(page(`/books/${book.slug}/`));
		assert.match(html, /in English/, book.title);
		assert.equal(/eBook only for now/.test(html), !isPaperback(book), book.title);
	}
	const count = (list) => list.filter(published).length;
	assert.match(page('/'), new RegExp(`content="${count(books)} folktale picture books`));
	assert.match(page('/korean/'), new RegExp(`: ${count(korean)} Picture Books`));
});

test('없는 주소도 사이트 화면으로 받는다', () => {
	// 어느 깊이의 주소에서도 열리고, 스크립트가 없어도 홈으로 갈 수 있어야 한다.
	const html = readFileSync('build/404.html', 'utf8');
	assert.doesNotMatch(html, /(?:src|href)="\.\.?\//);
	assert.match(html, /<meta name="robots" content="noindex"/);
	assert.ok(links(main(html)).some((link) => link.button && link.href === '/'));
});

test('가격은 확인한 판형에만 표시한다', () => {
	for (const book of books.filter(published)) {
		const box = buyBox(page(`/books/${book.slug}/`)) ?? '';
		assert.deepEqual(
			box.match(/\$\d+\.\d{2}/g),
			[usd(book.priceEbookUsd), isPaperback(book) && usd(book.pricePaperbackUsd)].filter(Boolean),
			book.title
		);
		assert.equal(Boolean(book.pricePaperbackUsd), isPaperback(book), book.title);
	}
});

test('목록 페이지마다 판매 중인 책의 가격과 책 페이지 링크가 있다', () => {
	const lists = {
		'/': books,
		'/korean/': korean,
		'/world/': world,
		'/for-parents-and-teachers/': books
	};
	for (const [path, expected] of Object.entries(lists)) {
		assert.ok(existsSync(`build${path}index.html`), path);
		const all = links(main(page(path)));
		const buttons = all.filter((link) => link.button && link.href.startsWith('/books/'));
		assert.deepEqual(
			buttons.map((link) => link.href).sort(),
			expected
				.filter(published)
				.map((b) => `/books/${b.slug}/`)
				.sort(),
			path
		);
		for (const book of expected.filter(published)) {
			const { text } = buttons.find((link) => link.href === `/books/${book.slug}/`);
			const price = `${isPaperback(book) ? 'from ' : ''}${usd(book.priceEbookUsd)}`;
			assert.equal(text, `Buy, ${price}: ${book.title}`, path);
		}
		for (const book of expected.filter((b) => !published(b)))
			assert.ok(
				all.some((link) => link.href === `/stories/${book.slug}/`),
				`${path}: ${book.title}`
			);
	}
});

test('판매 중인 이야기 페이지는 다음 장면과 구매 막대를 보여 준다', () => {
	for (const book of books) {
		const html = main(page(`/stories/${book.slug}/`));
		assert.equal(
			links(html).some((link) => link.href === '#buy'),
			published(book),
			book.title
		);
		assert.match(html, /<section\b[^>]*class="next/, book.title);
	}
});

test('개편 전 공개 주소를 모두 유지한다', () => {
	const paths = [
		'/',
		'/about/',
		'/for-parents-and-teachers/',
		...korean.map((b) => `/stories/${b.slug}/`),
		...korean.filter((b) => b.number !== 11).map((b) => `/books/${b.slug}/`)
	];
	assert.equal(paths.length, 38);
	for (const path of paths) assert.ok(existsSync(`build${path}index.html`), path);
});

test('세계 편은 한국 이야기로 소개하지 않고 둘째 장면을 공개하지 않는다', () => {
	assert.deepEqual(
		world.map((b) => [b.slug, b.origin, b.koreanTitle]),
		[['the-three-little-pigs', 'English folktale', null]]
	);
	for (const path of ['/books/the-three-little-pigs/', '/stories/the-three-little-pigs/']) {
		const html = page(path);
		const work = schemas(html).find((s) => ['Book', 'ShortStory'].includes(s['@type']));
		assert.ok(!('alternateName' in work), path);
		assert.doesNotMatch(JSON.stringify(work), /Korean/, path);
		const crumbs = schemas(html).find((s) => s['@type'] === 'BreadcrumbList');
		assert.equal(crumbs.itemListElement[1].item, 'https://seoritales.com/world/', path);
		assert.doesNotMatch(/<title>([^<]*)/.exec(html)[1], /Korean/, path);
		assert.doesNotMatch(html, /Not a puff|chinny chin chin/, path);
	}
});

test('검색 제목은 65자를 넘지 않고 미리보기라는 말로 자리를 쓰지 않는다', () => {
	const paths = ['/', '/korean/', '/world/', '/about/', '/for-parents-and-teachers/'].concat(
		books.map((b) => `/stories/${b.slug}/`),
		books.filter(published).map((b) => `/books/${b.slug}/`)
	);
	for (const path of paths) {
		const title = decode(/<title>([^<]*)<\/title>/.exec(page(path))[1]);
		assert.ok(title.length <= 65, `${path}: ${title.length}자 ${title}`);
		assert.doesNotMatch(title, /Opening Preview/, path);
	}
});

test('제목 단계를 건너뛰지 않고 한글은 한국어로 표시한다', () => {
	const paths = ['/', '/korean/', '/world/', '/for-parents-and-teachers/', '/about/'].concat(
		books.map((b) => `/stories/${b.slug}/`),
		books.filter(published).map((b) => `/books/${b.slug}/`)
	);
	for (const path of paths) {
		const html = main(page(path));
		const levels = [...html.matchAll(/<h([1-6])\b/g)].map((m) => Number(m[1]));
		levels.forEach((level, i) =>
			assert.ok(i === 0 || level <= levels[i - 1] + 1, `${path} h${level}`)
		);
		const rest = html.replace(/<(\w+)[^>]*\blang="ko"[^>]*>[^<]*<\/\1>/g, '');
		assert.doesNotMatch(rest, /[가-힣]/, path);
	}
});

test('스크립트는 한 파일이고 HTML과 같은 빌드에서 나왔다', () => {
	// 식별자가 다르면 화면은 보여도 서점 순서, 거르기, 메뉴가 모두 멈춘다.
	const id = /__sveltekit_\w+/g;
	const files = readdirSync('build/_app/immutable', { recursive: true }).filter((file) =>
		file.endsWith('.js')
	);
	// 조각이 나뉘면 이동 중 하나만 못 받아도 책 페이지가 오류 화면으로 바뀐다.
	assert.equal(files.length, 1);
	const scripts = files.flatMap(
		(file) => readFileSync(`build/_app/immutable/${file}`, 'utf8').match(id) ?? []
	);
	assert.deepEqual([...new Set(page('/').match(id))], [...new Set(scripts)]);
});
