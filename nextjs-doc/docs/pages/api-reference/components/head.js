registerDocument("/docs/pages/api-reference/components/head", {
  ko: `<p>페이지의 <code>head</code>에 appending 엘리먼트를 위한 내장 컴포넌트를 노출합니다.</p>
<pre data-lang="jsx"><code>import Head from 'next/head'

function IndexPage() {
  return (
    &lt;div&gt;
      &lt;Head&gt;
        &lt;title&gt;My page title&lt;/title&gt;
      &lt;/Head&gt;
      &lt;p&gt;Hello world!&lt;/p&gt;
    &lt;/div&gt;
  )
}

export default IndexPage</code></pre>
<h2 id="avoid-duplicated-tags">중복 태그를 피하는 것</h2>
<p><code>head</code>의 중복 태그를 피하려면 <code>key</code> 속성을 사용할 수 있습니다. 태그가 한 번 렌더링되도록 다음 예에서 :</p>
<pre data-lang="jsx"><code>import Head from 'next/head'

function IndexPage() {
  return (
    &lt;div&gt;
      &lt;Head&gt;
        &lt;title&gt;My page title&lt;/title&gt;
        &lt;meta property="og:title" content="My page title" key="title" /&gt;
      &lt;/Head&gt;
      &lt;Head&gt;
        &lt;meta property="og:title" content="My new title" key="title" /&gt;
      &lt;/Head&gt;
      &lt;p&gt;Hello world!&lt;/p&gt;
    &lt;/div&gt;
  )
}

export default IndexPage</code></pre>
<p>이 경우 두 번째 <code>&lt;meta property="og:title" /&gt;</code> 만 렌더링됩니다. <code>meta</code> 태그가 중복 <code>key</code> 속성을 자동으로 처리됩니다.</p>
<blockquote>
<p>알아 두기</p>
<p><code>&lt;title&gt;</code> 및 <code>&lt;base&gt;</code> 태그는 다음의 중복을 자동으로 체크하므로, 키를 사용하여이 태그에 필요하지 않습니다.</p>
</blockquote>
<blockquote>
<p><code>head</code>의 내용은 컴포넌트를 해제하여 각 페이지를 완전히 정의하여 다른 페이지가 추가 된 것에 대해 가정하지 않고 <code>head</code>에 필요한 것을 정의합니다.</p>
</blockquote>
<h2 id="use-minimal-nesting">최소 배열 사용</h2>
<p><code>title</code>, <code>meta</code> 또는 다른 요소 (예 : <code>script</code>) <code>Head</code> 요소의 직접 children로 포함하거나 <code>&lt;React.Fragment&gt;</code> 또는 배열의 최대 1 레벨로 감싸는 경우 태그가 클라이언트 측 탐색에 올바르게 선택되지 않습니다.</p>
<h2 id="use-nextscript-for-scripts">스크립트에 <code>next/script</code>을 사용</h2>
<p><a href="#/docs/pages/guides/scripts">next/script</a> 대신 <code>&lt;script&gt;</code>를 <code>next/head</code>로 만들 수 있습니다.</p>
<h2 id="no-html-or-body-tags"><code>html</code> 또는 <code>body</code> 태그 없음</h2>
<p><code>&lt;Head&gt;</code>을 <code>&lt;html&gt;</code> 또는 <code>&lt;body&gt;</code> 태그에 설정할 수 없습니다. 이것은 <code>next-head-count is missing</code> 오류로 발생합니다. <code>next/head</code>는 HTML <code>&lt;head&gt;</code> 태그 내부에서만 태그를 처리 할 수 있습니다.</p>
`,
  en: `<p>We expose a built-in component for appending elements to the <code>head</code> of the page:</p>
<pre data-lang="jsx"><code>import Head from 'next/head'

function IndexPage() {
  return (
    &lt;div&gt;
      &lt;Head&gt;
        &lt;title&gt;My page title&lt;/title&gt;
      &lt;/Head&gt;
      &lt;p&gt;Hello world!&lt;/p&gt;
    &lt;/div&gt;
  )
}

export default IndexPage</code></pre>
<h2 id="avoid-duplicated-tags">Avoid duplicated tags</h2>
<p>To avoid duplicate tags in your <code>head</code> you can use the <code>key</code> property, which will make sure the tag is only rendered once, as in the following example:</p>
<pre data-lang="jsx"><code>import Head from 'next/head'

function IndexPage() {
  return (
    &lt;div&gt;
      &lt;Head&gt;
        &lt;title&gt;My page title&lt;/title&gt;
        &lt;meta property="og:title" content="My page title" key="title" /&gt;
      &lt;/Head&gt;
      &lt;Head&gt;
        &lt;meta property="og:title" content="My new title" key="title" /&gt;
      &lt;/Head&gt;
      &lt;p&gt;Hello world!&lt;/p&gt;
    &lt;/div&gt;
  )
}

export default IndexPage</code></pre>
<p>In this case only the second <code>&lt;meta property="og:title" /&gt;</code> is rendered. <code>meta</code> tags with duplicate <code>key</code> attributes are automatically handled.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>&lt;title&gt;</code> and <code>&lt;base&gt;</code> tags are automatically checked for duplicates by Next.js, so using key is not necessary for these tags.</p>
</blockquote>
<blockquote>
<p>The contents of <code>head</code> get cleared upon unmounting the component, so make sure each page completely defines what it needs in <code>head</code>, without making assumptions about what other pages added.</p>
</blockquote>
<h2 id="use-minimal-nesting">Use minimal nesting</h2>
<p><code>title</code>, <code>meta</code> or any other elements (e.g. <code>script</code>) need to be contained as <strong>direct</strong> children of the <code>Head</code> element,
or wrapped into maximum one level of <code>&lt;React.Fragment&gt;</code> or arrays—otherwise the tags won't be correctly picked up on client-side navigations.</p>
<h2 id="use-nextscript-for-scripts">Use <code>next/script</code> for scripts</h2>
<p>We recommend using <a href="#/docs/pages/guides/scripts"><code>next/script</code></a> in your component instead of manually creating a <code>&lt;script&gt;</code> in <code>next/head</code>.</p>
<h2 id="no-html-or-body-tags">No <code>html</code> or <code>body</code> tags</h2>
<p>You <strong>cannot</strong> use <code>&lt;Head&gt;</code> to set attributes on <code>&lt;html&gt;</code> or <code>&lt;body&gt;</code> tags. This will result in an <code>next-head-count is missing</code> error. <code>next/head</code> can only handle tags inside the HTML <code>&lt;head&gt;</code> tag.</p>
`
})
