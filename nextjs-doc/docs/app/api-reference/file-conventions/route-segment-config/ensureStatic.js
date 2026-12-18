registerDocument("/docs/app/api-reference/file-conventions/route-segment-config/ensureStatic", {
  ko: `<p><code>ensureStatic</code> 경로 세그먼트 구성은 요청당 렌더링 대신 정적 인 경로 출력을 요구합니다. 페이지 또는 <a href="#/docs/app/api-reference/file-conventions/layout">레이아웃</a>에서 앱 쉘, 퍼 링크 프리팹, 또는 완전한 서버 렌더링 경로에 대한이 요구 사항을 시행합니다. <a href="#/docs/app/api-reference/file-conventions/page">↗ page</a> <a href="#/docs/app/glossary#app-shell">↗ App Shell</a></p>
<p>나중에 변경을 사용하면 정적을 유지해야하는 탐색 단계에 요청 시간 서버 렌더링을 추가 할 수 없습니다. 각 레벨의 작업 예에 대한 페이지를 정적 참조. <a href="#/docs/app/guides/keeping-pages-static">↗ 페이지를 정적으로 유지하기</a></p>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>ensureStatic</code> 내보내기은 <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a>가 활성화될 때만 작동합니다. 빌드는 그렇지 않으면 실패합니다.</li>
<li>Client Component에서 <code>ensureStatic</code>을 내보내는 오류를 발생시킵니다.</li>
</ul>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={1} title="app/blog/layout.tsx"'><code>export const ensureStatic = 'navigation'

export default function Layout({ children }: { children: React.ReactNode }) {
  return &lt;&gt;{children}&lt;/&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={1} title="app/blog/layout.js"'><code>export const ensureStatic = 'navigation'

export default function Layout({ children }) {
  return &lt;&gt;{children}&lt;/&gt;
}</code></pre>
<h2 id="reference">레퍼런스</h2>
<p>내보내기은 <code>'auto'</code>, <code>'shell'</code>, <code>'prefetch'</code>, <code>'navigation'</code> 또는 <code>false</code>를 허용합니다. 기본은 <code>'auto'</code>이며 내보내기을 omitting하는 것과 동일합니다.</p>
<p>서버 렌더링 출력이 정적이어야 하는 <code>ensureStatic</code> 컨트롤. Partial Prefetching로, 출력된 App Shell, 선택적 per-link prefetch 또는 탐색 중에 렌더링된 완전한 경로가 될 수 있습니다. 이 출력은 항법 단계라고 합니다. 각 엄격한 수준은 또한 이전 단계 포함합니다. <a href="#/docs/app/glossary#navigation-stages">↗ navigation stages</a></p>
<table>
<thead>
<tr>
<th>값</th>
<th>정적이어야하는 출력</th>
</tr>
</thead>
<tbody><tr>
<td><code>'auto'</code> (과태)</td>
<td>추가 정적 요구 사항 없음</td>
</tr>
<tr>
<td><code>'shell'</code></td>
<td>App Shell</td>
</tr>
<tr>
<td><code>'prefetch'</code></td>
<td>App Shell과 per-link prefetch</td>
</tr>
<tr>
<td><code>'navigation'</code></td>
<td>완전한 서버 렌더링 경로</td>
</tr>
</tbody></table>
<p><a href="#/docs/app/api-reference/file-conventions/route-segment-config/ensureStatic#false">false</a>은 정적 레벨을 선택하지 않습니다. 그것은 정상적인 렌더링 동작을 보존하고 <code>'shell'</code>, <code>'prefetch'</code>, <code>'navigation'</code>를 루트로 적용하여 다른 세그먼트를 방지합니다. <code>false</code>을 참조하십시오.</p>
<h3 id="shell"><code>'shell'</code></h3>
<p>기본 <code>&lt;Link&gt;</code>에 의해 로드 된 앱 쉘을 필요하면 정적이어야합니다. <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">Partial Prefetching</a> 없이 <a href="#/docs/app/glossary#app-shell">App Shell</a>이 없기 때문에 값은 효과가 없으며 Next.js는 경고를 기록합니다.</p>
<p>쉘은 정적 또는 캐시 된 내용과 <code>&lt;Suspense&gt;</code>의 fallbacks를 포함 할 수 있습니다. <code>&lt;Suspense&gt;</code>의 요청 별 콘텐츠는 <a href="#/docs/app/api-reference/components/link#prefetch">&lt;Link prefetch={true}&gt;</a> 또는 탐색 중 나중에 링크 프리 펫을 렌더링 할 수 있습니다.</p>
<p>개별 서브트리의 경우 <a href="#/docs/app/api-reference/functions/prefetch">await prefetch()</a>은 아래의 코드가 호출하여 링크의 사전표 또는 탐색으로 유사한 동작을 제공합니다. <code>'shell'</code> 설정은 <code>await prefetch()</code>을 각 요청 별 하위 트리에 추가하지 않고 경로에 걸쳐 경계를 강제합니다. Defer가 per-subtree 제어를 위한 나중에 단계로 작동하도록 합니다. <a href="#/docs/app/guides/optimizing-prefetching#defer-work-to-a-later-stage">↗ 나중에의 단계로 Defer 작업</a></p>
<blockquote>
<p>알아 두기</p>
<p><code>'shell'</code>은 정적일 수 있는 링크 프리퍼치가 필요하지 않습니다. 경로가 <code>cookies()</code>, <code>headers()</code> 또는 URL 데이터를 <a href="#/docs/app/api-reference/functions/navigation">await navigation()</a> 이전에 읽으면 각 볼 수 있는 <a href="#/docs/app/api-reference/components/link#prefetch">&lt;Link prefetch={true}&gt;</a>는 서버 렌더링을 유발할 수 있습니다. <a href="#/docs/app/api-reference/file-conventions/route-segment-config/ensureStatic#prefetch">'prefetch'</a>를 사용하면 정적 출력에서 미리 프릿치도 옵니다.</p>
</blockquote>
<h3 id="prefetch"><code>'prefetch'</code></h3>
<p>앱 쉘과 퍼 링크 프리퍼치 모두 정적이어야 합니다. <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">Partial Prefetching</a> 없이 값은 아무 필요조건도 추가하고 연결은 그들의 정상적인 가득 차있 exfetch 행동을 지킵니다. 전체 prefetch는 요청 별 데이터를 포함 할 수 있으며 정적일 보장되지 않습니다.</p>
<p><a href="#/docs/app/api-reference/components/link#prefetch">&lt;Link prefetch={true}&gt;</a>의 각 링크 프리팹은 사용자의 링크가 되기 전에 정적 또는 캐시된 URL 별 콘텐츠를 로드할 수 있습니다. 탐색이 루트를 완료할 때 <code>&lt;Suspense&gt;</code>의 요청 별 콘텐츠가 표시됩니다. <a href="#/docs/app/guides/optimizing-prefetching#resolve-url-data-at-prefetch-time">↗ URL-specific content</a></p>
<p>정적 HTML 쉘은 이 정적 또는 캐시 된 링크 콘텐츠를 포함 할 수 있습니다. per-link prefetch와는 달리 HTML 쉘이 우선적으로 있기 때문에 요청 별 데이터를 포함 할 수 없습니다. <a href="#/docs/app/glossary#static-shell">↗ static HTML shell</a></p>
<p><a href="#/docs/app/api-reference/functions/navigation">await navigation()</a>은 개별 서브트리를 위해, 탐색까지 통화 아래의 코드를 묶어 비슷한 행동을 제공합니다. <code>'prefetch'</code> 설정은 <code>await navigation()</code>을 각 요청 별 하위 트리에 추가하지 않고 경로에 걸쳐 경계를 강제합니다. 이 길을 뚫는 한 경로를 정적을 유지하십시오. <a href="#/docs/app/guides/optimizing-prefetching#keep-the-prefetch-static">↗ prefetch 정적 유지</a></p>
<h3 id="navigation"><code>'navigation'</code></h3>
<p>완전한 서버 렌더링 경로가 우선적으로 생산될 수 있도록, 초기 부하 및 클라이언트 탐색 사용 정적 출력을 요구합니다. 이 값은 캐시 컴포넌트와 함께 작동하며, 부분적인 Prefetching이 필요하지 않습니다.</p>
<p><a href="#/docs/app/api-reference/components/link#prefetch">&lt;Link prefetch="navigation"&gt;</a> 을 루트로 옮기는 것은 정적 출력을 갖게 되며, 그 파라미터는 미리 렌더링되지 않았습니다. <code>ensureStatic = 'shell'</code> 또는 <code>'prefetch'</code>로, 동일한 링크는 정적 출력을 먼저로드하고, 그 사용자의 서버에서 <code>cookies()</code>와 같은 요청 데이터를 읽는 콘텐츠를 렌더링합니다.</p>
<p>전체 앱의 정적 서버 출력을 요구하려면 루트 레이아웃에 <code>'navigation'</code>을 설정합니다. 레이아웃과 페이지의 결합 수준을 경로 전반에 걸쳐 적용하는 방법을 참조하십시오. <a href="#/docs/app/api-reference/file-conventions/route-segment-config/ensureStatic#combining-levels-across-layouts-and-pages">↗ 레이아웃과 페이지의 수평 결합</a></p>
<h4 id="validation">유효성</h4>
<p><code>'shell'</code> 및 <code>'prefetch'</code>로 <code>&lt;Suspense&gt;</code> 내부의 요청 별 작업은 나중에 탐색 단계로 이동할 수 있습니다. 이 값은 빌드 유효성을 추가하지 않습니다. 즉시 탐색 유효성 검사가 활성화되면 <code>&lt;Suspense&gt;</code> 외부의 요청 별 작업을보고 할 수 있으므로 탐색을 차단합니다. <a href="https://nextjs.org/docs/messages/instant-navigation-validation">↗ Instant Navigation validation</a></p>
<p><code>'navigation'</code>은 최종 서버 렌더링 단계이므로 나중에 단계가 남아 있지 않습니다. Next.js는 <code>next dev</code> 및 <code>next build</code> 모두에서 완전한 정적 출력 요구 사항을 검증합니다. 개발에서 오류는 편집으로 업데이트되는 소스 맵핑 스택 추적이 포함되어 있습니다. 출력을 빌드하는 것은 더 약화되어 있으므로 <a href="#/docs/app/guides/building#debug-prerender-errors">next build --debug-prerender</a>를 더 상세한 스택 추적 및 코드 프레임에 실행해야 할 수도 있습니다. 개발 작업 흐름에 대한 즉각적인 탐색을 경험하십시오. <a href="#/docs/app/guides/instant-navigation">↗ 즉각적인 페이지 이동</a></p>
<p><code>ensureStatic = 'navigation'</code>로, 다음 서버 콘텐츠는 유효성을 실패, 심지어 <code>&lt;Suspense&gt;</code> 또는 세그먼트 세트 <a href="#/docs/app/api-reference/file-conventions/route-segment-config/instant#disabling-instant">instant = false</a>에 감싸일 때:</p>
<ul>
<li><a href="#/docs/app/api-reference/directives/use-cache">사용 캐시</a> 및 연결없이 <code>fetch</code> 또는 데이터베이스 통화를 포함한 Uncached 데이터. <a href="https://nextjs.org/docs/messages/static-route-dynamic">↗ Uncached data</a> <a href="#/docs/app/api-reference/functions/connection">↗ connection()</a></li>
<li><code>cookies()</code>, <code>headers()</code>, 서버 측 <code>searchParams</code>와 같은 런타임 데이터. <a href="https://nextjs.org/docs/messages/static-route-runtime">↗ Runtime data</a></li>
<li>만료된 사용 캐시 범위는 5 분 미만이며, <a href="#/docs/app/api-reference/functions/cacheLife#stale">stale</a>은 3<code>0</code> 초 미만이며, 재 유효 기간은 <code>0</code>입니다. 3<code>0</code> 초와 5 분 사이의 <code>stale</code> 시간은 허용됩니다. <a href="#/docs/app/api-reference/functions/cacheLife#expire">↗ expire</a> <a href="#/docs/app/api-reference/functions/cacheLife#revalidate">↗ revalidate</a></li>
<li>클라이언트 컴포넌트로 전달된 요청 의존 서버 데이터에 대한 약속, 여부 또는 컴포넌트가 그것을 읽지 않는.</li>
</ul>
<p>이 제약은 <a href="#/docs/app/api-reference/functions/generate-metadata">generateMetadata</a> 및 <a href="#/docs/app/api-reference/functions/generate-viewport">generateViewport</a>에 적용됩니다.</p>
<p><code>use cache</code>로 캐시된 데이터는 미리 정의될 수 있습니다. <a href="#/docs/app/api-reference/functions/prefetch">prefetch()</a> 및 <a href="#/docs/app/api-reference/functions/navigation">navigation()</a>는 또한 정적 사전 렌더링이 단계 경계를 통해 계속되기 때문에 허용됩니다.</p>
<h4 id="dynamic-route-parameters">동적 경로 매개 변수</h4>
<p><code>'navigation'</code>로 동적 경로는 <a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams()</a>을 내보내고 최소 1 개의 완전한 매개 변수 세트를 반환해야 합니다. 각 결과는 매개 변수가 사용되지 않거나 클라이언트 컴포넌트에서만 읽는 경우에도 경로의 모든 동적 매개 변수를 포함해야 합니다.</p>
<p><code>generateStaticParams()</code>에 의해 반환된 값은 사전 렌더링 중 사용할 수 있습니다. 요청이 빌드 시간에 미리 렌더링되지 않은 값을 사용했을 때, Next.js는 정적 결과를 위해 대기합니다.</p>
<p><code>'shell'</code> 또는 <code>'prefetch'</code>로, 사전 렌더링되지 않은 값은 대신 'Suspense&gt;가 콘텐츠의 장소에 떨어지는 's fallback Shell'과 함께, Next.js는 배경에 페이지를 생성합니다. Cache 컴포넌트와 ISR을 참조하십시오. <a href="#/docs/app/guides/incremental-static-regeneration-cache-components#at-runtime">↗ ISR with Cache Components</a></p>
<p>빌드는 <code>generateStaticParams()</code>이 누락되거나 불완전한 매개 변수를 반환할 때 실패합니다. <code>generateStaticParams</code> 오류 가이드를 참조하십시오. <a href="https://nextjs.org/docs/messages/generate-static-params#with-ensurestatic">↗ generateStaticParams error guide</a></p>
<h4 id="client-components">클라이언트 컴포넌트</h4>
<p>클라이언트 컴포넌트는 브라우저에서 요청 별 콘텐츠를로드 할 수 있습니다. <code>&lt;Suspense&gt;</code>, <code>use(browser())</code> 및 <a href="#/docs/app/api-reference/functions/io">use(io())</a> 내부는 허용됩니다. 미리 렌더링은 방어 된 콘텐츠를 위해 fallback을 포함합니다. 브라우저에서만 렌더링 컴포넌트를 참조하십시오. <a href="#/docs/app/guides/single-page-applications#rendering-components-only-in-the-browser">↗ 브라우저에서만 렌더링 구성</a></p>
<p><a href="#/docs/app/api-reference/functions/use-params">useParams()</a> 및 <a href="#/docs/app/api-reference/functions/use-search-params">useSearchParams()</a>와 같은 클라이언트 후크도 허용됩니다. 동적 경로는 여전히 <code>generateStaticParams()</code>이 필요합니다. 서버 컴포넌트에서 요청 의존 약속을 전달하면 서버 작업을 필요로하며 오류를 생성합니다.</p>
<h3 id="false"><code>false</code></h3>
<p>Partial Prefetching을 통해 <code>false</code>는 경로의 정상적인 렌더링 동작을 유지하고 다른 세그먼트가 <code>'shell'</code>, <code>'prefetch'</code> 또는 <code>'navigation'</code>를 설정하면 빌드를 실패합니다. 세그먼트가 기본적으로 최적화되지 않는 신호에 사용하십시오.</p>
<h2 id="how-ensurestatic-differs-from-instant"><code>ensureStatic</code>이 <code>instant</code>와 다릅니다.</h2>
<p><code>ensureStatic</code>은 요청시 작업이 피하기 위해 선택된 서버 렌더링 출력을 요구합니다. 앱 쉘, 퍼 링크 프리팹 또는 전체 경로가 정적이어야 합니다.</p>
<p><a href="#/docs/app/api-reference/file-conventions/route-segment-config/instant">instant</a>은 탐색이 즉시 UI를 업데이트할 수 있는지 확인합니다. <code>&lt;Suspense&gt;</code> 뒤에 요청 별 콘텐츠 스트림이 나중에이 요구 사항을 만족시킬 수 있는 권한 또는 사전 렌더링 UI를 사용할 수 있습니다.</p>
<p><code>instant = false</code> 을 설정하면 경로의 즉각적인 Navigation validation 을 비활성화합니다. <code>'shell'</code> 및 <code>'prefetch'</code> 값은 여전히 클라이언트가 대응 정적 출력을 요청하지만 값은 별도의 빌드 유효성을 추가하지 않습니다. 정적 프리팹은 여전히 부모 레이아웃, 메타데이터, 클라이언트 컴포넌트 사전 로드 힌트를 포함할 수 있습니다. 페이지 UI가 사용자가 링크를 따라만 렌더링할 때도. <code>'navigation'</code> 값은 <code>instant = false</code>이 쉴 수 없는 별도의 완전한 정적 출력 검증을 사용합니다.</p>
<h2 id="combining-levels-across-layouts-and-pages">레이아웃과 페이지의 수평 결합</h2>
<p>루트 레이아웃에 설정된 레벨은 앱의 모든 경로에 적용됩니다. 다른 레이아웃에 설정된 레벨은 배열된 레이아웃, 페이지, 평행한 경로 등 렌더링하는 모든 경로에 적용됩니다. 경로 내에서, 레벨은 설정 한 위에 레이아웃을 포함하여 모든 세그먼트를 다룹니다. <a href="#/docs/app/api-reference/file-conventions/parallel-routes">↗ parallel routes</a></p>
<p><code>'auto'</code>에 내보내기을 놓거나 설정하는 것은 어떤 수준과 호환되며 다른 세그먼트의 설정을 보존합니다. 후손자는 엄격한 정적 레벨을 설정할 수 있지만 약한 것은 아닙니다.</p>
<pre data-lang='tsx title="app/blog/layout.tsx"'><code>export const ensureStatic = 'prefetch'</code></pre>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>export const ensureStatic = 'navigation' // allowed, stricter than 'prefetch'</code></pre>
<p>children 세그먼트에 약한 수준은 빌드를 실패 :</p>
<pre data-lang='text title="Terminal"'><code>A child segment cannot override a parent segment with a less-constrained \`ensureStatic\`.</code></pre>
<p><code>'shell'</code>, <code>'prefetch'</code>, 또는 <code>'navigation'</code>과 부모와 자녀가 실패합니다.</p>
<pre data-lang='text title="Terminal"'><code>A child segment cannot override a parent segment with an incompatible \`ensureStatic\`.</code></pre>
<p>병렬 경로는 동일한 값을 설정해야하며 내보내기을 해제하거나 <code>'auto'</code>을 사용합니다. 계산 값은 다음과 같습니다.</p>
<pre data-lang='text title="Terminal"'><code>Parallel slots cannot have incompatible \`ensureStatic\`.</code></pre>
<h2 id="typescript">TypeScript</h2>
<pre data-lang='tsx title="app/blog/layout.tsx"'><code>type EnsureStatic = 'auto' | 'shell' | 'prefetch' | 'navigation' | false

export const ensureStatic: EnsureStatic = 'navigation'</code></pre>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.4.0</code></td>
<td><code>ensureStatic</code> 소개.</td>
</tr>
</tbody></table>
<h2 id="next-steps">다음 단계</h2>
<p>정적 레벨을 선택하거나 subtrees를 선택한 후,</p>
<ul>
<li>페이지를 유지 static: 선택된 경로 출력을 설정으로 앱 변경. <a href="#/docs/app/guides/keeping-pages-static">↗ 페이지를 정적으로 유지하기</a></li>
<li>최적화된 prefetching: URL 데이터를 다시 녹아, App Shell에서 세션 데이터를 포함하거나, 나중에 탐색 단계로 비싼 작업을 방어. <a href="#/docs/app/guides/optimizing-prefetching">↗ 프리페치 최적화</a></li>
<li><a href="#/docs/app/api-reference/functions/prefetch">prefetch</a>: prefetch 함수를 가진 per-link prefetch 또는 항법까지 defer 주근처 작업.</li>
<li>탐색: 사용자가 탐색 기능으로 이동할 때까지 Defer 런타임 작업. <a href="#/docs/app/api-reference/functions/navigation">↗ navigation</a></li>
</ul>
`,
  en: `<p>The <code>ensureStatic</code> route segment config requires selected route output to be static instead of rendered per request. Export it from a <a href="#/docs/app/api-reference/file-conventions/page">page</a> or <a href="#/docs/app/api-reference/file-conventions/layout">layout</a> to enforce this requirement for the <a href="#/docs/app/glossary#app-shell">App Shell</a>, per-link prefetches, or the complete server-rendered route.</p>
<p>Use it so later changes cannot add request-time server rendering to a navigation stage that must stay static. See <a href="#/docs/app/guides/keeping-pages-static">Keeping pages static</a> for a worked example of each level.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>The <code>ensureStatic</code> export only works when <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents"><code>cacheComponents</code></a> is enabled. The build fails otherwise.</li>
<li>Exporting <code>ensureStatic</code> from a Client Component throws an error.</li>
</ul>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={1} title="app/blog/layout.tsx"'><code>export const ensureStatic = 'navigation'

export default function Layout({ children }: { children: React.ReactNode }) {
  return &lt;&gt;{children}&lt;/&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={1} title="app/blog/layout.js"'><code>export const ensureStatic = 'navigation'

export default function Layout({ children }) {
  return &lt;&gt;{children}&lt;/&gt;
}</code></pre>
<h2 id="reference">Reference</h2>
<p>The export accepts <code>'auto'</code>, <code>'shell'</code>, <code>'prefetch'</code>, <code>'navigation'</code>, or <code>false</code>. The default is <code>'auto'</code>, which is equivalent to omitting the export.</p>
<p><code>ensureStatic</code> controls which server-rendered output must be static. With Partial Prefetching, that output can be the App Shell, an optional per-link prefetch, or the complete route rendered during navigation. These outputs are called <a href="#/docs/app/glossary#navigation-stages">navigation stages</a>. Each stricter level also includes the earlier stages.</p>
<table>
<thead>
<tr>
<th>Value</th>
<th>Output that must be static</th>
</tr>
</thead>
<tbody><tr>
<td><code>'auto'</code> (default)</td>
<td>No additional static requirement</td>
</tr>
<tr>
<td><code>'shell'</code></td>
<td>App Shell</td>
</tr>
<tr>
<td><code>'prefetch'</code></td>
<td>App Shell and per-link prefetch</td>
</tr>
<tr>
<td><code>'navigation'</code></td>
<td>Complete server-rendered route</td>
</tr>
</tbody></table>
<p><code>false</code> does not select a static level. It preserves normal rendering behavior and prevents another segment from applying <code>'shell'</code>, <code>'prefetch'</code>, or <code>'navigation'</code> to the route. See <a href="#/docs/app/api-reference/file-conventions/route-segment-config/ensureStatic#false"><code>false</code></a>.</p>
<h3 id="shell"><code>'shell'</code></h3>
<p>Requires the <a href="#/docs/app/glossary#app-shell">App Shell</a> loaded by a default <code>&lt;Link&gt;</code> to be static. Without <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">Partial Prefetching</a> there is no App Shell, so the value has no effect and Next.js logs a warning.</p>
<p>The shell can include static or cached content and <code>&lt;Suspense&gt;</code> fallbacks. Request-specific content behind <code>&lt;Suspense&gt;</code> can render during a later per-link prefetch with <a href="#/docs/app/api-reference/components/link#prefetch"><code>&lt;Link prefetch={true}&gt;</code></a>, or during navigation.</p>
<p>For an individual subtree, <a href="#/docs/app/api-reference/functions/prefetch"><code>await prefetch()</code></a> provides similar behavior by deferring code below the call to a per-link prefetch or navigation. Setting <code>'shell'</code> enforces that stage boundary across the route without adding <code>await prefetch()</code> to each request-specific subtree. See <a href="#/docs/app/guides/optimizing-prefetching#defer-work-to-a-later-stage">Defer work to a later stage</a> for the per-subtree controls.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>'shell'</code> does not require per-link prefetches to be static. If the route reads <code>cookies()</code>, <code>headers()</code>, or URL data before <a href="#/docs/app/api-reference/functions/navigation"><code>await navigation()</code></a>, each visible <a href="#/docs/app/api-reference/components/link#prefetch"><code>&lt;Link prefetch={true}&gt;</code></a> can still trigger a server render. Use <a href="#/docs/app/api-reference/file-conventions/route-segment-config/ensureStatic#prefetch"><code>'prefetch'</code></a> when per-link prefetches must also come from static output.</p>
</blockquote>
<h3 id="prefetch"><code>'prefetch'</code></h3>
<p>Requires both the App Shell and per-link prefetches to be static. Without <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">Partial Prefetching</a>, the value adds no requirement and links keep their normal full-prefetch behavior. A full prefetch can include request-specific data and is not guaranteed to be static.</p>
<p>A per-link prefetch from <a href="#/docs/app/api-reference/components/link#prefetch"><code>&lt;Link prefetch={true}&gt;</code></a> can load static or cached <a href="#/docs/app/guides/optimizing-prefetching#resolve-url-data-at-prefetch-time">URL-specific content</a> before the user follows the link. Request-specific content behind <code>&lt;Suspense&gt;</code> renders when the navigation completes the route.</p>
<p>The <a href="#/docs/app/glossary#static-shell">static HTML shell</a> can also include this static or cached per-link content. Unlike a per-link prefetch, it cannot include request-specific data because the HTML shell is prerendered.</p>
<p>For an individual subtree, <a href="#/docs/app/api-reference/functions/navigation"><code>await navigation()</code></a> provides similar behavior by deferring code below the call until navigation. Setting <code>'prefetch'</code> enforces that stage boundary across the route without adding <code>await navigation()</code> to each request-specific subtree. See <a href="#/docs/app/guides/optimizing-prefetching#keep-the-prefetch-static">Keep the prefetch static</a> for shaping one route this way.</p>
<h3 id="navigation"><code>'navigation'</code></h3>
<p>Requires the complete server-rendered route to be produced during prerendering, so initial loads and client navigations use static output. This value works with Cache Components alone and does not require Partial Prefetching.</p>
<p>A <a href="#/docs/app/api-reference/components/link#prefetch"><code>&lt;Link prefetch="navigation"&gt;</code></a> to the route also loads only static output, even for a parameter that was not prerendered. With <code>ensureStatic = 'shell'</code> or <code>'prefetch'</code>, the same link loads the static output first, then renders content that reads request data, such as <code>cookies()</code>, on the server for that user.</p>
<p>To require static server output for the entire app, set <code>'navigation'</code> on the root layout. See <a href="#/docs/app/api-reference/file-conventions/route-segment-config/ensureStatic#combining-levels-across-layouts-and-pages">Combining levels across layouts and pages</a> for how levels apply across a route.</p>
<h4 id="validation">Validation</h4>
<p>With <code>'shell'</code> and <code>'prefetch'</code>, request-specific work inside <code>&lt;Suspense&gt;</code> can move to a later navigation stage. These values do not add build validation. When <a href="https://nextjs.org/docs/messages/instant-navigation-validation">Instant Navigation validation</a> is enabled, it can report request-specific work outside <code>&lt;Suspense&gt;</code> because it blocks the navigation.</p>
<p><code>'navigation'</code> is the final server-rendering stage, so no later stage remains. Next.js validates its complete static-output requirement during both <code>next dev</code> and <code>next build</code>. In development, errors include source-mapped stack traces that update as you edit. Build output is more abbreviated, so you may need to run <a href="#/docs/app/guides/building#debug-prerender-errors"><code>next build --debug-prerender</code></a> for detailed stack traces and code frames. See <a href="#/docs/app/guides/instant-navigation">Ensuring instant navigations</a> for the development workflow.</p>
<p>With <code>ensureStatic = 'navigation'</code>, the following server content fails validation, even when it is wrapped in <code>&lt;Suspense&gt;</code> or the segment sets <a href="#/docs/app/api-reference/file-conventions/route-segment-config/instant#disabling-instant"><code>instant = false</code></a>:</p>
<ul>
<li><a href="https://nextjs.org/docs/messages/static-route-dynamic">Uncached data</a>, including a <code>fetch</code> or database call without <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code></a>, and <a href="#/docs/app/api-reference/functions/connection"><code>connection()</code></a>.</li>
<li><a href="https://nextjs.org/docs/messages/static-route-runtime">Runtime data</a>, such as <code>cookies()</code>, <code>headers()</code>, and server-side <code>searchParams</code>.</li>
<li>A <code>use cache</code> scope whose <a href="#/docs/app/api-reference/functions/cacheLife#expire"><code>expire</code></a> is under five minutes, <a href="#/docs/app/api-reference/functions/cacheLife#stale"><code>stale</code></a> is under 30 seconds, or <a href="#/docs/app/api-reference/functions/cacheLife#revalidate"><code>revalidate</code></a> is <code>0</code>. A <code>stale</code> time between 30 seconds and five minutes is allowed.</li>
<li>A promise for request-dependent server data passed to a Client Component, whether or not the component reads it.</li>
</ul>
<p>These constraints also apply to <a href="#/docs/app/api-reference/functions/generate-metadata"><code>generateMetadata</code></a> and <a href="#/docs/app/api-reference/functions/generate-viewport"><code>generateViewport</code></a>.</p>
<p>Data cached with <code>use cache</code> can be prerendered. <a href="#/docs/app/api-reference/functions/prefetch"><code>prefetch()</code></a> and <a href="#/docs/app/api-reference/functions/navigation"><code>navigation()</code></a> are also allowed because a static prerender continues through their stage boundaries.</p>
<h4 id="dynamic-route-parameters">Dynamic route parameters</h4>
<p>With <code>'navigation'</code>, a dynamic route must export <a href="#/docs/app/api-reference/functions/generate-static-params"><code>generateStaticParams()</code></a> and return at least one complete parameter set. Each result must include every dynamic parameter in the route, even if the parameter is unused or only read in a Client Component.</p>
<p>Values returned by <code>generateStaticParams()</code> are available during prerendering. When a request uses a value that was not prerendered at build time, Next.js waits for the static result to be generated before serving it.</p>
<p>With <code>'shell'</code> or <code>'prefetch'</code>, a value that was not prerendered serves the route's fallback shell instead, with <code>&lt;Suspense&gt;</code> fallbacks in place of its content, while Next.js generates the page in the background. See <a href="#/docs/app/guides/incremental-static-regeneration-cache-components#at-runtime">ISR with Cache Components</a>.</p>
<p>The build fails when <code>generateStaticParams()</code> is missing or returns an incomplete parameter set. See the <a href="https://nextjs.org/docs/messages/generate-static-params#with-ensurestatic"><code>generateStaticParams</code> error guide</a>.</p>
<h4 id="client-components">Client Components</h4>
<p>Client Components can load request-specific content in the browser. Inside <code>&lt;Suspense&gt;</code>, <code>use(browser())</code> and <a href="#/docs/app/api-reference/functions/io"><code>use(io())</code></a> are allowed. The prerender includes the fallback for the deferred content. See <a href="#/docs/app/guides/single-page-applications#rendering-components-only-in-the-browser">Rendering components only in the browser</a>.</p>
<p>Client hooks such as <a href="#/docs/app/api-reference/functions/use-params"><code>useParams()</code></a> and <a href="#/docs/app/api-reference/functions/use-search-params"><code>useSearchParams()</code></a> are also allowed. Dynamic routes still require <code>generateStaticParams()</code>. Passing a request-dependent promise from a Server Component still requires server work and produces an error.</p>
<h3 id="false"><code>false</code></h3>
<p>With Partial Prefetching, <code>false</code> keeps the route's normal rendering behavior and fails the build if another segment sets <code>'shell'</code>, <code>'prefetch'</code>, or <code>'navigation'</code>. Use it to signal that a segment is not meant to be statically optimized.</p>
<h2 id="how-ensurestatic-differs-from-instant">How <code>ensureStatic</code> differs from <code>instant</code></h2>
<p><code>ensureStatic</code> requires selected server-rendered output to avoid request-time work. Use it when the App Shell, a per-link prefetch, or the complete route must be static.</p>
<p><a href="#/docs/app/api-reference/file-conventions/route-segment-config/instant"><code>instant</code></a> validates whether a navigation can update the UI immediately. Cached or prerendered UI can satisfy this requirement while request-specific content streams later behind <code>&lt;Suspense&gt;</code>.</p>
<p>Setting <code>instant = false</code> disables Instant Navigation validation for the route. The <code>'shell'</code> and <code>'prefetch'</code> values still make the client request the corresponding static output, but neither value adds separate build validation. A static prefetch can still include a parent layout, metadata, and Client Component preload hints even when the page UI renders only after the user follows the link. The <code>'navigation'</code> value uses separate complete static-output validation, which <code>instant = false</code> does not relax.</p>
<h2 id="combining-levels-across-layouts-and-pages">Combining levels across layouts and pages</h2>
<p>A level set on the root layout applies to every route in the app. A level set on another layout applies to every route that renders it, including its nested layouts, pages, and <a href="#/docs/app/api-reference/file-conventions/parallel-routes">parallel routes</a>. Within a route, the level covers every segment, including the layouts above the one that sets it.</p>
<p>Leaving the export unset or setting it to <code>'auto'</code> is compatible with any level and preserves another segment's setting. A descendant can set a stricter static level, but not a weaker one:</p>
<pre data-lang='tsx title="app/blog/layout.tsx"'><code>export const ensureStatic = 'prefetch'</code></pre>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>export const ensureStatic = 'navigation' // allowed, stricter than 'prefetch'</code></pre>
<p>A weaker level on a child segment fails the build:</p>
<pre data-lang='text title="Terminal"'><code>A child segment cannot override a parent segment with a less-constrained \`ensureStatic\`.</code></pre>
<p>Mixing <code>false</code> with <code>'shell'</code>, <code>'prefetch'</code>, or <code>'navigation'</code> in a parent and child fails with:</p>
<pre data-lang='text title="Terminal"'><code>A child segment cannot override a parent segment with an incompatible \`ensureStatic\`.</code></pre>
<p>Parallel routes rendered together must set the same value, leave the export unset, or use <code>'auto'</code>. Conflicting values fail with:</p>
<pre data-lang='text title="Terminal"'><code>Parallel slots cannot have incompatible \`ensureStatic\`.</code></pre>
<h2 id="typescript">TypeScript</h2>
<pre data-lang='tsx title="app/blog/layout.tsx"'><code>type EnsureStatic = 'auto' | 'shell' | 'prefetch' | 'navigation' | false

export const ensureStatic: EnsureStatic = 'navigation'</code></pre>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.4.0</code></td>
<td><code>ensureStatic</code> introduced.</td>
</tr>
</tbody></table>
<h2 id="next-steps">Next Steps</h2>
<p>Choose a static level or defer selected subtrees to a later navigation stage.</p>
<ul>
<li><a href="#/docs/app/guides/keeping-pages-static">Keeping pages static</a>: Keep selected route output static as your app changes.</li>
<li><a href="#/docs/app/guides/optimizing-prefetching">Optimizing prefetching</a>: Resolve per-link URL data, include session data in the App Shell, or defer expensive work to a later navigation stage.</li>
<li><a href="#/docs/app/api-reference/functions/prefetch">prefetch</a>: Defer runtime work until a per-link prefetch or navigation with the prefetch function.</li>
<li><a href="#/docs/app/api-reference/functions/navigation">navigation</a>: Defer runtime work until the user navigates with the navigation function.</li>
</ul>
`
})
