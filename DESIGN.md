---
version: alpha
name: Deolkit Workshop Starter
description: 덜킷 사이트의 밝고 선명한 디자인 언어를 초보자 실습용 한 화면 서비스에 적용한 규칙
colors:
  primary: "#7C3AED"
  primary-dark: "#6D28D9"
  accent: "#ED234B"
  background: "#F8FAFC"
  surface: "#FFFFFF"
  text-primary: "#111111"
  text-secondary: "#475569"
  border: "#E2E8F0"
  error: "#DC2626"
typography:
  headline-lg:
    fontFamily: Pretendard Variable
    fontSize: 48px
    fontWeight: 900
    lineHeight: 1.1
    letterSpacing: -0.04em
  headline-md:
    fontFamily: Pretendard Variable
    fontSize: 24px
    fontWeight: 800
    lineHeight: 1.3
    letterSpacing: -0.02em
  body-md:
    fontFamily: Pretendard Variable
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.7
  label-md:
    fontFamily: Pretendard Variable
    fontSize: 14px
    fontWeight: 700
    lineHeight: 1.4
rounded:
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  section: 64px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: 14px
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.xl}"
    padding: 24px
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.md}"
    padding: 14px
---

# 덜킷 수업용 디자인 기준

## Overview

30~50대 비개발자가 처음 봐도 목적과 다음 행동을 바로 찾는 밝고 단정한 화면. 흰색과 슬레이트 바탕에 보라색을 핵심 행동에만 사용한다. 한 화면에는 가장 중요한 버튼 하나를 먼저 보이게 한다.

## 수업용 디자인 프리셋

색을 처음부터 정하기 어렵다면 아래 셋 중 하나만 고릅니다. 프리셋을 섞지 않습니다.

### A. 데이터 대시보드 · 공통 예제 기본값

- 어울리는 서비스: 카카오톡 분석, 일정·매출·설문 통계, 관리 도구
- 색: 짙은 남색 `#0F172A` + 보라 `#7C3AED` + 밝은 회색 `#F8FAFC`
- 구성: 어두운 소개 영역 → 큰 숫자 카드 4개 → 가로 막대와 간단한 그래프
- 느낌: 숫자가 먼저 보이는 단정한 업무 도구

### B. 친근한 카드

- 어울리는 서비스: 모임 신청, 체크리스트, 동네·반려동물 서비스
- 색: 흰색 + 보라 `#7C3AED` + 코랄 `#ED234B`
- 구성: 큰 제목과 이미지 → 입력 카드 → 결과 카드
- 느낌: 어렵지 않고 따뜻한 생활 서비스

### C. 깔끔한 예약·접수

- 어울리는 서비스: 공방·상담·장비 예약, 문의 접수, 견적 신청
- 색: 짙은 청록 `#0F3D3E` + 민트 `#D1FAE5` + 흰색
- 구성: 서비스 요약 → 선택 항목 → 대표 신청 버튼 → 접수 결과
- 느낌: 신뢰감이 필요한 소상공인용 화면

선택 예시: `A 프리셋으로 해줘`라고 Cursor에 말하면 됩니다.

## 참고 사이트 URL을 디자인에 쓰는 방법

참고 사이트가 있다면 URL을 `docs/SPEC.md`에 적고 Cursor에게 먼저 화면을 분석하게 합니다.

```text
참고 사이트: [URL]
이 사이트에서 색 조합, 여백, 카드 모양, 정보 순서만 분석해줘.
로고·문구·사진은 복사하지 말고 우리 서비스에 맞는 디자인 규칙 3개로 바꿔줘.
내가 승인하면 선택한 프리셋을 유지한 채 그 규칙만 적용해줘.
```

- 참고 사이트의 로고·상품 사진·문구를 그대로 가져오지 않습니다.
- 꼭 넣을 이미지는 직접 준비해 `public/images`에 넣습니다.
- URL을 열 수 없다면 화면 캡처를 `public/images`에 넣고 같은 방식으로 분석합니다.
- 이미지는 늘리거나 찌그러뜨리지 않고 원본 비율을 유지합니다.

## Colors

- 보라색 `primary`는 대표 버튼, 선택 상태, 핵심 숫자에 사용한다.
- 빨간색 `accent`는 특별한 강조나 경고에만 사용한다. 대표 버튼과 경쟁시키지 않는다.
- 본문은 `text-primary`, 설명은 `text-secondary`, 카드 경계는 `border`를 사용한다.
- 새로운 임의 색상을 추가하기 전에 이 팔레트로 해결한다.

## Typography

- 모든 한글 화면은 `Pretendard Variable`, `Pretendard`, 시스템 글꼴 순서로 사용한다.
- 큰 제목은 800~900, 본문은 400~500, 버튼과 라벨은 700을 사용한다.
- 긴 문장보다 제목·짧은 설명·행동 문구로 나눈다.
- 본문은 16px 미만으로 줄이지 않는다.

## Layout

- 모바일을 먼저 확인하고 데스크톱 최대 폭은 약 1152px로 제한한다.
- 간격은 8px 단위로 맞추고, 카드 안쪽 여백은 24px를 기본으로 한다.
- 화면마다 핵심 행동 하나가 스크롤 전에 보이게 한다.
- 입력 → 버튼 → 결과가 위에서 아래로 자연스럽게 이어지게 한다.

## Elevation & Depth

- 카드 구분은 얇은 테두리와 약한 그림자로 만든다.
- 진한 그림자, 유리 효과, 과한 그라데이션을 한 화면에 섞지 않는다.

## Shapes

- 버튼과 입력창은 12px, 카드는 24px 둥근 모서리를 사용한다.
- 같은 화면에서 각진 카드와 과도하게 둥근 카드를 혼용하지 않는다.

## Components

- 아이콘은 `lucide-react`만 사용한다. 이모지를 기능 아이콘 대신 사용하지 않는다.
- 대표 버튼은 보라색 배경, 흰 글자, 굵은 라벨을 사용한다.
- 입력창에는 항상 보이는 라벨과 이해하기 쉬운 예시를 둔다.
- 빈 목록에는 오류처럼 보이는 빈 화면 대신 다음 행동을 안내한다.

## Images

- 참가자가 꼭 넣고 싶은 이미지는 `public/images` 폴더에 저장한다.
- `docs/SPEC.md`의 이미지 목록에 `파일명 · 넣을 위치 · 용도 · 대체 설명`을 먼저 적는다.
- 제공된 이미지는 빠뜨리거나 비슷한 임시 이미지로 교체하지 않는다.
- 이미지는 `width: 100%`, `height: auto`, `object-fit: contain`을 기본으로 사용해 원본 비율을 유지한다.
- 얼굴, 제품, 작품의 일부를 잘라야 한다면 먼저 사용자에게 확인한다.
- 모든 의미 있는 이미지에 한국어 대체 설명을 넣는다.

## Do's and Don'ts

- Do: TypeScript, React, Vite, Tailwind CSS, Lucide React, Supabase 구조를 유지한다.
- Do: 구현 전 이 파일과 `docs/SPEC.md`를 함께 읽는다.
- Do: 모바일 360px와 데스크톱 화면을 둘 다 확인한다.
- Don't: Python, Java, PHP, 별도 서버 프레임워크로 바꾸지 않는다.
- Don't: Bootstrap, Material UI 등 새로운 디자인 라이브러리를 추가하지 않는다.
- Don't: 사용자가 준 이미지를 가로·세로로 늘리거나 찌그러뜨리지 않는다.
- Don't: 한 화면에 대표 버튼을 여러 개 만들어 우선순위를 흐리지 않는다.

## 참가자가 바꿀 네 가지

1. 서비스명과 설명
2. 디자인 프리셋 A·B·C 중 하나
3. 꼭 넣을 이미지의 파일명·위치·용도
4. 참고 사이트 URL 또는 화면 캡처(선택)

나머지 기술 구성은 수업 중 바꾸지 않는다.
