registerDocument("/docs/app/guides/self-hosting", {
  ko: `<p>Next.js 앱을 배포할 때, 다른 기능들이 인프라에 따라 처리되는 방법을 구성할 수 있습니다. <a href="#/docs/app/getting-started/deploying">↗ deploying</a></p>
<blockquote>
<p>😀 시계</p>
<p>자체 호스팅 Next.js → YouTube (45 분)에 대해 자세히 알아보세요. <a href="https://www.youtube.com/watch?v=sIVL4JMqRfc">↗ YouTube (45 minutes)</a></p>
</blockquote>
<h2 id="reverse-proxy">역 프록시</h2>
<p>자체 호스팅 할 때, 그것은 인터넷에 직접 팽창하는 것보다 Next.js 서버 앞에 역 프록시 (nginx와 같은)를 사용하는 것이 좋습니다. 역 프록시는 malformed 요청, 느린 연결 공격, 페이로드 크기 제한, 속도 제한, 그리고 기타 보안 문제, 다음에서 이러한 작업을 해제 할 수 있습니다.js 서버. 서버가 요청 유효성 검사보다 오히려 렌더링 할 수 있도록 자원을 dedicate 할 수 있습니다.</p>
<h2 id="image-optimization">이미지 최적화</h2>
<p><code>next/image</code>을 통한 <a href="#/docs/app/api-reference/components/image">이미지 최적화</a>는 <code>next start</code>를 사용하여 배포할 때 0 구성으로 자체 호스팅됩니다. 이미지를 최적화하는 별도의 서비스가 있는 경우 이미지 로더를 구성할 수 있습니다. <a href="#/docs/app/api-reference/components/image#loader">↗ configure an image loader</a></p>
<p>이미지 최적화는 <code>next.config.js</code>의 사용자 정의 이미지 로더를 정의하여 정적 내보내기과 함께 사용할 수 있습니다. 이미지가 빌드 중에 실행 시간에 최적화되어 있다는 점을 참고하십시오. <a href="#/docs/app/guides/static-exports#image-optimization">↗ static export</a></p>
<blockquote>
<p>알아 두기</p>
<ul>
<li>glibc 기반 Linux 시스템에서 Image Optimization은 과도한 메모리 사용을 방지하기 위해 추가 구성을 요구할 수 있습니다. <a href="https://sharp.pixelplumbing.com/install#linux-memory-allocator">↗ additional configuration</a></li>
<li>최적화된 이미지의 캐싱 행동에 대해 자세히 알아보세요. TTL을 구성하는 방법. <a href="#/docs/app/api-reference/components/image#minimumcachettl">↗ caching behavior of optimized images</a></li>
<li>이미지 최적화를 비활성화하고 <code>next/image</code>을 사용하여 다른 혜택을 유지하면 선호합니다. 예를 들어 이미지를 별도로 선택하면 이미지를 선택해야 합니다. <a href="#/docs/app/api-reference/components/image#unoptimized">↗ disable Image Optimization</a></li>
</ul>
</blockquote>
<h2 id="proxy">프록시</h2>
<p><a href="#/docs/app/api-reference/file-conventions/proxy">프록시</a>는 <code>next start</code>을 사용하여 배포할 때 0 구성으로 자체 호스팅됩니다. 수신 요청에 액세스해야하므로 정적 내보내기을 사용할 때 지원되지 않습니다. <a href="#/docs/app/guides/static-exports">↗ static export</a></p>
<p>Node.js API를 필요로 하는 logic(또는 외부 패키지)를 추가하려면 이 로직을 <a href="#/docs/app/getting-started/server-and-client-components">Server Component</a>로 <a href="#/docs/app/api-reference/file-conventions/layout">레이아웃</a>으로 이동할 수 있습니다. 예를 들어, 헤더와 리디렉션을 검사합니다. 헤더, 쿠키, 쿼리 매개 변수를 사용하여 <code>next.config.js</code>을 통해 리디렉션하거나 리디렉션할 수 있습니다. 작동하지 않는 경우, 사용자 정의 서버를 사용할 수 있습니다. <a href="#/docs/app/api-reference/functions/headers">↗ headers</a> <a href="#/docs/app/api-reference/functions/redirect">↗ redirecting</a> <a href="#/docs/app/api-reference/config/next-config-js/redirects#header-cookie-and-query-matching">↗ redirect</a> <a href="#/docs/app/api-reference/config/next-config-js/rewrites#header-cookie-and-query-matching">↗ rewrite</a> <a href="#/docs/pages/guides/custom-server">↗ custom server</a></p>
<h2 id="environment-variables">환경 변수</h2>
<p>Next.js는 시간과 실행 환경 변수를 모두 지원할 수 있습니다.</p>
<p>기본적으로 환경변수는 서버에서만 사용할 수 있습니다. 브라우저에 환경 변수를 노출하려면 <code>NEXT_PUBLIC_</code>로 접두해야 합니다. 그러나 이러한 공공 환경 변수는 <code>next build</code> 중 JavaScript 번들로 줄어들 것입니다.</p>
<p>동적 렌더링 중에 서버에서 안전하게 환경 변수를 읽습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { connection } from 'next/server'

export default async function Component() {
  await connection()
  // cookies, headers, and other Request-time APIs
  // will also opt into dynamic rendering, meaning
  // this env variable is evaluated at runtime
  const value = process.env.MY_VALUE
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import { connection } from 'next/server'

export default async function Component() {
  await connection()
  // cookies, headers, and other Request-time APIs
  // will also opt into dynamic rendering, meaning
  // this env variable is evaluated at runtime
  const value = process.env.MY_VALUE
  // ...
}</code></pre>
<p>이로 인해 여러 환경과 다른 가치를 통해 홍보할 수 있는 단자 도커 이미지를 사용할 수 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>register</code> 함수를 사용하여 서버 시작시 코드를 실행할 수 있습니다. <a href="#/docs/app/guides/instrumentation">↗ register function</a></li>
</ul>
</blockquote>
<h2 id="caching-and-isr">캐싱과 ISR</h2>
<p>Next.js는 응답, 생성 된 정적 페이지, 출력을 구축하고, 이미지, 글꼴 및 스크립트와 같은 다른 정적 자산을 캐시 할 수 있습니다.</p>
<p>Caching and revalidating pages (<a href="#/docs/app/guides/incremental-static-regeneration">Incremental Static Regeneration</a>)는 같은 Next.js 서버 캐시를 사용합니다. 기본적으로, 이 캐시는 각 Next.js 서버 인스턴스의 로컬 파일 시스템 (디스크에)에 저장됩니다.</p>
<p>이 작업은 단일 자체 호스팅 <code>next start</code> 인스턴스를 persistent 로컬 디스크로 자동으로 작동합니다. 여러 인스턴스를 실행하거나 ephemeral compute를 사용한다면, Caching Configuring 을 참조하세요. CDN 또는 역 프록시를 사용한다면, 캐시 헤더 Next.js 세트를 확인하십시오. <a href="#/docs/app/guides/self-hosting#configuring-caching">↗ Caching 구성</a> <a href="#/docs/app/guides/self-hosting#automatic-caching">↗ cache headers Next.js sets</a></p>
<p>또한 CDN과 멀티 인스턴스 캐시 조정 및 사용. <a href="#/docs/app/guides/self-hosting#multi-instance-cache-coordination">↗ Multi-Instance Cache Coordination</a> <a href="#/docs/app/guides/self-hosting#usage-with-cdns">↗ CDN과의 사용법</a></p>
<p>다음을 구성할 수 있습니다.js 캐시 위치 persist 캐시 페이지 및 데이터는 내구성 스토리지에 캐시, 또는 다음의 여러 컨테이너 또는 인스턴스를 통해 캐시를 공유 할 수 있습니다.js 애플리케이션.</p>
<h3 id="automatic-caching">자동 캐싱</h3>
<ul>
<li>Next.js는 <code>public, max-age=31536000, immutable</code>의 <code>Cache-Control</code> 헤더를 진정으로 변할 수 있는 자산으로 설정합니다. 그것은 overridden 일 수 없습니다. 이 immutable 파일은 파일 이름에 SHA-hash를 포함, 그래서 그들은 안전하게 무한하게 캐시 될 수 있습니다. 예를 들어, <a href="#/docs/app/getting-started/images#local-images">Static Image Imports</a>. TTL을 이미지로 구성할 수 있습니다. <a href="#/docs/app/api-reference/components/image#minimumcachettl">↗ configure the TTL</a></li>
<li>침전식 정적 재생 (ISR)는 <code>s-maxage: &lt;revalidate in getStaticProps&gt;, stale-while-revalidate</code>의 <code>Cache-Control</code> 헤더를 설정합니다. 이 재검증 시간은 초에 <code>getStaticProps</code> 기능에서 정의됩니다. <code>revalidate: false</code>를 설정하면 1 년 캐시 기간에 기본적으로됩니다. CDN 레이어에서 이것을 활용하려면 CDN/reverse 프록시는 이러한 지침과 캐시 키 가변성(<a href="#/docs/app/guides/cdn-caching">CDN Caching</a>); 그렇지 않으면 응답은 CDN 캐싱을 우회하거나 클라이언트 측 내비게이션에서 stale/mis matching 변형을 제공 할 수 있습니다. <a href="#/docs/pages/building-your-application/data-fetching/get-static-props">↗ getStaticProps function</a></li>
<li>동적 렌더링 된 페이지는 <code>private, no-cache, no-store, max-age=0, must-revalidate</code>의 <code>Cache-Control</code> 헤더를 설정하여 캐시 된 사용자 별 데이터를 방지합니다. 이 애플리케이션 라우터 및 페이지 라우터에 적용됩니다. 이 또한 다이어그램이 포함되어 있습니다. <a href="#/docs/app/guides/draft-mode">↗ Draft 모드</a></li>
</ul>
<h3 id="static-assets">Static Assets</h3>
<p>다른 도메인 또는 CDN에 정적 자산을 호스트하려면 <code>assetPrefix</code> 구성을 <code>next.config.js</code>로 사용할 수 있습니다. Next.js는 JavaScript 또는 CSS 파일을 검색할 때이 자산을 미리 설정할 것입니다. 다른 도메인에 자산을 분리하면 DNS 및 TLS 해상도에 소요되는 여분의 시간의 단점이 있습니다. <a href="#/docs/app/api-reference/config/next-config-js/assetPrefix">↗ configuration</a></p>
<p><code>assetPrefix</code>에 대해 자세히 알아보기. <a href="#/docs/app/api-reference/config/next-config-js/assetPrefix">↗ Learn more about assetPrefix</a></p>
<h3 id="configuring-caching">Caching 구성</h3>
<p>기본적으로 생성된 캐시 자산은 메모리(기본값에서 50mb) 및 디스크에 저장됩니다. 에 ephemeral compute 플랫폼 (일반 서버가없는 설정), 로컬 디스크는 종종 비 유동적 또는 사용할 수 없습니다, 그래서이 캐시는 효과적으로 부족하고 per-instance. Kubernetes와 같은 컨테이너 관현 플랫폼을 사용하여 Next.js를 호스팅하는 경우, 각 pod는 캐시의 복사본을 가질 것입니다. 캐시가 기본적으로 파드 사이에 공유되지 않기 때문에 시퀀스 데이터를 방지하려면 다음을 구성할 수 있습니다.js 캐시는 캐시 핸들러를 제공하고 캐시 캐싱을 비활성화 할 수 있습니다.</p>
<p>자체 호스팅 할 때 캐시 위치를 구성하려면 <code>next.config.js</code> 파일에서 사용자 정의 핸들러를 설정하십시오.</p>
<pre data-lang='jsx title="next.config.js"'><code>module.exports = {
  cacheHandler: require.resolve('./cache-handler.js'),
  cacheMaxMemorySize: 0, // disable default in-memory caching
}</code></pre>
<p>핸들러 파일은 <code>get</code>, <code>set</code>, <code>revalidateTag</code> 및 <code>resetRequestCache</code>를 구현하는 클래스를 내보내기합니다. 각 방법의 서명에 대해 <a href="#/docs/app/api-reference/config/next-config-js/incrementalCacheHandlerPath">cacheHandler</a>를 참조하고 작업 구현을 위한 Redis <code>cacheHandler</code> 예제를 참조하십시오. <a href="https://github.com/vercel/next.js/tree/canary/examples/cache-handler-redis">↗ Redis cacheHandler example</a></p>
<p>생산 배포를 위해, 핸들러는 반드시:</p>
<ul>
<li>모든 인스턴스가 <a href="https://github.com/vercel/next.js/tree/canary/examples/cache-handler-redis">Redis</a> 또는 AWS S3와 같은 해당 항목을 저장할 수 있습니다. <code>Map</code>과 같은 프로세스 내부 저장소는 캐시의 자체 사본을 다시 제공합니다.</li>
<li>저장의 크기를 경계하십시오. TTL 또는 크기 근거한 eviction를 사용하여 더 이상 요구되지 않는 경로 및 <code>fetch</code> 열쇠를 위한 입장을 제거하십시오.</li>
<li>인증된 항목 어떤 상점 밖에서이 필요합니다. <code>Buffer</code> (예를 들어 <code>rscData</code>) 및 <code>Map</code> (예를 들어 <code>segmentData</code>) 값은 <code>JSON.stringify</code>/<code>JSON.parse</code>가 일련되고 복원 할 수 없습니다. 클라이언트 측 항법 또는 prefetch (RSC) 요구에 <code>segmentData.get is not a function</code> 또는 <code>failed to pipe response</code> 같이 오류에 있는 이 serialization 결과를 취급하지 마십시오.</li>
<li>태그로 항목 색인. <code>APP_PAGE</code>, <code>APP_ROUTE</code> 및 <code>PAGES</code> 항목은 <code>x-next-cache-tags</code> 응답 헤더 (<code>data.headers</code>)에서 태그를 수행하며 <code>ctx.tags</code>는 <code>fetch</code> 항목에 대한 태그를 운반합니다. 공유 저장소의 인덱스를 유지하므로, <code>revalidateTag</code>은 모든 인스턴스에 항목을 유효하게합니다.</li>
<li>timeouts와 같은 저장 오류를 처리하고 연결을 떨어뜨립니다.</li>
</ul>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>revalidatePath</code>은 캐시 태그의 상단에 편익 레이어입니다. <code>revalidatePath</code> 호출은 제공된 페이지에 대한 특별한 기본 태그와 <code>revalidateTag</code> 기능을 호출합니다.</li>
<li><code>'use cache'</code> 지시어를 위한 백엔드를 구성하는 경우, <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers">cacheHandlers</a>를 사용한다.</li>
<li>생산 중심 지역 사회 Redis 핸들러 (GET 타임 아웃, 인 메모리 석탄, 멀티 인스 타 태그 조정)는 Redis 예제 README에 나열되어 <a href="https://github.com/trieb-work/nextjs-turbo-redis-cache">@trieb.work/nextjs-turbo-redis-cache</a> 및 <a href="https://github.com/mrjasonroy/cache-components-cache-handler">@mrjasonroy/cache-components-cache-handler</a>를 포함한. <a href="https://github.com/vercel/next.js/blob/canary/examples/cache-handler-redis/README.md#production-community-handlers">↗ Redis example README</a></li>
</ul>
</blockquote>
<h2 id="build-cache">캐시를 구축</h2>
<p>Next.js는 <code>next build</code>의 ID를 생성하여 애플리케이션의 버전이 제공되고 있는지 확인합니다. 동일한 빌드는 사용되어야하며 여러 컨테이너를 부팅해야 합니다.</p>
<p>각 단계의 환경을 재구성하면 컨테이너를 사용하는 일관된 빌드 ID를 생성해야 합니다. <code>next.config.js</code>의 <code>generateBuildId</code> 명령을 사용하십시오.</p>
<pre data-lang='jsx title="next.config.js"'><code>module.exports = {
  generateBuildId: async () =&gt; {
    // This could be anything, using the latest git hash
    return process.env.GIT_HASH
  },
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><a href="#/docs/app/api-reference/config/next-config-js/deploymentId">deploymentId</a>이 설정되면, Next.js는 <code>generateBuildId</code>을 명시적으로 구성하지 않는 한 일정한 빌드 ID를 사용합니다. <a href="#/docs/app/guides/self-hosting#version-skew">버전 스쿠우</a>는 대신 배포 ID에서 감지됩니다.</p>
</blockquote>
<h2 id="multi-server-deployments">Multi-Server Deployments</h2>
<p>여러 서버 인스턴스(예를 들어, load balancer 뒤에 컨테이너)를 실행할 때, 일관된 동작을 보장하기 위해 추가적인 고려사항이 있습니다.</p>
<h3 id="server-functions-encryption-key">Server Functions 암호화 키</h3>
<p>Next.js는 클라이언트에게 보내기 전에 <a href="#/docs/app/getting-started/mutating-data">Server Function</a> closure 변수를 암호화합니다. 기본적으로 고유의 암호화 키는 각 빌드에 생성됩니다.</p>
<p>여러 서버 인스턴스를 실행할 때, 모든 인스턴스는 동일한 암호화 키를 사용해야 합니다. 그렇지 않으면, 서버 함수는 다른 이름으로 암호화할 수 없으며, " Server Action" 오류를 찾을 수 없습니다.</p>
<p><code>NEXT_SERVER_ACTIONS_ENCRYPTION_KEY</code> 환경 변수를 사용하여 일관된 암호화 키를 설정합니다. 키는 유효한 AES 키 길이 (16, 24 또는 32 바이트)로 base64 인코딩 된 값이어야합니다. Next.js는 32 바이트 키를 기본적으로 생성합니다.</p>
<pre data-lang="bash"><code>NEXT_SERVER_ACTIONS_ENCRYPTION_KEY=your-generated-key next build</code></pre>
<p>키는 빌드 출력에 내장되어 있으며 런타임에서 자동으로 사용됩니다. Data Security Guide에서 자세히 알아보세요. <a href="#/docs/app/guides/data-security#overwriting-encryption-keys-advanced">↗ Data Security guide</a></p>
<h3 id="deployment-identifier">Deployment 식별자</h3>
<p><a href="#/docs/app/api-reference/config/next-config-js/deploymentId">deploymentId</a>을 구성하여 롤링 배포 중에 버전 스쿠우 보호를 가능하게 합니다. 이는 클라이언트가 항상 일관된 배포판에서 자산을받습니다.</p>
<h3 id="shared-cache">공유 캐시</h3>
<p>기본적으로 Next.js는 인스턴스를 통해 공유되지 않는 in-memory 캐시를 사용합니다. 일관된 캐싱 동작을 위해 <a href="#/docs/app/api-reference/directives/use-cache-remote">'use cache: remote'</a>을 외부 저장소에 저장하는 사용자 정의 캐시 핸들러로 사용하십시오. <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers">↗ custom cache handler</a></p>
<h2 id="version-skew">버전 Skew</h2>
<p>여러 인스턴스를 통해 자체 호스팅하거나 롤링 배포를 할 때, 버전 스쿠우가 발생할 수 있습니다. <a href="#/docs/app/glossary#version-skew">↗ version skew</a></p>
<ul>
<li>자산을 미스: 클라이언트 요청 JavaScript 또는 CSS 파일 서버에서 더 이상 존재하지 않는</li>
<li>Server Function mismatches: 서버가 더 이상 인식하지 못하는 이전 빌드에서 ID를 사용하여 Server Function을 호출합니다.</li>
<li>Navigation failures: 이전 배포에서 Prefetched 페이지 데이터는 새로운 서버와 호환이 됩니다.</li>
</ul>
<p>Next.js는 <a href="#/docs/app/api-reference/config/next-config-js/deploymentId">deploymentId</a>을 사용하여 버전 스쿠우를 감지하고 처리합니다. 배포 ID가 구성될 때:</p>
<ul>
<li>정체되는 자산은 <code>?dpl=&lt;deploymentId&gt;</code> 쿼리 매개 변수를 포함합니다.</li>
<li>클라이언트 측 항법 요구는 <code>x-deployment-id</code> 우두머리를 포함합니다</li>
<li>서버는 클라이언트의 배포 ID를 자체로 비교합니다.</li>
</ul>
<p>mismatch가 감지되면, Next.js는 클라이언트 측 내비게이션 대신 하드 네비게이션(full page reload)을 트리거합니다. 이는 일관된 배포판에서 클라이언트 fetches 자산을 보장합니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  deploymentId: process.env.DEPLOYMENT_VERSION,
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>애플리케이션이 재로드되면 페이지 탐색 사이에 지속되도록 설계되지 않은 경우 응용 국가의 손실이있을 수 있습니다. URL 상태 또는 로컬 저장소는 지속되지만 <code>useState</code> 같은 컴포넌트 상태는 손실 될 것입니다.</p>
</blockquote>
<h3 id="immutable-assets">Immutable Assets</h3>
<p>immutable 정적 자산을 사용 할 때, 버전 스쿠우를 방지하는 것은 훨씬 더 쉽게된다 : <a href="#/docs/app/api-reference/config/next-config-js/supportsImmutableAssets">↗ immutable static assets</a></p>
<p>자산은 배포를 통해 공유 할 수 있으므로 기존 정적 파일 폴더 (또는 CDN 버킷)에 추가하려면 버전 스쿠우가 없습니다 (역방향 프록시 / do 녹색 블루 배포에서 배포 ids를 추적하지 않고).</p>
<h2 id="streaming-and-suspense">스트리밍 및 스스펜스</h2>
<p>Next.js App Router는 자체 호스팅할 때 스트리밍 응답을 지원합니다. nginx 또는 유사한 프록시를 사용하는 경우 스트리밍을 활성화하기 위해 버퍼링을 비활성화해야 합니다. <a href="#/docs/app/api-reference/file-conventions/loading">↗ streaming responses</a></p>
<p>예를 들어, <code>X-Accel-Buffering</code>을 <code>no</code>로 설정하여 nginx에서 버퍼를 비활성화 할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  async headers() {
    return [
      {
        source: '/:path*{/}?',
        headers: [
          {
            key: 'X-Accel-Buffering',
            value: 'no',
          },
        ],
      },
    ]
  },
}</code></pre>
<p>nginx를 넘어 전체 인프라가 스트리밍을 지원합니다.</p>
<ul>
<li>로드밸런서는 chunked transfer 인코딩 또는 HTTP/2 스트리밍을 지원해야 합니다. 일부 클라우드 로드밸런서(예를 들어, AWS ALB with Lambda Integration)는 기본적으로 응답을 버퍼할 수 있습니다.</li>
<li>load balancer와 Next.js 사이 반전 프록시는 버퍼링 없이 chunked 응답을 통과해야 합니다.</li>
<li><a href="#/docs/app/guides/ppr-platform-guide">Partial Prerendering</a>을 사용한다면 스트리밍 지원이 필요합니다. 이 없이 정적 쉘과 동적 컨텐츠는 전체 렌더링 완료 후 함께 전달되며 PPR의 시간 우선 바이트 이점을 제거합니다.</li>
</ul>
<h2 id="multi-instance-cache-coordination">Multi-Instance Cache Coordination</h2>
<p>위의 멀티 서버 구성 외에도 (암호 키, 배포 ID, 공유 캐시), 여러 인스턴스와 앱 라우터 배포가 캐시 태그 조정이 필요합니다. <a href="#/docs/app/guides/self-hosting#multi-server-deployments">↗ multi-server configuration</a></p>
<p>기본적으로 <a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag()</a>을 호출하면 그 인스턴스에서 캐시를 유효하게합니다. 다른 인스턴스는 독립적으로 유효성을 발견 할 때까지 stale 콘텐츠를 계속 제공 할 수 있습니다.</p>
<p>인스턴스를 가로지르는 태그를 좌표하기 위해 사용자 정의 캐시 핸들러에서 <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers#refreshtags">refreshTags()</a> 메소드를 구현합니다. 이 방법은 각 요청 전에 호출되며 공유 저장소 (Redis와 같은)에서 태그 상태를 동기화해야 합니다. 그래서 모든 인스턴스는 잘못된 것으로 학습합니다. <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers">↗ custom cache handler</a></p>
<p>태그 아키텍처의 상세한 설명에 대해서는 Revalidation Works를 참조하십시오. <a href="#/docs/app/guides/how-revalidation-works">↗ How Revalidation Works</a></p>
<h2 id="cache-components">캐시 컴포넌트</h2>
<p>Cache 컴포넌트는 Next.js와 기본적으로 작동하며 CDN 전용 기능이 아닙니다. 이에는 Docker 컨테이너와 함께 사용할 때 Node.js 서버(<code>next start</code>)로 배포가 포함되어 있습니다. <a href="#/docs/app/getting-started/caching">↗ 캐시 컴포넌트</a></p>
<h2 id="usage-with-cdns">CDN과의 사용법</h2>
<p>다음의 앞에 CDN을 사용할 때, 페이지는 동적 API가 액세스 할 때 <code>Cache-Control: private</code> 응답 헤더를 포함합니다. HTML 페이지가 비 캐시가 아닌 것처럼 표시된다는 것을 보장합니다. 페이지가 완전히 정적으로 미리 렌더링되면, <code>Cache-Control: public</code>가 CDN에 캐시 될 수 있도록 페이지가 포함됩니다.</p>
<p>정적 및 동적 컴포넌트 모두의 혼합이 필요하지 않으면 전체 경로 정적을 만들 수 있으며 CDN에서 출력 HTML을 캐시 할 수 있습니다. 이 자동 정적 최적화는 동적 API가 사용되지 않은 경우 <code>next build</code>을 실행할 때 기본 동작입니다.</p>
<p>CDN 캐싱 행동, 우아한 분해 및 캐시 차이에 대한 자세한 지침은 CDN 캐싱을 참조하십시오. 다른 플랫폼에서 Partial Prerendering 지원을 위해 PPR 플랫폼 가이드와 <a href="#/docs/app/api-reference/config/next-config-js/adapterPath">Deployment Adapter API</a>를 참조하십시오. <a href="#/docs/app/guides/cdn-caching">↗ CDN Caching</a> <a href="#/docs/app/guides/ppr-platform-guide">↗ PPR Platform Guide</a></p>
<h2 id="after"><code>after</code></h2>
<p><a href="#/docs/app/api-reference/functions/after">after</a>은 <code>next start</code>를 자체 호스팅할 때 완전히 지원됩니다.</p>
<p>서버 중지시 <code>SIGINT</code> 또는 <code>SIGTERM</code> 신호를 전송하여 우아한 폐쇄를 보장합니다. Next.js 서버가 종료하기 전에 <code>after()</code> 콜백을 종료하고 실행합니다. 플랫폼은 구성 가능한 배수 기간 (10-30 초 권장)을 허용해야하며 모든 배경 작업을 완료합니다.</p>
<p>배수 기간이 잃을 때 여전히 실행되는 콜백. 완료해야 작업에 대 한, 배경 작업을 참조. <a href="#/docs/app/guides/background-jobs">↗ Background Jobs</a></p>
`,
  en: `<p>When <a href="#/docs/app/getting-started/deploying">deploying</a> your Next.js app, you may want to configure how different features are handled based on your infrastructure.</p>
<blockquote>
<p><strong>🎥 Watch:</strong></p>
<p>Learn more about self-hosting Next.js → <a href="https://www.youtube.com/watch?v=sIVL4JMqRfc">YouTube (45 minutes)</a>.</p>
</blockquote>
<h2 id="reverse-proxy">Reverse Proxy</h2>
<p>When self-hosting, it's recommended to use a reverse proxy (like nginx) in front of your Next.js server rather than exposing it directly to the internet. A reverse proxy can handle malformed requests, slow connection attacks, payload size limits, rate limiting, and other security concerns, offloading these tasks from the Next.js server. This allows the server to dedicate its resources to rendering rather than request validation.</p>
<h2 id="image-optimization">Image Optimization</h2>
<p><a href="#/docs/app/api-reference/components/image">Image Optimization</a> through <code>next/image</code> works self-hosted with zero configuration when deploying using <code>next start</code>. If you would prefer to have a separate service to optimize images, you can <a href="#/docs/app/api-reference/components/image#loader">configure an image loader</a>.</p>
<p>Image Optimization can be used with a <a href="#/docs/app/guides/static-exports#image-optimization">static export</a> by defining a custom image loader in <code>next.config.js</code>. Note that images are optimized at runtime, not during the build.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>On glibc-based Linux systems, Image Optimization may require <a href="https://sharp.pixelplumbing.com/install#linux-memory-allocator">additional configuration</a> to prevent excessive memory usage.</li>
<li>Learn more about the <a href="#/docs/app/api-reference/components/image#minimumcachettl">caching behavior of optimized images</a> and how to configure the TTL.</li>
<li>You can also <a href="#/docs/app/api-reference/components/image#unoptimized">disable Image Optimization</a> and still retain other benefits of using <code>next/image</code> if you prefer. For example, if you are optimizing images yourself separately.</li>
</ul>
</blockquote>
<h2 id="proxy">Proxy</h2>
<p><a href="#/docs/app/api-reference/file-conventions/proxy">Proxy</a> works self-hosted with zero configuration when deploying using <code>next start</code>. Since it requires access to the incoming request, it is not supported when using a <a href="#/docs/app/guides/static-exports">static export</a>.</p>
<p>If you are looking to add logic (or use an external package) that requires all Node.js APIs, you might be able to move this logic to a <a href="#/docs/app/api-reference/file-conventions/layout">layout</a> as a <a href="#/docs/app/getting-started/server-and-client-components">Server Component</a>. For example, checking <a href="#/docs/app/api-reference/functions/headers">headers</a> and <a href="#/docs/app/api-reference/functions/redirect">redirecting</a>. You can also use headers, cookies, or query parameters to <a href="#/docs/app/api-reference/config/next-config-js/redirects#header-cookie-and-query-matching">redirect</a> or <a href="#/docs/app/api-reference/config/next-config-js/rewrites#header-cookie-and-query-matching">rewrite</a> through <code>next.config.js</code>. If that does not work, you can also use a <a href="#/docs/pages/guides/custom-server">custom server</a>.</p>
<h2 id="environment-variables">Environment Variables</h2>
<p>Next.js can support both build time and runtime environment variables.</p>
<p><strong>By default, environment variables are only available on the server</strong>. To expose an environment variable to the browser, it must be prefixed with <code>NEXT_PUBLIC_</code>. However, these public environment variables will be inlined into the JavaScript bundle during <code>next build</code>.</p>
<p>You safely read environment variables on the server during dynamic rendering.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { connection } from 'next/server'

export default async function Component() {
  await connection()
  // cookies, headers, and other Request-time APIs
  // will also opt into dynamic rendering, meaning
  // this env variable is evaluated at runtime
  const value = process.env.MY_VALUE
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import { connection } from 'next/server'

export default async function Component() {
  await connection()
  // cookies, headers, and other Request-time APIs
  // will also opt into dynamic rendering, meaning
  // this env variable is evaluated at runtime
  const value = process.env.MY_VALUE
  // ...
}</code></pre>
<p>This allows you to use a singular Docker image that can be promoted through multiple environments with different values.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>You can run code on server startup using the <a href="#/docs/app/guides/instrumentation"><code>register</code> function</a>.</li>
</ul>
</blockquote>
<h2 id="caching-and-isr">Caching and ISR</h2>
<p>Next.js can cache responses, generated static pages, build outputs, and other static assets like images, fonts, and scripts.</p>
<p>Caching and revalidating pages (with <a href="#/docs/app/guides/incremental-static-regeneration">Incremental Static Regeneration</a>) use the <strong>same Next.js server cache</strong>. By default, this cache is stored on the local filesystem (on disk) of each Next.js server instance.</p>
<p>This works automatically for a single self-hosted <code>next start</code> instance with persistent local disk. If you run multiple instances or use ephemeral compute, see <a href="#/docs/app/guides/self-hosting#configuring-caching">Configuring Caching</a>. If you use a CDN or reverse proxy, check the <a href="#/docs/app/guides/self-hosting#automatic-caching">cache headers Next.js sets</a>.</p>
<p>See also <a href="#/docs/app/guides/self-hosting#multi-instance-cache-coordination">Multi-Instance Cache Coordination</a> and <a href="#/docs/app/guides/self-hosting#usage-with-cdns">Usage with CDNs</a>.</p>
<p>You can configure the Next.js cache location if you want to persist cached pages and data to durable storage, or share the cache across multiple containers or instances of your Next.js application.</p>
<h3 id="automatic-caching">Automatic Caching</h3>
<ul>
<li>Next.js sets the <code>Cache-Control</code> header of <code>public, max-age=31536000, immutable</code> to truly immutable assets. It cannot be overridden. These immutable files contain a SHA-hash in the file name, so they can be safely cached indefinitely. For example, <a href="#/docs/app/getting-started/images#local-images">Static Image Imports</a>. You can <a href="#/docs/app/api-reference/components/image#minimumcachettl">configure the TTL</a> for images.</li>
<li>Incremental Static Regeneration (ISR) sets the <code>Cache-Control</code> header of <code>s-maxage: &lt;revalidate in getStaticProps&gt;, stale-while-revalidate</code>. This revalidation time is defined in your <a href="#/docs/pages/building-your-application/data-fetching/get-static-props"><code>getStaticProps</code> function</a> in seconds. If you set <code>revalidate: false</code>, it will default to a one-year cache duration. To leverage this at the CDN layer, your CDN/reverse proxy must respect these directives and cache-key variability (<a href="#/docs/app/guides/cdn-caching">CDN Caching</a>); otherwise, responses may bypass CDN caching or serve stale/mismatched variants during client-side navigation.</li>
<li>Dynamically rendered pages set a <code>Cache-Control</code> header of <code>private, no-cache, no-store, max-age=0, must-revalidate</code> to prevent user-specific data from being cached. This applies to both the App Router and Pages Router. This also includes <a href="#/docs/app/guides/draft-mode">Draft Mode</a>.</li>
</ul>
<h3 id="static-assets">Static Assets</h3>
<p>If you want to host static assets on a different domain or CDN, you can use the <code>assetPrefix</code> <a href="#/docs/app/api-reference/config/next-config-js/assetPrefix">configuration</a> in <code>next.config.js</code>. Next.js will use this asset prefix when retrieving JavaScript or CSS files. Separating your assets to a different domain does come with the downside of extra time spent on DNS and TLS resolution.</p>
<p><a href="#/docs/app/api-reference/config/next-config-js/assetPrefix">Learn more about <code>assetPrefix</code></a>.</p>
<h3 id="configuring-caching">Configuring Caching</h3>
<p>By default, generated cache assets will be stored in memory (defaults to 50mb) and on disk. On ephemeral compute platforms (common serverless setups), local disk is often non-persistent or unavailable, so this cache is effectively short-lived and per-instance. If you are hosting Next.js using a container orchestration platform like Kubernetes, each pod will have a copy of the cache. To prevent stale data from being shown since the cache is not shared between pods by default, you can configure the Next.js cache to provide a cache handler and disable in-memory caching.</p>
<p>To configure the cache location when self-hosting, set a custom handler in your <code>next.config.js</code> file:</p>
<pre data-lang='jsx title="next.config.js"'><code>module.exports = {
  cacheHandler: require.resolve('./cache-handler.js'),
  cacheMaxMemorySize: 0, // disable default in-memory caching
}</code></pre>
<p>The handler file exports a class that implements <code>get</code>, <code>set</code>, <code>revalidateTag</code>, and <code>resetRequestCache</code>. See <a href="#/docs/app/api-reference/config/next-config-js/incrementalCacheHandlerPath"><code>cacheHandler</code></a> for each method's signature, and the <a href="https://github.com/vercel/next.js/tree/canary/examples/cache-handler-redis">Redis <code>cacheHandler</code> example</a> for a working implementation.</p>
<p>For production deployments, the handler must:</p>
<ul>
<li><strong>Store entries where every instance can reach them</strong>, like <a href="https://github.com/vercel/next.js/tree/canary/examples/cache-handler-redis">Redis</a> or AWS S3. A store inside the process, such as a <code>Map</code>, gives each pod its own copy of the cache again.</li>
<li><strong>Bound the store's size.</strong> Use a TTL or size-based eviction to remove entries for paths and <code>fetch</code> keys that are no longer requested.</li>
<li><strong>Serialize entries.</strong> Any store outside the process needs this. An entry can contain <code>Buffer</code> (for example <code>rscData</code>) and <code>Map</code> (for example <code>segmentData</code>) values that <code>JSON.stringify</code>/<code>JSON.parse</code> can't serialize and restore on their own. Not handling this serialization results in errors like <code>segmentData.get is not a function</code> or <code>failed to pipe response</code> on client-side navigation or prefetch (RSC) requests.</li>
<li><strong>Index entries by tag.</strong> <code>APP_PAGE</code>, <code>APP_ROUTE</code>, and <code>PAGES</code> entries carry their tags in the <code>x-next-cache-tags</code> response header (<code>data.headers</code>), while <code>ctx.tags</code> carries tags for <code>fetch</code> entries. Keep the index in the shared store, so a <code>revalidateTag</code> call on one instance invalidates the entry on every instance.</li>
<li><strong>Handle storage errors</strong>, such as timeouts and dropped connections.</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li><code>revalidatePath</code> is a convenience layer on top of cache tags. Calling <code>revalidatePath</code> will call the <code>revalidateTag</code> function with a special default tag for the provided page.</li>
<li>If you are configuring backends for <code>'use cache'</code> directives, use <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers"><code>cacheHandlers</code></a>.</li>
<li>Production-oriented community Redis handlers (GET timeouts, in-memory coalescing, multi-instance tag coordination) are listed in the <a href="https://github.com/vercel/next.js/blob/canary/examples/cache-handler-redis/README.md#production-community-handlers">Redis example README</a>, including <a href="https://github.com/trieb-work/nextjs-turbo-redis-cache"><code>@trieb.work/nextjs-turbo-redis-cache</code></a> and <a href="https://github.com/mrjasonroy/cache-components-cache-handler"><code>@mrjasonroy/cache-components-cache-handler</code></a>.</li>
</ul>
</blockquote>
<h2 id="build-cache">Build Cache</h2>
<p>Next.js generates an ID during <code>next build</code> to identify which version of your application is being served. The same build should be used and boot up multiple containers.</p>
<p>If you are rebuilding for each stage of your environment, you will need to generate a consistent build ID to use between containers. Use the <code>generateBuildId</code> command in <code>next.config.js</code>:</p>
<pre data-lang='jsx title="next.config.js"'><code>module.exports = {
  generateBuildId: async () =&gt; {
    // This could be anything, using the latest git hash
    return process.env.GIT_HASH
  },
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>When <a href="#/docs/app/api-reference/config/next-config-js/deploymentId"><code>deploymentId</code></a> is set, Next.js uses a constant build ID unless you explicitly configure <code>generateBuildId</code>. <a href="#/docs/app/guides/self-hosting#version-skew">Version skew</a> is detected from the deployment ID instead.</p>
</blockquote>
<h2 id="multi-server-deployments">Multi-Server Deployments</h2>
<p>When running Next.js across multiple server instances (for example, containers behind a load balancer), there are additional considerations to ensure consistent behavior.</p>
<h3 id="server-functions-encryption-key">Server Functions encryption key</h3>
<p>Next.js encrypts <a href="#/docs/app/getting-started/mutating-data">Server Function</a> closure variables before sending them to the client. By default, a unique encryption key is generated for each build.</p>
<p>When running multiple server instances, all instances must use the same encryption key. Otherwise, a Server Function encrypted by one instance cannot be decrypted by another, causing "Failed to find Server Action" errors.</p>
<p>Set a consistent encryption key using the <code>NEXT_SERVER_ACTIONS_ENCRYPTION_KEY</code> environment variable. The key must be a base64-encoded value with a valid AES key length (16, 24, or 32 bytes). Next.js generates 32-byte keys by default.</p>
<pre data-lang="bash"><code>NEXT_SERVER_ACTIONS_ENCRYPTION_KEY=your-generated-key next build</code></pre>
<p>The key is embedded in the build output and used automatically at runtime. Learn more in the <a href="#/docs/app/guides/data-security#overwriting-encryption-keys-advanced">Data Security guide</a>.</p>
<h3 id="deployment-identifier">Deployment identifier</h3>
<p>Configure a <a href="#/docs/app/api-reference/config/next-config-js/deploymentId"><code>deploymentId</code></a> to enable version skew protection during rolling deployments. This ensures clients always receive assets from a consistent deployment version.</p>
<h3 id="shared-cache">Shared cache</h3>
<p>By default, Next.js uses an in-memory cache that is not shared across instances. For consistent caching behavior, use <a href="#/docs/app/api-reference/directives/use-cache-remote"><code>'use cache: remote'</code></a> with a <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers">custom cache handler</a> that stores data in external storage.</p>
<h2 id="version-skew">Version Skew</h2>
<p>When self-hosting across multiple instances or doing rolling deployments, <a href="#/docs/app/glossary#version-skew">version skew</a> can cause:</p>
<ul>
<li><strong>Missing assets</strong>: The client requests JavaScript or CSS files that no longer exist on the server</li>
<li><strong>Server Function mismatches</strong>: The client invokes a Server Function using an ID from a previous build that the server no longer recognizes</li>
<li><strong>Navigation failures</strong>: Prefetched page data from an old deployment is incompatible with the new server</li>
</ul>
<p>Next.js uses the <a href="#/docs/app/api-reference/config/next-config-js/deploymentId"><code>deploymentId</code></a> to detect and handle version skew. When a deployment ID is configured:</p>
<ul>
<li>Static assets include a <code>?dpl=&lt;deploymentId&gt;</code> query parameter</li>
<li>Client-side navigation requests include an <code>x-deployment-id</code> header</li>
<li>The server compares the client's deployment ID with its own</li>
</ul>
<p>If a mismatch is detected, Next.js triggers a hard navigation (full page reload) instead of a client-side navigation. This ensures the client fetches assets from a consistent deployment version.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  deploymentId: process.env.DEPLOYMENT_VERSION,
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>When the application is reloaded, there may be a loss of application state if it's not designed to persist between page navigations. URL state or local storage would persist, but component state like <code>useState</code> would be lost.</p>
</blockquote>
<h3 id="immutable-assets">Immutable Assets</h3>
<p>When using <a href="#/docs/app/api-reference/config/next-config-js/supportsImmutableAssets">immutable static assets</a>, preventing version skew becomes much easier:</p>
<p>Assets can be shared across deployments, so if you just keep adding them to your existing static file folder (or CDN bucket), there will be no version skew (without having to track deployment ids in the reverse proxy/do green-blue deployments).</p>
<h2 id="streaming-and-suspense">Streaming and Suspense</h2>
<p>The Next.js App Router supports <a href="#/docs/app/api-reference/file-conventions/loading">streaming responses</a> when self-hosting. If you are using nginx or a similar proxy, you will need to configure it to disable buffering to enable streaming.</p>
<p>For example, you can disable buffering in nginx by setting <code>X-Accel-Buffering</code> to <code>no</code>:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  async headers() {
    return [
      {
        source: '/:path*{/}?',
        headers: [
          {
            key: 'X-Accel-Buffering',
            value: 'no',
          },
        ],
      },
    ]
  },
}</code></pre>
<p>Beyond nginx, ensure that your entire infrastructure supports streaming end-to-end:</p>
<ul>
<li><strong>Load balancers</strong> must support chunked transfer encoding or HTTP/2 streaming. Some cloud load balancers (for example, AWS ALB with Lambda integration) may buffer responses by default.</li>
<li><strong>Reverse proxies</strong> between the load balancer and Next.js must also pass through chunked responses without buffering.</li>
<li>If using <a href="#/docs/app/guides/ppr-platform-guide">Partial Prerendering</a>, streaming support is required. Without it, the static shell and dynamic content are delivered together after the full render completes, eliminating PPR's time-to-first-byte advantage.</li>
</ul>
<h2 id="multi-instance-cache-coordination">Multi-Instance Cache Coordination</h2>
<p>In addition to the <a href="#/docs/app/guides/self-hosting#multi-server-deployments">multi-server configuration</a> above (encryption key, deployment ID, shared cache), App Router deployments with multiple instances need cache tag coordination.</p>
<p>By default, calling <a href="#/docs/app/api-reference/functions/revalidateTag"><code>revalidateTag()</code></a> on one instance only invalidates the cache on that instance. Other instances continue serving stale content until they independently discover the invalidation.</p>
<p>To coordinate tag invalidation across instances, implement the <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers#refreshtags"><code>refreshTags()</code></a> method in your <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers">custom cache handler</a>. This method is called before each request and should sync tag state from shared storage (like Redis) so all instances learn about invalidations promptly.</p>
<p>For a detailed explanation of the tag architecture, see <a href="#/docs/app/guides/how-revalidation-works">How Revalidation Works</a>.</p>
<h2 id="cache-components">Cache Components</h2>
<p><a href="#/docs/app/getting-started/caching">Cache Components</a> works by default with Next.js and is not a CDN-only feature. This includes deployment as a Node.js server (through <code>next start</code>) and when used with a Docker container.</p>
<h2 id="usage-with-cdns">Usage with CDNs</h2>
<p>When using a CDN in front of your Next.js application, the page will include <code>Cache-Control: private</code> response header when dynamic APIs are accessed. This ensures that the resulting HTML page is marked as non-cacheable. If the page is fully prerendered to static, it will include <code>Cache-Control: public</code> to allow the page to be cached on the CDN.</p>
<p>If you don't need a mix of both static and dynamic components, you can make your entire route static and cache the output HTML on a CDN. This Automatic Static Optimization is the default behavior when running <code>next build</code> if dynamic APIs are not used.</p>
<p>For detailed guidance on CDN caching behavior, graceful degradation, and cache variability, see <a href="#/docs/app/guides/cdn-caching">CDN Caching</a>. For Partial Prerendering support on different platforms, see the <a href="#/docs/app/guides/ppr-platform-guide">PPR Platform Guide</a> and the <a href="#/docs/app/api-reference/config/next-config-js/adapterPath">Deployment Adapter API</a>.</p>
<h2 id="after"><code>after</code></h2>
<p><a href="#/docs/app/api-reference/functions/after"><code>after</code></a> is fully supported when self-hosting with <code>next start</code>.</p>
<p>When stopping the server, ensure a graceful shutdown by sending <code>SIGINT</code> or <code>SIGTERM</code> signals and waiting. The Next.js server will finish in-flight requests and execute any pending <code>after()</code> callbacks before exiting. Platforms should allow a configurable drain period (10-30 seconds is recommended) to ensure all background work completes.</p>
<p>Callbacks that are still running when the drain period ends are lost. For work that must complete, see <a href="#/docs/app/guides/background-jobs">Background Jobs</a>.</p>
`
})
