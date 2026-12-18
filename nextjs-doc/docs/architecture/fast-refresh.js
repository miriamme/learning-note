registerDocument("/docs/architecture/fast-refresh", {
  ko: `<p>Fast 새로 고침은 다음으로 통합 된 React 기능입니다. 따라서 사용자가 파일을 저장할 때 임시 클라이언트 측 상태를 유지하면서 브라우저 페이지를 다시로드할 수 있습니다. 9.4 이상의 모든 Next.js 애플리케이션에서 기본적으로 활성화됩니다. 빠른 새로 고침으로, 대부분의 편집은 두 번째 안에 볼 수 있어야 합니다.</p>
<h2 id="how-it-works">어떻게 작동 하는지</h2>
<ul>
<li>React 컴포넌트(s)만 내보내는 파일을 편집하면, 빠른 새로 고침은 해당 파일에만 코드를 업데이트하고, 컴포넌트를 다시 렌더링할 수 있습니다. 스타일, 렌더링 논리, 이벤트 핸들러, 또는 효과를 포함하여 해당 파일에서 아무것도 편집 할 수 있습니다.</li>
<li>React 컴포넌트가 아닌 내보내기를 가진 파일을 편집하면, 빠른 새로 고침이 파일과 다른 파일이 모두 다시 실행됩니다. <code>Button.js</code>과 <code>Modal.js</code> 가져 오기 <code>theme.js</code> 모두라면 <code>theme.js</code> 편집이 모두 컴포넌트를 업데이트합니다.</li>
<li>마지막으로 React 트리의 외부 파일로 가져올 파일 편집을 하면, 빠른 리프레시가 전체 리로드를 수행하기 위해 다시 떨어지게 됩니다. React 컴포넌트를 렌더링하는 파일이 있지만, 비정규 컴포넌트에 의해 가져오기되는 값을 내보낼 수도 있습니다. 예를 들어, 아마도 컴포넌트는 일정한, 비정상 유틸리티 파일이 가져올 수 있습니다. 그 경우, 별도의 파일에 대한 일정을 마이그레이션하고 파일에 가져 오기를 고려하십시오. 이것은 빠른 재생을 재 활성화합니다. 다른 케이스는 보통 유사한 방법으로 해결될 수 있습니다.</li>
</ul>
<h2 id="error-resilience">오류 탄력</h2>
<h3 id="syntax-errors">Syntax Errors</h3>
<p>개발 중에 구문 오류를 만들면 파일을 다시 수정하고 저장할 수 있습니다. 오류가 자동으로 사라질 것입니다. 그래서 앱을 다시로드 할 필요가 없습니다. 컴포넌트 상태를 잃지 않을 것입니다.</p>
<h3 id="runtime-errors">Runtime Errors</h3>
<p>컴포넌트 내부의 런타임 오류로 이어지는 실수를 만들면, 상황에 따라 오버레이가 닿을 수 있습니다. 오류를 수정하면 앱을 다시로드하지 않고 오버레이를 자동으로 삭제합니다.</p>
<p>컴포넌트 상태는 렌더링 중에 오류가 발생하지 않은 경우 유지됩니다. 렌더링 중에 오류가 발생하면 React는 업데이트된 코드를 사용하여 애플리케이션을 다시 배포합니다.</p>
<p>앱에서 오류 경계가 있으면 (제작에 대한 우아한 실패에 대한 좋은 아이디어), 렌더링 오류 후 다음 편집에서 렌더링 할 것입니다. 이것은 오류 경계가 발생하면 항상 루트 앱 상태에 재설정 할 수 있습니다. 그러나, 오류 경계가 너무 granular가되지 않도록 주의하십시오. 그들은 생산에 React에 의해 사용되며 항상 의도적으로 설계되어야합니다. <a href="https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary">↗ error boundaries</a></p>
<h2 id="limitations">제한</h2>
<p>빠른 새로 고침은 편집 된 컴포넌트의 로컬 React 상태를 보존하지만 그렇게 안전하면됩니다. 로컬 상태를 다시 복원 할 수 있는 몇 가지 이유가 있습니다.</p>
<ul>
<li>Local state는 class 컴포넌트(만 함수 컴포넌트 및 Hooks 보존 상태)에 보존되지 않습니다.</li>
<li>편집 파일에는 React 컴포넌트 이외에 다른 내보내기이있을 수 있습니다.</li>
<li>때로는 <code>HOC(WrappedComponent)</code>과 같은 더 높은 주문 컴포넌트를 호출하는 결과를 내보내기 할 것입니다. 반환 된 컴포넌트가 클래스 인 경우, 그 상태는 재설정됩니다.</li>
<li><code>export default () =&gt; &lt;div /&gt;;</code> 같은 익명 화살표 기능은 로컬 컴포넌트를 보존하지 않는 빠른 새로 고침을 유발합니다. 큰 코베이스를 사용하면 <code>name-default-component</code> 코모를 사용할 수 있습니다. <a href="#/docs/pages/guides/upgrading/codemods#name-default-component">↗ name-default-component codemod</a></li>
</ul>
<p>코베이스의 더 많은 기능 컴포넌트 및 후크로 이동하면 더 많은 경우에 보존 될 수 있습니다.</p>
<h2 id="tips">제품 정보</h2>
<ul>
<li>빠른 리프레시는 React 로컬 상태를 기본적으로 함수 컴포넌트(및 Hooks)에 보존합니다.</li>
<li>상태가 재설정되고, 재량할 수 있는 컴포넌트을 강제로 원할 수 있습니다. 예를 들어, 마운트에만 생기는 애니메이션을 촉구하는 경우 손이 될 수 있습니다. 이렇게하려면, 당신은 편집중인 파일에서 <code>// @refresh reset</code>을 어디에서든지 추가할 수 있습니다. 이 지시어는 파일에 로컬이며, 빠른 각 편집에 해당 파일에 정의된 재량 구성을 새로 고침한다.</li>
<li><code>console.log</code> 또는 <code>debugger;</code>를 개발 중에 편집할 수 있는 컴포넌트로 넣을 수 있습니다.</li>
<li>가져오기이 민감하다는 것을 기억하십시오. 빠르고 완전 새로 고침은 실패할 수 있습니다. 가져오기이 실제 파일명과 일치하지 않을 때. 예를 들어 <code>'./header'</code> vs <code>'./Header'</code>.</li>
</ul>
<h2 id="fast-refresh-and-hooks">빠른 새로 고침 및 후크</h2>
<p>가능한 경우, 빠른 새로 고침 시도는 편집 사이에 컴포넌트의 상태를 보존합니다. 특히 <code>useState</code> 및 <code>useRef</code>는 인수 또는 Hook 통화의 순서를 변경하지 않는 한 이전 값을 보존합니다.</p>
<p><code>useEffect</code>, <code>useMemo</code>, <code>useCallback</code>와 같은 의존성이있는 후크는 항상 빠른 리프레시 동안 업데이트됩니다. 신뢰할 수 있는 목록은 빠른 리프레시가 일어나고 있습니다.</p>
<p>예를 들어 <code>useMemo(() =&gt; x * 2, [x])</code>을 <code>useMemo(() =&gt; x * 10, [x])</code>로 편집하면 <code>x</code> (부속성)이 변경되지 않았습니다. React가 그렇게하지 않았다면, 편집이 화면에 반영되지 않을 것입니다!</p>
<p>때로는 예상치 못한 결과를 이끌어낼 수 있습니다. 예를 들어, <code>useEffect</code>은 비중한 종속의 비중도 여전히 다시 한번 다시 실행할 것입니다.</p>
<p>그러나, <code>useEffect</code>의 가끔 재 실행에 대한 코드를 쓰기는 빠른 새로 고침없이 좋은 연습입니다. 나중에 새로운 종속성을 도입하기 위해 쉽게 만들 것이며 <a href="#/docs/pages/api-reference/config/next-config-js/reactStrictMode">React Strict Mode</a>에 의해 시행되며, 이를 통해 매우 적극적인 활성화를 권합니다.</p>
`,
  en: `<p>Fast refresh is a React feature integrated into Next.js that allows you to live reload the browser page while maintaining temporary client-side state when you save changes to a file. It's enabled by default in all Next.js applications on <strong>9.4 or newer</strong>. With Fast Refresh enabled, most edits should be visible within a second.</p>
<h2 id="how-it-works">How It Works</h2>
<ul>
<li>If you edit a file that <strong>only exports React component(s)</strong>, Fast Refresh will
update the code only for that file, and re-render your component. You can edit
anything in that file, including styles, rendering logic, event handlers, or
effects.</li>
<li>If you edit a file with exports that <em>aren't</em> React components, Fast Refresh
will re-run both that file, and the other files importing it. So if both
<code>Button.js</code> and <code>Modal.js</code> import <code>theme.js</code>, editing <code>theme.js</code> will update
both components.</li>
<li>Finally, if you <strong>edit a file</strong> that's <strong>imported by files outside of the
React tree</strong>, Fast Refresh <strong>will fall back to doing a full reload</strong>. You
might have a file which renders a React component but also exports a value
that is imported by a <strong>non-React component</strong>. For example, maybe your
component also exports a constant, and a non-React utility file imports it. In
that case, consider migrating the constant to a separate file and importing it
into both files. This will re-enable Fast Refresh to work. Other cases can
usually be solved in a similar way.</li>
</ul>
<h2 id="error-resilience">Error Resilience</h2>
<h3 id="syntax-errors">Syntax Errors</h3>
<p>If you make a syntax error during development, you can fix it and save the file
again. The error will disappear automatically, so you won't need to reload the
app. <strong>You will not lose component state</strong>.</p>
<h3 id="runtime-errors">Runtime Errors</h3>
<p>If you make a mistake that leads to a runtime error inside your component,
you'll be greeted with a contextual overlay. Fixing the error will automatically
dismiss the overlay, without reloading the app.</p>
<p>Component state will be retained if the error did not occur during rendering. If
the error did occur during rendering, React will remount your application using
the updated code.</p>
<p>If you have <a href="https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary">error boundaries</a>
in your app (which is a good idea for graceful failures in production), they
will retry rendering on the next edit after a rendering error. This means having
an error boundary can prevent you from always getting reset to the root app
state. However, keep in mind that error boundaries shouldn't be <em>too</em> granular.
They are used by React in production, and should always be designed
intentionally.</p>
<h2 id="limitations">Limitations</h2>
<p>Fast Refresh tries to preserve local React state in the component you're
editing, but only if it's safe to do so. Here's a few reasons why you might see
local state being reset on every edit to a file:</p>
<ul>
<li>Local state is not preserved for class components (only function components
and Hooks preserve state).</li>
<li>The file you're editing might have <em>other</em> exports in addition to a React
component.</li>
<li>Sometimes, a file would export the result of calling a higher-order component
like <code>HOC(WrappedComponent)</code>. If the returned component is a
class, its state will be reset.</li>
<li>Anonymous arrow functions like <code>export default () =&gt; &lt;div /&gt;;</code> cause Fast Refresh to not preserve local component state. For large codebases you can use our <a href="#/docs/pages/guides/upgrading/codemods#name-default-component"><code>name-default-component</code> codemod</a>.</li>
</ul>
<p>As more of your codebase moves to function components and Hooks, you can expect
state to be preserved in more cases.</p>
<h2 id="tips">Tips</h2>
<ul>
<li>Fast Refresh preserves React local state in function components (and Hooks) by
default.</li>
<li>Sometimes you might want to <em>force</em> the state to be reset, and a component to
be remounted. For example, this can be handy if you're tweaking an animation
that only happens on mount. To do this, you can add <code>// @refresh reset</code>
anywhere in the file you're editing. This directive is local to the file, and
instructs Fast Refresh to remount components defined in that file on every
edit.</li>
<li>You can put <code>console.log</code> or <code>debugger;</code> into the components you edit during
development.</li>
<li>Remember that imports are case sensitive. Both fast and full refresh can fail,
when your import doesn't match the actual filename.
For example, <code>'./header'</code> vs <code>'./Header'</code>.</li>
</ul>
<h2 id="fast-refresh-and-hooks">Fast Refresh and Hooks</h2>
<p>When possible, Fast Refresh attempts to preserve the state of your component
between edits. In particular, <code>useState</code> and <code>useRef</code> preserve their previous
values as long as you don't change their arguments or the order of the Hook
calls.</p>
<p>Hooks with dependencies—such as <code>useEffect</code>, <code>useMemo</code>, and <code>useCallback</code>—will
<em>always</em> update during Fast Refresh. Their list of dependencies will be ignored
while Fast Refresh is happening.</p>
<p>For example, when you edit <code>useMemo(() =&gt; x * 2, [x])</code> to
<code>useMemo(() =&gt; x * 10, [x])</code>, it will re-run even though <code>x</code> (the dependency)
has not changed. If React didn't do that, your edit wouldn't reflect on the
screen!</p>
<p>Sometimes, this can lead to unexpected results. For example, even a <code>useEffect</code>
with an empty array of dependencies would still re-run once during Fast Refresh.</p>
<p>However, writing code resilient to occasional re-running of <code>useEffect</code> is a good practice even
without Fast Refresh. It will make it easier for you to introduce new dependencies to it later on
and it's enforced by <a href="#/docs/pages/api-reference/config/next-config-js/reactStrictMode">React Strict Mode</a>,
which we highly recommend enabling.</p>
`
})
