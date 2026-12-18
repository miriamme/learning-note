# NestJS 한국어 학습 노트

[학습 사이트](./index.html)를 브라우저에서 열면 됩니다. 별도 서버나 패키지 설치 없이 본문을 읽을 수 있습니다. 외부 링크와 일부 외부 삽화에는 인터넷 연결이 필요합니다.

처음이라면 [첫 프로젝트 만들기](./index.html#/first-steps)에서 앱을 실행하고 [컨트롤러](./index.html#/controllers), [프로바이더](./index.html#/providers), [모듈](./index.html#/modules) 순으로 읽어 보세요. Spring Boot를 사용해 봤다면 [Spring Boot에서 Nest로](./index.html#/migrating/spring-boot)에서 익숙한 개념을 비교할 수 있습니다.

## 사용법

- Ctrl+K 또는 Cmd+K로 한국어와 영어 제목, 본문, 코드를 검색합니다. 처음 검색할 때 전체 문서로 검색 색인을 만듭니다.
- 영어로 보기를 선택하면 같은 위치의 문서를 영어로 읽을 수 있습니다. 공식 문서 링크는 온라인 원본을 엽니다.
- TypeScript와 JavaScript 예제가 모두 있는 곳은 두 코드를 차례로 표시합니다. 복사 버튼은 줄 번호를 제외한 코드만 복사합니다.
- 첫 프로젝트, 컨트롤러, 프로바이더, 파이프, 예외 필터에는 별도로 작성한 실습을 추가했습니다. 각각 새 Nest CLI 기본 프로젝트를 기준으로 한 독립 예제입니다.

## 문서 수정

`docs.js`에는 경로, 한국어 제목, 영어 제목, 분류를 목차 순서로 저장합니다. 첫 화면은 `docs/index.js`에 있습니다. 다른 문서는 공식 경로에 대응하는 개별 파일로 관리합니다. 예를 들어 `/security/authentication`의 본문은 `docs/security/authentication.js`의 `ko`와 `en`에 들어 있습니다. 추가 실습은 `examples.js`에서 수정합니다.

## 출처와 번역 범위

[NestJS 공식 사이트맵](https://docs.nestjs.com/sitemap.xml)의 192개 페이지와 [공식 저장소](https://github.com/nestjs/docs.nestjs.com/tree/master/content)의 컨설팅 안내를 포함했습니다. 과거 버전과 외부 사이트에서 제공하는 API 레퍼런스 및 강좌는 번역 범위에 포함하지 않았습니다.

Argos 영어·한국어 모델로 본문을 로컬 번역하고 목차, 소개, 첫 프로젝트, 주요 개념과 Spring Boot 비교 문서 일부를 직접 교정했습니다. 모든 문장을 수동 검수하지 않았으므로 기술 용어나 동작 설명이 모호할 때 영어 원문을 함께 확인하세요. 코드와 주석, 터미널 출력, 그림 안의 문구는 원문 표기를 유지했습니다.

원본 문서와 삽화의 출처는 NestJS 공식 저장소입니다. [원본 MIT 라이선스](./LICENSE.md)와 [PrismJS 라이선스](./vendor/prism-LICENSE.txt)를 함께 제공합니다. 이 사이트는 비공식 한국어 번역본입니다.
