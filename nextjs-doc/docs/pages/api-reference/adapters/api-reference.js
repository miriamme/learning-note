registerDocument("/docs/pages/api-reference/adapters/api-reference", {
  ko: `<h2 id="async-modifyconfigconfig-context"><code>async modifyConfig(config, context)</code></h2>
<p><code>next.config.js</code> 파일을 로드하는 모든 CLI 명령을 호출하여 구성의 수정을 허용.</p>
<p><strong>Parameters:</strong></p>
<ul>
<li><code>config</code>: 완전한 Next.js 구성 객체</li>
<li><code>context.phase</code>: 현재 빌드 단계 (단계 참조) <a href="#/docs/app/api-reference/config/next-config-js#phase">↗ phases</a></li>
<li><code>context.nextVersion</code>: Next.js의 버전 사용</li>
<li><code>context.projectDir</code>: Next.js 프로젝트 디렉터리에 절대 경로</li>
</ul>
<p>반환: 수정된 구성 객체 (Async 일 수 있습니다)</p>
<h2 id="getcapabilitiescontext"><code>getCapabilities(context)</code></h2>
<p>Next.js 이전에 호출된 어댑터 출력을 생성하여 배포 대상이 지원하는 것을 선언합니다. Hook은 옵션 및 동기입니다.</p>
<p><strong>Parameters:</strong></p>
<ul>
<li><code>context.config</code>: 최종 Next.js 구성 (<code>modifyConfig</code> 적용)</li>
</ul>
<p>반환: 뒤에 오는 선택적인 기능을 가진 목표. omitted 또는 <code>false</code> 기능은 기본 산출 행동을 지킵니다.</p>
<ul>
<li><code>supportsHtmlLimitedBotPrerenders</code>: 배포 대상은 사전 렌더링 된 페이지를 제공 할 때 구성 <a href="#/docs/app/api-reference/config/next-config-js/htmlLimitedBots">htmlLimitedBots</a> 패턴을 명예, 그래서 일치 사용자 에이전트는 초기 HTML <code>&lt;head&gt;</code>에서 완전한 메타 데이터를 수신. Next.js 그 다음 <code>config.bypassFor</code>에서 사용자 에이전트 상태를 미리 렌더링 출력합니다. <a href="#/docs/app/api-reference/adapters/output-types#prerenders-outputsprerenders">↗ prerender outputs</a></li>
<li><code>supportsPrerenderMethodBypass</code>: 배포 대상은 캐시 우회 규칙에 HTTP 방법 조건을 지원합니다. Next.js는 <code>config.bypassFor</code>에서 Server Action 헤더와 멀티 파트 조건을 1 <code>{ type: 'method', value: 'POST' }</code> 상태로 교체합니다.</li>
</ul>
<h2 id="async-onbuildcompletecontext"><code>async onBuildComplete(context)</code></h2>
<p>빌드 프로세스가 경로와 출력에 대한 자세한 정보를 완료 한 후 호출.</p>
<p><strong>Parameters:</strong></p>
<ul>
<li><code>context.routing</code>: Next.js 라우팅 단계 및 메타데이터를 포함하는 개체<ul>
<li><code>routing.beforeMiddleware</code>: 미들웨어 전에 실행되는 경로 ( 헤더와 리디렉션 핸들링 포함)</li>
<li><code>routing.middlewareMatchers</code>: 이 빌드에 대한 중간 파일 성냥꾼 정의, 미들웨어가 주어진 요청에 대해 부각되어야 결정하는 데 사용</li>
<li><code>routing.beforeFiles</code>: 파일시스템 경로 매칭하기 전에 체크된 경로를 씁니다.</li>
<li><code>routing.afterFiles</code>: 파일시스템 경로 일치 후 체크된 경로를 다시 작성</li>
<li><code>routing.dynamicRoutes</code>: 동적인 경로 어울리는 테이블</li>
<li><code>routing.onMatch</code>: 성공적인 경기 후 적용되는 루트 (예를 들어 immutable static Asset cache headers)</li>
<li><code>routing.fallback</code>: 최종 재 작성 fallback 경로</li>
<li><code>routing.shouldNormalizeNextData</code>: <code>/_next/data/&lt;buildId&gt;/...</code> URL이 일치해야 하는지 여부</li>
<li><code>routing.rsc</code>: React Server 컴포넌트 라우팅 동작에 사용되는 루트 메타데이터</li>
</ul>
</li>
<li><code>context.outputs</code>: 유형에 의해 조직된 모든 건축 산출에 관하여 상세한 정보</li>
<li><code>context.projectDir</code>: Next.js 프로젝트 디렉터리에 절대 경로</li>
<li><code>context.repoRoot</code>: 검출된 저장소 루트에 절대 경로</li>
<li><code>context.distDir</code>: 빌드 출력 디렉터리에 절대 경로</li>
<li><code>context.config</code>: 최종 Next.js 구성 (<code>modifyConfig</code> 적용)</li>
<li><code>context.nextVersion</code>: Next.js의 버전 사용</li>
<li><code>context.buildId</code>: 현재 빌드에 대한 고유 식별자</li>
</ul>
`,
  en: `<h2 id="async-modifyconfigconfig-context"><code>async modifyConfig(config, context)</code></h2>
<p>Called for any CLI command that loads the <code>next.config.js</code> file to allow modification of the configuration.</p>
<p><strong>Parameters:</strong></p>
<ul>
<li><code>config</code>: The complete Next.js configuration object</li>
<li><code>context.phase</code>: The current build phase (see <a href="#/docs/app/api-reference/config/next-config-js#phase">phases</a>)</li>
<li><code>context.nextVersion</code>: Version of Next.js being used</li>
<li><code>context.projectDir</code>: Absolute path to the Next.js project directory</li>
</ul>
<p><strong>Returns:</strong> The modified configuration object (can be async)</p>
<h2 id="getcapabilitiescontext"><code>getCapabilities(context)</code></h2>
<p>Called before Next.js creates the adapter outputs to declare what the deployment target supports. The hook is optional and synchronous.</p>
<p><strong>Parameters:</strong></p>
<ul>
<li><code>context.config</code>: The final Next.js configuration (with <code>modifyConfig</code> applied)</li>
</ul>
<p><strong>Returns:</strong> An object with the following optional capabilities. An omitted or <code>false</code> capability keeps the default output behavior.</p>
<ul>
<li><code>supportsHtmlLimitedBotPrerenders</code>: The deployment target honors the configured <a href="#/docs/app/api-reference/config/next-config-js/htmlLimitedBots"><code>htmlLimitedBots</code></a> pattern when serving prerendered pages, so matching user agents receive complete metadata in the initial HTML <code>&lt;head&gt;</code>. Next.js then omits the user agent condition from <code>config.bypassFor</code> on <a href="#/docs/app/api-reference/adapters/output-types#prerenders-outputsprerenders">prerender outputs</a>.</li>
<li><code>supportsPrerenderMethodBypass</code>: The deployment target supports HTTP method conditions in prerender cache bypass rules. Next.js then replaces the Server Action header and multipart conditions in <code>config.bypassFor</code> with one <code>{ type: 'method', value: 'POST' }</code> condition.</li>
</ul>
<h2 id="async-onbuildcompletecontext"><code>async onBuildComplete(context)</code></h2>
<p>Called after the build process completes with detailed information about routes and outputs.</p>
<p><strong>Parameters:</strong></p>
<ul>
<li><code>context.routing</code>: Object containing Next.js routing phases and metadata<ul>
<li><code>routing.beforeMiddleware</code>: Routes executed before middleware (includes header and redirect handling)</li>
<li><code>routing.middlewareMatchers</code>: Middleware matcher definitions for this build, used to decide whether middleware should be invoked for a given request</li>
<li><code>routing.beforeFiles</code>: Rewrite routes checked before filesystem route matching</li>
<li><code>routing.afterFiles</code>: Rewrite routes checked after filesystem route matching</li>
<li><code>routing.dynamicRoutes</code>: Dynamic route matching table</li>
<li><code>routing.onMatch</code>: Routes applied after a successful match (for example immutable static asset cache headers)</li>
<li><code>routing.fallback</code>: Final rewrite fallback routes</li>
<li><code>routing.shouldNormalizeNextData</code>: Whether <code>/_next/data/&lt;buildId&gt;/...</code> URLs should be normalized during matching</li>
<li><code>routing.rsc</code>: Route metadata used for React Server Components routing behavior</li>
</ul>
</li>
<li><code>context.outputs</code>: Detailed information about all build outputs organized by type</li>
<li><code>context.projectDir</code>: Absolute path to the Next.js project directory</li>
<li><code>context.repoRoot</code>: Absolute path to the detected repository root</li>
<li><code>context.distDir</code>: Absolute path to the build output directory</li>
<li><code>context.config</code>: The final Next.js configuration (with <code>modifyConfig</code> applied)</li>
<li><code>context.nextVersion</code>: Version of Next.js being used</li>
<li><code>context.buildId</code>: Unique identifier for the current build</li>
</ul>
`
})
