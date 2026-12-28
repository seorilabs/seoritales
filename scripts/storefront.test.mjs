/** 어느 페이지로 들어와도 확인된 서점과 가격으로 이어지는지 검사한다. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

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
