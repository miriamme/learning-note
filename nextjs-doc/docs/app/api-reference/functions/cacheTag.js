registerDocument("/docs/app/api-reference/functions/cacheTag", {
  ko: `<p><code>cacheTag</code> 함수를 사용하면 주문한 유효성에 대한 캐시 된 데이터를 태그할 수 있습니다. 캐시 항목이있는 태그를 연관시키거나 다른 캐시 된 데이터에 영향을 미치지 않고 특정 캐시 항목을 다시 유효하게 할 수 있습니다.</p>
<h2 id="usage">사용법</h2>
<p><code>cacheTag</code>을 사용하려면 <code>cacheComponents</code> 플래그를 <code>next.config.js</code> 파일에 사용하세요. <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">↗ cacheComponents flag</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>const nextConfig = {
  cacheComponents: true,
}

module.exports = nextConfig</code></pre>
<p><code>cacheTag</code> 함수는 하나 이상의 문자열 값을 갖습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/data.ts"'><code>import { cacheTag } from 'next/cache'

export async function getData() {
  'use cache'
  cacheTag('my-data')
  const res = await fetch('https://api.example.com/data')
  const data = await res.json()
  return data
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/data.js"'><code>import { cacheTag } from 'next/cache'

export async function getData() {
  'use cache'
  cacheTag('my-data')
  const res = await fetch('https://api.example.com/data')
  const data = await res.json()
  return data
}</code></pre>
<p>서버 기능 또는 <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a>에서 캐시를 제거 할 수 있습니다. <a href="#/docs/app/getting-started/mutating-data">↗ Server Function</a></p>
<ul>
<li><a href="#/docs/app/api-reference/functions/updateTag">updateTag</a>을 사용하여 사용자의 변경을 만들고 다음 읽기는 신선한 데이터를 즉시 읽을 수 있어야하는 형태 및 다른 사용자 트리거 된 mutations와 같은 시나리오를 읽습니다. <code>updateTag</code>은 Server Functions에서만 사용할 수 있습니다.</li>
<li>스테이플 데이터를 사용할 수 있는 경우 <a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag</a>을 사용하여 재검증이 배경에 발생하거나, <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a> 또는 기타 컨텍스트에서 재검증이 발생할 수 있습니다.</li>
</ul>
<p>예를 들어,이 서버 기능은 게시물을 추가하고 모든 캐시 항목 태그 <code>'my-data'</code> 그래서 다음 읽기는 변경을 반영합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/action.ts"'><code>'use server'

import { updateTag } from 'next/cache'

export default async function submit() {
  await addPost()
  updateTag('my-data')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/action.js"'><code>'use server'

import { updateTag } from 'next/cache'

export default async function submit() {
  await addPost()
  updateTag('my-data')
}</code></pre>
<p>여러 서버 인스턴스와 함께 배포하려면 <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers#distributed-tag-coordination">Distributed Tag Coordination</a>을 참조하십시오.</p>
<h2 id="good-to-know">좋은 알고</h2>
<ul>
<li>Idempotent 태그: 같은 태그를 여러 번 적용하면 추가 효과가 없습니다.</li>
<li>Multiple Tags: 여러 문자열 값을 <code>cacheTag</code>로 전달하여 단일 캐시 항목에 여러 태그를 할당할 수 있습니다.</li>
</ul>
<pre data-lang="tsx"><code>cacheTag('tag-one', 'tag-two')</code></pre>
<ul>
<li>제한: 단일 <code>cacheTag()</code> 통화는 최대 128 태그를 수용하며 256 문자의 최대 길이로 각각 가능합니다. 256 문자가 건너 뛰고 있으며, 128 번째 통화를 지나서 모든 태그가 떨어졌습니다. 두 경우 콘솔 경고를 기록합니다.</li>
</ul>
<h2 id="examples">예제</h2>
<h3 id="tagging-components-or-functions">Tagging 컴포넌트 또는 함수</h3>
<p>캐시된 함수 또는 컴포넌트 내에서 <code>cacheTag</code>를 호출하여 캐시된 데이터를 태그:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/components/bookings.tsx"'><code>import { cacheTag } from 'next/cache'

interface BookingsProps {
  type: string
}

export async function Bookings({ type = 'haircut' }: BookingsProps) {
  'use cache'
  cacheTag('bookings-data')

  async function getBookingsData() {
    const response = await fetch(
      \`https://api.example.com/bookings?type=\${encodeURIComponent(type)}\`
    )
    const data = await response.json()
    return data
  }

  return //...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/components/bookings.js"'><code>import { cacheTag } from 'next/cache'

export async function Bookings({ type = 'haircut' }) {
  'use cache'
  cacheTag('bookings-data')

  async function getBookingsData() {
    const response = await fetch(
      \`https://api.example.com/bookings?type=\${encodeURIComponent(type)}\`
    )
    const data = await response.json()
    return data
  }

  return //...
}</code></pre>
<h3 id="creating-tags-from-external-data">외부 데이터에서 태그 만들기</h3>
<p>캐시 입력을 태그하는 async 함수에서 반환된 데이터를 사용할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/components/bookings.tsx"'><code>import { cacheTag } from 'next/cache'

interface BookingsProps {
  type: string
}

export async function Bookings({ type = 'haircut' }: BookingsProps) {
  async function getBookingsData() {
    'use cache'
    const response = await fetch(
      \`https://api.example.com/bookings?type=\${encodeURIComponent(type)}\`
    )
    const data = await response.json()
    cacheTag('bookings-data', data.id)
    return data
  }
  return //...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/components/bookings.js"'><code>import { cacheTag } from 'next/cache'

export async function Bookings({ type = 'haircut' }) {
  async function getBookingsData() {
    'use cache'
    const response = await fetch(
      \`https://api.example.com/bookings?type=\${encodeURIComponent(type)}\`
    )
    const data = await response.json()
    cacheTag('bookings-data', data.id)
    return data
  }
  return //...
}</code></pre>
<h3 id="invalidating-tagged-cache">태그 캐시를 잘못</h3>
<p><a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag</a>을 사용하면 필요한 경우 특정 태그에 대한 캐시를 유효성 검사 할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/actions.ts"'><code>'use server'

import { revalidateTag } from 'next/cache'

export async function updateBookings() {
  await updateBookingData()
  revalidateTag('bookings-data', 'max')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/actions.js"'><code>'use server'

import { revalidateTag } from 'next/cache'

export async function updateBookings() {
  await updateBookingData()
  revalidateTag('bookings-data', 'max')
}</code></pre>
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
<td><code>cacheTag</code> 안정화. <code>unstable_cacheTag</code>가 작동.</td>
</tr>
</tbody></table>
<p>다음을 참조하십시오.js 16 업그레이드 가이드 <code>unstable_cacheTag</code>에서 <code>cacheTag</code>로 가져 오기를 업데이트합니다. <a href="#/docs/app/guides/upgrading/version-16#cachelife-and-cachetag">↗ Next.js 16 upgrade guide</a></p>
<h2 id="related">관련 문서</h2>
<p>관련 API 참조를 볼 수 있습니다.</p>
<ul>
<li><a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a>: Next.js에서 캐시 컴포넌트를 활성화하는 방법을 알아보세요.</li>
<li>캐시를 사용: 다음에.js 애플리케이션에서 데이터를 캐시하는 "<a href="#/docs/app/api-reference/directives/use-cache">use cache</a>" 지시어를 사용하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag</a>: revalidateTag 함수의 API 참조.</li>
<li><a href="#/docs/app/api-reference/functions/updateTag">updateTag</a>: updateTag 함수에 대한 API 참조.</li>
<li><a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a>: 캐시 기능이나 컴포넌트을 위한 캐시 만료 시간을 설정하는 캐시 라이프 함수를 사용하는 방법을 알아보세요.</li>
</ul>
`,
  en: `<p>The <code>cacheTag</code> function allows you to tag cached data for on-demand invalidation. By associating tags with cache entries, you can selectively purge or revalidate specific cache entries without affecting other cached data.</p>
<h2 id="usage">Usage</h2>
<p>To use <code>cacheTag</code>, enable the <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents"><code>cacheComponents</code> flag</a> in your <code>next.config.js</code> file:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>const nextConfig = {
  cacheComponents: true,
}

module.exports = nextConfig</code></pre>
<p>The <code>cacheTag</code> function takes one or more string values.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/data.ts"'><code>import { cacheTag } from 'next/cache'

export async function getData() {
  'use cache'
  cacheTag('my-data')
  const res = await fetch('https://api.example.com/data')
  const data = await res.json()
  return data
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/data.js"'><code>import { cacheTag } from 'next/cache'

export async function getData() {
  'use cache'
  cacheTag('my-data')
  const res = await fetch('https://api.example.com/data')
  const data = await res.json()
  return data
}</code></pre>
<p>You can then purge the cache on-demand from a <a href="#/docs/app/getting-started/mutating-data">Server Function</a> or <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a>:</p>
<ul>
<li>Use <a href="#/docs/app/api-reference/functions/updateTag"><code>updateTag</code></a> for read-your-own-writes scenarios, such as forms and other user-triggered mutations, where a user makes a change and the next read should fetch fresh data immediately. <code>updateTag</code> is only available inside Server Functions.</li>
<li>Use <a href="#/docs/app/api-reference/functions/revalidateTag"><code>revalidateTag</code></a> when it is acceptable to serve stale data while revalidation happens in the background, or when revalidating from a <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a> or other context.</li>
</ul>
<p>For example, this Server Function adds a post and then purges every cache entry tagged <code>'my-data'</code> so the next read reflects the change:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/action.ts"'><code>'use server'

import { updateTag } from 'next/cache'

export default async function submit() {
  await addPost()
  updateTag('my-data')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/action.js"'><code>'use server'

import { updateTag } from 'next/cache'

export default async function submit() {
  await addPost()
  updateTag('my-data')
}</code></pre>
<p>For deployments with multiple server instances, see <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers#distributed-tag-coordination">Distributed Tag Coordination</a>.</p>
<h2 id="good-to-know">Good to know</h2>
<ul>
<li><strong>Idempotent Tags</strong>: Applying the same tag multiple times has no additional effect.</li>
<li><strong>Multiple Tags</strong>: You can assign multiple tags to a single cache entry by passing multiple string values to <code>cacheTag</code>.</li>
</ul>
<pre data-lang="tsx"><code>cacheTag('tag-one', 'tag-two')</code></pre>
<ul>
<li><strong>Limits</strong>: A single <code>cacheTag()</code> call accepts up to 128 tags, each with a maximum length of 256 characters. Tags longer than 256 characters are skipped, and any tags past the 128th in one call are dropped. Both cases log a console warning.</li>
</ul>
<h2 id="examples">Examples</h2>
<h3 id="tagging-components-or-functions">Tagging components or functions</h3>
<p>Tag your cached data by calling <code>cacheTag</code> within a cached function or component:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/components/bookings.tsx"'><code>import { cacheTag } from 'next/cache'

interface BookingsProps {
  type: string
}

export async function Bookings({ type = 'haircut' }: BookingsProps) {
  'use cache'
  cacheTag('bookings-data')

  async function getBookingsData() {
    const response = await fetch(
      \`https://api.example.com/bookings?type=\${encodeURIComponent(type)}\`
    )
    const data = await response.json()
    return data
  }

  return //...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/components/bookings.js"'><code>import { cacheTag } from 'next/cache'

export async function Bookings({ type = 'haircut' }) {
  'use cache'
  cacheTag('bookings-data')

  async function getBookingsData() {
    const response = await fetch(
      \`https://api.example.com/bookings?type=\${encodeURIComponent(type)}\`
    )
    const data = await response.json()
    return data
  }

  return //...
}</code></pre>
<h3 id="creating-tags-from-external-data">Creating tags from external data</h3>
<p>You can use the data returned from an async function to tag the cache entry.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/components/bookings.tsx"'><code>import { cacheTag } from 'next/cache'

interface BookingsProps {
  type: string
}

export async function Bookings({ type = 'haircut' }: BookingsProps) {
  async function getBookingsData() {
    'use cache'
    const response = await fetch(
      \`https://api.example.com/bookings?type=\${encodeURIComponent(type)}\`
    )
    const data = await response.json()
    cacheTag('bookings-data', data.id)
    return data
  }
  return //...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/components/bookings.js"'><code>import { cacheTag } from 'next/cache'

export async function Bookings({ type = 'haircut' }) {
  async function getBookingsData() {
    'use cache'
    const response = await fetch(
      \`https://api.example.com/bookings?type=\${encodeURIComponent(type)}\`
    )
    const data = await response.json()
    cacheTag('bookings-data', data.id)
    return data
  }
  return //...
}</code></pre>
<h3 id="invalidating-tagged-cache">Invalidating tagged cache</h3>
<p>Using <a href="#/docs/app/api-reference/functions/revalidateTag"><code>revalidateTag</code></a>, you can invalidate the cache for a specific tag when needed:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/actions.ts"'><code>'use server'

import { revalidateTag } from 'next/cache'

export async function updateBookings() {
  await updateBookingData()
  revalidateTag('bookings-data', 'max')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/actions.js"'><code>'use server'

import { revalidateTag } from 'next/cache'

export async function updateBookings() {
  await updateBookingData()
  revalidateTag('bookings-data', 'max')
}</code></pre>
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
<td><code>cacheTag</code> stabilized. <code>unstable_cacheTag</code> deprecated.</td>
</tr>
</tbody></table>
<p>See the <a href="#/docs/app/guides/upgrading/version-16#cachelife-and-cachetag">Next.js 16 upgrade guide</a> to update imports from <code>unstable_cacheTag</code> to <code>cacheTag</code>.</p>
<h2 id="related">Related</h2>
<p>View related API references.</p>
<ul>
<li><a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a>: Learn how to enable the cacheComponents flag in Next.js.</li>
<li><a href="#/docs/app/api-reference/directives/use-cache">use cache</a>: Learn how to use the "use cache" directive to cache data in your Next.js application.</li>
<li><a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag</a>: API Reference for the revalidateTag function.</li>
<li><a href="#/docs/app/api-reference/functions/updateTag">updateTag</a>: API Reference for the updateTag function.</li>
<li><a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a>: Learn how to use the cacheLife function to set the cache expiration time for a cached function or component.</li>
</ul>
`
})
