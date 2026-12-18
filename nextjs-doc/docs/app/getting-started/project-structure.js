registerDocument("/docs/app/getting-started/project-structure", {
  ko: `<p>이 페이지는 다음의 모든 폴더 및 파일 컨벤션의 개요를 제공합니다.js, 그리고 프로젝트에 대한 권장 사항.</p>
<h2 id="folder-and-file-conventions">폴더 및 파일 컨벤션</h2>
<h3 id="top-level-folders">Top-level 폴더</h3>
<p>최상위 폴더는 애플리케이션의 코드와 정적 자산을 구성하는 데 사용됩니다.</p>
<p><img alt="Route segments to path segments" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/top-level-folders.png"/></p>
<table>
<thead>
<tr>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app"><code>app</code></a></td>
<td>App Router</td>
</tr>
<tr>
<td><a href="#/docs/pages/building-your-application/routing"><code>pages</code></a></td>
<td>Pages Router</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/public-folder"><code>public</code></a></td>
<td>정적 자산을 제공</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/src-folder"><code>src</code></a></td>
<td>옵션 애플리케이션 소스 폴더</td>
</tr>
</tbody></table>
<h3 id="top-level-files">최상위 파일</h3>
<p>Top-level 파일은 애플리케이션을 구성하고, 의존성을 관리하고, 프록시를 실행하고, 모니터링 도구를 통합하고 환경 변수를 정의하는 데 사용됩니다.</p>
<table>
<thead>
<tr>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><strong>Next.js</strong></td>
<td></td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/config/next-config-js"><code>next.config.js</code></a></td>
<td>Next.js에 대한 구성 파일</td>
</tr>
<tr>
<td><a href="#/docs/app/getting-started/installation#manual-installation"><code>package.json</code></a></td>
<td>Project Dependencies 및 scripts</td>
</tr>
<tr>
<td><a href="#/docs/app/guides/instrumentation"><code>instrumentation.ts</code></a></td>
<td>OpenTelemetry 및 계측 파일</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/proxy"><code>proxy.ts</code></a></td>
<td>Next.js 요청 프록시</td>
</tr>
<tr>
<td><a href="#/docs/app/guides/environment-variables"><code>.env</code></a></td>
<td>환경 변수 (버전 제어에 의해 추적되지 않음)</td>
</tr>
<tr>
<td><a href="#/docs/app/guides/environment-variables"><code>.env.local</code></a></td>
<td>Local 환경 변수 (버전 제어에 의해 추적되지 않음)</td>
</tr>
<tr>
<td><a href="#/docs/app/guides/environment-variables"><code>.env.production</code></a></td>
<td>생산 환경 변수 (버전 제어에 의해 추적되지 않음)</td>
</tr>
<tr>
<td><a href="#/docs/app/guides/environment-variables"><code>.env.development</code></a></td>
<td>개발 환경 변수 (버전 제어에 의해 추적되지 않음)</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/config/eslint"><code>eslint.config.mjs</code></a></td>
<td>ESLint에 대한 구성 파일</td>
</tr>
<tr>
<td><code>.gitignore</code></td>
<td>Git 파일 및 폴더는 무시합니다.</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/config/typescript#next-envdts"><code>next-env.d.ts</code></a></td>
<td>TypeScript 선언 파일 Next.js (버전 제어에 의해 추적되지 않음)</td>
</tr>
<tr>
<td><code>tsconfig.json</code></td>
<td>TypeScript에 대한 구성 파일</td>
</tr>
<tr>
<td><code>jsconfig.json</code></td>
<td>JavaScript를 위한 설정 파일</td>
</tr>
</tbody></table>
<h3 id="routing-files">Routing Files</h3>
<p><code>page</code>을 추가하여 <code>route</code>, <code>layout</code>를 공유하는 UI를 헤더, 네브, 또는 발터, <code>loading</code>를 위한 골격, <code>error</code> 경계, <code>route</code>를 위한 <code>error</code>를 API에 추가합니다.</p>
<table>
<thead>
<tr>
<th></th>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/api-reference/file-conventions/layout"><code>layout</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>(주)디지</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/page"><code>page</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>이름 *</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/loading"><code>loading</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>로딩 UI</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/not-found"><code>not-found</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>UI를 찾을 수 없습니다.</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/error"><code>error</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>오류 UI</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/error#global-error"><code>global-error</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>Global Error UI</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/route"><code>route</code></a></td>
<td><code>.js</code> <code>.ts</code></td>
<td>API 엔드포인트</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/template"><code>template</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>렌더링 된 레이아웃</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/default"><code>default</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>병렬 경로 fallback 페이지</td>
</tr>
</tbody></table>
<h3 id="nested-routes">둥지 경로</h3>
<p>폴더는 URL 세그먼트를 정의합니다. 배열 폴더는 세그먼트를 배열합니다. 어떤 수준에서 레이아웃은 자녀 세그먼트를 감싸는 것입니다. <code>page</code> 또는 <code>route</code> 파일이 존재할 때 <code>route</code>가 공개됩니다.</p>
<table>
<thead>
<tr>
<th>(주)</th>
<th>URL 패턴</th>
<th>지원하다</th>
</tr>
</thead>
<tbody><tr>
<td><code>app/layout.tsx</code></td>
<td>—</td>
<td>루트 레이아웃은 모든 루트를 감싸는 것</td>
</tr>
<tr>
<td><code>app/blog/layout.tsx</code></td>
<td>—</td>
<td><code>/blog</code> 및 후손가락</td>
</tr>
<tr>
<td><code>app/page.tsx</code></td>
<td><code>/</code></td>
<td>공공 경로</td>
</tr>
<tr>
<td><code>app/blog/page.tsx</code></td>
<td><code>/blog</code></td>
<td>공공 경로</td>
</tr>
<tr>
<td><code>app/blog/authors/page.tsx</code></td>
<td><code>/blog/authors</code></td>
<td>공공 경로</td>
</tr>
</tbody></table>
<h3 id="dynamic-routes">동적 경로</h3>
<p>제곱 브래킷과 세그먼트를 매개 변하이드레이션합니다. 단일 파라셈의 <code>[...segment]</code>을 사용하여 캐치 ‐ 모두 및 <code>[[...segment]]</code>를 선택 캐치 ‐ 모두에 사용합니다. 파라스 버퍼를 통해 액세스 값. <a href="#/docs/app/api-reference/file-conventions/page#params-optional">↗ params</a></p>
<table>
<thead>
<tr>
<th>(주)</th>
<th>URL 패턴</th>
</tr>
</thead>
<tbody><tr>
<td><code>app/blog/[slug]/page.tsx</code></td>
<td><code>/blog/my-first-post</code></td>
</tr>
<tr>
<td><code>app/shop/[...slug]/page.tsx</code></td>
<td><code>/shop/clothing</code>, <code>/shop/clothing/shirts</code></td>
</tr>
<tr>
<td><code>app/docs/[[...slug]]/page.tsx</code></td>
<td><code>/docs</code>, <code>/docs/layouts-and-pages</code>, <code>/docs/api-reference/use-router</code></td>
</tr>
</tbody></table>
<h3 id="route-groups-and-private-folders">Route 그룹과 개인 폴더</h3>
<p>URL을 경로 그룹 (그룹)로 변경하지 않고 코드 구성하고 비-routable 파일을 개인 폴더 _ 폴더로 찾습니다. <a href="#/docs/app/api-reference/file-conventions/route-groups#convention">↗ (group)</a> <a href="#/docs/app/getting-started/project-structure#private-folders">↗ _folder</a></p>
<table>
<thead>
<tr>
<th>(주)</th>
<th>URL 패턴</th>
<th>지원하다</th>
</tr>
</thead>
<tbody><tr>
<td><code>app/(marketing)/page.tsx</code></td>
<td><code>/</code></td>
<td>URL에서 그룹을 omitted</td>
</tr>
<tr>
<td><code>app/(shop)/cart/page.tsx</code></td>
<td><code>/cart</code></td>
<td><code>(shop)</code> 내의 레이아웃 공유</td>
</tr>
<tr>
<td><code>app/blog/_components/Post.tsx</code></td>
<td>—</td>
<td>routable; UI 유틸리티에 대한 안전한 장소</td>
</tr>
<tr>
<td><code>app/blog/_lib/data.ts</code></td>
<td>—</td>
<td>routable 없음; utils를 위한 안전한 장소</td>
</tr>
</tbody></table>
<h3 id="parallel-and-intercepted-routes">병렬과 교차하는 경로</h3>
<p>이 기능은 슬롯 기반 레이아웃 또는 modal routing과 같은 특정 UI 패턴을 적합합니다.</p>
<p>는 <code>@slot</code> 을 사용하여 슬롯은 부모 레이아웃에 의해 렌더링됩니다. 를 사용하여 URL을 변경하지 않고 현재 레이아웃 내부의 다른 경로 렌더링, 예를 들어, 목록을 modal으로 세부보기를 표시하십시오.</p>
<table>
<thead>
<tr>
<th>패턴 (docs)</th>
<th>의미</th>
<th>일반적인 사용 사례</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/api-reference/file-conventions/parallel-routes#slots"><code>@folder</code></a></td>
<td>Named 슬롯</td>
<td>Sidebar + 주요 내용</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/intercepting-routes#convention"><code>(.)folder</code></a></td>
<td>동일한 수준의 인터셉트</td>
<td>modal의 미리보기 sibling 경로</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/intercepting-routes#convention"><code>(..)folder</code></a></td>
<td>부모를 제외하고는</td>
<td>부모의 자녀를 오버레이로 엽니다.</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/intercepting-routes#convention"><code>(..)(..)folder</code></a></td>
<td>2단계를 제외하고</td>
<td>Deeply 배열 된 오버레이</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/intercepting-routes#convention"><code>(...)folder</code></a></td>
<td>루트에서 Intercept</td>
<td>현재보기의 arbitrary 경로을 표시</td>
</tr>
</tbody></table>
<h3 id="metadata-file-conventions">Metadata 파일 협약</h3>
<h4 id="app-icons">App 아이콘</h4>
<table>
<thead>
<tr>
<th></th>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/app-icons#favicon"><code>favicon</code></a></td>
<td><code>.ico</code></td>
<td>Favicon 파일</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/app-icons#icon"><code>icon</code></a></td>
<td><code>.ico</code> <code>.jpg</code> <code>.jpeg</code> <code>.png</code> <code>.svg</code></td>
<td>App Icon 파일</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/app-icons#generate-icons-using-code-js-ts-tsx"><code>icon</code></a></td>
<td><code>.js</code> <code>.ts</code> <code>.tsx</code></td>
<td>Generated App Icon</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/app-icons#apple-icon"><code>apple-icon</code></a></td>
<td><code>.jpg</code> <code>.jpeg</code> <code>.png</code></td>
<td>Apple App Icon 파일</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/app-icons#generate-icons-using-code-js-ts-tsx"><code>apple-icon</code></a></td>
<td><code>.js</code> <code>.ts</code> <code>.tsx</code></td>
<td>Apple App 아이콘 생성</td>
</tr>
</tbody></table>
<h4 id="open-graph-and-twitter-images">오픈 그래프와 Twitter 이미지</h4>
<table>
<thead>
<tr>
<th></th>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image#opengraph-image"><code>opengraph-image</code></a></td>
<td><code>.jpg</code> <code>.jpeg</code> <code>.png</code> <code>.gif</code></td>
<td>Graph 이미지 파일을 여십시오</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image#generate-images-using-code-js-ts-tsx"><code>opengraph-image</code></a></td>
<td><code>.js</code> <code>.ts</code> <code>.tsx</code></td>
<td>Open Graph 이미지를 생성</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image#twitter-image"><code>twitter-image</code></a></td>
<td><code>.jpg</code> <code>.jpeg</code> <code>.png</code> <code>.gif</code></td>
<td>Twitter 이미지 파일</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image#generate-images-using-code-js-ts-tsx"><code>twitter-image</code></a></td>
<td><code>.js</code> <code>.ts</code> <code>.tsx</code></td>
<td>Twitter 이미지를 생성</td>
</tr>
</tbody></table>
<h4 id="seo">SEO</h4>
<table>
<thead>
<tr>
<th></th>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/sitemap#sitemap-files-xml"><code>sitemap</code></a></td>
<td><code>.xml</code></td>
<td>사이트 맵</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/sitemap#generating-a-sitemap-using-code-js-ts"><code>sitemap</code></a></td>
<td><code>.js</code> <code>.ts</code></td>
<td>생성 된 Sitemap</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/robots#static-robotstxt"><code>robots</code></a></td>
<td><code>.txt</code></td>
<td>로봇 파일</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/robots#generate-a-robots-file"><code>robots</code></a></td>
<td><code>.js</code> <code>.ts</code></td>
<td>생성된 로봇 파일</td>
</tr>
</tbody></table>
<h2 id="organizing-your-project">당신의 프로젝트를 구성</h2>
<p>Next.js는 프로젝트 파일을 구성하고 배치하는 방법에 대해 설명합니다. 그러나 프로젝트를 구성하는 데 도움이되는 몇 가지 기능을 제공합니다.</p>
<h3 id="component-hierarchy">컴포넌트 계층</h3>
<p>특수 파일에서 정의된 컴포넌트는 특정 계층 구조에 렌더링됩니다.</p>
<ul>
<li><code>layout.js</code></li>
<li><code>template.js</code></li>
<li><code>error.js</code> (실행 오류 경계)</li>
<li><code>loading.js</code> (소설 경계)</li>
<li><code>not-found.js</code> ( "찾지 못하는" UI에 대한 오류 경계)</li>
<li><code>page.js</code> 또는 배열 <code>layout.js</code></li>
</ul>
<p><img alt="Component Hierarchy for File Conventions" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/file-conventions-component-hierarchy.png"/></p>
<p>컴포넌트는 배열 경로에서 반복적으로 렌더링되며, 경로 세그먼트의 컴포넌트를 모호한 부분 안에 자리 잡을 것입니다.</p>
<p><img alt="Nested File Conventions Component Hierarchy" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/nested-file-conventions-component-hierarchy.png"/></p>
<h3 id="colocation">Colocation</h3>
<p><code>app</code> 디렉터리에서 배열 된 폴더는 경로 구조를 정의합니다. 각 폴더는 URL 경로의 해당 세그먼트에 매핑되는 경로 세그먼트를 나타냅니다.</p>
<p>그러나 경로 구조가 폴더를 통해 정의되지만, <code>page.js</code> 또는 <code>route.js</code> 파일이 경로 세그먼트에 추가 될 때까지 경로가 공개적으로 접근되지 않습니다.</p>
<p><img alt="A diagram showing how a route is not publicly accessible until a page.js or route.js file is added to a route segment." loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/project-organization-not-routable.png"/></p>
<p>그리고, 심지어 경로가 공개적으로 접근 할 때, <code>page.js</code> 또는 <code>route.js</code>에 의해 반환된 콘텐츠는 클라이언트로 전송됩니다.</p>
<p><img alt="A diagram showing how page.js and route.js files make routes publicly accessible." loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/project-organization-routable.png"/></p>
<p>이 프로젝트 파일은 실수로 routable 인 <code>app</code> 디렉터리의 경로 세그먼트 내부에 안전하게 배치 할 수 있음을 의미합니다.</p>
<p><img alt="A diagram showing colocated project files are not routable even when a segment contains a page.js or route.js file." loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/project-organization-colocation.png"/></p>
<blockquote>
<p>알아 두기</p>
<p><code>app</code>에서 프로젝트 파일을 찾을 수 있지만 당신은 할 필요가 없습니다. 선호하는 경우 <code>app</code> 디렉터리 밖에 보관할 수 있습니다. <a href="#/docs/app/getting-started/project-structure#store-project-files-outside-of-app">↗ keep them outside the app directory</a></p>
</blockquote>
<h3 id="private-folders">Private 폴더</h3>
<p>개인 폴더는 하위 코드로 폴더를 접목하여 만들 수 있습니다. <code>_folderName</code></p>
<p>이 폴더는 개인 구현 세부 사항이며 라우팅 시스템에 의해 고려되지 않아야합니다. 폴더를 선택하고 라우팅에서 모든 하위 폴더를 선택해야 합니다.</p>
<p><img alt="An example folder structure using private folders" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/project-organization-private-folders.png"/></p>
<p><code>app</code> 디렉터리의 파일이 기본적으로 안전하게 위치를 찾을 수 있으므로, 개인 폴더는 colocation에 필요하지 않습니다. 그러나, 그들은 유용 할 수 있습니다 : <a href="#/docs/app/getting-started/project-structure#colocation">↗ safely colocated by default</a></p>
<ul>
<li>routing 논리에서 UI 논리를 분리.</li>
<li>프로젝트와 Next.js 생태계의 내부 파일을 지속적으로 정리합니다.</li>
<li>코드 편집기에서 정렬 및 그룹화 파일.</li>
<li>미래의 Next.js 파일 협약과 잠재적 인 naming 분쟁을 방지.</li>
</ul>
<blockquote>
<p>알아 두기</p>
<ul>
<li>프레임워크 컨벤션이 아니라면, 같은 언더스코어 패턴을 사용하여 "private"로 외부 개인 폴더 밖에서 파일을 표시하는 것을 고려할 수도 있습니다.</li>
<li><code>%5F</code> 폴더 이름을 접목하여 하위 스트림을 시작 URL 세그먼트를 만들 수 있습니다 (아래의 URL 인코딩 형태): <code>%5FfolderName</code>.</li>
<li>개인 폴더를 사용하지 않으면 예기치 않은 naming 충돌을 방지하기 위해 Next.js 특수 파일 협약을 알 수 있습니다. <a href="#/docs/app/getting-started/project-structure#routing-files">↗ special file conventions</a></li>
</ul>
</blockquote>
<h3 id="route-groups">경로 그룹</h3>
<p>Route 그룹은 모체의 폴더를 감싸서 만들 수 있습니다: <code>(folderName)</code></p>
<p>이 폴더는 조직 목적으로이며 경로의 URL 경로에 포함되지 않아야 합니다.</p>
<p><img alt="An example folder structure using route groups" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/project-organization-route-groups.png"/></p>
<p>경로 그룹은 다음과 같습니다 :</p>
<ul>
<li>사이트 섹션, 의도, 또는 팀에 의해 경로 구성. 예를 들어 마케팅 페이지, 관리자 페이지, 등.</li>
<li>동일한 경로 세그먼트 수준에서 배열 된 레이아웃을 제거:<ul>
<li><a href="#/docs/app/getting-started/project-structure#creating-multiple-root-layouts">여러 개의 배열 레이아웃을 여러 개의 루트 레이아웃을 포함하여 동일한 세그먼트에서 생성</a></li>
<li><a href="#/docs/app/getting-started/project-structure#opting-specific-segments-into-a-layout">공통의 세그먼트에 대한 경로의 하위 집합에 레이아웃을 추가</a></li>
</ul>
</li>
</ul>
<h3 id="src-folder"><code>src</code> 폴더</h3>
<p>Next.js는 옵션 <a href="#/docs/app/api-reference/file-conventions/src-folder">src 폴더</a> 내부의 Application code(<code>app</code>)를 저장합니다. 이 별도의 Application code는 프로젝트의 루트에 주로 살고 있는 프로젝트 구성 파일에서 구분합니다.</p>
<p><img alt="An example folder structure with the \`src\` folder" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/project-organization-src-directory.png"/></p>
<h2 id="examples">예제</h2>
<p>다음 섹션은 일반적인 전략의 매우 높은 수준의 개요를 나열합니다. 가장 간단한 골웨이는 당신과 당신의 팀에 대한 작동 전략을 선택하고 프로젝트 전반에 걸쳐 일관성있게 선택할 수 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<p>아래 예제에서 일반화된 위주자로 <code>components</code> 및 <code>lib</code> 폴더를 사용하여, 그들의 naming에는 특별한 프레임워크 서명이 없으며 프로젝트는 <code>ui</code>, <code>utils</code>, <code>hooks</code>, <code>styles</code> 등과 같은 다른 폴더를 사용할 수 있습니다.</p>
</blockquote>
<h3 id="store-project-files-outside-of-app"><code>app</code> 밖에서 프로젝트 파일 저장</h3>
<p>이 전략은 프로젝트의 루트에서 공유 폴더에 모든 응용 코드를 저장하고 routing 목적으로 <code>app</code> 디렉터리를 순수하게 유지합니다.</p>
<p><img alt="An example folder structure with project files outside of app" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/project-organization-project-root.png"/></p>
<h3 id="store-project-files-in-top-level-folders-inside-of-app"><code>app</code> 내부의 최상위 폴더에 있는 프로젝트 파일 저장</h3>
<p>이 전략은 <code>app</code> 디렉터리의 루트에서 공유 폴더의 모든 응용 코드를 저장합니다.</p>
<p><img alt="An example folder structure with project files inside app" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/project-organization-app-root.png"/></p>
<h3 id="split-project-files-by-feature-or-route">기능 또는 경로로 분할 프로젝트 파일</h3>
<p>이 전략은 전역적으로 루트 <code>app</code> 디렉터리에 애플리케이션을 공유하고 더 구체적인 응용 코드를 루트 세그먼트에 분할합니다.</p>
<p><img alt="An example folder structure with project files split by feature or route" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/project-organization-app-root-split.png"/></p>
<h3 id="organize-routes-without-affecting-the-url-path">URL 경로에 영향을 미치지 않고 경로 구성</h3>
<p>URL에 영향을받지 않고 경로 구성하려면 그룹을 사용하여 관련된 경로를 함께 유지하십시오. 부모의 폴더는 URL (예 : <code>(marketing)</code> 또는 <code>(shop)</code>)에서 omitted 것입니다.</p>
<p><img alt="Organizing Routes with Route Groups" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/route-group-organisation.png"/></p>
<p><code>(marketing)</code>과 <code>(shop)</code> 내부 경로는 동일한 URL 계층을 공유하지만, 각 그룹에 대한 다른 레이아웃을 만들 수 있습니다 <code>layout.js</code> 폴더 내부 파일. 이 레이아웃은 기존의 앱 레이아웃 내에서 배열.</p>
<p><img alt="Route Groups with Multiple Layouts" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/route-group-multiple-layouts.png"/></p>
<h3 id="opting-specific-segments-into-a-layout">특정 세그먼트를 레이아웃으로</h3>
<p>특정 경로를 레이아웃으로 선택하려면 새로운 경로 그룹 (예를 들어 <code>(shop)</code>)을 만들고 그룹 (예를 들어 <code>account</code> 및 <code>cart</code>)에 동일한 레이아웃을 공유하는 경로를 이동합니다. 그룹 밖에 루트는 레이아웃 (예를 들어 <code>checkout</code>)를 공유하지 않습니다.</p>
<p><img alt="Route Groups with Opt-in Layouts" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/route-group-opt-in-layouts.png"/></p>
<h3 id="opting-for-loading-skeletons-on-a-specific-route">특정 경로에 스켈레톤을 적재하기</h3>
<p><code>loading.js</code> 파일을 특정 경로로 통해 로딩 스켈레톤을 적용하려면 새로운 경로 그룹 (예를 들어, <code>/(overview)</code>)을 만들고 <code>loading.tsx</code>를 루트 그룹에 이동하십시오. <a href="#/docs/app/api-reference/file-conventions/loading">↗ loading skeleton</a></p>
<p><img alt="Folder structure showing a loading.tsx and a page.tsx inside the route group" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/route-group-loading.png"/></p>
<p>이제 <code>loading.tsx</code> 파일은 URL 경로 구조에 영향을 미치지 않고 모든 대시보드 페이지 대신 대시보드 → 개요 페이지로만 적용됩니다.</p>
<h3 id="creating-multiple-root-layouts">여러 루트 레이아웃</h3>
<p>여러 루트 레이아웃을 만들려면 최상위 <code>layout.js</code> 파일을 제거하고 각 경로 그룹 내부 <code>layout.js</code> 파일을 추가하십시오. 이 애플리케이션을 완전히 다른 UI 또는 경험이있는 섹션으로 분할하는 데 유용합니다. <code>&lt;html&gt;</code> 및 <code>&lt;body&gt;</code> 태그는 각 루트 레이아웃에 추가해야 합니다. <a href="#/docs/app/api-reference/file-conventions/layout#root-layout">↗ root layouts</a></p>
<p><img alt="Route Groups with Multiple Root Layouts" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/route-group-multiple-root-layouts.png"/></p>
<p>위의 예에서 <code>(marketing)</code>과 <code>(shop)</code> 모두 자신의 루트 레이아웃을 가지고 있습니다.</p>
`,
  en: `<p>This page provides an overview of <strong>all</strong> the folder and file conventions in Next.js, and recommendations for organizing your project.</p>
<h2 id="folder-and-file-conventions">Folder and file conventions</h2>
<h3 id="top-level-folders">Top-level folders</h3>
<p>Top-level folders are used to organize your application's code and static assets.</p>
<p><img alt="Route segments to path segments" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/top-level-folders.png"/></p>
<table>
<thead>
<tr>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app"><code>app</code></a></td>
<td>App Router</td>
</tr>
<tr>
<td><a href="#/docs/pages/building-your-application/routing"><code>pages</code></a></td>
<td>Pages Router</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/public-folder"><code>public</code></a></td>
<td>Static assets to be served</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/src-folder"><code>src</code></a></td>
<td>Optional application source folder</td>
</tr>
</tbody></table>
<h3 id="top-level-files">Top-level files</h3>
<p>Top-level files are used to configure your application, manage dependencies, run proxy, integrate monitoring tools, and define environment variables.</p>
<table>
<thead>
<tr>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><strong>Next.js</strong></td>
<td></td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/config/next-config-js"><code>next.config.js</code></a></td>
<td>Configuration file for Next.js</td>
</tr>
<tr>
<td><a href="#/docs/app/getting-started/installation#manual-installation"><code>package.json</code></a></td>
<td>Project dependencies and scripts</td>
</tr>
<tr>
<td><a href="#/docs/app/guides/instrumentation"><code>instrumentation.ts</code></a></td>
<td>OpenTelemetry and Instrumentation file</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/proxy"><code>proxy.ts</code></a></td>
<td>Next.js request proxy</td>
</tr>
<tr>
<td><a href="#/docs/app/guides/environment-variables"><code>.env</code></a></td>
<td>Environment variables (should not be tracked by version control)</td>
</tr>
<tr>
<td><a href="#/docs/app/guides/environment-variables"><code>.env.local</code></a></td>
<td>Local environment variables (should not be tracked by version control)</td>
</tr>
<tr>
<td><a href="#/docs/app/guides/environment-variables"><code>.env.production</code></a></td>
<td>Production environment variables (should not be tracked by version control)</td>
</tr>
<tr>
<td><a href="#/docs/app/guides/environment-variables"><code>.env.development</code></a></td>
<td>Development environment variables (should not be tracked by version control)</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/config/eslint"><code>eslint.config.mjs</code></a></td>
<td>Configuration file for ESLint</td>
</tr>
<tr>
<td><code>.gitignore</code></td>
<td>Git files and folders to ignore</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/config/typescript#next-envdts"><code>next-env.d.ts</code></a></td>
<td>TypeScript declaration file for Next.js (should not be tracked by version control)</td>
</tr>
<tr>
<td><code>tsconfig.json</code></td>
<td>Configuration file for TypeScript</td>
</tr>
<tr>
<td><code>jsconfig.json</code></td>
<td>Configuration file for JavaScript</td>
</tr>
</tbody></table>
<h3 id="routing-files">Routing Files</h3>
<p>Add <code>page</code> to expose a route, <code>layout</code> for shared UI such as header, nav, or footer, <code>loading</code> for skeletons, <code>error</code> for error boundaries, and <code>route</code> for APIs.</p>
<table>
<thead>
<tr>
<th></th>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/api-reference/file-conventions/layout"><code>layout</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>Layout</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/page"><code>page</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>Page</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/loading"><code>loading</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>Loading UI</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/not-found"><code>not-found</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>Not found UI</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/error"><code>error</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>Error UI</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/error#global-error"><code>global-error</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>Global error UI</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/route"><code>route</code></a></td>
<td><code>.js</code> <code>.ts</code></td>
<td>API endpoint</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/template"><code>template</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>Re-rendered layout</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/default"><code>default</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>Parallel route fallback page</td>
</tr>
</tbody></table>
<h3 id="nested-routes">Nested routes</h3>
<p>Folders define URL segments. Nesting folders nests segments. Layouts at any level wrap their child segments. A route becomes public when a <code>page</code> or <code>route</code> file exists.</p>
<table>
<thead>
<tr>
<th>Path</th>
<th>URL pattern</th>
<th>Notes</th>
</tr>
</thead>
<tbody><tr>
<td><code>app/layout.tsx</code></td>
<td>—</td>
<td>Root layout wraps all routes</td>
</tr>
<tr>
<td><code>app/blog/layout.tsx</code></td>
<td>—</td>
<td>Wraps <code>/blog</code> and descendants</td>
</tr>
<tr>
<td><code>app/page.tsx</code></td>
<td><code>/</code></td>
<td>Public route</td>
</tr>
<tr>
<td><code>app/blog/page.tsx</code></td>
<td><code>/blog</code></td>
<td>Public route</td>
</tr>
<tr>
<td><code>app/blog/authors/page.tsx</code></td>
<td><code>/blog/authors</code></td>
<td>Public route</td>
</tr>
</tbody></table>
<h3 id="dynamic-routes">Dynamic routes</h3>
<p>Parameterize segments with square brackets. Use <code>[segment]</code> for a single param, <code>[...segment]</code> for catch‑all, and <code>[[...segment]]</code> for optional catch‑all. Access values via the <a href="#/docs/app/api-reference/file-conventions/page#params-optional"><code>params</code></a> prop.</p>
<table>
<thead>
<tr>
<th>Path</th>
<th>URL pattern</th>
</tr>
</thead>
<tbody><tr>
<td><code>app/blog/[slug]/page.tsx</code></td>
<td><code>/blog/my-first-post</code></td>
</tr>
<tr>
<td><code>app/shop/[...slug]/page.tsx</code></td>
<td><code>/shop/clothing</code>, <code>/shop/clothing/shirts</code></td>
</tr>
<tr>
<td><code>app/docs/[[...slug]]/page.tsx</code></td>
<td><code>/docs</code>, <code>/docs/layouts-and-pages</code>, <code>/docs/api-reference/use-router</code></td>
</tr>
</tbody></table>
<h3 id="route-groups-and-private-folders">Route groups and private folders</h3>
<p>Organize code without changing URLs with route groups <a href="#/docs/app/api-reference/file-conventions/route-groups#convention"><code>(group)</code></a>, and colocate non-routable files with private folders <a href="#/docs/app/getting-started/project-structure#private-folders"><code>_folder</code></a>.</p>
<table>
<thead>
<tr>
<th>Path</th>
<th>URL pattern</th>
<th>Notes</th>
</tr>
</thead>
<tbody><tr>
<td><code>app/(marketing)/page.tsx</code></td>
<td><code>/</code></td>
<td>Group omitted from URL</td>
</tr>
<tr>
<td><code>app/(shop)/cart/page.tsx</code></td>
<td><code>/cart</code></td>
<td>Share layouts within <code>(shop)</code></td>
</tr>
<tr>
<td><code>app/blog/_components/Post.tsx</code></td>
<td>—</td>
<td>Not routable; safe place for UI utilities</td>
</tr>
<tr>
<td><code>app/blog/_lib/data.ts</code></td>
<td>—</td>
<td>Not routable; safe place for utils</td>
</tr>
</tbody></table>
<h3 id="parallel-and-intercepted-routes">Parallel and Intercepted Routes</h3>
<p>These features fit specific UI patterns, such as slot-based layouts or modal routing.</p>
<p>Use <code>@slot</code> for named slots rendered by a parent layout. Use intercept patterns to render another route inside the current layout without changing the URL, for example, to show a details view as a modal over a list.</p>
<table>
<thead>
<tr>
<th>Pattern (docs)</th>
<th>Meaning</th>
<th>Typical use case</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/api-reference/file-conventions/parallel-routes#slots"><code>@folder</code></a></td>
<td>Named slot</td>
<td>Sidebar + main content</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/intercepting-routes#convention"><code>(.)folder</code></a></td>
<td>Intercept same level</td>
<td>Preview sibling route in a modal</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/intercepting-routes#convention"><code>(..)folder</code></a></td>
<td>Intercept parent</td>
<td>Open a child of the parent as an overlay</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/intercepting-routes#convention"><code>(..)(..)folder</code></a></td>
<td>Intercept two levels</td>
<td>Deeply nested overlay</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/intercepting-routes#convention"><code>(...)folder</code></a></td>
<td>Intercept from root</td>
<td>Show arbitrary route in current view</td>
</tr>
</tbody></table>
<h3 id="metadata-file-conventions">Metadata file conventions</h3>
<h4 id="app-icons">App icons</h4>
<table>
<thead>
<tr>
<th></th>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/app-icons#favicon"><code>favicon</code></a></td>
<td><code>.ico</code></td>
<td>Favicon file</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/app-icons#icon"><code>icon</code></a></td>
<td><code>.ico</code> <code>.jpg</code> <code>.jpeg</code> <code>.png</code> <code>.svg</code></td>
<td>App Icon file</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/app-icons#generate-icons-using-code-js-ts-tsx"><code>icon</code></a></td>
<td><code>.js</code> <code>.ts</code> <code>.tsx</code></td>
<td>Generated App Icon</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/app-icons#apple-icon"><code>apple-icon</code></a></td>
<td><code>.jpg</code> <code>.jpeg</code> <code>.png</code></td>
<td>Apple App Icon file</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/app-icons#generate-icons-using-code-js-ts-tsx"><code>apple-icon</code></a></td>
<td><code>.js</code> <code>.ts</code> <code>.tsx</code></td>
<td>Generated Apple App Icon</td>
</tr>
</tbody></table>
<h4 id="open-graph-and-twitter-images">Open Graph and Twitter images</h4>
<table>
<thead>
<tr>
<th></th>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image#opengraph-image"><code>opengraph-image</code></a></td>
<td><code>.jpg</code> <code>.jpeg</code> <code>.png</code> <code>.gif</code></td>
<td>Open Graph image file</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image#generate-images-using-code-js-ts-tsx"><code>opengraph-image</code></a></td>
<td><code>.js</code> <code>.ts</code> <code>.tsx</code></td>
<td>Generated Open Graph image</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image#twitter-image"><code>twitter-image</code></a></td>
<td><code>.jpg</code> <code>.jpeg</code> <code>.png</code> <code>.gif</code></td>
<td>Twitter image file</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image#generate-images-using-code-js-ts-tsx"><code>twitter-image</code></a></td>
<td><code>.js</code> <code>.ts</code> <code>.tsx</code></td>
<td>Generated Twitter image</td>
</tr>
</tbody></table>
<h4 id="seo">SEO</h4>
<table>
<thead>
<tr>
<th></th>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/sitemap#sitemap-files-xml"><code>sitemap</code></a></td>
<td><code>.xml</code></td>
<td>Sitemap file</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/sitemap#generating-a-sitemap-using-code-js-ts"><code>sitemap</code></a></td>
<td><code>.js</code> <code>.ts</code></td>
<td>Generated Sitemap</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/robots#static-robotstxt"><code>robots</code></a></td>
<td><code>.txt</code></td>
<td>Robots file</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/robots#generate-a-robots-file"><code>robots</code></a></td>
<td><code>.js</code> <code>.ts</code></td>
<td>Generated Robots file</td>
</tr>
</tbody></table>
<h2 id="organizing-your-project">Organizing your project</h2>
<p>Next.js is <strong>unopinionated</strong> about how you organize and colocate your project files. But it does provide several features to help you organize your project.</p>
<h3 id="component-hierarchy">Component hierarchy</h3>
<p>The components defined in special files are rendered in a specific hierarchy:</p>
<ul>
<li><code>layout.js</code></li>
<li><code>template.js</code></li>
<li><code>error.js</code> (React error boundary)</li>
<li><code>loading.js</code> (React suspense boundary)</li>
<li><code>not-found.js</code> (React error boundary for "not found" UI)</li>
<li><code>page.js</code> or nested <code>layout.js</code></li>
</ul>
<p><img alt="Component Hierarchy for File Conventions" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/file-conventions-component-hierarchy.png"/></p>
<p>The components are rendered recursively in nested routes, meaning the components of a route segment will be nested <strong>inside</strong> the components of its parent segment.</p>
<p><img alt="Nested File Conventions Component Hierarchy" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/nested-file-conventions-component-hierarchy.png"/></p>
<h3 id="colocation">Colocation</h3>
<p>In the <code>app</code> directory, nested folders define route structure. Each folder represents a route segment that is mapped to a corresponding segment in a URL path.</p>
<p>However, even though route structure is defined through folders, a route is <strong>not publicly accessible</strong> until a <code>page.js</code> or <code>route.js</code> file is added to a route segment.</p>
<p><img alt="A diagram showing how a route is not publicly accessible until a page.js or route.js file is added to a route segment." loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/project-organization-not-routable.png"/></p>
<p>And, even when a route is made publicly accessible, only the <strong>content returned</strong> by <code>page.js</code> or <code>route.js</code> is sent to the client.</p>
<p><img alt="A diagram showing how page.js and route.js files make routes publicly accessible." loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/project-organization-routable.png"/></p>
<p>This means that <strong>project files</strong> can be <strong>safely colocated</strong> inside route segments in the <code>app</code> directory without accidentally being routable.</p>
<p><img alt="A diagram showing colocated project files are not routable even when a segment contains a page.js or route.js file." loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/project-organization-colocation.png"/></p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>While you <strong>can</strong> colocate your project files in <code>app</code> you don't <strong>have</strong> to. If you prefer, you can <a href="#/docs/app/getting-started/project-structure#store-project-files-outside-of-app">keep them outside the <code>app</code> directory</a>.</p>
</blockquote>
<h3 id="private-folders">Private folders</h3>
<p>Private folders can be created by prefixing a folder with an underscore: <code>_folderName</code></p>
<p>This indicates the folder is a private implementation detail and should not be considered by the routing system, thereby <strong>opting the folder and all its subfolders</strong> out of routing.</p>
<p><img alt="An example folder structure using private folders" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/project-organization-private-folders.png"/></p>
<p>Since files in the <code>app</code> directory can be <a href="#/docs/app/getting-started/project-structure#colocation">safely colocated by default</a>, private folders are not required for colocation. However, they can be useful for:</p>
<ul>
<li>Separating UI logic from routing logic.</li>
<li>Consistently organizing internal files across a project and the Next.js ecosystem.</li>
<li>Sorting and grouping files in code editors.</li>
<li>Avoiding potential naming conflicts with future Next.js file conventions.</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>While not a framework convention, you might also consider marking files outside private folders as "private" using the same underscore pattern.</li>
<li>You can create URL segments that start with an underscore by prefixing the folder name with <code>%5F</code> (the URL-encoded form of an underscore): <code>%5FfolderName</code>.</li>
<li>If you don't use private folders, it would be helpful to know Next.js <a href="#/docs/app/getting-started/project-structure#routing-files">special file conventions</a> to prevent unexpected naming conflicts.</li>
</ul>
</blockquote>
<h3 id="route-groups">Route groups</h3>
<p>Route groups can be created by wrapping a folder in parenthesis: <code>(folderName)</code></p>
<p>This indicates the folder is for organizational purposes and should <strong>not be included</strong> in the route's URL path.</p>
<p><img alt="An example folder structure using route groups" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/project-organization-route-groups.png"/></p>
<p>Route groups are useful for:</p>
<ul>
<li>Organizing routes by site section, intent, or team. e.g. marketing pages, admin pages, etc.</li>
<li>Enabling nested layouts in the same route segment level:<ul>
<li><a href="#/docs/app/getting-started/project-structure#creating-multiple-root-layouts">Creating multiple nested layouts in the same segment, including multiple root layouts</a></li>
<li><a href="#/docs/app/getting-started/project-structure#opting-specific-segments-into-a-layout">Adding a layout to a subset of routes in a common segment</a></li>
</ul>
</li>
</ul>
<h3 id="src-folder"><code>src</code> folder</h3>
<p>Next.js supports storing application code (including <code>app</code>) inside an optional <a href="#/docs/app/api-reference/file-conventions/src-folder"><code>src</code> folder</a>. This separates application code from project configuration files which mostly live in the root of a project.</p>
<p><img alt="An example folder structure with the \`src\` folder" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/project-organization-src-directory.png"/></p>
<h2 id="examples">Examples</h2>
<p>The following section lists a very high-level overview of common strategies. The simplest takeaway is to choose a strategy that works for you and your team and be consistent across the project.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>In our examples below, we're using <code>components</code> and <code>lib</code> folders as generalized placeholders, their naming has no special framework significance and your projects might use other folders like <code>ui</code>, <code>utils</code>, <code>hooks</code>, <code>styles</code>, etc.</p>
</blockquote>
<h3 id="store-project-files-outside-of-app">Store project files outside of <code>app</code></h3>
<p>This strategy stores all application code in shared folders in the <strong>root of your project</strong> and keeps the <code>app</code> directory purely for routing purposes.</p>
<p><img alt="An example folder structure with project files outside of app" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/project-organization-project-root.png"/></p>
<h3 id="store-project-files-in-top-level-folders-inside-of-app">Store project files in top-level folders inside of <code>app</code></h3>
<p>This strategy stores all application code in shared folders in the <strong>root of the <code>app</code> directory</strong>.</p>
<p><img alt="An example folder structure with project files inside app" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/project-organization-app-root.png"/></p>
<h3 id="split-project-files-by-feature-or-route">Split project files by feature or route</h3>
<p>This strategy stores globally shared application code in the root <code>app</code> directory and <strong>splits</strong> more specific application code into the route segments that use them.</p>
<p><img alt="An example folder structure with project files split by feature or route" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/project-organization-app-root-split.png"/></p>
<h3 id="organize-routes-without-affecting-the-url-path">Organize routes without affecting the URL path</h3>
<p>To organize routes without affecting the URL, create a group to keep related routes together. The folders in parenthesis will be omitted from the URL (e.g. <code>(marketing)</code> or <code>(shop)</code>).</p>
<p><img alt="Organizing Routes with Route Groups" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/route-group-organisation.png"/></p>
<p>Even though routes inside <code>(marketing)</code> and <code>(shop)</code> share the same URL hierarchy, you can create a different layout for each group by adding a <code>layout.js</code> file inside their folders. These layouts nest within the existing app layout.</p>
<p><img alt="Route Groups with Multiple Layouts" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/route-group-multiple-layouts.png"/></p>
<h3 id="opting-specific-segments-into-a-layout">Opting specific segments into a layout</h3>
<p>To opt specific routes into a layout, create a new route group (e.g. <code>(shop)</code>) and move the routes that share the same layout into the group (e.g. <code>account</code> and <code>cart</code>). The routes outside of the group will not share the layout (e.g. <code>checkout</code>).</p>
<p><img alt="Route Groups with Opt-in Layouts" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/route-group-opt-in-layouts.png"/></p>
<h3 id="opting-for-loading-skeletons-on-a-specific-route">Opting for loading skeletons on a specific route</h3>
<p>To apply a <a href="#/docs/app/api-reference/file-conventions/loading">loading skeleton</a> via a <code>loading.js</code> file to a specific route, create a new route group (e.g., <code>/(overview)</code>) and then move your <code>loading.tsx</code> inside that route group.</p>
<p><img alt="Folder structure showing a loading.tsx and a page.tsx inside the route group" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/route-group-loading.png"/></p>
<p>Now, the <code>loading.tsx</code> file will only apply to your dashboard → overview page instead of all your dashboard pages without affecting the URL path structure.</p>
<h3 id="creating-multiple-root-layouts">Creating multiple root layouts</h3>
<p>To create multiple <a href="#/docs/app/api-reference/file-conventions/layout#root-layout">root layouts</a>, remove the top-level <code>layout.js</code> file, and add a <code>layout.js</code> file inside each route group. This is useful for partitioning an application into sections that have a completely different UI or experience. The <code>&lt;html&gt;</code> and <code>&lt;body&gt;</code> tags need to be added to each root layout.</p>
<p><img alt="Route Groups with Multiple Root Layouts" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/route-group-multiple-root-layouts.png"/></p>
<p>In the example above, both <code>(marketing)</code> and <code>(shop)</code> have their own root layout.</p>
`
})
