<script lang="ts">
	import Seo from '$lib/seo/Seo.svelte';
	import { breadcrumbSchema, organizationSchema } from '$lib/seo/jsonld';
	import { site } from '$lib/site';
	import { liveTales, tales } from '$lib/tales/data';

	const path = '/about/';
</script>

<Seo
	title="About Seori Tales: How These Folktale Books Are Made"
	description="Seori Tales retells Korean and world folktales as picture books for children ages 4–8. How the stories are chosen, how the art is made, and how to get in touch."
	{path}
	jsonLd={[
		breadcrumbSchema([
			{ name: 'Seori Tales', path: '/' },
			{ name: 'About', path }
		]),
		organizationSchema()
	]}
/>

<div class="band head">
	<div class="wrap">
		<h1>About Seori Tales</h1>
		<p>
			Folktales from Korea and around the world, retold for children hearing them for the first
			time.
		</p>
	</div>
</div>

<div class="wrap section">
	<div class="prose">
		<p>
			Seori Tales is a picture book imprint from {site.publisher}. There are {liveTales.length} books
			out now and {tales.length} stories on this site, each one a traditional tale told in read-aloud
			English for ages 4–&#8288;8.
		</p>

		<h2>Why these stories</h2>
		<p>
			We began with Korean folktales. They are as old and as strange as any in the world, and
			outside Korea almost nobody knows them. A child in Ohio can name three European fairy tales
			before breakfast and has probably never met a tiger who is frightened of a dried persimmon.
		</p>
		<p>
			The world folktales sit beside them so the two can be read together. A wolf knocks at one door
			and a tiger at another, and children notice what is the same.
		</p>
		<p>
			These tales are in the public domain, carried for centuries by people telling them. We keep
			the beats that tellers keep, cut what a four-year-old cannot hold, and never flatten a story
			into a lesson.
		</p>

		<h2>How the books are made</h2>
		<p>
			The English text and illustrations are created with AI tools and revised through editorial and
			visual review. A fixed style guide and character sheets guide the pictures. The retellings are
			checked for read-aloud flow, story continuity, and suitability for ages 4–&#8288;8. We
			disclose the use of AI to our retailers.
		</p>
		<p>
			We say this plainly because a parent choosing a children's book deserves to know how it was
			made.
		</p>

		<h2>What you can read here</h2>
		<p>
			Every story page shows the first scene and one illustration. The full story is in the book. We
			link a store only after checking that the book is on sale there.
		</p>

		<h2>Contact</h2>
		<p>
			Questions, corrections, or a version you grew up with that differs from ours: we would
			genuinely like to hear it. <a href="mailto:{site.email}">{site.email}</a>
		</p>
		<p class="meta">
			{site.publisher} is part of <a href="https://www.seorilabs.com/">Seori Labs</a>.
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
	.prose > :first-child {
		margin-top: 0;
	}
</style>
