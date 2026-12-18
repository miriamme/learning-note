registerDocument("/fundamentals/async-providers", {
  ko: `<p>애플리케이션 시작은 한 개 이상의 비동기 작업이 완료 될 때까지 지연되어야 합니다. 예를 들어, 데이터베이스에 연결될 때까지 수신 요청을 시작할 수 없습니다. 비동기 프로바이더는 이것을 할 수 있습니다.</p>
<p><code>async/await</code>을 <code>useFactory</code> 구문으로 만들려면. 공장은 <code>Promise</code>를 반환하고, 공장 기능은 <code>await</code> 비동기적인 일을 할 수 있습니다. Nest는 프로바이더와 같은 (주입)에 따라 어떤 클래스를 즉시 처리하기 전에 약속의 해상도를 기다립니다.</p>
<pre data-lang="typescript"><code>{
  provide: 'ASYNC_CONNECTION',
  useFactory: async () =&gt; {
    const connection = await createConnection(options);
    return connection;
  },
}</code></pre>
<blockquote>
<p><strong>Hint</strong>는 <a href="#/fundamentals/custom-providers">사용자 정의 프로바이더</a> 장에서 사용자 정의 프로바이더 구문에 대해 더 알아 봅니다.</p>
</blockquote>
<h2 id="injection">제품정보</h2>
<p>비동기 프로바이더는 다른 프로바이더와 같이 그들의 토큰에 의해 다른 성분으로 주입됩니다. 위 예에서, 당신은 <code>@Inject('ASYNC_CONNECTION')</code>를 사용할 것입니다.</p>
`,
  en: `<p>Sometimes the application start should be delayed until one or more <strong>asynchronous tasks</strong> complete. For example, you may not want to start accepting requests until the connection to the database has been established. Asynchronous providers let you do this.</p>
<p>To create one, use <code>async/await</code> with the <code>useFactory</code> syntax. The factory returns a <code>Promise</code>, and the factory function can <code>await</code> asynchronous tasks. Nest awaits resolution of the promise before instantiating any class that depends on (injects) such a provider.</p>
<pre data-lang="typescript"><code>{
  provide: 'ASYNC_CONNECTION',
  useFactory: async () =&gt; {
    const connection = await createConnection(options);
    return connection;
  },
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Learn more about the custom provider syntax in the <a href="#/fundamentals/custom-providers">custom providers</a> chapter.</p>
</blockquote>
<h2 id="injection">Injection</h2>
<p>Asynchronous providers are injected into other components by their tokens, like any other provider. In the example above, you would use <code>@Inject('ASYNC_CONNECTION')</code>.</p>
`
})
