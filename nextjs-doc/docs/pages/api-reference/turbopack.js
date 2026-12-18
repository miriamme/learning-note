registerDocument("/docs/pages/api-reference/turbopack", {
  ko: `<p>Turbopack은 JavaScript 및 TypeScript에 최적화된 증가 번들러이며, Rust에 쓰여진 Next.js로 내장되어 있습니다. 더 빠른 로컬 개발 경험을 위해 페이지와 앱 라우터를 모두 갖춘 Turbopack을 사용할 수 있습니다.</p>
<h2 id="why-turbopack">왜 터보팩?</h2>
<p>다음을 포함한 Next.js의 성능을 밀어주기 위해 Turbopack을 만들었습니다.</p>
<ul>
<li>통합 그래프: Next.js는 여러 출력 환경(예: 클라이언트 및 서버)을 지원합니다. 여러 컴파일러와 스티치 번들을 관리하여 다방적일 수 있습니다. Turbopack은 모든 환경에 대한 단일, 통합된 그래프를 사용합니다.</li>
<li>Bundling vs Native ESM: 몇몇 도구는 개발에서 번들링을 건너 브라우저의 네이티브 ESM에 의존합니다. 이 작업은 작은 앱을 위해 잘 작동하지만 과도한 네트워크 요청으로 인해 큰 앱을 느리게 할 수 있습니다. Turbopack 번들은 dev에 있지만, 큰 앱을 빠르게 유지하는 최적화된 방식으로.</li>
<li>증가 계산: Turbopack은 코어와 캐시를 통해 작업을 평행화하여 기능 수준으로 결과를 냅니다. 작업의 조각이 완료되면 Turbopack은 반복하지 않습니다. 결과는 실행 중 디스크에 지속됩니다.</li>
<li>Lazy Bundling: Turbopack은 dev 서버에서 실제로 요청한 번들을 묶습니다. 이 게으른 접근법은 초기 컴파일 시간과 메모리 사용량을 줄일 수 있습니다.</li>
</ul>
<h2 id="supported-platforms">지원된 플랫폼</h2>
<p>Turbopack은 플랫폼 별 고유의 바인딩을 요구합니다. 다음과 같은 플랫폼은 현재 지원됩니다.</p>
<table>
<thead>
<tr>
<th>플랫폼</th>
<th>아키텍처</th>
</tr>
</thead>
<tbody><tr>
<td>macOS (Darwin)</td>
<td>x64, ARM64</td>
</tr>
<tr>
<td>Windows</td>
<td>x64, ARM64</td>
</tr>
<tr>
<td>Linux (glibc)</td>
<td>x64, ARM64</td>
</tr>
<tr>
<td>리눅스 (musl)</td>
<td>x64, ARM64</td>
</tr>
</tbody></table>
<p>기본 바인딩없이 플랫폼에 (예 : FreeBSD, OpenBSD), Next.js는 WebAssembly (WASM) 바인딩으로 돌아갑니다. WASM 바인딩은 컴파일 및 축소와 같은 코어 SWC 기능을 지원하지만 Turbopack을 지원하지 않습니다. 이 플랫폼에서 <code>--webpack</code> 플래그를 사용합니다.</p>
<pre data-lang="bash"><code>next dev --webpack
next build --webpack</code></pre>
<h2 id="getting-started">시작</h2>
<p>Turbopack은 이제 Next.js의 기본 묶음 장치입니다. 구성은 Turbopack을 사용해야 합니다.</p>
<pre data-lang='json highlight={3} title="package.json"'><code>{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  }
}</code></pre>
<h3 id="using-webpack-instead">Webpack을 대신 사용하여</h3>
<p>Turbopack 대신 Webpack을 사용해야 하는 경우, <code>--webpack</code> 플래그와 함께 선택하실 수 있습니다.</p>
<pre data-lang='json title="package.json"'><code>{
  "scripts": {
    "dev": "next dev --webpack",
    "build": "next build --webpack",
    "start": "next start"
  }
}</code></pre>
<h2 id="supported-features">지원된 특징</h2>
<p>Next.js의 Turbopack에는 일반적인 사용 사례에 대한 제로 구성이 있습니다. 아래는 필요한 경우 Turbopack을 구성할 수 있는 방법에 대한 몇 가지 참조와 함께 지원되는 내용 요약입니다.</p>
<h3 id="language-features">언어 기능</h3>
<table>
<thead>
<tr>
<th>기능</th>
<th>(주)</th>
<th>지원하다</th>
</tr>
</thead>
<tbody><tr>
<td><strong>JavaScript &amp; TypeScript</strong></td>
<td>지원</td>
<td>후드 아래에 SWC를 사용합니다. Type-checking은 Turbopack (run <code>tsc --watch</code> 또는 rely on your IDE for type checks)에 의해 수행되지 않습니다.</td>
</tr>
<tr>
<td>ECMAScript (ES다음)</td>
<td>지원</td>
<td>Turbopack은 최신 ECMAScript 기능을 지원하며, SWC의 적용 범위를 일치시킵니다.</td>
</tr>
<tr>
<td><strong>CommonJS</strong></td>
<td>지원</td>
<td><code>require()</code> 구문은 상자에서 처리됩니다.</td>
</tr>
<tr>
<td><strong>ESM</strong></td>
<td>지원</td>
<td>정적 및 동적 <code>import</code>은 완벽하게 지원됩니다.</td>
</tr>
<tr>
<td><strong>Babel</strong></td>
<td>지원</td>
<td>Next.js 16에서 시작된 Turbopack은 구성 파일을 감지하면 Babel을 자동으로 사용합니다. Webpack과는 달리 SWC는 항상 차세대 ECMAScript 개정에 대한 Next.js의 내부 변환 및 다운 레벨링에 사용됩니다. Next.js with webpack disables SWC if Babel 구성 파일이 존재하면. <code>node_modules</code>의 파일은 <code>babel-loader</code>를 수동으로 구성하지 않는 한 제외됩니다. <a href="https://babeljs.io/docs/config-files">↗ a configuration file</a> <a href="#/docs/app/api-reference/config/next-config-js/turbopack#configuring-webpack-loaders">↗ manually configure babel-loader</a></td>
</tr>
</tbody></table>
<h3 id="framework-and-react-features">Framework 및 React 기능</h3>
<table>
<thead>
<tr>
<th>기능</th>
<th>(주)</th>
<th>지원하다</th>
</tr>
</thead>
<tbody><tr>
<td><strong>JSX / TSX</strong></td>
<td>지원</td>
<td>SWC는 JSX/TSX 컴파일을 처리한다.</td>
</tr>
<tr>
<td><strong>Fast Refresh</strong></td>
<td>지원</td>
<td>어떤 구성이 필요 없습니다.</td>
</tr>
<tr>
<td>React Server 컴포넌트(RSC)</td>
<td>지원</td>
<td>Next.js App Router를 위해. Turbopack은 서버/클라이언트를 묶습니다.</td>
</tr>
<tr>
<td>루트 레이아웃 생성</td>
<td>지원되는</td>
<td>App Router의 루트 레이아웃 자동 생성은 지원되지 않습니다. Turbopack은 수동으로 만들 수 있습니다.</td>
</tr>
</tbody></table>
<h3 id="css-and-styling">CSS와 스타일링</h3>
<table>
<thead>
<tr>
<th>기능</th>
<th>(주)</th>
<th>지원하다</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Global CSS</strong></td>
<td>지원</td>
<td><code>.css</code> 파일을 직접 가져 오기 애플리케이션.</td>
</tr>
<tr>
<td>CSS 모듈</td>
<td>지원</td>
<td><code>.module.css</code> 파일이 기본적으로 작동 (Lightning CSS).</td>
</tr>
<tr>
<td><strong>CSS Nesting</strong></td>
<td>지원</td>
<td>Lightning CSS는 현대 CSS 배열을 지원합니다. <a href="https://lightningcss.dev/">↗ modern CSS nesting</a></td>
</tr>
<tr>
<td>@import 문법</td>
<td>지원</td>
<td>여러 CSS 파일을 결합합니다.</td>
</tr>
<tr>
<td><strong>PostCSS</strong></td>
<td>지원</td>
<td>Node.js worker Pool의 자동 처리 PostCSS 구성 파일 (<code>postcss.config.js</code>, <code>.mjs</code>, <code>.cjs</code>, <code>.ts</code>, <code>.mts</code>, <code>.cts</code>). Tailwind, Autoprefixer 등에 유용합니다.</td>
</tr>
<tr>
<td><strong>Sass / SCSS</strong></td>
<td>지원 (Next.js)</td>
<td>Next.js의 경우, Sass는 상자에서 지원됩니다. 사용자 정의 Sass 기능 (<code>sassOptions.functions</code>)는 Turbopack의 Rust 기반 아키텍처가 직접 웹팩의 Node.js 환경과 달리 JavaScript 기능을 실행할 수 없기 때문에 지원되지 않습니다. 이 기능을 필요로 하는 경우에 webpack를 사용하십시오. 앞으로 Turbopack 독립 사용법은 loader config가 필요할 것입니다.</td>
</tr>
<tr>
<td>덜</td>
<td>플러그인을 통해 계획</td>
<td>기본적으로 아직 지원되지 않습니다. 사용자 정의 로더가 안정되면 loader config가 필요할 것입니다.</td>
</tr>
<tr>
<td><strong>Lightning CSS</strong></td>
<td>사용</td>
<td>CSS 변환을 처리합니다. 일부 저사용 CSS 모듈은 (<code>:local/:global</code>과 같은 독립형 의사 클래스) 아직 지원되지 않습니다. 자세한 내용은 아래를 참조하십시오. <a href="#/docs/pages/api-reference/turbopack#unsupported-and-unplanned-features">↗ See below for more details.</a></td>
</tr>
</tbody></table>
<h3 id="assets">Assets</h3>
<table>
<thead>
<tr>
<th>기능</th>
<th>(주)</th>
<th>지원하다</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Static Assets</strong> (images, fonts)</td>
<td>지원</td>
<td><code>import img from './img.png'</code>을 박스에서 가져옵니다. Next.js에서 <code>&lt;Image /&gt;</code> 컴포넌트에 대한 객체를 반환합니다.</td>
</tr>
<tr>
<td><strong>JSON Imports</strong></td>
<td>지원</td>
<td><code>.json</code>의 이름 또는 기본 가져오기가 지원됩니다.</td>
</tr>
</tbody></table>
<h3 id="module-resolution">모듈의 해상도</h3>
<table>
<thead>
<tr>
<th>기능</th>
<th>(주)</th>
<th>지원하다</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Path Aliases</strong></td>
<td>지원</td>
<td><code>tsconfig.json</code>의 <code>paths</code> 및 <code>baseUrl</code>를 읽고, Next.js 동작과 일치합니다.</td>
</tr>
<tr>
<td>수동 Aliases</td>
<td>지원</td>
<td><code>next.config.js</code> (<code>webpack.resolve.alias</code>)에 <code>resolveAlias</code>을 구성합니다. <a href="#/docs/app/api-reference/config/next-config-js/turbopack#resolving-aliases">↗ Configure resolveAlias in next.config.js</a></td>
</tr>
<tr>
<td>사용자 정의 확장</td>
<td>지원</td>
<td><code>resolveExtensions</code>을 <code>next.config.js</code>로 구성합니다. <a href="#/docs/app/api-reference/config/next-config-js/turbopack#resolving-custom-extensions">↗ Configure resolveExtensions in next.config.js</a></td>
</tr>
<tr>
<td><strong>AMD</strong></td>
<td>Partially Supported</td>
<td>기본 변환 작업; 고급 AMD 사용 제한.</td>
</tr>
</tbody></table>
<h3 id="performance-and-fast-refresh">성능과 빠른 새로 고침</h3>
<table>
<thead>
<tr>
<th>기능</th>
<th>(주)</th>
<th>지원하다</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Fast Refresh</strong></td>
<td>지원</td>
<td>JavaScript, TypeScript, CSS를 전체 새로 고침 없이 업데이트합니다.</td>
</tr>
<tr>
<td><strong>Incremental Bundling</strong></td>
<td>지원</td>
<td>Turbopack lazily는 dev 서버에서 요청한 것만, 큰 앱을 가속화합니다.</td>
</tr>
<tr>
<td>FileSystem 캐시</td>
<td>지원</td>
<td>컴파일러가 실행 사이에 디스크에 넣는다. <a href="#/docs/app/api-reference/config/next-config-js/turbopackFileSystemCache">turbopackFileSystemCache</a>을 참조하십시오.</td>
</tr>
</tbody></table>
<h3 id="magic-comments">Magic 댓글</h3>
<p>Turbopack은 <code>import</code> 행동을 제어하기위한 웹팩 호환 마법의 의견을 지원합니다. 이 의견은 동적 <code>import()</code>, <code>require()</code>, <code>require.resolve()</code>, <code>new Worker()</code> 및 <code>new URL()</code> 표현 (정적 <code>import</code> 문이 아닙니다)과 함께 작동합니다.</p>
<table>
<thead>
<tr>
<th>? ? ??? ?? ??? ??? ·</th>
<th>Webpack</th>
<th>Turbopack</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>webpackIgnore: true</code></td>
<td>✓</td>
<td>✓</td>
<td>Skip bundling, 유지 가져오기</td>
</tr>
<tr>
<td><code>turbopackIgnore: true</code></td>
<td>✗</td>
<td>✓</td>
<td>묶어 버리는 (Turbopack-only)</td>
</tr>
<tr>
<td><code>turbopackOptional: true</code></td>
<td>✗</td>
<td>✓</td>
<td>Suppress 오류 해결</td>
</tr>
<tr>
<td><code>webpackOptional: true</code></td>
<td>✗</td>
<td>✗</td>
<td>지원되지 않음</td>
</tr>
</tbody></table>
<p>사용 예제에 대한 Lazy 로딩을 참조하십시오. <a href="#/docs/app/guides/lazy-loading#magic-comments">↗ Lazy Loading</a></p>
<h2 id="importmetaenv">import.meta.env</h2>
<p>Turbopack은 <code>import.meta.env</code>을 통해 내장된 환경 메타데이터를 지원합니다:</p>
<table>
<thead>
<tr>
<th>(주)제이</th>
<th>타입</th>
<th>값</th>
</tr>
</thead>
<tbody><tr>
<td><code>DEV</code></td>
<td><code>boolean</code></td>
<td><code>MODE</code>이 <code>"production"</code>가 아닌지</td>
</tr>
<tr>
<td><code>PROD</code></td>
<td><code>boolean</code></td>
<td><code>MODE</code>이 <code>"production"</code>인지 여부</td>
</tr>
<tr>
<td><code>MODE</code></td>
<td><code>string</code></td>
<td>컴파일타임 <code>NODE_ENV</code>, <code>"development"</code>로 디폴트링</td>
</tr>
<tr>
<td><code>BASE_URL</code></td>
<td><code>string</code></td>
<td>Next.js <code>basePath</code>, 트레일 슬래시 (<code>"/"</code> 기본)</td>
</tr>
<tr>
<td><code>SSR</code></td>
<td><code>boolean</code></td>
<td><code>true</code> 서버 번들 및 <code>false</code> 브라우저 및 클라이언트 번들</td>
</tr>
</tbody></table>
<p>이 값은 statically 분석, 그래서 Turbopack은 접근 가능한 분지를 제거 할 수 있습니다 :</p>
<pre data-lang='ts title="app/example.ts"'><code>if (import.meta.env.DEV) {
  console.log('development mode')
}</code></pre>
<p>전체 객체를 읽거나, 구조화하거나, static 브래킷 액세스를 사용할 수 있습니다.</p>
<pre data-lang='ts title="app/example.ts"'><code>const { MODE, SSR } = import.meta.env
const baseUrl = import.meta.env['BASE_URL']</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>import.meta.env</code>은 Turbopack을 요구합니다. 사용자 정의 <code>VITE_*</code> 변수, Vite 사용자 정의 모드, <code>envPrefix</code> 및 <code>envDir</code>는 지원되지 않습니다. <code>BASE_URL</code>는 Next.js <a href="#/docs/app/api-reference/config/next-config-js/basePath">basePath</a> 구성을 반영하고 Vite의 형식과 일치시키는 스래시를 포함합니다.</p>
</blockquote>
<h2 id="importmetaglob">import.meta.glob</h2>
<p>Turbopack은 <code>import.meta.glob()</code>, glob 패턴을 사용하여 여러 모듈을 가져 오기위한 Vite-compatible API를 지원합니다. 결과는 호출 파일과 관련된 파일 경로에 의해 키워지는 객체입니다.</p>
<pre data-lang="js"><code>const modules = import.meta.glob('./dir/*.js')
// {
//   './dir/foo.js': () =&gt; import('./dir/foo.js'),
//   './dir/bar.js': () =&gt; import('./dir/bar.js'),
// }</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>import.meta.glob</code>은 Turbopack을 요구합니다. 웹팩을 사용할 때 사용할 수 없습니다.</p>
</blockquote>
<h3 id="patterns">패턴</h3>
<p>패턴은 importing 파일 (<code>./</code>, <code>../</code>) 또는 프로젝트 루트 (<code>/</code>)에서 절대와 관계가 있습니다.</p>
<pre data-lang="js"><code>// Relative to the importing file
const siblings = import.meta.glob('./dir/*.js')
const parent = import.meta.glob('../docs/*.js')

// Absolute from the project root
const content = import.meta.glob('/content/*.md')</code></pre>
<p>결과의 키는 패턴을 따르다 : 상대 패턴은 상대 키 (<code>'./dir/foo.js'</code>, <code>'../docs/intro.js'</code>), 프로젝트 루트 - 흡수 패턴 생성 프로젝트 루트 - 흡수 키 (<code>'/content/alpha.md'</code>)를 생산합니다.</p>
<p><code>node_modules</code>은 다른 디렉터리와 일치하므로 <code>import.meta.glob('/**/*.js')</code>와 같은 넓은 패턴은 의존도를 걷고 초를 취할 수 있습니다. 패턴을 좁은, 또는 당신이 부정적인 패턴을 필요로하지 않는 것을 제외. 빌드 출력 디렉터리 (<code>.next</code>)는 결코 궤멸되지 않습니다.</p>
<p>키는 항상 분류, deterministically 및 동일하게 개발 및 생산. 정렬은 키의 바이트 방향 비교이므로 자연 또는 디스플레이 순서가 아닙니다. '2.js', 이전의 위례 이전 <code>_</code> 더 낮은 케이스 전에 <code>'10-ten.js'</code>의 종류가 있으며 하위 디렉터리의 파일이 그룹화보다 오히려 siblings로 나뉩니다. 다중 패턴은 단일 분류 된 객체로 결합되어 패턴 순서에 혼동되지 않습니다.</p>
<h3 id="lazy-loading-default">Lazy 로딩 (기본값)</h3>
<p>기본적으로 각 값은 result object의 값은 thunk — 모듈의 <code>Promise</code>을 반환하는 함가져오기니다. 이로 인해 지연 로딩이 가능합니다.</p>
<pre data-lang="js"><code>const modules = import.meta.glob('./dir/*.js')

for (const path in modules) {
  const module = await modules[path]()
  console.log(path, module)
}</code></pre>
<h3 id="eager-loading">Eager 로딩</h3>
<p><code>{ eager: true }</code>을 통과하여 모든 매칭 모듈을 전면에 가져갑니다. 각 값은 thunk 대신 모듈 객체입니다.</p>
<pre data-lang="js"><code>const modules = import.meta.glob('./dir/*.js', { eager: true })

for (const path in modules) {
  console.log(path, modules[path].default)
}</code></pre>
<h3 id="named-imports">Named imports</h3>
<p>각 일치 단위에서 특정한 이름 내보내기을 선정하는 <code>import</code> 선택권을 사용하십시오. 이 것은 게으른과 eager 형태 둘 다에서 작동합니다:</p>
<pre data-lang="js"><code>// Lazy: each value is () =&gt; Promise&lt;exportValue&gt;
const defaults = import.meta.glob('./dir/*.js', { import: 'default' })

// Eager: each value is the export value directly
const setups = import.meta.glob('./dir/*.js', { import: 'setup', eager: true })</code></pre>
<h3 id="query-strings">Query 문자열</h3>
<p><code>query</code> 옵션을 사용하여 <code>query</code> 문자열을 모든 가져 오기 요청에 추가하십시오.</p>
<pre data-lang="js"><code>const rawFiles = import.meta.glob('./dir/*.txt', { query: '?raw' })</code></pre>
<p><code>query</code> 옵션은 객체를 수용합니다. 키와 값은 URL 인코딩이며 <code>query</code> 문자열에 결합됩니다.</p>
<pre data-lang="js"><code>const modules = import.meta.glob('./*.ts', {
  query: { bar: 'foo', raw: true },
})
// equivalent to: { query: '?bar=foo&amp;raw=true' }</code></pre>
<p>쿼리는 모듈 규칙에 통과, 그것은 자신의 의미가 없습니다. Vite와 달리, Turbopack은 <code>?raw</code> 또는 <code>?url</code> 핸들링이 없습니다, 그래서 그 파일을로드하는 방법을 결정하는 규칙과 쿼리 일치: <a href="#/docs/app/api-reference/config/next-config-js/turbopack#module-types">↗ rule</a></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      // \`import.meta.glob('./dir/*.txt', { query: '?raw' })\` returns the file contents as strings
      '*.txt': { condition: { query: '?raw' }, type: 'text' },
    },
  },
}

export default nextConfig</code></pre>
<h3 id="multiple-patterns-and-negation">여러 패턴과 양도</h3>
<p>glob 패턴의 배열을 첫번째 인수로 전달합니다. <code>!</code>과 패턴을 접목하여 일치 파일을 제외합니다.</p>
<pre data-lang="js"><code>// Combine multiple directories
const modules = import.meta.glob(['./dir/*.js', './other/*.js'])

// Exclude specific files
const withoutTests = import.meta.glob(['./src/**/*.js', '!**/*.test.js'])</code></pre>
<h3 id="base-path">기본 경로</h3>
<p>다른 디렉터리에 대한 패턴을 해결하기 위해 <code>base</code> 옵션을 사용합니다. 결과의 키는 <code>base</code>과 동일하게 가져 오기 파일에 :</p>
<pre data-lang="js"><code>const modules = import.meta.glob('**/*.md', { base: '../../content' })
// {
//   './alpha.md': () =&gt; import('../../content/alpha.md'),
//   './nested/deep.md': () =&gt; import('../../content/nested/deep.md'),
// }</code></pre>
<h3 id="typescript">TypeScript</h3>
<p><code>import.meta.glob</code>에 대한 typeScript 타입은 Next.js에 포함되어 있습니다. <code>"moduleResolution": "bundler"</code>(또는 <code>"node16"</code>/ <code>"nodenext"</code>)가 새로운 Next.js 프로젝트에 대한 기본 인 <code>tsconfig.json</code>에서 설정할 때 자동으로 사용할 수 있습니다.</p>
<p>반환 유형은 <code>eager</code> 옵션에 따라 다릅니다.</p>
<pre data-lang="ts"><code>// Lazy (default) — Record&lt;string, () =&gt; Promise&lt;unknown&gt;&gt;
const lazy = import.meta.glob('./dir/*.ts')

// Eager — Record&lt;string, unknown&gt;
const eager = import.meta.glob('./dir/*.ts', { eager: true })</code></pre>
<p>모듈 유형을 통과하여 일치된 파일 내보내기을 설명하십시오:</p>
<pre data-lang="ts"><code>interface Mod {
  name: string
  default: () =&gt; string
}

// Record&lt;string, () =&gt; Promise&lt;Mod&gt;&gt;
const lazy = import.meta.glob&lt;Mod&gt;('./dir/*.ts')

// Record&lt;string, Mod&gt;
const eager = import.meta.glob&lt;Mod&gt;('./dir/*.ts', { eager: true })</code></pre>
<h3 id="options-reference">옵션 참조</h3>
<table>
<thead>
<tr>
<th>옵션</th>
<th>타입</th>
<th>기본값</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>eager</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>반환 thunks 대신에 모듈을 동시적으로 가져 오기.</td>
</tr>
<tr>
<td><code>import</code></td>
<td><code>string</code></td>
<td><code>undefined</code></td>
<td>각 일치 단위 (예를들면 <code>'default'</code>)에서 선정하는 내보내기.</td>
</tr>
<tr>
<td><code>query</code></td>
<td><code>string | Record&lt;string, string | boolean&gt;</code></td>
<td><code>undefined</code></td>
<td>Query string (또는 객체) 를 각 가져 오기에 추가합니다.</td>
</tr>
<tr>
<td><code>base</code></td>
<td><code>string</code></td>
<td><code>undefined</code></td>
<td>디렉터리 패턴은 가져오기 파일과 관련하여 해결됩니다. 결과 키는 그것에 관계가됩니다.</td>
</tr>
<tr>
<td><code>caseSensitive</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>일치 glob 패턴 케이스 민감. <code>false</code>로 설정하여 ASCII 케이스를 무시합니다.</td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Note:</strong></p>
<p><code>as</code> 옵션(Vite 5)에서 동작하지 않습니다. <code>query</code>를 사용하여 일치 규칙을 대신 사용하여 <code>as</code>은 쿼리 문자열에 표시되어 있습니다. 레거시 <code>import.meta.globEager()</code> API는 지원되지 않습니다. 대신 <code>import.meta.glob('...', { eager: true })</code>를 사용하십시오. <a href="#/docs/pages/api-reference/turbopack#query-strings">↗ Query 문자열</a></p>
</blockquote>
<h2 id="known-gaps-with-webpack">웹팩과 알록한 격차</h2>
<p>웹팩과 Turbopack 사이의 비대칭 동작 차이는 애플리케이션을 마이그레이션할 때 중요한 점입니다. 일반적으로 새로운 애플리케이션에 대한 우려가 적습니다.</p>
<h3 id="filesystem-root">Filesystem 루트</h3>
<p>Turbopack은 모듈을 해결하기 위해 루트 디렉터리를 사용합니다. 프로젝트 루트의 외부 파일은 해결되지 않습니다.</p>
<p>예를 들어, 프로젝트 루트 (<code>npm link</code>, <code>yarn link</code>, <code>pnpm link</code> 등) 이외의 연결 의존성은 기본적으로 해결되지 않습니다. symlinked Dependencies에 대한 <a href="#/docs/app/api-reference/config/next-config-js/turbopack#additional-roots-experimental">experimental.turbopackAdditionalRoots</a> 구성.</p>
<p><a href="#/docs/app/api-reference/config/next-config-js/turbopack#root-directory">turbopack.root</a>을 사용하여 직접 감지 된 루트 이외의 파일을 가져올 때 symlinks를 통해 도달하지.</p>
<h3 id="css-module-ordering">CSS 모듈 주문</h3>
<p>Turbopack은 다른 명령이 아닌 <a href="#/docs/app/getting-started/css#css-modules">CSS 모듈</a>을 주문하기 위해 JS 가져오기 순서를 따를 것입니다. 예를 들어:</p>
<pre data-lang='jsx title="components/BlogPost.jsx"'><code>import utilStyles from './utils.module.css'
import buttonStyles from './button.module.css'
export default function BlogPost() {
  return (
    &lt;div className={utilStyles.container}&gt;
      &lt;button className={buttonStyles.primary}&gt;Click me&lt;/button&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>이 예에서 Turbopack은 <code>utils.module.css</code>이 생성 된 CSS 펑크에서 <code>button.module.css</code> 이전에 나타나게 될 것이며, 가져오기 주문을 따르는 것</p>
<p>Webpack은 일반적으로이뿐만 아니라 JS 파일이 부작용이없는 경우 예를 들어 JS 인페드로 주문하는 것을 무시하는 경우가있다.</p>
<p>이 Turbopack을 채택할 때 하위 렌더링 변경으로 이어질 수 있습니다. 애플리케이션이 임의 주문에 의존하기 때문입니다. 일반적으로 솔루션은 쉽게, 예를 들어, 주문에 <code>button.module.css</code> <code>@import utils.module.css</code>가 있고, 충돌 규칙을 식별하고 동일한 특성을 대상하지 않는 변경합니다.</p>
<h3 id="sass-node_modules-imports">Sass node_modules imports</h3>
<p>Turbopack은 <code>node_modules</code> Sass 파일을 상자에 가져와 지원한다. Webpack은 Turbopack에서 지원되지 않는이 용액 <code>~</code> 구문을 지원합니다.</p>
<p>From:</p>
<pre data-lang='scss title="styles/globals.scss"'><code>@import '~bootstrap/dist/css/bootstrap.min.css';</code></pre>
<p>To:</p>
<pre data-lang='scss title="styles/globals.scss"'><code>@import 'bootstrap/dist/css/bootstrap.min.css';</code></pre>
<p>가져올을 업데이트 할 수없는 경우 <code>turbopack.resolveAlias</code> 구성을 추가 할 수 있습니다. <code>~</code> 구문을 실제 경로로 맵 할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  turbopack: {
    resolveAlias: {
      '~*': '*',
    },
  },
}</code></pre>
<h3 id="css--sass--scss-decimal-precision">CSS / Sass / SCSS 소수 정밀도</h3>
<p>Turbopack은 CSS를 컴파일하기 위해 <a href="https://lightningcss.dev/">Lightning CSS</a>를 사용합니다. Lightning CSS는 숫자 CSS 값의 5 자리 정밀도를 사용하며, 웹팩은 10 자리수를 사용합니다. 이 일반 CSS와 Sass/SCSS 출력에 적용 됩니다. 예를 들어, <code>25/17</code>에 대한 평가 값은 다음과 같습니다.</p>
<ul>
<li>웹팩: <code>line-height: 1.4705882353</code> (10자리)</li>
<li>터보팩: <code>line-height: 1.47059</code> (5 자리)</li>
</ul>
<p>이 웹팩에서 터보팩으로 마이그레이션할 때, 특히 <code>line-height</code>, <code>letter-spacing</code>, 또는 높은 정밀도가 있는 다른 계산 값과 같은 속성에 대해 다소 렌더링 차이를 할 수 있습니다.</p>
<h3 id="webpack-plugins">Webpack 플러그인</h3>
<p>Turbopack은 webpack 플러그인을 지원하지 않습니다. 이 웹팩 플러그인 시스템에 의존하는 타사 도구에 영향을 미치는 영향. 웹팩 로더를 지원한다. 웹팩 플러그인에 따라 Turbopack 호환 대안을 찾을 필요가 있거나 웹팩을 사용하려면 해당 기능을 사용할 수 있습니다. <a href="#/docs/app/api-reference/config/next-config-js/turbopack#configuring-webpack-loaders">↗ webpack loaders</a></p>
<h2 id="unsupported-and-unplanned-features">지원되지 않은 기능과 계획되지 않은 기능</h2>
<p>일부 기능은 아직 구현되지 않았거나 계획되지 않습니다.</p>
<ul>
<li>레거시 CSS 모듈의 특징<ul>
<li>독립 <code>:local</code> 및 <code>:global</code>의 가짜 종류 (기능 변형 <code>:global(...)</code>만 지원됩니다).</li>
<li><code>@value</code> 규칙 (SS 변수에 의해 초래).</li>
<li><code>:import</code> 및 <code>:export</code> ICSS 규칙.</li>
<li><code>.module.css</code>에서 <code>.css</code> 파일을 구성합니다. webpack에서 <code>.css</code> 파일을 CSS 모듈로 취급할 것이며, <code>.css</code> 파일을 항상 글로벌화할 것입니다. CSS 모듈에서 구성을 사용하려면 <code>.css</code> 파일을 <code>.module.css</code> 파일로 변경해야 합니다.</li>
<li><code>@import</code> CSS 모듈에서 <code>.css</code>를 CSS 모듈로 가져 오기. webpack에서 <code>.css</code> 파일을 CSS 모듈로 취급할 수 있으며, Turbopack을 통해 <code>.css</code> 파일을 항상 글로벌화할 수 있습니다. CSS 모듈에서 <code>@import</code>을 사용하려는 경우 <code>.css</code> 파일을 <code>.module.css</code> 파일로 변경해야 합니다.</li>
</ul>
</li>
<li><code>sassOptions.functions</code> Custom Sass 함수는 <code>sassOptions.functions</code>에서 정의되어 있지 않습니다. 이 기능은 컴파일 중에 Sass 코드에서 호출 할 수 있는 JavaScript 기능을 정의 할 수 있습니다. Turbopack의 Rust 기반 아키텍처는 JavaScript에서 완전히 실행되는 웹팩의 Node.js 기반 sass-loader와 달리 <code>sassOptions.functions</code>을 통해 직접 JavaScript 기능을 실행할 수 없습니다. 사용자 정의 Sass 기능을 사용하는 경우 Turbopack 대신 웹팩을 사용할 필요가 있습니다.</li>
<li><code>next.config.js</code> Turbopack의 <code>webpack()</code> 구성은 웹팩을 대체하므로 <code>webpack()</code> 구성은 인식되지 않습니다. <code>turbopack</code> 구성을 대신 사용하십시오. <a href="#/docs/app/api-reference/config/next-config-js/turbopack">↗ turbopack config</a></li>
<li>원사 PnP Next.js에서 Turbopack 지원을 계획하지 않습니다.</li>
<li><code>experimental.urlImports</code> Turbopack에 대한 계획이 없습니다.</li>
<li><code>experimental.esmExternals</code> 계획되지 않음. Turbopack은 Next.js에서 레거시 <code>esmExternals</code> 구성을 지원하지 않습니다.</li>
<li>some Next.js 실험 플래그<ul>
<li><code>experimental.nextScriptWorkers</code></li>
<li><code>experimental.fallbackNodePolyfills</code> 앞으로도 이러한 것을 구현할 계획입니다.</li>
</ul>
</li>
</ul>
<p>각 기능 플래그와 그 상태의 전체적인 고장을 위해 Turbopack API 참조를 참조하십시오. <a href="#/docs/app/api-reference/config/next-config-js/turbopack">↗ Turbopack API Reference</a></p>
<h2 id="configuration">설정</h2>
<p>Turbopack은 <code>next.config.js</code> (또는 <code>next.config.ts</code>)를 통해 <code>turbopack</code> 키로 구성할 수 있습니다. 구성 옵션은 다음과 같습니다.</p>
<ul>
<li><code>rules</code> 파일 변환에 대한 추가 웹팩 로더 정의. <a href="#/docs/app/api-reference/config/next-config-js/turbopack#configuring-webpack-loaders">↗ webpack loaders</a></li>
<li><code>resolveAlias</code> 수동 별명으로 만들기 (webpack에서 <code>resolve.alias</code>와 동일).</li>
<li><code>resolveExtensions</code> 변경 또는 모듈 해상도의 파일 확장.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/turbopackIgnoreIssue">ignoreIssue</a> Suppress 특정 Turbopack 오류 및 경고에서 CLI 출력 및 오류 오버레이.</li>
</ul>
<p>또한 <code>experimental</code> 옵션은 <code>next.config.js</code>의 <code>experimental</code> 아래에서 사용할 수 있습니다.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>설명</th>
<th>기본 (dev)</th>
<th>기본 (build)</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/api-reference/config/next-config-js/turbopackFileSystemCache"><code>turbopackFileSystemCacheForDev</code></a></td>
<td>dev 서버의 파일시스템 캐시를 활성화합니다.</td>
<td><code>true</code></td>
<td>N/A</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/config/next-config-js/turbopackFileSystemCache"><code>turbopackFileSystemCacheForBuild</code></a></td>
<td>빌드에 대한 파일 시스템 캐시를 활성화합니다.</td>
<td>N/A</td>
<td><code>true</code>&lt;sup&gt;1&lt;/sup&gt;</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/config/next-config-js/turbopackGc"><code>turbopackGc</code></a></td>
<td>메모리와 지속적 캐시에서 실행할 수 없는 작업을 제거하십시오.</td>
<td><code>true</code></td>
<td><code>true</code></td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/config/next-config-js/turbopackLazyDynamicImports"><code>turbopackLazyDynamicImports</code></a></td>
<td>브라우저가 먼저 요청할 때 클라이언트 측 동적 가져오기 대상을 컴파일합니다.</td>
<td><code>false</code></td>
<td>N/A</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/config/next-config-js/turbopackLazyDynamicImportsSSR"><code>turbopackLazyDynamicImportsSSR</code></a></td>
<td>서버가 먼저 도달하면 동적 가져오기 대상을 컴파일합니다.</td>
<td><code>false</code></td>
<td>N/A</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/config/next-config-js/turbopackPluginRuntimeStrategy"><code>turbopackPluginRuntimeStrategy</code></a></td>
<td>Node.js 평가가 아이 프로세스나 작업자 스레드에서 실행되는지 여부를 선택하십시오.</td>
<td><code>'childProcesses'</code></td>
<td><code>'childProcesses'</code></td>
</tr>
<tr>
<td><code>turbopackMinify</code></td>
<td>축소 가능. boolean, 또는 <code>{ server, client, edge }</code>을 사용하여 각 환경을 별도로 구성합니다.</td>
<td><code>false</code></td>
<td><code>true</code></td>
</tr>
<tr>
<td><code>turbopackSourceMaps</code></td>
<td>소스 맵을 활성화합니다.</td>
<td><code>true</code></td>
<td><code>productionBrowserSourceMaps</code></td>
</tr>
<tr>
<td><code>turbopackInputSourceMaps</code></td>
<td>입력 파일에서 소스 맵의 추출 가능.</td>
<td><code>true</code></td>
<td><code>true</code></td>
</tr>
<tr>
<td><code>turbopackModuleFragments</code></td>
<td>현재 활성 개발. 이 분할 모듈은 조각과 펑크는 모듈의 사용 된 조각을 가져올 수 있습니다.</td>
<td><code>false</code></td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>turbopackRemoveUnusedImports</code></td>
<td>사용하지 않는 가져오기을 제거 할 수 있습니다. <code>turbopackRemoveUnusedExports</code>을 요구합니다.</td>
<td><code>false</code></td>
<td><code>true</code></td>
</tr>
<tr>
<td><code>turbopackRemoveUnusedExports</code></td>
<td>사용하지 않는 내보내기을 제거하는 데 도움이됩니다.</td>
<td><code>false</code></td>
<td><code>true</code></td>
</tr>
<tr>
<td><code>turbopackMangleExportNames</code></td>
<td>내보내기 이름 모듈을 다른 각에 노출, 번들 크기를 감소시키기 위해. 내보내기 이름은 관찰 될 수있는 모듈 (이름 공간 객체, 동적 <code>import()</code>, CommonJS <code>require()</code>) 원래 이름을 유지.</td>
<td><code>false</code></td>
<td><code>true</code></td>
</tr>
<tr>
<td><code>turbopackMangleViaMaterializedNamespaceObject</code></td>
<td>지정된 네임스페이스 정면을 통해 내보내기망을 허용한다. <code>turbopackMangleExportNames</code>가 명시적으로 <code>true</code>일 때 <code>true</code>에 기본값을 갖는다.</td>
<td><code>false</code></td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>turbopackInferModuleSideEffects</code></td>
<td>더 나은 나무 쉐이킹을위한 infer side-effect-free 모듈에 로컬 분석이 가능합니다.</td>
<td><code>true</code></td>
<td><code>true</code></td>
</tr>
<tr>
<td><code>turbopackScopeHoisting</code></td>
<td>를 활성화하는 범위. 항상 dev 모드에서 비활성화.</td>
<td><code>false</code></td>
<td><code>true</code></td>
</tr>
<tr>
<td><code>turbopackSharedRuntime</code></td>
<td>단일 <code>runtime.js</code> 자산의 경로에서 브라우저 실행 시간을 공유합니다. 만 생산 빌드에 적용됩니다.</td>
<td>N/A</td>
<td><code>true</code></td>
</tr>
<tr>
<td><code>turbopackClientSideNestedAsyncChunking</code></td>
<td>클라이언트 측 자산을 위한 chunking를 동기화할 수 있습니다.</td>
<td><code>false</code></td>
<td><code>true</code></td>
</tr>
<tr>
<td><code>turbopackServerSideNestedAsyncChunking</code></td>
<td>서버 측 자산에 대한 chunking을 동기화 할 수 있습니다.</td>
<td><code>false</code></td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>turbopackImportTypeBytes</code></td>
<td>ESM 가져오기에 대한 <code>with {type: "bytes"}</code> 지원</td>
<td><code>false</code></td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>turbopackUseBuiltinBabel</code></td>
<td>Babel config 파일이 존재할 때 자동 Babel 로더 구성을 활성화할 수 있습니다.</td>
<td><code>true</code></td>
<td><code>true</code></td>
</tr>
<tr>
<td><code>turbopackUseBuiltinSass</code></td>
<td>자동적인 Sass 장전기 윤곽을 가능하게 합니다.</td>
<td><code>true</code></td>
<td><code>true</code></td>
</tr>
<tr>
<td><code>turbopackModuleIds</code></td>
<td>모듈 ID 전략: <code>'named'</code> 또는 <code>'deterministic'</code>.</td>
<td><code>'named'</code></td>
<td><code>'deterministic'</code></td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/config/next-config-js/turbopackLocalPostcssConfig"><code>turbopackLocalPostcssConfig</code></a></td>
<td>CSS 파일 디렉터리에서 <code>postcss.config.js</code>을 먼저 해결하고 프로젝트 루트를 시작합니다.</td>
<td><code>false</code></td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>turbopackWorkerAssetPrefix</code></td>
<td>Web Worker URL(entrypoint + Module chunks), overriding <code>assetPrefix</code>. Mirrors webpack's <code>output.workerPublicPath</code>.를 위한 사용자 정의 자산 접두사.</td>
<td><code>undefined</code></td>
<td><code>undefined</code></td>
</tr>
</tbody></table>
<p>표 노트</p>
<ol>
<li>기본적으로 활성화. 빌드 환경이 빌드 사이에 <code>.next/cache</code> 디렉터리를 보존하지 않을 때 <code>false</code>에 옵션을 설정한다.</li>
</ol>
<p>예를 들어, 별명으로 구성 및 <code>turbopack</code> 키의 사용자 정의 파일 확장 :</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  turbopack: {
    resolveAlias: {
      underscore: 'lodash',
    },
    resolveExtensions: [
      '.mdx',
      '.tsx',
      '.ts',
      '.jsx',
      '.js',
      '.mjs',
      '.node',
      '.json',
    ],
  },
}</code></pre>
<p>더 심층적인 구성 예제를 위해 Turbopack config 문서를 참조하십시오. <a href="#/docs/app/api-reference/config/next-config-js/turbopack">↗ Turbopack config documentation</a></p>
<h2 id="generating-trace-files-for-performance-debugging">성능 디버깅에 대한 추적 파일 생성</h2>
<p>성능이나 메모리 문제 발생하면 Next.js 팀이 진단하는 데 도움이되고 싶다면 <code>--internal-trace</code> 플래그를 dev 명령에 추가하여 추적 파일을 생성할 수 있습니다.</p>
<pre data-lang="bash"><code>next dev --internal-trace</code></pre>
<p>이 <code>.next-profiles/trace-turbopack.bin</code> 파일을 생성합니다. <a href="https://github.com/vercel/next.js">Next.js repo</a>에서 GitHub 문제점을 생성하면 파일을 포함해 조사를 돕습니다.</p>
<h2 id="summary">Summary</h2>
<p>Turbopack은 로컬 개발 및 대형 응용 분야에 대한 빠른 구축하도록 설계된 Rust 기반 인스크램블 번들러입니다. 그것은 차세대 CSS, React 및 TypeScript 지원을 제공하는 Next.js로 통합되어 있습니다.</p>
<h2 id="version-changes">버전 변경</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.4.0</code></td>
<td>기본 옵션으로 <code>import.meta.glob</code> 키는 importing 파일 대신 <a href="#/docs/pages/api-reference/turbopack#base-path">base</a>(<code>'./alpha.md'</code>)와 상대합니다. (<code>'../../content/alpha.md'</code>).</td>
</tr>
<tr>
<td><code>v16.0.0</code></td>
<td><code>build</code> 용 Turbopack 지원은 안정적이고 Turbopack은 Next.js의 기본 번들러가됩니다. 구성 파일이 발견되면 Babel의 자동 지원.</td>
</tr>
<tr>
<td><code>v15.5.0</code></td>
<td><code>build</code> 베타용 Turbopack 지원</td>
</tr>
<tr>
<td><code>v15.3.0</code></td>
<td><code>build</code> 실험 지원</td>
</tr>
<tr>
<td><code>v15.0.0</code></td>
<td><code>dev</code> 안정을위한 터보팩</td>
</tr>
</tbody></table>
`,
  en: `<p>Turbopack is an <strong>incremental bundler</strong> optimized for JavaScript and TypeScript, written in Rust, and built into <strong>Next.js</strong>. You can use Turbopack with both the Pages and App Router for a <strong>much faster</strong> local development experience.</p>
<h2 id="why-turbopack">Why Turbopack?</h2>
<p>We built Turbopack to push the performance of Next.js, including:</p>
<ul>
<li><strong>Unified Graph:</strong> Next.js supports multiple output environments (e.g., client and server). Managing multiple compilers and stitching bundles together can be tedious. Turbopack uses a <strong>single, unified graph</strong> for all environments.</li>
<li><strong>Bundling vs Native ESM:</strong> Some tools skip bundling in development and rely on the browser's native ESM. This works well for small apps but can slow down large apps due to excessive network requests. Turbopack <strong>bundles</strong> in dev, but in an optimized way to keep large apps fast.</li>
<li><strong>Incremental Computation:</strong> Turbopack parallelizes work across cores and <strong>caches</strong> results down to the function level. Once a piece of work is done, Turbopack won’t repeat it. Results persist to disk between runs.</li>
<li><strong>Lazy Bundling:</strong> Turbopack only bundles what is actually requested by the dev server. This lazy approach can reduce initial compile times and memory usage.</li>
</ul>
<h2 id="supported-platforms">Supported platforms</h2>
<p>Turbopack requires platform-specific native bindings. The following platforms are currently supported:</p>
<table>
<thead>
<tr>
<th>Platform</th>
<th>Architecture</th>
</tr>
</thead>
<tbody><tr>
<td>macOS (Darwin)</td>
<td>x64, ARM64</td>
</tr>
<tr>
<td>Windows</td>
<td>x64, ARM64</td>
</tr>
<tr>
<td>Linux (glibc)</td>
<td>x64, ARM64</td>
</tr>
<tr>
<td>Linux (musl)</td>
<td>x64, ARM64</td>
</tr>
</tbody></table>
<p>On platforms without native bindings (e.g. FreeBSD, OpenBSD), Next.js falls back to WebAssembly (WASM) bindings. WASM bindings support core SWC features like compilation and minification, but <strong>do not support Turbopack</strong>. On these platforms, use the <code>--webpack</code> flag:</p>
<pre data-lang="bash"><code>next dev --webpack
next build --webpack</code></pre>
<h2 id="getting-started">Getting started</h2>
<p>Turbopack is now the <strong>default bundler</strong> in Next.js. No configuration is needed to use Turbopack:</p>
<pre data-lang='json highlight={3} title="package.json"'><code>{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  }
}</code></pre>
<h3 id="using-webpack-instead">Using Webpack instead</h3>
<p>If you need to use Webpack instead of Turbopack, you can opt-in with the <code>--webpack</code> flag:</p>
<pre data-lang='json title="package.json"'><code>{
  "scripts": {
    "dev": "next dev --webpack",
    "build": "next build --webpack",
    "start": "next start"
  }
}</code></pre>
<h2 id="supported-features">Supported features</h2>
<p>Turbopack in Next.js has <strong>zero-configuration</strong> for the common use cases. Below is a summary of what is supported out of the box, plus some references to how you can configure Turbopack further when needed.</p>
<h3 id="language-features">Language features</h3>
<table>
<thead>
<tr>
<th>Feature</th>
<th>Status</th>
<th>Notes</th>
</tr>
</thead>
<tbody><tr>
<td><strong>JavaScript &amp; TypeScript</strong></td>
<td><strong>Supported</strong></td>
<td>Uses SWC under the hood. Type-checking is not done by Turbopack (run <code>tsc --watch</code> or rely on your IDE for type checks).</td>
</tr>
<tr>
<td><strong>ECMAScript (ESNext)</strong></td>
<td><strong>Supported</strong></td>
<td>Turbopack supports the latest ECMAScript features, matching SWC’s coverage.</td>
</tr>
<tr>
<td><strong>CommonJS</strong></td>
<td><strong>Supported</strong></td>
<td><code>require()</code> syntax is handled out of the box.</td>
</tr>
<tr>
<td><strong>ESM</strong></td>
<td><strong>Supported</strong></td>
<td>Static and dynamic <code>import</code> are fully supported.</td>
</tr>
<tr>
<td><strong>Babel</strong></td>
<td><strong>Supported</strong></td>
<td>Starting in Next.js 16, Turbopack uses Babel automatically if it detects <a href="https://babeljs.io/docs/config-files">a configuration file</a>. Unlike in webpack, SWC is always used for Next.js's internal transforms and downleveling to older ECMAScript revisions. Next.js with webpack disables SWC if a Babel configuration file is present. Files in <code>node_modules</code> are excluded, unless you <a href="#/docs/app/api-reference/config/next-config-js/turbopack#configuring-webpack-loaders">manually configure <code>babel-loader</code></a>.</td>
</tr>
</tbody></table>
<h3 id="framework-and-react-features">Framework and React features</h3>
<table>
<thead>
<tr>
<th>Feature</th>
<th>Status</th>
<th>Notes</th>
</tr>
</thead>
<tbody><tr>
<td><strong>JSX / TSX</strong></td>
<td><strong>Supported</strong></td>
<td>SWC handles JSX/TSX compilation.</td>
</tr>
<tr>
<td><strong>Fast Refresh</strong></td>
<td><strong>Supported</strong></td>
<td>No configuration needed.</td>
</tr>
<tr>
<td><strong>React Server Components (RSC)</strong></td>
<td><strong>Supported</strong></td>
<td>For the Next.js App Router. Turbopack ensures correct server/client bundling.</td>
</tr>
<tr>
<td><strong>Root layout creation</strong></td>
<td>Unsupported</td>
<td>Automatic creation of a root layout in App Router is not supported. Turbopack will instruct you to create it manually.</td>
</tr>
</tbody></table>
<h3 id="css-and-styling">CSS and styling</h3>
<table>
<thead>
<tr>
<th>Feature</th>
<th>Status</th>
<th>Notes</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Global CSS</strong></td>
<td><strong>Supported</strong></td>
<td>Import <code>.css</code> files directly in your application.</td>
</tr>
<tr>
<td><strong>CSS Modules</strong></td>
<td><strong>Supported</strong></td>
<td><code>.module.css</code> files work natively (Lightning CSS).</td>
</tr>
<tr>
<td><strong>CSS Nesting</strong></td>
<td><strong>Supported</strong></td>
<td>Lightning CSS supports <a href="https://lightningcss.dev/">modern CSS nesting</a>.</td>
</tr>
<tr>
<td><strong>@import syntax</strong></td>
<td><strong>Supported</strong></td>
<td>Combine multiple CSS files.</td>
</tr>
<tr>
<td><strong>PostCSS</strong></td>
<td><strong>Supported</strong></td>
<td>Automatically processes PostCSS config files (<code>postcss.config.js</code>, <code>.mjs</code>, <code>.cjs</code>, <code>.ts</code>, <code>.mts</code>, <code>.cts</code>) in a Node.js worker pool. Useful for Tailwind, Autoprefixer, etc.</td>
</tr>
<tr>
<td><strong>Sass / SCSS</strong></td>
<td><strong>Supported</strong> (Next.js)</td>
<td>For Next.js, Sass is supported out of the box. Custom Sass functions (<code>sassOptions.functions</code>) are not supported because Turbopack's Rust-based architecture cannot directly execute JavaScript functions, unlike webpack's Node.js environment. Use webpack if you need this feature. In the future, Turbopack standalone usage will likely require a loader config.</td>
</tr>
<tr>
<td><strong>Less</strong></td>
<td>Planned via plugins</td>
<td>Not yet supported by default. Will likely require a loader config once custom loaders are stable.</td>
</tr>
<tr>
<td><strong>Lightning CSS</strong></td>
<td><strong>In Use</strong></td>
<td>Handles CSS transformations. Some low-usage CSS Modules features (like <code>:local/:global</code> as standalone pseudo-classes) are not yet supported. <a href="#/docs/pages/api-reference/turbopack#unsupported-and-unplanned-features">See below for more details.</a></td>
</tr>
</tbody></table>
<h3 id="assets">Assets</h3>
<table>
<thead>
<tr>
<th>Feature</th>
<th>Status</th>
<th>Notes</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Static Assets</strong> (images, fonts)</td>
<td><strong>Supported</strong></td>
<td>Importing <code>import img from './img.png'</code> works out of the box. In Next.js, returns an object for the <code>&lt;Image /&gt;</code> component.</td>
</tr>
<tr>
<td><strong>JSON Imports</strong></td>
<td><strong>Supported</strong></td>
<td>Named or default imports from <code>.json</code> are supported.</td>
</tr>
</tbody></table>
<h3 id="module-resolution">Module resolution</h3>
<table>
<thead>
<tr>
<th>Feature</th>
<th>Status</th>
<th>Notes</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Path Aliases</strong></td>
<td><strong>Supported</strong></td>
<td>Reads <code>tsconfig.json</code>'s <code>paths</code> and <code>baseUrl</code>, matching Next.js behavior.</td>
</tr>
<tr>
<td><strong>Manual Aliases</strong></td>
<td><strong>Supported</strong></td>
<td><a href="#/docs/app/api-reference/config/next-config-js/turbopack#resolving-aliases">Configure <code>resolveAlias</code> in <code>next.config.js</code></a> (similar to <code>webpack.resolve.alias</code>).</td>
</tr>
<tr>
<td><strong>Custom Extensions</strong></td>
<td><strong>Supported</strong></td>
<td><a href="#/docs/app/api-reference/config/next-config-js/turbopack#resolving-custom-extensions">Configure <code>resolveExtensions</code> in <code>next.config.js</code></a>.</td>
</tr>
<tr>
<td><strong>AMD</strong></td>
<td>Partially Supported</td>
<td>Basic transforms work; advanced AMD usage is limited.</td>
</tr>
</tbody></table>
<h3 id="performance-and-fast-refresh">Performance and Fast Refresh</h3>
<table>
<thead>
<tr>
<th>Feature</th>
<th>Status</th>
<th>Notes</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Fast Refresh</strong></td>
<td><strong>Supported</strong></td>
<td>Updates JavaScript, TypeScript, and CSS without a full refresh.</td>
</tr>
<tr>
<td><strong>Incremental Bundling</strong></td>
<td><strong>Supported</strong></td>
<td>Turbopack lazily builds only what's requested by the dev server, speeding up large apps.</td>
</tr>
<tr>
<td><strong>FileSystem Cache</strong></td>
<td><strong>Supported</strong></td>
<td>Persists compiler artifacts to disk between runs. See <a href="#/docs/app/api-reference/config/next-config-js/turbopackFileSystemCache"><code>turbopackFileSystemCache</code></a>.</td>
</tr>
</tbody></table>
<h3 id="magic-comments">Magic Comments</h3>
<p>Turbopack supports webpack-compatible magic comments for controlling import behavior. These comments work with dynamic <code>import()</code>, <code>require()</code>, <code>require.resolve()</code>, <code>new Worker()</code>, and <code>new URL()</code> expressions (not static <code>import</code> statements).</p>
<table>
<thead>
<tr>
<th>Comment</th>
<th>Webpack</th>
<th>Turbopack</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>webpackIgnore: true</code></td>
<td>✓</td>
<td>✓</td>
<td>Skip bundling, preserve import</td>
</tr>
<tr>
<td><code>turbopackIgnore: true</code></td>
<td>✗</td>
<td>✓</td>
<td>Skip bundling (Turbopack-only)</td>
</tr>
<tr>
<td><code>turbopackOptional: true</code></td>
<td>✗</td>
<td>✓</td>
<td>Suppress resolve errors</td>
</tr>
<tr>
<td><code>webpackOptional: true</code></td>
<td>✗</td>
<td>✗</td>
<td>Not supported</td>
</tr>
</tbody></table>
<p>See <a href="#/docs/app/guides/lazy-loading#magic-comments">Lazy Loading</a> for usage examples.</p>
<h2 id="importmetaenv">import.meta.env</h2>
<p>Turbopack supports built-in environment metadata through <code>import.meta.env</code>:</p>
<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Value</th>
</tr>
</thead>
<tbody><tr>
<td><code>DEV</code></td>
<td><code>boolean</code></td>
<td>Whether <code>MODE</code> is not <code>"production"</code></td>
</tr>
<tr>
<td><code>PROD</code></td>
<td><code>boolean</code></td>
<td>Whether <code>MODE</code> is <code>"production"</code></td>
</tr>
<tr>
<td><code>MODE</code></td>
<td><code>string</code></td>
<td>The compile-time <code>NODE_ENV</code>, defaulting to <code>"development"</code></td>
</tr>
<tr>
<td><code>BASE_URL</code></td>
<td><code>string</code></td>
<td>The Next.js <code>basePath</code>, with a trailing slash (<code>"/"</code> by default)</td>
</tr>
<tr>
<td><code>SSR</code></td>
<td><code>boolean</code></td>
<td><code>true</code> in server bundles and <code>false</code> in browser and client bundles</td>
</tr>
</tbody></table>
<p>These values are statically analyzed, so Turbopack can remove unreachable branches:</p>
<pre data-lang='ts title="app/example.ts"'><code>if (import.meta.env.DEV) {
  console.log('development mode')
}</code></pre>
<p>You can also read the whole object, destructure it, or use static bracket access:</p>
<pre data-lang='ts title="app/example.ts"'><code>const { MODE, SSR } = import.meta.env
const baseUrl = import.meta.env['BASE_URL']</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>import.meta.env</code> requires Turbopack. Custom <code>VITE_*</code> variables, Vite custom modes, <code>envPrefix</code>, and <code>envDir</code> are not supported. <code>BASE_URL</code> reflects the Next.js <a href="#/docs/app/api-reference/config/next-config-js/basePath"><code>basePath</code></a> configuration and includes a trailing slash to match Vite's format.</p>
</blockquote>
<h2 id="importmetaglob">import.meta.glob</h2>
<p>Turbopack supports <code>import.meta.glob()</code>, a Vite-compatible API for importing multiple modules at once using glob patterns. The result is an object keyed by the file path relative to the calling file.</p>
<pre data-lang="js"><code>const modules = import.meta.glob('./dir/*.js')
// {
//   './dir/foo.js': () =&gt; import('./dir/foo.js'),
//   './dir/bar.js': () =&gt; import('./dir/bar.js'),
// }</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>import.meta.glob</code> requires Turbopack. It is not available when using webpack.</p>
</blockquote>
<h3 id="patterns">Patterns</h3>
<p>A pattern is either relative to the importing file (<code>./</code>, <code>../</code>) or absolute from the project root (<code>/</code>):</p>
<pre data-lang="js"><code>// Relative to the importing file
const siblings = import.meta.glob('./dir/*.js')
const parent = import.meta.glob('../docs/*.js')

// Absolute from the project root
const content = import.meta.glob('/content/*.md')</code></pre>
<p>The keys of the result follow the pattern: relative patterns produce relative keys (<code>'./dir/foo.js'</code>, <code>'../docs/intro.js'</code>), project-root-absolute patterns produce project-root-absolute keys (<code>'/content/alpha.md'</code>).</p>
<p><code>node_modules</code> is matched like any other directory, so a broad pattern such as <code>import.meta.glob('/**/*.js')</code> walks your dependencies as well and can take seconds. Narrow the pattern, or exclude what you don't need with a negative pattern. The build output directory (<code>.next</code>) is never traversed.</p>
<p>The keys are always sorted, deterministically and identically in development and production. The sort is a bytewise comparison of the key, so it is not a natural or display order — <code>'10-ten.js'</code> sorts before <code>'2-two.js'</code>, uppercase before <code>_</code> before lowercase, and files in subdirectories are interleaved with their siblings rather than grouped. Multiple patterns are merged into a single sorted object, not concatenated in pattern order.</p>
<h3 id="lazy-loading-default">Lazy loading (default)</h3>
<p>By default, each value in the result object is a thunk — a function that returns a <code>Promise</code> for the module. This enables lazy loading:</p>
<pre data-lang="js"><code>const modules = import.meta.glob('./dir/*.js')

for (const path in modules) {
  const module = await modules[path]()
  console.log(path, module)
}</code></pre>
<h3 id="eager-loading">Eager loading</h3>
<p>Pass <code>{ eager: true }</code> to import all matching modules up front. Each value is the module object directly instead of a thunk:</p>
<pre data-lang="js"><code>const modules = import.meta.glob('./dir/*.js', { eager: true })

for (const path in modules) {
  console.log(path, modules[path].default)
}</code></pre>
<h3 id="named-imports">Named imports</h3>
<p>Use the <code>import</code> option to select a specific named export from each matched module. This works in both lazy and eager modes:</p>
<pre data-lang="js"><code>// Lazy: each value is () =&gt; Promise&lt;exportValue&gt;
const defaults = import.meta.glob('./dir/*.js', { import: 'default' })

// Eager: each value is the export value directly
const setups = import.meta.glob('./dir/*.js', { import: 'setup', eager: true })</code></pre>
<h3 id="query-strings">Query strings</h3>
<p>Use the <code>query</code> option to append a query string to every import request:</p>
<pre data-lang="js"><code>const rawFiles = import.meta.glob('./dir/*.txt', { query: '?raw' })</code></pre>
<p>The <code>query</code> option also accepts an object. Keys and values are URL-encoded and joined into a query string:</p>
<pre data-lang="js"><code>const modules = import.meta.glob('./*.ts', {
  query: { bar: 'foo', raw: true },
})
// equivalent to: { query: '?bar=foo&amp;raw=true' }</code></pre>
<p>The query is passed through to the module rules, it has no meaning on its own. Unlike Vite, Turbopack has no built-in <code>?raw</code> or <code>?url</code> handling, so match the query with a <a href="#/docs/app/api-reference/config/next-config-js/turbopack#module-types">rule</a> to decide how those files are loaded:</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      // \`import.meta.glob('./dir/*.txt', { query: '?raw' })\` returns the file contents as strings
      '*.txt': { condition: { query: '?raw' }, type: 'text' },
    },
  },
}

export default nextConfig</code></pre>
<h3 id="multiple-patterns-and-negation">Multiple patterns and negation</h3>
<p>Pass an array of glob patterns as the first argument. Prefix a pattern with <code>!</code> to exclude matching files:</p>
<pre data-lang="js"><code>// Combine multiple directories
const modules = import.meta.glob(['./dir/*.js', './other/*.js'])

// Exclude specific files
const withoutTests = import.meta.glob(['./src/**/*.js', '!**/*.test.js'])</code></pre>
<h3 id="base-path">Base path</h3>
<p>Use the <code>base</code> option to resolve the patterns against a different directory. The keys of the result are then relative to <code>base</code> rather than to the importing file:</p>
<pre data-lang="js"><code>const modules = import.meta.glob('**/*.md', { base: '../../content' })
// {
//   './alpha.md': () =&gt; import('../../content/alpha.md'),
//   './nested/deep.md': () =&gt; import('../../content/nested/deep.md'),
// }</code></pre>
<h3 id="typescript">TypeScript</h3>
<p>TypeScript types for <code>import.meta.glob</code> are included in Next.js. They are available automatically when <code>"moduleResolution": "bundler"</code> (or <code>"node16"</code> / <code>"nodenext"</code>) is set in your <code>tsconfig.json</code>, which is the default for new Next.js projects.</p>
<p>The return type differs based on the <code>eager</code> option:</p>
<pre data-lang="ts"><code>// Lazy (default) — Record&lt;string, () =&gt; Promise&lt;unknown&gt;&gt;
const lazy = import.meta.glob('./dir/*.ts')

// Eager — Record&lt;string, unknown&gt;
const eager = import.meta.glob('./dir/*.ts', { eager: true })</code></pre>
<p>Pass the module type to describe what the matched files export:</p>
<pre data-lang="ts"><code>interface Mod {
  name: string
  default: () =&gt; string
}

// Record&lt;string, () =&gt; Promise&lt;Mod&gt;&gt;
const lazy = import.meta.glob&lt;Mod&gt;('./dir/*.ts')

// Record&lt;string, Mod&gt;
const eager = import.meta.glob&lt;Mod&gt;('./dir/*.ts', { eager: true })</code></pre>
<h3 id="options-reference">Options reference</h3>
<table>
<thead>
<tr>
<th>Option</th>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>eager</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>Import modules synchronously instead of returning thunks.</td>
</tr>
<tr>
<td><code>import</code></td>
<td><code>string</code></td>
<td><code>undefined</code></td>
<td>Named export to select from each matched module (e.g. <code>'default'</code>).</td>
</tr>
<tr>
<td><code>query</code></td>
<td><code>string | Record&lt;string, string | boolean&gt;</code></td>
<td><code>undefined</code></td>
<td>Query string (or object) to append to each import.</td>
</tr>
<tr>
<td><code>base</code></td>
<td><code>string</code></td>
<td><code>undefined</code></td>
<td>Directory the patterns are resolved against, relative to the importing file. Result keys become relative to it.</td>
</tr>
<tr>
<td><code>caseSensitive</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Match glob patterns case-sensitively. Set to <code>false</code> to ignore ASCII case.</td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Note:</strong></p>
<p>The <code>as</code> option (deprecated in Vite 5) is not supported. Use <code>query</code> together with a matching rule instead, as shown in <a href="#/docs/pages/api-reference/turbopack#query-strings">Query strings</a>. The legacy <code>import.meta.globEager()</code> API is also not supported — use <code>import.meta.glob('...', { eager: true })</code> instead.</p>
</blockquote>
<h2 id="known-gaps-with-webpack">Known gaps with webpack</h2>
<p>There are a number of non-trivial behavior differences between webpack and Turbopack that are important to be aware of when migrating an application. Generally, these are less of a concern for new applications.</p>
<h3 id="filesystem-root">Filesystem Root</h3>
<p>Turbopack uses the root directory to resolve modules. Files outside of the project root are not resolved.</p>
<p>For example, linked dependencies outside the project root (via <code>npm link</code>, <code>yarn link</code>, <code>pnpm link</code>, etc.) are not resolved by default. Configure <a href="#/docs/app/api-reference/config/next-config-js/turbopack#additional-roots-experimental"><code>experimental.turbopackAdditionalRoots</code></a> for symlinked dependencies.</p>
<p>Use <a href="#/docs/app/api-reference/config/next-config-js/turbopack#root-directory"><code>turbopack.root</code></a> when your application directly imports files outside the detected root rather than reaching them through symlinks.</p>
<h3 id="css-module-ordering">CSS Module Ordering</h3>
<p>Turbopack will follow JS import order to order <a href="#/docs/app/getting-started/css#css-modules">CSS modules</a> which are not otherwise ordered. For example:</p>
<pre data-lang='jsx title="components/BlogPost.jsx"'><code>import utilStyles from './utils.module.css'
import buttonStyles from './button.module.css'
export default function BlogPost() {
  return (
    &lt;div className={utilStyles.container}&gt;
      &lt;button className={buttonStyles.primary}&gt;Click me&lt;/button&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>In this example, Turbopack will ensure that <code>utils.module.css</code> will appear before <code>button.module.css</code> in the produced CSS chunk, following the import order</p>
<p>Webpack generally does this as well, but there are cases where it will ignore JS inferred ordering, for example if it infers the JS file is side-effect-free.</p>
<p>This can lead to subtle rendering changes when adopting Turbopack, if applications have come to rely on an arbitrary ordering. Generally, the solution is easy, e.g. have <code>button.module.css</code> <code>@import utils.module.css</code> to force the ordering, or identify the conflicting rules and change them to not target the same properties.</p>
<h3 id="sass-node_modules-imports">Sass node_modules imports</h3>
<p>Turbopack supports importing <code>node_modules</code> Sass files out of the box. Webpack supports a legacy tilde <code>~</code> syntax for this, which is not supported by Turbopack.</p>
<p>From:</p>
<pre data-lang='scss title="styles/globals.scss"'><code>@import '~bootstrap/dist/css/bootstrap.min.css';</code></pre>
<p>To:</p>
<pre data-lang='scss title="styles/globals.scss"'><code>@import 'bootstrap/dist/css/bootstrap.min.css';</code></pre>
<p>If you can't update the imports, you can add a <code>turbopack.resolveAlias</code> configuration to map the <code>~</code> syntax to the actual path:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  turbopack: {
    resolveAlias: {
      '~*': '*',
    },
  },
}</code></pre>
<h3 id="css--sass--scss-decimal-precision">CSS / Sass / SCSS decimal precision</h3>
<p>Turbopack uses <a href="https://lightningcss.dev/">Lightning CSS</a> to compile CSS. Lightning CSS uses 5 digits of decimal precision for numeric CSS values, while webpack uses 10 digits. This applies to both plain CSS and Sass/SCSS output. For example, a value that evaluates to <code>25/17</code> produces:</p>
<ul>
<li><strong>Webpack:</strong> <code>line-height: 1.4705882353</code> (10 digits)</li>
<li><strong>Turbopack:</strong> <code>line-height: 1.47059</code> (5 digits)</li>
</ul>
<p>This can lead to subtle rendering differences when migrating from webpack to Turbopack, especially for properties like <code>line-height</code>, <code>letter-spacing</code>, or other calculated values where high precision matters.</p>
<h3 id="webpack-plugins">Webpack plugins</h3>
<p>Turbopack does not support webpack plugins. This affects third-party tools that rely on webpack's plugin system for integration. We do support <a href="#/docs/app/api-reference/config/next-config-js/turbopack#configuring-webpack-loaders">webpack loaders</a>. If you depend on webpack plugins, you'll need to find Turbopack-compatible alternatives or continue using webpack until equivalent functionality is available.</p>
<h2 id="unsupported-and-unplanned-features">Unsupported and unplanned features</h2>
<p>Some features are not yet implemented or not planned:</p>
<ul>
<li><strong>Legacy CSS Modules features</strong><ul>
<li>Standalone <code>:local</code> and <code>:global</code> pseudo-classes (only the function variant <code>:global(...)</code> is supported).</li>
<li>The <code>@value</code> rule (superseded by CSS variables).</li>
<li><code>:import</code> and <code>:export</code> ICSS rules.</li>
<li><code>composes</code> in <code>.module.css</code> composing a <code>.css</code> file. In webpack this would treat the <code>.css</code> file as a CSS Module, with Turbopack the <code>.css</code> file will always be global. This means that if you want to use <code>composes</code> in a CSS Module, you need to change the <code>.css</code> file to a <code>.module.css</code> file.</li>
<li><code>@import</code> in CSS Modules importing <code>.css</code> as a CSS Module. In webpack this would treat the <code>.css</code> file as a CSS Module, with Turbopack the <code>.css</code> file will always be global. This means that if you want to use <code>@import</code> in a CSS Module, you need to change the <code>.css</code> file to a <code>.module.css</code> file.</li>
</ul>
</li>
<li><strong><code>sassOptions.functions</code></strong>
Custom Sass functions defined in <code>sassOptions.functions</code> are not supported. This feature allows defining JavaScript functions that can be called from Sass code during compilation. Turbopack's Rust-based architecture cannot directly execute JavaScript functions passed through <code>sassOptions.functions</code>, unlike webpack's Node.js-based sass-loader which runs entirely in JavaScript. If you're using custom Sass functions, you'll need to use webpack instead of Turbopack.</li>
<li><strong><code>webpack()</code> configuration</strong> in <code>next.config.js</code>
Turbopack replaces webpack, so <code>webpack()</code> configs are not recognized. Use the <a href="#/docs/app/api-reference/config/next-config-js/turbopack"><code>turbopack</code> config</a> instead.</li>
<li><strong>Yarn PnP</strong>
Not planned for Turbopack support in Next.js.</li>
<li><strong><code>experimental.urlImports</code></strong>
Not planned for Turbopack.</li>
<li><strong><code>experimental.esmExternals</code></strong>
Not planned. Turbopack does not support the legacy <code>esmExternals</code> configuration in Next.js.</li>
<li><strong>Some Next.js Experimental Flags</strong><ul>
<li><code>experimental.nextScriptWorkers</code></li>
<li><code>experimental.fallbackNodePolyfills</code>
We plan to implement these in the future.</li>
</ul>
</li>
</ul>
<p>For a full, detailed breakdown of each feature flag and its status, see the <a href="#/docs/app/api-reference/config/next-config-js/turbopack">Turbopack API Reference</a>.</p>
<h2 id="configuration">Configuration</h2>
<p>Turbopack can be configured via <code>next.config.js</code> (or <code>next.config.ts</code>) under the <code>turbopack</code> key. Configuration options include:</p>
<ul>
<li><strong><code>rules</code></strong>
Define additional <a href="#/docs/app/api-reference/config/next-config-js/turbopack#configuring-webpack-loaders">webpack loaders</a> for file transformations.</li>
<li><strong><code>resolveAlias</code></strong>
Create manual aliases (like <code>resolve.alias</code> in webpack).</li>
<li><strong><code>resolveExtensions</code></strong>
Change or extend file extensions for module resolution.</li>
<li><strong><a href="#/docs/app/api-reference/config/next-config-js/turbopackIgnoreIssue"><code>ignoreIssue</code></a></strong>
Suppress specific Turbopack errors and warnings from the CLI output and error overlay.</li>
</ul>
<p>Additionally, the following experimental options are available under <code>experimental</code> in <code>next.config.js</code>:</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Description</th>
<th>Default (dev)</th>
<th>Default (build)</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/api-reference/config/next-config-js/turbopackFileSystemCache"><code>turbopackFileSystemCacheForDev</code></a></td>
<td>Enable filesystem cache for the dev server.</td>
<td><code>true</code></td>
<td>N/A</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/config/next-config-js/turbopackFileSystemCache"><code>turbopackFileSystemCacheForBuild</code></a></td>
<td>Enable filesystem cache for builds.</td>
<td>N/A</td>
<td><code>true</code>&lt;sup&gt;1&lt;/sup&gt;</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/config/next-config-js/turbopackGc"><code>turbopackGc</code></a></td>
<td>Remove unreachable work from memory and the persistent cache.</td>
<td><code>true</code></td>
<td><code>true</code></td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/config/next-config-js/turbopackLazyDynamicImports"><code>turbopackLazyDynamicImports</code></a></td>
<td>Compile client-side dynamic import targets when the browser first requests them.</td>
<td><code>false</code></td>
<td>N/A</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/config/next-config-js/turbopackLazyDynamicImportsSSR"><code>turbopackLazyDynamicImportsSSR</code></a></td>
<td>Compile dynamic import targets when server rendering first reaches them.</td>
<td><code>false</code></td>
<td>N/A</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/config/next-config-js/turbopackPluginRuntimeStrategy"><code>turbopackPluginRuntimeStrategy</code></a></td>
<td>Choose whether Node.js evaluation runs in child processes or worker threads.</td>
<td><code>'childProcesses'</code></td>
<td><code>'childProcesses'</code></td>
</tr>
<tr>
<td><code>turbopackMinify</code></td>
<td>Enable minification. Accepts a boolean, or <code>{ server, client, edge }</code> to configure each environment separately.</td>
<td><code>false</code></td>
<td><code>true</code></td>
</tr>
<tr>
<td><code>turbopackSourceMaps</code></td>
<td>Enable source maps.</td>
<td><code>true</code></td>
<td><code>productionBrowserSourceMaps</code></td>
</tr>
<tr>
<td><code>turbopackInputSourceMaps</code></td>
<td>Enable extraction of source maps from input files.</td>
<td><code>true</code></td>
<td><code>true</code></td>
</tr>
<tr>
<td><code>turbopackModuleFragments</code></td>
<td>Currently in active development. This splits modules into fragments and chunks only import the used fragments of the modules.</td>
<td><code>false</code></td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>turbopackRemoveUnusedImports</code></td>
<td>Enable removing unused imports. Requires <code>turbopackRemoveUnusedExports</code>.</td>
<td><code>false</code></td>
<td><code>true</code></td>
</tr>
<tr>
<td><code>turbopackRemoveUnusedExports</code></td>
<td>Enable removing unused exports.</td>
<td><code>false</code></td>
<td><code>true</code></td>
</tr>
<tr>
<td><code>turbopackMangleExportNames</code></td>
<td>Shorten the export names modules expose to each other, to reduce bundle size. A module whose export names can be observed (an escaping namespace object, a dynamic <code>import()</code>, a CommonJS <code>require()</code>) keeps its original names.</td>
<td><code>false</code></td>
<td><code>true</code></td>
</tr>
<tr>
<td><code>turbopackMangleViaMaterializedNamespaceObject</code></td>
<td>Allow export mangling through a materialized namespace facade. Defaults to <code>true</code> when <code>turbopackMangleExportNames</code> is explicitly <code>true</code>.</td>
<td><code>false</code></td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>turbopackInferModuleSideEffects</code></td>
<td>Enable local analysis to infer side-effect-free modules for better tree shaking.</td>
<td><code>true</code></td>
<td><code>true</code></td>
</tr>
<tr>
<td><code>turbopackScopeHoisting</code></td>
<td>Enable scope hoisting. Always disabled in dev mode.</td>
<td><code>false</code></td>
<td><code>true</code></td>
</tr>
<tr>
<td><code>turbopackSharedRuntime</code></td>
<td>Share the browser runtime across routes in a single <code>runtime.js</code> asset. Only applies to production builds.</td>
<td>N/A</td>
<td><code>true</code></td>
</tr>
<tr>
<td><code>turbopackClientSideNestedAsyncChunking</code></td>
<td>Enable nested async chunking for client-side assets.</td>
<td><code>false</code></td>
<td><code>true</code></td>
</tr>
<tr>
<td><code>turbopackServerSideNestedAsyncChunking</code></td>
<td>Enable nested async chunking for server-side assets.</td>
<td><code>false</code></td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>turbopackImportTypeBytes</code></td>
<td>Enable support for <code>with {type: "bytes"}</code> for ESM imports.</td>
<td><code>false</code></td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>turbopackUseBuiltinBabel</code></td>
<td>Enable automatic Babel loader configuration when a Babel config file is present.</td>
<td><code>true</code></td>
<td><code>true</code></td>
</tr>
<tr>
<td><code>turbopackUseBuiltinSass</code></td>
<td>Enable automatic Sass loader configuration.</td>
<td><code>true</code></td>
<td><code>true</code></td>
</tr>
<tr>
<td><code>turbopackModuleIds</code></td>
<td>Module ID strategy: <code>'named'</code> or <code>'deterministic'</code>.</td>
<td><code>'named'</code></td>
<td><code>'deterministic'</code></td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/config/next-config-js/turbopackLocalPostcssConfig"><code>turbopackLocalPostcssConfig</code></a></td>
<td>Resolve <code>postcss.config.js</code> from the CSS file's directory first, then the project root.</td>
<td><code>false</code></td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>turbopackWorkerAssetPrefix</code></td>
<td>Custom asset prefix for Web Worker URLs (entrypoint + module chunks), overriding <code>assetPrefix</code>. Mirrors webpack's <code>output.workerPublicPath</code>.</td>
<td><code>undefined</code></td>
<td><code>undefined</code></td>
</tr>
</tbody></table>
<p><strong>Table notes:</strong></p>
<ol>
<li>Enabled by default. Set the option to <code>false</code> when the build environment does not preserve the <code>.next/cache</code> directory between builds.</li>
</ol>
<p>For example, to configure an alias and a custom file extension under the <code>turbopack</code> key:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  turbopack: {
    resolveAlias: {
      underscore: 'lodash',
    },
    resolveExtensions: [
      '.mdx',
      '.tsx',
      '.ts',
      '.jsx',
      '.js',
      '.mjs',
      '.node',
      '.json',
    ],
  },
}</code></pre>
<p>For more in-depth configuration examples, see the <a href="#/docs/app/api-reference/config/next-config-js/turbopack">Turbopack config documentation</a>.</p>
<h2 id="generating-trace-files-for-performance-debugging">Generating trace files for performance debugging</h2>
<p>If you encounter performance or memory issues and want to help the Next.js team diagnose them, you can generate a trace file by adding the <code>--internal-trace</code> flag to your dev command:</p>
<pre data-lang="bash"><code>next dev --internal-trace</code></pre>
<p>This will produce a <code>.next-profiles/trace-turbopack.bin</code> file. Include that file when creating a GitHub issue on the <a href="https://github.com/vercel/next.js">Next.js repo</a> to help us investigate.</p>
<h2 id="summary">Summary</h2>
<p>Turbopack is a <strong>Rust-based</strong>, <strong>incremental</strong> bundler designed to make local development and builds fast—especially for large applications. It is integrated into Next.js, offering zero-config CSS, React, and TypeScript support.</p>
<h2 id="version-changes">Version Changes</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.4.0</code></td>
<td>With the <a href="#/docs/pages/api-reference/turbopack#base-path"><code>base</code></a> option, <code>import.meta.glob</code> keys are relative to <code>base</code> (<code>'./alpha.md'</code>) instead of the importing file (<code>'../../content/alpha.md'</code>).</td>
</tr>
<tr>
<td><code>v16.0.0</code></td>
<td>Turbopack support for <code>build</code> is stable, and Turbopack becomes the default bundler for Next.js. Automatic support for Babel when a configuration file is found.</td>
</tr>
<tr>
<td><code>v15.5.0</code></td>
<td>Turbopack support for <code>build</code> beta</td>
</tr>
<tr>
<td><code>v15.3.0</code></td>
<td>Experimental support for <code>build</code></td>
</tr>
<tr>
<td><code>v15.0.0</code></td>
<td>Turbopack for <code>dev</code> stable</td>
</tr>
</tbody></table>
`
})
