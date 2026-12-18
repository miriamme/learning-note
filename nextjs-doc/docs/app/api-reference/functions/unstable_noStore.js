registerDocument("/docs/app/api-reference/functions/unstable_noStore", {
  ko: `<blockquote>
<p>이것은 레거시 API이고 더 이상 추천되지 않습니다. 그것은 아직도 뒤에 오는 겸용성을 위해 지원됩니다.</p>
</blockquote>
<p>버전 15에서는 <code>unstable_noStore</code> 대신 <a href="#/docs/app/api-reference/functions/connection">connection</a>을 사용하는 것이 좋습니다.</p>
<p><code>unstable_noStore</code>은 사전 정의를 결정하고 특정 컴포넌트를 캐시하지 않아야 할 수 있습니다.</p>
<pre data-lang="jsx"><code>import { unstable_noStore as noStore } from 'next/cache';

export default async function ServerComponent() {
  noStore();
  const result = await db.query(...);
  ...
}</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>unstable_noStore</code>은 <code>cache: 'no-store'</code>와 <code>fetch</code>와 동일합니다.</li>
<li><code>unstable_noStore</code>은 <code>export const dynamic = 'force-dynamic'</code> 이상에서 더 과립이며 per-component 기초에 사용될 수 있습니다.</li>
</ul>
</blockquote>
<ul>
<li><code>unstable_noStore</code> 내부 <a href="#/docs/app/api-reference/functions/unstable_cache">unstable_cache</a>를 사용하면 정적 발생을 멈출 수 없습니다. 대신, 결과 또는 그렇지 않은 것을 결정하는 캐시 구성에 기인합니다.</li>
</ul>
<h2 id="usage">사용법</h2>
<p><code>fetch</code>에 추가 옵션을 전달하지 않는 경우 <code>cache: 'no-store'</code>, <code>next: { revalidate: 0 }</code> 또는 <code>fetch</code>이 사용할 수없는 경우 <code>noStore()</code>을 사용 할 수 있습니다.</p>
<pre data-lang="jsx"><code>import { unstable_noStore as noStore } from 'next/cache';

export default async function ServerComponent() {
  noStore();
  const result = await db.query(...);
  ...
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
<td><code>v15.0.0</code></td>
<td><code>unstable_noStore</code>는 <code>connection</code>를 위해 deprecated.</td>
</tr>
<tr>
<td><code>v14.0.0</code></td>
<td><code>unstable_noStore</code> 소개.</td>
</tr>
</tbody></table>
`,
  en: `<blockquote>
<p>This is a legacy API and no longer recommended. It’s still supported for backward compatibility.</p>
</blockquote>
<p><strong>In version 15, we recommend using <a href="#/docs/app/api-reference/functions/connection"><code>connection</code></a> instead of <code>unstable_noStore</code>.</strong></p>
<p><code>unstable_noStore</code> can be used to declaratively opt out of prerendering and indicate a particular component should not be cached.</p>
<pre data-lang="jsx"><code>import { unstable_noStore as noStore } from 'next/cache';

export default async function ServerComponent() {
  noStore();
  const result = await db.query(...);
  ...
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li><code>unstable_noStore</code> is equivalent to <code>cache: 'no-store'</code> on a <code>fetch</code></li>
<li><code>unstable_noStore</code> is preferred over <code>export const dynamic = 'force-dynamic'</code> as it is more granular and can be used on a per-component basis</li>
</ul>
</blockquote>
<ul>
<li>Using <code>unstable_noStore</code> inside <a href="#/docs/app/api-reference/functions/unstable_cache"><code>unstable_cache</code></a> will not opt out of static generation. Instead, it will defer to the cache configuration to determine whether to cache the result or not.</li>
</ul>
<h2 id="usage">Usage</h2>
<p>If you prefer not to pass additional options to <code>fetch</code>, like <code>cache: 'no-store'</code>, <code>next: { revalidate: 0 }</code> or in cases where <code>fetch</code> is not available, you can use <code>noStore()</code> as a replacement for all of these use cases.</p>
<pre data-lang="jsx"><code>import { unstable_noStore as noStore } from 'next/cache';

export default async function ServerComponent() {
  noStore();
  const result = await db.query(...);
  ...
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
<td><code>v15.0.0</code></td>
<td><code>unstable_noStore</code> deprecated for <code>connection</code>.</td>
</tr>
<tr>
<td><code>v14.0.0</code></td>
<td><code>unstable_noStore</code> introduced.</td>
</tr>
</tbody></table>
`
})
