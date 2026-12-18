// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/tutorial/querying-jobs-and-triggers", {
  ko: `<p>예약된 내용을 나열하려면 쿼리에서 원하는 것을 설명하고, 그 페이지에 묻고, 다시 와서 헤더를 렌더링합니다.</p>
<h2 id="why-listings-became-queries">왜 목록이 쿼리가 된지</h2>
<p>3.x 각 목록 회원은 모든 것을 발견했다 : 아무런 시술, 키 만, 다른 모든 행 당 별도의 호출. 4.x는 동일한 방법을 작동 6 쿼리 회원으로 교체합니다.</p>
<table>
<thead>
<tr>
<th>Query</th>
<th>Returns</th>
<th>제품정보</th>
</tr>
</thead>
<tbody><tr>
<td><code>QueryJobs(JobQuery)</code></td>
<td><code>PagedResult&lt;JobHeader&gt;</code></td>
<td>작업</td>
</tr>
<tr>
<td><code>QueryTriggers(TriggerQuery)</code></td>
<td><code>PagedResult&lt;TriggerHeader&gt;</code></td>
<td>트리거</td>
</tr>
<tr>
<td><code>QueryJobGroups(JobGroupQuery)</code></td>
<td><code>PagedResult&lt;JobGroup&gt;</code></td>
<td>작업 그룹</td>
</tr>
<tr>
<td><code>QueryTriggerGroups(TriggerGroupQuery)</code></td>
<td><code>PagedResult&lt;TriggerGroup&gt;</code></td>
<td>트리거 그룹</td>
</tr>
<tr>
<td><code>QueryCalendarNames(CalendarQuery)</code></td>
<td><code>PagedResult&lt;string&gt;</code></td>
<td>캘린더 이름</td>
</tr>
<tr>
<td><code>QueryFireInstances(FireInstanceQuery)</code></td>
<td><code>PagedResult&lt;FireInstance&gt;</code></td>
<td>비행에서 실행</td>
</tr>
</tbody></table>
<p>동일한 6는 <code>IJobStore</code>에, 동일한 모양과 더불어 입니다.</p>
<h2 id="headers-not-entities">헤더를 설명하고, 엔티티티가 아닙니다</h2>
<p>쿼리 반환 헤더: 충분히 줄을 렌더링, 그리고 두 번째 읽기 필요한 아무것도.</p>
<table>
<thead>
<tr>
<th>헤더</th>
<th>Carries</th>
</tr>
</thead>
<tbody><tr>
<td><code>JobHeader</code></td>
<td><code>Key</code>, <code>Description</code>, <code>JobTypeName</code>, <code>Durable</code>, <code>ConcurrentExecutionDisallowed</code>, <code>PersistJobDataAfterExecution</code>, <code>RequestsRecovery</code></td>
</tr>
<tr>
<td><code>TriggerHeader</code></td>
<td><code>Key</code>, <code>JobKey</code>, <code>Description</code>, <code>TriggerType</code>, <code>State</code>, <code>StartTimeUtc</code>, <code>EndTimeUtc</code>, <code>NextFireTimeUtc</code>, <code>PreviousFireTimeUtc</code>, <code>CalendarName</code>, <code>Priority</code>, <code>ExecutionGroup</code></td>
</tr>
</tbody></table>
<p>트리거 필드는 더 자세히 설명합니다. Triggers. <a href="#/quartz-4.x/tutorial/more-about-triggers">↗ 트리거 자세히 보기</a></p>
<ul>
<li>Neither 헤더는 <code>JobDataMap</code>을 운반합니다. 작업 데이터는 지속적 저장소에 blob이며 행당 탈부착은 모든 목록 지실행을 만들 것입니다. 필요한 경우 전체 객체를 묶어; 페이지에서 전체 세부 사항에 볼 수 있습니다. <a href="#/quartz-4.x/tutorial/querying-jobs-and-triggers#from-a-page-to-full-detail">↗ 페이지에서 전체 세부 사항에</a></li>
<li><code>TriggerHeader.State</code>은 동일한 쿼리에 저장에 의해 계산됩니다. 3.x에서 키 당 <code>GetTriggerState</code>라고합니다.</li>
<li>4.3에서 <code>TriggerHeader.Pause</code>은 일시적으로 사용되는 트리거의 이유, 요리스너 및 시간입니다. Reason과 Pausing을 참조하십시오. <a href="#/quartz-4.x/how-tos/pausing-with-a-reason">↗ 사유를 기록하며 일시 중지하기</a></li>
</ul>
<h2 id="filtering">필터링</h2>
<p>모든 쿼리는 init-only 필터 속성과 함께 기록됩니다. null 필터는 모든 일치합니다. 설정된 필터는 다음과 같습니다.</p>
<pre data-lang="csharp"><code>PagedResult&lt;TriggerHeader&gt; page = await scheduler.QueryTriggers(new TriggerQuery
{
    Group = GroupMatcher&lt;TriggerKey&gt;.GroupStartsWith("reporting-"),
    State = TriggerState.Error,
    Take = 50,
});</code></pre>
<table>
<thead>
<tr>
<th>Query</th>
<th>필터링</th>
</tr>
</thead>
<tbody><tr>
<td><code>JobQuery</code></td>
<td><code>Group</code> (<code>GroupMatcher&lt;JobKey&gt;</code>), <code>Name</code> (<code>NameMatcher&lt;JobKey&gt;</code>)</td>
</tr>
<tr>
<td><code>TriggerQuery</code></td>
<td><code>Group</code>, <code>Name</code>, <code>Job</code> (<code>JobKey</code>), <code>CalendarName</code> (<code>string</code>), <code>State</code> (<code>TriggerState?</code>)</td>
</tr>
<tr>
<td><code>JobGroupQuery</code> / <code>TriggerGroupQuery</code></td>
<td><code>Name</code> (<code>NameMatcher</code>), <code>Paused</code> (<code>bool?</code>)</td>
</tr>
<tr>
<td><code>CalendarQuery</code></td>
<td><code>Name</code> (<code>NameMatcher</code>)</td>
</tr>
<tr>
<td><code>FireInstanceQuery</code></td>
<td><code>TriggerGroup</code>, <code>TriggerName</code>, <code>Job</code>, <code>SchedulerInstanceId</code>, <code>State</code></td>
</tr>
</tbody></table>
<p><code>Group</code> 및 <code>Name</code> 필터는 결과의 정체성을 나타냅니다. 결과에 필터는 그 이름을 운반하는 것을 의미합니다: <code>Job</code>, <code>CalendarName</code>, <code>SchedulerInstanceId</code>. 실행는 실행 인스턴스 ID에 의해 식별되어 키가 아닌 <code>FireInstanceQuery</code>은 <code>TriggerGroup</code>과 <code>TriggerName</code>을 말한다.</p>
<p>이름 필터는 matchers입니다:</p>
<table>
<thead>
<tr>
<th>Matcher</th>
<th>메서드</th>
<th>Matches</th>
</tr>
</thead>
<tbody><tr>
<td><code>GroupMatcher&lt;TKey&gt;</code></td>
<td><code>GroupEquals</code>, <code>GroupStartsWith</code>, <code>GroupEndsWith</code>, <code>GroupContains</code></td>
<td>키 그룹</td>
</tr>
<tr>
<td><code>NameMatcher&lt;TKey&gt;</code></td>
<td><code>NameEquals</code>, <code>NameStartsWith</code>, <code>NameEndsWith</code>, <code>NameContains</code></td>
<td>키의 이름</td>
</tr>
<tr>
<td><code>NameMatcher</code></td>
<td>동일한 네</td>
<td>키에 속한 이름: 달력, 그룹의</td>
</tr>
</tbody></table>
<ul>
<li><code>GroupMatcher&lt;TKey&gt;.AnyGroup()</code>은 일치를 가지고 있으며 <code>PauseTriggerGroups</code>와 같은 null이 아닙니다. 쿼리에서 필터 null을 남깁니다.</li>
<li>일치 텍스트는 리터럴, 패턴이 아닙니다. <code>GroupStartsWith("50%")</code>은 <code>50%</code>라는 그룹을 선택합니다. 저장은 SQL의 와일드 카드를 탈출합니다.</li>
</ul>
<h3 id="matchers-as-a-vocabulary">구급차로 일치합니다</h3>
<p><code>Matchers</code>은 일반적인 인수를 철자없이 일치하고 결합자를 보유하고 있습니다.</p>
<pre data-lang="csharp"><code>IMatcher&lt;JobKey&gt; notArchived = Matchers.Group&lt;JobKey&gt;(StringOperator.StartsWith, "archive-").Not();
IMatcher&lt;TriggerKey&gt; either = Matchers.Key(triggerKey).Or(Matchers.AllTriggers());</code></pre>
<ul>
<li><code>Matchers.AllJobs()</code> 및 <code>Matchers.AllTriggers()</code> 반환 <code>EverythingMatcher&lt;TKey&gt;</code>.</li>
<li><code>Matchers.Key(key)</code>는 한 키 정확히 일치합니다.</li>
<li><code>And</code>, <code>Or</code> 및 <code>Not</code>는 <code>IMatcher&lt;TKey&gt;</code>에 확장 된 방법입니다.</li>
</ul>
<p>콤비에이터는 <code>IListenerManager</code>과 <code>IQuartzBuilder</code>의 리스너 일치를 위해 메모리에서 실행됩니다. Query 필터는 <code>GroupMatcher&lt;TKey&gt;</code> 및 <code>NameMatcher&lt;TKey&gt;</code>를 가지고 있으며, 두 가지 모양은 작업 저장소는 SQL로 번역 할 수 있습니다.</p>
<h2 id="paging">Paging</h2>
<p>결과 그룹에 의해 주문, 다음 이름: <code>RAMJobStore</code>에서 ordinal, ADO.NET 저장소에 데이터베이스의 콜레이션. <code>Skip</code> 및 <code>Take</code>는 순서로 오프셋되므로 페이지 3는 노드의 답변과 동일합니다.</p>
<pre data-lang="csharp"><code>PagedResult&lt;JobHeader&gt; page = await scheduler.QueryJobs(new JobQuery
{
    Skip = (pageNumber - 1) * pageSize,
    Take = pageSize,
});</code></pre>
<table>
<thead>
<tr>
<th>회원</th>
<th>값</th>
</tr>
</thead>
<tbody><tr>
<td><code>Take</code> 기본 설명.</td>
<td><code>PagedQuery.DefaultTake</code>, <strong>250</strong></td>
</tr>
<tr>
<td><code>PagedQuery.All</code></td>
<td><code>int.MaxValue</code>을 설명합니다. HTTP, <a href="#/quartz-4.x/packages/http-api#listing-endpoints-are-paged">?take=all</a> 이상.</td>
</tr>
<tr>
<td><code>PagedResult&lt;T&gt;.HasMore</code></td>
<td>아무것도 남겼다. 정확하고 효과적으로 무료 (점심은 <code>Take</code>의 한 줄을 읽습니다)</td>
</tr>
<tr>
<td><code>TotalCount</code></td>
<td><code>null</code> <code>IncludeTotalCount</code>가 설정되지 않는 한, persistent 저장소에 두 번째 쿼리를 요합니다.</td>
</tr>
</tbody></table>
<p>명시적으로 모든 것을 요청하십시오 :</p>
<pre data-lang="csharp"><code>JobQuery everything = new() { Take = PagedQuery.All };</code></pre>
<p>총 요청 :</p>
<pre data-lang="csharp"><code>PagedResult&lt;TriggerHeader&gt; page = await scheduler.QueryTriggers(new TriggerQuery
{
    Take = pageSize,
    IncludeTotalCount = true,
});

int total = page.TotalCount!.Value;   // non-null because IncludeTotalCount was set</code></pre>
<h3 id="counting-without-rows">행 없이 계산</h3>
<p><code>GetNumberOfJobs</code>, <code>GetNumberOfTriggers</code> 및 <code>GetNumberOfCalendars</code>가 사라집니다. 행을 요청하는 쿼리를 가진 카운트:</p>
<pre data-lang="csharp"><code>PagedResult&lt;JobHeader&gt; count = await scheduler.QueryJobs(new JobQuery
{
    Take = 0,
    IncludeTotalCount = true,
});

int jobCount = count.TotalCount!.Value;</code></pre>
<p><code>Take = 0</code>은 유효하며 빈 <code>Items</code>를 반환합니다. <code>IncludeTotalCount</code>로 저장소은 카운트 쿼리 만 실행합니다. 이 항목은 쿼리를 선택할 수 있습니다. 오류 상태에 트리거, 이름이 접두사로 시작되는 달력, 한 노드에 실행.</p>
<h2 id="from-a-page-to-full-detail">페이지에서 전체 세부 사항에</h2>
<p>헤더의 전체 개체를 얻으려면, 루프에없는 한 라운드 여행에서 키를 잡아 :</p>
<pre data-lang="csharp"><code>List&lt;JobKey&gt; keys = page.Items.Select(h =&gt; h.Key).ToList();
List&lt;IJobDetail&gt; details = await scheduler.GetJobDetails(keys);

List&lt;ITrigger&gt; triggers = await scheduler.GetTriggers(triggerKeys);</code></pre>
<p>존재하지 않는 키는 결과에서 부패. 대량 fetch는 목록 랜 이후의 키 삭제를 위해하지 않습니다, 그래서 존재 확인이 아니다. <code>Exists(JobKey)</code> 및 <code>Exists(TriggerKey)</code>를 사용.</p>
<blockquote class="warn">
<p>4.x <code>CheckExists</code>에서 변경된 경고는 이제 <code>Exists</code>, 하중을 모두 초과합니다.</p>
</blockquote>
<h2 id="fire-instances-what-is-running-right-now">Fire 인스턴스 지금 바로 실행중인 것</h2>
<p><code>GetCurrentlyExecutingJobs()</code>은 사라집니다. 응답 노드 만 설명하고 전체 <code>IJobExecutionContext</code> 개체를 반환하고 필터 또는 피싱이 없었습니다. <code>QueryFireInstances</code>는 그것을 대체합니다. 저장 백업, 그래서 영구 저장소에 전체 클러스터를 커버:</p>
<pre data-lang="csharp"><code>PagedResult&lt;FireInstance&gt; running = await scheduler.QueryFireInstances(new FireInstanceQuery
{
    TriggerGroup = GroupMatcher&lt;TriggerKey&gt;.GroupEquals("reporting"),
});

foreach (FireInstance fire in running.Items)
{
    Console.WriteLine($"{fire.TriggerKey} on {fire.SchedulerInstanceId} since {fire.FireTimeUtc:O}");
}</code></pre>
<p><code>FireInstance</code>는 <code>FireInstanceId</code>, <code>TriggerKey</code>, <code>JobKey</code>, <code>SchedulerInstanceId</code>, <code>State</code>, <code>FireTimeUtc</code>, <code>ScheduledFireTimeUtc</code> 및 <code>ExecutionGroup</code>를 운반합니다.</p>
<ul>
<li><code>State</code>는 <code>FireInstanceState</code>: <code>Acquired</code> 또는 <code>Executing</code>입니다. 비누클 기본적으로 가족의 유일한 필터입니다: 상태 목록 실행에 대해 아무것도 말한다 쿼리. <code>State = null</code>를 설정하면 노드가 보존되었지만 시작되지 않습니다.</li>
<li><code>JobKey</code>은 <code>Acquired</code> 실행가 아직 작동하지 않을 수 없기 때문에 무효입니다. <code>Job</code>에 의해 필터링 된 쿼리는 예약을 일치하지 않습니다. <code>State = null</code>을 사용하여 <code>Job</code>는 여전히 실행를 실행하는 목록 만 나열합니다.</li>
<li>Firings는 트리거 그룹에 의해 명령, 트리거 이름, 그 후 실행 인스턴스 ID, 때문에 하나 트리거 비행에 여러 실행를 가질 수 있습니다.</li>
</ul>
<pre data-lang="csharp"><code>FireInstanceQuery reservedAndRunning = new() { State = null };
FireInstanceQuery reservedOnly = new() { State = FireInstanceState.Acquired };</code></pre>
<h3 id="three-caveats-for-any-ui-built-over-this">이 위에 내장 된 모든 UI에 대해 세 개의 동굴</h3>
<ul>
<li><strong>vetoed firing은 나열되지 않습니다.</strong> <code>ITriggerListener</code> veto는 실행를 완료합니다. 저장 기록과 veto 사이에서만 나열되어 있으므로 "running jobs"화면은 vetoes를 계산할 수 없습니다.</li>
<li>탈출된 시간은 부정적인 수 있습니다. 그것은 당신의 시계 minus <code>FireTimeUtc</code>, 실행 노드의 시계가 썼습니다. 클러스터에 스쿠드 시계로, 클램프.</li>
<li><code>ScheduledFireTimeUtc</code>은 놓칠 시간이 아닙니다. 잘못 된 후에는 재스케일된 시간이므로 자체 노드가 기록된 것과 같이 펼칩니다. <code>FireTimeUtc</code>의 간격은 미화가 아닙니다.</li>
</ul>
<p>단일 실행를 중지하려면 <code>InterruptFireInstance(fireInstanceId)</code>을 사용하십시오. <code>Interrupt(jobKey)</code>는 작업의 모든 실행을 중지합니다. 클러스터에 두는 노드가 실행를 도달합니다. 다른 노드에서 실행를 방해하십시오. <a href="#/quartz-4.x/tutorial/advanced-enterprise-features#interrupting-a-firing-on-another-node">↗ 다른 노드에서 실행 중인 작업 중단하기</a></p>
<h2 id="group-pause-state">그룹 일시 중지 상태</h2>
<p>트리거 그룹 및 작업 그룹에 대한 저장소 persist 일시 정지 상태, 그래서 <code>TriggerGroup.Paused</code> 및 <code>JobGroup.Paused</code>는 두 저장소에 정확합니다.</p>
<table>
<thead>
<tr>
<th>Question</th>
<th>Query</th>
</tr>
</thead>
<tbody><tr>
<td>일시적인 트리거 그룹 (<code>GetPausedTriggerGroups()</code>)를 나타냅니다.</td>
<td><code>QueryTriggerGroups(new TriggerGroupQuery { Paused = true })</code></td>
</tr>
<tr>
<td>1개의 트리거 그룹은 일시적으로 사용됩니까?</td>
<td><code>new TriggerGroupQuery { Name = NameMatcher.NameEquals("reporting"), Take = 1 }</code></td>
</tr>
<tr>
<td>일시적인 작업 그룹</td>
<td><code>QueryJobGroups(new JobGroupQuery { Paused = true })</code></td>
</tr>
<tr>
<td>1개의 그룹은 일시적으로 사용됩니까?</td>
<td><code>new JobGroupQuery { Name = NameMatcher.NameEquals("reporting"), Take = 1 }</code></td>
</tr>
<tr>
<td>왜 그룹을 일시적으로 사용되었는지 설명합니다. (4.3에서).</td>
<td><code>GetTriggerGroupPause("reporting")</code>, <code>GetJobGroupPause("reporting")</code>를 설명합니다. Reason과 Pausing을 참조하십시오. <a href="#/quartz-4.x/how-tos/pausing-with-a-reason#reading-it-back">↗ 다시 읽기</a></td>
</tr>
</tbody></table>
<p>다른 비교 목록은 10의 또는 하위 시스템의 그룹을 나열합니다. <code>NameMatcher.NameStartsWith("tenant-42-")</code>.</p>
<p>4.x는 두 저장소에 <code>QRTZ_PAUSED_JOB_GRPS</code>에 있는 일시적인 일 그룹을 기록합니다. 3.x에 ADO 저장소은 (<code>IsJobGroupPaused</code>는 모든 그룹에 대한 <code>false</code> 대답), 왜 4.0 스키마 마이그레이션이 모든 옵션 3.x 마이그레이션을 가지고 데이터베이스에 대해 필수입니다. <a href="#/database/schema-changes#version-4-0">↗ 버전 4.0</a></p>
<p>빈 그룹은 일시적으로 일시적으로 사용할 수 있습니다. <code>Paused = true</code> 목록; 필터링 목록은 아닙니다, 그것은 그룹 작업을 enumerates하고 트리거는 안으로. 일시적인 목록은 그런 그룹을 찾아서 이력서를 할 수 있는 유일한 장소입니다.</p>
<blockquote>
<p><strong>TIP</strong> A 일시적인 그룹은 나중에 추가되는 것을, 두 저장소에 묶습니다: 가디언은 일시적인 트리거 그룹으로 저장되거나, 일시적인 일 그룹에 있는 일을 위해, 저장됩니다.</p>
</blockquote>
<p>일치하여 Pausing 및 resuming은 그룹을 일시적으로 기록합니다. 그래서 그룹에 이름을 지정하고 이름을 반환합니다. 키 세트 <code>PauseTriggers(keys)</code>는 키가 이동했습니다.</p>
<pre data-lang="csharp"><code>List&lt;string&gt; pausedGroups = await scheduler.PauseTriggerGroups(
    GroupMatcher&lt;TriggerKey&gt;.GroupStartsWith("nightly-"));</code></pre>
<h2 id="a-worked-example-an-admin-list-screen">작업 예 admin 목록 화면</h2>
<p>페이지 크기, 상태 필터, 엽서의 합계, 그리고 열을 위한 전체 세부 사항:</p>
<pre data-lang="csharp"><code>public sealed class TriggerListModel(IScheduler scheduler)
{
    public async Task&lt;(IReadOnlyList&lt;TriggerHeader&gt; Rows, int Total)&gt; GetPage(
        int pageNumber,
        int pageSize,
        TriggerState? state,
        string? groupPrefix,
        CancellationToken cancellationToken)
    {
        TriggerQuery query = new()
        {
            Skip = (pageNumber - 1) * pageSize,
            Take = pageSize,
            IncludeTotalCount = true,
            State = state,
            Group = groupPrefix is null
                ? null
                : GroupMatcher&lt;TriggerKey&gt;.GroupStartsWith(groupPrefix),
        };

        PagedResult&lt;TriggerHeader&gt; page = await scheduler.QueryTriggers(query, cancellationToken);
        return (page.Items, page.TotalCount ?? page.Items.Count);
    }

    public ValueTask&lt;List&lt;ITrigger&gt;&gt; Expand(
        IReadOnlyCollection&lt;TriggerKey&gt; keys,
        CancellationToken cancellationToken) =&gt;
        scheduler.GetTriggers(keys, cancellationToken);
}</code></pre>
<p>아무것도 여기에 열쇠를 반복, 아무것도 <code>JobDataMap</code>을로드하지 않습니다 목록은 표시되지 않습니다.</p>
<h2 id="the-preset-and-the-mutation-beside-it">미리 설정 및 그 옆에 뮤테이션</h2>
<p><code>Query*</code> 회원은 기록이 있습니다. 필터, 페이지, 옵션 수. <code>Get*</code> 편의 시설은 그 어떤 것도 필요로 하는 질문에 답합니다. <code>QueryJobs(new JobQuery())</code>에서 <code>new</code>를 저장하는 과부하가 없습니다.</p>
<p><code>QueryTriggersInError()</code>은 하나의 미리 설정입니다 : 그것은 당신을 위해 필터를 적용, 회원과 같은 페이지 (첫 번째 <code>PagedQuery.DefaultTake</code> 항목, <code>HasMore</code>는 나머지보고) :</p>
<pre data-lang="csharp"><code>PagedResult&lt;JobHeader&gt; jobs = await scheduler.QueryJobs(new JobQuery());
PagedResult&lt;TriggerHeader&gt; triggers = await scheduler.QueryTriggers(new TriggerQuery());
PagedResult&lt;FireInstance&gt; running = await scheduler.QueryFireInstances(new FireInstanceQuery());
PagedResult&lt;FireInstance&gt; runningOneJob = await scheduler.QueryFireInstances(new FireInstanceQuery { Job = jobKey });

// the one shorthand that is a preset rather than a synonym: it knows the filter
PagedResult&lt;TriggerHeader&gt; failed = await scheduler.QueryTriggersInError();</code></pre>
<p><code>ResetTriggersFromErrorState(matcher)</code> 에 <code>IScheduler</code> 리셋은 한 호출에서 그룹의 실패 트리거를 재설정:</p>
<pre data-lang="csharp"><code>List&lt;TriggerKey&gt; reset = await scheduler.ResetTriggersFromErrorState(
    GroupMatcher&lt;TriggerKey&gt;.GroupEquals("imports"));</code></pre>
<p>그것은 두 개의 호출 underneath: 목록 필터링 <code>State = TriggerState.Error</code> 및 그룹, 그 다음 <code>ResetTriggersFromErrorState(keys)</code>. 그것은 원자가 아닙니다; 그 사이에 실패한 트리거는 다음 호출을 위해 왼쪽. 재조정은 변하지 않습니다. 재조정 작업 보기. <a href="#/quartz-4.x/how-tos/rescheduling-jobs">↗ 작업 일정 변경</a></p>
<p><code>Exists(name)</code>은 캘린더가 등록되는지 여부를 저장합니다. <code>GetCalendar</code>는 저장 된 blob를 탈황합니다.</p>
<pre data-lang="csharp"><code>bool haveHolidays = await scheduler.Exists("holidays");</code></pre>
<h2 id="the-compatibility-layer">호환성 층</h2>
<p><code>SchedulerQueryExtensions</code>은 <code>IScheduler</code>의 확장 방법으로 8 3.x 통화 모양을 복원합니다.</p>
<table>
<thead>
<tr>
<th>확장 설명</th>
<th>설치하기</th>
</tr>
</thead>
<tbody><tr>
<td><code>GetJobKeys(matcher)</code></td>
<td><code>QueryJobs</code></td>
</tr>
<tr>
<td><code>GetTriggerKeys(matcher)</code></td>
<td><code>QueryTriggers</code></td>
</tr>
<tr>
<td><code>GetTriggersOfJob(jobKey)</code></td>
<td><code>QueryTriggers</code> + <code>GetTriggers</code></td>
</tr>
<tr>
<td><code>GetJobGroupNames()</code></td>
<td><code>QueryJobGroups</code></td>
</tr>
<tr>
<td><code>GetTriggerGroupNames()</code></td>
<td><code>QueryTriggerGroups</code></td>
</tr>
<tr>
<td><code>GetPausedTriggerGroups()</code></td>
<td><code>QueryTriggerGroups</code>을 <code>Paused = true</code>로</td>
</tr>
<tr>
<td><code>GetCalendarNames()</code></td>
<td><code>QueryCalendarNames</code></td>
</tr>
<tr>
<td><code>IsJobGroupPaused(name)</code> / <code>IsTriggerGroupPaused(name)</code></td>
<td>그룹 리스트</td>
</tr>
</tbody></table>
<ul>
<li>각 전체 결과를 요약: 그들은 <code>Take = PagedQuery.All</code>을 통과. 그룹 이름에 대한 벌금, 나쁜 트리거에 대한 목록 바쁜 스케줄러. 결과가 크거나 행이 상태 또는 실행 시간이 필요할 수 있는 경우, 쿼리 구성원을 사용합니다.</li>
<li>null matcher는 <code>ArgumentNullException</code>을 던졌습니다. 3.x <code>GetJobKeys(null)</code>는 <code>DEFAULT</code> 그룹만 실어 져서 <code>GroupMatcher&lt;JobKey&gt;.AnyGroup()</code>를 각 그룹에 전달합니다.</li>
</ul>
<h2 id="notes-for-job-store-authors">작업 저장소 작성자의 메모</h2>
<p>6개의 쿼리 멤버는 <code>IJobStore</code>에 추상적으로, 기본값이 없습니다. 배송된 저장소과 일치하려면:</p>
<ul>
<li>그룹에 의해 주문 그 다음 이름, 그리고 실행를 위한 3개의 열쇠로 불 인스턴스 ID를 추가하십시오. 호출자는 paging를 위한 안정되어 있는 순서에 의존합니다.</li>
<li><code>HasMore</code>를 설정하려면 <code>Take</code>의 행을 읽어보십시오. <code>IncludeTotalCount</code>가 설정되면 카운트 쿼리를 실행하십시오. <code>Take = 0</code>는 <code>IncludeTotalCount</code>을 사용하여 행 쿼리를 건너야합니다.</li>
<li>대량 fetches는 <code>GetJobs(keys)</code>과 <code>GetTriggers(keys)</code>입니다. 스케줄러의 <code>GetJobDetails</code>는 동일한 작동입니다.</li>
</ul>
<p>작업 저장소 계약의 나머지를 다루기. <a href="#/quartz-4.x/packages/http-api">HTTP API</a>는 와이어에 동일한 쿼리를 노출. <a href="#/quartz-4.x/how-tos/custom-job-store">↗ 작업 저장소 직접 만들기</a></p>
`,
  en: `<p>To list what is scheduled, describe what you want in a query, ask for a page of it, and render the
headers that come back.</p>
<h2 id="why-listings-became-queries">Why listings became queries</h2>
<p>In 3.x each listing member returned everything it found: no paging, keys only, and a separate call per
row for anything else. 4.x replaces them with six query members that work the same way:</p>
<table>
<thead>
<tr>
<th>Query</th>
<th>Returns</th>
<th>Selects</th>
</tr>
</thead>
<tbody><tr>
<td><code>QueryJobs(JobQuery)</code></td>
<td><code>PagedResult&lt;JobHeader&gt;</code></td>
<td>jobs</td>
</tr>
<tr>
<td><code>QueryTriggers(TriggerQuery)</code></td>
<td><code>PagedResult&lt;TriggerHeader&gt;</code></td>
<td>triggers</td>
</tr>
<tr>
<td><code>QueryJobGroups(JobGroupQuery)</code></td>
<td><code>PagedResult&lt;JobGroup&gt;</code></td>
<td>job groups</td>
</tr>
<tr>
<td><code>QueryTriggerGroups(TriggerGroupQuery)</code></td>
<td><code>PagedResult&lt;TriggerGroup&gt;</code></td>
<td>trigger groups</td>
</tr>
<tr>
<td><code>QueryCalendarNames(CalendarQuery)</code></td>
<td><code>PagedResult&lt;string&gt;</code></td>
<td>calendar names</td>
</tr>
<tr>
<td><code>QueryFireInstances(FireInstanceQuery)</code></td>
<td><code>PagedResult&lt;FireInstance&gt;</code></td>
<td>firings in flight</td>
</tr>
</tbody></table>
<p>The same six are on <code>IJobStore</code>, with the same shapes.</p>
<h2 id="headers-not-entities">Headers, not entities</h2>
<p>A query returns <em>headers</em>: enough to render a row, and nothing that needs a second read.</p>
<table>
<thead>
<tr>
<th>Header</th>
<th>Carries</th>
</tr>
</thead>
<tbody><tr>
<td><code>JobHeader</code></td>
<td><code>Key</code>, <code>Description</code>, <code>JobTypeName</code>, <code>Durable</code>, <code>ConcurrentExecutionDisallowed</code>, <code>PersistJobDataAfterExecution</code>, <code>RequestsRecovery</code></td>
</tr>
<tr>
<td><code>TriggerHeader</code></td>
<td><code>Key</code>, <code>JobKey</code>, <code>Description</code>, <code>TriggerType</code>, <code>State</code>, <code>StartTimeUtc</code>, <code>EndTimeUtc</code>, <code>NextFireTimeUtc</code>, <code>PreviousFireTimeUtc</code>, <code>CalendarName</code>, <code>Priority</code>, <code>ExecutionGroup</code></td>
</tr>
</tbody></table>
<p>The trigger fields are explained in <a href="#/quartz-4.x/tutorial/more-about-triggers">More About Triggers</a>.</p>
<ul>
<li>Neither header carries a <code>JobDataMap</code>: job data is a blob in a persistent store, and deserializing it
per row would make every listing pay for it. Fetch the whole object when you need it; see
<a href="#/quartz-4.x/tutorial/querying-jobs-and-triggers#from-a-page-to-full-detail">from a page to full detail</a>.</li>
<li><code>TriggerHeader.State</code> is computed by the store in the same query. In 3.x you called <code>GetTriggerState</code>
per key.</li>
<li>From 4.3, <code>TriggerHeader.Pause</code> is a paused trigger's reason, requester and time; see
<a href="#/quartz-4.x/how-tos/pausing-with-a-reason">Pausing with a Reason</a>.</li>
</ul>
<h2 id="filtering">Filtering</h2>
<p>Every query is a record with init-only filter properties. A null filter matches everything; filters that
are set combine with <strong>AND</strong>:</p>
<pre data-lang="csharp"><code>PagedResult&lt;TriggerHeader&gt; page = await scheduler.QueryTriggers(new TriggerQuery
{
    Group = GroupMatcher&lt;TriggerKey&gt;.GroupStartsWith("reporting-"),
    State = TriggerState.Error,
    Take = 50,
});</code></pre>
<table>
<thead>
<tr>
<th>Query</th>
<th>Filters</th>
</tr>
</thead>
<tbody><tr>
<td><code>JobQuery</code></td>
<td><code>Group</code> (<code>GroupMatcher&lt;JobKey&gt;</code>), <code>Name</code> (<code>NameMatcher&lt;JobKey&gt;</code>)</td>
</tr>
<tr>
<td><code>TriggerQuery</code></td>
<td><code>Group</code>, <code>Name</code>, <code>Job</code> (<code>JobKey</code>), <code>CalendarName</code> (<code>string</code>), <code>State</code> (<code>TriggerState?</code>)</td>
</tr>
<tr>
<td><code>JobGroupQuery</code> / <code>TriggerGroupQuery</code></td>
<td><code>Name</code> (<code>NameMatcher</code>), <code>Paused</code> (<code>bool?</code>)</td>
</tr>
<tr>
<td><code>CalendarQuery</code></td>
<td><code>Name</code> (<code>NameMatcher</code>)</td>
</tr>
<tr>
<td><code>FireInstanceQuery</code></td>
<td><code>TriggerGroup</code>, <code>TriggerName</code>, <code>Job</code>, <code>SchedulerInstanceId</code>, <code>State</code></td>
</tr>
</tbody></table>
<p><code>Group</code> and <code>Name</code> filter on the result's own identity. A filter on something the result refers to
carries that thing's name: <code>Job</code>, <code>CalendarName</code>, <code>SchedulerInstanceId</code>. A firing is identified by a fire
instance id, not a key, so <code>FireInstanceQuery</code> says <code>TriggerGroup</code> and <code>TriggerName</code>.</p>
<p>Name filters are matchers:</p>
<table>
<thead>
<tr>
<th>Matcher</th>
<th>Methods</th>
<th>Matches</th>
</tr>
</thead>
<tbody><tr>
<td><code>GroupMatcher&lt;TKey&gt;</code></td>
<td><code>GroupEquals</code>, <code>GroupStartsWith</code>, <code>GroupEndsWith</code>, <code>GroupContains</code></td>
<td>a key's group</td>
</tr>
<tr>
<td><code>NameMatcher&lt;TKey&gt;</code></td>
<td><code>NameEquals</code>, <code>NameStartsWith</code>, <code>NameEndsWith</code>, <code>NameContains</code></td>
<td>a key's name</td>
</tr>
<tr>
<td><code>NameMatcher</code></td>
<td>the same four</td>
<td>a name that belongs to no key: a calendar's, a group's</td>
</tr>
</tbody></table>
<ul>
<li><code>GroupMatcher&lt;TKey&gt;.AnyGroup()</code> is for members that take a matcher and not a null, such as
<code>PauseTriggerGroups</code>. In a query, leave the filter null.</li>
<li>Matcher text is a literal, not a pattern. <code>GroupStartsWith("50%")</code> selects a group named <code>50%</code>; the
store escapes the wildcard in SQL.</li>
</ul>
<h3 id="matchers-as-a-vocabulary">Matchers as a vocabulary</h3>
<p><code>Matchers</code> builds matchers without spelling the generic argument, and holds the combinators:</p>
<pre data-lang="csharp"><code>IMatcher&lt;JobKey&gt; notArchived = Matchers.Group&lt;JobKey&gt;(StringOperator.StartsWith, "archive-").Not();
IMatcher&lt;TriggerKey&gt; either = Matchers.Key(triggerKey).Or(Matchers.AllTriggers());</code></pre>
<ul>
<li><code>Matchers.AllJobs()</code> and <code>Matchers.AllTriggers()</code> return <code>EverythingMatcher&lt;TKey&gt;</code>.</li>
<li><code>Matchers.Key(key)</code> matches one key exactly.</li>
<li><code>And</code>, <code>Or</code> and <code>Not</code> are extension methods on <code>IMatcher&lt;TKey&gt;</code>.</li>
</ul>
<p>The combinators are for the <em>listener</em> matchers on <code>IListenerManager</code> and <code>IQuartzBuilder</code>, which run in
memory. Query filters only take <code>GroupMatcher&lt;TKey&gt;</code> and <code>NameMatcher&lt;TKey&gt;</code>, the two shapes a job store
can translate to SQL.</p>
<h2 id="paging">Paging</h2>
<p>Results are ordered by group, then name: ordinal in <code>RAMJobStore</code>, the database's collation in the ADO.NET
store. <code>Skip</code> and <code>Take</code> are offsets into that ordering, so page 3 is the same whichever node answers.</p>
<pre data-lang="csharp"><code>PagedResult&lt;JobHeader&gt; page = await scheduler.QueryJobs(new JobQuery
{
    Skip = (pageNumber - 1) * pageSize,
    Take = pageSize,
});</code></pre>
<table>
<thead>
<tr>
<th>Member</th>
<th>Value</th>
</tr>
</thead>
<tbody><tr>
<td><code>Take</code> default</td>
<td><code>PagedQuery.DefaultTake</code>, <strong>250</strong></td>
</tr>
<tr>
<td><code>PagedQuery.All</code></td>
<td><code>int.MaxValue</code>; over HTTP, <a href="#/quartz-4.x/packages/http-api#listing-endpoints-are-paged"><code>?take=all</code></a></td>
</tr>
<tr>
<td><code>PagedResult&lt;T&gt;.HasMore</code></td>
<td>whether anything was left out; exact and effectively free (the stores read one row past <code>Take</code>)</td>
</tr>
<tr>
<td><code>TotalCount</code></td>
<td><code>null</code> unless <code>IncludeTotalCount</code> is set; costs a second query on a persistent store</td>
</tr>
</tbody></table>
<p>Ask for everything explicitly:</p>
<pre data-lang="csharp"><code>JobQuery everything = new() { Take = PagedQuery.All };</code></pre>
<p>Ask for a total:</p>
<pre data-lang="csharp"><code>PagedResult&lt;TriggerHeader&gt; page = await scheduler.QueryTriggers(new TriggerQuery
{
    Take = pageSize,
    IncludeTotalCount = true,
});

int total = page.TotalCount!.Value;   // non-null because IncludeTotalCount was set</code></pre>
<h3 id="counting-without-rows">Counting without rows</h3>
<p><code>GetNumberOfJobs</code>, <code>GetNumberOfTriggers</code> and <code>GetNumberOfCalendars</code> are gone. Count with a query that
asks for no rows:</p>
<pre data-lang="csharp"><code>PagedResult&lt;JobHeader&gt; count = await scheduler.QueryJobs(new JobQuery
{
    Take = 0,
    IncludeTotalCount = true,
});

int jobCount = count.TotalCount!.Value;</code></pre>
<p><code>Take = 0</code> is valid and returns an empty <code>Items</code>; with <code>IncludeTotalCount</code> the stores run only the count
query. This counts anything a query can select: triggers in the error state, calendars whose name starts
with a prefix, firings on one node.</p>
<h2 id="from-a-page-to-full-detail">From a page to full detail</h2>
<p>To get the full objects for headers, fetch them by key in one round trip, not in a loop:</p>
<pre data-lang="csharp"><code>List&lt;JobKey&gt; keys = page.Items.Select(h =&gt; h.Key).ToList();
List&lt;IJobDetail&gt; details = await scheduler.GetJobDetails(keys);

List&lt;ITrigger&gt; triggers = await scheduler.GetTriggers(triggerKeys);</code></pre>
<p>Keys that do not exist are absent from the result. A bulk fetch does not throw for a key deleted since
the listing ran, so it is not an existence check. Use <code>Exists(JobKey)</code> and <code>Exists(TriggerKey)</code>.</p>
<blockquote class="warn">
<p><strong>WARNING</strong>  Changed in 4.x
<code>CheckExists</code> is now <code>Exists</code>, on both overloads.</p>
</blockquote>
<h2 id="fire-instances-what-is-running-right-now">Fire instances: what is running right now</h2>
<p><code>GetCurrentlyExecutingJobs()</code> is gone; it only described the answering node, returned whole
<code>IJobExecutionContext</code> objects, and had no filter or paging. <code>QueryFireInstances</code> replaces it. It is
store-backed, so on a persistent store it covers the whole cluster:</p>
<pre data-lang="csharp"><code>PagedResult&lt;FireInstance&gt; running = await scheduler.QueryFireInstances(new FireInstanceQuery
{
    TriggerGroup = GroupMatcher&lt;TriggerKey&gt;.GroupEquals("reporting"),
});

foreach (FireInstance fire in running.Items)
{
    Console.WriteLine($"{fire.TriggerKey} on {fire.SchedulerInstanceId} since {fire.FireTimeUtc:O}");
}</code></pre>
<p>A <code>FireInstance</code> carries <code>FireInstanceId</code>, <code>TriggerKey</code>, <code>JobKey</code>, <code>SchedulerInstanceId</code>, <code>State</code>,
<code>FireTimeUtc</code>, <code>ScheduledFireTimeUtc</code> and <code>ExecutionGroup</code>.</p>
<ul>
<li><code>State</code> is a <code>FireInstanceState</code>: <code>Acquired</code> or <code>Executing</code>. It is the only filter in the family with a
<strong>non-null default</strong>: a query that says nothing about state lists executing firings. Set
<code>State = null</code> to include firings a node has reserved but not started.</li>
<li><code>JobKey</code> is nullable because an <code>Acquired</code> firing has not resolved its job yet. A query filtered by
<code>Job</code> never matches a reservation, so <code>Job</code> with <code>State = null</code> still lists executing firings only.</li>
<li>Firings are ordered by trigger group, trigger name, then fire instance id, because one trigger can
have several firings in flight.</li>
</ul>
<pre data-lang="csharp"><code>FireInstanceQuery reservedAndRunning = new() { State = null };
FireInstanceQuery reservedOnly = new() { State = FireInstanceState.Acquired };</code></pre>
<h3 id="three-caveats-for-any-ui-built-over-this">Three caveats for any UI built over this</h3>
<ul>
<li><strong>A vetoed firing does not stay listed.</strong> An <code>ITriggerListener</code> veto completes the firing. It is
listed only between the store recording it and the veto, so a "running jobs" screen cannot count
vetoes.</li>
<li><strong>Elapsed time can be negative.</strong> It is your clock minus <code>FireTimeUtc</code>, which the firing node's clock
wrote. With skewed clocks on a cluster, clamp it.</li>
<li><strong><code>ScheduledFireTimeUtc</code> is not the missed time.</strong> After a misfire it is the <em>rescheduled</em> time, as the
owning node recorded it. Its gap to <code>FireTimeUtc</code> is not misfire lateness.</li>
</ul>
<p>To stop a single firing, use <code>InterruptFireInstance(fireInstanceId)</code>. <code>Interrupt(jobKey)</code> stops every
execution of the job. On a cluster both reach the node running the firing; see
<a href="#/quartz-4.x/tutorial/advanced-enterprise-features#interrupting-a-firing-on-another-node">Interrupting a firing on another node</a>.</p>
<h2 id="group-pause-state">Group pause state</h2>
<p>The stores persist pause state for trigger groups and job groups, so <code>TriggerGroup.Paused</code> and
<code>JobGroup.Paused</code> are accurate on both stores.</p>
<table>
<thead>
<tr>
<th>Question</th>
<th>Query</th>
</tr>
</thead>
<tbody><tr>
<td>paused trigger groups (replaces <code>GetPausedTriggerGroups()</code>)</td>
<td><code>QueryTriggerGroups(new TriggerGroupQuery { Paused = true })</code></td>
</tr>
<tr>
<td>is one trigger group paused?</td>
<td><code>new TriggerGroupQuery { Name = NameMatcher.NameEquals("reporting"), Take = 1 }</code></td>
</tr>
<tr>
<td>paused job groups</td>
<td><code>QueryJobGroups(new JobGroupQuery { Paused = true })</code></td>
</tr>
<tr>
<td>is one job group paused?</td>
<td><code>new JobGroupQuery { Name = NameMatcher.NameEquals("reporting"), Take = 1 }</code></td>
</tr>
<tr>
<td>why is a group paused? (from 4.3)</td>
<td><code>GetTriggerGroupPause("reporting")</code>, <code>GetJobGroupPause("reporting")</code>; see <a href="#/quartz-4.x/how-tos/pausing-with-a-reason#reading-it-back">Pausing with a Reason</a></td>
</tr>
</tbody></table>
<p>The other comparisons list a tenant's or subsystem's groups: <code>NameMatcher.NameStartsWith("tenant-42-")</code>.</p>
<p>4.x records paused job groups in <code>QRTZ_PAUSED_JOB_GRPS</code> on both stores. On 3.x the ADO store could not
report them (<code>IsJobGroupPaused</code> answered <code>false</code> for every group), which is why the
<a href="#/database/schema-changes#version-4-0">4.0 schema migration</a> is mandatory even for a database
that took every optional 3.x migration.</p>
<p>An empty group can be paused. <code>Paused = true</code> lists it; the unfiltered listing does not, because it
enumerates the groups jobs and triggers are in. The paused listing is the only place to find such a group
to resume it.</p>
<blockquote>
<p><strong>TIP</strong> 
A paused group binds what is added later, on both stores: a trigger stored into a paused trigger group,
or for a job in a paused job group, is stored paused.</p>
</blockquote>
<p>Pausing and resuming by matcher records the <em>group</em> as paused, which is what catches triggers added
later. So it is named for groups and returns their names. The key-set <code>PauseTriggers(keys)</code> returns the
keys it moved.</p>
<pre data-lang="csharp"><code>List&lt;string&gt; pausedGroups = await scheduler.PauseTriggerGroups(
    GroupMatcher&lt;TriggerKey&gt;.GroupStartsWith("nightly-"));</code></pre>
<h2 id="a-worked-example-an-admin-list-screen">A worked example: an admin list screen</h2>
<p>Page size, a state filter, a total for the pager, and full detail only for the row that was opened:</p>
<pre data-lang="csharp"><code>public sealed class TriggerListModel(IScheduler scheduler)
{
    public async Task&lt;(IReadOnlyList&lt;TriggerHeader&gt; Rows, int Total)&gt; GetPage(
        int pageNumber,
        int pageSize,
        TriggerState? state,
        string? groupPrefix,
        CancellationToken cancellationToken)
    {
        TriggerQuery query = new()
        {
            Skip = (pageNumber - 1) * pageSize,
            Take = pageSize,
            IncludeTotalCount = true,
            State = state,
            Group = groupPrefix is null
                ? null
                : GroupMatcher&lt;TriggerKey&gt;.GroupStartsWith(groupPrefix),
        };

        PagedResult&lt;TriggerHeader&gt; page = await scheduler.QueryTriggers(query, cancellationToken);
        return (page.Items, page.TotalCount ?? page.Items.Count);
    }

    public ValueTask&lt;List&lt;ITrigger&gt;&gt; Expand(
        IReadOnlyCollection&lt;TriggerKey&gt; keys,
        CancellationToken cancellationToken) =&gt;
        scheduler.GetTriggers(keys, cancellationToken);
}</code></pre>
<p>Nothing here loops over keys, and nothing loads a <code>JobDataMap</code> the list does not show.</p>
<h2 id="the-preset-and-the-mutation-beside-it">The preset, and the mutation beside it</h2>
<p>The <code>Query*</code> members take a record: a filter, a page, an optional count. The <code>Get*</code> conveniences answer
questions that need none of that. There is no overload that only saves the <code>new</code> in
<code>QueryJobs(new JobQuery())</code>.</p>
<p><code>QueryTriggersInError()</code> is the one preset: it applies the filter for you, and pages like the member (the
first <code>PagedQuery.DefaultTake</code> items, with <code>HasMore</code> reporting the rest):</p>
<pre data-lang="csharp"><code>PagedResult&lt;JobHeader&gt; jobs = await scheduler.QueryJobs(new JobQuery());
PagedResult&lt;TriggerHeader&gt; triggers = await scheduler.QueryTriggers(new TriggerQuery());
PagedResult&lt;FireInstance&gt; running = await scheduler.QueryFireInstances(new FireInstanceQuery());
PagedResult&lt;FireInstance&gt; runningOneJob = await scheduler.QueryFireInstances(new FireInstanceQuery { Job = jobKey });

// the one shorthand that is a preset rather than a synonym: it knows the filter
PagedResult&lt;TriggerHeader&gt; failed = await scheduler.QueryTriggersInError();</code></pre>
<p><code>ResetTriggersFromErrorState(matcher)</code> on <code>IScheduler</code> resets the failed triggers of a group in one call:</p>
<pre data-lang="csharp"><code>List&lt;TriggerKey&gt; reset = await scheduler.ResetTriggersFromErrorState(
    GroupMatcher&lt;TriggerKey&gt;.GroupEquals("imports"));</code></pre>
<p>It is two calls underneath: a listing filtered by <code>State = TriggerState.Error</code> and the group, then
<code>ResetTriggersFromErrorState(keys)</code>. It is not atomic; a trigger that fails between them is left for the
next call. What resetting does is unchanged; see <a href="#/quartz-4.x/how-tos/rescheduling-jobs">Rescheduling Jobs</a>.</p>
<p><code>Exists(name)</code> asks the store whether a calendar is registered. <code>GetCalendar</code> would deserialize the
stored blob.</p>
<pre data-lang="csharp"><code>bool haveHolidays = await scheduler.Exists("holidays");</code></pre>
<h2 id="the-compatibility-layer">The compatibility layer</h2>
<p><code>SchedulerQueryExtensions</code> restores eight 3.x call shapes as extension methods on <code>IScheduler</code>:</p>
<table>
<thead>
<tr>
<th>Extension</th>
<th>Built on</th>
</tr>
</thead>
<tbody><tr>
<td><code>GetJobKeys(matcher)</code></td>
<td><code>QueryJobs</code></td>
</tr>
<tr>
<td><code>GetTriggerKeys(matcher)</code></td>
<td><code>QueryTriggers</code></td>
</tr>
<tr>
<td><code>GetTriggersOfJob(jobKey)</code></td>
<td><code>QueryTriggers</code> + <code>GetTriggers</code></td>
</tr>
<tr>
<td><code>GetJobGroupNames()</code></td>
<td><code>QueryJobGroups</code></td>
</tr>
<tr>
<td><code>GetTriggerGroupNames()</code></td>
<td><code>QueryTriggerGroups</code></td>
</tr>
<tr>
<td><code>GetPausedTriggerGroups()</code></td>
<td><code>QueryTriggerGroups</code> with <code>Paused = true</code></td>
</tr>
<tr>
<td><code>GetCalendarNames()</code></td>
<td><code>QueryCalendarNames</code></td>
</tr>
<tr>
<td><code>IsJobGroupPaused(name)</code> / <code>IsTriggerGroupPaused(name)</code></td>
<td>the group listings</td>
</tr>
</tbody></table>
<ul>
<li>Each <strong>enumerates the entire result</strong>: they pass <code>Take = PagedQuery.All</code>. Fine for group names, bad for
a trigger listing on a busy scheduler. Where the result can be large, or the row needs state or fire
times, use the query member.</li>
<li>A null matcher throws <code>ArgumentNullException</code>. In 3.x <code>GetJobKeys(null)</code> silently listed only the
<code>DEFAULT</code> group; pass <code>GroupMatcher&lt;JobKey&gt;.AnyGroup()</code> for every group.</li>
</ul>
<h2 id="notes-for-job-store-authors">Notes for job store authors</h2>
<p>The six query members are abstract on <code>IJobStore</code>, with no default. To match the shipped stores:</p>
<ul>
<li>Order by group then name, and add fire instance id as a third key for firings. Callers rely on a
stable order for paging.</li>
<li>Read one row past <code>Take</code> to set <code>HasMore</code>. Run the count query only when <code>IncludeTotalCount</code> is set.
<code>Take = 0</code> with <code>IncludeTotalCount</code> must skip the row query.</li>
<li>The bulk fetches are <code>GetJobs(keys)</code> and <code>GetTriggers(keys)</code> on the store; the scheduler's
<code>GetJobDetails</code> is the same operation.</li>
</ul>
<p>The <a href="#/quartz-4.x/how-tos/custom-job-store">job store how-to</a> covers the rest of the contract. The
<a href="#/quartz-4.x/packages/http-api">HTTP API</a> exposes the same queries over the wire.</p>
`
})
