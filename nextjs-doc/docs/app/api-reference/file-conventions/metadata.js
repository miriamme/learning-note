registerDocument("/docs/app/api-reference/file-conventions/metadata", {
  ko: `<p>이 문서의 섹션은 Metadata 파일 컨벤션을 다룹니다. File-based metadata는 특정 메타데이터 파일을 경로 세그먼트에 추가하여 정의할 수 있습니다.</p>
<p>각 파일 컨벤션은 정적 파일 (예 : <code>opengraph-image.jpg</code>) 또는 코드를 사용하여 파일 생성 (예 : <code>opengraph-image.js</code>)를 생성 할 동적 변형을 사용하여 정의 할 수 있습니다.</p>
<p>파일이 정의되면 Next.js는 자동으로 파일 (캐싱에 대한 생산에 해시)을 제공하고 자산의 URL, 파일 유형 및 이미지 크기와 같은 올바른 메타 데이터와 관련된 헤드 요소를 업데이트합니다.</p>
<blockquote>
<p>알아 두기</p>
<ul>
<li>페이지의 명시된 <code>openGraph.images</code> 또는 <code>twitter.images</code> 메타데이터는 동일한 세그먼트에 파일과 같은 파일들을 포함하여 해당 파일 기반 이미지를 덮어줍니다. 이미지가 우선적으로 나타납니다. <a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image#precedence-with-metadata-exports">↗ image precedence</a></li>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/sitemap">sitemap.ts</a>, <a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image">opengraph-image.tsx</a>, <a href="#/docs/app/api-reference/file-conventions/metadata/app-icons">icon.tsx</a> 등 특수 경로 핸들러와 다른 메타데이터 파일이 기본적으로 캐시됩니다. <a href="#/docs/app/api-reference/file-conventions/metadata">↗ metadata files</a></li>
<li><a href="#/docs/app/api-reference/file-conventions/proxy">proxy.ts</a>과 함께 사용하는 경우, metadata 파일을 제외한 matcher를 구성합니다. <a href="#/docs/app/api-reference/file-conventions/proxy#matcher">↗ configure the matcher</a></li>
</ul>
</blockquote>
<ul>
<li>favicon, 아이콘 및 사과 아이콘 : Favicon, Icon 및 Apple Icon 파일 컨벤션에 대한 API 참조. <a href="#/docs/app/api-reference/file-conventions/metadata/app-icons">↗ favicon, icon, apple-icon</a></li>
<li>appear.json: appear.json 파일을 위한 API 참고. <a href="#/docs/app/api-reference/file-conventions/metadata/manifest">↗ manifest.json</a></li>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image">opengraph-image and twitter-image</a>: 오픈 그래프 이미지 및 Twitter 이미지 파일 형식의 API 참조.</li>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/robots">robots.txt</a>: robots.txt 파일에 대한 API 참조.</li>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/sitemap">sitemap.xml</a>: 사이트 맵.xml 파일에 대한 API 참조.</li>
</ul>
`,
  en: `<p>This section of the docs covers <strong>Metadata file conventions</strong>. File-based metadata can be defined by adding special metadata files to route segments.</p>
<p>Each file convention can be defined using a static file (e.g. <code>opengraph-image.jpg</code>), or a dynamic variant that uses code to generate the file (e.g. <code>opengraph-image.js</code>).</p>
<p>Once a file is defined, Next.js will automatically serve the file (with hashes in production for caching) and update the relevant head elements with the correct metadata, such as the asset's URL, file type, and image size.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>A page's explicit <code>openGraph.images</code> or <code>twitter.images</code> metadata overrides the corresponding file-based images, including files in the same segment. See <a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image#precedence-with-metadata-exports">image precedence</a>.</li>
<li>Special Route Handlers like <a href="#/docs/app/api-reference/file-conventions/metadata/sitemap"><code>sitemap.ts</code></a>, <a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image"><code>opengraph-image.tsx</code></a>, and <a href="#/docs/app/api-reference/file-conventions/metadata/app-icons"><code>icon.tsx</code></a>, and other <a href="#/docs/app/api-reference/file-conventions/metadata">metadata files</a> are cached by default.</li>
<li>If using along with <a href="#/docs/app/api-reference/file-conventions/proxy"><code>proxy.ts</code></a>, <a href="#/docs/app/api-reference/file-conventions/proxy#matcher">configure the matcher</a> to exclude the metadata files.</li>
</ul>
</blockquote>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/app-icons">favicon, icon, and apple-icon</a>: API Reference for the Favicon, Icon and Apple Icon file conventions.</li>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/manifest">manifest.json</a>: API Reference for manifest.json file.</li>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image">opengraph-image and twitter-image</a>: API Reference for the Open Graph Image and Twitter Image file conventions.</li>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/robots">robots.txt</a>: API Reference for robots.txt file.</li>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/sitemap">sitemap.xml</a>: API Reference for the sitemap.xml file.</li>
</ul>
`
})
