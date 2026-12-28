<script lang="ts">
	import Seo from '$lib/seo/Seo.svelte';
	import { breadcrumbSchema } from '$lib/seo/jsonld';
	import { coverPath, isPublished, liveTales, mainPath, priceLabel, tales } from '$lib/tales/data';
	import { teachingNotes } from '$lib/tales/teaching';

	const path = '/for-parents-and-teachers/';
</script>

<Seo
	title="Folktales for Kids: Guide for Parents & Teachers | Seori Tales"
	description="{liveTales.length} Korean and world folktale picture books for ages 4–8, with the theme and read-aloud time of each and notes on reading them aloud at home or in class."
	{path}
	jsonLd={[
		breadcrumbSchema([
			{ name: 'Seori Tales', path: '/' },
			{ name: 'For parents and teachers', path }
		])
	]}
/>

<div class="band head">
	<div class="wrap">
		<h1>Korean and world folktales for kids: a guide for parents and teachers</h1>
		<p>
			{liveTales.length} picture books for ages 4–8. Compare themes and reading times, then choose.
		</p>
	</div>
</div>

<div class="wrap">
	<ul class="section list">
		{#each tales as tale (tale.slug)}
			<li>
				<a class="thumb" href={mainPath(tale)} aria-hidden="true" tabindex="-1">
					<img src={coverPath(tale)} alt="" width="800" height="1280" loading="lazy" />
				</a>
				<div>
					<h2><a href={mainPath(tale)}>{tale.title}</a></h2>
					<p class="meta">
						{#if tale.koreanTitle}<span lang="ko">{tale.koreanTitle}</span
							>{:else}{tale.origin}{/if}, {tale.readAloudMinutes} minutes aloud
					</p>
					<p>{teachingNotes[tale.slug].theme}</p>
				</div>
				{#if isPublished(tale)}
					<a class="btn" href={mainPath(tale)}
						>Buy, {priceLabel(tale)}<span class="sr">: {tale.title}</span></a
					>
				{:else}
					<p class="soon">Coming soon</p>
				{/if}
			</li>
		{/each}
	</ul>

	<div class="section prose">
		<h2>Reading them aloud</h2>
		<p>
			Folktales work well read aloud because that is how they were built. They were told, not
			written, so they move fast, repeat their best lines, and end on a turn a small child can feel
			coming. Most take under ten minutes.
		</p>
		<p>
			Give the tiger a voice. These stories were performed, and they reward a bit of ham: a low
			growl, a pause before the wolf takes his breath. Children who will not sit for a quiet book
			will sit for a loud one.
		</p>
		<p>
			Do not skip the frightening parts. Folktales put danger in on purpose and then resolve it, and
			a tiger that is never scary is not worth escaping. The endings here are safe.
		</p>
		<p>
			Say the Korean words out loud. The paperbacks introduce words from the stories, such as
			<i>tteok</i>, <i>hanbok</i> and <i>gotgam</i>, with a short gloss. Getting them slightly wrong
			together is usually the part children remember.
		</p>

		<h2>Where these stories come from</h2>
		<p>
			Every tale here is traditional and in the public domain, told for centuries before anyone
			wrote it down. There is no single authoritative version, and the one your neighbor grew up
			with may differ from ours in its details. Each story page says which tale it retells.
		</p>
	</div>
</div>

<style>
	.head {
		padding-block: 0.75rem 2.25rem;
	}
	.head h1 {
		max-width: 22em;
		font-size: clamp(1.8rem, 1.3rem + 2vw, 2.9rem);
	}
	.head p {
		font-size: 1.15rem;
		margin-top: 0.6rem;
	}
	.list {
		list-style: none;
		padding: 0;
		margin-bottom: 0;
	}
	.list li {
		display: grid;
		grid-template-columns: min(4.5rem, 22%) minmax(0, 1fr);
		gap: 0.75rem 1.125rem;
		align-items: center;
		padding-block: 1rem;
		border-bottom: 1px solid var(--line);
	}
	.list li:first-child {
		padding-top: 0;
	}
	.thumb img {
		border-radius: 0.375rem;
	}
	.list h2 {
		font: 700 1.2rem/1.25 var(--body);
	}
	.list h2 a {
		text-decoration: none;
	}
	.list h2 a:hover {
		text-decoration: underline;
	}
	.list .btn,
	.soon {
		grid-column: 2;
		justify-self: start;
	}
	.soon {
		color: var(--muted);
		font-weight: 700;
	}
	@media (min-width: 48rem) {
		.list li {
			grid-template-columns: 4.5rem minmax(0, 1fr) 12rem;
		}
		.list .btn,
		.soon {
			grid-column: 3;
			justify-self: stretch;
			text-align: center;
		}
	}
</style>
