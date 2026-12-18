registerDocument("/docs/app/api-reference/file-conventions/intercepting-routes", {
  ko: `<p>교차로를 제외하고 현재 레이아웃 내에서 다른 애플리케이션의 경로에로드 할 수 있습니다. 이 여정은 다른 상황에 전환하지 않고 경로의 내용을 표시 할 때 유용 할 수 있습니다.</p>
<p>예를 들어, 피드에 사진에 클릭하면, 당신은 변조에 사진을 표시 할 수 있습니다, 피드를 오버레이. 이 경우, Next.js는 <code>/photo/123</code> 경로를 가로지르고, URL을 마스크, 그리고 <code>/feed</code> 이상 오버레이.</p>
<p><img alt="Intercepting routes soft navigation" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/intercepting-routes-soft-navigate.png"/></p>
<p>그러나, 사진에 탐색를 할 때 공유 URL을 클릭하거나 페이지를 새로 고침하면 전체 사진 페이지는 modal 대신 렌더링해야 합니다. 경로가 발생하지 않습니다.</p>
<p><img alt="Intercepting routes hard navigation" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/intercepting-routes-hard-navigate.png"/></p>
<h2 id="convention">협약</h2>
<p>교차로를 가로지르는 <code>(..)</code> 컨벤션과는 달리, 이는 상대 경로의 컨벤션 <code>../</code>와 비슷하지만 경로 세그먼트에 대해 정의 할 수 있습니다.</p>
<p>당신은 사용할 수 있습니다:</p>
<ul>
<li><code>(.)</code>과 같은 수준에 세그먼트 일치</li>
<li><code>(..)</code>은 세그먼트를 일치하기 위해 1 레벨 이상</li>
<li><code>(..)(..)</code>은 세그먼트 2 레벨 위 일치</li>
<li><code>(...)</code>는 루트 <code>app</code> 디렉터리에서 세그먼트를 일치</li>
</ul>
<p>예를 들어 <code>feed</code> 세그먼트 내에서 <code>photo</code> 세그먼트를 가로지르면 <code>(..)photo</code> 디렉터리를 만들 수 있습니다.</p>
<p><img alt="Intercepting routes folder structure" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/intercepted-routes-files.png"/></p>
<blockquote>
<p>알아 두기</p>
<p><code>(..)</code> 컨벤션은 파일 시스템의 경로 세그먼트에 근거합니다. 예를 들어, 평행한 루트의 <code>@slot</code> 폴더를 고려하지 않습니다. <a href="#/docs/app/api-reference/file-conventions/parallel-routes">↗ 병렬 라우트</a></p>
</blockquote>
<h2 id="examples">예제</h2>
<h3 id="modals">Modals에</h3>
<p>교차로를 가로질러 모멘트를 만들 수 있는 경로는 평행선과 함께 사용될 수 있습니다. 이로 인해 모멘트를 구축할 때 일반적인 문제를 해결할 수 있습니다. <a href="#/docs/app/api-reference/file-conventions/parallel-routes">↗ 병렬 라우트</a></p>
<ul>
<li>URL을 통해 공유 가능한 modal content 만들기.</li>
<li>페이지가 새로워진 경우, modal을 닫지 않는 상황 보존.</li>
<li>이전 경로로 이동하기보다 뒤쪽 항법에 modal을 닫습니다.</li>
<li>앞으로의 탐색에 대한 modal을 다시 엽니다.</li>
</ul>
<p>다음 UI 패턴을 고려해, 사용자가 갤러리에서 클라이언트 측 탐색을 사용하여 사진을 열 수 있거나 공유 가능한 URL에서 사진 페이지로 직접 이동:</p>
<p><img alt="Intercepting routes modal example" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/intercepted-routes-modal-example.png"/></p>
<p>위 예에서 <code>photo</code> 세그먼트의 경로는 <code>@modal</code>가 슬롯이 아닌 세그먼트이기 때문에 <code>(..)</code> 매커를 사용할 수 있습니다. <code>photo</code> 경로는 하나의 세그먼트 레벨이 높기 때문에 두 개의 파일 시스템 레벨이 높을 수 있습니다.</p>
<p>단계별 예제를 위한 병렬 경로 문서를 참조하거나, 이미지 갤러리 예제를 참조하세요. <a href="#/docs/app/api-reference/file-conventions/parallel-routes#modals">↗ 병렬 라우트</a> <a href="https://github.com/nextjs/nextgram">↗ image gallery example</a></p>
<blockquote>
<p>알아 두기</p>
<ul>
<li>다른 예는 상단 navbar에서 로그인 모드를 열 수 있으며 전용 <code>/login</code> 페이지를 가지고 있거나 사이드 모드로 쇼핑 카트를 열 수 있습니다.</li>
</ul>
</blockquote>
<h2 id="next-steps">다음 단계</h2>
<p>Intercepted 및 Parallel Route를 사용하여 modals를 만드는 방법을 알아보세요.</p>
<ul>
<li>평행한 경로: 동시에 탐색될 수 있는 동일한 전망에 있는 1개 또는 더 많은 페이지를 집중하십시오. 높게 동적인 신청을 위한 본. <a href="#/docs/app/api-reference/file-conventions/parallel-routes">↗ 병렬 라우트</a></li>
</ul>
`,
  en: `<p>Intercepting routes allows you to load a route from another part of your application within the current layout. This routing paradigm can be useful when you want to display the content of a route without the user switching to a different context.</p>
<p>For example, when clicking on a photo in a feed, you can display the photo in a modal, overlaying the feed. In this case, Next.js intercepts the <code>/photo/123</code> route, masks the URL, and overlays it over <code>/feed</code>.</p>
<p><img alt="Intercepting routes soft navigation" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/intercepting-routes-soft-navigate.png"/></p>
<p>However, when navigating to the photo by clicking a shareable URL or by refreshing the page, the entire photo page should render instead of the modal. No route interception should occur.</p>
<p><img alt="Intercepting routes hard navigation" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/intercepting-routes-hard-navigate.png"/></p>
<h2 id="convention">Convention</h2>
<p>Intercepting routes can be defined with the <code>(..)</code> convention, which is similar to relative path convention <code>../</code> but for route segments.</p>
<p>You can use:</p>
<ul>
<li><code>(.)</code> to match segments on the <strong>same level</strong></li>
<li><code>(..)</code> to match segments <strong>one level above</strong></li>
<li><code>(..)(..)</code> to match segments <strong>two levels above</strong></li>
<li><code>(...)</code> to match segments from the <strong>root</strong> <code>app</code> directory</li>
</ul>
<p>For example, you can intercept the <code>photo</code> segment from within the <code>feed</code> segment by creating a <code>(..)photo</code> directory.</p>
<p><img alt="Intercepting routes folder structure" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/intercepted-routes-files.png"/></p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>The <code>(..)</code> convention is based on <em>route segments</em>, not the file-system. For example, it does not consider <code>@slot</code> folders in <a href="#/docs/app/api-reference/file-conventions/parallel-routes">Parallel Routes</a>.</p>
</blockquote>
<h2 id="examples">Examples</h2>
<h3 id="modals">Modals</h3>
<p>Intercepting Routes can be used together with <a href="#/docs/app/api-reference/file-conventions/parallel-routes">Parallel Routes</a> to create modals. This allows you to solve common challenges when building modals, such as:</p>
<ul>
<li>Making the modal content <strong>shareable through a URL</strong>.</li>
<li><strong>Preserving context</strong> when the page is refreshed, instead of closing the modal.</li>
<li><strong>Closing the modal on backwards navigation</strong> rather than going to the previous route.</li>
<li><strong>Reopening the modal on forwards navigation</strong>.</li>
</ul>
<p>Consider the following UI pattern, where a user can open a photo modal from a gallery using client-side navigation, or navigate to the photo page directly from a shareable URL:</p>
<p><img alt="Intercepting routes modal example" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/intercepted-routes-modal-example.png"/></p>
<p>In the above example, the path to the <code>photo</code> segment can use the <code>(..)</code> matcher since <code>@modal</code> is a slot and <strong>not</strong> a segment. This means that the <code>photo</code> route is only one segment level higher, despite being two file-system levels higher.</p>
<p>See the <a href="#/docs/app/api-reference/file-conventions/parallel-routes#modals">Parallel Routes</a> documentation for a step-by-step example, or see our <a href="https://github.com/nextjs/nextgram">image gallery example</a>.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>Other examples could include opening a login modal in a top navbar while also having a dedicated <code>/login</code> page, or opening a shopping cart in a side modal.</li>
</ul>
</blockquote>
<h2 id="next-steps">Next Steps</h2>
<p>Learn how to create modals with Intercepted and Parallel Routes.</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/parallel-routes">Parallel Routes</a>: Simultaneously render one or more pages in the same view that can be navigated independently. A pattern for highly dynamic applications.</li>
</ul>
`
})
