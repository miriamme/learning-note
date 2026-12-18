registerDocument("/docs/app/api-reference/functions/cacheLife", {
  ko: `<p><code>cacheLife</code> 함수는 함수나 컴포넌트의 캐시 수명을 설정하는 데 사용됩니다. <a href="#/docs/app/api-reference/directives/use-cache">use cache</a> 지시어와 함수나 컴포넌트의 범위 내에서 사용되어야 합니다.</p>
<h2 id="usage">사용법</h2>
<h3 id="basic-setup">Basic 설정</h3>
<p><code>cacheLife</code>을 사용하려면 먼저 <code>cacheComponents</code> 플래그를 <code>next.config.js</code> 파일에 활성화하십시오. <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">↗ cacheComponents flag</a></p>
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
<p><code>cacheLife</code>은 캐시 지시어 범위 내에서만 사용할 수 있습니다.</p>
<p>파일 수준에서 캐시 지시어(예: <code>use cache</code>)를 추가하거나 async 함수 또는 컴포넌트의 상단에 추가한다.</p>
<p><code>cacheLife</code>은 모듈 범위에서 사용할 수 없습니다. 파일의 최상위에 호출하면 오류를 발생시킵니다.</p>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>cacheLife</code>을 <code>use cache</code> 범위마다 설정하는 것이 좋습니다. 따라서 행동은 콜 사이트에서 명확합니다. <code>default</code> 프로파일은 평생 불쾌함을 남깁니다. 이는 문법 범위의 예를 들어, 그 이유를 더 강하게 만듭니다. <a href="#/docs/app/api-reference/functions/cacheLife#nested-caching-behavior">↗ nested cached scopes</a></li>
<li>캐싱이 정의 된 동일한 기능 또는 컴포넌트에서 <code>cacheLife</code>을 호출합니다. 공유 유틸리티로 요약하면 캐시 동작이 명시되어 이유가 쉽습니다.</li>
<li><code>cacheLife</code>을 호출하면 함수 호출 당 하나의 호출만 실행합니다. 다른 제어 흐름에 호출 할 수 있지만, 요청당 하나의 런트를 실행해야 합니다. 조건 캐시 수명을 참조하십시오. <a href="#/docs/app/api-reference/functions/cacheLife#conditional-cache-lifetimes">↗ conditional cache lifetimes</a></li>
</ul>
</blockquote>
<h3 id="using-preset-profiles">사전 설정 프로파일을 사용하여</h3>
<p>Next.js는 일반적인 캐싱 요구 사항을 커버하는 사전 설정 캐시 프로파일을 제공합니다. 각 프로파일은 세 가지 요소가 균형을 잡습니다.</p>
<ul>
<li>업데이트 (클라이언트-사이드) 없이 캐시된 콘텐츠를 볼 수 있는 방법</li>
<li>자주 신선한 내용이 서버에 생성되는 방법</li>
<li>이전 내용이 완전히 만료 될 때</li>
</ul>
<p>자주 귀하의 콘텐츠 변경 사항에 따라 프로필을 선택하십시오.</p>
<ul>
<li><code>seconds</code> - 실시간 데이터 (주가, 실시간 점수)</li>
<li><code>minutes</code> - 자주 업데이트 (관계 피드, 뉴스)</li>
<li><code>hours</code> - 다중 일일 업데이트 (제품 재고, 날씨)</li>
<li><code>days</code> - 매일 업데이트 (블로그 게시물, 기사)</li>
<li><code>weeks</code> - 주간 업데이트 (, 뉴스 레터)</li>
<li><code>max</code> - 희게 변화 (사각형 페이지, 아카이브 콘텐츠)</li>
</ul>
<p><code>cacheLife</code> 가져 오기 및 프로필 이름을 전달 :</p>
<pre data-lang='tsx highlight={1,5} title="app/blog/page.tsx"'><code>'use cache'
import { cacheLife } from 'next/cache'

export default async function BlogPage() {
  cacheLife('days') // Blog content updated daily

  const posts = await getBlogPosts()
  return &lt;div&gt;{/* render posts */}&lt;/div&gt;
}</code></pre>
<p>프로파일 이름은 Next.js가 전체 기능의 출력을 캐시하는 방법을 알려줍니다. <code>cacheLife</code>을 호출하지 않으면 <code>default</code> 프로파일이 사용됩니다. 타이밍 세부 사항에 대한 사전 설정 캐시 프로파일을 참조하십시오. <a href="#/docs/app/api-reference/functions/cacheLife#preset-cache-profiles">↗ preset cache profiles</a></p>
<h2 id="reference">레퍼런스</h2>
<h3 id="cache-profile-properties">Cache 프로파일 속성</h3>
<p>Cache 프로파일은 세 가지 타이밍 특성을 통해 캐싱 동작을 제어합니다.</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/cacheLife#stale">stale</a>: 클라이언트가 서버 검사 없이 캐시된 자료를 이용할 수 있는 방법</li>
<li><a href="#/docs/app/api-reference/functions/cacheLife#revalidate">revalidate</a>: 이 시간 후에, 다음 요청은 배경을 새로 쫓아낼 것입니다</li>
<li><a href="#/docs/app/api-reference/functions/cacheLife#expire">expire</a>: 이 시간 후 요청에 따라 다음 한 신선한 콘텐츠를 기다립니다</li>
</ul>
<h4 id="stale"><code>stale</code></h4>
<p>클라이언트 측: 클라이언트가 서버 검사 없이 캐시된 자료를 이용할 수 있는 방법.</p>
<p>이 시간 동안 클라이언트 측 대패는 어떤 네트워크 요구도 없이 즉시 콘텐츠를 쫓아 냈습니다. 이 기간이 만료된 후, 라우터는 다음 탐색 또는 요청에 서버로 확인해야 합니다. 이 클라이언트 캐시에서 즉시 페이지로드를 제공하지만 데이터가 나올 수 있습니다.</p>
<ul>
<li>omitted 경우, <code>default</code> 프로파일 <code>stale</code> 값에 기본값 (5 분, <a href="#/docs/app/api-reference/config/next-config-js/staleTimes">staleTimes</a>)</li>
<li>또한, 콘텐츠가 루트의 앱 쉘의 일부일 수 있는지 결정합니다. Prerendering 동작을 참조하십시오. <a href="#/docs/app/glossary#app-shell">↗ App Shell</a> <a href="#/docs/app/api-reference/functions/cacheLife#prerendering-behavior">↗ Prerendering 행동</a></li>
</ul>
<pre data-lang="tsx"><code>cacheLife({ stale: 300 }) // 5 minutes</code></pre>
<h4 id="revalidate"><code>revalidate</code></h4>
<p>서버가 백그라운드에서 캐시 된 콘텐츠를 재생하는 방법.</p>
<ul>
<li>요청이 이 기간 후에 도착하면 서버:<ol>
<li>캐시 된 버전을 즉시 제공합니다 (사용할 경우)</li>
<li>배경의 재생 내용</li>
<li>신선한 내용으로 캐시를 업데이트</li>
</ol>
</li>
<li>Incremental Static Regeneration와 유사한 (ISR) <a href="#/docs/app/guides/incremental-static-regeneration">↗ Incremental Static Regeneration (ISR)</a></li>
<li>omitted 경우, <code>default</code> 프로파일 <code>revalidate</code> 값에 기본값 (15 분)</li>
</ul>
<pre data-lang="tsx"><code>cacheLife({ revalidate: 900 }) // 15 minutes</code></pre>
<h4 id="expire"><code>expire</code></h4>
<p>서버의 최대 시간은 캐시된 내용을 재생해야 합니다.</p>
<ul>
<li>이 기간이 트래픽이 없으면 서버가 다음 요청에 비동기적으로 컨텐츠를 재생합니다.</li>
<li><code>revalidate</code>과 <code>expire</code> 모두 설정할 때 <code>expire</code>는 <code>revalidate</code>보다 더 길어야 합니다. Next.js는 이 검증을 검증하고 잘못된 구성에 대한 오류를 제기합니다.</li>
<li>omitted 경우, <code>default</code> 프로파일의 <code>expire</code> 값에 기본값 (모든 만료)</li>
</ul>
<pre data-lang="tsx"><code>cacheLife({ expire: 3600 }) // 1 hour</code></pre>
<h3 id="preset-cache-profiles">Preset 캐시 프로파일</h3>
<p>프로필을 지정하지 않으면 Next.js는 <code>default</code> 프로파일을 사용합니다. 우리는 명시적으로 행동을 명확하게 만들기 위해 프로파일을 설정하는 것이 좋습니다.</p>
<table>
<thead>
<tr>
<th>(주)디지</th>
<th>사용 사례</th>
<th><code>stale</code></th>
<th><code>revalidate</code></th>
<th><code>expire</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>default</code></td>
<td>표준 내용</td>
<td>5 분</td>
<td>15 분</td>
<td>결코</td>
</tr>
<tr>
<td><code>seconds</code></td>
<td>실시간 데이터</td>
<td>30 초</td>
<td>1 초</td>
<td>1 분</td>
</tr>
<tr>
<td><code>minutes</code></td>
<td>자주 업데이트 된 내용</td>
<td>5 분</td>
<td>1 분</td>
<td>1 시간</td>
</tr>
<tr>
<td><code>hours</code></td>
<td>내용 일 당 다수 시간 업데이트하십시오</td>
<td>5 분</td>
<td>1 시간</td>
<td>1 일</td>
</tr>
<tr>
<td><code>days</code></td>
<td>매일 업데이트된 내용</td>
<td>5 분</td>
<td>1 일</td>
<td>1 주에</td>
</tr>
<tr>
<td><code>weeks</code></td>
<td>매주 업데이트된 내용</td>
<td>5 분</td>
<td>1 주에</td>
<td>30 일</td>
</tr>
<tr>
<td><code>max</code></td>
<td>거의 변경되는 안정적인 내용</td>
<td>5 분</td>
<td>30 일</td>
<td>1 년</td>
</tr>
</tbody></table>
<h3 id="overriding-the-default-cache-profiles">기본 캐시 프로파일을 overriding</h3>
<p>미리 설정된 프로파일 맵은 익숙한 시간 기간 (초, 분, 시간, 일, 주), 기본 및 최대와 함께합니다. 기본적으로, <code>next.config.ts</code>에서, 기본적으로, <code>max</code>을 포함하여, 그들 중 하나를 재정립할 수 있습니다. 내장된 이름은 편집기 autocomplete로 작동한다.</p>
<p>내장 된 Redefining은 지원 패턴이지만 <code>cacheLife('hours')</code>과 같은 통화를 문서화하면 미리 설정되지 않는 값을 반영합니다. 시간 이름 프로필은 직관적 인 기대 (<code>days</code>는 약 24 시간으로 읽습니다)를 수행하므로 redefining은 <code>default</code> 또는 <code>max</code>보다 독자를 놀라게 할 가능성이 더 높으므로 특정 기간이 잘못되지 않습니다. 동일한 유효 접근법은 내장된 이름을 과부하보다는 자신의 사용자 정의 프로파일을 정의하는 것입니다. <a href="#/docs/app/api-reference/functions/cacheLife#custom-cache-profiles">↗ custom profile</a></p>
<p>Redefining <code>default</code>은 <code>use cache</code> 범위가 <code>cacheLife</code>를 호출 할 때 평생 적용을 변경합니다. 아래 예는 <code>default</code>을 1 시간의 재검증로 설정합니다.</p>
<pre data-lang='ts title="next.config.ts"'><code>const nextConfig = {
  cacheComponents: true,
  cacheLife: {
    // Redefine the 'default' profile
    default: {
      stale: 300, // 5 minutes
      revalidate: 3600, // 1 hour
      expire: 86400, // 1 day
    },
  },
}

export default nextConfig</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>cacheLife</code> 함수의 타입 서명은 <code>next dev</code>, 다음 build, 또는 <a href="#/docs/app/api-reference/cli/next#next-typegen-options">next typegen</a>에서 <code>next.config.ts</code>에서 생성되므로 overridden 프로파일 편집기 autocomplete 및 JSDoc hint는 설정된 값을 반영합니다.</p>
</blockquote>
<h3 id="custom-cache-profiles">사용자 정의 캐시 프로파일</h3>
<p><code>next.config.ts</code>의 자신의 이름을 가진 재사용할 수 있는 캐시 프로파일 정의:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
  cacheLife: {
    biweekly: {
      stale: 60 * 60 * 24 * 14, // 14 days
      revalidate: 60 * 60 * 24, // 1 day
      expire: 60 * 60 * 24 * 14, // 14 days
    },
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>const nextConfig = {
  cacheComponents: true,
  cacheLife: {
    biweekly: {
      stale: 60 * 60 * 24 * 14, // 14 days
      revalidate: 60 * 60 * 24, // 1 day
      expire: 60 * 60 * 24 * 14, // 14 days
    },
  },
}

module.exports = nextConfig</code></pre>
<p>14 일 동안 캐시 위의 예, 매일 업데이트에 대한 체크, 14 일 후에 캐시를 만료. 그 이름으로 애플리케이션을 통해이 프로필을 참조 할 수 있습니다 :</p>
<blockquote>
<p>알아 두기</p>
<p><code>default</code> 프로파일에서 상속되는 사용자 정의 프로파일의 모든 omitted 속성. 또한 <code>cacheLife()</code>에 직접 전달 된 인라인 프로파일 개체에 적용.</p>
</blockquote>
<pre data-lang='tsx highlight={5} title="app/page.tsx"'><code>'use cache'
import { cacheLife } from 'next/cache'

export default async function Page() {
  cacheLife('biweekly')
  return &lt;div&gt;Page&lt;/div&gt;
}</code></pre>
<h3 id="inline-cache-profiles">인라인 캐시 프로파일</h3>
<p>한 오프 케이스에 대해 <code>cacheLife</code>에 직접 프로필 객체를 전달하십시오.</p>
<pre data-lang='tsx title="app/page.tsx"'><code>'use cache'
import { cacheLife } from 'next/cache'

export default async function Page() {
  cacheLife({
    stale: 3600,
    revalidate: 900,
    expire: 86400,
  })

  return &lt;div&gt;Page&lt;/div&gt;
}</code></pre>
<p>인라인 프로파일은 특정 함수 또는 컴포넌트에만 적용됩니다. 재사용 가능한 구성을 위해 <code>next.config.ts</code>의 사용자 정의 프로파일을 정의합니다.</p>
<p><code>cacheLife({})</code>을 빈 객체로 사용하여 <code>default</code> 프로파일 값을 적용합니다.</p>
<h3 id="client-cache-behavior">클라이언트 캐시 행동</h3>
<p><code>stale</code> 속성은 클라이언트 캐시를 제어, <code>Cache-Control</code> 헤더가 아닌: <a href="#/docs/app/glossary#client-cache">↗ Client Cache</a></p>
<ul>
<li>서버는 <code>x-nextjs-stale-time</code> 응답 헤더를 통해 stale 시간을 보냅니다</li>
<li>클라이언트 라우터는 이 값을 사용하여 재부동산 할 때 결정합니다.</li>
<li>최소 30초가 초과된 링크가 사용되지 않도록 시행</li>
</ul>
<p>이 30초 최소의 데이터는 사용자가 링크에서 클릭할 수 있기 전에 만료되는 데이터를 방지합니다. 그것은 시간 기반 만료에만 적용됩니다.</p>
<p>Server Action의 재검증 함수를 호출하면 <code>stale</code> 시간 전에 클라이언트 캐시 항목을 취소할 수 있습니다.</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/revalidatePath">revalidatePath</a>, <a href="#/docs/app/api-reference/functions/updateTag">updateTag</a> 및 <a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag</a>는 <code>expire: 0</code>로 해결하는 캐시 프로파일을 사용하여 인라인 <code>{ expire: 0 }</code>, 명확한 사전 표를 붙이고 페이지는 백/앞 탐색을 위해 보관했습니다.</li>
<li><a href="#/docs/app/api-reference/functions/refresh">refresh</a>은 백/앞의 탐색을 위해 보관된 페이지를 정리하고 다른 사전 표를 유지합니다.</li>
<li><code>revalidateTag</code>은 <code>'max'</code>과 같은 비제로 <code>expire</code> 값에 해결하는 캐시 프로파일을 사용하여 클라이언트 캐시가 변경되지 않습니다.</li>
</ul>
<blockquote>
<p>알아 두기</p>
<p><code>cacheLife</code>의 <code>stale</code> 속성은 <a href="#/docs/app/api-reference/config/next-config-js/staleTimes">staleTimes</a>와 다릅니다. <code>staleTimes</code>는 모든 경로에 영향을 미치는 글로벌 설정이지만, <code>cacheLife</code>는 기능 또는 각 루트 구성을 허용합니다. <code>staleTimes.static</code>을 업데이트하면 기본 캐시 프로파일의 <code>stale</code> 값을 업데이트합니다.</p>
</blockquote>
<h3 id="prerendering-behavior">Prerendering 행동</h3>
<p>캐시된 내용이 전달될 수 있는 짧은 캐시 수명 변화:</p>
<ul>
<li><code>revalidate</code>, <code>0</code>, 또는 <code>expire</code> 5 분 미만 : 사전 렌더링에서 제외, 요청 시간에 해결 "동적 구멍"이됩니다.</li>
<li><code>stale</code> 30초 미만: 사전등록을 제외하면, 사전등록이 종료되기 때문에 사용자가 클릭할 수 있습니다.</li>
<li>최소 30 초 미만의 <code>stale</code>은 5 분 미만입니다. 미리 렌더링에 포함되지만 루트의 앱 쉘에서 제외됩니다. <a href="#/docs/app/glossary#app-shell">↗ App Shell</a></li>
</ul>
<p>미리 설정의 <code>seconds</code>은 이러한 임계 값의 밑에 떨어졌다: 1 분의 <code>expire</code>는 미리 렌더링에서 제외합니다.</p>
<p>이 행동은 동일한 페이지 내에서 정적 및 동적 콘텐츠를 섞을 수 있습니다. 이 부품은 미리 렌더링되며 짧은 수명 캐시가 데이터를 빌드 시간보다는 요청 시간에 fetched 할 때 경계를 만듭니다. 동적 캐시 주위에 <code>&lt;Suspense&gt;</code> 경계를 사용하여 내용 부하를하면서 fallback을 제공합니다.</p>
<h2 id="examples">예제</h2>
<h3 id="using-preset-profiles-1">사전 설정 프로파일을 사용하여</h3>
<p>캐싱을 구성하는 가장 간단한 방법은 사전 설정 프로파일을 사용하여입니다. 콘텐츠의 업데이트 패턴과 일치하는 것을 선택하십시오.</p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>import { cacheLife } from 'next/cache'

export default async function BlogPost() {
  'use cache'
  cacheLife('days') // Blog posts updated daily

  const post = await fetchBlogPost()
  return &lt;article&gt;{post.content}&lt;/article&gt;
}</code></pre>
<pre data-lang='tsx title="app/products/[id]/page.tsx"'><code>import { cacheLife } from 'next/cache'

export default async function ProductPage() {
  'use cache'
  cacheLife('hours') // Product data updated multiple times per day

  const product = await fetchProduct()
  return &lt;div&gt;{product.name}&lt;/div&gt;
}</code></pre>
<h3 id="custom-profiles-for-specific-needs">특정 요구에 대한 사용자 정의 프로파일</h3>
<p>사전 설정 옵션이 요구 사항을 일치하지 않을 때 사용자 정의 프로파일 정의 :</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
  cacheLife: {
    editorial: {
      stale: 600, // 10 minutes
      revalidate: 3600, // 1 hour
      expire: 86400, // 1 day
    },
    marketing: {
      stale: 300, // 5 minutes
      revalidate: 1800, // 30 minutes
      expire: 43200, // 12 hours
    },
  },
}

export default nextConfig</code></pre>
<p>그런 다음 애플리케이션을 통해이 프로필을 사용하십시오.</p>
<pre data-lang='tsx title="app/editorial/page.tsx"'><code>import { cacheLife } from 'next/cache'

export default async function EditorialPage() {
  'use cache'
  cacheLife('editorial')
  // ...
}</code></pre>
<h3 id="inline-profiles-for-unique-cases">고유한 사례에 대한 인라인 프로파일</h3>
<p>특정 함수가 1-off 캐싱 동작을 필요로 할 때 인라인 프로파일을 사용합니다.</p>
<pre data-lang='tsx title="app/api/limited-offer/route.ts"'><code>import { cacheLife } from 'next/cache'
import { getDb } from '@lib/db'

async function getLimitedOffer() {
  'use cache'

  cacheLife({
    stale: 60, // 1 minute
    revalidate: 300, // 5 minutes
    expire: 3600, // 1 hour
  })

  const offer = await getDb().offer.findFirst({
    where: { type: 'limited' },
    orderBy: { created_at: 'desc' },
  })

  return offer
}

export async function GET() {
  const offer = await getLimitedOffer()

  return Response.json(offer)
}</code></pre>
<h3 id="caching-individual-functions">Caching 개별 함수</h3>
<p>granular 통제를 위한 실용 기능에 캐싱을 적용하십시오:</p>
<pre data-lang='tsx title="lib/api.ts"'><code>import { cacheLife } from 'next/cache'

export async function getSettings() {
  'use cache'
  cacheLife('max') // Settings rarely change

  return await fetchSettings()
}</code></pre>
<pre data-lang='tsx title="lib/stats.ts"'><code>import { cacheLife } from 'next/cache'

export async function getRealtimeStats() {
  'use cache'
  cacheLife('seconds') // Stats update constantly

  return await fetchStats()
}</code></pre>
<h3 id="nested-caching-behavior">네스트 캐싱 행동</h3>
<p><code>use cache</code> 지시어를 배열할 때 (다른 캐시 함수 또는 컴포넌트를 사용하여 캐시된 함수 또는 컴포넌트), 외부 캐시의 동작은 명시된 <code>cacheLife</code>가 있는지 여부에 따라 달라집니다.</p>
<h4 id="with-explicit-outer-cachelife">명시된 외부 캐시라이프와</h4>
<p>외부 캐시는 내부 캐시 수명과 관계없이 자체 수명을 사용합니다. 외부 캐시가 표시되면 모든 배열 된 데이터를 포함한 전체 출력을 반환합니다. 명시적 <code>cacheLife</code>은 항상 선행을 취하며, 내부 수명보다 더 길거나 더 짧은 것.</p>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>import { cacheLife } from 'next/cache'
import { Widget } from './widget'

export default async function Dashboard() {
  'use cache'
  cacheLife('hours') // Outer scope sets its own lifetime

  return (
    &lt;div&gt;
      &lt;h1&gt;Dashboard&lt;/h1&gt;
      &lt;Widget /&gt; {/* Inner scope has 'minutes' lifetime */}
    &lt;/div&gt;
  )
}</code></pre>
<h4 id="without-explicit-outer-cachelife">명시되지 않은 외부 캐시 라이프</h4>
<p><code>cacheLife</code>을 외부 캐시에서 호출하지 않으면 <code>default</code> 프로파일 (15 분 <code>revalidate</code>)을 사용합니다. 더 짧은 일생을 가진 안 시렁은 외부 시렁의 <code>default</code> 일생을 감소시킬 수 있습니다. 긴 수명을 가진 안 시렁은 <code>default</code>를 넘어 확장할 수 없습니다. Next.js는 <code>stale</code>, <code>revalidate</code> 및 <code>expire</code>를 별도로 비교하므로 <code>revalidate</code>가 <code>default</code>에 머무는 동안 <code>expire</code>를 단축 할 수 있습니다.</p>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>import { Widget } from './widget'

export default async function Dashboard() {
  'use cache'
  // No cacheLife call - uses default (15 min revalidate, never expires)
  // If Widget uses 'minutes' → revalidate becomes 1 min, expire becomes 1 hour
  // If Widget uses 'hours' → revalidate stays 15 min, expire becomes 1 day

  return (
    &lt;div&gt;
      &lt;h1&gt;Dashboard&lt;/h1&gt;
      &lt;Widget /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>명시된 <code>cacheLife</code>을 지정하는 것이 좋습니다. 명시된 수명 값으로, 당신은 캐시된 기능 또는 컴포넌트를 검사하고 즉시 둥지를 짓는 캐시를 통해 추적하지 않고 행동을 알 수 있습니다. 명시된 수명 값 없이, 동작은 내부 캐시 수명에 따라 달라집니다.</p>
<h4 id="nested-short-lived-caches">짧은 라이브 캐시</h4>
<p>사전 렌더링 동작에 설명 된대로, 짧은 라이브 캐시 (zero <code>revalidate</code> 또는 <code>expire</code> 5 분 미만)는 사전 렌더링에서 제외 된 동적 구멍이됩니다. <a href="#/docs/app/api-reference/functions/cacheLife#prerendering-behavior">↗ Prerendering 행동</a></p>
<p>짧은 라이브 캐시가 명시된 <code>cacheLife</code>없이 다른 <code>use cache</code> 내부에 배열되면 외부 캐시의 수명은 소멸적으로 소멸됩니다. 이 사고를 막기 위해 Next.js는 사전 렌더링 중에 오류를 발생시킵니다.</p>
<p>배열된 캐시가 명백하지 않을 수 있다는 것을 주의하십시오 — 가져오기한 단위 또는 제 3자 의존도에서 일 수 있었습니다:</p>
<pre data-lang='tsx highlight={5} title="components/short-lived-widget.tsx"'><code>import { cacheLife } from 'next/cache'

export async function ShortLivedWidget() {
  'use cache'
  cacheLife('seconds')
  const data = await fetchRealtimeData()
  return &lt;div&gt;{data}&lt;/div&gt;
}</code></pre>
<p>명시된 <code>cacheLife</code> 없이 다른 <code>use cache</code>의 이 컴포넌트을 사용하여 오류가 발생:</p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { ShortLivedWidget } from '@/components/short-lived-widget'

export default async function Page() {
  'use cache'
  // Error: no explicit cacheLife on outer cache
  return (
    &lt;div&gt;
      &lt;h1&gt;Dashboard&lt;/h1&gt;
      &lt;p&gt;Last updated: {new Date().toISOString()}&lt;/p&gt;
      &lt;ShortLivedWidget /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>오류를 수정하려면, <code>cacheLife()</code>을 외부 <code>use cache</code>에 추가하십시오.</p>
<p>static (prerendered)를 유지하려면 외부 캐시를 원한다면 더 긴 캐시 수명을 설정하십시오.</p>
<pre data-lang='tsx highlight={6} title="app/page.tsx"'><code>import { cacheLife } from 'next/cache'
import { ShortLivedWidget } from '@/components/short-lived-widget'

export default async function Page() {
  'use cache'
  cacheLife('default') // Explicit cacheLife prevents the error
  return (
    &lt;div&gt;
      &lt;h1&gt;Dashboard&lt;/h1&gt;
      &lt;p&gt;Last updated: {new Date().toISOString()}&lt;/p&gt;
      &lt;ShortLivedWidget /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>외부 캐시를 짧게 살리려면, 명시적으로 짧은 캐시 수명을 설정하여 의도적이다. <code>&lt;Suspense&gt;</code> 경계에 컴포넌트를 랩하여 내용 부하를하는 동안의 fallback을 제공:</p>
<pre data-lang='tsx highlight={7,17-19} title="app/page.tsx"'><code>import { Suspense } from 'react'
import { cacheLife } from 'next/cache'
import { ShortLivedWidget } from '@/components/short-lived-widget'

async function Content() {
  'use cache: remote'
  cacheLife('seconds') // Explicit cacheLife confirms this is intentionally short-lived
  return (
    &lt;&gt;
      &lt;p&gt;Last updated: {new Date().toISOString()}&lt;/p&gt;
      &lt;ShortLivedWidget /&gt;
    &lt;/&gt;
  )
}

export default function Page() {
  return (
    &lt;div&gt;
      &lt;h1&gt;Dashboard&lt;/h1&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;
        &lt;Content /&gt;
      &lt;/Suspense&gt;
    &lt;/div&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Note:</strong></p>
<p>이 예제는 Serverless 배포에서 실행 시간 캐싱이 기본 in-memory 캐시와 함께 요청에 따라 persist가되지 않기 때문에 <code>"use cache: remote"</code>을 사용합니다. 자체 호스팅 환경을 위해 <code>"use cache"</code>는 충분할 수 있습니다. 더 자세한 내용은 Runtime 캐싱 고려사항을 참조하십시오. <a href="#/docs/app/api-reference/directives/use-cache#runtime-caching-considerations">↗ Runtime 캐싱 고려 사항</a></p>
</blockquote>
<h3 id="conditional-cache-lifetimes">조건부 캐시 수명</h3>
<p><code>cacheLife</code>은 다른 코드 경로에서 응용 논리에 따라 다른 캐시 기간을 설정할 수 있습니다.</p>
<pre data-lang='tsx highlight={14,19} title="lib/posts.ts"'><code>import { cacheLife, cacheTag } from 'next/cache'

async function getPostContent(slug: string) {
  'use cache'

  const post = await fetchPost(slug)

  // Tag the cache entry for targeted revalidation
  cacheTag(\`post-\${slug}\`)

  if (!post) {
    // Content may not be published yet or could be in draft
    // Cache briefly to reduce database load
    cacheLife('minutes')
    return null
  }

  // Published content can be cached longer
  cacheLife('days')

  // Return only the necessary data to keep cache size minimal
  return post.data
}</code></pre>
<p>이 패턴은 다른 결과를 필요로 할 때 유용합니다. 다른 캐시 지속 시간이, 예를 들어, 항목이 누락 될 때, 나중에 사용할 수 있을 가능성이 있습니다.</p>
<p>이 예에서 invocation 당 하나의 <code>cacheLife</code> 통화 만 실행됩니다. 1 개 이상의 통화가 실행되면 Next.js는 해당 통화의 짧은 <code>stale</code>, <code>revalidate</code> 및 <code>expire</code> 값을 사용하여 주문에 관계없이 사용합니다.</p>
<h4 id="using-dynamic-cache-lifetimes-from-data">data에서 동적 캐시 수명을 사용</h4>
<p>실행시 캐시 수명을 계산하려면, 예를 들어, fetched data에서 그것을 읽을 경우, 인라인 캐시 프로파일 객체를 사용합니다. <a href="#/docs/app/api-reference/functions/cacheLife#inline-cache-profiles">↗ inline cache profile</a></p>
<pre data-lang='tsx highlight={15,16,17,18} title="lib/posts.ts"'><code>import { cacheLife, cacheTag } from 'next/cache'

async function getPostContent(slug: string) {
  'use cache'

  const post = await fetchPost(slug)
  cacheTag(\`post-\${slug}\`)

  if (!post) {
    cacheLife('minutes')
    return null
  }

  // Use cache timing from CMS data directly as an object
  cacheLife({
    // Ensure post.revalidateSeconds is a number in seconds
    // stale and expire inherit from 'default' profile
    revalidate: post.revalidateSeconds ?? 3600,
  })

  return post.data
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
<td><code>cacheLife</code> 안정화. <code>unstable_cacheLife</code>가 작동.</td>
</tr>
</tbody></table>
<p>다음을 참조하십시오.js 16 업그레이드 가이드 <code>unstable_cacheLife</code>에서 <code>cacheLife</code>로 가져 오기를 업데이트합니다. <a href="#/docs/app/guides/upgrading/version-16#cachelife-and-cachetag">↗ Next.js 16 upgrade guide</a></p>
<h2 id="related">관련 문서</h2>
<p>관련 API 참조를 볼 수 있습니다.</p>
<ul>
<li><a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a>: Next.js에서 캐시 컴포넌트를 활성화하는 방법을 알아보세요.</li>
<li>캐시를 사용: 다음에.js 애플리케이션에서 데이터를 캐시하는 "<a href="#/docs/app/api-reference/directives/use-cache">use cache</a>" 지시어를 사용하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag</a>: revalidateTag 함수의 API 참조.</li>
<li><a href="#/docs/app/api-reference/functions/cacheTag">cacheTag</a>: Next.js 애플리케이션에서 캐시 유효성을 관리하기 위해 cacheTag 함수를 사용하는 방법을 알아보세요.</li>
</ul>
`,
  en: `<p>The <code>cacheLife</code> function is used to set the cache lifetime of a function or component. It should be used alongside the <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code></a> directive, and within the scope of the function or component.</p>
<h2 id="usage">Usage</h2>
<h3 id="basic-setup">Basic setup</h3>
<p>To use <code>cacheLife</code>, first enable the <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents"><code>cacheComponents</code> flag</a> in your <code>next.config.js</code> file:</p>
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
<p><code>cacheLife</code> can only be used within a cache directive scope.</p>
<p>Add a cache directive (for example, <code>use cache</code>) at the file level or at the top of an async function or component.</p>
<p><code>cacheLife</code> cannot be used at module scope. Calling it at the top level of a file will throw an error.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>We recommend setting a <code>cacheLife</code> in every <code>use cache</code> scope so its behavior is clear at the call site. Omitting it leaves the lifetime implicit (the <code>default</code> profile applies), which makes it harder to reason about, for example in <a href="#/docs/app/api-reference/functions/cacheLife#nested-caching-behavior">nested cached scopes</a>.</li>
<li>Call <code>cacheLife</code> in the same function or component where caching is defined. Avoid abstracting it into shared utilities so the cache behavior remains explicit and easy to reason about.</li>
<li>If you call <code>cacheLife</code>, ensure only one call executes per function invocation. You can call it in different control flow branches, but only one should run per request. See the <a href="#/docs/app/api-reference/functions/cacheLife#conditional-cache-lifetimes">conditional cache lifetimes</a> example.</li>
</ul>
</blockquote>
<h3 id="using-preset-profiles">Using preset profiles</h3>
<p>Next.js provides preset cache profiles that cover common caching needs. Each profile balances three factors:</p>
<ul>
<li>How long users see cached content without checking for updates (client-side)</li>
<li>How often fresh content is generated on the server</li>
<li>When old content expires completely</li>
</ul>
<p>Choose a profile based on how frequently your content changes:</p>
<ul>
<li><strong><code>seconds</code></strong> - Real-time data (stock prices, live scores)</li>
<li><strong><code>minutes</code></strong> - Frequently updated (social feeds, news)</li>
<li><strong><code>hours</code></strong> - Multiple daily updates (product inventory, weather)</li>
<li><strong><code>days</code></strong> - Daily updates (blog posts, articles)</li>
<li><strong><code>weeks</code></strong> - Weekly updates (podcasts, newsletters)</li>
<li><strong><code>max</code></strong> - Rarely changes (legal pages, archived content)</li>
</ul>
<p>Import <code>cacheLife</code> and pass a profile name:</p>
<pre data-lang='tsx highlight={1,5} title="app/blog/page.tsx"'><code>'use cache'
import { cacheLife } from 'next/cache'

export default async function BlogPage() {
  cacheLife('days') // Blog content updated daily

  const posts = await getBlogPosts()
  return &lt;div&gt;{/* render posts */}&lt;/div&gt;
}</code></pre>
<p>The profile name tells Next.js how to cache the entire function's output. If you don't call <code>cacheLife</code>, the <code>default</code> profile is used. See <a href="#/docs/app/api-reference/functions/cacheLife#preset-cache-profiles">preset cache profiles</a> for timing details.</p>
<h2 id="reference">Reference</h2>
<h3 id="cache-profile-properties">Cache profile properties</h3>
<p>Cache profiles control caching behavior through three timing properties:</p>
<ul>
<li><strong><a href="#/docs/app/api-reference/functions/cacheLife#stale"><code>stale</code></a></strong>: How long the client can use cached data without checking the server</li>
<li><strong><a href="#/docs/app/api-reference/functions/cacheLife#revalidate"><code>revalidate</code></a></strong>: After this time, the next request will trigger a background refresh</li>
<li><strong><a href="#/docs/app/api-reference/functions/cacheLife#expire"><code>expire</code></a></strong>: After this time with no requests, the next one waits for fresh content</li>
</ul>
<h4 id="stale"><code>stale</code></h4>
<p><strong>Client-side:</strong> How long the client can use cached data without checking the server.</p>
<p>During this time, the client-side router displays cached content immediately without any network request. After this period expires, the router must check with the server on the next navigation or request. This provides instant page loads from the client cache, but data may be outdated.</p>
<ul>
<li>If omitted, defaults to the <code>default</code> profile's <code>stale</code> value (5 minutes, see <a href="#/docs/app/api-reference/config/next-config-js/staleTimes"><code>staleTimes</code></a>)</li>
<li>Also determines whether the content can be part of the route's <a href="#/docs/app/glossary#app-shell">App Shell</a>. See <a href="#/docs/app/api-reference/functions/cacheLife#prerendering-behavior">Prerendering behavior</a>.</li>
</ul>
<pre data-lang="tsx"><code>cacheLife({ stale: 300 }) // 5 minutes</code></pre>
<h4 id="revalidate"><code>revalidate</code></h4>
<p>How often the server regenerates cached content in the background.</p>
<ul>
<li>When a request arrives after this period, the server:<ol>
<li>Serves the cached version immediately (if available)</li>
<li>Regenerates content in the background</li>
<li>Updates the cache with fresh content</li>
</ol>
</li>
<li>Similar to <a href="#/docs/app/guides/incremental-static-regeneration">Incremental Static Regeneration (ISR)</a></li>
<li>If omitted, defaults to the <code>default</code> profile's <code>revalidate</code> value (15 minutes)</li>
</ul>
<pre data-lang="tsx"><code>cacheLife({ revalidate: 900 }) // 15 minutes</code></pre>
<h4 id="expire"><code>expire</code></h4>
<p>Maximum time before the server must regenerate cached content.</p>
<ul>
<li>After this period with no traffic, the server regenerates content synchronously on the next request</li>
<li>When you set both <code>revalidate</code> and <code>expire</code>, <code>expire</code> must be longer than <code>revalidate</code>. Next.js validates this and raises an error for invalid configurations.</li>
<li>If omitted, defaults to the <code>default</code> profile's <code>expire</code> value (never expires)</li>
</ul>
<pre data-lang="tsx"><code>cacheLife({ expire: 3600 }) // 1 hour</code></pre>
<h3 id="preset-cache-profiles">Preset cache profiles</h3>
<p>If you don't specify a profile, Next.js uses the <code>default</code> profile. We recommend explicitly setting a profile to make caching behavior clear.</p>
<table>
<thead>
<tr>
<th><strong>Profile</strong></th>
<th><strong>Use Case</strong></th>
<th><code>stale</code></th>
<th><code>revalidate</code></th>
<th><code>expire</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>default</code></td>
<td>Standard content</td>
<td>5 minutes</td>
<td>15 minutes</td>
<td>never</td>
</tr>
<tr>
<td><code>seconds</code></td>
<td>Real-time data</td>
<td>30 seconds</td>
<td>1 second</td>
<td>1 minute</td>
</tr>
<tr>
<td><code>minutes</code></td>
<td>Frequently updated content</td>
<td>5 minutes</td>
<td>1 minute</td>
<td>1 hour</td>
</tr>
<tr>
<td><code>hours</code></td>
<td>Content updated multiple times per day</td>
<td>5 minutes</td>
<td>1 hour</td>
<td>1 day</td>
</tr>
<tr>
<td><code>days</code></td>
<td>Content updated daily</td>
<td>5 minutes</td>
<td>1 day</td>
<td>1 week</td>
</tr>
<tr>
<td><code>weeks</code></td>
<td>Content updated weekly</td>
<td>5 minutes</td>
<td>1 week</td>
<td>30 days</td>
</tr>
<tr>
<td><code>max</code></td>
<td>Stable content that rarely changes</td>
<td>5 minutes</td>
<td>30 days</td>
<td>1 year</td>
</tr>
</tbody></table>
<h3 id="overriding-the-default-cache-profiles">Overriding the default cache profiles</h3>
<p>The preset profiles map to familiar time periods (<code>seconds</code>, <code>minutes</code>, <code>hours</code>, <code>days</code>, <code>weeks</code>), alongside <code>default</code> and <code>max</code>. You can use these as they are, or redefine any of them, including <code>default</code> and <code>max</code>, in <code>next.config.ts</code>. The built-in names keep working with editor autocomplete.</p>
<p>Redefining a built-in is a supported pattern, but document it in your project so a call like <code>cacheLife('hours')</code> reflects the values you set, not the presets. The time-named profiles carry an intuitive expectation (<code>days</code> reads as roughly 24 hours), so redefining them is more likely to surprise a reader than redefining <code>default</code> or <code>max</code>, which don't imply a specific duration. An equally valid approach is to define your own <a href="#/docs/app/api-reference/functions/cacheLife#custom-cache-profiles">custom profile</a> rather than overloading a built-in name.</p>
<p>Redefining <code>default</code> also changes the lifetime applied when a <code>use cache</code> scope calls no <code>cacheLife</code>. The example below sets <code>default</code> to a one hour revalidate:</p>
<pre data-lang='ts title="next.config.ts"'><code>const nextConfig = {
  cacheComponents: true,
  cacheLife: {
    // Redefine the 'default' profile
    default: {
      stale: 300, // 5 minutes
      revalidate: 3600, // 1 hour
      expire: 86400, // 1 day
    },
  },
}

export default nextConfig</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>The <code>cacheLife</code> function's type signature is generated from <code>next.config.ts</code> during <code>next dev</code>, <code>next build</code>, or <a href="#/docs/app/api-reference/cli/next#next-typegen-options"><code>next typegen</code></a>, so an overridden profile's editor autocomplete and JSDoc hint reflect the values you set, not the presets.</p>
</blockquote>
<h3 id="custom-cache-profiles">Custom cache profiles</h3>
<p>Define reusable cache profiles with your own names in <code>next.config.ts</code>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
  cacheLife: {
    biweekly: {
      stale: 60 * 60 * 24 * 14, // 14 days
      revalidate: 60 * 60 * 24, // 1 day
      expire: 60 * 60 * 24 * 14, // 14 days
    },
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>const nextConfig = {
  cacheComponents: true,
  cacheLife: {
    biweekly: {
      stale: 60 * 60 * 24 * 14, // 14 days
      revalidate: 60 * 60 * 24, // 1 day
      expire: 60 * 60 * 24 * 14, // 14 days
    },
  },
}

module.exports = nextConfig</code></pre>
<p>The example above caches for 14 days, checks for updates daily, and expires the cache after 14 days. You can then reference this profile throughout your application by its name:</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Any omitted properties in a custom profile inherit from the <code>default</code> profile. This also applies to inline profile objects passed directly to <code>cacheLife()</code>.</p>
</blockquote>
<pre data-lang='tsx highlight={5} title="app/page.tsx"'><code>'use cache'
import { cacheLife } from 'next/cache'

export default async function Page() {
  cacheLife('biweekly')
  return &lt;div&gt;Page&lt;/div&gt;
}</code></pre>
<h3 id="inline-cache-profiles">Inline cache profiles</h3>
<p>For one-off cases, pass a profile object directly to <code>cacheLife</code>:</p>
<pre data-lang='tsx title="app/page.tsx"'><code>'use cache'
import { cacheLife } from 'next/cache'

export default async function Page() {
  cacheLife({
    stale: 3600,
    revalidate: 900,
    expire: 86400,
  })

  return &lt;div&gt;Page&lt;/div&gt;
}</code></pre>
<p>Inline profiles apply only to the specific function or component. For reusable configurations, define custom profiles in <code>next.config.ts</code>.</p>
<p>Using <code>cacheLife({})</code> with an empty object applies the <code>default</code> profile values.</p>
<h3 id="client-cache-behavior">Client cache behavior</h3>
<p>The <code>stale</code> property controls the <a href="#/docs/app/glossary#client-cache">Client Cache</a>, not the <code>Cache-Control</code> header:</p>
<ul>
<li>The server sends the stale time via the <code>x-nextjs-stale-time</code> response header</li>
<li>The client router uses this value to determine when to revalidate</li>
<li><strong>Minimum of 30 seconds is enforced</strong> to ensure prefetched links remain usable</li>
</ul>
<p>This 30-second minimum prevents prefetched data from expiring before users can click on links. It only applies to time-based expiration.</p>
<p>Calling a revalidation function from a Server Action can clear client cache entries before the <code>stale</code> time is reached:</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/revalidatePath"><code>revalidatePath</code></a>, <a href="#/docs/app/api-reference/functions/updateTag"><code>updateTag</code></a>, and <a href="#/docs/app/api-reference/functions/revalidateTag"><code>revalidateTag</code></a> with a cache profile that resolves to <code>expire: 0</code>, including inline <code>{ expire: 0 }</code>, clear prefetched routes and the pages kept for back/forward navigation.</li>
<li><a href="#/docs/app/api-reference/functions/refresh"><code>refresh</code></a> clears the pages kept for back/forward navigation, and keeps other prefetched routes.</li>
<li><code>revalidateTag</code> with a cache profile that resolves to a nonzero <code>expire</code> value, such as <code>'max'</code>, leaves the client cache unchanged.</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>The <code>stale</code> property in <code>cacheLife</code> differs from <a href="#/docs/app/api-reference/config/next-config-js/staleTimes"><code>staleTimes</code></a>. While <code>staleTimes</code> is a global setting affecting all routes, <code>cacheLife</code> allows per-function or per-route configuration. Updating <code>staleTimes.static</code> also updates the <code>stale</code> value of the <code>default</code> cache profile.</p>
</blockquote>
<h3 id="prerendering-behavior">Prerendering behavior</h3>
<p>A short cache lifetime changes where the cached content can be delivered from:</p>
<ul>
<li><strong><code>revalidate</code> of <code>0</code>, or <code>expire</code> under 5 minutes</strong>: excluded from prerenders, becoming a "dynamic hole" resolved at request time.</li>
<li><strong><code>stale</code> under 30 seconds</strong>: excluded from prerenders, because a prefetch would expire before the user could click.</li>
<li><strong><code>stale</code> of at least 30 seconds but under 5 minutes</strong>: included in prerenders, but excluded from the route's <a href="#/docs/app/glossary#app-shell">App Shell</a>.</li>
</ul>
<p>Of the presets, only <code>seconds</code> falls under any of these thresholds: its <code>expire</code> of 1 minute excludes it from prerenders.</p>
<p>This behavior allows you to mix static and dynamic content within the same page. Static parts are prerendered, while short-lived caches create boundaries where data is fetched at request time rather than build time. Use a <code>&lt;Suspense&gt;</code> boundary around dynamic caches to provide a fallback while content loads.</p>
<h2 id="examples">Examples</h2>
<h3 id="using-preset-profiles-1">Using preset profiles</h3>
<p>The simplest way to configure caching is using preset profiles. Choose one that matches your content's update pattern:</p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>import { cacheLife } from 'next/cache'

export default async function BlogPost() {
  'use cache'
  cacheLife('days') // Blog posts updated daily

  const post = await fetchBlogPost()
  return &lt;article&gt;{post.content}&lt;/article&gt;
}</code></pre>
<pre data-lang='tsx title="app/products/[id]/page.tsx"'><code>import { cacheLife } from 'next/cache'

export default async function ProductPage() {
  'use cache'
  cacheLife('hours') // Product data updated multiple times per day

  const product = await fetchProduct()
  return &lt;div&gt;{product.name}&lt;/div&gt;
}</code></pre>
<h3 id="custom-profiles-for-specific-needs">Custom profiles for specific needs</h3>
<p>Define custom profiles when preset options don't match your requirements:</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
  cacheLife: {
    editorial: {
      stale: 600, // 10 minutes
      revalidate: 3600, // 1 hour
      expire: 86400, // 1 day
    },
    marketing: {
      stale: 300, // 5 minutes
      revalidate: 1800, // 30 minutes
      expire: 43200, // 12 hours
    },
  },
}

export default nextConfig</code></pre>
<p>Then use these profiles throughout your application:</p>
<pre data-lang='tsx title="app/editorial/page.tsx"'><code>import { cacheLife } from 'next/cache'

export default async function EditorialPage() {
  'use cache'
  cacheLife('editorial')
  // ...
}</code></pre>
<h3 id="inline-profiles-for-unique-cases">Inline profiles for unique cases</h3>
<p>Use inline profiles when a specific function needs one-off caching behavior:</p>
<pre data-lang='tsx title="app/api/limited-offer/route.ts"'><code>import { cacheLife } from 'next/cache'
import { getDb } from '@lib/db'

async function getLimitedOffer() {
  'use cache'

  cacheLife({
    stale: 60, // 1 minute
    revalidate: 300, // 5 minutes
    expire: 3600, // 1 hour
  })

  const offer = await getDb().offer.findFirst({
    where: { type: 'limited' },
    orderBy: { created_at: 'desc' },
  })

  return offer
}

export async function GET() {
  const offer = await getLimitedOffer()

  return Response.json(offer)
}</code></pre>
<h3 id="caching-individual-functions">Caching individual functions</h3>
<p>Apply caching to utility functions for granular control:</p>
<pre data-lang='tsx title="lib/api.ts"'><code>import { cacheLife } from 'next/cache'

export async function getSettings() {
  'use cache'
  cacheLife('max') // Settings rarely change

  return await fetchSettings()
}</code></pre>
<pre data-lang='tsx title="lib/stats.ts"'><code>import { cacheLife } from 'next/cache'

export async function getRealtimeStats() {
  'use cache'
  cacheLife('seconds') // Stats update constantly

  return await fetchStats()
}</code></pre>
<h3 id="nested-caching-behavior">Nested caching behavior</h3>
<p>When you nest <code>use cache</code> directives (a cached function or component using another cached function or component), the outer cache's behavior depends on whether it has an explicit <code>cacheLife</code>.</p>
<h4 id="with-explicit-outer-cachelife">With explicit outer cacheLife</h4>
<p>The outer cache uses its own lifetime, regardless of inner cache lifetimes. When the outer cache hits, it returns the complete output including all nested data. An explicit <code>cacheLife</code> always takes precedence, whether it's longer or shorter than inner lifetimes.</p>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>import { cacheLife } from 'next/cache'
import { Widget } from './widget'

export default async function Dashboard() {
  'use cache'
  cacheLife('hours') // Outer scope sets its own lifetime

  return (
    &lt;div&gt;
      &lt;h1&gt;Dashboard&lt;/h1&gt;
      &lt;Widget /&gt; {/* Inner scope has 'minutes' lifetime */}
    &lt;/div&gt;
  )
}</code></pre>
<h4 id="without-explicit-outer-cachelife">Without explicit outer cacheLife</h4>
<p>If you don't call <code>cacheLife</code> in the outer cache, it uses the <code>default</code> profile (15 min revalidate). Inner caches with shorter lifetimes can reduce the outer cache's <code>default</code> lifetime. Inner caches with longer lifetimes cannot extend it beyond the default. Next.js compares <code>stale</code>, <code>revalidate</code>, and <code>expire</code> separately, so an inner cache can shorten <code>expire</code> while <code>revalidate</code> stays at the default.</p>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>import { Widget } from './widget'

export default async function Dashboard() {
  'use cache'
  // No cacheLife call - uses default (15 min revalidate, never expires)
  // If Widget uses 'minutes' → revalidate becomes 1 min, expire becomes 1 hour
  // If Widget uses 'hours' → revalidate stays 15 min, expire becomes 1 day

  return (
    &lt;div&gt;
      &lt;h1&gt;Dashboard&lt;/h1&gt;
      &lt;Widget /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>It is recommended to specify an explicit <code>cacheLife</code>.</strong> With explicit lifetime values, you can inspect a cached function or component and immediately know its behavior without tracing through nested caches. Without explicit lifetime values, the behavior becomes dependent on inner cache lifetimes, making it harder to reason about.</p>
<h4 id="nested-short-lived-caches">Nested short-lived caches</h4>
<p>As described in <a href="#/docs/app/api-reference/functions/cacheLife#prerendering-behavior">Prerendering behavior</a>, short-lived caches (zero <code>revalidate</code> or <code>expire</code> under 5 minutes) become dynamic holes excluded from prerenders.</p>
<p>When a short-lived cache is nested inside another <code>use cache</code> without an explicit <code>cacheLife</code>, the outer cache's lifetime would silently become short too via propagation. To prevent this accidental misconfiguration, Next.js throws an error during prerendering.</p>
<p>Note that the nested cache may not be obvious — it could be in an imported module or even a third-party dependency:</p>
<pre data-lang='tsx highlight={5} title="components/short-lived-widget.tsx"'><code>import { cacheLife } from 'next/cache'

export async function ShortLivedWidget() {
  'use cache'
  cacheLife('seconds')
  const data = await fetchRealtimeData()
  return &lt;div&gt;{data}&lt;/div&gt;
}</code></pre>
<p>Using this component from another <code>use cache</code> without an explicit <code>cacheLife</code> will error during prerendering:</p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { ShortLivedWidget } from '@/components/short-lived-widget'

export default async function Page() {
  'use cache'
  // Error: no explicit cacheLife on outer cache
  return (
    &lt;div&gt;
      &lt;h1&gt;Dashboard&lt;/h1&gt;
      &lt;p&gt;Last updated: {new Date().toISOString()}&lt;/p&gt;
      &lt;ShortLivedWidget /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>To fix the error, add an explicit <code>cacheLife()</code> to the outer <code>use cache</code>:</p>
<p><strong>If you want the outer cache to remain static (prerendered)</strong>, set a longer cache lifetime:</p>
<pre data-lang='tsx highlight={6} title="app/page.tsx"'><code>import { cacheLife } from 'next/cache'
import { ShortLivedWidget } from '@/components/short-lived-widget'

export default async function Page() {
  'use cache'
  cacheLife('default') // Explicit cacheLife prevents the error
  return (
    &lt;div&gt;
      &lt;h1&gt;Dashboard&lt;/h1&gt;
      &lt;p&gt;Last updated: {new Date().toISOString()}&lt;/p&gt;
      &lt;ShortLivedWidget /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>If you want the outer cache to also be short-lived</strong>, explicitly set a short cache lifetime to confirm this is intentional. Wrap the component in a <code>&lt;Suspense&gt;</code> boundary to provide a fallback while content loads:</p>
<pre data-lang='tsx highlight={7,17-19} title="app/page.tsx"'><code>import { Suspense } from 'react'
import { cacheLife } from 'next/cache'
import { ShortLivedWidget } from '@/components/short-lived-widget'

async function Content() {
  'use cache: remote'
  cacheLife('seconds') // Explicit cacheLife confirms this is intentionally short-lived
  return (
    &lt;&gt;
      &lt;p&gt;Last updated: {new Date().toISOString()}&lt;/p&gt;
      &lt;ShortLivedWidget /&gt;
    &lt;/&gt;
  )
}

export default function Page() {
  return (
    &lt;div&gt;
      &lt;h1&gt;Dashboard&lt;/h1&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;
        &lt;Content /&gt;
      &lt;/Suspense&gt;
    &lt;/div&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Note:</strong></p>
<p>This example uses <code>"use cache: remote"</code> because runtime caching in serverless deployments doesn't persist across requests with the default in-memory cache. For self-hosted environments, <code>"use cache"</code> may be sufficient. See <a href="#/docs/app/api-reference/directives/use-cache#runtime-caching-considerations">Runtime caching considerations</a> for more details.</p>
</blockquote>
<h3 id="conditional-cache-lifetimes">Conditional cache lifetimes</h3>
<p>You can call <code>cacheLife</code> conditionally in different code paths to set different cache durations based on your application logic:</p>
<pre data-lang='tsx highlight={14,19} title="lib/posts.ts"'><code>import { cacheLife, cacheTag } from 'next/cache'

async function getPostContent(slug: string) {
  'use cache'

  const post = await fetchPost(slug)

  // Tag the cache entry for targeted revalidation
  cacheTag(\`post-\${slug}\`)

  if (!post) {
    // Content may not be published yet or could be in draft
    // Cache briefly to reduce database load
    cacheLife('minutes')
    return null
  }

  // Published content can be cached longer
  cacheLife('days')

  // Return only the necessary data to keep cache size minimal
  return post.data
}</code></pre>
<p>This pattern is useful when different outcomes need different cache durations, for example, when an item is missing but is likely to be available later.</p>
<p>Only one <code>cacheLife</code> call runs per invocation in this example. If more than one call runs, Next.js uses the shortest <code>stale</code>, <code>revalidate</code>, and <code>expire</code> values across those calls, regardless of their order.</p>
<h4 id="using-dynamic-cache-lifetimes-from-data">Using dynamic cache lifetimes from data</h4>
<p>If you want to calculate cache lifetime at runtime, for example by reading it from the fetched data, use an <a href="#/docs/app/api-reference/functions/cacheLife#inline-cache-profiles">inline cache profile</a> object:</p>
<pre data-lang='tsx highlight={15,16,17,18} title="lib/posts.ts"'><code>import { cacheLife, cacheTag } from 'next/cache'

async function getPostContent(slug: string) {
  'use cache'

  const post = await fetchPost(slug)
  cacheTag(\`post-\${slug}\`)

  if (!post) {
    cacheLife('minutes')
    return null
  }

  // Use cache timing from CMS data directly as an object
  cacheLife({
    // Ensure post.revalidateSeconds is a number in seconds
    // stale and expire inherit from 'default' profile
    revalidate: post.revalidateSeconds ?? 3600,
  })

  return post.data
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
<td><code>cacheLife</code> stabilized. <code>unstable_cacheLife</code> deprecated.</td>
</tr>
</tbody></table>
<p>See the <a href="#/docs/app/guides/upgrading/version-16#cachelife-and-cachetag">Next.js 16 upgrade guide</a> to update imports from <code>unstable_cacheLife</code> to <code>cacheLife</code>.</p>
<h2 id="related">Related</h2>
<p>View related API references.</p>
<ul>
<li><a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a>: Learn how to enable the cacheComponents flag in Next.js.</li>
<li><a href="#/docs/app/api-reference/directives/use-cache">use cache</a>: Learn how to use the "use cache" directive to cache data in your Next.js application.</li>
<li><a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag</a>: API Reference for the revalidateTag function.</li>
<li><a href="#/docs/app/api-reference/functions/cacheTag">cacheTag</a>: Learn how to use the cacheTag function to manage cache invalidation in your Next.js application.</li>
</ul>
`
})
