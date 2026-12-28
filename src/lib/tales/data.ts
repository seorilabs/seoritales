import { attributionUrls } from './attribution';
import bundle from './tales.json';
import type { CollectionId, Tale, TalesBundle } from './types';
import { teachingNotes, type Mood } from './teaching';

const data = bundle as TalesBundle;

export const seriesOf = (tale: Tale) => data.series[tale.collection];
export const tales = data.books;

/** 두 시리즈의 목록 페이지. 권 번호는 시리즈마다 따로 매긴다. */
export const collections = {
	korean: { id: 'korean', name: 'Korean folktales', path: '/korean/', series: data.series.korean },
	world: { id: 'world', name: 'World folktales', path: '/world/', series: data.series.world }
} as const;
export const talesIn = (id: CollectionId) => tales.filter((tale) => tale.collection === id);

export const taleBySlug = new Map(tales.map((tale) => [tale.slug, tale]));

/** 실제로 살 수 있는 책만. 상품 페이지는 이것만 만든다. */
export const isPublished = (tale: Tale) =>
	(tale.statusEbook === 'live' && Boolean(tale.asinEbook)) ||
	(tale.statusPaperback === 'live' && Boolean(tale.asinPaperback)) ||
	tale.storeLinks.length > 0;
export const liveTales = tales.filter(isPublished);

for (const tale of tales) {
	const note = teachingNotes[tale.slug];
	if (!note) throw new Error(`teaching: ${tale.slug} 편집 원고가 없습니다`);
	if (note.related.some((slug) => slug === tale.slug || !taleBySlug.has(slug))) {
		throw new Error(`teaching: ${tale.slug} 관련 이야기 주소를 확인하세요`);
	}
	// 공개 범위는 원본 exporter에서 적용한다. 화면은 첫 장면만 다룬다.
	if (tale.webPublication.mode !== 'preview' || tale.story.length !== 1) {
		throw new Error(`tales: ${tale.slug} 첫 장면만 공개해야 합니다`);
	}
}

/**
 * Attribution 링크와 원장이 어긋나면 조용히 엉뚱한 책의 매출로 집계된다.
 * 빌드 때 한 번 확인하고, 틀리면 prerender 를 실패시킨다.
 */
for (const [slug, url] of Object.entries(attributionUrls)) {
	const tale = taleBySlug.get(slug);
	if (!tale) throw new Error(`attribution: 알 수 없는 slug "${slug}"`);
	if (!tale.asinEbook || !url.includes(`/dp/${tale.asinEbook}`)) {
		throw new Error(`attribution: "${slug}" 링크가 ASIN ${tale.asinEbook} 과 다릅니다 -> ${url}`);
	}
}

export function editionUrl(tale: Tale, format: 'ebook' | 'paperback'): string | null {
	if (format === 'ebook') {
		return tale.statusEbook === 'live' && tale.asinEbook
			? (attributionUrls[tale.slug] ?? `https://www.amazon.com/dp/${tale.asinEbook}`)
			: null;
	}
	return tale.statusPaperback === 'live' && tale.asinPaperback
		? `https://www.amazon.com/dp/${tale.asinPaperback}`
		: null;
}

export type StoreId = 'amazon' | 'apple_books' | 'google_play_books';
export type Edition = {
	format: 'ebook' | 'paperback';
	label: string;
	price: number;
	stores: { id: StoreId; label: string; url: string }[];
};

/** 버튼 두 개가 휴대폰 한 줄에 들어가는 이름. */
const STORE_LABELS = { apple_books: 'Apple Books', google_play_books: 'Google Play' };

/** 살 수 있는 판형과 서점. 화면의 구매 칸은 이 목록만 그린다. */
export function editions(tale: Tale): Edition[] {
	const kindle = editionUrl(tale, 'ebook');
	const paperback = editionUrl(tale, 'paperback');
	const ebookStores: Edition['stores'] = [
		...(kindle ? [{ id: 'amazon' as const, label: 'Amazon Kindle', url: kindle }] : []),
		...tale.storeLinks.map(({ store, url }) => ({ id: store, label: STORE_LABELS[store], url }))
	];
	const result: Edition[] = [];
	if (ebookStores.length)
		result.push({
			format: 'ebook',
			label: 'eBook',
			price: tale.priceEbookUsd,
			stores: ebookStores
		});
	if (paperback) {
		if (tale.pricePaperbackUsd === null)
			throw new Error(`price: ${tale.slug} 종이책 가격을 확인하지 않았습니다`);
		result.push({
			format: 'paperback',
			label: 'Paperback',
			price: tale.pricePaperbackUsd,
			stores: [{ id: 'amazon', label: 'Amazon', url: paperback }]
		});
	}
	return result;
}

export const usd = (value: number) => `$${value.toFixed(2)}`;

/** 'from $3.99' 또는 '$3.99'. 판형이 둘 이상일 때만 from을 붙인다. */
export function priceLabel(tale: Tale): string {
	const prices = editions(tale).map((edition) => edition.price);
	return `${prices.length > 1 ? 'from ' : ''}${usd(Math.min(...prices))}`;
}

export const hasMood = (tale: Tale, mood: Mood) => teachingNotes[tale.slug].moods.includes(mood);

export const storyPath = (tale: Tale) => `/stories/${tale.slug}/`;
export const bookPath = (tale: Tale) => `/books/${tale.slug}/`;
/** 살 수 있으면 책 페이지, 아니면 첫 장면으로 보낸다. */
export const mainPath = (tale: Tale) => (isPublished(tale) ? bookPath(tale) : storyPath(tale));
export const coverPath = (tale: Tale) => `/images/${tale.slug}/cover.webp`;
export const ogPath = (tale: Tale) => `/images/${tale.slug}/og.jpg`;
export const spreadPath = (tale: Tale, spread: string) => `/images/${tale.slug}/${spread}.webp`;
