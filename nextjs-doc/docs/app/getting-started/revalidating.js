registerDocument("/docs/app/getting-started/revalidating", {
  ko: `<blockquote>
<p>이 페이지는 <code>next.config.ts</code> 파일에서 <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents: true</a>을 설정하여 <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">캐시 컴포넌트</a>와 재 유효성을 다룹니다. 캐시 컴포넌트를 사용하지 않으면 캐싱 및 재 유효성 검사 (이전 모델) 가이드를 참조하십시오. <a href="#/docs/app/guides/caching-without-cache-components">↗ 캐싱과 재검증(이전 모델)</a></p>
</blockquote>
<p>Revalidation은 캐시 된 데이터를 업데이트하는 과정입니다. 콘텐츠가 신선하게 유지하면서 빠르고 캐시 된 응답을 유지하게됩니다. 두 가지 전략이 있습니다.</p>
<ul>
<li>Time-based revalidation: 자동적으로 <a href="#/docs/app/getting-started/revalidating#cachelife">cacheLife</a>를 사용하여 설정된 기간 후에 캐시된 데이터를 새로 고침합니다.</li>
<li>주문 재부동: <a href="#/docs/app/getting-started/revalidating#revalidatetag">revalidateTag</a>, <a href="#/docs/app/getting-started/revalidating#updatetag">updateTag</a>, <a href="#/docs/app/getting-started/revalidating#revalidatepath">revalidatePath</a>를 사용하여 뮤테이션 후 수동으로 캐시 된 데이터를 유효성.</li>
</ul>
<h2 id="cachelife"><code>cacheLife</code></h2>
<p><a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a>는 긴 캐시 된 데이터가 유효하다는 것을 제어합니다. 캐시 수명을 설정하기 위해 <a href="#/docs/app/api-reference/directives/use-cache">use cache</a> 범위 안에 사용하십시오.</p>
<pre data-lang='tsx highlight={1,4,5} title="app/lib/data.ts"'><code>import { cacheLife } from 'next/cache'

export async function getProducts() {
  'use cache'
  cacheLife('hours')
  return db.query('SELECT * FROM products')
}</code></pre>
<p><code>cacheLife</code>는 프로파일 이름 또는 사용자 정의 구성 객체를 허용합니다.</p>
<table>
<thead>
<tr>
<th>(주)디지</th>
<th><code>stale</code></th>
<th><code>revalidate</code></th>
<th><code>expire</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>default</code></td>
<td>5m</td>
<td>15m</td>
<td>결코</td>
</tr>
<tr>
<td><code>seconds</code></td>
<td>30s</td>
<td>1s</td>
<td>60s</td>
</tr>
<tr>
<td><code>minutes</code></td>
<td>5m</td>
<td>1m</td>
<td>1h</td>
</tr>
<tr>
<td><code>hours</code></td>
<td>5m</td>
<td>1h</td>
<td>1 년 전</td>
</tr>
<tr>
<td><code>days</code></td>
<td>5m</td>
<td>1 년 전</td>
<td>1w</td>
</tr>
<tr>
<td><code>weeks</code></td>
<td>5m</td>
<td>1w</td>
<td>30d</td>
</tr>
<tr>
<td><code>max</code></td>
<td>5m</td>
<td>30d</td>
<td>1y</td>
</tr>
</tbody></table>
<p>잘 grained 통제를 위해, 목표를 통과하십시오:</p>
<pre data-lang="tsx highlight={2-6}"><code>'use cache'
cacheLife({
  stale: 3600, // 1 hour until considered stale
  revalidate: 7200, // 2 hours until revalidated
  expire: 86400, // 1 day until expired
})</code></pre>
<blockquote>
<p>알아 두기</p>
<p>캐시는 <code>seconds</code> 프로파일, <code>revalidate: 0</code> 또는 <code>expire</code>를 5 분 미만으로 사용하는 경우 "짧은 라이브"로 간주됩니다. 짧은 라이브 캐시는 사전 렌더링에서 자동으로 제외되며 대신 동적 구멍이됩니다. 세부 사항에 대한 사전 렌더링 동작을 참조하십시오. <a href="#/docs/app/api-reference/functions/cacheLife#prerendering-behavior">↗ Prerendering 행동</a></p>
</blockquote>
<p>모든 프로파일 및 사용자 정의 구성 옵션에 대한 <code>cacheLife</code> API 참조를 참조하십시오. <a href="#/docs/app/api-reference/functions/cacheLife">↗ cacheLife API reference</a></p>
<h2 id="cachetag"><code>cacheTag</code></h2>
<p><a href="#/docs/app/api-reference/functions/cacheTag">cacheTag</a>은 캐시 된 데이터를 태그하므로 유효하지 않은 주문이 될 수 있습니다. <a href="#/docs/app/api-reference/directives/use-cache">use cache</a> 범위 내에서 사용하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/lib/data.ts"'><code>import { cacheTag } from 'next/cache'

export async function getProducts() {
  'use cache'
  cacheTag('products')
  return db.query('SELECT * FROM products')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/lib/data.js"'><code>import { cacheTag } from 'next/cache'

export async function getProducts() {
  'use cache'
  cacheTag('products')
  return db.query('SELECT * FROM products')
}</code></pre>
<p>태그가되면 <a href="#/docs/app/getting-started/revalidating#revalidatetag">revalidateTag</a> 또는 <a href="#/docs/app/getting-started/revalidating#updatetag">updateTag</a>를 사용하여 캐시를 유효성 검사합니다.</p>
<p><code>cacheTag</code> API 참조를 참조하여 더 많은 것을 배우십시오. <a href="#/docs/app/api-reference/functions/cacheTag">↗ cacheTag API reference</a></p>
<h2 id="revalidatetag"><code>revalidateTag</code></h2>
<p><code>revalidateTag</code> 권장 <code>'max'</code> 프로파일은 stale-while-revalidate semantics 태그로 캐시 항목을 잘못합니다. Stale content는, 새 콘텐츠가 배경에 로드되어 있는 동안 즉시 제공됩니다. 이것은 업데이트가 허용되지 않는 내용에 이상적입니다, 블로그 게시물 또는 제품 카탈로그와 같은.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={1,5} title="app/lib/actions.ts"'><code>import { revalidateTag } from 'next/cache'

export async function updateUser(id: string) {
  // Mutate data
  revalidateTag('user', 'max') // Recommended: stale-while-revalidate
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={1,5} title="app/lib/actions.js"'><code>import { revalidateTag } from 'next/cache'

export async function updateUser(id) {
  // Mutate data
  revalidateTag('user', 'max') // Recommended: stale-while-revalidate
}</code></pre>
<p>여러 함수에서 동일한 태그를 재사용하여 모든 것을 한번에 다시 유효하게 할 수 있습니다. <a href="#/docs/app/getting-started/mutating-data">Server Action</a> 또는 <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a>에서 <code>revalidateTag</code>을 호출하십시오.</p>
<blockquote>
<p>알아 두기</p>
<p>두 번째 인수는 신선한 콘텐츠가 배경에서 생성되는 동안 얼마나 긴 stale 함량이 제공 될 수 있는지 설정합니다. 일단 만료되면, 이후 요청 블록 신선한 콘텐츠가 준비 될 때까지. <code>'max'</code>을 사용하여 가장 긴 stale 창을 제공합니다.</p>
</blockquote>
<p><code>revalidateTag</code> API 참조를 참조하여 더 많은 것을 배우십시오. <a href="#/docs/app/api-reference/functions/revalidateTag">↗ revalidateTag API reference</a></p>
<h2 id="updatetag"><code>updateTag</code></h2>
<p><code>updateTag</code>은 즉시 읽기-your-own-writes 시나리오에 대한 캐시 된 데이터를 만료합니다. 사용자는 stale 콘텐츠 대신 자신의 변경을 볼 수 있습니다. <code>revalidateTag</code>와는 달리 서버 동작에서만 사용할 수 있습니다. <a href="#/docs/app/guides/server-actions">↗ Server Actions</a></p>
<blockquote>
<p>알아 두기</p>
<p><code>updateTag</code>은 호출 경로와 잘못된 클라이언트 캐시 항목을 새로 고침합니다. <code>revalidateTag</code>와 범위 및 비교에 대한 클라이언트 캐시 동작을 참조하십시오. <a href="#/docs/app/api-reference/functions/updateTag#client-cache-behavior">↗ client cache behavior</a></p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={1,12} title="app/lib/actions.ts"'><code>import { updateTag } from 'next/cache'
import { redirect } from 'next/navigation'

export async function createPost(formData: FormData) {
  const post = await db.post.create({
    data: {
      title: formData.get('title'),
      content: formData.get('content'),
    },
  })

  updateTag('posts')
  redirect(\`/posts/\${post.id}\`)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={1,12} title="app/lib/actions.js"'><code>import { updateTag } from 'next/cache'
import { redirect } from 'next/navigation'

export async function createPost(formData) {
  const post = await db.post.create({
    data: {
      title: formData.get('title'),
      content: formData.get('content'),
    },
  })

  updateTag('posts')
  redirect(\`/posts/\${post.id}\`)
}</code></pre>
<table>
<thead>
<tr>
<th></th>
<th><code>updateTag</code></th>
<th><code>revalidateTag(tag, 'max')</code></th>
</tr>
</thead>
<tbody><tr>
<td>어디</td>
<td>Server Actions만</td>
<td>Server Actions 및 Route Handlers</td>
</tr>
<tr>
<td>동작 방식</td>
<td>즉시 캐시를 만료</td>
<td>Stale-while-revalidate</td>
</tr>
<tr>
<td>사용 사례</td>
<td>읽음-당신의-own-writes (사용자가 변경을 참조)</td>
<td>배경을 새로 고침 (빛 지연 OK)</td>
</tr>
</tbody></table>
<p><code>updateTag</code> API 참조를 참조하여 더 많은 것을 배우십시오. <a href="#/docs/app/api-reference/functions/updateTag">↗ updateTag API reference</a></p>
<h2 id="revalidatepath"><code>revalidatePath</code></h2>
<p><code>revalidatePath</code>은 특정 경로 경로 경로에 대한 모든 캐시 된 데이터를 유효성. 태그가 그것과 관련되었는지 알 수없는 루트를 재 유효하지 않으려면 그것을 사용합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={1,5} title="app/lib/actions.ts"'><code>import { revalidatePath } from 'next/cache'

export async function updateUser(id: string) {
  // Mutate data
  revalidatePath('/profile')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={1,5} title="app/lib/actions.js"'><code>import { revalidatePath } from 'next/cache'

export async function updateUser(id) {
  // Mutate data
  revalidatePath('/profile')
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>Prefer tag-based revalidation (<code>revalidateTag</code>/<code>updateTag</code>) 는 path-based when possible. 태그 대상 서버 측 캐시된 데이터 더 정확 하 고 그것을 과실 하지 방지. 클라이언트 캐시 유효성 은 더 넓은 범위. <a href="#/docs/app/api-reference/functions/cacheLife#client-cache-behavior">↗ Client cache invalidation</a></p>
</blockquote>
<p><code>revalidatePath</code> API 참조를 참조하여 더 많은 것을 배우십시오. <a href="#/docs/app/api-reference/functions/revalidatePath">↗ revalidatePath API reference</a></p>
<h2 id="what-should-i-cache">어떻게 캐시해야 하나요?</h2>
<p>실행 데이터에 의존하지 않는 캐시 데이터와 시간 동안 캐시에서 OK 인 경우. <code>use cache</code>을 사용하여 <code>cacheLife</code>를 사용하여 행동을 설명합니다. <a href="#/docs/app/getting-started/caching#working-with-runtime-apis">↗ runtime data</a></p>
<p>콘텐츠가 필요하지 않을 때 시간이 기반 재검증, 예를 들어 CMS에서 데이터, <a href="#/docs/app/getting-started/revalidating#cachetag">cacheTag</a>을 사용 하 여 긴 <a href="#/docs/app/getting-started/revalidating#cachelife">cacheLife</a> <code>max</code> 정적 쉘에서 유지. 웹훅을 트리거하는 콘텐츠 소스를 구성하거나 다른 알림, 콘텐츠 변경시 <a href="#/docs/app/getting-started/revalidating#revalidatetag">revalidateTag</a>를 호출합니다. 이 콘텐츠에 대한 불필요한 시간 기반 재검증이 감소합니다.</p>
<blockquote>
<p>알아 두기</p>
<p>서버가 없는 환경에서는, 메모리 캐시 항목은 유효성에 따라 지속되지 않을 수 있습니다. 자세한 내용은 실행 시간 캐싱 고려사항을 참조하십시오. <a href="#/docs/app/api-reference/directives/use-cache#runtime-caching-considerations">↗ runtime caching considerations</a></p>
</blockquote>
<h2 id="api-reference">API 레퍼런스</h2>
<p>이 페이지에 언급된 API에 대해 자세히 알아보세요.</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a>: 캐시 기능이나 컴포넌트을 위한 캐시 만료 시간을 설정하는 캐시 라이프 함수를 사용하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/api-reference/functions/cacheTag">cacheTag</a>: Next.js 애플리케이션에서 캐시 유효성을 관리하기 위해 cacheTag 함수를 사용하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag</a>: revalidateTag 함수의 API 참조.</li>
<li><a href="#/docs/app/api-reference/functions/updateTag">updateTag</a>: updateTag 함수에 대한 API 참조.</li>
<li><a href="#/docs/app/api-reference/functions/revalidatePath">revalidatePath</a>: revalidatePath 함수의 API 참조.</li>
</ul>
`,
  en: `<blockquote>
<p>This page covers revalidation with <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">Cache Components</a>, enabled by setting <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents"><code>cacheComponents: true</code></a> in your <code>next.config.ts</code> file. If you're not using Cache Components, see the <a href="#/docs/app/guides/caching-without-cache-components">Caching and Revalidating (Previous Model)</a> guide.</p>
</blockquote>
<p>Revalidation is the process of updating cached data. It lets you keep serving fast, cached responses while ensuring content stays fresh. There are two strategies:</p>
<ul>
<li><strong>Time-based revalidation</strong>: Automatically refresh cached data after a set duration using <a href="#/docs/app/getting-started/revalidating#cachelife"><code>cacheLife</code></a>.</li>
<li><strong>On-demand revalidation</strong>: Manually invalidate cached data after a mutation using <a href="#/docs/app/getting-started/revalidating#revalidatetag"><code>revalidateTag</code></a>, <a href="#/docs/app/getting-started/revalidating#updatetag"><code>updateTag</code></a>, or <a href="#/docs/app/getting-started/revalidating#revalidatepath"><code>revalidatePath</code></a>.</li>
</ul>
<h2 id="cachelife"><code>cacheLife</code></h2>
<p><a href="#/docs/app/api-reference/functions/cacheLife"><code>cacheLife</code></a> controls how long cached data remains valid. Use it inside a <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code></a> scope to set the cache lifetime.</p>
<pre data-lang='tsx highlight={1,4,5} title="app/lib/data.ts"'><code>import { cacheLife } from 'next/cache'

export async function getProducts() {
  'use cache'
  cacheLife('hours')
  return db.query('SELECT * FROM products')
}</code></pre>
<p><code>cacheLife</code> accepts a profile name or a custom configuration object:</p>
<table>
<thead>
<tr>
<th>Profile</th>
<th><code>stale</code></th>
<th><code>revalidate</code></th>
<th><code>expire</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>default</code></td>
<td>5m</td>
<td>15m</td>
<td>never</td>
</tr>
<tr>
<td><code>seconds</code></td>
<td>30s</td>
<td>1s</td>
<td>60s</td>
</tr>
<tr>
<td><code>minutes</code></td>
<td>5m</td>
<td>1m</td>
<td>1h</td>
</tr>
<tr>
<td><code>hours</code></td>
<td>5m</td>
<td>1h</td>
<td>1d</td>
</tr>
<tr>
<td><code>days</code></td>
<td>5m</td>
<td>1d</td>
<td>1w</td>
</tr>
<tr>
<td><code>weeks</code></td>
<td>5m</td>
<td>1w</td>
<td>30d</td>
</tr>
<tr>
<td><code>max</code></td>
<td>5m</td>
<td>30d</td>
<td>1y</td>
</tr>
</tbody></table>
<p>For fine-grained control, pass an object:</p>
<pre data-lang="tsx highlight={2-6}"><code>'use cache'
cacheLife({
  stale: 3600, // 1 hour until considered stale
  revalidate: 7200, // 2 hours until revalidated
  expire: 86400, // 1 day until expired
})</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>A cache is considered "short-lived" when it uses the <code>seconds</code> profile, <code>revalidate: 0</code>, or <code>expire</code> under 5 minutes. Short-lived caches are automatically excluded from prerenders and become dynamic holes instead. See <a href="#/docs/app/api-reference/functions/cacheLife#prerendering-behavior">Prerendering behavior</a> for details.</p>
</blockquote>
<p>See the <a href="#/docs/app/api-reference/functions/cacheLife"><code>cacheLife</code> API reference</a> for all profiles and custom configuration options.</p>
<h2 id="cachetag"><code>cacheTag</code></h2>
<p><a href="#/docs/app/api-reference/functions/cacheTag"><code>cacheTag</code></a> lets you tag cached data so it can be invalidated on-demand. Use it inside a <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code></a> scope:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/lib/data.ts"'><code>import { cacheTag } from 'next/cache'

export async function getProducts() {
  'use cache'
  cacheTag('products')
  return db.query('SELECT * FROM products')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/lib/data.js"'><code>import { cacheTag } from 'next/cache'

export async function getProducts() {
  'use cache'
  cacheTag('products')
  return db.query('SELECT * FROM products')
}</code></pre>
<p>Once tagged, invalidate the cache using <a href="#/docs/app/getting-started/revalidating#revalidatetag"><code>revalidateTag</code></a> or <a href="#/docs/app/getting-started/revalidating#updatetag"><code>updateTag</code></a>.</p>
<p>See the <a href="#/docs/app/api-reference/functions/cacheTag"><code>cacheTag</code> API reference</a> to learn more.</p>
<h2 id="revalidatetag"><code>revalidateTag</code></h2>
<p><code>revalidateTag</code> with the recommended <code>'max'</code> profile invalidates cache entries by tag using stale-while-revalidate semantics. Stale content is served immediately while fresh content loads in the background. This is ideal for content where a slight delay in updates is acceptable, like blog posts or product catalogs.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={1,5} title="app/lib/actions.ts"'><code>import { revalidateTag } from 'next/cache'

export async function updateUser(id: string) {
  // Mutate data
  revalidateTag('user', 'max') // Recommended: stale-while-revalidate
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={1,5} title="app/lib/actions.js"'><code>import { revalidateTag } from 'next/cache'

export async function updateUser(id) {
  // Mutate data
  revalidateTag('user', 'max') // Recommended: stale-while-revalidate
}</code></pre>
<p>You can reuse the same tag in multiple functions to revalidate them all at once. Call <code>revalidateTag</code> in a <a href="#/docs/app/getting-started/mutating-data">Server Action</a> or <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a>.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>The second argument sets how long stale content can be served while fresh content generates in the background. Once it expires, subsequent requests block until fresh content is ready. Using <code>'max'</code> gives the longest stale window.</p>
</blockquote>
<p>See the <a href="#/docs/app/api-reference/functions/revalidateTag"><code>revalidateTag</code> API reference</a> to learn more.</p>
<h2 id="updatetag"><code>updateTag</code></h2>
<p><code>updateTag</code> immediately expires cached data for read-your-own-writes scenarios — the user sees their change right away instead of stale content. Unlike <code>revalidateTag</code>, it can only be used in <a href="#/docs/app/guides/server-actions">Server Actions</a>.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>updateTag</code> also refreshes the calling route and invalidates client cache entries. See <a href="#/docs/app/api-reference/functions/updateTag#client-cache-behavior">client cache behavior</a> for the scope and comparison with <code>revalidateTag</code>.</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={1,12} title="app/lib/actions.ts"'><code>import { updateTag } from 'next/cache'
import { redirect } from 'next/navigation'

export async function createPost(formData: FormData) {
  const post = await db.post.create({
    data: {
      title: formData.get('title'),
      content: formData.get('content'),
    },
  })

  updateTag('posts')
  redirect(\`/posts/\${post.id}\`)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={1,12} title="app/lib/actions.js"'><code>import { updateTag } from 'next/cache'
import { redirect } from 'next/navigation'

export async function createPost(formData) {
  const post = await db.post.create({
    data: {
      title: formData.get('title'),
      content: formData.get('content'),
    },
  })

  updateTag('posts')
  redirect(\`/posts/\${post.id}\`)
}</code></pre>
<table>
<thead>
<tr>
<th></th>
<th><code>updateTag</code></th>
<th><code>revalidateTag(tag, 'max')</code></th>
</tr>
</thead>
<tbody><tr>
<td><strong>Where</strong></td>
<td>Server Actions only</td>
<td>Server Actions and Route Handlers</td>
</tr>
<tr>
<td><strong>Behavior</strong></td>
<td>Immediately expires cache</td>
<td>Stale-while-revalidate</td>
</tr>
<tr>
<td><strong>Use case</strong></td>
<td>Read-your-own-writes (user sees their change)</td>
<td>Background refresh (slight delay OK)</td>
</tr>
</tbody></table>
<p>See the <a href="#/docs/app/api-reference/functions/updateTag"><code>updateTag</code> API reference</a> to learn more.</p>
<h2 id="revalidatepath"><code>revalidatePath</code></h2>
<p><code>revalidatePath</code> invalidates all cached data for a specific route path. Use it when you want to revalidate a route without knowing which tags are associated with it.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={1,5} title="app/lib/actions.ts"'><code>import { revalidatePath } from 'next/cache'

export async function updateUser(id: string) {
  // Mutate data
  revalidatePath('/profile')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={1,5} title="app/lib/actions.js"'><code>import { revalidatePath } from 'next/cache'

export async function updateUser(id) {
  // Mutate data
  revalidatePath('/profile')
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Prefer tag-based revalidation (<code>revalidateTag</code>/<code>updateTag</code>) over path-based when possible. Tags target server-side cached data more precisely and avoid over-invalidating it. <a href="#/docs/app/api-reference/functions/cacheLife#client-cache-behavior">Client cache invalidation</a> has a broader scope.</p>
</blockquote>
<p>See the <a href="#/docs/app/api-reference/functions/revalidatePath"><code>revalidatePath</code> API reference</a> to learn more.</p>
<h2 id="what-should-i-cache">What should I cache?</h2>
<p>Cache data that doesn't depend on <a href="#/docs/app/getting-started/caching#working-with-runtime-apis">runtime data</a> and that you're OK serving from cache for a period of time. Use <code>use cache</code> with <code>cacheLife</code> to describe that behavior.</p>
<p>When content doesn't need time-based revalidation, for example data from a CMS, use <a href="#/docs/app/getting-started/revalidating#cachetag"><code>cacheTag</code></a> and a long <a href="#/docs/app/getting-started/revalidating#cachelife"><code>cacheLife</code></a> like <code>max</code> to keep it in the static shell. Configure the content source to trigger a webhook, or other notification, that calls <a href="#/docs/app/getting-started/revalidating#revalidatetag"><code>revalidateTag</code></a> when the content changes. This reduces unnecessary time-based revalidation for content that hasn't changed.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>In serverless environments, in-memory cache entries may not persist across revalidations. See <a href="#/docs/app/api-reference/directives/use-cache#runtime-caching-considerations">runtime caching considerations</a> for details.</p>
</blockquote>
<h2 id="api-reference">API Reference</h2>
<p>Learn more about the APIs mentioned on this page.</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a>: Learn how to use the cacheLife function to set the cache expiration time for a cached function or component.</li>
<li><a href="#/docs/app/api-reference/functions/cacheTag">cacheTag</a>: Learn how to use the cacheTag function to manage cache invalidation in your Next.js application.</li>
<li><a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag</a>: API Reference for the revalidateTag function.</li>
<li><a href="#/docs/app/api-reference/functions/updateTag">updateTag</a>: API Reference for the updateTag function.</li>
<li><a href="#/docs/app/api-reference/functions/revalidatePath">revalidatePath</a>: API Reference for the revalidatePath function.</li>
</ul>
`
})
