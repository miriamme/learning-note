// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/how-tos/job-template", {
  ko: `<p>문서의 권장 사항 1 일 클래스, 복사 및 잘라.</p>
<pre data-lang="csharp"><code>// one job definition at a time: a second firing waits for the one in progress
[DisallowConcurrentExecution]
public sealed class SampleJob : IJob
{
    // a public key that is easy to reference from configuration and from maintenance code;
    // the group is what lets you address a set of jobs at once, e.g. pause everything in "integration"
    public static readonly JobKey Key = new("sample-job", "examples");

    // the job is resolved from the container for every firing, in a scope of its own,
    // so scoped dependencies are safe to take here
    private readonly IOrderService orders;
    private readonly ILogger&lt;SampleJob&gt; logger;

    public SampleJob(IOrderService orders, ILogger&lt;SampleJob&gt; logger)
    {
        this.orders = orders;
        this.logger = logger;
    }

    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        if (context.RefireCount &gt; 10)
        {
            // we might not ever succeed!
            // maybe log a warning, throw another type of error, inform the engineer on call
            logger.LogWarning("{JobKey} has refired {Count} times; giving up", Key, context.RefireCount);
            return;
        }

        try
        {
            // read configuration from the merged map: the job's own data, with this trigger's on top
            string? region = context.MergedJobDataMap.GetString("region");

            // ... do work — and forward the cancellation token, so an interrupt
            // or a shutdown can actually stop the job
            int processed = await orders.Process(region, cancellationToken);

            // anything a listener, the history plugin or a chained job should see
            context.Result = processed;
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            // the scheduler asked the job to stop; let the cancellation flow
            throw;
        }
        catch (Exception ex)
        {
            // do you want the job to refire?
            throw new JobExecutionException(ex) { RefireImmediately = true };
        }
    }
}</code></pre>
<ul>
<li><p><strong>[DisallowConcurrentExecution]</strong>은 일 정의에 따라 적용되며, 클래스당는 두 가지 일 세부 사항이 여전히 같은 클래스의 두 가지 일 세부 정보를 운영하고 있습니다. 을 떠나 작업에 대한 안전에 오버랩. 같은 행을 쓰는 작업은 보통은 아닙니다.</p>
</li>
<li><p><strong>JobExecutionException</strong>은 <code>Execute</code>에서 던져지는 예외입니다. 이 지시어는 init-only 속성입니다.</p>
<ul>
<li><code>RefireImmediately</code>는 동일한 발포를 다시 실행합니다.</li>
<li><code>UnscheduleFiringTrigger</code>은 다시 실행에서이 트리거를 중지합니다. <code>UnscheduleAllTriggers</code>는 작업의 모든 트리거를 중지.</li>
</ul>
<p>다른 예외는 붙잡고, 기록된, <code>JobExecutionProcessException</code>로 스케줄러 청취를 보고하고 그 깃발 세트의 아무도를 가진 <code>JobExecutionException</code>에서 감싸기 위하여 보고됩니다. 실패가 눈에 띄고, 일정은 위에 나옵니다.</p>
</li>
<li><p><strong>취소 토큰</strong>은 <code>context.CancellationToken</code>과 동일합니다. 앞으로도 작업이나 <code>Interrupt</code> 통화가 작동을 기다리는 폐쇄가 없습니다.</p>
</li>
<li><p><strong>context.Result</strong>은 실행 상황에 저장하고 작업 반환 후 작업 리스너에게 전달됩니다. 그것은 지속되지 않습니다.</p>
</li>
</ul>
`,
  en: `<p>The documentation's recommendations in one job class, to copy and cut down.</p>
<pre data-lang="csharp"><code>// one job definition at a time: a second firing waits for the one in progress
[DisallowConcurrentExecution]
public sealed class SampleJob : IJob
{
    // a public key that is easy to reference from configuration and from maintenance code;
    // the group is what lets you address a set of jobs at once, e.g. pause everything in "integration"
    public static readonly JobKey Key = new("sample-job", "examples");

    // the job is resolved from the container for every firing, in a scope of its own,
    // so scoped dependencies are safe to take here
    private readonly IOrderService orders;
    private readonly ILogger&lt;SampleJob&gt; logger;

    public SampleJob(IOrderService orders, ILogger&lt;SampleJob&gt; logger)
    {
        this.orders = orders;
        this.logger = logger;
    }

    public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
    {
        if (context.RefireCount &gt; 10)
        {
            // we might not ever succeed!
            // maybe log a warning, throw another type of error, inform the engineer on call
            logger.LogWarning("{JobKey} has refired {Count} times; giving up", Key, context.RefireCount);
            return;
        }

        try
        {
            // read configuration from the merged map: the job's own data, with this trigger's on top
            string? region = context.MergedJobDataMap.GetString("region");

            // ... do work — and forward the cancellation token, so an interrupt
            // or a shutdown can actually stop the job
            int processed = await orders.Process(region, cancellationToken);

            // anything a listener, the history plugin or a chained job should see
            context.Result = processed;
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            // the scheduler asked the job to stop; let the cancellation flow
            throw;
        }
        catch (Exception ex)
        {
            // do you want the job to refire?
            throw new JobExecutionException(ex) { RefireImmediately = true };
        }
    }
}</code></pre>
<ul>
<li><p><strong><code>[DisallowConcurrentExecution]</code></strong> applies per job definition, not per class: two job details of the
same class still run side by side. Leave it off for a job that is safe to overlap. A job that writes the
same rows every run usually is not.</p>
</li>
<li><p><strong><code>JobExecutionException</code></strong> is the exception to throw from <code>Execute</code>. Its directives are init-only
properties:</p>
<ul>
<li><code>RefireImmediately</code> re-runs the same firing.</li>
<li><code>UnscheduleFiringTrigger</code> stops this trigger from firing again; <code>UnscheduleAllTriggers</code> stops every
trigger of the job.</li>
</ul>
<p>Any other exception is caught, logged, reported to scheduler listeners as a
<code>JobExecutionProcessException</code> and wrapped in a <code>JobExecutionException</code> with none of those flags set.
The failure is visible, and the schedule carries on.</p>
</li>
<li><p><strong>The cancellation token</strong> is the same one as <code>context.CancellationToken</code>. Forward it, or neither a
shutdown that waits for jobs nor an <code>Interrupt</code> call reaches the work.</p>
</li>
<li><p><strong><code>context.Result</code></strong> is stored on the execution context and passed to job listeners after the job
returns. It is not persisted.</p>
</li>
</ul>
`
})
