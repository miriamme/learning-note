registerDocument("/docs/app/guides/json-ld", {
  ko: `<p><a href="https://json-ld.org/">JSON-LD</a>는 검색 엔진과 AI에 의해 사용될 수있는 구조화된 데이터 형식으로 순수 콘텐츠를 넘어 페이지의 구조를 이해하는 데 도움이됩니다. 예를 들어, 사람이 설명하는 데 사용할 수 있습니다, 이벤트, 조직, 영화, 책, 요리법, 그리고 다른 많은 유형의 엔티티티.</p>
<p>JSON-LD의 현재 권장 사항은 <code>layout.js</code> 또는 <code>page.js</code> 컴포넌트의 <code>&lt;script&gt;</code> 태그로 구조된 데이터를 렌더링하는 것입니다.</p>
<p>다음 스니펫은 XSS 주입에서 사용되는 악의적 문자열을 자극하지 않는 <code>JSON.stringify</code>을 사용합니다. 취약점의이 유형을 방지하려면 <code>JSON-LD</code> 페이로드에서 <code>HTML</code> 태그를 스크럽 할 수 있습니다. 예를 들어, 문자를 교체함으로써 <code>&lt;</code>, 그 unicode와 동일, <code>\\u003c</code>.</p>
<p>조직의 잠재적 위험 문자열을 위생시키는 데 필요한 접근 방식을 검토하거나 <code>JSON.stringify</code>, <a href="https://www.npmjs.com/package/serialize-javascript">serialize-javascript</a>와 같은 커뮤니티 유지 대안을 사용합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/products/[id]/page.tsx"'><code>export default async function Page({ params }) {
  const { id } = await params
  const product = await getProduct(id)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.image,
    description: product.description,
  }

  return (
    &lt;section&gt;
      {/* Add JSON-LD to your page */}
      &lt;script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/&lt;/g, '\\\\u003c'),
        }}
      /&gt;
      {/* ... */}
    &lt;/section&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/products/[id]/page.js"'><code>export default async function Page({ params }) {
  const { id } = await params
  const product = await getProduct(id)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.image,
    description: product.description,
  }

  return (
    &lt;section&gt;
      {/* Add JSON-LD to your page */}
      &lt;script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/&lt;/g, '\\\\u003c'),
        }}
      /&gt;
      {/* ... */}
    &lt;/section&gt;
  )
}</code></pre>
<p>Google 또는 일반 <a href="https://validator.schema.org/">Schema Markup Validator</a>에 대한 풍부한 결과 테스트와 구조화된 데이터를 검증하고 테스트할 수 있습니다. <a href="https://search.google.com/test/rich-results">↗ Rich Results Test</a></p>
<p>JSON-LD를 TypeScript로 <a href="https://www.npmjs.com/package/schema-dts">schema-dts</a>과 같은 커뮤니티 패키지를 입력할 수 있습니다.</p>
<pre data-lang="tsx"><code>import { Product, WithContext } from 'schema-dts'

const jsonLd: WithContext&lt;Product&gt; = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'Next.js Sticker',
  image: 'https://nextjs.org/imgs/sticker.png',
  description: 'Dynamic at the speed of static.',
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>next/script</code> 컴포넌트는 로딩 및 실행 JavaScript에 최적화되어 있습니다. JSON-LD는 구조화 된 데이터이므로, 실행할 수 없는 코드, 기본 <code>&lt;script&gt;</code> 태그는 여기에서 올바른 선택입니다.</p>
</blockquote>
`,
  en: `<p><a href="https://json-ld.org/">JSON-LD</a> is a format for structured data that can be used by search engines and AI to help them understand the structure of the page beyond pure content. For example, you can use it to describe a person, an event, an organization, a movie, a book, a recipe, and many other types of entities.</p>
<p>Our current recommendation for JSON-LD is to render structured data as a <code>&lt;script&gt;</code> tag in your <code>layout.js</code> or <code>page.js</code> components.</p>
<p>The following snippet uses <code>JSON.stringify</code>, which does not sanitize malicious strings used in XSS injection. To prevent this type of vulnerability, you can scrub <code>HTML</code> tags from the <code>JSON-LD</code> payload, for example, by replacing the character, <code>&lt;</code>, with its unicode equivalent, <code>\\u003c</code>.</p>
<p>Review your organization's recommended approach to sanitize potentially dangerous strings, or use community maintained alternatives for <code>JSON.stringify</code> such as, <a href="https://www.npmjs.com/package/serialize-javascript">serialize-javascript</a>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/products/[id]/page.tsx"'><code>export default async function Page({ params }) {
  const { id } = await params
  const product = await getProduct(id)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.image,
    description: product.description,
  }

  return (
    &lt;section&gt;
      {/* Add JSON-LD to your page */}
      &lt;script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/&lt;/g, '\\\\u003c'),
        }}
      /&gt;
      {/* ... */}
    &lt;/section&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/products/[id]/page.js"'><code>export default async function Page({ params }) {
  const { id } = await params
  const product = await getProduct(id)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.image,
    description: product.description,
  }

  return (
    &lt;section&gt;
      {/* Add JSON-LD to your page */}
      &lt;script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/&lt;/g, '\\\\u003c'),
        }}
      /&gt;
      {/* ... */}
    &lt;/section&gt;
  )
}</code></pre>
<p>You can validate and test your structured data with the <a href="https://search.google.com/test/rich-results">Rich Results Test</a> for Google or the generic <a href="https://validator.schema.org/">Schema Markup Validator</a>.</p>
<p>You can type your JSON-LD with TypeScript using community packages like <a href="https://www.npmjs.com/package/schema-dts"><code>schema-dts</code></a>:</p>
<pre data-lang="tsx"><code>import { Product, WithContext } from 'schema-dts'

const jsonLd: WithContext&lt;Product&gt; = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'Next.js Sticker',
  image: 'https://nextjs.org/imgs/sticker.png',
  description: 'Dynamic at the speed of static.',
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>The <code>next/script</code> component is optimized for loading and executing JavaScript. Since JSON-LD is structured data, not executable code, a native <code>&lt;script&gt;</code> tag is the right choice here.</p>
</blockquote>
`
})
