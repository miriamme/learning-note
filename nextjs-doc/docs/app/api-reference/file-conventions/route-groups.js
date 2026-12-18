registerDocument("/docs/app/api-reference/file-conventions/route-groups", {
  ko: `<p>Route Groups는 범주 또는 팀에 의해 경로을 구성 할 수 있는 폴더 협약입니다.</p>
<h2 id="convention">협약</h2>
<p>route 그룹은 모체의 폴더 이름을 감싸서 만들 수 있습니다: <code>(folderName)</code>.</p>
<p>이 컨벤션은 조직 목적으로 폴더를 나타내며 경로의 URL 경로에 포함되지 않아야 합니다.</p>
<p><img alt="An example folder structure using route groups" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/project-organization-route-groups.png"/></p>
<h2 id="use-cases">사용 사례</h2>
<ul>
<li>팀, 관심사, 또는 기능으로 경로을 구성.</li>
<li>여러 루트 레이아웃 정의. <a href="#/docs/app/api-reference/file-conventions/layout#root-layout">↗ root layouts</a></li>
<li>특정 경로 세그먼트를 레이아웃을 공유, 다른 사람을 유지하면서.</li>
</ul>
<h2 id="caveats">동굴</h2>
<ul>
<li>전체 페이지로드 : 다른 루트 레이아웃을 사용하는 경로로 탐색하면 전체 페이지의 재로드를 트리거 할 것입니다. 예를 들어 <code>app/(shop)/layout.js</code>에서 <code>/blog</code>을 사용하는 <code>/cart</code>에서 탐색하는 경우 <code>app/(marketing)/layout.js</code>을 사용합니다. 이 단지 여러 루트 레이아웃에 적용됩니다.</li>
<li>경로를 전달: 다른 그룹의 경로는 동일한 URL 경로에 해결하지 않아야한다. 예를 들어, <code>(marketing)/about/page.js</code> 및 <code>(shop)/about/page.js</code>는 <code>/about</code>에 모두 해결하고 오류를 발생시킨다.</li>
<li>최상위 루트 레이아웃: 최상위 <code>layout.js</code> 파일 없이 여러 루트 레이아웃을 사용한다면, 홈 루트(/)가 경로 그룹 중 하나 내에서 정의된지 확인하기, 예를 들어 app/(marketing)/page.js.</li>
</ul>
`,
  en: `<p>Route Groups are a folder convention that let you organize routes by category or team.</p>
<h2 id="convention">Convention</h2>
<p>A route group can be created by wrapping a folder's name in parenthesis: <code>(folderName)</code>.</p>
<p>This convention indicates the folder is for organizational purposes and should <strong>not be included</strong> in the route's URL path.</p>
<p><img alt="An example folder structure using route groups" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/project-organization-route-groups.png"/></p>
<h2 id="use-cases">Use cases</h2>
<ul>
<li>Organizing routes by team, concern, or feature.</li>
<li>Defining multiple <a href="#/docs/app/api-reference/file-conventions/layout#root-layout">root layouts</a>.</li>
<li>Opting specific route segments into sharing a layout, while keeping others out.</li>
</ul>
<h2 id="caveats">Caveats</h2>
<ul>
<li><strong>Full page load</strong>: If you navigate between routes that use different root layouts, it'll trigger a full page reload. For example, navigating from <code>/cart</code> that uses <code>app/(shop)/layout.js</code> to <code>/blog</code> that uses <code>app/(marketing)/layout.js</code>. This <strong>only</strong> applies to multiple root layouts.</li>
<li><strong>Conflicting paths</strong>: Routes in different groups should not resolve to the same URL path. For example, <code>(marketing)/about/page.js</code> and <code>(shop)/about/page.js</code> would both resolve to <code>/about</code> and cause an error.</li>
<li><strong>Top-level root layout</strong>: If you use multiple root layouts without a top-level <code>layout.js</code> file, make sure your home route (/) is defined within one of the route groups, e.g. app/(marketing)/page.js.</li>
</ul>
`
})
