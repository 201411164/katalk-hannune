# Cursor 바이브 코딩 · AI 팀장 스타터

요구사항 정의부터 화면 제작과 상대 테스트까지 이어지는 수업용 프로젝트입니다. 저장이 필요한 사람은 Supabase, 기록과 웹 배포가 필요한 사람은 GitHub Desktop과 Vercel에 선택적으로 도전합니다. `docs/SPEC.md`는 무엇을 왜 만들지 정하는 주문서, `DESIGN.md`는 화면을 어떤 모습으로 만들지 정하는 디자인 기준입니다.

수업 중에는 [deolkit.kr/cursor-class/live](https://deolkit.kr/cursor-class/live)를 계속 열어두세요. 장표 번호와 같은 단계에서 프롬프트를 복사하고, 결과를 확인한 뒤 완료 체크를 누르면 됩니다.

만들 서비스가 정리되지 않았다면 기본 화면인 `카톡 한눈에`를 그대로 따라갑니다. 가명 카카오톡 TXT를 올려 사람별 대화 횟수·비율·기간별 통계를 만듭니다. 기록을 다시 보고 싶은 사람만 Supabase에 숫자 요약을 저장합니다.

## 수업에서 고정하는 기술

- 언어: TypeScript
- 화면: React + Vite
- 스타일: Tailwind CSS + Pretendard
- 아이콘: Lucide React
- 선택 저장: Supabase
- 선택 웹 배포: Vercel

무엇을 만들지는 자유지만 이 기술 조합은 수업 중 바꾸지 않습니다. 덜킷 사이트와 같은 TypeScript·React·Tailwind·Lucide 조합을 사용하고, 시작 속도를 위해 실행 틀은 Vite로 단순화했습니다.

## 1. 시작

먼저 [Node.js LTS](https://nodejs.org/en/download)를 설치합니다. 설치가 끝나면 Cursor를 완전히 닫았다가 다시 열고 아래 두 명령의 버전 숫자가 보이는지 확인합니다.

```powershell
node -v
npm -v
```

숫자가 보이면 프로젝트 폴더에서 아래 명령을 실행합니다.

```powershell
npm install
npm run dev
```

Cursor에서 이 폴더 전체를 연 뒤 Agent에게 다음처럼 요청합니다.

```text
docs/SPEC.md와 DESIGN.md를 읽고 빠진 요구사항과 충돌을 찾아줘. 아직 코드는 수정하지 마.
```

요구사항을 고친 뒤 구현 계획을 검토하고, 완료 전에는 다음을 실행합니다.

```text
$verify-before-done 완료라고 말하지 말고 직접 검증해줘.
```

## 2. 수업 완주선

1. 첫 화면이 PC와 모바일 크기에서 열림
2. 핵심 버튼 1개가 동작
3. 입력이나 파일에 맞는 결과가 화면에 표시
4. 옆 사람이 설명 없이 사용하고 멈춘 지점 기록

여기까지가 핵심 완주입니다. 시간이 남으면 아래 세 가지 중 필요한 것만 선택합니다.

5. Supabase에 결과 저장
6. GitHub Desktop으로 첫 기록 남기기
7. Vercel로 웹 배포 주소 만들기

수업 중에는 [docs/QUICK_START_PROMPTS.md](docs/QUICK_START_PROMPTS.md)를 위에서부터 그대로 따라갑니다. 배경 설명이 필요할 때만 [docs/START_HERE.md](docs/START_HERE.md), [docs/CURSOR_REQUEST_EXAMPLES.md](docs/CURSOR_REQUEST_EXAMPLES.md), [docs/DEPLOY_CHECKLIST.md](docs/DEPLOY_CHECKLIST.md)를 봅니다.

## 3. 포함된 스킬

- `$challenge-idea`: 만들기 전 숨은 가정과 실패 원인 확인
- `$verify-before-done`: 빌드·브라우저·파일 증거 확인
- `$write-handoff`: 다음 대화용 인수인계 작성
- `$plan-parallel-work`: 독립 작업과 순차 작업 분리
- `$ship-web-app`: Supabase·GitHub Desktop·Vercel 웹 배포 점검

## 4. 꼭 넣고 싶은 이미지

이미지를 `public/images` 폴더에 넣고 `docs/SPEC.md`의 이미지 목록에 파일명·위치·용도·대체 설명을 적습니다. Cursor에게 원본 비율 유지와 지정 이미지 누락 여부까지 확인시킵니다.

## 5. 선택 도전: Supabase 연결 방식

신청·예약·분석 기록을 다시 보고 싶은 사람만 진행합니다. Cursor의 안내에 따라 저장 공간을 준비한 뒤 API 연결 정보 두 개를 전달합니다. Vercel 웹 배포까지 한 사람은 같은 두 값을 Vercel에도 넣습니다. 자세한 순서는 [docs/CONNECT_SUPABASE.md](docs/CONNECT_SUPABASE.md)에 있습니다.
