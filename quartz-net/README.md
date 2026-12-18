# Quartz.NET 한국어 가이드

[가이드 열기](./index.html)에서 시작하세요. 가이드를 읽는 데는 서버나 .NET 설치가 필요 없습니다. 공식 문서 및 외부 API 레퍼런스로 이동할 때는 인터넷 연결이 필요합니다.

## 학습 순서

1. [4.x 빠른 시작](./index.html#/quartz-4.x/quick-start)에서 콘솔 앱에 Quartz를 설치하고 첫 작업을 실행합니다.
2. [작업과 트리거](./index.html#/quartz-4.x/tutorial/jobs-and-triggers)에서 실행할 코드와 실행 일정을 분리하는 방법을 익힙니다.
3. [단순 트리거](./index.html#/quartz-4.x/tutorial/simpletriggers)로 반복 횟수와 총 실행 횟수를 비교합니다.
4. [Cron 트리거](./index.html#/quartz-4.x/tutorial/crontriggers)로 서울 시간 기준 평일 오전 9시의 다음 실행일을 계산합니다.
5. [Cron 표현식 레퍼런스](./index.html#/quartz-4.x/cron-expressions)에서 초 필드의 `0`과 `*`가 어떻게 다른지 실습합니다.

‘추가 실습’으로 표시한 네 예제는 독립적인 콘솔 프로그램입니다. .NET 11 SDK와 Quartz 4.10.0으로 실행을 확인했습니다. 원문 코드에는 더 큰 프로젝트에서 일부만 발췌한 예제도 있습니다.

## 탐색과 파일 구성

- 왼쪽 메뉴에서 버전을 선택합니다. Ctrl+K 또는 Cmd+K로 모든 버전의 제목, 한국어와 영어 본문, 코드를 검색합니다. 첫 검색 시 각 문서를 읽어 메모리에 색인을 만듭니다.
- ‘영어로 보기’는 저장된 원문을 표시합니다. ‘공식 문서’는 온라인 원본으로 연결합니다.
- `docs.js`는 경로, 한국어 제목, 영어 제목, 분류, 버전을 담은 목차입니다. 버전 값이 0인 문서는 공통 메뉴에 표시됩니다.
- 본문은 `docs/` 아래에 문서별로 나뉩니다. 예를 들어 `docs/quartz-4.x/quick-start.js`의 `ko`와 `en`에 번역문과 원문이 들어 있습니다. 추가 예제는 `examples.js`에 있습니다.

## 출처와 번역 범위

[Quartz.NET 공식 문서](https://www.quartz-scheduler.net/documentation/)의 [원본 저장소 스냅샷](https://github.com/quartznet/quartznet/tree/1271436d430cae70055dc0b1b0ff67554eba8089/docs/documentation)을 사용했습니다. 공통 문서와 1.x부터 4.x까지 본문이 있는 162개 문서를 번역했습니다. 본문이 비어 있던 1.x, 2.x, 3.x의 시작 페이지는 해당 버전의 목차로 구성했습니다. 별도 API 레퍼런스는 버전별 외부 링크로 제공합니다.

이 비공식 한국어판은 원본 마크다운을 HTML로 변환하고 Argos 영어·한국어 모델로 로컬 번역한 뒤 주요 제목, 빠른 시작, 입문 튜토리얼과 Cron 설명 일부를 직접 교정했습니다. 모든 문장을 수동 검수하지 않았습니다. 코드와 코드 주석은 원문을 유지했으며 정확한 옵션과 동작은 영어판과 대조할 수 있습니다.

원문은 Quartz.NET 기여자들이 작성했습니다. [Apache License 2.0](./LICENSE.txt)과 [PrismJS 라이선스](./vendor/prism-LICENSE.txt)를 포함합니다.
