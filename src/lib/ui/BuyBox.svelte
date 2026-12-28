<script lang="ts">
	import { onMount, untrack } from 'svelte';
	import { editions, usd } from '$lib/tales/data';
	import type { Tale } from '$lib/tales/types';
	import { defaultOrder, storeOrder } from './preferred-store';

	let { tale }: { tale: Tale } = $props();

	/** 정적 HTML은 기본 순서로 둔다. 화면이 뜨면 쓰는 기기의 서점을 앞으로 옮긴다. */
	let order = $state.raw(defaultOrder);
	let chosen = $state<string>(untrack(() => editions(tale)[0].format));
	let box: HTMLFieldSetElement;
	onMount(() => {
		// 스크립트가 오기 전에 고른 판형을 먼저 읽는다. 순서부터 바꾸면 다시 그리면서 선택이 풀린다.
		chosen = box.querySelector<HTMLInputElement>('input:checked')?.value ?? chosen;
		order = storeOrder(navigator);
	});

	const available = $derived(
		editions(tale).map((edition) => ({
			...edition,
			stores: [...edition.stores].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id))
		}))
	);
</script>

<!-- 판형 전환은 라디오와 CSS만 쓴다. 스크립트가 없어도 두 판형을 모두 살 수 있다. -->
<fieldset bind:this={box} id="buy" class="buy" tabindex="-1">
	<legend class="sr">Buy {tale.title}</legend>
	{#if available.length > 1}
		{#each available as { format, label, price } (format)}
			<input
				type="radio"
				name="format"
				value={format}
				id="format-{format}"
				class="sr pick-{format}"
				bind:group={chosen}
			/>
			<label for="format-{format}" class="format for-{format}">
				{label} <span class="price">{usd(price)}</span>
			</label>
		{/each}
	{:else}
		{#each available as { format, label, price } (format)}
			<p class="format only">{label} <span class="price">{usd(price)}</span></p>
		{/each}
	{/if}
	{#each available as { format, stores } (format)}
		<div class="stores {format}">
			{#each stores as store, index (store.id)}
				<a class="btn" class:quiet={index > 0} href={store.url} rel="noopener">
					<span class:sr={index > 0}>Buy on</span>
					{store.label}
				</a>
			{/each}
		</div>
	{/each}
	<p class="note">
		{#if available.length === 1 && available[0].format === 'ebook'}eBook only for now.{/if}
		US list price. Your store may show a different price.
	</p>
</fieldset>

<style>
	/* 두 칸이 기본이고, 글자를 크게 키우면 한 칸으로 접힌다. */
	.buy,
	.stores {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, max(7rem, 40%)), 1fr));
	}
	.buy {
		position: relative;
		gap: 0.75rem 0.625rem;
		border: 0;
		margin: 0;
		padding: 0;
		min-width: 0;
	}
	/* 하단 막대에서 넘어올 때만 초점을 받는다. 안의 버튼에는 초점 표시가 따로 있다. */
	.buy:focus {
		outline: none;
	}
	.format {
		position: relative;
		border: 2px solid var(--line);
		border-radius: 0.875rem;
		padding: 0.625rem 0.875rem;
		font-weight: 700;
		line-height: 1.2;
		cursor: pointer;
	}
	/* 색만으로 고른 판형을 알리지 않는다. */
	label.format::after {
		content: '';
		position: absolute;
		right: 0.75rem;
		bottom: 0.875rem;
		width: 1.125rem;
		height: 1.125rem;
		border: 2px solid var(--navy);
		border-radius: 50%;
		background: var(--paper);
	}
	.pick-ebook:checked ~ .for-ebook::after,
	.pick-paperback:checked ~ .for-paperback::after {
		border-width: 0.35rem;
	}
	.only {
		grid-column: 1 / -1;
		display: flex;
		align-items: baseline;
		gap: 0.6rem;
		border: 0;
		padding: 0;
		cursor: auto;
	}
	.price {
		display: block;
		font-family: var(--display);
		font-size: 1.5rem;
		font-weight: 400;
	}
	.pick-ebook:checked ~ .for-ebook,
	.pick-paperback:checked ~ .for-paperback {
		border-color: var(--navy);
		background: var(--sky);
	}
	.pick-ebook:focus-visible ~ .for-ebook,
	.pick-paperback:focus-visible ~ .for-paperback {
		outline: 3px solid var(--navy);
		outline-offset: 3px;
	}
	.stores {
		grid-column: 1 / -1;
		gap: 0.625rem;
	}
	.pick-ebook:checked ~ .paperback,
	.pick-paperback:checked ~ .ebook {
		display: none;
	}
	.stores .btn:first-child,
	.stores .btn:nth-child(2):last-child {
		grid-column: 1 / -1;
	}
	.stores .btn {
		display: flex;
		flex-wrap: wrap;
		place-content: center;
		gap: 0 0.3em;
		padding-inline: 0.5rem;
	}
	.stores .btn:first-child {
		padding-block: 1.125rem;
	}
	.note {
		grid-column: 1 / -1;
		font-size: 0.95rem;
		color: var(--muted);
	}
</style>
