registerDocument("/docs/app/api-reference/adapters/immutable-static-assets", {
  ko: `<p>이 기능에 대한 최종 사용자 기반 정보를 위해 <a href="#/docs/app/api-reference/config/next-config-js/supportsImmutableAssets">config.supportsImmutableAssets</a>을 참조하십시오.</p>
<p><code>config.supportsImmutableAssets</code>이 활성화되면, Next.js는 공개 경로 <code>/_next/static/immutable/*</code>의 정적 자산을 immutable content-addressed static 의 값을 출력합니다. 이 접두사는 CDN 레벨의 비 역적적적 정적 자산에서 다른 역적적적 정적 자산에 사용될 수 있습니다.</p>
<p>실행시, 이러한 immutable static 자산은 <code>?dpl</code> 쿼리 매개 변수없이 요청되며 따라서 배포 전역의 공유 네임스페이스에서 라이브합니다. 이 자산이 immutable이고 변경되지 않도록해야 합니다 (새 배포 후) 또는 삭제 (그것으로도 활성 배포가 있음). Next.js는 파일명으로 truncated Shorter content hash를 사용할 수 있으므로 <code>outputs.staticFiles[].immutableHash</code>는 해시 충돌이 발생하지 않도록 유효하게 사용할 수 있는 전체 콘텐츠 해시를 포함합니다.</p>
<p><code>config.outputHashSalt</code>을 사용하여 내용 해시 용 소금을 설정할 수 있습니다. 어떤 이유로 해시를 회전하려는 경우 (예를 들어, 검출 해시 충돌 후).</p>
<p>비 역적적 인 정적 자산을 지원해야 할주의 ( 배포 사이에 변경할 수 있으며 <code>?dpl</code> 쿼리 매개 변수와 함께 요청되어야 함), 예를 들어 공공 폴더 또는 이전 Next.js 버전.</p>
<blockquote>
<p>알아 두기</p>
<p><code>output: 'standalone'</code>을 사용하면 어댑터가 구성될 때 임의의 정적 자산이 활성화됩니다. 빌드는 여전히 독립 디렉터리를 작성하기 전에 어댑터의 <code>onBuildComplete</code>를 호출하므로 어댑터는 immutable 파일을 배포 할 수 있습니다. 어댑터가 없다면 <code>config.supportsImmutableAssets</code>는 독립 빌드에 대해 무시됩니다.</p>
</blockquote>
<h2 id="adapter-implementation">어댑터 구현</h2>
<p>다음</p>
<ol>
<li><code>modifyConfig</code>에서 <code>config.supportsImmutableAssets</code> 속성을 <code>true</code>로 설정하십시오 (<code>false</code>로 이미 설정되지 않은 경우) 을 사용하여 임의의적 정적 자산을 배포하는 데 필요한 신호를 설정하고</li>
<li><code>onBuildComplete</code>에서 <code>outputs.staticFiles[].immutableHash</code> 속성을 읽고 <code>?dpl</code> 쿼리 매개 변수없이 요청해야 합니다.</li>
</ol>
<pre data-lang='js title="my-adapter.js"'><code>/** @type {import('next').NextAdapter} */
const adapter = {
  name: 'my-custom-adapter',

  async modifyConfig(config, { phase }) {
    if (phase === 'phase-production-build') {
      config.supportsImmutableAssets =
        // Default to true, but allow users to opt-out
        config.supportsImmutableAssets ?? true

      // Optionally, pass a salt for the content hashes
      // config.outputHashSalt = getSaltForCurrentProject()
    }
    return config
  },

  async onBuildComplete({ outputs }) {
    for (const output of outputs.staticFiles) {
      if (output.immutableHash != null) {
        // This has to be requestable at \`output.pathname\`
        // even without the \`?dpl\` query parameter.
        uploadOrVerifyImmutableStaticAsset(
          output.filePath,
          output.pathname,
          output.immutableHash
        )
      } else {
        // This is a non-immutable static asset and will be requested with
        // the \`?dpl\` query parameter, scoped to the deployment.
        uploadStaticAsset(output.filePath, output.pathname)
      }
    }

    // Process other outputs....
  },
}</code></pre>
`,
  en: `<p>See <a href="#/docs/app/api-reference/config/next-config-js/supportsImmutableAssets"><code>config.supportsImmutableAssets</code></a> for end-user-facing information about this feature.</p>
<p>When <code>config.supportsImmutableAssets</code> is enabled, Next.js outputs immutable content-addressed static assets under the public path <code>/_next/static/immutable/*</code>. This prefix can be used to differentiate immutable static assets from non-immutable static assets at the CDN level.</p>
<p>At runtime, these immutable static assets are requested without the <code>?dpl</code> query parameter and thus live in a shared namespace across deployments. You must ensure that these assets are immutable and not changed (even after a new deployment) or deleted (for as long as there are active deployments using them) . Next.js may use a truncated shorter content hash as the filename, so <code>outputs.staticFiles[].immutableHash</code> contains the full content hash which can be used to validate that no hash collision occurred.</p>
<p>You can use <code>config.outputHashSalt</code> to set a salt for the content hashes, if you want to rotate the hashes for any reason (e.g. after a detected hash collision).</p>
<p>Note that you need to continue supporting non-immutable static assets (which may change between deployments and continue to be requested with the <code>?dpl</code> query parameter), e.g. for the <code>public</code> folder or for older Next.js versions.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>With <code>output: 'standalone'</code>, immutable static assets are only enabled when an adapter is configured. The build still calls the adapter's <code>onBuildComplete</code> before it writes the standalone directory, so the adapter can deploy the immutable files. Without an adapter, <code>config.supportsImmutableAssets</code> is ignored for standalone builds.</p>
</blockquote>
<h2 id="adapter-implementation">Adapter Implementation</h2>
<p>You need to:</p>
<ol>
<li>In the <code>modifyConfig</code>, set the <code>config.supportsImmutableAssets</code> property to <code>true</code> (if it's not already set to <code>false</code> by the user) to signal that you support deploying immutable static assets, and</li>
<li>In <code>onBuildComplete</code>, read the <code>outputs.staticFiles[].immutableHash</code> property to determine which static assets are immutable and have to be requested without the <code>?dpl</code> query parameter.</li>
</ol>
<pre data-lang='js title="my-adapter.js"'><code>/** @type {import('next').NextAdapter} */
const adapter = {
  name: 'my-custom-adapter',

  async modifyConfig(config, { phase }) {
    if (phase === 'phase-production-build') {
      config.supportsImmutableAssets =
        // Default to true, but allow users to opt-out
        config.supportsImmutableAssets ?? true

      // Optionally, pass a salt for the content hashes
      // config.outputHashSalt = getSaltForCurrentProject()
    }
    return config
  },

  async onBuildComplete({ outputs }) {
    for (const output of outputs.staticFiles) {
      if (output.immutableHash != null) {
        // This has to be requestable at \`output.pathname\`
        // even without the \`?dpl\` query parameter.
        uploadOrVerifyImmutableStaticAsset(
          output.filePath,
          output.pathname,
          output.immutableHash
        )
      } else {
        // This is a non-immutable static asset and will be requested with
        // the \`?dpl\` query parameter, scoped to the deployment.
        uploadStaticAsset(output.filePath, output.pathname)
      }
    }

    // Process other outputs....
  },
}</code></pre>
`
})
