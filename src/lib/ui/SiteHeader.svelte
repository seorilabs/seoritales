<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import { collections } from '$lib/tales/data';

	const links = [
		collections.korean,
		collections.world,
		{ name: 'Parents & teachers', path: '/for-parents-and-teachers/' },
		{ name: 'About', path: '/about/' }
	];
	let menu: HTMLDetailsElement;
	const close = () => (menu.open = false);
	afterNavigate(close);

	/** 메뉴 밖을 누르거나 초점이 밖으로 나가면 닫는다. */
	function closeOutside(target: EventTarget | null) {
		if (target instanceof Node && !menu.contains(target)) close();
	}
	function closeWithKey(event: KeyboardEvent) {
		if (event.key !== 'Escape' || !menu.open) return;
		close();
		menu.querySelector('summary')?.focus();
	}
</script>

<svelte:window onclick={(event) => closeOutside(event.target)} onkeydown={closeWithKey} />

<header class="band">
	<div class="wrap bar">
		<a class="brand" href="/">Seori Tales</a>
		<nav class="wide" aria-label="Main">
			{#each links as { name, path } (path)}<a href={path}>{name}</a>{/each}
		</nav>
		<details bind:this={menu} onfocusout={(event) => closeOutside(event.relatedTarget)}>
			<summary>Menu</summary>
			<nav aria-label="Menu">
				{#each links as { name, path } (path)}<a href={path}>{name}</a>{/each}
			</nav>
		</details>
	</div>
</header>

<style>
	.bar {
		position: relative;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding-block: 0.875rem;
	}
	.brand {
		font-family: var(--display);
		font-size: 1.65rem;
		line-height: 1.2;
		text-decoration: none;
	}
	.wide {
		display: none;
		gap: 1.75rem;
		font-weight: 700;
	}
	nav a {
		text-decoration: none;
		padding-block: 0.5rem;
	}
	nav a:hover {
		text-decoration: underline;
	}
	summary {
		list-style: none;
		cursor: pointer;
		background: var(--paper);
		border-radius: 999px;
		padding: 0.55rem 1.1rem;
		font-weight: 700;
	}
	summary::-webkit-details-marker {
		display: none;
	}
	details nav {
		position: absolute;
		z-index: 3;
		top: calc(100% - 0.25rem);
		right: var(--gutter);
		display: grid;
		width: min(15rem, 100% - 2 * var(--gutter));
		background: var(--paper);
		border: 2px solid var(--navy);
		border-radius: 1rem;
		padding: 0.5rem 1.125rem;
		font-weight: 700;
	}
	details nav a {
		padding-block: 0.75rem;
	}
	@media (min-width: 48rem) {
		.wide {
			display: flex;
		}
		details {
			display: none;
		}
	}
</style>
