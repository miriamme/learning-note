// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-3.x/packages/opentelemetry-integration", {
  ko: `<blockquote class="warn">
<p>DEPRECATED <code>Quartz.OpenTelemetry.Instrumentation</code> 패키지는 더 이상 유지되지 않습니다. .NET 10 이상과 호환됩니다. 그것의 마지막 방출은 3.22.13입니다: 그것의 <code>OpenTelemetry 0.6.0-beta.1</code> 의존도는 고문 <a href="https://github.com/advisories/GHSA-g94r-2vxg-569j">GHSA-g94r-2vxg-569j</a>를, 이렇게 3.22.14 및 나중에 3.x 방출은 그것을 간행하지 않습니다.</p>
<p><code>OpenTelemetry</code>.Instrumentation.Quartz 패키지를 대신 사용하십시오. <code>OpenTelemetry</code> 커뮤니티는 최신 .NET 버전을 유지하고 있습니다.</p>
</blockquote>
<h2 id="installation">설치</h2>
<pre data-lang="shell"><code>Install-Package OpenTelemetry.Instrumentation.Quartz</code></pre>
<p>또한 수출 포장을 설치, 그래서 결과는 어딘가에 간다.</p>
<blockquote>
<p><strong>TIP</strong> Quartz 3.1 이상 필요.</p>
</blockquote>
<h2 id="using">사용</h2>
<p><code>AddQuartzInstrumentation</code> 확장 방법 <code>TracerProviderBuilder</code>에 전화하십시오.</p>
<p>이 예제는 <a href="https://www.jaegertracing.io/">Jaeger</a>에 수출합니다. 그것은 또한 필요합니다.</p>
<ul>
<li><a href="https://www.nuget.org/packages/OpenTelemetry.Extensions.Hosting">OpenTelemetry.Extensions.Hosting</a></li>
<li><a href="https://www.nuget.org/packages/OpenTelemetry.Exporter.Jaeger">OpenTelemetry.Exporter.Jaeger</a></li>
</ul>
<p>도커와 함께 Jaeger를 로컬로 실행하십시오:</p>
<pre data-lang="shell"><code>$ docker run -d --name jaeger \\
  -e COLLECTOR_ZIPKIN_HTTP_PORT=9411 \\
  -p 5775:5775/udp \\
  -p 6831:6831/udp \\
  -p 6832:6832/udp \\
  -p 5778:5778 \\
  -p 16686:16686 \\
  -p 14268:14268 \\
  -p 14250:14250 \\
  -p 9411:9411 \\
  jaegertracing/all-in-one:1.18</code></pre>
<p><strong>example Startup.ConfigureServices 구성</strong></p>
<pre data-lang="csharp"><code>public void ConfigureServices(IServiceCollection services)
{
    // make sure you configure logging and open telemetry before Quartz services

    services.AddOpenTelemetry(builder =&gt;
    {
        builder
            .AddQuartzInstrumentation()
            .UseJaegerExporter(o =&gt;
            {
                o.ServiceName = "My Software Name";

                // these are the defaults
                o.AgentHost = "localhost";
                o.AgentPort = 6831;
            });
    });
}</code></pre>
`,
  en: `<blockquote class="warn">
<p><strong>WARNING</strong>  DEPRECATED
The <code>Quartz.OpenTelemetry.Instrumentation</code> package is <strong>obsolete</strong> and no longer maintained. It is incompatible with .NET 10 and later. Its last release is 3.22.13: its <code>OpenTelemetry 0.6.0-beta.1</code> dependency carries advisory <a href="https://github.com/advisories/GHSA-g94r-2vxg-569j">GHSA-g94r-2vxg-569j</a>, so 3.22.14 and later 3.x releases do not publish it.</p>
<p><strong>Use the official <a href="https://www.nuget.org/packages/OpenTelemetry.Instrumentation.Quartz">OpenTelemetry.Instrumentation.Quartz</a> package instead.</strong> The OpenTelemetry community maintains it, and it supports the latest .NET versions.</p>
</blockquote>
<h2 id="installation">Installation</h2>
<pre data-lang="shell"><code>Install-Package OpenTelemetry.Instrumentation.Quartz</code></pre>
<p>Also install an exporter package, so the results go somewhere.</p>
<blockquote>
<p><strong>TIP</strong> 
Quartz 3.1 or later required.</p>
</blockquote>
<h2 id="using">Using</h2>
<p>Call the <code>AddQuartzInstrumentation</code> extension method on <code>TracerProviderBuilder</code>.</p>
<p>This example exports to <a href="https://www.jaegertracing.io/">Jaeger</a>. It also needs:</p>
<ul>
<li><a href="https://www.nuget.org/packages/OpenTelemetry.Extensions.Hosting">OpenTelemetry.Extensions.Hosting</a></li>
<li><a href="https://www.nuget.org/packages/OpenTelemetry.Exporter.Jaeger">OpenTelemetry.Exporter.Jaeger</a></li>
</ul>
<p>Run Jaeger locally with docker:</p>
<pre data-lang="shell"><code>$ docker run -d --name jaeger \\
  -e COLLECTOR_ZIPKIN_HTTP_PORT=9411 \\
  -p 5775:5775/udp \\
  -p 6831:6831/udp \\
  -p 6832:6832/udp \\
  -p 5778:5778 \\
  -p 16686:16686 \\
  -p 14268:14268 \\
  -p 14250:14250 \\
  -p 9411:9411 \\
  jaegertracing/all-in-one:1.18</code></pre>
<p><strong>Example Startup.ConfigureServices configuration</strong></p>
<pre data-lang="csharp"><code>public void ConfigureServices(IServiceCollection services)
{
    // make sure you configure logging and open telemetry before Quartz services

    services.AddOpenTelemetry(builder =&gt;
    {
        builder
            .AddQuartzInstrumentation()
            .UseJaegerExporter(o =&gt;
            {
                o.ServiceName = "My Software Name";

                // these are the defaults
                o.AgentHost = "localhost";
                o.AgentPort = 6831;
            });
    });
}</code></pre>
`
})
