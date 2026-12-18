// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-3.x/packages/quartz-plugins", {
  ko: `<p><a href="https://www.nuget.org/packages/Quartz.Plugins">Quartz.Plugins</a>는 준비된 플러그인을 제공합니다.</p>
<h2 id="installation">설치</h2>
<pre data-lang="shell"><code>Install-Package Quartz.Plugins</code></pre>
<h2 id="configuration">설정</h2>
<p>DI 구성 확장 또는 <code>quartz.plugin.{name-to-refer-with}.{property}</code>의 구성 키와 플러그인 구성. 구성 참조는 각 플러그인을 구성하는 방법을 보여줍니다. <a href="#/quartz-3.x/configuration/reference#plug-ins">↗ 플러그인</a></p>
<h2 id="features">기능</h2>
<h3 id="loggingjobhistoryplugin">LoggingJobHistoryPlugin</h3>
<p>각 직무 실행(및 실행 veto)를 구성된 로깅 인프라로 이동합니다.</p>
<h3 id="structuredloggingjobhistoryplugin">StructuredLoggingJobHistoryPlugin</h3>
<p><code>LoggingJobHistoryPlugin</code>에 구조화된 로깅 대안. 그것은 이름 메시지 템플릿 매개 변수를 사용합니다 (예를 들어. <code>{JobName}</code>, <code>{TriggerGroup}</code>) 대신 인덱스 기반 위너, Serilog 및 NLog와 같은 구조화된 로깅 싱크. 템플릿 캐시 메모리가 원래 플러그인을 누출하는 것을 피합니다.</p>
<p>Message Templates는 속성을 통해 사용자 정의 할 수 있습니다. 매개 변수는 위치로 맵핑되어 있으므로 사용자 정의 템플릿은 기본 순서로 유지해야 합니다.</p>
<table>
<thead>
<tr>
<th>속성</th>
<th>매개변수 (주문에서)</th>
</tr>
</thead>
<tbody><tr>
<td><code>JobToBeFiredMessage</code></td>
<td><code>{JobGroup}</code>, <code>{JobName}</code>, <code>{TriggerGroup}</code>, <code>{TriggerName}</code>, <code>{FireTime}</code>, <code>{ScheduledFireTime}</code>, <code>{NextFireTime}</code>, <code>{RefireCount}</code></td>
</tr>
<tr>
<td><code>JobSuccessMessage</code></td>
<td><code>{JobGroup}</code>, <code>{JobName}</code>, <code>{FireTime}</code>, <code>{TriggerGroup}</code>, <code>{TriggerName}</code>, <code>{Result}</code></td>
</tr>
<tr>
<td><code>JobFailedMessage</code></td>
<td><code>{JobGroup}</code>, <code>{JobName}</code>, <code>{FireTime}</code>, <code>{TriggerGroup}</code>, <code>{TriggerName}</code>, <code>{ExceptionMessage}</code></td>
</tr>
<tr>
<td><code>JobWasVetoedMessage</code></td>
<td><code>{JobGroup}</code>, <code>{JobName}</code>, <code>{TriggerGroup}</code>, <code>{TriggerName}</code>, <code>{FireTime}</code></td>
</tr>
</tbody></table>
<p><strong>DI 윤곽:</strong></p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.UseStructuredJobLogging();
});</code></pre>
<blockquote>
<p>구조화된 로깅 제공업체(Serilog, NLog, etc.)를 사용할 때 <code>LoggingJobHistoryPlugin</code>에 추천된 <strong>TIP</strong>.</p>
</blockquote>
<h3 id="structuredloggingtriggerhistoryplugin">StructuredLoggingTriggerHistoryPlugin</h3>
<p><code>LoggingTriggerHistoryPlugin</code>에 구조화된 로깅 대안. 메시지 템플릿 매개 변수를 가진 트리거 실행, 불화 및 완료.</p>
<p>Message Templates는 속성을 통해 사용자 정의 할 수 있습니다. 매개 변수는 위치로 맵핑되어 있으므로 사용자 정의 템플릿은 기본 순서로 유지해야 합니다.</p>
<table>
<thead>
<tr>
<th>속성</th>
<th>매개변수 (주문에서)</th>
</tr>
</thead>
<tbody><tr>
<td><code>TriggerFiredMessage</code></td>
<td><code>{TriggerGroup}</code>, <code>{TriggerName}</code>, <code>{JobGroup}</code>, <code>{JobName}</code>, <code>{FireTime}</code>, <code>{ScheduledFireTime}</code>, <code>{NextFireTime}</code>, <code>{RefireCount}</code></td>
</tr>
<tr>
<td><code>TriggerMisfiredMessage</code></td>
<td><code>{TriggerGroup}</code>, <code>{TriggerName}</code>, <code>{JobGroup}</code>, <code>{JobName}</code>, <code>{FireTime}</code>, <code>{ScheduledFireTime}</code>, <code>{NextFireTime}</code></td>
</tr>
<tr>
<td><code>TriggerCompleteMessage</code></td>
<td><code>{TriggerGroup}</code>, <code>{TriggerName}</code>, <code>{JobGroup}</code>, <code>{JobName}</code>, <code>{CompletedTime}</code>, <code>{ScheduledFireTime}</code>, <code>{NextFireTime}</code>, <code>{TriggerInstructionCode}</code></td>
</tr>
</tbody></table>
<p><strong>DI 윤곽:</strong></p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.UseStructuredTriggerLogging();
});</code></pre>
<blockquote>
<p>구조화된 로깅 제공업체(Serilog, NLog, etc.)를 사용할 때 <code>LoggingTriggerHistoryPlugin</code>에 추천된 <strong>TIP</strong>.</p>
</blockquote>
<h3 id="shutdownhookplugin">ShutdownHookPlugin</h3>
<p>VM가 종료될 때 스케줄러를 닫습니다. (CTRL-C와 같은).</p>
<h3 id="xmlschedulingdataprocessorplugin">XMLSchedulingDataProcessorPlugin</h3>
<p>XML 파일(들)을로드하고 스케줄러가 초기화될 때 작업과 트리거를 일정하게 합니다. 또한 변경된 파일들을 정기적으로 스캔할 수 있습니다.</p>
<blockquote class="warn">
<p>변경을 위한 <strong>WARNING</strong> Periodic 스캐닝은 클러스터화된 환경에서 지원되지 않습니다.</p>
</blockquote>
<h3 id="jobinterruptmonitorplugin">JobInterruptMonitorPlugin</h3>
<p>활성화되면, 스케줄러가 구성 된 최대 시간보다 더 긴 작업을 중단하려고합니다.</p>
<blockquote>
<p><strong>TIP</strong> Quartz 3.3 이상 필요.</p>
</blockquote>
<p>플러그인은 <code>JobInterruptMonitorPlugin.JobDataMapKeyAutoInterruptable</code> 값이 true일 뿐입니다. 작업은 <code>JobInterruptMonitorPlugin.JobDataMapKeyMaxRunTime</code>로 글로벌 기본 타임아웃을 오버라이드할 수 있습니다.</p>
<pre data-lang="csharp"><code>var job = JobBuilder.Create&lt;SlowJob&gt;()
    .WithIdentity("slowJob")
    .UsingJobData(JobInterruptMonitorPlugin.JobDataMapKeyAutoInterruptable, true)
    // allow only five seconds for this job, overriding default configuration
    .UsingJobData(JobInterruptMonitorPlugin.JobDataMapKeyMaxRunTime, TimeSpan.FromSeconds(5).TotalMilliseconds.ToString(CultureInfo.InvariantCulture))
    .Build();</code></pre>
<ul>
<li><code>AutoInterruptable</code>과 <code>MaxRunTime</code>는 합병 작업 데이터 맵에서 읽습니다. 트리거의 데이터 맵은 중단을 활성화하거나 자신의 실행에 대한 타임 아웃을 과도하게 할 수 있습니다.</li>
<li>실행 시간이 중단되는 실행만 합니다. 각 실행 인스턴스는 별도로 모니터링되므로 동일한 작업의 동시 실행이 불충분합니다.</li>
<li>트리거 리스너가 vetoed를 실행하면 중단 타이머를 시작할 수 없습니다.</li>
</ul>
<h2 id="authoring-plugin-configuration-extensions">Authoring 플러그인 구성 확장</h2>
<blockquote>
<p><strong>TIP</strong> Quartz 3.19 이상 필요.</p>
</blockquote>
<p>자체 <code>ISchedulerPlugin</code>을 강력하게 입력한 구성을 내장 플러그인과 같이 하려면 <code>IPropertyConfigurationRoot</code>에서 확장 방법을 작성하십시오. <code>UsePlugin</code> 돕는 등록을 수행: 그것은 <code>quartz.plugin.{name}.type</code> 속성을 설정하고, 때 Microsoft DI (<code>AddQuartz</code>) 구성을 백업, 컨테이너에 플러그인 유형을 등록 그래서 건설자 주입으로 건설.</p>
<pre data-lang="csharp"><code>public static class MyPluginConfigurationExtensions
{
    public static T UseMyPlugin&lt;T&gt;(this T configurer, Action&lt;MyPluginOptions&gt;? configure = null)
        where T : IPropertyConfigurationRoot
    {
        configurer.UsePlugin&lt;MyPlugin&gt;("myPlugin");

        // optional: register companion services your plugin needs injected;
        // returns false when there is no container (plain SchedulerBuilder usage)
        configurer.TryRegisterSingleton&lt;IMyPluginDependency, MyPluginDependency&gt;();

        configure?.Invoke(new MyPluginOptions(configurer));
        return configurer;
    }
}</code></pre>
<p>플러그인의 속성 접두사로 <code>PropertiesSetter</code>에서 강력한 옵션 파생. 플러그인의 공개 세터에 적용되는 <code>quartz.plugin.{name}.{property}</code> 키에 각 속성 세터 맵:</p>
<pre data-lang="csharp"><code>public sealed class MyPluginOptions : PropertiesSetter
{
    internal MyPluginOptions(IPropertySetter parent) : base(parent, "quartz.plugin.myPlugin")
    {
    }

    // maps to quartz.plugin.myPlugin.someSetting and MyPlugin.SomeSetting setter
    public string SomeSetting
    {
        set =&gt; SetProperty("someSetting", value);
    }
}</code></pre>
<p>확장 방법은 각 구성 스타일과 함께 작동:</p>
<pre data-lang="csharp"><code>// Microsoft DI - plugin is constructed by the container, constructor injection available
services.AddQuartz(q =&gt;
{
    q.UseMyPlugin(options =&gt;
    {
        options.SomeSetting = "value";
    });
});

// plain SchedulerBuilder - plugin is created via reflection and needs
// a public parameterless constructor
var scheduler = await SchedulerBuilder.Create()
    .UseMyPlugin()
    .BuildScheduler();</code></pre>
`,
  en: `<p><a href="https://www.nuget.org/packages/Quartz.Plugins">Quartz.Plugins</a> provides ready-made plugins.</p>
<h2 id="installation">Installation</h2>
<pre data-lang="shell"><code>Install-Package Quartz.Plugins</code></pre>
<h2 id="configuration">Configuration</h2>
<p>Configure plugins with the DI configuration extensions or with configuration keys of the form <code>quartz.plugin.{name-to-refer-with}.{property}</code>. The <a href="#/quartz-3.x/configuration/reference#plug-ins">configuration reference</a> shows how to configure each plugin.</p>
<h2 id="features">Features</h2>
<h3 id="loggingjobhistoryplugin">LoggingJobHistoryPlugin</h3>
<p>Logs every job execution (and execution veto) to the configured logging infrastructure.</p>
<h3 id="structuredloggingjobhistoryplugin">StructuredLoggingJobHistoryPlugin</h3>
<p>Structured logging alternative to <code>LoggingJobHistoryPlugin</code>. It uses named message template parameters (e.g. <code>{JobName}</code>, <code>{TriggerGroup}</code>) instead of index-based placeholders, for structured logging sinks such as Serilog and NLog. It also avoids the template cache memory leaks the original plugin can cause.</p>
<p>Message templates can be customized through properties. Parameters are mapped by position, so a custom template must keep them in the default order:</p>
<table>
<thead>
<tr>
<th>Property</th>
<th>Parameters (in order)</th>
</tr>
</thead>
<tbody><tr>
<td><code>JobToBeFiredMessage</code></td>
<td><code>{JobGroup}</code>, <code>{JobName}</code>, <code>{TriggerGroup}</code>, <code>{TriggerName}</code>, <code>{FireTime}</code>, <code>{ScheduledFireTime}</code>, <code>{NextFireTime}</code>, <code>{RefireCount}</code></td>
</tr>
<tr>
<td><code>JobSuccessMessage</code></td>
<td><code>{JobGroup}</code>, <code>{JobName}</code>, <code>{FireTime}</code>, <code>{TriggerGroup}</code>, <code>{TriggerName}</code>, <code>{Result}</code></td>
</tr>
<tr>
<td><code>JobFailedMessage</code></td>
<td><code>{JobGroup}</code>, <code>{JobName}</code>, <code>{FireTime}</code>, <code>{TriggerGroup}</code>, <code>{TriggerName}</code>, <code>{ExceptionMessage}</code></td>
</tr>
<tr>
<td><code>JobWasVetoedMessage</code></td>
<td><code>{JobGroup}</code>, <code>{JobName}</code>, <code>{TriggerGroup}</code>, <code>{TriggerName}</code>, <code>{FireTime}</code></td>
</tr>
</tbody></table>
<p><strong>DI configuration:</strong></p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.UseStructuredJobLogging();
});</code></pre>
<blockquote>
<p><strong>TIP</strong> 
Recommended over <code>LoggingJobHistoryPlugin</code> when using structured logging providers (Serilog, NLog, etc.).</p>
</blockquote>
<h3 id="structuredloggingtriggerhistoryplugin">StructuredLoggingTriggerHistoryPlugin</h3>
<p>Structured logging alternative to <code>LoggingTriggerHistoryPlugin</code>. Logs trigger firings, misfires and completions with named message template parameters.</p>
<p>Message templates can be customized through properties. Parameters are mapped by position, so a custom template must keep them in the default order:</p>
<table>
<thead>
<tr>
<th>Property</th>
<th>Parameters (in order)</th>
</tr>
</thead>
<tbody><tr>
<td><code>TriggerFiredMessage</code></td>
<td><code>{TriggerGroup}</code>, <code>{TriggerName}</code>, <code>{JobGroup}</code>, <code>{JobName}</code>, <code>{FireTime}</code>, <code>{ScheduledFireTime}</code>, <code>{NextFireTime}</code>, <code>{RefireCount}</code></td>
</tr>
<tr>
<td><code>TriggerMisfiredMessage</code></td>
<td><code>{TriggerGroup}</code>, <code>{TriggerName}</code>, <code>{JobGroup}</code>, <code>{JobName}</code>, <code>{FireTime}</code>, <code>{ScheduledFireTime}</code>, <code>{NextFireTime}</code></td>
</tr>
<tr>
<td><code>TriggerCompleteMessage</code></td>
<td><code>{TriggerGroup}</code>, <code>{TriggerName}</code>, <code>{JobGroup}</code>, <code>{JobName}</code>, <code>{CompletedTime}</code>, <code>{ScheduledFireTime}</code>, <code>{NextFireTime}</code>, <code>{TriggerInstructionCode}</code></td>
</tr>
</tbody></table>
<p><strong>DI configuration:</strong></p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.UseStructuredTriggerLogging();
});</code></pre>
<blockquote>
<p><strong>TIP</strong> 
Recommended over <code>LoggingTriggerHistoryPlugin</code> when using structured logging providers (Serilog, NLog, etc.).</p>
</blockquote>
<h3 id="shutdownhookplugin">ShutdownHookPlugin</h3>
<p>Shuts the scheduler down when the VM terminates (such as on CTRL-C).</p>
<h3 id="xmlschedulingdataprocessorplugin">XMLSchedulingDataProcessorPlugin</h3>
<p>Loads XML file(s) and schedules their jobs and triggers when the scheduler initializes. It can also scan the files for changes periodically.</p>
<blockquote class="warn">
<p><strong>WARNING</strong> 
Periodic scanning for changes is not supported in a clustered environment.</p>
</blockquote>
<h3 id="jobinterruptmonitorplugin">JobInterruptMonitorPlugin</h3>
<p>If enabled, asks the scheduler to try interrupting a job that runs longer than the configured maximum time.</p>
<blockquote>
<p><strong>TIP</strong> 
Quartz 3.3 or later required.</p>
</blockquote>
<p>The plugin monitors only jobs whose <code>JobInterruptMonitorPlugin.JobDataMapKeyAutoInterruptable</code> value is true. A job can override the global default timeout with <code>JobInterruptMonitorPlugin.JobDataMapKeyMaxRunTime</code>.</p>
<pre data-lang="csharp"><code>var job = JobBuilder.Create&lt;SlowJob&gt;()
    .WithIdentity("slowJob")
    .UsingJobData(JobInterruptMonitorPlugin.JobDataMapKeyAutoInterruptable, true)
    // allow only five seconds for this job, overriding default configuration
    .UsingJobData(JobInterruptMonitorPlugin.JobDataMapKeyMaxRunTime, TimeSpan.FromSeconds(5).TotalMilliseconds.ToString(CultureInfo.InvariantCulture))
    .Build();</code></pre>
<ul>
<li><code>AutoInterruptable</code> and <code>MaxRunTime</code> are read from the merged job data map, so a trigger's data map can enable interruption or override the timeout for its own fires.</li>
<li>Only the execution that exceeded its run time is interrupted. Each fire instance is monitored separately, so concurrent executions of the same job are unaffected.</li>
<li>Executions vetoed by a trigger listener do not start the interrupt timer.</li>
</ul>
<h2 id="authoring-plugin-configuration-extensions">Authoring plugin configuration extensions</h2>
<blockquote>
<p><strong>TIP</strong> 
Quartz 3.19 or later required.</p>
</blockquote>
<p>To give your own <code>ISchedulerPlugin</code> strongly typed configuration like the built-in plugins, write an extension method on <code>IPropertyConfigurationRoot</code>. The <code>UsePlugin</code> helper does the registration: it sets the <code>quartz.plugin.{name}.type</code> property and, when Microsoft DI (<code>AddQuartz</code>) backs the configuration, registers the plugin type in the container so it is constructed with constructor injection.</p>
<pre data-lang="csharp"><code>public static class MyPluginConfigurationExtensions
{
    public static T UseMyPlugin&lt;T&gt;(this T configurer, Action&lt;MyPluginOptions&gt;? configure = null)
        where T : IPropertyConfigurationRoot
    {
        configurer.UsePlugin&lt;MyPlugin&gt;("myPlugin");

        // optional: register companion services your plugin needs injected;
        // returns false when there is no container (plain SchedulerBuilder usage)
        configurer.TryRegisterSingleton&lt;IMyPluginDependency, MyPluginDependency&gt;();

        configure?.Invoke(new MyPluginOptions(configurer));
        return configurer;
    }
}</code></pre>
<p>Strongly typed options derive from <code>PropertiesSetter</code> with the plugin's property prefix. Each property setter maps to a <code>quartz.plugin.{name}.{property}</code> key, which is applied to the plugin's public setter:</p>
<pre data-lang="csharp"><code>public sealed class MyPluginOptions : PropertiesSetter
{
    internal MyPluginOptions(IPropertySetter parent) : base(parent, "quartz.plugin.myPlugin")
    {
    }

    // maps to quartz.plugin.myPlugin.someSetting and MyPlugin.SomeSetting setter
    public string SomeSetting
    {
        set =&gt; SetProperty("someSetting", value);
    }
}</code></pre>
<p>The extension method works with every configuration style:</p>
<pre data-lang="csharp"><code>// Microsoft DI - plugin is constructed by the container, constructor injection available
services.AddQuartz(q =&gt;
{
    q.UseMyPlugin(options =&gt;
    {
        options.SomeSetting = "value";
    });
});

// plain SchedulerBuilder - plugin is created via reflection and needs
// a public parameterless constructor
var scheduler = await SchedulerBuilder.Create()
    .UseMyPlugin()
    .BuildScheduler();</code></pre>
`
})
