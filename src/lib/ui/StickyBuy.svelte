<script lang="ts">
	import { onMount, untrack } from 'svelte';
	import { coverPath, priceLabel } from '$lib/tales/data';
	import type { Tale } from '$lib/tales/types';

	/** atTop: 구매 칸이 첫 화면에 있는 페이지는 막대를 숨긴 채 시작한다. */
	let { tale, atTop = false }: { tale: Tale; atTop?: boolean } = $props();

	/** 구매 칸이 화면에 보이는 동안에는 같은 안내를 두 번 띄우지 않는다. */
	let buyVisible = $state(untrack(() => atTop));
	onMount(() => {
		const box = document.getElementById('buy');
		if (!box) return;
		const observer = new IntersectionObserver(([entry]) => {
			buyVisible = entry.isIntersecting;
		});
		observer.observe(box);
		return () => observer.disconnect();
	});

	/** 키보드로 누르면 다음 Tab이 구매 칸 안에서 이어지게 한다. */
	const focusBox = () => document.getElementById('buy')?.focus({ preventScroll: true });
</script>

<div class="sticky-buy" class:away={buyVisible}>
	<img src={coverPath(tale)} alt="" width="800" height="1280" />
	<p>
		<b>{tale.title}</b>
		<span>{priceLabel(tale)}</span>
	</p>
	<a class="btn" href="#buy" onclick={focusBox}>Get the book</a>
</div>

<style>
	.sticky-buy {
		position: fixed;
		inset: auto 0 0;
		z-index: 2;
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem 0.75rem;
		align-items: center;
		background: var(--marigold);
		padding: 0.625rem var(--gutter) calc(0.625rem + env(safe-area-inset-bottom, 0px));
		transition: transform 0.2s ease-out;
	}
	.away {
		transform: translateY(100%);
		visibility: hidden;
	}
	img {
		width: 2.5rem;
		border-radius: 0.3rem;
	}
	b {
		display: block;
		line-height: 1.2;
	}
	span::first-letter {
		text-transform: uppercase;
	}
	span {
		display: inline-block;
	}
	/* 막대가 바닥글을 가리지 않게 자리를 남긴다. */
	:global(body:has(.sticky-buy)) {
		padding-bottom: 5.5rem;
	}
	p {
		flex: 1 1 6rem;
		min-width: 0;
	}
	@media (max-width: 22.5rem) {
		img {
			display: none;
		}
	}
	/* 초점이 막대 뒤에 숨지 않게 한다. */
	:global(html:has(.sticky-buy)) {
		scroll-padding-bottom: 6.5rem;
	}
	/* 넓은 화면은 구매 칸이 가깝고, 낮거나 크게 확대한 화면은 막대가 본문을 가린다. */
	@media (min-width: 48rem), (max-width: 17rem), (max-height: 25rem) {
		.sticky-buy {
			display: none;
		}
		:global(body:has(.sticky-buy)) {
			padding-bottom: 0;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.sticky-buy {
			transition: none;
		}
	}
</style>
