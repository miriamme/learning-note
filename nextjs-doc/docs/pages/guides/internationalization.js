registerDocument("/docs/pages/guides/internationalization", {
  ko: `<p>예제</p>
<ul>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/i18n-routing-pages">i18n 라우팅</a></li>
</ul>
<p>Next.js는 <code>v10.0.0</code> 이후 국제화 된 (<a href="https://en.wikipedia.org/wiki/Internationalization_and_localization#Naming">i18n</a>) 라우팅에 대한 내장 지원이 있습니다. 로컬, 기본 로컬 및 도메인 별 로컬 및 Next.js의 목록을 자동으로 라우팅을 처리 할 수 있습니다.</p>
<p>i18n 라우팅 지원은 현재 <a href="https://formatjs.io/docs/getting-started/installation">react-intl</a>, <a href="https://react.i18next.com/">react-i18next</a>, <a href="https://github.com/i18next/next-i18next">next-i18next</a>, <a href="https://lingui.dev/">lingui</a>, <a href="https://github.com/lukeed/rosetta">rosetta</a>, <a href="https://github.com/amannn/next-intl">next-intl</a>, <a href="https://github.com/aralroca/next-translate">next-translate</a>, <a href="https://github.com/Avansai/next-multilingual">next-multilingual</a>, <a href="https://tolgee.io/integrations/next">tolgee</a>, <a href="https://inlang.com/m/osslbuzt/paraglide-next-i18n">paraglide-next</a>, <a href="https://intlayer.org/doc/environment/nextjs/next-with-page-router">next-intlayer</a>, <a href="https://generaltranslation.com/en/docs/react">gt-react</a> 등과 같은 기존의 i18n 라이브러리 솔루션을 보완하는 것이 의미이며, 루트와 로컬 파싱을 간소화하여 다른 것들입니다.</p>
<h2 id="getting-started">시작</h2>
<p>시작하려면 <code>i18n</code> config를 <code>next.config.js</code> 파일에 추가하십시오.</p>
<p>Locales는 <a href="https://www.unicode.org/reports/tr35/tr35-59/tr35.html#Identifiers">UTS Locale Identifiers</a>, 현지인을 정의하는 표준화된 형식입니다.</p>
<p>일반적으로 Locale Identifier는 언어, 지역 및 스크립트가 dash: <code>language-region-script</code>에 의해 분리 된 스크립트로 구성됩니다. 지역 및 스크립트는 선택적입니다. 예:</p>
<ul>
<li><code>en-US</code> - 미국에 말한 영어</li>
<li><code>nl-NL</code> - 네덜란드 네덜란드어</li>
<li><code>nl</code> - 네덜란드, 특정 지역 없음</li>
</ul>
<p>user locale가 <code>nl-BE</code>이고 구성에 나열되지 않은 경우, <code>nl</code>로 리디렉션됩니다. 국가의 모든 지역을 지원할 계획이 없다면, 해당 국가 지역이 떨어지는 역할을 하는 것이 좋은 연습입니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  i18n: {
    // These are all the locales you want to support in
    // your application
    locales: ['en-US', 'fr', 'nl-NL'],
    // This is the default locale you want to be used when visiting
    // a non-locale prefixed path e.g. \`/hello\`
    defaultLocale: 'en-US',
    // This is a list of locale domains and the default locale they
    // should handle (these are only required when setting up domain routing)
    // Note: subdomains must be included in the domain value to be matched e.g. "fr.example.com".
    domains: [
      {
        domain: 'example.com',
        defaultLocale: 'en-US',
      },
      {
        domain: 'example.nl',
        defaultLocale: 'nl-NL',
      },
      {
        domain: 'example.fr',
        defaultLocale: 'fr',
        // an optional http field can also be used to test
        // locale domains locally with http instead of https
        http: true,
      },
    ],
  },
}</code></pre>
<h2 id="locale-strategies">Locale Strategies</h2>
<p>두 개의 로컬 처리 전략이 있습니다 : 서브 path Routing 및 Domain Routing.</p>
<h3 id="sub-path-routing">서브 방향 여정</h3>
<p>하위 경로 여정은 URL 경로에 locale를 넣어.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  i18n: {
    locales: ['en-US', 'fr', 'nl-NL'],
    defaultLocale: 'en-US',
  },
}</code></pre>
<p>위 설정 <code>en-US</code>, <code>fr</code> 및 <code>nl-NL</code>는 경로로 사용할 수 있으며 <code>en-US</code>은 기본 로컬입니다. <code>pages/blog.js</code>이 있는 경우 다음 URL을 사용할 수 있습니다.</p>
<ul>
<li><code>/blog</code></li>
<li><code>/fr/blog</code></li>
<li><code>/nl-nl/blog</code></li>
</ul>
<p>기본값은 prefix가 없습니다.</p>
<h3 id="domain-routing">Domain Routing</h3>
<p>도메인 라우팅을 사용함으로써 다른 도메인에서 제공 할 로컬을 구성할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  i18n: {
    locales: ['en-US', 'fr', 'nl-NL', 'nl-BE'],
    defaultLocale: 'en-US',

    domains: [
      {
        // Note: subdomains must be included in the domain value to be matched
        // e.g. www.example.com should be used if that is the expected hostname
        domain: 'example.com',
        defaultLocale: 'en-US',
      },
      {
        domain: 'example.fr',
        defaultLocale: 'fr',
      },
      {
        domain: 'example.nl',
        defaultLocale: 'nl-NL',
        // specify other locales that should be redirected
        // to this domain
        locales: ['nl-BE'],
      },
    ],
  },
}</code></pre>
<p>예를 들어 <code>pages/blog.js</code>이 있는 경우 다음 URL이 사용할 수 있습니다.</p>
<ul>
<li><code>example.com/blog</code></li>
<li><code>www.example.com/blog</code></li>
<li><code>example.fr/blog</code></li>
<li><code>example.nl/blog</code></li>
<li><code>example.nl/nl-BE/blog</code></li>
</ul>
<h2 id="automatic-locale-detection">자동 Locale Detection</h2>
<p>사용자가 애플리케이션 루트 (generally <code>/</code>)를 방문하면 Next.js는 <a href="https://developer.mozilla.org/docs/Web/HTTP/Headers/Accept-Language">Accept-Language</a> 헤더와 현재 도메인을 기반으로 사용자 선호하는 로컬이 자동으로 감지하려고합니다.</p>
<p>기본적으로 locale가 검출되는 것보다 locale가 다른 경우, 사용자는 중 하나에 리디렉션됩니다.</p>
<ul>
<li>Sub-path Routing을 사용할 때: locale prefixed path</li>
<li>Domain Routing을 사용할 때: 기본값으로 지정된 locale와 도메인</li>
</ul>
<p>도메인 루팅을 사용할 때, <code>Accept-Language</code> 헤더 <code>fr;q=0.9</code> 방문 <code>example.com</code>을 사용한다면, 도메인이 기본적으로 <code>fr</code> locale을 처리하기 때문에 <code>example.fr</code>로 리디렉션됩니다.</p>
<p>Sub-path Routing을 사용할 때 사용자는 <code>/fr</code>로 리디렉션됩니다.</p>
<h3 id="prefixing-the-default-locale">기본 Locale를 접목</h3>
<p>Next.js 12 및 <a href="#/docs/pages/api-reference/file-conventions/proxy">프록시</a>를 사용하면 <a href="https://github.com/vercel/next.js/discussions/18419">workaround</a>를 기본 Locale에 접두사를 추가 할 수 있습니다.</p>
<p>예를 들어, 몇 가지 언어에 대한 지원이있는 <code>next.config.js</code> 파일입니다. <code>"default"</code> Locale가 의도적으로 추가되었습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  i18n: {
    locales: ['default', 'en', 'de', 'fr'],
    defaultLocale: 'default',
    localeDetection: false,
  },
  trailingSlash: true,
}</code></pre>
<p>다음, 우리는 사용자 정의 라우팅 규칙을 추가하기 위해 <a href="#/docs/pages/api-reference/file-conventions/proxy">프록시</a>를 사용할 수 있습니다 :</p>
<pre data-lang='ts title="proxy.ts"'><code>import { NextRequest, NextResponse } from 'next/server'

const PUBLIC_FILE = /\\.(.*)$/

export async function proxy(req: NextRequest) {
  if (
    req.nextUrl.pathname.startsWith('/_next') ||
    req.nextUrl.pathname.includes('/api/') ||
    PUBLIC_FILE.test(req.nextUrl.pathname)
  ) {
    return
  }

  if (req.nextUrl.locale === 'default') {
    const locale = req.cookies.get('NEXT_LOCALE')?.value || 'en'

    return NextResponse.redirect(
      new URL(\`/\${locale}\${req.nextUrl.pathname}\${req.nextUrl.search}\`, req.url)
    )
  }
}</code></pre>
<p>이 <a href="#/docs/pages/api-reference/file-conventions/proxy">프록시</a>는 기본적으로 API 경로와 같은 공공 파일에 하위 접두사를 추가합니다. 요청이 기본 로컬로 만든 경우, 우리는 prefix <code>/en</code>로 리디렉션합니다. <a href="#/docs/pages/building-your-application/routing/api-routes">↗ API 라우트</a> <a href="#/docs/pages/api-reference/file-conventions/public-folder">↗ public</a></p>
<h3 id="disabling-automatic-locale-detection">자동 Locale Detection을 해제하는 데</h3>
<p>자동적인 locale 탐지는에 장애인일 수 있습니다:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  i18n: {
    localeDetection: false,
  },
}</code></pre>
<p><code>localeDetection</code>이 <code>false</code> Next.js로 설정되면 사용자의 선호 로컬에 따라 더 이상 자동으로 리다이렉트를 해제하고 로컬 기반 도메인 또는 위 설명 된 로컬 경로에서 감지 한 로컬 정보를 제공 할 수 없습니다.</p>
<h2 id="accessing-the-locale-information">현지 정보 접근</h2>
<p>다음을 통해 Locale 정보를 액세스 할 수 있습니다.js 라우터. 예를 들어 <a href="#/docs/pages/api-reference/functions/use-router">useRouter()</a> 후크를 사용하여 다음 속성을 사용할 수 있습니다.</p>
<ul>
<li><code>locale</code>은 현재 활성 <code>locale</code>을 포함합니다.</li>
<li><code>locales</code>은 모든 구성 <code>locales</code>을 포함합니다.</li>
<li><code>defaultLocale</code>은 기본 로컬을 포함합니다.</li>
</ul>
<p><code>getStaticProps</code> 또는 <code>getServerSideProps</code>로 페이지를 미리 렌더링 할 때 로컬 정보는 기능에 제공 된 상황에 제공됩니다. <a href="#/docs/pages/building-your-application/rendering/static-site-generation">↗ prerendering</a> <a href="#/docs/pages/building-your-application/data-fetching/get-static-props">↗ the context</a></p>
<p><code>getStaticPaths</code>를 레버리지 할 때, 구성된 로컬는 로컬에서 함수의 컨텍스트 매개변수에 제공되며, <code>defaultLocale</code>의 구성 <code>defaultLocale</code>입니다.</p>
<h2 id="transition-between-locales">지역 간의 전환</h2>
<p><code>next/link</code> 또는 <code>next/router</code>를 사용하여 로컬 사이 전환 할 수 있습니다.</p>
<p><code>next/link</code>의 경우 <code>locale</code> prop은 현재 활성 원에서 다른 <code>locale</code>로 전환 할 수 있습니다. <code>locale</code> prop이 제공되지 않은 경우 현재 활성 <code>locale</code>는 클라이언트 전환 중에 사용됩니다. 예를 들어 :</p>
<pre data-lang="jsx"><code>import Link from 'next/link'

export default function IndexPage(props) {
  return (
    &lt;Link href="/another" locale="fr"&gt;
      To /fr/another
    &lt;/Link&gt;
  )
}</code></pre>
<p><code>next/router</code> 메소드를 직접 사용할 때, 전환 옵션을 통해 사용해야 <code>locale</code>를 지정할 수 있습니다. 예를 들어:</p>
<pre data-lang="jsx"><code>import { useRouter } from 'next/router'

export default function IndexPage(props) {
  const router = useRouter()

  return (
    &lt;div
      onClick={() =&gt; {
        router.push('/another', '/another', { locale: 'fr' })
      }}
    &gt;
      to /fr/another
    &lt;/div&gt;
  )
}</code></pre>
<p><code>locale</code>만 전환할 수 있는 경우 동적 경로 쿼리 값이나 숨겨진 <code>href</code> 쿼리 값과 같은 모든 여정 정보를 보존할 수 있는 경우, 객체로 <code>href</code> 매개 변수를 제공할 수 있습니다: <a href="#/docs/pages/building-your-application/routing/dynamic-routes">↗ dynamic route</a></p>
<pre data-lang="jsx"><code>import { useRouter } from 'next/router'
const router = useRouter()
const { pathname, asPath, query } = router
// change just the locale and maintain all other route information including href's query
router.push({ pathname, query }, asPath, { locale: nextLocale })</code></pre>
<p><code>router.push</code>의 객체 구조에 대한 자세한 내용은 여기를 참조하십시오. <a href="#/docs/pages/api-reference/functions/use-router#with-url-object">↗ here</a></p>
<p>이미 로컬에 포함 된 <code>href</code>이 있다면 로컬 접두사 를 자동으로 처리 할 수 있습니다.</p>
<pre data-lang="jsx"><code>import Link from 'next/link'

export default function IndexPage(props) {
  return (
    &lt;Link href="/fr/another" locale={false}&gt;
      To /fr/another
    &lt;/Link&gt;
  )
}</code></pre>
<h2 id="leveraging-the-next_locale-cookie"><code>NEXT_LOCALE</code> 쿠키 활용</h2>
<p>Next.js는 <code>NEXT_LOCALE=the-locale</code> 쿠키를 설정할 수 있으며, 허용 언어 헤더에 우선 순위를 부여합니다. 이 쿠키는 언어 스위처를 사용하여 설정할 수 있으며 사용자가 사이트에 돌아올 때 <code>/</code>에서 올바른 로컬 위치에 리디렉션 할 때 쿠키에 지정된 로컬을 활용할 수 있습니다.</p>
<p>예를 들어, 사용자가 해당 허용 언어 헤더에 로컬 <code>fr</code>을 선호하는 경우 <code>NEXT_LOCALE=en</code> 쿠키는 <code>/</code>을 방문할 때 <code>en</code> 로컬를 설정하면 쿠키가 제거되거나 만료될 때까지 <code>en</code> 로컬 위치로 리디렉션됩니다.</p>
<h2 id="search-engine-optimization">검색 엔진 최적화</h2>
<p>Next.js가 어떤 언어를 알고 있기 때문에 사용자는 <code>lang</code> 속성을 <code>&lt;html&gt;</code> 태그로 자동 추가합니다.</p>
<p>Next.js는 페이지의 변형에 대해 알지 못하므로 <a href="#/docs/pages/api-reference/components/head">next/head</a>를 사용하여 <code>hreflang</code> 메타 태그를 추가하는 것이 최대입니다. Google Webmasters 문서에서 <code>hreflang</code>에 대해 자세히 알아볼 수 있습니다. <a href="https://support.google.com/webmasters/answer/189077">↗ Google Webmasters documentation</a></p>
<h2 id="how-does-this-work-with-static-generation">이 작업은 어떻게 정적 발생합니까?</h2>
<blockquote>
<p>국제화 된 여정은 다음을 활용하지 않는 <a href="#/docs/pages/guides/static-exports">output: 'export'</a>과 통합되지 않습니다. JS 라우팅 레이어. <code>output: 'export'</code>을 사용하지 않는 Hybrid Next.js 애플리케이션은 완전히 지원됩니다.</p>
</blockquote>
<h3 id="dynamic-routes-and-getstaticprops-pages">동적인 경로과 <code>getStaticProps</code> 페이지</h3>
<p>동적 루트 <code>getStaticProps</code>을 사용하는 페이지의 경우 <a href="#/docs/pages/building-your-application/data-fetching/get-static-paths">getStaticPaths</a>에서 반환되는 사전 렌더링 된 필요가되는 페이지의 모든 <code>locale</code> 변형. <code>paths</code>에 반환된 <code>params</code> 객체와 함께 <code>locale</code> 필드를 <code>locale</code> 필드를 반환할 수 있습니다. 예를 들어 <a href="#/docs/pages/building-your-application/routing/dynamic-routes">↗ 동적 라우트</a></p>
<pre data-lang='jsx title="pages/blog/[slug].js"'><code>export const getStaticPaths = ({ locales }) =&gt; {
  return {
    paths: [
      // if no \`locale\` is provided only the defaultLocale will be generated
      { params: { slug: 'post-1' }, locale: 'en-US' },
      { params: { slug: 'post-1' }, locale: 'fr' },
    ],
    fallback: true,
  }
}</code></pre>
<p>자동적으로 정적 최적화 및 비 동적 <code>getStaticProps</code> 페이지의 경우, 페이지의 버전은 각 locale에 생성됩니다. <code>getStaticProps</code> 내부에 여러 로컬가 형성되는 방법에 따라 빌드 시간을 늘릴 수 있기 때문에 고려해야 합니다. <a href="#/docs/pages/building-your-application/rendering/automatic-static-optimization">↗ Automatically Statically Optimized</a></p>
<p>예를 들어, <code>getStaticProps</code>을 사용하는 10 비동기 페이지로 구성된 50 개의 로컬가 있다면 <code>getStaticProps</code>을 500 번 호출합니다. 10 페이지의 50 버전은 각 빌드 중에 생성됩니다.</p>
<p><code>getStaticProps</code>과 동적 페이지의 빌드 시간을 줄이기 위해 <code>fallback</code> 모드를 사용합니다. 이로 인해 <code>getStaticPaths</code>의 가장 인기있는 경로와 로컬만 반환 할 수 있습니다. 그런 다음 Next.js는 요청대로 실행시에 남은 페이지를 구축합니다. <a href="#/docs/pages/api-reference/functions/get-static-paths#fallback-true">↗ fallback mode</a></p>
<h3 id="automatically-statically-optimized-pages">자동 정적 최적화된 페이지</h3>
<p>자동적으로 최적화된 페이지의 경우, 페이지의 버전은 각 locale에 생성됩니다. <a href="#/docs/pages/building-your-application/rendering/automatic-static-optimization">↗ automatically statically optimized</a></p>
<h3 id="non-dynamic-getstaticprops-pages">비동기 getStaticProps 페이지</h3>
<p>비동기 <code>getStaticProps</code> 페이지의 경우, 버전은 위의 <code>locale</code>에 대해 생성됩니다. <code>getStaticProps</code>은 렌더링되는 각 <code>locale</code>로 호출됩니다. <code>locale</code>를 미리 결정한 경우 <code>getStaticProps</code>에서 <code>notFound: true</code>를 돌려보낼 수 있으며, 페이지의 이 변형은 생성되지 않습니다.</p>
<pre data-lang="js"><code>export async function getStaticProps({ locale }) {
  // Call an external API endpoint to get posts.
  // You can use any data fetching library
  const res = await fetch(\`https://.../posts?locale=\${locale}\`)
  const posts = await res.json()

  if (posts.length === 0) {
    return {
      notFound: true,
    }
  }

  // By returning { props: posts }, the Blog component
  // will receive \`posts\` as a prop at build time
  return {
    props: {
      posts,
    },
  }
}</code></pre>
<h2 id="limits-for-the-i18n-config">i18n config의 한계</h2>
<ul>
<li><code>locales</code>: 100 총 <code>locales</code></li>
<li><code>domains</code>: 100 전체 Locale 도메인 항목</li>
</ul>
<blockquote>
<p>알아 두기</p>
<p>이 제한은 처음에 추가되었습니다. 잠재적 인 성능 문제를 빌드 시간에 방지하기 위해. Next.js 12에서 <a href="#/docs/pages/api-reference/file-conventions/proxy">프록시</a>를 사용하여 사용자 정의 라우팅과 이러한 한계를 해결 할 수 있습니다. <a href="#/docs/pages/guides/internationalization#dynamic-routes-and-getstaticprops-pages">↗ performance issues at build time</a></p>
</blockquote>
`,
  en: `<p><strong>Examples</strong></p>
<ul>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/i18n-routing-pages">i18n routing</a></li>
</ul>
<p>Next.js has built-in support for internationalized (<a href="https://en.wikipedia.org/wiki/Internationalization_and_localization#Naming">i18n</a>) routing since <code>v10.0.0</code>. You can provide a list of locales, the default locale, and domain-specific locales and Next.js will automatically handle the routing.</p>
<p>The i18n routing support is currently meant to complement existing i18n library solutions like <a href="https://formatjs.io/docs/getting-started/installation"><code>react-intl</code></a>, <a href="https://react.i18next.com/"><code>react-i18next</code></a>, <a href="https://github.com/i18next/next-i18next"><code>next-i18next</code></a>, <a href="https://lingui.dev/"><code>lingui</code></a>, <a href="https://github.com/lukeed/rosetta"><code>rosetta</code></a>, <a href="https://github.com/amannn/next-intl"><code>next-intl</code></a>, <a href="https://github.com/aralroca/next-translate"><code>next-translate</code></a>, <a href="https://github.com/Avansai/next-multilingual"><code>next-multilingual</code></a>, <a href="https://tolgee.io/integrations/next"><code>tolgee</code></a>, <a href="https://inlang.com/m/osslbuzt/paraglide-next-i18n"><code>paraglide-next</code></a>, <a href="https://intlayer.org/doc/environment/nextjs/next-with-page-router"><code>next-intlayer</code></a>, <a href="https://generaltranslation.com/en/docs/react"><code>gt-react</code></a> and others by streamlining the routes and locale parsing.</p>
<h2 id="getting-started">Getting started</h2>
<p>To get started, add the <code>i18n</code> config to your <code>next.config.js</code> file.</p>
<p>Locales are <a href="https://www.unicode.org/reports/tr35/tr35-59/tr35.html#Identifiers">UTS Locale Identifiers</a>, a standardized format for defining locales.</p>
<p>Generally a Locale Identifier is made up of a language, region, and script separated by a dash: <code>language-region-script</code>. The region and script are optional. An example:</p>
<ul>
<li><code>en-US</code> - English as spoken in the United States</li>
<li><code>nl-NL</code> - Dutch as spoken in the Netherlands</li>
<li><code>nl</code> - Dutch, no specific region</li>
</ul>
<p>If user locale is <code>nl-BE</code> and it is not listed in your configuration, they will be redirected to <code>nl</code> if available, or to the default locale otherwise.
If you don't plan to support all regions of a country, it is therefore a good practice to include country locales that will act as fallbacks.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  i18n: {
    // These are all the locales you want to support in
    // your application
    locales: ['en-US', 'fr', 'nl-NL'],
    // This is the default locale you want to be used when visiting
    // a non-locale prefixed path e.g. \`/hello\`
    defaultLocale: 'en-US',
    // This is a list of locale domains and the default locale they
    // should handle (these are only required when setting up domain routing)
    // Note: subdomains must be included in the domain value to be matched e.g. "fr.example.com".
    domains: [
      {
        domain: 'example.com',
        defaultLocale: 'en-US',
      },
      {
        domain: 'example.nl',
        defaultLocale: 'nl-NL',
      },
      {
        domain: 'example.fr',
        defaultLocale: 'fr',
        // an optional http field can also be used to test
        // locale domains locally with http instead of https
        http: true,
      },
    ],
  },
}</code></pre>
<h2 id="locale-strategies">Locale Strategies</h2>
<p>There are two locale handling strategies: Sub-path Routing and Domain Routing.</p>
<h3 id="sub-path-routing">Sub-path Routing</h3>
<p>Sub-path Routing puts the locale in the url path.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  i18n: {
    locales: ['en-US', 'fr', 'nl-NL'],
    defaultLocale: 'en-US',
  },
}</code></pre>
<p>With the above configuration <code>en-US</code>, <code>fr</code>, and <code>nl-NL</code> will be available to be routed to, and <code>en-US</code> is the default locale. If you have a <code>pages/blog.js</code> the following urls would be available:</p>
<ul>
<li><code>/blog</code></li>
<li><code>/fr/blog</code></li>
<li><code>/nl-nl/blog</code></li>
</ul>
<p>The default locale does not have a prefix.</p>
<h3 id="domain-routing">Domain Routing</h3>
<p>By using domain routing you can configure locales to be served from different domains:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  i18n: {
    locales: ['en-US', 'fr', 'nl-NL', 'nl-BE'],
    defaultLocale: 'en-US',

    domains: [
      {
        // Note: subdomains must be included in the domain value to be matched
        // e.g. www.example.com should be used if that is the expected hostname
        domain: 'example.com',
        defaultLocale: 'en-US',
      },
      {
        domain: 'example.fr',
        defaultLocale: 'fr',
      },
      {
        domain: 'example.nl',
        defaultLocale: 'nl-NL',
        // specify other locales that should be redirected
        // to this domain
        locales: ['nl-BE'],
      },
    ],
  },
}</code></pre>
<p>For example if you have <code>pages/blog.js</code> the following urls will be available:</p>
<ul>
<li><code>example.com/blog</code></li>
<li><code>www.example.com/blog</code></li>
<li><code>example.fr/blog</code></li>
<li><code>example.nl/blog</code></li>
<li><code>example.nl/nl-BE/blog</code></li>
</ul>
<h2 id="automatic-locale-detection">Automatic Locale Detection</h2>
<p>When a user visits the application root (generally <code>/</code>), Next.js will try to automatically detect which locale the user prefers based on the <a href="https://developer.mozilla.org/docs/Web/HTTP/Headers/Accept-Language"><code>Accept-Language</code></a> header and the current domain.</p>
<p>If a locale other than the default locale is detected, the user will be redirected to either:</p>
<ul>
<li><strong>When using Sub-path Routing:</strong> The locale prefixed path</li>
<li><strong>When using Domain Routing:</strong> The domain with that locale specified as the default</li>
</ul>
<p>When using Domain Routing, if a user with the <code>Accept-Language</code> header <code>fr;q=0.9</code> visits <code>example.com</code>, they will be redirected to <code>example.fr</code> since that domain handles the <code>fr</code> locale by default.</p>
<p>When using Sub-path Routing, the user would be redirected to <code>/fr</code>.</p>
<h3 id="prefixing-the-default-locale">Prefixing the Default Locale</h3>
<p>With Next.js 12 and <a href="#/docs/pages/api-reference/file-conventions/proxy">Proxy</a>, we can add a prefix to the default locale with a <a href="https://github.com/vercel/next.js/discussions/18419">workaround</a>.</p>
<p>For example, here's a <code>next.config.js</code> file with support for a few languages. Note the <code>"default"</code> locale has been added intentionally.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  i18n: {
    locales: ['default', 'en', 'de', 'fr'],
    defaultLocale: 'default',
    localeDetection: false,
  },
  trailingSlash: true,
}</code></pre>
<p>Next, we can use <a href="#/docs/pages/api-reference/file-conventions/proxy">Proxy</a> to add custom routing rules:</p>
<pre data-lang='ts title="proxy.ts"'><code>import { NextRequest, NextResponse } from 'next/server'

const PUBLIC_FILE = /\\.(.*)$/

export async function proxy(req: NextRequest) {
  if (
    req.nextUrl.pathname.startsWith('/_next') ||
    req.nextUrl.pathname.includes('/api/') ||
    PUBLIC_FILE.test(req.nextUrl.pathname)
  ) {
    return
  }

  if (req.nextUrl.locale === 'default') {
    const locale = req.cookies.get('NEXT_LOCALE')?.value || 'en'

    return NextResponse.redirect(
      new URL(\`/\${locale}\${req.nextUrl.pathname}\${req.nextUrl.search}\`, req.url)
    )
  }
}</code></pre>
<p>This <a href="#/docs/pages/api-reference/file-conventions/proxy">Proxy</a> skips adding the default prefix to <a href="#/docs/pages/building-your-application/routing/api-routes">API Routes</a> and <a href="#/docs/pages/api-reference/file-conventions/public-folder">public</a> files like fonts or images. If a request is made to the default locale, we redirect to our prefix <code>/en</code>.</p>
<h3 id="disabling-automatic-locale-detection">Disabling Automatic Locale Detection</h3>
<p>The automatic locale detection can be disabled with:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  i18n: {
    localeDetection: false,
  },
}</code></pre>
<p>When <code>localeDetection</code> is set to <code>false</code> Next.js will no longer automatically redirect based on the user's preferred locale and will only provide locale information detected from either the locale based domain or locale path as described above.</p>
<h2 id="accessing-the-locale-information">Accessing the locale information</h2>
<p>You can access the locale information via the Next.js router. For example, using the <a href="#/docs/pages/api-reference/functions/use-router"><code>useRouter()</code></a> hook the following properties are available:</p>
<ul>
<li><code>locale</code> contains the currently active locale.</li>
<li><code>locales</code> contains all configured locales.</li>
<li><code>defaultLocale</code> contains the configured default locale.</li>
</ul>
<p>When <a href="#/docs/pages/building-your-application/rendering/static-site-generation">prerendering</a> pages with <code>getStaticProps</code> or <code>getServerSideProps</code>, the locale information is provided in <a href="#/docs/pages/building-your-application/data-fetching/get-static-props">the context</a> provided to the function.</p>
<p>When leveraging <code>getStaticPaths</code>, the configured locales are provided in the context parameter of the function under <code>locales</code> and the configured defaultLocale under <code>defaultLocale</code>.</p>
<h2 id="transition-between-locales">Transition between locales</h2>
<p>You can use <code>next/link</code> or <code>next/router</code> to transition between locales.</p>
<p>For <code>next/link</code>, a <code>locale</code> prop can be provided to transition to a different locale from the currently active one. If no <code>locale</code> prop is provided, the currently active <code>locale</code> is used during client-transitions. For example:</p>
<pre data-lang="jsx"><code>import Link from 'next/link'

export default function IndexPage(props) {
  return (
    &lt;Link href="/another" locale="fr"&gt;
      To /fr/another
    &lt;/Link&gt;
  )
}</code></pre>
<p>When using the <code>next/router</code> methods directly, you can specify the <code>locale</code> that should be used via the transition options. For example:</p>
<pre data-lang="jsx"><code>import { useRouter } from 'next/router'

export default function IndexPage(props) {
  const router = useRouter()

  return (
    &lt;div
      onClick={() =&gt; {
        router.push('/another', '/another', { locale: 'fr' })
      }}
    &gt;
      to /fr/another
    &lt;/div&gt;
  )
}</code></pre>
<p>Note that to handle switching only the <code>locale</code> while preserving all routing information such as <a href="#/docs/pages/building-your-application/routing/dynamic-routes">dynamic route</a> query values or hidden href query values, you can provide the <code>href</code> parameter as an object:</p>
<pre data-lang="jsx"><code>import { useRouter } from 'next/router'
const router = useRouter()
const { pathname, asPath, query } = router
// change just the locale and maintain all other route information including href's query
router.push({ pathname, query }, asPath, { locale: nextLocale })</code></pre>
<p>See <a href="#/docs/pages/api-reference/functions/use-router#with-url-object">here</a> for more information on the object structure for <code>router.push</code>.</p>
<p>If you have a <code>href</code> that already includes the locale you can opt-out of automatically handling the locale prefixing:</p>
<pre data-lang="jsx"><code>import Link from 'next/link'

export default function IndexPage(props) {
  return (
    &lt;Link href="/fr/another" locale={false}&gt;
      To /fr/another
    &lt;/Link&gt;
  )
}</code></pre>
<h2 id="leveraging-the-next_locale-cookie">Leveraging the <code>NEXT_LOCALE</code> cookie</h2>
<p>Next.js allows setting a <code>NEXT_LOCALE=the-locale</code> cookie, which takes priority over the accept-language header. This cookie can be set using a language switcher and then when a user comes back to the site it will leverage the locale specified in the cookie when redirecting from <code>/</code> to the correct locale location.</p>
<p>For example, if a user prefers the locale <code>fr</code> in their accept-language header but a <code>NEXT_LOCALE=en</code> cookie is set the <code>en</code> locale when visiting <code>/</code> the user will be redirected to the <code>en</code> locale location until the cookie is removed or expired.</p>
<h2 id="search-engine-optimization">Search Engine Optimization</h2>
<p>Since Next.js knows what language the user is visiting it will automatically add the <code>lang</code> attribute to the <code>&lt;html&gt;</code> tag.</p>
<p>Next.js doesn't know about variants of a page so it's up to you to add the <code>hreflang</code> meta tags using <a href="#/docs/pages/api-reference/components/head"><code>next/head</code></a>. You can learn more about <code>hreflang</code> in the <a href="https://support.google.com/webmasters/answer/189077">Google Webmasters documentation</a>.</p>
<h2 id="how-does-this-work-with-static-generation">How does this work with Static Generation?</h2>
<blockquote>
<p>Note that Internationalized Routing does not integrate with <a href="#/docs/pages/guides/static-exports"><code>output: 'export'</code></a> as it does not leverage the Next.js routing layer. Hybrid Next.js applications that do not use <code>output: 'export'</code> are fully supported.</p>
</blockquote>
<h3 id="dynamic-routes-and-getstaticprops-pages">Dynamic Routes and <code>getStaticProps</code> Pages</h3>
<p>For pages using <code>getStaticProps</code> with <a href="#/docs/pages/building-your-application/routing/dynamic-routes">Dynamic Routes</a>, all locale variants of the page desired to be prerendered need to be returned from <a href="#/docs/pages/building-your-application/data-fetching/get-static-paths"><code>getStaticPaths</code></a>. Along with the <code>params</code> object returned for <code>paths</code>, you can also return a <code>locale</code> field specifying which locale you want to render. For example:</p>
<pre data-lang='jsx title="pages/blog/[slug].js"'><code>export const getStaticPaths = ({ locales }) =&gt; {
  return {
    paths: [
      // if no \`locale\` is provided only the defaultLocale will be generated
      { params: { slug: 'post-1' }, locale: 'en-US' },
      { params: { slug: 'post-1' }, locale: 'fr' },
    ],
    fallback: true,
  }
}</code></pre>
<p>For <a href="#/docs/pages/building-your-application/rendering/automatic-static-optimization">Automatically Statically Optimized</a> and non-dynamic <code>getStaticProps</code> pages, <strong>a version of the page will be generated for each locale</strong>. This is important to consider because it can increase build times depending on how many locales are configured inside <code>getStaticProps</code>.</p>
<p>For example, if you have 50 locales configured with 10 non-dynamic pages using <code>getStaticProps</code>, this means <code>getStaticProps</code> will be called 500 times. 50 versions of the 10 pages will be generated during each build.</p>
<p>To decrease the build time of dynamic pages with <code>getStaticProps</code>, use a <a href="#/docs/pages/api-reference/functions/get-static-paths#fallback-true"><code>fallback</code> mode</a>. This allows you to return only the most popular paths and locales from <code>getStaticPaths</code> for prerendering during the build. Then, Next.js will build the remaining pages at runtime as they are requested.</p>
<h3 id="automatically-statically-optimized-pages">Automatically Statically Optimized Pages</h3>
<p>For pages that are <a href="#/docs/pages/building-your-application/rendering/automatic-static-optimization">automatically statically optimized</a>, a version of the page will be generated for each locale.</p>
<h3 id="non-dynamic-getstaticprops-pages">Non-dynamic getStaticProps Pages</h3>
<p>For non-dynamic <code>getStaticProps</code> pages, a version is generated for each locale like above. <code>getStaticProps</code> is called with each <code>locale</code> that is being rendered. If you would like to opt-out of a certain locale from being prerendered, you can return <code>notFound: true</code> from <code>getStaticProps</code> and this variant of the page will not be generated.</p>
<pre data-lang="js"><code>export async function getStaticProps({ locale }) {
  // Call an external API endpoint to get posts.
  // You can use any data fetching library
  const res = await fetch(\`https://.../posts?locale=\${locale}\`)
  const posts = await res.json()

  if (posts.length === 0) {
    return {
      notFound: true,
    }
  }

  // By returning { props: posts }, the Blog component
  // will receive \`posts\` as a prop at build time
  return {
    props: {
      posts,
    },
  }
}</code></pre>
<h2 id="limits-for-the-i18n-config">Limits for the i18n config</h2>
<ul>
<li><code>locales</code>: 100 total locales</li>
<li><code>domains</code>: 100 total locale domain items</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>These limits have been added initially to prevent potential <a href="#/docs/pages/guides/internationalization#dynamic-routes-and-getstaticprops-pages">performance issues at build time</a>. You can workaround these limits with custom routing using <a href="#/docs/pages/api-reference/file-conventions/proxy">Proxy</a> in Next.js 12.</p>
</blockquote>
`
})
