<script lang="ts">
	import { site } from '$lib/site';
	import { collections } from '$lib/tales/data';
</script>

<footer>
	<div class="wrap">
		<p class="links">
			<a href={collections.korean.path}>{collections.korean.name}</a>
			<a href={collections.world.path}>{collections.world.name}</a>
			<a href="/for-parents-and-teachers/">Parents &amp; teachers</a>
			<a href="/about/">About</a>
			<a href="mailto:{site.email}">{site.email}</a>
		</p>
		<p>
			{site.name} is published by {site.publisher}, part of
			<a href="https://www.seorilabs.com/">Seori Labs</a>. These are new retellings of traditional
			tales in the public domain. Text and illustrations &copy; 2026 {site.publisher}.
		</p>
	</div>
</footer>

<style>
	footer {
		margin-top: clamp(3rem, 6vw, 5rem);
		border-top: 2px solid var(--line);
		padding-block: 1.75rem 2.5rem;
		font-size: 1rem;
		color: var(--muted);
	}
	.wrap {
		display: grid;
		gap: 1rem;
	}
	.links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem 1.5rem;
	}
	p {
		max-width: 60rem;
	}
</style>
