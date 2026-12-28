import { site } from '$lib/site';
import { absoluteUrl } from '$lib/seo/urls';
import {
	bookPath,
	collections,
	coverPath,
	editionUrl,
	isPublished,
	mainPath,
	seriesOf,
	talesIn
} from '$lib/tales/data';
import type { CollectionId, Tale } from '$lib/tales/types';
import { teachingNotes } from '$lib/tales/teaching';

export const ORGANIZATION_ID = `${site.url}/#organization`;
const WEBSITE_ID = `${site.url}/#website`;

export function organizationSchema() {
	return {
		'@context': 'https://schema.org',
		'@type': 'Organization',
		'@id': ORGANIZATION_ID,
		name: site.publisher,
		alternateName: site.name,
		url: `${site.url}/`,
		email: site.email
	};
}

export function webSiteSchema() {
	return {
		'@context': 'https://schema.org',
		'@type': 'WebSite',
		'@id': WEBSITE_ID,
		name: site.name,
		url: `${site.url}/`,
		inLanguage: 'en',
		publisher: { '@id': ORGANIZATION_ID }
	};
}

export type BreadcrumbItem = { name: string; path: string };

export function breadcrumbSchema(items: BreadcrumbItem[]) {
	return {
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: items.map((item, index) => ({
			'@type': 'ListItem',
			position: index + 1,
			name: item.name,
			item: absoluteUrl(item.path)
		}))
	};
}

/** 작품과 판매 판본을 구분한다. ASIN은 실제 소매 재고를 증명하지 않는다. */
export function bookSchema(tale: Tale) {
	const path = absoluteUrl(bookPath(tale));
	const ebook = editionUrl(tale, 'ebook');
	const paperback = editionUrl(tale, 'paperback');
	return {
		'@context': 'https://schema.org',
		'@type': 'Book',
		'@id': `${absoluteUrl(bookPath(tale))}#book`,
		name: tale.title,
		...(tale.koreanTitle ? { alternateName: tale.koreanTitle } : {}),
		description: teachingNotes[tale.slug].pick,
		author: { '@type': 'Organization', name: seriesOf(tale).author },
		publisher: { '@id': ORGANIZATION_ID },
		inLanguage: 'en',
		image: absoluteUrl(coverPath(tale)),
		url: absoluteUrl(bookPath(tale)),
		isPartOf: { '@type': 'BookSeries', name: seriesOf(tale).name },
		typicalAgeRange: tale.ageRange,
		workExample: [
			...tale.storeLinks.map((store) => ({
				'@type': 'Book',
				'@id': `${path}#ebook-${store.store}`,
				bookFormat: 'https://schema.org/EBook',
				url: store.url
			})),
			...(ebook
				? [
						{
							'@type': 'Book',
							'@id': `${path}#ebook`,
							bookFormat: 'https://schema.org/EBook',
							url: ebook,
							identifier: { '@type': 'PropertyValue', propertyID: 'ASIN', value: tale.asinEbook }
						}
					]
				: []),
			...(paperback
				? [
						{
							'@type': 'Book',
							'@id': `${path}#paperback`,
							bookFormat: 'https://schema.org/Paperback',
							url: paperback,
							numberOfPages: tale.interiorPages,
							identifier: {
								'@type': 'PropertyValue',
								propertyID: 'ASIN',
								value: tale.asinPaperback
							},
							...(tale.isbn13Paperback ? { isbn: tale.isbn13Paperback } : {})
						}
					]
				: [])
		]
	};
}

/** 사이트에 공개한 첫 장면. */
export function storySchema(tale: Tale, path: string) {
	return {
		'@context': 'https://schema.org',
		'@type': 'ShortStory',
		'@id': `${absoluteUrl(path)}#story`,
		name: tale.title,
		...(tale.koreanTitle ? { alternateName: tale.koreanTitle } : {}),
		url: absoluteUrl(path),
		inLanguage: 'en',
		genre: tale.origin,
		description: 'Opening scene preview of the illustrated edition.',
		isAccessibleForFree: true,
		typicalAgeRange: tale.ageRange,
		author: { '@type': 'Organization', name: seriesOf(tale).author },
		publisher: { '@id': ORGANIZATION_ID },
		...(isPublished(tale) ? { isPartOf: { '@id': `${absoluteUrl(bookPath(tale))}#book` } } : {}),
		isBasedOn: {
			'@type': 'CreativeWork',
			name: tale.koreanTitle ?? tale.title,
			description: `Traditional ${tale.origin} in the public domain.`
		}
	};
}

export function taleListSchema(tales: Tale[]) {
	return {
		'@context': 'https://schema.org',
		'@type': 'ItemList',
		name: 'Folktale picture books',
		itemListElement: tales.map((tale, index) => ({
			'@type': 'ListItem',
			position: index + 1,
			name: tale.title,
			url: absoluteUrl(mainPath(tale))
		}))
	};
}

export function seriesSchema(id: CollectionId) {
	const { path, series } = collections[id];
	return {
		'@context': 'https://schema.org',
		'@type': 'BookSeries',
		name: series.name,
		url: absoluteUrl(path),
		inLanguage: 'en',
		publisher: { '@id': ORGANIZATION_ID },
		hasPart: talesIn(id)
			.filter(isPublished)
			.map((tale) => ({
				'@type': 'Book',
				name: tale.title,
				url: absoluteUrl(bookPath(tale)),
				position: tale.number
			}))
	};
}
