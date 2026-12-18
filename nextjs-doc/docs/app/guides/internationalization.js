registerDocument("/docs/app/guides/internationalization", {
  ko: `<p>Next.js는 여러 언어를 지원하는 콘텐츠의 라우팅 및 렌더링을 구성할 수 있습니다. 다른 로컬에 적합한 사이트를 만들기에는 번역된 내용(현지화) 및 국제화 루트가 포함됩니다.</p>
<h2 id="terminology">용어</h2>
<ul>
<li>Locale: 언어 및 형식의 설정에 대한 식별자. 이것은 일반적으로 사용자의 선호 언어와 아마도 그들의 지리적 지역이 포함되어 있습니다.<ul>
<li><code>en-US</code>: 미국에 말한 영어</li>
<li><code>nl-NL</code>: 네덜란드어는 네덜란드어로</li>
<li><code>nl</code>: 네덜란드, 특정 지역 없음</li>
</ul>
</li>
</ul>
<h2 id="routing-overview">Routing Overview</h2>
<p>사용자의 언어 선호도를 사용하는 것이 좋습니다. 브라우저에서 사용하려면 로컬로 선택해야 합니다. 선호하는 언어를 변경하면 <code>Accept-Language</code> 헤더를 애플리케이션에 수정할 수 있습니다.</p>
<p>예를 들어, 다음 라이브러리를 사용하여 <code>Request</code>이 들어오는 것을 확인할 수 있습니다. 로컬에서 <code>Headers</code>를 기준으로 로컬로 선택하고, 로컬로 지원할 계획, 기본 로컬로.</p>
<pre data-lang='js title="proxy.js"'><code>import { match } from '@formatjs/intl-localematcher'
import Negotiator from 'negotiator'

let headers = { 'accept-language': 'en-US,en;q=0.5' }
let languages = new Negotiator({ headers }).languages()
let locales = ['en-US', 'nl-NL', 'nl']
let defaultLocale = 'en-US'

match(languages, locales, defaultLocale) // -&gt; 'en-US'</code></pre>
<p>Routing은 하위 경로 (<code>/fr/products</code>) 또는 도메인 (<code>my-site.fr/products</code>)에 의해 국제화 될 수 있습니다. 이 정보로, 당신은 지금 <a href="#/docs/app/api-reference/file-conventions/proxy">프록시</a> 내부의 Locale에 기반한 사용자를 리디렉션 할 수 있습니다.</p>
<pre data-lang='js title="proxy.js"'><code>import { NextResponse } from "next/server";

let locales = ['en-US', 'nl-NL', 'nl']

// Get the preferred locale, similar to the above or using a library
function getLocale(request) { ... }

export function proxy(request) {
  // Check if there is any supported locale in the pathname
  const { pathname } = request.nextUrl
  const pathnameHasLocale = locales.some(
    (locale) =&gt; pathname.startsWith(\`/\${locale}/\`) || pathname === \`/\${locale}\`
  )

  if (pathnameHasLocale) return

  // Redirect if there is no locale
  const locale = getLocale(request)
  request.nextUrl.pathname = \`/\${locale}\${pathname}\`
  // e.g. incoming request is /products
  // The new URL is now /en-US/products
  return NextResponse.redirect(request.nextUrl)
}

export const config = {
  matcher: [
    // Skip all internal paths (_next)
    '/((?!_next).*)',
    // Optional: only run on root (/) URL
    // '/'
  ],
}</code></pre>
<p>마지막으로 <code>app/</code> 내부의 모든 특수 파일을 <code>app/[lang]</code> 아래에 배열합니다. 이것은 다음을 가능하게합니다.js 라우터는 동적인 경로에 다른 로컬을 처리하고 <code>lang</code> 매개 변수를 각 레이아웃 및 페이지에 전달합니다. 예를 들어:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/[lang]/page.tsx"'><code>// You now have access to the current locale
// e.g. /en-US/products -&gt; \`lang\` is "en-US"
export default async function Page({ params }: PageProps&lt;'/[lang]'&gt;) {
  const { lang } = await params
  return ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/[lang]/page.js"'><code>// You now have access to the current locale
// e.g. /en-US/products -&gt; \`lang\` is "en-US"
export default async function Page({ params }) {
  const { lang } = await params
  return ...
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><a href="#/docs/app/api-reference/file-conventions/page#page-props-helper">PageProps</a> 및 <a href="#/docs/app/api-reference/file-conventions/layout#layout-props-helper">LayoutProps</a>는 글로벌 사용 가능한 TypeScript 돕기로, 경로 매개 변수에 대한 강력한 타이핑을 제공합니다. 자세한 내용은 <code>PageProps</code> 및 <code>LayoutProps</code>를 참조하십시오.</p>
</blockquote>
<p>루트 레이아웃은 새 폴더 (예 : <code>app/[lang]/layout.js</code>)에 배열 할 수 있습니다.</p>
<h2 id="localization">Localization</h2>
<p>사용자 선호하는 Locale 또는 Localization에 따라 표시된 내용을 변경하는 것은 Next.js에 특정하지 않습니다. 아래 설명된 패턴은 어떤 웹 애플리케이션과 동일하게 작동할 것입니다.</p>
<p>우리는 우리의 애플리케이션에 영어와 네덜란드어 콘텐츠를 모두 지원하려는 가정. 우리는 일부 키에서 로컬 문자열로 매핑을 제공하는 객체를 두 가지 다른 "전용"을 유지할 수 있습니다. 예를 들어:</p>
<pre data-lang='json title="dictionaries/en.json"'><code>{
  "products": {
    "cart": "Add to Cart"
  }
}</code></pre>
<pre data-lang='json title="dictionaries/nl.json"'><code>{
  "products": {
    "cart": "Toevoegen aan Winkelwagen"
  }
}</code></pre>
<p>요청한 locale에 대한 번역을로드하는 <code>getDictionary</code> 함수를 만들 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/[lang]/dictionaries.ts"'><code>import 'server-only'

const dictionaries = {
  en: () =&gt; import('./dictionaries/en.json').then((module) =&gt; module.default),
  nl: () =&gt; import('./dictionaries/nl.json').then((module) =&gt; module.default),
}

export type Locale = keyof typeof dictionaries

export const hasLocale = (locale: string): locale is Locale =&gt;
  locale in dictionaries

export const getDictionary = async (locale: Locale) =&gt; dictionaries[locale]()</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/[lang]/dictionaries.js"'><code>import 'server-only'

const dictionaries = {
  en: () =&gt; import('./dictionaries/en.json').then((module) =&gt; module.default),
  nl: () =&gt; import('./dictionaries/nl.json').then((module) =&gt; module.default),
}

export const hasLocale = (locale) =&gt; locale in dictionaries

export const getDictionary = async (locale) =&gt; dictionaries[locale]()</code></pre>
<p>현재 선택한 언어에 대한, 우리는 레이아웃이나 페이지의 사전을 읽을 수 있습니다.</p>
<p><code>lang</code>은 <code>string</code>로 입력되어 <code>hasLocale</code>를 사용하여 지원되는 로컬에 입력합니다. 지원되지 않은 로컬에 <code>notFound()</code>를 호출하면 확립된 UI를 렌더링합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/[lang]/page.tsx"'><code>import { notFound } from 'next/navigation'
import { getDictionary, hasLocale } from './dictionaries'

export default async function Page({ params }: PageProps&lt;'/[lang]'&gt;) {
  const { lang } = await params

  if (!hasLocale(lang)) notFound()

  const dict = await getDictionary(lang)
  return &lt;button&gt;{dict.products.cart}&lt;/button&gt; // Add to Cart
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/[lang]/page.js"'><code>import { notFound } from 'next/navigation'
import { getDictionary, hasLocale } from './dictionaries'

export default async function Page({ params }) {
  const { lang } = await params

  if (!hasLocale(lang)) notFound()

  const dict = await getDictionary(lang)
  return &lt;button&gt;{dict.products.cart}&lt;/button&gt; // Add to Cart
}</code></pre>
<p><code>app/</code> 디렉터리의 모든 레이아웃 및 페이지가 Server 컴포넌트에 기본적으로 있으므로 클라이언트 측 JavaScript 번들 크기에 영향을 미치는 번역 파일의 크기에 대해 걱정할 필요가 없습니다. 이 코드는 서버에서만 실행되며, 그 결과 HTML은 브라우저로 전송됩니다. <a href="#/docs/app/getting-started/server-and-client-components">↗ 서버 컴포넌트</a></p>
<h2 id="sharing-the-locale-across-your-app">앱을 통해 Locale를 공유하는 것</h2>
<p>locale는 종종 공유 데이터-그림 유틸리티 또는 깊이 배열 된 컴포넌트와 같은 수신 페이지에 비해 필요합니다. 각 층을 통해 <code>lang</code>을 드릴링하는 대신 <a href="#/docs/app/api-reference/functions/next-root-params">next/root-params</a>로 직접 읽을 수 있습니다.</p>
<p><code>next/root-params</code>는 루트 레이아웃의 각 역동적 세그먼트에 대한 겟터를 내보내기합니다. <code>app/[lang]</code> 아래 모든 경로가 배열되어 있기 때문에 <code>lang</code>는 루트 매개 변수이며, 모든 서버 컴포넌트 또는 서버 측 유틸리티는 getter로 호출 할 수 있습니다. 우리는 <code>getDictionary</code>로 Locale lookup을 이동할 수 있습니다, 그래서 더 이상 <code>lang</code>를 통과하지 않습니다:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts highlight={1,2,15,16,17} title="app/[lang]/dictionaries.ts"'><code>import { lang } from 'next/root-params'
import { notFound } from 'next/navigation'

const dictionaries = {
  en: () =&gt; import('./dictionaries/en.json').then((module) =&gt; module.default),
  nl: () =&gt; import('./dictionaries/nl.json').then((module) =&gt; module.default),
}

export type Locale = keyof typeof dictionaries

export const hasLocale = (locale: string): locale is Locale =&gt;
  locale in dictionaries

export const getDictionary = async () =&gt; {
  const locale = await lang()
  if (!hasLocale(locale)) notFound()
  return dictionaries[locale]()
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js highlight={1,2,12,13,14} title="app/[lang]/dictionaries.js"'><code>import { lang } from 'next/root-params'
import { notFound } from 'next/navigation'

const dictionaries = {
  en: () =&gt; import('./dictionaries/en.json').then((module) =&gt; module.default),
  nl: () =&gt; import('./dictionaries/nl.json').then((module) =&gt; module.default),
}

export const hasLocale = (locale) =&gt; locale in dictionaries

export const getDictionary = async () =&gt; {
  const locale = await lang()
  if (!hasLocale(locale)) notFound()
  return dictionaries[locale]()
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>next/root-params</code>에서 가져 오기 파일은 <code>import 'server-only'</code>가 필요하지 않습니다. 이미 클라이언트 컴포넌트에서 사용 한 경우 빌드 시간에 실패합니다.</p>
</blockquote>
<p>페이지와 컴포넌트는 <code>getDictionary()</code>을 인수하지 않고, locale가 내부적으로 해결되기 때문에 호출합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={4} title="app/[lang]/page.tsx"'><code>import { getDictionary } from './dictionaries'

export default async function Page() {
  const dict = await getDictionary()
  return &lt;button&gt;{dict.products.cart}&lt;/button&gt; // Add to Cart
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={4} title="app/[lang]/page.js"'><code>import { getDictionary } from './dictionaries'

export default async function Page() {
  const dict = await getDictionary()
  return &lt;button&gt;{dict.products.cart}&lt;/button&gt; // Add to Cart
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>Root Parameter getters는 Server 컴포넌트 및 서버 측 유틸리티에서 실행되지만 클라이언트 컴포넌트, 서버 동작 또는 Route 핸들러에 없습니다. 전체 API 및 캐싱과의 행동에 대한 <a href="#/docs/app/api-reference/functions/next-root-params">next/root-params</a>을 참조하십시오.</p>
</blockquote>
<h2 id="static-rendering">Static Rendering</h2>
<p>로컬 세트에 대한 정적 경로를 생성하려면, 우리는 모든 페이지 또는 레이아웃으로 <code>generateStaticParams</code>을 사용할 수 있습니다. 이것은 예를 들어, 루트 레이아웃에서:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/[lang]/layout.tsx"'><code>export async function generateStaticParams() {
  return [{ lang: 'en-US' }, { lang: 'de' }]
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps&lt;'/[lang]'&gt;) {
  return (
    &lt;html lang={(await params).lang}&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/[lang]/layout.js"'><code>export async function generateStaticParams() {
  return [{ lang: 'en-US' }, { lang: 'de' }]
}

export default async function RootLayout({ children, params }) {
  return (
    &lt;html lang={(await params).lang}&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<h2 id="resources">지원하다</h2>
<ul>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/i18n-routing">Minimal i18n 라우팅 및 번역</a></li>
<li><a href="https://next-intl.dev"><code>next-intl</code></a></li>
<li><a href="https://github.com/QuiiBz/next-international"><code>next-international</code></a></li>
<li><a href="https://github.com/i18nexus/next-i18n-router"><code>next-i18n-router</code></a></li>
<li><a href="https://inlang.com/m/osslbuzt/paraglide-next-i18n"><code>paraglide-next</code></a></li>
<li><a href="https://lingui.dev"><code>lingui</code></a></li>
<li><a href="https://tolgee.io/apps-integrations/next"><code>tolgee</code></a></li>
<li><a href="https://intlayer.org/doc/environment/nextjs"><code>next-intlayer</code></a></li>
<li><a href="https://generaltranslation.com/en/docs/next"><code>gt-next</code></a></li>
<li><a href="https://github.com/i18next/next-i18next"><code>next-i18next</code></a></li>
</ul>
<p>관련 API 참조 및 컨벤션.</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/next-root-params">root-params</a>: root-level route 매개변수에 접근하는 next/root-params 모듈의 API 참조.</li>
</ul>
`,
  en: `<p>Next.js enables you to configure the routing and rendering of content to support multiple languages. Making your site adaptive to different locales includes translated content (localization) and internationalized routes.</p>
<h2 id="terminology">Terminology</h2>
<ul>
<li><strong>Locale:</strong> An identifier for a set of language and formatting preferences. This usually includes the preferred language of the user and possibly their geographic region.<ul>
<li><code>en-US</code>: English as spoken in the United States</li>
<li><code>nl-NL</code>: Dutch as spoken in the Netherlands</li>
<li><code>nl</code>: Dutch, no specific region</li>
</ul>
</li>
</ul>
<h2 id="routing-overview">Routing Overview</h2>
<p>It’s recommended to use the user’s language preferences in the browser to select which locale to use. Changing your preferred language will modify the incoming <code>Accept-Language</code> header to your application.</p>
<p>For example, using the following libraries, you can look at an incoming <code>Request</code> to determine which locale to select, based on the <code>Headers</code>, locales you plan to support, and the default locale.</p>
<pre data-lang='js title="proxy.js"'><code>import { match } from '@formatjs/intl-localematcher'
import Negotiator from 'negotiator'

let headers = { 'accept-language': 'en-US,en;q=0.5' }
let languages = new Negotiator({ headers }).languages()
let locales = ['en-US', 'nl-NL', 'nl']
let defaultLocale = 'en-US'

match(languages, locales, defaultLocale) // -&gt; 'en-US'</code></pre>
<p>Routing can be internationalized by either the sub-path (<code>/fr/products</code>) or domain (<code>my-site.fr/products</code>). With this information, you can now redirect the user based on the locale inside <a href="#/docs/app/api-reference/file-conventions/proxy">Proxy</a>.</p>
<pre data-lang='js title="proxy.js"'><code>import { NextResponse } from "next/server";

let locales = ['en-US', 'nl-NL', 'nl']

// Get the preferred locale, similar to the above or using a library
function getLocale(request) { ... }

export function proxy(request) {
  // Check if there is any supported locale in the pathname
  const { pathname } = request.nextUrl
  const pathnameHasLocale = locales.some(
    (locale) =&gt; pathname.startsWith(\`/\${locale}/\`) || pathname === \`/\${locale}\`
  )

  if (pathnameHasLocale) return

  // Redirect if there is no locale
  const locale = getLocale(request)
  request.nextUrl.pathname = \`/\${locale}\${pathname}\`
  // e.g. incoming request is /products
  // The new URL is now /en-US/products
  return NextResponse.redirect(request.nextUrl)
}

export const config = {
  matcher: [
    // Skip all internal paths (_next)
    '/((?!_next).*)',
    // Optional: only run on root (/) URL
    // '/'
  ],
}</code></pre>
<p>Finally, ensure all special files inside <code>app/</code> are nested under <code>app/[lang]</code>. This enables the Next.js router to dynamically handle different locales in the route, and forward the <code>lang</code> parameter to every layout and page. For example:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/[lang]/page.tsx"'><code>// You now have access to the current locale
// e.g. /en-US/products -&gt; \`lang\` is "en-US"
export default async function Page({ params }: PageProps&lt;'/[lang]'&gt;) {
  const { lang } = await params
  return ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/[lang]/page.js"'><code>// You now have access to the current locale
// e.g. /en-US/products -&gt; \`lang\` is "en-US"
export default async function Page({ params }) {
  const { lang } = await params
  return ...
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>PageProps</code> and <code>LayoutProps</code> are globally available TypeScript helpers that provide strong typing for route parameters. See <a href="#/docs/app/api-reference/file-conventions/page#page-props-helper">PageProps</a> and <a href="#/docs/app/api-reference/file-conventions/layout#layout-props-helper">LayoutProps</a> for more details.</p>
</blockquote>
<p>The root layout can also be nested in the new folder (e.g. <code>app/[lang]/layout.js</code>).</p>
<h2 id="localization">Localization</h2>
<p>Changing displayed content based on the user’s preferred locale, or localization, is not something specific to Next.js. The patterns described below would work the same with any web application.</p>
<p>Let’s assume we want to support both English and Dutch content inside our application. We might maintain two different “dictionaries”, which are objects that give us a mapping from some key to a localized string. For example:</p>
<pre data-lang='json title="dictionaries/en.json"'><code>{
  "products": {
    "cart": "Add to Cart"
  }
}</code></pre>
<pre data-lang='json title="dictionaries/nl.json"'><code>{
  "products": {
    "cart": "Toevoegen aan Winkelwagen"
  }
}</code></pre>
<p>We can then create a <code>getDictionary</code> function to load the translations for the requested locale:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/[lang]/dictionaries.ts"'><code>import 'server-only'

const dictionaries = {
  en: () =&gt; import('./dictionaries/en.json').then((module) =&gt; module.default),
  nl: () =&gt; import('./dictionaries/nl.json').then((module) =&gt; module.default),
}

export type Locale = keyof typeof dictionaries

export const hasLocale = (locale: string): locale is Locale =&gt;
  locale in dictionaries

export const getDictionary = async (locale: Locale) =&gt; dictionaries[locale]()</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/[lang]/dictionaries.js"'><code>import 'server-only'

const dictionaries = {
  en: () =&gt; import('./dictionaries/en.json').then((module) =&gt; module.default),
  nl: () =&gt; import('./dictionaries/nl.json').then((module) =&gt; module.default),
}

export const hasLocale = (locale) =&gt; locale in dictionaries

export const getDictionary = async (locale) =&gt; dictionaries[locale]()</code></pre>
<p>Given the currently selected language, we can fetch the dictionary inside of a layout or page.</p>
<p>Since <code>lang</code> is typed as <code>string</code>, using <code>hasLocale</code> narrows the type to your supported locales. Calling <code>notFound()</code> for an unsupported locale renders the not-found UI.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/[lang]/page.tsx"'><code>import { notFound } from 'next/navigation'
import { getDictionary, hasLocale } from './dictionaries'

export default async function Page({ params }: PageProps&lt;'/[lang]'&gt;) {
  const { lang } = await params

  if (!hasLocale(lang)) notFound()

  const dict = await getDictionary(lang)
  return &lt;button&gt;{dict.products.cart}&lt;/button&gt; // Add to Cart
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/[lang]/page.js"'><code>import { notFound } from 'next/navigation'
import { getDictionary, hasLocale } from './dictionaries'

export default async function Page({ params }) {
  const { lang } = await params

  if (!hasLocale(lang)) notFound()

  const dict = await getDictionary(lang)
  return &lt;button&gt;{dict.products.cart}&lt;/button&gt; // Add to Cart
}</code></pre>
<p>Because all layouts and pages in the <code>app/</code> directory default to <a href="#/docs/app/getting-started/server-and-client-components">Server Components</a>, we do not need to worry about the size of the translation files affecting our client-side JavaScript bundle size. This code will <strong>only run on the server</strong>, and only the resulting HTML will be sent to the browser.</p>
<h2 id="sharing-the-locale-across-your-app">Sharing the locale across your app</h2>
<p>The locale is often needed beyond the page that receives it, such as in shared data-fetching utilities or deeply nested components. Instead of prop drilling <code>lang</code> through each layer, we can read it directly with <a href="#/docs/app/api-reference/functions/next-root-params"><code>next/root-params</code></a>.</p>
<p><code>next/root-params</code> exports a getter for each dynamic segment above the root layout. Since every route is nested under <code>app/[lang]</code>, <code>lang</code> is a root parameter, and any Server Component or server-side utility can call its getter. We can move the locale lookup into <code>getDictionary</code>, so callers no longer pass <code>lang</code>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts highlight={1,2,15,16,17} title="app/[lang]/dictionaries.ts"'><code>import { lang } from 'next/root-params'
import { notFound } from 'next/navigation'

const dictionaries = {
  en: () =&gt; import('./dictionaries/en.json').then((module) =&gt; module.default),
  nl: () =&gt; import('./dictionaries/nl.json').then((module) =&gt; module.default),
}

export type Locale = keyof typeof dictionaries

export const hasLocale = (locale: string): locale is Locale =&gt;
  locale in dictionaries

export const getDictionary = async () =&gt; {
  const locale = await lang()
  if (!hasLocale(locale)) notFound()
  return dictionaries[locale]()
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js highlight={1,2,12,13,14} title="app/[lang]/dictionaries.js"'><code>import { lang } from 'next/root-params'
import { notFound } from 'next/navigation'

const dictionaries = {
  en: () =&gt; import('./dictionaries/en.json').then((module) =&gt; module.default),
  nl: () =&gt; import('./dictionaries/nl.json').then((module) =&gt; module.default),
}

export const hasLocale = (locale) =&gt; locale in dictionaries

export const getDictionary = async () =&gt; {
  const locale = await lang()
  if (!hasLocale(locale)) notFound()
  return dictionaries[locale]()
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Files that import from <code>next/root-params</code> do not need <code>import 'server-only'</code>. The import already fails at build time if used in a Client Component.</p>
</blockquote>
<p>Pages and components then call <code>getDictionary()</code> with no arguments, since the locale is resolved internally:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={4} title="app/[lang]/page.tsx"'><code>import { getDictionary } from './dictionaries'

export default async function Page() {
  const dict = await getDictionary()
  return &lt;button&gt;{dict.products.cart}&lt;/button&gt; // Add to Cart
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={4} title="app/[lang]/page.js"'><code>import { getDictionary } from './dictionaries'

export default async function Page() {
  const dict = await getDictionary()
  return &lt;button&gt;{dict.products.cart}&lt;/button&gt; // Add to Cart
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Root parameter getters run in Server Components and server-side utilities, but not in Client Components, Server Actions, or Route Handlers. See <a href="#/docs/app/api-reference/functions/next-root-params"><code>next/root-params</code></a> for the full API and its behavior with caching.</p>
</blockquote>
<h2 id="static-rendering">Static Rendering</h2>
<p>To generate static routes for a given set of locales, we can use <code>generateStaticParams</code> with any page or layout. This can be global, for example, in the root layout:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/[lang]/layout.tsx"'><code>export async function generateStaticParams() {
  return [{ lang: 'en-US' }, { lang: 'de' }]
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps&lt;'/[lang]'&gt;) {
  return (
    &lt;html lang={(await params).lang}&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/[lang]/layout.js"'><code>export async function generateStaticParams() {
  return [{ lang: 'en-US' }, { lang: 'de' }]
}

export default async function RootLayout({ children, params }) {
  return (
    &lt;html lang={(await params).lang}&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<h2 id="resources">Resources</h2>
<ul>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/i18n-routing">Minimal i18n routing and translations</a></li>
<li><a href="https://next-intl.dev"><code>next-intl</code></a></li>
<li><a href="https://github.com/QuiiBz/next-international"><code>next-international</code></a></li>
<li><a href="https://github.com/i18nexus/next-i18n-router"><code>next-i18n-router</code></a></li>
<li><a href="https://inlang.com/m/osslbuzt/paraglide-next-i18n"><code>paraglide-next</code></a></li>
<li><a href="https://lingui.dev"><code>lingui</code></a></li>
<li><a href="https://tolgee.io/apps-integrations/next"><code>tolgee</code></a></li>
<li><a href="https://intlayer.org/doc/environment/nextjs"><code>next-intlayer</code></a></li>
<li><a href="https://generaltranslation.com/en/docs/next"><code>gt-next</code></a></li>
<li><a href="https://github.com/i18next/next-i18next"><code>next-i18next</code></a></li>
</ul>
<p>Related API references and conventions.</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/next-root-params">root-params</a>: API Reference for the next/root-params module that provides access to root-level route parameters.</li>
</ul>
`
})
