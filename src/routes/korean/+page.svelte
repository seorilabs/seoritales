<script lang="ts">
	import Seo from '$lib/seo/Seo.svelte';
	import { breadcrumbSchema, seriesSchema } from '$lib/seo/jsonld';
	import { bookPath, collections, isPublished, taleBySlug, talesIn } from '$lib/tales/data';
	import BookCard from '$lib/ui/BookCard.svelte';

	const { name, path } = collections.korean;
	const books = talesIn('korean').sort((a, b) => Number(isPublished(b)) - Number(isPublished(a)));
	const kongjwi = taleBySlug.get('kongjwi-and-the-flower-shoe')!;
	const axe = taleBySlug.get('the-golden-axe')!;
</script>

<Seo
	title="Korean Folktales for Kids: {books.filter(isPublished).length} Picture Books | Seori Tales"
	description="Tigers, goblins, magic fans and a snail with a secret. {books.length} Korean folktales retold in read-aloud English for ages 4–8, with the opening of each story to read first."
	{path}
	jsonLd={[
		breadcrumbSchema([
			{ name: 'Seori Tales', path: '/' },
			{ name, path }
		]),
		seriesSchema('korean')
	]}
/>

<div class="band head">
	<div class="wrap">
		<h1>Korean folktales for children</h1>
		<p>
			{books.length} tales told in Korea for hundreds of years, retold in read-aloud English for ages
			4–8.
		</p>
	</div>
</div>

<div class="wrap">
	<h2 class="sr">All books</h2>
	<ul class="shelf section">
		{#each books as tale, index (tale.slug)}
			<BookCard {tale} eager={index < 4} />
		{/each}
	</ul>

	<div class="section prose">
		<h2>What makes a Korean folktale different</h2>
		<p>
			They were carried by grandparents, not by books. That shows: they move fast, they repeat their
			best lines so a listener can join in, and they end on a turn a small child can feel coming.
			Most take under ten minutes to read aloud, which is roughly how long a child will sit still
			after dinner.
		</p>
		<p>
			They are also less tidy than the fairy tales most English-speaking children grow up with.
			Nobody is purely wicked, rewards are odd and specific, and several of them end without anyone
			getting married. The tiger is usually the villain, and he is usually a bit of an idiot.
		</p>
		<p>
			Several will feel familiar anyway. <a href={bookPath(kongjwi)}>{kongjwi.title}</a> is
			Cinderella with a black ox and a helpful toad. <a href={bookPath(axe)}>{axe.title}</a> tests an
			honest man the way Aesop does. That overlap is the best part to talk about: two countries, the same
			worry, a different animal.
		</p>
		<h2>How these retellings are made</h2>
		<p>
			There is no single correct version of any of these tales. The one your Korean neighbor grew up
			with may differ from ours in its details. We keep the beats Korean tellers keep, cut what a
			four-year-old cannot hold, and never flatten a story into a lesson. The
			<a href="/about/">about page</a> explains how the books are put together.
		</p>
	</div>
</div>

<style>
	.head {
		padding-block: 0.75rem 2.25rem;
	}
	.head p {
		font-size: 1.15rem;
		margin-top: 0.6rem;
		max-width: var(--measure);
	}
</style>
