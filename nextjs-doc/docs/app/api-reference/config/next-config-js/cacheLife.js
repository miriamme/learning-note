registerDocument("/docs/app/api-reference/config/next-config-js/cacheLife", {
  ko: `<p><a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a> 옵션은 <code>cacheLife</code> 함수 내부 컴포넌트이나 기능에 사용할 때 사용자 지정 캐시 프로파일을 정의할 수 있으며 <code>use cache</code> 지시어의 범위 내에서도 사용할 수 있습니다. <a href="#/docs/app/api-reference/directives/use-cache">↗ use cache directive</a></p>
<h2 id="usage">사용법</h2>
<p>프로파일을 정의하려면 캐시 컴포넌트를 플래그를 활성화하고 다음.config.js 파일에서 캐시 라이프 객체의 캐시 프로파일을 추가하십시오. 예를 들어, 블로그 프로필 : <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">↗ cacheComponents flag</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
  cacheLife: {
    blog: {
      stale: 3600, // 1 hour
      revalidate: 900, // 15 minutes
      expire: 86400, // 1 day
    },
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  cacheComponents: true,
  cacheLife: {
    blog: {
      stale: 3600, // 1 hour
      revalidate: 900, // 15 minutes
      expire: 86400, // 1 day
    },
  },
}</code></pre>
<p>이제는 다음과 같이 컴포넌트 또는 기능에 있는 이 관례 <code>blog</code> 윤곽을 사용할 수 있습니다:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={4,5} title="app/actions.ts"'><code>import { cacheLife } from 'next/cache'

export async function getCachedData() {
  'use cache'
  cacheLife('blog')
  const res = await fetch('https://api.example.com/data')
  const data = await res.json()
  return data
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={4,5} title="app/actions.js"'><code>import { cacheLife } from 'next/cache'

export async function getCachedData() {
  'use cache'
  cacheLife('blog')
  const res = await fetch('https://api.example.com/data')
  const data = await res.json()
  return data
}</code></pre>
<p>동일한 이름 (<code>default</code>, <code>seconds</code>, <code>minutes</code>, <code>hours</code>, <code>days</code>, <code>weeks</code> 또는 <code>max</code>)로 정의하여 내장 프로필을 삭제할 수 있습니다. <code>default</code> 캐시 프로파일을 오버라이드하십시오. <a href="#/docs/app/api-reference/functions/cacheLife#overriding-the-default-cache-profiles">↗ 기본 캐시 프로파일을 overriding</a></p>
<h2 id="reference">레퍼런스</h2>
<p>구성 객체는 다음과 같은 형식의 키 값이 있습니다.</p>
<table>
<thead>
<tr>
<th>(주)제이</th>
<th>값</th>
<th>설명</th>
<th><strong>Requirement</strong></th>
</tr>
</thead>
<tbody><tr>
<td><code>stale</code></td>
<td><code>number</code></td>
<td>클라이언트가 서버 검사 없이 값을 캐시해야 합니다.</td>
<td>선택 사항</td>
</tr>
<tr>
<td><code>revalidate</code></td>
<td><code>number</code></td>
<td>캐시가 서버에서 새로 고침해야 할 빈도; stale 값은 재 유효성 검사 중에 제공 될 수 있습니다.</td>
<td>선택 사항</td>
</tr>
<tr>
<td><code>expire</code></td>
<td><code>number</code></td>
<td>값이 동적으로 전환하기 전에 stale을 유지할 수 있는 최대 지속 시간.</td>
<td>선택 사항 - <code>revalidate</code>보다 더 길어야합니다.</td>
</tr>
</tbody></table>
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
<td><code>cacheLife</code> 안정화 및 <code>experimental.cacheLife</code>에서 최고 수준의 <code>cacheLife</code> 옵션으로 이동.</td>
</tr>
</tbody></table>
<h2 id="related">관련 문서</h2>
<p>관련 API 참조를 볼 수 있습니다.</p>
<ul>
<li>캐시를 사용: 다음에.js 애플리케이션에서 데이터를 캐시하는 "<a href="#/docs/app/api-reference/directives/use-cache">use cache</a>" 지시어를 사용하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers">cacheHandlers</a>: Next.js에서 캐시 지시를 사용하는 사용자 정의 캐시 핸들러 구성.</li>
<li><a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a>: 캐시 기능이나 컴포넌트을 위한 캐시 만료 시간을 설정하는 캐시 라이프 함수를 사용하는 방법을 알아보세요.</li>
</ul>
`,
  en: `<p>The <code>cacheLife</code> option allows you to define <strong>custom cache profiles</strong> when using the <a href="#/docs/app/api-reference/functions/cacheLife"><code>cacheLife</code></a> function inside components or functions, and within the scope of the <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code> directive</a>.</p>
<h2 id="usage">Usage</h2>
<p>To define a profile, enable the <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents"><code>cacheComponents</code> flag</a> and add the cache profile in the <code>cacheLife</code> object in the <code>next.config.js</code> file. For example, a <code>blog</code> profile:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
  cacheLife: {
    blog: {
      stale: 3600, // 1 hour
      revalidate: 900, // 15 minutes
      expire: 86400, // 1 day
    },
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  cacheComponents: true,
  cacheLife: {
    blog: {
      stale: 3600, // 1 hour
      revalidate: 900, // 15 minutes
      expire: 86400, // 1 day
    },
  },
}</code></pre>
<p>You can now use this custom <code>blog</code> configuration in your component or function as follows:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={4,5} title="app/actions.ts"'><code>import { cacheLife } from 'next/cache'

export async function getCachedData() {
  'use cache'
  cacheLife('blog')
  const res = await fetch('https://api.example.com/data')
  const data = await res.json()
  return data
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={4,5} title="app/actions.js"'><code>import { cacheLife } from 'next/cache'

export async function getCachedData() {
  'use cache'
  cacheLife('blog')
  const res = await fetch('https://api.example.com/data')
  const data = await res.json()
  return data
}</code></pre>
<p>You can also override a built-in profile by defining one with the same name (<code>default</code>, <code>seconds</code>, <code>minutes</code>, <code>hours</code>, <code>days</code>, <code>weeks</code>, or <code>max</code>). See <a href="#/docs/app/api-reference/functions/cacheLife#overriding-the-default-cache-profiles">Overriding the default cache profiles</a>.</p>
<h2 id="reference">Reference</h2>
<p>The configuration object has key values with the following format:</p>
<table>
<thead>
<tr>
<th><strong>Property</strong></th>
<th><strong>Value</strong></th>
<th><strong>Description</strong></th>
<th><strong>Requirement</strong></th>
</tr>
</thead>
<tbody><tr>
<td><code>stale</code></td>
<td><code>number</code></td>
<td>Duration the client should cache a value without checking the server.</td>
<td>Optional</td>
</tr>
<tr>
<td><code>revalidate</code></td>
<td><code>number</code></td>
<td>Frequency at which the cache should refresh on the server; stale values may be served while revalidating.</td>
<td>Optional</td>
</tr>
<tr>
<td><code>expire</code></td>
<td><code>number</code></td>
<td>Maximum duration for which a value can remain stale before switching to dynamic.</td>
<td>Optional - Must be longer than <code>revalidate</code></td>
</tr>
</tbody></table>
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
<td><code>cacheLife</code> stabilized and moved from <code>experimental.cacheLife</code> to the top-level <code>cacheLife</code> option.</td>
</tr>
</tbody></table>
<h2 id="related">Related</h2>
<p>View related API references.</p>
<ul>
<li><a href="#/docs/app/api-reference/directives/use-cache">use cache</a>: Learn how to use the "use cache" directive to cache data in your Next.js application.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers">cacheHandlers</a>: Configure custom cache handlers for use cache directives in Next.js.</li>
<li><a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a>: Learn how to use the cacheLife function to set the cache expiration time for a cached function or component.</li>
</ul>
`
})
