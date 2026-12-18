registerDocument("/docs/pages/guides/css-in-js", {
  ko: `<p>예제</p>
<ul>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/with-styled-jsx">Styled JSX</a></li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/with-styled-components">스타일링 된 부품</a></li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/with-emotion">Emotion</a></li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/with-linaria">Linaria</a></li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/with-fela">Fela</a></li>
</ul>
<p>기존 CSS-in-JS 솔루션도 사용할 수 있습니다. 가장 간단한 것은 인라인 스타일입니다.</p>
<pre data-lang="jsx"><code>function HiThere() {
  return &lt;p style={{ color: 'red' }}&gt;hi there&lt;/p&gt;
}

export default HiThere</code></pre>
<p>우리는 분리 된 스코프 CSS에 대한 지원을 제공하기 위해 <a href="https://github.com/vercel/styled-jsx">styled-jsx</a>를 묶었습니다. 이 목표는 불행히도 서버 렌더링을 지원하지 않는 웹 컴포넌트와 유사한 "shadow CSS"를 지원하고 JS 전용입니다. <a href="https://github.com/w3c/webcomponents/issues/71">↗ do not support server-rendering and are JS-only</a></p>
<p>다른 인기 CSS-in-JS 솔루션에 대한 위의 예제를 참조하십시오 (스타일 컴포넌트와 같습니다).</p>
<p><code>styled-jsx</code>을 사용하는 컴포넌트는 다음과 같습니다.</p>
<pre data-lang="jsx"><code>function HelloWorld() {
  return (
    &lt;div&gt;
      Hello world
      &lt;p&gt;scoped!&lt;/p&gt;
      &lt;style jsx&gt;{\`
        p {
          color: blue;
        }
        div {
          background: red;
        }
        @media (max-width: 600px) {
          div {
            background: blue;
          }
        }
      \`}&lt;/style&gt;
      &lt;style global jsx&gt;{\`
        body {
          background: black;
        }
      \`}&lt;/style&gt;
    &lt;/div&gt;
  )
}

export default HelloWorld</code></pre>
<p>더 많은 예제에 대한 styled-jsx 문서를 참조하십시오. <a href="https://github.com/vercel/styled-jsx">↗ styled-jsx documentation</a></p>
<h3 id="disabling-javascript">JavaScript licenses API 웹 사이트</h3>
<p>예, CSS를 사용하지 않으면 생산 빌드 (<code>next start</code>)에 여전히로드됩니다. 개발 중, 우리는 빠른 새로 고침으로 최고의 개발자 경험을 제공하기 위해 JavaScript를해야 합니다. <a href="https://nextjs.org/blog/next-9-4#fast-refresh">↗ Fast Refresh</a></p>
`,
  en: `<p><strong>Examples</strong></p>
<ul>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/with-styled-jsx">Styled JSX</a></li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/with-styled-components">Styled Components</a></li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/with-emotion">Emotion</a></li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/with-linaria">Linaria</a></li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/with-fela">Fela</a></li>
</ul>
<p>It's possible to use any existing CSS-in-JS solution. The simplest one is inline styles:</p>
<pre data-lang="jsx"><code>function HiThere() {
  return &lt;p style={{ color: 'red' }}&gt;hi there&lt;/p&gt;
}

export default HiThere</code></pre>
<p>We bundle <a href="https://github.com/vercel/styled-jsx">styled-jsx</a> to provide support for isolated scoped CSS.
The aim is to support "shadow CSS" similar to Web Components, which unfortunately <a href="https://github.com/w3c/webcomponents/issues/71">do not support server-rendering and are JS-only</a>.</p>
<p>See the above examples for other popular CSS-in-JS solutions (like Styled Components).</p>
<p>A component using <code>styled-jsx</code> looks like this:</p>
<pre data-lang="jsx"><code>function HelloWorld() {
  return (
    &lt;div&gt;
      Hello world
      &lt;p&gt;scoped!&lt;/p&gt;
      &lt;style jsx&gt;{\`
        p {
          color: blue;
        }
        div {
          background: red;
        }
        @media (max-width: 600px) {
          div {
            background: blue;
          }
        }
      \`}&lt;/style&gt;
      &lt;style global jsx&gt;{\`
        body {
          background: black;
        }
      \`}&lt;/style&gt;
    &lt;/div&gt;
  )
}

export default HelloWorld</code></pre>
<p>Please see the <a href="https://github.com/vercel/styled-jsx">styled-jsx documentation</a> for more examples.</p>
<h3 id="disabling-javascript">Disabling JavaScript</h3>
<p>Yes, if you disable JavaScript the CSS will still be loaded in the production build (<code>next start</code>). During development, we require JavaScript to be enabled to provide the best developer experience with <a href="https://nextjs.org/blog/next-9-4#fast-refresh">Fast Refresh</a>.</p>
`
})
