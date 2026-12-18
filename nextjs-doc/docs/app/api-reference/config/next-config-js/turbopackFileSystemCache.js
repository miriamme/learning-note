registerDocument("/docs/app/api-reference/config/next-config-js/turbopackFileSystemCache", {
  ko: `<h2 id="usage">사용법</h2>
<p>Turbopack FileSystem 캐시는 <code>next dev</code> 또는 <code>next build</code> 명령을 통해 작업을 줄이기 위해 Turbopack을 활성화합니다. 활성화되면 Turbopack은 <code>.next</code> 디렉터리의 저장 및 복원 데이터를 저장하고 복원합니다. 이는 매우 후속 빌드 및 dev 세션을 가속화 할 수 있습니다.</p>
<p>두 가지 옵션은 캐시를 제어, <code>next dev</code> 및 <code>next build</code>에 대한 하나. 두 가지 기본으로 활성화 :</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    turbopackFileSystemCacheForDev: true,
    turbopackFileSystemCacheForBuild: true,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    turbopackFileSystemCacheForDev: true,
    turbopackFileSystemCacheForBuild: true,
  },
}

module.exports = nextConfig</code></pre>
<h2 id="options">옵션</h2>
<ul>
<li>TurbopackFileSystemCacheForDev (기본값: <code>true</code>): <code>.next/dev/cache/turbopack</code>에서 <code>next dev</code>를 위한 Turbopack의 작업을 캐시합니다. dev 서버가 이전 컴파일을 재사용하는 것을 다시 시작하십시오.</li>
<li><code>turbopackFileSystemCacheForBuild</code> (기본: <code>true</code>): <code>.next/cache/turbopack</code>에서 <code>next build</code>에 대한 터보팩의 작업을 캐시합니다. 연속 빌드는 따뜻한 시작을 시작합니다. 빌드 환경을 참조하십시오. <a href="#/docs/app/api-reference/config/next-config-js/turbopackFileSystemCache#build-environments">↗ 환경 설정</a></li>
</ul>
<p><code>false</code>에 대한 옵션 설정</p>
<h2 id="build-environments">환경 설정</h2>
<p>빌드 캐시는 <code>.next/cache</code>에서 살아있다. 디렉터리가 각 빌드 전에 복원 될 때만 더 빨리 빌드합니다.</p>
<ul>
<li>자체 호스팅 빌드 : 빌드 사이에 동일한 작업 디렉터리를 재사용합니다. 컨테이너 빌드는 깨끗한 층에서 시작하며 캐시 또는 마운트가 명시적으로 <code>.next/cache</code>을 수행하지 않습니다.</li>
<li>CI 제공업체: <code>.next/cache</code>에 대한 캐싱 구성. <a href="#/docs/app/guides/ci-build-caching">↗ configure build caching</a></li>
</ul>
<p>빌드 환경이 <code>.next/cache</code>을 보존하지 않으면 <code>turbopackFileSystemCacheForBuild: false</code>를 설정하여 캐시를 작성하지 않습니다.</p>
<h2 id="git-worktrees">Git worktrees</h2>
<p>각 <a href="https://git-scm.com/docs/git-worktree">git worktree</a>는 자체 <code>.next</code> 디렉터리를 가지고 있으므로 새로운 worktree는 일반적으로 감기 캐시로 시작합니다. <a href="#/docs/app/api-reference/config/next-config-js/turbopackSeedCacheFromWorktree">turbopackSeedCacheFromWorktree</a>를 사용하여 가장 최근 사용되는 캐시에서 새로운 worktree의 캐시를 동일한 저장소의 다른 체크 아웃에서 사용했습니다.</p>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.3.0</code></td>
<td>FileSystem 캐싱은 기본적으로 빌드에 의해 활성화됩니다.</td>
</tr>
<tr>
<td><code>v16.1.0</code></td>
<td>FileSystem 캐싱은 기본적으로 개발 가능</td>
</tr>
<tr>
<td><code>v16.0.0</code></td>
<td>빌드 및 dev를 위한 별도의 플래그와 베타 릴리스</td>
</tr>
<tr>
<td><code>v15.5.0</code></td>
<td>추수적 인 캐싱은 카나리아 방출에 실험적으로 발표</td>
</tr>
</tbody></table>
<ul>
<li>TurbopackGc: Turbopack을 구성하여 메모리와 지속적 캐시에서 무제한 작업을 제거하십시오. <a href="#/docs/app/api-reference/config/next-config-js/turbopackGc">↗ turbopackGc</a></li>
<li>TurbopackSeedCacheFromWorktree: Turbopack FileSystem Cache를 새로운 git worktree에서 다른 저장소의 체크 아웃에서 시드링하십시오. <a href="#/docs/app/api-reference/config/next-config-js/turbopackSeedCacheFromWorktree">↗ turbopackSeedCacheFromWorktree</a></li>
</ul>
`,
  en: `<h2 id="usage">Usage</h2>
<p>Turbopack FileSystem Cache enables Turbopack to reduce work across <code>next dev</code> or <code>next build</code> commands. When enabled, Turbopack will save and restore data under the <code>.next</code> directory between runs, which can greatly speed up subsequent builds and dev sessions.</p>
<p>Two options control the cache, one for <code>next dev</code> and one for <code>next build</code>. Both are enabled by default:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    turbopackFileSystemCacheForDev: true,
    turbopackFileSystemCacheForBuild: true,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    turbopackFileSystemCacheForDev: true,
    turbopackFileSystemCacheForBuild: true,
  },
}

module.exports = nextConfig</code></pre>
<h2 id="options">Options</h2>
<ul>
<li><strong><code>turbopackFileSystemCacheForDev</code></strong> (default: <code>true</code>): caches Turbopack's work for <code>next dev</code> in <code>.next/dev/cache/turbopack</code>. Restarting the dev server reuses the previous compilation.</li>
<li><strong><code>turbopackFileSystemCacheForBuild</code></strong> (default: <code>true</code>): caches Turbopack's work for <code>next build</code> in <code>.next/cache/turbopack</code>. Subsequent builds start warm. See <a href="#/docs/app/api-reference/config/next-config-js/turbopackFileSystemCache#build-environments">Build environments</a>.</li>
</ul>
<p>Set either option to <code>false</code> to opt out.</p>
<h2 id="build-environments">Build environments</h2>
<p>The build cache lives in <code>.next/cache</code>. Builds only get faster when that directory is restored before each build.</p>
<ul>
<li><strong>Self-hosted builds</strong>: reuse the same working directory between builds. Containerized builds start from a clean layer and do not carry <code>.next/cache</code> over unless you cache or mount it explicitly.</li>
<li><strong>CI providers</strong>: <a href="#/docs/app/guides/ci-build-caching">configure build caching</a> for <code>.next/cache</code>.</li>
</ul>
<p>If your build environment never preserves <code>.next/cache</code>, set <code>turbopackFileSystemCacheForBuild: false</code> to skip writing a cache that will not be read.</p>
<h2 id="git-worktrees">Git worktrees</h2>
<p>Each <a href="https://git-scm.com/docs/git-worktree">git worktree</a> has its own <code>.next</code> directory, so a new worktree normally starts with a cold cache. Enable <a href="#/docs/app/api-reference/config/next-config-js/turbopackSeedCacheFromWorktree"><code>turbopackSeedCacheFromWorktree</code></a> to seed a new worktree's cache from the most recently used cache in another checkout of the same repository.</p>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.3.0</code></td>
<td>FileSystem caching is enabled by default for builds</td>
</tr>
<tr>
<td><code>v16.1.0</code></td>
<td>FileSystem caching is enabled by default for development</td>
</tr>
<tr>
<td><code>v16.0.0</code></td>
<td>Beta release with separate flags for build and dev</td>
</tr>
<tr>
<td><code>v15.5.0</code></td>
<td>Persistent caching released as experimental on canary releases</td>
</tr>
</tbody></table>
<ul>
<li><a href="#/docs/app/api-reference/config/next-config-js/turbopackGc">turbopackGc</a>: Configure Turbopack to remove unreachable work from memory and the persistent cache.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/turbopackSeedCacheFromWorktree">turbopackSeedCacheFromWorktree</a>: Warm-start the Turbopack FileSystem Cache in a new git worktree by seeding it from another checkout of the same repository.</li>
</ul>
`
})
