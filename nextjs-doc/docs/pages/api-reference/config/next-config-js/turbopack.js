registerDocument("/docs/pages/api-reference/config/next-config-js/turbopack", {
  ko: `<p><code>turbopack</code> 옵션은 <a href="#/docs/app/api-reference/turbopack">Turbopack</a>을 다른 파일을 변환하고 모듈이 해결되는 방법을 변경할 수 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<p><code>turbopack</code> 옵션은 이전에는 다음 버전 13.0.0에서 15.2.x로 <code>experimental.turbo</code>로 이름을 붙였습니다. 아직 별명으로 작동하지만 새로운 구성은 최상위 <code>turbopack</code> 옵션을 사용해야 합니다.</p>
<p>다음 버전의 이전 버전을 사용한다면, <code>npx @next/codemod@latest next-experimental-turbo-to-turbopack .</code>을 자동으로 설정할 수 있습니다.</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  turbopack: {
    // ...
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    // ...
  },
}

module.exports = nextConfig</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li>Next.js 용 Turbopack은 내장 기능에 대한 로더 또는 로더 구성이 필요하지 않습니다. Turbopack은 CSS 및 compiling 현대 자바 스크립트에 대한 내장 지원이있어 CSS-loader, <code>postcss-loader</code> 또는 Babel-loader에 대한 필요는 없습니다. <code>@babel/preset-env</code>를 사용한다면.</li>
</ul>
</blockquote>
<h2 id="reference">레퍼런스</h2>
<h3 id="options">옵션</h3>
<p>다음 옵션은 <code>turbopack</code> 구성에 사용할 수 있습니다.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>root</code></td>
<td>애플리케이션 루트 디렉터리를 설정합니다. 절대 경로가 있어야 합니다.</td>
</tr>
<tr>
<td><code>rules</code></td>
<td>지원된 웹팩 로더 목록은 Turbopack과 함께 실행할 때 적용할 수 있습니다.</td>
</tr>
<tr>
<td><code>resolveAlias</code></td>
<td>map aliased imports to module to load in their place.</td>
</tr>
<tr>
<td><code>resolveExtensions</code></td>
<td>파일 가져올 때 해결하기 위해 확장 목록.</td>
</tr>
<tr>
<td><code>debugIds</code></td>
<td>JavaScript 번들 및 소스 맵에 debug ID의 활성화 생성. <a href="https://github.com/tc39/ecma426/blob/main/proposals/debug-id.md">↗ debug IDs</a></td>
</tr>
</tbody></table>
<h3 id="supported-loaders">지원된 로더</h3>
<p>다음 로드러는 Turbopack의 웹팩 로더 구현과 함께 작동하도록 테스트되었지만 다른 웹팩 로더는 다음과 같이 작동해야 합니다.</p>
<ul>
<li><a href="https://www.npmjs.com/package/babel-loader">babel-loader</a> (Bel 구성 파일이 발견되면 자동으로 구성) <a href="#/docs/app/api-reference/turbopack#language-features">↗ (Configured automatically if a Babel configuration file is found)</a></li>
<li><a href="https://www.npmjs.com/package/@svgr/webpack"><code>@svgr/webpack</code></a></li>
<li><a href="https://www.npmjs.com/package/svg-inline-loader"><code>svg-inline-loader</code></a></li>
<li><a href="https://www.npmjs.com/package/yaml-loader"><code>yaml-loader</code></a></li>
<li><a href="https://www.npmjs.com/package/string-replace-loader"><code>string-replace-loader</code></a></li>
<li><a href="https://www.npmjs.com/package/raw-loader"><code>raw-loader</code></a></li>
<li><a href="https://www.npmjs.com/package/sass-loader">sass-loader</a> (자동화) <a href="#/docs/app/api-reference/turbopack#css-and-styling">↗ (Configured automatically)</a></li>
<li><a href="https://www.npmjs.com/package/graphql-tag"><code>graphql-tag/loader</code></a></li>
</ul>
<h4 id="missing-webpack-loader-features">Webpack 로더 기능을 미스링</h4>
<p>Turbopack은 <a href="https://github.com/webpack/loader-runner">loader-runner</a> 라이브러리를 사용하여 웹팩 로더를 실행합니다. 이는 표준 로더 API의 대부분을 제공합니다. 그러나 일부 기능은 지원되지 않습니다.</p>
<p>모듈 선적:</p>
<ul>
<li><a href="https://webpack.js.org/api/loaders/#thisimportmodule">importModule</a> - 부분 지원 : <code>options</code> 인수가 무시됩니다.</li>
<li><a href="https://webpack.js.org/api/loaders/#thisloadmodule">loadModule</a> - 지원 없음</li>
</ul>
<p>파일 시스템 및 출력</p>
<ul>
<li><a href="https://webpack.js.org/api/loaders/#thisfs">fs</a> - Partial 지원 : 비동기 <code>fs.readFile</code> 및 <code>fs.stat</code>가 구현됩니다. 비동기 파일 시스템 방법을 포함하여 다른 방법은 지원되지 않습니다.</li>
<li><a href="https://webpack.js.org/api/loaders/#thisemitfile">emitFile</a> - 지원 없음</li>
</ul>
<p>이 기능 중 하나에 따라 중요한 로더가 있다면 문제가 해결해 주십시오.</p>
<h2 id="examples">예제</h2>
<h3 id="root-directory">루트 디렉터리</h3>
<p>Turbopack은 모듈을 해결하기 위해 루트 디렉터리를 사용합니다. 프로젝트 루트의 외부 파일은 해결되지 않습니다.</p>
<p>파일이 프로젝트 루트의 외부를 해결하지 않습니다 캐시 유효성을 개선하고, 오버 헤드를 시청하는 파일 시스템을 감소시키고 필요한 단계의 수를 감소시킵니다. <a href="https://nodejs.org/api/esm.html#resolution-algorithm">↗ resolving steps</a></p>
<p>Next.js는 프로젝트의 루트 디렉터리를 자동으로 감지합니다. 이 파일의 하나에 대해 찾고 있습니다.</p>
<ul>
<li><code>pnpm-lock.yaml</code></li>
<li><code>package-lock.json</code></li>
<li><code>yarn.lock</code></li>
<li><code>bun.lock</code></li>
<li><code>bun.lockb</code></li>
</ul>
<p>다른 프로젝트 구조가 있다면, 예를 들어 작업 공간이 사용하지 않는 경우 <code>root</code> 옵션을 수동으로 설정할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>const path = require('path')
module.exports = {
  turbopack: {
    root: path.join(__dirname, '..'),
  },
}</code></pre>
<p>프로젝트 루트 (예: <a href="https://docs.npmjs.com/cli/commands/npm-link">npm link</a>) 이외의 연결 의존도에서 파일을 해결하려면 프로젝트와 연결되는 의존도의 부모 디렉터리에 <code>turbopack.root</code>를 구성해야하거나 추가 루트를 구성해야 합니다.</p>
<p>monorepo에서 일할 때 루트를 구성하는 이 옵션을 사용합니다. root 디렉터리를 확장하지 마십시오. (예: 홈 디렉터리에). Turbopack은 루트 내부의 모든 파일을 볼 수 있으며 루트 디렉터리의 구성도 크게 중요한 성능 문제를 일으킬 수 있습니다.</p>
<h3 id="additional-roots-experimental">추가 루트 (experimental)</h3>
<p><code>experimental.turbopackAdditionalRoots</code>은 터보팩을 통해 <code>turbopack.root</code> 밖에 있는 상징적인 링크들을 따라갈 수 있습니다.</p>
<p>프로젝트 밖에 사는 연결된 패키지에 유용합니다. (예: <a href="https://docs.npmjs.com/cli/commands/npm-link">npm link</a> 또는 글로벌 가상 매장). <a href="https://pnpm.io/global-virtual-store">↗ global virtual store</a></p>
<p>추가 루트는 symlink 경계선에서만 교차할 수 있습니다. 루트를 탈출하는 직접 상대 가져오기은 지원되지 않습니다.</p>
<pre data-lang='js title="next.config.js"'><code>const path = require('path')

module.exports = {
  experimental: {
    turbopackAdditionalRoots: {
      linkedPackages: { path: path.join(__dirname, '../packages') },
    },
  },
}</code></pre>
<p>각 키는 하나의 루트를 식별합니다. <code>path</code>은 다음을 실행하는 디렉터리에 절대 또는 상대일 수 있습니다.js.</p>
<blockquote>
<p>알아 두기</p>
<ul>
<li>상징적인 링크와 그 표적은 <code>next dev</code> 또는 <code>next build</code>가 시작되기 전에 구조 기계에 둘 다 유효해야 합니다.</li>
<li>배포 도구 및 CI 시스템은 별도의 빌드 기계에 저장소를 복사 할 수 있습니다. 이 도구는 추가 루트의 인식이 될 수 있으며 필요한 파일을 복사하지 못 할 수 있습니다.</li>
<li>Windows에서 빌드는 개발자 모드 또는 높은 권한이 필요합니다. 출력 아트팩트를 만들려면 심볼 링크를 만들 수 있습니다. 일부 경우에, Turbopack은 symlink 생성이 허용되지 않을 때 디렉터리 junctions로 다시 떨어질 수 있지만, 이러한 junctions는 절대 경로를 사용하므로 결과 출력은 재작용되지 않을 수 있습니다. <a href="https://blogs.windows.com/windowsdeveloper/2016/12/02/symlinks-windows-10/">↗ require Developer Mode or elevated permissions to create symbolic links</a> <a href="https://learn.microsoft.com/en-us/windows/win32/fileio/hard-links-and-junctions#junctions">↗ directory junctions</a></li>
</ul>
</blockquote>
<p><code>next build</code> 또는 <code>next dev</code>가 시작될 때 루트 경로가 발견되지 않으면 <code>ignoreIfMissing</code>가 <code>true</code> (기본값에서 <code>false</code>)로 설정되지 않는 한 경고가 발급됩니다.</p>
<p>다양한 플랫폼에서 구성의 포트성을 보장하기 위해 Windows를 포함한 루트 이름은 이러한 요구 사항을 충족해야 합니다.</p>
<ul>
<li>1 ~ 40 자의 문자가 포함되어 있습니다.</li>
<li>각 문자는 ASCII 문자 (<code>a-z</code> 또는 <code>A-Z</code>), 숫자 (<code>0-9</code>), 밑줄 (<code>_</code>), 또는 하이픈 (<code>-</code>)이어야합니다.</li>
<li>Windows 장치 이름이 아닙니다.</li>
<li>ASCII case-insensitive 비교의 이전 이름을 복제하지 않습니다.</li>
</ul>
<p>파일에 주변 참조를 피하려면 추가 루트가 <code>turbopack.root</code> 또는 다른 하나가 넘지 않을 수 있습니다. 이 루트는 <code>turbopack.root</code> 내부에있을 수 없거나 포함할 수 없습니다. 예를 들어, <code>foo/</code> 및 <code>foo/bar/</code>를 추가 루트로 구성하면 경고를 생성하고 추가 루트를 무시합니다.</p>
<p>추가 루트 변경 Next.js의 <a href="#/docs/app/api-reference/config/next-config-js/output#turbopack-nft-extensions">trace format</a>.</p>
<p><a href="#/docs/app/api-reference/config/next-config-js/output#automatically-copying-traced-files">output: "standalone"</a>을 사용할 때, 추가 루트에 저장된 파일이 루트에 복사됩니다 출력 디렉터리의 하위 디렉터리 루트 후. <code>next.config.js</code>에서 설정된 루트의 경우, 이것은 <code>@</code> 접두사 (예를 들어 <code>next_additional_roots/@linkedPackages</code>)와 함께 구성 된 이름입니다.</p>
<h4 id="global-virtual-store">Global 가상 매장</h4>
<p>일부 패키지 관리자는 프로젝트 밖에서 글로벌 가상 매장으로 패키지를 설치할 수 있습니다. <code>experimental.turbopackDetectGlobalVirtualStore</code>을 <code>true</code>로 설정하여 저장을 감지하고 <code>gvs</code>라는 추가 루트로 추가하십시오. 현재, 세계 가상 매장에서 pnpm 11 이상만 지원됩니다. <a href="https://pnpm.io/global-virtual-store">↗ global virtual store</a></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  experimental: {
    turbopackDetectGlobalVirtualStore: true,
  },
}</code></pre>
<p>Next.js는 <code>node_modules/.modules.yaml</code>에서 <code>virtualStoreDir</code>을 읽습니다. 프로젝트 디렉터리에서 <code>turbopack.root</code>까지 검색합니다. 루트는 <code>turbopack.root</code> 밖에서 저장될 때만 추가됩니다.</p>
<h3 id="configuring-webpack-loaders">webpack 로더 구성</h3>
<p>당신이 어떤 내장 된 것 이상으로 로더 지원이 필요하면, 많은 웹팩 로더는 Turbopack과 이미 작동합니다. 현재 몇 가지 제한이 있습니다.</p>
<ul>
<li>webpack Loader API의 핵심 하위 설정만 구현됩니다. 현재 일부 인기있는 로드러에 대한 충분한 적용이 있으며, 앞으로 API 지원을 확장할 것입니다.</li>
<li>webpack 로더로 전달된 옵션은 일반 JavaScript primitives, object, arrays이어야 합니다. 예를 들어, 옵션 값으로 <code>require()</code> 플러그인 모듈을 전달할 수 없습니다.</li>
</ul>
<p>Loaders를 구성하려면, 설치한 Loaders의 이름을 추가하고 <code>next.config.js</code>의 옵션, 로드어 목록으로 파일 확장을 맵핑합니다. 규칙은 순서로 평가됩니다.</p>
<p><a href="https://www.npmjs.com/package/@svgr/webpack">@svgr/webpack</a> 로더를 사용하여 아래 예제입니다. <code>.svg</code> 파일을 가져와 React 컴포넌트로 렌더링 할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  turbopack: {
    rules: {
      '*.svg': {
        loaders: ['@svgr/webpack'],
        as: '*.js',
      },
    },
  },
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>glob이 <code>/</code> 문자를 포함하지 않는 경우, 파일 이름에 따라 <code>rules</code> 객체 일치에 사용되는 Globs는 전체 프로젝트의 관계 파일 경로에 따라 일치시키는 원인이됩니다. Windows 파일 경로는 unix-style <code>/</code> 경로 분리기를 사용하기 위해 정상화됩니다.</p>
<p>Turbopack은 Rust <code>globset</code> 라이브러리의 수정된 버전을 사용합니다. <a href="https://docs.rs/globset/latest/globset/">↗ Rust globset library</a></p>
<p><code>as</code>은 규칙 일치에 대한 파일을 이름을 변경합니다. <code>*</code>는 원래 파일 이름을 뜻하므로 <code>as: '*.js'</code>는 <code>icon.svg</code>가 <code>as</code> <code>icon.svg.js</code>를 처리합니다. <code>as</code>이 <code>*</code>를 선도하는 경우 파일 이름을 이미 종료 한 후 <code>as</code>이 유지됩니다. 예를 들어 <code>as: '*.css'</code>는 <code>'*.css'</code> 규칙에 <code>styles.module.css</code>을 변경하지 못하게 되며, <code>as</code>을 CSS 모듈로 처리했습니다. <a href="#/docs/app/getting-started/css#css-modules">↗ CSS Module</a></p>
</blockquote>
<p><code>loaders</code>없이 <code>as</code>을 사용할 수 있습니다. 예를 들어 <code>'*.custom': { as: '*.js' }</code>와 같은 규칙은 파일 내용을 변경하지 않고 새 파일 이름에 대한 Turbopack 일치 규칙을 할 수 있습니다.</p>
<p>구성 옵션을 필요로하는 로더의 경우, 문자열 대신 객체 형식을 사용할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  turbopack: {
    rules: {
      '*.svg': {
        loaders: [
          {
            loader: '@svgr/webpack',
            options: {
              icon: true,
            },
          },
        ],
        as: '*.js',
      },
    },
  },
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>Next.js 버전 13.4.4 이전에 <code>turbopack.rules</code>은 <code>turbo.loaders</code>로 이름을 지었으며 <code>*.mdx</code> 대신 <code>.mdx</code>와 같은 파일 확장자만 허용했습니다.</p>
</blockquote>
<h3 id="advanced-webpack-loader-conditions">고급 웹팩 로더 조건</h3>
<p>더 많은 것을 제한할 수 있습니다. 로드어가 고급 <code>condition</code> 구문을 사용하여 실행:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  turbopack: {
    rules: {
      // '*' will match all file paths, but we restrict where our
      // rule runs with a condition.
      '*': {
        condition: {
          all: [
            // 'foreign' is a built-in condition.
            { not: 'foreign' },
            // 'path' can be a RegExp or a glob string. A RegExp matches
            // anywhere in the full project-relative file path.
            { path: /^img\\/[0-9]{3}\\// },
            {
              any: [
                { path: '*.svg' },
                // 'query' matches anywhere in the full query string,
                // which can be empty, or start with \`?\`.
                { query: /[?&amp;]svgr(?=&amp;|$)/ },
                // 'content' is always a RegExp, and can match
                // anywhere in the file.
                { content: /\\&lt;svg\\W/ },
              ],
            },
          ],
        },
        loaders: ['@svgr/webpack'],
        as: '*.js',
      },
    },
  },
}</code></pre>
<ul>
<li>지원되는 불린 통신수는 <code>{all: [...]}</code>, <code>{any: [...]}</code> 및 <code>{not: ...}</code>입니다.</li>
<li>지원되는 customizable 통신수는 <code>{path: string | RegExp}</code>, <code>{content: RegExp}</code>, <code>{query: string | RegExp}</code>, <code>and</code> <code>{contentType: string | RegExp}</code>입니다. 다수 통신수가 동일한 목표에서 지정되는 경우에, 그것은 implicit <code>and</code>로 작동합니다.<ul>
<li><code>path</code> 프로젝트-relative 파일 <code>path</code>에 대한 일치. 문자열은 glob 패턴으로 처리되며 RegExp는 <code>path</code> 부분적으로 일치하도록 사용될 수 있습니다.</li>
<li><code>content</code>은 파일 <code>content</code>에서 어디에서나 일치합니다.</li>
<li>쿼리는 import의 쿼리 문자열 (예를 들어, <code>?foo</code>를 <code>import './file?foo'</code>)에 일치합니다. 문자열은 정확히 일치해야하며, RegExp는 쿼리 문자열에 부분적으로 일치하도록 사용될 수 있습니다.</li>
<li><code>contentType</code>은 <code>data:text/plain,...</code>)와 같은 데이터 URL에서 리소스(예:, data URL)의 MIME content type에 해당합니다. 문자열은 glob 패턴 (예 : <code>text/*</code>, <code>image/*</code>)로 처리되며, RegExp는 부분적으로 내용 유형과 일치하도록 사용될 수 있습니다.</li>
</ul>
</li>
</ul>
<p>또한, 내장 조건의 수는 지원됩니다.</p>
<ul>
<li><code>browser</code>: 클라이언트에서 실행되는 일치 부호. 서버 코드는 <code>{not: 'browser'}</code>를 사용하여 일치될 수 있습니다.</li>
<li><code>foreign</code>: <code>node_modules</code>의 일치 부호, 뿐 아니라 몇몇 Next.js 내부. 보통 당신은 <code>{not: 'foreign'}</code>에 장전기를 제한하고 싶을 것입니다. 이것은 장전기가 부각한 파일의 수를 감소시켜서 성과를 개량할 수 있습니다.</li>
<li><code>development</code>: <code>next dev</code>를 사용할 때 일치합니다.</li>
<li><code>production</code>: <code>next build</code>를 사용할 때 일치합니다.</li>
<li><code>node</code>: 기본 Node.js 실행 시간에 실행되는 일치 코드.</li>
<li><code>edge-light</code>: <a href="#/docs/app/api-reference/edge">Edge runtime</a> (deprecated)에서 실행되는 일치 부호.</li>
</ul>
<p>규칙은 객체 또는 객체의 배열이 될 수 있습니다. 배열은 종종 모델링 장애 조건에 유용합니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  turbopack: {
    rules: {
      '*.svg': [
        {
          condition: 'browser',
          loaders: ['@svgr/webpack'],
          as: '*.js',
        },
        {
          condition: { not: 'browser' },
          loaders: [require.resolve('./custom-svg-loader.js')],
          as: '*.js',
        },
      ],
    },
  },
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>Turbopack이 모듈 유형을 결정할 때까지 일치 규칙을 실행합니다.</p>
</blockquote>
<h3 id="module-types">모듈 유형</h3>
<p>Loader를 사용하지 않고 모듈 <a href="https://webpack.js.org/configuration/module/#ruletype">type</a>을 직접 설정할 수 있습니다. 이는 파일이 처리되는 방식과 유사하게 웹팩의 <code>type</code> 옵션으로 변경하는 데 유용합니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  turbopack: {
    rules: {
      '*.svg': {
        type: 'asset',
      },
    },
  },
}</code></pre>
<p><code>type: 'asset'</code>을 사용할 때 파일을 가져올 때 URL을 반환합니다.</p>
<pre data-lang='tsx title="app/page.tsx"'><code>import svgUrl from './icon.svg'

export default function Page() {
  return &lt;img src={svgUrl} alt="Icon" /&gt;
}</code></pre>
<p><code>type</code>을 <code>loaders</code>로 결합하면 <code>loaders</code>는 규칙이 먼저 실행됩니다. JavaScript로 파일 또는 로더 출력을 처리하려면 다른 규칙이 적용되어야한다는 것을 기준으로 선택하십시오.</p>
<ul>
<li><code>as: '*.js'</code>은 규칙 일치에 대한 파일을 이름을 변경합니다. Turbopack은 새로운 파일 이름과 다시 일치하여 다른 일치 규칙이 실행될 수 있습니다.</li>
<li><code>type: 'ecmascript'</code>은 JavaScript 모듈 유형을 직접 선택합니다. Turbopack은 그 모듈에 대한 추가 규칙을 평가하지 않습니다.</li>
</ul>
<p>유효한 단위 유형:</p>
<table>
<thead>
<tr>
<th>타입</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>asset</code></td>
<td>파일 및 반환 URL (웹팩 <code>asset/resource</code>)</td>
</tr>
<tr>
<td><code>ecmascript</code></td>
<td>JavaScript로 Process</td>
</tr>
<tr>
<td><code>typescript</code></td>
<td>TypeScript로 Process</td>
</tr>
<tr>
<td><code>css</code></td>
<td>CSS로 Process</td>
</tr>
<tr>
<td><code>css-module</code></td>
<td>CSS 모듈로 Process</td>
</tr>
<tr>
<td><code>json</code></td>
<td>JSON으로 Parse를 설명하고 그것을 내보내는 것</td>
</tr>
<tr>
<td><code>wasm</code></td>
<td>WebAssembly로 Process</td>
</tr>
<tr>
<td><code>node</code></td>
<td>Native Node.js addon으로 Process</td>
</tr>
<tr>
<td><code>raw</code></td>
<td>문자열로 내용을 내보내기 (<code>text</code>)의 별칭</td>
</tr>
<tr>
<td><code>text</code></td>
<td>문자열로 내용을 내보내기</td>
</tr>
<tr>
<td><code>bytes</code></td>
<td><code>Uint8Array</code>로 내용을 내보내기</td>
</tr>
</tbody></table>
<h3 id="inline-loader-configuration-with-import-attributes">import 속성을 가진 인라인 loader 구성</h3>
<p><code>with</code> 절 (import 속성)을 사용하여 개별 가져오기에 Turbopack 로더를 적용 할 수 있습니다. 이것은 <code>turbopack.rules</code>를 통해 전 세계적으로 지정 된 per-import입니다.</p>
<p>이 모든 파일에 영향을 주지 않고 특정 가져오기에 적재기를 적용 할 때 유용합니다.</p>
<pre data-lang='tsx title="app/page.tsx"'><code>// Apply a raw loader to import a .txt file as a JavaScript module
import rawText from '../data.txt' with { turbopackLoader: 'raw-loader', turbopackAs: '*.js' }

export default function Page() {
  return &lt;p&gt;{rawText}&lt;/p&gt;
}</code></pre>
<p>다음의 import 속성은 지원됩니다:</p>
<table>
<thead>
<tr>
<th>Attribute</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>turbopackLoader</code></td>
<td>로드어는 적용(예: <code>'raw-loader'</code>).</td>
</tr>
<tr>
<td><code>turbopackLoaderOptions</code></td>
<td>loader 옵션의 JSON 문자열 (예: <code>'{"search":"X","replace":"Y"}'</code>).</td>
</tr>
<tr>
<td><code>turbopackAs</code></td>
<td>출력의 이름 패턴 (<code>turbopack.rules[].as</code>). 예를 들어 <code>'*.js'</code>는 JavaScript로 로더 출력을 치료합니다.</td>
</tr>
<tr>
<td><code>turbopackModuleType</code></td>
<td>출력의 모듈형을 설정한다 (<code>turbopack.rules[].type</code>).</td>
</tr>
</tbody></table>
<p>옵션이있는 로더는 <code>turbopackLoaderOptions</code>을 통해 JSON 인코딩 된 문자열을 전달합니다.</p>
<pre data-lang='tsx title="app/page.tsx"'><code>import value from '../data.js' with { turbopackLoader: 'string-replace-loader', turbopackLoaderOptions: '{"search":"PLACEHOLDER","replace":"replaced value"}' }</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>with</code> <code>turbopackLoader</code>은 Turbopack-specific이며 webpack에서 지원되지 않습니다. 이 기능은 <code>with</code> 키워드 (<code>assert</code>)이 가져 오기 문에 포함되어 있습니다.</p>
</blockquote>
<h3 id="resolving-aliases">aliases 해결</h3>
<p>Turbopack은 웹팩의 <a href="https://webpack.js.org/configuration/resolve/#resolvealias">resolve.alias</a> 구성과 같은 별명으로 모듈 해상도를 수정할 수 있습니다.</p>
<p>해결 별명으로 구성하려면, 지도는 <code>next.config.js</code>의 새로운 목적지로 패턴을 가져오기했습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  turbopack: {
    resolveAlias: {
      underscore: 'lodash',
      mocha: { browser: 'mocha/browser-entry.js' },
    },
  },
}</code></pre>
<p>이 별명으로는 <code>lodash</code> 패키지에 <code>underscore</code> 패키지의 가져오기을 가져옵니다. 즉, '<code>underscore</code>'에서 import <code>underscore</code>는 대신 <code>lodash</code> 모듈을로드합니다.</p>
<p>Turbopack은 Node.js의 조건부 내보내기과 유사한 이 분야를 통해 조건부 동맹을 지원합니다. <code>browser</code> 상태만 지원됩니다. 위의 경우 <code>mocha</code> 모듈의 가져가 <code>mocha/browser-entry.js</code>에 별칭 될 것입니다. Turbopack 대상 <code>browser</code> 환경. <a href="https://nodejs.org/docs/latest-v18.x/api/packages.html#conditional-exports">↗ conditional exports</a></p>
<h3 id="resolving-custom-extensions">사용자 정의 확장을 해결</h3>
<p>Turbopack은 사용자 정의 확장과 같은 모듈을 해결하기 위해 구성 될 수 있습니다. webpack의 <a href="https://webpack.js.org/configuration/resolve/#resolveextensions">resolve.extensions</a> 구성.</p>
<p>해결 확장을 구성하려면, 다음의 해결Extensions 필드를 사용합니다.config.js:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  turbopack: {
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
<p>이 값은 기본 설정이 허용된 리스트로 확장을 덮어, 그래서 모든 확장을 포함해 아직도 필요. 기본값은 <code>.tsx</code>, <code>.ts</code>, <code>.jsx</code>, <code>.js</code>, <code>.mjs</code> 및 <code>.json</code>이며 서버 측 해상도는 <code>.node</code>을 기본 모듈에 추가합니다. 클라이언트에 목록 <code>.node</code>은 무해하므로 단일 목록은 둘 다 커버 할 수 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<p>이 애플리케이션은 소스 파일에 적용됩니다. <code>node_modules</code> 내부에 해결 된 가져가 자신의 확장 목록을 유지하고이 옵션에 영향을 미치지 않습니다.</p>
</blockquote>
<p>웹팩에서 Turbopack에 대한 자세한 정보와 지도를 통해 웹팩에서 Turbopack에 대한 자세한 내용은 웹팩 호환성에 대한 Turbopack 문서가 참조하십시오. <a href="https://turbo.build/pack/docs/migrating-from-webpack">↗ Turbopack's documentation on webpack compatibility</a></p>
<h3 id="debug-ids">Debug ID</h3>
<p>Turbopack은 JavaScript 번들 및 소스 맵에서 디버그 ID를 생성하도록 구성될 수 있습니다. <a href="https://github.com/tc39/ecma426/blob/main/proposals/debug-id.md">↗ debug IDs</a></p>
<p>디버그 ID를 구성하려면, 다음의 <code>debugIds</code> 필드를 사용한다.config.js:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  turbopack: {
    debugIds: true,
  },
}</code></pre>
<p>옵션은 자동적으로 호환을 보장하기 위해 JavaScript 번들에 디버그 ID를 추가합니다. 디버그 ID는 <code>globalThis._debugIds</code> 글로벌 변수에서 사용할 수 있습니다.</p>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>16.5.0</code></td>
<td><code>experimental.turbopackDetectGlobalVirtualStore</code> 추가되었습니다</td>
</tr>
<tr>
<td><code>16.5.0</code></td>
<td>Webpack 로더 <code>utils</code> 및 <code>fs.stat</code> 지원</td>
</tr>
<tr>
<td><code>16.4.0</code></td>
<td><code>experimental.turbopackAdditionalRoots</code> 추가되었습니다</td>
</tr>
<tr>
<td><code>16.2.0</code></td>
<td><code>turbopackLoader</code> 가져오기 속성이 추가되었습니다.</td>
</tr>
<tr>
<td><code>16.2.0</code></td>
<td><code>turbopack.rules.*.type</code> 추가되었습니다.</td>
</tr>
<tr>
<td><code>16.2.0</code></td>
<td><code>turbopack.rules.*.condition.contentType</code> 추가되었습니다.</td>
</tr>
<tr>
<td><code>16.2.0</code></td>
<td><code>turbopack.rules.*.condition.query</code> 추가되었습니다.</td>
</tr>
<tr>
<td><code>16.0.0</code></td>
<td><code>turbopack.debugIds</code> 추가되었습니다.</td>
</tr>
<tr>
<td><code>16.0.0</code></td>
<td><code>turbopack.rules.*.condition</code> 추가되었습니다.</td>
</tr>
<tr>
<td><code>15.3.0</code></td>
<td><code>experimental.turbo</code>은 <code>turbopack</code>로 변경됩니다.</td>
</tr>
<tr>
<td><code>13.0.0</code></td>
<td><code>experimental.turbo</code> 소개.</td>
</tr>
</tbody></table>
`,
  en: `<p>The <code>turbopack</code> option lets you customize <a href="#/docs/app/api-reference/turbopack">Turbopack</a> to transform different files and change how modules are resolved.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>The <code>turbopack</code> option was previously named <code>experimental.turbo</code> in Next.js versions 13.0.0 to 15.2.x, an option which still works as an alias, but new configuration should use the top-level <code>turbopack</code> option.</p>
<p>If you are using an older version of Next.js, run <code>npx @next/codemod@latest next-experimental-turbo-to-turbopack .</code> to automatically migrate your configuration.</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  turbopack: {
    // ...
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    // ...
  },
}

module.exports = nextConfig</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>Turbopack for Next.js does not require loaders or loader configuration for built-in functionality. Turbopack has built-in support for CSS and compiling modern JavaScript, so there's no need for <code>css-loader</code>, <code>postcss-loader</code>, or <code>babel-loader</code> if you're using <code>@babel/preset-env</code>.</li>
</ul>
</blockquote>
<h2 id="reference">Reference</h2>
<h3 id="options">Options</h3>
<p>The following options are available for the <code>turbopack</code> configuration:</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>root</code></td>
<td>Sets the application root directory. Should be an absolute path.</td>
</tr>
<tr>
<td><code>rules</code></td>
<td>List of supported webpack loaders to apply when running with Turbopack.</td>
</tr>
<tr>
<td><code>resolveAlias</code></td>
<td>Map aliased imports to modules to load in their place.</td>
</tr>
<tr>
<td><code>resolveExtensions</code></td>
<td>List of extensions to resolve when importing files.</td>
</tr>
<tr>
<td><code>debugIds</code></td>
<td>Enable generation of <a href="https://github.com/tc39/ecma426/blob/main/proposals/debug-id.md">debug IDs</a> in JavaScript bundles and source maps.</td>
</tr>
</tbody></table>
<h3 id="supported-loaders">Supported loaders</h3>
<p>The following loaders have been tested to work with Turbopack's webpack loader implementation, but many other webpack loaders should work as well even if not listed here:</p>
<ul>
<li><a href="https://www.npmjs.com/package/babel-loader"><code>babel-loader</code></a> <a href="#/docs/app/api-reference/turbopack#language-features"><em>(Configured automatically if a Babel configuration file is found)</em></a></li>
<li><a href="https://www.npmjs.com/package/@svgr/webpack"><code>@svgr/webpack</code></a></li>
<li><a href="https://www.npmjs.com/package/svg-inline-loader"><code>svg-inline-loader</code></a></li>
<li><a href="https://www.npmjs.com/package/yaml-loader"><code>yaml-loader</code></a></li>
<li><a href="https://www.npmjs.com/package/string-replace-loader"><code>string-replace-loader</code></a></li>
<li><a href="https://www.npmjs.com/package/raw-loader"><code>raw-loader</code></a></li>
<li><a href="https://www.npmjs.com/package/sass-loader"><code>sass-loader</code></a> <a href="#/docs/app/api-reference/turbopack#css-and-styling"><em>(Configured automatically)</em></a></li>
<li><a href="https://www.npmjs.com/package/graphql-tag"><code>graphql-tag/loader</code></a></li>
</ul>
<h4 id="missing-webpack-loader-features">Missing Webpack loader features</h4>
<p>Turbopack uses the <a href="https://github.com/webpack/loader-runner"><code>loader-runner</code></a> library to execute webpack loaders, which provides most of the standard loader API. However, some features are not supported:</p>
<p><strong>Module loading:</strong></p>
<ul>
<li><a href="https://webpack.js.org/api/loaders/#thisimportmodule"><code>importModule</code></a> - Partial support: the <code>options</code> argument is ignored.</li>
<li><a href="https://webpack.js.org/api/loaders/#thisloadmodule"><code>loadModule</code></a> - No support</li>
</ul>
<p><strong>File system and output:</strong></p>
<ul>
<li><a href="https://webpack.js.org/api/loaders/#thisfs"><code>fs</code></a> - Partial support: asynchronous <code>fs.readFile</code> and <code>fs.stat</code> are implemented. Other methods, including synchronous filesystem methods, are not supported.</li>
<li><a href="https://webpack.js.org/api/loaders/#thisemitfile"><code>emitFile</code></a> - No support</li>
</ul>
<p>If you have a loader that is critically dependent upon one of these features please file an issue.</p>
<h2 id="examples">Examples</h2>
<h3 id="root-directory">Root directory</h3>
<p>Turbopack uses the root directory to resolve modules. Files outside of the project root are not resolved.</p>
<p>Files are not resolved outside of the project root is to improve cache validation, reduce filesystem watching overhead, and reduce the number of <a href="https://nodejs.org/api/esm.html#resolution-algorithm">resolving steps</a> needed.</p>
<p>Next.js automatically detects the root directory of your project. It does so by looking for one of these files:</p>
<ul>
<li><code>pnpm-lock.yaml</code></li>
<li><code>package-lock.json</code></li>
<li><code>yarn.lock</code></li>
<li><code>bun.lock</code></li>
<li><code>bun.lockb</code></li>
</ul>
<p>If you have a different project structure, for example if you don't use workspaces, you can manually set the <code>root</code> option:</p>
<pre data-lang='js title="next.config.js"'><code>const path = require('path')
module.exports = {
  turbopack: {
    root: path.join(__dirname, '..'),
  },
}</code></pre>
<p>To resolve files from linked dependencies outside the project root (e.g. <a href="https://docs.npmjs.com/cli/commands/npm-link"><code>npm link</code></a>), you must either configure the <code>turbopack.root</code> to the parent directory of both the project and the linked dependencies or configure an additional root.</p>
<p>Use this option to configure the root when working in a monorepo. Do not extend the root directory too broadly (e.g. to your home directory). Turbopack may watch all files inside of roots, and configuring too broad of a root directory can cause significant performance problems.</p>
<h3 id="additional-roots-experimental">Additional roots (experimental)</h3>
<p><code>experimental.turbopackAdditionalRoots</code> allows Turbopack to follow symbolic links whose targets are outside <code>turbopack.root</code>.</p>
<p>It is useful for linked packages that live outside the project (e.g. <a href="https://docs.npmjs.com/cli/commands/npm-link"><code>npm link</code></a> or a <a href="https://pnpm.io/global-virtual-store">global virtual store</a>).</p>
<p>Additional roots can only be crossed at symlink boundaries. Direct relative imports that escape a root are unsupported.</p>
<pre data-lang='js title="next.config.js"'><code>const path = require('path')

module.exports = {
  experimental: {
    turbopackAdditionalRoots: {
      linkedPackages: { path: path.join(__dirname, '../packages') },
    },
  },
}</code></pre>
<p>Each key identifies one root. <code>path</code> can be absolute or relative to the directory where you run Next.js.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>The symbolic link and its target must both be available on the build machine before <code>next dev</code> or <code>next build</code> starts.</li>
<li>Deployment tools and CI systems may copy your repository to a separate build machine. These tools may be unaware of the additional roots, and they may fail to copy required files.</li>
<li>On Windows, builds <a href="https://blogs.windows.com/windowsdeveloper/2016/12/02/symlinks-windows-10/">require Developer Mode or elevated permissions to create symbolic links</a>. Creating output artifacts may require creating symbolic links. In some cases, Turbopack can fall back to <a href="https://learn.microsoft.com/en-us/windows/win32/fileio/hard-links-and-junctions#junctions">directory junctions</a> when symlink creation is not permitted, but these junctions use absolute paths, so the resulting output may not be relocatable.</li>
</ul>
</blockquote>
<p>If a root path is not found when <code>next build</code> or <code>next dev</code> starts, a warning will be issued, unless <code>ignoreIfMissing</code> is set to <code>true</code> (defaults to <code>false</code>).</p>
<p>To ensure portability of your configuration across a variety of platforms, including Windows, a root name must meet all of these requirements:</p>
<ul>
<li>It contains 1 to 40 characters.</li>
<li>Each character must be an ASCII letter (<code>a-z</code> or <code>A-Z</code>), a digit (<code>0-9</code>), an underscore (<code>_</code>), or a hyphen (<code>-</code>).</li>
<li>It is not a Windows device name.</li>
<li>It does not duplicate an earlier name under ASCII case-insensitive comparison.</li>
</ul>
<p>To avoid ambiguous references to files, additional roots may not overlap <code>turbopack.root</code> or one another. This means an additional root cannot be inside <code>turbopack.root</code> or contain it. For example, configuring both <code>foo/</code> and <code>foo/bar/</code> as additional roots would produce a warning, and the overlapping additional root will be ignored.</p>
<p>Additional roots change Next.js's <a href="#/docs/app/api-reference/config/next-config-js/output#turbopack-nft-extensions"><code>trace format</code></a>.</p>
<p>When using <a href="#/docs/app/api-reference/config/next-config-js/output#automatically-copying-traced-files"><code>output: "standalone"</code></a>, unbundled files stored in these additional roots will be copied to a subdirectory of the output directory named after the root. For roots configured in <code>next.config.js</code>, this is the configured name with an <code>@</code> prefix (e.g. <code>next_additional_roots/@linkedPackages</code>).</p>
<h4 id="global-virtual-store">Global virtual store</h4>
<p>Some package managers can install packages into a global virtual store outside of the project. Set <code>experimental.turbopackDetectGlobalVirtualStore</code> to <code>true</code> to detect the store and add it as an additional root named <code>gvs</code>. Currently, only pnpm 11 or later with the <a href="https://pnpm.io/global-virtual-store">global virtual store</a> enabled is supported.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  experimental: {
    turbopackDetectGlobalVirtualStore: true,
  },
}</code></pre>
<p>Next.js reads the <code>virtualStoreDir</code> in <code>node_modules/.modules.yaml</code>, searching from the project directory up to <code>turbopack.root</code>. The root is only added when the store is outside of <code>turbopack.root</code>.</p>
<h3 id="configuring-webpack-loaders">Configuring webpack loaders</h3>
<p>If you need loader support beyond what's built in, many webpack loaders already work with Turbopack. There are currently some limitations:</p>
<ul>
<li>Only a core subset of the webpack loader API is implemented. Currently, there is enough coverage for some popular loaders, and we'll expand our API support in the future.</li>
<li>Options passed to webpack loaders must be plain JavaScript primitives, objects, and arrays. For example, it's not possible to pass <code>require()</code> plugin modules as option values.</li>
</ul>
<p>To configure loaders, add the names of the loaders you've installed and any options in <code>next.config.js</code>, mapping file extensions to a list of loaders. Rules are evaluated in order.</p>
<p>Here is an example below using the <a href="https://www.npmjs.com/package/@svgr/webpack"><code>@svgr/webpack</code></a> loader, which enables importing <code>.svg</code> files and rendering them as React components.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  turbopack: {
    rules: {
      '*.svg': {
        loaders: ['@svgr/webpack'],
        as: '*.js',
      },
    },
  },
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Globs used in the <code>rules</code> object match based on file name, unless the glob contains a <code>/</code> character, which will cause it to match based on the full project-relative file path. Windows file paths are normalized to use unix-style <code>/</code> path separators.</p>
<p>Turbopack uses a modified version of the <a href="https://docs.rs/globset/latest/globset/">Rust <code>globset</code> library</a>.</p>
<p><code>as</code> renames the file for rule matching. The <code>*</code> stands for the original file name, so <code>as: '*.js'</code> makes <code>icon.svg</code> be treated as <code>icon.svg.js</code>. When <code>as</code> has one leading <code>*</code> followed by a suffix the file name already ends with, the name is kept as is. For example, <code>as: '*.css'</code> on a <code>'*.css'</code> rule leaves <code>styles.module.css</code> unchanged, so it's still handled as a <a href="#/docs/app/getting-started/css#css-modules">CSS Module</a>.</p>
</blockquote>
<p>You can use <code>as</code> without <code>loaders</code>. For example, a rule like <code>'*.custom': { as: '*.js' }</code> lets Turbopack match rules against the new file name without changing the file contents.</p>
<p>For loaders that require configuration options, you can use an object format instead of a string:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  turbopack: {
    rules: {
      '*.svg': {
        loaders: [
          {
            loader: '@svgr/webpack',
            options: {
              icon: true,
            },
          },
        ],
        as: '*.js',
      },
    },
  },
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Prior to Next.js version 13.4.4, <code>turbopack.rules</code> was named <code>turbo.loaders</code> and only accepted file extensions like <code>.mdx</code> instead of <code>*.mdx</code>.</p>
</blockquote>
<h3 id="advanced-webpack-loader-conditions">Advanced webpack loader conditions</h3>
<p>You can further restrict where a loader runs using the advanced <code>condition</code> syntax:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  turbopack: {
    rules: {
      // '*' will match all file paths, but we restrict where our
      // rule runs with a condition.
      '*': {
        condition: {
          all: [
            // 'foreign' is a built-in condition.
            { not: 'foreign' },
            // 'path' can be a RegExp or a glob string. A RegExp matches
            // anywhere in the full project-relative file path.
            { path: /^img\\/[0-9]{3}\\// },
            {
              any: [
                { path: '*.svg' },
                // 'query' matches anywhere in the full query string,
                // which can be empty, or start with \`?\`.
                { query: /[?&amp;]svgr(?=&amp;|$)/ },
                // 'content' is always a RegExp, and can match
                // anywhere in the file.
                { content: /\\&lt;svg\\W/ },
              ],
            },
          ],
        },
        loaders: ['@svgr/webpack'],
        as: '*.js',
      },
    },
  },
}</code></pre>
<ul>
<li>Supported boolean operators are <code>{all: [...]}</code>, <code>{any: [...]}</code> and <code>{not: ...}</code>.</li>
<li>Supported customizable operators are <code>{path: string | RegExp}</code>, <code>{content: RegExp}</code>, <code>{query: string | RegExp}</code>, and <code>{contentType: string | RegExp}</code>. If multiple operators are specified in the same object, it acts as an implicit <code>and</code>.<ul>
<li><code>path</code> matches against the project-relative file path. A string is treated as a glob pattern, while a RegExp can be used to match the path partially.</li>
<li><code>content</code> matches anywhere in the file content.</li>
<li><code>query</code> matches the import's query string (e.g., <code>?foo</code> in <code>import './file?foo'</code>). A string must match exactly, while a RegExp can be used to match the query string partially.</li>
<li><code>contentType</code> matches the MIME content type of the resource (e.g., from data URLs like <code>data:text/plain,...</code>). A string is treated as a glob pattern (e.g., <code>text/*</code>, <code>image/*</code>), while a RegExp can be used to match the content type partially.</li>
</ul>
</li>
</ul>
<p>In addition, a number of built-in conditions are supported:</p>
<ul>
<li><code>browser</code>: Matches code that will execute on the client. Server code can be matched using <code>{not: 'browser'}</code>.</li>
<li><code>foreign</code>: Matches code in <code>node_modules</code>, as well as some Next.js internals. Usually you'll want to restrict loaders to <code>{not: 'foreign'}</code>. This can improve performance by reducing the number of files the loader is invoked on.</li>
<li><code>development</code>: Matches when using <code>next dev</code>.</li>
<li><code>production</code>: Matches when using <code>next build</code>.</li>
<li><code>node</code>: Matches code that will run on the default Node.js runtime.</li>
<li><code>edge-light</code>: Matches code that will run on the <a href="#/docs/app/api-reference/edge">Edge runtime</a> (deprecated).</li>
</ul>
<p>Rules can be an object or an array of objects. An array is often useful for modeling disjoint conditions:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  turbopack: {
    rules: {
      '*.svg': [
        {
          condition: 'browser',
          loaders: ['@svgr/webpack'],
          as: '*.js',
        },
        {
          condition: { not: 'browser' },
          loaders: [require.resolve('./custom-svg-loader.js')],
          as: '*.js',
        },
      ],
    },
  },
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Matching rules are executed in order until Turbopack determines the module type.</p>
</blockquote>
<h3 id="module-types">Module types</h3>
<p>You can set the module type directly without using a loader. This is useful for changing how files are processed, similar to webpack's <a href="https://webpack.js.org/configuration/module/#ruletype"><code>type</code></a> option.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  turbopack: {
    rules: {
      '*.svg': {
        type: 'asset',
      },
    },
  },
}</code></pre>
<p>When using <code>type: 'asset'</code>, importing the file returns its URL:</p>
<pre data-lang='tsx title="app/page.tsx"'><code>import svgUrl from './icon.svg'

export default function Page() {
  return &lt;img src={svgUrl} alt="Icon" /&gt;
}</code></pre>
<p>When you combine <code>type</code> with <code>loaders</code>, the loaders in that rule run first. To process a file or loader output as JavaScript, choose based on whether other rules should apply:</p>
<ul>
<li><code>as: '*.js'</code> renames the file for rule matching. Turbopack starts rule matching again with the new file name, so other matching rules can run.</li>
<li><code>type: 'ecmascript'</code> selects the JavaScript module type directly. Turbopack does not evaluate any further rules for that module.</li>
</ul>
<p>Available module types:</p>
<table>
<thead>
<tr>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>asset</code></td>
<td>Emit file and return URL (like webpack <code>asset/resource</code>)</td>
</tr>
<tr>
<td><code>ecmascript</code></td>
<td>Process as JavaScript</td>
</tr>
<tr>
<td><code>typescript</code></td>
<td>Process as TypeScript</td>
</tr>
<tr>
<td><code>css</code></td>
<td>Process as CSS</td>
</tr>
<tr>
<td><code>css-module</code></td>
<td>Process as CSS module</td>
</tr>
<tr>
<td><code>json</code></td>
<td>Parse as JSON and export it</td>
</tr>
<tr>
<td><code>wasm</code></td>
<td>Process as WebAssembly</td>
</tr>
<tr>
<td><code>node</code></td>
<td>Process as a native Node.js addon</td>
</tr>
<tr>
<td><code>raw</code></td>
<td>Export the contents as a string (an alias of <code>text</code>)</td>
</tr>
<tr>
<td><code>text</code></td>
<td>Export the contents as a string</td>
</tr>
<tr>
<td><code>bytes</code></td>
<td>Export the contents as a <code>Uint8Array</code></td>
</tr>
</tbody></table>
<h3 id="inline-loader-configuration-with-import-attributes">Inline loader configuration with import attributes</h3>
<p>You can apply a Turbopack loader to an individual import using the <code>with</code> clause (import attributes). This is specified per-import rather than globally via <code>turbopack.rules</code>.</p>
<p>This is useful when you want to apply a loader to a specific import without affecting all files of that type.</p>
<pre data-lang='tsx title="app/page.tsx"'><code>// Apply a raw loader to import a .txt file as a JavaScript module
import rawText from '../data.txt' with { turbopackLoader: 'raw-loader', turbopackAs: '*.js' }

export default function Page() {
  return &lt;p&gt;{rawText}&lt;/p&gt;
}</code></pre>
<p>The following import attributes are supported:</p>
<table>
<thead>
<tr>
<th>Attribute</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>turbopackLoader</code></td>
<td>The loader to apply (e.g. <code>'raw-loader'</code>).</td>
</tr>
<tr>
<td><code>turbopackLoaderOptions</code></td>
<td>JSON string of loader options (e.g. <code>'{"search":"X","replace":"Y"}'</code>).</td>
</tr>
<tr>
<td><code>turbopackAs</code></td>
<td>Rename pattern for the output (same as <code>turbopack.rules[].as</code>). For example, <code>'*.js'</code> treats the loader output as JavaScript.</td>
</tr>
<tr>
<td><code>turbopackModuleType</code></td>
<td>Set the module type for the output (same as <code>turbopack.rules[].type</code>).</td>
</tr>
</tbody></table>
<p>Loaders with options pass a JSON-encoded string via <code>turbopackLoaderOptions</code>:</p>
<pre data-lang='tsx title="app/page.tsx"'><code>import value from '../data.js' with { turbopackLoader: 'string-replace-loader', turbopackLoaderOptions: '{"search":"PLACEHOLDER","replace":"replaced value"}' }</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Import attributes with <code>turbopackLoader</code> are Turbopack-specific and are not supported by webpack. This feature requires the <code>with</code> keyword (not <code>assert</code>) in your import statements.</p>
</blockquote>
<h3 id="resolving-aliases">Resolving aliases</h3>
<p>Turbopack can be configured to modify module resolution through aliases, similar to webpack's <a href="https://webpack.js.org/configuration/resolve/#resolvealias"><code>resolve.alias</code></a> configuration.</p>
<p>To configure resolve aliases, map imported patterns to their new destination in <code>next.config.js</code>:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  turbopack: {
    resolveAlias: {
      underscore: 'lodash',
      mocha: { browser: 'mocha/browser-entry.js' },
    },
  },
}</code></pre>
<p>This aliases imports of the <code>underscore</code> package to the <code>lodash</code> package. In other words, <code>import underscore from 'underscore'</code> will load the <code>lodash</code> module instead of <code>underscore</code>.</p>
<p>Turbopack also supports conditional aliasing through this field, similar to Node.js' <a href="https://nodejs.org/docs/latest-v18.x/api/packages.html#conditional-exports">conditional exports</a>. At the moment only the <code>browser</code> condition is supported. In the case above, imports of the <code>mocha</code> module will be aliased to <code>mocha/browser-entry.js</code> when Turbopack targets browser environments.</p>
<h3 id="resolving-custom-extensions">Resolving custom extensions</h3>
<p>Turbopack can be configured to resolve modules with custom extensions, similar to webpack's <a href="https://webpack.js.org/configuration/resolve/#resolveextensions"><code>resolve.extensions</code></a> configuration.</p>
<p>To configure resolve extensions, use the <code>resolveExtensions</code> field in <code>next.config.js</code>:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  turbopack: {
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
<p>This overwrites the default resolve extensions with the provided list, so include every extension you still need. The defaults are <code>.tsx</code>, <code>.ts</code>, <code>.jsx</code>, <code>.js</code>, <code>.mjs</code>, and <code>.json</code>, and server-side resolution adds <code>.node</code> for native modules. Listing <code>.node</code> on the client is harmless, so a single list can cover both.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>This applies to your own source files. Imports resolved inside <code>node_modules</code> keep their own extension list and are not affected by this option.</p>
</blockquote>
<p>For more information and guidance for how to migrate your app to Turbopack from webpack, see <a href="https://turbo.build/pack/docs/migrating-from-webpack">Turbopack's documentation on webpack compatibility</a>.</p>
<h3 id="debug-ids">Debug IDs</h3>
<p>Turbopack can be configured to generate <a href="https://github.com/tc39/ecma426/blob/main/proposals/debug-id.md">debug IDs</a> in JavaScript bundles and source maps.</p>
<p>To configure debug IDs, use the <code>debugIds</code> field in <code>next.config.js</code>:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  turbopack: {
    debugIds: true,
  },
}</code></pre>
<p>The option automatically adds a polyfill for debug IDs to the JavaScript bundle to ensure compatibility. The debug IDs are available in the <code>globalThis._debugIds</code> global variable.</p>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>16.5.0</code></td>
<td><code>experimental.turbopackDetectGlobalVirtualStore</code> was added</td>
</tr>
<tr>
<td><code>16.5.0</code></td>
<td>Webpack loader <code>utils</code> and <code>fs.stat</code> are supported.</td>
</tr>
<tr>
<td><code>16.4.0</code></td>
<td><code>experimental.turbopackAdditionalRoots</code> was added</td>
</tr>
<tr>
<td><code>16.2.0</code></td>
<td><code>turbopackLoader</code> import attributes were added.</td>
</tr>
<tr>
<td><code>16.2.0</code></td>
<td><code>turbopack.rules.*.type</code> was added.</td>
</tr>
<tr>
<td><code>16.2.0</code></td>
<td><code>turbopack.rules.*.condition.contentType</code> was added.</td>
</tr>
<tr>
<td><code>16.2.0</code></td>
<td><code>turbopack.rules.*.condition.query</code> was added.</td>
</tr>
<tr>
<td><code>16.0.0</code></td>
<td><code>turbopack.debugIds</code> was added.</td>
</tr>
<tr>
<td><code>16.0.0</code></td>
<td><code>turbopack.rules.*.condition</code> was added.</td>
</tr>
<tr>
<td><code>15.3.0</code></td>
<td><code>experimental.turbo</code> is changed to <code>turbopack</code>.</td>
</tr>
<tr>
<td><code>13.0.0</code></td>
<td><code>experimental.turbo</code> introduced.</td>
</tr>
</tbody></table>
`
})
