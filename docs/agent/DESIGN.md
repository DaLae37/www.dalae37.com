---
name: www.dalae37.com
description: DaLae37의 프로필, 프로젝트, 인프라와 웹 게임을 소개하는 개인 홈페이지
colors:
  accent: "#17653e"
  accent-soft: "#e1f1e6"
  on-accent: "#ffffff"
  bg: "#e7eee8"
  content-bg: "#ffffff"
  surface: "#ffffff"
  media-bg: "#edf2ed"
  text: "#19271f"
  muted: "#52635a"
  line: "#d8e2da"
  frame-line: "#c3d2c7"
  control-line: "#738679"
  hint-bg: "#20372a"
  hint-text: "#ffffff"
  pdf-shadow: "rgb(0 0 0 / 8%)"
  menu-shadow: "rgb(0 0 0 / 12%)"
  backdrop: "rgb(7 19 12 / 65%)"
typography:
  title:
    fontFamily: "Noto Sans KR"
    fontSize: "clamp(1.625rem, 1.25rem + 1vw, 2rem)"
    fontWeight: 750
    lineHeight: 1.4
    letterSpacing: "-0.03em"
  section:
    fontFamily: "Noto Sans KR"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "-0.02em"
  section-mobile:
    fontFamily: "Noto Sans KR"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "-0.02em"
  project-title:
    fontFamily: "Noto Sans KR"
    fontSize: "1.125rem"
    fontWeight: 650
    lineHeight: 1.45
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Noto Sans KR"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  navigation:
    fontFamily: "Noto Sans KR"
    fontSize: "1rem"
    fontWeight: 550
    lineHeight: 1.65
  navigation-current:
    fontFamily: "Noto Sans KR"
    fontSize: "1rem"
    fontWeight: 800
    lineHeight: 1.65
  metadata:
    fontFamily: "Noto Sans KR"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.65
  footer:
    fontFamily: "Noto Sans KR"
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: 1.65
  button:
    fontFamily: "Noto Sans KR"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.5
  brand:
    fontFamily: "Noto Sans KR"
    fontSize: "1.5rem"
    fontWeight: 800
    lineHeight: 1.4
    letterSpacing: "-0.025em"
  team-league:
    fontFamily: "Noto Sans KR"
    fontSize: "0.6875rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "0.025em"
  team-label:
    fontFamily: "Noto Sans KR"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.65
  team-schedule:
    fontFamily: "Noto Sans KR"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.65
  team-ranking:
    fontFamily: "Noto Sans KR"
    fontSize: "1.1875rem"
    fontWeight: 850
    lineHeight: 1
rounded:
  small: "0.25rem"
  control: "0.375rem"
  media: "0.5rem"
  panel: "0.75rem"
spacing:
  action-gap: "0.5rem"
  heading-gap: "1.5rem"
  section-gap: "clamp(2rem, 4vw, 3.5rem)"
  site-inset: "clamp(1.5rem, 2.5vw, 2rem)"
components:
  button:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0.5rem 1rem"
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0.5rem 1rem"
  search:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.control}"
    padding: "0.5rem 0.875rem 0.5rem 2.625rem"
  screenshot-selected:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.control}"
    padding: "0.4375rem 0.5rem"
---

# www.dalae37.com 디자인 시스템

## Overview

DaLae37의 프로필, 프로젝트, 인프라와 웹 게임을 소개하는 개인 홈페이지

- 메인에서는 DL과 Amazing 로고, 응원하는 구단을 함께 보여 준다.
- 프로젝트와 웹 게임은 실제 실행 화면, 인프라는 구성도와 요청 흐름을 중심으로 배치한다.
- 녹색과 Noto Sans KR을 유지한다. 색상과 굵기, 간격으로 정보의 순서를 구분한다.

공통 스타일은 [globals.css](../../src/app/globals.css), 색상 단계와 컴포넌트 예시는 [design.json](.impeccable/design.json)에서 관리한다.

## Colors

문서 상단의 색상은 라이트 모드 기준이다. `prefers-color-scheme: dark`에 따라 다크 모드를 적용한다.

| CSS 변수 | 라이트 | 다크 | 용도 |
| --- | --- | --- | --- |
| `--bg` | `#e7eee8` | `#0e1311` | 페이지 바깥 배경, 헤더와 푸터 |
| `--content-bg` | `#ffffff` | `#1b211f` | 본문 배경 |
| `--surface` | `#ffffff` | `#262e2b` | 입력창, 버튼, 메뉴, 구단 카드와 프로젝트 상세 창 |
| `--media-bg` | `#edf2ed` | `#141a18` | 썸네일과 PDF 주변 |
| `--text` | `#19271f` | `#f0f4f1` | 제목과 본문 |
| `--muted` | `#52635a` | `#b7c5bd` | 분류, 보조 설명, 검색 결과 수 |
| `--line` | `#d8e2da` | `#404c46` | 구분선 |
| `--frame-line` | `#c3d2c7` | `#3c4942` | 본문 테두리 |
| `--control-line` | `#738679` | `#8ca595` | 입력창과 버튼 테두리 |
| `--accent` | `#17653e` | `#89d9a8` | 주요 버튼, 링크, 선택 상태와 포커스 |
| `--accent-soft` | `#e1f1e6` | `#1f3c2c` | 마우스를 올린 항목의 배경 |
| `--on-accent` | `#ffffff` | `#0d291a` | 녹색 버튼 위의 글자 |
| `--hint-bg` | `#20372a` | `#dcebe0` | 아이콘 도움말 배경 |
| `--hint-text` | `#ffffff` | `#142219` | 아이콘 도움말 글자 |

PDF, 도면과 구단 엠블럼은 다크 모드에서도 흰색 바탕을 유지한다.

## Typography

- [layout.tsx](../../src/app/layout.tsx)에서 한국어(`lang="ko"`)와 Noto Sans KR 가변 글꼴을 적용한다.
- 본문은 1rem, 행간은 1.65로 설정한다. 프로젝트 상세 설명은 1.75로 넓힌다.
- 한글은 `word-break: keep-all`로 어절을 유지한다. 긴 저장소 이름과 주소는 `overflow-wrap: anywhere`로 줄을 바꾼다.
- 프로젝트 이름과 기술명은 생략하지 않는다. 검색 결과 수에는 고정 폭 숫자를 적용한다.

## Layout

헤더, 본문, 푸터는 `--site-width`(`min(74rem, calc(100% - 2rem))`)로 맞춘다. 좌우 여백(`--site-inset`)에는 본문 테두리 1px을 포함한다. 섹션 간격은 `--section-gap`을 사용한다.

`body`의 가용 폭과 글자 크기를 기준으로 배치를 전환한다. 도면과 구단 카드는 각각의 내부 폭을 기준으로 한다.

| 조건 | 배치 |
| --- | --- |
| 기본 | 헤더 한 줄, 프로젝트와 웹 게임 3열 |
| 84rem 이하 | 맨 위로 이동 버튼을 본문 끝에 배치 |
| 60rem 이상 | 프로젝트 제목, PDF 버튼, 검색창과 결과 수를 한 줄에 배치 |
| 58rem 이하 | 홈 서버 도면과 설명, 클라우드 도면을 세로로 배치 |
| 56rem 이하 | 주 메뉴를 두 번째 줄에 배치(최대 22rem). 기술 분류 아래에 항목 표시. 프로젝트와 웹 게임 2열 |
| 48rem 이하 | 좌우 바깥 여백 .75rem, 안쪽 여백 1.25rem. 상세 표와 서비스 흐름은 세로로 배치 |
| 38.75rem 이하 | 바깥 여백 .5rem, 안쪽 여백 .875rem. PDF와 스크린샷 버튼 2열, 썸네일 최소 폭 15rem 기준 1~2열 |
| 19.25rem 미만 | 주 메뉴 두 줄, PDF 버튼 1열, 온라인 프로필 3열 |
| 15rem 미만 | 검색 아이콘 숨김, 스크린샷 버튼 1열 |
| 높이 30rem 이하 | 사이트 헤더의 상단 고정 해제. 프로젝트 상세 창은 제목과 닫기 버튼을 상단에 유지 |
| 높이 30rem 이하, 가용 폭 35rem 이상 | 스크린샷이 여러 장인 경우 왼쪽에 이미지, 오른쪽에 선택 버튼 2열 |

너비 320, 390, 430, 768, 1024, 1440, 1920px와 분기점 앞뒤에서 확인한다. 글자 크기를 125%, 150%로 키워도 메뉴와 버튼이 겹치지 않아야 한다.

## Elevation & Depth

헤더는 바깥 배경과 같은 색을 사용하고 스크롤을 내리면 하단에 1px 선을 표시한다. 본문은 밝은 배경과 얇은 테두리로 구분한다. PDF 용지와 Family Site 메뉴에만 약한 그림자를 사용한다. 상세 창이 열리면 뒤쪽을 어둡게 하고 본문 스크롤을 잠근다.

## Shapes

메뉴와 PDF 용지는 .25rem, 버튼과 입력창은 .375rem, 이미지와 구단 카드는 `--radius`(.5rem), 본문과 상세 창은 .75rem을 사용한다. 화면 너비가 38.75rem 이하면 본문은 .5rem으로 줄인다. 맨 위로 이동 버튼은 원형이다.

## Components

- **Header / Footer** 현재 메뉴는 기본 글자색을 유지하고 굵기 800, 녹색 밑줄(.1875rem), `aria-current="page"`를 적용한다. 마우스를 올린 다른 메뉴는 얇은 밑줄(.0625rem)로 구분한다. Family Site는 바깥을 클릭하거나 포커스가 나가면 닫는다.
- **맨 위로 이동** 메인에서는 사용하지 않는다. 넓은 화면에서는 스크롤을 내리면 본문 오른쪽에 표시한다. 게시판과 404는 높이 30rem 초과, 검색 결과가 없으면 45rem 이상에서 숨긴다.
- **메인** 왼쪽 위에 두 로고와 구단 카드를 배치하고 오른쪽과 아래는 비워 둔다. 버튼은 고정하고 두 로고는 같은 각도에서 동시에 시작해 10초에 한 바퀴씩 회전한다. 로고 영역과 카드 한 장의 기본 폭은 250px이다. 좁은 화면에서는 카드를 다음 줄로 넘기고 폭을 최대 23rem까지 늘린다. 카드 높이는 최소 150px이며 폭이 14rem 미만이면 순위를 팀명 아래에 표시한다. 순위와 다음 경기에는 각 구단 색을 쓴다. 로딩과 조회 실패는 구분한다.
- **프로필** 기술 목록과 온라인 프로필의 시작점을 맞춘다. 기술명 단위로 다음 줄에 배치하고 한 줄보다 긴 이름만 내부에서 줄을 바꾼다. 같은 줄의 기술명만 점으로 구분한다.
- **PDF** 새 창에서 열기는 녹색 버튼, 다운로드는 테두리 버튼으로 구분한다. 미리보기는 최대 60rem이며 A4 비율을 유지한다. 화면 너비가 56rem 이하이거나 주 입력 장치가 터치인 경우 문서 전체를 페이지와 함께 스크롤한다.
- **프로젝트 / 웹 게임** 16:10 영역 안에 .5rem 여백을 두고 원본 비율을 유지한다. 아래에 이름과 분류를 표시한다. 웹 게임에는 새 창 아이콘을 붙인다.
- **검색** 프로젝트에만 `scrollbar-gutter: stable`을 적용한다. 결과 수를 입력창 옆에 표시하고 화면 낭독기로 알린다. 제목과 분류에 없는 검색어는 일치하는 프로젝트 태그나 공개 저장소 주제를 분류 아래에 표시한다. 검색을 지우면 입력창으로 돌아간다.
- **상세 창** 닫기 버튼을 제외한 너비를 제목과 분류에 배정한다. `dialog`에서 스크린샷을 바꿀 때 이미지 영역과 버튼 위치를 유지한다. 선택 항목은 녹색 배경과 `aria-pressed`로 구분한다. 제목과 본문이 나뉜 문단은 첫 줄을 굵게 표시한다. 상세 창을 열 때 URL을 유지하고 방문 기록을 한 단계 추가한다. 뒤로 가거나 창을 닫으면 검색어와 목록 위치를 복원하고 선택한 프로젝트로 포커스를 돌린다. 화면 너비가 바뀐 경우 선택한 항목을 중심으로 목록을 표시한다.
- **인프라** 도면과 설명을 나란히 배치하고 상세 정보는 `details`로 펼친다. 홈 서버와 AWS 도면은 28rem, 그 외 클라우드 개요는 19rem, 상세 도면은 42rem 미만에서 도면만 좌우로 스크롤한다. 스크롤 안내는 해당 도면 위에 표시한다.
- **게시판 / 404** 준비 상태와 오류 문구는 중앙에 배치한다. 404는 홈으로 돌아가는 버튼을 제공한다.

### 인터랙션과 접근성

- 마우스 효과는 `hover: hover`와 `pointer: fine`에서 적용한다. 색상 전환은 150ms, 버튼 누름과 상세 창 열기는 `--ease-out`으로 각각 160ms, 180ms 동안 전환한다.
- 동작 줄이기 설정에서는 자동 회전, 부드러운 스크롤과 전환 효과를 끈다. 로고는 개별 재생과 일시정지를 지원한다.
- 첫 Tab에서 본문 바로가기를 제공한다. 포커스는 2px 외곽선으로 표시한다. Escape로 메뉴와 상세 창을 닫으면 열었던 항목으로 돌아간다.
- 아이콘 링크에 접근 가능한 이름을 제공한다. 버튼과 검색창의 최소 높이는 `--control-height`(2.75rem)다. 글자 대비는 4.5:1 이상, 조작에 필요한 테두리와 포커스는 3:1 이상으로 맞춘다.

## Do's and Don'ts

- 실제 로고, 스크린샷, 문서와 도면을 유지한다. 제목과 설명은 콘텐츠의 범위에 맞춘다.
- 모든 항목을 카드나 배지로 감싸지 않는다. 섹션 구분을 위해 과한 그림자나 둥근 모서리를 사용하지 않는다.
- 큰 홍보 문구와 장식용 아이콘, 그라데이션, 발광, 반투명 유리 효과를 추가하지 않는다.
- 동작을 알리거나 상태를 구분하는 데 필요한 애니메이션만 사용한다.
