<script lang="ts">
	import Seo from '$lib/seo/Seo.svelte';
	import { breadcrumbSchema, seriesSchema } from '$lib/seo/jsonld';
	import { ogImage } from '$lib/seo/urls';
	import { bookPath, collections, coverPath, ogPath, taleBySlug, talesIn } from '$lib/tales/data';
	import { teachingNotes } from '$lib/tales/teaching';
	import FeatureBook from '$lib/ui/FeatureBook.svelte';

	const { name, path } = collections.world;
	const books = talesIn('world');
	const tiger = taleBySlug.get('the-sun-and-the-moon')!;
</script>

<Seo
	title="World Folktales for Kids: Picture Books | Seori Tales"
	description="Favorite folktales from around the world, retold to read aloud with children ages 4–8. The first book is The Three Little Pigs, an English folktale with a twist."
	{path}
	image={ogImage(ogPath(books[0]), `Illustration from ${books[0].title}`)}
	jsonLd={[
		breadcrumbSchema([
			{ name: 'Seori Tales', path: '/' },
			{ name, path }
		]),
		seriesSchema('world')
	]}
/>

<div class="band head">
	<div class="wrap">
		<h1>World folktales for children</h1>
		<p>Old favorites from many countries, retold to be read aloud. The first book is out now.</p>
	</div>
</div>

<div class="wrap">
	<h2 class="sr">All books</h2>
	<ul class="section books">
		{#each books as tale (tale.slug)}
			<li><FeatureBook {tale} intro={teachingNotes[tale.slug].pick} /></li>
		{/each}
	</ul>

	<section class="section together">
		<a href={bookPath(tiger)} aria-hidden="true" tabindex="-1">
			<img src={coverPath(tiger)} alt="" width="800" height="1280" loading="lazy" />
		</a>
		<div class="prose">
			<h2>A wolf at the door, a tiger at the door</h2>
			<p>
				In the English tale a wolf asks to be let in. In the Korean one a tiger does. Read
				<a href={bookPath(tiger)}>{tiger.title}</a> next and ask which knock is scarier.
			</p>
			<p><a href={collections.korean.path}>See the Korean folktales</a></p>
		</div>
	</section>
</div>

<style>
	.head {
		padding-block: 0.75rem 2.25rem;
	}
	.head p {
		font-size: 1.15rem;
		margin-top: 0.6rem;
	}
	.books {
		list-style: none;
		padding: 0;
		margin-bottom: 0;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(24rem, 100%), 32rem));
		gap: 1.5rem;
	}
	.together {
		display: flex;
		flex-wrap: wrap;
		gap: clamp(1rem, 3vw, 2rem);
		align-items: center;
	}
	.together > a {
		flex: 0 0 min(10rem, 32%);
	}
	.together > div {
		flex: 1 1 10rem;
	}
	.together img {
		width: 100%;
		border-radius: 0.75rem;
	}
	.together h2 {
		margin-top: 0;
	}
</style>
