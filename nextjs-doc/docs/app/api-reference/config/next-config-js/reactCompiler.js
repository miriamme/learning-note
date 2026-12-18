registerDocument("/docs/app/api-reference/config/next-config-js/reactCompiler", {
  ko: `<p>Next.js는 <a href="https://react.dev/learn/react-compiler/introduction">React Compiler</a>에 대한 지원을 포함하며, 컴포넌트 렌더링을 자동으로 최적화하여 성능을 개선하도록 설계된 도구입니다. <code>useMemo</code> 및 <code>useCallback</code>를 사용하여 수동 memoization에 필요한 것을 줄여줍니다.</p>
<p>Next.js는 React Compiler를 더 효율적으로 만드는 SWC에서 작성된 사용자 정의 성능 최적화를 포함합니다. Next.js는 각 파일에 컴파일러를 실행하는 대신 프로젝트의 분석과 관련된 파일에 React Compiler만 적용한다. 이 불필요한 작업을 피하고 자신의 Babel 플러그인을 사용하여 비교하여 빠른 빌드로 이동합니다.</p>
<h2 id="how-it-works">어떻게 작동 하는지</h2>
<p>React Compiler는 Babel 플러그인을 통해 실행됩니다. 빠른 빌드를 위해 Next.js는 JSX 또는 React Hook과 같은 관련 파일에 React Compiler만 적용하는 사용자 정의 SWC 최적화를 사용합니다.</p>
<p>이 모든 것을 컴파일하고 성능 비용을 최소한 유지. 당신은 여전히 기본 Rust 기반 컴파일러와 비교하여 약간 느리게 빌드를 볼 수 있지만, 영향은 작고 현지화됩니다.</p>
<p>그것을 사용하려면 <code>babel-plugin-react-compiler</code>을 설치하십시오.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add -D babel-plugin-react-compiler</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install -D babel-plugin-react-compiler</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add -D babel-plugin-react-compiler</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add -D babel-plugin-react-compiler</code></pre>
<p>그런 다음 <code>reactCompiler</code> 옵션을 다음.config.js에 추가하십시오.</p>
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
<h2 id="annotations">Annotations</h2>
<p>컴파일러를 "opt-in"모드에서 실행할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactCompiler: {
    compilationMode: 'annotation',
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: {
    compilationMode: 'annotation',
  },
}

module.exports = nextConfig</code></pre>
<p>그런 다음 React에서 <code>"use memo"</code> 지시어를 사용하여 특정 컴포넌트 또는 Hook을 옵트인을 설정할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/page.tsx"'><code>export default function Page() {
  'use memo'
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/page.js"'><code>export default function Page() {
  'use memo'
  // ...
}</code></pre>
<blockquote>
<p><strong>Note:</strong></p>
<p>React에서 <code>"use no memo"</code> 지시어를 사용하여 컴포넌트나 Hook을 옵트아웃하기 위해, React에서 <code>"use no memo"</code> 지시어를 사용할 수 있습니다.</p>
</blockquote>
<h2 id="existing-memoization-guarantees">Existing memoization 보증</h2>
<p>컴파일러가 <code>useMemo</code>, <code>useCallback</code>, <code>React.memo</code>에서 기존의 메모를 보존하는지 여부를 구성할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactCompiler: {
    environment: {
      enablePreserveExistingMemoizationGuarantees: false,
    },
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: {
    environment: {
      enablePreserveExistingMemoizationGuarantees: false,
    },
  },
}

module.exports = nextConfig</code></pre>
<p>omitted 경우, Next.js는 활성 React Compiler 구현에서 기본값을 사용합니다. 기본적으로 컴파일러 구현과 버전과 다를 수 있기 때문에, 이 옵션을 명시적으로 일관된 동작을 보장하기 위해 설정하십시오.</p>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.0.0</code></td>
<td><code>reactCompiler</code> 안정화 및 <code>experimental.reactCompiler</code>에서 최고 수준의 <code>reactCompiler</code> 옵션으로 이동.</td>
</tr>
</tbody></table>
`,
  en: `<p>Next.js includes support for the <a href="https://react.dev/learn/react-compiler/introduction">React Compiler</a>, a tool designed to improve performance by automatically optimizing component rendering. This reduces the need for manual memoization using <code>useMemo</code> and <code>useCallback</code>.</p>
<p>Next.js includes a custom performance optimization written in SWC that makes the React Compiler more efficient. Instead of running the compiler on every file, Next.js analyzes your project and only applies the React Compiler to relevant files. This avoids unnecessary work and leads to faster builds compared to using the Babel plugin on its own.</p>
<h2 id="how-it-works">How It Works</h2>
<p>The React Compiler runs through a Babel plugin. To keep builds fast, Next.js uses a custom SWC optimization that only applies the React Compiler to relevant files—like those with JSX or React Hooks.</p>
<p>This avoids compiling everything and keeps the performance cost minimal. You may still see slightly slower builds compared to the default Rust-based compiler, but the impact is small and localized.</p>
<p>To use it, install the <code>babel-plugin-react-compiler</code>:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add -D babel-plugin-react-compiler</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install -D babel-plugin-react-compiler</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add -D babel-plugin-react-compiler</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add -D babel-plugin-react-compiler</code></pre>
<p>Then, add <code>reactCompiler</code> option in <code>next.config.js</code>:</p>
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
<h2 id="annotations">Annotations</h2>
<p>You can configure the compiler to run in "opt-in" mode as follows:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactCompiler: {
    compilationMode: 'annotation',
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: {
    compilationMode: 'annotation',
  },
}

module.exports = nextConfig</code></pre>
<p>Then, you can annotate specific components or hooks with the <code>"use memo"</code> directive from React to opt-in:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/page.tsx"'><code>export default function Page() {
  'use memo'
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/page.js"'><code>export default function Page() {
  'use memo'
  // ...
}</code></pre>
<blockquote>
<p><strong>Note:</strong></p>
<p>You can also use the <code>"use no memo"</code> directive from React for the opposite effect, to opt-out a component or hook.</p>
</blockquote>
<h2 id="existing-memoization-guarantees">Existing memoization guarantees</h2>
<p>You can configure whether the compiler preserves existing memoization guarantees from <code>useMemo</code>, <code>useCallback</code>, and <code>React.memo</code>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactCompiler: {
    environment: {
      enablePreserveExistingMemoizationGuarantees: false,
    },
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: {
    environment: {
      enablePreserveExistingMemoizationGuarantees: false,
    },
  },
}

module.exports = nextConfig</code></pre>
<p>When omitted, Next.js uses the default from the active React Compiler implementation. Because defaults may differ between compiler implementations and versions, set this option explicitly to ensure consistent behavior.</p>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.0.0</code></td>
<td><code>reactCompiler</code> stabilized and moved from <code>experimental.reactCompiler</code> to the top-level <code>reactCompiler</code> option.</td>
</tr>
</tbody></table>
`
})
