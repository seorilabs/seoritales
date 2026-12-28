<script lang="ts">
	import { bookPath, coverPath, priceLabel } from '$lib/tales/data';
	import type { Tale } from '$lib/tales/types';

	/** 책 한 권을 크게 소개하는 칸. 홈의 첫 칸과 세계 편 목록에 쓴다. */
	let { tale, intro }: { tale: Tale; intro: string } = $props();
</script>

<div class="feature">
	<a href={bookPath(tale)} aria-hidden="true" tabindex="-1">
		<img src={coverPath(tale)} alt="" width="800" height="1280" />
	</a>
	<div>
		<h3><a href={bookPath(tale)}>{tale.title}</a></h3>
		<p>{intro}</p>
		<a class="btn" href={bookPath(tale)}
			>Buy, {priceLabel(tale)}<span class="sr">: {tale.title}</span></a
		>
	</div>
</div>

<style>
	.feature {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem;
		align-items: center;
		align-content: center;
		height: 100%;
		background: var(--sky);
		border-radius: 1.125rem;
		padding: 1rem;
	}
	.feature > a {
		flex: 0.8 1 6rem;
	}
	.feature > div {
		flex: 1 1 8rem;
		min-width: 0;
	}
	/* 넓은 칸에서는 옆의 표지와 비슷한 크기로 키운다. */
	@media (min-width: 34rem) {
		.feature > a {
			flex-grow: 1.4;
		}
	}
	img {
		width: 100%;
		border-radius: 0.625rem;
	}
	h3 {
		font: 400 1.6rem/1.1 var(--display);
	}
	h3 a {
		text-decoration: none;
	}
	p {
		margin: 0.6rem 0 1rem;
	}
</style>
