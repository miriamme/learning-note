registerDocument("/docs/app/guides/css-in-js", {
  ko: `<blockquote>
<p><strong>Warning:</strong></p>
<p>Server Components 및 Streaming과 같은 새로운 React 기능을 갖춘 CSS-in-JS를 사용하면 concurrent 렌더링을 포함한 React의 최신 버전을 지원할 수 있습니다. <a href="https://react.dev/blog/2022/03/29/react-v18#what-is-concurrent-react">↗ concurrent rendering</a></p>
</blockquote>
<p>다음 라이브러리는 <code>app</code> 디렉터리의 클라이언트 컴포넌트에서 지원됩니다 (alphabetical):</p>
<ul>
<li><a href="https://ant.design/docs/react/use-with-next#using-app-router"><code>ant-design</code></a></li>
<li><a href="https://chakra-ui.com/getting-started/nextjs-app-guide"><code>chakra-ui</code></a></li>
<li><a href="https://react.fluentui.dev/?path=/docs/concepts-developer-server-side-rendering-next-js-appdir-setup--page"><code>@fluentui/react-components</code></a></li>
<li><a href="https://kuma-ui.com"><code>kuma-ui</code></a></li>
<li><a href="https://mui.com/material-ui/guides/next-js-app-router/"><code>@mui/material</code></a></li>
<li><a href="https://mui.com/joy-ui/integrations/next-js-app-router/"><code>@mui/joy</code></a></li>
<li><a href="https://panda-css.com"><code>pandacss</code></a></li>
<li><a href="#/docs/app/guides/css-in-js#styled-jsx"><code>styled-jsx</code></a></li>
<li><a href="#/docs/app/guides/css-in-js#styled-components"><code>styled-components</code></a></li>
<li><a href="https://stylexjs.com"><code>stylex</code></a></li>
<li><a href="https://tamagui.dev/docs/guides/next-js#server-components"><code>tamagui</code></a></li>
<li><a href="https://tss-react.dev/"><code>tss-react</code></a></li>
<li><a href="https://vanilla-extract.style"><code>vanilla-extract</code></a></li>
</ul>
<p>다음은 현재 지원에서 일하고 있습니다.</p>
<ul>
<li><a href="https://github.com/emotion-js/emotion/issues/2928"><code>emotion</code></a></li>
</ul>
<blockquote>
<p>알아 두기</p>
<p>CSS-in-JS 라이브러리를 테스트하고 React 18 기능과 <code>app</code> 디렉터리를 지원하는 라이브러리에 대한 더 많은 예제를 추가할 수 있습니다.</p>
</blockquote>
<h2 id="configuring-css-in-js-in-app"><code>app</code>에서 CSS-in-JS 구성</h2>
<p>CSS-in-JS 구성은 다음과 같은 세 단계의 opt-in 프로세스입니다.</p>
<ol>
<li>렌더링에서 모든 CSS 규칙을 수집하는 스타일 레지스트리.</li>
<li><a href="#/docs/app/api-reference/functions/use-server-inserted-html">useServerInsertedHTML</a> 후크는 사용 가능한 모든 내용의 앞에 규칙을 주사합니다.</li>
<li>초기 서버 측 렌더링 중에 스타일 레지스트리로 앱을 감싸는 클라이언트 컴포넌트.</li>
</ol>
<p>레지스트리가 있는 상태에서 CSS 규칙은 서버 렌더링 HTML의 일부이며, 페이지로드의 unstyled content (FOUC)의 플래시를 방지합니다. <a href="#/docs/app/guides/preventing-flash-before-hydration#css-in-js">↗ flash of unstyled content (FOUC)</a></p>
<h3 id="styled-jsx"><code>styled-jsx</code></h3>
<p>클라이언트 컴포넌트의 <code>styled-jsx</code> 사용은 <code>v5.1.0</code>를 사용해야 합니다. 먼저 새로운 레지스트리를 만듭니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/registry.tsx"'><code>'use client'

import React, { useState } from 'react'
import { useServerInsertedHTML } from 'next/navigation'
import { StyleRegistry, createStyleRegistry } from 'styled-jsx'

export default function StyledJsxRegistry({
  children,
}: {
  children: React.ReactNode
}) {
  // Only create stylesheet once with lazy initial state
  // x-ref: https://reactjs.org/docs/hooks-reference.html#lazy-initial-state
  const [jsxStyleRegistry] = useState(() =&gt; createStyleRegistry())

  useServerInsertedHTML(() =&gt; {
    const styles = jsxStyleRegistry.styles()
    jsxStyleRegistry.flush()
    return &lt;&gt;{styles}&lt;/&gt;
  })

  return &lt;StyleRegistry registry={jsxStyleRegistry}&gt;{children}&lt;/StyleRegistry&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/registry.js"'><code>'use client'

import React, { useState } from 'react'
import { useServerInsertedHTML } from 'next/navigation'
import { StyleRegistry, createStyleRegistry } from 'styled-jsx'

export default function StyledJsxRegistry({ children }) {
  // Only create stylesheet once with lazy initial state
  // x-ref: https://reactjs.org/docs/hooks-reference.html#lazy-initial-state
  const [jsxStyleRegistry] = useState(() =&gt; createStyleRegistry())

  useServerInsertedHTML(() =&gt; {
    const styles = jsxStyleRegistry.styles()
    jsxStyleRegistry.flush()
    return &lt;&gt;{styles}&lt;/&gt;
  })

  return &lt;StyleRegistry registry={jsxStyleRegistry}&gt;{children}&lt;/StyleRegistry&gt;
}</code></pre>
<p>그런 다음 레지스트리와 루트 레이아웃을 감싸십시오. <a href="#/docs/app/api-reference/file-conventions/layout#root-layout">↗ root layout</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import StyledJsxRegistry from './registry'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html&gt;
      &lt;body&gt;
        &lt;StyledJsxRegistry&gt;{children}&lt;/StyledJsxRegistry&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import StyledJsxRegistry from './registry'

export default function RootLayout({ children }) {
  return (
    &lt;html&gt;
      &lt;body&gt;
        &lt;StyledJsxRegistry&gt;{children}&lt;/StyledJsxRegistry&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>예제 보기 <a href="https://github.com/vercel/next.js/tree/canary/examples/with-styled-jsx">↗ View an example here</a></p>
<h3 id="styled-components">스타일링 된 부품</h3>
<p>아래는 <code>styled-components@6</code> 또는 newer를 구성하는 방법의 예입니다.</p>
<p>먼저 <code>next.config.js</code>의 스타일링 컴포넌트를 활성화합니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  compiler: {
    styledComponents: true,
  },
}</code></pre>
<p>그런 다음 <code>styled-components</code> API를 사용하여 렌더링 중에 생성 된 모든 CSS 스타일 규칙을 수집하는 글로벌 레지스트리 컴포넌트를 만들고 그 규칙을 반환하는 기능을 사용합니다. 그런 다음 <code>useServerInsertedHTML</code> 후크를 사용하여 레지스트리에서 수집 한 스타일을 루트 레이아웃의 <code>&lt;head&gt;</code> HTML 태그로 주사하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="lib/registry.tsx"'><code>'use client'

import React, { useState } from 'react'
import { useServerInsertedHTML } from 'next/navigation'
import { ServerStyleSheet, StyleSheetManager } from 'styled-components'

export default function StyledComponentsRegistry({
  children,
}: {
  children: React.ReactNode
}) {
  // Only create stylesheet once with lazy initial state
  // x-ref: https://reactjs.org/docs/hooks-reference.html#lazy-initial-state
  const [styledComponentsStyleSheet] = useState(() =&gt; new ServerStyleSheet())

  useServerInsertedHTML(() =&gt; {
    const styles = styledComponentsStyleSheet.getStyleElement()
    styledComponentsStyleSheet.instance.clearTag()
    return &lt;&gt;{styles}&lt;/&gt;
  })

  if (typeof window !== 'undefined') return &lt;&gt;{children}&lt;/&gt;

  return (
    &lt;StyleSheetManager sheet={styledComponentsStyleSheet.instance}&gt;
      {children}
    &lt;/StyleSheetManager&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="lib/registry.js"'><code>'use client'

import React, { useState } from 'react'
import { useServerInsertedHTML } from 'next/navigation'
import { ServerStyleSheet, StyleSheetManager } from 'styled-components'

export default function StyledComponentsRegistry({ children }) {
  // Only create stylesheet once with lazy initial state
  // x-ref: https://reactjs.org/docs/hooks-reference.html#lazy-initial-state
  const [styledComponentsStyleSheet] = useState(() =&gt; new ServerStyleSheet())

  useServerInsertedHTML(() =&gt; {
    const styles = styledComponentsStyleSheet.getStyleElement()
    styledComponentsStyleSheet.instance.clearTag()
    return &lt;&gt;{styles}&lt;/&gt;
  })

  if (typeof window !== 'undefined') return &lt;&gt;{children}&lt;/&gt;

  return (
    &lt;StyleSheetManager sheet={styledComponentsStyleSheet.instance}&gt;
      {children}
    &lt;/StyleSheetManager&gt;
  )
}</code></pre>
<p>스타일 레지스트리 컴포넌트와 루트 레이아웃의 <code>children</code>을 포장 :</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import StyledComponentsRegistry from './lib/registry'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html&gt;
      &lt;body&gt;
        &lt;StyledComponentsRegistry&gt;{children}&lt;/StyledComponentsRegistry&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import StyledComponentsRegistry from './lib/registry'

export default function RootLayout({ children }) {
  return (
    &lt;html&gt;
      &lt;body&gt;
        &lt;StyledComponentsRegistry&gt;{children}&lt;/StyledComponentsRegistry&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>예제 보기 <a href="https://github.com/vercel/next.js/tree/canary/examples/with-styled-components">↗ View an example here</a></p>
<blockquote>
<p>알아 두기</p>
<ul>
<li>서버 렌더링 중, 스타일은 글로벌 레지스트리로 추출되며 HTML의 <code>&lt;head&gt;</code>에 플러시됩니다. 이 스타일 규칙은 사용 할 수 있는 내용의 앞에 배치됩니다. 앞으로는, 우리는 곧 React 기능을 사용하여 스타일을 주사하는 방법을 결정할 수 있습니다.</li>
<li>스트리밍 중 각 펑크의 스타일은 기존 스타일에 수집되고 부과됩니다. 클라이언트 측 하이드레이션가 완료되면 <code>styled-components</code>은 평소처럼 취해지고 더 역동적인 스타일을 주사합니다.</li>
<li>클라이언트 컴포넌트를 스타일 레지스트리의 최상위에 특히 사용하므로 CSS 규칙을 추출하는 것이 더 효율적입니다. 서버 렌더링에 재 생성 스타일을 방지하고 Server Component payload에서 전송되는 것을 방지합니다.</li>
<li>스타일 컴포넌트 컴파일의 개별 속성을 구성해야 하는 고급 사용 사례를 위해 다음을 읽을 수 있습니다.js 스타일 컴포넌트 API 참조를 더 자세히 알아 보려면. <a href="#/docs/architecture/nextjs-compiler#styled-components">↗ Next.js styled-components API reference</a></li>
</ul>
</blockquote>
`,
  en: `<blockquote>
<p><strong>Warning:</strong></p>
<p>Using CSS-in-JS with newer React features like Server Components and Streaming requires library authors to support the latest version of React, including <a href="https://react.dev/blog/2022/03/29/react-v18#what-is-concurrent-react">concurrent rendering</a>.</p>
</blockquote>
<p>The following libraries are supported in Client Components in the <code>app</code> directory (alphabetical):</p>
<ul>
<li><a href="https://ant.design/docs/react/use-with-next#using-app-router"><code>ant-design</code></a></li>
<li><a href="https://chakra-ui.com/getting-started/nextjs-app-guide"><code>chakra-ui</code></a></li>
<li><a href="https://react.fluentui.dev/?path=/docs/concepts-developer-server-side-rendering-next-js-appdir-setup--page"><code>@fluentui/react-components</code></a></li>
<li><a href="https://kuma-ui.com"><code>kuma-ui</code></a></li>
<li><a href="https://mui.com/material-ui/guides/next-js-app-router/"><code>@mui/material</code></a></li>
<li><a href="https://mui.com/joy-ui/integrations/next-js-app-router/"><code>@mui/joy</code></a></li>
<li><a href="https://panda-css.com"><code>pandacss</code></a></li>
<li><a href="#/docs/app/guides/css-in-js#styled-jsx"><code>styled-jsx</code></a></li>
<li><a href="#/docs/app/guides/css-in-js#styled-components"><code>styled-components</code></a></li>
<li><a href="https://stylexjs.com"><code>stylex</code></a></li>
<li><a href="https://tamagui.dev/docs/guides/next-js#server-components"><code>tamagui</code></a></li>
<li><a href="https://tss-react.dev/"><code>tss-react</code></a></li>
<li><a href="https://vanilla-extract.style"><code>vanilla-extract</code></a></li>
</ul>
<p>The following are currently working on support:</p>
<ul>
<li><a href="https://github.com/emotion-js/emotion/issues/2928"><code>emotion</code></a></li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>We're testing out different CSS-in-JS libraries and we'll be adding more examples for libraries that support React 18 features and/or the <code>app</code> directory.</p>
</blockquote>
<h2 id="configuring-css-in-js-in-app">Configuring CSS-in-JS in <code>app</code></h2>
<p>Configuring CSS-in-JS is a three-step opt-in process that involves:</p>
<ol>
<li>A <strong>style registry</strong> to collect all CSS rules in a render.</li>
<li>The <a href="#/docs/app/api-reference/functions/use-server-inserted-html"><code>useServerInsertedHTML</code></a> hook to inject rules before any content that might use them.</li>
<li>A Client Component that wraps your app with the style registry during initial server-side rendering.</li>
</ol>
<p>With the registry in place, the CSS rules are part of the server-rendered HTML, which prevents a <a href="#/docs/app/guides/preventing-flash-before-hydration#css-in-js">flash of unstyled content (FOUC)</a> on page load.</p>
<h3 id="styled-jsx"><code>styled-jsx</code></h3>
<p>Using <code>styled-jsx</code> in Client Components requires using <code>v5.1.0</code>. First, create a new registry:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/registry.tsx"'><code>'use client'

import React, { useState } from 'react'
import { useServerInsertedHTML } from 'next/navigation'
import { StyleRegistry, createStyleRegistry } from 'styled-jsx'

export default function StyledJsxRegistry({
  children,
}: {
  children: React.ReactNode
}) {
  // Only create stylesheet once with lazy initial state
  // x-ref: https://reactjs.org/docs/hooks-reference.html#lazy-initial-state
  const [jsxStyleRegistry] = useState(() =&gt; createStyleRegistry())

  useServerInsertedHTML(() =&gt; {
    const styles = jsxStyleRegistry.styles()
    jsxStyleRegistry.flush()
    return &lt;&gt;{styles}&lt;/&gt;
  })

  return &lt;StyleRegistry registry={jsxStyleRegistry}&gt;{children}&lt;/StyleRegistry&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/registry.js"'><code>'use client'

import React, { useState } from 'react'
import { useServerInsertedHTML } from 'next/navigation'
import { StyleRegistry, createStyleRegistry } from 'styled-jsx'

export default function StyledJsxRegistry({ children }) {
  // Only create stylesheet once with lazy initial state
  // x-ref: https://reactjs.org/docs/hooks-reference.html#lazy-initial-state
  const [jsxStyleRegistry] = useState(() =&gt; createStyleRegistry())

  useServerInsertedHTML(() =&gt; {
    const styles = jsxStyleRegistry.styles()
    jsxStyleRegistry.flush()
    return &lt;&gt;{styles}&lt;/&gt;
  })

  return &lt;StyleRegistry registry={jsxStyleRegistry}&gt;{children}&lt;/StyleRegistry&gt;
}</code></pre>
<p>Then, wrap your <a href="#/docs/app/api-reference/file-conventions/layout#root-layout">root layout</a> with the registry:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import StyledJsxRegistry from './registry'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html&gt;
      &lt;body&gt;
        &lt;StyledJsxRegistry&gt;{children}&lt;/StyledJsxRegistry&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import StyledJsxRegistry from './registry'

export default function RootLayout({ children }) {
  return (
    &lt;html&gt;
      &lt;body&gt;
        &lt;StyledJsxRegistry&gt;{children}&lt;/StyledJsxRegistry&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><a href="https://github.com/vercel/next.js/tree/canary/examples/with-styled-jsx">View an example here</a>.</p>
<h3 id="styled-components">Styled Components</h3>
<p>Below is an example of how to configure <code>styled-components@6</code> or newer:</p>
<p>First, enable styled-components in <code>next.config.js</code>.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  compiler: {
    styledComponents: true,
  },
}</code></pre>
<p>Then, use the <code>styled-components</code> API to create a global registry component to collect all CSS style rules generated during a render, and a function to return those rules. Then use the <code>useServerInsertedHTML</code> hook to inject the styles collected in the registry into the <code>&lt;head&gt;</code> HTML tag in the root layout.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="lib/registry.tsx"'><code>'use client'

import React, { useState } from 'react'
import { useServerInsertedHTML } from 'next/navigation'
import { ServerStyleSheet, StyleSheetManager } from 'styled-components'

export default function StyledComponentsRegistry({
  children,
}: {
  children: React.ReactNode
}) {
  // Only create stylesheet once with lazy initial state
  // x-ref: https://reactjs.org/docs/hooks-reference.html#lazy-initial-state
  const [styledComponentsStyleSheet] = useState(() =&gt; new ServerStyleSheet())

  useServerInsertedHTML(() =&gt; {
    const styles = styledComponentsStyleSheet.getStyleElement()
    styledComponentsStyleSheet.instance.clearTag()
    return &lt;&gt;{styles}&lt;/&gt;
  })

  if (typeof window !== 'undefined') return &lt;&gt;{children}&lt;/&gt;

  return (
    &lt;StyleSheetManager sheet={styledComponentsStyleSheet.instance}&gt;
      {children}
    &lt;/StyleSheetManager&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="lib/registry.js"'><code>'use client'

import React, { useState } from 'react'
import { useServerInsertedHTML } from 'next/navigation'
import { ServerStyleSheet, StyleSheetManager } from 'styled-components'

export default function StyledComponentsRegistry({ children }) {
  // Only create stylesheet once with lazy initial state
  // x-ref: https://reactjs.org/docs/hooks-reference.html#lazy-initial-state
  const [styledComponentsStyleSheet] = useState(() =&gt; new ServerStyleSheet())

  useServerInsertedHTML(() =&gt; {
    const styles = styledComponentsStyleSheet.getStyleElement()
    styledComponentsStyleSheet.instance.clearTag()
    return &lt;&gt;{styles}&lt;/&gt;
  })

  if (typeof window !== 'undefined') return &lt;&gt;{children}&lt;/&gt;

  return (
    &lt;StyleSheetManager sheet={styledComponentsStyleSheet.instance}&gt;
      {children}
    &lt;/StyleSheetManager&gt;
  )
}</code></pre>
<p>Wrap the <code>children</code> of the root layout with the style registry component:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import StyledComponentsRegistry from './lib/registry'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html&gt;
      &lt;body&gt;
        &lt;StyledComponentsRegistry&gt;{children}&lt;/StyledComponentsRegistry&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import StyledComponentsRegistry from './lib/registry'

export default function RootLayout({ children }) {
  return (
    &lt;html&gt;
      &lt;body&gt;
        &lt;StyledComponentsRegistry&gt;{children}&lt;/StyledComponentsRegistry&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><a href="https://github.com/vercel/next.js/tree/canary/examples/with-styled-components">View an example here</a>.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>During server rendering, styles will be extracted to a global registry and flushed to the <code>&lt;head&gt;</code> of your HTML. This ensures the style rules are placed before any content that might use them. In the future, we may use an upcoming React feature to determine where to inject the styles.</li>
<li>During streaming, styles from each chunk will be collected and appended to existing styles. After client-side hydration is complete, <code>styled-components</code> will take over as usual and inject any further dynamic styles.</li>
<li>We specifically use a Client Component at the top level of the tree for the style registry because it's more efficient to extract CSS rules this way. It avoids re-generating styles on subsequent server renders, and prevents them from being sent in the Server Component payload.</li>
<li>For advanced use cases where you need to configure individual properties of styled-components compilation, you can read our <a href="#/docs/architecture/nextjs-compiler#styled-components">Next.js styled-components API reference</a> to learn more.</li>
</ul>
</blockquote>
`
})
