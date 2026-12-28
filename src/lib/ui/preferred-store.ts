import type { StoreId } from '$lib/tales/data';

type Device = Pick<Navigator, 'userAgent' | 'maxTouchPoints'>;

/** 어디서나 살 수 있는 서점부터. Apple Books는 Apple 기기에서만 읽을 수 있어 맨 뒤다. */
export const defaultOrder: StoreId[] = ['amazon', 'google_play_books', 'apple_books'];

/** 아이폰과 아이패드는 Apple Books, 안드로이드는 Google Play를 맨 앞으로 옮긴다. */
export function storeOrder({ userAgent, maxTouchPoints }: Device): StoreId[] {
	// 아이패드 Safari는 자신을 Mac으로 소개하지만 터치 지점이 있다.
	const appleTouch =
		/iPhone|iPad|iPod/.test(userAgent) || (/Macintosh/.test(userAgent) && maxTouchPoints > 1);
	if (appleTouch) return ['apple_books', 'amazon', 'google_play_books'];
	// Fire 태블릿은 안드로이드지만 Google Play가 없다.
	if (/Android/.test(userAgent) && !/Silk|\bKF[A-Z]{2,}/.test(userAgent))
		return ['google_play_books', 'amazon', 'apple_books'];
	return defaultOrder;
}
