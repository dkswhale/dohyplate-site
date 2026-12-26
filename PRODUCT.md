# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- 주 방문자(2026-11-03 사용자 확인): **플레이어.** 스토어 페이지나 게임 안 링크에서 들어온다. 게임이 무엇인지, 개인정보처리방침, 고객 문의를 찾는다. 대부분 휴대폰으로 본다.
- 함께 오는 방문자: 스토어 심사자와 Google Play 조직 계정 인증 담당. 상호, 사업자 정보, 개인정보처리방침 주소, 연락처를 확인한다. 영어로 본다.
- 그 밖: 제휴·퍼블리셔. 만든 게임과 연락 방법을 찾는다.

## Product Purpose

게임 회사 도이플레이트(DOHYPLATE)의 공식 사이트. 두 가지 일을 한다.

1. 플레이어에게 게임을 보여 주고, 정책과 문의 창구를 준다.
2. 스토어 계정·앱 심사에 필요한 공식 웹사이트, 개인정보처리방침 주소, 연락처가 된다(Google Play 조직 계정의 웹사이트 인증, 앱마다 개인정보처리방침 URL).

성공: 플레이어가 휴대폰에서 바로 게임과 문의 방법을 찾는다. 심사자가 회사 실재와 정책을 1분 안에 확인한다.

## Positioning

짧은 시간에 하는 모바일 퍼즐·캐주얼 게임을 만드는 게임 회사. 팀 규모("1인" 등)는 확인하지 않았으니 사이트에 쓰지 않는다. 게임은 앱인토스, App Store, Google Play, 원스토어 네 곳에 낸다(2026-11-03 결정). 첫 게임 픽셀 벨트는 그림 둘레를 도는 벨트에 캐릭터를 보내 같은 색 큐브를 지우는 픽셀 퍼즐이다.

## Operating Context

- 정적 사이트. GitHub Pages(`dkswhale/dohyplate-site`, `main` 브랜치 루트), 도메인 `dohyplate.com`. 빌드 도구 없음.
- 한국어와 영어 한 쌍. 한국어 `/…`, 영어 `/en/…`. 머리글·바닥글은 파일마다 같은 HTML이 들어 있다.
- 페이지: 회사 소개(`/`), 픽셀 벨트(`/pixel-belt/`), 픽셀 벨트 개인정보처리방침(`/pixel-belt/privacy/`), 고객 문의(`/support/`).
- 공개 저장소이고 `main`에 push하면 바로 공개된다.

## Capabilities and Constraints

- 상호 한글 도이플레이트, 영문 DOHYPLATE. 대표 김도형(Dohyung Kim). 사업자등록번호 794-13-02501. 메일 `ramon@dohyplate.com`.
- 사업장 주소(집 주소)는 사이트에 넣지 않는다.
- 게임:
  - 픽셀 벨트(Pixel Belt, `com.dohyplate.pixelbelt`): 출시. 40개 지역, 600개 그림. App Store·Google Play·원스토어 링크와 토스 검색 방법을 제공한다.
  - 칼퇴 러쉬(Clock-Out Rush)는 키보드 길에서 장애물을 넘는 3D 게임이다. 기존 소개 카드에 Google Play, App Store, 원스토어 링크와 토스 검색 안내를 둔다. 별도 게임 페이지는 만들지 않는다.
- 개인정보처리방침 본문은 사실 기록이다. 디자인 작업에서 내용을 바꾸지 않는다.
- Porkbun DNS의 MX·메일 전달 레코드를 지우지 않는다.

## Brand Commitments

- 이름: 도이플레이트 / DOHYPLATE. 표식: 2×2 정사각형(왼쪽 위·오른쪽 아래 노랑 `#f5b700`, 나머지 글자색).
- 픽셀 벨트 브랜드: 노랑 `#FFC93C`(로고 C와 같은 노랑, 2026-10-21 사용자 결정), 글자 `#191F2C`, 노랑 계열 글자 `#8A5A00`.
- 한국어 문구는 토스 톤 해요체. 짧고 구체적으로.
- 문구는 사실만. 슬로건(예: 첫 버전의 "짧게 쉬고, 오래 생각나는 퍼즐을 만들어요")은 2026-11-04 사용자가 빼라고 했다.

## Evidence on Hand

- 픽셀 벨트 아이콘 `img/logo-c.png`, 최신 게임 화면 3장 `img/play-dressed.webp`·`map-chapter.webp`·`gallery.webp`(출시판 1.1.0에서 찍음).
- 칼퇴 러쉬의 스토어 아이콘 `img/clockout-icon.webp`, 게임 화면 `img/clockout-path.webp`와 달리기 영상 `img/clockout-run.mp4`.
- 게임 데이터 `art.json`(팔레트, 벨티, 주민 77명, 그림 13개). 사이트 장면은 이 데이터로 그린다.
- pixel-belt 저장소 `store/thumbnail.png`(1932×828 가로 배너), `store/screenshot-4.png`, `screenshots/`(게임 화면 PNG, `npm run shot`으로 다시 찍음).
- 다운로드 수, 평점, 리뷰, 언론 기사와 수상을 지어내지 않는다. 토스 앱 안에서 찾을 때는 실제 한국어 이름을 쓴다.

## Product Principles

1. 휴대폰에서 먼저 읽힌다. 플레이어 대부분이 게임 안 링크로 들어온다.
2. 회사 실재와 정책은 어느 페이지에서나 한 번에 찾는다(바닥글).
3. 사실만 쓴다. 출시 전인 것은 "준비 중"으로 쓴다.
4. 게임이 늘어도 같은 모양으로 더한다.

## Accessibility & Inclusion

- 한국어 줄바꿈(`word-break: keep-all`). 글자 대비 4.5:1 이상. 밝은·어두운 화면 모두 지원(첫 버전부터 있음). 움직임 줄이기 설정을 따른다.
