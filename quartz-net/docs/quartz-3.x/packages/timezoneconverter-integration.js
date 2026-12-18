// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-3.x/packages/timezoneconverter-integration", {
  ko: `<p><a href="https://www.nuget.org/packages/Quartz.Plugins.TimeZoneConverter">Quartz.Plugins.TimeZoneConverter</a>는 Quartz을 <a href="https://github.com/mj1856/TimeZoneConverter">TimeZoneConverter</a>로 통합하여 *nix와 Windows 시간대 차이를 브리핑합니다.</p>
<h2 id="installation">설치</h2>
<pre data-lang="shell"><code>Install-Package Quartz.Plugins.TimeZoneConverter</code></pre>
<h2 id="using">사용</h2>
<p><strong>Classic 속성 기반 구성</strong></p>
<pre data-lang="csharp"><code>var properties = new NameValueCollection
{
 ["quartz.plugin.timeZoneConverter.type"] = "Quartz.Plugin.TimeZoneConverter.TimeZoneConverterPlugin, Quartz.Plugins.TimeZoneConverter"
};
ISchedulerFactory schedulerFactory = new StdSchedulerFactory(properties);</code></pre>
<p><strong>스케줄러 빌더를 사용하여 구성</strong></p>
<pre data-lang="csharp"><code>var config = SchedulerBuilder.Create()
    .UseTimeZoneConverter();
ISchedulerFactory schedulerFactory = config.Build();</code></pre>
`,
  en: `<p><a href="https://www.nuget.org/packages/Quartz.Plugins.TimeZoneConverter">Quartz.Plugins.TimeZoneConverter</a>
integrates Quartz with <a href="https://github.com/mj1856/TimeZoneConverter">TimeZoneConverter</a>, which bridges the
*nix and Windows time zone differences.</p>
<h2 id="installation">Installation</h2>
<pre data-lang="shell"><code>Install-Package Quartz.Plugins.TimeZoneConverter</code></pre>
<h2 id="using">Using</h2>
<p><strong>Classic property-based configuration</strong></p>
<pre data-lang="csharp"><code>var properties = new NameValueCollection
{
 ["quartz.plugin.timeZoneConverter.type"] = "Quartz.Plugin.TimeZoneConverter.TimeZoneConverterPlugin, Quartz.Plugins.TimeZoneConverter"
};
ISchedulerFactory schedulerFactory = new StdSchedulerFactory(properties);</code></pre>
<p><strong>Configuring using scheduler builder</strong></p>
<pre data-lang="csharp"><code>var config = SchedulerBuilder.Create()
    .UseTimeZoneConverter();
ISchedulerFactory schedulerFactory = config.Build();</code></pre>
`
})
