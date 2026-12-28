<script lang="ts">
	import { coverPath, isPublished, mainPath, priceLabel } from '$lib/tales/data';
	import type { Tale } from '$lib/tales/types';

	let { tale, eager = false }: { tale: Tale; eager?: boolean } = $props();
	const published = $derived(isPublished(tale));
</script>

<li>
	<a class="cover" href={mainPath(tale)} aria-hidden="true" tabindex="-1">
		<img
			src={coverPath(tale)}
			alt=""
			width="800"
			height="1280"
			loading={eager ? 'eager' : 'lazy'}
		/>
	</a>
	<h3><a href={mainPath(tale)}>{tale.title}</a></h3>
	<p>{published ? `${tale.readAloudMinutes} minutes aloud` : 'Coming soon'}</p>
	{#if published}
		<a class="btn" href={mainPath(tale)}
			>Buy, {priceLabel(tale)}<span class="sr">: {tale.title}</span></a
		>
	{:else}
		<a class="btn quiet" href={mainPath(tale)}
			>Read the opening<span class="sr"> of {tale.title}</span></a
		>
	{/if}
</li>

<style>
	li {
		display: flex;
		flex-direction: column;
	}
	img {
		width: 100%;
		border-radius: 0.75rem;
	}
	h3 {
		margin-top: 0.75rem;
	}
	h3 a {
		text-decoration: none;
	}
	h3 a:hover {
		text-decoration: underline;
	}
	p {
		color: var(--muted);
		font-size: 1rem;
		margin: 0.2rem 0 0.75rem;
	}
	.btn {
		margin-top: auto;
		padding-inline: 0.5rem;
		font-size: 1rem;
	}
</style>
