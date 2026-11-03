# 연습용 스캐폴드

`igo-website-nextjs.zip`(완성본)과 같은 스택(Next.js 14 App Router + TypeScript + Tailwind)이지만,
진짜 필요한 설정 파일과 홈페이지 자리표시자 하나만 있습니다. 나머지는 전부 직접 만들어보는 용도입니다.

## 실행

```bash
npm install
npm run dev
```

`http://localhost:3000` 접속하면 "여기서부터 시작하세요"만 보이는 게 정상입니다.

## 포함된 것

- `package.json`, `tsconfig.json`, `next.config.js`, `postcss.config.js` — 필수 설정 파일
- `tailwind.config.ts` — **색상 토큰 등은 비워뒀습니다.** 완성본의 `primary`/`igo` 팔레트를 직접 설계해보세요.
- `src/app/layout.tsx` — 최소 루트 레이아웃 (폰트, 메타데이터도 아직 없음)
- `src/app/page.tsx` — 플레이스홀더 홈 페이지 하나

## 포함되지 않은 것 (직접 만들어볼 부분)

- `src/components/` 전체 (Header, Footer, 공통 UI 등)
- `src/lib/api/` 전체 (백엔드 연동 클라이언트)
- `src/types/` 전체
- 모든 라우트 페이지 (`app/company/*`, `app/news/*` 등)

완성본을 옆에 띄워두고 참고하면서, README나 이전 대화에서 안내한 순서(레이아웃 → 정적 페이지 →
API 연동 페이지 → 목록/상세 → 폼 제출)대로 하나씩 채워나가시면 됩니다.
