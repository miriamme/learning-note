// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/log-events", {
  ko: `<p>모든 메시지 <code>Quartz.NET</code> 쓰기 안정적인 이벤트 ID를 수행. id는 연산자 필터, 경고 및 대시보드가 무엇인지: 메시지는 재검토 될 수 있고 템플릿은 placeholder를 얻을 수 있지만, 같은 이벤트를 의미하기 전에 온 ID. 이 페이지는 배송하는 모든 ID이므로 로그인의 라인은 추측하지 않고도 볼 수 있습니다.</p>
<p>Ids는 범위에서 할당됩니다, 포장 당 1 세트, 그래서 동일한 과정에 적재된 2개의 Quartz 포장은 ID가 의미하는 무슨에 관하여 결코 disagree하지 않습니다:</p>
<table>
<thead>
<tr>
<th>Range</th>
<th>패키지</th>
<th>지역 설명</th>
</tr>
</thead>
<tbody><tr>
<td>1000–1999</td>
<td>Quartz</td>
<td>스케줄러 코어</td>
</tr>
<tr>
<td>2000–2999</td>
<td>Quartz</td>
<td>in-memory 저장소에</td>
</tr>
<tr>
<td>3000–3499</td>
<td>Quartz</td>
<td>ADO.NET 저장소</td>
</tr>
<tr>
<td>3500–3599</td>
<td>Quartz</td>
<td>클러스터링</td>
</tr>
<tr>
<td>3600–3699</td>
<td>Quartz</td>
<td>misfire 취급</td>
</tr>
<tr>
<td>3700–3799</td>
<td>Quartz</td>
<td>lock 핸들러</td>
</tr>
<tr>
<td>4000–4999</td>
<td>Quartz</td>
<td>구성, 의존성 주입 및 호스팅</td>
</tr>
<tr>
<td>5000–5999</td>
<td>Quartz</td>
<td>일관 작업, 유형 선적, 트리거, 달력 및 유틸리티</td>
</tr>
<tr>
<td>6000–6999</td>
<td><code>Quartz.Plugins</code></td>
<td>플러그인</td>
</tr>
<tr>
<td>7000–7999</td>
<td><code>Quartz.Jobs</code></td>
<td>작업</td>
</tr>
<tr>
<td>8000–8999</td>
<td><code>Quartz.Extensions.Redis</code></td>
<td>Redis</td>
</tr>
<tr>
<td>9000–9099</td>
<td><code>Quartz.AspNetCore</code></td>
<td>HTTP API를 제공합니다.</td>
</tr>
<tr>
<td>9100–9199</td>
<td><code>Quartz.Dashboard</code></td>
<td>대시보드</td>
</tr>
<tr>
<td>9200–9299</td>
<td><code>Quartz.HttpClient</code></td>
<td>HTTP 클라이언트</td>
</tr>
<tr>
<td>10000–10099</td>
<td><code>Quartz.Weasel</code></td>
<td>Weasel schema 관리, 모든 방언 패키지에 대 한</td>
</tr>
</tbody></table>
<p>Quartz는 <code>Microsoft.Extensions.Logging</code>을 통해 로그를 기록하고 <code>Error</code> 위의 아무것도 쓰지 않습니다. 그래서 <code>LogLevel.Critical</code>는 Quartz가 아닙니다. 이미 구성된 애플리케이션을 사용하는 호스트에서 독립 스케줄러는 <code>LogProvider.SetLogProvider(loggerFactory)</code>로 로그인하는 곳을 알려줍니다. <a href="#/quartz-4.x/packages/opentelemetry-integration#logging">Observability</a>를 참조하십시오.</p>
<blockquote>
<p>id <code>ILoggerFactory</code>의 자신의 필터로 필터링 카테고리와 레벨에 의해 선택, id에 의해하지, 그래서 id에 필터링은 로깅 제공 업체의 작업입니다 - Serilog의 <code>EventId.Id</code> 속성, <code>OpenTelemetry</code> 로그 프로세서, 또는 어떤 로그를 수집하는 쿼리. 카테고리는 각 이벤트 소스의 이름을 아래 표하는 이유가 설명하는 유형입니다.</p>
</blockquote>
<h2 id="every-event">모든 이벤트</h2>
<p>스냅샷에서 생성된 로그 카탈로그 테스트가 계속 유지되므로, 이 테이블은 패키지가 방출되는 것을 막을 수 없습니다. 이벤트 추가, 한 개를 재발하거나 메시지를 다시 식별하는 것은 <code>src/*/Verify/LogEventCatalogTest_*.verified.txt</code>의 검토 된 디프, <code>dotnet fallout DocsLogEvents</code>는이 페이지를 따라 가져옵니다.</p>
<p>템플릿의 <code>{Placeholder}</code>은 구조화로 속성이며, 그 이름은 구조화 된 싱크 레코드입니다. 이는 텍스트에 일치 할 수 있는 메시지의 모양에 일치시키는 것이 아니라 메시지의 모양에 매칭하는 것입니다.</p>
<table>
<thead>
<tr>
<th>Id</th>
<th>레벨</th>
<th>패키지</th>
<th>Message template</th>
</tr>
</thead>
<tbody><tr>
<td>1000</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"JobFactory set to: {Value}"</code></td>
</tr>
<tr>
<td>1001</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Quartz Scheduler created"</code></td>
</tr>
<tr>
<td>1002</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Scheduler {SchedulerIdentifier} started."</code></td>
</tr>
<tr>
<td>1003</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Unable to start scheduler after startup delay."</code></td>
</tr>
<tr>
<td>1004</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Scheduler {SchedulerIdentifier} paused."</code></td>
</tr>
<tr>
<td>1005</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Scheduler {SchedulerIdentifier} shutting down."</code></td>
</tr>
<tr>
<td>1006</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Scheduler {SchedulerIdentifier} gave up waiting for its running jobs, which are still executing. Their job store updates may not complete, and the store is about to be shut down under them."</code></td>
</tr>
<tr>
<td>1007</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Scheduler {SchedulerIdentifier} Shutdown complete."</code></td>
</tr>
<tr>
<td>1008</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Error while notifying SchedulerListener of error"</code></td>
</tr>
<tr>
<td>1009</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"  Original error (for notification) was: {Message}"</code></td>
</tr>
<tr>
<td>1010</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Error while notifying SchedulerListener of unscheduled job. Trigger={TriggerKey}"</code></td>
</tr>
<tr>
<td>1011</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Error while notifying SchedulerListener of paused group: {Group}"</code></td>
</tr>
<tr>
<td>1012</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Error while notifying SchedulerListener of trigger in error state. Trigger={TriggerKey}"</code></td>
</tr>
<tr>
<td>1013</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Error while notifying SchedulerListener of job triggers in error state. Job={JobKey}"</code></td>
</tr>
<tr>
<td>1014</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Error while notifying SchedulerListener of paused trigger. Trigger={TriggerKey}"</code></td>
</tr>
<tr>
<td>1015</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Error while notifying SchedulerListener of resumed trigger. Trigger={TriggerKey}"</code></td>
</tr>
<tr>
<td>1016</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Error while notifying SchedulerListener of paused job. Job={JobKey}"</code></td>
</tr>
<tr>
<td>1017</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Error while notifying SchedulerListener of resumed job: {JobKey}"</code></td>
</tr>
<tr>
<td>1018</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Error while notifying SchedulerListener of resumed group: {Group}"</code></td>
</tr>
<tr>
<td>1019</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Error while notifying SchedulerListener of {Action}"</code></td>
</tr>
<tr>
<td>1020</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Scheduler {SchedulerIdentifier} is shutting down with {ExecutingJobCount} job(s) still executing, and is not waiting for them. Pass waitForJobsToComplete: true (or set QuartzHostedServiceOptions.WaitForJobsToComplete) to let them finish; ShutdownJobInterruption is {ShutdownJobInterruption}, which decides whether they are asked to stop rather than simply abandoned."</code></td>
</tr>
<tr>
<td>1021</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Something is subscribed to the DiagnosticListener named '{DiagnosticListenerName}', which Quartz 3.x published on and 4.x does not. Nothing will arrive there. 4.x emits spans on ActivitySource("{ActivitySourceName}") and metrics on Meter("{MeterName}") -- subscribe with AddSource(QuartzInstrumentation.ActivitySourceName) and AddMeter(QuartzInstrumentation.MeterName), and drop OpenTelemetry.Instrumentation.Quartz, which emits nothing here."</code></td>
</tr>
<tr>
<td>1030</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Batch acquisition of {TriggerCount} triggers"</code></td>
</tr>
<tr>
<td>1031</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"quartzSchedulerThreadLoop: RuntimeException {Message}"</code></td>
</tr>
<tr>
<td>1032</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"DbException while firing trigger {Trigger}"</code></td>
</tr>
<tr>
<td>1033</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"ThreadPool.TryRun() returned false due to scheduler shutdown, completing trigger"</code></td>
</tr>
<tr>
<td>1034</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"ThreadPool.TryRun() returned false"</code></td>
</tr>
<tr>
<td>1035</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Runtime error occurred in main trigger firing loop."</code></td>
</tr>
<tr>
<td>1036</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Error releasing acquired trigger '{TriggerKey}' {Context}"</code></td>
</tr>
<tr>
<td>1037</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Interrupting fire instance {FireInstanceId} of trigger {TriggerKey}: a new firing of it is starting, and its overlap policy is CancelPrevious"</code></td>
</tr>
<tr>
<td>1038</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Could not interrupt fire instance {FireInstanceId} of trigger {TriggerKey} for its CancelPrevious overlap policy; it runs on beside the new firing"</code></td>
</tr>
<tr>
<td>1039</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Interrupting fire instance {FireInstanceId} of job {JobKey}: another node asked for it through the job store"</code></td>
</tr>
<tr>
<td>1040</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Could not read the interrupt requests of this node's firings; they are read again after the next check-in"</code></td>
</tr>
<tr>
<td>1050</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Calling Execute on job {JobKey}"</code></td>
</tr>
<tr>
<td>1051</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Job {JobDetailKey} was cancelled"</code></td>
</tr>
<tr>
<td>1052</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Job {JobDetailKey} threw a JobExecutionException: "</code></td>
</tr>
<tr>
<td>1053</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Job {JobDetailKey} threw an unhandled Exception: "</code></td>
</tr>
<tr>
<td>1054</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Trigger instruction : {InstructionCode}"</code></td>
</tr>
<tr>
<td>1055</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Rescheduling trigger to reexecute"</code></td>
</tr>
<tr>
<td>1056</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Job of trigger {TriggerKey} failed; retry {Attempt} of {MaxAttempts} scheduled for {RetryTimeUtc}"</code></td>
</tr>
<tr>
<td>1057</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Job of trigger {TriggerKey} failed after {Attempt} of {MaxAttempts} retries; the occurrence is over and the trigger keeps its ordinary schedule"</code></td>
</tr>
<tr>
<td>1058</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Could not record the progress of fire instance {FireInstanceId} of job {JobKey}; the job carries on"</code></td>
</tr>
<tr>
<td>1059</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"The metrics job {JobKey} reported were not recorded: as JSON they come to more than {MaxLength} characters"</code></td>
</tr>
<tr>
<td>1060</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"The metrics job {JobKey} reported were not recorded: writing metric {MetricName} threw"</code></td>
</tr>
<tr>
<td>1061</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Job listener {ListenerName} threw while hearing the progress of fire instance {FireInstanceId} of job {JobKey}; the job carries on"</code></td>
</tr>
<tr>
<td>1062</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Job of trigger {TriggerKey} failed after {Attempt} of {MaxAttempts} retries under an inherited retry policy, and the next retry had no room before the trigger's next occurrence or end; the trigger keeps its ordinary schedule"</code></td>
</tr>
<tr>
<td>1063</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"The items job {JobKey} reported were not recorded: reading them threw"</code></td>
</tr>
<tr>
<td>1070</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Initialized Scheduler Signaller of type: {Type}"</code></td>
</tr>
<tr>
<td>1071</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Error notifying listeners of trigger misfire."</code></td>
</tr>
<tr>
<td>1072</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Error notifying listeners of a skipped trigger firing."</code></td>
</tr>
<tr>
<td>1080</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"{Message} (scheduler: {SchedulerName})"</code></td>
</tr>
<tr>
<td>1081</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"{Message} (scheduler: {SchedulerName}, trigger: {TriggerKey}, job: {JobKey}, fire instance: {FireInstanceId})"</code></td>
</tr>
<tr>
<td>1090</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Job {JobKey} exceeded the {Budget} it was allowed; interrupting fire instance {FireInstanceId}"</code></td>
</tr>
<tr>
<td>1091</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Job {JobKey} finished before the interrupt its timeout asked for reached fire instance {FireInstanceId}"</code></td>
</tr>
<tr>
<td>1092</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Interrupting timed out job {JobKey}, fire instance {FireInstanceId}, failed"</code></td>
</tr>
<tr>
<td>1093</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Scheduler {SchedulerIdentifier} {Verb} execution groups {Groups}{ClusterNote}"</code></td>
</tr>
<tr>
<td>1094</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Job {JobKey}, fired by trigger {TriggerKey}, carries a job timeout of {Budget}, but this scheduler has no timeout middleware to enforce it: call AddJobTimeout() when configuring the scheduler. Said once; every firing that carries a job timeout runs unbounded until then"</code></td>
</tr>
<tr>
<td>1095</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Job {JobKey}, fired by trigger {TriggerKey}, carries '{Value}' as its job timeout, which is not a TimeSpan of zero or more in "c" form; the firing is bounded as if it carried none. Set it with WithJobTimeout"</code></td>
</tr>
<tr>
<td>2000</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"RAMJobStore initialized."</code></td>
</tr>
<tr>
<td>2001</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Skipping trigger {TriggerKey}: its job {JobKey} no longer exists"</code></td>
</tr>
<tr>
<td>2002</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Trigger {TriggerKey} references calendar '{CalendarName}', which does not exist - the fire was skipped and the trigger will not run until the calendar is added or the reference is cleared."</code></td>
</tr>
<tr>
<td>2003</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Deleting trigger"</code></td>
</tr>
<tr>
<td>2004</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Deleting cancelled - trigger still active"</code></td>
</tr>
<tr>
<td>2005</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Trigger {TriggerKey} set to ERROR state."</code></td>
</tr>
<tr>
<td>2006</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"All triggers of Job {JobKey} set to ERROR state."</code></td>
</tr>
<tr>
<td>2007</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Firing of trigger {TriggerKey} due at {ScheduledFireTimeUtc} skipped: an earlier firing of it is still running, and its overlap policy is Skip"</code></td>
</tr>
<tr>
<td>2008</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Fire of trigger {TriggerKey} failed; the rest of the batch fires without it"</code></td>
</tr>
<tr>
<td>2009</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Trigger {TriggerKey} failed to fire {Failures} times in a row and is set to ERROR state; ResetTriggerFromErrorState returns it once the cause is fixed"</code></td>
</tr>
<tr>
<td>2010</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Misfire handling of trigger {TriggerKey} failed; the trigger is left as it was, to be handled again, and the rest goes on without it"</code></td>
</tr>
<tr>
<td>2011</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Next fire time of trigger {TriggerKey}, which measures from completion, could not be computed; it is let go with the fire time its firing left on it"</code></td>
</tr>
<tr>
<td>3000</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Detected SQLite usage, changing to use SqliteLockHandler for in-memory locking"</code></td>
</tr>
<tr>
<td>3001</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"With SQLite we need to set AcquireTriggersWithinLock to true, changing"</code></td>
</tr>
<tr>
<td>3002</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Detected usage of SQLiteDelegate - forcing transaction isolation level to 'Serializable'"</code></td>
</tr>
<tr>
<td>3003</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"With SQLite all operations must be serialized, setting LockAllOperations to true"</code></td>
</tr>
<tr>
<td>3004</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"The configured transaction isolation level applies only to connections the job store opens itself: an operation running on a connection enlisted by the application uses that transaction's isolation level instead."</code></td>
</tr>
<tr>
<td>3005</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Detected usage of SqlServerDelegate - defaulting 'selectWithLockSQL' to '{DefaultLockSql}'."</code></td>
</tr>
<tr>
<td>3006</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Using db table-based data access locking (synchronization) via {LockHandlerType}."</code></td>
</tr>
<tr>
<td>3007</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Using thread monitor-based data access locking (synchronization) via {LockHandlerType}."</code></td>
</tr>
<tr>
<td>3008</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"A row-lock statement is configured, but SQLite serializes callers in process rather than by locking a row, so the statement is ignored."</code></td>
</tr>
<tr>
<td>3009</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"A row-lock statement is configured, but lock handler {LockHandlerType} was supplied rather than built by the job store, so the statement is ignored. Pass it to the handler's constructor, or remove the lock handler and let the store choose one."</code></td>
</tr>
<tr>
<td>3010</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Accepting enlisted transactions with SQLite keeps in-process locking: SqliteLockHandler releases the lock when the scheduling call returns, while the application transaction still holds the SQLite writer lock, so a concurrent scheduler operation can fail with 'database is locked' until that transaction completes. Keep enlisted transactions short, or use a database that supports row locking."</code></td>
</tr>
<tr>
<td>3011</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Accepting enlisted transactions with lock handler {LockHandlerType}, which does not lock in the database. Its locks are released before the application commits its transaction, so concurrent callers can act on scheduling data that is not visible to them yet."</code></td>
</tr>
<tr>
<td>3012</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Detected usage of SqlServerDelegate and UpdateRowLockHandler, removing 'quartz.jobStore.lockHandler.type' would allow more efficient SQL Server specific (UPDLOCK,ROWLOCK) row access"</code></td>
</tr>
<tr>
<td>3013</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Detected usage of SQL Server provider without SqlServerDelegate, SqlServerDelegate would provide better performance"</code></td>
</tr>
<tr>
<td>3014</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Successfully validated presence of {SchemaObjectCount} schema objects"</code></td>
</tr>
<tr>
<td>3015</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Failure occurred during job recovery: {ExceptionMessage}"</code></td>
</tr>
<tr>
<td>3016</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Database connection Shutdown unsuccessful."</code></td>
</tr>
<tr>
<td>3017</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Error returning lock: {ExceptionMessage}"</code></td>
</tr>
<tr>
<td>3018</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Freed {Count} triggers from 'acquired' / 'blocked' state."</code></td>
</tr>
<tr>
<td>3019</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Recovering {Count} jobs that were in-progress at the time of the last shut-down."</code></td>
</tr>
<tr>
<td>3020</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Recovery complete."</code></td>
</tr>
<tr>
<td>3021</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Removed {Count} 'complete' triggers."</code></td>
</tr>
<tr>
<td>3022</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Removed {Count} stale fired job entries."</code></td>
</tr>
<tr>
<td>3023</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Error recovering stale acquired trigger '{TriggerKey}'"</code></td>
</tr>
<tr>
<td>3024</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Recovered {RecoveredCount} trigger(s) stuck in ACQUIRED state (stale threshold: {StaleThreshold})"</code></td>
</tr>
<tr>
<td>3025</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Trigger {TriggerKey} reset from ERROR state to: {NewState}"</code></td>
</tr>
<tr>
<td>3026</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Error retrieving job, setting trigger state to ERROR."</code></td>
</tr>
<tr>
<td>3027</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Unable to set trigger state to ERROR."</code></td>
</tr>
<tr>
<td>3028</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Trigger {TriggerKey} returned null on nextFireTime and yet still exists in DB!"</code></td>
</tr>
<tr>
<td>3029</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Caught job persistence exception: {ExceptionMessage}"</code></td>
</tr>
<tr>
<td>3030</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Caught exception: {ExceptionMessage}"</code></td>
</tr>
<tr>
<td>3031</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Not firing trigger {TriggerKey} for [DisallowConcurrentExecution] job {JobKey} - already executing on another node."</code></td>
</tr>
<tr>
<td>3032</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Trigger {TriggerKey} references calendar '{CalendarName}', which does not exist - the fire was skipped and the trigger will not run until the calendar is added or the reference is cleared."</code></td>
</tr>
<tr>
<td>3033</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Trigger {Trigger} set to ERROR state."</code></td>
</tr>
<tr>
<td>3034</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"All triggers of Job {Job} set to ERROR state."</code></td>
</tr>
<tr>
<td>3035</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"ConnectionAndTransactionHolder passed to RollbackConnection was null, ignoring"</code></td>
</tr>
<tr>
<td>3036</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"ConnectionAndTransactionHolder passed to CommitConnection was null, ignoring"</code></td>
</tr>
<tr>
<td>3037</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"RetryExecuteInLocalTransactionLock: RuntimeException {ExceptionMessage}"</code></td>
</tr>
<tr>
<td>3038</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Transient exception on attempt {Attempt} of {TotalAttempts} in ExecuteInLocalTransactionLock, will retry after {RetryInterval}"</code></td>
</tr>
<tr>
<td>3039</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Created the schema objects missing under table prefix '{TablePrefix}'"</code></td>
</tr>
<tr>
<td>3040</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Schema creation under table prefix '{TablePrefix}' failed, but the schema validates, so another node created it first"</code></td>
</tr>
<tr>
<td>3041</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Schema creation under table prefix '{TablePrefix}' failed on attempt {Attempt} of {Attempts} and the schema does not validate yet, retrying"</code></td>
</tr>
<tr>
<td>3042</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Lock handler {LockHandlerType} failed to shut down, so whatever it opened is still open."</code></td>
</tr>
<tr>
<td>3043</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Firing of trigger {TriggerKey} due at {ScheduledFireTimeUtc} skipped: an earlier firing of it is still running, and its overlap policy is Skip"</code></td>
</tr>
<tr>
<td>3044</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Firing of trigger {TriggerKey} held until its running firing on {SchedulerInstanceId} ends: CancelPrevious cannot interrupt a firing on a node that is not known to read interrupt requests, which a node does from Quartz 4.6"</code></td>
</tr>
<tr>
<td>3045</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Completion of trigger {TriggerKey} found continuations awaiting it; running it again under TRIGGER_ACCESS"</code></td>
</tr>
<tr>
<td>3046</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Completion of trigger {TriggerKey} failed without TRIGGER_ACCESS; running it again under the lock"</code></td>
</tr>
<tr>
<td>3047</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Settled {Count} continuation(s) awaiting a trigger that no longer exists: {Released} released, {Parked} parked in ERROR"</code></td>
</tr>
<tr>
<td>3048</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Using configured lock handler {LockHandlerType} for data access locking (synchronization)."</code></td>
</tr>
<tr>
<td>3049</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Fire of trigger {TriggerKey} failed; the batch of {BatchSize} trigger(s) is rolled back and fired again without it, {Remaining} trigger(s) left"</code></td>
</tr>
<tr>
<td>3050</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Trigger {TriggerKey} failed to fire {Failures} times in a row and is stored ERROR; ResetTriggerFromErrorState returns it once the cause is fixed"</code></td>
</tr>
<tr>
<td>3051</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"The fires of an acquisition round, written as one batch, failed; the round is rolled back and its triggers fired one at a time to find the one that failed"</code></td>
</tr>
<tr>
<td>3052</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"A batch of trigger claims did not report which of them took; the round is rolled back and its triggers claimed one at a time"</code></td>
</tr>
<tr>
<td>3053</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Work the store does after a committed operation failed; the operation stands, and the rest of that work is done"</code></td>
</tr>
<tr>
<td>3054</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Firing {FireInstanceId} of job {JobKey} was cancelled by the scheduler's shutdown and is handed back for recovery as trigger {RecoveryTriggerKey}"</code></td>
</tr>
<tr>
<td>3055</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Firing {FireInstanceId} of job {JobKey} was cancelled by the scheduler's shutdown and is not handed back: its fired-trigger row is gone, because a peer recovered it or its trigger was unscheduled while it ran"</code></td>
</tr>
<tr>
<td>3056</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Lock-free firing rounds are {State}: {Detail}"</code></td>
</tr>
<tr>
<td>3057</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Firing round takes TRIGGER_ACCESS before its first write: {Reason} ({TriggerKey})"</code></td>
</tr>
<tr>
<td>3058</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Firing round rolled back and run again under TRIGGER_ACCESS: the job, overlap policy or execution group of trigger {TriggerKey} changed between the candidate read and the claim"</code></td>
</tr>
<tr>
<td>3059</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Edit of trigger {TriggerKey} is applied again: a firing moved the row between the edit's read and its write"</code></td>
</tr>
<tr>
<td>3060</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Firing rounds take TRIGGER_ACCESS until the backlog clears: a round without it lost {ClaimsLost} claims to another node"</code></td>
</tr>
<tr>
<td>3061</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Next fire time of trigger {TriggerKey}, which measures from completion, could not be computed; it is let go with the fire time its firing left on it"</code></td>
</tr>
<tr>
<td>3062</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Firing round claimed without TRIGGER_ACCESS hands its due triggers to the scheduler, which fires them under the lock: the job, overlap policy or schedule of trigger {TriggerKey} changed between the claim and the fire"</code></td>
</tr>
<tr>
<td>3063</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"The fire of a firing round claimed without TRIGGER_ACCESS failed; the scheduler fires its due triggers under the lock"</code></td>
</tr>
<tr>
<td>3064</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Trigger {TriggerKey}'s stored row cannot be read back into a trigger and is stored ERROR, so the other triggers go on firing; ResetTriggerFromErrorState returns it once its row is fixed"</code></td>
</tr>
<tr>
<td>3065</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"A job data map read as strings (StoreJobDataAsStrings, quartz.jobStore.useProperties) holds entry '{Key}' as a number or a boolean, which only a process with the setting off writes; it is read as its string. Every process over one store has to agree on the setting. Said once"</code></td>
</tr>
<tr>
<td>3100</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Prepared SQL: {Sql}"</code></td>
</tr>
<tr>
<td>3110</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Unexpected exception closing Connection.  This is often due to a Connection being returned after or during shutdown."</code></td>
</tr>
<tr>
<td>3111</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Exception disposing connection or transaction. This is often due to a connection being returned after or during shutdown."</code></td>
</tr>
<tr>
<td>3112</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Rollback skipped - transaction is no longer connected, database will have aborted it"</code></td>
</tr>
<tr>
<td>3113</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Rollback failed due to transient error"</code></td>
</tr>
<tr>
<td>3114</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Couldn't rollback ADO.NET connection. {ExceptionMessage}"</code></td>
</tr>
<tr>
<td>3130</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"ExternalTransactionJobStore initialized."</code></td>
</tr>
<tr>
<td>3131</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Database connection shutdown unsuccessful."</code></td>
</tr>
<tr>
<td>3140</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"LocalTransactionJobStore initialized."</code></td>
</tr>
<tr>
<td>3150</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Couldn't find calendar with name '{CalendarName}'"</code></td>
</tr>
<tr>
<td>3151</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Deleting job: {JobKey}"</code></td>
</tr>
<tr>
<td>3152</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"No job for trigger '{TriggerKey}'"</code></td>
</tr>
<tr>
<td>3153</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Adding TriggerPersistenceDelegate of type: {Type}"</code></td>
</tr>
<tr>
<td>3154</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Misfired trigger '{TriggerKey}' has no {TriggerType} row and is skipped"</code></td>
</tr>
<tr>
<td>3155</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Batched statement execution failed, retrying {StatementCount} statement(s) individually"</code></td>
</tr>
<tr>
<td>3156</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Schema under table prefix '{TablePrefix}' is complete with {SchemaObjectCount} objects, so nothing was created"</code></td>
</tr>
<tr>
<td>3160</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Could not record execution history for scheduler '{SchedulerName}'. The firing itself is unaffected; only the history row is lost."</code></td>
</tr>
<tr>
<td>3161</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"The execution history retention sweep failed. Rows past their bounds stay until the next sweep."</code></td>
</tr>
<tr>
<td>3162</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Execution history sweep removed {RowCount} row(s) for scheduler '{SchedulerName}'"</code></td>
</tr>
<tr>
<td>3163</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Execution history sweep for scheduler '{SchedulerName}' is left to node '{InstanceId}', the live node with the lowest instance id"</code></td>
</tr>
<tr>
<td>3164</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Could not write {RowCount} buffered execution history row(s) for scheduler '{SchedulerName}'. The firings are unaffected; those rows and their jobs' status changes are lost."</code></td>
</tr>
<tr>
<td>3500</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Transient exception on attempt {Attempt} of {TotalAttempts} of the cluster check-in, will retry after {RetryInterval}"</code></td>
</tr>
<tr>
<td>3501</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"This scheduler instance ({InstanceId}) is still active but was recovered by another instance in the cluster.  This may cause inconsistent behavior."</code></td>
</tr>
<tr>
<td>3502</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Found orphaned fired triggers for instance: {SchedulerInstanceId}"</code></td>
</tr>
<tr>
<td>3503</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"ClusterManager: detected {Count} failed or restarted instances."</code></td>
</tr>
<tr>
<td>3504</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"ClusterManager: Scanning for instance {SchedulerInstanceId}'s failed in-progress jobs."</code></td>
</tr>
<tr>
<td>3505</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"ClusterManager: Deferring recovery of [DisallowConcurrentExecution] job {JobKey} (fired trigger {FireInstanceId}) — may still be executing on instance {SchedulerInstanceId}."</code></td>
</tr>
<tr>
<td>3506</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"ClusterManager: failed job {JobKey} no longer exists, cannot schedule recovery."</code></td>
</tr>
<tr>
<td>3507</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"ClusterManager: ......Freed {Count} acquired trigger(s)."</code></td>
</tr>
<tr>
<td>3508</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"ClusterManager: ......Deleted {Count} complete trigger(s)."</code></td>
</tr>
<tr>
<td>3509</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"ClusterManager: ......Scheduled {Count} recoverable job(s) for recovery."</code></td>
</tr>
<tr>
<td>3510</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"ClusterManager: ......Cleaned-up {Count} other failed job(s)."</code></td>
</tr>
<tr>
<td>3511</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"ClusterManager: ......Deferred recovery of {Count} executing [DisallowConcurrentExecution] job(s)."</code></td>
</tr>
<tr>
<td>3512</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"ClusterManager: Released {Count} auto-pinned trigger(s) from dead node '{InstanceId}' for re-acquisition."</code></td>
</tr>
<tr>
<td>3513</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Check-in complete."</code></td>
</tr>
<tr>
<td>3514</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Error managing cluster: {ExceptionMessage}"</code></td>
</tr>
<tr>
<td>3515</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Scheduler instance ({InstanceId}) was failed out by instance {RecoveringInstanceId}, the only other instance with a scheduler state row and so the only one that could have. Its own row has been written back; the work that instance recovered is not recovered again here."</code></td>
</tr>
<tr>
<td>3516</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Scheduler instance ({InstanceId}) was failed out by another instance, which cannot be identified: {OtherInstanceCount} other instances have scheduler state rows and no row records which of them recovered this one. Its own row has been written back; the work that instance recovered is not recovered again here."</code></td>
</tr>
<tr>
<td>3517</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Firing rounds take TRIGGER_ACCESS while node {InstanceId} (Quartz {QuartzVersion}) is live: a round of work that allows concurrent execution takes no lock only once every live node is {LockFreeRoundsSince} or later"</code></td>
</tr>
<tr>
<td>3518</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Every live node ({PeerCount} beside this one) is Quartz {LockFreeRoundsSince} or later: a firing round of work that allows concurrent execution takes no TRIGGER_ACCESS lock"</code></td>
</tr>
<tr>
<td>3519</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Interrupt of fire instance {FireInstanceId} requested of node {SchedulerInstanceId}, which cancels the job's token after its next check-in"</code></td>
</tr>
<tr>
<td>3520</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Interrupt requests for firings on node {SchedulerInstanceId} (Quartz {QuartzVersion}) are recorded but never answered: a node reads them from Quartz {InterruptRequestsSince}. Interrupt its firings through that node, or upgrade it"</code></td>
</tr>
<tr>
<td>3521</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Firing rounds take TRIGGER_ACCESS while no other live node is in the cluster: on SQL Server a round takes no lock only beside another live node of Quartz {LockFreeRoundsSince} or later"</code></td>
</tr>
<tr>
<td>3522</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"This scheduler instance ({InstanceId}) left the cluster: its scheduler state row is deleted, so no peer recovers it, and {ReleasedPinCount} auto-pinned trigger(s) are released"</code></td>
</tr>
<tr>
<td>3523</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"This scheduler instance ({InstanceId}) keeps its scheduler state row at shutdown: it leaves {FiredTriggerCount} fired trigger(s), which a peer recovers once the row lapses"</code></td>
</tr>
<tr>
<td>3524</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"This scheduler instance ({InstanceId}) keeps its scheduler state row at shutdown: its check-in loop had not ended when the shutdown stopped waiting for it, and a check-in could write the row back. A peer recovers the instance once the row lapses"</code></td>
</tr>
<tr>
<td>3525</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"This scheduler instance ({InstanceId}) could not delete its scheduler state row at shutdown, so a peer recovers the instance once the row lapses: {ExceptionMessage}"</code></td>
</tr>
<tr>
<td>3526</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Scheduler '{SchedulerName}' is not clustered, and found recent check-in rows under its name from {InstanceIds}. It waits until {Deadline} for one of them to check in again before it recovers this name's firings: a check-in refuses the start, none lets it go on"</code></td>
</tr>
<tr>
<td>3527</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Scheduler '{SchedulerName}' is not clustered, and node {InstanceId} checked in under that name at {CheckinTime} while this scheduler was starting. The start is refused: its recovery would reset that node's acquired triggers and delete its in-flight firings. Give every process over this store the same clustering settings, give this scheduler a name of its own, or make an admin process a cluster observer with UseClusterObserver()"</code></td>
</tr>
<tr>
<td>3528</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Scheduler '{SchedulerName}' is not clustered, and none of the recent check-in rows under its name from {InstanceIds} advanced within its node's check-in interval and the misfire threshold, the time a cluster gives a node before it judges it failed. It takes them for nodes that stopped, and starts. Event 3529 follows if one of them checks in again"</code></td>
</tr>
<tr>
<td>3529</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Node {InstanceId} checks in under '{SchedulerName}' (last at {CheckinTime}) while this scheduler runs that name unclustered. The two fire one schedule without a shared lock, a clustered node's first check-in recovers this scheduler's firings as orphaned, and this scheduler's next start resets that node's. Give every process over this store the same clustering settings, or give each scheduler a name of its own"</code></td>
</tr>
<tr>
<td>3530</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Scheduler '{SchedulerName}' could not read the check-in rows under its name to look for a clustered node, and goes on without: {ExceptionMessage}"</code></td>
</tr>
<tr>
<td>3531</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Cluster observer '{SchedulerName}' finds no check-in row, trigger or job under its scheduler name, and the database holds {SchedulerNames}. An observer reads and writes only the rows under its own name, so it shows an empty schedule and what it schedules runs nowhere. Give it the scheduler name of the nodes it watches"</code></td>
</tr>
<tr>
<td>3532</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Cluster observer '{SchedulerName}' could not list the scheduler names in its database to check its own, and goes on without: {ExceptionMessage}"</code></td>
</tr>
<tr>
<td>3533</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Scheduler '{SchedulerName}' is not clustered, found recent check-in rows under its name from {InstanceIds}, and could not read them again while it waited until {Deadline}. It starts without knowing whether one of them is a live clustered node: event 3530 says why the reads failed, and event 3529 follows if one of them checks in"</code></td>
</tr>
<tr>
<td>3600</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Handling the first {Count} triggers that missed their scheduled fire-time. More misfired triggers remain to be processed."</code></td>
</tr>
<tr>
<td>3601</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Handling {Count} trigger(s) that missed their scheduled fire-time."</code></td>
</tr>
<tr>
<td>3602</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Found 0 triggers that missed their scheduled fire-time."</code></td>
</tr>
<tr>
<td>3603</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Error preparing misfire update for trigger: '{TriggerKey}'"</code></td>
</tr>
<tr>
<td>3604</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Error updating {Count} misfired trigger(s)"</code></td>
</tr>
<tr>
<td>3605</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Found {MisfireCount} triggers that missed their scheduled fire-time."</code></td>
</tr>
<tr>
<td>3606</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Scanning for misfires..."</code></td>
</tr>
<tr>
<td>3607</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Error handling misfires: {ExceptionMessage}"</code></td>
</tr>
<tr>
<td>3608</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Misfire of trigger {TriggerKey} not written: the trigger was fired meanwhile (fire time moved from {ReadFireTime})"</code></td>
</tr>
<tr>
<td>3609</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"{Count} misfired trigger(s) belong to execution groups this node does not serve; no live node may be serving them. Oldest due at {OldestDueUtc}"</code></td>
</tr>
<tr>
<td>3610</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Misfired triggers in execution groups this node does not serve have been handled by another node"</code></td>
</tr>
<tr>
<td>3700</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Lock '{LockName}' is desired by: {RequestorId}"</code></td>
</tr>
<tr>
<td>3701</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Lock '{LockName}' given to: {RequestorId}"</code></td>
</tr>
<tr>
<td>3702</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Lock '{LockName}' Is already owned by: {RequestorId}"</code></td>
</tr>
<tr>
<td>3703</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Lock '{LockName}' returned by: {RequestorId}"</code></td>
</tr>
<tr>
<td>3704</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Lock '{LockName}' attempt to return by: {RequestorId} -- but not owner!"</code></td>
</tr>
<tr>
<td>3705</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"stack-trace of wrongful returner: {Stacktrace}"</code></td>
</tr>
<tr>
<td>3706</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Lock '{LockName}' is being obtained: {RequestorId}"</code></td>
</tr>
<tr>
<td>3707</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Inserting new lock row for lock: '{LockName}' being obtained by thread: {RequestorId}"</code></td>
</tr>
<tr>
<td>3708</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Lock '{LockName}' was not obtained by: {RequestorId}{RetryMessage}"</code></td>
</tr>
<tr>
<td>3709</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Lock '{LockName}' already owned by: {RequestorId} -- but not owner!"</code></td>
</tr>
<tr>
<td>3710</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"stack-trace of wrongful returner: {StackTrace}"</code></td>
</tr>
<tr>
<td>3711</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Lock '{LockName}' was not obtained by: {RequestorId}"</code></td>
</tr>
<tr>
<td>3712</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Lock '{LockName}' reentrant acquisition by: {RequestorId} (count: {LockCount})"</code></td>
</tr>
<tr>
<td>3713</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Lock '{LockName}' reentrant release by: {RequestorId} (remaining: {LockCount})"</code></td>
</tr>
<tr>
<td>3714</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Lock '{LockName}' was not obtained by: {RequestorId} - will try again."</code></td>
</tr>
<tr>
<td>3715</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Inserting new lock row for lock: '{LockName}' being obtained: {RequestorId}"</code></td>
</tr>
<tr>
<td>3716</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Lock '{LockName}' has not been obtained after {Elapsed}, past the {Threshold} warning threshold (requestor {RequestorId}). Another node may be holding it in a long transaction, or a session whose client is gone - a dead connection the database has not yet cleaned up - may still hold the row; only AdoJobStoreOptions.CommandTimeout or a lock wait timeout in the lock statement bounds that wait. See https://www.quartz-scheduler.net/documentation/troubleshooting.html#a-lock-held-by-a-connection-that-is-gone"</code></td>
</tr>
<tr>
<td>4000</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"The shared-database check could not read what database scheduler '{SchedulerName}' talks to."</code></td>
</tr>
<tr>
<td>4001</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Scheduler '{SchedulerName}' (data source '{DataSource}', table prefix '{TablePrefix}') and scheduler '{OtherSchedulerName}' (data source '{OtherDataSource}', table prefix '{OtherTablePrefix}') use the same database with different table prefixes, so neither can see the other's rows. Schedulers sharing a database are normally told apart by SCHED_NAME and share one table prefix; separate table sets are legal, and if that is what you meant this warning is expected. If it is not, the scheduler with the wrong prefix starts cleanly, passes schema validation against the tables it was pointed at, and never sees its own data."</code></td>
</tr>
<tr>
<td>4002</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Quartz Scheduler {Version} - '{SchedulerName}' with instanceId '{SchedulerInstanceId}' initialized"</code></td>
</tr>
<tr>
<td>4003</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Using thread pool '{ThreadPoolType}', size: {ThreadPoolSize}"</code></td>
</tr>
<tr>
<td>4004</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Using job store '{JobStoreType}', supports persistence: {SupportsPersistence}, clustered: {Clustered}"</code></td>
</tr>
<tr>
<td>4005</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Couldn't generate instance id"</code></td>
</tr>
<tr>
<td>4006</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Got another exception while shutting down after instantiation exception"</code></td>
</tr>
<tr>
<td>4007</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Host name '{HostName}' was too long, shortened to '{Newname}'"</code></td>
</tr>
<tr>
<td>4008</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Failed to return a job after its creation failed; the original error follows"</code></td>
</tr>
<tr>
<td>4009</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"{Problem}"</code></td>
</tr>
<tr>
<td>4010</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Producing instance of Job '{JobKey}', class={JobFullName}"</code></td>
</tr>
<tr>
<td>4011</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"TaskSchedulingThreadPool configured with max concurrency of {MaxConcurrency} and TaskScheduler {SchedulerName}."</code></td>
</tr>
<tr>
<td>4012</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"A task handed to the thread pool faulted."</code></td>
</tr>
<tr>
<td>4013</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Shutting down threadpool..."</code></td>
</tr>
<tr>
<td>4014</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"No executing jobs remaining, all threads stopped."</code></td>
</tr>
<tr>
<td>4015</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Draining threadpool..."</code></td>
</tr>
<tr>
<td>4016</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Gave up waiting for the thread pool to drain; work is still running."</code></td>
</tr>
<tr>
<td>4017</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Thread pool closed to new work with {RunningTaskCount} running tasks remaining."</code></td>
</tr>
<tr>
<td>4018</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Shutdown of threadpool complete."</code></td>
</tr>
<tr>
<td>4019</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Shutdown complete"</code></td>
</tr>
<tr>
<td>4020</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Scheduler '{SchedulerName}' with instanceId '{SchedulerInstanceId}' was added at runtime"</code></td>
</tr>
<tr>
<td>4021</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Scheduler '{SchedulerName}' was removed at runtime"</code></td>
</tr>
<tr>
<td>4022</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Scheduler '{SchedulerName}' was added at runtime and is being shut down with the host"</code></td>
</tr>
<tr>
<td>4023</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Scheduler '{SchedulerName}' with instanceId '{SchedulerInstanceId}' is being restarted; waiting for {JobsExecuting} executing job(s)"</code></td>
</tr>
<tr>
<td>4024</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Scheduler '{SchedulerName}' was restarted; instanceId '{PreviousSchedulerInstanceId}' replaced by '{SchedulerInstanceId}'"</code></td>
</tr>
<tr>
<td>4025</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Scheduler '{SchedulerName}' was shut down for a restart but {JobsStillExecuting} job(s) outlived the {DrainTimeout} drain, so no new scheduler was built; restart again once the work has finished"</code></td>
</tr>
<tr>
<td>4026</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"A window onto scheduler '{SchedulerName}' was opened over the store attached as '{Target}'"</code></td>
</tr>
<tr>
<td>4027</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"The store attached as '{Target}' holds a scheduler named '{SchedulerName}', but no window could be opened onto it: {Problem}"</code></td>
</tr>
<tr>
<td>4028</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"The store attached as '{Target}' could not be read, so the schedulers in it are not shown; the next round will try again"</code></td>
</tr>
<tr>
<td>4029</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"The store attached as '{Target}' holds a scheduler named '{SchedulerName}', but its window could not be built this round; the next round will try again"</code></td>
</tr>
<tr>
<td>4030</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"{Registration} gave its {Kind} no identity, so it was stored under the generated key '{Key}'. A persistent store keeps it, so each start adds another copy, and every copy of a trigger fires. Give it a stable key with WithIdentity(...)"</code></td>
</tr>
<tr>
<td>4031</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Scheduler '{SchedulerName}' runs under the generated instance id '{SchedulerInstanceId}', which changes at every start, yet {PinnedTriggerCount} declared trigger(s) are pinned to a named node: {TriggerKeys}. A pin matches only a node whose instance id is the name it carries, which a generated id never is. Set InstanceId (quartz.scheduler.instanceId) on each node a pin names, or pin with PreferredNode.Auto"</code></td>
</tr>
<tr>
<td>4032</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Trigger '{TriggerKey}' is switched off: '{Source}' is '-', so it is not scheduled. A copy already stored was unscheduled: {Unscheduled}"</code></td>
</tr>
<tr>
<td>4033</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Scheduler '{SchedulerName}' failed to shut down while it was being disposed; the failure is logged rather than thrown, so a container disposing it goes on to its other services"</code></td>
</tr>
<tr>
<td>4034</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Scheduler '{SchedulerName}' deleted job '{JobKey}' and its triggers: no declaration names it, and PruneUndeclaredInGroups lists its group '{OwnedGroup}'"</code></td>
</tr>
<tr>
<td>4035</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Scheduler '{SchedulerName}' unscheduled trigger '{TriggerKey}' of job '{JobKey}': no declaration names it, and PruneUndeclaredInGroups lists the group '{OwnedGroup}'"</code></td>
</tr>
<tr>
<td>4036</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Scheduler '{SchedulerName}' did not finish pruning the jobs and triggers no declaration names in the groups {OwnedGroups}; nothing else is deleted at this start, and the start goes on"</code></td>
</tr>
<tr>
<td>4037</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"The health check of scheduler '{SchedulerName}' leaves out the success windows its jobs declare with RequireSuccessWithin, because it cannot judge them: {Reason}"</code></td>
</tr>
<tr>
<td>4038</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Scheduler '{SchedulerName}' failed to start after the host had started, and nothing will start it again"</code></td>
</tr>
<tr>
<td>4039</td>
<td>주요특징</td>
<td>Quartz</td>
<td><code>"Stopping the application: scheduler '{SchedulerName}' failed to start, and its StartFailureBehavior is StopHost"</code></td>
</tr>
<tr>
<td>5000</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Parsing XML file: {FileName} with systemId: {SystemId}"</code></td>
</tr>
<tr>
<td>5001</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Parsing XML from stream with systemId: {SystemId}"</code></td>
</tr>
<tr>
<td>5002</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Found {JobGroupCount} delete job group commands."</code></td>
</tr>
<tr>
<td>5003</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Found {TriggerGroupDeleteCount} delete trigger group commands."</code></td>
</tr>
<tr>
<td>5004</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Found {JobsToDeleteCount} delete job commands."</code></td>
</tr>
<tr>
<td>5005</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Found {TriggersToDelete} delete trigger commands."</code></td>
</tr>
<tr>
<td>5006</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Directive 'overwrite-existing-data' specified as: {Overwrite}"</code></td>
</tr>
<tr>
<td>5007</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Directive 'ignore-duplicates' specified as: {IgnoreDuplicates}"</code></td>
</tr>
<tr>
<td>5008</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Directive 'schedule-trigger-relative-to-replaced-trigger' specified as: {ScheduleRelative}"</code></td>
</tr>
<tr>
<td>5009</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Directive 'overwrite-existing-data' not specified, defaulting to {Overwrite}"</code></td>
</tr>
<tr>
<td>5010</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Directive 'ignore-duplicates' not specified, defaulting to {IgnoreDuplicates}"</code></td>
</tr>
<tr>
<td>5011</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Directive 'schedule-trigger-relative-to-replaced-trigger' not specified, defaulting to {ScheduleTriggerRelativeToReplacedTrigger}"</code></td>
</tr>
<tr>
<td>5012</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Found {Count} job definitions."</code></td>
</tr>
<tr>
<td>5013</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Parsed job definition: {JobDetail}"</code></td>
</tr>
<tr>
<td>5014</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Found {TriggerCount} trigger definitions."</code></td>
</tr>
<tr>
<td>5015</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Parsed trigger definition: {Trigger}"</code></td>
</tr>
<tr>
<td>5016</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Unable to validate XML with schema: {Message}"</code></td>
</tr>
<tr>
<td>5017</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"{ValidationMessage}"</code></td>
</tr>
<tr>
<td>5018</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Adding {JobCount} jobs, {TriggerCount} triggers"</code></td>
</tr>
<tr>
<td>5019</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Removing job: {JobKey}"</code></td>
</tr>
<tr>
<td>5020</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Not overwriting existing job: {JobKey}"</code></td>
</tr>
<tr>
<td>5021</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Replacing job: {JobKey}"</code></td>
</tr>
<tr>
<td>5022</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Adding job: {JobKey}"</code></td>
</tr>
<tr>
<td>5023</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Rescheduling job: {JobKey} with updated trigger: {TriggerKey}"</code></td>
</tr>
<tr>
<td>5024</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Not overwriting existing trigger: {Key}"</code></td>
</tr>
<tr>
<td>5025</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Scheduling job: {JobKey} with trigger: {TriggerKey}"</code></td>
</tr>
<tr>
<td>5026</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Adding trigger: {TriggerKey} for job: {JobKey} failed because the trigger already existed. This is likely due to a race condition between multiple instances in the cluster. Will try to reschedule instead."</code></td>
</tr>
<tr>
<td>5028</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Not overwriting existing trigger: {JobKey}"</code></td>
</tr>
<tr>
<td>5029</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Possibly duplicately named ({TriggerKey}) trigger in configuration, this can be caused by not having a fixed job key for targeted jobs"</code></td>
</tr>
<tr>
<td>5030</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Using relative scheduling for trigger with key {TriggerKey}"</code></td>
</tr>
<tr>
<td>5031</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Deleting all jobs in ALL groups."</code></td>
</tr>
<tr>
<td>5032</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Deleting all jobs in group: {Group}"</code></td>
</tr>
<tr>
<td>5033</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Deleting all triggers in ALL groups."</code></td>
</tr>
<tr>
<td>5034</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Deleting all triggers in group: {Group}"</code></td>
</tr>
<tr>
<td>5035</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Deleting job: {Key}"</code></td>
</tr>
<tr>
<td>5036</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Deleting trigger: {Key}"</code></td>
</tr>
<tr>
<td>5037</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Trigger {TriggerKey} fired while its declaration was being re-applied; re-applying it over the trigger as it is now"</code></td>
</tr>
<tr>
<td>5038</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Trigger {TriggerKey} fired while its declaration was being re-applied, {Attempts} times in a row; it is left as stored, and the declaration applies at the next start"</code></td>
</tr>
<tr>
<td>5039</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Declared trigger {TriggerKey} fires job {DeclaredJobKey}, but the stored trigger of that key fires job {StoredJobKey}; it is kept as stored, and goes on firing {StoredJobKey}"</code></td>
</tr>
<tr>
<td>5100</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Misfire instruction '{MisfireInstruction}' is not one of the {Family} trigger names. It resolves to code {Code}, which for this trigger means {Policy}; spell it '{Canonical}'"</code></td>
</tr>
<tr>
<td>5102</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Type '{OldName}' was found as '{NewName}'; the type moved in Quartz 4.0. Update the configuration, as this fallback will not last forever."</code></td>
</tr>
<tr>
<td>5103</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Unrecognized misfire policy {MisfireInstruction}. Derived builder will use the default cron trigger behavior (FireOnceNow)"</code></td>
</tr>
<tr>
<td>5104</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Listener {ListenerName} - method {MethodName} raised an exception: {ExceptionMessage}"</code></td>
</tr>
<tr>
<td>5105</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Listener method {MethodName} raised an exception: {ExceptionMessage}"</code></td>
</tr>
<tr>
<td>5106</td>
<td>- 기타</td>
<td>Quartz</td>
<td><code>"Job '{JobKey}' will now chain to Job '{Job}'"</code></td>
</tr>
<tr>
<td>5107</td>
<td>오류</td>
<td>Quartz</td>
<td><code>"Error encountered during chaining to Job '{Job}'"</code></td>
</tr>
<tr>
<td>5108</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Unable to resolve file path '{FileName}' due to security exception, probably running under medium trust"</code></td>
</tr>
<tr>
<td>5111</td>
<td>디버그</td>
<td>Quartz</td>
<td><code>"Type '{OldName}' was resolved as '{NewName}' through a declared type loader alias."</code></td>
</tr>
<tr>
<td>5112</td>
<td>(주)오토텍</td>
<td>Quartz</td>
<td><code>"Cron trigger '{TriggerKey}' with '{CronExpression}' fires 60 times in each minute it matches, because its seconds field is '*'; write '{Suggested}' to fire once in each of those minutes, or '0-59' for the seconds if every second is intended"</code></td>
</tr>
<tr>
<td>6000</td>
<td>- 기타</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"{Message}"</code></td>
</tr>
<tr>
<td>6001</td>
<td>- 기타</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"{Message}"</code></td>
</tr>
<tr>
<td>6002</td>
<td>(주)오토텍</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"{Message}"</code></td>
</tr>
<tr>
<td>6003</td>
<td>- 기타</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"{Message}"</code></td>
</tr>
<tr>
<td>6010</td>
<td>- 기타</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"{Message}"</code></td>
</tr>
<tr>
<td>6011</td>
<td>- 기타</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"{Message}"</code></td>
</tr>
<tr>
<td>6012</td>
<td>- 기타</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"{Message}"</code></td>
</tr>
<tr>
<td>6200</td>
<td>- 기타</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"Registering Quartz Job Initialization Plug-in."</code></td>
</tr>
<tr>
<td>6201</td>
<td>디버그</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"Scheduled file scan job for data file: {FileName}, at interval: {ScanInterval}"</code></td>
</tr>
<tr>
<td>6202</td>
<td>오류</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"Error starting background-task for watching jobs file."</code></td>
</tr>
<tr>
<td>6203</td>
<td>오류</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"Error while notifying SchedulerListener of error"</code></td>
</tr>
<tr>
<td>6204</td>
<td>오류</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"Original error while notifying scheduler listeners: {Message}"</code></td>
</tr>
<tr>
<td>6205</td>
<td>오류</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"Could not schedule jobs and triggers from file {FileName}: {Message}"</code></td>
</tr>
<tr>
<td>6206</td>
<td>(주)오토텍</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"File named '{FileName}' does not exist."</code></td>
</tr>
<tr>
<td>6207</td>
<td>(주)오토텍</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"Error closing jobs file {FileName}"</code></td>
</tr>
<tr>
<td>6300</td>
<td>- 기타</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"Parsing JSON file: {FileName}"</code></td>
</tr>
<tr>
<td>6301</td>
<td>- 기타</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"Deleting all jobs in ALL groups"</code></td>
</tr>
<tr>
<td>6302</td>
<td>- 기타</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"Deleting all jobs in group: {Group}"</code></td>
</tr>
<tr>
<td>6303</td>
<td>- 기타</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"Deleting all triggers in ALL groups"</code></td>
</tr>
<tr>
<td>6304</td>
<td>- 기타</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"Deleting all triggers in group: {Group}"</code></td>
</tr>
<tr>
<td>6305</td>
<td>- 기타</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"Deleting job: {JobKey}"</code></td>
</tr>
<tr>
<td>6306</td>
<td>- 기타</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"Deleting trigger: {TriggerKey}"</code></td>
</tr>
<tr>
<td>6320</td>
<td>- 기타</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"Registering Quartz JSON Job Initialization Plug-in"</code></td>
</tr>
<tr>
<td>6321</td>
<td>디버그</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"Scheduled file scan job for data file: {FileName}, at interval: {ScanInterval}"</code></td>
</tr>
<tr>
<td>6322</td>
<td>오류</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"Error starting background-task for watching JSON jobs file"</code></td>
</tr>
<tr>
<td>6323</td>
<td>오류</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"Could not schedule jobs and triggers from JSON file {FileName}"</code></td>
</tr>
<tr>
<td>6324</td>
<td>오류</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"Error while notifying SchedulerListener of error"</code></td>
</tr>
<tr>
<td>6325</td>
<td>(주)오토텍</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"File named '{FileName}' does not exist"</code></td>
</tr>
<tr>
<td>6326</td>
<td>(주)오토텍</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"Error closing jobs file {FileName}"</code></td>
</tr>
<tr>
<td>7000</td>
<td>- 기타</td>
<td><code>Quartz.Jobs</code></td>
<td><code>"Directory {DirectoryName} contents updated, notifying listener."</code></td>
</tr>
<tr>
<td>7001</td>
<td>디버그</td>
<td><code>Quartz.Jobs</code></td>
<td><code>"Directory '{Directory}' contents unchanged."</code></td>
</tr>
<tr>
<td>7002</td>
<td>(주)오토텍</td>
<td><code>Quartz.Jobs</code></td>
<td><code>"Directory '{DirectoryName}' does not exist."</code></td>
</tr>
<tr>
<td>7100</td>
<td>(주)오토텍</td>
<td><code>Quartz.Jobs</code></td>
<td><code>"File '{FileName}' does not exist."</code></td>
</tr>
<tr>
<td>7101</td>
<td>- 기타</td>
<td><code>Quartz.Jobs</code></td>
<td><code>"File '{FileName}' updated, notifying listener."</code></td>
</tr>
<tr>
<td>7102</td>
<td>디버그</td>
<td><code>Quartz.Jobs</code></td>
<td><code>"File '{FileName}' unchanged."</code></td>
</tr>
<tr>
<td>7200</td>
<td>- 기타</td>
<td><code>Quartz.Jobs</code></td>
<td><code>"About to run {Command} {Temp}..."</code></td>
</tr>
<tr>
<td>7201</td>
<td>- 기타</td>
<td><code>Quartz.Jobs</code></td>
<td><code>"stdout&gt;{Line}"</code></td>
</tr>
<tr>
<td>7202</td>
<td>(주)오토텍</td>
<td><code>Quartz.Jobs</code></td>
<td><code>"stderr&gt;{Line}"</code></td>
</tr>
<tr>
<td>7203</td>
<td>오류</td>
<td><code>Quartz.Jobs</code></td>
<td><code>"Error consuming {Type} stream of spawned process."</code></td>
</tr>
<tr>
<td>7204</td>
<td>- 기타</td>
<td><code>Quartz.Jobs</code></td>
<td><code>"The process exited with code {ExitCode}, but {DrainTimeout} later a process it started still holds its output open. The job completes, and that process's lines keep being logged."</code></td>
</tr>
<tr>
<td>7300</td>
<td>(주)오토텍</td>
<td><code>Quartz.Jobs</code></td>
<td><code>"SMTP credentials are being read from job data ('{UserNameKey}' / '{PasswordKey}'), which a persistent job store writes to the database and replicates to every node in the cluster. Register an ICredentialsByHost with the container instead."</code></td>
</tr>
<tr>
<td>7301</td>
<td>- 기타</td>
<td><code>Quartz.Jobs</code></td>
<td><code>"Sending message {MailMessage}"</code></td>
</tr>
<tr>
<td>8000</td>
<td>디버그</td>
<td><code>Quartz.Extensions.Redis</code></td>
<td><code>"Lock '{LockName}' is desired by: {RequestorId}"</code></td>
</tr>
<tr>
<td>8001</td>
<td>디버그</td>
<td><code>Quartz.Extensions.Redis</code></td>
<td><code>"Lock '{LockName}' already owned by: {RequestorId}"</code></td>
</tr>
<tr>
<td>8002</td>
<td>디버그</td>
<td><code>Quartz.Extensions.Redis</code></td>
<td><code>"Lock '{LockName}' is being obtained: {RequestorId}"</code></td>
</tr>
<tr>
<td>8003</td>
<td>디버그</td>
<td><code>Quartz.Extensions.Redis</code></td>
<td><code>"Lock '{LockName}' was not obtained by: {RequestorId} - cancelled"</code></td>
</tr>
<tr>
<td>8004</td>
<td>디버그</td>
<td><code>Quartz.Extensions.Redis</code></td>
<td><code>"Lock '{LockName}' given to: {RequestorId}"</code></td>
</tr>
<tr>
<td>8005</td>
<td>(주)오토텍</td>
<td><code>Quartz.Extensions.Redis</code></td>
<td><code>"Lock '{LockName}' attempt to return by: {RequestorId} -- but not owner!"</code></td>
</tr>
<tr>
<td>8006</td>
<td>(주)오토텍</td>
<td><code>Quartz.Extensions.Redis</code></td>
<td><code>"stack-trace of wrongful returner: {StackTrace}"</code></td>
</tr>
<tr>
<td>8007</td>
<td>디버그</td>
<td><code>Quartz.Extensions.Redis</code></td>
<td><code>"Lock '{LockName}' returned by: {RequestorId}"</code></td>
</tr>
<tr>
<td>8008</td>
<td>(주)오토텍</td>
<td><code>Quartz.Extensions.Redis</code></td>
<td><code>"Failed to release Redis lock '{LockName}'"</code></td>
</tr>
<tr>
<td>8009</td>
<td>- 기타</td>
<td><code>Quartz.Extensions.Redis</code></td>
<td><code>"Connecting to Redis"</code></td>
</tr>
<tr>
<td>8010</td>
<td>- 기타</td>
<td><code>Quartz.Extensions.Redis</code></td>
<td><code>"Closing the Redis connection"</code></td>
</tr>
<tr>
<td>9000</td>
<td>디버그</td>
<td><code>Quartz.AspNetCore</code></td>
<td><code>"BadHttpRequestException thrown"</code></td>
</tr>
<tr>
<td>9001</td>
<td>디버그</td>
<td><code>Quartz.AspNetCore</code></td>
<td><code>"Failed to deserialize request"</code></td>
</tr>
<tr>
<td>9002</td>
<td>디버그</td>
<td><code>Quartz.AspNetCore</code></td>
<td><code>"NotFoundException thrown"</code></td>
</tr>
<tr>
<td>9003</td>
<td>(주)오토텍</td>
<td><code>Quartz.AspNetCore</code></td>
<td><code>"SchedulerException thrown when handling api request to url {Url}"</code></td>
</tr>
<tr>
<td>9004</td>
<td>오류</td>
<td><code>Quartz.AspNetCore</code></td>
<td><code>"Exception thrown when handling api request to url {Url}"</code></td>
</tr>
<tr>
<td>9005</td>
<td>(주)오토텍</td>
<td><code>Quartz.AspNetCore</code></td>
<td><code>"Api request refused: {Reason}"</code></td>
</tr>
<tr>
<td>9006</td>
<td>디버그</td>
<td><code>Quartz.AspNetCore</code></td>
<td><code>"Api request abandoned by the caller: {Url}"</code></td>
</tr>
<tr>
<td>9007</td>
<td>- 기타</td>
<td><code>Quartz.AspNetCore</code></td>
<td><code>"Api user {User} performed {Operation} on scheduler {SchedulerName}: {Route}"</code></td>
</tr>
<tr>
<td>9008</td>
<td>디버그</td>
<td><code>Quartz.AspNetCore</code></td>
<td><code>"NotSupportedException thrown"</code></td>
</tr>
<tr>
<td>9009</td>
<td>(주)오토텍</td>
<td><code>Quartz.AspNetCore</code></td>
<td><code>"Api user {User} was refused {Operation} on scheduler {SchedulerName}: it needs {Access}"</code></td>
</tr>
<tr>
<td>9010</td>
<td>(주)오토텍</td>
<td><code>Quartz.AspNetCore</code></td>
<td><code>"Target {Target} is not reachable for {Operation} on scheduler {SchedulerName}: {Reason}"</code></td>
</tr>
<tr>
<td>9011</td>
<td>(주)오토텍</td>
<td><code>Quartz.AspNetCore</code></td>
<td><code>"Target {Target} did not answer {Operation} on scheduler {SchedulerName} in time: {Reason}"</code></td>
</tr>
<tr>
<td>9012</td>
<td>(주)오토텍</td>
<td><code>Quartz.AspNetCore</code></td>
<td><code>"Target {Target} refused {Operation} on scheduler {SchedulerName}: {Reason}"</code></td>
</tr>
<tr>
<td>9013</td>
<td>오류</td>
<td><code>Quartz.AspNetCore</code></td>
<td><code>"Recording an operator action with {Recorder} failed"</code></td>
</tr>
<tr>
<td>9014</td>
<td>오류</td>
<td><code>Quartz.AspNetCore</code></td>
<td><code>"Target {Target} did not serve {Operation} on scheduler {SchedulerName}: {Fault}, {Reason}"</code></td>
</tr>
<tr>
<td>9015</td>
<td>(주)오토텍</td>
<td><code>Quartz.AspNetCore</code></td>
<td><code>"Api user {User} was refused {Operation} on scheduler {SchedulerName} by the application's audit: {Reason}"</code></td>
</tr>
<tr>
<td>9016</td>
<td>오류</td>
<td><code>Quartz.AspNetCore</code></td>
<td><code>"Auditor {Auditor} failed to authorize {Operation} on scheduler {SchedulerName}; the request was refused"</code></td>
</tr>
<tr>
<td>9017</td>
<td>오류</td>
<td><code>Quartz.AspNetCore</code></td>
<td><code>"Auditor {Auditor} failed to record {Operation} on scheduler {SchedulerName}, which ended {Result}"</code></td>
</tr>
<tr>
<td>9100</td>
<td>- 기타</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Dashboard user {User} performed {Action} on {Target} of scheduler {SchedulerName}: {Outcome} (origin {Origin}, node {Node})"</code></td>
</tr>
<tr>
<td>9101</td>
<td>- 기타</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Dashboard user {User} attempted {Action} on {Target} of scheduler {SchedulerName} and it failed: {Reason} (origin {Origin}, node {Node})"</code></td>
</tr>
<tr>
<td>9102</td>
<td>디버그</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Dashboard connection {ConnectionId} opened for user {User}"</code></td>
</tr>
<tr>
<td>9103</td>
<td>디버그</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Dashboard connection {ConnectionId} closed for user {User}"</code></td>
</tr>
<tr>
<td>9104</td>
<td>(주)오토텍</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Forwarding scheduler {SchedulerName} events to the dashboard hub failed; it subscribes again while the dashboard lists the scheduler"</code></td>
</tr>
<tr>
<td>9105</td>
<td>- 기타</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Cluster {Target} formed for scheduler {SchedulerName} from targets {Members}"</code></td>
</tr>
<tr>
<td>9106</td>
<td>- 기타</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Cluster {PreviousTarget} for scheduler {SchedulerName} is now {Target}: members {Members}"</code></td>
</tr>
<tr>
<td>9107</td>
<td>- 기타</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Cluster {Target} for scheduler {SchedulerName} dissolved; its targets are listed on their own again"</code></td>
</tr>
<tr>
<td>9108</td>
<td>(주)오토텍</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Fleet detection round failed; the clusters stay as the last round left them"</code></td>
</tr>
<tr>
<td>9109</td>
<td>디버그</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Member {Member} of cluster {Target} did not answer this round and stays in the cluster as an unreachable node"</code></td>
</tr>
<tr>
<td>9110</td>
<td>디버그</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Target {Target} did not answer the fleet detection round"</code></td>
</tr>
<tr>
<td>9111</td>
<td>(주)오토텍</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Agent connection {ConnectionId} refused: {Reason}"</code></td>
</tr>
<tr>
<td>9112</td>
<td>- 기타</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Agent {Target} registered scheduler {SchedulerName} ({InstanceId}, Quartz {Version})"</code></td>
</tr>
<tr>
<td>9113</td>
<td>(주)오토텍</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Agent {Target} registration for {SchedulerName} refused: {Reason}"</code></td>
</tr>
<tr>
<td>9114</td>
<td>- 기타</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Agent {Target} disconnected; scheduler {SchedulerName} is reported Unknown until it reconnects"</code></td>
</tr>
<tr>
<td>9115</td>
<td>- 기타</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Agent {Target} forgotten after {ForgetAfter} without reconnecting"</code></td>
</tr>
<tr>
<td>9116</td>
<td>(주)오토텍</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Agent {Target} missed {Missed} heartbeats; scheduler {SchedulerName} is reported Unknown"</code></td>
</tr>
<tr>
<td>9117</td>
<td>오류</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"The agent liveness sweep failed; the next one runs in {Interval}"</code></td>
</tr>
<tr>
<td>9118</td>
<td>(주)오토텍</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Dashboard user {User} was refused {Action} on {Target} of scheduler {SchedulerName}: it needs {Access} (origin {Origin}, node {Node})"</code></td>
</tr>
<tr>
<td>9119</td>
<td>(주)오토텍</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Dashboard user {User} was refused {Action} on {Target} of scheduler {SchedulerName} by the application's audit: {Reason} (origin {Origin}, node {Node})"</code></td>
</tr>
<tr>
<td>9120</td>
<td>오류</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Auditor {Auditor} failed to authorize {Operation} on scheduler {SchedulerName}; the action was refused"</code></td>
</tr>
<tr>
<td>9121</td>
<td>오류</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Auditor {Auditor} failed to record {Operation} on scheduler {SchedulerName}, which ended {Result}"</code></td>
</tr>
<tr>
<td>9200</td>
<td>(주)오토텍</td>
<td><code>Quartz.HttpClient</code></td>
<td><code>"Skipped live events of kind {Kind} from scheduler {SchedulerName}: this version of Quartz.HttpClient does not know the kind. Upgrade the client to receive them."</code></td>
</tr>
<tr>
<td>9201</td>
<td>(주)오토텍</td>
<td><code>Quartz.HttpClient</code></td>
<td><code>"Skipped a live event of kind {Kind} from scheduler {SchedulerName} that could not be read."</code></td>
</tr>
<tr>
<td>9202</td>
<td>(주)오토텍</td>
<td><code>Quartz.HttpClient</code></td>
<td><code>"Left a {Item} out of a listing from scheduler {SchedulerName}: its {EnumType} is {Name}, which this version of Quartz.HttpClient does not know. Upgrade the client to list it."</code></td>
</tr>
<tr>
<td>9203</td>
<td>- 기타</td>
<td><code>Quartz.HttpClient</code></td>
<td><code>"Read the {EnumType} {Name} from scheduler {SchedulerName} as {ReadAs}: this version of Quartz.HttpClient does not know the name."</code></td>
</tr>
<tr>
<td>9300</td>
<td>- 기타</td>
<td><code>Quartz.Dashboard.Agent</code></td>
<td><code>"Registered with dashboard {Endpoint} as {Target}/{SchedulerName}"</code></td>
</tr>
<tr>
<td>9301</td>
<td>(주)오토텍</td>
<td><code>Quartz.Dashboard.Agent</code></td>
<td><code>"Dashboard {Endpoint} unreachable since {Since}; retrying"</code></td>
</tr>
<tr>
<td>9302</td>
<td>(주)오토텍</td>
<td><code>Quartz.Dashboard.Agent</code></td>
<td><code>"Dashboard {Endpoint} refused registration: {Reason}"</code></td>
</tr>
<tr>
<td>9303</td>
<td>- 기타</td>
<td><code>Quartz.Dashboard.Agent</code></td>
<td><code>"Connection to {Endpoint} closed: {Reason}; reconnecting"</code></td>
</tr>
<tr>
<td>9304</td>
<td>(주)오토텍</td>
<td><code>Quartz.Dashboard.Agent</code></td>
<td><code>"Operation {Operation} refused: {Reason}"</code></td>
</tr>
<tr>
<td>9305</td>
<td>오류</td>
<td><code>Quartz.Dashboard.Agent</code></td>
<td><code>"Operation {Operation} failed"</code></td>
</tr>
<tr>
<td>9400</td>
<td>- 기타</td>
<td><code>Quartz.Dashboard.Host</code></td>
<td><code>"Dashboard host started at {DashboardPath}: authentication {Mode}, {HttpTargets} HTTP target(s), {StoreTargets} attached store(s), accepting agents: {AcceptsAgents}"</code></td>
</tr>
<tr>
<td>9401</td>
<td>(주)오토텍</td>
<td><code>Quartz.Dashboard.Host</code></td>
<td><code>"Authentication is Unsecured: every visitor is signed in, without a credential, at {Access}. Use Token or OpenIdConnect anywhere a visitor is not already trusted"</code></td>
</tr>
<tr>
<td>9402</td>
<td>주요특징</td>
<td><code>Quartz.Dashboard.Host</code></td>
<td><code>"The dashboard host refuses to start: {Problem}"</code></td>
</tr>
<tr>
<td>9403</td>
<td>- 기타</td>
<td><code>Quartz.Dashboard.Host</code></td>
<td><code>"A visitor signed in as {Role} through {Via}"</code></td>
</tr>
<tr>
<td>9404</td>
<td>(주)오토텍</td>
<td><code>Quartz.Dashboard.Host</code></td>
<td><code>"A sign-in through {Via} was refused: the token matched no role"</code></td>
</tr>
<tr>
<td>9405</td>
<td>(주)오토텍</td>
<td><code>Quartz.Dashboard.Host</code></td>
<td><code>"A token in the address was refused: Quartz:Dashboard:Authentication:AllowTokenInUrl is not set"</code></td>
</tr>
<tr>
<td>9406</td>
<td>- 기타</td>
<td><code>Quartz.Dashboard.Host</code></td>
<td><code>"A visitor signed out"</code></td>
</tr>
<tr>
<td>9407</td>
<td>- 기타</td>
<td><code>Quartz.Dashboard.Host</code></td>
<td><code>"HTTP target {Target} reaches scheduler {SchedulerName} at {Address}"</code></td>
</tr>
<tr>
<td>9408</td>
<td>- 기타</td>
<td><code>Quartz.Dashboard.Host</code></td>
<td><code>"Store-attached target {Target} reads a {Provider} database with the {Serializer} serializer"</code></td>
</tr>
<tr>
<td>9409</td>
<td>- 기타</td>
<td><code>Quartz.Dashboard.Host</code></td>
<td><code>"Accepting agents at {HubPath}. Run one instance of the host while it accepts agents"</code></td>
</tr>
<tr>
<td>9410</td>
<td>(주)오토텍</td>
<td><code>Quartz.Dashboard.Host</code></td>
<td><code>"A bearer token presented to the HTTP API was refused: it matched no role"</code></td>
</tr>
<tr>
<td>9500</td>
<td>- 기타</td>
<td><code>Quartz.Mcp</code></td>
<td><code>"MCP user {User} ({Client}) performed {Tool} on scheduler {SchedulerKey}: {Subject}"</code></td>
</tr>
<tr>
<td>9501</td>
<td>(주)오토텍</td>
<td><code>Quartz.Mcp</code></td>
<td><code>"MCP user {User} was refused {Tool} on scheduler {SchedulerKey}: {Reason}"</code></td>
</tr>
<tr>
<td>9502</td>
<td>(주)오토텍</td>
<td><code>Quartz.Mcp</code></td>
<td><code>"MCP user {User} was refused the confirmation of {Tool} on scheduler {SchedulerKey}: {Reason}"</code></td>
</tr>
<tr>
<td>9503</td>
<td>(주)오토텍</td>
<td><code>Quartz.Mcp</code></td>
<td><code>"MCP user {User} was rate limited calling {Tool} on scheduler {SchedulerKey}: retry after {RetryAfterSeconds} s"</code></td>
</tr>
<tr>
<td>9504</td>
<td>(주)오토텍</td>
<td><code>Quartz.Mcp</code></td>
<td><code>"MCP request refused: {Reason}"</code></td>
</tr>
<tr>
<td>9505</td>
<td>오류</td>
<td><code>Quartz.Mcp</code></td>
<td><code>"Auditor {Auditor} failed to authorize {Operation} on scheduler {SchedulerKey}; the call was refused"</code></td>
</tr>
<tr>
<td>9506</td>
<td>오류</td>
<td><code>Quartz.Mcp</code></td>
<td><code>"Auditor {Auditor} failed to record {Operation} on scheduler {SchedulerKey}, which ended {Result}"</code></td>
</tr>
<tr>
<td>10000</td>
<td>- 기타</td>
<td><code>Quartz.Weasel</code></td>
<td><code>"Applied the schema changes scheduler '{SchedulerName}' needs to {Database} ({Difference})"</code></td>
</tr>
<tr>
<td>10001</td>
<td>디버그</td>
<td><code>Quartz.Weasel</code></td>
<td><code>"The schema of scheduler '{SchedulerName}' in {Database} already matches the model"</code></td>
</tr>
<tr>
<td>10002</td>
<td>- 기타</td>
<td><code>Quartz.Weasel</code></td>
<td><code>"Not applying the schema of scheduler '{SchedulerName}' at startup, because AutoCreate is {AutoCreate}; the store still validates it"</code></td>
</tr>
<tr>
<td>10003</td>
<td>오류</td>
<td><code>Quartz.Weasel</code></td>
<td><code>"Could not apply the schema of scheduler '{SchedulerName}' at startup; continuing because the active JasperFx profile's ResourceMigrationFailureMode is ContinueOnFailures"</code></td>
</tr>
<tr>
<td>10004</td>
<td>- 기타</td>
<td><code>Quartz.Weasel</code></td>
<td><code>"Executing schema change for scheduler '{SchedulerName}': {Sql}"</code></td>
</tr>
<tr>
<td>10005</td>
<td>(주)오토텍</td>
<td><code>Quartz.Weasel</code></td>
<td><code>"Destructive schema change for scheduler '{SchedulerName}': {Description}"</code></td>
</tr>
<tr>
<td>10006</td>
<td>디버그</td>
<td><code>Quartz.Weasel</code></td>
<td><code>"Keeping objects the model of scheduler '{SchedulerName}' does not declare: {Description}"</code></td>
</tr>
<tr>
<td>10007</td>
<td>오류</td>
<td><code>Quartz.Weasel</code></td>
<td><code>"Schema change for scheduler '{SchedulerName}' failed: {Sql}"</code></td>
</tr>
<tr>
<td>10008</td>
<td>(주)오토텍</td>
<td><code>Quartz.Weasel</code></td>
<td><code>"Applying the schema of scheduler '{SchedulerName}' to {Database} failed on attempt {Attempt} of {Attempts}; reading the schema again in case another process was applying it at the same time"</code></td>
</tr>
<tr>
<td>10009</td>
<td>- 기타</td>
<td><code>Quartz.Weasel</code></td>
<td><code>"Another process finished applying the schema of scheduler '{SchedulerName}' to {Database} first"</code></td>
</tr>
</tbody></table>
<h2 id="see-also">관련 문서</h2>
<ul>
<li><a href="#/quartz-4.x/operations">클러스터 운영</a> — 뭔가 잘못 의미하는 이벤트에 대해 무엇을 할</li>
<li><a href="#/quartz-4.x/packages/opentelemetry-integration">Observability</a> - 로그에 응답하는 추적 및 메트릭스</li>
<li><a href="#/troubleshooting">문제 해결</a> — 증상이 사건이 나타났습니다.</li>
</ul>
`,
  en: `<p>Every message Quartz.NET writes carries a <strong>stable event id</strong>. An id is what an operator filters, alerts
and dashboards on: a message can be reworded and a template can gain a placeholder, but the id that came
before goes on meaning the same event. This page is every id that ships, so a line in your log can be
looked up rather than guessed at.</p>
<p>Ids are allocated in ranges, one set per package, so two Quartz packages loaded into the same process
never disagree about what an id means:</p>
<table>
<thead>
<tr>
<th>Range</th>
<th>Package</th>
<th>Area</th>
</tr>
</thead>
<tbody><tr>
<td>1000–1999</td>
<td><code>Quartz</code></td>
<td>scheduler core</td>
</tr>
<tr>
<td>2000–2999</td>
<td><code>Quartz</code></td>
<td>in-memory store</td>
</tr>
<tr>
<td>3000–3499</td>
<td><code>Quartz</code></td>
<td>ADO.NET store</td>
</tr>
<tr>
<td>3500–3599</td>
<td><code>Quartz</code></td>
<td>clustering</td>
</tr>
<tr>
<td>3600–3699</td>
<td><code>Quartz</code></td>
<td>misfire handling</td>
</tr>
<tr>
<td>3700–3799</td>
<td><code>Quartz</code></td>
<td>lock handlers</td>
</tr>
<tr>
<td>4000–4999</td>
<td><code>Quartz</code></td>
<td>configuration, dependency injection and hosting</td>
</tr>
<tr>
<td>5000–5999</td>
<td><code>Quartz</code></td>
<td>serialization, type loading, triggers, calendars and utilities</td>
</tr>
<tr>
<td>6000–6999</td>
<td><code>Quartz.Plugins</code></td>
<td>plugins</td>
</tr>
<tr>
<td>7000–7999</td>
<td><code>Quartz.Jobs</code></td>
<td>jobs</td>
</tr>
<tr>
<td>8000–8999</td>
<td><code>Quartz.Extensions.Redis</code></td>
<td>Redis</td>
</tr>
<tr>
<td>9000–9099</td>
<td><code>Quartz.AspNetCore</code></td>
<td>the HTTP API</td>
</tr>
<tr>
<td>9100–9199</td>
<td><code>Quartz.Dashboard</code></td>
<td>the dashboard</td>
</tr>
<tr>
<td>9200–9299</td>
<td><code>Quartz.HttpClient</code></td>
<td>the HTTP client</td>
</tr>
<tr>
<td>10000–10099</td>
<td><code>Quartz.Weasel</code></td>
<td>Weasel schema management, for every dialect package</td>
</tr>
</tbody></table>
<p>Quartz logs through <code>Microsoft.Extensions.Logging</code> and writes nothing above <code>Error</code>, so a
<code>LogLevel.Critical</code> in your log is never Quartz's. Under a host it uses whatever the application already
configured; a standalone scheduler is told where to log with <code>LogProvider.SetLogProvider(loggerFactory)</code> —
see <a href="#/quartz-4.x/packages/opentelemetry-integration#logging">Observability</a>.</p>
<blockquote>
<p><strong>TIP</strong>  Filtering by id
<code>ILoggerFactory</code>'s own filters select by category and level, not by id, so filtering on an id is the
logging provider's job — Serilog's <code>EventId.Id</code> property, an OpenTelemetry log processor, or a query in
whatever collects the logs. The categories are the declaring types, which is why the table below names
each event's source as well.</p>
</blockquote>
<h2 id="every-event">Every event</h2>
<p>Generated from the snapshots the log catalogue tests keep, so this table cannot drift from what the
packages emit. Adding an event, renumbering one or rewording a message is a reviewed diff in
<code>src/*/Verify/LogEventCatalogTest_*.verified.txt</code>, and <code>dotnet fallout DocsLogEvents</code> brings this page
along.</p>
<p>A <code>{Placeholder}</code> in a template is a structured-logging property, and its name is the property name a
structured sink records — which is what makes matching on the <em>shape</em> of a message reliable where
matching on its text is not.</p>
<table>
<thead>
<tr>
<th>Id</th>
<th>Level</th>
<th>Package</th>
<th>Message template</th>
</tr>
</thead>
<tbody><tr>
<td>1000</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"JobFactory set to: {Value}"</code></td>
</tr>
<tr>
<td>1001</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Quartz Scheduler created"</code></td>
</tr>
<tr>
<td>1002</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Scheduler {SchedulerIdentifier} started."</code></td>
</tr>
<tr>
<td>1003</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Unable to start scheduler after startup delay."</code></td>
</tr>
<tr>
<td>1004</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Scheduler {SchedulerIdentifier} paused."</code></td>
</tr>
<tr>
<td>1005</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Scheduler {SchedulerIdentifier} shutting down."</code></td>
</tr>
<tr>
<td>1006</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Scheduler {SchedulerIdentifier} gave up waiting for its running jobs, which are still executing. Their job store updates may not complete, and the store is about to be shut down under them."</code></td>
</tr>
<tr>
<td>1007</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Scheduler {SchedulerIdentifier} Shutdown complete."</code></td>
</tr>
<tr>
<td>1008</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Error while notifying SchedulerListener of error"</code></td>
</tr>
<tr>
<td>1009</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"  Original error (for notification) was: {Message}"</code></td>
</tr>
<tr>
<td>1010</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Error while notifying SchedulerListener of unscheduled job. Trigger={TriggerKey}"</code></td>
</tr>
<tr>
<td>1011</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Error while notifying SchedulerListener of paused group: {Group}"</code></td>
</tr>
<tr>
<td>1012</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Error while notifying SchedulerListener of trigger in error state. Trigger={TriggerKey}"</code></td>
</tr>
<tr>
<td>1013</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Error while notifying SchedulerListener of job triggers in error state. Job={JobKey}"</code></td>
</tr>
<tr>
<td>1014</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Error while notifying SchedulerListener of paused trigger. Trigger={TriggerKey}"</code></td>
</tr>
<tr>
<td>1015</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Error while notifying SchedulerListener of resumed trigger. Trigger={TriggerKey}"</code></td>
</tr>
<tr>
<td>1016</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Error while notifying SchedulerListener of paused job. Job={JobKey}"</code></td>
</tr>
<tr>
<td>1017</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Error while notifying SchedulerListener of resumed job: {JobKey}"</code></td>
</tr>
<tr>
<td>1018</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Error while notifying SchedulerListener of resumed group: {Group}"</code></td>
</tr>
<tr>
<td>1019</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Error while notifying SchedulerListener of {Action}"</code></td>
</tr>
<tr>
<td>1020</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Scheduler {SchedulerIdentifier} is shutting down with {ExecutingJobCount} job(s) still executing, and is not waiting for them. Pass waitForJobsToComplete: true (or set QuartzHostedServiceOptions.WaitForJobsToComplete) to let them finish; ShutdownJobInterruption is {ShutdownJobInterruption}, which decides whether they are asked to stop rather than simply abandoned."</code></td>
</tr>
<tr>
<td>1021</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Something is subscribed to the DiagnosticListener named '{DiagnosticListenerName}', which Quartz 3.x published on and 4.x does not. Nothing will arrive there. 4.x emits spans on ActivitySource("{ActivitySourceName}") and metrics on Meter("{MeterName}") -- subscribe with AddSource(QuartzInstrumentation.ActivitySourceName) and AddMeter(QuartzInstrumentation.MeterName), and drop OpenTelemetry.Instrumentation.Quartz, which emits nothing here."</code></td>
</tr>
<tr>
<td>1030</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Batch acquisition of {TriggerCount} triggers"</code></td>
</tr>
<tr>
<td>1031</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"quartzSchedulerThreadLoop: RuntimeException {Message}"</code></td>
</tr>
<tr>
<td>1032</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"DbException while firing trigger {Trigger}"</code></td>
</tr>
<tr>
<td>1033</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"ThreadPool.TryRun() returned false due to scheduler shutdown, completing trigger"</code></td>
</tr>
<tr>
<td>1034</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"ThreadPool.TryRun() returned false"</code></td>
</tr>
<tr>
<td>1035</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Runtime error occurred in main trigger firing loop."</code></td>
</tr>
<tr>
<td>1036</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Error releasing acquired trigger '{TriggerKey}' {Context}"</code></td>
</tr>
<tr>
<td>1037</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Interrupting fire instance {FireInstanceId} of trigger {TriggerKey}: a new firing of it is starting, and its overlap policy is CancelPrevious"</code></td>
</tr>
<tr>
<td>1038</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Could not interrupt fire instance {FireInstanceId} of trigger {TriggerKey} for its CancelPrevious overlap policy; it runs on beside the new firing"</code></td>
</tr>
<tr>
<td>1039</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Interrupting fire instance {FireInstanceId} of job {JobKey}: another node asked for it through the job store"</code></td>
</tr>
<tr>
<td>1040</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Could not read the interrupt requests of this node's firings; they are read again after the next check-in"</code></td>
</tr>
<tr>
<td>1050</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Calling Execute on job {JobKey}"</code></td>
</tr>
<tr>
<td>1051</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Job {JobDetailKey} was cancelled"</code></td>
</tr>
<tr>
<td>1052</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Job {JobDetailKey} threw a JobExecutionException: "</code></td>
</tr>
<tr>
<td>1053</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Job {JobDetailKey} threw an unhandled Exception: "</code></td>
</tr>
<tr>
<td>1054</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Trigger instruction : {InstructionCode}"</code></td>
</tr>
<tr>
<td>1055</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Rescheduling trigger to reexecute"</code></td>
</tr>
<tr>
<td>1056</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Job of trigger {TriggerKey} failed; retry {Attempt} of {MaxAttempts} scheduled for {RetryTimeUtc}"</code></td>
</tr>
<tr>
<td>1057</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Job of trigger {TriggerKey} failed after {Attempt} of {MaxAttempts} retries; the occurrence is over and the trigger keeps its ordinary schedule"</code></td>
</tr>
<tr>
<td>1058</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Could not record the progress of fire instance {FireInstanceId} of job {JobKey}; the job carries on"</code></td>
</tr>
<tr>
<td>1059</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"The metrics job {JobKey} reported were not recorded: as JSON they come to more than {MaxLength} characters"</code></td>
</tr>
<tr>
<td>1060</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"The metrics job {JobKey} reported were not recorded: writing metric {MetricName} threw"</code></td>
</tr>
<tr>
<td>1061</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Job listener {ListenerName} threw while hearing the progress of fire instance {FireInstanceId} of job {JobKey}; the job carries on"</code></td>
</tr>
<tr>
<td>1062</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Job of trigger {TriggerKey} failed after {Attempt} of {MaxAttempts} retries under an inherited retry policy, and the next retry had no room before the trigger's next occurrence or end; the trigger keeps its ordinary schedule"</code></td>
</tr>
<tr>
<td>1063</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"The items job {JobKey} reported were not recorded: reading them threw"</code></td>
</tr>
<tr>
<td>1070</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Initialized Scheduler Signaller of type: {Type}"</code></td>
</tr>
<tr>
<td>1071</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Error notifying listeners of trigger misfire."</code></td>
</tr>
<tr>
<td>1072</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Error notifying listeners of a skipped trigger firing."</code></td>
</tr>
<tr>
<td>1080</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"{Message} (scheduler: {SchedulerName})"</code></td>
</tr>
<tr>
<td>1081</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"{Message} (scheduler: {SchedulerName}, trigger: {TriggerKey}, job: {JobKey}, fire instance: {FireInstanceId})"</code></td>
</tr>
<tr>
<td>1090</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Job {JobKey} exceeded the {Budget} it was allowed; interrupting fire instance {FireInstanceId}"</code></td>
</tr>
<tr>
<td>1091</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Job {JobKey} finished before the interrupt its timeout asked for reached fire instance {FireInstanceId}"</code></td>
</tr>
<tr>
<td>1092</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Interrupting timed out job {JobKey}, fire instance {FireInstanceId}, failed"</code></td>
</tr>
<tr>
<td>1093</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Scheduler {SchedulerIdentifier} {Verb} execution groups {Groups}{ClusterNote}"</code></td>
</tr>
<tr>
<td>1094</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Job {JobKey}, fired by trigger {TriggerKey}, carries a job timeout of {Budget}, but this scheduler has no timeout middleware to enforce it: call AddJobTimeout() when configuring the scheduler. Said once; every firing that carries a job timeout runs unbounded until then"</code></td>
</tr>
<tr>
<td>1095</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Job {JobKey}, fired by trigger {TriggerKey}, carries '{Value}' as its job timeout, which is not a TimeSpan of zero or more in "c" form; the firing is bounded as if it carried none. Set it with WithJobTimeout"</code></td>
</tr>
<tr>
<td>2000</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"RAMJobStore initialized."</code></td>
</tr>
<tr>
<td>2001</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Skipping trigger {TriggerKey}: its job {JobKey} no longer exists"</code></td>
</tr>
<tr>
<td>2002</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Trigger {TriggerKey} references calendar '{CalendarName}', which does not exist - the fire was skipped and the trigger will not run until the calendar is added or the reference is cleared."</code></td>
</tr>
<tr>
<td>2003</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Deleting trigger"</code></td>
</tr>
<tr>
<td>2004</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Deleting cancelled - trigger still active"</code></td>
</tr>
<tr>
<td>2005</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Trigger {TriggerKey} set to ERROR state."</code></td>
</tr>
<tr>
<td>2006</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"All triggers of Job {JobKey} set to ERROR state."</code></td>
</tr>
<tr>
<td>2007</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Firing of trigger {TriggerKey} due at {ScheduledFireTimeUtc} skipped: an earlier firing of it is still running, and its overlap policy is Skip"</code></td>
</tr>
<tr>
<td>2008</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Fire of trigger {TriggerKey} failed; the rest of the batch fires without it"</code></td>
</tr>
<tr>
<td>2009</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Trigger {TriggerKey} failed to fire {Failures} times in a row and is set to ERROR state; ResetTriggerFromErrorState returns it once the cause is fixed"</code></td>
</tr>
<tr>
<td>2010</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Misfire handling of trigger {TriggerKey} failed; the trigger is left as it was, to be handled again, and the rest goes on without it"</code></td>
</tr>
<tr>
<td>2011</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Next fire time of trigger {TriggerKey}, which measures from completion, could not be computed; it is let go with the fire time its firing left on it"</code></td>
</tr>
<tr>
<td>3000</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Detected SQLite usage, changing to use SqliteLockHandler for in-memory locking"</code></td>
</tr>
<tr>
<td>3001</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"With SQLite we need to set AcquireTriggersWithinLock to true, changing"</code></td>
</tr>
<tr>
<td>3002</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Detected usage of SQLiteDelegate - forcing transaction isolation level to 'Serializable'"</code></td>
</tr>
<tr>
<td>3003</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"With SQLite all operations must be serialized, setting LockAllOperations to true"</code></td>
</tr>
<tr>
<td>3004</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"The configured transaction isolation level applies only to connections the job store opens itself: an operation running on a connection enlisted by the application uses that transaction's isolation level instead."</code></td>
</tr>
<tr>
<td>3005</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Detected usage of SqlServerDelegate - defaulting 'selectWithLockSQL' to '{DefaultLockSql}'."</code></td>
</tr>
<tr>
<td>3006</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Using db table-based data access locking (synchronization) via {LockHandlerType}."</code></td>
</tr>
<tr>
<td>3007</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Using thread monitor-based data access locking (synchronization) via {LockHandlerType}."</code></td>
</tr>
<tr>
<td>3008</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"A row-lock statement is configured, but SQLite serializes callers in process rather than by locking a row, so the statement is ignored."</code></td>
</tr>
<tr>
<td>3009</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"A row-lock statement is configured, but lock handler {LockHandlerType} was supplied rather than built by the job store, so the statement is ignored. Pass it to the handler's constructor, or remove the lock handler and let the store choose one."</code></td>
</tr>
<tr>
<td>3010</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Accepting enlisted transactions with SQLite keeps in-process locking: SqliteLockHandler releases the lock when the scheduling call returns, while the application transaction still holds the SQLite writer lock, so a concurrent scheduler operation can fail with 'database is locked' until that transaction completes. Keep enlisted transactions short, or use a database that supports row locking."</code></td>
</tr>
<tr>
<td>3011</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Accepting enlisted transactions with lock handler {LockHandlerType}, which does not lock in the database. Its locks are released before the application commits its transaction, so concurrent callers can act on scheduling data that is not visible to them yet."</code></td>
</tr>
<tr>
<td>3012</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Detected usage of SqlServerDelegate and UpdateRowLockHandler, removing 'quartz.jobStore.lockHandler.type' would allow more efficient SQL Server specific (UPDLOCK,ROWLOCK) row access"</code></td>
</tr>
<tr>
<td>3013</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Detected usage of SQL Server provider without SqlServerDelegate, SqlServerDelegate would provide better performance"</code></td>
</tr>
<tr>
<td>3014</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Successfully validated presence of {SchemaObjectCount} schema objects"</code></td>
</tr>
<tr>
<td>3015</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Failure occurred during job recovery: {ExceptionMessage}"</code></td>
</tr>
<tr>
<td>3016</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Database connection Shutdown unsuccessful."</code></td>
</tr>
<tr>
<td>3017</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Error returning lock: {ExceptionMessage}"</code></td>
</tr>
<tr>
<td>3018</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Freed {Count} triggers from 'acquired' / 'blocked' state."</code></td>
</tr>
<tr>
<td>3019</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Recovering {Count} jobs that were in-progress at the time of the last shut-down."</code></td>
</tr>
<tr>
<td>3020</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Recovery complete."</code></td>
</tr>
<tr>
<td>3021</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Removed {Count} 'complete' triggers."</code></td>
</tr>
<tr>
<td>3022</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Removed {Count} stale fired job entries."</code></td>
</tr>
<tr>
<td>3023</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Error recovering stale acquired trigger '{TriggerKey}'"</code></td>
</tr>
<tr>
<td>3024</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Recovered {RecoveredCount} trigger(s) stuck in ACQUIRED state (stale threshold: {StaleThreshold})"</code></td>
</tr>
<tr>
<td>3025</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Trigger {TriggerKey} reset from ERROR state to: {NewState}"</code></td>
</tr>
<tr>
<td>3026</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Error retrieving job, setting trigger state to ERROR."</code></td>
</tr>
<tr>
<td>3027</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Unable to set trigger state to ERROR."</code></td>
</tr>
<tr>
<td>3028</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Trigger {TriggerKey} returned null on nextFireTime and yet still exists in DB!"</code></td>
</tr>
<tr>
<td>3029</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Caught job persistence exception: {ExceptionMessage}"</code></td>
</tr>
<tr>
<td>3030</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Caught exception: {ExceptionMessage}"</code></td>
</tr>
<tr>
<td>3031</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Not firing trigger {TriggerKey} for [DisallowConcurrentExecution] job {JobKey} - already executing on another node."</code></td>
</tr>
<tr>
<td>3032</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Trigger {TriggerKey} references calendar '{CalendarName}', which does not exist - the fire was skipped and the trigger will not run until the calendar is added or the reference is cleared."</code></td>
</tr>
<tr>
<td>3033</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Trigger {Trigger} set to ERROR state."</code></td>
</tr>
<tr>
<td>3034</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"All triggers of Job {Job} set to ERROR state."</code></td>
</tr>
<tr>
<td>3035</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"ConnectionAndTransactionHolder passed to RollbackConnection was null, ignoring"</code></td>
</tr>
<tr>
<td>3036</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"ConnectionAndTransactionHolder passed to CommitConnection was null, ignoring"</code></td>
</tr>
<tr>
<td>3037</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"RetryExecuteInLocalTransactionLock: RuntimeException {ExceptionMessage}"</code></td>
</tr>
<tr>
<td>3038</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Transient exception on attempt {Attempt} of {TotalAttempts} in ExecuteInLocalTransactionLock, will retry after {RetryInterval}"</code></td>
</tr>
<tr>
<td>3039</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Created the schema objects missing under table prefix '{TablePrefix}'"</code></td>
</tr>
<tr>
<td>3040</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Schema creation under table prefix '{TablePrefix}' failed, but the schema validates, so another node created it first"</code></td>
</tr>
<tr>
<td>3041</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Schema creation under table prefix '{TablePrefix}' failed on attempt {Attempt} of {Attempts} and the schema does not validate yet, retrying"</code></td>
</tr>
<tr>
<td>3042</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Lock handler {LockHandlerType} failed to shut down, so whatever it opened is still open."</code></td>
</tr>
<tr>
<td>3043</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Firing of trigger {TriggerKey} due at {ScheduledFireTimeUtc} skipped: an earlier firing of it is still running, and its overlap policy is Skip"</code></td>
</tr>
<tr>
<td>3044</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Firing of trigger {TriggerKey} held until its running firing on {SchedulerInstanceId} ends: CancelPrevious cannot interrupt a firing on a node that is not known to read interrupt requests, which a node does from Quartz 4.6"</code></td>
</tr>
<tr>
<td>3045</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Completion of trigger {TriggerKey} found continuations awaiting it; running it again under TRIGGER_ACCESS"</code></td>
</tr>
<tr>
<td>3046</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Completion of trigger {TriggerKey} failed without TRIGGER_ACCESS; running it again under the lock"</code></td>
</tr>
<tr>
<td>3047</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Settled {Count} continuation(s) awaiting a trigger that no longer exists: {Released} released, {Parked} parked in ERROR"</code></td>
</tr>
<tr>
<td>3048</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Using configured lock handler {LockHandlerType} for data access locking (synchronization)."</code></td>
</tr>
<tr>
<td>3049</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Fire of trigger {TriggerKey} failed; the batch of {BatchSize} trigger(s) is rolled back and fired again without it, {Remaining} trigger(s) left"</code></td>
</tr>
<tr>
<td>3050</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Trigger {TriggerKey} failed to fire {Failures} times in a row and is stored ERROR; ResetTriggerFromErrorState returns it once the cause is fixed"</code></td>
</tr>
<tr>
<td>3051</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"The fires of an acquisition round, written as one batch, failed; the round is rolled back and its triggers fired one at a time to find the one that failed"</code></td>
</tr>
<tr>
<td>3052</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"A batch of trigger claims did not report which of them took; the round is rolled back and its triggers claimed one at a time"</code></td>
</tr>
<tr>
<td>3053</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Work the store does after a committed operation failed; the operation stands, and the rest of that work is done"</code></td>
</tr>
<tr>
<td>3054</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Firing {FireInstanceId} of job {JobKey} was cancelled by the scheduler's shutdown and is handed back for recovery as trigger {RecoveryTriggerKey}"</code></td>
</tr>
<tr>
<td>3055</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Firing {FireInstanceId} of job {JobKey} was cancelled by the scheduler's shutdown and is not handed back: its fired-trigger row is gone, because a peer recovered it or its trigger was unscheduled while it ran"</code></td>
</tr>
<tr>
<td>3056</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Lock-free firing rounds are {State}: {Detail}"</code></td>
</tr>
<tr>
<td>3057</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Firing round takes TRIGGER_ACCESS before its first write: {Reason} ({TriggerKey})"</code></td>
</tr>
<tr>
<td>3058</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Firing round rolled back and run again under TRIGGER_ACCESS: the job, overlap policy or execution group of trigger {TriggerKey} changed between the candidate read and the claim"</code></td>
</tr>
<tr>
<td>3059</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Edit of trigger {TriggerKey} is applied again: a firing moved the row between the edit's read and its write"</code></td>
</tr>
<tr>
<td>3060</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Firing rounds take TRIGGER_ACCESS until the backlog clears: a round without it lost {ClaimsLost} claims to another node"</code></td>
</tr>
<tr>
<td>3061</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Next fire time of trigger {TriggerKey}, which measures from completion, could not be computed; it is let go with the fire time its firing left on it"</code></td>
</tr>
<tr>
<td>3062</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Firing round claimed without TRIGGER_ACCESS hands its due triggers to the scheduler, which fires them under the lock: the job, overlap policy or schedule of trigger {TriggerKey} changed between the claim and the fire"</code></td>
</tr>
<tr>
<td>3063</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"The fire of a firing round claimed without TRIGGER_ACCESS failed; the scheduler fires its due triggers under the lock"</code></td>
</tr>
<tr>
<td>3064</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Trigger {TriggerKey}'s stored row cannot be read back into a trigger and is stored ERROR, so the other triggers go on firing; ResetTriggerFromErrorState returns it once its row is fixed"</code></td>
</tr>
<tr>
<td>3065</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"A job data map read as strings (StoreJobDataAsStrings, quartz.jobStore.useProperties) holds entry '{Key}' as a number or a boolean, which only a process with the setting off writes; it is read as its string. Every process over one store has to agree on the setting. Said once"</code></td>
</tr>
<tr>
<td>3100</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Prepared SQL: {Sql}"</code></td>
</tr>
<tr>
<td>3110</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Unexpected exception closing Connection.  This is often due to a Connection being returned after or during shutdown."</code></td>
</tr>
<tr>
<td>3111</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Exception disposing connection or transaction. This is often due to a connection being returned after or during shutdown."</code></td>
</tr>
<tr>
<td>3112</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Rollback skipped - transaction is no longer connected, database will have aborted it"</code></td>
</tr>
<tr>
<td>3113</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Rollback failed due to transient error"</code></td>
</tr>
<tr>
<td>3114</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Couldn't rollback ADO.NET connection. {ExceptionMessage}"</code></td>
</tr>
<tr>
<td>3130</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"ExternalTransactionJobStore initialized."</code></td>
</tr>
<tr>
<td>3131</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Database connection shutdown unsuccessful."</code></td>
</tr>
<tr>
<td>3140</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"LocalTransactionJobStore initialized."</code></td>
</tr>
<tr>
<td>3150</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Couldn't find calendar with name '{CalendarName}'"</code></td>
</tr>
<tr>
<td>3151</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Deleting job: {JobKey}"</code></td>
</tr>
<tr>
<td>3152</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"No job for trigger '{TriggerKey}'"</code></td>
</tr>
<tr>
<td>3153</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Adding TriggerPersistenceDelegate of type: {Type}"</code></td>
</tr>
<tr>
<td>3154</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Misfired trigger '{TriggerKey}' has no {TriggerType} row and is skipped"</code></td>
</tr>
<tr>
<td>3155</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Batched statement execution failed, retrying {StatementCount} statement(s) individually"</code></td>
</tr>
<tr>
<td>3156</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Schema under table prefix '{TablePrefix}' is complete with {SchemaObjectCount} objects, so nothing was created"</code></td>
</tr>
<tr>
<td>3160</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Could not record execution history for scheduler '{SchedulerName}'. The firing itself is unaffected; only the history row is lost."</code></td>
</tr>
<tr>
<td>3161</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"The execution history retention sweep failed. Rows past their bounds stay until the next sweep."</code></td>
</tr>
<tr>
<td>3162</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Execution history sweep removed {RowCount} row(s) for scheduler '{SchedulerName}'"</code></td>
</tr>
<tr>
<td>3163</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Execution history sweep for scheduler '{SchedulerName}' is left to node '{InstanceId}', the live node with the lowest instance id"</code></td>
</tr>
<tr>
<td>3164</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Could not write {RowCount} buffered execution history row(s) for scheduler '{SchedulerName}'. The firings are unaffected; those rows and their jobs' status changes are lost."</code></td>
</tr>
<tr>
<td>3500</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Transient exception on attempt {Attempt} of {TotalAttempts} of the cluster check-in, will retry after {RetryInterval}"</code></td>
</tr>
<tr>
<td>3501</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"This scheduler instance ({InstanceId}) is still active but was recovered by another instance in the cluster.  This may cause inconsistent behavior."</code></td>
</tr>
<tr>
<td>3502</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Found orphaned fired triggers for instance: {SchedulerInstanceId}"</code></td>
</tr>
<tr>
<td>3503</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"ClusterManager: detected {Count} failed or restarted instances."</code></td>
</tr>
<tr>
<td>3504</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"ClusterManager: Scanning for instance {SchedulerInstanceId}'s failed in-progress jobs."</code></td>
</tr>
<tr>
<td>3505</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"ClusterManager: Deferring recovery of [DisallowConcurrentExecution] job {JobKey} (fired trigger {FireInstanceId}) — may still be executing on instance {SchedulerInstanceId}."</code></td>
</tr>
<tr>
<td>3506</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"ClusterManager: failed job {JobKey} no longer exists, cannot schedule recovery."</code></td>
</tr>
<tr>
<td>3507</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"ClusterManager: ......Freed {Count} acquired trigger(s)."</code></td>
</tr>
<tr>
<td>3508</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"ClusterManager: ......Deleted {Count} complete trigger(s)."</code></td>
</tr>
<tr>
<td>3509</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"ClusterManager: ......Scheduled {Count} recoverable job(s) for recovery."</code></td>
</tr>
<tr>
<td>3510</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"ClusterManager: ......Cleaned-up {Count} other failed job(s)."</code></td>
</tr>
<tr>
<td>3511</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"ClusterManager: ......Deferred recovery of {Count} executing [DisallowConcurrentExecution] job(s)."</code></td>
</tr>
<tr>
<td>3512</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"ClusterManager: Released {Count} auto-pinned trigger(s) from dead node '{InstanceId}' for re-acquisition."</code></td>
</tr>
<tr>
<td>3513</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Check-in complete."</code></td>
</tr>
<tr>
<td>3514</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Error managing cluster: {ExceptionMessage}"</code></td>
</tr>
<tr>
<td>3515</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Scheduler instance ({InstanceId}) was failed out by instance {RecoveringInstanceId}, the only other instance with a scheduler state row and so the only one that could have. Its own row has been written back; the work that instance recovered is not recovered again here."</code></td>
</tr>
<tr>
<td>3516</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Scheduler instance ({InstanceId}) was failed out by another instance, which cannot be identified: {OtherInstanceCount} other instances have scheduler state rows and no row records which of them recovered this one. Its own row has been written back; the work that instance recovered is not recovered again here."</code></td>
</tr>
<tr>
<td>3517</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Firing rounds take TRIGGER_ACCESS while node {InstanceId} (Quartz {QuartzVersion}) is live: a round of work that allows concurrent execution takes no lock only once every live node is {LockFreeRoundsSince} or later"</code></td>
</tr>
<tr>
<td>3518</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Every live node ({PeerCount} beside this one) is Quartz {LockFreeRoundsSince} or later: a firing round of work that allows concurrent execution takes no TRIGGER_ACCESS lock"</code></td>
</tr>
<tr>
<td>3519</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Interrupt of fire instance {FireInstanceId} requested of node {SchedulerInstanceId}, which cancels the job's token after its next check-in"</code></td>
</tr>
<tr>
<td>3520</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Interrupt requests for firings on node {SchedulerInstanceId} (Quartz {QuartzVersion}) are recorded but never answered: a node reads them from Quartz {InterruptRequestsSince}. Interrupt its firings through that node, or upgrade it"</code></td>
</tr>
<tr>
<td>3521</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Firing rounds take TRIGGER_ACCESS while no other live node is in the cluster: on SQL Server a round takes no lock only beside another live node of Quartz {LockFreeRoundsSince} or later"</code></td>
</tr>
<tr>
<td>3522</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"This scheduler instance ({InstanceId}) left the cluster: its scheduler state row is deleted, so no peer recovers it, and {ReleasedPinCount} auto-pinned trigger(s) are released"</code></td>
</tr>
<tr>
<td>3523</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"This scheduler instance ({InstanceId}) keeps its scheduler state row at shutdown: it leaves {FiredTriggerCount} fired trigger(s), which a peer recovers once the row lapses"</code></td>
</tr>
<tr>
<td>3524</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"This scheduler instance ({InstanceId}) keeps its scheduler state row at shutdown: its check-in loop had not ended when the shutdown stopped waiting for it, and a check-in could write the row back. A peer recovers the instance once the row lapses"</code></td>
</tr>
<tr>
<td>3525</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"This scheduler instance ({InstanceId}) could not delete its scheduler state row at shutdown, so a peer recovers the instance once the row lapses: {ExceptionMessage}"</code></td>
</tr>
<tr>
<td>3526</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Scheduler '{SchedulerName}' is not clustered, and found recent check-in rows under its name from {InstanceIds}. It waits until {Deadline} for one of them to check in again before it recovers this name's firings: a check-in refuses the start, none lets it go on"</code></td>
</tr>
<tr>
<td>3527</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Scheduler '{SchedulerName}' is not clustered, and node {InstanceId} checked in under that name at {CheckinTime} while this scheduler was starting. The start is refused: its recovery would reset that node's acquired triggers and delete its in-flight firings. Give every process over this store the same clustering settings, give this scheduler a name of its own, or make an admin process a cluster observer with UseClusterObserver()"</code></td>
</tr>
<tr>
<td>3528</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Scheduler '{SchedulerName}' is not clustered, and none of the recent check-in rows under its name from {InstanceIds} advanced within its node's check-in interval and the misfire threshold, the time a cluster gives a node before it judges it failed. It takes them for nodes that stopped, and starts. Event 3529 follows if one of them checks in again"</code></td>
</tr>
<tr>
<td>3529</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Node {InstanceId} checks in under '{SchedulerName}' (last at {CheckinTime}) while this scheduler runs that name unclustered. The two fire one schedule without a shared lock, a clustered node's first check-in recovers this scheduler's firings as orphaned, and this scheduler's next start resets that node's. Give every process over this store the same clustering settings, or give each scheduler a name of its own"</code></td>
</tr>
<tr>
<td>3530</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Scheduler '{SchedulerName}' could not read the check-in rows under its name to look for a clustered node, and goes on without: {ExceptionMessage}"</code></td>
</tr>
<tr>
<td>3531</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Cluster observer '{SchedulerName}' finds no check-in row, trigger or job under its scheduler name, and the database holds {SchedulerNames}. An observer reads and writes only the rows under its own name, so it shows an empty schedule and what it schedules runs nowhere. Give it the scheduler name of the nodes it watches"</code></td>
</tr>
<tr>
<td>3532</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Cluster observer '{SchedulerName}' could not list the scheduler names in its database to check its own, and goes on without: {ExceptionMessage}"</code></td>
</tr>
<tr>
<td>3533</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Scheduler '{SchedulerName}' is not clustered, found recent check-in rows under its name from {InstanceIds}, and could not read them again while it waited until {Deadline}. It starts without knowing whether one of them is a live clustered node: event 3530 says why the reads failed, and event 3529 follows if one of them checks in"</code></td>
</tr>
<tr>
<td>3600</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Handling the first {Count} triggers that missed their scheduled fire-time. More misfired triggers remain to be processed."</code></td>
</tr>
<tr>
<td>3601</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Handling {Count} trigger(s) that missed their scheduled fire-time."</code></td>
</tr>
<tr>
<td>3602</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Found 0 triggers that missed their scheduled fire-time."</code></td>
</tr>
<tr>
<td>3603</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Error preparing misfire update for trigger: '{TriggerKey}'"</code></td>
</tr>
<tr>
<td>3604</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Error updating {Count} misfired trigger(s)"</code></td>
</tr>
<tr>
<td>3605</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Found {MisfireCount} triggers that missed their scheduled fire-time."</code></td>
</tr>
<tr>
<td>3606</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Scanning for misfires..."</code></td>
</tr>
<tr>
<td>3607</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Error handling misfires: {ExceptionMessage}"</code></td>
</tr>
<tr>
<td>3608</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Misfire of trigger {TriggerKey} not written: the trigger was fired meanwhile (fire time moved from {ReadFireTime})"</code></td>
</tr>
<tr>
<td>3609</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"{Count} misfired trigger(s) belong to execution groups this node does not serve; no live node may be serving them. Oldest due at {OldestDueUtc}"</code></td>
</tr>
<tr>
<td>3610</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Misfired triggers in execution groups this node does not serve have been handled by another node"</code></td>
</tr>
<tr>
<td>3700</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Lock '{LockName}' is desired by: {RequestorId}"</code></td>
</tr>
<tr>
<td>3701</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Lock '{LockName}' given to: {RequestorId}"</code></td>
</tr>
<tr>
<td>3702</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Lock '{LockName}' Is already owned by: {RequestorId}"</code></td>
</tr>
<tr>
<td>3703</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Lock '{LockName}' returned by: {RequestorId}"</code></td>
</tr>
<tr>
<td>3704</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Lock '{LockName}' attempt to return by: {RequestorId} -- but not owner!"</code></td>
</tr>
<tr>
<td>3705</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"stack-trace of wrongful returner: {Stacktrace}"</code></td>
</tr>
<tr>
<td>3706</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Lock '{LockName}' is being obtained: {RequestorId}"</code></td>
</tr>
<tr>
<td>3707</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Inserting new lock row for lock: '{LockName}' being obtained by thread: {RequestorId}"</code></td>
</tr>
<tr>
<td>3708</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Lock '{LockName}' was not obtained by: {RequestorId}{RetryMessage}"</code></td>
</tr>
<tr>
<td>3709</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Lock '{LockName}' already owned by: {RequestorId} -- but not owner!"</code></td>
</tr>
<tr>
<td>3710</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"stack-trace of wrongful returner: {StackTrace}"</code></td>
</tr>
<tr>
<td>3711</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Lock '{LockName}' was not obtained by: {RequestorId}"</code></td>
</tr>
<tr>
<td>3712</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Lock '{LockName}' reentrant acquisition by: {RequestorId} (count: {LockCount})"</code></td>
</tr>
<tr>
<td>3713</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Lock '{LockName}' reentrant release by: {RequestorId} (remaining: {LockCount})"</code></td>
</tr>
<tr>
<td>3714</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Lock '{LockName}' was not obtained by: {RequestorId} - will try again."</code></td>
</tr>
<tr>
<td>3715</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Inserting new lock row for lock: '{LockName}' being obtained: {RequestorId}"</code></td>
</tr>
<tr>
<td>3716</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Lock '{LockName}' has not been obtained after {Elapsed}, past the {Threshold} warning threshold (requestor {RequestorId}). Another node may be holding it in a long transaction, or a session whose client is gone - a dead connection the database has not yet cleaned up - may still hold the row; only AdoJobStoreOptions.CommandTimeout or a lock wait timeout in the lock statement bounds that wait. See https://www.quartz-scheduler.net/documentation/troubleshooting.html#a-lock-held-by-a-connection-that-is-gone"</code></td>
</tr>
<tr>
<td>4000</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"The shared-database check could not read what database scheduler '{SchedulerName}' talks to."</code></td>
</tr>
<tr>
<td>4001</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Scheduler '{SchedulerName}' (data source '{DataSource}', table prefix '{TablePrefix}') and scheduler '{OtherSchedulerName}' (data source '{OtherDataSource}', table prefix '{OtherTablePrefix}') use the same database with different table prefixes, so neither can see the other's rows. Schedulers sharing a database are normally told apart by SCHED_NAME and share one table prefix; separate table sets are legal, and if that is what you meant this warning is expected. If it is not, the scheduler with the wrong prefix starts cleanly, passes schema validation against the tables it was pointed at, and never sees its own data."</code></td>
</tr>
<tr>
<td>4002</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Quartz Scheduler {Version} - '{SchedulerName}' with instanceId '{SchedulerInstanceId}' initialized"</code></td>
</tr>
<tr>
<td>4003</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Using thread pool '{ThreadPoolType}', size: {ThreadPoolSize}"</code></td>
</tr>
<tr>
<td>4004</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Using job store '{JobStoreType}', supports persistence: {SupportsPersistence}, clustered: {Clustered}"</code></td>
</tr>
<tr>
<td>4005</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Couldn't generate instance id"</code></td>
</tr>
<tr>
<td>4006</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Got another exception while shutting down after instantiation exception"</code></td>
</tr>
<tr>
<td>4007</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Host name '{HostName}' was too long, shortened to '{Newname}'"</code></td>
</tr>
<tr>
<td>4008</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Failed to return a job after its creation failed; the original error follows"</code></td>
</tr>
<tr>
<td>4009</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"{Problem}"</code></td>
</tr>
<tr>
<td>4010</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Producing instance of Job '{JobKey}', class={JobFullName}"</code></td>
</tr>
<tr>
<td>4011</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"TaskSchedulingThreadPool configured with max concurrency of {MaxConcurrency} and TaskScheduler {SchedulerName}."</code></td>
</tr>
<tr>
<td>4012</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"A task handed to the thread pool faulted."</code></td>
</tr>
<tr>
<td>4013</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Shutting down threadpool..."</code></td>
</tr>
<tr>
<td>4014</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"No executing jobs remaining, all threads stopped."</code></td>
</tr>
<tr>
<td>4015</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Draining threadpool..."</code></td>
</tr>
<tr>
<td>4016</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Gave up waiting for the thread pool to drain; work is still running."</code></td>
</tr>
<tr>
<td>4017</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Thread pool closed to new work with {RunningTaskCount} running tasks remaining."</code></td>
</tr>
<tr>
<td>4018</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Shutdown of threadpool complete."</code></td>
</tr>
<tr>
<td>4019</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Shutdown complete"</code></td>
</tr>
<tr>
<td>4020</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Scheduler '{SchedulerName}' with instanceId '{SchedulerInstanceId}' was added at runtime"</code></td>
</tr>
<tr>
<td>4021</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Scheduler '{SchedulerName}' was removed at runtime"</code></td>
</tr>
<tr>
<td>4022</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Scheduler '{SchedulerName}' was added at runtime and is being shut down with the host"</code></td>
</tr>
<tr>
<td>4023</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Scheduler '{SchedulerName}' with instanceId '{SchedulerInstanceId}' is being restarted; waiting for {JobsExecuting} executing job(s)"</code></td>
</tr>
<tr>
<td>4024</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Scheduler '{SchedulerName}' was restarted; instanceId '{PreviousSchedulerInstanceId}' replaced by '{SchedulerInstanceId}'"</code></td>
</tr>
<tr>
<td>4025</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Scheduler '{SchedulerName}' was shut down for a restart but {JobsStillExecuting} job(s) outlived the {DrainTimeout} drain, so no new scheduler was built; restart again once the work has finished"</code></td>
</tr>
<tr>
<td>4026</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"A window onto scheduler '{SchedulerName}' was opened over the store attached as '{Target}'"</code></td>
</tr>
<tr>
<td>4027</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"The store attached as '{Target}' holds a scheduler named '{SchedulerName}', but no window could be opened onto it: {Problem}"</code></td>
</tr>
<tr>
<td>4028</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"The store attached as '{Target}' could not be read, so the schedulers in it are not shown; the next round will try again"</code></td>
</tr>
<tr>
<td>4029</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"The store attached as '{Target}' holds a scheduler named '{SchedulerName}', but its window could not be built this round; the next round will try again"</code></td>
</tr>
<tr>
<td>4030</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"{Registration} gave its {Kind} no identity, so it was stored under the generated key '{Key}'. A persistent store keeps it, so each start adds another copy, and every copy of a trigger fires. Give it a stable key with WithIdentity(...)"</code></td>
</tr>
<tr>
<td>4031</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Scheduler '{SchedulerName}' runs under the generated instance id '{SchedulerInstanceId}', which changes at every start, yet {PinnedTriggerCount} declared trigger(s) are pinned to a named node: {TriggerKeys}. A pin matches only a node whose instance id is the name it carries, which a generated id never is. Set InstanceId (quartz.scheduler.instanceId) on each node a pin names, or pin with PreferredNode.Auto"</code></td>
</tr>
<tr>
<td>4032</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Trigger '{TriggerKey}' is switched off: '{Source}' is '-', so it is not scheduled. A copy already stored was unscheduled: {Unscheduled}"</code></td>
</tr>
<tr>
<td>4033</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Scheduler '{SchedulerName}' failed to shut down while it was being disposed; the failure is logged rather than thrown, so a container disposing it goes on to its other services"</code></td>
</tr>
<tr>
<td>4034</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Scheduler '{SchedulerName}' deleted job '{JobKey}' and its triggers: no declaration names it, and PruneUndeclaredInGroups lists its group '{OwnedGroup}'"</code></td>
</tr>
<tr>
<td>4035</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Scheduler '{SchedulerName}' unscheduled trigger '{TriggerKey}' of job '{JobKey}': no declaration names it, and PruneUndeclaredInGroups lists the group '{OwnedGroup}'"</code></td>
</tr>
<tr>
<td>4036</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Scheduler '{SchedulerName}' did not finish pruning the jobs and triggers no declaration names in the groups {OwnedGroups}; nothing else is deleted at this start, and the start goes on"</code></td>
</tr>
<tr>
<td>4037</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"The health check of scheduler '{SchedulerName}' leaves out the success windows its jobs declare with RequireSuccessWithin, because it cannot judge them: {Reason}"</code></td>
</tr>
<tr>
<td>4038</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Scheduler '{SchedulerName}' failed to start after the host had started, and nothing will start it again"</code></td>
</tr>
<tr>
<td>4039</td>
<td>Critical</td>
<td><code>Quartz</code></td>
<td><code>"Stopping the application: scheduler '{SchedulerName}' failed to start, and its StartFailureBehavior is StopHost"</code></td>
</tr>
<tr>
<td>5000</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Parsing XML file: {FileName} with systemId: {SystemId}"</code></td>
</tr>
<tr>
<td>5001</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Parsing XML from stream with systemId: {SystemId}"</code></td>
</tr>
<tr>
<td>5002</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Found {JobGroupCount} delete job group commands."</code></td>
</tr>
<tr>
<td>5003</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Found {TriggerGroupDeleteCount} delete trigger group commands."</code></td>
</tr>
<tr>
<td>5004</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Found {JobsToDeleteCount} delete job commands."</code></td>
</tr>
<tr>
<td>5005</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Found {TriggersToDelete} delete trigger commands."</code></td>
</tr>
<tr>
<td>5006</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Directive 'overwrite-existing-data' specified as: {Overwrite}"</code></td>
</tr>
<tr>
<td>5007</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Directive 'ignore-duplicates' specified as: {IgnoreDuplicates}"</code></td>
</tr>
<tr>
<td>5008</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Directive 'schedule-trigger-relative-to-replaced-trigger' specified as: {ScheduleRelative}"</code></td>
</tr>
<tr>
<td>5009</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Directive 'overwrite-existing-data' not specified, defaulting to {Overwrite}"</code></td>
</tr>
<tr>
<td>5010</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Directive 'ignore-duplicates' not specified, defaulting to {IgnoreDuplicates}"</code></td>
</tr>
<tr>
<td>5011</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Directive 'schedule-trigger-relative-to-replaced-trigger' not specified, defaulting to {ScheduleTriggerRelativeToReplacedTrigger}"</code></td>
</tr>
<tr>
<td>5012</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Found {Count} job definitions."</code></td>
</tr>
<tr>
<td>5013</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Parsed job definition: {JobDetail}"</code></td>
</tr>
<tr>
<td>5014</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Found {TriggerCount} trigger definitions."</code></td>
</tr>
<tr>
<td>5015</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Parsed trigger definition: {Trigger}"</code></td>
</tr>
<tr>
<td>5016</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Unable to validate XML with schema: {Message}"</code></td>
</tr>
<tr>
<td>5017</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"{ValidationMessage}"</code></td>
</tr>
<tr>
<td>5018</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Adding {JobCount} jobs, {TriggerCount} triggers"</code></td>
</tr>
<tr>
<td>5019</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Removing job: {JobKey}"</code></td>
</tr>
<tr>
<td>5020</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Not overwriting existing job: {JobKey}"</code></td>
</tr>
<tr>
<td>5021</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Replacing job: {JobKey}"</code></td>
</tr>
<tr>
<td>5022</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Adding job: {JobKey}"</code></td>
</tr>
<tr>
<td>5023</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Rescheduling job: {JobKey} with updated trigger: {TriggerKey}"</code></td>
</tr>
<tr>
<td>5024</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Not overwriting existing trigger: {Key}"</code></td>
</tr>
<tr>
<td>5025</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Scheduling job: {JobKey} with trigger: {TriggerKey}"</code></td>
</tr>
<tr>
<td>5026</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Adding trigger: {TriggerKey} for job: {JobKey} failed because the trigger already existed. This is likely due to a race condition between multiple instances in the cluster. Will try to reschedule instead."</code></td>
</tr>
<tr>
<td>5028</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Not overwriting existing trigger: {JobKey}"</code></td>
</tr>
<tr>
<td>5029</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Possibly duplicately named ({TriggerKey}) trigger in configuration, this can be caused by not having a fixed job key for targeted jobs"</code></td>
</tr>
<tr>
<td>5030</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Using relative scheduling for trigger with key {TriggerKey}"</code></td>
</tr>
<tr>
<td>5031</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Deleting all jobs in ALL groups."</code></td>
</tr>
<tr>
<td>5032</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Deleting all jobs in group: {Group}"</code></td>
</tr>
<tr>
<td>5033</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Deleting all triggers in ALL groups."</code></td>
</tr>
<tr>
<td>5034</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Deleting all triggers in group: {Group}"</code></td>
</tr>
<tr>
<td>5035</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Deleting job: {Key}"</code></td>
</tr>
<tr>
<td>5036</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Deleting trigger: {Key}"</code></td>
</tr>
<tr>
<td>5037</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Trigger {TriggerKey} fired while its declaration was being re-applied; re-applying it over the trigger as it is now"</code></td>
</tr>
<tr>
<td>5038</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Trigger {TriggerKey} fired while its declaration was being re-applied, {Attempts} times in a row; it is left as stored, and the declaration applies at the next start"</code></td>
</tr>
<tr>
<td>5039</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Declared trigger {TriggerKey} fires job {DeclaredJobKey}, but the stored trigger of that key fires job {StoredJobKey}; it is kept as stored, and goes on firing {StoredJobKey}"</code></td>
</tr>
<tr>
<td>5100</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Misfire instruction '{MisfireInstruction}' is not one of the {Family} trigger names. It resolves to code {Code}, which for this trigger means {Policy}; spell it '{Canonical}'"</code></td>
</tr>
<tr>
<td>5102</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Type '{OldName}' was found as '{NewName}'; the type moved in Quartz 4.0. Update the configuration, as this fallback will not last forever."</code></td>
</tr>
<tr>
<td>5103</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Unrecognized misfire policy {MisfireInstruction}. Derived builder will use the default cron trigger behavior (FireOnceNow)"</code></td>
</tr>
<tr>
<td>5104</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Listener {ListenerName} - method {MethodName} raised an exception: {ExceptionMessage}"</code></td>
</tr>
<tr>
<td>5105</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Listener method {MethodName} raised an exception: {ExceptionMessage}"</code></td>
</tr>
<tr>
<td>5106</td>
<td>Information</td>
<td><code>Quartz</code></td>
<td><code>"Job '{JobKey}' will now chain to Job '{Job}'"</code></td>
</tr>
<tr>
<td>5107</td>
<td>Error</td>
<td><code>Quartz</code></td>
<td><code>"Error encountered during chaining to Job '{Job}'"</code></td>
</tr>
<tr>
<td>5108</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Unable to resolve file path '{FileName}' due to security exception, probably running under medium trust"</code></td>
</tr>
<tr>
<td>5111</td>
<td>Debug</td>
<td><code>Quartz</code></td>
<td><code>"Type '{OldName}' was resolved as '{NewName}' through a declared type loader alias."</code></td>
</tr>
<tr>
<td>5112</td>
<td>Warning</td>
<td><code>Quartz</code></td>
<td><code>"Cron trigger '{TriggerKey}' with '{CronExpression}' fires 60 times in each minute it matches, because its seconds field is '*'; write '{Suggested}' to fire once in each of those minutes, or '0-59' for the seconds if every second is intended"</code></td>
</tr>
<tr>
<td>6000</td>
<td>Information</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"{Message}"</code></td>
</tr>
<tr>
<td>6001</td>
<td>Information</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"{Message}"</code></td>
</tr>
<tr>
<td>6002</td>
<td>Warning</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"{Message}"</code></td>
</tr>
<tr>
<td>6003</td>
<td>Information</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"{Message}"</code></td>
</tr>
<tr>
<td>6010</td>
<td>Information</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"{Message}"</code></td>
</tr>
<tr>
<td>6011</td>
<td>Information</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"{Message}"</code></td>
</tr>
<tr>
<td>6012</td>
<td>Information</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"{Message}"</code></td>
</tr>
<tr>
<td>6200</td>
<td>Information</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"Registering Quartz Job Initialization Plug-in."</code></td>
</tr>
<tr>
<td>6201</td>
<td>Debug</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"Scheduled file scan job for data file: {FileName}, at interval: {ScanInterval}"</code></td>
</tr>
<tr>
<td>6202</td>
<td>Error</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"Error starting background-task for watching jobs file."</code></td>
</tr>
<tr>
<td>6203</td>
<td>Error</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"Error while notifying SchedulerListener of error"</code></td>
</tr>
<tr>
<td>6204</td>
<td>Error</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"Original error while notifying scheduler listeners: {Message}"</code></td>
</tr>
<tr>
<td>6205</td>
<td>Error</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"Could not schedule jobs and triggers from file {FileName}: {Message}"</code></td>
</tr>
<tr>
<td>6206</td>
<td>Warning</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"File named '{FileName}' does not exist."</code></td>
</tr>
<tr>
<td>6207</td>
<td>Warning</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"Error closing jobs file {FileName}"</code></td>
</tr>
<tr>
<td>6300</td>
<td>Information</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"Parsing JSON file: {FileName}"</code></td>
</tr>
<tr>
<td>6301</td>
<td>Information</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"Deleting all jobs in ALL groups"</code></td>
</tr>
<tr>
<td>6302</td>
<td>Information</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"Deleting all jobs in group: {Group}"</code></td>
</tr>
<tr>
<td>6303</td>
<td>Information</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"Deleting all triggers in ALL groups"</code></td>
</tr>
<tr>
<td>6304</td>
<td>Information</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"Deleting all triggers in group: {Group}"</code></td>
</tr>
<tr>
<td>6305</td>
<td>Information</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"Deleting job: {JobKey}"</code></td>
</tr>
<tr>
<td>6306</td>
<td>Information</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"Deleting trigger: {TriggerKey}"</code></td>
</tr>
<tr>
<td>6320</td>
<td>Information</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"Registering Quartz JSON Job Initialization Plug-in"</code></td>
</tr>
<tr>
<td>6321</td>
<td>Debug</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"Scheduled file scan job for data file: {FileName}, at interval: {ScanInterval}"</code></td>
</tr>
<tr>
<td>6322</td>
<td>Error</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"Error starting background-task for watching JSON jobs file"</code></td>
</tr>
<tr>
<td>6323</td>
<td>Error</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"Could not schedule jobs and triggers from JSON file {FileName}"</code></td>
</tr>
<tr>
<td>6324</td>
<td>Error</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"Error while notifying SchedulerListener of error"</code></td>
</tr>
<tr>
<td>6325</td>
<td>Warning</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"File named '{FileName}' does not exist"</code></td>
</tr>
<tr>
<td>6326</td>
<td>Warning</td>
<td><code>Quartz.Plugins</code></td>
<td><code>"Error closing jobs file {FileName}"</code></td>
</tr>
<tr>
<td>7000</td>
<td>Information</td>
<td><code>Quartz.Jobs</code></td>
<td><code>"Directory {DirectoryName} contents updated, notifying listener."</code></td>
</tr>
<tr>
<td>7001</td>
<td>Debug</td>
<td><code>Quartz.Jobs</code></td>
<td><code>"Directory '{Directory}' contents unchanged."</code></td>
</tr>
<tr>
<td>7002</td>
<td>Warning</td>
<td><code>Quartz.Jobs</code></td>
<td><code>"Directory '{DirectoryName}' does not exist."</code></td>
</tr>
<tr>
<td>7100</td>
<td>Warning</td>
<td><code>Quartz.Jobs</code></td>
<td><code>"File '{FileName}' does not exist."</code></td>
</tr>
<tr>
<td>7101</td>
<td>Information</td>
<td><code>Quartz.Jobs</code></td>
<td><code>"File '{FileName}' updated, notifying listener."</code></td>
</tr>
<tr>
<td>7102</td>
<td>Debug</td>
<td><code>Quartz.Jobs</code></td>
<td><code>"File '{FileName}' unchanged."</code></td>
</tr>
<tr>
<td>7200</td>
<td>Information</td>
<td><code>Quartz.Jobs</code></td>
<td><code>"About to run {Command} {Temp}..."</code></td>
</tr>
<tr>
<td>7201</td>
<td>Information</td>
<td><code>Quartz.Jobs</code></td>
<td><code>"stdout&gt;{Line}"</code></td>
</tr>
<tr>
<td>7202</td>
<td>Warning</td>
<td><code>Quartz.Jobs</code></td>
<td><code>"stderr&gt;{Line}"</code></td>
</tr>
<tr>
<td>7203</td>
<td>Error</td>
<td><code>Quartz.Jobs</code></td>
<td><code>"Error consuming {Type} stream of spawned process."</code></td>
</tr>
<tr>
<td>7204</td>
<td>Information</td>
<td><code>Quartz.Jobs</code></td>
<td><code>"The process exited with code {ExitCode}, but {DrainTimeout} later a process it started still holds its output open. The job completes, and that process's lines keep being logged."</code></td>
</tr>
<tr>
<td>7300</td>
<td>Warning</td>
<td><code>Quartz.Jobs</code></td>
<td><code>"SMTP credentials are being read from job data ('{UserNameKey}' / '{PasswordKey}'), which a persistent job store writes to the database and replicates to every node in the cluster. Register an ICredentialsByHost with the container instead."</code></td>
</tr>
<tr>
<td>7301</td>
<td>Information</td>
<td><code>Quartz.Jobs</code></td>
<td><code>"Sending message {MailMessage}"</code></td>
</tr>
<tr>
<td>8000</td>
<td>Debug</td>
<td><code>Quartz.Extensions.Redis</code></td>
<td><code>"Lock '{LockName}' is desired by: {RequestorId}"</code></td>
</tr>
<tr>
<td>8001</td>
<td>Debug</td>
<td><code>Quartz.Extensions.Redis</code></td>
<td><code>"Lock '{LockName}' already owned by: {RequestorId}"</code></td>
</tr>
<tr>
<td>8002</td>
<td>Debug</td>
<td><code>Quartz.Extensions.Redis</code></td>
<td><code>"Lock '{LockName}' is being obtained: {RequestorId}"</code></td>
</tr>
<tr>
<td>8003</td>
<td>Debug</td>
<td><code>Quartz.Extensions.Redis</code></td>
<td><code>"Lock '{LockName}' was not obtained by: {RequestorId} - cancelled"</code></td>
</tr>
<tr>
<td>8004</td>
<td>Debug</td>
<td><code>Quartz.Extensions.Redis</code></td>
<td><code>"Lock '{LockName}' given to: {RequestorId}"</code></td>
</tr>
<tr>
<td>8005</td>
<td>Warning</td>
<td><code>Quartz.Extensions.Redis</code></td>
<td><code>"Lock '{LockName}' attempt to return by: {RequestorId} -- but not owner!"</code></td>
</tr>
<tr>
<td>8006</td>
<td>Warning</td>
<td><code>Quartz.Extensions.Redis</code></td>
<td><code>"stack-trace of wrongful returner: {StackTrace}"</code></td>
</tr>
<tr>
<td>8007</td>
<td>Debug</td>
<td><code>Quartz.Extensions.Redis</code></td>
<td><code>"Lock '{LockName}' returned by: {RequestorId}"</code></td>
</tr>
<tr>
<td>8008</td>
<td>Warning</td>
<td><code>Quartz.Extensions.Redis</code></td>
<td><code>"Failed to release Redis lock '{LockName}'"</code></td>
</tr>
<tr>
<td>8009</td>
<td>Information</td>
<td><code>Quartz.Extensions.Redis</code></td>
<td><code>"Connecting to Redis"</code></td>
</tr>
<tr>
<td>8010</td>
<td>Information</td>
<td><code>Quartz.Extensions.Redis</code></td>
<td><code>"Closing the Redis connection"</code></td>
</tr>
<tr>
<td>9000</td>
<td>Debug</td>
<td><code>Quartz.AspNetCore</code></td>
<td><code>"BadHttpRequestException thrown"</code></td>
</tr>
<tr>
<td>9001</td>
<td>Debug</td>
<td><code>Quartz.AspNetCore</code></td>
<td><code>"Failed to deserialize request"</code></td>
</tr>
<tr>
<td>9002</td>
<td>Debug</td>
<td><code>Quartz.AspNetCore</code></td>
<td><code>"NotFoundException thrown"</code></td>
</tr>
<tr>
<td>9003</td>
<td>Warning</td>
<td><code>Quartz.AspNetCore</code></td>
<td><code>"SchedulerException thrown when handling api request to url {Url}"</code></td>
</tr>
<tr>
<td>9004</td>
<td>Error</td>
<td><code>Quartz.AspNetCore</code></td>
<td><code>"Exception thrown when handling api request to url {Url}"</code></td>
</tr>
<tr>
<td>9005</td>
<td>Warning</td>
<td><code>Quartz.AspNetCore</code></td>
<td><code>"Api request refused: {Reason}"</code></td>
</tr>
<tr>
<td>9006</td>
<td>Debug</td>
<td><code>Quartz.AspNetCore</code></td>
<td><code>"Api request abandoned by the caller: {Url}"</code></td>
</tr>
<tr>
<td>9007</td>
<td>Information</td>
<td><code>Quartz.AspNetCore</code></td>
<td><code>"Api user {User} performed {Operation} on scheduler {SchedulerName}: {Route}"</code></td>
</tr>
<tr>
<td>9008</td>
<td>Debug</td>
<td><code>Quartz.AspNetCore</code></td>
<td><code>"NotSupportedException thrown"</code></td>
</tr>
<tr>
<td>9009</td>
<td>Warning</td>
<td><code>Quartz.AspNetCore</code></td>
<td><code>"Api user {User} was refused {Operation} on scheduler {SchedulerName}: it needs {Access}"</code></td>
</tr>
<tr>
<td>9010</td>
<td>Warning</td>
<td><code>Quartz.AspNetCore</code></td>
<td><code>"Target {Target} is not reachable for {Operation} on scheduler {SchedulerName}: {Reason}"</code></td>
</tr>
<tr>
<td>9011</td>
<td>Warning</td>
<td><code>Quartz.AspNetCore</code></td>
<td><code>"Target {Target} did not answer {Operation} on scheduler {SchedulerName} in time: {Reason}"</code></td>
</tr>
<tr>
<td>9012</td>
<td>Warning</td>
<td><code>Quartz.AspNetCore</code></td>
<td><code>"Target {Target} refused {Operation} on scheduler {SchedulerName}: {Reason}"</code></td>
</tr>
<tr>
<td>9013</td>
<td>Error</td>
<td><code>Quartz.AspNetCore</code></td>
<td><code>"Recording an operator action with {Recorder} failed"</code></td>
</tr>
<tr>
<td>9014</td>
<td>Error</td>
<td><code>Quartz.AspNetCore</code></td>
<td><code>"Target {Target} did not serve {Operation} on scheduler {SchedulerName}: {Fault}, {Reason}"</code></td>
</tr>
<tr>
<td>9015</td>
<td>Warning</td>
<td><code>Quartz.AspNetCore</code></td>
<td><code>"Api user {User} was refused {Operation} on scheduler {SchedulerName} by the application's audit: {Reason}"</code></td>
</tr>
<tr>
<td>9016</td>
<td>Error</td>
<td><code>Quartz.AspNetCore</code></td>
<td><code>"Auditor {Auditor} failed to authorize {Operation} on scheduler {SchedulerName}; the request was refused"</code></td>
</tr>
<tr>
<td>9017</td>
<td>Error</td>
<td><code>Quartz.AspNetCore</code></td>
<td><code>"Auditor {Auditor} failed to record {Operation} on scheduler {SchedulerName}, which ended {Result}"</code></td>
</tr>
<tr>
<td>9100</td>
<td>Information</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Dashboard user {User} performed {Action} on {Target} of scheduler {SchedulerName}: {Outcome} (origin {Origin}, node {Node})"</code></td>
</tr>
<tr>
<td>9101</td>
<td>Information</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Dashboard user {User} attempted {Action} on {Target} of scheduler {SchedulerName} and it failed: {Reason} (origin {Origin}, node {Node})"</code></td>
</tr>
<tr>
<td>9102</td>
<td>Debug</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Dashboard connection {ConnectionId} opened for user {User}"</code></td>
</tr>
<tr>
<td>9103</td>
<td>Debug</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Dashboard connection {ConnectionId} closed for user {User}"</code></td>
</tr>
<tr>
<td>9104</td>
<td>Warning</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Forwarding scheduler {SchedulerName} events to the dashboard hub failed; it subscribes again while the dashboard lists the scheduler"</code></td>
</tr>
<tr>
<td>9105</td>
<td>Information</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Cluster {Target} formed for scheduler {SchedulerName} from targets {Members}"</code></td>
</tr>
<tr>
<td>9106</td>
<td>Information</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Cluster {PreviousTarget} for scheduler {SchedulerName} is now {Target}: members {Members}"</code></td>
</tr>
<tr>
<td>9107</td>
<td>Information</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Cluster {Target} for scheduler {SchedulerName} dissolved; its targets are listed on their own again"</code></td>
</tr>
<tr>
<td>9108</td>
<td>Warning</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Fleet detection round failed; the clusters stay as the last round left them"</code></td>
</tr>
<tr>
<td>9109</td>
<td>Debug</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Member {Member} of cluster {Target} did not answer this round and stays in the cluster as an unreachable node"</code></td>
</tr>
<tr>
<td>9110</td>
<td>Debug</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Target {Target} did not answer the fleet detection round"</code></td>
</tr>
<tr>
<td>9111</td>
<td>Warning</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Agent connection {ConnectionId} refused: {Reason}"</code></td>
</tr>
<tr>
<td>9112</td>
<td>Information</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Agent {Target} registered scheduler {SchedulerName} ({InstanceId}, Quartz {Version})"</code></td>
</tr>
<tr>
<td>9113</td>
<td>Warning</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Agent {Target} registration for {SchedulerName} refused: {Reason}"</code></td>
</tr>
<tr>
<td>9114</td>
<td>Information</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Agent {Target} disconnected; scheduler {SchedulerName} is reported Unknown until it reconnects"</code></td>
</tr>
<tr>
<td>9115</td>
<td>Information</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Agent {Target} forgotten after {ForgetAfter} without reconnecting"</code></td>
</tr>
<tr>
<td>9116</td>
<td>Warning</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Agent {Target} missed {Missed} heartbeats; scheduler {SchedulerName} is reported Unknown"</code></td>
</tr>
<tr>
<td>9117</td>
<td>Error</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"The agent liveness sweep failed; the next one runs in {Interval}"</code></td>
</tr>
<tr>
<td>9118</td>
<td>Warning</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Dashboard user {User} was refused {Action} on {Target} of scheduler {SchedulerName}: it needs {Access} (origin {Origin}, node {Node})"</code></td>
</tr>
<tr>
<td>9119</td>
<td>Warning</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Dashboard user {User} was refused {Action} on {Target} of scheduler {SchedulerName} by the application's audit: {Reason} (origin {Origin}, node {Node})"</code></td>
</tr>
<tr>
<td>9120</td>
<td>Error</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Auditor {Auditor} failed to authorize {Operation} on scheduler {SchedulerName}; the action was refused"</code></td>
</tr>
<tr>
<td>9121</td>
<td>Error</td>
<td><code>Quartz.Dashboard</code></td>
<td><code>"Auditor {Auditor} failed to record {Operation} on scheduler {SchedulerName}, which ended {Result}"</code></td>
</tr>
<tr>
<td>9200</td>
<td>Warning</td>
<td><code>Quartz.HttpClient</code></td>
<td><code>"Skipped live events of kind {Kind} from scheduler {SchedulerName}: this version of Quartz.HttpClient does not know the kind. Upgrade the client to receive them."</code></td>
</tr>
<tr>
<td>9201</td>
<td>Warning</td>
<td><code>Quartz.HttpClient</code></td>
<td><code>"Skipped a live event of kind {Kind} from scheduler {SchedulerName} that could not be read."</code></td>
</tr>
<tr>
<td>9202</td>
<td>Warning</td>
<td><code>Quartz.HttpClient</code></td>
<td><code>"Left a {Item} out of a listing from scheduler {SchedulerName}: its {EnumType} is {Name}, which this version of Quartz.HttpClient does not know. Upgrade the client to list it."</code></td>
</tr>
<tr>
<td>9203</td>
<td>Information</td>
<td><code>Quartz.HttpClient</code></td>
<td><code>"Read the {EnumType} {Name} from scheduler {SchedulerName} as {ReadAs}: this version of Quartz.HttpClient does not know the name."</code></td>
</tr>
<tr>
<td>9300</td>
<td>Information</td>
<td><code>Quartz.Dashboard.Agent</code></td>
<td><code>"Registered with dashboard {Endpoint} as {Target}/{SchedulerName}"</code></td>
</tr>
<tr>
<td>9301</td>
<td>Warning</td>
<td><code>Quartz.Dashboard.Agent</code></td>
<td><code>"Dashboard {Endpoint} unreachable since {Since}; retrying"</code></td>
</tr>
<tr>
<td>9302</td>
<td>Warning</td>
<td><code>Quartz.Dashboard.Agent</code></td>
<td><code>"Dashboard {Endpoint} refused registration: {Reason}"</code></td>
</tr>
<tr>
<td>9303</td>
<td>Information</td>
<td><code>Quartz.Dashboard.Agent</code></td>
<td><code>"Connection to {Endpoint} closed: {Reason}; reconnecting"</code></td>
</tr>
<tr>
<td>9304</td>
<td>Warning</td>
<td><code>Quartz.Dashboard.Agent</code></td>
<td><code>"Operation {Operation} refused: {Reason}"</code></td>
</tr>
<tr>
<td>9305</td>
<td>Error</td>
<td><code>Quartz.Dashboard.Agent</code></td>
<td><code>"Operation {Operation} failed"</code></td>
</tr>
<tr>
<td>9400</td>
<td>Information</td>
<td><code>Quartz.Dashboard.Host</code></td>
<td><code>"Dashboard host started at {DashboardPath}: authentication {Mode}, {HttpTargets} HTTP target(s), {StoreTargets} attached store(s), accepting agents: {AcceptsAgents}"</code></td>
</tr>
<tr>
<td>9401</td>
<td>Warning</td>
<td><code>Quartz.Dashboard.Host</code></td>
<td><code>"Authentication is Unsecured: every visitor is signed in, without a credential, at {Access}. Use Token or OpenIdConnect anywhere a visitor is not already trusted"</code></td>
</tr>
<tr>
<td>9402</td>
<td>Critical</td>
<td><code>Quartz.Dashboard.Host</code></td>
<td><code>"The dashboard host refuses to start: {Problem}"</code></td>
</tr>
<tr>
<td>9403</td>
<td>Information</td>
<td><code>Quartz.Dashboard.Host</code></td>
<td><code>"A visitor signed in as {Role} through {Via}"</code></td>
</tr>
<tr>
<td>9404</td>
<td>Warning</td>
<td><code>Quartz.Dashboard.Host</code></td>
<td><code>"A sign-in through {Via} was refused: the token matched no role"</code></td>
</tr>
<tr>
<td>9405</td>
<td>Warning</td>
<td><code>Quartz.Dashboard.Host</code></td>
<td><code>"A token in the address was refused: Quartz:Dashboard:Authentication:AllowTokenInUrl is not set"</code></td>
</tr>
<tr>
<td>9406</td>
<td>Information</td>
<td><code>Quartz.Dashboard.Host</code></td>
<td><code>"A visitor signed out"</code></td>
</tr>
<tr>
<td>9407</td>
<td>Information</td>
<td><code>Quartz.Dashboard.Host</code></td>
<td><code>"HTTP target {Target} reaches scheduler {SchedulerName} at {Address}"</code></td>
</tr>
<tr>
<td>9408</td>
<td>Information</td>
<td><code>Quartz.Dashboard.Host</code></td>
<td><code>"Store-attached target {Target} reads a {Provider} database with the {Serializer} serializer"</code></td>
</tr>
<tr>
<td>9409</td>
<td>Information</td>
<td><code>Quartz.Dashboard.Host</code></td>
<td><code>"Accepting agents at {HubPath}. Run one instance of the host while it accepts agents"</code></td>
</tr>
<tr>
<td>9410</td>
<td>Warning</td>
<td><code>Quartz.Dashboard.Host</code></td>
<td><code>"A bearer token presented to the HTTP API was refused: it matched no role"</code></td>
</tr>
<tr>
<td>9500</td>
<td>Information</td>
<td><code>Quartz.Mcp</code></td>
<td><code>"MCP user {User} ({Client}) performed {Tool} on scheduler {SchedulerKey}: {Subject}"</code></td>
</tr>
<tr>
<td>9501</td>
<td>Warning</td>
<td><code>Quartz.Mcp</code></td>
<td><code>"MCP user {User} was refused {Tool} on scheduler {SchedulerKey}: {Reason}"</code></td>
</tr>
<tr>
<td>9502</td>
<td>Warning</td>
<td><code>Quartz.Mcp</code></td>
<td><code>"MCP user {User} was refused the confirmation of {Tool} on scheduler {SchedulerKey}: {Reason}"</code></td>
</tr>
<tr>
<td>9503</td>
<td>Warning</td>
<td><code>Quartz.Mcp</code></td>
<td><code>"MCP user {User} was rate limited calling {Tool} on scheduler {SchedulerKey}: retry after {RetryAfterSeconds} s"</code></td>
</tr>
<tr>
<td>9504</td>
<td>Warning</td>
<td><code>Quartz.Mcp</code></td>
<td><code>"MCP request refused: {Reason}"</code></td>
</tr>
<tr>
<td>9505</td>
<td>Error</td>
<td><code>Quartz.Mcp</code></td>
<td><code>"Auditor {Auditor} failed to authorize {Operation} on scheduler {SchedulerKey}; the call was refused"</code></td>
</tr>
<tr>
<td>9506</td>
<td>Error</td>
<td><code>Quartz.Mcp</code></td>
<td><code>"Auditor {Auditor} failed to record {Operation} on scheduler {SchedulerKey}, which ended {Result}"</code></td>
</tr>
<tr>
<td>10000</td>
<td>Information</td>
<td><code>Quartz.Weasel</code></td>
<td><code>"Applied the schema changes scheduler '{SchedulerName}' needs to {Database} ({Difference})"</code></td>
</tr>
<tr>
<td>10001</td>
<td>Debug</td>
<td><code>Quartz.Weasel</code></td>
<td><code>"The schema of scheduler '{SchedulerName}' in {Database} already matches the model"</code></td>
</tr>
<tr>
<td>10002</td>
<td>Information</td>
<td><code>Quartz.Weasel</code></td>
<td><code>"Not applying the schema of scheduler '{SchedulerName}' at startup, because AutoCreate is {AutoCreate}; the store still validates it"</code></td>
</tr>
<tr>
<td>10003</td>
<td>Error</td>
<td><code>Quartz.Weasel</code></td>
<td><code>"Could not apply the schema of scheduler '{SchedulerName}' at startup; continuing because the active JasperFx profile's ResourceMigrationFailureMode is ContinueOnFailures"</code></td>
</tr>
<tr>
<td>10004</td>
<td>Information</td>
<td><code>Quartz.Weasel</code></td>
<td><code>"Executing schema change for scheduler '{SchedulerName}': {Sql}"</code></td>
</tr>
<tr>
<td>10005</td>
<td>Warning</td>
<td><code>Quartz.Weasel</code></td>
<td><code>"Destructive schema change for scheduler '{SchedulerName}': {Description}"</code></td>
</tr>
<tr>
<td>10006</td>
<td>Debug</td>
<td><code>Quartz.Weasel</code></td>
<td><code>"Keeping objects the model of scheduler '{SchedulerName}' does not declare: {Description}"</code></td>
</tr>
<tr>
<td>10007</td>
<td>Error</td>
<td><code>Quartz.Weasel</code></td>
<td><code>"Schema change for scheduler '{SchedulerName}' failed: {Sql}"</code></td>
</tr>
<tr>
<td>10008</td>
<td>Warning</td>
<td><code>Quartz.Weasel</code></td>
<td><code>"Applying the schema of scheduler '{SchedulerName}' to {Database} failed on attempt {Attempt} of {Attempts}; reading the schema again in case another process was applying it at the same time"</code></td>
</tr>
<tr>
<td>10009</td>
<td>Information</td>
<td><code>Quartz.Weasel</code></td>
<td><code>"Another process finished applying the schema of scheduler '{SchedulerName}' to {Database} first"</code></td>
</tr>
</tbody></table>
<h2 id="see-also">See also</h2>
<ul>
<li><a href="#/quartz-4.x/operations">Operating a Cluster</a> — what to do about the events that mean something is wrong</li>
<li><a href="#/quartz-4.x/packages/opentelemetry-integration">Observability</a> — traces and metrics, which answer the questions
a log cannot</li>
<li><a href="#/troubleshooting">Troubleshooting</a> — the symptoms these events show up in</li>
</ul>
`
})
