// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-3.x/db/", {
  ko: `<p>ADO.NET 기반 작업 저장소 (보통 <code>JobStoreTX</code>)는 테이블 세트를 필요로합니다. <code>Quartz.NET</code>는 만들거나 마이그레이션하지 않습니다. 스키마를 만들고 직접 마이그레이션을 실행합니다.</p>
<table>
<thead>
<tr>
<th>테이블</th>
<th>간략한 설명</th>
</tr>
</thead>
<tbody><tr>
<td>qrtz_calendars</td>
<td>비표준 달력을 저장합니다.</td>
</tr>
<tr>
<td>qrtz_job_details</td>
<td><code>IJobDetail</code> 데이터를 저장합니다.</td>
</tr>
<tr>
<td>qrtz_locks</td>
<td>Quartz에 의해 사용되는 자물쇠</td>
</tr>
<tr>
<td>qrtz_scheduler_state</td>
<td><code>IScheduler</code> 데이터를 저장합니다.</td>
</tr>
<tr>
<td>qrtz_triggers</td>
<td><code>ITrigger</code> 데이터를 저장합니다.</td>
</tr>
<tr>
<td>qrtz_cron_triggers</td>
<td>CRON 트리거 cron 표현</td>
</tr>
<tr>
<td>qrtz_fired_triggers</td>
<td>현재 실행중인 트리거</td>
</tr>
<tr>
<td>qrtz_blob_triggers</td>
<td>이진 blob 데이터 저장을 가진 트리거 테이블</td>
</tr>
<tr>
<td>qrtz_simple_triggers</td>
<td>매우 간단한 반복 트리거에 대한 데이터</td>
</tr>
<tr>
<td>qrtz_simprop_triggers</td>
<td>사용자 정의 트리거에 재사용 가능한 테이블. <code>ICalendarIntervalTrigger</code>, <code>IDailyTimeIntervalTrigger</code> 및 <code>IRecurrenceTrigger</code> (3.18+) 사용</td>
</tr>
<tr>
<td>qrtz_paused_trigger_grps</td>
<td><code>IScheduler.PauseTriggers</code> 데이터</td>
</tr>
</tbody></table>
<p>테이블 생성 스크립트는 지원된 공급자를 커버합니다. <a href="https://github.com/quartznet/quartznet/tree/main/database/tables">↗ table creation scripts</a></p>
<p>기존 데이터베이스를 업그레이드하려면 데이터베이스 Schema 변경 사항: 버전으로 모든 스키마 변경, 실행을 마이그레이션, 그리고 그것을 건너 뛰는 비용. <a href="#/database/schema-changes">↗ 데이터베이스 스키마 변경 이력</a></p>
<h2 id="quartz-triggers-table">Quartz Triggers 테이블</h2>
<p>모든 트리거 유형에 의해 공유된 <code>ITrigger</code> 데이터를 저장합니다.</p>
<table>
<thead>
<tr>
<th>트리거 주(<a href="https://github.com/quartznet/quartznet/blob/main/src/Quartz/TriggerState.cs">Trigger State</a>)</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td>정상</td>
<td>트리거는 불 시간을 가지고 있고, 일정에 이렇게 할 것입니다</td>
</tr>
<tr>
<td>Paused</td>
<td>일시적으로 설명하고 실행되지 않습니다.</td>
</tr>
<tr>
<td>완전한</td>
<td>트리거는 다시 불하지 않습니다, 그것은 더 이상 "불 시간"이 없습니다</td>
</tr>
<tr>
<td>오류</td>
<td>트리거는 불이 될 수 없습니다 : 작업 유형은 내장되지 않았거나 (since 3.22.4) 실행가 연속 <a href="#/quartz-3.x/configuration/reference#quartz-jobstore-maxconsecutivefirefailures">quartz.jobStore.maxConsecutiveFireFailures</a> 번 실패했습니다. <code>IScheduler.ResetTriggerFromErrorState</code>가 다시 가져 오기까지 다시 불이 켜지지 않습니다.</td>
</tr>
<tr>
<td>Blocked</td>
<td>이 트리거는 <code>DisallowConcurrentExecutionAttribute</code>이므로 대기해야 할 작업과 관련되었지만 트리거는 불처럼</td>
</tr>
<tr>
<td>아무도</td>
<td>트리거가 존재하지 않습니다.</td>
</tr>
<tr>
<td>Waiting</td>
<td>db만, 그리고 일을 할 준비가 될 수 있습니다</td>
</tr>
</tbody></table>
`,
  en: `<p>An ADO.NET-based job store (usually <code>JobStoreTX</code>) needs a set of tables. Quartz.NET does not create or migrate them; you create the schema and run migrations yourself.</p>
<table>
<thead>
<tr>
<th>Table</th>
<th>Brief Description</th>
</tr>
</thead>
<tbody><tr>
<td>qrtz_calendars</td>
<td>Stores non-standard calendars</td>
</tr>
<tr>
<td>qrtz_job_details</td>
<td>Stores <code>IJobDetail</code> data</td>
</tr>
<tr>
<td>qrtz_locks</td>
<td>locks used by quartz</td>
</tr>
<tr>
<td>qrtz_scheduler_state</td>
<td>stores <code>IScheduler</code> data</td>
</tr>
<tr>
<td>qrtz_triggers</td>
<td>Stores <code>ITrigger</code> data</td>
</tr>
<tr>
<td>qrtz_cron_triggers</td>
<td>Stores CRON trigger cron expression</td>
</tr>
<tr>
<td>qrtz_fired_triggers</td>
<td>triggers that are currently running</td>
</tr>
<tr>
<td>qrtz_blob_triggers</td>
<td>trigger table with a binary blob data storage</td>
</tr>
<tr>
<td>qrtz_simple_triggers</td>
<td>data for very simple repeat triggers</td>
</tr>
<tr>
<td>qrtz_simprop_triggers</td>
<td>Reusable table for custom triggers. <code>ICalendarIntervalTrigger</code>, <code>IDailyTimeIntervalTrigger</code>, and <code>IRecurrenceTrigger</code> (3.18+) use this</td>
</tr>
<tr>
<td>qrtz_paused_trigger_grps</td>
<td><code>IScheduler.PauseTriggers</code> data</td>
</tr>
</tbody></table>
<p>The <a href="https://github.com/quartznet/quartznet/tree/main/database/tables">table creation scripts</a> cover the supported providers.</p>
<p>To upgrade an existing database, see <a href="#/database/schema-changes">Database Schema Changes</a>: every schema change by version, which migration to run, and what skipping it costs.</p>
<h2 id="quartz-triggers-table">Quartz Triggers Table</h2>
<p>Stores the <code>ITrigger</code> data shared by all trigger types.</p>
<table>
<thead>
<tr>
<th><a href="https://github.com/quartznet/quartznet/blob/main/src/Quartz/TriggerState.cs">Trigger State</a></th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td>Normal</td>
<td>trigger has fire times, and will do so on schedule</td>
</tr>
<tr>
<td>Paused</td>
<td>paused and will not execute</td>
</tr>
<tr>
<td>Complete</td>
<td>trigger will not fire again, it has no more "fire times"</td>
</tr>
<tr>
<td>Error</td>
<td>the trigger could not fire: its job type could not be built, or (since 3.22.4) its fire failed <a href="#/quartz-3.x/configuration/reference#quartz-jobstore-maxconsecutivefirefailures"><code>quartz.jobStore.maxConsecutiveFireFailures</code></a> times in a row. It is not fired again until <code>IScheduler.ResetTriggerFromErrorState</code> brings it back</td>
</tr>
<tr>
<td>Blocked</td>
<td>this trigger is associated with a job that is <code>DisallowConcurrentExecutionAttribute</code> and so must wait, but the trigger would like to fire</td>
</tr>
<tr>
<td>None</td>
<td>the trigger doesn't exist</td>
</tr>
<tr>
<td>Waiting</td>
<td>db only, and means the job is ready to be picked up</td>
</tr>
</tbody></table>
`
})
