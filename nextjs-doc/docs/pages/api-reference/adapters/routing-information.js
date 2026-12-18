registerDocument("/docs/pages/api-reference/adapters/routing-information", {
  ko: `<p><code>onBuildComplete</code>의 <code>routing</code> 객체는 <code>routing</code>의 전체 정보를 제공하여 처리 된 패턴을 배포 할 수 있습니다.</p>
<h2 id="routingbeforemiddleware"><code>routing.beforeMiddleware</code></h2>
<p>Midware 실행 전에 적용되는 루트. 이들은 생성 된 헤더와 리디렉션 동작을 포함한다.</p>
<h2 id="routingmiddlewarematchers"><code>routing.middlewareMatchers</code></h2>
<p>이 빌드에 대한 미들웨어 성냥꾼 정의. 미들웨어가 주어진 요청을 위해 부각되어야한다는 것을 결정하기 위해 이러한 것을 사용합니다.</p>
<h2 id="routingbeforefiles"><code>routing.beforeFiles</code></h2>
<p>filesystem 경로 일치하기 전에 체크된 경로를 다시 작성합니다.</p>
<h2 id="routingafterfiles"><code>routing.afterFiles</code></h2>
<p>파일시스템 경로 일치 후 확인된 경로를 다시 작성합니다.</p>
<h2 id="routingdynamicroutes"><code>routing.dynamicRoutes</code></h2>
<p><code>[slug]</code>과 catch-all 경로과 같은 경로 세그먼트에서 생성 된 동적 매치.</p>
<h2 id="routingonmatch"><code>routing.onMatch</code></h2>
<p>성공적으로 일치한 후 적용되는 루트, 해시된 정적 자산에 대한 immutable cache headers와 같은.</p>
<h2 id="routingfallback"><code>routing.fallback</code></h2>
<p>초기 단계가 일치하지 않은 경우 최종 재 작성 경로가 체크됩니다.</p>
<h2 id="common-route-fields">Common Route Fields</h2>
<p>각 경로 항목</p>
<ul>
<li><code>source</code>: 기존 경로 패턴 ( 생성 된 내부 규칙에 대한 옵션)</li>
<li><code>sourceRegex</code>: 일치하는 요구에 대 한 준수 regex</li>
<li><code>destination</code>: 내부 <code>destination</code> 또는 <code>destination</code> 리디렉션</li>
<li><code>headers</code>: 머리가 적용</li>
<li><code>has</code>: 긍정적인 일치 조건</li>
<li><code>missing</code>: 부정 일치 조건</li>
<li><code>status</code>: 리디렉션 <code>status</code> 코드</li>
<li><code>priority</code>: 내부 경로 <code>priority</code> 깃발</li>
</ul>
`,
  en: `<p>The <code>routing</code> object in <code>onBuildComplete</code> provides complete routing information with processed patterns ready for deployment:</p>
<h2 id="routingbeforemiddleware"><code>routing.beforeMiddleware</code></h2>
<p>Routes applied before middleware execution. These include generated header and redirect behavior.</p>
<h2 id="routingmiddlewarematchers"><code>routing.middlewareMatchers</code></h2>
<p>Middleware matcher definitions emitted for this build. Use these to decide whether middleware should be invoked for a given request.</p>
<h2 id="routingbeforefiles"><code>routing.beforeFiles</code></h2>
<p>Rewrite routes checked before filesystem route matching.</p>
<h2 id="routingafterfiles"><code>routing.afterFiles</code></h2>
<p>Rewrite routes checked after filesystem route matching.</p>
<h2 id="routingdynamicroutes"><code>routing.dynamicRoutes</code></h2>
<p>Dynamic matchers generated from route segments such as <code>[slug]</code> and catch-all routes.</p>
<h2 id="routingonmatch"><code>routing.onMatch</code></h2>
<p>Routes that apply after a successful match, such as immutable cache headers for hashed static assets.</p>
<h2 id="routingfallback"><code>routing.fallback</code></h2>
<p>Final rewrite routes checked when earlier phases did not produce a match.</p>
<h2 id="common-route-fields">Common Route Fields</h2>
<p>Each route entry can include:</p>
<ul>
<li><code>source</code>: Original route pattern (optional for generated internal rules)</li>
<li><code>sourceRegex</code>: Compiled regex for matching requests</li>
<li><code>destination</code>: Internal destination or redirect destination</li>
<li><code>headers</code>: Headers to apply</li>
<li><code>has</code>: Positive matching conditions</li>
<li><code>missing</code>: Negative matching conditions</li>
<li><code>status</code>: Redirect status code</li>
<li><code>priority</code>: Internal route priority flag</li>
</ul>
`
})
