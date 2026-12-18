registerDocument("/docs/pages/api-reference/config/next-config-js/reactStrictMode", {
  ko: `<blockquote>
<p>알아 두기</p>
<p>Next.js 13.5.1 이후, Strict Mode는 <code>app</code> 라우터와 기본적으로 <code>true</code>이므로 <code>pages</code>에 필요한 구성이 필요합니다. <code>reactStrictMode: false</code>을 설정하여 Strict Mode를 비활성화 할 수 있습니다.</p>
</blockquote>
<blockquote>
<p><strong>Suggested:</strong></p>
<p>우리는 당신이 React의 미래에 대한 애플리케이션을 더 나은하기 위해 Next.js 애플리케이션에 Strict 모드를 활성화 할 수 있습니다.</p>
</blockquote>
<p>React의 <a href="https://react.dev/reference/react/StrictMode">Strict Mode</a>는 애플리케이션의 잠재적인 문제를 강조하는 개발 모드만 제공합니다. 그것은 안전한 라이프사이클, 레거시 API 사용 및 다른 기능의 수를 식별하는 데 도움이 됩니다.</p>
<p>Next.js 런타임은 Strict Mode-compliant입니다. Strict Mode에 선택하기 위해서는 <code>next.config.js</code>의 다음 옵션을 구성합니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  reactStrictMode: true,
}</code></pre>
<p>만약 당신이 또는 당신의 팀이 전체 애플리케이션에 엄격한 모드를 사용할 준비가되지 않은 경우, 그게 OK! 당신은 <code>&lt;React.StrictMode&gt;</code>을 사용하여 페이지에 의해 페이지 기반에 incrementally migrate 할 수 있습니다.</p>
`,
  en: `<blockquote>
<p><strong>Good to know:</strong></p>
<p>Since Next.js 13.5.1, Strict Mode is <code>true</code> by default with <code>app</code> router, so the above configuration is only necessary for <code>pages</code>. You can still disable Strict Mode by setting <code>reactStrictMode: false</code>.</p>
</blockquote>
<blockquote>
<p><strong>Suggested:</strong></p>
<p>We strongly suggest you enable Strict Mode in your Next.js application to better prepare your application for the future of React.</p>
</blockquote>
<p>React's <a href="https://react.dev/reference/react/StrictMode">Strict Mode</a> is a development mode only feature for highlighting potential problems in an application. It helps to identify unsafe lifecycles, legacy API usage, and a number of other features.</p>
<p>The Next.js runtime is Strict Mode-compliant. To opt-in to Strict Mode, configure the following option in your <code>next.config.js</code>:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  reactStrictMode: true,
}</code></pre>
<p>If you or your team are not ready to use Strict Mode in your entire application, that's OK! You can incrementally migrate on a page-by-page basis using <code>&lt;React.StrictMode&gt;</code>.</p>
`
})
