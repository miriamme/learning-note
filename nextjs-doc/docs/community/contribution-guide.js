registerDocument("/docs/community/contribution-guide", {
  ko: `<p>Next.js Docs 기여 가이드에 오신 것을 환영합니다! 우리는 당신을 기쁘게 생각합니다.</p>
<p>이 페이지는 Next.js 문서를 편집하는 방법에 대한 지침을 제공합니다. 우리의 목표는 커뮤니티의 모든 사람들이 기여하고 우리의 문서를 개선하기 위해 권한을 부여하는 것입니다.</p>
<h2 id="why-contribute">왜 기여?</h2>
<p>오픈 소스 작업은 결코 수행되지 않으며 문서는 없습니다. docs에 기여하는 것은 초보자들에게 공개 소스에 참여하고 경험이 풍부한 개발자들이 커뮤니티에 대한 지식을 공유하면서 더 복잡한 주제를 명확하게하는 좋은 방법입니다.</p>
<p>Next.js docs에 기여함으로써, 모든 개발자들에게 더 강력한 학습 리소스를 구축할 수 있도록 돕습니다. 태풍, 혼란스러운 부분을 발견했거나 특정 주제가 누락되어있는 것을 깨달았을 때, 당신의 기여가 환영되고 평가됩니다.</p>
<h2 id="how-to-contribute">기여하는 방법</h2>
<p>docs content can be found on the <a href="https://github.com/vercel/next.js/tree/canary/docs">Next.js repo</a>. 기여하려면 GitHub에서 파일을 직접 편집하거나 저장소를 복제하고 로컬로 파일을 편집할 수 있습니다.</p>
<h3 id="github-workflow">GitHub Workflow</h3>
<p>GitHub에 새로운 경우 <a href="https://opensource.guide/how-to-contribute/#opening-a-pull-request">GitHub Open Source Guide</a>를 읽어보시고 저장소를 찾으려면 분기를 만들고, pull request를 제출하십시오.</p>
<blockquote>
<p>알아 두기</p>
<p>아래 docs code는 Next.js 공개 재포에 동기화되는 개인 codebase에 살고 있습니다. 이것은 로컬로 docs를 미리 볼 수 없다는 것을 의미합니다. 그러나 pull request를 merging한 후 <a href="#/docs">nextjs.org</a>에 변경 사항을 볼 수 있습니다.</p>
</blockquote>
<h3 id="writing-mdx">MDX를 읽기</h3>
<p>docs는 <a href="https://mdxjs.com/">MDX</a>에서 작성된, JSX 문법을 지원하는 마크다운 형식입니다. 이로 인해 docs에서 React 컴포넌트를 포함할 수 있습니다. Markdown 가이드를 참조하여 빠른 개요를 위한 Markdown 가이드를 참조하십시오. <a href="https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax">↗ GitHub Markdown Guide</a></p>
<h3 id="vscode">VSCode</h3>
<h4 id="previewing-changes-locally">로컬로 미리보기 변경</h4>
<p>VSCode는 로컬로 편집할 수 있는 내장 Markdown 미리보기를 가지고 있습니다. MDX 파일을 위한 미리보기를 활성화하려면 사용자 설정에 구성 옵션을 추가해야 합니다.</p>
<p>명령 팔레트 (<code>⌘ + ⇧ + P</code> Mac 또는 <code>Ctrl + Shift + P</code> Windows에서)를 열고 <code>Preferences: Open User Settings (JSON)</code>를 검색합니다.</p>
<p>그런 다음 <code>settings.json</code> 파일에 다음 줄을 추가하십시오.</p>
<pre data-lang='json title="settings.json"'><code>{
  "files.associations": {
    "*.mdx": "markdown"
  }
}</code></pre>
<p>다음 명령 팔레트를 다시 열고 <code>Markdown: Preview File</code> 또는 <code>Markdown: Open Preview to the Side</code>를 검색하십시오. 형식 변경 사항을 볼 수있는 미리보기 창을 열 것입니다.</p>
<h4 id="extensions">확장</h4>
<p>VSCode 사용자에 대한 다음 확장을 권장합니다.</p>
<ul>
<li><a href="https://marketplace.visualstudio.com/items?itemName=unifiedjs.vscode-mdx">MDX</a>: MDX를 위한 Intellisense와 구문 강조.</li>
<li><a href="https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode">Prettier</a>: 저장에 체재 MDX 파일.</li>
</ul>
<h3 id="review-process">검토 프로세스</h3>
<p>기여를 제출하면 Next.js 또는 Developer Experience 팀이 변경 사항을 검토하고 피드백을 제공하며, 준비할 때 Pull 요청을 병합합니다.</p>
<p>당신은 질문이 있거나 PR의 의견에 대한 추가 지원이 필요한 경우 우리를 알 수 있습니다. 다음 .js docs에 기여하고 커뮤니티의 일부가 되십시오!</p>
<blockquote>
<p><strong>Tip:</strong></p>
<p><code>pnpm prettier-fix</code>을 실행하여 PR을 제출하기 전에 Prettier를 실행하십시오.</p>
</blockquote>
<h2 id="file-structure">파일 구조</h2>
<p>docs는 파일 시스템 라우팅을 사용합니다. <a href="https://github.com/vercel/next.js/tree/canary/docs">/docs</a> 내부의 각 폴더와 파일은 경로 세그먼트를 나타냅니다. 이 세그먼트는 URL 경로, 탐색 및 빵 부스를 생성하는 데 사용됩니다.</p>
<p>파일 구조는 사이트에서 볼 수있는 탐색을 반영하고 기본으로 탐색 항목은 알파벳으로 분류됩니다. 그러나, 우리는 폴더 또는 파일 이름에 두 자리 번호 (<code>00-</code>)를 미리 출원하여 항목의 순서를 변경할 수 있습니다.</p>
<p>예를 들어, 함수 API 참조에서, 페이지는 개발자가 특정 기능을 찾기 위해 쉽게 만들 수 있기 때문에 알파벳으로 분류됩니다. <a href="#/docs/app/api-reference/functions">↗ functions API Reference</a></p>
<pre data-lang="txt"><code>04-functions
├── after.mdx
├── cacheLife.mdx
├── cacheTag.mdx
└── ...</code></pre>
<p>하지만, 앱 라우터 섹션에서, 파일은 순서 개발자에서 분류 된 두 자리 번호로 접두어 이러한 개념을 배울 수 있습니다. <a href="#/docs/app">↗ app router section</a></p>
<pre data-lang="txt"><code>01-getting-started
├── 01-installation.mdx
├── 02-project-structure.mdx
├── 03-layouts-and-pages.mdx
└── ...</code></pre>
<p>페이지를 빠르게 찾을 수 있도록, 당신은 VSCode에 검색 막대를 열 <code>⌘ + P</code> (Mac) 또는 <code>Ctrl + P</code> (Windows)을 사용할 수 있습니다. 그런 다음, 당신이 찾고있는 페이지의 슬러그를 입력합니다. E.g. <code>installation</code></p>
<blockquote>
<p>왜 나타나지 않습니까?</p>
<p>우리는 (문서 항법을 생성하는 다른 대중적인 방법)를 사용하여 고려합니다, 그러나 우리는 그 표가 빨리 파일과 동기화의 밖으로 얻을 것이라는 점을 발견했습니다. File-system routing는 docs의 구조에 대해 생각하고 Next.js에 더 많은 네이티브를 느낍니다.</p>
</blockquote>
<h2 id="metadata">Metadata</h2>
<p>각 페이지에는 3개의 dashes에 의해 분리된 파일의 상단에 메타데이터 블록이 있습니다.</p>
<h3 id="required-fields">필수 필드</h3>
<p>다음 필드는 필수 사항입니다:</p>
<table>
<thead>
<tr>
<th>(주)에이치</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>title</code></td>
<td>페이지의 <code>&lt;h1&gt;</code> 제목, SEO 및 OG 이미지에 사용됩니다.</td>
</tr>
<tr>
<td><code>description</code></td>
<td>페이지의 설명, SEO에 대한 <code>&lt;meta name="description"&gt;</code> 태그에 사용.</td>
</tr>
</tbody></table>
<pre data-lang='yaml title="required-fields.mdx"'><code>---
title: Page Title
description: Page Description
---</code></pre>
<p>페이지 제목을 2-3 단어 (예를 들어, 이미지 최적화)로 제한하는 것이 좋은 연습이며 1-2 문장 (예를 들어, Next.js에서 이미지를 최적화하는 방법을 알아보세요).</p>
<h3 id="optional-fields">선택 필드</h3>
<p>다음 필드는 선택 사항입니다:</p>
<table>
<thead>
<tr>
<th>(주)에이치</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>nav_title</code></td>
<td>페이지의 <code>title</code>을 탐색에 덮어줍니다. 페이지의 <code>title</code>이 너무 오래 적합 할 때 유용합니다. 제공되지 않은 경우 <code>title</code> 필드가 사용됩니다.</td>
</tr>
<tr>
<td><code>source</code></td>
<td><a href="#/docs/community/contribution-guide#shared-pages">공유 페이지</a>로 콘텐츠를 끌어 넣으십시오. 공유 페이지를 참조하십시오.</td>
</tr>
<tr>
<td><code>related</code></td>
<td>문서의 하단에 관련 페이지 목록입니다. 이 카드로 자동으로 전환됩니다. <a href="#/docs/community/contribution-guide#related-links">관련 링크</a> 참조.</td>
</tr>
<tr>
<td><code>version</code></td>
<td>개발 단계. 예를들면 <code>experimental</code>, <code>legacy</code>, <code>unstable</code>, <code>RC</code></td>
</tr>
</tbody></table>
<pre data-lang='yaml title="optional-fields.mdx"'><code>---
nav_title: Nav Item Title
source: app/building-your-application/optimizing/images
related:
  description: See the image component API reference.
  links:
    - app/api-reference/components/image
version: experimental
---</code></pre>
<h2 id="app-and-pages-docs"><code>App</code> 및 <code>Pages</code> 문서</h2>
<p>App Router 및 Pages Router의 대부분의 기능들은 완전히 다릅니다. 각 문서는 별도의 섹션(<code>02-app</code> 및 <code>03-pages</code>)에 보관됩니다. 그러나 그들 사이에 공유되는 몇 가지 기능이 있습니다.</p>
<h3 id="shared-pages">공유 페이지</h3>
<p>콘텐츠 복제를 방지하고 동기화 된 콘텐츠를 위험하기 위해 <code>source</code> 필드를 사용하여 한 페이지에서 다른 페이지로 콘텐츠를 끌어냅니다. 예를 들어, <code>&lt;Link&gt;</code> 컴포넌트는 주로 App 및 Pages와 동일하게 동작합니다. 콘텐츠의 확산 대신 <code>app/.../link.mdx</code>에서 <code>pages/.../link.mdx</code>로 콘텐츠를 끌어 당길 수 있습니다.</p>
<pre data-lang='mdx title="app/.../link.mdx"'><code>---
title: &lt;Link&gt;
description: API reference for the &lt;Link&gt; component.
---

This API reference will help you understand how to use the props
and configuration options available for the Link Component.</code></pre>
<pre data-lang='mdx title="pages/.../link.mdx"'><code>---
title: &lt;Link&gt;
description: API reference for the &lt;Link&gt; component.
source: app/api-reference/components/link
---

{/* DO NOT EDIT THIS PAGE. */}
{/* The content of this page is pulled from the source above. */}</code></pre>
<p>우리는 따라서 한 곳에서 콘텐츠를 편집하고 두 섹션에서 반영했습니다.</p>
<h3 id="shared-content">Shared Content</h3>
<p>공유된 페이지에서, 때로는 App Router 또는 Pages Router가 특정한 콘텐츠가 있을 수 있습니다. 예를 들어, <code>&lt;Link&gt;</code> 컴포넌트는 <code>shallow</code> prop을 가지고 있으며, 페이지에는 사용할 수 있지만 App에서는 없습니다.</p>
<p>올바른 라우터에서만 콘텐츠를 표시하려면 <code>&lt;AppOnly&gt;</code> 또는 <code>&lt;PagesOnly&gt;</code> 컴포넌트의 콘텐츠 블록을 포장 할 수 있습니다.</p>
<pre data-lang='mdx title="app/.../link.mdx"'><code>This content is shared between App and Pages.

&lt;PagesOnly&gt;

This content will only be shown on the Pages docs.

&lt;/PagesOnly&gt;

This content is shared between App and Pages.</code></pre>
<p>예를 들어, 코드 블록에 이러한 컴포넌트를 사용할 수 있습니다.</p>
<h2 id="code-blocks">Code Blocks</h2>
<p>코드 블록은 복사 및 붙여 넣을 수있는 최소 작업 예제를 포함해야 합니다. 이 코드는 추가 구성없이 실행 할 수 있다는 것을 의미합니다.</p>
<p>예를 들어 <code>&lt;Link&gt;</code> 컴포넌트를 사용하는 방법을 보여주는 경우 <code>import</code> 문과 <code>&lt;Link&gt;</code> 컴포넌트가 포함되어야 합니다.</p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Link from 'next/link'

export default function Page() {
  return &lt;Link href="/about"&gt;About&lt;/Link&gt;
}</code></pre>
<p>항상 그(것)들을 투입하기 전에 로컬로 예제를 실행합니다. 이 코드가 최신과 작업임을 보장할 것입니다.</p>
<h3 id="language-and-filename">언어와 파일명</h3>
<p>Code 블록은 언어와 <code>filename</code>을 포함하는 헤더가 있어야 합니다. 예를 들어:</p>
<pre data-lang='mdx title="code-example.mdx"'><code>\`\`\`tsx filename="app/page.tsx"
export default function Page() {
  return &lt;h1&gt;Hello, Next.js!&lt;/h1&gt;
}
\`\`\`</code></pre>
<p>CLI 명령을 위해 <code>package</code> prop을 사용하여 각 <code>package</code> Manager의 명령을 표시하십시오.</p>
<pre data-lang='mdx title="code-example.mdx"'><code>\`\`\`bash package="pnpm"
pnpm create next-app
\`\`\`

\`\`\`bash package="npm"
npx create-next-app@latest
\`\`\`

\`\`\`bash package="yarn"
yarn create next-app
\`\`\`

\`\`\`bash package="bun"
bun create next-app
\`\`\`</code></pre>
<p>대부분의 예제는 <code>tsx</code> 및 <code>jsx</code>로 작성되며 <code>bash</code>에서 몇 가지가 있습니다. 그러나 지원되는 언어는 여기에 전체 목록입니다. <a href="https://github.com/shikijs/shiki/blob/main/docs/languages.md#all-languages">↗ full list</a></p>
<p>JavaScript 코드 블록을 작성하면 다음 언어 및 확장 조합을 사용합니다.</p>
<table>
<thead>
<tr>
<th></th>
<th>* 이름 *</th>
<th>Extension</th>
</tr>
</thead>
<tbody><tr>
<td>JSX 코드와 JavaScript 파일</td>
<td><code>\`\`\`jsx</code></td>
<td>.js</td>
</tr>
<tr>
<td>JSX없이 JavaScript 파일</td>
<td><code>\`\`\`js</code></td>
<td>.js</td>
</tr>
<tr>
<td>JSX로 TypeScript 파일</td>
<td><code>\`\`\`tsx</code></td>
<td>.tsx</td>
</tr>
<tr>
<td>JSX없이 TypeScript 파일</td>
<td><code>\`\`\`ts</code></td>
<td>.ts</td>
</tr>
</tbody></table>
<blockquote>
<p>알아 두기</p>
<ul>
<li>JSX 코드와 JavaScript 파일에 대한 <code>.js</code> 확장을 사용하는 것을 확인합니다.</li>
<li>예를 들어, <code>\`\`\`jsx filename="app/layout.js"</code></li>
</ul>
</blockquote>
<h3 id="ts-and-js-switcher">TS 및 JS 스위처</h3>
<p>TypeScript와 JavaScript 사이에 toggle로 언어 스위퍼를 추가하십시오. Code 블록은 JavaScript 버전으로 먼저 TypeScript가 있어야 합니다.</p>
<p>현재 TS와 JS 예제를 다른 후 하나 쓰고 <code>switcher</code> prop과 연결하십시오.</p>
<pre data-lang='mdx title="code-example.mdx"'><code>\`\`\`tsx filename="app/page.tsx" switcher

\`\`\`

\`\`\`jsx filename="app/page.js" switcher

\`\`\`</code></pre>
<blockquote>
<p>알아 두기</p>
<p>우리는 미래의 JavaScript에 TypeScript 스니펫을 자동으로 컴파일할 계획입니다. 그러니, <a href="https://transform.tools/typescript-to-javascript">transform.tools</a>를 사용할 수 있습니다.</p>
</blockquote>
<h3 id="line-highlighting">Line Highlighting</h3>
<p>코드 라인 강조 될 수 있습니다. 이것은 당신이 코드를 특정 부분에주의를 끌고 싶은 때 유용합니다. <code>highlight</code> prop에 번호를 전달하여 <code>highlight</code> 라인을 할 수 있습니다.</p>
<p>단 하나 선: <code>highlight={1}</code></p>
<pre data-lang='tsx {1} title="app/page.tsx"'><code>import Link from 'next/link'

export default function Page() {
  return &lt;Link href="/about"&gt;About&lt;/Link&gt;
}</code></pre>
<p>다수 선: <code>highlight={1,3}</code></p>
<pre data-lang='tsx highlight={1,3} title="app/page.tsx"'><code>import Link from 'next/link'

export default function Page() {
  return &lt;Link href="/about"&gt;About&lt;/Link&gt;
}</code></pre>
<p>선의 범위: <code>highlight={1-5}</code></p>
<pre data-lang='tsx highlight={1-5} title="app/page.tsx"'><code>import Link from 'next/link'

export default function Page() {
  return &lt;Link href="/about"&gt;About&lt;/Link&gt;
}</code></pre>
<h2 id="icons">아이콘</h2>
<p>다음 아이콘은 docs에서 사용할 수 있습니다.</p>
<pre data-lang='mdx title="mdx-icon.mdx"'><code>&lt;Check size={18} /&gt;
&lt;Cross size={18} /&gt;</code></pre>
<p><strong>Output:</strong></p>
<p>✓</p>
<p>✗</p>
<p>우리는 docs에 이모티콘을 사용하지 않습니다.</p>
<h2 id="notes">지원하다</h2>
<p>중요한 정보이지만 중요하지 않은 경우, 메모를 사용하십시오. 메모는 주요 내용에서 사용자를 철회하지 않고 정보를 추가하는 좋은 방법입니다.</p>
<pre data-lang='mdx title="notes.mdx"'><code>&gt; **Good to know**: This is a single line note.

&gt; **Good to know**:
&gt;
&gt; - We also use this format for multi-line notes.
&gt; - There are sometimes multiple items worth knowing or keeping in mind.</code></pre>
<p><strong>Output:</strong></p>
<blockquote>
<p>알아 두기</p>
<p>단일 라인 노트입니다.</p>
</blockquote>
<blockquote>
<p>알아 두기</p>
<ul>
<li>멀티 라인 노트에 대한이 형식을 사용합니다.</li>
<li>자주하는 질문이나 답변이 있을 때에는 여러 항목이 있습니다.</li>
</ul>
</blockquote>
<h2 id="related-links">관련 링크</h2>
<p>관련 링크는 다음 단계로 링크를 추가하여 사용자의 학습 여정을 안내합니다.</p>
<ul>
<li>링크는 페이지의 주요 내용에 따라 카드에 표시됩니다.</li>
<li>링크는 자동으로 페이지에 생성됩니다.</li>
</ul>
<p>페이지의 메타데이터에서 <code>related</code> 필드를 사용하여 <code>related</code> 링크를 생성합니다.</p>
<pre data-lang='yaml title="example.mdx"'><code>---
related:
  description: Learn how to quickly get started with your first application.
  links:
    - app/building-your-application/routing/defining-routes
    - app/building-your-application/data-fetching
    - app/api-reference/file-conventions/page
---</code></pre>
<h3 id="nested-fields">Nested Fields</h3>
<table>
<thead>
<tr>
<th>(주)에이치</th>
<th>견적 요청</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>title</code></td>
<td>선택 사항</td>
<td>카드 목록의 제목. 다음 단계로 기본값.</td>
</tr>
<tr>
<td><code>description</code></td>
<td>선택 사항</td>
<td>카드 목록의 설명.</td>
</tr>
<tr>
<td><code>links</code></td>
<td>필수</td>
<td>다른 doc 페이지에 대한 링크 목록. 각 목록 항목은 상대 URL 경로 (최고의 슬래시없이) 예. <code>app/api-reference/file-conventions/page</code></td>
</tr>
</tbody></table>
<h2 id="diagrams">다이어그램</h2>
<p>다이어그램은 복잡한 개념을 설명하는 훌륭한 방법입니다. 우리는 다이어그램을 만들기 위해 <a href="https://www.figma.com/">Figma</a>를 사용합니다. Vercel의 디자인 가이드.</p>
<p>현재 다이어그램은 개인 Next.js 사이트에서 <code>/public</code> 폴더에 살고 있습니다. 업데이트 또는 다이어그램을 추가하려면 GitHub 문제를 당신의 아이디어로 엽니다. <a href="https://github.com/vercel/next.js/issues/new?assignees=&amp;labels=template%3A+documentation&amp;projects=&amp;template=4.docs_request.yml&amp;title=Docs%3A+">↗ GitHub issue</a></p>
<h2 id="custom-components-and-html">사용자 정의 컴포넌트와 HTML</h2>
<p>이 문서에 사용할 수 있는 React 컴포넌트입니다: <code>&lt;Image /&gt;</code> (next/이미지), <code>&lt;PagesOnly /&gt;</code>, <code>&lt;AppOnly /&gt;</code>, <code>&lt;Cross /&gt;</code>, <code>&lt;Check /&gt;</code>. 우리는 <code>&lt;details&gt;</code> 태그 옆에 docs에서 원본 HTML을 허용하지 않습니다.</p>
<p>새로운 컴포넌트에 대한 아이디어가 있다면 GitHub 이슈를 열어주세요. <a href="https://github.com/vercel/next.js/issues/new/choose">↗ GitHub issue</a></p>
<h2 id="style-guide">Style Guide</h2>
<p>이 섹션은 기술 문서에 새로운 사람들을 위해 docs를 작성하는 지침을 포함합니다.</p>
<h3 id="page-templates">페이지 템플릿</h3>
<p>페이지에 대한 엄격한 템플릿이 없지만, docs에서 반복되는 페이지 섹션이 있습니다.</p>
<ul>
<li>개요: 페이지의 첫 번째 단락은 기능이 무엇인지 그리고 그것이 사용하는 것을 사용자에게 알려야한다. 최소 작업 예 또는 API 참조에 따라.</li>
<li>컨벤션 : 기능이있는 경우, 여기에 설명해야 합니다.</li>
<li>예: 기능이 다른 사용 사례와 함께 사용할 수 있는지 표시하십시오.</li>
<li>API Tables: API Pages는 점프 섹션 링크 (가능할 경우) 페이지 상단의 개요 테이블을해야 합니다.</li>
<li>Next Steps (관련 링크) : 사용자의 학습 여행을 안내하는 관련 페이지로 연결하십시오.</li>
</ul>
<p>이 섹션을 추가 할 수 없습니다.</p>
<h3 id="page-types">Page Types</h3>
<p>문서 페이지는 두 가지 범주로 나뉩니다. 개념 및 참조.</p>
<ul>
<li>개념 또는 기능 설명에 사용됩니다. 그들은 일반적으로 더 길고 참조 페이지보다 더 많은 정보를 포함합니다. Next.js docs에서 개념 페이지는 애플리케이션 섹션을 구축하는 데 사용됩니다.</li>
<li>참고 페이지는 특정 API를 설명하는 데 사용됩니다. 그들은 일반적으로 더 짧고 초점을 맞추고 있습니다. 다음에서.js docs, 참조 페이지는 API 참조 섹션에서 찾을 수 있습니다.</li>
</ul>
<blockquote>
<p>알아 두기</p>
<p>페이지에 따라 다른 목소리와 스타일을 따라야 할 수 있습니다. 예를 들어, 개념적인 페이지는 더 많은 교육이며 사용자를 주소로 사용하는 단어를 사용합니다. 참조 페이지는 더 기술, 그들은 "create, update, Accept"와 같은 더 많은 불완전한 단어를 사용하고 단어를 움직입니다.</p>
</blockquote>
<h3 id="voice">목소리</h3>
<p>다음은 docs의 일관성있는 스타일과 목소리를 유지하기 위해 몇 가지 지침입니다.</p>
<ul>
<li>명확하고 간결 문장을 작성합니다. tangents를 피하십시오.<ul>
<li>많은 통을 사용하여 자신을 발견하면 문장을 여러 문장으로 끊거나 목록을 사용하십시오.</li>
<li>간단한 단어를 교환하십시오. 예를 들어, 대신 사용하십시오.</li>
</ul>
</li>
<li>이 단어를 염두에두고. 그것은 주변과 혼란 될 수 있습니다, 불참 한 경우 문장의 주제를 반복하는 것을 두려워하지 마십시오.<ul>
<li>예를 들어 Next.js는 Next.js 대신 React를 사용합니다.</li>
</ul>
</li>
<li>수동으로 대신 활성 음성을 사용합니다. 활성 문장은 읽기가 쉽습니다.<ul>
<li>예를 들어 Next.js는 React 대신 React를 사용하며 Next.js에 사용됩니다. 같은 단어를 사용하는 경우 수동 음성을 사용할 수 있습니다.</li>
</ul>
</li>
<li>쉽게, 빠르고, 단순, 단지, 등 같은 단어를 사용하지 마십시오. 이것은 주제이며 사용자에게 차별 할 수 있습니다.</li>
<li>말은 하지 않는, 할 수 없습니다, 원하지 않는, 같은 부정적인 단어를 피하십시오. 이것은 독자에게 차별 할 수 있습니다.<ul>
<li>예를 들어, "<code>Link</code> 컴포넌트를 사용하여 페이지 사이에 링크" 대신 "<code>&lt;a&gt;</code> 태그를 사용하여 페이지 사이의 링크를 만들 수 있습니다.</li>
</ul>
</li>
<li>2인(you/your)에 쓰기. 이것은 개인적이고 매력적인 것입니다.</li>
<li>성별 중립 언어 사용. 개발자, 사용자, 또는 독자를 사용하여 청중을 언급 할 때.</li>
<li>코드를 추가하면 제대로 포맷되고 작업이 제대로 유지됩니다.</li>
</ul>
<p>이 가이드라인이 소진되지 않은 동안, 그들은 당신이 시작을 돕는 데 도움이되어야한다. 기술 쓰기로 다이빙을 좋아한다면, <a href="https://developers.google.com/tech-writing/overview">Google Technical Writing Course</a>를 확인하십시오.</p>
<hr/>
<p>docs에 기여하고 Next.js 커뮤니티의 일부가 되십시오!</p>
`,
  en: `<p>Welcome to the Next.js Docs Contribution Guide! We're excited to have you here.</p>
<p>This page provides instructions on how to edit the Next.js documentation. Our goal is to ensure that everyone in the community feels empowered to contribute and improve our docs.</p>
<h2 id="why-contribute">Why Contribute?</h2>
<p>Open-source work is never done, and neither is documentation. Contributing to docs is a good way for beginners to get involved in open-source and for experienced developers to clarify more complex topics while sharing their knowledge with the community.</p>
<p>By contributing to the Next.js docs, you're helping us build a more robust learning resource for all developers. Whether you've found a typo, a confusing section, or you've realized that a particular topic is missing, your contributions are welcomed and appreciated.</p>
<h2 id="how-to-contribute">How to Contribute</h2>
<p>The docs content can be found on the <a href="https://github.com/vercel/next.js/tree/canary/docs">Next.js repo</a>. To contribute, you can edit the files directly on GitHub or clone the repo and edit the files locally.</p>
<h3 id="github-workflow">GitHub Workflow</h3>
<p>If you're new to GitHub, we recommend reading the <a href="https://opensource.guide/how-to-contribute/#opening-a-pull-request">GitHub Open Source Guide</a> to learn how to fork a repository, create a branch, and submit a pull request.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>The underlying docs code lives in a private codebase that is synced to the Next.js public repo. This means that you can't preview the docs locally. However, you'll see your changes on <a href="#/docs">nextjs.org</a> after merging a pull request.</p>
</blockquote>
<h3 id="writing-mdx">Writing MDX</h3>
<p>The docs are written in <a href="https://mdxjs.com/">MDX</a>, a markdown format that supports JSX syntax. This allows us to embed React components in the docs. See the <a href="https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax">GitHub Markdown Guide</a> for a quick overview of markdown syntax.</p>
<h3 id="vscode">VSCode</h3>
<h4 id="previewing-changes-locally">Previewing Changes Locally</h4>
<p>VSCode has a built-in markdown previewer that you can use to see your edits locally. To enable the previewer for MDX files, you'll need to add a configuration option to your user settings.</p>
<p>Open the command palette (<code>⌘ + ⇧ + P</code> on Mac or <code>Ctrl + Shift + P</code> on Windows) and search for <code>Preferences: Open User Settings (JSON)</code>.</p>
<p>Then, add the following line to your <code>settings.json</code> file:</p>
<pre data-lang='json title="settings.json"'><code>{
  "files.associations": {
    "*.mdx": "markdown"
  }
}</code></pre>
<p>Next, open the command palette again, and search for <code>Markdown: Preview File</code> or <code>Markdown: Open Preview to the Side</code>. This will open a preview window where you can see your formatted changes.</p>
<h4 id="extensions">Extensions</h4>
<p>We also recommend the following extensions for VSCode users:</p>
<ul>
<li><a href="https://marketplace.visualstudio.com/items?itemName=unifiedjs.vscode-mdx">MDX</a>: Intellisense and syntax highlighting for MDX.</li>
<li><a href="https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode">Prettier</a>: Format MDX files on save.</li>
</ul>
<h3 id="review-process">Review Process</h3>
<p>Once you've submitted your contribution, the Next.js or Developer Experience teams will review your changes, provide feedback, and merge the pull request when it's ready.</p>
<p>Please let us know if you have any questions or need further assistance in your PR's comments. Thank you for contributing to the Next.js docs and being a part of our community!</p>
<blockquote>
<p><strong>Tip:</strong></p>
<p>Run <code>pnpm prettier-fix</code> to run Prettier before submitting your PR.</p>
</blockquote>
<h2 id="file-structure">File Structure</h2>
<p>The docs use <strong>file-system routing</strong>. Each folder and files inside <a href="https://github.com/vercel/next.js/tree/canary/docs"><code>/docs</code></a> represent a route segment. These segments are used to generate the URL paths, navigation, and breadcrumbs.</p>
<p>The file structure reflects the navigation that you see on the site, and by default, navigation items are sorted alphabetically. However, we can change the order of the items by prepending a two-digit number (<code>00-</code>) to the folder or file name.</p>
<p>For example, in the <a href="#/docs/app/api-reference/functions">functions API Reference</a>, the pages are sorted alphabetically because it makes it easier for developers to find a specific function:</p>
<pre data-lang="txt"><code>04-functions
├── after.mdx
├── cacheLife.mdx
├── cacheTag.mdx
└── ...</code></pre>
<p>But, in the <a href="#/docs/app">app router section</a>, the files are prefixed with a two-digit number, sorted in the order developers should learn these concepts:</p>
<pre data-lang="txt"><code>01-getting-started
├── 01-installation.mdx
├── 02-project-structure.mdx
├── 03-layouts-and-pages.mdx
└── ...</code></pre>
<p>To quickly find a page, you can use <code>⌘ + P</code> (Mac) or <code>Ctrl + P</code> (Windows) to open the search bar on VSCode. Then, type the slug of the page you're looking for. E.g. <code>installation</code></p>
<blockquote>
<p><strong>Why not use a manifest?</strong></p>
<p>We considered using a manifest file (another popular way to generate the docs navigation), but we found that a manifest would quickly get out of sync with the files. File-system routing forces us to think about the structure of the docs and feels more native to Next.js.</p>
</blockquote>
<h2 id="metadata">Metadata</h2>
<p>Each page has a metadata block at the top of the file separated by three dashes.</p>
<h3 id="required-fields">Required Fields</h3>
<p>The following fields are <strong>required</strong>:</p>
<table>
<thead>
<tr>
<th>Field</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>title</code></td>
<td>The page's <code>&lt;h1&gt;</code> title, used for SEO and OG Images.</td>
</tr>
<tr>
<td><code>description</code></td>
<td>The page's description, used in the <code>&lt;meta name="description"&gt;</code> tag for SEO.</td>
</tr>
</tbody></table>
<pre data-lang='yaml title="required-fields.mdx"'><code>---
title: Page Title
description: Page Description
---</code></pre>
<p>It's good practice to limit the page title to 2-3 words (e.g. Optimizing Images) and the description to 1-2 sentences (e.g. Learn how to optimize images in Next.js).</p>
<h3 id="optional-fields">Optional Fields</h3>
<p>The following fields are <strong>optional</strong>:</p>
<table>
<thead>
<tr>
<th>Field</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>nav_title</code></td>
<td>Overrides the page's title in the navigation. This is useful when the page's title is too long to fit. If not provided, the <code>title</code> field is used.</td>
</tr>
<tr>
<td><code>source</code></td>
<td>Pulls content into a shared page. See <a href="#/docs/community/contribution-guide#shared-pages">Shared Pages</a>.</td>
</tr>
<tr>
<td><code>related</code></td>
<td>A list of related pages at the bottom of the document. These will automatically be turned into cards. See <a href="#/docs/community/contribution-guide#related-links">Related Links</a>.</td>
</tr>
<tr>
<td><code>version</code></td>
<td>A stage of development. e.g. <code>experimental</code>,<code>legacy</code>,<code>unstable</code>,<code>RC</code></td>
</tr>
</tbody></table>
<pre data-lang='yaml title="optional-fields.mdx"'><code>---
nav_title: Nav Item Title
source: app/building-your-application/optimizing/images
related:
  description: See the image component API reference.
  links:
    - app/api-reference/components/image
version: experimental
---</code></pre>
<h2 id="app-and-pages-docs"><code>App</code> and <code>Pages</code> Docs</h2>
<p>Since most of the features in the <strong>App Router</strong> and <strong>Pages Router</strong> are completely different, their docs for each are kept in separate sections (<code>02-app</code> and <code>03-pages</code>). However, there are a few features that are shared between them.</p>
<h3 id="shared-pages">Shared Pages</h3>
<p>To avoid content duplication and risk the content becoming out of sync, we use the <code>source</code> field to pull content from one page into another. For example, the <code>&lt;Link&gt;</code> component behaves <em>mostly</em> the same in <strong>App</strong> and <strong>Pages</strong>. Instead of duplicating the content, we can pull the content from <code>app/.../link.mdx</code> into <code>pages/.../link.mdx</code>:</p>
<pre data-lang='mdx title="app/.../link.mdx"'><code>---
title: &lt;Link&gt;
description: API reference for the &lt;Link&gt; component.
---

This API reference will help you understand how to use the props
and configuration options available for the Link Component.</code></pre>
<pre data-lang='mdx title="pages/.../link.mdx"'><code>---
title: &lt;Link&gt;
description: API reference for the &lt;Link&gt; component.
source: app/api-reference/components/link
---

{/* DO NOT EDIT THIS PAGE. */}
{/* The content of this page is pulled from the source above. */}</code></pre>
<p>We can therefore edit the content in one place and have it reflected in both sections.</p>
<h3 id="shared-content">Shared Content</h3>
<p>In shared pages, sometimes there might be content that is <strong>App Router</strong> or <strong>Pages Router</strong> specific. For example, the <code>&lt;Link&gt;</code> component has a <code>shallow</code> prop that is only available in <strong>Pages</strong> but not in <strong>App</strong>.</p>
<p>To make sure the content only shows in the correct router, we can wrap content blocks in an <code>&lt;AppOnly&gt;</code> or <code>&lt;PagesOnly&gt;</code> components:</p>
<pre data-lang='mdx title="app/.../link.mdx"'><code>This content is shared between App and Pages.

&lt;PagesOnly&gt;

This content will only be shown on the Pages docs.

&lt;/PagesOnly&gt;

This content is shared between App and Pages.</code></pre>
<p>You'll likely use these components for examples and code blocks.</p>
<h2 id="code-blocks">Code Blocks</h2>
<p>Code blocks should contain a minimum working example that can be copied and pasted. This means that the code should be able to run without any additional configuration.</p>
<p>For example, if you're showing how to use the <code>&lt;Link&gt;</code> component, you should include the <code>import</code> statement and the <code>&lt;Link&gt;</code> component itself.</p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Link from 'next/link'

export default function Page() {
  return &lt;Link href="/about"&gt;About&lt;/Link&gt;
}</code></pre>
<p>Always run examples locally before committing them. This will ensure that the code is up-to-date and working.</p>
<h3 id="language-and-filename">Language and Filename</h3>
<p>Code blocks should have a header that includes the language and the <code>filename</code>. For example:</p>
<pre data-lang='mdx title="code-example.mdx"'><code>\`\`\`tsx filename="app/page.tsx"
export default function Page() {
  return &lt;h1&gt;Hello, Next.js!&lt;/h1&gt;
}
\`\`\`</code></pre>
<p>For CLI commands, use the <code>package</code> prop to show the command for each package manager:</p>
<pre data-lang='mdx title="code-example.mdx"'><code>\`\`\`bash package="pnpm"
pnpm create next-app
\`\`\`

\`\`\`bash package="npm"
npx create-next-app@latest
\`\`\`

\`\`\`bash package="yarn"
yarn create next-app
\`\`\`

\`\`\`bash package="bun"
bun create next-app
\`\`\`</code></pre>
<p>Most examples in the docs are written in <code>tsx</code> and <code>jsx</code>, and a few in <code>bash</code>. However, you can use any supported language, here's the <a href="https://github.com/shikijs/shiki/blob/main/docs/languages.md#all-languages">full list</a>.</p>
<p>When writing JavaScript code blocks, we use the following language and extension combinations.</p>
<table>
<thead>
<tr>
<th></th>
<th>Language</th>
<th>Extension</th>
</tr>
</thead>
<tbody><tr>
<td>JavaScript files with JSX code</td>
<td><code>\`\`\`jsx</code></td>
<td>.js</td>
</tr>
<tr>
<td>JavaScript files without JSX</td>
<td><code>\`\`\`js</code></td>
<td>.js</td>
</tr>
<tr>
<td>TypeScript files with JSX</td>
<td><code>\`\`\`tsx</code></td>
<td>.tsx</td>
</tr>
<tr>
<td>TypeScript files without JSX</td>
<td><code>\`\`\`ts</code></td>
<td>.ts</td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>Make sure to use <strong><code>.js</code></strong> extension for JavaScript files with <strong>JSX</strong> code.</li>
<li>For example, <code>\`\`\`jsx filename="app/layout.js"</code></li>
</ul>
</blockquote>
<h3 id="ts-and-js-switcher">TS and JS Switcher</h3>
<p>Add a language switcher to toggle between TypeScript and JavaScript. Code blocks should be TypeScript first with a JavaScript version to accommodate users.</p>
<p>Currently, we write TS and JS examples one after the other, and link them with <code>switcher</code> prop:</p>
<pre data-lang='mdx title="code-example.mdx"'><code>\`\`\`tsx filename="app/page.tsx" switcher

\`\`\`

\`\`\`jsx filename="app/page.js" switcher

\`\`\`</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>We plan to automatically compile TypeScript snippets to JavaScript in the future. In the meantime, you can use <a href="https://transform.tools/typescript-to-javascript">transform.tools</a>.</p>
</blockquote>
<h3 id="line-highlighting">Line Highlighting</h3>
<p>Code lines can be highlighted. This is useful when you want to draw attention to a specific part of the code. You can highlight lines by passing a number to the <code>highlight</code> prop.</p>
<p><strong>Single Line:</strong> <code>highlight={1}</code></p>
<pre data-lang='tsx {1} title="app/page.tsx"'><code>import Link from 'next/link'

export default function Page() {
  return &lt;Link href="/about"&gt;About&lt;/Link&gt;
}</code></pre>
<p><strong>Multiple Lines:</strong> <code>highlight={1,3}</code></p>
<pre data-lang='tsx highlight={1,3} title="app/page.tsx"'><code>import Link from 'next/link'

export default function Page() {
  return &lt;Link href="/about"&gt;About&lt;/Link&gt;
}</code></pre>
<p><strong>Range of Lines:</strong> <code>highlight={1-5}</code></p>
<pre data-lang='tsx highlight={1-5} title="app/page.tsx"'><code>import Link from 'next/link'

export default function Page() {
  return &lt;Link href="/about"&gt;About&lt;/Link&gt;
}</code></pre>
<h2 id="icons">Icons</h2>
<p>The following icons are available for use in the docs:</p>
<pre data-lang='mdx title="mdx-icon.mdx"'><code>&lt;Check size={18} /&gt;
&lt;Cross size={18} /&gt;</code></pre>
<p><strong>Output:</strong></p>
<p>✓</p>
<p>✗</p>
<p>We do not use emojis in the docs.</p>
<h2 id="notes">Notes</h2>
<p>For information that is important but not critical, use notes. Notes are a good way to add information without distracting the user from the main content.</p>
<pre data-lang='mdx title="notes.mdx"'><code>&gt; **Good to know**: This is a single line note.

&gt; **Good to know**:
&gt;
&gt; - We also use this format for multi-line notes.
&gt; - There are sometimes multiple items worth knowing or keeping in mind.</code></pre>
<p><strong>Output:</strong></p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>This is a single line note.</p>
</blockquote>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>We also use this format for multi-line notes.</li>
<li>There are sometimes multiple items worth knowing or keeping in mind.</li>
</ul>
</blockquote>
<h2 id="related-links">Related Links</h2>
<p>Related Links guide the user's learning journey by adding links to logical next steps.</p>
<ul>
<li>Links will be displayed in cards under the main content of the page.</li>
<li>Links will be automatically generated for pages that have child pages.</li>
</ul>
<p>Create related links using the <code>related</code> field in the page's metadata.</p>
<pre data-lang='yaml title="example.mdx"'><code>---
related:
  description: Learn how to quickly get started with your first application.
  links:
    - app/building-your-application/routing/defining-routes
    - app/building-your-application/data-fetching
    - app/api-reference/file-conventions/page
---</code></pre>
<h3 id="nested-fields">Nested Fields</h3>
<table>
<thead>
<tr>
<th>Field</th>
<th>Required?</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>title</code></td>
<td>Optional</td>
<td>The title of the card list. Defaults to <strong>Next Steps</strong>.</td>
</tr>
<tr>
<td><code>description</code></td>
<td>Optional</td>
<td>The description of the card list.</td>
</tr>
<tr>
<td><code>links</code></td>
<td>Required</td>
<td>A list of links to other doc pages. Each list item should be a relative URL path (without a leading slash) e.g. <code>app/api-reference/file-conventions/page</code></td>
</tr>
</tbody></table>
<h2 id="diagrams">Diagrams</h2>
<p>Diagrams are a great way to explain complex concepts. We use <a href="https://www.figma.com/">Figma</a> to create diagrams, following Vercel's design guide.</p>
<p>The diagrams currently live in the <code>/public</code> folder in our private Next.js site. If you'd like to update or add a diagram, please open a <a href="https://github.com/vercel/next.js/issues/new?assignees=&amp;labels=template%3A+documentation&amp;projects=&amp;template=4.docs_request.yml&amp;title=Docs%3A+">GitHub issue</a> with your ideas.</p>
<h2 id="custom-components-and-html">Custom Components and HTML</h2>
<p>These are the React Components available for the docs: <code>&lt;Image /&gt;</code> (next/image), <code>&lt;PagesOnly /&gt;</code>, <code>&lt;AppOnly /&gt;</code>, <code>&lt;Cross /&gt;</code>, and <code>&lt;Check /&gt;</code>. We do not allow raw HTML in the docs besides the <code>&lt;details&gt;</code> tag.</p>
<p>If you have ideas for new components, please open a <a href="https://github.com/vercel/next.js/issues/new/choose">GitHub issue</a>.</p>
<h2 id="style-guide">Style Guide</h2>
<p>This section contains guidelines for writing docs for those who are new to technical writing.</p>
<h3 id="page-templates">Page Templates</h3>
<p>While we don't have a strict template for pages, there are page sections you'll see repeated across the docs:</p>
<ul>
<li><strong>Overview:</strong> The first paragraph of a page should tell the user what the feature is and what it's used for. Followed by a minimum working example or its API reference.</li>
<li><strong>Convention:</strong> If the feature has a convention, it should be explained here.</li>
<li><strong>Examples</strong>: Show how the feature can be used with different use cases.</li>
<li><strong>API Tables</strong>: API Pages should have an overview table at the top of the page with jump-to-section links (when possible).</li>
<li><strong>Next Steps (Related Links)</strong>: Add links to related pages to guide the user's learning journey.</li>
</ul>
<p>Feel free to add these sections as needed.</p>
<h3 id="page-types">Page Types</h3>
<p>Docs pages are also split into two categories: Conceptual and Reference.</p>
<ul>
<li><strong>Conceptual</strong> pages are used to explain a concept or feature. They are usually longer and contain more information than reference pages. In the Next.js docs, conceptual pages are found in the <strong>Building Your Application</strong> section.</li>
<li><strong>Reference</strong> pages are used to explain a specific API. They are usually shorter and more focused. In the Next.js docs, reference pages are found in the <strong>API Reference</strong> section.</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Depending on the page you're contributing to, you may need to follow a different voice and style. For example, conceptual pages are more instructional and use the word <em>you</em> to address the user. Reference pages are more technical, they use more imperative words like "create, update, accept" and tend to omit the word <em>you</em>.</p>
</blockquote>
<h3 id="voice">Voice</h3>
<p>Here are some guidelines to maintain a consistent style and voice across the docs:</p>
<ul>
<li>Write clear, concise sentences. Avoid tangents.<ul>
<li>If you find yourself using a lot of commas, consider breaking the sentence into multiple sentences or use a list.</li>
<li>Swap out complex words for simpler ones. For example, <em>use</em> instead of <em>utilize</em>.</li>
</ul>
</li>
<li>Be mindful with the word <em>this</em>. It can be ambiguous and confusing, don't be afraid to repeat the subject of the sentence if unclear.<ul>
<li>For example, <em>Next.js uses React</em> instead of <em>Next.js uses this</em>.</li>
</ul>
</li>
<li>Use an active voice instead of passive. An active sentence is easier to read.<ul>
<li>For example, <em>Next.js uses React</em> instead of <em>React is used by Next.js</em>. If you find yourself using words like <em>was</em> and <em>by</em> you may be using a passive voice.</li>
</ul>
</li>
<li>Avoid using words like <em>easy</em>, <em>quick</em>, <em>simple</em>, <em>just</em>, etc. This is subjective and can be discouraging to users.</li>
<li>Avoid negative words like <em>don't</em>, <em>can't</em>, <em>won't</em>, etc. This can be discouraging to readers.<ul>
<li>For example, <em>"You can use the <code>Link</code> component to create links between pages"</em> instead of <em>"Don't use the <code>&lt;a&gt;</code> tag to create links between pages"</em>.</li>
</ul>
</li>
<li>Write in second person (you/your). This is more personal and engaging.</li>
<li>Use gender-neutral language. Use <em>developers</em>, <em>users</em>, or <em>readers</em>, when referring to the audience.</li>
<li>If adding code examples, ensure they are properly formatted and working.</li>
</ul>
<p>While these guidelines are not exhaustive, they should help you get started. If you'd like to dive deeper into technical writing, check out the <a href="https://developers.google.com/tech-writing/overview">Google Technical Writing Course</a>.</p>
<hr/>
<p>Thank you for contributing to the docs and being part of the Next.js community!</p>
`
})
