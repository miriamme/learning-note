// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/db/", {
  ko: `<p>ADO.NET 작업 저장소 (보통 <code>LocalTransactionJobStore</code>)는 테이블 세트를 필요로 합니다.</p>
<ul>
<li>그(것)들을 자동 만들 수 있습니다: <code>ProvisionSchema()</code>는 저장소이 시작에 그것의 데이터베이스를 실행하고 누락되는 것을 창조합니다 — schema를 창조합니다. 테이블을 만들기 때문에 선택은 권한을 필요로하는 생산 데이터베이스가 종종 부여되지 않습니다. <a href="#/quartz-4.x/tutorial/job-stores#creating-the-schema">↗ 스키마 생성</a></li>
<li>기존의 스키마를 마이그레이션하는 것은 <a href="#/quartz-4.x/packages/weasel">Weasel</a> 또는 EF Core 마이그레이션이 관리하지 않는 수동 단계입니다. Marten 또는 Wolverine의 애플리케이션은 <code>db-apply</code>에 테이블을 이미 실행하고 EF Core에서 <code>dotnet ef migrations</code>로 하나씩 실행할 수 있습니다. <a href="#/quartz-4.x/packages/entity-framework-core">↗ Entity Framework Core</a></li>
</ul>
<table>
<thead>
<tr>
<th>테이블</th>
<th>파악</th>
</tr>
</thead>
<tbody><tr>
<td>qrtz_calendars</td>
<td>비표준 캘린더</td>
</tr>
<tr>
<td>qrtz_job_details</td>
<td><code>IJobDetail</code> 데이터</td>
</tr>
<tr>
<td>qrtz_locks</td>
<td>잠금 Quartz이 걸립니다.</td>
</tr>
<tr>
<td>qrtz_scheduler_state</td>
<td><code>IScheduler</code> 데이터</td>
</tr>
<tr>
<td>qrtz_triggers</td>
<td><code>ITrigger</code> 데이터</td>
</tr>
<tr>
<td>qrtz_cron_triggers</td>
<td>cron 트리거의 cron 표현</td>
</tr>
<tr>
<td>qrtz_fired_triggers</td>
<td>현재 실행중인 트리거</td>
</tr>
<tr>
<td>qrtz_blob_triggers</td>
<td>이진 blob 데이터로 저장 된 트리거</td>
</tr>
<tr>
<td>qrtz_simple_triggers</td>
<td>간단한 반복 트리거</td>
</tr>
<tr>
<td>qrtz_simprop_triggers</td>
<td>사용자 정의 트리거를 설명합니다. <code>ICalendarIntervalTrigger</code>, <code>IDailyTimeIntervalTrigger</code> 및 <code>IRecurrenceTrigger</code>는 그것을 사용합니다.</td>
</tr>
<tr>
<td>qrtz_paused_trigger_grps</td>
<td><code>IScheduler.PauseTriggerGroups</code> 데이터</td>
</tr>
<tr>
<td>qrtz_paused_job_grps</td>
<td><code>IScheduler.PauseJobGroups</code> 데이터 - 일시적인 작업 그룹 당 한 줄, 그래서 빈 그룹은 여전히 일시적으로보고</td>
</tr>
</tbody></table>
<p>각 데이터베이스의 스크립트는 <a href="https://github.com/quartznet/quartznet/tree/main/database/tables">database/tables</a>입니다.</p>
<p>ADO.NET 드라이버는 애플리케이션 참조 패키지입니다 : 방법 - 투 - 패키지 테이블과 <a href="#/quartz-4.x/tutorial/job-stores#a-missing-driver-package">누락 된 드라이버 패키지</a>를 참조하십시오. <a href="#/quartz-4.x/tutorial/job-stores#configuring-a-persistent-store">↗ 지속 가능한 저장소을 구성하는 설명</a></p>
<p>기존 데이터베이스를 업그레이드? 데이터베이스 Schema 변경을 참조하십시오. 3.x에서 4.x로 업그레이드하면 4.x가 더 이상 선택적 3.x 열에 대한 조사가 없습니다. <a href="#/database/schema-changes">↗ 데이터베이스 스키마 변경 이력</a></p>
<h2 id="creating-it-and-why-migrating-it-is-different">그것을 만들고, 왜 다른 것 이라고 밝히는가</h2>
<p>저장은 누락 된 스키마를 만들 수 있지만 기존의 것을 업그레이드 할 수 없습니다. Quartz.Weasel 패키지와 <code>Quartz.EntityFrameworkCore</code> 할 수 있습니다. Quartz의 테이블은 버전 마커가 수행되지 않습니다. 따라서 <code>CREATE TABLE</code>은 현재 열을 확인하지 않고 존재 한 테이블을 건너 뛰고 마커를 추가하면 마이그레이션이 될 것입니다. 배포 파이프라인은 <a href="https://github.com/quartznet/quartznet/tree/main/database/migrations">database/migrations/</a>, 그 폴더 이름은 버전 번호입니다.</p>
<p>비교: <a href="https://docs.hangfire.io/en/latest/configuration/using-sql-server.html">Hangfire</a>는 스코마 버전과 기본으로 시작에 마이그레이션을 기록, 옵트 인 스위치 뒤에 무거운 1.8 마이그레이션을 보유; <a href="https://tickerq.net/docs/entity-framework/migrations">TickerQ</a>는 애플리케이션의 EF 코어 마이그레이션에 두 단계를 나타. <a href="https://docs.hangfire.io/en/latest/upgrade-guides/upgrading-to-hangfire-1.8.html">↗ opt-in switch</a></p>
<h2 id="columns-4-x-requires">칼럼 4.x가 필요합니다</h2>
<p>이 4개의 란은 3.x에 선택적, 시작에 그들을 위한 조사 및 1개의 누락될 때 어울리는 특징을 무능하게 합니다. 4.x에는 조사가 없고 모든 4를 요구합니다.</p>
<table>
<thead>
<tr>
<th>(주)</th>
<th>Table(s)</th>
<th>옵션으로 추가</th>
</tr>
</thead>
<tbody><tr>
<td><code>MISFIRE_ORIG_FIRE_TIME</code></td>
<td><code>QRTZ_TRIGGERS</code></td>
<td>3.17</td>
</tr>
<tr>
<td><code>EXECUTION_GROUP</code></td>
<td><code>QRTZ_TRIGGERS</code>, <code>QRTZ_FIRED_TRIGGERS</code></td>
<td>3.18</td>
</tr>
<tr>
<td><code>PREFERRED_NODE</code></td>
<td><code>QRTZ_TRIGGERS</code></td>
<td>3.19</td>
</tr>
<tr>
<td><code>PREFERRED_NODE_AUTO</code></td>
<td><code>QRTZ_TRIGGERS</code></td>
<td>3.19</td>
</tr>
</tbody></table>
<p>4.x는 또한 3.x가 결코 가지고 있는 것을 필요로 합니다: <code>QRTZ_TRIGGERS</code>에 란 <code>RETRY_POLICY</code>와 <code>RETRY_ATTEMPT</code>, 그리고 빈 일 그룹이 <code>paused</code>이고 제대로 일 그룹 명부작성 보고 <code>paused</code>를 할 수 있는 <strong>테이블</strong> <code>QRTZ_PAUSED_JOB_GRPS</code>.</p>
<p><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.0">database/migrations/4.0/</a>을 적용하여 누락되어 테이블이 포함되어 있습니다. 모든 진술은 감시됩니다. 그래서 이미 그들 중 일부를 가지고있는 데이터베이스에 안전합니다. 데이터베이스 Schema 변경은 전체 3.x → 4.x 세트를 나열합니다. <a href="#/database/schema-changes#version-4-0">↗ 버전 4.0</a></p>
<h2 id="text-columns-that-count-bytes-oracle-and-firebird">바이트를 계산하는 텍스트 컬럼: Oracle 및 Firebird</h2>
<p>Oracle 및 Firebird는 문자보다는 바이트의 <code>VARCHAR</code> 열의 폭을 계산할 수 있습니다. ASCII 이외의 문자는 UTF-8의 두 바이트이며, 같은 열은 그들 중 몇 가지를 보유합니다.</p>
<table>
<thead>
<tr>
<th>데이터베이스</th>
<th>카운트 바이트</th>
<th>카운트 문자</th>
</tr>
</thead>
<tbody><tr>
<td>Oracle</td>
<td><code>NLS_LENGTH_SEMANTICS</code>은 <code>BYTE</code>, 기본값입니다.</td>
<td><code>CHAR</code> semantics에서 열을 생성했습니다.</td>
</tr>
<tr>
<td>Firebird</td>
<td>데이터베이스에는 기본 문자 집합이 없습니다 (<code>NONE</code>)</td>
<td>데이터베이스가 <code>DEFAULT CHARACTER SET UTF8</code>로 생성되었습니다.</td>
</tr>
</tbody></table>
<p>Quartz은 하나의 데이터베이스가 사용된다는 것을 말할 수 없습니다. 이 두 방언에서 항상 전체 문자에서 바이트로이 텍스트를 잘라냅니다.</p>
<table>
<thead>
<tr>
<th>(주)</th>
<th>Cut to (문자)</th>
<th>Oracle 폭 (bytes)</th>
<th>Firebird 폭 (bytes)</th>
</tr>
</thead>
<tbody><tr>
<td><code>PAUSE_REASON</code></td>
<td>250</td>
<td>1,000</td>
<td>1,000</td>
</tr>
<tr>
<td><code>PAUSED_BY</code></td>
<td>200</td>
<td>800</td>
<td>800</td>
</tr>
<tr>
<td><code>PROGRESS_MESSAGE</code></td>
<td>250</td>
<td>1,000</td>
<td>250</td>
</tr>
<tr>
<td><code>ERROR_MESSAGE</code> (execution history)</td>
<td>1,000</td>
<td>4,000</td>
<td>1,000</td>
</tr>
<tr>
<td><code>SUMMARY</code> (execution history)</td>
<td>1,000</td>
<td>4,000</td>
<td>1,000</td>
</tr>
<tr>
<td><code>LAST_SUMMARY</code>, <code>LAST_FAILURE_MESSAGE</code> (작업 상태)</td>
<td>1,000</td>
<td>4,000</td>
<td>1,000</td>
</tr>
</tbody></table>
<ul>
<li>길이가 4배로 단축되지 않는 문자: UTF-8은 UTF-16 코드 단위에 3 바이트입니다. Oracle의 모든 4 배입니다.</li>
<li>Firebird의 <code>PROGRESS_MESSAGE</code> 및 1,000-character 텍스트는 아닙니다. <code>é</code>의 메시지는 125 또는 500 문자, <code>日</code> 83 또는 333 중 하나이며 데이터베이스의 문자가 설정된 모든 문자입니다.</li>
<li>다른 텍스트가 잘라 있지 않습니다. 이름, 그룹, <code>DESCRIPTION</code> 및 <code>CALENDAR_NAME</code>는 적합하지 않을 때 거절됩니다. 바이트로 계산, <code>é</code>의 250 문자는 500이므로 <code>VARCHAR(250)</code> <code>DESCRIPTION</code>은 불새에 Oracle, <code>string right truncation</code>에 <code>ORA-12899</code>를 거부합니다.</li>
<li>폭은 4.x에 고정됩니다. 4.x 마이그레이션은 열을 추가합니다.</li>
</ul>
<h3 id="firebird">Firebird</h3>
<p>문자 집합과 데이터베이스를 만들고, 같은 것을 연결하십시오:</p>
<pre data-lang="sql"><code>CREATE DATABASE 'localhost:/data/quartz.fdb' USER 'SYSDBA' PASSWORD 'masterkey'
  DEFAULT CHARACTER SET UTF8;</code></pre>
<pre data-lang="text"><code>DataSource=localhost;Database=/data/quartz.fdb;User=SYSDBA;Password=masterkey;Charset=UTF8</code></pre>
<ul>
<li>데이터베이스의 문자 세트는 <code>CREATE DATABASE</code>에 의해 고정되므로 <code>tables_firebird.sql</code>는 설정할 수 없습니다.</li>
<li>그것의 열은 데이터베이스의 기본을 가지고. <code>NONE</code> 데이터베이스에, <code>VARCHAR(250)</code>는 250 바이트를 보유.</li>
<li><code>SELECT RDB$CHARACTER_SET_NAME FROM RDB$DATABASE</code> 답변 <code>UTF8</code> 또는 <code>NONE</code>.</li>
</ul>
<h3 id="oracle">Oracle</h3>
<ul>
<li><code>SELECT COLUMN_NAME, CHAR_USED FROM USER_TAB_COLUMNS WHERE TABLE_NAME = 'QRTZ_TRIGGERS'</code>는 <code>B</code>의 열을 통해 바이트를 계산합니다. <code>C</code>는 문자를 위해.</li>
<li>이름과 설명을 가지고 문자의 폭을 잡고 <code>ALTER SESSION SET NLS_LENGTH_SEMANTICS = CHAR</code> 후 <code>tables_oracle.sql</code>을 실행합니다. <code>VARCHAR2</code>는 <code>MAX_STRING_SIZE</code>가 <code>STANDARD</code> 인 동안 최대 4,000 바이트에 여전히 보유합니다.</li>
<li><code>AL32UTF8</code> 데이터베이스 문자 집합을 사용합니다. 단일 바이트는 문자를 인코딩 할 수 없습니다.</li>
</ul>
<h2 id="sql-server-read-committed-snapshot">SQL Server: <code>READ_COMMITTED_SNAPSHOT</code></h2>
<p>SQL Server의 잠금없는 실행 라운드를 켜면, 이는 도움이되는지 여부가 있기 때문에 2 개 이상의 라이브 4.7 노드의 클러스터에서만 실행됩니다. 그것 없이, 각 발포 둥근은 4.5에서 <code>TRIGGER_ACCESS</code>를, 걸립니다. 단일 노드는 4.5의 라운드를 유지한다. <a href="#/quartz-4.x/operations#lock-free-firing-rounds">↗ Lock-free 실행 라운드</a></p>
<table>
<thead>
<tr>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td>그것이 무엇인지</td>
<td>데이터베이스 옵션: 읽기 위해 읽기 위해 공유 잠금을 가지고 대신 행의 마지막 헌신 된 버전을 읽으십시오</td>
</tr>
<tr>
<td>왜 라운드가 필요합니까?</td>
<td>그 외에, 라운드의 읽기 대기, 그리고 deadlock 할 수, 다른 노드의 주장</td>
</tr>
<tr>
<td>기본값</td>
<td>SQL Server 및 Azure SQL 관리 인스턴스에서; Azure SQL 데이터베이스에서</td>
</tr>
<tr>
<td>Quartz이 그것을 읽을 때</td>
<td>스케줄러 시작에서 한번</td>
</tr>
</tbody></table>
<p>그것을 켜고, 다음 스케줄러를 다시 시작하십시오.</p>
<pre data-lang="sql"><code>ALTER DATABASE CURRENT SET READ_COMMITTED_SNAPSHOT ON WITH ROLLBACK IMMEDIATE;</code></pre>
<p>확인하기:</p>
<pre data-lang="sql"><code>SELECT is_read_committed_snapshot_on FROM sys.databases WHERE database_id = DB_ID();</code></pre>
<ul>
<li><code>ALTER</code>은 데이터베이스를 자체로 필요로 합니다. <code>WITH ROLLBACK IMMEDIATE</code>는 다시 롤하고 다른 세션을 분리합니다. 스케줄러를 중지하고 유지 보수 창에서 실행하십시오.</li>
<li>전체 데이터베이스에 대한 읽음, 뿐만 아니라 Quartz의 테이블. 아래 읽음은 더 이상 작가를 기다리고 없습니다. 그것은 각 행을 문의 시작으로 볼 수 있습니다. 데이터베이스에 다른 애플리케이션을 먼저 확인.</li>
<li>행 버전은 공간을 가져다. 그들은 <code>tempdb</code>에서 살고, 또는 데이터베이스 자체에서 가속 데이터베이스 복구.</li>
<li>스케줄러가 재시작할 때까지 설정이 변경되지 않습니다.</li>
</ul>
<p>그 외에, 모든 라운드는 <code>read_committed_snapshot_off</code> 이유와 잠겨 있으며, 이벤트 3056는 시작시 한 번 말한다, <code>ALTER DATABASE</code> 문명. 설정이 꺼져있을 수 없는 가게. Exactly-once는 어느 방법을 붙듭니다.</p>
<h2 id="the-qrtz-triggers-table">QRTZ_TRIGGERS 테이블</h2>
<p>모든 트리거 유형에 의해 공유된 데이터를 보유합니다. 유형별 데이터는 <code>QRTZ_CRON_TRIGGERS</code>, <code>QRTZ_SIMPLE_TRIGGERS</code>, <code>QRTZ_SIMPROP_TRIGGERS</code> 또는 <code>QRTZ_BLOB_TRIGGERS</code>, <code>TRIGGER_TYPE</code>가 말한다.</p>
<table>
<thead>
<tr>
<th>(주)</th>
<th>파악</th>
</tr>
</thead>
<tbody><tr>
<td><code>SCHED_NAME</code></td>
<td><code>Scheduler:InstanceName</code> 행은 속합니다. 모든 테이블에, 그래서 하나의 데이터베이스는 여러 스케줄러를 붙들 수 있습니다.</td>
</tr>
<tr>
<td><code>TRIGGER_NAME</code>, <code>TRIGGER_GROUP</code></td>
<td><code>TriggerKey</code>. <code>SCHED_NAME</code>로, 1 차적인 열쇠.</td>
</tr>
<tr>
<td><code>JOB_NAME</code>, <code>JOB_GROUP</code></td>
<td>이 트리거 실행의 <code>JobKey</code>.</td>
</tr>
<tr>
<td><code>DESCRIPTION</code></td>
<td><code>ITrigger.Description</code>.</td>
</tr>
<tr>
<td><code>NEXT_FIRE_TIME</code>, <code>PREV_FIRE_TIME</code></td>
<td>UTC ticks로 실행 시간; 아무도 없을 때 null.</td>
</tr>
<tr>
<td><code>PRIORITY</code></td>
<td><code>ITrigger.Priority</code>, 같은 순간에 인해 트리거 사이 관계가 끊어.</td>
</tr>
<tr>
<td><code>TRIGGER_STATE</code></td>
<td>저장 상태 — 아래를 참조하십시오.</td>
</tr>
<tr>
<td><code>TRIGGER_TYPE</code></td>
<td><code>CRON</code>, <code>SIMPLE</code>, <code>CAL_INT</code>, <code>DAILY_I</code>, <code>RECUR</code> 또는 <code>BLOB</code> : 테이블을 넣는 것은 나머지를 보유합니다.</td>
</tr>
<tr>
<td><code>START_TIME</code>, <code>END_TIME</code></td>
<td>일정이 강제로, UTC ticks로.</td>
</tr>
<tr>
<td><code>CALENDAR_NAME</code></td>
<td>일정에서 시간을 제외한 <code>QRTZ_CALENDARS</code> 항목은, 어떤 경우.</td>
</tr>
<tr>
<td><code>MISFIRE_INSTR</code></td>
<td>misfire 명령의 숫자 값.</td>
</tr>
<tr>
<td><code>MISFIRE_ORIG_FIRE_TIME</code></td>
<td>불 시간 불 핸들러가 트리거를 멀리 이동, 그래서 작업은 그것을 놓은 것을 볼 수 있습니다.</td>
</tr>
<tr>
<td><code>EXECUTION_GROUP</code></td>
<td>트리거의 실행 그룹. <a href="#/quartz-4.x/tutorial/execution-groups">↗ 실행 그룹</a></td>
</tr>
<tr>
<td><code>PREFERRED_NODE</code>, <code>PREFERRED_NODE_AUTO</code></td>
<td>노드 친화성: 노드가 트리거를 취득하고, 핀 자체를 주장하는지 여부. <a href="#/quartz-4.x/tutorial/node-affinity">↗ 노드 선호도</a></td>
</tr>
<tr>
<td><code>RETRY_POLICY</code>, <code>RETRY_ATTEMPT</code></td>
<td>저장 문자열 형태로 재try 정책, 그리고 현재의 파업의 많은 반향이 실행되는 방법. 아래 참조. <a href="#/quartz-4.x/how-tos/retrying-failed-jobs">↗ 실패한 작업 재시도</a></td>
</tr>
<tr>
<td><code>PAUSE_REASON</code>, <code>PAUSED_BY</code>, <code>PAUSED_AT</code></td>
<td>4.3 : 왜, 누구와 (UTC 진드기) 트리거가 일시적으로 일시적으로 일시 중지되었습니다. 일시적으로만 읽으십시오. 일시적으로 사용되는 그룹 테이블은 동일한 세를 수행합니다. <a href="#/quartz-4.x/how-tos/pausing-with-a-reason">↗ 사유를 기록하며 일시 중지하기</a></td>
</tr>
<tr>
<td><code>JOB_DATA</code></td>
<td>트리거의 자신의 <code>JobDataMap</code>, serialized.</td>
</tr>
</tbody></table>
<p><code>RETRY_POLICY</code>는 트리거에 <code>NULL</code>이며, 기본값은 없습니다. <code>RETRY_ATTEMPT</code>는 연속 4.x에 <code>0</code>이며, <code>NULL</code>은 한 번에 업그레이드를 썼습니다. 저장은 "무엇이 너무 멀리"라고 읽습니다.</p>
<h3 id="trigger-states">트리거 상태</h3>
<p><code>TRIGGER_STATE</code>은 저장 구급차, <a href="https://github.com/quartznet/quartznet/blob/main/src/Quartz/Extensibility/StoredTriggerState.cs">StoredTriggerState</a> <code>Quartz.Extensibility</code>에 - 애플리케이션을 참조하지 않습니다.</p>
<table>
<thead>
<tr>
<th><code>TRIGGER_STATE</code></th>
<th>의미</th>
</tr>
</thead>
<tbody><tr>
<td><code>WAITING</code></td>
<td>때 픽업 할 준비가되었습니다. 정규적인 휴식 상태.</td>
</tr>
<tr>
<td><code>ACQUIRED</code></td>
<td>노드는 트리거를 가지고 있으며 불에 대해.</td>
</tr>
<tr>
<td><code>EXECUTING</code></td>
<td>그 작업은 실행됩니다.</td>
</tr>
<tr>
<td><code>COMPLETE</code></td>
<td>그것은 다시 실행을 것이다.</td>
</tr>
<tr>
<td><code>BLOCKED</code></td>
<td>그 작업은 <code>[DisallowConcurrentExecution]</code>이고 그 중 또 다른 발포는 달리고 있습니다.</td>
</tr>
<tr>
<td><code>PAUSED</code></td>
<td>재시작까지 일시 중지.</td>
</tr>
<tr>
<td><code>PAUSED_BLOCKED</code></td>
<td>일시적으로, 같은 작업의 실행에 의해 차단.</td>
</tr>
<tr>
<td><code>ERROR</code></td>
<td>트리거는 불이 될 수 없습니다 : 작업 유형은 내장되지 않았거나 실행가 연속 <code>MaxConsecutiveFireFailures</code> 번 실패했습니다. <code>IScheduler.ResetTriggerFromErrorState</code>는 그것을 지웁니다.</td>
</tr>
<tr>
<td><code>DELETED</code></td>
<td>트리거가 제거되는 동안 일시적인 마커.</td>
</tr>
</tbody></table>
<p><a href="https://github.com/quartznet/quartznet/blob/main/src/Quartz/TriggerState.cs"><code>IScheduler.GetTriggerState</code></a> 반환 <code>TriggerState</code>: <code>Normal</code>, <code>Paused</code>, <code>Complete</code>, <code>Error</code>, <code>Blocked</code>, <code>Executing</code>, <code>None</code>는 트리거에 대한.</p>
<ul>
<li><code>WAITING</code>과 <code>ACQUIRED</code>는 <code>Normal</code>로, <code>PAUSED_BLOCKED</code>는 <code>Paused</code>로, <code>DELETED</code>는 <code>None</code>으로 읽습니다.</li>
<li>작업이 실행되는 트리거는 <code>Executing</code>로 읽을 수 있습니다. 행이 삭제 된 경우 오류 또는 일시 중지 된 경우 - 그들은보고됩니다.</li>
<li><code>TriggerStateResolver.Resolve</code>은 매핑, 코드를 위해 자신의.</li>
</ul>
<h3 id="indexes-and-the-acquisition-index-in-particular">Indexes 및 특정 인수 지수</h3>
<p><code>QRTZ_TRIGGERS</code>에 4 지수 배, 모든 방언에 동일 4 :</p>
<ul>
<li>3 개의 키 조회를 설명합니다. — <code>(SCHED_NAME, JOB_NAME, JOB_GROUP)</code>, <code>(SCHED_NAME, TRIGGER_GROUP, TRIGGER_NAME)</code> 및 <code>(SCHED_NAME, CALENDAR_NAME)</code>;.</li>
<li><code>IDX_QRTZ_T_NFT_ST</code>, 트리거 스윕 모두 읽기 : 취득, 및 그 전에 계산 된 도면으로 실행을 복구. 그것은 다이얼에 의해 다른 유일한 인덱스입니다:</li>
</ul>
<pre data-lang="sql"><code>-- SQL Server, PostgreSQL, MySQL, Oracle, SQLite
(SCHED_NAME, TRIGGER_STATE, NEXT_FIRE_TIME ASC, PRIORITY DESC, MISFIRE_INSTR)

-- Firebird
(SCHED_NAME, TRIGGER_STATE, NEXT_FIRE_TIME)</code></pre>
<p>4.0 <code>IDX_QRTZ_T_NFT_ST_MISFIRE</code> (<a href="https://github.com/quartznet/quartznet/issues/3656">#3656</a>), SQL Server, MySQL, Oracle 및 Firebird (<code>PostgreSQL</code> 및 SQLite가 없었습니다)에서 <code>(SCHED_NAME, MISFIRE_INSTR, NEXT_FIRE_TIME, TRIGGER_STATE)</code> 이상의 5 인덱스를 삭제합니다. <code>&lt;&gt; -1</code>과 B-tree가 과거를 추구 할 수 없다는 <code>MISFIRE_INSTR</code>로 옮겼습니다. 모든 4 엔진 (<a href="https://github.com/quartznet/quartznet/issues/3608">#3608</a>, <a href="https://github.com/quartznet/quartznet/issues/3656">#3656</a>)에 측정 된 최적화는 불문 중 하나를 위해 그것을 선택하지 않습니다. MySQL은 <code>MySQLDelegate</code>가 이름을 강제로 한 것으로 나타났습니다. 그 hint는 이제 인수 인덱스를 이름을 지었다. 3.x에서 업그레이드하면 <code>schema_30_to_40_indexes_&lt;dialect&gt;.sql</code>에서 분리된 파일이 3.x가 끄기 때문에 마지막 3.x 노드를 종료합니다.</p>
<p>인수 지수의 마지막 두 열은 계획이 아닌 predicate (<a href="https://github.com/quartznet/quartznet/issues/3510">#3510</a>)를 제공합니다. <code>SelectNextTriggerToAcquire</code> 주문 <code>NEXT_FIRE_TIME ASC, PRIORITY DESC</code> 및 모든 방언은 그 문에 행 제한을 넣어, 그래서 <code>ORDER BY</code>는 <code>RAMJobStore</code>가된다 묶인 세트의 가장 높은 선명 함대를 선택합니다. 일치하는 색인 방향으로 엔진은 독서 대신 첫 번째 항목이 소요되며 모든 후보를 분류합니다.</p>
<table>
<thead>
<tr>
<th>100,000 트리거, 5,000 때문에, 1개의 취득</th>
<th>SQL Server 2022</th>
<th>MySQL 8.0</th>
<th>PostgreSQL 15</th>
<th>Firebird 4</th>
</tr>
</thead>
<tbody><tr>
<td>p50, 3 열</td>
<td>21.6 ms</td>
<td>11.8 ms</td>
<td>0.89 ms</td>
<td>14.8 ms</td>
</tr>
<tr>
<td>p50, 배송 된 모양</td>
<td><strong>0.59 ms</strong></td>
<td><strong>0.69 ms</strong></td>
<td>0.74 ms</td>
<td>14.8 ms</td>
</tr>
<tr>
<td>읽음, 3 열</td>
<td>20,395</td>
<td>15,517</td>
<td>1,526</td>
<td>10,025</td>
</tr>
<tr>
<td>읽기, 배송 된 모양</td>
<td><strong>8</strong></td>
<td><strong>96</strong></td>
<td><strong>24</strong></td>
<td>10,025</td>
</tr>
<tr>
<td>인덱스 크기</td>
<td>+6.2 %</td>
<td>+13 %</td>
<td>+0.4 %</td>
<td>변경되지 않습니다.</td>
</tr>
</tbody></table>
<p><code>MISFIRE_INSTR</code>은 불백로그에 대한 다섯 번째 열입니다. 주문한 추구는 가장 오래된 대기 중공에서 시작되며 <code>NEXT_FIRE_TIME</code>의 문은 <code>OR</code> 내부에 <code>MISFIRE_INSTR</code>이므로 추구를 좁힐 수 없습니다. 열이 없다면, 모든 backllog는 찾기를 걷습니다. 그 행은 인덱스 안쪽에 건너 뛰고 있다: 5,000로 백로그에 대하여, 20,401 논리는 SQL 서버에서 <strong>84</strong>, 그리고 15,071 완충기는 <code>MySQL</code>에 <strong>117</strong>가 읽는다.</p>
<p>3 개의 열 색인보다 느리게되는 경우 : 창 아래에 수천 개의 불이 트리거 및 1.5 ms에 대한 3 ms에 대한 손이 발생하는 비용 만. 30ms에 대하여 3ms이고, backlogs 하수구.</p>
<p>인덱스 정의를 디퓨트하기 전에:</p>
<ul>
<li><strong>Firebird는 3 개의 열 색인을 유지합니다.</strong> 그것의 색인은 전체로 간결하거나, <code>CREATE INDEX</code>는 <code>ASC</code>를 거절하고, negated 우선권에 의하여 계산된 란은 (열에 의하여 COMPUTED를 색인하기 위하여) 색인될 수 없습니다. 여전히 그 후보를 정렬 - 10,025 위의 읽습니다. <code>NEXT_FIRE_TIME</code> 혼자서 3.2 × 더 빠르고 345 × 더 저렴하지만, 묶인 세트 실행의 트리거의 변경 사항이 처음; 이 비용으로, 삽을 패치하는 것보다 숫자와 문제가 열립니다.</li>
<li><code>MySQL</code> 전에 8.0.1 과 <code>MariaDB</code> 전에 10.8 인덱스에서 <code>DESC</code> 을 곱하고 무시합니다. 무해한; 그것은 아무것도 살.</li>
<li><strong>Oracle</strong>은 기능 기반 인덱스로 단축키 열을 켭니다. <code>USER_IND_COLUMNS</code>은 <code>DESC</code>의 위치를 가진 숨겨진 <code>SYS_NC000nn$</code> 열을 보여줍니다. 기대합니다.</li>
</ul>
<p><code>PREFERRED_NODE</code>은 인덱스가 없으며 <code>PostgreSQL</code> 15, SQL Server 2022 및 <code>MySQL</code> 8.0에서 100,000 트리거 (<a href="https://github.com/quartznet/quartznet/issues/3426">#3426</a>)에 대해 측정합니다. <a href="https://github.com/quartznet/quartznet/blob/main/src/Quartz.Benchmark/AcquisitionIndexBenchmark.cs">AcquisitionIndexBenchmark</a>는 수요에 대한 계획을 인쇄합니다.</p>
<ul>
<li><strong>취득은 아무것도 없습니다.</strong> 노드 친화 필터는 (이러한, 여기에 핀, 또는에서 검사를 중지하는 노드에 핀), B-tree가 <code>OR</code>을 봉사하지 않는 노드에 고정됩니다; 계획은 모든 3 엔진에 비 교환되지 않습니다. 인수 인덱스에 추가하면 SQL Server 및 <code>MySQL</code>에서 <code>MISFIRE_INSTR</code> 이상 구매하지 않고 <code>PostgreSQL</code>의 백 로그 케이스를 더 악화시킵니다. 660은 408에 대한 버퍼를 공유합니다.</li>
<li>그것은 실패 재 핀만 돕는다, 죽은 노드 당 하나의 <code>UPDATE</code> <code>ClusterRecover</code> 문제: 전체 스캔에서 (<code>PostgreSQL</code> 8.4 ms, SQL 서버 4,319 논리 읽기, <code>MySQL</code> 약 88 ms) 두 또는 세 페이지의 추구. 노드 실패 당 한 번 실행, 이는 가장 바쁜 테이블에 영구 쓰기 비용을 정당화하지 않습니다.</li>
<li>어쨌든 추가하면 <code>(SCHED_NAME, PREFERRED_NODE, PREFERRED_NODE_AUTO)</code>을 사용하며, 다초의 회복을 충분히 겪는 클러스터에 대해 사용하세요. 첫 번째 측정 : 수천 트리거의 밑에 모든 계획은 인덱스가 무엇인지에 대한 손이 읽습니다.</li>
</ul>
`,
  en: `<p>An ADO.NET job store (usually <code>LocalTransactionJobStore</code>) needs a set of tables.</p>
<ul>
<li><strong>Creating</strong> them can be automatic: <code>ProvisionSchema()</code> makes the store run the DDL for its database at
startup and create whatever is missing — see <a href="#/quartz-4.x/tutorial/job-stores#creating-the-schema">Creating the schema</a>.
It is opt-in, because creating tables needs a permission production databases often do not grant.</li>
<li><strong>Migrating</strong> an existing schema is a manual step, unless <a href="#/quartz-4.x/packages/weasel">Weasel</a> or
<a href="#/quartz-4.x/packages/entity-framework-core">EF Core migrations</a> manage it: an application on Marten or Wolverine
can hand the tables to the <code>db-apply</code> it already runs, and one on EF Core to <code>dotnet ef migrations</code>.</li>
</ul>
<table>
<thead>
<tr>
<th>Table</th>
<th>Holds</th>
</tr>
</thead>
<tbody><tr>
<td>qrtz_calendars</td>
<td>non-standard calendars</td>
</tr>
<tr>
<td>qrtz_job_details</td>
<td><code>IJobDetail</code> data</td>
</tr>
<tr>
<td>qrtz_locks</td>
<td>the locks Quartz takes</td>
</tr>
<tr>
<td>qrtz_scheduler_state</td>
<td><code>IScheduler</code> data</td>
</tr>
<tr>
<td>qrtz_triggers</td>
<td><code>ITrigger</code> data</td>
</tr>
<tr>
<td>qrtz_cron_triggers</td>
<td>the cron expression of a cron trigger</td>
</tr>
<tr>
<td>qrtz_fired_triggers</td>
<td>triggers that are currently running</td>
</tr>
<tr>
<td>qrtz_blob_triggers</td>
<td>triggers stored as binary blob data</td>
</tr>
<tr>
<td>qrtz_simple_triggers</td>
<td>simple repeat triggers</td>
</tr>
<tr>
<td>qrtz_simprop_triggers</td>
<td>custom triggers; <code>ICalendarIntervalTrigger</code>, <code>IDailyTimeIntervalTrigger</code> and <code>IRecurrenceTrigger</code> use it</td>
</tr>
<tr>
<td>qrtz_paused_trigger_grps</td>
<td><code>IScheduler.PauseTriggerGroups</code> data</td>
</tr>
<tr>
<td>qrtz_paused_job_grps</td>
<td><code>IScheduler.PauseJobGroups</code> data — one row per paused job group, so an empty group is still reported as paused</td>
</tr>
</tbody></table>
<p>The scripts for each database are in
<a href="https://github.com/quartznet/quartznet/tree/main/database/tables"><code>database/tables</code></a>.</p>
<p>The ADO.NET driver is a package the application references: see the
<a href="#/quartz-4.x/tutorial/job-stores#configuring-a-persistent-store">method-to-package table</a> and
<a href="#/quartz-4.x/tutorial/job-stores#a-missing-driver-package">A missing driver package</a>.</p>
<p>Upgrading an existing database? See <a href="#/database/schema-changes">Database Schema Changes</a>.
Upgrading from 3.x to 4.x is <strong>mandatory</strong>, because 4.x no longer probes for the optional 3.x columns.</p>
<h2 id="creating-it-and-why-migrating-it-is-different">Creating it, and why migrating it is different</h2>
<p>A store can create a missing schema but never upgrades an existing one; the Quartz.Weasel packages and
Quartz.EntityFrameworkCore can. Quartz's tables carry no version
marker, so a guarded <code>CREATE TABLE</code> skips a table that exists without checking which columns it should
have by now, and adding a marker would itself be a migration. A deployment pipeline runs
<a href="https://github.com/quartznet/quartznet/tree/main/database/migrations"><code>database/migrations/</code></a>, whose
folder names are the version numbers.</p>
<p>For comparison: <a href="https://docs.hangfire.io/en/latest/configuration/using-sql-server.html">Hangfire</a>
records its schema version and migrates at startup by default, holding its heaviest 1.8 migrations
behind an <a href="https://docs.hangfire.io/en/latest/upgrade-guides/upgrading-to-hangfire-1.8.html">opt-in switch</a>;
<a href="https://tickerq.net/docs/entity-framework/migrations">TickerQ</a> leaves both steps to the application's
EF Core migrations.</p>
<h2 id="columns-4-x-requires">Columns 4.x requires</h2>
<p>These four columns are optional on 3.x, which probes for them at startup and disables the matching
feature when one is missing. <strong>4.x has no probes and requires all four.</strong></p>
<table>
<thead>
<tr>
<th>Column</th>
<th>Table(s)</th>
<th>Added as optional in</th>
</tr>
</thead>
<tbody><tr>
<td><code>MISFIRE_ORIG_FIRE_TIME</code></td>
<td><code>QRTZ_TRIGGERS</code></td>
<td>3.17</td>
</tr>
<tr>
<td><code>EXECUTION_GROUP</code></td>
<td><code>QRTZ_TRIGGERS</code>, <code>QRTZ_FIRED_TRIGGERS</code></td>
<td>3.18</td>
</tr>
<tr>
<td><code>PREFERRED_NODE</code></td>
<td><code>QRTZ_TRIGGERS</code></td>
<td>3.19</td>
</tr>
<tr>
<td><code>PREFERRED_NODE_AUTO</code></td>
<td><code>QRTZ_TRIGGERS</code></td>
<td>3.19</td>
</tr>
</tbody></table>
<p>4.x also needs what 3.x never had: the <strong>columns</strong> <code>RETRY_POLICY</code> and <code>RETRY_ATTEMPT</code> on
<code>QRTZ_TRIGGERS</code>, and the <strong>table</strong> <code>QRTZ_PAUSED_JOB_GRPS</code>, which lets an empty job group be paused and
a job group listing report <code>paused</code> correctly.</p>
<p>Apply <a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.0"><code>database/migrations/4.0/</code></a>
to add whichever are missing, table included. Every statement is guarded, so it is safe on a database
that already has some of them. <a href="#/database/schema-changes#version-4-0">Database Schema Changes</a>
lists the whole 3.x → 4.x set.</p>
<h2 id="text-columns-that-count-bytes-oracle-and-firebird">Text columns that count bytes: Oracle and Firebird</h2>
<p>Oracle and Firebird can count a <code>VARCHAR</code> column's width in bytes rather than characters. A character
outside ASCII is two to four bytes of UTF-8, so such a column holds fewer of them.</p>
<table>
<thead>
<tr>
<th>Database</th>
<th>Counts bytes</th>
<th>Counts characters</th>
</tr>
</thead>
<tbody><tr>
<td>Oracle</td>
<td><code>NLS_LENGTH_SEMANTICS</code> is <code>BYTE</code>, the default</td>
<td>the column was created under <code>CHAR</code> semantics</td>
</tr>
<tr>
<td>Firebird</td>
<td>the database has no default character set (<code>NONE</code>)</td>
<td>the database was created with <code>DEFAULT CHARACTER SET UTF8</code></td>
</tr>
</tbody></table>
<p>Quartz cannot tell which one a database uses. On these two dialects it cuts these texts by bytes too,
always at a whole character:</p>
<table>
<thead>
<tr>
<th>Column</th>
<th>Cut to (characters)</th>
<th>Oracle width (bytes)</th>
<th>Firebird width (bytes)</th>
</tr>
</thead>
<tbody><tr>
<td><code>PAUSE_REASON</code></td>
<td>250</td>
<td>1,000</td>
<td>1,000</td>
</tr>
<tr>
<td><code>PAUSED_BY</code></td>
<td>200</td>
<td>800</td>
<td>800</td>
</tr>
<tr>
<td><code>PROGRESS_MESSAGE</code></td>
<td>250</td>
<td>1,000</td>
<td>250</td>
</tr>
<tr>
<td><code>ERROR_MESSAGE</code> (execution history)</td>
<td>1,000</td>
<td>4,000</td>
<td>1,000</td>
</tr>
<tr>
<td><code>SUMMARY</code> (execution history)</td>
<td>1,000</td>
<td>4,000</td>
<td>1,000</td>
</tr>
<tr>
<td><code>LAST_SUMMARY</code>, <code>LAST_FAILURE_MESSAGE</code> (job status)</td>
<td>1,000</td>
<td>4,000</td>
<td>1,000</td>
</tr>
</tbody></table>
<ul>
<li>A width four times the length never shortens a text: UTF-8 is at most three bytes a UTF-16 code unit.
Oracle's are all four times.</li>
<li>Firebird's <code>PROGRESS_MESSAGE</code> and its 1,000-character texts are not. A message of <code>é</code> keeps 125 or 500
characters, one of <code>日</code> 83 or 333, whatever the database's character set.</li>
<li>No other text is cut. Names, groups, <code>DESCRIPTION</code> and <code>CALENDAR_NAME</code> are refused when they do not
fit. Counted in bytes, 250 characters of <code>é</code> are 500, so a <code>VARCHAR(250)</code> <code>DESCRIPTION</code> refuses them:
<code>ORA-12899</code> on Oracle, <code>string right truncation</code> on Firebird.</li>
<li>The widths are fixed for 4.x. A 4.x migration only adds columns.</li>
</ul>
<h3 id="firebird">Firebird</h3>
<p>Create the database with a character set, and connect with the same one:</p>
<pre data-lang="sql"><code>CREATE DATABASE 'localhost:/data/quartz.fdb' USER 'SYSDBA' PASSWORD 'masterkey'
  DEFAULT CHARACTER SET UTF8;</code></pre>
<pre data-lang="text"><code>DataSource=localhost;Database=/data/quartz.fdb;User=SYSDBA;Password=masterkey;Charset=UTF8</code></pre>
<ul>
<li>A database's character set is fixed by <code>CREATE DATABASE</code>, so <code>tables_firebird.sql</code> cannot set it.</li>
<li>Its columns take the database's default. On a <code>NONE</code> database, <code>VARCHAR(250)</code> holds 250 bytes.</li>
<li><code>SELECT RDB$CHARACTER_SET_NAME FROM RDB$DATABASE</code> answers <code>UTF8</code> or <code>NONE</code>.</li>
</ul>
<h3 id="oracle">Oracle</h3>
<ul>
<li><code>SELECT COLUMN_NAME, CHAR_USED FROM USER_TAB_COLUMNS WHERE TABLE_NAME = 'QRTZ_TRIGGERS'</code> answers <code>B</code>
for a column that counts bytes, <code>C</code> for characters.</li>
<li>To have names and descriptions hold their width in characters, run <code>tables_oracle.sql</code> after
<code>ALTER SESSION SET NLS_LENGTH_SEMANTICS = CHAR</code>. A <code>VARCHAR2</code> still holds at most 4,000 bytes while
<code>MAX_STRING_SIZE</code> is <code>STANDARD</code>.</li>
<li>Use an <code>AL32UTF8</code> database character set. A single-byte one replaces a character it cannot encode.</li>
</ul>
<h2 id="sql-server-read-committed-snapshot">SQL Server: <code>READ_COMMITTED_SNAPSHOT</code></h2>
<p>Turn it on for <a href="#/quartz-4.x/operations#lock-free-firing-rounds">lock-free firing rounds</a> on SQL Server, which
run only in a cluster of two or more live 4.7 nodes, because that is where they help. Without it, every
firing round takes <code>TRIGGER_ACCESS</code>, as in 4.5. A single node keeps 4.5's rounds either way.</p>
<table>
<thead>
<tr>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td>What it is</td>
<td>A database option: read committed reads a row's last committed version instead of taking a shared lock</td>
</tr>
<tr>
<td>Why rounds need it</td>
<td>Without it, a round's read waits on, and can deadlock with, another node's claim</td>
</tr>
<tr>
<td>Default</td>
<td>Off on SQL Server and Azure SQL Managed Instance; on in Azure SQL Database</td>
</tr>
<tr>
<td>When Quartz reads it</td>
<td>Once, at scheduler startup</td>
</tr>
</tbody></table>
<p>Turn it on, then restart the schedulers:</p>
<pre data-lang="sql"><code>ALTER DATABASE CURRENT SET READ_COMMITTED_SNAPSHOT ON WITH ROLLBACK IMMEDIATE;</code></pre>
<p>Check it:</p>
<pre data-lang="sql"><code>SELECT is_read_committed_snapshot_on FROM sys.databases WHERE database_id = DB_ID();</code></pre>
<ul>
<li><strong>The <code>ALTER</code> needs the database to itself.</strong> <code>WITH ROLLBACK IMMEDIATE</code> rolls back and disconnects every
other session. Stop the schedulers and run it in a maintenance window.</li>
<li><strong>It changes reads for the whole database</strong>, not only Quartz's tables. A read under read committed no
longer waits for a writer; it sees each row as of the start of its statement. Check the other
applications on the database first.</li>
<li><strong>Row versions take space.</strong> They live in <code>tempdb</code>, or in the database itself under accelerated
database recovery.</li>
<li><strong>A setting changed while a scheduler runs is not seen</strong> until that scheduler restarts.</li>
</ul>
<p>Without it, every round is locked with reason <code>read_committed_snapshot_off</code>, and event 3056 says so once
at startup, naming the <code>ALTER DATABASE</code> statement. A store that cannot read the setting counts it as off.
Exactly-once holds either way.</p>
<h2 id="the-qrtz-triggers-table">The QRTZ_TRIGGERS table</h2>
<p>Holds the data shared by all trigger types. Type-specific data is in <code>QRTZ_CRON_TRIGGERS</code>,
<code>QRTZ_SIMPLE_TRIGGERS</code>, <code>QRTZ_SIMPROP_TRIGGERS</code> or <code>QRTZ_BLOB_TRIGGERS</code>, as <code>TRIGGER_TYPE</code> says.</p>
<table>
<thead>
<tr>
<th>Column</th>
<th>Holds</th>
</tr>
</thead>
<tbody><tr>
<td><code>SCHED_NAME</code></td>
<td>The <code>Scheduler:InstanceName</code> the row belongs to. On every table, so one database can hold several schedulers.</td>
</tr>
<tr>
<td><code>TRIGGER_NAME</code>, <code>TRIGGER_GROUP</code></td>
<td>The <code>TriggerKey</code>. With <code>SCHED_NAME</code>, the primary key.</td>
</tr>
<tr>
<td><code>JOB_NAME</code>, <code>JOB_GROUP</code></td>
<td>The <code>JobKey</code> of the job this trigger fires.</td>
</tr>
<tr>
<td><code>DESCRIPTION</code></td>
<td><code>ITrigger.Description</code>.</td>
</tr>
<tr>
<td><code>NEXT_FIRE_TIME</code>, <code>PREV_FIRE_TIME</code></td>
<td>Fire times, as UTC ticks; null when there is none.</td>
</tr>
<tr>
<td><code>PRIORITY</code></td>
<td><code>ITrigger.Priority</code>, which breaks ties between triggers due at the same instant.</td>
</tr>
<tr>
<td><code>TRIGGER_STATE</code></td>
<td>The stored state — see below.</td>
</tr>
<tr>
<td><code>TRIGGER_TYPE</code></td>
<td><code>CRON</code>, <code>SIMPLE</code>, <code>CAL_INT</code>, <code>DAILY_I</code>, <code>RECUR</code> or <code>BLOB</code>: which sibling table holds the rest.</td>
</tr>
<tr>
<td><code>START_TIME</code>, <code>END_TIME</code></td>
<td>When the schedule is in force, as UTC ticks.</td>
</tr>
<tr>
<td><code>CALENDAR_NAME</code></td>
<td>The <code>QRTZ_CALENDARS</code> entry that excludes times from the schedule, if any.</td>
</tr>
<tr>
<td><code>MISFIRE_INSTR</code></td>
<td>The misfire instruction's numeric value.</td>
</tr>
<tr>
<td><code>MISFIRE_ORIG_FIRE_TIME</code></td>
<td>The fire time a misfire handler moved the trigger away from, so a job can see what it missed.</td>
</tr>
<tr>
<td><code>EXECUTION_GROUP</code></td>
<td>The trigger's <a href="#/quartz-4.x/tutorial/execution-groups">execution group</a>.</td>
</tr>
<tr>
<td><code>PREFERRED_NODE</code>, <code>PREFERRED_NODE_AUTO</code></td>
<td><a href="#/quartz-4.x/tutorial/node-affinity">Node affinity</a>: which node should acquire the trigger, and whether it claimed the pin itself.</td>
</tr>
<tr>
<td><code>RETRY_POLICY</code>, <code>RETRY_ATTEMPT</code></td>
<td>The <a href="#/quartz-4.x/how-tos/retrying-failed-jobs">retry policy</a> in stored string form, and how many retries of the current occurrence have run. See below.</td>
</tr>
<tr>
<td><code>PAUSE_REASON</code>, <code>PAUSED_BY</code>, <code>PAUSED_AT</code></td>
<td>From 4.3: why, by whom and when (UTC ticks) the trigger was <a href="#/quartz-4.x/how-tos/pausing-with-a-reason">paused</a>. Read only while it is paused. The paused-group tables carry the same three.</td>
</tr>
<tr>
<td><code>JOB_DATA</code></td>
<td>The trigger's own <code>JobDataMap</code>, serialized.</td>
</tr>
</tbody></table>
<p><code>RETRY_POLICY</code> is <code>NULL</code> on a trigger that does not retry, the default. <code>RETRY_ATTEMPT</code> is <code>0</code> on a row
4.x wrote and <code>NULL</code> on one an upgrade brought across; the store reads both as "no retries so far".</p>
<h3 id="trigger-states">Trigger states</h3>
<p><code>TRIGGER_STATE</code> holds the stored vocabulary,
<a href="https://github.com/quartznet/quartznet/blob/main/src/Quartz/Extensibility/StoredTriggerState.cs"><code>StoredTriggerState</code></a>
in <code>Quartz.Extensibility</code> — not the enum an application sees.</p>
<table>
<thead>
<tr>
<th><code>TRIGGER_STATE</code></th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>WAITING</code></td>
<td>Ready to be picked up when due. The ordinary resting state.</td>
</tr>
<tr>
<td><code>ACQUIRED</code></td>
<td>A node has taken the trigger and is about to fire it.</td>
</tr>
<tr>
<td><code>EXECUTING</code></td>
<td>Its job is running.</td>
</tr>
<tr>
<td><code>COMPLETE</code></td>
<td>It will not fire again.</td>
</tr>
<tr>
<td><code>BLOCKED</code></td>
<td>Its job is <code>[DisallowConcurrentExecution]</code> and another firing of it is running.</td>
</tr>
<tr>
<td><code>PAUSED</code></td>
<td>Paused until resumed.</td>
</tr>
<tr>
<td><code>PAUSED_BLOCKED</code></td>
<td>Paused, and blocked by a running firing of the same job.</td>
</tr>
<tr>
<td><code>ERROR</code></td>
<td>The trigger could not fire: its job type could not be built, or its fire failed <code>MaxConsecutiveFireFailures</code> times in a row. <code>IScheduler.ResetTriggerFromErrorState</code> clears it.</td>
</tr>
<tr>
<td><code>DELETED</code></td>
<td>A transient marker while a trigger is being removed.</td>
</tr>
</tbody></table>
<p><code>IScheduler.GetTriggerState</code> returns
<a href="https://github.com/quartznet/quartznet/blob/main/src/Quartz/TriggerState.cs"><code>TriggerState</code></a>: <code>Normal</code>,
<code>Paused</code>, <code>Complete</code>, <code>Error</code>, <code>Blocked</code>, <code>Executing</code>, and <code>None</code> for a trigger that does not exist.</p>
<ul>
<li><code>WAITING</code> and <code>ACQUIRED</code> read as <code>Normal</code>; <code>PAUSED_BLOCKED</code> as <code>Paused</code>; <code>DELETED</code> as <code>None</code>.</li>
<li>A trigger whose job is running reads as <code>Executing</code>, unless the row says deleted, error or paused —
those are reported as they are.</li>
<li><code>TriggerStateResolver.Resolve</code> is that mapping, for code of your own.</li>
</ul>
<h3 id="indexes-and-the-acquisition-index-in-particular">Indexes, and the acquisition index in particular</h3>
<p>Four indexes ship on <code>QRTZ_TRIGGERS</code>, the same four on every dialect:</p>
<ul>
<li>three key lookups — <code>(SCHED_NAME, JOB_NAME, JOB_GROUP)</code>, <code>(SCHED_NAME, TRIGGER_GROUP, TRIGGER_NAME)</code>
and <code>(SCHED_NAME, CALENDAR_NAME)</code>;</li>
<li><code>IDX_QRTZ_T_NFT_ST</code>, which <strong>both</strong> trigger sweeps read: acquisition, and misfire recovery with the
counting peek before it. It is the only index whose shape differs by dialect:</li>
</ul>
<pre data-lang="sql"><code>-- SQL Server, PostgreSQL, MySQL, Oracle, SQLite
(SCHED_NAME, TRIGGER_STATE, NEXT_FIRE_TIME ASC, PRIORITY DESC, MISFIRE_INSTR)

-- Firebird
(SCHED_NAME, TRIGGER_STATE, NEXT_FIRE_TIME)</code></pre>
<p><strong>4.0 drops <code>IDX_QRTZ_T_NFT_ST_MISFIRE</code></strong> (<a href="https://github.com/quartznet/quartznet/issues/3656">#3656</a>),
a fifth index over <code>(SCHED_NAME, MISFIRE_INSTR, NEXT_FIRE_TIME, TRIGGER_STATE)</code> on SQL Server, MySQL,
Oracle and Firebird (PostgreSQL and SQLite never had it). It led with <code>MISFIRE_INSTR</code>, which both misfire
statements compare with <code>&lt;&gt; -1</code> and no B-tree can seek past. Measured on all four engines
(<a href="https://github.com/quartznet/quartznet/issues/3608">#3608</a>,
<a href="https://github.com/quartznet/quartznet/issues/3656">#3656</a>), no optimizer picks it for either misfire
statement; MySQL only appeared to because <code>MySQLDelegate</code> forced it by name, and that hint now names the
acquisition index. An upgrade from 3.x drops it in <code>schema_30_to_40_indexes_&lt;dialect&gt;.sql</code>, a separate
file because 3.x <em>does</em> sweep from it, so it waits for the last 3.x node to shut down.</p>
<p>The last two columns of the acquisition index serve the plan, not a predicate
(<a href="https://github.com/quartznet/quartznet/issues/3510">#3510</a>). <code>SelectNextTriggerToAcquire</code> orders by
<code>NEXT_FIRE_TIME ASC, PRIORITY DESC</code> and every dialect puts its row limit into that statement, so the
<code>ORDER BY</code> picks the highest-priority trigger of a tied set, as <code>RAMJobStore</code> does. With matching index
directions the engine takes the first entry instead of reading and sorting every candidate:</p>
<table>
<thead>
<tr>
<th>100,000 triggers, 5,000 due, one acquisition</th>
<th>SQL Server 2022</th>
<th>MySQL 8.0</th>
<th>PostgreSQL 15</th>
<th>Firebird 4</th>
</tr>
</thead>
<tbody><tr>
<td>p50, three columns</td>
<td>21.6 ms</td>
<td>11.8 ms</td>
<td>0.89 ms</td>
<td>14.8 ms</td>
</tr>
<tr>
<td>p50, shipped shape</td>
<td><strong>0.59 ms</strong></td>
<td><strong>0.69 ms</strong></td>
<td>0.74 ms</td>
<td>14.8 ms</td>
</tr>
<tr>
<td>reads, three columns</td>
<td>20,395</td>
<td>15,517</td>
<td>1,526</td>
<td>10,025</td>
</tr>
<tr>
<td>reads, shipped shape</td>
<td><strong>8</strong></td>
<td><strong>96</strong></td>
<td><strong>24</strong></td>
<td>10,025</td>
</tr>
<tr>
<td>index size</td>
<td>+6.2 %</td>
<td>+13 %</td>
<td>+0.4 %</td>
<td>unchanged</td>
</tr>
</tbody></table>
<p><code>MISFIRE_INSTR</code> is the fifth column for misfire backlogs. The ordered seek starts at the oldest waiting
trigger, and the statement's lower bound on <code>NEXT_FIRE_TIME</code> is inside an <code>OR</code> with <code>MISFIRE_INSTR</code>, so
it cannot narrow the seek. Without the column, every backlogged row the seek walks costs a table lookup.
With it, those rows are skipped inside the index: against a 5,000-row backlog, 20,401 logical reads
become <strong>84</strong> on SQL Server, and 15,071 buffer reads become <strong>117</strong> on MySQL.</p>
<p>The one case where it is slower than the three-column index: several thousand misfired triggers below
the window and only a handful due costs about 3 ms against 1.5 ms. With several thousand <em>due</em> it is
3 ms against 30 ms, and backlogs drain.</p>
<p>Before you diff an index definition:</p>
<ul>
<li><strong>Firebird keeps the three-column index.</strong> Its indexes are ascending or descending as a whole, so
<code>CREATE INDEX</code> rejects <code>ASC</code>, and a computed column with the negated priority cannot be indexed either
(<em>attempt to index COMPUTED BY column</em>). Acquisition there still sorts its candidates — the 10,025
reads above. Ordering by <code>NEXT_FIRE_TIME</code> alone measures 3.2× faster and 345× cheaper there, but
changes which trigger of a tied set fires first; if this costs you, open an issue with numbers rather
than patching your schema.</li>
<li><strong>MySQL before 8.0.1 and MariaDB before 10.8</strong> parse <code>DESC</code> in an index and ignore it. Harmless; it
buys nothing.</li>
<li><strong>Oracle</strong> turns a descending key column into a function-based index, so <code>USER_IND_COLUMNS</code> shows a
hidden <code>SYS_NC000nn$</code> column with <code>DESC</code> at that position. Expected.</li>
</ul>
<p><strong><code>PREFERRED_NODE</code> is in no index</strong>, measured on PostgreSQL 15, SQL Server 2022 and MySQL 8.0 against
100,000 triggers (<a href="https://github.com/quartznet/quartznet/issues/3426">#3426</a>);
<a href="https://github.com/quartznet/quartznet/blob/main/src/Quartz.Benchmark/AcquisitionIndexBenchmark.cs"><code>AcquisitionIndexBenchmark</code></a>
prints the plans on demand.</p>
<ul>
<li><strong>It does nothing for acquisition.</strong> The node-affinity filter is a disjunction (unpinned, pinned here,
or pinned to a node that stopped checking in), and no B-tree serves an <code>OR</code>; the plan is unchanged on
all three engines. Adding it to the acquisition index buys nothing over <code>MISFIRE_INSTR</code> on SQL Server
and MySQL, and makes PostgreSQL's backlog case worse — 660 shared buffers against 408.</li>
<li><strong>It helps only the failover re-pin</strong>, the one <code>UPDATE</code> <code>ClusterRecover</code> issues per dead node: from a
full scan (PostgreSQL 8.4 ms, SQL Server 4,319 logical reads, MySQL around 88 ms) to a seek of two or
three pages. That runs once per node failure, which does not justify a permanent write cost on the
busiest table.</li>
<li><strong>If you add one anyway</strong>, use <code>(SCHED_NAME, PREFERRED_NODE, PREFERRED_NODE_AUTO)</code>, for a cluster that
fails over often enough for a multi-second recovery to hurt. Measure first: below a few thousand
triggers every plan reads a handful of pages whatever the indexes are.</li>
</ul>
`
})
