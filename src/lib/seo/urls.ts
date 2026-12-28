import { site } from '$lib/site';
import type { Tale } from '$lib/tales/types';

/** 루트 상대 경로를 canonical/og:url용 절대 URL로 바꾼다. */
export function absoluteUrl(path: string): string {
	return `${site.url}${path}`;
}

export type OgImage = { path: string; width: number; height: number; alt: string };

export const defaultOgImage: OgImage = {
	path: site.image,
	width: 1200,
	height: 630,
	alt: 'Seori Tales: folktales retold for children'
};

/** export_web.py 가 1200x630으로 만든 공유 이미지. */
export const ogImage = (path: string, alt: string): OgImage => ({
	path,
	width: 1200,
	height: 630,
	alt
});

/** 검색결과에서 제목이 잘리지 않는 길이. */
const TITLE_LIMIT = 65;

const fitTitle = (candidates: string[]) =>
	candidates.find((title) => title.length <= TITLE_LIMIT) ?? candidates[candidates.length - 1];

/** 책을 사려는 사람이 찾는 제목. */
export function bookTitle(tale: Tale): string {
	const kind = tale.collection === 'korean' ? 'Korean Picture Book' : 'Picture Book for Kids';
	return fitTitle([`${tale.title}: ${kind} | ${site.name}`, `${tale.title}: ${kind}`]);
}

/**
 * 줄거리를 찾는 사람의 제목. 원제로 찾는 사람이 있으므로 원제를 먼저 지키고,
 * 자리가 모자라면 분류와 사이트 이름을 차례로 뺀다.
 */
export function storyTitle(searchName: string | undefined, tale: Tale): string {
	const kind = tale.origin.replace('folktale', 'Folktale');
	const name = searchName ?? tale.title;
	return fitTitle([`${name}, ${kind} | ${site.name}`, `${name} | ${site.name}`, name, tale.title]);
}

/** 검색결과에서 잘리지 않는 길이. 구글은 대략 이 근처에서 끊는다. */
const META_LIMIT = 155;

/**
 * 뒷표지 문구처럼 긴 원문을 meta description 길이로 줄인다.
 * 문장 끝에서 끊는 것을 우선하고, 그럴 수 없으면 단어 경계에서 말줄임한다.
 */
export function metaDescription(text: string): string {
	const clean = text.replace(/\s+/g, ' ').trim();
	if (clean.length <= META_LIMIT) return clean;

	const head = clean.slice(0, META_LIMIT + 1);
	// 따옴표로 끝나는 문장("Later.")도 문장 끝으로 본다.
	const sentenceEnd = [...head.matchAll(/[.!?]["”’]?(?=\s)/g)].at(-1);
	if (sentenceEnd && sentenceEnd.index >= 70)
		return clean.slice(0, sentenceEnd.index + sentenceEnd[0].length);

	const wordEnd = head.lastIndexOf(' ');
	return clean.slice(0, wordEnd > 0 ? wordEnd : META_LIMIT).trimEnd() + '…';
}
