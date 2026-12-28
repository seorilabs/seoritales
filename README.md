# seoritales.com

Seori Tales의 한국 편과 세계 편 그림책을 소개하고 서점으로 연결하는 영어 사이트다. SvelteKit과
`adapter-static`으로 빌드하고 GitHub Pages로 공개한다.

## 콘텐츠와 출간 상태

한국 편 18권과 세계 편 1권 모두 첫 장면과 그림 1장만 공개한다. 결말 해설과 권별 질문은 제공하지 않는다. 목록과 이야기 페이지마다 가격과 구매 경로를 두고, 가격은 서점 공개 화면에서 읽은 미국 정가만 적는다. 구조화 데이터의 가격과 재고 Offer는 만들지 않는다.

| 경로                         | 역할                                    |
| ---------------------------- | --------------------------------------- |
| `/`                          | 전체 책 목록, 취향별 거르기             |
| `/korean/`, `/world/`        | 시리즈별 책 목록                        |
| `/books/<slug>/`             | 판형별 가격과 확인된 서점 링크, 첫 장면 |
| `/stories/<slug>/`           | 첫 장면과 그림 1장, 구매 칸             |
| `/for-parents-and-teachers/` | 주제와 읽기 시간별 도서 선택 안내       |
| `/about/`                    | 제작 방식과 연락처                      |

책 페이지는 판형별 Live 상태와 ASIN이 있거나, 공개 확인된 Apple·Google 상품 링크가 있을 때 만든다. 2026-12-28까지의 공개 조회 기준으로 Apple Books 미국 스토어와 Google Play Books는 1–10권과 12–18권, Amazon 전자책은 1–5권, 7–10권, 12–18권, Amazon 종이책은 1–10권과 12, 15, 16권을 연결한다. 6권 Kindle은 KDP 기록이 Live지만 Amazon 상품 페이지가 없어 연결하지 않는다. 11권은 서점에 제출하지 않아 책 페이지 없이 출간 예정으로 표시한다. 세계 편은 Amazon 전자책과 Google Play Books만 연결한다. 13, 14, 17, 18권과 세계 편의 종이책, 세계 편의 Apple Books는 공개를 확인한 뒤 연결한다. 네이티브 앱 구매 버튼 확인과 실제 결제는 링크 연결 근거와 별개다.

## 원본 가져오기

원본은 `Workspace/folktales`의 `books/`와 `pipeline/export_web.py`다.
`src/lib/tales/tales.json`은 생성물이므로 직접 편집하지 않는다.

```bash
python3 ../folktales/pipeline/export_web.py --out /tmp/seoritales-web
cp /tmp/seoritales-web/tales.json src/lib/tales/tales.json
cp -R /tmp/seoritales-web/images/. static/images/
```

이야기가 추가되면 원본 exporter에 원전 제목을 등록하고 사이트의 `teaching.ts`에
주제, 결말을 숨기는 짧은 소개, 다음 장면을 여는 한 문장, 거르기 분류와 관련 이야기를 추가한다. 원본 exporter 변경분은 승인 설계의
`source-export.patch`에 기록했다. 2026-11-10 원본 매핑과 판본 상태 갱신은 `docs/design/2026-11-10-catalog-update/source-export.patch`에 기록했다. 원본 또는 격리 복사본에 `git apply --unidiff-zero`로 패치를 적용한 뒤 내보낸다. 생성 데이터에는 판형별 상태를 담는다.

- `statusEbook`, `asinEbook`: 전자책 출간 상태와 상품 식별자.
- `statusPaperback`, `asinPaperback`, `isbn13Paperback`: 종이책 정보.
- `kdpSelect`: 확인된 독점 등록 상태. 등록 중이면 exporter가 첫 장면만 내보낸다.
- `webPublication.mode`: 원본 `meta.web_publication.mode`에서 생성한 `full` 또는 `preview`. Select 해제만으로 `preview`가 전문으로 바뀌지 않는다.
- `storeLinks`: 확인 시각과 공식 URL을 갖춘 `buyable` 및 `purchase_verified: true` 상품, 또는 `public_paid_listing` 및 공개·승인·양수 가격이 확인된 상품의 Apple·Google 링크다. 네이티브 앱 구매·실제 결제·정산 완료로 해석하지 않는다.
- `descriptionHtml`, `backBlurb`: 미리보기에서는 `null`로 내보내고 짧은 공개 편집 소개를 사용한다. 서점에 제출한 긴 소개와 출판 원본은 보존한다.
- `readAloudMinutes`: 미리보기 제한 전 전체 원본의 읽기 시간.

2026-11-13 공개 정책 변경은 `docs/design/2026-11-13-wide-preview/source-export.patch`에 기록했다. 이전 원본 패치를 먼저 적용한 상태에서 새 패치를 적용한다. 생성 뒤 사이트 이미지 폴더에도 비공개로 바뀐 삽화가 남지 않게 삭제한다. 출판 EPUB과 표지는 다시 만들지 않는다.

2026-11-17 생성 데이터는 10권의 기존 확인된 Amazon 전자책·종이책 ASIN을 포함한다. 날짜만 보고 Select 등록을 해제하지 않는다. 등록 중인 책에는 exporter에서 발췌 모드를 적용한다. 기존 1~~4권 전자책의
Amazon Attribution 링크는 보존하며, 그 외 판본은 일반 상품 링크를 사용한다.

공개 유료 상품의 링크 허용 변경은 `docs/design/2026-11-17-purchase-previews/source-export.patch`다. 현재 출판 원본 exporter에 이 패치를 적용한 격리 실행으로 생성했으며 사용자 출판 원본을 덮어쓰지 않았다. 과거 패치가 이미 적용된 원본에는 다시 적용하지 않는다.

Apple Books 2–10권의 확인 기록과 원본 유통 객체 변경은 `docs/design/2026-11-22-apple-books-links/`에 있다. 원본 상태를 대조한 뒤 필요한 패치만 적용한다.

11–16권 추가와 2026-12-18 서점 재조회는 `docs/design/2026-12-18-catalog-sixteen/`에 있다. 필요한 파일만 담은 격리 복사본에 `2026-11-17-purchase-previews/source-export.patch`, `2026-11-22-apple-books-links/source-storefront.patch`, 이 폴더의 `source-export.patch`와 `source-storefront.patch`를 차례로 적용해 1–16권을 생성한다. 원본 폴더는 수정하지 않는다. exporter는 주소에서 아포스트로피를 지운다(`the-kings-donkey-ears`).

17권과 18권은 [추가 설계](docs/design/2026-12-23-catalog-eighteen/design.md)의 순서대로 기존 네 패치에 `preserve-listings.patch`와 `source-export.patch`를 더해 생성한다. 기존 16권 데이터와 이미지를 보존하고 새 두 권의 이미지만 추가한다.

13–18권의 Apple Books와 Amazon 링크는 위 결과에 [서점 링크 추가 설계](docs/design/2026-12-28-store-links/design.md)의 `source-storefront.patch`를 더해 생성한다.

시리즈 구분, 종이책 가격과 세계 편은 위 결과에 [구매 전환 개편 설계](docs/design/2026-12-28-purchase-first-redesign/design.md)의 `source-export.patch`를 더해 생성한다.

## 검색 정보와 검증

사이트의 실제 주요 수정일은 `src/lib/seo/updates.json`에서 페이지별로 관리한다.
출간일이나 빌드 시각을 수정일로 사용하지 않는다. 새 페이지를 추가하거나 본문,
검색 정보, 주요 링크를 바꿀 때 해당 날짜를 함께 수정한다. 여러 페이지를 실제로
같은 날 고쳤다면 날짜가 같아도 된다.

```bash
npm run dev
npm run check
npm run build
npm test
npm run lint
```

`npm run build`는 정적 산출물을 검사하고 회귀 테스트를 실행한다. 검사는 canonical,
제목, 설명, 본문 이미지와 내부 링크, JSON-LD의 판본 정보, 사이트맵의 누락과 실제
수정일을 확인한다. `npm test`는 먼저 생성한 `build/`를 사용한다.

작품의 전자책과 종이책은 `Book.workExample`으로 구분하고, 종이책 ISBN은 해당
판본에만 표기한다. JSON-LD의 판본 정보와 화면에 보이는 모든 서점 링크가 일치해야 한다.

## 배포와 승인

`main`에 병합하면 `.github/workflows/deploy.yaml`이 타입 검사, 빌드와 테스트를 통과한 커밋을 바로 GitHub Pages에 배포한다. 검수 근거 파일과 수동 실행은 필요 없다. 이는 중앙 계약 `webDeployException`에 등록된 예외다. 병합이 곧 공개이므로 설계에 적은 검수는 병합 전에 마친다. 게시만 실패했으면 `main`에서 같은 워크플로를 수동 실행한다.
코드 변경은 Ready PR과 로컬 코드 리뷰, 필수 검사를 거친다. 공개 후에는 변경 주소와
본문, 서점 링크, 사이트맵을 다시 읽어 확인한다.

승인 설계와 테스트 계획은 작업별로 `docs/design/`에 있고, 현재 화면의 기준은
[구매 전환 개편 설계](docs/design/2026-12-28-purchase-first-redesign/design.md)다. 방문자 분석 도구는
넣지 않는다. 검색 유입은 Search Console에서, Amazon 구매는 Amazon Attribution에서 본다.
