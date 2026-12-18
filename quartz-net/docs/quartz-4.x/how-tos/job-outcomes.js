// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/how-tos/job-outcomes", {
  ko: `<p>작업은 달성 된 실행을 말할 수 있습니다 : 결과, 1 라인 요약, 메트릭 이름, 그리고 10 종자, 파일 또는 계정을 통해 작동, 각 달성 된 것을 실행합니다. 실행 기록은 그들에 기록하고, 행을 능가하는 일 당 상태를 유지합니다.</p>
<h2 id="report-a-result">결과 보고</h2>
<p><code>IJobExecutionContext.Result</code>을 <code>JobRunReport</code>로 설정하십시오.</p>
<pre data-lang="csharp"><code>public sealed class ReleaseStaleReservationsJob : IJob
{
    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        int scanned = await CountReservations(cancellationToken);
        int released = await ReleaseStale(cancellationToken);

        // A run that found nothing to do is a success, recorded as Skipped.
        context.Result = released == 0
            ? JobRunReport.Skipped("no stale reservations").With("scanned", scanned)
            : JobRunReport.Succeeded($"released {released}").With("scanned", scanned).With("released", released);
    }

    private static ValueTask&lt;int&gt; CountReservations(CancellationToken cancellationToken) =&gt; new(1200);

    private static ValueTask&lt;int&gt; ReleaseStale(CancellationToken cancellationToken) =&gt; new(0);
}</code></pre>
<table>
<thead>
<tr>
<th><code>JobRunResult</code></th>
<th>의미</th>
<th>성공 사례</th>
</tr>
</thead>
<tbody><tr>
<td><code>Succeeded</code> (0)</td>
<td>작업이 그 일</td>
<td>예</td>
</tr>
<tr>
<td><code>Failed</code> (1)</td>
<td>작업의 threw를 설명하거나 실패를보고.</td>
<td>No</td>
</tr>
<tr>
<td><code>Cancelled</code> (2)</td>
<td>의 훈제 및 작업이 중단되었습니다</td>
<td>No</td>
</tr>
<tr>
<td><code>Skipped</code> (3)</td>
<td>일을 발견 아무것도 할 수 없습니다.</td>
<td>예</td>
</tr>
</tbody></table>
<p>역사는 정수를 저장합니다. 새로운 회원은 부과됩니다. 아무도 재수가 없습니다.</p>
<h2 id="report-items">보고서 항목</h2>
<p>10개, 파일 또는 계정이 <code>JobRunItem</code> (4.10)로 각 것을 보고하는 실행:</p>
<pre data-lang="csharp"><code>[DisallowConcurrentExecution]
public sealed class SendInvoicesJob(ITenantDirectory tenants, IInvoiceSender invoices) : IJob
{
    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        ConcurrentBag&lt;JobRunItem&gt; items = [];

        try
        {
            await Parallel.ForEachAsync(
                await tenants.List(cancellationToken),
                new ParallelOptions { MaxDegreeOfParallelism = 4, CancellationToken = cancellationToken },
                async (tenant, token) =&gt;
                {
                    try
                    {
                        int sent = await invoices.Send(tenant, token);
                        items.Add(sent == 0 ? JobRunItem.Skipped(tenant, "no invoices due") : JobRunItem.Succeeded(tenant, $"{sent} sent"));
                    }
                    catch (Exception e) when (e is not OperationCanceledException)
                    {
                        // One tenant's failure is that tenant's item, not the run's exception.
                        items.Add(JobRunItem.Failed(tenant, e.Message));
                    }
                });
        }
        finally
        {
            // Failed when any tenant failed, otherwise Succeeded, otherwise Skipped. Set even when the run is
            // cancelled, which the history records as Cancelled with the tenants it finished.
            context.Result = JobRunReport.FromItems(items, "nightly invoices");
        }
    }
}

public interface ITenantDirectory
{
    ValueTask&lt;IReadOnlyList&lt;string&gt;&gt; List(CancellationToken cancellationToken);
}

public interface IInvoiceSender
{
    ValueTask&lt;int&gt; Send(string tenant, CancellationToken cancellationToken);
}</code></pre>
<p><code>FromItems</code>은 실행 결과를 결정합니다. <code>Failed</code>는 어떤 아이템이 실패했을 때, 그렇지 않으면 <code>Succeeded</code>가 성공했을 때, 그렇지 않은 <code>Skipped</code>가 발생했습니다. 실패한 아이템을 성공으로 유지하려면 성공에 대한 항목을보고하십시오.</p>
<pre data-lang="csharp"><code>// Recorded and shown all the same, and the job's status and health stay green.
context.Result = JobRunReport.Succeeded("nightly invoices") with { Items = items };</code></pre>
<p>두 가지 선택, 실행 20 10 종의 1 실패:</p>
<table>
<thead>
<tr>
<th></th>
<th><code>FromItems</code>: <code>Failed</code></th>
<th><code>Succeeded() with { Items = … }</code></th>
</tr>
</thead>
<tbody><tr>
<td>역사 행 <code>Result</code></td>
<td><code>Failed</code></td>
<td><code>Succeeded</code></td>
</tr>
<tr>
<td><code>ItemCount</code>, <code>FailedItemCount</code>, <code>Items</code></td>
<td>20, 1, 실패 첫 번째 설명입니다.</td>
<td>동일합니다.</td>
</tr>
<tr>
<td>요약</td>
<td><code>1 of 20 items failed: acme.</code>, 그 다음의 작업</td>
<td>동일합니다.</td>
</tr>
<tr>
<td><code>context.Outcome</code>, 연속 <a href="#/quartz-4.x/how-tos/job-continuations">↗ 후속 작업</a></td>
<td><code>Failed</code>, <code>OnFailure</code></td>
<td><code>Succeeded</code>, <code>OnSuccess</code></td>
</tr>
<tr>
<td><code>jobException</code>에 <code>JobWasExecuted</code></td>
<td><code>JobReportedFailureException</code> 메시지가 요약되어있는 <code>Report</code>는 항목이 있습니다.</td>
<td><code>null</code></td>
</tr>
<tr>
<td>스팬 상태</td>
<td><code>Error</code>, 그것의 설명으로 요약</td>
<td>성공에 관해서는</td>
</tr>
<tr>
<td>작업 상태, 건강 <a href="#/quartz-4.x/how-tos/job-outcomes#read-a-job-s-status">↗ 작업의 상태를 읽습니다</a> <a href="#/quartz-4.x/how-tos/job-outcomes#jobs-that-need-attention">↗ 관심을 필요로하는 작업</a></td>
<td><code>ConsecutiveFailures</code> +1을 설명합니다. 요약과 더불어, Failing.</td>
<td>건강한 설명; <code>LastSummary</code>은 요약입니다.</td>
</tr>
<tr>
<td><code>RequireSuccessWithin</code></td>
<td>10 년 동안 실패를 유지하면서 만나지 않습니다.</td>
<td>Met</td>
</tr>
<tr>
<td>History result filter와 chart</td>
<td>실패</td>
<td><em>Succeeded</em></td>
</tr>
<tr>
<td>실패한 항목 필터와 함께 역사</td>
<td>목록</td>
<td>목록</td>
</tr>
</tbody></table>
<ul>
<li><code>FromItems</code>은 모든 항목이 실패하면서 작업이주의를 기울입니다. 항목과 성공은 상태와 건강 녹색을 유지하고, 역사의 실패를 남깁니다.</li>
<li><code>WithItem(key, result, message)</code>은 복사본에 한 항목을 추가하고, 그 키 아래 1을 이미 대체합니다. 각 호출은 목록 복사 : 많은 항목, 또는 병렬 루프, 목록 및 사용 <code>FromItems</code> 또는 <code>with { Items = … }</code>. 이 보고서는 목록의 사본을 유지한다.</li>
<li>가장 키가 큰 이름 : <code>5 of 9 items failed: a, b, c and 2 more.</code> 그것은 먼저 온다, 그래서 작업의 긴 요약은 1,000 문자 단축으로 잘라하는 것입니다.</li>
<li>보고된 실패는 재조합되지 않습니다. 품목 당 캐치, 그리고 결코 <code>OperationCanceledException</code>를 붙잡지 마십시오.</li>
<li>자신의 보고서 클래스는 <code>IJobRunReport.Items</code> (4.11)를 구현하여 항목을 나타냅니다. 그렇지 않으면 아무도 기록합니다. 이 목록은 한 번의 작업을 반환, 같은 잘라와 함께: <code>null</code> 항목은 왼쪽, 그리고 그것이 읽기 동안 던지기 목록, 한 작업은 여전히 충전 할 수, 비용은 그것의 항목과 아무것도 다른.</li>
<li>팬 아웃 모델이 봉사를 위해, 각 10 종족에 한 일을 참조하십시오. <a href="#/quartz-4.x/multi-tenancy#one-job-over-every-tenant">↗ 각 10 종족에 대해 하나의 일</a></li>
</ul>
<h2 id="which-result-is-recorded">결과가 기록되는 것</h2>
<p>승리를 보유하는 첫 번째 규칙 :</p>
<ol>
<li>실행된 피링은 <code>Cancelled</code>로 취소되었습니다.</li>
<li>작업 threw: <code>Failed</code>.</li>
<li><code>context.Result</code>은 <code>IJobRunReport</code>입니다. <code>Result</code>.</li>
<li>그렇지 않으면: <code>Succeeded</code>.</li>
</ol>
<ul>
<li>요약, 미터 및 항목은 모두 규칙이 승리하는 기록됩니다. 아이템이 실패하면 기록 된 요약은 키가 큰 <code>1 of 20 items failed: acme.</code>, 결과가 없습니다. 종료에서 실행된 뒤는 한 예외입니다: 그것의 요약은 <code>Handed back for recovery: …</code>로 시작, 그 후에 키가 큰. 그 문장은 63 문자이므로 키가 큰 것은 여전히 1,000으로 잘라냅니다. <a href="#/quartz-4.x/how-tos/retrying-failed-jobs#a-job-a-shutdown-stops">↗ 종료 중지를 수행하는 작업 설명</a></li>
<li>다른 <code>context.Result</code>은 무시됩니다. <code>NativeJob</code>는 출구 코드를 유지한다.</li>
<li><code>ExecutionHistoryEntry.Succeeded</code>은 <code>true</code> <code>Succeeded</code> 및 <code>Skipped</code>입니다.</li>
<li><code>quartz.job.execution.duration</code>의 심화와 <code>Quartz.Job.Execute</code> 스팬은 <code>quartz.job.result</code>, 또는 역사없이 동일한 결과를 나타낸다. 미터와 <a href="#/quartz-4.x/packages/opentelemetry-integration#failed-spans">실패 스팬</a>을 참조하십시오. <a href="#/quartz-4.x/packages/opentelemetry-integration#metrics">↗ 미터법</a></li>
</ul>
<h2 id="report-or-throw">보고서 또는 던지기</h2>
<p>둘 다 실행의 듣는 모든 것에 실패합니다. 던지는 스케줄러 재시를 만듭니다.</p>
<table>
<thead>
<tr>
<th></th>
<th>Throw</th>
<th><code>JobRunReport.Failed(…)</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>Failed</code>으로 기록됩니다.</td>
<td>예</td>
<td>예</td>
</tr>
<tr>
<td><code>context.Outcome</code>, 대기 <code>FiringResult.Outcome</code></td>
<td><code>Failed</code></td>
<td><code>Failed</code></td>
</tr>
<tr>
<td><code>OnFailure</code> <a href="#/quartz-4.x/how-tos/job-continuations">continuations</a> 및 <code>JobChainingJobListener</code> 링크를 실행합니다.</td>
<td>예</td>
<td>예</td>
</tr>
<tr>
<td><code>jobException</code>에 <code>IJobListener.JobWasExecuted</code></td>
<td>무엇을 던졌다는 것</td>
<td><code>JobExecutionException</code>은 <code>JobReportedFailureException</code>의 메시지로 요약되어 있습니다.</td>
</tr>
<tr>
<td>스팬 상태, <code>error.type</code>의 스팬과 <code>quartz.job.execution.duration</code></td>
<td><code>Error</code>, 예외 유형</td>
<td><code>Error</code>, <code>Quartz.JobReportedFailureException</code></td>
</tr>
<tr>
<td><code>exception</code> 스팬 이벤트</td>
<td><a href="#/quartz-4.x/packages/opentelemetry-integration#exceptions-as-span-events">기본적으로</a></td>
<td>결코 설명하지 않았다 : 아무것도 던졌다.</td>
</tr>
<tr>
<td>재발행 정책에 따라 재발행 (무선의, 작업 유형의 또는 기본) <a href="#/quartz-4.x/how-tos/retrying-failed-jobs">↗ 실패한 작업 재시도</a></td>
<td>예</td>
<td>No</td>
</tr>
<tr>
<td><code>RefireImmediately</code>, <code>UnscheduleFiringTrigger</code>, <code>UnscheduleAllTriggers</code></td>
<td>예</td>
<td>No</td>
</tr>
<tr>
<td><code>TriggerRetriesExhausted</code>을 제기합니다.</td>
<td>예</td>
<td>No</td>
</tr>
<tr>
<td><code>ExceptionMessage</code>, <code>ExceptionType</code>를 역사의 행에</td>
<td>설정</td>
<td><code>null</code> : 요약은 말한다.</td>
</tr>
</tbody></table>
<ul>
<li>리스너는 <code>jobException.InnerException is JobReportedFailureException</code>과 <code>null</code> <code>jobException.StackTrace</code>와 함께 두 개의 apart를 말한다. <code>Report</code>는 작업 설정이 무엇인지. <code>FromReport</code> 빌드가 첫 번째 테스트를 통과하는 일을 던지고 있지만, 그 예외는 스택 추적을 가지고 있으며, 재향 군인입니다.</li>
<li><code>JobExecutionException.FromReport(report, jobDetail)</code> (4.11)는 리스너가 흘러나 리스너 또는 재량 정책의 시험을 위해 제작되었습니다. 스케줄러는 동일한 방법으로 구축합니다. 그것을 던지는 일 : 그것은 재발하고, 역사의 행과 예외를 경간합니다.</li>
<li>요약이 없는 보고서는 "작업이 실패를보고 요약을 받지 못했습니다."</li>
<li><code>Cancelled</code>은 <code>ExecutionOutcome.Cancelled</code>라고 말하며 <code>OnCancellation</code> 연속성을 실행하며, 역사 기록으로 기록합니다. 그것은 손을 듣는 것은 예외가 아닙니다.</li>
<li>4.10 이전에 <code>Failed</code>이 기록되었습니다. 이전 가이드를 참조하십시오. <a href="#/quartz-4.x/migration-guide#upgrading-from-4-9-to-4-10">↗ 4.9에서 4.10로 업그레이드</a></li>
</ul>
<h2 id="limits">제한</h2>
<table>
<thead>
<tr>
<th>무엇</th>
<th>제한</th>
<th>더 보기</th>
</tr>
</thead>
<tbody><tr>
<td><code>Summary</code></td>
<td>1,000 문자, <code>JobRunReport.MaxSummaryLength</code></td>
<td>잘라, surrogate 쌍 안에 결코</td>
</tr>
<tr>
<td><code>Metrics</code>을 JSON으로</td>
<td>4,000 문자, <code>JobRunReport.MaxMetricsLength</code></td>
<td>로그 이벤트 <a href="#/quartz-4.x/log-events">1059</a>과 함께 전체를 드롭 핑합니다.</td>
</tr>
<tr>
<td>메트릭 값</td>
<td>텍스트가 던지지 않아</td>
<td>미터는 전체적으로, 로그 이벤트 <a href="#/quartz-4.x/log-events">1060</a>, 메트릭을 naming. 실행은 여전히 기록</td>
</tr>
<tr>
<td><code>Items</code>을 JSON으로</td>
<td>16 KB, <code>JobRunReport.MaxItemsLength</code></td>
<td>실패한 품목은, 그 후에 취소하고, 건너뛰고 성공했습니다, 일의 순서에서 각각; 나머지는 떨어져 떠났습니다. <code>ItemCount</code>와 <code>FailedItemCount</code>는 아직도 각 품목을 조사합니다</td>
</tr>
<tr>
<td>아이템의 <code>Key</code></td>
<td>200 자, <code>JobRunReport.MaxItemKeyLength</code></td>
<td>잘라, surrogate 쌍 안에 결코</td>
</tr>
<tr>
<td>아이템의 <code>Message</code></td>
<td>500 자, <code>JobRunReport.MaxItemMessageLength</code></td>
<td>잘라, surrogate 쌍 안에 결코</td>
</tr>
</tbody></table>
<p>미터는 반사 없이 값 유형에 의해, 기록됩니다:</p>
<table>
<thead>
<tr>
<th>값</th>
<th>JSON</th>
</tr>
</thead>
<tbody><tr>
<td><code>string</code>, <code>bool</code>, <code>null</code></td>
<td>As is</td>
</tr>
<tr>
<td>Integers, <code>decimal</code>, finite <code>double</code> 및 <code>float</code></td>
<td>숫자</td>
</tr>
<tr>
<td><code>NaN</code>, <code>±Infinity</code></td>
<td>문자열을 설명합니다: <code>"NaN"</code>, <code>"Infinity"</code>, <code>"-Infinity"</code>.</td>
</tr>
<tr>
<td><code>DateTimeOffset</code>, <code>DateTime</code></td>
<td>Round-trip 문자열, <code>"O"</code></td>
</tr>
<tr>
<td><code>TimeSpan</code></td>
<td>Constant string, <code>"c"</code></td>
</tr>
<tr>
<td><code>Guid</code></td>
<td>문자열</td>
</tr>
<tr>
<td>Enum</td>
<td>그 이름</td>
</tr>
<tr>
<td>다른 것</td>
<td>invariant-culture 텍스트</td>
</tr>
</tbody></table>
<ul>
<li>ASCII 외의 모든 문자는 탈출되어 4,000 문자는 4,000 바이트이며 16 KB의 항목은 16 KB입니다.</li>
<li>in-memory 역사는 각 행의 항목을 유지, 16 KB까지 행: 많은보고 작업에 대한 <code>MaxEntriesPerScheduler</code> 크기.</li>
<li><code>With(name, value)</code>은 복사를 반환합니다. 이미 이름이 새로운 값을 가지고 있습니다.</li>
</ul>
<h2 id="what-else-the-history-records">다른 역사 기록들</h2>
<table>
<thead>
<tr>
<th>어디</th>
<th>무엇</th>
</tr>
</thead>
<tbody><tr>
<td><code>ExecutionHistoryEntry.Result</code></td>
<td>결과. <code>null</code>은 4.4 이전에 작성된 행에</td>
</tr>
<tr>
<td><code>ExecutionHistoryEntry.EffectiveResult</code></td>
<td><code>Result</code>, 또는 <code>Succeeded</code>/<code>Failed</code>는 <code>Succeeded</code>에서 이전 행에 있습니다. 필터, 층 및 상태는 그것을 사용합니다</td>
</tr>
<tr>
<td><code>Summary</code>, <code>MetricsJson</code></td>
<td>무슨 일이 보고되었는지</td>
</tr>
<tr>
<td><code>ExceptionMessage</code></td>
<td>작업이 threw, 스케줄러의 래퍼가 아닌 메시지. <code>null</code> 만약 그것이 던지지 않았다면</td>
</tr>
<tr>
<td><code>Manual</code></td>
<td><code>true</code>을 실행하는 <code>IScheduler.TriggerJob</code></td>
</tr>
<tr>
<td><code>FireInstanceId</code></td>
<td>의 id, 그것의 경간과 로그 범위에. 재시작에 걸쳐 고유하지</td>
</tr>
<tr>
<td><code>Input</code>, <code>InputTooLarge</code></td>
<td>런의 입력, 기록이 입력될 때 <a href="#/quartz-4.x/how-tos/job-outcomes#record-a-run-s-input">↗ 실행의 입력을 기록합니다</a></td>
</tr>
<tr>
<td><code>Items</code>, <code>ItemCount</code>, <code>FailedItemCount</code></td>
<td>4.10에서, 실행 항목, 실패 첫째, 그리고 얼마나 많은이 실패하고 얼마나 많은 실패. <code>null</code>는 항목없이 실행. 목록은 <code>Items</code> 아웃을 떠날 수 있습니다; <code>GetExecution</code> 그들을 운반 <a href="#/quartz-4.x/how-tos/job-outcomes#report-items">↗ 보고서 항목</a></td>
</tr>
<tr>
<td>misfire 피드</td>
<td><code>MisfireReason.Vetoed</code>과 함께 vetoed 실행, <code>CountMisfires</code>는 그것을 계산하지 않습니다</td>
</tr>
</tbody></table>
<p><code>TriggerJob</code>는 트리거 <code>JobDataMap</code>에서 <code>SchedulerConstants.ManualTrigger</code> (<code>QRTZ_MANUAL_TRIGGER = "true"</code>)로 트리거를 나타냅니다. 모든 저장소에서 키 persists와 <code>MergedJobDataMap</code>에서 보여줍니다.</p>
<h2 id="keep-history-by-result">결과에 의해 역사를 유지</h2>
<pre data-lang="csharp"><code>builder.Services.AddQuartzExecutionHistory(options =&gt;
{
    options.Retention = TimeSpan.FromDays(1);
    options.RetentionByResult[JobRunResult.Failed] = TimeSpan.FromDays(30);
    options.RetentionByResult[JobRunResult.Skipped] = TimeSpan.FromHours(1);
    options.MisfireRetention = TimeSpan.FromDays(7);

    // A job that runs every second keeps its latest 100 runs, and every failure.
    options.MaxEntriesPerJob = 100;
    options.MaxEntriesPerScheduler = 20_000;
});</code></pre>
<table>
<thead>
<tr>
<th><code>ExecutionHistoryOptions</code></th>
<th>기본값</th>
<th>무엇</th>
</tr>
</thead>
<tbody><tr>
<td><code>Retention</code></td>
<td>24 시간</td>
<td>tier없이 모든 결과의 나이</td>
</tr>
<tr>
<td><code>RetentionByResult</code></td>
<td>Empty</td>
<td><code>EffectiveResult</code>에 일치 <code>JobRunResult</code>의 나이</td>
</tr>
<tr>
<td><code>MisfireRetention</code></td>
<td><code>null</code>: <code>Retention</code></td>
<td>불 피드의 시대</td>
</tr>
<tr>
<td><code>MaxEntriesPerJob</code></td>
<td><code>0</code> : 캡이 없습니다.</td>
<td>행은 일 당 유지, 초기 실행을 내리고. <code>Failed</code> 행은 면제</td>
</tr>
<tr>
<td><code>MaxEntriesPerScheduler</code></td>
<td>2000</td>
<td>backstop, 피드 당, 가장 오래된 결과가 무엇인지. <code>0</code> 레코드 아무것도</td>
</tr>
</tbody></table>
<ul>
<li>모든 연령은 긍정적이어야하며 <code>MaxEntriesPerJob</code>은 부정적인 것이거나 호스트가 시작되면 실패합니다.</li>
<li><code>TimeSpan.MaxValue</code>은 <code>MaxEntriesPerScheduler</code> 내의 좋은 결과를 유지합니다.</li>
<li>둘 다 역사는 모두 5를 적용합니다. 데이터베이스 역사는 청소에 의해 적용합니다; 그것의 읽음은 가장 긴 나이만만 적용합니다. <a href="#/quartz-4.x/tutorial/job-stores#execution-history-in-the-database">↗ 데이터베이스의 실행 기록</a></li>
</ul>
<h2 id="record-a-run-s-input">실행의 입력을 기록합니다</h2>
<p>4.4에서, 역사는 각 뛰기 입력을 지킬 수 있습니다, 그래서 실패는 그것으로 다시 달릴 수 있습니다:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartzExecutionHistory(options =&gt;
{
    // Off by default: an input can hold secrets, and the history keeps it as plain text.
    options.RecordInput = true;
    options.MaxInputBytes = 64 * 1024;
});</code></pre>
<table>
<thead>
<tr>
<th><code>ExecutionHistoryOptions</code></th>
<th>기본값</th>
<th>무엇</th>
</tr>
</thead>
<tbody><tr>
<td><code>RecordInput</code></td>
<td><code>false</code></td>
<td>실행의 입력을 유지: <code>SchedulerConstants.JobInput</code>의 문자열.</td>
</tr>
<tr>
<td><code>MaxInputBytes</code></td>
<td>16 KB</td>
<td>가장 UTF-8 바이트가 유지되었습니다. 그 위에 아무것도 유지되지 않고 <code>InputTooLarge</code>은 <code>true</code>입니다.</td>
</tr>
</tbody></table>
<ul>
<li>입력은 <code>ScheduleJob&lt;TJob, TInput&gt;</code> 및 <code>UsingInput</code> 저장소입니다. 작업 데이터 맵의 나머지는 유지되지 않습니다.</li>
<li>트리거의 입력은 작업의 승리를, 그것은 실행을 위해 한.</li>
<li>이 역사는 일반 텍스트로 유지. 그것은 결코 로그되지 않습니다.</li>
<li><code>GetExecution</code>은 <code>Input</code>를 운반합니다. 목록이 나올 수 있습니다. 데이터베이스 역사와 HTTP API는 할 수 있습니다.</li>
<li>데이터베이스 역사는 4.4 마이그레이션 <code>JOB_INPUT</code> 및 <code>JOB_INPUT_TOO_LARGE</code>가 필요합니다. <a href="#/database/schema-changes#the-input-columns">입력 열</a>을 참조하십시오.</li>
</ul>
<p>입력으로 실패를 다시 실행, 대쉬보드의 실행 다시는:</p>
<pre data-lang="csharp"><code>ExecutionHistoryEntry? failed = await history.GetExecution(scheduler.SchedulerName, entryId);
if (failed is null)
{
    return;
}

// The input is the string the scheduler stored, so it goes back as it is. No input: the job's own data.
JobDataMap? data = failed.Input is { } input ? new JobDataMap { [SchedulerConstants.JobInput] = input } : null;
await scheduler.TriggerJob(new JobKey(failed.JobName, failed.JobGroup), data);</code></pre>
<p>작업은 여전히 저장되어야한다. <code>StoreDurably()</code>없이 작업은 마지막 트리거로 삭제되므로, 다시 한번 <code>JobPersistenceException</code>를 던지는 것을 실행하십시오. 트리거에 의해 참조 된 작업은 존재하지 않습니다. <code>StoreDurably()</code>로 다시 실행할 것으로 예상되는 작업을 저장하십시오. <code>ScheduleJob&lt;TJob, TInput&gt;</code>는 이미 작업이 크게 저장됩니다.</p>
<h2 id="reach-the-history">역사에 도달합니다</h2>
<p><code>scheduler.GetExecutionHistoryStore()</code>는 스케줄러의 레코더 쓰기 (4.11)를 저장합니다. 이 페이지에 대한 읽음은 그것을 통해 이동:</p>
<pre data-lang="csharp"><code>// The store the scheduler's recorder writes, or null when the scheduler keeps no history.
IExecutionHistoryStore? history = await scheduler.GetExecutionHistoryStore(cancellationToken);
if (history is null)
{
    return;
}

// The store can hold other schedulers' rows, so every read names this one.
PagedResult&lt;ExecutionHistoryEntry&gt; latest = await history.QueryExecutions(
    new ExecutionHistoryQuery { SchedulerName = scheduler.SchedulerName, Take = 20 },
    cancellationToken);</code></pre>
<table>
<thead>
<tr>
<th>스케줄러</th>
<th>이름 *</th>
</tr>
</thead>
<tbody><tr>
<td><code>AddQuartzExecutionHistory()</code>과 설명합니다. <code>QuartzSchedulerBuilder</code>, <code>q.Services.AddQuartzExecutionHistory()</code> 아래.</td>
<td>in-memory 역사, 스케줄러의 컨테이너가 해결</td>
</tr>
<tr>
<td><code>UsePersistentStore(store =&gt; store.UseExecutionHistory())</code>과</td>
<td>데이터베이스 역사: 모든 노드의 행. <code>UseClusterObserver()</code>뿐만 아니라, 그 중 하나는 읽기 <a href="#/quartz-4.x/tutorial/job-stores#execution-history-in-the-database">↗ 데이터베이스의 실행 기록</a> <a href="#/quartz-4.x/tutorial/job-stores#a-process-that-only-reads">↗ 읽기만 하는 과정 설명</a></td>
</tr>
<tr>
<td>HTTP에 도달하거나 대쉬보드 에이전트를 통해</td>
<td>주인의 역사의 독자. 그 작가는 <code>NotSupportedException</code>을 던졌습니다.</td>
</tr>
<tr>
<td>대시보드의 클러스터 대상</td>
<td>회원이 선호합니다. 재발행을 통해 개최되는 대상은 기존 회원의</td>
</tr>
<tr>
<td>창을 저장하는 대쉬보드 첨부</td>
<td>이 역사는 대쉬보드가 <code>UseExecutionHistory()</code>과 함께 붙어있을 때만 읽습니다. 그렇지 않으면 <code>null</code> <a href="#/quartz-4.x/tutorial/job-stores#a-process-that-only-reads">↗ 읽기만 하는 과정 설명</a></td>
</tr>
<tr>
<td>기록기, <code>MaxEntriesPerScheduler = 0</code> 또는 <code>IScheduler</code>를 자신의</td>
<td><code>null</code></td>
</tr>
</tbody></table>
<ul>
<li><code>GetJobHealth</code>, <code>TriggerJobAndWait</code>, 대쉬보드 및 HTTP API 읽기: 한 역사, 누구든지 요구.</li>
<li>Name <code>scheduler.SchedulerName</code> 은 모든 쿼리에 있습니다. in-memory 역사는 한 저장소에 컨테이너의 모든 스케줄러를 유지하고 데이터베이스의 모든 스케줄러가 기록합니다.</li>
<li>그것을 썼지 마십시오. 행이 추가되면 스케줄러가 만들어졌고, 작업의 상태, <code>GetJobHealth</code> 및 상태 검사가 읽습니다.<ul>
<li>클러스터 관찰자 또는 대쉬보드 창의 데이터베이스 역사는 <code>NotSupportedException</code>과 쓰기를 거부합니다. 그것은 단지 읽습니다. <a href="#/quartz-4.x/tutorial/job-stores#a-process-that-only-reads">↗ 읽기만 하는 과정 설명</a></li>
<li>다른 과정에서 시작하거나, 데이터베이스 역사에 쓰기는 공유 테이블의이 프로세스의 청소를 시작, 기본적으로 <code>ExecutionHistoryOptions</code>, 24 시간, 노드를 삭제 할 수 있습니다. <a href="#/quartz-4.x/operations#who-sweeps-the-execution-history">↗ 누가 실행 역사를 청소하는 것</a></li>
</ul>
</li>
<li>그것을 분해하지 마십시오 : 레코더는 컨테이너가 처분 될 때까지 작성합니다.</li>
<li>주사 <code>IScheduler</code>은 일정한 것을 가지고 있지 않으면 첫 번째를 구축합니다.</li>
</ul>
<h2 id="read-a-job-s-status">작업의 상태를 읽습니다</h2>
<pre data-lang="csharp"><code>JobRunStatus? status = await history.GetJobRunStatus(schedulerName, new JobKey("release-stale", "billing"));
if (status is { ConsecutiveFailures: &gt; 0 })
{
    Console.WriteLine($"failing {status.ConsecutiveFailures}x since {status.LastSucceededAtUtc}: {status.LastFailureMessage}");
}

PagedResult&lt;JobRunStatus&gt; failing = await history.QueryJobRunStatuses(
    new JobRunStatusQuery { SchedulerName = schedulerName, Failing = true });</code></pre>
<table>
<thead>
<tr>
<th><code>JobRunStatus</code></th>
<th>무엇</th>
</tr>
</thead>
<tbody><tr>
<td><code>LastFiredAtUtc</code>, <code>LastResult</code>, <code>LastDuration</code>, <code>LastSummary</code>, <code>LastEntryId</code>, <code>LastSchedulerInstanceId</code></td>
<td>런 그 fired 최신</td>
</tr>
<tr>
<td><code>LastSucceededAtUtc</code></td>
<td>최신 <code>Succeeded</code> 또는 <code>Skipped</code> 실행</td>
</tr>
<tr>
<td><code>LastFailedAtUtc</code>, <code>LastFailureMessage</code></td>
<td>최신 <code>Failed</code> 실행, 재향 또는 아닙니다: <code>ExceptionMessage</code>, 다른 것의 요약</td>
</tr>
<tr>
<td><code>ConsecutiveFailures</code></td>
<td>좋은 실패 한 행에 Occurrences. 성공은 그것을 재설정; <code>Cancelled</code> 및 재향 실패는 그것을 떠나</td>
</tr>
<tr>
<td><code>RunCount</code>, <code>FailureCount</code></td>
<td>모든 실행; 좋은 실패 발생</td>
</tr>
<tr>
<td><code>FirstFiredAtUtc</code></td>
<td>이어즈트가 기록되었습니다.</td>
</tr>
</tbody></table>
<ul>
<li>상태는 기록된대로 각 행에서 접혀져 있습니다, 그래서 그것은 트리밍을 능가합니다.</li>
<li>나중에 실행가 계산 된 후 완료되는 실행. <code>Last*</code> 실행 필드 또는 <code>ConsecutiveFailures</code>를 변경하지 않습니다.</li>
<li><code>JobRunStatusQuery</code> 페이지에 의해 작업 그룹, 그 이름을. <code>Failing = true</code> 목록 <code>ConsecutiveFailures &gt; 0</code>; <code>Jobs</code>는 작업을 이름을.</li>
</ul>
<table>
<thead>
<tr>
<th>저장소</th>
<th>Statuses</th>
</tr>
</thead>
<tbody><tr>
<td>In-memory 역사</td>
<td>대부분의 <code>MaxEntriesPerScheduler</code> 스케줄러. 가장 긴 전이 처음 간다는 작업</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/tutorial/job-stores#execution-history-in-the-database">데이터베이스의 역사</a></td>
<td>일 당 하나, <code>QRTZ_JOB_STATUS</code>에서, 각 행에 투입. 일단 그것의 일을 갔다 삭제하고 마지막 실행은 가장 긴 나이 보다는 오래 오래된</td>
</tr>
<tr>
<td>한 <a href="#/quartz-4.x/packages/http-client">AddQuartzHttpClient</a> 등록</td>
<td>호스트의 경우 4.4 이상이고 그 저장은 유지한다. 그렇지 않으면 <code>NotSupportedException</code></td>
</tr>
<tr>
<td><code>IDashboardHistoryStore</code>을 자신의</td>
<td><code>NotSupportedException</code></td>
</tr>
</tbody></table>
<blockquote class="warn">
<p>한 번에 한 번에 한 작업이 실행됩니다 데이터베이스 역사는 각 실행의 행과 작업의 상태를 한 거래에 기록합니다. 같은 순간에 완료 한 일의 실행은 그 작업의 상태 행에 회전, 각 그 커밋을 통해 유지, 그것의 트리거 완료하기 전에. 한 일, 500 원 오프 실행 및 10 노동자와 <code>PostgreSQL</code>에 측정 : 113-248는 연속으로 두 번째를 차지하고, 77-189 행과 상태. 역사가 떨어졌거나 많은 작업를 펼치는 것은 결코 기다리지 않습니다. 실행 기록의 상태 행을 참조하십시오. <a href="#/quartz-4.x/operations#the-execution-history-s-status-row">↗ 실행 역사의 상태 행</a></p>
</blockquote>
<h2 id="read-a-trigger-s-status">트리거의 상태를 읽습니다</h2>
<p>4.9에서 역사는 <code>TriggerRunStatus</code>을 실행하여 작업의 옆에 트리거합니다. <code>JobRunStatus</code>의 회원은 <code>Trigger</code>에 의해 키워 동일한 규칙에 의해 접힙니다. 두 개의 일정을 가진 일은 그 후에 실패하고 1개의 일을 보여줄 수 있습니다.</p>
<pre data-lang="csharp"><code>// One read for every trigger a page lists, as the dashboard's Triggers listing makes it.
PagedResult&lt;TriggerRunStatus&gt; statuses = await history.QueryTriggerRunStatuses(new TriggerRunStatusQuery
{
    SchedulerName = schedulerName,
    Triggers = [new TriggerKey("hourly", "billing"), new TriggerKey("nightly", "billing")]
});

foreach (TriggerRunStatus status in statuses.Items)
{
    if (status.ConsecutiveFailures &gt; 0)
    {
        Console.WriteLine($"{status.Trigger} failing {status.ConsecutiveFailures}x: {status.LastFailureMessage}");
    }
}</code></pre>
<table>
<thead>
<tr>
<th>어떤 계산</th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td>트리거의 자신의 열쇠의 실행</td>
<td>동일한 키의 밑에 대체 또는 재조정은 상태를 지킵니다</td>
</tr>
<tr>
<td>트리거가 최종화 된 후 실행하지 마십시오.</td>
<td>한-오프의 유일한 실행 및 시리즈의 마지막은 아무도 남겨두지 않습니다</td>
</tr>
<tr>
<td>수동 실행, backfill 또는 복구</td>
<td>각은 그 자체의 트리거 아래 실행됩니다. 성공적인 실행은 다시 작업의 <code>ConsecutiveFailures</code>을 삭제, 트리거의</td>
</tr>
<tr>
<td>4.8 노드의 발포가 아닌</td>
<td>롤링 업그레이드 중 상태는 4.9 노드의 실행만 계산합니다.</td>
</tr>
</tbody></table>
<ul>
<li>트리거 그룹에 의해 <code>TriggerRunStatusQuery</code> 페이지, 그 이름. <code>Triggers</code>는 트리거 이름을; <code>Failing = true</code> 목록 <code>ConsecutiveFailures &gt; 0</code>.</li>
</ul>
<table>
<thead>
<tr>
<th>저장소</th>
<th>Statuses</th>
</tr>
</thead>
<tbody><tr>
<td>In-memory 역사</td>
<td>대부분의 <code>MaxEntriesPerScheduler</code> 스케줄러당, 작업 상태에서 출발을 계산했습니다. 가장 긴 전이 첫 번째로 간다는 트리거</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/tutorial/job-stores#execution-history-in-the-database">데이터베이스의 역사</a></td>
<td>트리거 당 하나, <code>QRTZ_TRIGGER_STATUS</code>에서, 작업 후 각 행에 투입. 일단 그 트리거가 사라지고 마지막 실행은 가장 긴 나이보다 오래 지속됩니다</td>
</tr>
<tr>
<td>한 <a href="#/quartz-4.x/packages/http-client">AddQuartzHttpClient</a> 등록</td>
<td>호스트의 경우, 4.9 이상이고 그 저장은 그(것)들을 유지한다; 그렇지 않으면 <code>NotSupportedException</code></td>
</tr>
<tr>
<td><code>IDashboardHistoryStore</code>을 자신의</td>
<td><code>NotSupportedException</code></td>
</tr>
</tbody></table>
<h2 id="filter-the-history">역사를 필터링합니다</h2>
<pre data-lang="csharp"><code>PagedResult&lt;ExecutionHistoryEntry&gt; page = await history.QueryExecutions(new ExecutionHistoryQuery
{
    SchedulerName = schedulerName,
    Job = new JobKey("release-stale", "billing"),
    FiredFrom = since,
    Results = [JobRunResult.Failed, JobRunResult.Cancelled]
});

foreach (ExecutionHistoryEntry row in page.Items)
{
    // EffectiveResult answers for rows written before 4.4, which carry no Result.
    Console.WriteLine($"{row.FiredAtUtc:O} {row.EffectiveResult} {row.Summary} {row.MetricsJson}");
}</code></pre>
<table>
<thead>
<tr>
<th><code>ExecutionHistoryQuery</code></th>
<th>Matches</th>
</tr>
</thead>
<tbody><tr>
<td><code>Job</code></td>
<td>한 가지 작업 키, 정확히</td>
</tr>
<tr>
<td><code>Trigger</code></td>
<td>한 트리거 열쇠를 정확히 설명합니다. 4.6에서.</td>
</tr>
<tr>
<td><code>FireInstanceId</code></td>
<td>정확히 하나의 실행를 설명합니다. 4.6에서.</td>
</tr>
<tr>
<td><code>FiredFrom</code></td>
<td>실행을 덮거나 후, 포괄적 인</td>
</tr>
<tr>
<td><code>FiredBefore</code></td>
<td>전, 독점에 실행을 붙였다.</td>
</tr>
<tr>
<td><code>Results</code></td>
<td><code>EffectiveResult</code> 설정. 빈 세트는 아무것도 일치</td>
</tr>
<tr>
<td><code>HasFailedItems</code></td>
<td>적어도 하나의 실패 항목 (<code>true</code>), 또는 아무도 (<code>false</code>), 어떤 결과. 항목의 행은 다른 사람 중 하나입니다. 4.10에서</td>
</tr>
</tbody></table>
<ul>
<li><code>MisfireHistoryQuery.Job</code>과 4.6부터 지원하는 <code>MisfireHistoryQuery.Trigger</code>로 실행 누락 목록의 범위를 좁힐 수 있습니다. <code>MisfireHistoryQuery.Reasons</code>로 특정 <code>MisfireReason</code>만 선택할 수도 있습니다. 빈 집합은 아무 항목과도 일치하지 않습니다. 4.2 노드가 기록한 행은 사유가 없어 <code>Missed</code>에 해당합니다.</li>
<li>취소된 실행 일치 <code>FailedFinally = true</code>.</li>
</ul>
<h3 id="read-one-firing-s-outcome">1 개의 실행기의 결과</h3>
<pre data-lang="csharp"><code>// fireInstanceId came from IJobExecutionContext.FireInstanceId, JobProgressChanged or QueryFireInstances.
PagedResult&lt;ExecutionHistoryEntry&gt; page = await history.QueryExecutions(new ExecutionHistoryQuery
{
    SchedulerName = schedulerName,
    FireInstanceId = fireInstanceId
});

if (page.Items.FirstOrDefault() is { } outcome)
{
    Console.WriteLine($"{outcome.EffectiveResult} after {outcome.Duration}: {outcome.Summary ?? outcome.ExceptionMessage}");
}</code></pre>
<ul>
<li>행이 실행이 종료될 때 기록됩니다. 그 전에, 또는 일단 보존은 그것을 트리밍, 페이지는 빈.</li>
<li>그것을 위해 오염보다 줄을 기다리려면 트리거의 열쇠로 <code>WaitForFiring</code>을 사용하십시오. Trigger를보고 결과를 기다립니다. <code>Outcome</code>는 스케줄러가 무엇을 보았고, <code>Execution.EffectiveResult</code>는 실행이 달성된 것을 말한다. <a href="#/quartz-4.x/how-tos/one-off-job#trigger-it-and-wait-for-the-outcome">↗ 트리거를 설명하고 outcome를 기다립니다</a></li>
<li>데이터베이스 역사는 4.6에서 자신의 인덱스를 찾습니다. 데이터베이스는 이전에 선택한 4.6 마이그레이션에서 가져옵니다. 그렇지 않으면, 검색은 스케줄러의 행을 스캔합니다. <a href="#/quartz-4.x/tutorial/job-stores#execution-history-in-the-database">↗ 데이터베이스의 실행 기록</a> <a href="#/database/schema-changes#version-4-6">↗ 버전 4.6</a></li>
</ul>
<h2 id="count-runs-over-time">카운트가 시간 이상 실행</h2>
<p>4.4에서. 한 통화는 각 창을 실행, 실행 시간의 물통 당:</p>
<pre data-lang="csharp"><code>ExecutionStatistics statistics = await history.QueryExecutionStatistics(new ExecutionStatisticsQuery
{
    SchedulerName = schedulerName,
    Job = new JobKey("release-stale", "billing"),
    FiredFrom = since,
    BucketSize = TimeSpan.FromHours(1)
});

foreach (ExecutionStatisticsBucket bucket in statistics.Buckets)
{
    // One bucket per hour that holds a run, oldest first.
    Console.WriteLine($"{bucket.StartUtc:O} {bucket.RunCount} runs, {bucket.FailedCount} failed, p95 {bucket.P95Duration}");
}</code></pre>
<table>
<thead>
<tr>
<th><code>ExecutionStatisticsQuery</code></th>
<th>무엇</th>
</tr>
</thead>
<tbody><tr>
<td><code>SchedulerName</code></td>
<td>필수 여부</td>
</tr>
<tr>
<td><code>SchedulerInstanceId</code>, <code>JobContains</code>, <code>TriggerContains</code>, <code>FailedFinally</code>, <code>Job</code>, <code>Trigger</code>, <code>FireInstanceId</code>, <code>FiredFrom</code>, <code>FiredBefore</code>, <code>Results</code></td>
<td><code>ExecutionHistoryQuery</code>에 설명합니다. <code>Trigger</code> 및 <code>FireInstanceId</code>는 4.6에서.</td>
</tr>
<tr>
<td><code>JobGroup</code></td>
<td>일 그룹을 정확히</td>
</tr>
<tr>
<td><code>BucketSize</code></td>
<td>기본 1 시간 설명합니다. 적어도 <code>MinimumBucketSize</code>, 1 분.</td>
</tr>
</tbody></table>
<table>
<thead>
<tr>
<th><code>ExecutionStatisticsBucket</code></th>
<th>무엇</th>
</tr>
</thead>
<tbody><tr>
<td><code>StartUtc</code></td>
<td>물통 크기의 전체적인 다수: 시간 시작 시간, 자정 UTC에 일</td>
</tr>
<tr>
<td><code>SucceededCount</code>, <code>FailedCount</code>, <code>CancelledCount</code>, <code>SkippedCount</code>, <code>RunCount</code></td>
<td><code>EffectiveResult</code>에 의해 실행. 실패로 재향 실패 수</td>
</tr>
<tr>
<td><code>P50Duration</code>, <code>P95Duration</code>, <code>MaxDuration</code></td>
<td>모든 런을 버킷에서, 그 결과</td>
</tr>
</tbody></table>
<ul>
<li>실행이 없는 물통은 밖으로 떠났습니다. <code>Buckets</code>는 가장 오래된 첫번째입니다.</li>
<li>SQL의 <code>PERCENTILE_CONT</code>가 같은 2 개의 랭크가 <code>(n - 1) * p</code>의 측면을 실행하는 퍼센트럴. 모든 저장소은 동일한 대답을 제공합니다.</li>
<li>연령대는 목록으로 적용된다.</li>
</ul>
<table>
<thead>
<tr>
<th>저장소</th>
<th>계산하는 방법</th>
</tr>
</thead>
<tbody><tr>
<td>In-memory 역사</td>
<td>모든 행을 파악합니다.</td>
</tr>
<tr>
<td>데이터베이스 역사, <code>PostgreSQL</code> 및 Oracle <a href="#/quartz-4.x/tutorial/job-stores#execution-history-in-the-database">↗ 데이터베이스의 실행 기록</a></td>
<td><code>GROUP BY</code>을 설명합니다. 퍼센트는 <code>PERCENTILE_CONT</code>입니다.</td>
</tr>
<tr>
<td>데이터베이스 역사, SQL Server, <code>MySQL</code>, SQLite 및 Firebird</td>
<td>하나의 문; <code>ROW_NUMBER</code> 대부분의 5에서 반환 물통을 실행, 그리고 저장소 interpolates. 필요 SQL 서버 2012+, <code>MySQL</code> 8.0+, SQLite 3.25+ 또는 Firebird 3+; 이전 서버는 읽기 실패</td>
</tr>
<tr>
<td>한 <a href="#/quartz-4.x/packages/http-client">AddQuartzHttpClient</a> 등록</td>
<td>호스트의 저장, <a href="#/quartz-4.x/packages/http-api#run-statistics">…/history/statistics</a>을 통해. <code>NotSupportedException</code> 호스트에서 4.4</td>
</tr>
<tr>
<td>자신의 저장소</td>
<td>기본값: <code>QueryExecutions</code> 1,000 행을 한 번에 읽고, 최신판을 읽고 <code>ExecutionStatistics.DefaultRowLimit</code> (10,000)에서 <code>Truncated</code> 세트로 중지합니다.</td>
</tr>
</tbody></table>
<p>30 일 이상 1,000,000 행에 측정하는:</p>
<table>
<thead>
<tr>
<th>읽기</th>
<th>PostgreSQL 15</th>
<th>SQL Server 2022</th>
<th>MySQL 8.0</th>
</tr>
</thead>
<tbody><tr>
<td>전체 스케줄러, 24 시간, 시간</td>
<td>30 ms</td>
<td>140 ms</td>
<td>430 ms</td>
</tr>
<tr>
<td>하루 30 일, 전체 스케줄러</td>
<td>550 ms</td>
<td>155 ms</td>
<td>2.5 s</td>
</tr>
<tr>
<td>1 일, 7 일, 6 시간으로</td>
<td>2 ms</td>
<td>20 ms</td>
<td>10 ms</td>
</tr>
</tbody></table>
<h2 id="see-it-in-the-dashboard-and-over-http">대쉬보드와 HTTP를 통해 볼 수 있습니다</h2>
<table>
<thead>
<tr>
<th>어디</th>
<th>무엇</th>
</tr>
</thead>
<tbody><tr>
<td>History 페이지에</td>
<td>결과, 요약, 미터 당 칩 및 각 행의 수동 배지, 그리고 4.10에서 실행의 실패 -item 조사. 결과 필터, 일 일 또는 트리거, 창 및 실패한 항목과 함께 실행. 시간에 걸쳐 실행의 차트. 실행 역사와 실행을 참조하십시오. <a href="#/quartz-4.x/packages/dashboard#execution-history-and-misfires">↗ 실행 이력과 실행 누락</a></td>
</tr>
<tr>
<td>Jobs 페이지에</td>
<td>마지막 실행, 마지막 성공 및 실패 ×N 일, 및 4.10 내에서 Succeed. <a href="#/quartz-4.x/packages/dashboard#job-run-status">작업 실행 상태</a>를 참조하십시오</td>
</tr>
<tr>
<td>개요, Job Detail</td>
<td>4.10에서주의해야 할 작업, 건강 패널. <a href="#/quartz-4.x/packages/dashboard#job-health">작업 건강</a>을 참조하십시오 <a href="#/quartz-4.x/how-tos/job-outcomes#jobs-that-need-attention">↗ 관심을 필요로하는 작업</a></td>
</tr>
<tr>
<td>Job Detail 페이지</td>
<td>런 패널과 작업의 차트. 실행 내역을 볼 수 있는 것은 작업의 행만 열립니다</td>
</tr>
<tr>
<td>실행 페이지에</td>
<td>결과, 요약, 실행 항목의 테이블, 미터의 테이블, 매뉴얼, 실행 인스턴스 ID 및 입력. 다시 실행 마지막 실패, 작업에 대한 여전히 저장 <a href="#/quartz-4.x/how-tos/job-outcomes#record-a-run-s-input">↗ 실행의 입력을 기록합니다</a></td>
</tr>
<tr>
<td>HTTP API</td>
<td>각 행의 구성원, <code>input</code> 한 실행에, 필터, <code>…/history/job-status</code> 경로 및 <code>…/history/statistics</code>. 실행 기록 참조 <a href="#/quartz-4.x/packages/http-api#execution-history">↗ 실행의 역사</a></td>
</tr>
</tbody></table>
<pre data-lang="http"><code>GET /quartz-api/schedulers/QuartzScheduler/history/executions?jobGroup=billing&amp;jobName=release-stale&amp;results=Failed,Cancelled
GET /quartz-api/schedulers/QuartzScheduler/history/job-status?failing=true</code></pre>
<ul>
<li>vetoed firing은 <code>reasons</code> 이름 <code>Vetoed</code>가 되면만 나열되어 있으므로 4.3 클라이언트는 기본 목록이 읽을 수 있습니다. 대시보드와 <code>AddQuartzHttpClient</code>는 요청합니다.</li>
<li>호스트가 4.4 이상이 상태가 없고 필터가 없으면 다른 프로세스의 스케줄러가 없습니다. 대쉬보드는 열을 나타낸다. 따라서 역사 페이지에서는 이렇게 말합니다.</li>
</ul>
<h2 id="jobs-that-need-attention">관심을 필요로하는 작업</h2>
<p><code>scheduler.GetJobHealth()</code>은 작업이 주의해야하며 왜 (4.10)가 필요합니다. Quartz 상태 검사, 대쉬보드, HTTP API 및 MCP는 동일한 대답을 제공합니다.</p>
<table>
<thead>
<tr>
<th>Reason</th>
<th>언제</th>
<th>상태</th>
</tr>
</thead>
<tbody><tr>
<td><code>Failing</code></td>
<td>최근 발생된 작업은 지난 시간 동안 실패했습니다. <code>ConsecutiveFailures &gt; 0</code>. <code>JobRunReport.Failed</code> 조사를보고 한 실행</td>
<td><code>Degraded</code></td>
</tr>
<tr>
<td><code>TriggerInError</code></td>
<td>작업의 트리거는 <code>ERROR</code>에 있습니다: 스케줄러 또는 그것의 저장소은 실행하지 않을 수 있었습니다. 트리거 당 1개의 이유</td>
<td><code>Degraded</code></td>
</tr>
<tr>
<td><code>NoSuccessWithin</code></td>
<td>작업은 창에 열리고, 그것의 마지막 성공은 창 보다는 더 긴 전에 실행했습니다</td>
<td>창문의 상태</td>
</tr>
</tbody></table>
<h3 id="declare-a-window-on-the-job">작업에 창을 결정한다</h3>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    // Degraded once the reservations have not been released for two hours.
    q.AddJob&lt;ReleaseStaleReservationsJob&gt;(job =&gt; job
        .WithIdentity("release-stale", "billing")
        .StoreDurably()
        .RequireSuccessWithin(TimeSpan.FromHours(2)));
});</code></pre>
<ul>
<li><code>RequireSuccessWithin(within, status)</code>은 <code>QRTZ_SUCCESS_WITHIN</code> 및 <code>QRTZ_SUCCESS_WITHIN_STATUS</code>를 문자열로 작업의 데이터 맵에 쓰입니다. 저장 작업으로 이동하므로 모든 노드와 리더가 창을 참조하십시오. 4.9 노드는 데이터로 유지됩니다. 마이그레이션이 없습니다.</li>
<li><code>within</code>은 긍정적이어야합니다. <code>status</code>는 <code>Degraded</code>, 기본값 또는 <code>Unhealthy</code>입니다.</li>
<li><code>job.GetSuccessRequirement()</code>은 다시 읽습니다. 창이 없어서 읽지 않는 값.</li>
<li>자신의 데이터 맵을 잃는 작업은 창을 잃습니다.</li>
</ul>
<h3 id="ask-which-jobs-need-attention">작업이주의해야 하는 것</h3>
<pre data-lang="csharp"><code>List&lt;JobHealth&gt; needAttention = await scheduler.GetJobHealth(cancellationToken: cancellationToken);
foreach (JobHealth job in needAttention)
{
    // Failing, TriggerInError for each trigger in ERROR, NoSuccessWithin once its window has passed.
    string why = string.Join(", ", job.Reasons.Select(reason =&gt; reason.Kind));
    Console.WriteLine($"{job.Job} is {job.Status}: {why}");
}</code></pre>
<table>
<thead>
<tr>
<th><code>JobHealthQuery</code></th>
<th>기본값</th>
<th>무엇</th>
</tr>
</thead>
<tbody><tr>
<td><code>Jobs</code></td>
<td><code>null</code>을 설명합니다. 모든 일.</td>
<td>답변을 위한 작업. 선택은 창의 신선한을 읽습니다</td>
</tr>
<tr>
<td><code>IncludeHealthy</code></td>
<td><code>false</code></td>
<td>아무것도 잘못하지 않고 작업을 대답합니다.</td>
</tr>
</tbody></table>
<ul>
<li>첫째, 그 다음 그룹과 이름. 각 작업의 <code>Reasons</code>은 첫 번째 자입니다.</li>
<li>윈도우는 스케줄러의 시계에 <code>JobRunStatus.LastSucceededAtUtc</code>에서 실행됩니다. <code>Skipped</code>는 성공입니다.</li>
<li>기록 된 성공과 함께 작업은이 프로세스가 평가 한 첫 번째 시간에서 재판됩니다. 이 과정에서 스케줄러의 모든 독자가 공유 한 작업에 따라 상태 검사 및 대시보드가 포함되어 있습니다. 삭제 된 작업과 저장 다시 한번 인덱스를 더 이상 보유하지 한 번 afresh 시작.</li>
<li>모든 작업을 위해, 창은 색인에서 각 과정 읽습니다 1 분에서 1개의 읽습니다: 500의 일 페이지, 1개의 읽힌에 있는 각 페이지의 자료 지도. 다른 노드에 선언 된 창은 1 분 안에 목록을 도달합니다. 누군가가 묻을 때까지 아무것도 읽지 않습니다.</li>
<li>인덱스는 콜러의 토큰이 없습니다. 첫 번째 리더가 기다리고 있습니다. 독자는 독서가 켜지면 기다리는 중지를 취소합니다. 그 후, 독자는 다음이 만들어졌을 때 마지막 독서에서 응답됩니다.</li>
<li>대답은 상태, <code>ERROR</code> 및 창의 트리거를 읽습니다. 그것은 일 당 상태를 유지하는 역사가 필요합니다. 그렇지 않으면 <code>NotSupportedException</code>.</li>
<li>스케줄러는 HTTP를 통해 도달하거나 대쉬보드 에이전트가 호스트를 요청합니다. 이는 자체 요구 사항과 답변합니다. 4.10보다 오래된 호스트는 <code>NotSupportedException</code>입니다.</li>
</ul>
<table>
<thead>
<tr>
<th>무엇</th>
<th>누가</th>
</tr>
</thead>
<tbody><tr>
<td>실행 상태</td>
<td>클러스터의 <code>UseExecutionHistory()</code>을 각 노드에; 각 노드의 자체는 in-memory 역사</td>
</tr>
<tr>
<td>트리거 상태, 선언 된 창</td>
<td>저장소의 설명.</td>
</tr>
<tr>
<td><code>RequiredJobs</code>, 첫 번째 평가판</td>
<td>각 프로세스의 설명입니다.</td>
</tr>
</tbody></table>
<h3 id="the-health-check">상태 검사</h3>
<p>Quartz 상태 검사는 작업이 필요한 것을 보여줍니다. <a href="#/quartz-4.x/packages/hosted-services-integration#health-checks">↗ 상태 검사</a></p>
<pre data-lang="csharp"><code>builder.Services.AddQuartzExecutionHistory();
builder.Services.AddHealthChecks().AddQuartz(options =&gt;
{
    // Degraded once the nightly report has not succeeded for 26 hours.
    options.RequireSuccessWithin(new JobKey("nightly-report", "reports"), TimeSpan.FromHours(26));

    // Unhealthy, so the node leaves the rotation, once the ledger has not closed for 90 minutes.
    options.RequireSuccessWithin(new JobKey("ledger-close", "billing"), TimeSpan.FromMinutes(90), HealthStatus.Unhealthy);
});</code></pre>
<table>
<thead>
<tr>
<th><code>RequiredJobOptions</code></th>
<th>기본값</th>
<th>무엇</th>
</tr>
</thead>
<tbody><tr>
<td><code>Name</code>, <code>Group</code></td>
<td><code>Group</code>: <code>DEFAULT</code></td>
<td>한국어</td>
</tr>
<tr>
<td><code>SucceededWithin</code></td>
<td>아무도 설명합니다; 긍정적이어야한다.</td>
<td>얼마나 오래 전 그 마지막 성공은 실행을 가질 수있다</td>
</tr>
<tr>
<td><code>Status</code></td>
<td><code>Degraded</code></td>
<td>면접 후 면접을 할 때 면접을 할 수 있습니다. <code>Unhealthy</code>은 늦지 않아야 할 일을 위해. <code>Healthy</code>는 거절됩니다.</td>
</tr>
</tbody></table>
<ul>
<li><code>RequiredJobs</code>이 이름을 붙일 때 작업이 필요합니다. 또는 창을 선언하면됩니다. <code>RequiredJobs</code> 항목은 작업의 자신의 창을 통해 승리합니다. <a href="#/quartz-4.x/how-tos/job-outcomes#declare-a-window-on-the-job">↗ 작업에 창을 결정한다</a></li>
<li>필요한 작업은 <code>GetJobHealth</code> 판사로 판단됩니다. <code>ERROR</code>의 실패 또는 트리거는 창 내부에 너무 밝아지고, 통과 된 창은 <code>Status</code>입니다. 아무 필요조건도 가진 일은 결코 검사를 움직입니다.</li>
<li>체크는 스케줄러의 자기의 평형과 각 필수 작업의 상태를 최악의 보고합니다. 이미 건강하지 않은 스케줄러의 작업을 읽지 않습니다. 그것은 대기 중 그들을 읽는다.</li>
<li>메시지는 자갈 일을 이름을, 그것에 잘못 된 것을 말한다, 다른 사람을 계산. 데이터에는주의, 키가 큰 <code>&lt;group&gt;.&lt;name&gt;</code> : <code>lastSucceededAtUtc</code> (또는 <code>never</code>), <code>consecutiveFailures</code>, <code>succeededWithin</code> 및 <code>reasons</code>, 이름을 따라 분류가 필요한 작업 당 하나의 항목이 있습니다.</li>
<li>모든 체크는 한 개의 호출에 필요한 작업의 상태를 읽고 <code>ERROR</code>의 트리거를 더 읽습니다.</li>
<li>검사는 인덱스를 기다릴 수 없습니다 : 첫 번째 독서가 완료 될 때까지, 그것은 <code>RequiredJobs</code> 혼자 판결, 그래서 liveness 조사는 큰 저장소의 첫 번째 검사에 의해 수행되지 않습니다. <code>GetJobHealth</code> 및 대시보드가 기다립니다.</li>
<li><code>ReadDeclaredWindows = false</code>는 <code>RequiredJobs</code>에 체크를 제한합니다. 저장 된 작업의 아무것도 읽습니다. 그래서 인덱스 스캔은 체크에 대한 실행이 없습니다. 창이 구성될 때 수천 건의 작업 저장을 끄십시오.</li>
<li>두 번 주어진 작업은 나중에 입력을 유지. <code>RequireSuccessWithin</code>은 이전을 대체합니다.</li>
<li>프록시의 읽기에 자신의 프로세스에서 <code>AddQuartzHttpClient</code> 스케줄러 판단에 대한 체크. 그 대답은 호스트의 두 개가 다르게 구성 될 때와 다를 수 있습니다.</li>
</ul>
<p>상태는 실행 역사에서 온다, 이는 그들을 유지해야: 아래 테이블을 참조 <a href="#/quartz-4.x/how-tos/job-outcomes#read-a-job-s-status">작업의 상태를 읽습니다.</a></p>
<table>
<thead>
<tr>
<th>스케줄러의 역사</th>
<th>결과</th>
</tr>
</thead>
<tbody><tr>
<td>아무도</td>
<td>호스트는 시작, <code>AddQuartzExecutionHistory()</code> 및 <code>UsePersistentStore(store =&gt; store.UseExecutionHistory())</code>를 명명</td>
</tr>
<tr>
<td>상태가 <code>NotSupportedException</code>을 던집니다.</td>
<td>호스트는 저장소의 이유와 함께 시작에 실패</td>
</tr>
<tr>
<td>4.4 이상 원격 호스트를 설명합니다. <code>AddQuartzHttpClient</code>을 통해.</td>
<td>체크 보고서는 건강, 호스트의 이유와. 시작은 말할 수 없습니다</td>
</tr>
<tr>
<td><code>RequiredJobs</code>이 아닌 상태가 아닌 아무도, 또는 상태</td>
<td>Windows는 선언을 남긴다, 이벤트 <code>4037</code>은 한번에 기록된다. 작업은 한 번 프로세스 당 읽고, 한 번 분. 일정점 앞에 선언된 창을 알 수 없습니다. <a href="#/quartz-4.x/log-events">↗ 로그 이벤트</a></td>
</tr>
</tbody></table>
<p><code>RequiredJobs</code>는 구성에서 바인딩합니다. <code>TimeSpan</code>는 <code>d.hh:mm:ss</code>이므로 26 시간은 <code>1.02:00:00</code>입니다.</p>
<pre data-lang="json"><code>{
  "HealthChecks": {
    "Quartz": {
      "RequiredJobs": [
        { "Name": "nightly-report", "Group": "reports", "SucceededWithin": "1.02:00:00" },
        { "Name": "ledger-close", "Group": "billing", "SucceededWithin": "01:30:00", "Status": "Unhealthy" }
      ]
    }
  }
}</code></pre>
<p><code>services.Configure&lt;QuartzHealthCheckOptions&gt;(configuration.GetSection("HealthChecks:Quartz"))</code>로 나거나, 스케줄러의 이름을 지정한 스케줄러에 붙여넣기.</p>
<h2 id="a-history-store-of-your-own">자신의 역사 저장소</h2>
<ul>
<li><code>Result</code>, <code>Summary</code>, <code>MetricsJson</code>, <code>Manual</code>, <code>FireInstanceId</code>, <code>Input</code> 및 <code>InputTooLarge</code>을 보관하고 4.10 <code>Items</code>, <code>ItemCount</code> 및 <code>FailedItemCount</code>에서 저장하십시오. 레코더는 16 KB에 이미 장착된 아이템을 설정합니다. <code>Input</code> 및 <code>Items</code> <code>GetExecution</code>에서 반환; 목록은 그들을 떠나게 될 수있다.</li>
<li><code>HasFailedItems</code> (4.10)를 적용합니다. 모든 행에 실패한 아이템 필터와 역사 페이지를 답변하는 저장소.</li>
<li>위의 필터를 적용, <code>MisfireHistoryQuery.Job</code>, <code>Trigger</code> 및 <code>Reasons</code>. <code>Trigger</code> 또는 <code>FireInstanceId</code>가 모든 행을 볼 수 있도록 저장합니다.</li>
<li><code>CountMisfires</code>의 <code>MisfireReason.Missed</code> 행만 계산합니다.</li>
<li><code>QueryJobRunStatuses</code> 및 <code>GetJobRunStatus</code>는 기본 인터페이스 멤버입니다. 첫 번째는 <code>NotSupportedException</code>를 던졌습니다. 두 번째는 1 일 동안 먼저 묻습니다. <code>QueryJobRunStatuses</code>을 구현하여 행에 따라 상태를 유지하고 각 행이 기록됩니다.</li>
<li><code>QueryTriggerRunStatuses</code>, 4.9에서, <code>NotSupportedException</code>를 던지는 기본 인터페이스 멤버이며, 대쉬보드의 트리거는 마지막 실행 컬럼을 나타낸다. 저장소은 접을 치는 것을 결정합니다. 기록병은 그 트리거를 완성하는지 알려지지 않습니다.</li>
<li><code>QueryExecutionStatistics</code>은 <code>QueryExecutions</code>를 통해 계산하는 기본 인터페이스 멤버로 최대 10,000개의 행을 제공합니다. 행이 유지되는 것을 계산하기 위해 구현합니다. 카운트가 시간이 지남에 따라 실행됩니다. <a href="#/quartz-4.x/how-tos/job-outcomes#count-runs-over-time">↗ 카운트가 시간 이상 실행</a></li>
</ul>
`,
  en: `<p>A job can say what its run achieved: a result, a one-line summary, named metrics, and for a run that works
through tenants, files or accounts, what it achieved for each. The execution history records them, and keeps a
status per job that outlives its rows.</p>
<h2 id="report-a-result">Report a result</h2>
<p>Set <code>IJobExecutionContext.Result</code> to a <code>JobRunReport</code>:</p>
<pre data-lang="csharp"><code>public sealed class ReleaseStaleReservationsJob : IJob
{
    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        int scanned = await CountReservations(cancellationToken);
        int released = await ReleaseStale(cancellationToken);

        // A run that found nothing to do is a success, recorded as Skipped.
        context.Result = released == 0
            ? JobRunReport.Skipped("no stale reservations").With("scanned", scanned)
            : JobRunReport.Succeeded($"released {released}").With("scanned", scanned).With("released", released);
    }

    private static ValueTask&lt;int&gt; CountReservations(CancellationToken cancellationToken) =&gt; new(1200);

    private static ValueTask&lt;int&gt; ReleaseStale(CancellationToken cancellationToken) =&gt; new(0);
}</code></pre>
<table>
<thead>
<tr>
<th><code>JobRunResult</code></th>
<th>Means</th>
<th>A success</th>
</tr>
</thead>
<tbody><tr>
<td><code>Succeeded</code> (0)</td>
<td>The job did its work</td>
<td>Yes</td>
</tr>
<tr>
<td><code>Failed</code> (1)</td>
<td>The job threw, or reported a failure</td>
<td>No</td>
</tr>
<tr>
<td><code>Cancelled</code> (2)</td>
<td>The firing was interrupted and the job stopped</td>
<td>No</td>
</tr>
<tr>
<td><code>Skipped</code> (3)</td>
<td>The job found nothing to do</td>
<td>Yes</td>
</tr>
</tbody></table>
<p>The history stores the integer. New members are appended; none is renumbered.</p>
<h2 id="report-items">Report items</h2>
<p>A run that works through tenants, files or accounts reports each one as a <code>JobRunItem</code> (4.10):</p>
<pre data-lang="csharp"><code>[DisallowConcurrentExecution]
public sealed class SendInvoicesJob(ITenantDirectory tenants, IInvoiceSender invoices) : IJob
{
    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        ConcurrentBag&lt;JobRunItem&gt; items = [];

        try
        {
            await Parallel.ForEachAsync(
                await tenants.List(cancellationToken),
                new ParallelOptions { MaxDegreeOfParallelism = 4, CancellationToken = cancellationToken },
                async (tenant, token) =&gt;
                {
                    try
                    {
                        int sent = await invoices.Send(tenant, token);
                        items.Add(sent == 0 ? JobRunItem.Skipped(tenant, "no invoices due") : JobRunItem.Succeeded(tenant, $"{sent} sent"));
                    }
                    catch (Exception e) when (e is not OperationCanceledException)
                    {
                        // One tenant's failure is that tenant's item, not the run's exception.
                        items.Add(JobRunItem.Failed(tenant, e.Message));
                    }
                });
        }
        finally
        {
            // Failed when any tenant failed, otherwise Succeeded, otherwise Skipped. Set even when the run is
            // cancelled, which the history records as Cancelled with the tenants it finished.
            context.Result = JobRunReport.FromItems(items, "nightly invoices");
        }
    }
}

public interface ITenantDirectory
{
    ValueTask&lt;IReadOnlyList&lt;string&gt;&gt; List(CancellationToken cancellationToken);
}

public interface IInvoiceSender
{
    ValueTask&lt;int&gt; Send(string tenant, CancellationToken cancellationToken);
}</code></pre>
<p><code>FromItems</code> decides the run's result: <code>Failed</code> when any item failed, otherwise <code>Succeeded</code> when any succeeded,
otherwise <code>Skipped</code>. To keep a run with failed items a success, report the items on a success:</p>
<pre data-lang="csharp"><code>// Recorded and shown all the same, and the job's status and health stay green.
context.Result = JobRunReport.Succeeded("nightly invoices") with { Items = items };</code></pre>
<p>The two choices, for a run of 20 tenants with 1 failed:</p>
<table>
<thead>
<tr>
<th></th>
<th><code>FromItems</code>: <code>Failed</code></th>
<th><code>Succeeded() with { Items = … }</code></th>
</tr>
</thead>
<tbody><tr>
<td>History row <code>Result</code></td>
<td><code>Failed</code></td>
<td><code>Succeeded</code></td>
</tr>
<tr>
<td><code>ItemCount</code>, <code>FailedItemCount</code>, <code>Items</code></td>
<td>20, 1, failed first</td>
<td>The same</td>
</tr>
<tr>
<td>Summary</td>
<td><code>1 of 20 items failed: acme.</code>, then the job's own</td>
<td>The same</td>
</tr>
<tr>
<td><code>context.Outcome</code>, <a href="#/quartz-4.x/how-tos/job-continuations">continuations</a></td>
<td><code>Failed</code>, <code>OnFailure</code></td>
<td><code>Succeeded</code>, <code>OnSuccess</code></td>
</tr>
<tr>
<td><code>jobException</code> in <code>JobWasExecuted</code></td>
<td>A <code>JobReportedFailureException</code> whose message is the summary; its <code>Report</code> has the items</td>
<td><code>null</code></td>
</tr>
<tr>
<td>Span status</td>
<td><code>Error</code>, the summary as its description</td>
<td>As for a success</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/how-tos/job-outcomes#read-a-job-s-status">Job status</a>, <a href="#/quartz-4.x/how-tos/job-outcomes#jobs-that-need-attention">health</a></td>
<td><code>ConsecutiveFailures</code> +1; <em>Failing</em>, with the summary</td>
<td>Healthy; <code>LastSummary</code> is the summary</td>
</tr>
<tr>
<td><code>RequireSuccessWithin</code></td>
<td>Not met while a tenant keeps failing</td>
<td>Met</td>
</tr>
<tr>
<td>History result filter and chart</td>
<td><em>Failed</em></td>
<td><em>Succeeded</em></td>
</tr>
<tr>
<td>History <em>With failed items</em> filter</td>
<td>Listed</td>
<td>Listed</td>
</tr>
</tbody></table>
<ul>
<li><code>FromItems</code> makes the job need attention while any item fails. A success with items keeps status and health
green, and leaves the failure in the history only.</li>
<li><code>WithItem(key, result, message)</code> adds one item to a copy, and replaces one already under that key. Each call
copies the list: for many items, or a parallel loop, collect a list and use <code>FromItems</code> or
<code>with { Items = … }</code>. The report keeps a copy of the list it is given.</li>
<li>The tally names at most three keys: <code>5 of 9 items failed: a, b, c and 2 more.</code> It comes first, so a long summary
of the job's own is what the cut to 1,000 characters shortens.</li>
<li>A reported failure is not retried. Catch per item, and never catch an <code>OperationCanceledException</code>.</li>
<li>A report class of your own carries items by implementing <code>IJobRunReport.Items</code> (4.11); without it, it records
none. Its list is read once the job has returned, with the same cuts: a <code>null</code> item is left out, and a list that
throws while it is read, as one the job is still filling can, costs the run its items and nothing else.</li>
<li>For the fan-out model this serves, see <a href="#/quartz-4.x/multi-tenancy#one-job-over-every-tenant">One job over every tenant</a>.</li>
</ul>
<h2 id="which-result-is-recorded">Which result is recorded</h2>
<p>The first rule that holds wins:</p>
<ol>
<li>The firing was cancelled: <code>Cancelled</code>.</li>
<li>The job threw: <code>Failed</code>.</li>
<li><code>context.Result</code> is an <code>IJobRunReport</code>: its <code>Result</code>.</li>
<li>Otherwise: <code>Succeeded</code>.</li>
</ol>
<ul>
<li>The summary, metrics and items are recorded whichever rule wins. When an item failed, the recorded summary
starts with the tally, <code>1 of 20 items failed: acme.</code>, whatever the result. A run
<a href="#/quartz-4.x/how-tos/retrying-failed-jobs#a-job-a-shutdown-stops">handed back</a> at a shutdown is the one exception: its summary starts
with <code>Handed back for recovery: …</code>, then the tally. That sentence is 63 characters, so the tally still survives the
cut to 1,000.</li>
<li>Any other <code>context.Result</code> is ignored. <code>NativeJob</code> keeps an exit code there.</li>
<li><code>ExecutionHistoryEntry.Succeeded</code> is <code>true</code> for <code>Succeeded</code> and <code>Skipped</code>.</li>
<li>The <code>quartz.job.execution.duration</code> histogram and the <code>Quartz.Job.Execute</code> span carry the same result,
lower-cased, as <code>quartz.job.result</code>, with or without the history. See
<a href="#/quartz-4.x/packages/opentelemetry-integration#metrics">Metrics</a> and
<a href="#/quartz-4.x/packages/opentelemetry-integration#failed-spans">Failed spans</a>.</li>
</ul>
<h2 id="report-or-throw">Report or throw</h2>
<p>Both are a failure to everything that hears of the run. Only a throw makes the scheduler retry.</p>
<table>
<thead>
<tr>
<th></th>
<th>Throw</th>
<th><code>JobRunReport.Failed(…)</code></th>
</tr>
</thead>
<tbody><tr>
<td>Recorded as <code>Failed</code></td>
<td>Yes</td>
<td>Yes</td>
</tr>
<tr>
<td><code>context.Outcome</code>, a wait's <code>FiringResult.Outcome</code></td>
<td><code>Failed</code></td>
<td><code>Failed</code></td>
</tr>
<tr>
<td>Runs <code>OnFailure</code> <a href="#/quartz-4.x/how-tos/job-continuations">continuations</a> and <code>JobChainingJobListener</code> links</td>
<td>Yes</td>
<td>Yes</td>
</tr>
<tr>
<td><code>jobException</code> in <code>IJobListener.JobWasExecuted</code></td>
<td>What was thrown</td>
<td>A <code>JobExecutionException</code> with the summary as its message, around a <code>JobReportedFailureException</code></td>
</tr>
<tr>
<td>Span status, <code>error.type</code> on the span and on <code>quartz.job.execution.duration</code></td>
<td><code>Error</code>, the exception type</td>
<td><code>Error</code>, <code>Quartz.JobReportedFailureException</code></td>
</tr>
<tr>
<td><code>exception</code> span event</td>
<td><a href="#/quartz-4.x/packages/opentelemetry-integration#exceptions-as-span-events">By default</a></td>
<td>Never: nothing was thrown</td>
</tr>
<tr>
<td>Retried under its <a href="#/quartz-4.x/how-tos/retrying-failed-jobs">retry policy</a> (the trigger's, the job type's or the default)</td>
<td>Yes</td>
<td>No</td>
</tr>
<tr>
<td><code>RefireImmediately</code>, <code>UnscheduleFiringTrigger</code>, <code>UnscheduleAllTriggers</code></td>
<td>Yes</td>
<td>No</td>
</tr>
<tr>
<td>Raises <code>TriggerRetriesExhausted</code></td>
<td>Yes</td>
<td>No</td>
</tr>
<tr>
<td><code>ExceptionMessage</code>, <code>ExceptionType</code> on the history row</td>
<td>Set</td>
<td><code>null</code>: the summary says it</td>
</tr>
</tbody></table>
<ul>
<li>A listener tells the two apart with <code>jobException.InnerException is JobReportedFailureException</code> and a
<code>null</code> <code>jobException.StackTrace</code>; its <code>Report</code> is what the job set. A job that throws what <code>FromReport</code> builds
passes the first test, but it threw: its exception has a stack trace, and it is retried.</li>
<li><code>JobExecutionException.FromReport(report, jobDetail)</code> (4.11) builds what the listener is handed, for a test of a
listener or a retry policy. The scheduler builds it with the same method. A job that throws it threw: it is retried,
and its history row and span name the exception.</li>
<li>A report with no summary gets the message "The job reported a failure and gave no summary."</li>
<li>A run whose report says <code>Cancelled</code> is <code>ExecutionOutcome.Cancelled</code> and runs <code>OnCancellation</code>
continuations, as the history records it. It hands listeners no exception.</li>
<li>Before 4.10 a reported <code>Failed</code> was history only. See the
<a href="#/quartz-4.x/migration-guide#upgrading-from-4-9-to-4-10">migration guide</a>.</li>
</ul>
<h2 id="limits">Limits</h2>
<table>
<thead>
<tr>
<th>What</th>
<th>Limit</th>
<th>Over it</th>
</tr>
</thead>
<tbody><tr>
<td><code>Summary</code></td>
<td>1,000 characters, <code>JobRunReport.MaxSummaryLength</code></td>
<td>Cut, never inside a surrogate pair</td>
</tr>
<tr>
<td><code>Metrics</code> as JSON</td>
<td>4,000 characters, <code>JobRunReport.MaxMetricsLength</code></td>
<td>Dropped whole, with log event <a href="#/quartz-4.x/log-events"><code>1059</code></a></td>
</tr>
<tr>
<td>A metric value</td>
<td>Its text must not throw</td>
<td>Metrics dropped whole, with log event <a href="#/quartz-4.x/log-events"><code>1060</code></a>, naming the metric. The run is still recorded</td>
</tr>
<tr>
<td><code>Items</code> as JSON</td>
<td>16 KB, <code>JobRunReport.MaxItemsLength</code></td>
<td>Failed items kept first, then cancelled, skipped and succeeded, each in the job's order; the rest left off. <code>ItemCount</code> and <code>FailedItemCount</code> still count every item</td>
</tr>
<tr>
<td>An item's <code>Key</code></td>
<td>200 characters, <code>JobRunReport.MaxItemKeyLength</code></td>
<td>Cut, never inside a surrogate pair</td>
</tr>
<tr>
<td>An item's <code>Message</code></td>
<td>500 characters, <code>JobRunReport.MaxItemMessageLength</code></td>
<td>Cut, never inside a surrogate pair</td>
</tr>
</tbody></table>
<p>Metrics are written by value type, without reflection:</p>
<table>
<thead>
<tr>
<th>Value</th>
<th>JSON</th>
</tr>
</thead>
<tbody><tr>
<td><code>string</code>, <code>bool</code>, <code>null</code></td>
<td>As is</td>
</tr>
<tr>
<td>Integers, <code>decimal</code>, finite <code>double</code> and <code>float</code></td>
<td>Number</td>
</tr>
<tr>
<td><code>NaN</code>, <code>±Infinity</code></td>
<td>String: <code>"NaN"</code>, <code>"Infinity"</code>, <code>"-Infinity"</code></td>
</tr>
<tr>
<td><code>DateTimeOffset</code>, <code>DateTime</code></td>
<td>Round-trip string, <code>"O"</code></td>
</tr>
<tr>
<td><code>TimeSpan</code></td>
<td>Constant string, <code>"c"</code></td>
</tr>
<tr>
<td><code>Guid</code></td>
<td>String</td>
</tr>
<tr>
<td>Enum</td>
<td>Its name</td>
</tr>
<tr>
<td>Anything else</td>
<td>Its invariant-culture text</td>
</tr>
</tbody></table>
<ul>
<li>Every character outside ASCII is escaped, so 4,000 characters is also 4,000 bytes, and 16 KB of items is 16 KB.</li>
<li>The in-memory history keeps each row's items, up to 16 KB a row: size <code>MaxEntriesPerScheduler</code> for jobs that
report many.</li>
<li><code>With(name, value)</code> returns a copy. A name already present takes the new value.</li>
</ul>
<h2 id="what-else-the-history-records">What else the history records</h2>
<table>
<thead>
<tr>
<th>Where</th>
<th>What</th>
</tr>
</thead>
<tbody><tr>
<td><code>ExecutionHistoryEntry.Result</code></td>
<td>The result. <code>null</code> on a row written before 4.4</td>
</tr>
<tr>
<td><code>ExecutionHistoryEntry.EffectiveResult</code></td>
<td><code>Result</code>, or <code>Succeeded</code>/<code>Failed</code> from <code>Succeeded</code> on an older row. Filters, tiers and statuses use it</td>
</tr>
<tr>
<td><code>Summary</code>, <code>MetricsJson</code></td>
<td>What the job reported</td>
</tr>
<tr>
<td><code>ExceptionMessage</code></td>
<td>The message of what the job threw, not the scheduler's wrapper. <code>null</code> if it did not throw</td>
</tr>
<tr>
<td><code>Manual</code></td>
<td><code>true</code> for a run <code>IScheduler.TriggerJob</code> asked for</td>
</tr>
<tr>
<td><code>FireInstanceId</code></td>
<td>The firing's id, as on its span and log scope. Not unique across restarts</td>
</tr>
<tr>
<td><code>Input</code>, <code>InputTooLarge</code></td>
<td>The run's input, when the history <a href="#/quartz-4.x/how-tos/job-outcomes#record-a-run-s-input">records inputs</a></td>
</tr>
<tr>
<td><code>Items</code>, <code>ItemCount</code>, <code>FailedItemCount</code></td>
<td>From 4.10, the run's <a href="#/quartz-4.x/how-tos/job-outcomes#report-items">items</a>, failed first, and how many there were and how many failed. <code>null</code> on a run with no items. A listing may leave <code>Items</code> out; <code>GetExecution</code> carries them</td>
</tr>
<tr>
<td>The misfire feed</td>
<td>A vetoed firing, with <code>MisfireReason.Vetoed</code>. <code>CountMisfires</code> does not count it</td>
</tr>
</tbody></table>
<p><code>TriggerJob</code> marks its trigger with <code>SchedulerConstants.ManualTrigger</code> (<code>QRTZ_MANUAL_TRIGGER = "true"</code>) in
the trigger's <code>JobDataMap</code>. The key persists in every store and shows in <code>MergedJobDataMap</code>.</p>
<h2 id="keep-history-by-result">Keep history by result</h2>
<pre data-lang="csharp"><code>builder.Services.AddQuartzExecutionHistory(options =&gt;
{
    options.Retention = TimeSpan.FromDays(1);
    options.RetentionByResult[JobRunResult.Failed] = TimeSpan.FromDays(30);
    options.RetentionByResult[JobRunResult.Skipped] = TimeSpan.FromHours(1);
    options.MisfireRetention = TimeSpan.FromDays(7);

    // A job that runs every second keeps its latest 100 runs, and every failure.
    options.MaxEntriesPerJob = 100;
    options.MaxEntriesPerScheduler = 20_000;
});</code></pre>
<table>
<thead>
<tr>
<th><code>ExecutionHistoryOptions</code></th>
<th>Default</th>
<th>What</th>
</tr>
</thead>
<tbody><tr>
<td><code>Retention</code></td>
<td>24 hours</td>
<td>Age of every result without a tier</td>
</tr>
<tr>
<td><code>RetentionByResult</code></td>
<td>Empty</td>
<td>Age per <code>JobRunResult</code>, matched on <code>EffectiveResult</code></td>
</tr>
<tr>
<td><code>MisfireRetention</code></td>
<td><code>null</code>: <code>Retention</code></td>
<td>Age of the misfire feed</td>
</tr>
<tr>
<td><code>MaxEntriesPerJob</code></td>
<td><code>0</code>: no cap</td>
<td>Rows kept per job, earliest-fired out first. <code>Failed</code> rows are exempt</td>
</tr>
<tr>
<td><code>MaxEntriesPerScheduler</code></td>
<td>2000</td>
<td>The backstop, per feed, oldest out first whatever the result. <code>0</code> records nothing</td>
</tr>
</tbody></table>
<ul>
<li>Every age must be positive and <code>MaxEntriesPerJob</code> must not be negative, or the host fails at startup.</li>
<li><code>TimeSpan.MaxValue</code> keeps a result for good, within <code>MaxEntriesPerScheduler</code>.</li>
<li>Both histories apply all five. The <a href="#/quartz-4.x/tutorial/job-stores#execution-history-in-the-database">database history</a>
applies them by a sweep; its reads apply only the longest age.</li>
</ul>
<h2 id="record-a-run-s-input">Record a run's input</h2>
<p>From 4.4, the history can keep each run's input, so a failure can be run again with it:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartzExecutionHistory(options =&gt;
{
    // Off by default: an input can hold secrets, and the history keeps it as plain text.
    options.RecordInput = true;
    options.MaxInputBytes = 64 * 1024;
});</code></pre>
<table>
<thead>
<tr>
<th><code>ExecutionHistoryOptions</code></th>
<th>Default</th>
<th>What</th>
</tr>
</thead>
<tbody><tr>
<td><code>RecordInput</code></td>
<td><code>false</code></td>
<td>Keep the run's input: the string under <code>SchedulerConstants.JobInput</code></td>
</tr>
<tr>
<td><code>MaxInputBytes</code></td>
<td>16 KB</td>
<td>The most UTF-8 bytes kept. Over it, nothing is kept and <code>InputTooLarge</code> is <code>true</code></td>
</tr>
</tbody></table>
<ul>
<li>The input is what <code>ScheduleJob&lt;TJob, TInput&gt;</code> and <code>UsingInput</code> store. The rest of the job data map is not kept.</li>
<li>The trigger's input wins over the job's, as it did for the run.</li>
<li>The history keeps it as plain text. It is never logged.</li>
<li><code>GetExecution</code> carries <code>Input</code>. A listing may leave it out; the database history and the HTTP API do.</li>
<li>The database history needs the 4.4 migration's <code>JOB_INPUT</code> and <code>JOB_INPUT_TOO_LARGE</code>. See
<a href="#/database/schema-changes#the-input-columns">The input columns</a>.</li>
</ul>
<p>Run a failure again with its input, as the dashboard's <em>Run again</em> does:</p>
<pre data-lang="csharp"><code>ExecutionHistoryEntry? failed = await history.GetExecution(scheduler.SchedulerName, entryId);
if (failed is null)
{
    return;
}

// The input is the string the scheduler stored, so it goes back as it is. No input: the job's own data.
JobDataMap? data = failed.Input is { } input ? new JobDataMap { [SchedulerConstants.JobInput] = input } : null;
await scheduler.TriggerJob(new JobKey(failed.JobName, failed.JobGroup), data);</code></pre>
<p>The job must still be stored. A job without <code>StoreDurably()</code> is deleted with its last trigger, so running a
spent one-off again throws <code>JobPersistenceException</code>: <em>The job (…) referenced by the trigger does not exist.</em>
Store a job you expect to run again with <code>StoreDurably()</code>; <code>ScheduleJob&lt;TJob, TInput&gt;</code> already stores its job
durably.</p>
<h2 id="reach-the-history">Reach the history</h2>
<p><code>scheduler.GetExecutionHistoryStore()</code> hands out the store the scheduler's recorder writes (4.11). The reads on this
page go through it:</p>
<pre data-lang="csharp"><code>// The store the scheduler's recorder writes, or null when the scheduler keeps no history.
IExecutionHistoryStore? history = await scheduler.GetExecutionHistoryStore(cancellationToken);
if (history is null)
{
    return;
}

// The store can hold other schedulers' rows, so every read names this one.
PagedResult&lt;ExecutionHistoryEntry&gt; latest = await history.QueryExecutions(
    new ExecutionHistoryQuery { SchedulerName = scheduler.SchedulerName, Take = 20 },
    cancellationToken);</code></pre>
<table>
<thead>
<tr>
<th>The scheduler</th>
<th>Answers</th>
</tr>
</thead>
<tbody><tr>
<td>With <code>AddQuartzExecutionHistory()</code>; under <code>QuartzSchedulerBuilder</code>, <code>q.Services.AddQuartzExecutionHistory()</code></td>
<td>The in-memory history, the store the scheduler's container resolves</td>
</tr>
<tr>
<td>With <code>UsePersistentStore(store =&gt; store.UseExecutionHistory())</code></td>
<td>The <a href="#/quartz-4.x/tutorial/job-stores#execution-history-in-the-database">database history</a>: every node's rows. With <code>UseClusterObserver()</code> as well, one that <a href="#/quartz-4.x/tutorial/job-stores#a-process-that-only-reads">only reads</a></td>
</tr>
<tr>
<td>Reached over HTTP or through a dashboard agent</td>
<td>A reader of the host's history. Its writers throw <code>NotSupportedException</code></td>
</tr>
<tr>
<td>A cluster target in the dashboard</td>
<td>The member it prefers. A target held across a re-election keeps its old member's</td>
</tr>
<tr>
<td>A window onto a store the dashboard attached</td>
<td>The history the dashboard reads for it, which <a href="#/quartz-4.x/tutorial/job-stores#a-process-that-only-reads">only reads</a>, when attached with <code>UseExecutionHistory()</code>; otherwise <code>null</code></td>
</tr>
<tr>
<td>No recorder, <code>MaxEntriesPerScheduler = 0</code>, or an <code>IScheduler</code> of your own</td>
<td><code>null</code></td>
</tr>
</tbody></table>
<ul>
<li>It is the history <code>GetJobHealth</code>, <code>TriggerJobAndWait</code>, the dashboard and the HTTP API read: one history, whoever asks.</li>
<li>Name <code>scheduler.SchedulerName</code> in every query. The in-memory history keeps every scheduler of the container in one
store, and the database history every scheduler of the database.</li>
<li>Do not write to it. A row added there is read as a run the scheduler made, by the job's status, <code>GetJobHealth</code> and
the health check.<ul>
<li>A cluster observer's or a dashboard window's database history refuses the write with <code>NotSupportedException</code>:
it <a href="#/quartz-4.x/tutorial/job-stores#a-process-that-only-reads">only reads</a>.</li>
<li>On any other process, started or not, a write to the database history starts this process's
<a href="#/quartz-4.x/operations#who-sweeps-the-execution-history">sweep</a> of the shared tables, by its own
<code>ExecutionHistoryOptions</code>, 24 hours by default, which may delete rows the nodes still keep.</li>
</ul>
</li>
<li>Do not dispose it: the recorder writes to it until the container is disposed.</li>
<li>The injected <code>IScheduler</code> builds its scheduler first if nothing has.</li>
</ul>
<h2 id="read-a-job-s-status">Read a job's status</h2>
<pre data-lang="csharp"><code>JobRunStatus? status = await history.GetJobRunStatus(schedulerName, new JobKey("release-stale", "billing"));
if (status is { ConsecutiveFailures: &gt; 0 })
{
    Console.WriteLine($"failing {status.ConsecutiveFailures}x since {status.LastSucceededAtUtc}: {status.LastFailureMessage}");
}

PagedResult&lt;JobRunStatus&gt; failing = await history.QueryJobRunStatuses(
    new JobRunStatusQuery { SchedulerName = schedulerName, Failing = true });</code></pre>
<table>
<thead>
<tr>
<th><code>JobRunStatus</code></th>
<th>What</th>
</tr>
</thead>
<tbody><tr>
<td><code>LastFiredAtUtc</code>, <code>LastResult</code>, <code>LastDuration</code>, <code>LastSummary</code>, <code>LastEntryId</code>, <code>LastSchedulerInstanceId</code></td>
<td>The run that fired latest</td>
</tr>
<tr>
<td><code>LastSucceededAtUtc</code></td>
<td>The latest <code>Succeeded</code> or <code>Skipped</code> run</td>
</tr>
<tr>
<td><code>LastFailedAtUtc</code>, <code>LastFailureMessage</code></td>
<td>The latest <code>Failed</code> run, retried or not: its <code>ExceptionMessage</code>, else its summary</td>
</tr>
<tr>
<td><code>ConsecutiveFailures</code></td>
<td>Occurrences in a row that failed for good. A success resets it; <code>Cancelled</code> and a retried failure leave it</td>
</tr>
<tr>
<td><code>RunCount</code>, <code>FailureCount</code></td>
<td>Every run; occurrences that failed for good</td>
</tr>
<tr>
<td><code>FirstFiredAtUtc</code></td>
<td>The earliest run recorded</td>
</tr>
</tbody></table>
<ul>
<li>A status is folded from each row as it is recorded, so it outlives trimming.</li>
<li>A run that completes after a later-fired run is counted. It does not change the <code>Last*</code> run fields or
<code>ConsecutiveFailures</code>.</li>
<li><code>JobRunStatusQuery</code> pages by job group, then name. <code>Failing = true</code> lists <code>ConsecutiveFailures &gt; 0</code>;
<code>Jobs</code> names the jobs.</li>
</ul>
<table>
<thead>
<tr>
<th>Store</th>
<th>Statuses</th>
</tr>
</thead>
<tbody><tr>
<td>In-memory history</td>
<td>At most <code>MaxEntriesPerScheduler</code> per scheduler. The job that ran longest ago goes first</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/tutorial/job-stores#execution-history-in-the-database">Database history</a></td>
<td>One per job, in <code>QRTZ_JOB_STATUS</code>, committed with each row. Deleted once its job is gone and its last run is older than the longest age</td>
</tr>
<tr>
<td>The one <a href="#/quartz-4.x/packages/http-client"><code>AddQuartzHttpClient</code></a> registers</td>
<td>The host's, when it is 4.4 or later and its store keeps them; otherwise <code>NotSupportedException</code></td>
</tr>
<tr>
<td>An <code>IDashboardHistoryStore</code> of your own</td>
<td><code>NotSupportedException</code></td>
</tr>
</tbody></table>
<blockquote class="warn">
<p><strong>WARNING</strong>  One job run many times at once
The database history writes each run's row and its job's status in one transaction. Runs of one job
that complete at the same moment take turns on that job's status row, each holding it through its
commit, before its trigger completes. Measured on PostgreSQL with one job, 500 one-off firings and 10
workers: 113–248 firings a second with the row alone, 77–189 with the row and the status. With the
history off, or with runs spread over many jobs, nothing waits. See
<a href="#/quartz-4.x/operations#the-execution-history-s-status-row">The execution history's status row</a>.</p>
</blockquote>
<h2 id="read-a-trigger-s-status">Read a trigger's status</h2>
<p>From 4.9, the history keeps a <code>TriggerRunStatus</code> per trigger beside the job's: <code>JobRunStatus</code>'s members, keyed by
<code>Trigger</code>, folded by the same rule. One job with two schedules can then show one failing and one working.</p>
<pre data-lang="csharp"><code>// One read for every trigger a page lists, as the dashboard's Triggers listing makes it.
PagedResult&lt;TriggerRunStatus&gt; statuses = await history.QueryTriggerRunStatuses(new TriggerRunStatusQuery
{
    SchedulerName = schedulerName,
    Triggers = [new TriggerKey("hourly", "billing"), new TriggerKey("nightly", "billing")]
});

foreach (TriggerRunStatus status in statuses.Items)
{
    if (status.ConsecutiveFailures &gt; 0)
    {
        Console.WriteLine($"{status.Trigger} failing {status.ConsecutiveFailures}x: {status.LastFailureMessage}");
    }
}</code></pre>
<table>
<thead>
<tr>
<th>What it counts</th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td>The firings of the trigger's own key</td>
<td>A replace or reschedule under the same key keeps the status</td>
</tr>
<tr>
<td>Not a firing after which the trigger is finalized</td>
<td>A one-off's only firing and the last of a series leave none</td>
</tr>
<tr>
<td>Not a manual run, a backfill or a recovery</td>
<td>Each runs under a trigger of its own. A successful <em>Run again</em> clears the job's <code>ConsecutiveFailures</code>, not the trigger's</td>
</tr>
<tr>
<td>Not a 4.8 node's firings</td>
<td>During a rolling upgrade a status counts the 4.9 nodes' firings only</td>
</tr>
</tbody></table>
<ul>
<li><code>TriggerRunStatusQuery</code> pages by trigger group, then name. <code>Triggers</code> names the triggers; <code>Failing = true</code> lists
<code>ConsecutiveFailures &gt; 0</code>.</li>
</ul>
<table>
<thead>
<tr>
<th>Store</th>
<th>Statuses</th>
</tr>
</thead>
<tbody><tr>
<td>In-memory history</td>
<td>At most <code>MaxEntriesPerScheduler</code> per scheduler, counted apart from the job statuses. The trigger that ran longest ago goes first</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/tutorial/job-stores#execution-history-in-the-database">Database history</a></td>
<td>One per trigger, in <code>QRTZ_TRIGGER_STATUS</code>, committed with each row after the job's. Deleted once its trigger is gone and its last run is older than the longest age</td>
</tr>
<tr>
<td>The one <a href="#/quartz-4.x/packages/http-client"><code>AddQuartzHttpClient</code></a> registers</td>
<td>The host's, when it is 4.9 or later and its store keeps them; otherwise <code>NotSupportedException</code></td>
</tr>
<tr>
<td>An <code>IDashboardHistoryStore</code> of your own</td>
<td><code>NotSupportedException</code></td>
</tr>
</tbody></table>
<h2 id="filter-the-history">Filter the history</h2>
<pre data-lang="csharp"><code>PagedResult&lt;ExecutionHistoryEntry&gt; page = await history.QueryExecutions(new ExecutionHistoryQuery
{
    SchedulerName = schedulerName,
    Job = new JobKey("release-stale", "billing"),
    FiredFrom = since,
    Results = [JobRunResult.Failed, JobRunResult.Cancelled]
});

foreach (ExecutionHistoryEntry row in page.Items)
{
    // EffectiveResult answers for rows written before 4.4, which carry no Result.
    Console.WriteLine($"{row.FiredAtUtc:O} {row.EffectiveResult} {row.Summary} {row.MetricsJson}");
}</code></pre>
<table>
<thead>
<tr>
<th><code>ExecutionHistoryQuery</code></th>
<th>Matches</th>
</tr>
</thead>
<tbody><tr>
<td><code>Job</code></td>
<td>One job key, exactly</td>
</tr>
<tr>
<td><code>Trigger</code></td>
<td>One trigger key, exactly. From 4.6</td>
</tr>
<tr>
<td><code>FireInstanceId</code></td>
<td>One firing, exactly. From 4.6</td>
</tr>
<tr>
<td><code>FiredFrom</code></td>
<td>Fired at or after, inclusive</td>
</tr>
<tr>
<td><code>FiredBefore</code></td>
<td>Fired before, exclusive</td>
</tr>
<tr>
<td><code>Results</code></td>
<td><code>EffectiveResult</code> in the set. An empty set matches nothing</td>
</tr>
<tr>
<td><code>HasFailedItems</code></td>
<td>At least one failed item (<code>true</code>), or none (<code>false</code>), whatever the result. A row with no items is one of the others. From 4.10</td>
</tr>
</tbody></table>
<ul>
<li><code>MisfireHistoryQuery.Job</code> and, from 4.6, <code>MisfireHistoryQuery.Trigger</code> narrow the misfire feed the same way,
and <code>MisfireHistoryQuery.Reasons</code> to some <code>MisfireReason</code>s. An empty set matches nothing. A row a 4.2 node
wrote has no reason and matches <code>Missed</code>.</li>
<li>A cancelled run matches <code>FailedFinally = true</code>.</li>
</ul>
<h3 id="read-one-firing-s-outcome">Read one firing's outcome</h3>
<pre data-lang="csharp"><code>// fireInstanceId came from IJobExecutionContext.FireInstanceId, JobProgressChanged or QueryFireInstances.
PagedResult&lt;ExecutionHistoryEntry&gt; page = await history.QueryExecutions(new ExecutionHistoryQuery
{
    SchedulerName = schedulerName,
    FireInstanceId = fireInstanceId
});

if (page.Items.FirstOrDefault() is { } outcome)
{
    Console.WriteLine($"{outcome.EffectiveResult} after {outcome.Duration}: {outcome.Summary ?? outcome.ExceptionMessage}");
}</code></pre>
<ul>
<li>The row is written when the run ends. Before that, or once retention has trimmed it, the page is empty.</li>
<li>To wait for the row rather than poll for it, use <code>WaitForFiring</code> with the trigger's key; see
<a href="#/quartz-4.x/how-tos/one-off-job#trigger-it-and-wait-for-the-outcome">Trigger it and wait for the outcome</a>. Its <code>Outcome</code>
says what the scheduler saw, and <code>Execution.EffectiveResult</code> what the run achieved.</li>
<li>The <a href="#/quartz-4.x/tutorial/job-stores#execution-history-in-the-database">database history</a> seeks either lookup on
an index of its own from 4.6. A database created earlier gets them from the optional
<a href="#/database/schema-changes#version-4-6">4.6 migration</a>; without it, a lookup scans the scheduler's rows.</li>
</ul>
<h2 id="count-runs-over-time">Count runs over time</h2>
<p>From 4.4. One call counts every run a window holds, per bucket of fire time:</p>
<pre data-lang="csharp"><code>ExecutionStatistics statistics = await history.QueryExecutionStatistics(new ExecutionStatisticsQuery
{
    SchedulerName = schedulerName,
    Job = new JobKey("release-stale", "billing"),
    FiredFrom = since,
    BucketSize = TimeSpan.FromHours(1)
});

foreach (ExecutionStatisticsBucket bucket in statistics.Buckets)
{
    // One bucket per hour that holds a run, oldest first.
    Console.WriteLine($"{bucket.StartUtc:O} {bucket.RunCount} runs, {bucket.FailedCount} failed, p95 {bucket.P95Duration}");
}</code></pre>
<table>
<thead>
<tr>
<th><code>ExecutionStatisticsQuery</code></th>
<th>What</th>
</tr>
</thead>
<tbody><tr>
<td><code>SchedulerName</code></td>
<td>Required</td>
</tr>
<tr>
<td><code>SchedulerInstanceId</code>, <code>JobContains</code>, <code>TriggerContains</code>, <code>FailedFinally</code>, <code>Job</code>, <code>Trigger</code>, <code>FireInstanceId</code>, <code>FiredFrom</code>, <code>FiredBefore</code>, <code>Results</code></td>
<td>As on <code>ExecutionHistoryQuery</code>. <code>Trigger</code> and <code>FireInstanceId</code> from 4.6</td>
</tr>
<tr>
<td><code>JobGroup</code></td>
<td>One job group, exactly</td>
</tr>
<tr>
<td><code>BucketSize</code></td>
<td>Default one hour; at least <code>MinimumBucketSize</code>, one minute</td>
</tr>
</tbody></table>
<table>
<thead>
<tr>
<th><code>ExecutionStatisticsBucket</code></th>
<th>What</th>
</tr>
</thead>
<tbody><tr>
<td><code>StartUtc</code></td>
<td>A whole multiple of the bucket size: an hour starts on the hour, a day at midnight UTC</td>
</tr>
<tr>
<td><code>SucceededCount</code>, <code>FailedCount</code>, <code>CancelledCount</code>, <code>SkippedCount</code>, <code>RunCount</code></td>
<td>Runs by <code>EffectiveResult</code>. A retried failure counts as failed</td>
</tr>
<tr>
<td><code>P50Duration</code>, <code>P95Duration</code>, <code>MaxDuration</code></td>
<td>Over every run in the bucket, whatever its result</td>
</tr>
</tbody></table>
<ul>
<li>A bucket with no run is left out. <code>Buckets</code> is oldest first.</li>
<li>A percentile interpolates between the two runs either side of rank <code>(n - 1) * p</code>, as SQL's
<code>PERCENTILE_CONT</code> does. Every store gives the same answer.</li>
<li>The age bound applies, as it does to a listing.</li>
</ul>
<table>
<thead>
<tr>
<th>Store</th>
<th>How it counts</th>
</tr>
</thead>
<tbody><tr>
<td>In-memory history</td>
<td>Every row it holds</td>
</tr>
<tr>
<td><a href="#/quartz-4.x/tutorial/job-stores#execution-history-in-the-database">Database history</a>, PostgreSQL and Oracle</td>
<td>One <code>GROUP BY</code>; the percentiles are <code>PERCENTILE_CONT</code></td>
</tr>
<tr>
<td>Database history, SQL Server, MySQL, SQLite and Firebird</td>
<td>One statement; <code>ROW_NUMBER</code> returns at most five runs a bucket, and the store interpolates. Needs SQL Server 2012+, MySQL 8.0+, SQLite 3.25+ or Firebird 3+; an older server fails the read</td>
</tr>
<tr>
<td>The one <a href="#/quartz-4.x/packages/http-client"><code>AddQuartzHttpClient</code></a> registers</td>
<td>The host's store, through <a href="#/quartz-4.x/packages/http-api#run-statistics"><code>…/history/statistics</code></a>. <code>NotSupportedException</code> from a host before 4.4</td>
</tr>
<tr>
<td>A store of your own</td>
<td>The default: reads <code>QueryExecutions</code> 1,000 rows at a time, newest first, and stops at <code>ExecutionStatistics.DefaultRowLimit</code> (10,000) with <code>Truncated</code> set</td>
</tr>
</tbody></table>
<p>Measured on 1,000,000 rows over 30 days:</p>
<table>
<thead>
<tr>
<th>Read</th>
<th>PostgreSQL 15</th>
<th>SQL Server 2022</th>
<th>MySQL 8.0</th>
</tr>
</thead>
<tbody><tr>
<td>Whole scheduler, last 24 hours, by the hour</td>
<td>30 ms</td>
<td>140 ms</td>
<td>430 ms</td>
</tr>
<tr>
<td>Whole scheduler, 30 days, by the day</td>
<td>550 ms</td>
<td>155 ms</td>
<td>2.5 s</td>
</tr>
<tr>
<td>One job, 7 days, by 6 hours</td>
<td>2 ms</td>
<td>20 ms</td>
<td>10 ms</td>
</tr>
</tbody></table>
<h2 id="see-it-in-the-dashboard-and-over-http">See it in the dashboard and over HTTP</h2>
<table>
<thead>
<tr>
<th>Where</th>
<th>What</th>
</tr>
</thead>
<tbody><tr>
<td>History page</td>
<td>The result, the summary, a chip per metric and a <em>Manual</em> badge on each row, and from 4.10 a run's failed-item count. Filters for results, for one job or trigger, for a window and for the runs with failed items. A chart of runs over time. See <a href="#/quartz-4.x/packages/dashboard#execution-history-and-misfires">Execution history and misfires</a></td>
</tr>
<tr>
<td>Jobs page</td>
<td><em>Last run</em>, <em>Last success</em> and <em>failing ×N</em> per job, and from 4.10 <em>Succeeds within</em>. See <a href="#/quartz-4.x/packages/dashboard#job-run-status">Job run status</a></td>
</tr>
<tr>
<td>Overview, Job Detail</td>
<td>From 4.10, the jobs that <a href="#/quartz-4.x/how-tos/job-outcomes#jobs-that-need-attention">need attention</a>, and a <em>Health</em> panel. See <a href="#/quartz-4.x/packages/dashboard#job-health">Job health</a></td>
</tr>
<tr>
<td>Job Detail page</td>
<td>A <em>Runs</em> panel and the job's chart. <em>View execution history</em> opens that job's rows only</td>
</tr>
<tr>
<td>Execution page</td>
<td>The result, the summary, a table of the run's items, a table of metrics, <em>Manual</em>, the fire instance id and the input. <em>Run again</em> on a final failure, for a job <a href="#/quartz-4.x/how-tos/job-outcomes#record-a-run-s-input">still stored</a></td>
</tr>
<tr>
<td>HTTP API</td>
<td>The members on each row, <code>input</code> on one execution, the filters, the <code>…/history/job-status</code> routes and <code>…/history/statistics</code>. See <a href="#/quartz-4.x/packages/http-api#execution-history">Execution history</a></td>
</tr>
</tbody></table>
<pre data-lang="http"><code>GET /quartz-api/schedulers/QuartzScheduler/history/executions?jobGroup=billing&amp;jobName=release-stale&amp;results=Failed,Cancelled
GET /quartz-api/schedulers/QuartzScheduler/history/job-status?failing=true</code></pre>
<ul>
<li>A vetoed firing is listed only when <code>reasons</code> names <code>Vetoed</code>, so a 4.3 client can read the default listing.
The dashboard and <code>AddQuartzHttpClient</code> ask for it.</li>
<li>A scheduler in another process whose host is older than 4.4 has no statuses and cannot filter. The dashboard
leaves the columns out and says so on the History page.</li>
</ul>
<h2 id="jobs-that-need-attention">Jobs that need attention</h2>
<p><code>scheduler.GetJobHealth()</code> answers which jobs need attention, and why (4.10). The Quartz health check, the
dashboard, the HTTP API and MCP give the same answer.</p>
<table>
<thead>
<tr>
<th>Reason</th>
<th>When</th>
<th>Status</th>
</tr>
</thead>
<tbody><tr>
<td><code>Failing</code></td>
<td>The job's latest occurrences failed for the last time: <code>ConsecutiveFailures &gt; 0</code>. A run that reported <code>JobRunReport.Failed</code> counts</td>
<td><code>Degraded</code></td>
</tr>
<tr>
<td><code>TriggerInError</code></td>
<td>A trigger of the job is in <code>ERROR</code>: the scheduler or its store could not start a firing. One reason per trigger</td>
<td><code>Degraded</code></td>
</tr>
<tr>
<td><code>NoSuccessWithin</code></td>
<td>The job is held to a window, and its last success fired longer ago than the window</td>
<td>The window's status</td>
</tr>
</tbody></table>
<h3 id="declare-a-window-on-the-job">Declare a window on the job</h3>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    // Degraded once the reservations have not been released for two hours.
    q.AddJob&lt;ReleaseStaleReservationsJob&gt;(job =&gt; job
        .WithIdentity("release-stale", "billing")
        .StoreDurably()
        .RequireSuccessWithin(TimeSpan.FromHours(2)));
});</code></pre>
<ul>
<li><code>RequireSuccessWithin(within, status)</code> writes <code>QRTZ_SUCCESS_WITHIN</code> and <code>QRTZ_SUCCESS_WITHIN_STATUS</code> to the
job's data map, as strings. They travel with the stored job, so every node and reader sees the window. A 4.9 node
keeps them as data. No migration.</li>
<li><code>within</code> must be positive. <code>status</code> is <code>Degraded</code>, the default, or <code>Unhealthy</code>.</li>
<li><code>job.GetSuccessRequirement()</code> reads it back. A value that does not parse reads as no window.</li>
<li>A job that clears its own data map loses its window.</li>
</ul>
<h3 id="ask-which-jobs-need-attention">Ask which jobs need attention</h3>
<pre data-lang="csharp"><code>List&lt;JobHealth&gt; needAttention = await scheduler.GetJobHealth(cancellationToken: cancellationToken);
foreach (JobHealth job in needAttention)
{
    // Failing, TriggerInError for each trigger in ERROR, NoSuccessWithin once its window has passed.
    string why = string.Join(", ", job.Reasons.Select(reason =&gt; reason.Kind));
    Console.WriteLine($"{job.Job} is {job.Status}: {why}");
}</code></pre>
<table>
<thead>
<tr>
<th><code>JobHealthQuery</code></th>
<th>Default</th>
<th>What</th>
</tr>
</thead>
<tbody><tr>
<td><code>Jobs</code></td>
<td><code>null</code>: every job</td>
<td>The jobs to answer for. A selection reads their windows fresh</td>
</tr>
<tr>
<td><code>IncludeHealthy</code></td>
<td><code>false</code></td>
<td>Answer the jobs with nothing wrong too</td>
</tr>
</tbody></table>
<ul>
<li>Gravest first, then by group and name. Each job's <code>Reasons</code> are gravest first.</li>
<li>The window runs from <code>JobRunStatus.LastSucceededAtUtc</code>, on the scheduler's clock. A <code>Skipped</code> run is a success.</li>
<li>A job with no recorded success is judged from the first time this process evaluated it: per job, shared by every
reader of the scheduler in this process, the health check and the dashboard included. A job deleted and stored
again starts afresh once the index no longer holds it.</li>
<li>For every job, the windows come from an index each process reads again at most once a minute: 500 jobs a page,
each page's data maps in one read. A window declared on another node reaches that list within a minute. Nothing is
read until somebody asks.</li>
<li>The index is read on no caller's token. The first reader waits for it, and a reader cancelled stops waiting while
the reading goes on; after that, readers are answered from the last reading while the next is made.</li>
<li>The answer reads the statuses, the triggers in <code>ERROR</code> and the windows. It needs a history that keeps a status
per job; otherwise <code>NotSupportedException</code>.</li>
<li>A scheduler reached over HTTP or through a dashboard agent asks its host, which answers with its own requirements.
A host older than 4.10 is <code>NotSupportedException</code>.</li>
</ul>
<table>
<thead>
<tr>
<th>What</th>
<th>Whose</th>
</tr>
</thead>
<tbody><tr>
<td>Run statuses</td>
<td>The cluster's with <code>UseExecutionHistory()</code> on every node; each node's own with an in-memory history</td>
</tr>
<tr>
<td>Trigger states, declared windows</td>
<td>The store's</td>
</tr>
<tr>
<td><code>RequiredJobs</code>, first-evaluation instants</td>
<td>Each process's</td>
</tr>
</tbody></table>
<h3 id="the-health-check">The health check</h3>
<p>The Quartz <a href="#/quartz-4.x/packages/hosted-services-integration#health-checks">health check</a> reports the jobs it requires:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartzExecutionHistory();
builder.Services.AddHealthChecks().AddQuartz(options =&gt;
{
    // Degraded once the nightly report has not succeeded for 26 hours.
    options.RequireSuccessWithin(new JobKey("nightly-report", "reports"), TimeSpan.FromHours(26));

    // Unhealthy, so the node leaves the rotation, once the ledger has not closed for 90 minutes.
    options.RequireSuccessWithin(new JobKey("ledger-close", "billing"), TimeSpan.FromMinutes(90), HealthStatus.Unhealthy);
});</code></pre>
<table>
<thead>
<tr>
<th><code>RequiredJobOptions</code></th>
<th>Default</th>
<th>What</th>
</tr>
</thead>
<tbody><tr>
<td><code>Name</code>, <code>Group</code></td>
<td><code>Group</code>: <code>DEFAULT</code></td>
<td>The job</td>
</tr>
<tr>
<td><code>SucceededWithin</code></td>
<td>None; must be positive</td>
<td>How long ago its last success may have fired</td>
</tr>
<tr>
<td><code>Status</code></td>
<td><code>Degraded</code></td>
<td>What the check reports while the job is late. <code>Unhealthy</code> for a job that must never be late. <code>Healthy</code> is refused</td>
</tr>
</tbody></table>
<ul>
<li>A job is required when <code>RequiredJobs</code> names it, or when it <a href="#/quartz-4.x/how-tos/job-outcomes#declare-a-window-on-the-job">declares a window</a>. A
<code>RequiredJobs</code> entry wins over the job's own window.</li>
<li>A required job is judged as <code>GetJobHealth</code> judges it: failing or a trigger in <code>ERROR</code> is <em>Degraded</em> inside its
window too, and a passed window is its <code>Status</code>. A job with no requirement never moves the check.</li>
<li>The check reports the worst of the scheduler's own verdict and each required job's status. It does not read
the jobs of a scheduler that is already <em>unhealthy</em>. It does read them in standby.</li>
<li>The message names the gravest job, says what is wrong with it, and counts the others. The data has one entry per
required job that needs attention, keyed <code>&lt;group&gt;.&lt;name&gt;</code>: <code>lastSucceededAtUtc</code> (or <code>never</code>),
<code>consecutiveFailures</code>, <code>succeededWithin</code> and <code>reasons</code>, the kinds by name.</li>
<li>Every check reads the required jobs' statuses in one call, and the triggers in <code>ERROR</code> in one more.</li>
<li>The check never waits for the index: until its first reading has finished, it judges <code>RequiredJobs</code> alone, so a
liveness probe is not held by a first scan of a large store. <code>GetJobHealth</code> and the dashboard wait for it.</li>
<li><code>ReadDeclaredWindows = false</code> limits the check to <code>RequiredJobs</code>: it reads nothing of the stored jobs, so no index
scan runs for the check. Turn it off on a store of tens of thousands of jobs when the windows are configured.</li>
<li>A job given twice keeps the later entry. <code>RequireSuccessWithin</code> replaces the earlier one.</li>
<li>A check on an <code>AddQuartzHttpClient</code> scheduler judges in its own process over the proxy's reads. Its answer can
differ from the host's when the two are configured differently.</li>
</ul>
<p>The statuses come from the execution history, which must keep them: see the table under
<a href="#/quartz-4.x/how-tos/job-outcomes#read-a-job-s-status">Read a job's status</a>.</p>
<table>
<thead>
<tr>
<th>The scheduler's history</th>
<th>Result</th>
</tr>
</thead>
<tbody><tr>
<td>None</td>
<td>The host fails at startup, naming <code>AddQuartzExecutionHistory()</code> and <code>UsePersistentStore(store =&gt; store.UseExecutionHistory())</code></td>
</tr>
<tr>
<td>Its status read throws <code>NotSupportedException</code></td>
<td>The host fails at startup, with the store's reason</td>
</tr>
<tr>
<td>A remote host older than 4.4, through <code>AddQuartzHttpClient</code></td>
<td>The check reports <em>unhealthy</em>, with the host's reason. Startup cannot tell</td>
</tr>
<tr>
<td>None, or no status, with no <code>RequiredJobs</code></td>
<td>Windows the jobs declare are left out, and <a href="#/quartz-4.x/log-events">event <code>4037</code></a> is logged once. The jobs are read for this once per process, not once a minute. A check cannot know of a declared window before the scheduler stores it</td>
</tr>
</tbody></table>
<p><code>RequiredJobs</code> binds from configuration. A <code>TimeSpan</code> is <code>d.hh:mm:ss</code>, so 26 hours is <code>1.02:00:00</code>:</p>
<pre data-lang="json"><code>{
  "HealthChecks": {
    "Quartz": {
      "RequiredJobs": [
        { "Name": "nightly-report", "Group": "reports", "SucceededWithin": "1.02:00:00" },
        { "Name": "ledger-close", "Group": "billing", "SucceededWithin": "01:30:00", "Status": "Unhealthy" }
      ]
    }
  }
}</code></pre>
<p>Bind it with <code>services.Configure&lt;QuartzHealthCheckOptions&gt;(configuration.GetSection("HealthChecks:Quartz"))</code>,
or under the scheduler's name for a named scheduler.</p>
<h2 id="a-history-store-of-your-own">A history store of your own</h2>
<ul>
<li>Keep <code>Result</code>, <code>Summary</code>, <code>MetricsJson</code>, <code>Manual</code>, <code>FireInstanceId</code>, <code>Input</code> and <code>InputTooLarge</code> on the rows
you store, and from 4.10 <code>Items</code>, <code>ItemCount</code> and <code>FailedItemCount</code>. The recorder sets them, the items already
fitted to their 16 KB. Return <code>Input</code> and <code>Items</code> from <code>GetExecution</code>; a listing may leave them out.</li>
<li>Apply <code>HasFailedItems</code> (4.10). A store that ignores it answers the History page's <em>With failed items</em> filter with
every row.</li>
<li>Apply the filters above, <code>MisfireHistoryQuery.Job</code>, <code>Trigger</code> and <code>Reasons</code>. A store that ignores <code>Trigger</code>
or <code>FireInstanceId</code> answers a lookup with every row.</li>
<li>Count only <code>MisfireReason.Missed</code> rows in <code>CountMisfires</code>.</li>
<li><code>QueryJobRunStatuses</code> and <code>GetJobRunStatus</code> are default interface members. The first throws
<code>NotSupportedException</code>; the second asks the first for one job. Implement <code>QueryJobRunStatuses</code> to keep
a status beside the rows, updated as each row is recorded.</li>
<li><code>QueryTriggerRunStatuses</code>, from 4.9, is a default interface member that throws <code>NotSupportedException</code>, and the
dashboard's Triggers listing then leaves its <em>Last run</em> column out. Your store decides which firings it folds;
the recorder does not tell it whether a firing finalized its trigger.</li>
<li><code>QueryExecutionStatistics</code> is a default interface member that counts through <code>QueryExecutions</code>, up to
10,000 rows. Implement it to count where the rows are kept. See <a href="#/quartz-4.x/how-tos/job-outcomes#count-runs-over-time">Count runs over time</a>.</li>
</ul>
`
})
