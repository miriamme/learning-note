registerDocument("/docs/app/api-reference/config/next-config-js/cacheHandlers", {
  ko: `<p><code>cacheHandlers</code> 구성은 <a href="#/docs/app/api-reference/directives/use-cache">'use cache'</a> 및 <a href="#/docs/app/api-reference/directives/use-cache-remote">'use cache: remote'</a>에 대한 사용자 정의 캐시 스토리지 구현을 정의 할 수 있습니다. 이 기능을 사용하면 외부 서비스에서 캐시된 컴포넌트과 기능을 저장하거나 캐싱 동작을 사용자 정의 할 수 있습니다. <a href="#/docs/app/api-reference/directives/use-cache-private">'use cache: private'</a>는 구성이 불가능합니다.</p>
<h2 id="when-to-use-custom-cache-handlers">사용자 정의 캐시 핸들러를 사용할 때</h2>
<p>대부분의 애플리케이션은 사용자 정의 캐시 핸들러가 필요하지 않습니다. 기본 in-memory 캐시는 일반적인 사용 케이스에서 잘 작동합니다.</p>
<p>사용자 정의 캐시 핸들러는 여러 인스턴스를 통해 캐시를 공유하거나 캐시가 저장되는지 변경해야 하는 고급 시나리오에 사용됩니다. 예를 들어, 외부 저장 (키 값 저장과 같은)에 대한 사용자 정의 <code>remote</code> 핸들러를 구성 할 수 있으며, 외부 저장을위한 <code>'use cache'</code>를 사용하여 외부 저장을위한 <code>'use cache: remote'</code>를 사용하여 동일한 애플리케이션에 다른 캐싱 전략을 허용합니다.</p>
<p>인스턴스를 통해 캐시를 공유하는 것</p>
<p>기본적으로 메모리 캐시는 각 Next.js 프로세스에 격리됩니다. 여러 서버 또는 컨테이너를 실행하면 각 인스턴스는 다른 사람들과 공유하지 않는 자체 캐시가 있으며 다시 시작하지 않습니다.</p>
<p>사용자 정의 핸들러는 Next.js 인스턴스가 액세스 할 수 있는 공유 스토리지 시스템 (Redis, Memcached, 또는 DynamoDB와 같은)과 통합 할 수 있습니다.</p>
<p>저장 유형 변경</p>
<p>기본 in-memory 접근법보다 캐시를 저장하고 싶을 수도 있습니다. 디스크에 캐시를 저장하는 사용자 정의 핸들러를 구현할 수 있습니다, 데이터베이스, 또는 외부 캐싱 서비스. Reasons는 다음과 같습니다. 재시작, 메모리 사용 감소, 기존 인프라와 통합.</p>
<h2 id="usage">사용법</h2>
<p>사용자 정의 캐시 핸들러를 구성하려면:</p>
<ol>
<li>별도의 파일에서 캐시 핸들러를 정의하고, 구현 세부 사항에 대한 예제를 참조하십시오. <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers#examples">↗ examples</a></li>
<li>다음 설정 파일에서 파일 경로 참조</li>
</ol>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheHandlers: {
    default: require.resolve('./cache-handlers/default-handler.js'),
    remote: require.resolve('./cache-handlers/remote-handler.js'),
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  cacheHandlers: {
    default: require.resolve('./cache-handlers/default-handler.js'),
    remote: require.resolve('./cache-handlers/remote-handler.js'),
  },
}</code></pre>
<h3 id="handler-types">Handler 유형</h3>
<ul>
<li><code>default</code>: <code>'use cache'</code> 지시어에 의해 사용</li>
<li><code>remote</code>: <code>'use cache: remote'</code> 지시어에 의해 사용</li>
</ul>
<p><code>cacheHandlers</code>을 구성하지 않으면 Next.js는 <code>default</code> 및 <code>remote</code> 모두 캐시를 in-memory LRU (최근 사용)을 사용합니다. 참조로 <code>default</code> 구현을 볼 수 있습니다. <a href="https://github.com/vercel/next.js/blob/canary/packages/next/src/server/lib/cache-handlers/default.ts">↗ default implementation</a></p>
<p>핸들러 (예: <code>sessions</code>, <code>analytics</code>)를 추가 정의하고 <code>'use cache: &lt;name&gt;'</code>로 참조할 수 있습니다.</p>
<p><code>'use cache: private'</code>은 캐시 핸들러를 사용하지 않으며 사용자 정의 할 수 없습니다.</p>
<h2 id="cacheentry-type">CacheEntry Type</h2>
<p>캐시 핸들러 상점과 <code>CacheEntry</code> 개체를 반환합니다. 이 유형과 <code>CacheHandler</code> 모두 <code>next/cache</code>에서 내보내기됩니다.</p>
<pre data-lang="ts"><code>import type { CacheHandler, CacheEntry } from 'next/cache'</code></pre>
<p>항목에는 다음과 같은 구조가 있습니다.</p>
<pre data-lang="ts"><code>interface CacheEntry {
  value: ReadableStream&lt;Uint8Array&gt;
  tags: string[]
  stale: number
  timestamp: number
  expire: number
  revalidate: number
}</code></pre>
<table>
<thead>
<tr>
<th>(주)제이</th>
<th>타입</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>value</code></td>
<td><code>ReadableStream&lt;Uint8Array&gt;</code></td>
<td>단일 사용 스트림으로 캐시 된 데이터.</td>
</tr>
<tr>
<td><code>tags</code></td>
<td><code>string[]</code></td>
<td>캐시 태그 (Soft tags 제외).</td>
</tr>
<tr>
<td><code>stale</code></td>
<td><code>number</code></td>
<td>클라이언트 측 staleness를 위한 초에 있는 내구.</td>
</tr>
<tr>
<td><code>timestamp</code></td>
<td><code>number</code></td>
<td>입력이 생성되었을 때 (밀리 초의 타임 스탬프).</td>
</tr>
<tr>
<td><code>expire</code></td>
<td><code>number</code></td>
<td>몇 초 동안 사용 가능 (초).</td>
</tr>
<tr>
<td><code>revalidate</code></td>
<td><code>number</code></td>
<td>입장까지 얼마나 오래 유효해야 (초에서).</td>
</tr>
</tbody></table>
<h2 id="the-entry-value-stream">입력 값 스트림</h2>
<p>모든 핸들러는 <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers#set">set()</a>을 통해 항목을 작성하고 <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers#get">get()</a>를 통해 제공합니다. 두 방법 모두 <a href="https://developer.mozilla.org/docs/Web/API/ReadableStream">ReadableStream&lt;Uint8Array&gt;</a>로 도착하는 항목의 직렬 값과 함께 작동. 그 스트림 제약의 두 가지 속성은 모든 구현을 방해합니다.</p>
<ul>
<li>한번만 읽을 수 있습니다. <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers#set">set()</a>에서 그것을 흡입하고, 모든 <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers#get">get()</a>에 저장된 데이터를 통해 새로운 스트림을 구축합니다. 이미 읽힌 스트림은 두 번째 리더를 제공 할 수 없습니다 : 그것은 데이터가 제공되지 않거나 첫 번째 리더가 여전히 잠금을 보유하는 경우 던지기.</li>
<li>그것은 항목을 생산하는 요청에 속한다. <code>set()</code>이 한 번 해결하지 마십시오. 스트림은 요청을 참조하므로 입력 할 때까지 요청의 메모리를 보유해야 합니다. <code>pendingEntry</code>의 약속과 동일하게 적용됩니다. Next.js는 렌더링의 값의 자체 사본을 유지하므로 handler는 수신을받는 스트림을 자유롭게 사용할 수 있습니다.</li>
</ul>
<p>데이터가 당신에게 달려있는 방법. 펑크가 도착하면 펑크가 닿는 지점에 흠을 넣는 것은 한 번에 정확히 소비하는만큼 멋집니다. 큰 항목은 배관 가치가 있습니다 : 페이지는 많은 바이트로 일련 할 수 있으며 S3-like 백엔드는 핸들러가 두 번째 사본을 들고 있지 않고 그들을 수용 할 수 있습니다.</p>
<p>두 가지 더 많은 사례</p>
<ul>
<li>팬 아웃. 단일 항목이 로컬 저장소와 원격 하나와 같은 두 가지 목적지에 도달하는 경우 <a href="https://developer.mozilla.org/docs/Web/API/ReadableStream/tee">.tee()</a>을 사용 하 고 <code>set()</code>의 해결 하기 전에 두 가지를 사용 하 여. Teeing은 주위에 가치를 지키는 방법이 아닙니다. 저장 된 지점은 다음 읽기를 제공하지만 소스 스트림, 버퍼 펑크, 그리고 그 생산 된 요청, 그리고 그 크기의 상점 계정에 나타나지 않는 아무도.</li>
<li>의 값. 스트림은 렌더링을 통해 오류 partway 할 수 있습니다, 당신은 불완전한 값을 유지 잎. 그것을 유지하거나 그것을 버려라. 불완전한 값이 불완전한 페이지를 생성하기 때문에, Discarding는 더 안전합니다. 이것은 부분적으로 쓴 저장 항목에서 분리되어 <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers#error-handling">오류 처리</a> 커버.</li>
</ul>
<h2 id="api-reference">API 레퍼런스</h2>
<p>캐시 핸들러는 <code>CacheHandler</code> 인터페이스를 다음 5가지 방법으로 구현해야 합니다.</p>
<h3 id="set"><code>set()</code></h3>
<p>주어진 캐시 키에 대한 캐시 항목을 저장합니다.</p>
<pre data-lang="ts"><code>set(cacheKey: string, pendingEntry: Promise&lt;CacheEntry&gt;): Promise&lt;void&gt;</code></pre>
<table>
<thead>
<tr>
<th>매개변수</th>
<th>타입</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>cacheKey</code></td>
<td><code>string</code></td>
<td>아래 항목에 저장하는 독특한 열쇠.</td>
</tr>
<tr>
<td><code>pendingEntry</code></td>
<td><code>Promise&lt;CacheEntry&gt;</code></td>
<td>캐시 입력에 대한 해결 약속.</td>
</tr>
</tbody></table>
<p><code>Promise&lt;void&gt;</code>을 반환합니다.</p>
<p><code>set()</code>이 호출될 때 항목이 생성될 수 있으므로 <code>pendingEntry</code>를 먼저 기다립니다. 그러면 값 스트림을 소비하고, <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers#the-entry-value-stream">입력 값 스트림</a>에 설명된 것과 같이 전달되는 것을 지속합니다.</p>
<p>버퍼의 예는 간단한 옵션이며, 오른쪽에 있는 메모리 저장소를 위한 것입니다. 리모컨은 <code>entry.value</code>을 대신 업로드할 수 있습니다.</p>
<pre data-lang="js"><code>const cacheHandler = {
  async set(cacheKey, pendingEntry) {
    // Wait for the entry to be ready
    const entry = await pendingEntry

    // Consume the stream, then keep the data rather than the stream
    const value = new Uint8Array(await new Response(entry.value).arrayBuffer())

    // Store in your cache system
    cache.set(cacheKey, { ...entry, value })
  },
}</code></pre>
<h3 id="get"><code>get()</code></h3>
<p>주어진 캐시 키에 대한 캐시 항목을 검색합니다.</p>
<pre data-lang="ts"><code>get(cacheKey: string, softTags: string[]): Promise&lt;CacheEntry | undefined&gt;</code></pre>
<table>
<thead>
<tr>
<th>매개변수</th>
<th>타입</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>cacheKey</code></td>
<td><code>string</code></td>
<td>캐시 입력의 독특한 키.</td>
</tr>
<tr>
<td><code>softTags</code></td>
<td><code>string[]</code></td>
<td>루트 경로에서 파생 된 임플란트 태그. 사용 하는 방법을 위한 소프트 태그를 참조. <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers#soft-tags">↗ Soft 태그</a></td>
</tr>
</tbody></table>
<p><code>CacheEntry</code> 객체를 반환하면 저장되거나 <code>undefined</code>가 아닌 경우.</p>
<p><code>get</code> 방법은 저장에서 캐시 항목을 검색하고 <code>undefined</code>를 반환하면 저장되지 않습니다.</p>
<p>당신은 오래된 항목이 무엇인지 확인 할 필요가 없습니다. Next.js는 <code>timestamp</code>을 각 읽기에 <code>expire</code>를 소유하고 놓기로 너무 오래된 항목을 치료합니다. 그것은 다른 서버 캐시로 작성 될 때 <code>revalidate</code>에 동일한 체크를 적용, 그리고 그것은 dev 서버에서 약간 더 이상 항목을 유지 그래서 다시 빠른 유지. 당신의 자신의 나이는 그 중 첫 번째를 복제합니다.</p>
<p>다음의 의미는 다음과 같습니다.js는 다음과 같이 반환합니다.</p>
<ul>
<li>과거 <code>expire</code>, 항목은 discarded이며 값은 재생됩니다.</li>
<li><code>revalidate</code>을 <code>expire</code> 내외로, 입장은 제공되며 신선한 것들은 배경으로 생성됩니다.</li>
</ul>
<p>Dropping 항목은 이전에는 요구 사항보다는 정책 선택입니다. handler는 교체가 낭비될 때, 모든 것을 읽는 것은 읽는 것의 앞에 evicted 되기 위하여 몹시 떨어질 것입니다. 공유 저장소는 그런 문제가 없으며 만료 될 때까지 봉사 할 수 없습니다. <a href="https://github.com/vercel/next.js/blob/canary/packages/next/src/server/lib/cache-handlers/default.ts">↗ built-in handler</a></p>
<p>악명은 너의 것, 비록. Next.js는 상점에서 삭제하지 않고 항목의 개수가 다시 읽는 메커니즘을 사용합니다. <code>expire</code>에서 파생 된 TTL 또는 내장 핸들러에서 하나처럼 크기가 달린 LRU. 당신이 봉사로 항목의 나이를 확인하는 것은 비만하지 않습니다, 그것은 여전히 읽는 열쇠에 도달하기 때문에.</p>
<p>유효성 검사는 타이밍 모두에서 분리됩니다. 태그가 날짜에서 입력되는 것을 알려면 두 가지 옵션이 있습니다.</p>
<ul>
<li><code>undefined</code>을 반환합니다. 입력은 누락된대로 계산되며, Next.js는 이제 다시 생성됩니다.</li>
<li><code>revalidate: -1</code>로 항목을 반환합니다. Next.js는 과거에 부정적인 <code>revalidate</code>가 항상 거짓말 때문에 배경에서 재생하고 있습니다.</li>
</ul>
<p><a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers#soft-tags">Soft 태그</a>와 <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers#distributed-tag-coordination">Distributed Tag Coordination</a> for where they invalidations come from.</p>
<p>모든 히트에 새로운 스트림에 저장된 데이터를 감싸고 <code>set()</code>에서 수신 한 스트림이 없습니다.</p>
<pre data-lang="js"><code>const cacheHandler = {
  async get(cacheKey, softTags) {
    const entry = cache.get(cacheKey)
    if (!entry) return undefined

    // No age check: Next.js compares \`timestamp\` against \`expire\` itself.
    // \`entry.value\` holds the stored bytes, so wrap them in a fresh stream
    return {
      ...entry,
      value: new ReadableStream({
        start(controller) {
          controller.enqueue(entry.value)
          controller.close()
        },
      }),
    }
  },
}</code></pre>
<h3 id="refreshtags"><code>refreshTags()</code></h3>
<p>요청 당 한 번 호출, 이 핸들러의 종류에 대한 첫 번째 캐시 읽기 전에, 그래서 핸들러는 외부 서비스에서 태그 상태를 동기화 할 수 있습니다.</p>
<pre data-lang="ts"><code>refreshTags(): Promise&lt;void&gt;</code></pre>
<p><code>Promise&lt;void&gt;</code>을 반환합니다.</p>
<p>in-memory 캐시의 경우, 이것은 no-op일 수 있습니다. 배포 캐시를 위해, 외부 서비스 또는 데이터베이스에서 태그 상태를 읽는 데 사용하므로이 인스턴스는 자체 저장소에서 아무것도 봉사하기 전에 다른 사람이 만든 잘못된 것에 대해 배웁니다. 이 핸들러에서 아무것도 읽는 요청은 결코 호출하지 않습니다.</p>
<pre data-lang="js"><code>const cacheHandler = {
  async refreshTags() {
    // For in-memory cache, no action needed
    // For distributed cache, sync tag state from external service
  },
}</code></pre>
<h3 id="getexpiration"><code>getExpiration()</code></h3>
<p>태그 세트를 위한 최대 유효성 검사를 가져옵니다.</p>
<pre data-lang="ts"><code>getExpiration(tags: string[]): Promise&lt;number&gt;</code></pre>
<table>
<thead>
<tr>
<th>매개변수</th>
<th>타입</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>tags</code></td>
<td><code>string[]</code></td>
<td>태그의 배열은 expiration을 확인합니다.</td>
</tr>
</tbody></table>
<p>Returns:</p>
<ul>
<li><code>0</code> 태그의 아무도가 이제 재발견 된 경우</li>
<li>가장 최근의 재검증을 나타내는 타임스탬프 (밀리 초)</li>
<li><code>Infinity</code> 을 나타내는 소프트 태그 대신 <code>get</code> 방법에서 체크해야</li>
</ul>
<p>태그가 재검증 타임스탬프를 추적하지 않는 경우, <code>0</code>을 반환합니다. 그렇지 않으면 모든 제공된 태그를 통해 가장 최근의 재검증 타임스탬프를 찾으십시오. 당신이 얻을 방법에 체크하는 부드러운 태그를 처리하는 것을 선호하는 경우 무한리티를 반환하십시오.</p>
<pre data-lang="js"><code>const cacheHandler = {
  async getExpiration(tags) {
    // Return 0 if not tracking tag revalidation
    return 0

    // Or return the most recent revalidation timestamp
    // return Math.max(...tags.map(tag =&gt; tagTimestamps.get(tag) || 0));
  },
}</code></pre>
<h3 id="updatetags"><code>updateTags()</code></h3>
<p>태그가 재 유효하거나 만료 될 때 호출됩니다.</p>
<pre data-lang="ts"><code>updateTags(tags: string[], durations?: { expire?: number }): Promise&lt;void&gt;</code></pre>
<table>
<thead>
<tr>
<th>매개변수</th>
<th>타입</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>tags</code></td>
<td><code>string[]</code></td>
<td>태그의 배열을 업데이트합니다.</td>
</tr>
<tr>
<td><code>durations</code></td>
<td><code>{ expire?: number }</code></td>
<td>프로파일 기반 재발효를 위한 현재; 프로필 <code>expire</code> 초를 운반합니다.</td>
</tr>
</tbody></table>
<p>handler는 이 태그를 유효성 검사하기 위해 내부 상태를 업데이트해야 합니다.</p>
<p><code>durations</code>이 현재는 유효하지 않은 것을 알려줍니다.</p>
<ul>
<li>애정: 즉시 유효하지 않습니다. 이 태그를 운반하는 것은 다시 제공되지 않아야 합니다. <code>updateTag()</code>과 단일 정렬 <code>revalidateTag()</code>이 길을 가져와 콜러가 놓기 위해 다음의 읽을 것으로 예상합니다.</li>
<li>현재 태그가 스테이플을 이동하지만, <code>durations.expire</code> 초가 통과 될 때까지 배경에서 새로 고침하면서 항목을 운반 할 수 있습니다. <code>revalidateTag(tag, 'max')</code>이 경로가 걸립니다.</li>
</ul>
<p><code>Promise&lt;void&gt;</code>을 반환합니다.</p>
<p>각 태그가 유효하지 않은 경우 핸들러가 기록되어야 합니다. <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers#get">get()</a>는 <code>timestamp</code> 항목에 대한 그 시간을 비교하고 <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers#getexpiration">getExpiration()</a>는 부드러운 <code>tags</code>와 동일합니다. Soft <code>tags</code>는 <code>tags</code> 항목에 저장되지 않습니다. 태그를 운반하는 항목이 <a href="#/docs/app/api-reference/functions/revalidatePath">revalidatePath()</a>를 커버하지 않습니다. <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers#soft-tags">↗ soft tags</a></p>
<pre data-lang="js"><code>const cacheHandler = {
  async updateTags(tags, durations) {
    const now = Date.now()
    for (const tag of tags) {
      const timestamps = tagTimestamps.get(tag) ?? {}
      if (durations) {
        // Serve while refreshing, and expire after \`durations.expire\` seconds
        timestamps.stale = now
        if (durations.expire !== undefined) {
          timestamps.expired = now + durations.expire * 1000
        }
      } else {
        // Expire immediately
        timestamps.expired = now
      }
      tagTimestamps.set(tag, timestamps)
    }
  },
}</code></pre>
<h2 id="soft-tags">Soft 태그</h2>
<p>Soft tags는 next.js가 자동적으로 루트 경로에 따라 생성되는 태그입니다. 경로의 모든 세그먼트는 레이아웃 태그를 얻고, 잎 경로 자체. 예를 들어, <code>/blog/hello</code> 루트는 <code>/layout</code>, <code>/blog/layout</code>, <code>/blog/hello/layout</code> 및 <code>/blog/hello</code>의 부드러운 태그를 생성합니다. 이 태그는 <code>_N_T_</code>와 내부로 접혀 있습니다.</p>
<p>소프트 태그는 <a href="#/docs/app/api-reference/functions/revalidatePath">revalidatePath()</a>을 사용하여 동일한 태그 기반 캐시 시스템을 통해 작동 할 수 있습니다. <code>revalidatePath('/blog/hello')</code>가 호출되면 그 경로의 부드러운 태그와 관련된 모든 캐시 항목이 유효하지 않습니다.</p>
<p>캐시 핸들러 API에서 소프트 태그는 <code>softTags</code> 매개 변수로 <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers#get">get()</a> 메소드에 전달됩니다. 캐시 항목 <code>timestamp</code> 이후 부드러운 태그가 유효성 (<code>getExpiration()</code> 또는 직접 <code>timestamp</code> 비교를 통해)인지 확인해야 합니다.</p>
<p>유효성 검사가 더 최근 항목보다 더 많은 경우, <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers#get">get()</a>에 설명 된 옵션을 사용하여 날짜를 사용하여 항목에보고. 내장 핸들러는 모두 사용 : 그것은 유효성 검사 태그에 대한 <code>undefined</code>를 반환, 및 stale 하나 <code>revalidate: -1</code>.</p>
<h2 id="distributed-tag-coordination">Distributed Tag Coordination</h2>
<p>여러 Next.js 인스턴스를 실행할 때 태그 유효성 검사는 인스턴스를 가로 질러야 합니다. 기본 in-memory 핸들러는 로컬로만 태그를 추적하므로 <code>revalidateTag()</code>을 호출하면 다른 사람이 영향을 미치지 않습니다.</p>
<p>예를 들어, 태그를 좌표:</p>
<ol>
<li><code>updateTags()</code>은 <code>revalidateTag()</code>가 호출될 때 호출됩니다. 핸들러는 잘못된 저장을 공유하기 위해 잘못된 타임스탬프를 작성해야 합니다.</li>
<li><code>refreshTags()</code>은 요청 당 한 번 실행, 이 핸들러에서 첫 번째 읽기 전에. 귀하의 핸들러는 공유 저장소에서 최근 잘못된 이벤트를 읽고 로컬 태그 상태를 업데이트해야 합니다.</li>
<li><code>getExpiration()</code>은 모든 제공된 태그를 통해 가장 최근의 재검증 타임스탬프를 반환합니다. 기본 구현은 <code>Math.max(...timestamps, 0)</code>를 반환합니다.</li>
</ol>
<p>Redis를 사용하여 다음과 같은 예는 분산 된 태그 조정 :</p>
<pre data-lang='js title="cache-handlers/distributed-tags.js"'><code>const { createClient } = require('redis')

const client = createClient({ url: process.env.REDIS_URL })
client.connect()

// Local cache of tag timestamps, synced via refreshTags
const localTagTimestamps = new Map()

module.exports = {
  // ... get() and set() methods ...

  async refreshTags() {
    // Sync tag invalidation timestamps from Redis
    // Using a dedicated set to track tag keys avoids scanning the keyspace
    const tagKeys = await client.sMembers('revalidated-tags')
    if (tagKeys.length &gt; 0) {
      const values = await client.mGet(tagKeys.map((k) =&gt; \`tag:\${k}\`))
      for (let i = 0; i &lt; tagKeys.length; i++) {
        localTagTimestamps.set(tagKeys[i], Number(values[i]))
      }
    }
  },

  async getExpiration(tags) {
    const timestamps = tags.map((tag) =&gt; localTagTimestamps.get(tag) || 0)
    return Math.max(...timestamps, 0)
  },

  async updateTags(tags, durations) {
    const now = Date.now()
    const pipeline = client.multi()
    for (const tag of tags) {
      pipeline.set(\`tag:\${tag}\`, String(now))
      pipeline.sAdd('revalidated-tags', tag)
      localTagTimestamps.set(tag, now)
    }
    await pipeline.exec()
  },
}</code></pre>
<p>태그 아키텍처의 전체 설명 (Soft tags 및 multi-instance 고려 사항 포함), 참조 방법 Revalidation 작품. <a href="#/docs/app/guides/how-revalidation-works">↗ How Revalidation Works</a></p>
<h2 id="error-handling">오류 처리</h2>
<p>캐시 작업은 적대하게 구현되어야한다 :</p>
<ul>
<li><code>set()</code> 실패: 응답은 응답 스트림이 이미 흐르는 후에 <code>set()</code>가 비동기적으로 호출되기 때문에 사용자에게 여전히 봉사합니다. 캐시 항목은 잃어 져, 다음 요청은 신선한 렌더링을 트리거합니다. 자신의 오류를 잡아 : 거부 <code>set()</code>는 렌더링 오류 대신 실패한 배경 작업으로 표면이 손상된 재검증 작업에 참여합니다.</li>
<li><code>get()</code> 실패: 핸들러는 내부 오류를 잡아서 <code>undefined</code>( "cache miss" 신호)를 반환해야 합니다. 이 프레임워크는 try/catch에서 <code>get()</code>를 감싸지 않습니다. <code>get()</code>에서 unhandled 예외는 렌더링 오류로 propagate를 만들 것입니다.</li>
<li>부분 쓰기: 캐시 항목이 부분적으로 작성된 경우, 다음 읽기, 동작은 정의되지 않습니다. 사용 원자 쓰기 또는 부분 항목을 피하기 위해 쓰기-그 후에 이름 패턴.</li>
</ul>
<h2 id="examples">예제</h2>
<p>아래 예제는 핸들러가 API 컨트랙트를 충족하는 방법을 보여줍니다. 그들은 퇴거, 오류 처리 및 생산 핸들러가 추가해야하는 다소 구성을 떠나. <code>cache-handler-redis</code> 예제는 캐시 API와 그 README 목록 커뮤니티 핸들러의 전체 Redis 구현입니다. <a href="https://github.com/vercel/next.js/tree/canary/examples/cache-handler-redis">↗ cache-handler-redis example</a></p>
<h3 id="in-memory-handler-for-learning-and-debugging">학습 및 디버깅을 위한 In-memory 핸들러</h3>
<p>이 핸들러는 <code>Map</code>의 항목을 유지, 그것은 그것을 로그 또는 검사 할 장소 Next.js 상점과 태그가 잘못 된 방법. 그것은 과정 당 실행하고 퇴색이 없습니다. 내장 핸들러는 메모리에 있으며, 크기가 묶인 LRU 및 오류 처리가 추가됩니다. <a href="https://github.com/vercel/next.js/blob/canary/packages/next/src/server/lib/cache-handlers/default.ts">↗ built-in handler</a></p>
<pre data-lang='js title="cache-handlers/memory-handler.js"'><code>// Entries hold the serialized bytes, never the stream they arrived on
const cache = new Map()
const pendingSets = new Map()
// Tag invalidation times in milliseconds: { stale, expired }
const tagTimestamps = new Map()

function streamFromBytes(bytes) {
  return new ReadableStream({
    start(controller) {
      controller.enqueue(bytes)
      controller.close()
    },
  })
}

module.exports = {
  async get(cacheKey, softTags) {
    // Wait for any pending set operation to complete
    const pendingPromise = pendingSets.get(cacheKey)
    if (pendingPromise) {
      await pendingPromise
    }

    const entry = cache.get(cacheKey)
    if (!entry) {
      return undefined
    }

    // No age check: Next.js compares \`timestamp\` against \`expire\` itself.
    // Soft tags are checked by Next.js through \`getExpiration()\`.
    // This \`Map\` also has no eviction, which a real handler needs.
    let revalidate = entry.revalidate
    for (const tag of entry.tags) {
      const { stale = 0, expired = 0 } = tagTimestamps.get(tag) ?? {}
      if (expired &gt; entry.timestamp &amp;&amp; expired &lt;= Date.now()) {
        return undefined
      }
      if (stale &gt; entry.timestamp) {
        revalidate = -1
      }
    }

    // Every hit gets its own stream over the stored bytes
    return { ...entry, revalidate, value: streamFromBytes(entry.value) }
  },

  async set(cacheKey, pendingEntry) {
    // Create a promise to track this set operation
    let resolvePending
    const pendingPromise = new Promise((resolve) =&gt; {
      resolvePending = resolve
    })
    pendingSets.set(cacheKey, pendingPromise)

    try {
      // Wait for the entry to be ready
      const entry = await pendingEntry

      // An in-memory store buffers the stream. Storing the stream itself, or
      // a branch of it, keeps the request that produced the entry alive.
      const value = new Uint8Array(
        await new Response(entry.value).arrayBuffer()
      )

      cache.set(cacheKey, { ...entry, value })
    } finally {
      resolvePending()
      pendingSets.delete(cacheKey)
    }
  },

  async refreshTags() {
    // Tag state lives in this process, so there is nothing to sync
  },

  async getExpiration(tags) {
    return Math.max(
      ...tags.map((tag) =&gt; tagTimestamps.get(tag)?.expired ?? 0),
      0
    )
  },

  async updateTags(tags, durations) {
    const now = Date.now()
    for (const tag of tags) {
      const timestamps = tagTimestamps.get(tag) ?? {}
      if (durations) {
        // Serve while refreshing, and expire after \`durations.expire\` seconds
        timestamps.stale = now
        if (durations.expire !== undefined) {
          timestamps.expired = now + durations.expire * 1000
        }
      } else {
        // Expire immediately
        timestamps.expired = now
      }
      tagTimestamps.set(tag, timestamps)
    }
  },
}</code></pre>
<h3 id="external-storage-pattern">외부 저장 패턴</h3>
<p>Redis 또는 데이터베이스에 의해 백업 핸들러는 각 항목에 직렬화해야 합니다. <code>set()</code>의 스트림을 배수하고 <code>get()</code>의 저장된 바이트에서 하나를 재구성합니다.</p>
<pre data-lang='js title="cache-handlers/redis-handler.js"'><code>const { createClient } = require('redis')

const client = createClient({ url: process.env.REDIS_URL })
client.connect()

module.exports = {
  async get(cacheKey, softTags) {
    // Retrieve from Redis
    const stored = await client.get(cacheKey)
    if (!stored) return undefined

    // Deserialize the entry
    const data = JSON.parse(stored)

    // Reconstruct the ReadableStream from stored data
    return {
      value: new ReadableStream({
        start(controller) {
          controller.enqueue(Buffer.from(data.value, 'base64'))
          controller.close()
        },
      }),
      tags: data.tags,
      stale: data.stale,
      timestamp: data.timestamp,
      expire: data.expire,
      revalidate: data.revalidate,
    }
  },

  async set(cacheKey, pendingEntry) {
    const entry = await pendingEntry

    // Read the stream to get the data
    const reader = entry.value.getReader()
    const chunks = []

    try {
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        chunks.push(value)
      }
    } finally {
      reader.releaseLock()
    }

    // Combine chunks and serialize for Redis storage
    const data = Buffer.concat(chunks.map((chunk) =&gt; Buffer.from(chunk)))

    await client.set(
      cacheKey,
      JSON.stringify({
        value: data.toString('base64'),
        tags: entry.tags,
        stale: entry.stale,
        timestamp: entry.timestamp,
        expire: entry.expire,
        revalidate: entry.revalidate,
      }),
      // \`EX\` needs a positive integer.
      // By definition \`expire: Infinity\` ("never expire")
      // maps to no TTL at all, so omit \`EX\` and let Redis persist the key.
      Number.isFinite(entry.expire)
        ? { EX: Math.max(1, Math.ceil(entry.expire)) }
        : {}
    )
  },

  // refreshTags(), getExpiration(), and updateTags() also need shared state.
  // See Distributed Tag Coordination for that half of the handler.
}</code></pre>
<h2 id="platform-support">플랫폼 지원</h2>
<table>
<thead>
<tr>
<th>Deployment Option</th>
<th>지원</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/getting-started/deploying#nodejs-server">Node.js 서버에서</a></td>
<td>예</td>
</tr>
<tr>
<td><a href="#/docs/app/getting-started/deploying#docker">Docker 컨테이너</a></td>
<td>예</td>
</tr>
<tr>
<td><a href="#/docs/app/getting-started/deploying#static-export">Static export</a></td>
<td>이름 *</td>
</tr>
<tr>
<td><a href="#/docs/app/getting-started/deploying#adapters">어댑터</a></td>
<td>Platform-specific</td>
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
<td><code>cacheHandlers</code> 안정화 및 <code>experimental.cacheHandlers</code>에서 최고 수준의 <code>cacheHandlers</code> 옵션으로 이동.</td>
</tr>
</tbody></table>
<h2 id="related">관련 문서</h2>
<p>관련 API 참조를 볼 수 있습니다.</p>
<ul>
<li>캐시를 사용: 다음에.js 애플리케이션에서 데이터를 캐시하는 "<a href="#/docs/app/api-reference/directives/use-cache">use cache</a>" 지시어를 사용하는 방법을 알아보세요.</li>
<li>캐시를 사용: 원격: 원격 캐시를 사용하는 방법을 알아내기: 원격" persistent를 위한 지시, 원격 캐시 핸들러를 사용하여 공유 캐싱. <a href="#/docs/app/api-reference/directives/use-cache-remote">↗ 사용 캐시: 리모트</a></li>
<li>캐시를 사용: 개인: "<a href="#/docs/app/api-reference/directives/use-cache-private">use cache: private</a>" 지시어를 사용하여 runtime request APIs에 접근하는 함수를 캐시하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/cacheLife">cacheLife</a>: Next.js에서 cacheLife 구성을 설정하는 방법을 알아보세요.</li>
</ul>
`,
  en: `<p>The <code>cacheHandlers</code> configuration allows you to define custom cache storage implementations for <a href="#/docs/app/api-reference/directives/use-cache"><code>'use cache'</code></a> and <a href="#/docs/app/api-reference/directives/use-cache-remote"><code>'use cache: remote'</code></a>. This enables you to store cached components and functions in external services or customize the caching behavior. <a href="#/docs/app/api-reference/directives/use-cache-private"><code>'use cache: private'</code></a> is not configurable.</p>
<h2 id="when-to-use-custom-cache-handlers">When to use custom cache handlers</h2>
<p><strong>Most applications don't need custom cache handlers.</strong> The default in-memory cache works well in the typical use case.</p>
<p>Custom cache handlers are for advanced scenarios where you need to either share cache across multiple instances or change where the cache is stored. For example, you can configure a custom <code>remote</code> handler for external storage (like a key-value store), then use <code>'use cache'</code> in your code for in-memory caching and <code>'use cache: remote'</code> for the external storage, allowing different caching strategies within the same application.</p>
<p><strong>Sharing cache across instances</strong></p>
<p>The default in-memory cache is isolated to each Next.js process. If you're running multiple servers or containers, each instance will have its own cache that isn't shared with others and is lost on restart.</p>
<p>Custom handlers let you integrate with shared storage systems (like Redis, Memcached, or DynamoDB) that all your Next.js instances can access.</p>
<p><strong>Changing storage type</strong></p>
<p>You might want to store cache differently than the default in-memory approach. You can implement a custom handler to store cache on disk, in a database, or in an external caching service. Reasons include: persistence across restarts, reducing memory usage, or integrating with existing infrastructure.</p>
<h2 id="usage">Usage</h2>
<p>To configure custom cache handlers:</p>
<ol>
<li>Define your cache handler in a separate file, see <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers#examples">examples</a> for implementation details.</li>
<li>Reference the file path in your Next config file</li>
</ol>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheHandlers: {
    default: require.resolve('./cache-handlers/default-handler.js'),
    remote: require.resolve('./cache-handlers/remote-handler.js'),
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  cacheHandlers: {
    default: require.resolve('./cache-handlers/default-handler.js'),
    remote: require.resolve('./cache-handlers/remote-handler.js'),
  },
}</code></pre>
<h3 id="handler-types">Handler types</h3>
<ul>
<li><strong><code>default</code></strong>: Used by the <code>'use cache'</code> directive</li>
<li><strong><code>remote</code></strong>: Used by the <code>'use cache: remote'</code> directive</li>
</ul>
<p>If you don't configure <code>cacheHandlers</code>, Next.js uses an in-memory LRU (Least Recently Used) cache for both <code>default</code> and <code>remote</code>. You can view the <a href="https://github.com/vercel/next.js/blob/canary/packages/next/src/server/lib/cache-handlers/default.ts">default implementation</a> as a reference.</p>
<p>You can also define additional named handlers (e.g., <code>sessions</code>, <code>analytics</code>) and reference them with <code>'use cache: &lt;name&gt;'</code>.</p>
<p>Note that <code>'use cache: private'</code> does not use cache handlers and cannot be customized.</p>
<h2 id="cacheentry-type">CacheEntry Type</h2>
<p>A cache handler stores and returns <code>CacheEntry</code> objects. Both this type and <code>CacheHandler</code> are exported from <code>next/cache</code>:</p>
<pre data-lang="ts"><code>import type { CacheHandler, CacheEntry } from 'next/cache'</code></pre>
<p>An entry has the following structure:</p>
<pre data-lang="ts"><code>interface CacheEntry {
  value: ReadableStream&lt;Uint8Array&gt;
  tags: string[]
  stale: number
  timestamp: number
  expire: number
  revalidate: number
}</code></pre>
<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>value</code></td>
<td><code>ReadableStream&lt;Uint8Array&gt;</code></td>
<td>The cached data as a single-use stream.</td>
</tr>
<tr>
<td><code>tags</code></td>
<td><code>string[]</code></td>
<td>Cache tags (excluding soft tags).</td>
</tr>
<tr>
<td><code>stale</code></td>
<td><code>number</code></td>
<td>Duration in seconds for client-side staleness.</td>
</tr>
<tr>
<td><code>timestamp</code></td>
<td><code>number</code></td>
<td>When the entry was created (timestamp in milliseconds).</td>
</tr>
<tr>
<td><code>expire</code></td>
<td><code>number</code></td>
<td>How long the entry is allowed to be used (in seconds).</td>
</tr>
<tr>
<td><code>revalidate</code></td>
<td><code>number</code></td>
<td>How long until the entry should be revalidated (in seconds).</td>
</tr>
</tbody></table>
<h2 id="the-entry-value-stream">The entry value stream</h2>
<p>Every handler writes entries through <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers#set"><code>set()</code></a> and serves them through <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers#get"><code>get()</code></a>. Both methods work with the entry's serialized value, which arrives as a <a href="https://developer.mozilla.org/docs/Web/API/ReadableStream"><code>ReadableStream&lt;Uint8Array&gt;</code></a>. Two properties of that stream constrain every implementation:</p>
<ul>
<li><strong>It can be read only once.</strong> Consume it in <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers#set"><code>set()</code></a>, and build a new stream over your stored data in every <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers#get"><code>get()</code></a>. A stream that was already read cannot serve a second reader: it delivers no data, or throws if the first reader still holds its lock.</li>
<li><strong>It belongs to the request that produced the entry.</strong> Do not keep it once <code>set()</code> resolves. The stream holds a reference to that request, so keeping it holds the request's memory until your entry is evicted. The same applies to the <code>pendingEntry</code> promise. Next.js keeps its own copy of the value for the render, so your handler is free to consume the stream it receives.</li>
</ul>
<p>How you persist the data is up to you. Buffering the stream and piping it to your store as chunks arrive are both fine, as long as you consume it exactly once. Large entries are worth piping: a page can serialize to a lot of bytes, and an S3-like backend can accept them without your handler holding a second copy.</p>
<p>Two more cases to plan for:</p>
<ul>
<li><strong>Fan-out.</strong> If a single entry has to reach two destinations, such as a local store and a remote one, use <a href="https://developer.mozilla.org/docs/Web/API/ReadableStream/tee"><code>.tee()</code></a> and consume both branches before <code>set()</code> resolves. Teeing is not a way to keep the value around. A stored branch does serve the next read, but it holds the source stream, its buffered chunks, and the request that produced them, and none of that appears in the size your store accounts for.</li>
<li><strong>Interrupted values.</strong> The stream can error partway through rendering, which leaves you holding an incomplete value. Decide whether to keep it or discard it. Discarding is safer, because an incomplete value produces an incomplete page. This is separate from a partially written storage entry, which <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers#error-handling">Error Handling</a> covers.</li>
</ul>
<h2 id="api-reference">API Reference</h2>
<p>A cache handler must implement the <code>CacheHandler</code> interface with the following five methods.</p>
<h3 id="set"><code>set()</code></h3>
<p>Store a cache entry for the given cache key.</p>
<pre data-lang="ts"><code>set(cacheKey: string, pendingEntry: Promise&lt;CacheEntry&gt;): Promise&lt;void&gt;</code></pre>
<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>cacheKey</code></td>
<td><code>string</code></td>
<td>The unique key to store the entry under.</td>
</tr>
<tr>
<td><code>pendingEntry</code></td>
<td><code>Promise&lt;CacheEntry&gt;</code></td>
<td>A promise that resolves to the cache entry.</td>
</tr>
</tbody></table>
<p>Returns <code>Promise&lt;void&gt;</code>.</p>
<p>The entry may still be generating when <code>set()</code> is called, so await <code>pendingEntry</code> first. Then consume the value stream and persist what it delivers, as described in <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers#the-entry-value-stream">The entry value stream</a>.</p>
<p>The example below buffers, which is the simpler option and the right one for an in-memory store. A remote handler can pipe <code>entry.value</code> into an upload instead.</p>
<pre data-lang="js"><code>const cacheHandler = {
  async set(cacheKey, pendingEntry) {
    // Wait for the entry to be ready
    const entry = await pendingEntry

    // Consume the stream, then keep the data rather than the stream
    const value = new Uint8Array(await new Response(entry.value).arrayBuffer())

    // Store in your cache system
    cache.set(cacheKey, { ...entry, value })
  },
}</code></pre>
<h3 id="get"><code>get()</code></h3>
<p>Retrieve a cache entry for the given cache key.</p>
<pre data-lang="ts"><code>get(cacheKey: string, softTags: string[]): Promise&lt;CacheEntry | undefined&gt;</code></pre>
<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>cacheKey</code></td>
<td><code>string</code></td>
<td>The unique key for the cache entry.</td>
</tr>
<tr>
<td><code>softTags</code></td>
<td><code>string[]</code></td>
<td>Implicit tags derived from the route path. See <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers#soft-tags">Soft Tags</a> for how to use them.</td>
</tr>
</tbody></table>
<p>Returns a <code>CacheEntry</code> object if one is stored, or <code>undefined</code> if not.</p>
<p>Your <code>get</code> method should retrieve the cache entry from storage and return <code>undefined</code> when there is nothing stored.</p>
<p>You do not need to check how old the entry is. Next.js compares <code>timestamp</code> against the entry's own <code>expire</code> on every read and treats a too-old entry as a miss. It applies the same check to <code>revalidate</code> when the result is about to be written into another server cache, and it keeps entries a little longer on the dev server so reloads stay fast. Your own age check only duplicates the first of those.</p>
<p>What the two timings mean for you is what Next.js does with the entry you return:</p>
<ul>
<li>Past <strong><code>expire</code></strong>, the entry is discarded and the value is regenerated.</li>
<li>Past <strong><code>revalidate</code></strong> but within <code>expire</code>, the entry is served and a fresh one is generated in the background.</li>
</ul>
<p>Dropping entries earlier is a policy choice rather than a requirement. The <a href="https://github.com/vercel/next.js/blob/canary/packages/next/src/server/lib/cache-handlers/default.ts">built-in handler</a> drops at <code>revalidate</code> because warming a replacement is wasted work when an in-memory entry is likely to be evicted before anything reads it. A shared store has no such problem and can serve until <code>expire</code>.</p>
<p>Eviction is yours, though. Next.js never deletes from your store, so use a mechanism that reclaims entries nobody reads again: a TTL derived from <code>expire</code>, or a size-bounded LRU like the one in the built-in handler. Checking the age of an entry as you serve it is not eviction, because it only ever reaches the keys that are still being read.</p>
<p>Invalidation is separate from both timings. When a tag tells you an entry is out of date, you have two options:</p>
<ul>
<li>Return <code>undefined</code>. The entry counts as missing, and Next.js regenerates it now.</li>
<li>Return the entry with <code>revalidate: -1</code>. Next.js serves it and regenerates in the background, because a negative <code>revalidate</code> always lies in the past.</li>
</ul>
<p>See <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers#soft-tags">Soft Tags</a> and <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers#distributed-tag-coordination">Distributed Tag Coordination</a> for where those invalidations come from.</p>
<p>Wrap your stored data in a new stream on every hit, never the stream you received in <code>set()</code>.</p>
<pre data-lang="js"><code>const cacheHandler = {
  async get(cacheKey, softTags) {
    const entry = cache.get(cacheKey)
    if (!entry) return undefined

    // No age check: Next.js compares \`timestamp\` against \`expire\` itself.
    // \`entry.value\` holds the stored bytes, so wrap them in a fresh stream
    return {
      ...entry,
      value: new ReadableStream({
        start(controller) {
          controller.enqueue(entry.value)
          controller.close()
        },
      }),
    }
  },
}</code></pre>
<h3 id="refreshtags"><code>refreshTags()</code></h3>
<p>Called once per request, before the first cache read for this handler's kind, so the handler can sync tag state from an external service.</p>
<pre data-lang="ts"><code>refreshTags(): Promise&lt;void&gt;</code></pre>
<p>Returns <code>Promise&lt;void&gt;</code>.</p>
<p>For in-memory caches, this can be a no-op. For distributed caches, use it to read tag state from an external service or database, so this instance learns about invalidations made by the others before it serves anything from its own store. A request that reads nothing from this handler never calls it.</p>
<pre data-lang="js"><code>const cacheHandler = {
  async refreshTags() {
    // For in-memory cache, no action needed
    // For distributed cache, sync tag state from external service
  },
}</code></pre>
<h3 id="getexpiration"><code>getExpiration()</code></h3>
<p>Get the maximum revalidation timestamp for a set of tags.</p>
<pre data-lang="ts"><code>getExpiration(tags: string[]): Promise&lt;number&gt;</code></pre>
<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>tags</code></td>
<td><code>string[]</code></td>
<td>Array of tags to check expiration for.</td>
</tr>
</tbody></table>
<p>Returns:</p>
<ul>
<li><code>0</code> if none of the tags were ever revalidated</li>
<li>A timestamp (in milliseconds) representing the most recent revalidation</li>
<li><code>Infinity</code> to indicate soft tags should be checked in the <code>get</code> method instead</li>
</ul>
<p>If you're not tracking tag revalidation timestamps, return <code>0</code>. Otherwise, find the most recent revalidation timestamp across all the provided tags. Return <code>Infinity</code> if you prefer to handle soft tag checking in the <code>get</code> method.</p>
<pre data-lang="js"><code>const cacheHandler = {
  async getExpiration(tags) {
    // Return 0 if not tracking tag revalidation
    return 0

    // Or return the most recent revalidation timestamp
    // return Math.max(...tags.map(tag =&gt; tagTimestamps.get(tag) || 0));
  },
}</code></pre>
<h3 id="updatetags"><code>updateTags()</code></h3>
<p>Called when tags are revalidated or expired.</p>
<pre data-lang="ts"><code>updateTags(tags: string[], durations?: { expire?: number }): Promise&lt;void&gt;</code></pre>
<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>tags</code></td>
<td><code>string[]</code></td>
<td>Array of tags to update.</td>
</tr>
<tr>
<td><code>durations</code></td>
<td><code>{ expire?: number }</code></td>
<td>Present for profile-based revalidation; carries the profile's <code>expire</code> seconds.</td>
</tr>
</tbody></table>
<p>Your handler should update its internal state to mark these tags as invalidated.</p>
<p>Whether <code>durations</code> is present tells you which kind of invalidation this is:</p>
<ul>
<li><strong>Absent</strong>: invalidate immediately. Entries carrying these tags should not be served again. <code>updateTag()</code> and a single-argument <code>revalidateTag()</code> take this path, and the caller expects its own next read to miss.</li>
<li><strong>Present</strong>: the tags go stale now, but entries carrying them may still be served while they refresh in the background, until <code>durations.expire</code> seconds have passed. <code>revalidateTag(tag, 'max')</code> takes this path.</li>
</ul>
<p>Returns <code>Promise&lt;void&gt;</code>.</p>
<p>Your handler should record when each tag was invalidated. <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers#get"><code>get()</code></a> compares those times against an entry's <code>timestamp</code>, and <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers#getexpiration"><code>getExpiration()</code></a> does the same for <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers#soft-tags">soft tags</a>. Soft tags are not stored in an entry's <code>tags</code>, so deleting the entries that carry a tag does not cover <a href="#/docs/app/api-reference/functions/revalidatePath"><code>revalidatePath()</code></a>.</p>
<pre data-lang="js"><code>const cacheHandler = {
  async updateTags(tags, durations) {
    const now = Date.now()
    for (const tag of tags) {
      const timestamps = tagTimestamps.get(tag) ?? {}
      if (durations) {
        // Serve while refreshing, and expire after \`durations.expire\` seconds
        timestamps.stale = now
        if (durations.expire !== undefined) {
          timestamps.expired = now + durations.expire * 1000
        }
      } else {
        // Expire immediately
        timestamps.expired = now
      }
      tagTimestamps.set(tag, timestamps)
    }
  },
}</code></pre>
<h2 id="soft-tags">Soft Tags</h2>
<p>Soft tags are implicit tags that Next.js automatically generates based on the route path. Every segment in the path gets a layout tag, plus the leaf route itself. For example, the route <code>/blog/hello</code> generates soft tags for <code>/layout</code>, <code>/blog/layout</code>, <code>/blog/hello/layout</code>, and <code>/blog/hello</code>. These tags are prefixed internally with <code>_N_T_</code>.</p>
<p>Soft tags enable <a href="#/docs/app/api-reference/functions/revalidatePath"><code>revalidatePath()</code></a> to work through the same tag-based cache system. When <code>revalidatePath('/blog/hello')</code> is called, it invalidates all cache entries associated with that path's soft tags.</p>
<p>In the cache handler API, soft tags are passed to the <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers#get"><code>get()</code></a> method as the <code>softTags</code> parameter. Your handler should check whether any soft tag has been invalidated (via <code>getExpiration()</code> or direct timestamp comparison) after the cache entry's <code>timestamp</code>.</p>
<p>If an invalidation is more recent than the entry, report the entry as out of date using either option described in <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers#get"><code>get()</code></a>. The built-in handler uses both: it returns <code>undefined</code> for an expired tag, and <code>revalidate: -1</code> for a stale one.</p>
<h2 id="distributed-tag-coordination">Distributed Tag Coordination</h2>
<p>When running multiple Next.js instances, tag invalidation must be coordinated across instances. The default in-memory handler only tracks tags locally, so calling <code>revalidateTag()</code> on one instance does not affect others.</p>
<p>To coordinate tags across instances:</p>
<ol>
<li><strong><code>updateTags()</code></strong> is called when <code>revalidateTag()</code> is invoked. Your handler should write the invalidation timestamp to shared storage.</li>
<li><strong><code>refreshTags()</code></strong> runs once per request, before the first read from this handler. Your handler should read recent invalidation events from shared storage and update its local tag state.</li>
<li><strong><code>getExpiration()</code></strong> returns the most recent revalidation timestamp across all provided tags. The default implementation returns <code>Math.max(...timestamps, 0)</code>.</li>
</ol>
<p>Here's an example using Redis for distributed tag coordination:</p>
<pre data-lang='js title="cache-handlers/distributed-tags.js"'><code>const { createClient } = require('redis')

const client = createClient({ url: process.env.REDIS_URL })
client.connect()

// Local cache of tag timestamps, synced via refreshTags
const localTagTimestamps = new Map()

module.exports = {
  // ... get() and set() methods ...

  async refreshTags() {
    // Sync tag invalidation timestamps from Redis
    // Using a dedicated set to track tag keys avoids scanning the keyspace
    const tagKeys = await client.sMembers('revalidated-tags')
    if (tagKeys.length &gt; 0) {
      const values = await client.mGet(tagKeys.map((k) =&gt; \`tag:\${k}\`))
      for (let i = 0; i &lt; tagKeys.length; i++) {
        localTagTimestamps.set(tagKeys[i], Number(values[i]))
      }
    }
  },

  async getExpiration(tags) {
    const timestamps = tags.map((tag) =&gt; localTagTimestamps.get(tag) || 0)
    return Math.max(...timestamps, 0)
  },

  async updateTags(tags, durations) {
    const now = Date.now()
    const pipeline = client.multi()
    for (const tag of tags) {
      pipeline.set(\`tag:\${tag}\`, String(now))
      pipeline.sAdd('revalidated-tags', tag)
      localTagTimestamps.set(tag, now)
    }
    await pipeline.exec()
  },
}</code></pre>
<p>For a full explanation of the tag architecture (including soft tags and multi-instance considerations), see <a href="#/docs/app/guides/how-revalidation-works">How Revalidation Works</a>.</p>
<h2 id="error-handling">Error Handling</h2>
<p>Cache operations should be implemented defensively:</p>
<ul>
<li><strong><code>set()</code> failure</strong>: the response is still served to the user because <code>set()</code> is called asynchronously after the response stream is already flowing. The cache entry is lost, and the next request triggers a fresh render. Catch your own errors even so: a rejected <code>set()</code> joins the request's pending revalidation work, where it surfaces as a failed background task instead of a render error.</li>
<li><strong><code>get()</code> failure</strong>: your handler should catch internal errors and return <code>undefined</code> (the "cache miss" signal). The framework does not wrap <code>get()</code> in a try/catch, so an unhandled exception from <code>get()</code> will propagate as a render error.</li>
<li><strong>Partial writes</strong>: if a cache entry is partially written and then read, the behavior is undefined. Use atomic writes or a write-then-rename pattern to avoid serving partial entries.</li>
</ul>
<h2 id="examples">Examples</h2>
<p>The examples below show how a handler meets the API contract. They leave out the eviction, error handling, and multi-instance coordination that a production handler must add. The <a href="https://github.com/vercel/next.js/tree/canary/examples/cache-handler-redis"><code>cache-handler-redis</code> example</a> is a fuller Redis implementation of both cache APIs, and its README lists community handlers that cover more cases.</p>
<h3 id="in-memory-handler-for-learning-and-debugging">In-memory handler for learning and debugging</h3>
<p>This handler keeps entries in a <code>Map</code>, which makes it a place to log or inspect what Next.js stores and how tags invalidate it. It runs per process and has no eviction. The <a href="https://github.com/vercel/next.js/blob/canary/packages/next/src/server/lib/cache-handlers/default.ts">built-in handler</a> is also in memory, and adds a size-bounded LRU and error handling.</p>
<pre data-lang='js title="cache-handlers/memory-handler.js"'><code>// Entries hold the serialized bytes, never the stream they arrived on
const cache = new Map()
const pendingSets = new Map()
// Tag invalidation times in milliseconds: { stale, expired }
const tagTimestamps = new Map()

function streamFromBytes(bytes) {
  return new ReadableStream({
    start(controller) {
      controller.enqueue(bytes)
      controller.close()
    },
  })
}

module.exports = {
  async get(cacheKey, softTags) {
    // Wait for any pending set operation to complete
    const pendingPromise = pendingSets.get(cacheKey)
    if (pendingPromise) {
      await pendingPromise
    }

    const entry = cache.get(cacheKey)
    if (!entry) {
      return undefined
    }

    // No age check: Next.js compares \`timestamp\` against \`expire\` itself.
    // Soft tags are checked by Next.js through \`getExpiration()\`.
    // This \`Map\` also has no eviction, which a real handler needs.
    let revalidate = entry.revalidate
    for (const tag of entry.tags) {
      const { stale = 0, expired = 0 } = tagTimestamps.get(tag) ?? {}
      if (expired &gt; entry.timestamp &amp;&amp; expired &lt;= Date.now()) {
        return undefined
      }
      if (stale &gt; entry.timestamp) {
        revalidate = -1
      }
    }

    // Every hit gets its own stream over the stored bytes
    return { ...entry, revalidate, value: streamFromBytes(entry.value) }
  },

  async set(cacheKey, pendingEntry) {
    // Create a promise to track this set operation
    let resolvePending
    const pendingPromise = new Promise((resolve) =&gt; {
      resolvePending = resolve
    })
    pendingSets.set(cacheKey, pendingPromise)

    try {
      // Wait for the entry to be ready
      const entry = await pendingEntry

      // An in-memory store buffers the stream. Storing the stream itself, or
      // a branch of it, keeps the request that produced the entry alive.
      const value = new Uint8Array(
        await new Response(entry.value).arrayBuffer()
      )

      cache.set(cacheKey, { ...entry, value })
    } finally {
      resolvePending()
      pendingSets.delete(cacheKey)
    }
  },

  async refreshTags() {
    // Tag state lives in this process, so there is nothing to sync
  },

  async getExpiration(tags) {
    return Math.max(
      ...tags.map((tag) =&gt; tagTimestamps.get(tag)?.expired ?? 0),
      0
    )
  },

  async updateTags(tags, durations) {
    const now = Date.now()
    for (const tag of tags) {
      const timestamps = tagTimestamps.get(tag) ?? {}
      if (durations) {
        // Serve while refreshing, and expire after \`durations.expire\` seconds
        timestamps.stale = now
        if (durations.expire !== undefined) {
          timestamps.expired = now + durations.expire * 1000
        }
      } else {
        // Expire immediately
        timestamps.expired = now
      }
      tagTimestamps.set(tag, timestamps)
    }
  },
}</code></pre>
<h3 id="external-storage-pattern">External storage pattern</h3>
<p>A handler backed by Redis or a database must serialize each entry. Drain the stream in <code>set()</code>, and rebuild one from the stored bytes in <code>get()</code>:</p>
<pre data-lang='js title="cache-handlers/redis-handler.js"'><code>const { createClient } = require('redis')

const client = createClient({ url: process.env.REDIS_URL })
client.connect()

module.exports = {
  async get(cacheKey, softTags) {
    // Retrieve from Redis
    const stored = await client.get(cacheKey)
    if (!stored) return undefined

    // Deserialize the entry
    const data = JSON.parse(stored)

    // Reconstruct the ReadableStream from stored data
    return {
      value: new ReadableStream({
        start(controller) {
          controller.enqueue(Buffer.from(data.value, 'base64'))
          controller.close()
        },
      }),
      tags: data.tags,
      stale: data.stale,
      timestamp: data.timestamp,
      expire: data.expire,
      revalidate: data.revalidate,
    }
  },

  async set(cacheKey, pendingEntry) {
    const entry = await pendingEntry

    // Read the stream to get the data
    const reader = entry.value.getReader()
    const chunks = []

    try {
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        chunks.push(value)
      }
    } finally {
      reader.releaseLock()
    }

    // Combine chunks and serialize for Redis storage
    const data = Buffer.concat(chunks.map((chunk) =&gt; Buffer.from(chunk)))

    await client.set(
      cacheKey,
      JSON.stringify({
        value: data.toString('base64'),
        tags: entry.tags,
        stale: entry.stale,
        timestamp: entry.timestamp,
        expire: entry.expire,
        revalidate: entry.revalidate,
      }),
      // \`EX\` needs a positive integer.
      // By definition \`expire: Infinity\` ("never expire")
      // maps to no TTL at all, so omit \`EX\` and let Redis persist the key.
      Number.isFinite(entry.expire)
        ? { EX: Math.max(1, Math.ceil(entry.expire)) }
        : {}
    )
  },

  // refreshTags(), getExpiration(), and updateTags() also need shared state.
  // See Distributed Tag Coordination for that half of the handler.
}</code></pre>
<h2 id="platform-support">Platform Support</h2>
<table>
<thead>
<tr>
<th>Deployment Option</th>
<th>Supported</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/getting-started/deploying#nodejs-server">Node.js server</a></td>
<td>Yes</td>
</tr>
<tr>
<td><a href="#/docs/app/getting-started/deploying#docker">Docker container</a></td>
<td>Yes</td>
</tr>
<tr>
<td><a href="#/docs/app/getting-started/deploying#static-export">Static export</a></td>
<td>No</td>
</tr>
<tr>
<td><a href="#/docs/app/getting-started/deploying#adapters">Adapters</a></td>
<td>Platform-specific</td>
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
<td><code>cacheHandlers</code> stabilized and moved from <code>experimental.cacheHandlers</code> to the top-level <code>cacheHandlers</code> option.</td>
</tr>
</tbody></table>
<h2 id="related">Related</h2>
<p>View related API references.</p>
<ul>
<li><a href="#/docs/app/api-reference/directives/use-cache">use cache</a>: Learn how to use the "use cache" directive to cache data in your Next.js application.</li>
<li><a href="#/docs/app/api-reference/directives/use-cache-remote">use cache: remote</a>: Learn how to use the "use cache: remote" directive for persistent, shared caching using remote cache handlers.</li>
<li><a href="#/docs/app/api-reference/directives/use-cache-private">use cache: private</a>: Learn how to use the "use cache: private" directive to cache functions that access runtime request APIs.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/cacheLife">cacheLife</a>: Learn how to set up cacheLife configurations in Next.js.</li>
</ul>
`
})
