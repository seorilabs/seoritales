import type { StoreId } from '$lib/tales/data';

type Device = Pick<Navigator, 'userAgent' | 'maxTouchPoints'>;

/** 아이폰과 아이패드는 Apple Books, 안드로이드는 Google Play, 그 밖은 Amazon을 먼저 보인다. */
export function preferredStore({ userAgent, maxTouchPoints }: Device): StoreId {
	// 아이패드 Safari는 자신을 Mac으로 소개하지만 터치 지점이 있다.
	const appleTouch =
		/iPhone|iPad|iPod/.test(userAgent) || (/Macintosh/.test(userAgent) && maxTouchPoints > 1);
	if (appleTouch) return 'apple_books';
	// Fire 태블릿은 안드로이드지만 Google Play가 없다.
	if (/Android/.test(userAgent) && !/Silk|\bKF[A-Z]{2,}/.test(userAgent))
		return 'google_play_books';
	return 'amazon';
}
