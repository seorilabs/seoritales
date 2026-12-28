<script lang="ts">
	import { page } from '$app/state';
</script>

<svelte:head><title>Page not found | Seori Tales</title></svelte:head>

<div class="band">
	<div class="wrap">
		<h1>{page.status === 404 ? 'We can’t find that page' : 'Something went wrong'}</h1>
		<p>The books are all still here.</p>
		<a class="btn" href="/">See all books</a>
	</div>
</div>

<style>
	.wrap {
		padding-block: 1.5rem 4rem;
	}
	p {
		font-size: 1.15rem;
		margin: 0.6rem 0 1.5rem;
	}
</style>
