registerDocument("/docs/app/api-reference/config/next-config-js/turbopackMemoryEviction", {
  ko: `<h2 id="usage">사용법</h2>
<p><code>turbopackMemoryEviction</code>은 터보팩이 메모리를 감수하는지 여부를 제어합니다. Turbopack이 디스크에 캐시의 스냅샷을 작성한 후, 해당 데이터의 인 메모리 사본을 '비례'하고 디스크에서 요청을 다시로드 할 수 있습니다.</p>
<p>현재 세 가지 옵션이 있습니다.</p>
<ul>
<li><code>false</code>: 절대 evict. 의거한 데이터는 프로세스의 일생 동안 기억에 남는다.</li>
<li><code>'auto'</code> (기본값): 스냅샷 후 evict는 한 번 충분한 메모리가 떨어질 때까지 할당되었습니다. 이 값이 있는 것을 만들기 위해 마지막 퇴치가 시작된 이후. 운영 체제에서 문턱과 메모리 압력 피드백을 레버리지합니다.</li>
<li><code>'full'</code>: 모든 가능한 데이터를 메모리에서 추출하여 디스크에 저장합니다.</li>
</ul>
<blockquote>
<p>알아 두기</p>
<p>이 옵션은 <a href="#/docs/app/api-reference/config/next-config-js/turbopackFileSystemCache">FileSystem Cache</a>가 활성화 될 때 <code>next dev</code> 세션에서만 효과가 있습니다. eviction은 이미 디스크에 침투 된 데이터에 의존합니다. 실험적이고 활성 개발 중입니다.</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    turbopackMemoryEviction: 'auto',
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    turbopackMemoryEviction: 'auto',
  },
}

module.exports = nextConfig</code></pre>
<h2 id="version-changes">버전 변경</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.3.0</code></td>
<td><code>turbopackMemoryEviction</code> 실험으로 출시되었습니다.</td>
</tr>
</tbody></table>
`,
  en: `<h2 id="usage">Usage</h2>
<p><code>turbopackMemoryEviction</code> controls whether Turbopack reclaims memory while the persistent (FileSystem) cache is enabled. After Turbopack writes a snapshot of its cache to disk, it can 'evict' the in-memory copies of that data and reload them from disk on demand.</p>
<p>Currently there are three options</p>
<ul>
<li><code>false</code>: never evict. Cached data stays in memory for the lifetime of the process.</li>
<li><code>'auto'</code> (default): evict after a snapshot only once enough memory has been allocated since the last eviction to make it worthwhile. Leverages thresholds and memory pressure feedback from the operating system.</li>
<li><code>'full'</code>: evict all possible data from memory every time we save to disk.</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>This option only has an effect in <code>next dev</code> sessions when the <a href="#/docs/app/api-reference/config/next-config-js/turbopackFileSystemCache">FileSystem Cache</a> is enabled, since eviction relies on data already being persisted to disk. It is experimental and under active development.</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    turbopackMemoryEviction: 'auto',
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    turbopackMemoryEviction: 'auto',
  },
}

module.exports = nextConfig</code></pre>
<h2 id="version-changes">Version Changes</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.3.0</code></td>
<td><code>turbopackMemoryEviction</code> released as experimental.</td>
</tr>
</tbody></table>
`
})
