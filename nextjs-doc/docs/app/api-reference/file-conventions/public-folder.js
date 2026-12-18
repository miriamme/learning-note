registerDocument("/docs/app/api-reference/file-conventions/public-folder", {
  ko: `<p>Next.js는 <code>public</code>이라는 폴더에서 이미지와 같은 정적 파일을 제공 할 수 있습니다. <code>public</code> 내부의 파일은 기본 URL (<code>/</code>)에서 시작하는 코드에 의해 참조 될 수 있습니다.</p>
<p>예를 들어, <code>public/avatars/me.png</code> 파일을 <code>/avatars/me.png</code> 경로에 방문하여 볼 수 있습니다. 이미지가 같은 것처럼 보일 수 있는 코드를 표시하는 코드:</p>
<pre data-lang='jsx title="avatar.js"'><code>import Image from 'next/image'

export function Avatar({ id, alt }) {
  return &lt;Image src={\`/avatars/\${id}.png\`} alt={alt} width="64" height="64" /&gt;
}

export function AvatarOfMe() {
  return &lt;Avatar id="me" alt="A portrait of me" /&gt;
}</code></pre>
<h2 id="caching">캐싱</h2>
<p>Next.js는 <code>public</code> 폴더에 안전하게 캐시할 수 없습니다. 기본적으로 캐싱 헤더가 적용되어 있습니다.</p>
<pre data-lang="text"><code>Cache-Control: public, max-age=0</code></pre>
<h2 id="robots-favicons-and-others">로봇, Favicons 및 기타</h2>
<p><code>robots.txt</code>, <code>favicon.ico</code> 등과 같은 정적 메타데이터 파일에 대해서는 <code>app</code> 폴더 내부의 특수 메타데이터 파일을 사용해야 합니다. <a href="#/docs/app/api-reference/file-conventions/metadata">↗ special metadata files</a></p>
`,
  en: `<p>Next.js can serve static files, like images, under a folder called <code>public</code> in the root directory. Files inside <code>public</code> can then be referenced by your code starting from the base URL (<code>/</code>).</p>
<p>For example, the file <code>public/avatars/me.png</code> can be viewed by visiting the <code>/avatars/me.png</code> path. The code to display that image might look like:</p>
<pre data-lang='jsx title="avatar.js"'><code>import Image from 'next/image'

export function Avatar({ id, alt }) {
  return &lt;Image src={\`/avatars/\${id}.png\`} alt={alt} width="64" height="64" /&gt;
}

export function AvatarOfMe() {
  return &lt;Avatar id="me" alt="A portrait of me" /&gt;
}</code></pre>
<h2 id="caching">Caching</h2>
<p>Next.js cannot safely cache assets in the <code>public</code> folder because they may change. The default caching headers applied are:</p>
<pre data-lang="text"><code>Cache-Control: public, max-age=0</code></pre>
<h2 id="robots-favicons-and-others">Robots, Favicons, and others</h2>
<p>For static metadata files, such as <code>robots.txt</code>, <code>favicon.ico</code>, etc, you should use <a href="#/docs/app/api-reference/file-conventions/metadata">special metadata files</a> inside the <code>app</code> folder.</p>
`
})
