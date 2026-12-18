# learning-note

주제별 학습 노트를 모아 둔 저장소입니다. [메인 페이지](./index.html)를 브라우저에서 열고 원하는 주제의 카드를 선택하세요.

## 학습 노트 목록

- [Spring Boot](./spring-boot/dist/index.html)
  - [강의 추가 및 HTML 생성 방법](./spring-boot/README.md)
- [Next.js 한국어 학습 노트](./nextjs-doc/index.html)
  - [설치부터 시작하기](./nextjs-doc/index.html#/docs/app/getting-started/installation) · [문서 출처와 사용법](./nextjs-doc/README.md)
- [NestJS 한국어 학습 노트](./nestjs-doc/index.html)
  - [첫 프로젝트 만들기](./nestjs-doc/index.html#/first-steps) · [Spring Boot에서 Nest로](./nestjs-doc/index.html#/migrating/spring-boot) · [문서 출처와 사용법](./nestjs-doc/README.md)
- [Quartz.NET 한국어 가이드](./quartz-net/index.html)
  - [4.x 빠른 시작](./quartz-net/index.html#/quartz-4.x/quick-start) · [Cron 표현식 레퍼런스](./quartz-net/index.html#/quartz-4.x/cron-expressions) · [문서 출처와 사용법](./quartz-net/README.md)

저장소를 내려받은 뒤 별도 서버나 Node.js 없이 HTML 파일을 열어 노트를 읽을 수 있습니다. 메인 페이지의 Bootstrap 스타일은 인터넷에 연결되어 있어야 불러올 수 있습니다.

## 새 학습 노트 추가하기

1. `index.html`에서 `<div class="col">` 블록을 복사해 기존 카드 다음에 붙여 넣습니다.
2. 새 카드의 제목과 아이콘을 바꾸고 `href`에 학습 노트의 상대 경로를 입력합니다.
3. 이 README의 학습 노트 목록에도 같은 경로로 링크를 추가합니다.
