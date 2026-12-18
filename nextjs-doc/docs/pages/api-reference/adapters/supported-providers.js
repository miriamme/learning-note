registerDocument("/docs/pages/api-reference/adapters/supported-providers", {
  ko: `<h1 id="adapter-support-by-provider">공급자별 어댑터 지원 현황</h1>
<p>이 매트릭스는 다음의 호환성 테스트 제품군을 얼마나 많이 보여줍니다. 각 배포 어댑터 패스, 기능으로 기능. 다음을 확인하려면 다음을 사용하십시오.js는 플랫폼이 어댑터를 통해 지원됩니다.</p>
<p>각 공급자는 접합기 시험 스위트의 그것의 자신의 뛰기의 결과를 업로드합니다. 퍼센트는 가장 최근의 런치에서 전달된 assertions의 공유입니다. 어댑터를 확인하는 것을 배우려면 Deploying을 플랫폼에 볼 수 있습니다. <a href="#/docs/pages/api-reference/adapters/testing-adapters">↗ adapter test suite</a> <a href="#/docs/app/guides/deploying-to-platforms#verified-adapters">↗ Deploying to platforms</a></p>
<h2 id="providers">공급자</h2>
<table>
<thead>
<tr>
<th>회사 소개</th>
<th>전체 지원</th>
<th>간행물</th>
<th>최신 실행</th>
</tr>
</thead>
<tbody><tr>
<td>Bun</td>
<td>97.4%</td>
<td>3,739/3,838</td>
<td>2026-10-21</td>
</tr>
<tr>
<td>Vercel</td>
<td>100.0%</td>
<td>5,188/5,188</td>
<td><a href="https://github.com/vercel/next.js/actions/runs/50186339859">2026-12-18</a></td>
</tr>
</tbody></table>
<h2 id="support-by-feature">기능에 의해 지원</h2>
<p>각 셀은 전달된 assertions의 공유를 보여줍니다. 전달된 총 수에 따라. "자료"는 공급자의 최신 실행이 그 특징에 대한 경고가 없었다는 것을 의미합니다.</p>
<table>
<thead>
<tr>
<th>기능</th>
<th>Bun</th>
<th>Vercel</th>
</tr>
</thead>
<tbody><tr>
<td>Navigation &amp; Router API</td>
<td>96.2% (282/293)</td>
<td>100.0% (454/454)</td>
</tr>
<tr>
<td>Redirects, Rewrites &amp; Route Matching</td>
<td>100.0% (90/90)</td>
<td>100.0% (181/181)</td>
</tr>
<tr>
<td>Dynamic Routes &amp; Params</td>
<td>100.0% (59/59)</td>
<td>100.0% (80/80)</td>
</tr>
<tr>
<td>Middleware Core</td>
<td>97.6% (205/210)</td>
<td>100.0% (233/233)</td>
</tr>
<tr>
<td>Middleware Rewrites &amp; Redirects</td>
<td>99.0% (99/100)</td>
<td>100.0% (46/46)</td>
</tr>
<tr>
<td>Middleware Matchers</td>
<td>100.0% (23/23)</td>
<td>100.0% (26/26)</td>
</tr>
<tr>
<td>Middleware Headers &amp; Response</td>
<td>100.0% (43/43)</td>
<td>100.0% (43/43)</td>
</tr>
<tr>
<td>Middleware Request Handling</td>
<td>100.0% (14/14)</td>
<td>100.0% (16/16)</td>
</tr>
<tr>
<td>프록시</td>
<td>100.0% (38/38)</td>
<td>100.0% (97/97)</td>
</tr>
<tr>
<td>PPR</td>
<td>98.1% (51/52)</td>
<td>100.0% (68/68)</td>
</tr>
<tr>
<td>캐시 컴포넌트</td>
<td>99.4% (154/155)</td>
<td>100.0% (233/233)</td>
</tr>
<tr>
<td>Segment Cache</td>
<td>98.7% (235/238)</td>
<td>100.0% (395/395)</td>
</tr>
<tr>
<td>캐시 API 사용</td>
<td>93.3% (42/45)</td>
<td>100.0% (65/65)</td>
</tr>
<tr>
<td>Prefetch</td>
<td>99.2% (127/128)</td>
<td>100.0% (178/178)</td>
</tr>
<tr>
<td>Revalidation</td>
<td>100.0% (71/71)</td>
<td>100.0% (86/86)</td>
</tr>
<tr>
<td>라우트 핸들러</td>
<td>97.6% (83/85)</td>
<td>100.0% (110/110)</td>
</tr>
<tr>
<td>평행선 및 교차점</td>
<td>99.0% (204/206)</td>
<td>100.0% (214/214)</td>
</tr>
<tr>
<td>App Router Fundamentals</td>
<td>93.6% (218/233)</td>
<td>100.0% (408/408)</td>
</tr>
<tr>
<td>App Router Error Boundaries &amp; 찾을 수 없음</td>
<td>97.0% (64/66)</td>
<td>100.0% (75/75)</td>
</tr>
<tr>
<td>App Router Hooks &amp; Params</td>
<td>100.0% (16/16)</td>
<td>100.0% (22/22)</td>
</tr>
<tr>
<td>App Router Client Cache 및 Transitions</td>
<td>100.0% (10/10)</td>
<td>100.0% (12/12)</td>
</tr>
<tr>
<td>Pages Router</td>
<td>100.0% (53/53)</td>
<td>100.0% (57/57)</td>
</tr>
<tr>
<td>Data Fetching &amp; Rendering</td>
<td>94.6% (332/351)</td>
<td>100.0% (387/387)</td>
</tr>
<tr>
<td>Server Actions</td>
<td>100.0% (225/225)</td>
<td>100.0% (259/259)</td>
</tr>
<tr>
<td>i18n</td>
<td>100.0% (91/91)</td>
<td>100.0% (116/116)</td>
</tr>
<tr>
<td>BasePath &amp; Trailing Slash</td>
<td>100.0% (163/163)</td>
<td>100.0% (177/177)</td>
</tr>
<tr>
<td>URL, Query 및 Hash 처리</td>
<td>100.0% (28/28)</td>
<td>100.0% (36/36)</td>
</tr>
<tr>
<td>Metadata, OG 및 SEO</td>
<td>100.0% (143/143)</td>
<td>100.0% (269/269)</td>
</tr>
<tr>
<td>Styling &amp; CSS</td>
<td>79.1% (102/129)</td>
<td>100.0% (151/151)</td>
</tr>
<tr>
<td>구성, 빌드 및 툴링</td>
<td>97.8% (131/134)</td>
<td>100.0% (233/233)</td>
</tr>
<tr>
<td>Runtime, Platform &amp; 호환</td>
<td>98.2% (54/55)</td>
<td>100.0% (66/66)</td>
</tr>
<tr>
<td>Observability &amp; Diagnostics</td>
<td>100.0% (17/17)</td>
<td>100.0% (26/26)</td>
</tr>
<tr>
<td>Edge 런타임</td>
<td>100.0% (22/22)</td>
<td>100.0% (28/28)</td>
</tr>
<tr>
<td>next/image</td>
<td>100.0% (68/68)</td>
<td>100.0% (111/111)</td>
</tr>
<tr>
<td>next/font</td>
<td>100.0% (4/4)</td>
<td>100.0% (20/20)</td>
</tr>
<tr>
<td>양식</td>
<td>100.0% (21/21)</td>
<td>100.0% (29/29)</td>
</tr>
<tr>
<td>Static Export &amp; Deployment</td>
<td>100.0% (5/5)</td>
<td>100.0% (5/5)</td>
</tr>
<tr>
<td>기타 (캐치 올)</td>
<td>98.7% (152/154)</td>
<td>100.0% (176/176)</td>
</tr>
</tbody></table>
`,
  en: `<h1 id="adapter-support-by-provider">Adapter Support by Provider</h1>
<p>This matrix shows how much of the Next.js compatibility test suite each deployment adapter passes, feature by feature. Use it to check which Next.js features a platform supports through its adapter.</p>
<p>Each provider uploads the results of its own run of the <a href="#/docs/pages/api-reference/adapters/testing-adapters">adapter test suite</a>. A percentage is the share of assertions that passed in the most recent run that provider uploaded. To learn what makes an adapter verified, see <a href="#/docs/app/guides/deploying-to-platforms#verified-adapters">Deploying to platforms</a>.</p>
<h2 id="providers">Providers</h2>
<table>
<thead>
<tr>
<th>Provider</th>
<th>Overall support</th>
<th>Assertions passed</th>
<th>Latest run</th>
</tr>
</thead>
<tbody><tr>
<td>Bun</td>
<td>97.4%</td>
<td>3,739/3,838</td>
<td>2026-10-21</td>
</tr>
<tr>
<td>Vercel</td>
<td>100.0%</td>
<td>5,188/5,188</td>
<td><a href="https://github.com/vercel/next.js/actions/runs/50186339859">2026-12-18</a></td>
</tr>
</tbody></table>
<h2 id="support-by-feature">Support by feature</h2>
<p>Each cell shows the share of assertions that passed, followed by the passed and total counts. "No data" means the provider's latest run had no assertions for that feature.</p>
<table>
<thead>
<tr>
<th>Feature</th>
<th>Bun</th>
<th>Vercel</th>
</tr>
</thead>
<tbody><tr>
<td>Navigation &amp; Router APIs</td>
<td>96.2% (282/293)</td>
<td>100.0% (454/454)</td>
</tr>
<tr>
<td>Redirects, Rewrites &amp; Route Matching</td>
<td>100.0% (90/90)</td>
<td>100.0% (181/181)</td>
</tr>
<tr>
<td>Dynamic Routes &amp; Params</td>
<td>100.0% (59/59)</td>
<td>100.0% (80/80)</td>
</tr>
<tr>
<td>Middleware Core</td>
<td>97.6% (205/210)</td>
<td>100.0% (233/233)</td>
</tr>
<tr>
<td>Middleware Rewrites &amp; Redirects</td>
<td>99.0% (99/100)</td>
<td>100.0% (46/46)</td>
</tr>
<tr>
<td>Middleware Matchers</td>
<td>100.0% (23/23)</td>
<td>100.0% (26/26)</td>
</tr>
<tr>
<td>Middleware Headers &amp; Response</td>
<td>100.0% (43/43)</td>
<td>100.0% (43/43)</td>
</tr>
<tr>
<td>Middleware Request Handling</td>
<td>100.0% (14/14)</td>
<td>100.0% (16/16)</td>
</tr>
<tr>
<td>Proxy</td>
<td>100.0% (38/38)</td>
<td>100.0% (97/97)</td>
</tr>
<tr>
<td>PPR</td>
<td>98.1% (51/52)</td>
<td>100.0% (68/68)</td>
</tr>
<tr>
<td>Cache Components</td>
<td>99.4% (154/155)</td>
<td>100.0% (233/233)</td>
</tr>
<tr>
<td>Segment Cache</td>
<td>98.7% (235/238)</td>
<td>100.0% (395/395)</td>
</tr>
<tr>
<td>use cache API</td>
<td>93.3% (42/45)</td>
<td>100.0% (65/65)</td>
</tr>
<tr>
<td>Prefetch</td>
<td>99.2% (127/128)</td>
<td>100.0% (178/178)</td>
</tr>
<tr>
<td>Revalidation</td>
<td>100.0% (71/71)</td>
<td>100.0% (86/86)</td>
</tr>
<tr>
<td>Route Handlers</td>
<td>97.6% (83/85)</td>
<td>100.0% (110/110)</td>
</tr>
<tr>
<td>Parallel &amp; Intercepting Routes</td>
<td>99.0% (204/206)</td>
<td>100.0% (214/214)</td>
</tr>
<tr>
<td>App Router Fundamentals</td>
<td>93.6% (218/233)</td>
<td>100.0% (408/408)</td>
</tr>
<tr>
<td>App Router Error Boundaries &amp; Not Found</td>
<td>97.0% (64/66)</td>
<td>100.0% (75/75)</td>
</tr>
<tr>
<td>App Router Hooks &amp; Params</td>
<td>100.0% (16/16)</td>
<td>100.0% (22/22)</td>
</tr>
<tr>
<td>App Router Client Cache &amp; Transitions</td>
<td>100.0% (10/10)</td>
<td>100.0% (12/12)</td>
</tr>
<tr>
<td>Pages Router</td>
<td>100.0% (53/53)</td>
<td>100.0% (57/57)</td>
</tr>
<tr>
<td>Data Fetching &amp; Rendering</td>
<td>94.6% (332/351)</td>
<td>100.0% (387/387)</td>
</tr>
<tr>
<td>Server Actions</td>
<td>100.0% (225/225)</td>
<td>100.0% (259/259)</td>
</tr>
<tr>
<td>i18n</td>
<td>100.0% (91/91)</td>
<td>100.0% (116/116)</td>
</tr>
<tr>
<td>BasePath &amp; Trailing Slash</td>
<td>100.0% (163/163)</td>
<td>100.0% (177/177)</td>
</tr>
<tr>
<td>URL, Query &amp; Hash Handling</td>
<td>100.0% (28/28)</td>
<td>100.0% (36/36)</td>
</tr>
<tr>
<td>Metadata, OG &amp; SEO</td>
<td>100.0% (143/143)</td>
<td>100.0% (269/269)</td>
</tr>
<tr>
<td>Styling &amp; CSS</td>
<td>79.1% (102/129)</td>
<td>100.0% (151/151)</td>
</tr>
<tr>
<td>Configuration, Build &amp; Tooling</td>
<td>97.8% (131/134)</td>
<td>100.0% (233/233)</td>
</tr>
<tr>
<td>Runtime, Platform &amp; Compatibility</td>
<td>98.2% (54/55)</td>
<td>100.0% (66/66)</td>
</tr>
<tr>
<td>Observability &amp; Diagnostics</td>
<td>100.0% (17/17)</td>
<td>100.0% (26/26)</td>
</tr>
<tr>
<td>Edge Runtime</td>
<td>100.0% (22/22)</td>
<td>100.0% (28/28)</td>
</tr>
<tr>
<td>next/image</td>
<td>100.0% (68/68)</td>
<td>100.0% (111/111)</td>
</tr>
<tr>
<td>next/font</td>
<td>100.0% (4/4)</td>
<td>100.0% (20/20)</td>
</tr>
<tr>
<td>Forms</td>
<td>100.0% (21/21)</td>
<td>100.0% (29/29)</td>
</tr>
<tr>
<td>Static Export &amp; Deployment</td>
<td>100.0% (5/5)</td>
<td>100.0% (5/5)</td>
</tr>
<tr>
<td>Other (catch-all)</td>
<td>98.7% (152/154)</td>
<td>100.0% (176/176)</td>
</tr>
</tbody></table>
`
})
