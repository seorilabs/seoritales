<script lang="ts">
	import Seo from '$lib/seo/Seo.svelte';
	import { bookSchema, breadcrumbSchema } from '$lib/seo/jsonld';
	import { bookTitle, metaDescription, ogImage } from '$lib/seo/urls';
	import {
		bookPath,
		collections,
		coverPath,
		ogPath,
		priceLabel,
		seriesOf,
		spreadPath,
		storyPath
	} from '$lib/tales/data';
	import { teachingNotes } from '$lib/tales/teaching';
	import BuyBox from '$lib/ui/BuyBox.svelte';
	import RelatedBooks from '$lib/ui/RelatedBooks.svelte';
	import StickyBuy from '$lib/ui/StickyBuy.svelte';

	let { data } = $props();
	const tale = $derived(data.tale);
	const note = $derived(teachingNotes[tale.slug]);
	const path = $derived(bookPath(tale));
	const collection = $derived(collections[tale.collection]);
	const opening = $derived(tale.story[0]);
	const ages = $derived(tale.ageRange.replace('-', '–'));
</script>

<Seo
	title={bookTitle(tale)}
	description={metaDescription(
		`Picture book in English for ages ${ages}, ${priceLabel(tale)}. ${note.pick}`
	)}
	{path}
	type="book"
	image={ogImage(ogPath(tale), `Cover of ${tale.title}`)}
	jsonLd={[
		breadcrumbSchema([
			{ name: 'Seori Tales', path: '/' },
			{ name: collection.name, path: collection.path },
			{ name: tale.title, path }
		]),
		bookSchema(tale)
	]}
/>

{#key tale.slug}
	<div class="band">
		<div class="wrap hero">
			<img
				class="cover"
				src={coverPath(tale)}
				alt="Cover of {tale.title}"
				width="800"
				height="1280"
				fetchpriority="high"
			/>
			<div class="about">
				<nav class="crumbs" aria-label="Breadcrumb">
					<a href={collection.path}>{collection.name}</a>
				</nav>
				<h1>{tale.title}</h1>
				<p class="subtitle">{tale.subtitle}</p>
				<ul>
					<li>Ages {ages}</li>
					<li>{tale.readAloudMinutes} min read-aloud</li>
					<li>{tale.interiorPages} pages, in English</li>
				</ul>
			</div>
			<div class="purchase"><BuyBox {tale} /></div>
		</div>
	</div>

	<div class="wrap">
		<section class="section first">
			<img
				src={spreadPath(tale, opening.spread)}
				alt={opening.alt}
				width="900"
				height="900"
				loading="lazy"
			/>
			<div>
				<h2>The first page</h2>
				{#each opening.text as line}<p class="read">{line}</p>{/each}
				<p>{note.pick}</p>
			</div>
		</section>

		<section class="section">
			<h2>Book details</h2>
			<dl class="facts">
				<dt>Series</dt>
				<dd>{seriesOf(tale).name}, Book {tale.number}</dd>
				<dt>Original tale</dt>
				<dd>
					{#if tale.koreanTitle}<span lang="ko">{tale.koreanTitle}</span>{:else}{tale.origin}{/if},
					<a href={storyPath(tale)}>read about the story</a>
				</dd>
				<dt>Good for talking about</dt>
				<dd>{note.theme}</dd>
				<dt>Reading age</dt>
				<dd>{tale.gradeRange ? `${ages} (${tale.gradeRange.replace(' - ', ' to ')})` : ages}</dd>
				<dt>Publisher</dt>
				<dd>{seriesOf(tale).publisher}</dd>
				{#if tale.isbn13Paperback && tale.asinPaperback}
					<dt>Paperback ISBN-13</dt>
					<dd>{tale.isbn13Paperback}</dd>
				{/if}
			</dl>
		</section>

		<RelatedBooks {tale} />
	</div>
	<StickyBuy {tale} atTop />
{/key}

<style>
	.hero {
		display: flex;
		flex-wrap: wrap;
		gap: 1.125rem;
		align-items: center;
		padding-block: 0.5rem 0;
	}
	.cover {
		width: min(8.75rem, 36%);
		border-radius: 0.625rem;
	}
	.about {
		flex: 1 1 9rem;
		min-width: 0;
	}
	.about h1 {
		font-size: clamp(1.5rem, 0.9rem + 3.4vw, 3.25rem);
		margin-top: 0.25rem;
	}
	.subtitle {
		margin-top: 0.5rem;
		line-height: 1.35;
	}
	ul {
		list-style: none;
		padding: 0;
		margin: 0.6rem 0 0;
		font-weight: 700;
		font-size: 1rem;
	}
	.purchase {
		flex: 1 0 100%;
		background: var(--paper);
		margin-inline: calc(-1 * var(--gutter));
		padding: 1.125rem var(--gutter) 0;
	}
	.first {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 1.25rem;
	}
	.first img {
		width: 100%;
		border-radius: 0.875rem;
	}
	.read {
		font-size: 1.375rem;
		line-height: 1.45;
		margin: 0.875rem 0;
		max-width: 30rem;
	}
	.read + p:not(.read) {
		max-width: var(--measure);
		margin-top: 1.25rem;
	}
	@media (min-width: 48rem) {
		.hero {
			display: grid;
			grid-template-columns: min(18rem, 40%) minmax(0, 1fr);
			grid-template-rows: auto 1fr;
			column-gap: clamp(1.75rem, 4vw, 3.5rem);
			align-items: start;
			padding-block: 1.5rem 2.75rem;
		}
		.cover {
			width: 100%;
			grid-row: span 2;
		}
		ul {
			display: flex;
			flex-wrap: wrap;
			gap: 0.25rem 1.5rem;
		}
		.purchase {
			grid-column: 2;
			margin: 0.5rem 0 0;
			padding: 1.25rem;
			border-radius: 1.125rem;
			max-width: 34rem;
		}
		.first {
			grid-template-columns: min(28rem, 42%) minmax(0, 1fr);
			gap: clamp(1.75rem, 4vw, 3.5rem);
			align-items: center;
		}
	}
</style>
