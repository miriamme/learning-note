// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/how-tos/progress-and-execution-logs", {
  ko: `<p>실행 작업은 얼마나 멀리 가지고 있는지 말할 수 있으며, 실행 중에 로그가 기록 행으로 보관 될 수 있습니다. 대시보드의 현재 실행 페이지에 진행되는 진행 중이며, 클러스터의 모든 노드에서 작업 리스너는 동일한 프로세스에서 변경 사항을 듣습니다. 로그는 실행 기록에서 보여지고, 실행 기록에서 도달했습니다.</p>
<h2 id="report-progress">보고서 진행 상황</h2>
<p><code>IJobExecutionContext.ReportProgress(percent, message)</code>을 자주 사용하는 것은 편리하다:</p>
<pre data-lang="csharp"><code>public sealed class ExportJob : IJob
{
    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        const int pages = 40;

        for (int page = 1; page &lt;= pages; page++)
        {
            await ExportPage(page, cancellationToken);

            // Returns at once. The scheduler writes at most once a second, and only a change.
            context.ReportProgress(page * 100 / pages, $"page {page} of {pages}");
        }
    }

    private static ValueTask ExportPage(int page, CancellationToken cancellationToken) =&gt; default;
}</code></pre>
<table>
<thead>
<tr>
<th>규칙</th>
<th>값</th>
</tr>
</thead>
<tbody><tr>
<td><code>percent</code></td>
<td><code>0</code>에서 <code>100</code>로 설명합니다. 다른 모든 것은 <code>ArgumentOutOfRangeException</code>를 던집니다.</td>
</tr>
<tr>
<td><code>message</code></td>
<td>선택; 250 문자 (<code>FireInstanceProgress.MaxMessageLength</code>), 그리고 Firebird에서 250 바이트로 잘라 <a href="#/quartz-4.x/db/#text-columns-that-count-bytes-oracle-and-firebird">↗ 바이트를 계산하는 텍스트 컬럼: Oracle 및 Firebird</a></td>
</tr>
<tr>
<td>Store 쓰기</td>
<td>1초당 1초당 1회, 값이 변경될 때만</td>
</tr>
<tr>
<td>마지막 보고서</td>
<td>항상 작업이 실행되는 동안 작성되었지만, 신속하게 보고서가 왔습니다.</td>
</tr>
<tr>
<td>작업의 스레드</td>
<td>절대 기다리지: 쓰기는 작업의 흐름과 어떤 목록에서 할당됩니다</td>
</tr>
<tr>
<td>실패한 쓰기</td>
<td>이벤트 <a href="#/quartz-4.x/log-events">1058</a>로 로그인하고, 작업은 수행</td>
</tr>
<tr>
<td>이름 *</td>
<td>의: 갔다 때 작업 완료; 재참가 시작 없이</td>
</tr>
</tbody></table>
<h2 id="read-it">읽어보기</h2>
<p><code>FireInstance.Progress</code> 및 <code>FireInstance.ProgressMessage</code>, <code>QueryFireInstances</code>에서 :</p>
<pre data-lang="csharp"><code>PagedResult&lt;FireInstance&gt; running = await scheduler.QueryFireInstances(new FireInstanceQuery());

foreach (FireInstance firing in running.Items)
{
    // Null until the job reports; cluster-wide with a persistent store.
    Console.WriteLine($"{firing.JobKey}: {firing.Progress}% {firing.ProgressMessage}");
}</code></pre>
<ul>
<li>둘 다 <code>null</code> 일 보고서까지, 그리고 <code>Acquired</code> 만 실행.</li>
<li>지속 가능한 저장소는 <code>QRTZ_FIRED_TRIGGERS.PROGRESS</code> 및 <code>PROGRESS_MESSAGE</code>에서 유지하므로 모든 노드와 저장소 배치 대시보드를 읽고 있습니다. <a href="#/database/schema-changes#version-4-3">4.3/add_fire_progress_&lt;db&gt;.sql</a>을 먼저 실행하십시오. <a href="#/quartz-4.x/packages/dashboard#store-attached-targets">↗ Store-attached 대상</a></li>
<li>HTTP 이상, <code>GET …/jobs/fire-instances</code>는 <code>progress</code> 및 <code>progressMessage</code>를 운반합니다.</li>
<li>대시보드는 <a href="#/quartz-4.x/packages/dashboard#currently-executing">현재 실행</a>중인 바를 그릴 수 있습니다.</li>
</ul>
<h2 id="hear-progress-in-a-listener">리스너에서 Hear 진행 상황</h2>
<p><code>IJobListener.JobProgressChanged</code>을 구현하여 오염없이 진행 상황을 듣는:</p>
<pre data-lang="csharp"><code>public sealed class ProgressFeed : IJobListener
{
    private readonly ILogger&lt;ProgressFeed&gt; logger;

    public ProgressFeed(ILogger&lt;ProgressFeed&gt; logger)
    {
        this.logger = logger;
    }

    // Off the job's thread, at most once a second per firing, and only on a change.
    public ValueTask JobProgressChanged(IJobExecutionContext context, FireInstanceProgress progress, CancellationToken cancellationToken = default)
    {
        logger.LogInformation("{JobKey} ({FireInstanceId}): {Percent}% {Message}",
            context.JobDetail.Key, context.FireInstanceId, progress.Percent, progress.Message);
        return default;
    }
}</code></pre>
<p>어떤 작업을 듣고 싶습니다. 그 성냥꾼들은 그것을 듣고 일을 선택합니다.</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    // Hears the export jobs only, as its matcher says.
    q.AddJobListener&lt;ProgressFeed&gt;(GroupMatcher&lt;JobKey&gt;.GroupEquals("exports"));
});</code></pre>
<table>
<thead>
<tr>
<th>규칙</th>
<th>값</th>
</tr>
</thead>
<tbody><tr>
<td>언제</td>
<td>각 저장소 쓰기로: 한 번에 첫 번째 보고서, 다음 번에 두 번째를 실행</td>
</tr>
<tr>
<td>변경되지 않은 보고서</td>
<td>제기되지 않습니다.</td>
</tr>
<tr>
<td>마지막 보고서</td>
<td>작업이 반환되면, 리스너는 그것을 듣지 못했다. 저장소에 쓰지 않는</td>
</tr>
<tr>
<td>주문</td>
<td>한 번에 실행 당 전화, <code>JobWasExecuted</code>의 앞에 각 것</td>
</tr>
<tr>
<td>스레드</td>
<td>스레드 풀, 실행의 실행 맥락 밖에. 작업의 스레드가 절대</td>
</tr>
<tr>
<td><code>progress</code></td>
<td><code>FireInstanceProgress</code>(<code>Quartz.Extensibility</code>)는 저장이 흘러나게 됩니다: <code>Percent</code>, <code>Message</code>는 250자까지 잘라냅니다.</td>
</tr>
<tr>
<td>던지는 리스너</td>
<td>이벤트 <a href="#/quartz-4.x/log-events">1061</a>로 기록. 작업, 저장소 쓰기 및 기타 리스너는 수행</td>
</tr>
<tr>
<td>도달</td>
<td>이 프로세스만. 클러스터의 다른 노드는 그것을 듣지 않습니다: <code>QueryFireInstances</code>, HTTP API 또는 대쉬보드를 읽으십시오.</td>
</tr>
<tr>
<td>기본값</td>
<td>4.3에 쓰여진 리스너는 변하지 않습니다.</td>
</tr>
</tbody></table>
<h2 id="keep-a-job-s-log-lines">작업의 로그 라인을 유지</h2>
<p><code>UseExecutionLogCapture()</code>은 스케줄러의 작업 로그를 실행하고 실행중인 동안 유지하고 실행의 역사 행에 기록합니다.</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    // First, so what later middleware logs is kept too. The bounds are the defaults.
    q.UseExecutionLogCapture(options =&gt;
    {
        options.MaxLines = 200;
        options.MaxBytes = 16 * 1024;
    });

    q.AddJob&lt;ImportJob&gt;(j =&gt; j.WithIdentity("import", "nightly"));
});</code></pre>
<p>항상 한대로 작업 로그:</p>
<pre data-lang="csharp"><code>public sealed class ImportJob : IJob
{
    private readonly ILogger&lt;ImportJob&gt; logger;

    public ImportJob(ILogger&lt;ImportJob&gt; logger)
    {
        this.logger = logger;
    }

    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        // An ordinary ILogger: the line goes wherever the host sends logs, and onto this firing's
        // history row as well.
        logger.LogInformation("Importing {File}", context.MergedJobDataMap.GetString("file"));
        return default;
    }
}</code></pre>
<table>
<thead>
<tr>
<th>규칙</th>
<th>값</th>
</tr>
</thead>
<tbody><tr>
<td>무엇을 지켜야 하는가?</td>
<td>컨테이너의 <code>ILoggerFactory</code>을 통해 기록된 라인은 발포의 흐름에</td>
</tr>
<tr>
<td>언제</td>
<td>작업의 시작에서 실행의 끝, 그것의 unhandled 예외 포함</td>
</tr>
<tr>
<td>유지되지 않는 것이 무엇인지</td>
<td>의외로 기록된 선, 또는 다른 실행에서</td>
</tr>
<tr>
<td>경계</td>
<td><code>MaxLines</code> (200) 및 <code>MaxBytes</code> (16 KB, UTF-8) 실행 당; 가장 오래된 선은 첫째로 갑니다</td>
</tr>
<tr>
<td>줄이 떨어질 때</td>
<td><code>[n earlier log entries dropped: …]</code>과 함께 로그가 열립니다.</td>
</tr>
<tr>
<td>라인 형식</td>
<td><code>2026-09-26T12:00:00.123Z info Category: message</code>, UTC를 설명하고, 예외는 어떤 경우.</td>
</tr>
<tr>
<td>필터링</td>
<td>모든 로깅 공급자로 설명합니다. 그것의 별명은 <code>QuartzExecutionLog</code>입니다.</td>
</tr>
<tr>
<td>다른 스케줄러</td>
<td>Unaffected: 캡처는 스케줄러의 선택입니다.</td>
</tr>
<tr>
<td>그없이 비용</td>
<td>없음: 공급자가 등록되지 않습니다, 그래서 로그 통화가 도달하지 않습니다</td>
</tr>
<tr>
<td>잘못된 경계</td>
<td><code>MaxLines</code> &lt; 1 또는 <code>MaxBytes</code> &lt; 256 : <code>SchedulerConfigException</code>를 빌드합니다.</td>
</tr>
</tbody></table>
<h2 id="read-a-log">로그를 읽습니다</h2>
<p><code>ExecutionHistoryEntry.Log</code>, <code>IExecutionHistoryStore.GetExecution(schedulerName, entryId)</code>에서:</p>
<pre data-lang="csharp"><code>PagedResult&lt;ExecutionHistoryEntry&gt; page = await history.QueryExecutions(
    new ExecutionHistoryQuery { SchedulerName = schedulerName, Take = 10 });

foreach (ExecutionHistoryEntry row in page.Items)
{
    // The listing may leave the log out; the single read always carries it.
    ExecutionHistoryEntry? execution = await history.GetExecution(schedulerName, row.EntryId!);
    Console.WriteLine(execution?.Log ?? "(nothing captured)");
}</code></pre>
<table>
<thead>
<tr>
<th>어디</th>
<th>자주 묻는 질문</th>
</tr>
</thead>
<tbody><tr>
<td><code>GetExecution</code></td>
<td>항상</td>
</tr>
<tr>
<td><code>QueryExecutions</code>, in-memory 역사</td>
<td>예</td>
</tr>
<tr>
<td><code>QueryExecutions</code>, 데이터베이스 역사 <a href="#/quartz-4.x/tutorial/job-stores#execution-history-in-the-database">↗ 데이터베이스의 실행 기록</a></td>
<td>No : <code>EXECUTION_LOG</code>은 목록 <code>SELECT</code>에 없습니다.</td>
</tr>
<tr>
<td><code>GET …/history/executions/{entryId}</code></td>
<td><code>log</code>과 같이 예</td>
</tr>
<tr>
<td><code>GET …/history/executions</code></td>
<td>No를 설명합니다. 각 행은 <code>entryId</code>을 나릅니다.</td>
</tr>
<tr>
<td>대시보드</td>
<td>실행의 페이지, 역사의 불 시간 <a href="#/quartz-4.x/packages/dashboard#execution-history">↗ 실행 기록 설명</a></td>
</tr>
<tr>
<td><code>GET …/jobs/fire-instances/{fireInstanceId}/log</code></td>
<td>4.9에서, 지금까지 실행가 실행되는 동안, 노드에 읽으십시오. 실행되는 실행 스레드행의 로그를 참조하십시오 <a href="#/quartz-4.x/packages/http-api#a-running-firing-s-log">↗ 실행된 서류의 로그</a></td>
</tr>
<tr>
<td>Dashboard를 설명하고, 실행 중입니다.</td>
<td>현재 실행 중인 표시 로그에서 4.9에서 <a href="#/quartz-4.x/packages/dashboard#following-a-running-firing-s-log">↗ 실행중인 firing의 로그</a></td>
</tr>
</tbody></table>
<ul>
<li>데이터베이스 역사는 <a href="#/database/schema-changes#version-4-3">4.3/add_execution_log_&lt;db&gt;.sql</a>을 필요로한다; 역사가 유지되는 저장소은 그것을 사용하지 않고 시작을 거부합니다.</li>
<li>메모리에 각 로그를 유지, 그래서 그것의 크기는 <code>MaxEntriesPerScheduler</code> × <code>MaxBytes</code>에 의해 경계.</li>
</ul>
<h2 id="a-job-store-of-your-own">자신의 작업 저장소</h2>
<p><code>IJobStore.UpdateFireInstanceProgress(fireInstanceId, progress)</code>은 아무것도 기록하는 기본 인터페이스 회원이므로 4.2 컴파일 및 그 발포 보고서에 기록 된 저장소는 진행이 없습니다. 실행 옆에 값을 유지하고 <code>FireInstance.Progress</code> 및 <code>ProgressMessage</code>에 돌려줍니다. 완료된 실행 인스턴스는 오류가 없습니다. 아무것도 업데이트하지 않습니다.</p>
<h2 id="a-history-store-of-your-own">자신의 역사 저장소</h2>
<p><code>IExecutionHistoryStore.GetExecution</code>은 기본 인터페이스 멤버입니다. <code>QueryExecutions</code>를 통해 스케줄러의 전체 역사를 읽었고 <code>EntryId</code>에 의해 행을 뽑아 4.2에 기록 된 저장소이 표시됩니다. 키에 의해 읽는 것을 배웁니다. <code>EntryId</code> 및 <code>Log</code>를 저장 한 행에 보관하십시오. 레코더는 둘 다 놓습니다.</p>
`,
  en: `<p>A running job can say how far it has got, and what it logs while it runs can be kept with its history
row. Progress shows on the dashboard's Currently Executing page, on every node of a cluster, and a job
listener in the same process hears it change; the log shows on the execution's own page, reached from
Execution History.</p>
<h2 id="report-progress">Report progress</h2>
<p>Call <code>IJobExecutionContext.ReportProgress(percent, message)</code> as often as is convenient:</p>
<pre data-lang="csharp"><code>public sealed class ExportJob : IJob
{
    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        const int pages = 40;

        for (int page = 1; page &lt;= pages; page++)
        {
            await ExportPage(page, cancellationToken);

            // Returns at once. The scheduler writes at most once a second, and only a change.
            context.ReportProgress(page * 100 / pages, $"page {page} of {pages}");
        }
    }

    private static ValueTask ExportPage(int page, CancellationToken cancellationToken) =&gt; default;
}</code></pre>
<table>
<thead>
<tr>
<th>Rule</th>
<th>Value</th>
</tr>
</thead>
<tbody><tr>
<td><code>percent</code></td>
<td><code>0</code> to <code>100</code>; anything else throws <code>ArgumentOutOfRangeException</code></td>
</tr>
<tr>
<td><code>message</code></td>
<td>Optional; cut to 250 characters (<code>FireInstanceProgress.MaxMessageLength</code>), and on Firebird to <a href="#/quartz-4.x/db/#text-columns-that-count-bytes-oracle-and-firebird">250 bytes</a></td>
</tr>
<tr>
<td>Store writes</td>
<td>At most one per second per firing, only when the value changed</td>
</tr>
<tr>
<td>The last report</td>
<td>Always written while the job runs, however quickly the reports came</td>
</tr>
<tr>
<td>The job's thread</td>
<td>Never waits: the write is queued off the job's flow and enlists in nothing</td>
</tr>
<tr>
<td>A failed write</td>
<td>Logged as event <a href="#/quartz-4.x/log-events"><code>1058</code></a>, and the job carries on</td>
</tr>
<tr>
<td>Lifetime</td>
<td>The firing's: gone when the job completes; a retry starts with none</td>
</tr>
</tbody></table>
<h2 id="read-it">Read it</h2>
<p><code>FireInstance.Progress</code> and <code>FireInstance.ProgressMessage</code>, from <code>QueryFireInstances</code>:</p>
<pre data-lang="csharp"><code>PagedResult&lt;FireInstance&gt; running = await scheduler.QueryFireInstances(new FireInstanceQuery());

foreach (FireInstance firing in running.Items)
{
    // Null until the job reports; cluster-wide with a persistent store.
    Console.WriteLine($"{firing.JobKey}: {firing.Progress}% {firing.ProgressMessage}");
}</code></pre>
<ul>
<li>Both are <code>null</code> until the job reports, and on a firing that is only <code>Acquired</code>.</li>
<li>The persistent store keeps them in <code>QRTZ_FIRED_TRIGGERS.PROGRESS</code> and <code>PROGRESS_MESSAGE</code>, so every
node, and a <a href="#/quartz-4.x/packages/dashboard#store-attached-targets">store-attached dashboard</a>, reads them.
Run <a href="#/database/schema-changes#version-4-3"><code>4.3/add_fire_progress_&lt;db&gt;.sql</code></a> first.</li>
<li>Over HTTP, <code>GET …/jobs/fire-instances</code> carries <code>progress</code> and <code>progressMessage</code>.</li>
<li>The dashboard draws a bar on <a href="#/quartz-4.x/packages/dashboard#currently-executing">Currently Executing</a>.</li>
</ul>
<h2 id="hear-progress-in-a-listener">Hear progress in a listener</h2>
<p>Implement <code>IJobListener.JobProgressChanged</code> to hear progress without polling:</p>
<pre data-lang="csharp"><code>public sealed class ProgressFeed : IJobListener
{
    private readonly ILogger&lt;ProgressFeed&gt; logger;

    public ProgressFeed(ILogger&lt;ProgressFeed&gt; logger)
    {
        this.logger = logger;
    }

    // Off the job's thread, at most once a second per firing, and only on a change.
    public ValueTask JobProgressChanged(IJobExecutionContext context, FireInstanceProgress progress, CancellationToken cancellationToken = default)
    {
        logger.LogInformation("{JobKey} ({FireInstanceId}): {Percent}% {Message}",
            context.JobDetail.Key, context.FireInstanceId, progress.Percent, progress.Message);
        return default;
    }
}</code></pre>
<p>Register it like any job listener. Its matchers choose the jobs it hears:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    // Hears the export jobs only, as its matcher says.
    q.AddJobListener&lt;ProgressFeed&gt;(GroupMatcher&lt;JobKey&gt;.GroupEquals("exports"));
});</code></pre>
<table>
<thead>
<tr>
<th>Rule</th>
<th>Value</th>
</tr>
</thead>
<tbody><tr>
<td>When</td>
<td>With each store write: the first report at once, then at most once a second per firing</td>
</tr>
<tr>
<td>An unchanged report</td>
<td>Not raised</td>
</tr>
<tr>
<td>The last report</td>
<td>Raised when the job returns, if the listeners have not heard it. Not written to the store</td>
</tr>
<tr>
<td>Order</td>
<td>One call per firing at a time, every one before <code>JobWasExecuted</code></td>
</tr>
<tr>
<td>Thread</td>
<td>The thread pool, outside the firing's execution context. Never the job's thread</td>
</tr>
<tr>
<td><code>progress</code></td>
<td>A <code>FireInstanceProgress</code> (<code>Quartz.Extensibility</code>), as the store is handed it: <code>Percent</code>, and <code>Message</code> cut to 250 characters</td>
</tr>
<tr>
<td>A listener that throws</td>
<td>Logged as event <a href="#/quartz-4.x/log-events"><code>1061</code></a>. The job, the store write and the other listeners carry on</td>
</tr>
<tr>
<td>Reach</td>
<td>This process only. Other nodes of a cluster do not hear it: read <code>QueryFireInstances</code>, the HTTP API or the dashboard there</td>
</tr>
<tr>
<td>Default</td>
<td>Does nothing, so a listener written for 4.3 is unchanged</td>
</tr>
</tbody></table>
<h2 id="keep-a-job-s-log-lines">Keep a job's log lines</h2>
<p><code>UseExecutionLogCapture()</code> keeps what each of the scheduler's jobs logs while it runs, and records it on
the execution's history row:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    // First, so what later middleware logs is kept too. The bounds are the defaults.
    q.UseExecutionLogCapture(options =&gt;
    {
        options.MaxLines = 200;
        options.MaxBytes = 16 * 1024;
    });

    q.AddJob&lt;ImportJob&gt;(j =&gt; j.WithIdentity("import", "nightly"));
});</code></pre>
<p>The job logs as it always did:</p>
<pre data-lang="csharp"><code>public sealed class ImportJob : IJob
{
    private readonly ILogger&lt;ImportJob&gt; logger;

    public ImportJob(ILogger&lt;ImportJob&gt; logger)
    {
        this.logger = logger;
    }

    public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        // An ordinary ILogger: the line goes wherever the host sends logs, and onto this firing's
        // history row as well.
        logger.LogInformation("Importing {File}", context.MergedJobDataMap.GetString("file"));
        return default;
    }
}</code></pre>
<table>
<thead>
<tr>
<th>Rule</th>
<th>Value</th>
</tr>
</thead>
<tbody><tr>
<td>What is kept</td>
<td>Lines logged through the container's <code>ILoggerFactory</code> on the firing's flow</td>
</tr>
<tr>
<td>When</td>
<td>From the job's start to the firing's end, its unhandled exception included</td>
</tr>
<tr>
<td>What is not kept</td>
<td>Lines logged outside a firing, or in another firing</td>
</tr>
<tr>
<td>Bounds</td>
<td><code>MaxLines</code> (200) and <code>MaxBytes</code> (16 KB, UTF-8) per execution; the oldest line goes first</td>
</tr>
<tr>
<td>When a line was dropped</td>
<td>The log opens with <code>[n earlier log entries dropped: …]</code></td>
</tr>
<tr>
<td>Line format</td>
<td><code>2026-09-26T12:00:00.123Z info Category: message</code>, UTC, then the exception if any</td>
</tr>
<tr>
<td>Filtering</td>
<td>As any logging provider; its alias is <code>QuartzExecutionLog</code></td>
</tr>
<tr>
<td>Other schedulers</td>
<td>Unaffected: capture is the calling scheduler's choice</td>
</tr>
<tr>
<td>Cost without it</td>
<td>None: no provider is registered, so no log call reaches it</td>
</tr>
<tr>
<td>Invalid bounds</td>
<td><code>MaxLines</code> &lt; 1 or <code>MaxBytes</code> &lt; 256: <code>SchedulerConfigException</code> at build</td>
</tr>
</tbody></table>
<h2 id="read-a-log">Read a log</h2>
<p><code>ExecutionHistoryEntry.Log</code>, from <code>IExecutionHistoryStore.GetExecution(schedulerName, entryId)</code>:</p>
<pre data-lang="csharp"><code>PagedResult&lt;ExecutionHistoryEntry&gt; page = await history.QueryExecutions(
    new ExecutionHistoryQuery { SchedulerName = schedulerName, Take = 10 });

foreach (ExecutionHistoryEntry row in page.Items)
{
    // The listing may leave the log out; the single read always carries it.
    ExecutionHistoryEntry? execution = await history.GetExecution(schedulerName, row.EntryId!);
    Console.WriteLine(execution?.Log ?? "(nothing captured)");
}</code></pre>
<table>
<thead>
<tr>
<th>Where</th>
<th>Carries the log</th>
</tr>
</thead>
<tbody><tr>
<td><code>GetExecution</code></td>
<td>Always</td>
</tr>
<tr>
<td><code>QueryExecutions</code>, in-memory history</td>
<td>Yes</td>
</tr>
<tr>
<td><code>QueryExecutions</code>, <a href="#/quartz-4.x/tutorial/job-stores#execution-history-in-the-database">database history</a></td>
<td>No: <code>EXECUTION_LOG</code> is not in the listing's <code>SELECT</code></td>
</tr>
<tr>
<td><code>GET …/history/executions/{entryId}</code></td>
<td>Yes, as <code>log</code></td>
</tr>
<tr>
<td><code>GET …/history/executions</code></td>
<td>No; each row carries <code>entryId</code></td>
</tr>
<tr>
<td>Dashboard</td>
<td><a href="#/quartz-4.x/packages/dashboard#execution-history">The execution's page</a>, from a History row's fire time</td>
</tr>
<tr>
<td><code>GET …/jobs/fire-instances/{fireInstanceId}/log</code></td>
<td>From 4.9, the lines so far while the firing runs, read on the node running it; see <a href="#/quartz-4.x/packages/http-api#a-running-firing-s-log">A running firing's log</a></td>
</tr>
<tr>
<td>Dashboard, while it runs</td>
<td>From 4.9, Currently Executing's <a href="#/quartz-4.x/packages/dashboard#following-a-running-firing-s-log"><em>Show log</em></a></td>
</tr>
</tbody></table>
<ul>
<li>The database history needs <a href="#/database/schema-changes#version-4-3"><code>4.3/add_execution_log_&lt;db&gt;.sql</code></a>;
a store that keeps its history there refuses to start without it.</li>
<li>The in-memory history keeps each log in memory, so its size is bounded by
<code>MaxEntriesPerScheduler</code> × <code>MaxBytes</code>.</li>
</ul>
<h2 id="a-job-store-of-your-own">A job store of your own</h2>
<p><code>IJobStore.UpdateFireInstanceProgress(fireInstanceId, progress)</code> is a default interface member that
records nothing, so a store written for 4.2 compiles and its firings report no progress. Implement it
to keep the value beside the firing, and return it on <code>FireInstance.Progress</code> and <code>ProgressMessage</code>.
A fire instance that has completed is not an error: update nothing.</p>
<h2 id="a-history-store-of-your-own">A history store of your own</h2>
<p><code>IExecutionHistoryStore.GetExecution</code> is a default interface member. It reads the scheduler's whole
history through <code>QueryExecutions</code> and picks the row out by <code>EntryId</code>, so a store written for 4.2
answers it. Override it with a read by key. Keep <code>EntryId</code> and <code>Log</code> on the rows you store; the
recorder sets both.</p>
`
})
