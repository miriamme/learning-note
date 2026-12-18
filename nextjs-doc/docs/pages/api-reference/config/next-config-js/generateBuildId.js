registerDocument("/docs/pages/api-reference/config/next-config-js/generateBuildId", {
  ko: `<p>Next.js는 <code>next build</code>의 ID를 생성하여 애플리케이션의 버전이 제공되고 있는지 확인합니다. 동일한 빌드는 사용되어야하며 여러 컨테이너를 부팅해야 합니다.</p>
<p>각 단계의 환경을 재구성하면 컨테이너를 사용하는 일관된 빌드 ID를 생성해야 합니다. <code>next.config.js</code>의 <code>generateBuildId</code> 명령을 사용하십시오.</p>
<pre data-lang='jsx title="next.config.js"'><code>module.exports = {
  generateBuildId: async () =&gt; {
    // This could be anything, using the latest git hash
    return process.env.GIT_HASH
  },
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><a href="#/docs/app/api-reference/config/next-config-js/deploymentId">deploymentId</a>이 설정되면, Next.js는 <code>generateBuildId</code>을 명시적으로 구성하지 않는 한 일정한 빌드 ID를 사용합니다. <a href="#/docs/app/guides/self-hosting#version-skew">버전 스쿠우</a>는 대신 배포 ID에서 감지됩니다.</p>
</blockquote>
`,
  en: `<p>Next.js generates an ID during <code>next build</code> to identify which version of your application is being served. The same build should be used and boot up multiple containers.</p>
<p>If you are rebuilding for each stage of your environment, you will need to generate a consistent build ID to use between containers. Use the <code>generateBuildId</code> command in <code>next.config.js</code>:</p>
<pre data-lang='jsx title="next.config.js"'><code>module.exports = {
  generateBuildId: async () =&gt; {
    // This could be anything, using the latest git hash
    return process.env.GIT_HASH
  },
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>When <a href="#/docs/app/api-reference/config/next-config-js/deploymentId"><code>deploymentId</code></a> is set, Next.js uses a constant build ID unless you explicitly configure <code>generateBuildId</code>. <a href="#/docs/app/guides/self-hosting#version-skew">Version skew</a> is detected from the deployment ID instead.</p>
</blockquote>
`
})
