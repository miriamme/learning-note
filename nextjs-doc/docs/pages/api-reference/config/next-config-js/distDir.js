registerDocument("/docs/pages/api-reference/config/next-config-js/distDir", {
  ko: `<p><code>.next</code> 대신 사용자 정의 빌드 디렉터리를 사용할 이름을 지정할 수 있습니다.</p>
<p><code>next.config.js</code>을 열고 <code>distDir</code> 구성을 추가합니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  distDir: 'build',
}</code></pre>
<p><code>next build</code> Next.js를 실행하면 기본 <code>.next</code> 폴더 대신 <code>build</code>를 사용할 수 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<p>Next.js는 <code>distDir</code>의 소유권을 가지고 있으며 때로는 내용을 삭제합니다. Next.js에서만 사용하는 디렉터리에 포인트를 지정합니다.</p>
</blockquote>
<p><code>distDir</code>은 <code>next.config.js</code>를 들고 디렉터리에 상대를 해결하고, 포함 된 작업 공간 내부 전용 디렉터리에 포인트를 할 수 있습니다. 모노레포에서 <code>apps/web</code>에서 애플리케이션은 <code>../.next</code>로 구축 할 수 있습니다.</p>
<p>데이터 손실에 대해 보호하기 위해 Next.js는 애플리케이션 및 작업 공간 외부를 해소할 때 잘못된 오류와 함께 디렉터리를 사용하고 실패하거나 조상 중 하나 인 경우, 애플리케이션 디렉터리 자체 또는 그 조상 중 하나 인 경우를 거부합니다. <a href="https://nextjs.org/docs/messages/invalid-dist-dir">↗ Invalid distDir</a></p>
<p><code>distDir</code>은 또한 Next.js가 HTTP를 통해 제공하거나, 빌드 출력이 다운로드되기 때문에 내부 디렉터리에 대해 해결하지 않을 수 있습니다. <code>public</code> 또는 <code>static</code> 또는 <code>public/build</code>와 같은 경로에서, /<code>public</code>로 Cannot 출력을 실패 또는 /<code>static</code> 오류로 출력 할 수 없습니다. <a href="https://nextjs.org/docs/messages/can-not-output-to-public">↗ Cannot output to /public</a> <a href="https://nextjs.org/docs/messages/can-not-output-to-static">↗ Cannot output to /static</a></p>
`,
  en: `<p>You can specify a name to use for a custom build directory to use instead of <code>.next</code>.</p>
<p>Open <code>next.config.js</code> and add the <code>distDir</code> config:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  distDir: 'build',
}</code></pre>
<p>Now if you run <code>next build</code> Next.js will use <code>build</code> instead of the default <code>.next</code> folder.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Next.js takes ownership of <code>distDir</code> and will sometimes delete its contents. Point it at a directory used only by Next.js.</p>
</blockquote>
<p><code>distDir</code> is resolved relative to the directory holding your <code>next.config.js</code>, and may
point to a dedicated directory inside the workspace that contains it. In a monorepo, an
application at <code>apps/web</code> can build into <code>../.next</code>.</p>
<p>To protect against data loss, Next.js refuses to use the directory and fails with an
<a href="https://nextjs.org/docs/messages/invalid-dist-dir">Invalid distDir</a> error when <code>distDir</code> resolves outside
the application and workspace, or when it is the application directory itself or one of
its ancestors.</p>
<p><code>distDir</code> also may not resolve to a directory that Next.js serves over HTTP, or to a
directory inside one, because the build output would then be downloadable. Pointing it at
<code>public</code> or <code>static</code>, or at a path such as <code>public/build</code>, fails with a
<a href="https://nextjs.org/docs/messages/can-not-output-to-public">Cannot output to /public</a> or
<a href="https://nextjs.org/docs/messages/can-not-output-to-static">Cannot output to /static</a> error.</p>
`
})
