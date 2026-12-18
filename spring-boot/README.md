# Spring Boot 학습 노트 소스

## 바로 열기

ZIP 전체를 압축 해제한 뒤 dist/index.html을 엽니다. 미리 생성한 HTML이 들어 있어 읽을 때는 서버나 Node.js가 필요 없습니다. 왼쪽 메뉴는 실제 HTML 파일로 연결됩니다.

## 다음 강의 추가 (Windows CMD)

Node.js 20 이상이 필요합니다. Marked 17.0.5와 라이선스를 vendor에 포함했으므로 npm install은 필요 없습니다.
압축을 푼 폴더에서 CMD를 열고 다음 명령을 실행하세요.

```cmd
node -v
copy lesson-template.md content\18.next-lesson.md
code content\18.next-lesson.md
```

VS Code에서 첫 줄의 제목과 본문을 수정하고 UTF-8로 저장한 뒤 실행합니다.

```cmd
build.cmd
start "" "dist\index.html"
```

직접 실행할 때는 node build.mjs를 사용합니다. 새 글이 dist/18.next-lesson.html로 생성되고 기존 페이지의 메뉴, 이전·다음 링크, 검색 데이터도 갱신됩니다. 기존 탭은 새로고침하세요.

## 작성 규칙

- content 바로 아래에 01.spring-boot.md처럼 번호와 짧은 이름을 사용합니다. 파일명은 숫자 순으로 정렬하며 index.md는 예약되어 있습니다.
- 첫 줄은 # 제목 형태의 일반 텍스트, 다음 문단은 요약, 이후 본문은 ## 소제목으로 구성합니다.
- 표, 인용문, 언어를 표시한 코드 블록, 접이식 해설을 지원합니다. 예제는 content/10.ioc-di-bean.md를 보세요.
- 다른 강의는 [첫 강의](01.spring-boot.md)처럼 연결하세요. 빌드 시 .html로 바뀝니다.
- 그림은 content/images에 넣고 ![설명](images/example.png)로 참조합니다.
- 강의 삭제는 원본 md를 제거하고 다시 빌드하세요. 사용하지 않는 그림은 dist/images에서도 직접 지웁니다.
- 본문 HTML을 허용하므로 직접 작성했거나 신뢰하는 Markdown만 사용하세요.

## 파일 구성

- content/ 강의 원본. 1~17강을 포함하며 다음 단원은 필요할 때 추가합니다.
- lesson-template.md 새 강의 양식. content 밖에 있으므로 메뉴에 나오지 않습니다.
- build.mjs 변환, 메뉴와 검색 색인 생성. build.cmd는 Windows 실행용입니다.
- theme/page.html 공통 화면, style.css 디자인, site.js 검색과 복사, art.js 배너 그림과 아이콘
- vendor/ Markdown 변환 라이브러리와 라이선스
- dist/ 생성 결과물. 이 폴더만 복사해 읽을 수 있습니다. 직접 수정하면 다음 빌드에서 덮어씁니다.

Java와 MSSQL 실행 환경은 웹사이트 빌드와 별개입니다. 강의 코드는 직접 실습할 예제이며 완성된 FreeBoard 서버 프로젝트가 아닙니다.
