registerDocument("/docs/pages/getting-started/project-structure", {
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
<h3 id="file-conventions">파일 협약</h3>
<table>
<thead>
<tr>
<th></th>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/pages/building-your-application/routing/custom-app"><code>_app</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>커스텀 App</td>
</tr>
<tr>
<td><a href="#/docs/pages/building-your-application/routing/custom-document"><code>_document</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>커스텀 Document</td>
</tr>
<tr>
<td><a href="#/docs/pages/building-your-application/routing/custom-error#more-advanced-error-page-customizing"><code>_error</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>Custom Error Page</td>
</tr>
<tr>
<td><a href="#/docs/pages/building-your-application/routing/custom-error#404-page"><code>404</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>404 오류 페이지</td>
</tr>
<tr>
<td><a href="#/docs/pages/building-your-application/routing/custom-error#500-page"><code>500</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>500 오류 페이지</td>
</tr>
</tbody></table>
<h3 id="routes">경로</h3>
<table>
<thead>
<tr>
<th></th>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td>폴더 협약</td>
<td></td>
<td></td>
</tr>
<tr>
<td><a href="#/docs/pages/building-your-application/routing/pages-and-layouts#index-routes"><code>index</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>홈 페이지</td>
</tr>
<tr>
<td><a href="#/docs/pages/building-your-application/routing/pages-and-layouts#index-routes"><code>folder/index</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>Nested 페이지</td>
</tr>
<tr>
<td>파일 협약</td>
<td></td>
<td></td>
</tr>
<tr>
<td><a href="#/docs/pages/building-your-application/routing/pages-and-layouts#index-routes"><code>index</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>홈 페이지</td>
</tr>
<tr>
<td><a href="#/docs/pages/building-your-application/routing/pages-and-layouts"><code>file</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>Nested 페이지</td>
</tr>
</tbody></table>
<h3 id="dynamic-routes">동적 경로</h3>
<table>
<thead>
<tr>
<th></th>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td>폴더 협약</td>
<td></td>
<td></td>
</tr>
<tr>
<td><a href="#/docs/pages/building-your-application/routing/dynamic-routes"><code>[folder]/index</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>동적 경로 세그먼트</td>
</tr>
<tr>
<td><a href="#/docs/pages/building-your-application/routing/dynamic-routes#catch-all-segments"><code>[...folder]/index</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>Catch-all 경로 세그먼트</td>
</tr>
<tr>
<td><a href="#/docs/pages/building-your-application/routing/dynamic-routes#optional-catch-all-segments"><code>[[...folder]]/index</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>선택된 캐치 모든 경로 세그먼트</td>
</tr>
<tr>
<td>파일 협약</td>
<td></td>
<td></td>
</tr>
<tr>
<td><a href="#/docs/pages/building-your-application/routing/dynamic-routes"><code>[file]</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>동적 경로 세그먼트</td>
</tr>
<tr>
<td><a href="#/docs/pages/building-your-application/routing/dynamic-routes#catch-all-segments"><code>[...file]</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>Catch-all 경로 세그먼트</td>
</tr>
<tr>
<td><a href="#/docs/pages/building-your-application/routing/dynamic-routes#optional-catch-all-segments"><code>[[...file]]</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>선택된 캐치 모든 경로 세그먼트</td>
</tr>
</tbody></table>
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
<h3 id="file-conventions">File conventions</h3>
<table>
<thead>
<tr>
<th></th>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/pages/building-your-application/routing/custom-app"><code>_app</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>Custom App</td>
</tr>
<tr>
<td><a href="#/docs/pages/building-your-application/routing/custom-document"><code>_document</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>Custom Document</td>
</tr>
<tr>
<td><a href="#/docs/pages/building-your-application/routing/custom-error#more-advanced-error-page-customizing"><code>_error</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>Custom Error Page</td>
</tr>
<tr>
<td><a href="#/docs/pages/building-your-application/routing/custom-error#404-page"><code>404</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>404 Error Page</td>
</tr>
<tr>
<td><a href="#/docs/pages/building-your-application/routing/custom-error#500-page"><code>500</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>500 Error Page</td>
</tr>
</tbody></table>
<h3 id="routes">Routes</h3>
<table>
<thead>
<tr>
<th></th>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><strong>Folder convention</strong></td>
<td></td>
<td></td>
</tr>
<tr>
<td><a href="#/docs/pages/building-your-application/routing/pages-and-layouts#index-routes"><code>index</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>Home page</td>
</tr>
<tr>
<td><a href="#/docs/pages/building-your-application/routing/pages-and-layouts#index-routes"><code>folder/index</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>Nested page</td>
</tr>
<tr>
<td><strong>File convention</strong></td>
<td></td>
<td></td>
</tr>
<tr>
<td><a href="#/docs/pages/building-your-application/routing/pages-and-layouts#index-routes"><code>index</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>Home page</td>
</tr>
<tr>
<td><a href="#/docs/pages/building-your-application/routing/pages-and-layouts"><code>file</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>Nested page</td>
</tr>
</tbody></table>
<h3 id="dynamic-routes">Dynamic routes</h3>
<table>
<thead>
<tr>
<th></th>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><strong>Folder convention</strong></td>
<td></td>
<td></td>
</tr>
<tr>
<td><a href="#/docs/pages/building-your-application/routing/dynamic-routes"><code>[folder]/index</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>Dynamic route segment</td>
</tr>
<tr>
<td><a href="#/docs/pages/building-your-application/routing/dynamic-routes#catch-all-segments"><code>[...folder]/index</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>Catch-all route segment</td>
</tr>
<tr>
<td><a href="#/docs/pages/building-your-application/routing/dynamic-routes#optional-catch-all-segments"><code>[[...folder]]/index</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>Optional catch-all route segment</td>
</tr>
<tr>
<td><strong>File convention</strong></td>
<td></td>
<td></td>
</tr>
<tr>
<td><a href="#/docs/pages/building-your-application/routing/dynamic-routes"><code>[file]</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>Dynamic route segment</td>
</tr>
<tr>
<td><a href="#/docs/pages/building-your-application/routing/dynamic-routes#catch-all-segments"><code>[...file]</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>Catch-all route segment</td>
</tr>
<tr>
<td><a href="#/docs/pages/building-your-application/routing/dynamic-routes#optional-catch-all-segments"><code>[[...file]]</code></a></td>
<td><code>.js</code> <code>.jsx</code> <code>.tsx</code></td>
<td>Optional catch-all route segment</td>
</tr>
</tbody></table>
`
})
