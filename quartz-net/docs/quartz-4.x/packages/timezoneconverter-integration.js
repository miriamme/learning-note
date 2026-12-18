// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/packages/timezoneconverter-integration", {
  ko: `<p><a href="https://www.nuget.org/packages/Quartz.Plugins.TimeZoneConverter">Quartz.Plugins.TimeZoneConverter</a>는 <a href="https://github.com/mj1856/TimeZoneConverter">TimeZoneConverter</a>를 Quartz의 시간대 조회에 연결합니다. Windows ids (<code>Central America Standard Time</code>)와 IANA ids (<code>America/Guatemala</code>)는 그 후에 운영 체계에 해결합니다.</p>
<h2 id="why-you-would-want-it">왜 당신이 그것을 원할지</h2>
<p><code>TimeZoneInfo.FindSystemTimeZoneById</code>는 Windows에서 Windows ID를, Linux와 <code>macOS</code>에서 <code>IANA</code> ID를 인식합니다. 최근 .NET 버전에서도 운영체제에 관련 데이터가 있어야 두 체계를 변환합니다. 한 환경에서 작성한 일정을 다른 환경에서 실행하면 트리거를 만들거나 다시 읽을 때 <code>TimeZoneNotFoundException</code>이 발생할 수 있습니다. 특히 데이터베이스에 저장한 일정은 호스트 간에 이동합니다.</p>
<p><code>UseTimeZoneConverter</code>는 <code>Quartz.TimeZones</code>와 결의자를 등록, Quartz의 자신의 룩업이 통해 이동. 두 개의 철자 모두는 모든 것을 해결하고 저장 된 트리거는 스케줄러가 호스트를 이동 한 후 실행합니다.</p>
<h2 id="installation">설치</h2>
<pre data-lang="shell"><code>dotnet add package Quartz.Plugins.TimeZoneConverter</code></pre>
<h2 id="using">사용</h2>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt; q.UseTimeZoneConverter());</code></pre>
<p><code>UseTimeZoneConverter</code>은 <code>IQuartzBuilder</code>에, 그래서 호스트없이 동일한 전화 작업:</p>
<pre data-lang="csharp"><code>await using StandaloneSchedulerFactory schedulerFactory = QuartzSchedulerBuilder
    .Create(q =&gt; q.UseTimeZoneConverter())
    .Build();</code></pre>
<h2 id="there-is-no-plugin-and-no-key">플러그인이 없고 키가 없습니다</h2>
<p>3.x는 <code>quartz.plugin.timeZoneConverter.type</code>에 의해 지명된 <code>ISchedulerPlugin</code>로 이것을 발송했습니다. 4.0는 <code>TimeZoneConverterPlugin</code> 유형과 열쇠 둘 다 제거했습니다; <code>UseTimeZoneConverter</code>는 플러그인의 1 <code>TimeZones.AddResolver</code> 외침을 만듭니다. 플러그인 유형이 로드되지 않는 구성 파일 : 키와 <code>UseTimeZoneConverter</code>를 대신 호출합니다.</p>
<ul>
<li><strong>구성 중에 영향을 받지 않고 스케줄러 시작에.</strong> 트리거를 구축, <code>CronExpression</code>을 파싱하고 작업 저장소에서 트리거를 탈선하는 것은 모든 범위의 스케줄러없이 지역. 호스트가 시작되기 전에 구축 된 트리거는 그 영역을 너무 해결합니다.</li>
<li>아무것도 제거. 등록은 프로세스의 모든 스케줄러를 능가합니다. 두 번째 스케줄러에 <code>UseTimeZoneConverter</code> 호출은 no-op입니다.</li>
</ul>
`,
  en: `<p><a href="https://www.nuget.org/packages/Quartz.Plugins.TimeZoneConverter">Quartz.Plugins.TimeZoneConverter</a>
plugs <a href="https://github.com/mj1856/TimeZoneConverter">TimeZoneConverter</a> into Quartz's time zone lookup. Windows
ids (<code>Central America Standard Time</code>) and IANA ids (<code>America/Guatemala</code>) then resolve on either operating system.</p>
<h2 id="why-you-would-want-it">Why you would want it</h2>
<p><code>TimeZoneInfo.FindSystemTimeZoneById</code> knows Windows ids on Windows and IANA ids on Linux and macOS. Recent
.NET converts between them only where the operating system has the data. A schedule written on one and run on
the other throws <code>TimeZoneNotFoundException</code> when a trigger is built or read back. Schedules stored in a
database are the ones that move between hosts.</p>
<p><code>UseTimeZoneConverter</code> registers a resolver with <code>Quartz.TimeZones</code>, which Quartz's own lookups go through.
Both spellings then resolve everywhere, and a stored trigger keeps firing after its scheduler moves host.</p>
<h2 id="installation">Installation</h2>
<pre data-lang="shell"><code>dotnet add package Quartz.Plugins.TimeZoneConverter</code></pre>
<h2 id="using">Using</h2>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt; q.UseTimeZoneConverter());</code></pre>
<p><code>UseTimeZoneConverter</code> is on <code>IQuartzBuilder</code>, so the same call works without a host:</p>
<pre data-lang="csharp"><code>await using StandaloneSchedulerFactory schedulerFactory = QuartzSchedulerBuilder
    .Create(q =&gt; q.UseTimeZoneConverter())
    .Build();</code></pre>
<h2 id="there-is-no-plugin-and-no-key">There is no plugin, and no key</h2>
<p>3.x shipped this as an <code>ISchedulerPlugin</code> named by <code>quartz.plugin.timeZoneConverter.type</code>. 4.0 removed both
the <code>TimeZoneConverterPlugin</code> type and the key; <code>UseTimeZoneConverter</code> makes the plugin's one
<code>TimeZones.AddResolver</code> call itself. A configuration file that still names the plugin type fails to load it:
delete the key and call <code>UseTimeZoneConverter</code> instead.</p>
<ul>
<li><strong>It takes effect during configuration, not at scheduler start.</strong> Building a trigger, parsing a
<code>CronExpression</code> and deserializing a trigger from a job store all resolve zones with no scheduler in scope.
A trigger built before the host starts resolves its zone too.</li>
<li><strong>Nothing removes it.</strong> The registration outlives every scheduler in the process. Calling
<code>UseTimeZoneConverter</code> for a second scheduler is a no-op.</li>
</ul>
`
})
