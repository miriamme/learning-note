registerDocument("/docs", {
  ko: `<h2 id="what-is-nextjs">Next.js란?</h2>
<p>Next.js는 풀스택 웹 애플리케이션을 만드는 React 프레임워크입니다. 사용자 인터페이스는 React 컴포넌트로 만들고, 추가 기능과 최적화에는 Next.js를 사용합니다.</p>
<p>Next.js는 번들러와 컴파일러 같은 하위 도구도 자동으로 설정합니다. 개발자는 제품을 만들고 빠르게 출시하는 데 집중할 수 있습니다.</p>
<p>혼자 개발하든 큰 팀에서 일하든, Next.js로 사용자와 상호작용하는 빠르고 동적인 React 애플리케이션을 만들 수 있습니다.</p>
<h2 id="how-to-use-the-docs">문서 활용법</h2>
<p>문서는 세 부분으로 나뉩니다.</p>
<ul>
<li><a href="#/docs/app/getting-started">시작하기</a> — 새 애플리케이션을 만들면서 Next.js의 핵심 기능을 단계별로 익힙니다.</li>
<li><a href="#/docs/app/guides">가이드</a> — 구체적인 사용 사례 중 필요한 주제를 골라 실습합니다.</li>
<li><a href="#/docs/app/api-reference">API 레퍼런스</a> — 각 기능의 기술 사양과 사용법을 자세히 설명합니다.</li>
</ul>
<p>사이드바에서 원하는 항목을 선택하거나 검색 단축키(<code>Ctrl+K</code> 또는 <code>Cmd+K</code>)로 페이지를 빠르게 찾을 수 있습니다.</p>
<h2 id="app-router-and-pages-router">App Router와 Pages Router</h2>
<p>Next.js에는 두 가지 라우터가 있습니다.</p>
<ul>
<li>App Router는 서버 컴포넌트 같은 React의 새 기능을 지원하는 최신 라우터입니다.</li>
<li>Pages Router는 처음 도입된 라우터로, 지금도 지원과 개선이 이어지고 있습니다.</li>
</ul>
<p>사이드바 상단의 메뉴에서 <a href="#/docs/app">App Router</a>와 <a href="#/docs/pages">Pages Router</a> 문서를 전환할 수 있습니다.</p>
<h3 id="react-version-handling">React 버전 관리</h3>
<p>두 라우터는 React 버전을 서로 다르게 관리합니다.</p>
<ul>
<li><p>App Router는 React의 카나리 릴리스를 내장합니다. React 19의 안정화된 변경 사항 전체와 다음 정식 릴리스에 앞서 프레임워크에서 검증 중인 새 기능이 포함됩니다. <a href="https://react.dev/blog/2023/05/03/react-canaries">↗ React canary releases</a></p>
</li>
<li><p>Pages Router는 프로젝트의 <code>package.json</code>에 지정해 설치한 React 버전을 사용합니다.</p>
</li>
</ul>
<p>이렇게 하면 기존 Pages Router 애플리케이션의 하위 호환성을 유지하면서 App Router에서 새 React 기능을 안정적으로 사용할 수 있습니다.</p>
<h2 id="pre-requisite-knowledge">미리 알아 두면 좋은 내용</h2>
<p>이 문서는 웹 개발에 어느 정도 익숙한 독자를 대상으로 합니다. 다음 기술을 미리 익혀 두면 도움이 됩니다.</p>
<ul>
<li>HTML</li>
<li>CSS</li>
<li>JavaScript</li>
<li>React</li>
</ul>
<p>React가 처음이거나 복습이 필요하다면 <a href="https://nextjs.org/learn/react-foundations">React 기초 과정</a>부터 시작하세요. 이어서 <a href="https://nextjs.org/learn/dashboard-app">Next.js 기초 과정</a>에서 직접 애플리케이션을 만들며 배울 수 있습니다.</p>
<h2 id="accessibility">접근성</h2>
<p>스크린 리더를 사용할 때는 Firefox와 NVDA 또는 Safari와 VoiceOver를 함께 사용하는 것을 권장합니다.</p>
<h2 id="join-our-community">커뮤니티 참여</h2>
<p>Next.js에 관해 궁금한 점은 언제든 <a href="https://github.com/vercel/next.js/discussions">GitHub Discussions</a>, <a href="https://discord.com/invite/bUG2bvbtHy">Discord</a>, <a href="https://x.com/nextjs">X (Twitter)</a>, <a href="https://www.reddit.com/r/nextjs">Reddit</a> 커뮤니티에 질문하세요.</p>
<h2 id="next-steps">다음 단계</h2>
<p>첫 애플리케이션을 만들며 Next.js의 핵심 기능을 익혀 보세요.</p>
<ul>
<li><a href="#/docs/app/getting-started">시작하기</a> — Next.js App Router로 풀스택 웹 애플리케이션을 만드는 방법을 배웁니다.</li>
</ul>
`,
  en: `<h2 id="what-is-nextjs">What is Next.js?</h2>
<p>Next.js is a React framework for building full-stack web applications. You use React Components to build user interfaces, and Next.js for additional features and optimizations.</p>
<p>It also automatically configures lower-level tools like bundlers and compilers. You can instead focus on building your product and shipping quickly.</p>
<p>Whether you're an individual developer or part of a larger team, Next.js can help you build interactive, dynamic, and fast React applications.</p>
<h2 id="how-to-use-the-docs">How to use the docs</h2>
<p>The docs are organized into 3 sections:</p>
<ul>
<li><a href="#/docs/app/getting-started">Getting Started</a>: Step-by-step tutorials to help you create a new application and learn the core Next.js features.</li>
<li><a href="#/docs/app/guides">Guides</a>: Tutorials on specific use cases, choose what's relevant to you.</li>
<li><a href="#/docs/app/api-reference">API Reference</a>: Detailed technical reference for every feature.</li>
</ul>
<p>Use the sidebar to navigate through the sections, or search (<code>Ctrl+K</code> or <code>Cmd+K</code>) to quickly find a page.</p>
<h2 id="app-router-and-pages-router">App Router and Pages Router</h2>
<p>Next.js has two different routers:</p>
<ul>
<li><strong>App Router</strong>: The newer router that supports new React features like Server Components.</li>
<li><strong>Pages Router</strong>: The original router, still supported and being improved.</li>
</ul>
<p>At the top of the sidebar, you'll notice a dropdown menu that allows you to switch between the <a href="#/docs/app">App Router</a> and the <a href="#/docs/pages">Pages Router</a> docs.</p>
<h3 id="react-version-handling">React version handling</h3>
<p>The App Router and Pages Router handle React versions differently:</p>
<ul>
<li><p><strong>App Router</strong>: Uses <a href="https://react.dev/blog/2023/05/03/react-canaries">React canary releases</a> built-in, which include all the stable React 19 changes, as well as newer features being validated in frameworks, prior to a new React release.</p>
</li>
<li><p><strong>Pages Router</strong>: Uses the React version installed in your project's <code>package.json</code>.</p>
</li>
</ul>
<p>This approach ensures new React features work reliably in the App Router while maintaining backwards compatibility for existing Pages Router applications.</p>
<h2 id="pre-requisite-knowledge">Pre-requisite knowledge</h2>
<p>Our documentation assumes some familiarity with web development. Before getting started, it'll help if you're comfortable with:</p>
<ul>
<li>HTML</li>
<li>CSS</li>
<li>JavaScript</li>
<li>React</li>
</ul>
<p>If you're new to React or need a refresher, we recommend starting with our <a href="https://nextjs.org/learn/react-foundations">React Foundations course</a>, and the <a href="https://nextjs.org/learn/dashboard-app">Next.js Foundations course</a> that has you building an application as you learn.</p>
<h2 id="accessibility">Accessibility</h2>
<p>For the best experience when using a screen reader, we recommend using Firefox and NVDA, or Safari and VoiceOver.</p>
<h2 id="join-our-community">Join our Community</h2>
<p>If you have questions about anything related to Next.js, you're always welcome to ask our community on <a href="https://github.com/vercel/next.js/discussions">GitHub Discussions</a>, <a href="https://discord.com/invite/bUG2bvbtHy">Discord</a>, <a href="https://x.com/nextjs">X (Twitter)</a>, and <a href="https://www.reddit.com/r/nextjs">Reddit</a>.</p>
<h2 id="next-steps">Next Steps</h2>
<p>Create your first application and learn the core Next.js features.</p>
<ul>
<li><a href="#/docs/app/getting-started">Getting Started</a>: Learn how to create full-stack web applications with the Next.js App Router.</li>
</ul>
`
})
