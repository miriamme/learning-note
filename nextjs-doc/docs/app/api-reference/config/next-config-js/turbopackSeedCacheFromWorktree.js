registerDocument("/docs/app/api-reference/config/next-config-js/turbopackSeedCacheFromWorktree", {
  ko: `<blockquote>
<p>이 기능은 현재 실험 및 변경할 수 있으며, 생산에 권장되지 않습니다. <a href="https://github.com/vercel/next.js/issues">GitHub</a>에서 피드백을 공유하고 공유하십시오.</p>
</blockquote>
<p><code>experimental.turbopackSeedCacheFromWorktree</code> 옵션은 따뜻한 Turbopack FileSystem 캐시를 사용하여 새로운 <a href="https://git-scm.com/docs/git-worktree">git worktree</a> 시작을 허용합니다. <code>next dev</code> 또는 <code>next build</code>가 아직 캐시가없는 worktree에서 시작되면 Next.js는 동일한 저장소의 다른 체크 아웃에서 가장 최근 사용되는 캐시에서 씨앗이 사용되므로 worktree가 추운 것을 시작합니다. <a href="#/docs/app/api-reference/config/next-config-js/turbopackFileSystemCache">↗ Turbopack FileSystem Cache</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts highlight={5} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    turbopackSeedCacheFromWorktree: true,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js highlight={4} title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    turbopackSeedCacheFromWorktree: true,
  },
}

module.exports = nextConfig</code></pre>
<h2 id="reference">레퍼런스</h2>
<p><code>turbopackSeedCacheFromWorktree</code>은 <code>false</code>에 불린과 기본값입니다. Turbopack을 사용할 때 <code>next dev</code> 및 <code>next build</code> 모두에 적용됩니다.</p>
<h2 id="how-it-works">어떻게 작동 하는지</h2>
<p>Seeding은 dev 서버가 시작될 때 실행되는 한 번의 사본입니다. worktrees 사이 단일 캐시를 공유하지 않습니다.</p>
<ol>
<li>연결된 워크 트리에서만 가능합니다. Next.js는 <code>.git</code> 파일 (<code>.git</code> 디렉터리보다 오히려)를 찾습니다. 연결 된 워크 트리는 있고 <code>gitdir:</code> 라인이 메인 저장소를 찾아야합니다. 주요 체크 아웃에서 옵션은 아무것도 없습니다.</li>
<li>worktree가 캐시가 없을 때만. 현재의 다음에 worktree의 캐시가 있다면, 이미 항목이 있고, Seeding은 건너 뛰고 있습니다.</li>
<li>최근 캐시를 선택합니다. Next.js는 저장소의 주요 체크 아웃과 다른 모든 연결 된 워크 트리를 확인하고 동일한 프로젝트 경로와 동일한 캐시 버전으로 확인합니다. 그것은 대부분의 최근 기록 된 캐시에서 씨앗입니다.</li>
<li>복사 대신 링크. Immutable 캐시 파일은 하드 링크되어 있으므로, 시드 워크 트리는 소스로 디스크 공간을 처음 공유합니다. 캐시가 업데이트되면 시간이 지나면 두 개의 사본이 다이브 덩어리가 업데이트됩니다.</li>
</ol>
<blockquote>
<p>알아 두기</p>
<ul>
<li>FileSystem Cache가 현재 명령을 활성화 할 때에만 유용합니다. <code>turbopackFileSystemCacheForDev</code> 또는 <code>turbopackFileSystemCacheForBuild</code>를 통해.</li>
<li>시드 후, 두 개의 캐시가 독립적입니다. 아무런 동기화에서 유지하고, 두 개의 사본이 더 적은을 공유하고, 두 번 이상 시간을 초과하지 않습니다.</li>
<li>소스 캐시는 Next.js의 같은 버전에 의해 작성되어야 합니다. 다른 버전의 캐치는 무시됩니다.</li>
<li>하드 링크는 파일 시스템에서 작동하지 않습니다. worktree가 소스 체크 아웃에서 다른 볼륨에 있다면, 시드는 경고와 worktree가 추운 것을 시작합니다.</li>
</ul>
</blockquote>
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
<td><code>experimental.turbopackSeedCacheFromWorktree</code> 구성 추가.</td>
</tr>
</tbody></table>
<ul>
<li>TurbopackFileSystemCache: Turbopack 빌드를 위한 FileSystem Caching을 활성화하고 구성하는 방법을 알아보세요. <a href="#/docs/app/api-reference/config/next-config-js/turbopackFileSystemCache">↗ turbopackFileSystemCache</a></li>
<li>TurbopackGc: Turbopack을 구성하여 메모리와 지속적 캐시에서 무제한 작업을 제거하십시오. <a href="#/docs/app/api-reference/config/next-config-js/turbopackGc">↗ turbopackGc</a></li>
</ul>
`,
  en: `<blockquote>
<p>This feature is currently experimental and subject to change, it’s not recommended for production. Try it out and share your feedback on <a href="https://github.com/vercel/next.js/issues">GitHub</a>.</p>
</blockquote>
<p>The <code>experimental.turbopackSeedCacheFromWorktree</code> option lets a new <a href="https://git-scm.com/docs/git-worktree">git worktree</a> start with a warm <a href="#/docs/app/api-reference/config/next-config-js/turbopackFileSystemCache">Turbopack FileSystem Cache</a>. When <code>next dev</code> or <code>next build</code> starts in a worktree that has no cache yet, Next.js seeds it from the most recently used cache in another checkout of the same repository, so the first run in that worktree doesn't start cold.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts highlight={5} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    turbopackSeedCacheFromWorktree: true,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js highlight={4} title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    turbopackSeedCacheFromWorktree: true,
  },
}

module.exports = nextConfig</code></pre>
<h2 id="reference">Reference</h2>
<p><code>turbopackSeedCacheFromWorktree</code> is a boolean and defaults to <code>false</code>. It applies to both <code>next dev</code> and <code>next build</code> when they use Turbopack.</p>
<h2 id="how-it-works">How it works</h2>
<p>Seeding is a one-time copy that runs when the dev server or build starts. It does not share a single cache between worktrees.</p>
<ol>
<li><strong>Only in a linked worktree.</strong> Next.js looks for a <code>.git</code> file (rather than a <code>.git</code> directory), which only linked worktrees have, and follows its <code>gitdir:</code> line to find the main repository. In the main checkout, the option does nothing.</li>
<li><strong>Only when the worktree has no cache.</strong> If the worktree's cache for the current Next.js version already has entries, seeding is skipped.</li>
<li><strong>Picks the most recent cache.</strong> Next.js checks the main checkout and every other linked worktree of the repository, at the same project path and with the same cache version. It seeds from the cache that was most recently written.</li>
<li><strong>Links instead of copying.</strong> Immutable cache files are hard-linked, so the seeded worktree initially shares their disk space with the source. Over time as the cache is updates the two copies will diverge.</li>
</ol>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>The option is only useful when the FileSystem Cache is enabled for the current command, through <code>turbopackFileSystemCacheForDev</code> or <code>turbopackFileSystemCacheForBuild</code>.</li>
<li>After seeding, the two caches are independent. Nothing keeps them in sync, and over time the two copies will diverge and share less and less.</li>
<li>The source cache must have been written by the same version of Next.js. Caches from other versions are ignored.</li>
<li>Hard links don't work across filesystems. If the worktree is on a different volume from the source checkout, seeding fails with a warning and the worktree starts cold.</li>
</ul>
</blockquote>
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
<td><code>experimental.turbopackSeedCacheFromWorktree</code> configuration added.</td>
</tr>
</tbody></table>
<ul>
<li><a href="#/docs/app/api-reference/config/next-config-js/turbopackFileSystemCache">turbopackFileSystemCache</a>: Learn how to enable and configure FileSystem Caching for Turbopack builds</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/turbopackGc">turbopackGc</a>: Configure Turbopack to remove unreachable work from memory and the persistent cache.</li>
</ul>
`
})
