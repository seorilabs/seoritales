<script lang="ts">
	import Seo from '$lib/seo/Seo.svelte';
	import { breadcrumbSchema, storySchema } from '$lib/seo/jsonld';
	import { metaDescription, ogImage, storyTitle } from '$lib/seo/urls';
	import {
		bookPath,
		collections,
		isPublished,
		ogPath,
		spreadPath,
		storyPath
	} from '$lib/tales/data';
	import { teachingNotes } from '$lib/tales/teaching';
	import BuyBox from '$lib/ui/BuyBox.svelte';
	import RelatedBooks from '$lib/ui/RelatedBooks.svelte';
	import StickyBuy from '$lib/ui/StickyBuy.svelte';

	let { data } = $props();
	const tale = $derived(data.tale);
	const path = $derived(storyPath(tale));
	const note = $derived(teachingNotes[tale.slug]);
	const collection = $derived(collections[tale.collection]);
	const published = $derived(isPublished(tale));
	const opening = $derived(tale.story[0]);
	/** 책 제목을 되풀이하지 않고 다른 이름만 남긴다. */
	const alias = $derived(note.searchName?.replace(`${tale.title}: `, ''));
	const withArticle = (origin: string) => `${/^[AEIOU]/.test(origin) ? 'an' : 'a'} ${origin}`;
	const ages = $derived(tale.ageRange.replace('-', '–'));
</script>

<Seo
	title={storyTitle(note.searchName, tale)}
	description={metaDescription(
		`${published ? '' : 'Picture book coming soon. '}${tale.title}${tale.koreanTitle ? ` (${tale.koreanTitle})` : ''}, ${withArticle(tale.origin)} for ages ${ages}. ${note.next} Read the opening.`
	)}
	{path}
	type="article"
	image={ogImage(ogPath(tale), `Illustration from ${tale.title}`)}
	jsonLd={[
		breadcrumbSchema([
			{ name: 'Seori Tales', path: '/' },
			{ name: collection.name, path: collection.path },
			{ name: tale.title, path }
		]),
		storySchema(tale, path)
	]}
/>

{#key tale.slug}
	<div class="wrap">
		<article>
			<header>
				<nav class="crumbs" aria-label="Breadcrumb">
					<a href={collection.path}>{collection.name}</a>
				</nav>
				<h1>{tale.title}</h1>
				<p class="meta">
					{#if tale.koreanTitle}
						<span lang="ko">{tale.koreanTitle}</span>, {withArticle(tale.origin)}
					{:else}{tale.subtitle}{/if}
				</p>
			</header>
			<img
				src={spreadPath(tale, opening.spread)}
				alt={opening.alt}
				width="900"
				height="900"
				fetchpriority="high"
			/>
			<div class="text">
				{#each opening.text as line}<p class="read">{line}</p>{/each}
				<section class="next">
					<h2>{note.next}</h2>
					{#if published}
						<p>
							This is the opening scene. The full story is in the
							<a href={bookPath(tale)}>illustrated picture book</a>.
						</p>
						<BuyBox {tale} />
					{:else}
						<p>This is the opening scene. The picture book is coming soon.</p>
					{/if}
				</section>
			</div>
		</article>

		<section class="section prose">
			<h2>About this story</h2>
			<p>{note.pick}</p>
			<dl class="facts">
				{#if alias}
					<dt>Also known as</dt>
					<dd>{alias}</dd>
				{/if}
				<dt>Good for talking about</dt>
				<dd>{note.theme}</dd>
				<dt>Reading aloud</dt>
				<dd>About {tale.readAloudMinutes} minutes, ages {ages}</dd>
				{#if note.source}
					<dt>Where it comes from</dt>
					<dd>{note.source}</dd>
				{/if}
			</dl>
		</section>

		<RelatedBooks {tale} />
	</div>
	{#if published}<StickyBuy {tale} />{/if}
{/key}

<style>
	article {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 1rem;
		padding-top: 1rem;
	}
	h1 {
		margin-top: 0.25rem;
	}
	.meta {
		margin-top: 0.35rem;
	}
	article img {
		width: 100%;
		border-radius: 0.875rem;
	}
	.read {
		font-size: 1.375rem;
		line-height: 1.45;
		margin-bottom: 0.875rem;
	}
	.next {
		background: var(--sky);
		border-radius: 1.125rem;
		padding: 1.125rem;
		margin-top: 1.25rem;
	}
	.next h2 {
		font-size: 1.5rem;
		line-height: 1.18;
	}
	.next > p {
		margin: 0.6rem 0 1rem;
	}
	.next > p:last-child {
		margin-bottom: 0;
	}
	/* 하늘색 바탕 위에서도 고른 판형이 보이게 흰 칸으로 바꾼다. */
	.next :global(.format:not(.only)) {
		border-color: var(--navy);
		background: transparent;
	}
	.next :global(input:checked + .format) {
		background: var(--paper);
	}
	.next :global(.note) {
		color: var(--navy);
	}
	@media (min-width: 48rem) {
		article {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
			grid-template-rows: auto 1fr;
			gap: 1.25rem clamp(1.75rem, 4vw, 3.5rem);
			padding-top: 2rem;
		}
		article img {
			grid-column: 1;
			grid-row: 1 / span 2;
		}
		header {
			grid-column: 2;
		}
		.text {
			grid-column: 2;
		}
	}
</style>
