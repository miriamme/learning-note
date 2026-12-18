registerDocument("/docs/pages/api-reference/config/next-config-js/optimizePackageImports", {
  ko: `<blockquote>
<p>이 기능은 현재 실험 및 변경할 수 있으며, 생산에 권장되지 않습니다. <a href="https://github.com/vercel/next.js/issues">GitHub</a>에서 피드백을 공유하고 공유하십시오.</p>
</blockquote>
<p>몇몇 포장은 개발과 생산에 있는 성과 문제점을 일으키는 원인이 될 수 있는 단위의 수백 또는 수천을 내보내기할 수 있습니다.</p>
<p><code>experimental.optimizePackageImports</code>에 패키지를 추가하면 실제로 사용중인 모듈을로드 할 수 있으며, 여전히 많은 이름의 내보내기과 함께 가져 오기 문의 편의를 제공합니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  experimental: {
    optimizePackageImports: ['package-name'],
  },
}</code></pre>
<p>다음 라이브러리는 기본적으로 최적화됩니다:</p>
<ul>
<li><code>lucide-react</code></li>
<li><code>date-fns</code></li>
<li><code>lodash-es</code></li>
<li><code>ramda</code></li>
<li><code>antd</code></li>
<li><code>react-bootstrap</code></li>
<li><code>ahooks</code></li>
<li><code>@ant-design/icons</code></li>
<li><code>@headlessui/react</code></li>
<li><code>@headlessui-float/react</code></li>
<li><code>@heroicons/react/20/solid</code></li>
<li><code>@heroicons/react/24/solid</code></li>
<li><code>@heroicons/react/24/outline</code></li>
<li><code>@visx/visx</code></li>
<li><code>@tremor/react</code></li>
<li><code>rxjs</code></li>
<li><code>@mui/material</code></li>
<li><code>@mui/icons-material</code></li>
<li><code>recharts</code></li>
<li><code>react-use</code></li>
<li><code>@material-ui/core</code></li>
<li><code>@material-ui/icons</code></li>
<li><code>@tabler/icons-react</code></li>
<li><code>mui-core</code></li>
<li><code>react-icons/*</code></li>
<li><code>effect</code></li>
<li><code>@effect/*</code></li>
</ul>
`,
  en: `<blockquote>
<p>This feature is currently experimental and subject to change, it’s not recommended for production. Try it out and share your feedback on <a href="https://github.com/vercel/next.js/issues">GitHub</a>.</p>
</blockquote>
<p>Some packages can export hundreds or thousands of modules, which can cause performance issues in development and production.</p>
<p>Adding a package to <code>experimental.optimizePackageImports</code> will only load the modules you are actually using, while still giving you the convenience of writing import statements with many named exports.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  experimental: {
    optimizePackageImports: ['package-name'],
  },
}</code></pre>
<p>The following libraries are optimized by default:</p>
<ul>
<li><code>lucide-react</code></li>
<li><code>date-fns</code></li>
<li><code>lodash-es</code></li>
<li><code>ramda</code></li>
<li><code>antd</code></li>
<li><code>react-bootstrap</code></li>
<li><code>ahooks</code></li>
<li><code>@ant-design/icons</code></li>
<li><code>@headlessui/react</code></li>
<li><code>@headlessui-float/react</code></li>
<li><code>@heroicons/react/20/solid</code></li>
<li><code>@heroicons/react/24/solid</code></li>
<li><code>@heroicons/react/24/outline</code></li>
<li><code>@visx/visx</code></li>
<li><code>@tremor/react</code></li>
<li><code>rxjs</code></li>
<li><code>@mui/material</code></li>
<li><code>@mui/icons-material</code></li>
<li><code>recharts</code></li>
<li><code>react-use</code></li>
<li><code>@material-ui/core</code></li>
<li><code>@material-ui/icons</code></li>
<li><code>@tabler/icons-react</code></li>
<li><code>mui-core</code></li>
<li><code>react-icons/*</code></li>
<li><code>effect</code></li>
<li><code>@effect/*</code></li>
</ul>
`
})
