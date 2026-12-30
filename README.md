# dohyplate.com

도이플레이트(DOHYPLATE) 회사 웹사이트. 정적 HTML·CSS와 자바스크립트를 쓴다. 빌드 도구가 없다.
계획: pixel-belt 저장소 `docs/plans/2026-11-03-company-website.md`.

## 페이지

| 주소 | 한국어 | 영어 | 일본어 | 번체 |
|---|---|---|---|---|
| 회사 소개 | `/` | `/en/` | 없음 | 없음 |
| 픽셀 벨트 | `/pixel-belt/` | `/en/pixel-belt/` | 없음 | 없음 |
| 픽셀 벨트 개인정보처리방침 | `/pixel-belt/privacy/` | `/en/pixel-belt/privacy/` | `/ja/pixel-belt/privacy/` | `/zh-hant/pixel-belt/privacy/` |
| 픽셀 벨트 특정상거래법 표기(일본) | 없음 | 없음 | `/pixel-belt/legal/ja/` | 없음 |
| 칼퇴 러쉬 개인정보처리방침 | `/clockout/privacy/` | 없음 | 없음 | 없음 |
| 칼퇴 러쉬 이용약관 | `/clockout/terms/` | 없음 | 없음 | 없음 |
| 당겨당고 개인정보처리방침 | `/dango/privacy/` | 없음 | 없음 | 없음 |
| 당겨당고 힌트권과 구매 복원 | `/support/#dango` | `/en/support/#dango` | 없음 | 없음 |
| Napdex 개인정보처리방침 | `/napdex/privacy/` | `/en/napdex/privacy/` | `/ja/napdex/privacy/` | 없음 |
| 고객 문의 | `/support/` | `/en/support/` | 없음 | 없음 |

머리글과 바닥글은 페이지마다 같은 HTML이 들어 있다. 고칠 때 공통 머리글·바닥글이 들어 있는 페이지를 모두 고친다.

일본어·번체 페이지 3개는 영어 머리글·바닥글을 쓴다(일본어·번체 회사 소개와 문의 페이지가 없다). `<body style="word-break:normal">`로 한국어용 줄바꿈 규칙을 끈다. 방침을 고치면 4개 언어판을 같이 고친다. 한국어판이 원본이다.

## 구조

| 파일 | 내용 |
|---|---|
| `style.css` | 모든 페이지의 모양. 게임 화면과 같은 색(살구색 판, 남색 벨트, 노랑 버튼). 규칙은 `DESIGN.md` |
| `site.js` | 픽셀 벨트 장면, 주민 행렬, 주민 목록을 그린다. 데이터는 `art.json`. 움직임 줄이기면 영상을 멈춘다 |
| `art.json` | 게임 데이터(팔레트, 벨티, 주민 77명, 장면 그림 13개). `tools/export-art.mts`로 만든다 |
| `puzzles.json` | 게임에서 계산한 갈매기와 마지막 한 칸의 선택, 명중과 결과. `tools/export-art.mts`가 `art.json`과 함께 만든다 |
| `404.html` | 없는 주소로 오면 GitHub Pages가 보여 주는 페이지(한·영 함께) |
| `tools/og.html`, `tools/make-images.mjs` | 공유 미리보기 그림(`img/og.jpg`, `img/og-pixel-belt.jpg`), 홈 화면 아이콘, 404 벨티 그림을 만든다. 로컬 서버를 켜고 pixel-belt 저장소에서 `node ../../dohyplate-site/tools/make-images.mjs` |
| `tools/make-en.py` | 한국어 회사 소개·픽셀 벨트 페이지로 영어 페이지를 만든다. 한국어를 고친 뒤 `python3 tools/make-en.py`. 문의·방침 영어판은 손으로 고친다 |
| `img/` | 픽셀 벨트 아이콘과 게임 화면 3장(WebP), 조개 영상과 정지 화면, 칼퇴 러쉬 아이콘·키보드 길 화면·달리기 영상(MP4, 2026-12-26) |
| `napdex/play-demo.mp4` | Google Play의 Napdex 화면 읽기 신고에 낸 영상(2026-12-30). 심사자가 이 주소로 본다. 다른 페이지에서 링크하지 않는다. 지우거나 옮기지 않는다 |
| `PRODUCT.md` | 사이트의 사실과 제약(방문자, 회사 정보, 쓰지 않을 것). 디자인 작업 전에 읽는다 |
| `DESIGN.md` | 디자인 규칙(색, 글꼴, 부품, 그림 다시 만들기) |
| `_config.yml` | GitHub Pages가 README·PRODUCT·DESIGN·tools를 웹페이지로 내보내지 않게 한다 |

## 로컬에서 보기

1. `python3 -m http.server 8000`을 실행한다.
2. `http://localhost:8000`을 연다.

## 픽셀 벨트가 바뀌면

1. 게임 저장소에서 이 저장소의 경로를 정한다. 예로 `SITE=../../dohyplate-site`를 쓴다.
2. `node --import tsx "$SITE/tools/export-art.mts" "$SITE/art.json"`을 실행한다.
3. 게임 저장소에서 `node "$SITE/tools/check-play.mjs"`를 실행한다. 설치한 Chrome으로 한·영 페이지의 설치 경로와 문제 23개 순서를 검사한다.
4. 이 저장소에서 `python3 tools/make-en.py`로 영어 소개를 다시 만든다. 문의는 두 언어를 직접 고친다.
5. `/pixel-belt/#last-slot-v1`과 `/en/pixel-belt/#last-slot-v1`을 먼저 공개한다. 공유 기능이 들어간 앱에서 같은 문제를 열 수 있어야 한다.

## 공개 절차 (GitHub Pages)

**주의: Porkbun의 MX 레코드와 메일 전달 레코드를 지우지 않는다. 지우면 `ramon@dohyplate.com`으로 오는 인증 메일을 못 받는다.**

1. GitHub에 공개 저장소 `dkswhale/dohyplate-site`를 만든다.
2. 이 폴더를 push한다.
3. 저장소 Settings > Pages에서 Source를 `main` 브랜치 `/ (root)`로 정한다.
4. Custom domain에 `dohyplate.com`을 넣는다(`CNAME` 파일과 같은 값).
5. Porkbun DNS에 루트(`@`) A 레코드 4개를 넣는다: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
6. Porkbun DNS에 `www` CNAME → `dkswhale.github.io`를 넣는다.
7. Porkbun의 기본 주차(parking) A·ALIAS·CNAME 레코드가 있으면 지운다. MX·TXT(메일 전달)는 그대로 둔다.
8. 인증서가 나오면 Settings > Pages에서 Enforce HTTPS를 켠다.
9. Google Search Console에서 도메인 속성 `dohyplate.com`을 추가하고, 받은 TXT 레코드를 Porkbun에 넣는다.
10. Play Console 계정에 쓰는 Google 계정으로 Search Console 인증을 한다. 같은 계정이면 Play Console 웹사이트 인증이 자동 승인된다.

근거: [GitHub Pages 사용자 도메인](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site), [Play Console 웹사이트 인증](https://support.google.com/googleplay/android-developer/answer/13205715).
