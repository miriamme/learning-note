// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-3.x/packages/opentracing-integration", {
  ko: `<p><a href="https://www.nuget.org/packages/Quartz.OpenTracing">Quartz.OpenTracing</a>는 <a href="https://opentracing.io/">OpenTracing</a>를 가진 Quartz를 통합합니다. 또한 <a href="https://www.nuget.org/packages/OpenTelemetry.Instrumentation.Quartz">OpenTelemetry.Instrumentation.Quartz</a> 포장을 고려합니다, supersede <code>OpenTracing</code>와 <code>OpenCensus</code>를.</p>
<blockquote>
<p><strong>TIP</strong> Quartz 3.2.3 이상 필요.</p>
</blockquote>
<blockquote class="danger">
<p><strong>DANGER</strong> 통합 라이브러리는 여전히 변경 될 수 있습니다: 그것의 API는 변경 및 변경 행동을 끊을 수 있습니다.</p>
</blockquote>
<h2 id="installation">설치</h2>
<pre data-lang="shell"><code>Install-Package Quartz.OpenTracing</code></pre>
<h2 id="using">사용</h2>
<p><code>AddQuartzOpenTracing</code> 확장 방법 <code>IServiceCollection</code>에 전화하십시오.</p>
<p><strong>example Startup.ConfigureServices 구성</strong></p>
<pre data-lang="csharp"><code>public void ConfigureServices(IServiceCollection services)
{
    // make sure you configure logging and OpenTracing before Quartz services
    services.AddQuartzOpenTracing(options =&gt;
    {
        // these are the defaults
        options.ComponentName = "Quartz";
        options.IncludeExceptionDetails = false;
    });
}</code></pre>
`,
  en: `<p><a href="https://www.nuget.org/packages/Quartz.OpenTracing">Quartz.OpenTracing</a>
integrates Quartz with <a href="https://opentracing.io/">OpenTracing</a>. Also consider the
<a href="https://www.nuget.org/packages/OpenTelemetry.Instrumentation.Quartz">OpenTelemetry.Instrumentation.Quartz</a> package, which will supersede OpenTracing and OpenCensus.</p>
<blockquote>
<p><strong>TIP</strong> 
Quartz 3.2.3 or later required.</p>
</blockquote>
<blockquote class="danger">
<p><strong>DANGER</strong> 
The integration library may still change: its API can have breaking changes and change behavior.</p>
</blockquote>
<h2 id="installation">Installation</h2>
<pre data-lang="shell"><code>Install-Package Quartz.OpenTracing</code></pre>
<h2 id="using">Using</h2>
<p>Call the <code>AddQuartzOpenTracing</code> extension method on <code>IServiceCollection</code>.</p>
<p><strong>Example Startup.ConfigureServices configuration</strong></p>
<pre data-lang="csharp"><code>public void ConfigureServices(IServiceCollection services)
{
    // make sure you configure logging and OpenTracing before Quartz services
    services.AddQuartzOpenTracing(options =&gt;
    {
        // these are the defaults
        options.ComponentName = "Quartz";
        options.IncludeExceptionDetails = false;
    });
}</code></pre>
`
})
