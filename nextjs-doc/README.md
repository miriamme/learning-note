# Next.js 한국어 학습 노트

[학습 사이트](./index.html)를 브라우저로 열면 별도의 서버나 패키지 설치 없이 읽을 수 있습니다. 원문 삽화와 외부 링크에는 인터넷 연결이 필요합니다.

- 상단 검색창이나 Ctrl+K 또는 Cmd+K로 한국어와 영어 제목, 본문, 코드를 검색합니다.
- 사이드바에서 App Router와 Pages Router를 전환합니다.
- 영어로 보기를 누르면 같은 문서의 영어 본문이 열립니다. 공식 문서 링크에서는 현재 공개된 버전을 볼 수 있습니다.
- 설치, 레이아웃과 페이지, 서버 컴포넌트와 클라이언트 컴포넌트, 라우트 핸들러 문서에는 별도로 작성한 추가 실습이 있습니다.

## 번역 범위와 출처

2026년 12월 18일에 가져온 [Next.js 공식 문서](https://nextjs.org/docs)의 16.5.3 목차를 기준으로 합니다. [통합 원문](https://nextjs.org/docs/llms-full.txt)의 487개 문서에 [App Router 목차](https://nextjs.org/docs/llms.txt)와 [Pages Router 목차](https://nextjs.org/docs/pages/llms.txt)에 있는 공급자별 어댑터 지원 현황 두 문서를 추가했습니다. 목차 밖의 오류 메시지 도움말과 외부 강좌는 원본 사이트로 연결됩니다.

Argos 영어·한국어 모델을 로컬에서 실행해 본문을 번역하고 주요 제목, 소개, 설치 안내, 일부 기술 용어를 직접 교정했습니다. 전체 번역에 대한 수동 검수는 마치지 않았습니다. 어색한 표현이나 오역이 있을 수 있습니다. 코드 블록 안의 주석과 터미널 출력, 그림 안의 문구는 원문을 유지했습니다.

## 문서 파일 구성

`docs.js`에는 문서 경로, 한국어 제목, 영어 제목을 목차 순서로 저장합니다. 본문은 공식 문서 경로에 맞춰 한 문서당 한 파일로 나눴습니다.

| 위치 | 내용 |
| --- | --- |
| `docs/index.js` | 첫 화면 |
| `docs/app.js`, `docs/app/` | App Router 개요와 하위 문서 |
| `docs/pages.js`, `docs/pages/` | Pages Router 개요와 하위 문서 |
| `docs/architecture.js`, `docs/architecture/` | 아키텍처 |
| `docs/community.js`, `docs/community/` | 커뮤니티 |
| `examples.js` | 추가 실습 |

예를 들어 [App Router 설치 문서](./docs/app/getting-started/installation.js)의 `ko`에는 한국어 HTML, `en`에는 영어 HTML이 있습니다. 본문만 수정할 때는 해당 파일만 편집하면 됩니다. 새 문서를 추가할 때는 같은 경로를 `docs.js`에도 등록하세요.

페이지를 열면 해당 문서만 불러옵니다. 첫 검색어를 입력하면 전체 본문을 읽어 검색 색인을 메모리에 만듭니다. 새로고침하면 색인이 초기화됩니다.

원문 저작권은 Vercel, Inc.에 있으며 [MIT 라이선스](./LICENSE.md)를 따릅니다. 이 사이트는 비공식 한국어 번역본입니다.
