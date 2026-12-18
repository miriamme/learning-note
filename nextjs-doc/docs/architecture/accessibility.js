registerDocument("/docs/architecture/accessibility", {
  ko: `<p>Next.js 팀은 모든 개발자 (그리고 최종 사용자)에 접근할 수 있는 Next.js를 만들기 위해 최선을 다하고 있습니다. 기본적으로 Next.js에 대한 접근성 기능을 추가함으로써, 우리는 모든 사람에게 더 포괄적 인 웹을 만드는 것을 목표로합니다.</p>
<h2 id="route-announcements">경로 공지</h2>
<p>서버에서 렌더링 된 페이지 사이의 전환 (예 : <code>&lt;a href&gt;</code> 태그를 사용하여) 화면 리더 및 기타 보조 기술이 페이지로드가 변경되었는지 이해하는 페이지가 페이지가 변경 될 때 페이지 제목을 발표합니다.</p>
<p>기존 페이지 내비게이션 외에도 Next.js는 또한 향상된 성능(<code>next/link</code>)을 위해 클라이언트 측 전환을 지원합니다. 클라이언트 측 전환이 지원 기술에 발표되도록하려면 Next.js는 기본적으로 경로를 아나운서가 포함되어 있습니다.</p>
<p>Next.js 경로 발표자는 <code>document.title</code>을 처음 검사하는 페이지 이름을 찾습니다. 그런 다음 <code>&lt;h1&gt;</code> 요소와 마지막으로 URL 경로 이름을 붙여 넣으십시오. 가장 접근 가능한 사용자 경험을 위해 각 페이지를 고유하고 설명 된 제목을 가지고 있는지 확인하십시오.</p>
<h2 id="linting">Linting</h2>
<p>Next.js는 Next.js의 사용자 정의 규칙을 포함하여 상자에서 통합 ESLint 경험을 제공합니다. 기본적으로 Next.js는 <code>eslint-plugin-jsx-a11y</code>을 포함하여 접근성 문제를 조기에 잡을 수 있도록합니다. <a href="#/docs/pages/api-reference/config/eslint">↗ integrated ESLint experience</a></p>
<ul>
<li><a href="https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/blob/HEAD/docs/rules/aria-props.md?rgh-link-date=2021-06-04T02%3A10%3A36Z">aria-props</a></li>
<li><a href="https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/blob/HEAD/docs/rules/aria-proptypes.md?rgh-link-date=2021-06-04T02%3A10%3A36Z">aria-proptypes</a></li>
<li><a href="https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/blob/HEAD/docs/rules/aria-unsupported-elements.md?rgh-link-date=2021-06-04T02%3A10%3A36Z">aria-unsupported-elements</a></li>
<li><a href="https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/blob/HEAD/docs/rules/role-has-required-aria-props.md?rgh-link-date=2021-06-04T02%3A10%3A36Z">역할-has-required-aria-props</a></li>
<li><a href="https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/blob/HEAD/docs/rules/role-supports-aria-props.md?rgh-link-date=2021-06-04T02%3A10%3A36Z">역할 지원 - aria-props</a></li>
</ul>
<p>예를 들어,이 플러그인은 <code>img</code> 태그에 alt 텍스트를 추가하고 <code>aria-*</code> 속성을 사용하여 <code>role</code> 속성을 수정하고 더 많은 것을 사용하십시오.</p>
<h2 id="accessibility-resources">Accessibility Resources</h2>
<ul>
<li><a href="https://webaim.org/standards/wcag/checklist">WebAIM WCAG 체크리스트</a></li>
<li><a href="https://www.w3.org/TR/WCAG22/">WCAG 2.2 가이드라인</a></li>
<li><a href="https://www.a11yproject.com/">A11y Project</a></li>
<li>전경과 배경 요소 사이의 색상 대비 비율을 확인합니다. <a href="https://developer.mozilla.org/docs/Web/Accessibility/Understanding_WCAG/Perceivable/Color_contrast">↗ color contrast ratios</a></li>
<li>애니메이션 작업시 <a href="https://web.dev/prefers-reduced-motion/">prefers-reduced-motion</a> 사용</li>
</ul>
`,
  en: `<p>The Next.js team is committed to making Next.js accessible to all developers (and their end-users). By adding accessibility features to Next.js by default, we aim to make the Web more inclusive for everyone.</p>
<h2 id="route-announcements">Route Announcements</h2>
<p>When transitioning between pages rendered on the server (e.g. using the <code>&lt;a href&gt;</code> tag) screen readers and other assistive technology announce the page title when the page loads so that users understand that the page has changed.</p>
<p>In addition to traditional page navigations, Next.js also supports client-side transitions for improved performance (using <code>next/link</code>). To ensure that client-side transitions are also announced to assistive technology, Next.js includes a route announcer by default.</p>
<p>The Next.js route announcer looks for the page name to announce by first inspecting <code>document.title</code>, then the <code>&lt;h1&gt;</code> element, and finally the URL pathname. For the most accessible user experience, ensure that each page in your application has a unique and descriptive title.</p>
<h2 id="linting">Linting</h2>
<p>Next.js provides an <a href="#/docs/pages/api-reference/config/eslint">integrated ESLint experience</a> out of the box, including custom rules for Next.js. By default, Next.js includes <code>eslint-plugin-jsx-a11y</code> to help catch accessibility issues early, including warning on:</p>
<ul>
<li><a href="https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/blob/HEAD/docs/rules/aria-props.md?rgh-link-date=2021-06-04T02%3A10%3A36Z">aria-props</a></li>
<li><a href="https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/blob/HEAD/docs/rules/aria-proptypes.md?rgh-link-date=2021-06-04T02%3A10%3A36Z">aria-proptypes</a></li>
<li><a href="https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/blob/HEAD/docs/rules/aria-unsupported-elements.md?rgh-link-date=2021-06-04T02%3A10%3A36Z">aria-unsupported-elements</a></li>
<li><a href="https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/blob/HEAD/docs/rules/role-has-required-aria-props.md?rgh-link-date=2021-06-04T02%3A10%3A36Z">role-has-required-aria-props</a></li>
<li><a href="https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/blob/HEAD/docs/rules/role-supports-aria-props.md?rgh-link-date=2021-06-04T02%3A10%3A36Z">role-supports-aria-props</a></li>
</ul>
<p>For example, this plugin helps ensure you add alt text to <code>img</code> tags, use correct <code>aria-*</code> attributes, use correct <code>role</code> attributes, and more.</p>
<h2 id="accessibility-resources">Accessibility Resources</h2>
<ul>
<li><a href="https://webaim.org/standards/wcag/checklist">WebAIM WCAG checklist</a></li>
<li><a href="https://www.w3.org/TR/WCAG22/">WCAG 2.2 Guidelines</a></li>
<li><a href="https://www.a11yproject.com/">The A11y Project</a></li>
<li>Check <a href="https://developer.mozilla.org/docs/Web/Accessibility/Understanding_WCAG/Perceivable/Color_contrast">color contrast ratios</a> between foreground and background elements</li>
<li>Use <a href="https://web.dev/prefers-reduced-motion/"><code>prefers-reduced-motion</code></a> when working with animations</li>
</ul>
`
})
