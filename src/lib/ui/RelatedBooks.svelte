<script lang="ts">
	import { taleBySlug } from '$lib/tales/data';
	import { teachingNotes } from '$lib/tales/teaching';
	import type { Tale } from '$lib/tales/types';
	import BookCard from './BookCard.svelte';

	let { tale }: { tale: Tale } = $props();
	const related = $derived(teachingNotes[tale.slug].related.map((slug) => taleBySlug.get(slug)!));
</script>

<section class="section">
	<h2>Read these next</h2>
	<ul class="shelf">
		{#each related as other (other.slug)}
			<BookCard tale={other} />
		{/each}
	</ul>
</section>

<style>
	h2 {
		margin-bottom: 1.25rem;
	}
</style>
