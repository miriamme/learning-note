registerDocument("/docs/pages/guides/upgrading/version-13", {
  ko: `<h2 id="upgrading-from-12-to-13">12에서 13로 업그레이드</h2>
<p>Next.js 버전 13로 업데이트하려면 다음과 같은 명령을 사용하여 선호된 패키지 관리자를 사용하여 실행하십시오.</p>
<pre data-lang='bash title="Terminal"'><code>npm i next@13 react@latest react-dom@latest eslint-config-next@13</code></pre>
<pre data-lang='bash title="Terminal"'><code>yarn add next@13 react@latest react-dom@latest eslint-config-next@13</code></pre>
<pre data-lang='bash title="Terminal"'><code>pnpm i next@13 react@latest react-dom@latest eslint-config-next@13</code></pre>
<pre data-lang='bash title="Terminal"'><code>bun add next@13 react@latest react-dom@latest eslint-config-next@13</code></pre>
<blockquote>
<p>알아 두기</p>
<p>TypeScript를 사용한다면, 최신 버전으로 <code>@types/react</code> 및 <code>@types/react-dom</code>를 업그레이드하십시오.</p>
</blockquote>
<h3 id="v13-summary">v13 요약</h3>
<ul>
<li><a href="#/docs/architecture/supported-browsers">지원 브라우저</a>는 Internet Explorer 및 대상 현대 브라우저를 드롭하기 위해 변경되었습니다.</li>
<li>최소 Node.js 버전은 12.22.0에서 16.14.0로 떨어졌습니다. 12.x 및 14.x는 최종 수명을 달성했습니다.</li>
<li>최소 React 버전은 17.0.2에서 18.2.0으로 떨어졌습니다.</li>
<li><code>swcMinify</code> 구성 속성은 <code>false</code>에서 <code>true</code>로 변경되었습니다. 자세한 내용은 <a href="#/docs/architecture/nextjs-compiler">Next.js Compiler</a>를 참조하십시오.</li>
<li><code>next/image</code> 가져 오기는 <code>next/legacy/image</code>로 이름을 변경했습니다. <code>next/future/image</code> 가져 오기는 <code>next/image</code>로 이름을 변경했습니다. 코드 모드는 안전하고 자동 가져오기을 변경할 수 있습니다. <a href="#/docs/pages/guides/upgrading/codemods#next-image-to-legacy-image">↗ codemod is available</a></li>
<li><code>next/link</code> 아이는 <code>&lt;a&gt;</code>가 더 이상 없을 수 없습니다. 레거시 동작을 사용하거나 <code>&lt;a&gt;</code>를 업그레이드하기 위해 <code>legacyBehavior</code> 버퍼를 추가하십시오. 코드가 자동으로 코드를 업그레이드 할 수 있습니다. <a href="#/docs/pages/guides/upgrading/codemods#new-link">↗ codemod is available</a></li>
<li><code>target</code> 구성 속성은 출력 파일 Tracing에 의해 제거되고 supersededed. <a href="#/docs/pages/api-reference/config/next-config-js/output">↗ Output File Tracing</a></li>
</ul>
<h2 id="migrating-shared-features">공유 기능을 마이그레이션</h2>
<p>Next.js 13은 새로운 기능 및 컨벤션과 새로운 <code>app</code> 디렉터리를 소개합니다. 그러나, Next.js 13에 업그레이드하면 새로운 <code>app</code> 라우터를 사용하지 않습니다. <a href="#/docs/app">↗ app directory</a></p>
<p>업데이트된 이미지 컴포넌트, 링크 컴포넌트, 스크립트 컴포넌트 및 글꼴 최적화와 같은 디렉터리 모두에서 작업하는 새로운 기능으로 <code>pages</code>을 계속 사용할 수 있습니다. <a href="#/docs/pages/guides/upgrading/version-13#image-component">↗ Image component</a> <a href="#/docs/pages/guides/upgrading/version-13#link-component">↗ Link component</a> <a href="#/docs/pages/guides/upgrading/version-13#script-component">↗ Script component</a> <a href="#/docs/pages/guides/upgrading/version-13#font-optimization">↗ Font optimization</a></p>
<h3 id="image-component"><code>&lt;Image/&gt;</code> 부품</h3>
<p>Next.js 12는 이미지 컴포넌트에 대한 많은 개선을 임시 가져오기 : <code>next/future/image</code>. 이 개선은 더 적은 클라이언트 측 자바 스크립트, 확장 및 스타일 이미지, 더 나은 접근성, 그리고 기본 브라우저 지연 로딩에 쉽게 방법을 포함.</p>
<p>Next.js 13, 이 새로운 행동은 이제 <code>next/image</code>의 기본입니다.</p>
<p>새로운 이미지 컴포넌트에 마이그레이션하는 데 도움이되는 두 가지 코드가 있습니다.</p>
<ul>
<li>다음 이미지 - 투 - 우아함 - 이미지 : 이 코드는 <code>next/image</code> 가져 오기를 <code>next/legacy/image</code>로 안전하게 변경하여 Next.js 12와 같은 동작을 유지하도록 합니다. 이 코드를 실행하는 것이 좋습니다. Next.js 13에 빠르게 업데이트할 수 있습니다. <a href="#/docs/pages/guides/upgrading/codemods#next-image-to-legacy-image">↗ next-image-to-legacy-image</a></li>
<li>다음 이미지 실험 : 이전 코모를 실행 한 후, 당신은 선택적으로 새로운 <code>next/image</code>에 <code>next/legacy/image</code>을 업그레이드하기 위해이 실험 코모드를 실행할 수 있습니다. 사용하지 않은 프로를 제거하고 인라인 스타일을 추가합니다. 이 codemod는 실험적이고 <code>&lt;Image src={img} layout="responsive" /&gt;</code>와 같은 정적 사용 (예 : <code>&lt;Image {...props} /&gt;</code>와 같은)을 다루고 있습니다. <a href="#/docs/pages/guides/upgrading/codemods#next-image-experimental">↗ next-image-experimental</a></li>
</ul>
<p>또는 마이그레이션 가이드를 따르고 레거시 비교를 볼 수 있습니다. <a href="#/docs/pages/guides/upgrading/codemods#next-image-experimental">↗ migration guide</a> <a href="#/docs/pages/api-reference/components/image-legacy#comparison">↗ legacy comparison</a></p>
<h3 id="link-component"><code>&lt;Link&gt;</code> 부품</h3>
<p><a href="#/docs/pages/api-reference/components/link">&lt;Link&gt; 컴포넌트</a>는 더 이상 수동으로 <code>&lt;a&gt;</code> 태그를 children로 추가해야 합니다. 이 동작은 버전 12.2의 실험 옵션으로 추가되었으며 이제 기본값입니다. Next.js 13, <code>&lt;Link&gt;</code>은 항상 <code>&lt;a&gt;</code>를 렌더링하고 밑으로 태그로 props를 전달할 수 있습니다. <a href="https://nextjs.org/blog/next-12-2">↗ version 12.2</a></p>
<p>예를 들어</p>
<pre data-lang="jsx"><code>import Link from 'next/link'

// Next.js 12: \`&lt;a&gt;\` has to be nested otherwise it's excluded
&lt;Link href="/about"&gt;
  &lt;a&gt;About&lt;/a&gt;
&lt;/Link&gt;

// Next.js 13: \`&lt;Link&gt;\` always renders \`&lt;a&gt;\` under the hood
&lt;Link href="/about"&gt;
  About
&lt;/Link&gt;</code></pre>
<p>Next.js 13,에 링크를 업그레이드하려면 <a href="#/docs/pages/guides/upgrading/codemods#new-link">new-link codemod</a>를 사용할 수 있습니다.</p>
<h3 id="script-component"><code>&lt;Script&gt;</code> 부품</h3>
<p><a href="#/docs/pages/api-reference/components/script">next/script</a>의 동작은 <code>pages</code>와 <code>app</code> 모두 지원하도록 업데이트되었습니다. <code>app</code>를 통합하면 업그레이드 가이드를 읽습니다. <a href="#/docs/pages/guides/upgrading">↗ upgrade guide</a></p>
<h3 id="font-optimization">글꼴 최적화</h3>
<p>이전, Next.js는 글꼴 CSS를 인린하여 글꼴을 최적화 할 수 있도록 도와줍니다. 버전 13은 여전히 훌륭한 성능과 개인 정보를 보장하면서 글꼴로드 경험을 사용자 정의 할 수 있는 기능을 제공하는 새로운 <a href="#/docs/pages/api-reference/components/font">next/font</a> 모듈을 소개합니다.</p>
<p><code>next/font</code>을 사용하는 방법을 배우는 최적화 글꼴을 참조하십시오. <a href="#/docs/pages/api-reference/components/font">↗ Optimizing Fonts</a></p>
`,
  en: `<h2 id="upgrading-from-12-to-13">Upgrading from 12 to 13</h2>
<p>To update to Next.js version 13, run the following command using your preferred package manager:</p>
<pre data-lang='bash title="Terminal"'><code>npm i next@13 react@latest react-dom@latest eslint-config-next@13</code></pre>
<pre data-lang='bash title="Terminal"'><code>yarn add next@13 react@latest react-dom@latest eslint-config-next@13</code></pre>
<pre data-lang='bash title="Terminal"'><code>pnpm i next@13 react@latest react-dom@latest eslint-config-next@13</code></pre>
<pre data-lang='bash title="Terminal"'><code>bun add next@13 react@latest react-dom@latest eslint-config-next@13</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>If you are using TypeScript, ensure you also upgrade <code>@types/react</code> and <code>@types/react-dom</code> to their latest versions.</p>
</blockquote>
<h3 id="v13-summary">v13 Summary</h3>
<ul>
<li>The <a href="#/docs/architecture/supported-browsers">Supported Browsers</a> have been changed to drop Internet Explorer and target modern browsers.</li>
<li>The minimum Node.js version has been bumped from 12.22.0 to 16.14.0, since 12.x and 14.x have reached end-of-life.</li>
<li>The minimum React version has been bumped from 17.0.2 to 18.2.0.</li>
<li>The <code>swcMinify</code> configuration property was changed from <code>false</code> to <code>true</code>. See <a href="#/docs/architecture/nextjs-compiler">Next.js Compiler</a> for more info.</li>
<li>The <code>next/image</code> import was renamed to <code>next/legacy/image</code>. The <code>next/future/image</code> import was renamed to <code>next/image</code>. A <a href="#/docs/pages/guides/upgrading/codemods#next-image-to-legacy-image">codemod is available</a> to safely and automatically rename your imports.</li>
<li>The <code>next/link</code> child can no longer be <code>&lt;a&gt;</code>. Add the <code>legacyBehavior</code> prop to use the legacy behavior or remove the <code>&lt;a&gt;</code> to upgrade. A <a href="#/docs/pages/guides/upgrading/codemods#new-link">codemod is available</a> to automatically upgrade your code.</li>
<li>The <code>target</code> configuration property has been removed and superseded by <a href="#/docs/pages/api-reference/config/next-config-js/output">Output File Tracing</a>.</li>
</ul>
<h2 id="migrating-shared-features">Migrating shared features</h2>
<p>Next.js 13 introduces a new <a href="#/docs/app"><code>app</code> directory</a> with new features and conventions. However, upgrading to Next.js 13 does <strong>not</strong> require using the new <code>app</code> Router.</p>
<p>You can continue using <code>pages</code> with new features that work in both directories, such as the updated <a href="#/docs/pages/guides/upgrading/version-13#image-component">Image component</a>, <a href="#/docs/pages/guides/upgrading/version-13#link-component">Link component</a>, <a href="#/docs/pages/guides/upgrading/version-13#script-component">Script component</a>, and <a href="#/docs/pages/guides/upgrading/version-13#font-optimization">Font optimization</a>.</p>
<h3 id="image-component"><code>&lt;Image/&gt;</code> Component</h3>
<p>Next.js 12 introduced many improvements to the Image Component with a temporary import: <code>next/future/image</code>. These improvements included less client-side JavaScript, easier ways to extend and style images, better accessibility, and native browser lazy loading.</p>
<p>Starting in Next.js 13, this new behavior is now the default for <code>next/image</code>.</p>
<p>There are two codemods to help you migrate to the new Image Component:</p>
<ul>
<li><a href="#/docs/pages/guides/upgrading/codemods#next-image-to-legacy-image">next-image-to-legacy-image</a>: This codemod will safely and automatically rename <code>next/image</code> imports to <code>next/legacy/image</code> to maintain the same behavior as Next.js 12. We recommend running this codemod to quickly update to Next.js 13 automatically.</li>
<li><a href="#/docs/pages/guides/upgrading/codemods#next-image-experimental">next-image-experimental</a>: After running the previous codemod, you can optionally run this experimental codemod to upgrade <code>next/legacy/image</code> to the new <code>next/image</code>, which will remove unused props and add inline styles. Please note this codemod is experimental and only covers static usage (such as <code>&lt;Image src={img} layout="responsive" /&gt;</code>) but not dynamic usage (such as <code>&lt;Image {...props} /&gt;</code>).</li>
</ul>
<p>Alternatively, you can manually update by following the <a href="#/docs/pages/guides/upgrading/codemods#next-image-experimental">migration guide</a> and also see the <a href="#/docs/pages/api-reference/components/image-legacy#comparison">legacy comparison</a>.</p>
<h3 id="link-component"><code>&lt;Link&gt;</code> Component</h3>
<p>The <a href="#/docs/pages/api-reference/components/link"><code>&lt;Link&gt;</code> Component</a> no longer requires manually adding an <code>&lt;a&gt;</code> tag as a child. This behavior was added as an experimental option in <a href="https://nextjs.org/blog/next-12-2">version 12.2</a> and is now the default. In Next.js 13, <code>&lt;Link&gt;</code> always renders <code>&lt;a&gt;</code> and allows you to forward props to the underlying tag.</p>
<p>For example:</p>
<pre data-lang="jsx"><code>import Link from 'next/link'

// Next.js 12: \`&lt;a&gt;\` has to be nested otherwise it's excluded
&lt;Link href="/about"&gt;
  &lt;a&gt;About&lt;/a&gt;
&lt;/Link&gt;

// Next.js 13: \`&lt;Link&gt;\` always renders \`&lt;a&gt;\` under the hood
&lt;Link href="/about"&gt;
  About
&lt;/Link&gt;</code></pre>
<p>To upgrade your links to Next.js 13, you can use the <a href="#/docs/pages/guides/upgrading/codemods#new-link"><code>new-link</code> codemod</a>.</p>
<h3 id="script-component"><code>&lt;Script&gt;</code> Component</h3>
<p>The behavior of <a href="#/docs/pages/api-reference/components/script"><code>next/script</code></a> has been updated to support both <code>pages</code> and <code>app</code>. If incrementally adopting <code>app</code>, read the <a href="#/docs/pages/guides/upgrading">upgrade guide</a>.</p>
<h3 id="font-optimization">Font Optimization</h3>
<p>Previously, Next.js helped you optimize fonts by inlining font CSS. Version 13 introduces the new <a href="#/docs/pages/api-reference/components/font"><code>next/font</code></a> module which gives you the ability to customize your font loading experience while still ensuring great performance and privacy.</p>
<p>See <a href="#/docs/pages/api-reference/components/font">Optimizing Fonts</a> to learn how to use <code>next/font</code>.</p>
`
})
