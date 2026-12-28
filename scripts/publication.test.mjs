import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const { books } = JSON.parse(readFileSync('src/lib/tales/tales.json', 'utf8'));
const published = (b) =>
	(b.statusEbook === 'live' && Boolean(b.asinEbook)) ||
	(b.statusPaperback === 'live' && Boolean(b.asinPaperback)) ||
	b.storeLinks.length > 0;
/** 12월 18일과 23일, 28일에 공개 서점에서 확인한 상품. Amazon은 [전자책, 종이책] 순서다. */
const STORES = {
	1: { apple: '6834414435', google: 'l6UsEgAAQBAJ', amazon: [true, true] },
	2: { apple: '6835827216', google: 'Ct4uEgAAQBAJ', amazon: [true, true] },
	3: { apple: '6835833444', google: 'YOAuEgAAQBAJ', amazon: [true, true] },
	4: { apple: '6835834776', google: 'tOAuEgAAQBAJ', amazon: [true, true] },
	5: { apple: '6835833434', google: 'P-EuEgAAQBAJ', amazon: [true, true] },
	6: { apple: '6835837398', google: 'X-EuEgAAQBAJ', amazon: [true, true] },
	7: { apple: '6835837336', google: 'e-EuEgAAQBAJ', amazon: [true, true] },
	8: { apple: '6835837339', google: 'neEuEgAAQBAJ', amazon: [true, true] },
	9: { apple: '6835837953', google: 'r-EuEgAAQBAJ', amazon: [true, true] },
	10: { apple: '6835839262', google: 'ueEuEgAAQBAJ', amazon: [true, true] },
	11: { apple: null, google: null, amazon: [false, false] },
	12: { apple: '6835970769', google: 'xvIuEgAAQBAJ', amazon: [true, true] },
	13: { apple: '6838622422', google: 'OHEyEgAAQBAJ', amazon: [true, false] },
	14: { apple: '6838623597', google: 'nHEyEgAAQBAJ', amazon: [true, false] },
	15: { apple: '6849010172', google: 'SztBEgAAQBAJ', amazon: [true, true] },
	16: { apple: '6849010412', google: 'TTtBEgAAQBAJ', amazon: [true, true] },
	17: { apple: '6851175718', google: 'o49EEgAAQBAJ', amazon: [true, false] },
	18: { apple: '6851176815', google: 'AZBEEgAAQBAJ', amazon: [true, false] }
};
function buildFiles(dir = 'build') {
	return readdirSync(dir).flatMap((entry) => {
		const full = join(dir, entry);
		if (statSync(full).isDirectory()) return buildFiles(full);
		return /\.(html|js|json|xml)$/.test(entry) ? [full] : [];
	});
}
test('파일럿 공개 번들은 첫 장면과 허용 이미지 한 장만 제공한다', () => {
	const tale = books.find((b) => b.number === 1);
	assert.equal(tale.webPublication?.mode, 'preview');
	assert.equal(tale.kdpSelect.enrolled, false);
	assert.equal(tale.story.length, 1);
	assert.deepEqual(tale.previewSpreads, ['spread-01']);
	assert.deepEqual(tale.cultureNote, { heading: null, body: [] });
	assert.deepEqual(tale.glossary, []);
	assert.deepEqual(readdirSync(`build/images/${tale.slug}`).sort(), [
		'cover.webp',
		'og.jpg',
		'spread-01.webp'
	]);
	const html = readFileSync(`build/stories/${tale.slug}/index.html`, 'utf8');
	assert.match(html, /opening scene/);
	assert.doesNotMatch(
		html,
		/currently exclusive to Kindle|full text.*returns|read.*in full, free/i
	);
});
test('18권 모두 첫 장면과 허용 이미지 한 장만 공개한다', () => {
	assert.deepEqual(
		books.map((b) => b.number),
		Array.from({ length: 18 }, (_, i) => i + 1)
	);
	for (const tale of books) {
		assert.equal(tale.webPublication?.mode, 'preview', tale.title);
		assert.equal(tale.story.length, 1, tale.title);
		assert.deepEqual(tale.cultureNote, { heading: null, body: [] });
		assert.deepEqual(tale.glossary, []);
		assert.deepEqual(readdirSync(`build/images/${tale.slug}`).sort(), [
			'cover.webp',
			'og.jpg',
			'spread-01.webp'
		]);
	}
	const home = readFileSync('build/index.html', 'utf8');
	assert.doesNotMatch(home, /0 complete stories|9 complete stories/);
	assert.match(home, /opening previews/);
});
test('공개된 새 서점 링크는 그림책 페이지에 연결한다', () => {
	for (const b of books) {
		for (const store of b.storeLinks) {
			const url = new URL(store.url);
			assert.equal(url.protocol, 'https:');
			assert.equal(
				url.hostname,
				store.store === 'apple_books' ? 'books.apple.com' : 'play.google.com'
			);
			const html = readFileSync(`build/books/${b.slug}/index.html`, 'utf8');
			assert.ok(html.includes(store.url.replaceAll('&', '&amp;')));
			assert.ok(html.includes(`eBook on ${store.label}`));
		}
	}
});

test('교사용 안내는 미리보기에서 제거한 용어 풀이를 찾도록 안내하지 않는다', () => {
	const guide = readFileSync('build/for-parents-and-teachers/index.html', 'utf8');
	assert.doesNotMatch(guide, /Complete story pages list the words/);
	assert.match(guide, /The paperbacks introduce words/);
});

test('공개 확인된 Apple·Google·Amazon 상품만 연결한다', () => {
	for (const book of books) {
		const expected = STORES[book.number];
		assert.ok(expected, book.title);
		assert.deepEqual(
			book.storeLinks.map((link) => link.store).sort(),
			[expected.apple && 'apple_books', expected.google && 'google_play_books'].filter(Boolean),
			book.title
		);
		const apple = book.storeLinks.find((link) => link.store === 'apple_books');
		if (apple) {
			const url = new URL(apple.url);
			assert.equal(url.origin, 'https://books.apple.com', book.title);
			assert.match(url.pathname, new RegExp(`^/us/book/(?:[^/]+/)?id${expected.apple}$`));
			assert.equal(url.search, '', book.title);
		}
		const google = book.storeLinks.find((link) => link.store === 'google_play_books');
		if (google) {
			const url = new URL(google.url);
			assert.equal(url.origin + url.pathname, 'https://play.google.com/store/books/details');
			assert.deepEqual([...url.searchParams], [['id', expected.google]], book.title);
		}
		const page = `build/books/${book.slug}/index.html`;
		assert.equal(existsSync(page), published(book), book.title);
		if (!existsSync(page)) continue;
		const html = readFileSync(page, 'utf8');
		const [ebook, paperback] = expected.amazon;
		assert.equal(html.includes('Kindle eBook on Amazon'), ebook, book.title);
		assert.equal(html.includes('Paperback on Amazon'), paperback, book.title);
	}
	const editions = {
		12: ['B0HS1KY26V', 'B0HS1SQMKM', '9798143602434'],
		13: ['B0HSRQSZD7', null, '9798145521870'],
		14: ['B0HSRRKZ8P', null, '9798145523348'],
		15: ['B0HWQ7WPVS', 'B0HWQHXTTB', '9798153876344'],
		16: ['B0HWQ8L2CH', 'B0HWR3RPLP', '9798153876337'],
		17: ['B0HXG3C88R', null, '9798156069859'],
		18: ['B0HXZC1SS5', null, '9798157473730']
	};
	for (const [number, expected] of Object.entries(editions)) {
		const book = books.find((b) => b.number === Number(number));
		assert.deepEqual(
			[book.asinEbook, book.asinPaperback, book.isbn13Paperback],
			expected,
			book.title
		);
	}
});

test('지역 전용 서점 주소는 빌드에 남지 않는다', () => {
	const withheld = ['gl=KR', 'hl=ko'];
	for (const file of buildFiles()) {
		const text = readFileSync(file, 'utf8');
		for (const token of withheld) assert.ok(!text.includes(token), `${file}: ${token}`);
	}
});

test('11~18권의 원전 제목과 주소를 제공하고 11권은 출간 예정으로 둔다', () => {
	const titles = {
		11: ['the-cowherd-and-the-weaver', '견우와 직녀'],
		12: ['the-kings-donkey-ears', '임금님 귀는 당나귀 귀'],
		13: ['master-serpent', '구렁덩덩 신선비'],
		14: ['the-tigers-on-a-string', '호랑이 잡은 기름 강아지'],
		15: ['the-old-man-and-the-goblins', '혹부리 영감'],
		16: ['the-lazy-man-who-became-an-ox', '소가 된 게으름뱅이'],
		17: ['the-snail-bride', '우렁각시'],
		18: ['the-grateful-magpie', '은혜 갚은 까치']
	};
	for (const [number, [slug, korean]] of Object.entries(titles)) {
		const book = books.find((b) => b.number === Number(number));
		assert.deepEqual([book.slug, book.koreanTitle], [slug, korean]);
		assert.ok(existsSync(`build/stories/${slug}/index.html`), slug);
	}
	const home = readFileSync('build/index.html', 'utf8');
	assert.match(home, /All 18 picture books/);
	const eleventh =
		/<li\b[^>]*>(?:(?!<\/li>)[\s\S])*?the-cowherd-and-the-weaver(?:(?!<\/li>)[\s\S])*<\/li>/.exec(
			home
		)?.[0];
	assert.ok(eleventh);
	assert.match(eleventh, /picture book coming soon/);
	assert.doesNotMatch(eleventh, /\/books\//);
});

test('책 페이지의 읽기 연령은 원본에 없는 학년 범위를 빈 괄호로 쓰지 않는다', () => {
	for (const book of books.filter(published)) {
		const html = readFileSync(`build/books/${book.slug}/index.html`, 'utf8');
		const age = /Reading age<\/dt>\s*<dd[^>]*>([\s\S]*?)<\/dd>/
			.exec(html)?.[1]
			.replace(/<!--[\s\S]*?-->/g, '');
		assert.equal(
			age,
			book.gradeRange ? `${book.ageRange} (${book.gradeRange})` : book.ageRange,
			book.title
		);
	}
});

test('서점에 없는 책의 미리보기는 판매 중이라고 안내하지 않는다', () => {
	for (const book of books) {
		const html = readFileSync(`build/stories/${book.slug}/index.html`, 'utf8');
		const description = /<meta name="description" content="([^"]*)"/.exec(html)?.[1] ?? '';
		if (published(book)) {
			assert.match(html, /complete story is available in the\s+illustrated/, book.title);
			continue;
		}
		assert.doesNotMatch(html, /is available in the\s+illustrated|find the complete/, book.title);
		assert.match(html, /illustrated edition is coming soon/, book.title);
		assert.match(description, /coming soon/, book.title);
	}
});

test('미리보기의 구매 안내는 서점이 있는 책만 책 페이지로 연결한다', () => {
	for (const book of books) {
		const html = readFileSync(`build/stories/${book.slug}/index.html`, 'utf8');
		assert.equal(
			new RegExp(`class="buy" href="/books/${book.slug}/"`).test(html),
			published(book),
			book.title
		);
		assert.doesNotMatch(html, /class="buy"(?! href="\/books\/)/, book.title);
		assert.doesNotMatch(html, /Questions worth asking/, book.title);
	}
});

test('공개 미리보기 번들은 결말을 설명하는 기존 판매 소개를 담지 않는다', () => {
	for (const book of books) {
		assert.equal(book.backBlurb, null, book.title);
		assert.equal(book.descriptionHtml, null, book.title);
	}
});

test('홈의 구조화 목록은 화면의 기본 책 링크와 일치한다', () => {
	const html = readFileSync('build/index.html', 'utf8');
	const list = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
		.map((match) => JSON.parse(match[1]))
		.find((schema) => schema['@type'] === 'ItemList');
	assert.ok(list);
	assert.equal(list.itemListElement.length, books.length);
	for (const book of books) {
		const path = published(book) ? `/books/${book.slug}/` : `/stories/${book.slug}/`;
		assert.ok(
			list.itemListElement.some((item) => item.url === `https://seoritales.com${path}`),
			book.title
		);
	}
});
