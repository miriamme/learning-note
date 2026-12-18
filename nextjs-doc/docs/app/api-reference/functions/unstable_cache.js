registerDocument("/docs/app/api-reference/functions/unstable_cache", {
  ko: `<blockquote>
<p><strong>Note:</strong></p>
<p>대부분의 사용 사례를 위해서는 Next.js 16에서 이 API를 대체합니다. 우리는 <a href="#/docs/app/getting-started/caching">캐시 컴포넌트</a>로 선택하고 <a href="#/docs/app/api-reference/directives/use-cache">사용 캐시</a> 지시에 마이그레이션하는 것이 좋습니다.</p>
<p><code>unstable_cache</code>을 사용하여 <code>use cache</code> 항목이 재사용되지 않을 때 배포에 대해 비 <code>fetch</code> 데이터에 대해 계속합니다. webpack 빌드와 같은. 이러한 경우 <code>use cache</code> 및 <a href="#/docs/app/api-reference/directives/use-cache-remote">use cache: remote</a>의 캐시 된 항목은 캐시 키가 빌드 ID 또는 <code>deploymentId</code>를 포함했기 때문에 새로운 배포에 수행하지 않습니다. <a href="#/docs/app/api-reference/directives/use-cache-remote#when-entries-are-not-reused">↗ are not reused</a> <a href="#/docs/app/api-reference/directives/use-cache#cache-keys">↗ cache keys</a></p>
</blockquote>
<p><code>unstable_cache</code>은 데이터베이스 쿼리와 같은 비싼 작업의 결과를 캐시하고 여러 요청을 통해 재사용 할 수 있습니다.</p>
<pre data-lang="jsx"><code>import { getUser } from './data';
import { unstable_cache } from 'next/cache';

const getCachedUser = unstable_cache(
  async (id) =&gt; getUser(id),
  ['my-app-user']
);

export default async function Component({ userID }) {
  const user = await getCachedUser(userID);
  ...
}</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li>캐시 범위 내에서 <code>headers</code> 또는 <code>cookies</code>와 같은 요청 데이터를 액세스하는 것은 지원되지 않습니다. 캐시 함수 밖에 데이터를 읽고 인자로 필요한 값을 전달하십시오.</li>
<li>이 API는 Next.js의 내장 캐시를 사용하여 요청 및 배포의 결과를 지속합니다. 캐시 및 재검증을 참조하십시오. <a href="#/docs/app/getting-started/caching">↗ Caching and Revalidating</a></li>
</ul>
</blockquote>
<h2 id="unsupported-operations">지원되지 않는 작업</h2>
<p><code>unstable_cache</code>에 전달된 함수는 수신된 요청에 따라 달라집니다. 캐시 함수를 호출하기 전에 <code>cookies()</code> 또는 <code>headers()</code>의 값을 읽어서, 그 값을 인수로 전달하여 캐시 키의 일부가 됩니다.</p>
<p>캐시 된 함수는 다음과 같은 기능</p>
<ul>
<li><code>connection()</code> 호출, 수신 요청이 필요한 경우</li>
<li>Enable 또는 disable 초안 모드</li>
<li><code>revalidateTag()</code>, <code>updateTag()</code>, 또는 <code>revalidatePath()</code> 캐시 실행 중</li>
<li><code>use cache: private</code> 지시어를 사용하는 함수를 호출</li>
</ul>
<p>요청 의존 작업을 수행하기 전에 캐시 된 함수. Server Action 또는 Route Handler에서 mutations 및 revalidation을 수행하십시오.</p>
<h2 id="parameters">매개변수</h2>
<pre data-lang="jsx"><code>const data = unstable_cache(fetchData, keyParts, options)()</code></pre>
<ul>
<li><code>fetchData</code>: 이것은 당신이 캐시하고 싶은 자료를 fetches하는 비동기 기능입니다. 그것은 <code>Promise</code>를 돌려주는 기능이어야 합니다.</li>
<li><code>keyParts</code>: 이것은 캐시에 대한 식별을 더 추가하는 열쇠의 여분 배열입니다. 기본적으로 <code>unstable_cache</code>는 이미 인수와 캐시 키로 기능의 문자열화 된 버전을 사용합니다. 그것은 대부분의 경우 옵션입니다; 단지 시간 당신이 사용 해야 할 때 그것은 사용할 때 외부 변수를 전달 하지 않고. 그러나, 그것은 당신이 매개 변수로 전달하지 않는 경우 함수 내에서 사용되는 폐쇄를 추가하는 것이 중요합니다.</li>
<li><code>options</code>: 이것은 캐시가 어떻게 행동하는지 통제하는 목표입니다. 그것은 뒤에 오는 재산을 포함할 수 있습니다:<ul>
<li><code>tags</code>: 캐시 유효성 검사를 제어하는 데 사용할 수 있는 <code>tags</code>의 배열. Next.js는 고유하게 기능을 식별하기 위해 이것을 사용하지 않습니다.</li>
<li><code>revalidate</code>: 캐시가 재검증되어야 하는 후 몇 초. 오미 또는 불확실히 캐시하거나 <code>revalidateTag()</code> 또는 <code>revalidatePath()</code> 메소드를 일치할 때까지 <code>false</code>를 전달합니다.</li>
</ul>
</li>
</ul>
<h2 id="returns">반환값</h2>
<p><code>unstable_cache</code>는 호출 할 때 함수를 반환, 캐시 된 데이터에 해결하는 약속을 반환. 데이터가 캐시에 있지 않은 경우, 제공된 함수는 호출 될 것이다, 그 결과 캐시되고 반환됩니다.</p>
<h2 id="example">예제</h2>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { unstable_cache } from 'next/cache'

export default async function Page({
  params,
}: {
  params: Promise&lt;{ userId: string }&gt;
}) {
  const { userId } = await params
  const getCachedUser = unstable_cache(
    async () =&gt; {
      return { id: userId }
    },
    [userId], // add the user ID to the cache key
    {
      tags: ['users'],
      revalidate: 60,
    }
  )

  //...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.jsx"'><code>import { unstable_cache } from 'next/cache'

export default async function Page({ params }) {
  const { userId } = await params
  const getCachedUser = unstable_cache(
    async () =&gt; {
      return { id: userId }
    },
    [userId], // add the user ID to the cache key
    {
      tags: ['users'],
      revalidate: 60,
    }
  )

  //...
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
<td><code>v14.0.0</code></td>
<td><code>unstable_cache</code> 소개.</td>
</tr>
</tbody></table>
`,
  en: `<blockquote>
<p><strong>Note:</strong></p>
<p>For most use cases, <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code></a> replaces this API in Next.js 16. We recommend opting into <a href="#/docs/app/getting-started/caching">Cache Components</a> and migrating to the <code>use cache</code> directive.</p>
<p>Continue using <code>unstable_cache</code> for non-<code>fetch</code> data that must persist across deployments when <code>use cache</code> entries <a href="#/docs/app/api-reference/directives/use-cache-remote#when-entries-are-not-reused">are not reused</a>, such as in webpack builds. In those cases, cached entries from <code>use cache</code> and <a href="#/docs/app/api-reference/directives/use-cache-remote"><code>use cache: remote</code></a> do not carry over to a new deployment because their <a href="#/docs/app/api-reference/directives/use-cache#cache-keys">cache keys</a> include the build ID or <code>deploymentId</code>.</p>
</blockquote>
<p><code>unstable_cache</code> allows you to cache the results of expensive operations, like database queries, and reuse them across multiple requests.</p>
<pre data-lang="jsx"><code>import { getUser } from './data';
import { unstable_cache } from 'next/cache';

const getCachedUser = unstable_cache(
  async (id) =&gt; getUser(id),
  ['my-app-user']
);

export default async function Component({ userID }) {
  const user = await getCachedUser(userID);
  ...
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>Accessing request data such as <code>headers</code> or <code>cookies</code> inside a cache scope is not supported. Read the data outside the cached function and pass the values you need as arguments.</li>
<li>This API uses Next.js' built-in cache to persist the result across requests and deployments. See <a href="#/docs/app/getting-started/caching">Caching and Revalidating</a>.</li>
</ul>
</blockquote>
<h2 id="unsupported-operations">Unsupported operations</h2>
<p>The function passed to <code>unstable_cache</code> cannot depend on the incoming request. Read values from <code>cookies()</code> or <code>headers()</code> before calling the cached function, then pass those values as arguments so they become part of the cache key.</p>
<p>The cached function also cannot:</p>
<ul>
<li>Call <code>connection()</code>, which requires an incoming request</li>
<li>Enable or disable draft mode</li>
<li>Call <code>revalidateTag()</code>, <code>updateTag()</code>, or <code>revalidatePath()</code> during cache execution</li>
<li>Call a function that uses the <code>use cache: private</code> directive</li>
</ul>
<p>Perform request-dependent work before calling the cached function. Perform mutations and revalidation afterward from a Server Action or Route Handler.</p>
<h2 id="parameters">Parameters</h2>
<pre data-lang="jsx"><code>const data = unstable_cache(fetchData, keyParts, options)()</code></pre>
<ul>
<li><code>fetchData</code>: This is an asynchronous function that fetches the data you want to cache. It must be a function that returns a <code>Promise</code>.</li>
<li><code>keyParts</code>: This is an extra array of keys that further adds identification to the cache. By default, <code>unstable_cache</code> already uses the arguments and the stringified version of your function as the cache key. It is optional in most cases; the only time you need to use it is when you use external variables without passing them as parameters. However, it is important to add closures used within the function if you do not pass them as parameters.</li>
<li><code>options</code>: This is an object that controls how the cache behaves. It can contain the following properties:<ul>
<li><code>tags</code>: An array of tags that can be used to control cache invalidation. Next.js will not use this to uniquely identify the function.</li>
<li><code>revalidate</code>: The number of seconds after which the cache should be revalidated. Omit or pass <code>false</code> to cache indefinitely or until matching <code>revalidateTag()</code> or <code>revalidatePath()</code> methods are called.</li>
</ul>
</li>
</ul>
<h2 id="returns">Returns</h2>
<p><code>unstable_cache</code> returns a function that when invoked, returns a Promise that resolves to the cached data. If the data is not in the cache, the provided function will be invoked, and its result will be cached and returned.</p>
<h2 id="example">Example</h2>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { unstable_cache } from 'next/cache'

export default async function Page({
  params,
}: {
  params: Promise&lt;{ userId: string }&gt;
}) {
  const { userId } = await params
  const getCachedUser = unstable_cache(
    async () =&gt; {
      return { id: userId }
    },
    [userId], // add the user ID to the cache key
    {
      tags: ['users'],
      revalidate: 60,
    }
  )

  //...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.jsx"'><code>import { unstable_cache } from 'next/cache'

export default async function Page({ params }) {
  const { userId } = await params
  const getCachedUser = unstable_cache(
    async () =&gt; {
      return { id: userId }
    },
    [userId], // add the user ID to the cache key
    {
      tags: ['users'],
      revalidate: 60,
    }
  )

  //...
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
<td><code>v14.0.0</code></td>
<td><code>unstable_cache</code> introduced.</td>
</tr>
</tbody></table>
`
})
