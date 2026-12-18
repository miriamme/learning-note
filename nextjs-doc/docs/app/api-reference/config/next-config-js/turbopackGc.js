registerDocument("/docs/app/api-reference/config/next-config-js/turbopackGc", {
  ko: `<blockquote>
<p>이 기능은 현재 실험 및 변경할 수 있으며, 생산에 권장되지 않습니다. <a href="https://github.com/vercel/next.js/issues">GitHub</a>에서 피드백을 공유하고 공유하십시오.</p>
</blockquote>
<p><code>experimental.turbopackGc</code> 옵션은 Turbopack의 메모리 및 지속적 캐시에 대한 쓰레기 수집을 제어합니다. 쓰레기 수집은 기본적으로 활성화됩니다. 비활성화하려면 <code>false</code> 옵션 설정: <a href="#/docs/app/api-reference/config/next-config-js/turbopackFileSystemCache">↗ persistent caches</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts highlight={5} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    turbopackGc: false,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js highlight={4} title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    turbopackGc: false,
  },
}

module.exports = nextConfig</code></pre>
<h2 id="reference">레퍼런스</h2>
<p><code>turbopackGc</code> 기본값은 <code>true</code>이고 boolean 또는 object를 허용한다.</p>
<table>
<thead>
<tr>
<th>값</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>false</code></td>
<td>쓰레기 수집을 비활성화합니다.</td>
</tr>
<tr>
<td><code>true</code></td>
<td>기본 타이밍으로 쓰레기 수집을 활성화합니다.</td>
</tr>
<tr>
<td><code>{ minProgressMs?, rootTtlMs? }</code></td>
<td>쓰레기 수집 및 과도한 기본 타이밍 중 하나 이상의 것을 가능하게 합니다.</td>
</tr>
</tbody></table>
<p>활성화되면 Turbopack은 메모리와 영구 캐시에서 무제한 작업을 제거합니다. 이 옵션은 Turbopack을 사용할 때 <code>next dev</code> 및 <code>next build</code> 모두에 적용됩니다.</p>
<blockquote>
<p>알아 두기</p>
<ul>
<li>Garbage 수집은 <a href="#/docs/app/api-reference/config/next-config-js/turbopackFileSystemCache">Turbopack FileSystem Cache</a>를 요구합니다. 캐시가 현재 명령을 위해 비활성화되면 옵션이 효과가 없습니다.</li>
<li>긴 실행 읽기 쓰기 세션에서, <a href="#/docs/app/api-reference/config/next-config-js/turbopackMemoryEviction">turbopackMemoryEviction</a>가 <code>false</code>로 설정 될 때 Turbopack 쓰레기 수집을 비활성화합니다.</li>
</ul>
</blockquote>
<h3 id="options">옵션</h3>
<p>객체 형태는 다음과 같은 속성을 허용합니다.</p>
<table>
<thead>
<tr>
<th>(주)제이</th>
<th>타입</th>
<th>기본값</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>minProgressMs</code></td>
<td>비 부정 <code>number</code></td>
<td><code>100</code></td>
<td>쓰레기 수집 패스는 중단을 존중하기 전에 실행됩니다.</td>
</tr>
<tr>
<td><code>rootTtlMs</code></td>
<td>비 부정 <code>number</code></td>
<td><code>259200000</code> (3일)</td>
<td>쓰레기 수집 루트는 Turbopack이 제거하기 전에 unanchored 남아있을 수 있습니다.</td>
</tr>
</tbody></table>
<p>다음 구성은 쓰레기 수집 패스가를 적어도 200 밀리 초 동안 실행하여 수확하고 1 일 후에 불쾌한 뿌리를 만료합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts highlight={5-8} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    turbopackGc: {
      minProgressMs: 200,
      rootTtlMs: 24 * 60 * 60 * 1000,
    },
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js highlight={4-7} title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    turbopackGc: {
      minProgressMs: 200,
      rootTtlMs: 24 * 60 * 60 * 1000,
    },
  },
}

module.exports = nextConfig</code></pre>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.5.0</code></td>
<td><code>experimental.turbopackGc</code>은 기본적으로 활성화됩니다.</td>
</tr>
<tr>
<td><code>v16.4.0</code></td>
<td><code>experimental.turbopackGc</code> 구성 옵션 추가.</td>
</tr>
</tbody></table>
<ul>
<li>TurbopackFileSystemCache: Turbopack 빌드를 위한 FileSystem Caching을 활성화하고 구성하는 방법을 알아보세요. <a href="#/docs/app/api-reference/config/next-config-js/turbopackFileSystemCache">↗ turbopackFileSystemCache</a></li>
<li>TurbopackMemoryEviction: Persistent 캐시에 대한 Turbopack의 메모리 비활성 전략을 제어하는 방법을 알아보세요. <a href="#/docs/app/api-reference/config/next-config-js/turbopackMemoryEviction">↗ turbopackMemoryEviction</a></li>
</ul>
`,
  en: `<blockquote>
<p>This feature is currently experimental and subject to change, it’s not recommended for production. Try it out and share your feedback on <a href="https://github.com/vercel/next.js/issues">GitHub</a>.</p>
</blockquote>
<p>The <code>experimental.turbopackGc</code> option controls garbage collection for Turbopack's in-memory and <a href="#/docs/app/api-reference/config/next-config-js/turbopackFileSystemCache">persistent caches</a>. Garbage collection is enabled by default. To disable it, set the option to <code>false</code>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts highlight={5} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    turbopackGc: false,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js highlight={4} title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    turbopackGc: false,
  },
}

module.exports = nextConfig</code></pre>
<h2 id="reference">Reference</h2>
<p><code>turbopackGc</code> defaults to <code>true</code> and accepts a boolean or an object:</p>
<table>
<thead>
<tr>
<th>Value</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>false</code></td>
<td>Disables garbage collection.</td>
</tr>
<tr>
<td><code>true</code></td>
<td>Enables garbage collection with the default timings.</td>
</tr>
<tr>
<td><code>{ minProgressMs?, rootTtlMs? }</code></td>
<td>Enables garbage collection and overrides one or more of the default timings.</td>
</tr>
</tbody></table>
<p>When enabled, Turbopack removes unreachable work from memory and its persistent cache. The option applies to both <code>next dev</code> and <code>next build</code> when they use Turbopack.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>Garbage collection requires the <a href="#/docs/app/api-reference/config/next-config-js/turbopackFileSystemCache">Turbopack FileSystem Cache</a>. The option has no effect when the cache is disabled for the current command.</li>
<li>In long-running read-write sessions, Turbopack disables garbage collection when <a href="#/docs/app/api-reference/config/next-config-js/turbopackMemoryEviction"><code>turbopackMemoryEviction</code></a> is set to <code>false</code>.</li>
</ul>
</blockquote>
<h3 id="options">Options</h3>
<p>The object form accepts the following properties:</p>
<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>minProgressMs</code></td>
<td>Non-negative <code>number</code></td>
<td><code>100</code></td>
<td>Minimum time a garbage collection pass runs before it honors an interruption.</td>
</tr>
<tr>
<td><code>rootTtlMs</code></td>
<td>Non-negative <code>number</code></td>
<td><code>259200000</code> (3 days)</td>
<td>Time a garbage collection root can remain unanchored before Turbopack removes it.</td>
</tr>
</tbody></table>
<p>The following configuration lets a garbage collection pass run for at least 200 milliseconds before yielding and expires unanchored roots after one day:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts highlight={5-8} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    turbopackGc: {
      minProgressMs: 200,
      rootTtlMs: 24 * 60 * 60 * 1000,
    },
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js highlight={4-7} title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    turbopackGc: {
      minProgressMs: 200,
      rootTtlMs: 24 * 60 * 60 * 1000,
    },
  },
}

module.exports = nextConfig</code></pre>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.5.0</code></td>
<td><code>experimental.turbopackGc</code> is enabled by default.</td>
</tr>
<tr>
<td><code>v16.4.0</code></td>
<td><code>experimental.turbopackGc</code> configuration option added.</td>
</tr>
</tbody></table>
<ul>
<li><a href="#/docs/app/api-reference/config/next-config-js/turbopackFileSystemCache">turbopackFileSystemCache</a>: Learn how to enable and configure FileSystem Caching for Turbopack builds</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/turbopackMemoryEviction">turbopackMemoryEviction</a>: Learn how to control Turbopack's memory eviction strategy for the persistent cache.</li>
</ul>
`
})
