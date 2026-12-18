registerDocument("/docs/app/api-reference/adapters", {
  ko: `<p>이 섹션을 사용하여 다음을 통합하고 배포 어댑터를 유효성 검사합니다.js 빌드 및 실행 모델.</p>
<ul>
<li>구성: \`adapterPath\` 또는 \`NEXT_ADAPTER_PATH\`를 구성하여 사용자 지정 배포 어댑터를 사용합니다. <a href="#/docs/app/api-reference/adapters/configuration">↗ 설정</a></li>
<li><a href="#/docs/app/api-reference/adapters/creating-an-adapter">어댑터 만들기</a>: \`NextAdapter\` 인터페이스를 구현하는 어댑터 모듈을 만듭니다.</li>
<li>API 참조: \`modifyConfig\`, \`getCapabilities\`, \`onBuildComplete\`에 대한 참조는 \`NextAdapter\` 인터페이스입니다. <a href="#/docs/app/api-reference/adapters/api-reference">↗ API 레퍼런스</a></li>
<li>테스트 어댑터: 차세대 어댑터를 Next.js 호환성 테스트 하네스 및 사용자 정의 수명주기 스크립트와 함께 검증. <a href="#/docs/app/api-reference/adapters/testing-adapters">↗ 어댑터 테스트</a></li>
<li>@next/routing과 Routing: 어댑터에서 Next.js 경로 일치 동작을 적용하려면 \`@next/routing\`를 사용하십시오. <a href="#/docs/app/api-reference/adapters/routing-with-next-routing">↗ @next/routing으로 라우팅하기</a></li>
<li>어댑터에서 PPR 구현 : fallback 출력 및 캐시 후크를 사용하여 어댑터에서 Partial Prerendering 지원을 구현합니다. <a href="#/docs/app/api-reference/adapters/implementing-ppr-in-an-adapter">↗ 어댑터에 PPR 구현</a></li>
<li><a href="#/docs/app/api-reference/adapters/runtime-integration">Runtime Integration</a>: 빌드타임 어댑터와 런타임 캐시 인터페이스가 함께 작동하는 방법을 이해합니다.</li>
<li><a href="#/docs/app/api-reference/adapters/invoking-entrypoints">Invoking Entrypoints</a>: Invoke JavaScript 빌드 핸들러와 실험적인 이동 HTTP 서버 엔트리 포인트.</li>
<li><a href="#/docs/app/api-reference/adapters/output-types">출력 유형</a>: 접합기에 드러낸 모든 건축 산출 유형을 위한 참고.</li>
<li>정보 수집 : 'onBuildComplete'에 노출 된 여정 및 경로 필드에 대한 참조. <a href="#/docs/app/api-reference/adapters/routing-information">↗ 라우팅 정보</a></li>
<li>Cases: Common pattern and examples for deploy adapter 구현. <a href="#/docs/app/api-reference/adapters/use-cases">↗ 사용 사례</a></li>
<li>Immutable Static Assets 지원: 어댑터의 immutable static 자산 지원 <a href="#/docs/app/api-reference/adapters/immutable-static-assets">↗ 불변 정적 자산 지원</a></li>
</ul>
`,
  en: `<p>Use this section to build and validate deployment adapters that integrate with the Next.js build and runtime model.</p>
<ul>
<li><a href="#/docs/app/api-reference/adapters/configuration">Configuration</a>: Configure \`adapterPath\` or \`NEXT_ADAPTER_PATH\` to use a custom deployment adapter.</li>
<li><a href="#/docs/app/api-reference/adapters/creating-an-adapter">Creating an Adapter</a>: Create an adapter module that implements the \`NextAdapter\` interface.</li>
<li><a href="#/docs/app/api-reference/adapters/api-reference">API Reference</a>: Reference for \`modifyConfig\`, \`getCapabilities\`, and \`onBuildComplete\` in the \`NextAdapter\` interface.</li>
<li><a href="#/docs/app/api-reference/adapters/testing-adapters">Testing Adapters</a>: Validate adapters with the Next.js compatibility test harness and custom lifecycle scripts.</li>
<li><a href="#/docs/app/api-reference/adapters/routing-with-next-routing">Routing with @next/routing</a>: Use \`@next/routing\` to apply Next.js route matching behavior in adapters.</li>
<li><a href="#/docs/app/api-reference/adapters/implementing-ppr-in-an-adapter">Implementing PPR in an Adapter</a>: Implement Partial Prerendering support in an adapter using fallback output and cache hooks.</li>
<li><a href="#/docs/app/api-reference/adapters/runtime-integration">Runtime Integration</a>: Understand how build-time adapters and runtime cache interfaces work together.</li>
<li><a href="#/docs/app/api-reference/adapters/invoking-entrypoints">Invoking Entrypoints</a>: Invoke JavaScript build handlers and experimental Go HTTP server entrypoints.</li>
<li><a href="#/docs/app/api-reference/adapters/output-types">Output Types</a>: Reference for all build output types exposed to adapters.</li>
<li><a href="#/docs/app/api-reference/adapters/routing-information">Routing Information</a>: Reference for routing phases and route fields exposed in \`onBuildComplete\`.</li>
<li><a href="#/docs/app/api-reference/adapters/use-cases">Use Cases</a>: Common patterns and examples for deployment adapter implementations.</li>
<li><a href="#/docs/app/api-reference/adapters/immutable-static-assets">Supporting Immutable Static Assets</a>: Support immutable static assets in an adapter</li>
</ul>
`
})
