registerDocument("/docs/pages/api-reference/components/form", {
  ko: `<p><code>&lt;Form&gt;</code> 컴포넌트는 HTML <code>&lt;form&gt;</code> 요소를 확장하여 클라이언트 측 내비게이션을 제출하고 진보적 향상을 제공합니다.</p>
<p>위의 달성에 필요한 보일러판 코드를 감소로 URL 검색 패러글을 업데이트하는 형태로 유용합니다.</p>
<p>기본 사용법</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="/ui/search.tsx"'><code>import Form from 'next/form'

export default function Page() {
  return (
    &lt;Form action="/search"&gt;
      {/* On submission, the input value will be appended to
          the URL, e.g. /search?query=abc */}
      &lt;input name="query" /&gt;
      &lt;button type="submit"&gt;Submit&lt;/button&gt;
    &lt;/Form&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="/ui/search.js"'><code>import Form from 'next/form'

export default function Search() {
  return (
    &lt;Form action="/search"&gt;
      {/* On submission, the input value will be appended to
          the URL, e.g. /search?query=abc */}
      &lt;input name="query" /&gt;
      &lt;button type="submit"&gt;Submit&lt;/button&gt;
    &lt;/Form&gt;
  )
}</code></pre>
<h2 id="reference">레퍼런스</h2>
<p><code>&lt;Form&gt;</code> 컴포넌트의 동작은 <code>action</code> prop이 <code>string</code> 또는 <code>function</code>를 통과했는지 여부에 따라 달라집니다.</p>
<ul>
<li><code>action</code>이 문자열이면 <code>&lt;Form&gt;</code>가 <code>GET</code> 메소드를 사용하는 네이티브 HTML 양식과 같이 동작합니다. 양식 데이터는 검색 파라셈으로 URL로 인코딩되며, 양식이 제출되면 지정된 URL로 이동합니다. 또한 Next.js:<ul>
<li>양식이 제출되면 전체 페이지 재로드 대신 클라이언트 측 내비게이션을 수행합니다. 이 유지는 공유 UI 및 클라이언트 측 상태를 유지합니다. <a href="#/docs/app/getting-started/linking-and-navigating#client-side-transitions">↗ client-side navigation</a></li>
</ul>
</li>
</ul>
<h3 id="action-string-props"><code>action</code> (문자) 버팀대</h3>
<p><code>action</code>이 문자열이면 <code>&lt;Form&gt;</code> 컴포넌트는 다음과 같은 props를 지원합니다.</p>
<table>
<thead>
<tr>
<th>Prop</th>
<th>예제</th>
<th>타입</th>
<th>필수</th>
</tr>
</thead>
<tbody><tr>
<td><code>action</code></td>
<td><code>action="/search"</code></td>
<td><code>string</code> (URL 또는 상대 경로)</td>
<td>예</td>
</tr>
<tr>
<td><code>replace</code></td>
<td><code>replace={false}</code></td>
<td><code>boolean</code></td>
<td>-</td>
</tr>
<tr>
<td><code>scroll</code></td>
<td><code>scroll={true}</code></td>
<td><code>boolean</code></td>
<td>-</td>
</tr>
</tbody></table>
<ul>
<li><code>action</code>: 양식이 제출될 때 탐색하는 URL 또는 경로.<ul>
<li>빈 문자열 <code>""</code>은 업데이트 된 검색 퍼머와 동일한 경로로 탐색합니다.</li>
</ul>
</li>
<li><code>replace</code>: 브라우저의 역사 스택에 새로운 것을 밀어 대신 현재 역사 상태를 대체합니다. 기본값은 <code>false</code>입니다. <a href="https://developer.mozilla.org/en-US/docs/Web/API/History_API">↗ browser's history</a></li>
<li><code>scroll</code>: 항법 도중 <code>scroll</code> 행동을 통제하십시오. <code>true</code>에 과태, 이것은 새로운 경로의 정상에 <code>scroll</code>를 의미하고, 앞으로 항법을 위한 <code>scroll</code> 위치를 유지합니다.</li>
</ul>
<h3 id="caveats">동굴</h3>
<ul>
<li><code>onSubmit</code>: 형식 제출 논리를 처리하는 데 사용할 수 있습니다. 그러나 <code>event.preventDefault()</code> 호출은 지정된 URL에 탐색와 <code>&lt;Form&gt;</code> 행동을 override합니다.</li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form#method">method</a>, <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form#enctype">encType</a>, <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form#target">target</a>: <code>&lt;Form&gt;</code> 동작을 무시하는 것과 같이 지원되지 않습니다.<ul>
<li><code>formMethod</code>, <code>formEncType</code>, <code>formTarget</code>는 <code>method</code>, <code>encType</code> 및 <code>target</code>의 prop을 각각 과도하게 활용할 수 있으며, 이를 사용하여 기본 브라우저 행동으로 삭제됩니다.</li>
<li>이 props를 사용해야 하는 경우, 대신 HTML <code>&lt;form&gt;</code> 요소를 사용합니다.</li>
</ul>
</li>
<li><code>&lt;input type="file"&gt;</code>: <code>action</code>가 문자열이 파일 객체 대신 파일 이름을 제출함으로써 브라우저 동작에 일치할 때 입력 유형을 사용하여.</li>
</ul>
`,
  en: `<p>The <code>&lt;Form&gt;</code> component extends the HTML <code>&lt;form&gt;</code> element to provide  <strong>client-side navigation</strong> on submission, and <strong>progressive enhancement</strong>.</p>
<p>It's useful for forms that update URL search params as it reduces the boilerplate code needed to achieve the above.</p>
<p>Basic usage:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="/ui/search.tsx"'><code>import Form from 'next/form'

export default function Page() {
  return (
    &lt;Form action="/search"&gt;
      {/* On submission, the input value will be appended to
          the URL, e.g. /search?query=abc */}
      &lt;input name="query" /&gt;
      &lt;button type="submit"&gt;Submit&lt;/button&gt;
    &lt;/Form&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="/ui/search.js"'><code>import Form from 'next/form'

export default function Search() {
  return (
    &lt;Form action="/search"&gt;
      {/* On submission, the input value will be appended to
          the URL, e.g. /search?query=abc */}
      &lt;input name="query" /&gt;
      &lt;button type="submit"&gt;Submit&lt;/button&gt;
    &lt;/Form&gt;
  )
}</code></pre>
<h2 id="reference">Reference</h2>
<p>The behavior of the <code>&lt;Form&gt;</code> component depends on whether the <code>action</code> prop is passed a <code>string</code> or <code>function</code>.</p>
<ul>
<li>When <code>action</code> is a <strong>string</strong>, the <code>&lt;Form&gt;</code> behaves like a native HTML form that uses a <strong><code>GET</code></strong> method. The form data is encoded into the URL as search params, and when the form is submitted, it navigates to the specified URL. In addition, Next.js:<ul>
<li>Performs a <a href="#/docs/app/getting-started/linking-and-navigating#client-side-transitions">client-side navigation</a> instead of a full page reload when the form is submitted. This retains shared UI and client-side state.</li>
</ul>
</li>
</ul>
<h3 id="action-string-props"><code>action</code> (string) Props</h3>
<p>When <code>action</code> is a string, the <code>&lt;Form&gt;</code> component supports the following props:</p>
<table>
<thead>
<tr>
<th>Prop</th>
<th>Example</th>
<th>Type</th>
<th>Required</th>
</tr>
</thead>
<tbody><tr>
<td><code>action</code></td>
<td><code>action="/search"</code></td>
<td><code>string</code> (URL or relative path)</td>
<td>Yes</td>
</tr>
<tr>
<td><code>replace</code></td>
<td><code>replace={false}</code></td>
<td><code>boolean</code></td>
<td>-</td>
</tr>
<tr>
<td><code>scroll</code></td>
<td><code>scroll={true}</code></td>
<td><code>boolean</code></td>
<td>-</td>
</tr>
</tbody></table>
<ul>
<li><strong><code>action</code></strong>: The URL or path to navigate to when the form is submitted.<ul>
<li>An empty string <code>""</code> will navigate to the same route with updated search params.</li>
</ul>
</li>
<li><strong><code>replace</code></strong>: Replaces the current history state instead of pushing a new one to the <a href="https://developer.mozilla.org/en-US/docs/Web/API/History_API">browser's history</a> stack. Default is <code>false</code>.</li>
<li><strong><code>scroll</code></strong>: Controls the scroll behavior during navigation. Defaults to <code>true</code>, this means it will scroll to the top of the new route, and maintain the scroll position for backwards and forwards navigation.</li>
</ul>
<h3 id="caveats">Caveats</h3>
<ul>
<li><strong><code>onSubmit</code></strong>: Can be used to handle form submission logic. However, calling <code>event.preventDefault()</code> will override <code>&lt;Form&gt;</code> behavior such as navigating to the specified URL.</li>
<li><strong><a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form#method"><code>method</code></a>, <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form#enctype"><code>encType</code></a>, <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form#target"><code>target</code></a></strong>: Are not supported as they override <code>&lt;Form&gt;</code> behavior.<ul>
<li>Similarly, <code>formMethod</code>, <code>formEncType</code>, and <code>formTarget</code> can be used to override the <code>method</code>, <code>encType</code>, and <code>target</code> props respectively, and using them will fallback to native browser behavior.</li>
<li>If you need to use these props, use the HTML <code>&lt;form&gt;</code> element instead.</li>
</ul>
</li>
<li><strong><code>&lt;input type="file"&gt;</code></strong>: Using this input type when the <code>action</code> is a string will match browser behavior by submitting the filename instead of the file object.</li>
</ul>
`
})
