registerDocument("/docs/pages/guides/upgrading/version-16", {
  ko: `<h2 id="use-a-coding-agent-recommended">코딩 에이전트 (추천)를 사용하십시오</h2>
<p>앱의 디렉터리에서 최신 업그레이드 CLI를 실행하십시오.</p>
<pre data-lang='bash title="Terminal"'><code>npx next@canary upgrade --agent=latest</code></pre>
<p>CLI는 Next.js 16 마이그레이션 가이드와 에이전트에 대한 codemod 명령을 준비하고, 변경 사항을 적용하고 앱을 확인하도록 요청합니다. 자세한 내용은 코딩 에이전트로 업그레이드하십시오. <a href="#/docs/app/guides/upgrading/agent-upgrade">↗ 코딩 에이전트로 업그레이드하기</a></p>
<h2 id="or-upgrade-manually">수동으로 또는 업그레이드</h2>
<p>수동으로 업그레이드는 순서에서 몇 단계, 따릅니다:</p>
<ol>
<li>AI Agent docs를 설정하면 코딩 에이전트를 지금 사용하거나 미래의 에이전트가 버전 일치된 docs에 접지를 원합니다. <a href="#/docs/pages/guides/upgrading/version-16#set-up-ai-agent-docs">↗ AI 에이전트 docs 설정</a></li>
<li>업그레이드 코드를 실행합니다. <a href="#/docs/pages/guides/upgrading/version-16#using-the-codemod">↗ Run the upgrade codemod</a></li>
<li>codemod를 실행하지 않는 경우, 수동 패키지를 설치합니다. <a href="#/docs/pages/guides/upgrading/version-16#install-packages-manually">↗ install packages manually</a></li>
<li>아래 끊는 변화를 계속하고 관련 검사를 실행하고 나머지 문제를 해결하십시오.</li>
</ol>
<h2 id="set-up-ai-agent-docs">AI 에이전트 docs 설정</h2>
<p>업그레이드하기 전에, 버전 일치 Next.js docs에서 <code>AGENTS.md</code>을 점하십시오. 따라서 코딩 에이전트는 나머지 단계와 함께 도움이 될 수 있습니다.</p>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@canary agents-md</code></pre>
<p>업그레이드 후, <code>node_modules/next/dist/docs/</code>에 설치된 버전과 묶음 docs의 <code>AGENTS.md</code> 점을 확인하십시오. <code>next dev</code>를 실행하면이 블록을 최신 상태로 유지하십시오. 설정이 .next-docs로 docs를 다운로드하면 디렉터리를 일단 참조하지 않는 것을 제거하십시오. 관리 블록 및 설정 세부 사항에 대한 <a href="#/docs/app/guides/ai-agents#version-matched-documentation">버전 일치 문서</a>를 참조하십시오.</p>
<h2 id="using-the-codemod">codemod를 사용하여</h2>
<p>Next.js 버전 16로 업데이트하려면 <code>upgrade</code> <a href="#/docs/app/guides/upgrading/codemods#160">codemod</a>를 사용할 수 있습니다.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm dlx @next/codemod@canary upgrade latest</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npx @next/codemod@canary upgrade latest</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn dlx @next/codemod@canary upgrade latest</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bunx @next/codemod@canary upgrade latest</code></pre>
<p><a href="#/docs/app/guides/upgrading/codemods#160">codemod</a>는 다음과 같은 것입니다:</p>
<ul>
<li><code>next.config.js</code>을 업데이트하여 새로운 <code>turbopack</code> 구성을 사용</li>
<li><code>next lint</code>에서 ESLint CLI로 마이그레이션</li>
<li><code>proxy</code>에 <code>middleware</code> 컨벤션을 deprecated에서 마이그레이션</li>
<li>안정화된 API에서 <code>unstable_</code> 접두사 제거</li>
<li>페이지와 레이아웃에서 <code>experimental_ppr</code> 루트 세그먼트 구성 제거</li>
</ul>
<p><code>upgrade</code> 코모드는 모든 마이그레이션 코모드를 실행하지 않습니다. 앱이 여전히 동기 <code>params</code>, <code>searchParams</code>, <code>cookies()</code>, <code>headers()</code> 또는 <code>draftMode()</code> 액세스를 Next.js 15 호환성 기간에서 사용한다면, 동기화 요청 APIs 코모드를 실행합니다.</p>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@canary next-async-request-api .</code></pre>
<h2 id="install-packages-manually">수동으로 패키지 설치</h2>
<p>수동으로 수행하려면 최신 Next.js 및 React 버전을 설치하십시오.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add next@latest react@latest react-dom@latest</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install next@latest react@latest react-dom@latest</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add next@latest react@latest react-dom@latest</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add next@latest react@latest react-dom@latest</code></pre>
<p>TypeScript를 사용한다면, 최신 버전으로 <code>@types/react</code> 및 <code>@types/react-dom</code>를 업그레이드하십시오.</p>
<h2 id="nodejs-runtime-and-browser-support">Node.js 런타임과 브라우저 지원</h2>
<table>
<thead>
<tr>
<th>Requirement</th>
<th>변경 / 세부 사항</th>
</tr>
</thead>
<tbody><tr>
<td>Node.js 20.9+</td>
<td>최소 버전 <code>20.9.0</code> (LTS); Node.js 18 이상 지원되지 않음</td>
</tr>
<tr>
<td>TypeScript 5+</td>
<td>최소 버전 <code>5.1.0</code></td>
</tr>
<tr>
<td>(주)디지</td>
<td>크롬 111+, 가장자리 111+, Firefox 111+, 사파리 16.4+</td>
</tr>
</tbody></table>
<h2 id="turbopack-by-default">기본적으로 Turbopack</h2>
<p>Next.js 16부터 Turbopack은 <code>next dev</code>과 <code>next build</code>로 기본적으로 안정적이며 사용</p>
<p>이전 <code>--turbopack</code> 또는 <code>--turbo</code>를 사용하여 터보팩을 활성화해야 했습니다.</p>
<pre data-lang='json title="package.json"'><code>{
  "scripts": {
    "dev": "next dev --turbopack",
    "build": "next build --turbopack",
    "start": "next start"
  }
}</code></pre>
<p>이것은 더 이상 필요하지 않습니다. <code>package.json</code> 스크립트를 업데이트 할 수 있습니다.</p>
<pre data-lang='json title="package.json"'><code>{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  }
}</code></pre>
<p>프로젝트가 사용자 정의 <code>webpack</code> 구성을 가지고 있다면 <code>next build</code> (현재 Turbopack을 기본적으로 사용)를 실행하면 빌드가 잘못 구성 문제를 방지하지 못합니다. <a href="#/docs/app/api-reference/config/next-config-js/webpack">↗ custom webpack</a></p>
<p>당신은이 주소를 몇 가지 다른 방법이 있습니다:</p>
<ul>
<li>Turbopack을 어쨌든 사용하십시오: <code>next build --turbopack</code>을 사용하여 Turbopack을 사용하여 빌드하고 <code>webpack</code> config를 무시하십시오.</li>
<li>Turbopack을 완전히 전환하십시오. <code>webpack</code> config를 Turbopack 호환 옵션으로 마이그레이션하십시오.</li>
<li>Webpack을 사용하려면 <code>--webpack</code> 플래그를 사용하여 Turbopack을 선택하고 Webpack을 빌드하십시오.</li>
</ul>
<blockquote>
<p>알아 두기</p>
<p><code>webpack</code> 구성이 발견되었기 때문에 실패 빌드를 볼 경우, 하나 스스로 정의하지 마십시오. 플러그인이 <code>webpack</code> 옵션 추가 될 가능성이 있습니다.</p>
</blockquote>
<h3 id="opting-out-of-turbopack">Turbopack에서 Opting</h3>
<p>Webpack을 계속 사용하려면 <code>--webpack</code> 플래그로 선택 할 수 있습니다. 예를 들어, 개발중인 Turbopack을 사용하지만 Webpack을 생산 빌드에 사용할 수 있습니다.</p>
<pre data-lang='json title="package.json"'><code>{
  "scripts": {
    "dev": "next dev",
    "build": "next build --webpack",
    "start": "next start"
  }
}</code></pre>
<p>개발 및 생산에 대한 Turbopack을 사용하는 것이 좋습니다. Turbopack으로 전환 할 수없는 경우이 스레드에 대한 의견을 제출하십시오. <a href="https://github.com/vercel/next.js/discussions/77721">↗ thread</a></p>
<h3 id="turbopack-configuration-location">Turbopack 구성 위치</h3>
<p><code>experimental.turbopack</code> 구성은 실험 중입니다.</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

// Next.js 15 - experimental.turbopack
const nextConfig: NextConfig = {
  experimental: {
    turbopack: {
      // options
    },
  },
}

export default nextConfig</code></pre>
<p>당신은 최고 수준의 <code>turbopack</code> 옵션으로 사용할 수 있습니다 :</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

// Next.js 16 - turbopack at the top level of nextConfig
const nextConfig: NextConfig = {
  turbopack: {
    // options
  },
}

export default nextConfig</code></pre>
<p><code>Turbopack</code> 구성 옵션을 검토해야 합니다. Next.js 16는 다양한 개선과 새로운 옵션을 소개합니다. 예를 들어: <a href="#/docs/app/api-reference/config/next-config-js/turbopack">↗ options</a></p>
<ul>
<li><a href="#/docs/app/api-reference/config/next-config-js/turbopack#advanced-webpack-loader-conditions">고급 Webpack 로더 조건</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/turbopack#debug-ids">debugIds</a></li>
</ul>
<h3 id="resolve-alias-fallback">해결 별명으로 fallback</h3>
<p>일부 프로젝트에서 클라이언트 측 코드는 Node.js 네이티브 모듈을 포함하는 파일을 가져올 수 있습니다. 이것은 <code>Module not found: Can't resolve 'fs'</code> 오류의 유형을 일으킬 것입니다.</p>
<p>이 일이 발생하면 클라이언트 측 번들가이 Node.js 네이티브 모듈을 참조하지 않도록 코드를 다시 설정해야 합니다.</p>
<p>그러나, 일부 경우에, 이것은 할 수 없습니다. Webpack에서 <code>resolve.fallback</code> 옵션은 일반적으로 오류를 침묵시키는 데 사용됩니다. Turbopack은 Turbopack.resolveAlias를 사용하여 유사한 옵션을 제공합니다. 이 경우, Turbopack을 브라우저에 요청할 때 빈 모듈을로드하십시오.</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  turbopack: {
    resolveAlias: {
      fs: {
        browser: './empty.ts', // We recommend to fix code imports before using this method
      },
    },
  },
}

export default nextConfig</code></pre>
<p>클라이언트 코드가 Node.js 네이티브 모듈을 사용하여 모듈에서 가져올 수 있도록 모듈을 재설치하는 것이 좋습니다.</p>
<h3 id="sass-node_modules-imports">Sass node_modules imports</h3>
<p>터보팩은 <code>node_modules</code>에서 Sass 파일을 가져다줍니다. Webpack이 유산 tilde (<code>~</code>) 접두사를 허용하면서 Turbopack은이 구문을지지 않습니다.</p>
<p>Webpack에서</p>
<pre data-lang='scss title="styles/globals.scss"'><code>@import '~bootstrap/dist/css/bootstrap.min.css';</code></pre>
<p>Turbopack에서</p>
<pre data-lang='scss title="styles/globals.scss"'><code>@import 'bootstrap/dist/css/bootstrap.min.css';</code></pre>
<p>가져오기을 변경하면 <code>turbopack.resolveAlias</code>을 사용할 수 있습니다. 예를 들어:</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  turbopack: {
    resolveAlias: {
      '~*': '*',
    },
  },
}

export default nextConfig</code></pre>
<h3 id="turbopack-file-system-caching">Turbopack 파일 시스템 캐싱</h3>
<p>Turbopack 스토어 컴파일러는 디스크에 틱을 갖는다., 다시 시작을 통해 훨씬 빠른 컴파일 시간을 할 수 있습니다. Filesystem 캐싱은 <code>next dev</code>와 <code>next build</code>에 기본적으로 활성화되어, <code>experimental.turbopackFileSystemCacheForDev</code> 및 <code>experimental.turbopackFileSystemCacheForBuild</code>를 통해. <a href="#/docs/app/api-reference/config/next-config-js/turbopackFileSystemCache">Turbopack FileSystem Caching</a>을 참조하여 구성하거나 비활성화하십시오.</p>
<h2 id="react-compiler-support">React Compiler Support</h2>
<p>React Compiler의 내장 지원은 React Compiler의 1.0 릴리스를 따르는 Next.js 16에서 안정됩니다. React Compiler는 컴포넌트를 자동으로 제거하고, 0 수동 코드 변경으로 불필요한 렌더링을 줄여줍니다.</p>
<p><code>reactCompiler</code> 구성 옵션은 <code>experimental</code>에서 안정된 상태로 홍보되었습니다. 기본적으로 다른 애플리케이션 유형의 빌드 성능 데이터를 계속 수집하는 것은 불가능합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactCompiler: true,
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
}

module.exports = nextConfig</code></pre>
<p>React Compiler 플러그인의 최신 버전을 설치하십시오:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add -D babel-plugin-react-compiler</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install -D babel-plugin-react-compiler</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add -D babel-plugin-react-compiler</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add -D babel-plugin-react-compiler</code></pre>
<blockquote>
<p>알아 두기</p>
<p>React Compiler가 Babel에 의존할 때 개발 및 빌드에서 컴파일 시간을 더 높일 수 있습니다.</p>
</blockquote>
<h2 id="middleware-to-proxy"><code>middleware</code>에서 <code>proxy</code></h2>
<p><code>middleware</code> 파일명은 deprecated이며, <code>proxy</code>로 이름을 변경하여 네트워크 경계와 라우팅 초점을 명확하게 합니다.</p>
<p>가장자리 실행 시간은 프록시에서 지원되지 않습니다. 프록시 실행 시간은 <code>nodejs</code>이며, 구성할 수 없습니다. 가장자리 런타임을 계속 사용하려면, 미들웨어를 사용하세요. 우리는 더 가장자리 런타임 지침으로 미성년자 릴리스에 따라 다를 것입니다.</p>
<pre data-lang='bash title="Terminal"'><code># Rename your middleware file
mv middleware.ts proxy.ts
# or
mv middleware.js proxy.js</code></pre>
<p><code>middleware</code>이라는 이름의 내보내기은 또한 deprecated. <code>proxy</code>에 당신의 기능을 이름을 바꾸십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="proxy.ts"'><code>export function proxy(request: Request) {}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>export function proxy(request) {}</code></pre>
<p>기본 내보내기을 사용하는 경우에도 <code>proxy</code>에 함수 이름을 변경하는 것이 좋습니다.</p>
<p><code>middleware</code> 이름을 포함 한 구성 플래그는 이름을 변경. 예를 들어, <code>skipMiddlewareUrlNormalize</code>는 이제 <code>skipProxyUrlNormalize</code>입니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  skipProxyUrlNormalize: true,
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  skipProxyUrlNormalize: true,
}

module.exports = nextConfig</code></pre>
<p>버전 16 <a href="#/docs/app/guides/upgrading/codemods#160">codemod</a>는 이 플래그를 업데이트 할 수 있습니다.</p>
<h2 id="nextimage-changes"><code>next/image</code> 변경</h2>
<h3 id="local-images-with-query-strings-breaking-change">Query Strings (Breaking changes)와 로컬 이미지</h3>
<p>쿼리 문자열을 가진 로컬 이미지 소스는 이제 <code>images.localPatterns.search</code> 구성을 사용하여 열악한 공격을 방지합니다.</p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Image from 'next/image'

export default function Page() {
  return &lt;Image src="/assets/photo?v=1" alt="Photo" width="100" height="100" /&gt;
}</code></pre>
<p>로컬 이미지로 쿼리 문자열을 사용하려면, 구성에 패턴을 추가:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    localPatterns: [
      {
        pathname: '/assets/**',
        search: '?v=1',
      },
    ],
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    localPatterns: [
      {
        pathname: '/assets/**',
        search: '?v=1',
      },
    ],
  },
}

module.exports = nextConfig</code></pre>
<h3 id="minimumcachettl-default-breaking-change"><code>minimumCacheTTL</code> 과태 (동반 변화)</h3>
<p><code>images.minimumCacheTTL</code>의 기본 값은 <code>60 seconds</code>에서 <code>4 hours</code> (14400 초)로 변경되었습니다. 캐시 제어 헤더없이 이미지의 유효성 비용을 줄일 수 있습니다.</p>
<p>일부 Next.js 사용자의 경우, 이미지 재검증은 종종 <code>cache-control</code> 헤더를 놓은 상류 소스 이미지가 자주 발생합니다. 이는 CPU 사용량과 비용을 증가하는 <code>60</code> 초마다 발생하는 재검증이 발생합니다.</p>
<p>대부분의 이미지가 종종 변경되지 않기 때문에,이 짧은 간격은 이상적이지 않습니다. 기본적으로 4 시간 설정은 기본적으로 더 튼튼한 캐시를 제공하지만, 필요한 경우 이미지가 몇 번 업데이트되도록합니다.</p>
<p>이전 행동이 필요한 경우 <code>minimumCacheTTL</code>을 낮은 값으로 변경하면 <code>60</code> 초로 다시 예시합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    minimumCacheTTL: 60,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    minimumCacheTTL: 60,
  },
}

module.exports = nextConfig</code></pre>
<h3 id="imagesizes-default-breaking-change"><code>imageSizes</code> 과태 (동반 변화)</h3>
<p>값 <code>16</code>은 기본 <code>images.imageSizes</code> 배열에서 제거되었습니다.</p>
<p>우리는 요청 분석에서보고 지금까지 16 픽셀 폭 이미지를 제공하는 매우 몇 가지 프로젝트를 발견했다. 이 설정을 제거하면 <code>next/image</code> 브라우저에 발송 <code>srcset</code> 속성의 크기를 줄일 수 있습니다.</p>
<p>16px 이미지를 지원해야 하는 경우</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
}

module.exports = nextConfig</code></pre>
<p>개발자 사용 부족보다는 16 픽셀의 폭 이미지가 더 적은 일반적이라고 믿고, <code>devicePixelRatio: 2</code> 실제로 retina 디스플레이에서 blurriness를 방지하기 위해 32px 이미지를 뚫기 때문에.</p>
<h3 id="qualities-default-breaking-change"><code>qualities</code> 과태 (동반 변화)</h3>
<p><code>images.qualities</code>의 기본 값은 <code>[75]</code>만 모든 특성을 허용하는 것으로 변경됩니다.</p>
<p>여러 품질 수준을 지원해야하는 경우:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    qualities: [50, 75, 100],
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    qualities: [50, 75, 100],
  },
}

module.exports = nextConfig</code></pre>
<p>이미지.qualities 배열에 포함되지 않은 품질 제안을 지정하면 품질은 image.qualities의 가장 가까운 값에 coerced 될 것입니다. 예를 들어, 위의 구성을 주어진 경우 80의 품질 prop은 75에 응합니다.</p>
<p>사용자 정의 이미지 품질을 검토합니다. 이미지에 필요한 값을 추가하십시오. <code>q</code>ualities, 및 테스트 직접 <code>/_next/image</code> 요청은 지원되지 않기 때문에 <code>q</code> 값이 <code>400</code>을 반환합니다.</p>
<h3 id="local-ip-restriction-breaking-change">지역 IP 제한 (Breaking 변화)</h3>
<p>새로운 보안 제한 블록 로컬 IP 최적화 기본적으로. <code>images.dangerouslyAllowLocalIP</code>을 <code>true</code> 전용 네트워크에서만 설정.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    dangerouslyAllowLocalIP: true, // Only for private networks
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    dangerouslyAllowLocalIP: true, // Only for private networks
  },
}

module.exports = nextConfig</code></pre>
<p>이것은 분할 호르몬 DNS를 가진 VPC에 Next.js를 호스팅할 때 필요한 것이고, 당신은 상태 400 나쁜 요구를 받게 됩니다.만 하면 SSRF 위험을 이해할 수 있습니다.</p>
<h3 id="maximum-redirects-breaking-change">최대 Redirects (브레킹 변경)</h3>
<p><code>images.maximumRedirects</code>의 기본은 최대 3개의 리디렉션으로 제한되어 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    maximumRedirects: 0, // Disable redirects
    // or
    maximumRedirects: 5, // Increase for edge cases
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    maximumRedirects: 0, // Disable redirects
    // or
    maximumRedirects: 5, // Increase for edge cases
  },
}

module.exports = nextConfig</code></pre>
<h3 id="nextlegacyimage-component-deprecated"><code>next/legacy/image</code> 컴포넌트 (deprecated)</h3>
<p><code>next/legacy/image</code> 컴포넌트가 deprecated. 대신 <code>next/image</code>를 사용합니다.</p>
<pre data-lang="tsx"><code>// Before
import Image from 'next/legacy/image'

// After
import Image from 'next/image'</code></pre>
<h3 id="imagesdomains-configuration-deprecated"><code>images.domains</code> 구성 (사전)</h3>
<p><code>images.domains</code> 구성은 deprecated입니다.</p>
<pre data-lang='js title="next.config.js"'><code>// image.domains is deprecated
module.exports = {
  images: {
    domains: ['example.com'],
  },
}</code></pre>
<p>향상된 보안을 위해 <code>images.remotePatterns</code>을 사용:</p>
<pre data-lang='js title="next.config.js"'><code>// Use image.remotePatterns instead
module.exports = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'example.com',
      },
    ],
  },
}</code></pre>
<h2 id="concurrent-dev-and-build">동시 <code>dev</code> 및 <code>build</code></h2>
<p><code>next dev</code>과 <code>next build</code>는 이제 별도의 출력 디렉터리를 사용하며 동시 실행을 가능하게 합니다. <code>next dev</code> 명령은 <code>.next/dev</code>로 출력됩니다.</p>
<p>또한, lockfile 메커니즘은 동일한 프로젝트에 여러 <code>next dev</code> 또는 <code>next build</code> 인스턴스를 방지합니다.</p>
<p>Turbopack tracing 명령은 다음과 같습니다. <a href="#/docs/app/guides/local-development#turbopack-tracing">↗ Turbopack tracing command</a></p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm next internal trace .next-profiles/trace-turbopack.bin</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npx next internal trace .next-profiles/trace-turbopack.bin</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn next internal trace .next-profiles/trace-turbopack.bin</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bunx next internal trace .next-profiles/trace-turbopack.bin</code></pre>
<h2 id="eslint-flat-config">ESLint Flat Config</h2>
<p><code>@next/eslint-plugin-next</code>은 이제 ESLint Flat Config 형식으로 기본으로, Legacy config 지원을 드롭 할 ESLint v10과 일치합니다.</p>
<p><a href="#/docs/app/api-reference/config/eslint#setup-eslint">@next/eslint-plugin-next</a> 플러그인에 대한 API 참조를 검토해야 합니다.</p>
<p>레거시 <code>.eslintrc</code> 형식을 사용한다면 평평한 구성 형식에 마이그레이션을 고려하십시오. 자세한 내용은 ESLint 마이그레이션 가이드를 참조하십시오. <a href="https://eslint.org/docs/latest/use/configure/migration-guide">↗ ESLint migration guide</a></p>
<h3 id="react-hooks-lint-rules">React Hooks lint 규칙</h3>
<p><code>eslint-config-next@16</code> 업그레이드 <code>eslint-plugin-react-hooks</code> v5에서 v7에 추천 규칙을 포함. v7 권장 설정은 <a href="https://react.dev/reference/eslint-plugin-react-hooks/lints/set-state-in-effect">react-hooks/set-state-in-effect</a>와 같은 오류로 추가 규칙을 활성화합니다. Next.js 15에 lint를 전달하는 코드는 변경없이 업그레이드 후 실패 할 수 있으며, 예를 들어 <code>setState</code> 마운트 효과에서 persisted 상태로 복원하는 클라이언트 컴포넌트를 호출합니다.</p>
<p>규칙을 침묵하는 대신 코드를 끊기.</p>
<p><code>localStorage</code>과 같은 브라우저 전용 상태에 대해서는 <code>next/dynamic</code> 및 <code>ssr: false</code>의 컴포넌트를로드하고 효과 대신 게으른 <code>useState</code> 초기화기에 값을 읽습니다. <a href="#/docs/pages/guides/lazy-loading#with-no-ssr">↗ next/dynamic and ssr: false</a></p>
<p>아직 마이그레이션 할 수없는 경우, ESLint config의 규칙의 심각도를 낮추거나 <code>// eslint-disable-next-line react-hooks/set-state-in-effect</code>과 단일 라인에서 비활성화하십시오. 위의 패턴 중 하나로 이동하기 위해 임시 및 계획 중 하나를 치료하십시오.</p>
<pre data-lang='js title="eslint.config.mjs"'><code>import { defineConfig } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'

const eslintConfig = defineConfig([
  ...nextVitals,
  {
    rules: {
      // Temporary: migrate effects that set state, then remove this override
      'react-hooks/set-state-in-effect': 'warn',
    },
  },
])

export default eslintConfig</code></pre>
<h2 id="scroll-behavior-override">스크롤 Behavior Override</h2>
<p>Next.js의 이전 버전에서 스크롤-비우어를 설정한 경우, CSS를 통해 <code>&lt;html&gt;</code> 요소에 매끄럽게 전 세계적으로 Next.js는 다음과 같이 SPA 경로 전환 중에 이것을 과도하게 할 것입니다.</p>
<ol>
<li><code>scroll-behavior</code>을 <code>auto</code>로 설정</li>
<li>탐색을 수행 (순위로 즉시 스크롤을 사용)</li>
<li>원래 <code>scroll-behavior</code> 값을 복원</li>
</ol>
<p>이 페이지 탐색은 항상 스냅 샷과 즉시 느꼈습니다. 심지어 페이지 탐색에 대한 부드러운 스크롤을 가능하게했다. 그러나이 조작은 특히 모든 탐색의 시작에 비싸 수 있습니다.</p>
<p>Next.js 16에서는 이 동작이 변경되었습니다. 기본적으로 Next.js는 더 이상 탐색 중에 <code>scroll-behavior</code> 설정을 무시하지 않습니다.</p>
<p>다음을 원하면.js가 이 override (이전의 기본 동작)을 수행하려면 <code>data-scroll-behavior="smooth"</code> 속성을 <code>&lt;html&gt;</code> 요소에 추가하십시오.</p>
<pre data-lang='tsx title="pages/_document.tsx"'><code>import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    &lt;Html lang="en" data-scroll-behavior="smooth"&gt;
      &lt;Head /&gt;
      &lt;body&gt;
        &lt;Main /&gt;
        &lt;NextScript /&gt;
      &lt;/body&gt;
    &lt;/Html&gt;
  )
}</code></pre>
<h2 id="performance-improvements">성능 개선</h2>
<p><code>next dev</code> 및 <code>next start</code> 명령에 대한 중요성 성능 최적화, 더 명확한 포맷으로 향상된 터미널 출력과 함께, 더 나은 오류 메시지, 향상된 성능 메트릭.</p>
<p>Next.js 16는 <code>next build</code> 출력에서 크기와 첫 번째 로드 JS 메트릭스를 제거합니다. React Server 컴포넌트를 사용하여 서버 중심 아키텍처에서 inaccurate가 될 수 있습니다. Turbopack과 Webpack 구현 모두 문제와 클라이언트 컴포넌트의 페이로드에 대한 계정으로 분해했다.</p>
<p>실제 경로 성능을 측정하는 가장 효과적인 방법은 <a href="https://developer.chrome.com/docs/lighthouse/overview">Chrome Lighthouse</a> 또는 Vercel Analytics와 같은 도구를 통해 Core Web Vitals 및 다운로드 리소스 크기에 중점을 둡니다.</p>
<h3 id="next-dev-config-load"><code>next dev</code> 설정로드</h3>
<p>이전 버전에서 다음 설정 파일은 개발 중 두 번로드되었습니다.</p>
<ul>
<li><code>next dev</code> 명령을 실행할 때</li>
<li><code>next dev</code> 명령이 Next.js 서버를 시작했을 때</li>
</ul>
<p><code>next dev</code> 명령이 Next.js 서버를 시작하려면 config 파일을 필요로하지 않기 때문에이효율이 높았습니다.</p>
<p>이 변경의 결과는 <code>next dev</code>을 실행하면 <code>process.argv</code>가 <code>'dev'</code>를 포함하면 Next.js 설정 파일에서 <code>false</code>를 반환합니다.</p>
<blockquote>
<p>알아 두기</p>
<p><code>typegen</code>, <code>build</code> 명령은 <code>process.argv</code>에서 여전히 볼 수 있습니다.</p>
</blockquote>
<p><code>next dev</code>에 측면 효과를 트리거하는 플러그인에 대한 특별히 중요합니다. 그 경우 <code>NODE_ENV</code>가 <code>development</code>로 설정되면 검사 할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>import { startServer } from 'docs-lib/dev-server'

const isDev = process.env.NODE_ENV === 'development'

if (isDev) {
  startServer()
}

const nextConfig = {
  /* Your config options */
}

module.exports = nextConfig</code></pre>
<p>또는, 구성이 로드되는 <a href="#/docs/app/api-reference/config/next-config-js#phase">phase</a>을 사용합니다.</p>
<h2 id="build-adapters-api-alpha">어댑터 API 구축 (alpha)</h2>
<p><a href="https://github.com/vercel/next.js/discussions/77740">Build Adapters RFC</a>를 따르고, Build Adapters API의 첫 번째 알파 버전이 사용할 수 있습니다.</p>
<p>어댑터를 빌드 프로세스에 훅을 사용자 정의 어댑터를 만들 수 있도록, 배포 플랫폼 및 사용자 정의 빌드 통합을 활성화 Next.js 구성 또는 프로세스 빌드 출력을 수정할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>const nextConfig = {
  experimental: {
    adapterPath: require.resolve('./my-adapter.js'),
  },
}

module.exports = nextConfig</code></pre>
<p><a href="#/docs/app/api-reference/config/next-config-js/adapterPath">adapterPath</a>은 16.2.0의 안정적이고 최고 수준의 옵션으로 승진했습니다. 현재 API 참조에 대한 <code>adapterPath</code>을 참조하십시오.</p>
<h2 id="modern-sass-api">현대 Sass API</h2>
<p><code>sass-loader</code>은 현대 Sass 구문과 새로운 기능을 지원하는 v16에 범프되었습니다. <a href="https://sass-lang.com/documentation/js-api/#md:usage">↗ modern Sass syntax</a></p>
<h2 id="removals">제거</h2>
<p>이 기능은 이전에 deprecated 였고 이제 제거되었습니다.</p>
<h3 id="amp-support">AMP 지원</h3>
<p>AMP 채택은 크게 감소하고, 이 특징을 유지해서 프레임워크에 복잡성을 추가합니다. 모든 AMP API 및 구성은 제거되었습니다:</p>
<ul>
<li><code>amp</code> 구성에서 다음 설정 파일</li>
<li><code>next/amp</code> 훅 가져 오기 및 사용 (<code>useAmp</code>)</li>
</ul>
<pre data-lang="tsx"><code>// Removed
import { useAmp } from 'next/amp'

// Removed
export const config = { amp: true }</code></pre>
<ul>
<li><code>export const config = { amp: true }</code> 페이지에서</li>
</ul>
<pre data-lang='js title="next.config.js"'><code>const nextConfig = {
  // Removed
  amp: {
    canonicalBase: 'https://example.com',
  },
}

module.exports = nextConfig</code></pre>
<p>AMP가 여전히 사용 사례에 필요한 경우 평가. 대부분의 성능 혜택은 Next.js의 내장 최적화 및 현대 웹 표준을 통해 달성 될 수 있습니다.</p>
<h3 id="next-lint-command"><code>next lint</code> 명령</h3>
<p><code>next lint</code> 명령이 제거되었습니다. Biome 또는 ESLint를 직접 사용하십시오. <code>next build</code>는 더 이상 linting을 실행하지 않습니다.</p>
<p>codemod는 automate 마이그레이션을 사용할 수 있습니다.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm dlx @next/codemod@canary next-lint-to-eslint-cli .</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npx @next/codemod@canary next-lint-to-eslint-cli .</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn dlx @next/codemod@canary next-lint-to-eslint-cli .</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bunx @next/codemod@canary next-lint-to-eslint-cli .</code></pre>
<p>다음의 <code>eslint</code> 옵션.js 설정 파일도 제거됩니다.</p>
<pre data-lang='js title="next.config.mjs"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  // No longer supported
  // eslint: {},
}

export default nextConfig</code></pre>
<h3 id="runtime-configuration">Runtime Configuration</h3>
<p><code>serverRuntimeConfig</code> 및 <code>publicRuntimeConfig</code>가 제거되었습니다. 대신 환경 변수를 사용하십시오.</p>
<p>(Next.js 15) 이전에</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  serverRuntimeConfig: {
    dbUrl: process.env.DATABASE_URL,
  },
  publicRuntimeConfig: {
    apiUrl: '/api',
  },
}</code></pre>
<pre data-lang='tsx title="pages/index.tsx"'><code>import getConfig from 'next/config'

export default function Page() {
  const { publicRuntimeConfig } = getConfig()
  return &lt;p&gt;API URL: {publicRuntimeConfig.apiUrl}&lt;/p&gt;
}</code></pre>
<p>(Next.js 16) 이후</p>
<p>서버 전용 값의 경우, Server 컴포넌트에서 직접 액세스 환경 변수:</p>
<pre data-lang='tsx title="app/page.tsx"'><code>async function fetchData() {
  const dbUrl = process.env.DATABASE_URL
  // Use for server-side operations only
  return await db.query(dbUrl, 'SELECT * FROM users')
}

export default async function Page() {
  const data = await fetchData()
  return &lt;div&gt;{/* render data */}&lt;/div&gt;
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><a href="#/docs/app/api-reference/config/next-config-js/taint">taint API</a>를 사용하여 실수로 민감한 서버 값을 클라이언트 컴포넌트로 전달합니다.</p>
</blockquote>
<p>클라이언트 접근 가능한 값을 위해, <code>NEXT_PUBLIC_</code> 접두사를 사용하십시오:</p>
<pre data-lang='bash title=".env.local"'><code>NEXT_PUBLIC_API_URL="/api"</code></pre>
<pre data-lang='tsx title="app/components/client-component.tsx"'><code>'use client'

export default function ClientComponent() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL
  return &lt;p&gt;API URL: {apiUrl}&lt;/p&gt;
}</code></pre>
<p>환경 변수를 보장하기 위해 runtime (Build time에서 번들하지 않음)에서 읽을 수 있으며 <code>process.env</code>에서 읽기 전에 <a href="#/docs/app/api-reference/functions/connection">connection()</a> 기능을 사용합니다.</p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { connection } from 'next/server'

export default async function Page() {
  await connection()
  const config = process.env.RUNTIME_CONFIG
  return &lt;p&gt;{config}&lt;/p&gt;
}</code></pre>
<p>환경 변수에 대해 자세히 알아보세요. <a href="#/docs/app/guides/environment-variables">↗ environment variables</a></p>
<h3 id="devindicators-options"><code>devIndicators</code> 옵션</h3>
<p>다음 옵션은 <a href="#/docs/app/api-reference/config/next-config-js/devIndicators">devIndicators</a>에서 제거되었습니다.</p>
<ul>
<li><code>appIsrStatus</code></li>
<li><code>buildActivity</code></li>
<li><code>buildActivityPosition</code></li>
</ul>
<p>표시는 그대로 유지됩니다.</p>
<h2 id="troubleshooting">Troubleshooting</h2>
<h3 id="installation-fails-after-upgrading-to-react-19">설치는 React 19로 업그레이드 한 후 실패</h3>
<ul>
<li>React Recovery 체크리스트를 따르십시오. <a href="#/docs/app/guides/upgrading/version-15#installation-fails-after-upgrading-to-react-19">↗ React recovery checklist</a></li>
</ul>
<h3 id="installation-fails-after-upgrading-eslint">설치는 ESLint를 업그레이드 한 후 실패</h3>
<p>Next.js 16는 <code>next lint</code>을 제거하지만 ESLint CLI에 마이그레이션은 ESLint가 필요하지 않습니다. <code>eslint-config-next@16</code>는 ESLint 9 이상, <code>eslint-config-next@16.4.0</code> 이상이 ESLint 10을 지원합니다. 기존의 lint 구성이 <code>eslint-config-next@16</code>를 사용하지 않는 경우, 호환 ESLint 버전을 유지할 수 있습니다.</p>
<ul>
<li>ESLint 업그레이드가 피어 의존성 충돌을 발생하면 이전 lint 구성과 함께 <code>eslint</code>, <code>eslint-config-next</code> 및 <code>@next/eslint-plugin-next</code> (현재)의 이전 호환 버전을 복원합니다.</li>
<li>설치가 중단되면 <code>--skip-eslint-upgrade</code>과 동일한 정확한 대상을 재시동하여 수리 된 쐐기 스택을 보존하고 힌트 코모를 건너 뛰십시오. Next.js가 이미 표적에 일치하면 종속을 설치하고 개별적으로 중단 된 마이그레이션을 완료합니다. 보존된 구성과 호환되는 ESLint CLI 명령을 가진 <code>next lint</code> 스크립트를 대체합니다. 설치 및 lint 패스를 확인합니다.</li>
</ul>
<h2 id="review-migration-checklist">검토 마이그레이션 체크리스트</h2>
<p>앱과 관련된 변경 사항을 적용한 후, 이 작업을 완료하기 전에 이러한 작업 항목을 검토하십시오.</p>
<ul>
<li>이 가이드의 Node.js, TypeScript 및 React 요구사항을 충족합니다.</li>
<li>개발 및 빌드 스크립트는 플러그인, 로더, 별명, 영향을 포함한 효과적인 번들 구성에 동의하고 Sass 가져 오기.</li>
<li>Middleware 및 프록시 변경은 필수 실행 시간과 여정을 보존합니다. Edge Middleware는 프록시로 장님으로 이름이 바뀌지 않습니다.</li>
<li>이미지 요청은 문서화 된 제한 및 기본에 따라 성공하며 의도한 품질을 보존합니다.</li>
<li>캐시 API 호출은 문서 서명과 세만화를 따르는 것입니다. React Compiler 및 Cache 컴포넌트는 업그레이드를 완료하기 위해 단순히 활성화되지 않습니다.</li>
<li>제거된 API 및 구성에는 남아있는 소비자가 없습니다. 실행 시간 구성 교체는 서버와 클라이언트 가시성 및 필수 평가 시간을 보존합니다.</li>
<li>스크립트와 CI는 더 이상 <code>next lint</code>을 호출하지 않습니다. 앱이 필요한 경우 리딩은 별도로 실행됩니다.</li>
<li>Lint는 <code>eslint-config-next@16</code>을 사용하여 React Hooks 규칙을 새로 활성화합니다. <code>eslint-plugin-react-hooks</code> v7. 어떤 규칙을 다운 그레이드 또는 비활성화하면 임시, 추적 예외입니다.</li>
<li>앱의 지원된 체크 및 영향을 받던 실행 시간 행동 패스. 녹색 빌드는 단독으로 실행 시간 발견을 닫지 않습니다.</li>
</ul>
`,
  en: `<h2 id="use-a-coding-agent-recommended">Use a coding agent (recommended)</h2>
<p>Run the latest upgrade CLI from your app's directory:</p>
<pre data-lang='bash title="Terminal"'><code>npx next@canary upgrade --agent=latest</code></pre>
<p>The CLI prepares the Next.js 16 migration guides and codemod command for the agent, then asks it to apply the changes and verify the app. See <a href="#/docs/app/guides/upgrading/agent-upgrade">Upgrade with a coding agent</a> for details.</p>
<h2 id="or-upgrade-manually">Or upgrade manually</h2>
<p>Upgrading manually follows a few steps, in order:</p>
<ol>
<li><a href="#/docs/pages/guides/upgrading/version-16#set-up-ai-agent-docs">Set up AI agent docs</a> if you use a coding agent now or want future agent work grounded in version-matched docs.</li>
<li><a href="#/docs/pages/guides/upgrading/version-16#using-the-codemod">Run the upgrade codemod</a>.</li>
<li>If you prefer not to run the codemod, <a href="#/docs/pages/guides/upgrading/version-16#install-packages-manually">install packages manually</a>.</li>
<li>Continue through the breaking changes below, run the relevant checks, and fix any remaining issues.</li>
</ol>
<h2 id="set-up-ai-agent-docs">Set up AI agent docs</h2>
<p>Before upgrading, point <code>AGENTS.md</code> at version-matched Next.js docs so a coding agent can help with the remaining steps:</p>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@canary agents-md</code></pre>
<p>After upgrading, check that <code>AGENTS.md</code> points at the docs bundled with the installed version in <code>node_modules/next/dist/docs/</code>. Running <code>next dev</code> keeps this block up to date. If the setup downloaded docs into <code>.next-docs/</code>, remove that directory once nothing references it. See <a href="#/docs/app/guides/ai-agents#version-matched-documentation">Version-matched documentation</a> for the managed block and setup details.</p>
<h2 id="using-the-codemod">Using the codemod</h2>
<p>To update to Next.js version 16, you can use the <code>upgrade</code> <a href="#/docs/app/guides/upgrading/codemods#160">codemod</a>:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm dlx @next/codemod@canary upgrade latest</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npx @next/codemod@canary upgrade latest</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn dlx @next/codemod@canary upgrade latest</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bunx @next/codemod@canary upgrade latest</code></pre>
<p>The <a href="#/docs/app/guides/upgrading/codemods#160">codemod</a> is able to:</p>
<ul>
<li>Update <code>next.config.js</code> to use the new <code>turbopack</code> configuration</li>
<li>Migrate from <code>next lint</code> to the ESLint CLI</li>
<li>Migrate from deprecated <code>middleware</code> convention to <code>proxy</code></li>
<li>Remove <code>unstable_</code> prefix from stabilized APIs</li>
<li>Remove <code>experimental_ppr</code> Route Segment Config from pages and layouts</li>
</ul>
<p>The <code>upgrade</code> codemod does not run every migration codemod. If your app still uses synchronous <code>params</code>, <code>searchParams</code>, <code>cookies()</code>, <code>headers()</code>, or <code>draftMode()</code> access from the Next.js 15 compatibility period, also run the async Request APIs codemod:</p>
<pre data-lang='bash title="Terminal"'><code>npx @next/codemod@canary next-async-request-api .</code></pre>
<h2 id="install-packages-manually">Install packages manually</h2>
<p>If you prefer to do it manually, install the latest Next.js and React versions:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add next@latest react@latest react-dom@latest</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install next@latest react@latest react-dom@latest</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add next@latest react@latest react-dom@latest</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add next@latest react@latest react-dom@latest</code></pre>
<p>If you are using TypeScript, ensure you also upgrade <code>@types/react</code> and <code>@types/react-dom</code> to their latest versions.</p>
<h2 id="nodejs-runtime-and-browser-support">Node.js runtime and browser support</h2>
<table>
<thead>
<tr>
<th>Requirement</th>
<th>Change / Details</th>
</tr>
</thead>
<tbody><tr>
<td>Node.js 20.9+</td>
<td>Minimum version now <code>20.9.0</code> (LTS); Node.js 18 no longer supported</td>
</tr>
<tr>
<td>TypeScript 5+</td>
<td>Minimum version now <code>5.1.0</code></td>
</tr>
<tr>
<td>Browsers</td>
<td>Chrome 111+, Edge 111+, Firefox 111+, Safari 16.4+</td>
</tr>
</tbody></table>
<h2 id="turbopack-by-default">Turbopack by default</h2>
<p>Starting with <strong>Next.js 16</strong>, Turbopack is stable and used by default with <code>next dev</code> and <code>next build</code></p>
<p>Previously you had to enable Turbopack using <code>--turbopack</code>, or <code>--turbo</code>.</p>
<pre data-lang='json title="package.json"'><code>{
  "scripts": {
    "dev": "next dev --turbopack",
    "build": "next build --turbopack",
    "start": "next start"
  }
}</code></pre>
<p>This is no longer necessary. You can update your <code>package.json</code> scripts:</p>
<pre data-lang='json title="package.json"'><code>{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  }
}</code></pre>
<p>If your project has a <a href="#/docs/app/api-reference/config/next-config-js/webpack">custom <code>webpack</code></a> configuration and you run <code>next build</code> (which now uses Turbopack by default), the build will <strong>fail</strong> to prevent misconfiguration issues.</p>
<p>You have a few different ways to address this:</p>
<ul>
<li><strong>Use Turbopack anyway:</strong> Run with <code>next build --turbopack</code> to build using Turbopack and ignore your <code>webpack</code> config.</li>
<li><strong>Switch to Turbopack fully:</strong> Migrate your <code>webpack</code> config to Turbopack-compatible options.</li>
<li><strong>Keep using Webpack:</strong> Use the <code>--webpack</code> flag to opt out of Turbopack and build with Webpack.</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>If you see failing builds because a <code>webpack</code> configuration was found, but you don't define one yourself, it is likely that a plugin is adding a <code>webpack</code> option</p>
</blockquote>
<h3 id="opting-out-of-turbopack">Opting out of Turbopack</h3>
<p>If you need to continue using Webpack, you can opt out with the <code>--webpack</code> flag. For example, to use Turbopack in development but Webpack for production builds:</p>
<pre data-lang='json title="package.json"'><code>{
  "scripts": {
    "dev": "next dev",
    "build": "next build --webpack",
    "start": "next start"
  }
}</code></pre>
<p>We recommend using Turbopack for development and production. Submit a comment to this <a href="https://github.com/vercel/next.js/discussions/77721">thread</a>, if you are unable to switch to Turbopack.</p>
<h3 id="turbopack-configuration-location">Turbopack configuration location</h3>
<p>The <code>experimental.turbopack</code> configuration is out of experimental.</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

// Next.js 15 - experimental.turbopack
const nextConfig: NextConfig = {
  experimental: {
    turbopack: {
      // options
    },
  },
}

export default nextConfig</code></pre>
<p>You can use it as a top-level <code>turbopack</code> option:</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

// Next.js 16 - turbopack at the top level of nextConfig
const nextConfig: NextConfig = {
  turbopack: {
    // options
  },
}

export default nextConfig</code></pre>
<p>Make sure to review the <code>Turbopack</code> configuration <a href="#/docs/app/api-reference/config/next-config-js/turbopack">options</a>. <strong>Next.js 16</strong> introduces various improvements and new options, for example:</p>
<ul>
<li><a href="#/docs/app/api-reference/config/next-config-js/turbopack#advanced-webpack-loader-conditions">Advanced Webpack loader conditions</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/turbopack#debug-ids">debugIds</a></li>
</ul>
<h3 id="resolve-alias-fallback">Resolve alias fallback</h3>
<p>In some projects, client-side code may import files containing Node.js native modules. This will cause <code>Module not found: Can't resolve 'fs'</code> type of errors.</p>
<p>When this happens, you should refactor your code so that your client-side bundles do not reference these Node.js native modules.</p>
<p>However, in some cases, this might not be possible. In Webpack the <code>resolve.fallback</code> option was typically used to <strong>silence</strong> the error. Turbopack offers a similar option, using <code>turbopack.resolveAlias</code>. In this case, tell Turbopack to load an empty module when <code>fs</code> is requested for the browser.</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  turbopack: {
    resolveAlias: {
      fs: {
        browser: './empty.ts', // We recommend to fix code imports before using this method
      },
    },
  },
}

export default nextConfig</code></pre>
<p>It is preferable to refactor your modules so that client code doesn't ever import from modules using Node.js native modules.</p>
<h3 id="sass-node_modules-imports">Sass node_modules imports</h3>
<p>Turbopack fully supports importing Sass files from <code>node_modules</code>. Note that while Webpack allowed the legacy tilde (<code>~</code>) prefix, Turbopack does not support this syntax.</p>
<p>In Webpack:</p>
<pre data-lang='scss title="styles/globals.scss"'><code>@import '~bootstrap/dist/css/bootstrap.min.css';</code></pre>
<p>In Turbopack:</p>
<pre data-lang='scss title="styles/globals.scss"'><code>@import 'bootstrap/dist/css/bootstrap.min.css';</code></pre>
<p>If changing the imports is not possible, you can use <code>turbopack.resolveAlias</code>. For example:</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  turbopack: {
    resolveAlias: {
      '~*': '*',
    },
  },
}

export default nextConfig</code></pre>
<h3 id="turbopack-file-system-caching">Turbopack File System Caching</h3>
<p>Turbopack stores compiler artifacts on disk between runs, for significantly faster compile times across restarts. Filesystem caching is enabled by default for both <code>next dev</code> and <code>next build</code>, through <code>experimental.turbopackFileSystemCacheForDev</code> and <code>experimental.turbopackFileSystemCacheForBuild</code>. See <a href="#/docs/app/api-reference/config/next-config-js/turbopackFileSystemCache">Turbopack FileSystem Caching</a> to configure or disable either one.</p>
<h2 id="react-compiler-support">React Compiler Support</h2>
<p>Built-in support for the React Compiler is now stable in <strong>Next.js 16</strong> following the React Compiler's 1.0 release. The React Compiler automatically memoizes components, reducing unnecessary re-renders with zero manual code changes.</p>
<p>The <code>reactCompiler</code> configuration option has been promoted from <code>experimental</code> to stable. It is not enabled by default as we continue gathering build performance data across different application types.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactCompiler: true,
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
}

module.exports = nextConfig</code></pre>
<p>Install the latest version of the React Compiler plugin:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add -D babel-plugin-react-compiler</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install -D babel-plugin-react-compiler</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add -D babel-plugin-react-compiler</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add -D babel-plugin-react-compiler</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Expect compile times in development and during builds to be higher when enabling this option as the React Compiler relies on Babel.</p>
</blockquote>
<h2 id="middleware-to-proxy"><code>middleware</code> to <code>proxy</code></h2>
<p>The <code>middleware</code> filename is deprecated, and has been renamed to <code>proxy</code> to clarify network boundary and routing focus.</p>
<p>The <code>edge</code> runtime is <strong>NOT</strong> supported in <code>proxy</code>. The <code>proxy</code> runtime is <code>nodejs</code>, and it cannot be configured. If you want to continue using the <code>edge</code> runtime, keep using <code>middleware</code>. We will follow up on a minor release with further <code>edge</code> runtime instructions.</p>
<pre data-lang='bash title="Terminal"'><code># Rename your middleware file
mv middleware.ts proxy.ts
# or
mv middleware.js proxy.js</code></pre>
<p>The named export <code>middleware</code> is also deprecated. Rename your function to <code>proxy</code>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="proxy.ts"'><code>export function proxy(request: Request) {}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>export function proxy(request) {}</code></pre>
<p>We recommend changing the function name to <code>proxy</code>, even if you are using a default export.</p>
<p>Configuration flags that contained the <code>middleware</code> name are also renamed. For example, <code>skipMiddlewareUrlNormalize</code> is now <code>skipProxyUrlNormalize</code></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  skipProxyUrlNormalize: true,
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  skipProxyUrlNormalize: true,
}

module.exports = nextConfig</code></pre>
<p>The version 16 <a href="#/docs/app/guides/upgrading/codemods#160">codemod</a> is able to update these flags too.</p>
<h2 id="nextimage-changes"><code>next/image</code> changes</h2>
<h3 id="local-images-with-query-strings-breaking-change">Local Images with Query Strings (Breaking change)</h3>
<p>Local image sources with query strings now require <code>images.localPatterns.search</code> configuration to prevent enumeration attacks.</p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Image from 'next/image'

export default function Page() {
  return &lt;Image src="/assets/photo?v=1" alt="Photo" width="100" height="100" /&gt;
}</code></pre>
<p>If you need to use query strings with local images, add the pattern to your configuration:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    localPatterns: [
      {
        pathname: '/assets/**',
        search: '?v=1',
      },
    ],
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    localPatterns: [
      {
        pathname: '/assets/**',
        search: '?v=1',
      },
    ],
  },
}

module.exports = nextConfig</code></pre>
<h3 id="minimumcachettl-default-breaking-change"><code>minimumCacheTTL</code> Default (Breaking change)</h3>
<p>The default value for <code>images.minimumCacheTTL</code> has changed from <code>60 seconds</code> to <code>4 hours</code> (14400 seconds). This reduces revalidation cost for images without cache-control headers.</p>
<p>For some Next.js users, image revalidation was happening frequently, often because the upstream source images missed a <code>cache-control</code> header. This caused revalidation to happen every <code>60</code> seconds, which increased CPU usage and cost.</p>
<p>Since most images do not change often, this short interval is not ideal. Setting the default to 4 hours offers a more durable cache by default, while still allowing images to update a few times per day if needed.</p>
<p>If you need the previous behavior, change <code>minimumCacheTTL</code> to a lower value, for example back to <code>60</code> seconds:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    minimumCacheTTL: 60,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    minimumCacheTTL: 60,
  },
}

module.exports = nextConfig</code></pre>
<h3 id="imagesizes-default-breaking-change"><code>imageSizes</code> Default (Breaking change)</h3>
<p>The value <code>16</code> has been removed from the default <code>images.imageSizes</code> array.</p>
<p>We have looked at request analytics and found out that very few projects ever serve 16 pixels width images. Removing this setting reduces the size of the <code>srcset</code> attribute shipped to the browser by <code>next/image</code>.</p>
<p>If you need to support 16px images:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
}

module.exports = nextConfig</code></pre>
<p>Rather than lack of developer usage, we believe 16 pixels width images have become less common, because <code>devicePixelRatio: 2</code> actually fetches a 32px image to prevent blurriness in retina displays.</p>
<h3 id="qualities-default-breaking-change"><code>qualities</code> Default (Breaking change)</h3>
<p>The default value for <code>images.qualities</code> has changed from allowing all qualities to only <code>[75]</code>.</p>
<p>If you need to support multiple quality levels:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    qualities: [50, 75, 100],
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    qualities: [50, 75, 100],
  },
}

module.exports = nextConfig</code></pre>
<p>If you specify a <code>quality</code> prop not included in the <code>images.qualities</code> array, the quality will be coerced to the closest value in <code>images.qualities</code>. For example, given the configuration above, a <code>quality</code> prop of 80, is coerced to 75.</p>
<p>Review custom image qualities. Add required values to <code>images.qualities</code>, and test direct <code>/_next/image</code> requests because unsupported <code>q</code> values return <code>400</code>.</p>
<h3 id="local-ip-restriction-breaking-change">Local IP Restriction (Breaking change)</h3>
<p>A new security restriction blocks local IP optimization by default. Set <code>images.dangerouslyAllowLocalIP</code> to <code>true</code> only for private networks.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    dangerouslyAllowLocalIP: true, // Only for private networks
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    dangerouslyAllowLocalIP: true, // Only for private networks
  },
}

module.exports = nextConfig</code></pre>
<p>This might be necessary when hosting Next.js in a VPC with split-horizon DNS and you receive status 400 Bad Request. Only enable once you understand the SSRF risk.</p>
<h3 id="maximum-redirects-breaking-change">Maximum Redirects (Breaking change)</h3>
<p>The default for <code>images.maximumRedirects</code> has changed from unlimited to 3 redirects maximum.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    maximumRedirects: 0, // Disable redirects
    // or
    maximumRedirects: 5, // Increase for edge cases
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    maximumRedirects: 0, // Disable redirects
    // or
    maximumRedirects: 5, // Increase for edge cases
  },
}

module.exports = nextConfig</code></pre>
<h3 id="nextlegacyimage-component-deprecated"><code>next/legacy/image</code> Component (deprecated)</h3>
<p>The <code>next/legacy/image</code> component is deprecated. Use <code>next/image</code> instead:</p>
<pre data-lang="tsx"><code>// Before
import Image from 'next/legacy/image'

// After
import Image from 'next/image'</code></pre>
<h3 id="imagesdomains-configuration-deprecated"><code>images.domains</code> Configuration (deprecated)</h3>
<p>The <code>images.domains</code> config is deprecated.</p>
<pre data-lang='js title="next.config.js"'><code>// image.domains is deprecated
module.exports = {
  images: {
    domains: ['example.com'],
  },
}</code></pre>
<p>Use <code>images.remotePatterns</code> instead for improved security:</p>
<pre data-lang='js title="next.config.js"'><code>// Use image.remotePatterns instead
module.exports = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'example.com',
      },
    ],
  },
}</code></pre>
<h2 id="concurrent-dev-and-build">Concurrent <code>dev</code> and <code>build</code></h2>
<p><code>next dev</code> and <code>next build</code> now use separate output directories, enabling concurrent execution. The <code>next dev</code> command outputs to <code>.next/dev</code>.</p>
<p>Additionally, a lockfile mechanism prevents multiple <code>next dev</code> or <code>next build</code> instances on the same project.</p>
<p>The <a href="#/docs/app/guides/local-development#turbopack-tracing">Turbopack tracing command</a> should be:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm next internal trace .next-profiles/trace-turbopack.bin</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npx next internal trace .next-profiles/trace-turbopack.bin</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn next internal trace .next-profiles/trace-turbopack.bin</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bunx next internal trace .next-profiles/trace-turbopack.bin</code></pre>
<h2 id="eslint-flat-config">ESLint Flat Config</h2>
<p><code>@next/eslint-plugin-next</code> now defaults to ESLint Flat Config format, aligning with ESLint v10 which will drop legacy config support.</p>
<p>Make sure to review our API reference for the <a href="#/docs/app/api-reference/config/eslint#setup-eslint"><code>@next/eslint-plugin-next</code></a> plugin.</p>
<p>If you're using the legacy <code>.eslintrc</code> format, consider migrating to the flat config format. See the <a href="https://eslint.org/docs/latest/use/configure/migration-guide">ESLint migration guide</a> for details.</p>
<h3 id="react-hooks-lint-rules">React Hooks lint rules</h3>
<p><code>eslint-config-next@16</code> upgrades <code>eslint-plugin-react-hooks</code> from v5 to v7 and includes its recommended rules. The v7 recommended set enables additional rules as errors, such as <a href="https://react.dev/reference/eslint-plugin-react-hooks/lints/set-state-in-effect"><code>react-hooks/set-state-in-effect</code></a>. Code that passed lint on Next.js 15 can fail after the upgrade without any changes, for example a Client Component that calls <code>setState</code> in a mount effect to restore persisted state.</p>
<p>Prefer updating the code instead of silencing the rule.</p>
<p>For browser-only state such as <code>localStorage</code>, load the component with <a href="#/docs/pages/guides/lazy-loading#with-no-ssr"><code>next/dynamic</code> and <code>ssr: false</code></a> and read the value in a lazy <code>useState</code> initializer instead of an effect.</p>
<p>If you can't migrate yet, lower the rule's severity in your ESLint config, or disable it on a single line with <code>// eslint-disable-next-line react-hooks/set-state-in-effect</code>. Treat either as temporary and plan to move to one of the patterns above.</p>
<pre data-lang='js title="eslint.config.mjs"'><code>import { defineConfig } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'

const eslintConfig = defineConfig([
  ...nextVitals,
  {
    rules: {
      // Temporary: migrate effects that set state, then remove this override
      'react-hooks/set-state-in-effect': 'warn',
    },
  },
])

export default eslintConfig</code></pre>
<h2 id="scroll-behavior-override">Scroll Behavior Override</h2>
<p>In <strong>previous versions of Next.js</strong>, if you had set <code>scroll-behavior: smooth</code> globally on your <code>&lt;html&gt;</code> element via CSS, Next.js would override this during SPA route transitions, as follows:</p>
<ol>
<li>Temporarily set <code>scroll-behavior</code> to <code>auto</code></li>
<li>Perform the navigation (causing instant scroll to top)</li>
<li>Restore your original <code>scroll-behavior</code> value</li>
</ol>
<p>This ensured that page navigation always felt snappy and instant, even when you had smooth scrolling enabled for in-page navigation. However, this manipulation could be expensive, especially at the start of every navigation.</p>
<p>In <strong>Next.js 16</strong>, this behavior has changed. By default, Next.js will <strong>no longer override</strong> your <code>scroll-behavior</code> setting during navigation.</p>
<p><strong>If you want Next.js to perform this override</strong> (the previous default behavior), add the <code>data-scroll-behavior="smooth"</code> attribute to your <code>&lt;html&gt;</code> element:</p>
<pre data-lang='tsx title="pages/_document.tsx"'><code>import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    &lt;Html lang="en" data-scroll-behavior="smooth"&gt;
      &lt;Head /&gt;
      &lt;body&gt;
        &lt;Main /&gt;
        &lt;NextScript /&gt;
      &lt;/body&gt;
    &lt;/Html&gt;
  )
}</code></pre>
<h2 id="performance-improvements">Performance Improvements</h2>
<p>Significant performance optimizations for <code>next dev</code> and <code>next start</code> commands, along with improved terminal output with clearer formatting, better error messages, and improved performance metrics.</p>
<p><strong>Next.js 16</strong> removes the <code>size</code> and <code>First Load JS</code> metrics from the <code>next build</code> output. We found these to be inaccurate in server-driven architectures using React Server Components. Both our Turbopack and Webpack implementations had issues, and disagreed on how to account for Client Components payload.</p>
<p>The most effective way to measure actual route performance is through tools such as <a href="https://developer.chrome.com/docs/lighthouse/overview">Chrome Lighthouse</a> or Vercel Analytics, which focus on Core Web Vitals and downloaded resource sizes.</p>
<h3 id="next-dev-config-load"><code>next dev</code> config load</h3>
<p>In previous versions the Next config file was loaded twice during development:</p>
<ul>
<li>When running the <code>next dev</code> command</li>
<li>When the <code>next dev</code> command started the Next.js server</li>
</ul>
<p>This was inefficient because the <code>next dev</code> command doesn't need the config file to start the Next.js server.</p>
<p>A consequence of this change is that, when running <code>next dev</code> checking if <code>process.argv</code> includes <code>'dev'</code>, in your Next.js config file, will return <code>false</code>.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>The <code>typegen</code>, and <code>build</code> commands, are still visible in <code>process.argv</code>.</p>
</blockquote>
<p>This is specially important for plugins that trigger side-effects on <code>next dev</code>. If that's the case, it might be enough to check if <code>NODE_ENV</code> is set to <code>development</code>.</p>
<pre data-lang='js title="next.config.js"'><code>import { startServer } from 'docs-lib/dev-server'

const isDev = process.env.NODE_ENV === 'development'

if (isDev) {
  startServer()
}

const nextConfig = {
  /* Your config options */
}

module.exports = nextConfig</code></pre>
<p>Alternatively, use the <a href="#/docs/app/api-reference/config/next-config-js#phase"><code>phase</code></a> in which the configuration is loaded.</p>
<h2 id="build-adapters-api-alpha">Build Adapters API (alpha)</h2>
<p>Following the <a href="https://github.com/vercel/next.js/discussions/77740">Build Adapters RFC</a>, the first alpha version of the Build Adapters API is now available.</p>
<p>Build Adapters allow you to create custom adapters that hook into the build process, enabling deployment platforms and custom build integrations to modify Next.js configuration or process build output.</p>
<pre data-lang='js title="next.config.js"'><code>const nextConfig = {
  experimental: {
    adapterPath: require.resolve('./my-adapter.js'),
  },
}

module.exports = nextConfig</code></pre>
<p><code>adapterPath</code> was promoted to a stable, top-level option in 16.2.0. See <a href="#/docs/app/api-reference/config/next-config-js/adapterPath"><code>adapterPath</code></a> for the current API reference.</p>
<h2 id="modern-sass-api">Modern Sass API</h2>
<p><code>sass-loader</code> has been bumped to v16, which supports <a href="https://sass-lang.com/documentation/js-api/#md:usage">modern Sass syntax</a> and new features.</p>
<h2 id="removals">Removals</h2>
<p>These features were previously deprecated and are now removed:</p>
<h3 id="amp-support">AMP Support</h3>
<p>AMP adoption has declined significantly, and maintaining this feature adds complexity to the framework. All AMP APIs and configurations have been removed:</p>
<ul>
<li><code>amp</code> configuration from your Next config file</li>
<li><code>next/amp</code> hook imports and usage (<code>useAmp</code>)</li>
</ul>
<pre data-lang="tsx"><code>// Removed
import { useAmp } from 'next/amp'

// Removed
export const config = { amp: true }</code></pre>
<ul>
<li><code>export const config = { amp: true }</code> from pages</li>
</ul>
<pre data-lang='js title="next.config.js"'><code>const nextConfig = {
  // Removed
  amp: {
    canonicalBase: 'https://example.com',
  },
}

module.exports = nextConfig</code></pre>
<p>Evaluate if AMP is still necessary for your use case. Most performance benefits can now be achieved through Next.js's built-in optimizations and modern web standards.</p>
<h3 id="next-lint-command"><code>next lint</code> Command</h3>
<p>The <code>next lint</code> command has been removed. Use Biome or ESLint directly. <code>next build</code> no longer runs linting.</p>
<p>A codemod is available to automate migration:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm dlx @next/codemod@canary next-lint-to-eslint-cli .</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npx @next/codemod@canary next-lint-to-eslint-cli .</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn dlx @next/codemod@canary next-lint-to-eslint-cli .</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bunx @next/codemod@canary next-lint-to-eslint-cli .</code></pre>
<p>The <code>eslint</code> option in the Next.js config file is also removed.</p>
<pre data-lang='js title="next.config.mjs"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  // No longer supported
  // eslint: {},
}

export default nextConfig</code></pre>
<h3 id="runtime-configuration">Runtime Configuration</h3>
<p><code>serverRuntimeConfig</code> and <code>publicRuntimeConfig</code> have been removed. Use environment variables instead.</p>
<p><strong>Before (Next.js 15):</strong></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  serverRuntimeConfig: {
    dbUrl: process.env.DATABASE_URL,
  },
  publicRuntimeConfig: {
    apiUrl: '/api',
  },
}</code></pre>
<pre data-lang='tsx title="pages/index.tsx"'><code>import getConfig from 'next/config'

export default function Page() {
  const { publicRuntimeConfig } = getConfig()
  return &lt;p&gt;API URL: {publicRuntimeConfig.apiUrl}&lt;/p&gt;
}</code></pre>
<p><strong>After (Next.js 16):</strong></p>
<p>For server-only values, access environment variables directly in Server Components:</p>
<pre data-lang='tsx title="app/page.tsx"'><code>async function fetchData() {
  const dbUrl = process.env.DATABASE_URL
  // Use for server-side operations only
  return await db.query(dbUrl, 'SELECT * FROM users')
}

export default async function Page() {
  const data = await fetchData()
  return &lt;div&gt;{/* render data */}&lt;/div&gt;
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Use the <a href="#/docs/app/api-reference/config/next-config-js/taint">taint API</a> to prevent accidentally passing sensitive server values to Client Components.</p>
</blockquote>
<p>For client-accessible values, use the <code>NEXT_PUBLIC_</code> prefix:</p>
<pre data-lang='bash title=".env.local"'><code>NEXT_PUBLIC_API_URL="/api"</code></pre>
<pre data-lang='tsx title="app/components/client-component.tsx"'><code>'use client'

export default function ClientComponent() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL
  return &lt;p&gt;API URL: {apiUrl}&lt;/p&gt;
}</code></pre>
<p>To ensure environment variables are read at runtime (not bundled at build time), use the <a href="#/docs/app/api-reference/functions/connection"><code>connection()</code></a> function before reading from <code>process.env</code>:</p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { connection } from 'next/server'

export default async function Page() {
  await connection()
  const config = process.env.RUNTIME_CONFIG
  return &lt;p&gt;{config}&lt;/p&gt;
}</code></pre>
<p>Learn more about <a href="#/docs/app/guides/environment-variables">environment variables</a>.</p>
<h3 id="devindicators-options"><code>devIndicators</code> Options</h3>
<p>The following options have been removed from <a href="#/docs/app/api-reference/config/next-config-js/devIndicators"><code>devIndicators</code></a>:</p>
<ul>
<li><code>appIsrStatus</code></li>
<li><code>buildActivity</code></li>
<li><code>buildActivityPosition</code></li>
</ul>
<p>The indicator itself remains available.</p>
<h2 id="troubleshooting">Troubleshooting</h2>
<h3 id="installation-fails-after-upgrading-to-react-19">Installation fails after upgrading to React 19</h3>
<ul>
<li><input disabled="" type="checkbox"/> Follow the <a href="#/docs/app/guides/upgrading/version-15#installation-fails-after-upgrading-to-react-19">React recovery checklist</a>.</li>
</ul>
<h3 id="installation-fails-after-upgrading-eslint">Installation fails after upgrading ESLint</h3>
<p>Next.js 16 removes <code>next lint</code>, but migrating to the ESLint CLI does not require upgrading ESLint. <code>eslint-config-next@16</code> requires ESLint 9 or later, and <code>eslint-config-next@16.4.0</code> or later supports ESLint 10. If your existing lint configuration does not use <code>eslint-config-next@16</code>, you can keep its compatible ESLint version.</p>
<ul>
<li><input disabled="" type="checkbox"/> If an ESLint upgrade causes peer dependency conflicts, restore the previous compatible versions of <code>eslint</code>, <code>eslint-config-next</code>, and <code>@next/eslint-plugin-next</code> (if present), along with the previous lint configuration.</li>
<li><input disabled="" type="checkbox"/> If installation interrupted the upgrade, retry the same exact target with <code>--skip-eslint-upgrade</code> to preserve the repaired lint stack and skip the lint codemod. If Next.js already matches the target, install dependencies and complete interrupted migrations individually. Replace <code>next lint</code> scripts with ESLint CLI commands compatible with the preserved configuration. Confirm installation and lint pass.</li>
</ul>
<h2 id="review-migration-checklist">Review migration checklist</h2>
<p>After applying the changes relevant to your app, review these action items before
you consider the migration complete:</p>
<ul>
<li><input disabled="" type="checkbox"/> The app meets the Node.js, TypeScript, and React requirements in this guide.</li>
<li><input disabled="" type="checkbox"/> Development and build scripts agree with the effective bundler configuration, including plugins, loaders, aliases, and affected Sass imports.</li>
<li><input disabled="" type="checkbox"/> Middleware and proxy changes preserve the required runtime and routing behavior. Edge middleware is not blindly renamed to proxy.</li>
<li><input disabled="" type="checkbox"/> Affected image requests succeed under the documented restrictions and defaults while preserving the intended quality.</li>
<li><input disabled="" type="checkbox"/> Existing cache API calls follow the documented signatures and semantics. React Compiler and Cache Components are not enabled merely to complete the upgrade.</li>
<li><input disabled="" type="checkbox"/> Removed APIs and configuration have no remaining consumers. Runtime configuration replacements preserve server and client visibility and the required evaluation time.</li>
<li><input disabled="" type="checkbox"/> Scripts and CI no longer invoke <code>next lint</code>; linting runs separately where the app requires it.</li>
<li><input disabled="" type="checkbox"/> Lint passes with <code>eslint-config-next@16</code>, including React Hooks rules newly enabled by <code>eslint-plugin-react-hooks</code> v7. Any rule you downgrade or disable is a temporary, tracked exception.</li>
<li><input disabled="" type="checkbox"/> The app's supported checks and affected runtime behavior pass. A green build alone does not close runtime findings.</li>
</ul>
`
})
