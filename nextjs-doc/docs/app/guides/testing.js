registerDocument("/docs/app/guides/testing", {
  ko: `<p>React와 Next.js에서는, 각 항목과 사용 사례를 작성할 수 있는 몇 가지 다른 유형의 테스트가 있습니다. 이 페이지는 애플리케이션을 테스트하는 데 사용할 수 있는 유형 및 일반적으로 사용되는 도구의 개요를 제공합니다.</p>
<h2 id="types-of-tests">테스트의 유형</h2>
<ul>
<li>단위 테스트는 격리에서 개별 단위 (또는 코드의 구획)를 시험합니다. 반응에서는, 단위는 단 하나 기능, 걸이, 또는 성분일 수 있습니다.</li>
<li>Component Testing은 테스트의 기본 과목이 React 컴포넌트인 Unit Test의 더 집중된 버전입니다. 이 테스트는 컴포넌트가 렌더링되는 방식, 프로퍼스와의 상호 작용, 사용자 이벤트에 대한 응답에 대한 그들의 행동을 포함 할 수 있습니다.</li>
<li>통합 테스트는 여러 단위가 함께 작동하는 방법을 테스트합니다. 이것은 컴포넌트, 후크 및 기능의 조합이 될 수 있습니다.</li>
<li>End-to-End (E2E) 테스트는 브라우저와 같은 실제 사용자 시나리오를 시뮬레이션하는 환경에서 사용자 흐름을 테스트합니다. 이는 생산과 같은 환경에서 특정 작업을 테스트하는 것을 의미합니다.</li>
<li>Snapshot 테스트는 컴포넌트의 렌더링 출력을 캡처하고 스냅 샷 파일에 저장합니다. 테스트 실행시, 현재의 렌더링 출력의 컴포넌트는 저장된 스냅 샷에 비해. 스냅샷의 변화는 예기치 않은 변화를 나타내는 데 사용됩니다.</li>
</ul>
<h2 id="async-server-components">Async Server 컴포넌트</h2>
<p><code>async</code> Server 컴포넌트는 React 생태계에 새로운 기능이므로 일부 도구는 완전히 지원하지 않습니다. 그러니 <code>async</code> 컴포넌트에 대한 Unit Testing을 통해 End-to-End 테스트를 사용하는 것이 좋습니다.</p>
<h2 id="guides">가이드</h2>
<p>아래의 가이드를 참조하여 다음을 설정하는 방법을 배우십시오.js 이러한 일반적으로 사용되는 테스트 도구와 함께:</p>
<ul>
<li><a href="#/docs/app/guides/testing/cypress">Cypress</a>: End-to-End (E2E) 및 Component Testing에 대한 Next.js로 Cypress를 설정하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/guides/testing/jest">Jest</a>: Unit Testing 및 Snapshot Testing을 위한 Next.js와 Jest를 설정하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/guides/testing/playwright">Playwright</a>: End-to-End (E2E) 테스트를 위해 Next.js와 Playwright를 설정하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/guides/testing/vitest">Vitest</a>: Unit Testing에 대한 Next.js와 함께 Vitest를 설정하는 방법을 알아보세요.</li>
</ul>
`,
  en: `<p>In React and Next.js, there are a few different types of tests you can write, each with its own purpose and use cases. This page provides an overview of types and commonly used tools you can use to test your application.</p>
<h2 id="types-of-tests">Types of tests</h2>
<ul>
<li><strong>Unit Testing</strong> involves testing individual units (or blocks of code) in isolation. In React, a unit can be a single function, hook, or component.</li>
<li><strong>Component Testing</strong> is a more focused version of unit testing where the primary subject of the tests is React components. This may involve testing how components are rendered, their interaction with props, and their behavior in response to user events.</li>
<li><strong>Integration Testing</strong> involves testing how multiple units work together. This can be a combination of components, hooks, and functions.</li>
<li><strong>End-to-End (E2E) Testing</strong> involves testing user flows in an environment that simulates real user scenarios, like the browser. This means testing specific tasks (e.g. signup flow) in a production-like environment.</li>
<li><strong>Snapshot Testing</strong> involves capturing the rendered output of a component and saving it to a snapshot file. When tests run, the current rendered output of the component is compared against the saved snapshot. Changes in the snapshot are used to indicate unexpected changes in behavior.</li>
</ul>
<h2 id="async-server-components">Async Server Components</h2>
<p>Since <code>async</code> Server Components are new to the React ecosystem, some tools do not fully support them. In the meantime, we recommend using <strong>End-to-End Testing</strong> over <strong>Unit Testing</strong> for <code>async</code> components.</p>
<h2 id="guides">Guides</h2>
<p>See the guides below to learn how to set up Next.js with these commonly used testing tools:</p>
<ul>
<li><a href="#/docs/app/guides/testing/cypress">Cypress</a>: Learn how to set up Cypress with Next.js for End-to-End (E2E) and Component Testing.</li>
<li><a href="#/docs/app/guides/testing/jest">Jest</a>: Learn how to set up Jest with Next.js for Unit Testing and Snapshot Testing.</li>
<li><a href="#/docs/app/guides/testing/playwright">Playwright</a>: Learn how to set up Playwright with Next.js for End-to-End (E2E) Testing.</li>
<li><a href="#/docs/app/guides/testing/vitest">Vitest</a>: Learn how to set up Vitest with Next.js for Unit Testing.</li>
</ul>
`
})
