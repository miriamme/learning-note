registerDocument("/docs/app/api-reference/functions/unstable_rethrow", {
  ko: `<blockquote>
<p>이 기능은 현재 변경할 수 없으며, 생산에 권장되지 않습니다. <a href="https://github.com/vercel/next.js/issues">GitHub</a>에서 피드백을 아웃하고 공유하십시오.</p>
</blockquote>
<p><code>unstable_rethrow</code>은 애플리케이션 코드에서 오류를 처리하려고 시도 할 때 Next.js에 의해 발생 내부 오류를 피하기 위해 사용될 수 있습니다.</p>
<p>예를 들어, <code>notFound</code> 함수를 호출하면 내부 Next.js 오류를 발생시키고 <a href="#/docs/app/api-reference/file-conventions/not-found">not-found.js</a> 컴포넌트를 렌더링합니다. 그러나 <code>try/catch</code> 문의 <code>try</code> 블록 내부에 사용되면 오류가 붙지며 <code>not-found.js</code>를 렌더링하는 것을 방지합니다.</p>
<pre data-lang='tsx title="@/app/ui/component.tsx"'><code>import { notFound } from 'next/navigation'

export default async function Page() {
  try {
    const post = await fetch('https://.../posts/1').then((res) =&gt; {
      if (res.status === 404) notFound()
      if (!res.ok) throw new Error(res.statusText)
      return res.json()
    })
  } catch (err) {
    console.error(err)
  }
}</code></pre>
<p><code>unstable_rethrow</code> API를 사용하여 내부 오류를 재 수정하고 예상된 행동을 계속할 수 있습니다.</p>
<pre data-lang='tsx title="@/app/ui/component.tsx"'><code>import { notFound, unstable_rethrow } from 'next/navigation'

export default async function Page() {
  try {
    const post = await fetch('https://.../posts/1').then((res) =&gt; {
      if (res.status === 404) notFound()
      if (!res.ok) throw new Error(res.statusText)
      return res.json()
    })
  } catch (err) {
    unstable_rethrow(err)
    console.error(err)
  }
}</code></pre>
<p>다음 Next.js APIs는 다음의 .js 자체로 재성장하고 처리해야 오류를 던졌습니다.</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/not-found"><code>notFound()</code></a></li>
<li><a href="#/docs/app/guides/redirecting#redirect-function"><code>redirect()</code></a></li>
<li><a href="#/docs/app/guides/redirecting#permanentredirect-function"><code>permanentRedirect()</code></a></li>
</ul>
<p>경로를 설정하면 static이 아닌 오류를 던지고, 요청시 API 호출은 개발자가 잡을 수없는 오류를 던집니다. Partial Prerendering (PPR)이 행동에 영향을 미치는 주의. 이러한 API</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/cookies"><code>cookies</code></a></li>
<li><a href="#/docs/app/api-reference/functions/headers"><code>headers</code></a></li>
<li><a href="#/docs/app/api-reference/file-conventions/page#searchparams-optional"><code>searchParams</code></a></li>
<li><code>fetch(..., { cache: 'no-store' })</code></li>
<li><code>fetch(..., { next: { revalidate: 0 } })</code></li>
</ul>
<blockquote>
<p>알아 두기</p>
<ul>
<li>이 방법은 캐치 블록의 상단에 호출되어야하며, 오류 객체를 유일한 인수로 전달합니다. 또한 약속의 <code>.catch</code> 핸들러 내에서도 사용할 수 있습니다.</li>
<li>API 호출을 캡슐화하고 콜러를 예외로 처리 할 수 있다면 <code>unstable_rethrow</code>을 사용하여 피할 수 있습니다.</li>
<li>캡처 예외가 두 애플리케이션 오류 및 프레임워크 제어 예외 (<code>redirect()</code> 또는 <code>notFound()</code>와 같은)를 포함 할 수 있다면 <code>unstable_rethrow</code> 만 사용하십시오.</li>
<li>모든 리소스 정리 (클립 간격, 타이머, 등)는 <code>unstable_rethrow</code> 또는 <code>finally</code> 블록 내에서 호출하기 전에 발생해야 할 것입니다.</li>
</ul>
</blockquote>
`,
  en: `<blockquote>
<p>This feature is currently unstable and subject to change, it’s not recommended for production. Try it out and share your feedback on <a href="https://github.com/vercel/next.js/issues">GitHub</a>.</p>
</blockquote>
<p><code>unstable_rethrow</code> can be used to avoid catching internal errors thrown by Next.js when attempting to handle errors thrown in your application code.</p>
<p>For example, calling the <code>notFound</code> function will throw an internal Next.js error and render the <a href="#/docs/app/api-reference/file-conventions/not-found"><code>not-found.js</code></a> component. However, if used inside the <code>try</code> block of a <code>try/catch</code> statement, the error will be caught, preventing <code>not-found.js</code> from rendering:</p>
<pre data-lang='tsx title="@/app/ui/component.tsx"'><code>import { notFound } from 'next/navigation'

export default async function Page() {
  try {
    const post = await fetch('https://.../posts/1').then((res) =&gt; {
      if (res.status === 404) notFound()
      if (!res.ok) throw new Error(res.statusText)
      return res.json()
    })
  } catch (err) {
    console.error(err)
  }
}</code></pre>
<p>You can use <code>unstable_rethrow</code> API to re-throw the internal error and continue with the expected behavior:</p>
<pre data-lang='tsx title="@/app/ui/component.tsx"'><code>import { notFound, unstable_rethrow } from 'next/navigation'

export default async function Page() {
  try {
    const post = await fetch('https://.../posts/1').then((res) =&gt; {
      if (res.status === 404) notFound()
      if (!res.ok) throw new Error(res.statusText)
      return res.json()
    })
  } catch (err) {
    unstable_rethrow(err)
    console.error(err)
  }
}</code></pre>
<p>The following Next.js APIs rely on throwing an error which should be rethrown and handled by Next.js itself:</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/not-found"><code>notFound()</code></a></li>
<li><a href="#/docs/app/guides/redirecting#redirect-function"><code>redirect()</code></a></li>
<li><a href="#/docs/app/guides/redirecting#permanentredirect-function"><code>permanentRedirect()</code></a></li>
</ul>
<p>If a route segment is marked to throw an error unless it's static, a Request-time API call will also throw an error that should similarly not be caught by the developer. Note that Partial Prerendering (PPR) affects this behavior as well. These APIs are:</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/cookies"><code>cookies</code></a></li>
<li><a href="#/docs/app/api-reference/functions/headers"><code>headers</code></a></li>
<li><a href="#/docs/app/api-reference/file-conventions/page#searchparams-optional"><code>searchParams</code></a></li>
<li><code>fetch(..., { cache: 'no-store' })</code></li>
<li><code>fetch(..., { next: { revalidate: 0 } })</code></li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>This method should be called at the top of the catch block, passing the error object as its only argument. It can also be used within a <code>.catch</code> handler of a promise.</li>
<li>You may be able to avoid using <code>unstable_rethrow</code> if you encapsulate your API calls that throw and let the <strong>caller</strong> handle the exception.</li>
<li>Only use <code>unstable_rethrow</code> if your caught exceptions may include both application errors and framework-controlled exceptions (like <code>redirect()</code> or <code>notFound()</code>).</li>
<li>Any resource cleanup (like clearing intervals, timers, etc) would have to either happen prior to the call to <code>unstable_rethrow</code> or within a <code>finally</code> block.</li>
</ul>
</blockquote>
`
})
