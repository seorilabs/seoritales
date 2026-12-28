<script lang="ts">
	import Seo from '$lib/seo/Seo.svelte';
	import { organizationSchema, taleListSchema, webSiteSchema } from '$lib/seo/jsonld';
	import {
		collections,
		hasMood,
		isPublished,
		liveTales,
		talesIn,
		tales,
		taleBySlug
	} from '$lib/tales/data';
	import type { Mood } from '$lib/tales/teaching';
	import type { Tale } from '$lib/tales/types';
	import type { Snapshot } from './$types';
	import BookCard from '$lib/ui/BookCard.svelte';
	import FeatureBook from '$lib/ui/FeatureBook.svelte';

	/** 2026년 9~12월 Google 검색 노출이 많은 세 권과 유머가 뚜렷한 한 권을 첫 줄에 둔다. */
	const first = [
		'the-sun-and-the-moon',
		'the-fairy-and-the-woodcutter',
		'the-rabbit-and-the-dragon-king',
		'the-tiger-and-the-dried-persimmon'
	];
	const feature = taleBySlug.get('the-three-little-pigs')!;
	const rank = (tale: Tale) => (!isPublished(tale) ? 2 : first.includes(tale.slug) ? 0 : 1);
	const shelf = tales
		.filter((tale) => tale !== feature)
		.sort((a, b) => rank(a) - rank(b) || first.indexOf(a.slug) - first.indexOf(b.slug));

	type Filter = { label: string; test: (tale: Tale) => boolean };
	const mood = (id: Mood) => (tale: Tale) => hasMood(tale, id);
	const filters: Filter[] = [
		{ label: 'All books', test: () => true },
		{ label: 'Funny', test: mood('funny') },
		{ label: 'Tigers', test: mood('tigers') },
		{ label: 'Magic', test: mood('magic') },
		{ label: 'Kindness', test: mood('kindness') },
		{ label: 'Under 3 minutes', test: (tale) => tale.readAloudMinutes < 3 }
	];
	let chosen = $state.raw(filters[0]);
	/** 책을 보고 돌아와도 고른 종류를 유지한다. */
	export const snapshot: Snapshot<string> = {
		capture: () => chosen.label,
		restore: (label) => (chosen = filters.find((filter) => filter.label === label) ?? filters[0])
	};
	const shown = $derived(shelf.filter(chosen.test));
	const showFeature = $derived(chosen.test(feature));
	const count = $derived(shown.length + Number(showFeature));
</script>

<Seo
	title="Korean & World Folktales for Kids: Picture Books | Seori Tales"
	description={`${liveTales.length} folktale picture books for ages 4–8, from Korea and around the world. Read the opening of each story, then get the eBook from $3.99.`}
	path="/"
	jsonLd={[organizationSchema(), webSiteSchema(), taleListSchema(tales)]}
/>

<div class="band hero">
	<div class="wrap">
		<h1>Pick a folktale to read tonight</h1>
		<p>Korean folktales and stories from around the world, in picture books for ages 4–8.</p>
		<div class="filters" role="group" aria-label="Show books by kind">
			{#each filters as filter (filter.label)}
				<button type="button" aria-pressed={chosen === filter} onclick={() => (chosen = filter)}>
					{filter.label}
				</button>
			{/each}
		</div>
		<p class="sr" role="status">{count} books shown</p>
	</div>
</div>

<div class="wrap">
	<ul class="shelf books">
		{#if showFeature}
			<li class="wide">
				<FeatureBook
					tale={feature}
					intro="The first of our world folktales. Huff, puff, and one red pinwheel."
				/>
			</li>
		{/if}
		{#each shown as tale, index (tale.slug)}
			<BookCard {tale} eager={index < 4} />
		{/each}
	</ul>

	<div class="section pair">
		<section>
			<h2>Folktales from Korea</h2>
			<p>
				Brave sisters, clever rabbits and very silly tigers. These stories were passed down by
				grandparents, not by books. They move fast and repeat their best lines, so a listener can
				join in.
			</p>
			<a href={collections.korean.path}>See all {talesIn('korean').length} Korean folktales</a>
		</section>
		<section>
			<h2>Choosing for a class or a bedtime?</h2>
			<p>
				The guide lists every book by theme and reading time, with notes on reading them aloud and
				what to do about the scary parts.
			</p>
			<a href="/for-parents-and-teachers/">Open the parents and teachers guide</a>
		</section>
	</div>
</div>

<style>
	.hero {
		padding-block: 0.75rem 3.5rem;
	}
	.hero p {
		font-size: 1.15rem;
		margin-top: 0.6rem;
	}
	.filters {
		display: flex;
		gap: 0.5rem;
		margin-top: 1.125rem;
		/* 좁은 화면에서는 한 줄로 밀어서 고른다. 초점 테두리가 잘리지 않게 여백을 둔다. */
		overflow-x: auto;
		scrollbar-width: none;
		margin-inline: calc(-1 * var(--gutter));
		padding: 0.375rem var(--gutter);
	}
	/* 스크립트가 없으면 고를 수 없으므로 감춘다. */
	@media (scripting: none) {
		.filters {
			display: none;
		}
	}
	.filters::-webkit-scrollbar {
		display: none;
	}
	button {
		flex: none;
		border: 0;
		border-radius: 999px;
		background: var(--paper);
		color: var(--navy);
		font: 700 1rem/1.2 var(--body);
		padding: 0.8rem 1.15rem;
		cursor: pointer;
	}
	button:hover {
		background: var(--sky);
	}
	button[aria-pressed='true'] {
		background: var(--navy);
		color: var(--paper);
	}
	.books {
		margin-top: -1.75rem;
	}
	.wide {
		grid-column: 1 / -1;
	}
	@media (min-width: 34rem) {
		.wide {
			grid-column: span 2;
		}
	}
	.pair {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(20rem, 100%), 1fr));
		gap: 2.5rem;
	}
	.pair p {
		max-width: var(--measure);
		margin: 0.75rem 0;
	}
	.pair a {
		font-weight: 700;
	}
</style>
