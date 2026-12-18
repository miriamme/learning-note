registerDocument("/docs/app/api-reference/config/next-config-js/env", {
  ko: `<blockquote>
<p>이것은 레거시 API이고 더 이상 추천되지 않습니다. 그것은 아직도 뒤에 오는 겸용성을 위해 지원됩니다.</p>
</blockquote>
<blockquote>
<p><a href="https://nextjs.org/blog/next-9-4">Next.js 9.4</a>의 릴리스부터 이제 환경 변수를 추가하기 위해 더 직관적이고 인체 공학적 경험을 가지고 있습니다. 시도하십시오! <a href="#/docs/app/guides/environment-variables">↗ adding environment variables</a></p>
</blockquote>
<blockquote>
<p>알아 두기</p>
<p>이 방법으로 지정된 환경 변수는 항상 JavaScript 번들에 포함되어 있으며 <code>NEXT_PUBLIC_</code>과 환경 변수 이름을 접목하면 환경이나 .env 파일을 통해 지정할 때 효과가 있습니다. <a href="#/docs/app/guides/environment-variables">↗ through the environment or .env files</a></p>
</blockquote>
<p>JavaScript 번들에 환경 변수를 추가하려면, <code>next.config.js</code>을 열고 <code>env</code> 구성을 추가하십시오.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  env: {
    customKey: 'my-value',
  },
}</code></pre>
<p>이제 코드에서 <code>process.env.customKey</code>에 액세스 할 수 있습니다. 예를 들어:</p>
<pre data-lang="jsx"><code>function Page() {
  return &lt;h1&gt;The value of customKey is: {process.env.customKey}&lt;/h1&gt;
}

export default Page</code></pre>
<p>Next.js는 <code>process.env.customKey</code>을 빌드 시간에 <code>'my-value'</code>로 교체합니다. 웹팩 <a href="https://webpack.js.org/plugins/define-plugin/">DefinePlugin</a>의 성격으로 인해 <code>process.env</code> 변수를 분리하려고 합니다.</p>
<p>예를 들어, 다음 줄</p>
<pre data-lang="jsx"><code>return &lt;h1&gt;The value of customKey is: {process.env.customKey}&lt;/h1&gt;</code></pre>
<p>끝낼 것:</p>
<pre data-lang="jsx"><code>return &lt;h1&gt;The value of customKey is: {'my-value'}&lt;/h1&gt;</code></pre>
`,
  en: `<blockquote>
<p>This is a legacy API and no longer recommended. It’s still supported for backward compatibility.</p>
</blockquote>
<blockquote>
<p>Since the release of <a href="https://nextjs.org/blog/next-9-4">Next.js 9.4</a> we now have a more intuitive and ergonomic experience for <a href="#/docs/app/guides/environment-variables">adding environment variables</a>. Give it a try!</p>
</blockquote>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>environment variables specified in this way will <strong>always</strong> be included in the JavaScript bundle, prefixing the environment variable name with <code>NEXT_PUBLIC_</code> only has an effect when specifying them <a href="#/docs/app/guides/environment-variables">through the environment or .env files</a>.</p>
</blockquote>
<p>To add environment variables to the JavaScript bundle, open <code>next.config.js</code> and add the <code>env</code> config:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  env: {
    customKey: 'my-value',
  },
}</code></pre>
<p>Now you can access <code>process.env.customKey</code> in your code. For example:</p>
<pre data-lang="jsx"><code>function Page() {
  return &lt;h1&gt;The value of customKey is: {process.env.customKey}&lt;/h1&gt;
}

export default Page</code></pre>
<p>Next.js will replace <code>process.env.customKey</code> with <code>'my-value'</code> at build time. Trying to destructure <code>process.env</code> variables won't work due to the nature of webpack <a href="https://webpack.js.org/plugins/define-plugin/">DefinePlugin</a>.</p>
<p>For example, the following line:</p>
<pre data-lang="jsx"><code>return &lt;h1&gt;The value of customKey is: {process.env.customKey}&lt;/h1&gt;</code></pre>
<p>Will end up being:</p>
<pre data-lang="jsx"><code>return &lt;h1&gt;The value of customKey is: {'my-value'}&lt;/h1&gt;</code></pre>
`
})
