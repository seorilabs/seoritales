/** tales.json 의 형태. 원본은 folktales 저장소이며 pipeline/export_web.py 가 생성한다. */

/** 그림책 한 장면. 14개가 모여 이야기 전문이 된다. */
export type StorySpread = {
	id: string;
	/** 그 장면의 문장들. 그림책 원문 그대로다. */
	text: string[];
	/** 그림 대체 텍스트. EPUB 접근성 텍스트를 그대로 재사용한다. */
	alt: string;
	/** 원본 아트 파일명(spread-01 등). 미리보기로 뽑힌 것만 웹에 존재한다. */
	spread: string;
};

export type CollectionId = 'korean' | 'world';

export type Tale = {
	slug: string;
	/** 한국 편과 세계 편은 권 번호를 따로 매긴다. */
	collection: CollectionId;
	/** 화면에 쓰는 이야기의 출신. 예: Korean folktale. */
	origin: string;
	sourceDir: string;
	number: number;
	title: string;
	subtitle: string;
	/** 원전 한글 제목. 세계 편은 null. */
	koreanTitle: string | null;
	ageRange: string;
	/** KDP 메타데이터에 학년 범위가 없으면 null. */
	gradeRange: string | null;
	language: string;
	copyrightYear: string;
	interiorPages: number;
	status: string;
	statusEbook: string | null;
	statusPaperback: string | null;
	liveDate: string | null;
	/** 아직 출간되지 않았으면 null. 이 경우 구매 링크와 상품 페이지를 만들지 않는다. */
	asinEbook: string | null;
	asinPaperback: string | null;
	isbn13Paperback: string | null;
	/** KDP 등록 상태와 웹 공개 정책은 독립적으로 기록한다. */
	kdpSelect: { enrolled: boolean; termEnds: string | null };
	webPublication: { mode: 'full' | 'preview' };
	readAloudMinutes: number;
	storeLinks: { store: 'apple_books' | 'google_play_books'; label: string; url: string }[];
	priceEbookUsd: number;
	/** 미국 Amazon에서 확인한 값. 확인하지 않았으면 null이며 화면에 쓰지 않는다. */
	pricePaperbackUsd: number | null;
	/** 전문 공개 책만 KDP 설명을 포함한다. 미리보기는 짧은 공개 편집 소개를 쓴다. */
	descriptionHtml: string | null;
	backBlurb: string | null;
	keywords: string[];
	categories: string[];
	glossaryHeading: string | null;
	glossary: string[];
	cultureNote: { heading: string | null; body: string[] };
	story: StorySpread[];
	/** 웹에 실제로 올라간 미리보기 아트만 담긴다. */
	previewSpreads: string[];
};

export type Series = {
	name: string;
	author: string;
	publisher: string;
};

export type TalesBundle = { series: Record<CollectionId, Series>; books: Tale[] };
