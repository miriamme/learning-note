// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/troubleshooting", {
  ko: `<p>symptom에 의해 일반적인 <code>Quartz.NET</code> 문제, 진단하고 각을 고치는 방법.</p>
<h2 id="scheduler-stops-executing-jobs">Scheduler Stops Executing Jobs</h2>
<p>증상 : 근무 시간은 시간 또는 일 후에 종료됩니다. 로그에 오류가 없습니다. 스케줄러는 실행되지 않지만 트리거가 없습니다.</p>
<p><strong>일반적인 원인:</strong></p>
<ol>
<li>스레드 풀 배기. 긴 실행 작업은 모든 노동자를 차지; 다른 작업 대기와 결국 불.<ul>
<li>스레드 풀 사이즈 (기본 10)를 체크하십시오: 4.x, <code>quartz.threadPool.threadCount</code>에서 두 버전의 평면 키로 <code>ThreadPool:MaxConcurrency</code>. 한 번에 많은 작업을 실행하면 올려주세요.</li>
<li>작업이 무한하게 쓰지 않는 것을 확인합니다. 취소 토큰 및 타임 아웃을 사용하십시오.</li>
<li><code>[DisallowConcurrentExecution]</code>을 고려하면 1 개의 느린 작업이 각 스레드를 취할 수 없습니다.</li>
</ul>
</li>
<li>데이터베이스 연결. 트리거 취득 동안 일시적인 데이터베이스 오류는 스케줄러를 새 트리거를 선택할 수 없습니다.<ul>
<li>연결 문자열과 연결 풀 구성을 확인합니다.</li>
<li>연결 풀을 적어도 스레드 수 + 3 (최고의 연습 참조). <a href="#/best-practices#the-connection-pool-is-the-thread-pool-plus-three">↗ 연결 풀은 스레드 풀 플러스 3입니다</a></li>
<li>연결 시간 제한 또는 deadlocks에 대한 데이터베이스 서버 로그를 확인합니다.</li>
</ul>
</li>
<li>리스너에 대한 예외. <code>IJobListener</code>, <code>ITriggerListener</code> 또는 <code>ISchedulerListener</code>의 예외는 스케줄링 사이클을 방해 할 수 있습니다.<ul>
<li>시험에 있는 테이크아웃 코드 랩 (<a href="#/best-practices#listeners-run-in-the-middle-of-everything">Best Practices</a> 참조).</li>
</ul>
</li>
</ol>
<p><strong>Diagnosis:</strong></p>
<ol>
<li>Quartz 네임스페이스에 대한 디버그 로깅을 활성화하여 트리거 획득을 볼 수 있습니다.</li>
<li>완료하지 않는 작업에 대한 <code>QRTZ_FIRED_TRIGGERS</code>을 확인합니다.</li>
<li>예기치 않은 상태에 트리거를 찔려 <code>QRTZ_TRIGGERS</code>을 확인하십시오 (다음 섹션을 참조).</li>
<li>스케줄러가 여전히 실행되는 것을 확인하십시오: <code>scheduler.Status</code>는 4.x에 있는 <code>SchedulerStatus.Running</code>입니다; 3.x에, <code>scheduler.IsStarted</code>는 <code>true</code>이고 <code>scheduler.InStandbyMode</code>는 <code>false</code>입니다.</li>
</ol>
<h2 id="triggers-stuck-in-acquired-state">ACQUIRED State의 Triggers Stuck</h2>
<p>증상 : 트리거는 데이터베이스에서 <code>TRIGGER_STATE = 'ACQUIRED'</code>을 표시하지만 불이 없습니다. 새로운 트리거는 픽업되지 않습니다.</p>
<p><strong>Causes:</strong></p>
<ul>
<li>트리거를 인수하거나 충돌한 연결성을 얻은 스케줄러 인스턴스.</li>
<li>불완전한 주기 동안 일시적인 데이터베이스 오류: 예약은 기록되었지만, 불이거나 해제된 진술은 실행되지 않았습니다.</li>
</ul>
<p><strong>Diagnosis:</strong></p>
<pre data-lang="sql"><code>-- Find stuck triggers
SELECT TRIGGER_NAME, TRIGGER_GROUP, TRIGGER_STATE, NEXT_FIRE_TIME
FROM QRTZ_TRIGGERS
WHERE TRIGGER_STATE = 'ACQUIRED';

-- Find fired triggers that never completed
SELECT * FROM QRTZ_FIRED_TRIGGERS
WHERE STATE = 'ACQUIRED';</code></pre>
<p><strong>해결: 저장소은 이미 이것을 합니다.</strong> 두 버전에서 클러스터링 또는 하지, <code>RecoverStaleAcquiredTriggers</code>는 영구 저장소의 불 루프에서 실행, 모든 <code>MisfireHandlerFrequency</code> (기본 불 임계값, 1 분).</p>
<ul>
<li>이 노드의 각각에 대한 자신의 방화관절은 여전히 <code>ACQUIRED</code>의 stale 임계값을 과거에, <code>WAITING</code> (<code>ACQUIRED</code> 또는 <code>BLOCKED</code>에서, <code>[DisallowConcurrentExecution]</code> 작업의 트리거가 이동 될 수 있기 때문에) 그리고 행을 삭제합니다.</li>
<li>stale 임계 값은 2 분의 바닥과 함께 두 번 임화 임계값입니다. 바닥은 대부분의 <code>IdleWaitTime</code> (30 초 기본)에 걸리는 정상적인 취득을 명확하게 유지하고 불에 시간을. 별도의 설정이 없습니다. <code>MisfireThreshold</code>를 넓히는 것은 없습니다.</li>
</ul>
<p>그래서 갇힌 행은 자신의 것에 사라, 분 또는 두 후 그들은 이동을 중지. 청소는 접촉하지 않습니다 :</p>
<ul>
<li><strong>다른 인스턴스 ID와 행.</strong> 노드가 실패한 클러스터 복구에 의해 정리되는 노드에 의해 왼쪽 행은, 클러스터를 실행하는 것을 볼 수 있습니다 (4.x). 이 노드의 행을 위해, 결정된 동료에 의해 swept, Nodes 사이 시계 Skew를 참조하십시오. <a href="#/quartz-4.x/operations#when-a-peer-takes-over">↗ 동료가 넘을 때</a> <a href="#/troubleshooting#clock-skew-between-nodes">↗ Nodes 사이 클럭 스쿠</a></li>
<li><code>EXECUTING</code> 상태의 행. 노드가 실행되는 일을 설명하고 노드는 그 권한을 가지고 있습니다.</li>
</ul>
<p>한 번의 청소를 기대합니다. 변경 사항이 없다면 예를 들어 id가 행을 소유합니다. 4.x에서 <code>IScheduler.QueryFireInstances(new FireInstanceQuery { State = null })</code>은 SQL없이 목록으로 만들어졌으며 <code>QueryClusterNodes()</code>는 그 인스턴스가 여전히 존재한다고 말합니다.</p>
<p><strong>해결, fallback로 :</strong></p>
<ol>
<li><strong>스케줄러를 재시작합니다.</strong> 비 클러스터는 모든 <code>ACQUIRED</code> 및 <code>BLOCKED</code> 트리거를 무료로 제공하며 시작시 모든 방화관절 행을 삭제합니다. 클러스터링된 것은 첫 번째 체크인에 자신의 행과 동일합니다.</li>
<li>수동 복구. 재시작이 불가능하면, 갇힌 트리거를 <code>WAITING</code>로 다시 넣어:</li>
</ol>
<pre data-lang="sql"><code>UPDATE QRTZ_TRIGGERS
SET TRIGGER_STATE = 'WAITING'
WHERE TRIGGER_STATE = 'ACQUIRED'
  AND NEXT_FIRE_TIME &lt; :currentTimeInMillis;</code></pre>
<blockquote class="warn">
<p><strong>WARNING</strong>은 지난 리조트로서만 데이터베이스를 업데이트하고, 실행 클러스터에 대해 절대하지 않습니다. 편집한 행은 노드가 불에 대해 하나이며, 쌍의 화가열은 뒤에 남아 있습니다. 청소 또는 재시작을 미리.</p>
</blockquote>
<p><strong>Prevention:</strong></p>
<ul>
<li>데이터베이스 연결 풀 adequately 크기.</li>
<li>여러 스케줄러 인스턴스를 실행하면 클러스터링을 실행합니다. 클러스터링은 노드를 자동으로 복구합니다.</li>
<li>실패를 위해 창을 좁히기 위해 작업하십시오.</li>
</ul>
<h2 id="a-lock-held-by-a-connection-that-is-gone">Gone이 연결에 의해 잠금을 해제합니다</h2>
<p>증상: 클러스터의 모든 노드는 같은 순간에 실행 중지, 로그는 침묵: 예외 없음, 무해 없음, <code>SchedulerError</code>, 심지어 재부. 프로세스는 건강하고 스케줄러가 실행되는 것을 보여줍니다. 데이터베이스에서 세션은 <code>QRTZ_LOCKS</code>에 대기하고 세션은 더 이상 존재하지 않는 클라이언트에 속합니다.</p>
<p>Diagnosis : 누구를 막는 데이터베이스를 묻습니다. 그 후 블록 체인의 클라이언트가 여전히 존재한다는 것입니다.</p>
<pre data-lang="sql"><code>-- Oracle
SELECT sid, serial#, status, last_call_et, blocking_session, event
FROM v$session
WHERE blocking_session IS NOT NULL
   OR sid IN (SELECT blocking_session FROM v$session WHERE blocking_session IS NOT NULL);

-- PostgreSQL: the blocker is the one sitting in 'idle in transaction'
SELECT pid, state, wait_event_type, wait_event, state_change, pg_blocking_pids(pid) AS blocked_by
FROM pg_stat_activity
WHERE backend_type = 'client backend';

-- SQL Server
SELECT session_id, blocking_session_id, wait_type, wait_time, command
FROM sys.dm_exec_requests
WHERE blocking_session_id &lt;&gt; 0;

-- MySQL
SELECT * FROM performance_schema.data_lock_waits;</code></pre>
<p>차단 세션이 중단된 경우 이 문제는 결과가 지속되고 처리가 사라지는 노드에 속합니다.</p>
<p>원인: 노드는 <code>TRIGGER_ACCESS</code> 행 잠금을 열었고, 연결은 서버에게 알려지지 않고 사망했습니다.</p>
<ul>
<li>프로세스가 TCP 재설정을 보내고 서버는 세션을 한 번에 종료합니다. 노드를 죽이는 것은 이렇게 이를 재현하지 않습니다.</li>
<li>실시간 프로세스에서 네트워크 절단은 아무것도 보낼 수 없습니다: 소켓은 클라이언트 측에 낙관되고 FIN 또는 RST는 서버에 도달합니다. 서버는 세션을 유지, 그것의 열린 거래 및 행 잠금을 통지 할 때까지 클라이언트가 사라집니다.</li>
<li>노드가 다시 올 때, 신선한 세션과 유령 뒤에 큐에 연결됩니다.</li>
</ul>
<p>Quartz은 잠금 해제 및 다른 클라이언트는 할 수 없습니다. 행 잠금은 주어진 세션에 속한다; 서버 만 더 이상 아무것도 세션을 종료 할 수 있습니다. 차단된 잠금 문은 아무것도 반환하고 아무것도 던져, 그래서 핸들의 재시동 루프, 저장소의 일시 정지 취급 및 스케줄러의 오류 청취는 침묵에서 모든 대기. <a href="https://github.com/quartznet/quartznet/issues/3764">#3764</a> 이후, Quartz은 대기의 무한과 가시성을 만들 수 있습니다.</p>
<p>문제의 다른 반에 대 한 두 가지 수정이 있다. 모두 적용.</p>
<h3 id="make-the-wait-finite">대기를 finite라고</h3>
<p>이 고장으로 멈춰 스케줄러 보고서를 다시 복구합니다. 그것은 잠금을 해제하지 않습니다.</p>
<ul>
<li><a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/odpnt/CommandCommandTimeout.html">CommandTimeout</a>: 4.x, 3.22에서 <code>quartz.jobStore.commandTimeout</code>에 있는 JobStore:<strong>CommandTimeout</strong>. 모든 문에 해당 저장 문제, 잠금 문 포함, 모든 데이터베이스에. Oracle에서 ODP.NET의 <code>CommandTimeout</code>은 서버의 대기를 종료하는 것보다 문이 삭제됩니다. <code>ORA-01013</code>로 일반적으로 표면 취소, 일부 관리 드라이버 버전 <code>ORA-03111</code>. Quartz가 실패한 문으로 그것을 대우합니다.</li>
<li><strong>잠금 문 자체에 대기 시간.</strong> Oracle에는 세션 레벨 DML 잠금 대기 시간 제한이 없습니다. Oracle에서이 청소기 옵션입니다. <code>FOR UPDATE WAIT 20</code>은 20 초 후에 <code>ORA-30006</code>의 문이 실패합니다.</li>
</ul>
<pre data-lang="csharp"><code>q.UsePersistentStore(s =&gt;
{
    s.UseSystemTextJsonSerializer();
    s.UseOracle(connectionString);

    s.ConfigureStore(options =&gt;
    {
        // Bounds every statement the store issues, the lock statement included: what would
        // have been a wait with no end becomes a failure the store retries and reports.
        options.CommandTimeout = TimeSpan.FromSeconds(30);

        // And Oracle's own wait timeout, written into the lock statement itself, which
        // fails it with ORA-30006 after twenty seconds. {0} is the table prefix, and the
        // @ parameter prefix is rewritten for the driver.
        options.SelectWithLockSql =
            "SELECT * FROM {0}LOCKS WHERE SCHED_NAME = @schedulerName AND LOCK_NAME = @lockName FOR UPDATE WAIT 20";
    });
});</code></pre>
<p>3.x에서 동일한 문은 편평한 열쇠입니다:</p>
<pre data-lang="text"><code>quartz.jobStore.selectWithLockSQL = SELECT * FROM {0}LOCKS WHERE SCHED_NAME = @schedulerName AND LOCK_NAME = @lockName FOR UPDATE WAIT 20</code></pre>
<ul>
<li><strong>PostgreSQL:</strong> <a href="https://www.postgresql.org/docs/current/runtime-config-client.html#GUC-LOCK-TIMEOUT">lock_timeout</a>는 자물쇠를 위해 그것 보다는 더 긴 기다리는 어떤 문든지 낙관합니다. Npgsql는 연결 끈에 있는 <code>Options=-c lock_timeout=20000</code>도 연결 당 그것을 놓습니다.</li>
<li><strong>MySQL:</strong> <a href="https://dev.mysql.com/doc/refman/8.4/en/innodb-parameters.html#sysvar_innodb_lock_wait_timeout">innodb_lock_wait_timeout</a> 이미 50 초에 기우기를 기본적으로 경계합니다.</li>
</ul>
<p>Quartz이 다음을 수행 :</p>
<ul>
<li>행 잠금 핸들러는 <code>MaxRetry</code> 번 (기본값, 두 번째 부분)을 트리에 웁니다. <code>LockException</code>를 던집니다.</li>
<li>스케줄러 스레드는 <code>ISchedulerListener.SchedulerError</code>을 통해 첫 번째 실패를보고 다시 시도하기 전에 <code>DbRetryInterval</code>를 다시 백업합니다.</li>
<li>체크 인 및 misfire 루프는 오류로 <code>RetryableActionErrorLogThreshold</code>-th 연속 실패를 기록합니다.</li>
</ul>
<p>아무도 지방입니다. 스케줄러는 현재 잠금이 출시 된 순간에 따라 픽업합니다. 클러스터는 이제 침묵 대신 크게 큽니다.</p>
<p>4.x에 그것은 timeout 만료되기 전에 확고합니다, 너무. <code>JobStore:LockWaitWarningThreshold</code>보다 더 이상 취득 (기본적으로 30 초) 경고 3716 한 번, 잠금을 남는 및 얼마나 오래 기다려야. 모든 취득은 <code>quartz.jobstore.lock.wait.duration</code>의 histogram에 측정되며, <code>quartz.jobstore.lock</code> 태그. 경고에 주의 — 자물쇠 대기가 진행 중, Quartz에서 다른 것은 신호를 생성하지 않습니다.</p>
<h3 id="make-the-server-drop-the-dead-session">서버가 죽은 세션을 드롭합니다</h3>
<p>이 반은 잠금을 해제합니다. 그것은 Quartz에 데이터베이스 서버에서 구성됩니다.</p>
<table>
<thead>
<tr>
<th>데이터베이스</th>
<th>Server 설정 설명</th>
<th>기본값</th>
</tr>
</thead>
<tbody><tr>
<td>Oracle</td>
<td>서버 <code>sqlnet.ora</code>에서 <a href="https://docs.oracle.com/en/database/oracle/oracle-database/21/netrf/parameters-for-the-sqlnet.ora.html">SQLNET.EXPIRE_TIME=n</a></td>
<td><code>0</code> (off)</td>
</tr>
<tr>
<td>Oracle</td>
<td><a href="https://docs.oracle.com/en/database/oracle/oracle-database/23/refrn/MAX_IDLE_BLOCKER_TIME.html">MAX_IDLE_BLOCKER_TIME</a> (19c 이상, 분, <code>ALTER SYSTEM</code>, per-PDB)</td>
<td>—</td>
</tr>
<tr>
<td>PostgreSQL</td>
<td><a href="https://www.postgresql.org/docs/current/runtime-config-connection.html#GUC-TCP-KEEPALIVES-IDLE"><code>tcp_keepalives_idle</code> / <code>_interval</code> / <code>_count</code></a></td>
<td><code>0</code> : 운영 체제의 값</td>
</tr>
<tr>
<td>PostgreSQL</td>
<td><a href="https://www.postgresql.org/docs/current/runtime-config-client.html#GUC-IDLE-IN-TRANSACTION-SESSION-TIMEOUT"><code>idle_in_transaction_session_timeout</code></a></td>
<td>—</td>
</tr>
<tr>
<td>SQL Server</td>
<td>SQL Server Configuration Manager에서 TCP/IP 프로토콜에 Alive를 유지 <a href="https://learn.microsoft.com/en-us/sql/tools/configuration-manager/tcp-ip-properties-protocols-tab">↗ Keep Alive</a></td>
<td><a href="https://learn.microsoft.com/en-us/archive/blogs/sql_protocols/understand-special-tcpip-property-keep-alive-in-sql-server-2005">30 초, 1 초 재전송 간격</a></td>
</tr>
<tr>
<td>MySQL</td>
<td>OS의 유지 (<code>net.ipv4.tcp_keepalive_time</code>), <code>wait_timeout</code></td>
<td>Linux에서 두 시간 설명합니다. 8 시간.</td>
</tr>
</tbody></table>
<ul>
<li><strong>Oracle EXPIRE_TIME</strong>은 죽은 연결 탐지입니다. 그것은 모든 n 분을 조사하고 클라이언트가 사라질 때 연결을 닫습니다, 이는 세션을 종료하고 그 거래를 다시 롤. <code>0</code>에서 왼쪽, 운영 체제의 TCP 유지 보수에 따라 일반적으로 2 시간. 몇 분의 단일 숫자는 평소처럼.</li>
<li><strong>Oracle MAX_IDLE_BLOCKER_TIME</strong>은 idle이 끝나고 그동안 다른 세션을 차단하는 동안 세션을 종료합니다. 긴 문이 결코 안되는 세션, 그래서 긴 쿼리 또는 느린 작업은 후보가 아닙니다. Quartz 세션은 한 번에 도달 할 수 있습니다 잠금 보류 거래의 문 사이에 하나 유휴, 프로세스가 일시적으로 하지 않는 한 밀리 초 지속; 하나가 잡을 경우, 커밋은 실패와 저장소의 반송. 몇 분은 <code>EXPIRE_TIME</code> 옆에 좋은 백스톱입니다.</li>
<li><strong>PostgreSQL:</strong> Keepalives를 설정하면 서버가 자체 일정에 사라진 클라이언트를 확인합니다. <code>idle_in_transaction_session_timeout</code>은 잠금 보잉 유령의 모양을 정확히하는 개방 거래 안쪽에 세션 유휴를 종료합니다.</li>
<li><strong>SQL Server</strong>는 운영 체제와 달리 모든 연결에 계속 의존하므로, 또는 팬딩 연결은 일반적으로 분당으로 떨어지고이 경우 거의 오래 지속됩니다.</li>
<li><strong>MySQL:</strong> OS가 계속되는데, idle 연결이 닫히거나 <code>wait_timeout</code>이 닫을 때까지 죽은 세션이 살아납니다. 의 유지 보수: <code>innodb_lock_wait_timeout</code> 커버 기우기, 아무것도 다른 홀더를 커버.</li>
</ul>
<blockquote class="warn">
<p><strong>WARNING</strong> Client-side keepalive는 대용하지 않습니다. ODP.NET의 <code>Keep Alive=true</code>, <code>(ENABLE=BROKEN)</code>는 연결 디지터에 연결하고, 클라이언트 측 <code>EXPIRE_TIME</code>의 새로운 클라이언트는 클라이언트가 죽은 서버를 통지하는 데 도움이. 그 중 아무도 서버의 세션에 의해 열린 잠금을 해제, 이 실패가에서 실행하는 방향으로.</p>
</blockquote>
<h3 id="rehearsing-it">다시 그것</h3>
<p>당신이 필요로하기 전에 그것을 reproduce:</p>
<ol>
<li>클러스터 노드에서, lock 문 후 breakpoint를 넣어, 또는 프로세스를 중단.</li>
<li>기계의 네트워크 어댑터를 비활성화합니다. 프로세스를 죽일 수 없습니다. 서버가 정리하는 재설정을 보냅니다.</li>
<li>다른 노드는 한 자물쇠 시도 내에서 실행 중지합니다. 4.x에서 경고 3716는 <code>LockWaitWarningThreshold</code>과 잠금 카드의 카드 상승 후 나타납니다.</li>
<li>서버 측 설정으로 서버는 세션을 삭제하고, 잠금이 해제되고 클러스터는 자체에 다시 시작합니다.</li>
</ol>
<h2 id="the-misfire-sweep-times-out">Misfire Sweep Times Out</h2>
<p>증상 : <code>JobPersistenceException</code>는 불분명 핸들러에서 내부 타임 아웃으로 모든 분을 반복합니다. <code>Handling the first N triggers of M misfired triggers</code>는 로그에서 잡지 않고 잡을 수 없습니다. 스케줄러는 그렇지 않으면 살아 있지만 늦게 치열합니다.</p>
<p>원인: 청소는 시간 동안 통행 당 너무 많은 일을 허용하, 또는 misfired 트리거를 찾아내는 조회는 검사입니다. 3개의 조정 및 1개의 색인은 그것을 결정합니다.</p>
<p>모든 노드에서 청소가 실행됩니다. 각 패스는 클러스터 전체 잠금을 사용하지 않는 <code>COUNT</code>로 시작되며, 잠금을 해제하면 아무것도 할 수 없습니다. <code>WHERE SCHED_NAME = ? AND MISFIRE_INSTR &lt;&gt; -1 AND NEXT_FIRE_TIME &lt;= ? AND TRIGGER_STATE = ?</code>.</p>
<ul>
<li><strong>4.x</strong>는 <code>(SCHED_NAME, TRIGGER_STATE, NEXT_FIRE_TIME ASC, PRIORITY DESC, MISFIRE_INSTR)</code>의 인수 지수 <code>IDX_QRTZ_T_NFT_ST</code>에서 제공합니다 : 두 개의 동등물, 범위 및 <code>MISFIRE_INSTR</code> 인덱스 그래서 <code>&lt;&gt; -1</code>는 결코 그것을 떠난하지 않습니다. 4.0는 두 번째 인덱스를 떨어 뜨리고, <code>IDX_QRTZ_T_NFT_ST_MISFIRE</code>는 4 개의 방언이 (<a href="https://github.com/quartznet/quartznet/issues/3656">#3656</a>) : <code>MISFIRE_INSTR</code>로 주도, <code>&lt;&gt;</code>과 비교하여, 그래서 그것을 추구 할 수 없으며 측정 최적화가 없습니다 (<a href="https://github.com/quartznet/quartznet/issues/3608">#3608</a>).</li>
<li><strong>3.x</strong>는 아직도 <code>IDX_QRTZ_T_NFT_ST_MISFIRE</code>를 발송하고 그것에서 청소합니다.</li>
<li>3.20 지수 이전보다 오래된 스키마는 다른 인덱스 모양을 가지고 있습니다. 큰 <code>QRTZ_TRIGGERS</code>에서이 쿼리는 느린 데이터베이스가 첫 번째 쇼를 보여줍니다. <a href="#/database/schema-changes#version-3-20">↗ 버전 3.20</a></li>
</ul>
<pre data-lang="csharp"><code>q.UsePersistentStore(s =&gt;
{
    s.UseSystemTextJsonSerializer();
    s.UseSqlServer(connectionString);

    s.ConfigureStore(options =&gt;
    {
        // A pass handles at most this many triggers, then commits. Lower it when the
        // sweep is timing out; the loop comes straight back for the rest.
        options.MaxMisfiresToHandleAtATime = 20;

        // How often the sweep runs. Defaults to MisfireThreshold.
        options.MisfireHandlerFrequency = TimeSpan.FromMinutes(1);

        // Applied to every statement the store issues, this one included.
        options.CommandTimeout = TimeSpan.FromSeconds(30);
    });
});</code></pre>
<p><strong>Resolution:</strong></p>
<ul>
<li>현재 인덱스 세트를 적용하십시오: 3.x에 <a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/3.20">migrations/3.20</a>, 또는 4.x에 <a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.0">migrations/4.0</a>의 5 섹션. 이것은 대부분의 비용과 비용을 최소한으로 돕습니다.</li>
<li><code>MaxMisfiresToHandleAtATime</code> (기본 20). 그것은 하나의 패스를 경계; 루프는 50 ms 일시 중지 후 나머지에 다시 온다, 그래서 더 작은 숫자는 더 의미, 더 짧은 거래, 더 적은 진행.</li>
<li><code>CommandTimeout</code> (<code>JobStore:CommandTimeout</code> in 4.x)를 올려 놓으면 문이 느리게 차단됩니다. 저장소 문제마다 적용되므로 클러스터 전체 잠금을 기다리는 노드가 실패하고 재발 할 수 있기 전에이 오래 기다리는 것입니다.</li>
<li><code>MisfireThreshold</code>을 배치하면 일정이 더 늦게 될 수 있습니다. Fewer 트리거는 라인을 가로 뚫고, 그래서 청소가 덜 있습니다.</li>
</ul>
<blockquote class="warn">
<p>비 클러스터의 시작 스윕을 경고하는 것은 목적에 비바운드되지 않습니다. 그것은 한 패스에 모든 불이 난 트리를 처리, <code>MaxMisfiresToHandleAtATime</code>을 무시, 그래서 그것은 실행 전에 긴 정전이 일어나기 전에 시작 스케줄러. 큰 일정에 시간을 내릴 수있는 패스입니다, 그리고 일괄 크기는 그것에 영향을 미치지 않습니다; 인덱스와 타임 아웃 만. 클러스터링 스케줄러에는 이러한 패스가 없습니다. 시작 작업은 첫 번째 클러스터 체크 인입니다. 이는 불화보다는 불화 트리거를 복구하고, 이후의 일반 경계 스윕 캐치입니다.</p>
</blockquote>
<h2 id="clock-skew-between-nodes">Nodes 사이 클럭 스쿠</h2>
<p><strong>Symptoms:</strong> 작업은 두 번 실행; 노드 로그 <code>This scheduler instance (…) is still active but was recovered by another instance in the cluster</code>; <code>Alive</code>와 <code>Failed</code> 사이의 노드는 일치하지 않는 아웃시 클러스터 목록에서.</p>
<p>원인: 클러스터화된 고장 탐지는 다른 노드의 시계로 쓴 타임스탬프 하나 노드를 비교합니다. 현재는 현재는 스크랩이 건강한 동료를 썼고, 인수된 트리거를 출시하고, 동료가 여전히 그 작업을 수행하면서 복구를 다시 실행하는 노드가 있습니다.</p>
<p><strong>데이터베이스의 시계는 부품이 없습니다.</strong> <code>LAST_CHECKIN_TIME</code>은 쓰기 노드의 자신의 시계 읽기를 보유, 그리고 저장소에서 SQL은 시간을 요청 (<code>GETDATE()</code>, <code>now()</code> 또는 <code>SYSDATE</code>). 데이터베이스 서버의 시계를 설정하지 않습니다. 노드의 시계는 실패한 노드의 저장된 체크인 간격과 디테인 노드의 체크인 misfire 임계값에서 서로 다른 문제로만 제공됩니다.</p>
<p>해결: 각 노드에 타임 스니커밍 서비스를 실행; 정규 NTP는 요구 사항 내에서 크기의 순서입니다. 그 보증을 할 수 없거나 프로세스가 신속하게 CPU를 얻는 경우 (전반 프로세스는 완벽한 시계와 동일한 증상을 보여줍니다), <code>quartz.jobStore.clusterCheckinMisfireThreshold</code>과 창을 넓히십시오.</p>
<p>4.x에서 서면 차단 노드가 무엇인지. 첫 번째가 동료에 의해 실패 한 것보다 다른 <code>QRTZ_SCHEDULER_STATE</code> 행을 발견하는 노드. 그것은:</p>
<ul>
<li>다시 행을 작성; 그 때까지, 클러스터의 나머지는 그것을 볼 수 없습니다;</li>
<li>위의 경고를 기록 (id <code>3501</code>), 그리고 한쪽으로 거짓하는 동료 (<code>3515</code>), 또는 동료가 한 노드가 국가 행과 그 (<code>3516</code>)를 복구하는 행 레코드가 있기 때문에 이름을 따야 할 수 없습니다;</li>
<li><code>quartz.cluster.recovery.trigger</code>에서 <code>quartz.cluster.recovered.instance.id</code>로 이벤트를 자신의 인스턴스 ID로 설정합니다. 그 시리즈에 주의 — 실행 중에 기록 된 노드 보고입니다. 조사는 1, 트리거의 수는 아닙니다. 동료의 자체 측정은 동일한 속성의 숫자를 나타낸다.</li>
</ul>
<p>그것은 자체 실행 트리거를 복구하지 않습니다. 이미 공개 된 동료, 재개 및 삭제, 그래서 두 번째 패스는 이미 재생되는 실행에 대한 두 번째 복구 트리거를 일정 할 것입니다.</p>
<p>3.x에서 노드가 경고를 기록하고 그렇지 않으면 수행한다. 네이터 버전은이 안전합니다. 동료는 여전히 그것을 실행하고 시계 수정 만하는 과정에서 작업했습니다. 같은 이벤트가 정리하여 <code>ACQUIRED</code>에서 왼쪽으로 줄; <code>ACQUIRED</code> 주에 Triggers Stuck을 참조하십시오. <a href="#/troubleshooting#triggers-stuck-in-acquired-state">↗ ACQUIRED State의 Triggers Stuck</a></p>
<p><a href="#/best-practices#clocks-in-a-cluster">클러스터의 시계</a>는 arithmetic, 기본 창, 왜 일시적 인 시계보다 더 많은 문제. 4.x에서 클러스터 (4.x)를 운영하면 정확한 사전 서면을 주며 <code>IScheduler.QueryClusterNodes()</code>은 각 노드가 다른 것에 대해 믿는 것을 보여줍니다. <a href="#/quartz-4.x/operations#when-a-peer-takes-over">↗ 동료가 넘을 때</a></p>
<h2 id="misfire-handling">Misfire 취급</h2>
<p>불은 일 실행 없이 지정된 실행 시간이 지남에 따라 가리키는 트리거입니다. 원인: 스케줄러가 끊어지 않았고, 노동자 실이 자유롭지 않았거나, 시스템은 무거운 짐의 밑에 있었습니다.</p>
<h3 id="how-it-works">어떻게 작동 하는지</h3>
<ol>
<li>시작과 정기적으로 실행중인 동안 Quartz는 <code>NEXT_FIRE_TIME</code>이 <code>now - misfireThreshold</code> 이전에 또는 트리거를 발견합니다.</li>
<li>각 불에 갇힌 트리거의 불 명령을 적용합니다.</li>
</ol>
<p>기본 임파이드 임계 값은 지속적 저장소의 60 초입니다. <code>JobStore:MisfireThreshold</code>은 4.x, <code>quartz.jobStore.misfireThreshold</code>는 두 가지 버전의 평면 키로 사용됩니다.</p>
<p>임계값은 늦게 계산합니다. 4.x 규칙은 어디에나 동일합니다: in-memory 저장소, 영구 저장소의 정기적인 청소 및 재시작하거나 막힌 트리거는 가지고 갑니다. 3.x에 영구 저장소의 청소는 엄격히 전에 사용, 그래서 정확히 <code>now - misfireThreshold</code>에 의한 트리거는 메모리에 불려, 하나의 진드기에 대한, 데이터베이스에.</p>
<h3 id="misfire-instructions-by-trigger-type">트리거 유형의 Misfire Instructions</h3>
<p>Quartz 4.x는 가족 (<code>SimpleTriggerMisfireInstruction</code>, <code>CronTriggerMisfireInstruction</code> 등) 당 하나 enum에 지시를 지명합니다. Quartz 3.x는 <code>MisfireInstruction</code>의 밑에 일정한 것과 동일한 가치를, 때때로 더 긴 spelled.</p>
<table>
<thead>
<tr>
<th>트리거 유형</th>
<th>4.x</th>
<th>3.x</th>
<th>Behavior</th>
</tr>
</thead>
<tbody><tr>
<td><strong>SimpleTrigger</strong></td>
<td><code>FireNow</code></td>
<td><code>FireNow</code></td>
<td>실행을 즉시, 잔여 반복 조사 unchanged</td>
</tr>
<tr>
<td></td>
<td><code>NowWithExistingCount</code></td>
<td><code>RescheduleNowWithExistingRepeatCount</code></td>
<td>실행를 설명하고, 원래의 반복 수를 유지.</td>
</tr>
<tr>
<td></td>
<td><code>NowWithRemainingCount</code></td>
<td><code>RescheduleNowWithRemainingRepeatCount</code></td>
<td>실행를 설명합니다. 나머지 반복 만.</td>
</tr>
<tr>
<td></td>
<td><code>NextWithExistingCount</code></td>
<td><code>RescheduleNextWithExistingCount</code></td>
<td>다음 일정으로 건너뛰기, 원래 수를 유지</td>
</tr>
<tr>
<td></td>
<td><code>NextWithRemainingCount</code></td>
<td><code>RescheduleNextWithRemainingCount</code></td>
<td>다음 일정으로 건너뛰기, 나머지 카운트</td>
</tr>
<tr>
<td><strong>CronTrigger</strong></td>
<td><code>FireAndProceed</code></td>
<td><code>FireOnceNow</code></td>
<td>즉시 불, 다음 일정을 다시</td>
</tr>
<tr>
<td></td>
<td><code>DoNothing</code></td>
<td><code>DoNothing</code></td>
<td>을 훔친, 다음 예정된 시간에 기다립니다</td>
</tr>
<tr>
<td><strong><code>RecurrenceTrigger</code> (반복 규칙 트리거)</strong></td>
<td><code>FireAndProceed</code> (기본값)</td>
<td>—</td>
<td>즉시 불, 다음 일정을 다시</td>
</tr>
<tr>
<td></td>
<td><code>DoNothing</code></td>
<td>—</td>
<td>을 훔친, 다음 예정된 시간에 기다립니다</td>
</tr>
</tbody></table>
<p>모든 가족은 또한 가지고 있습니다:</p>
<ul>
<li><code>IgnoreMisfires</code>: 모든 놓인 발포를 불이 켜져서, 그것을 할 수 있는 것처럼 빨리.</li>
<li><code>SmartPolicy</code>: 기본. <code>CronTrigger</code> 및 <code>RecurrenceTrigger</code>에 대한 한 번 실행을 지금 다시 시작; <code>SimpleTrigger</code>에 대한 반복 수에 따라 달라집니다.</li>
</ul>
<p>선택해야 하는 불교도 표지를 선택. <a href="#/best-practices#choosing-a-misfire-instruction-by-its-consequence">↗ 그 결과에 의한 불교수 선택</a></p>
<h3 id="tuning">Tuning</h3>
<p>정상적인 짐의 밑에 실행을 수시로 트리거를 끊는 경우에:</p>
<ul>
<li>스레드 풀 크기를 올리십시오: 4.x, 두 버전에 편평한 열쇠로 <code>quartz.threadPool.threadCount</code>에 있는 <code>ThreadPool:MaxConcurrency</code>.</li>
<li>작은 지연이 허용되면 불 임계값을 올리십시오 : 4.x, <code>quartz.jobStore.misfireThreshold</code>의 <code>JobStore:MisfireThreshold</code>은 모두 평면 키로 나뉩니다.</li>
<li>클러스터링을 통해 여러 스케줄러 인스턴스를 통해 고주파 트리거를 확산합니다.</li>
</ul>
<h2 id="job-deserialization-failures-after-refactoring">재공장 후 작업 탈주 실패</h2>
<p>증상: 작업 클래스를 바꾸고, 네임스페이스를 변경하거나 다른 어셈블리로 이동한 후, 스케줄러는 <code>TypeLoadException</code> 또는 <code>JobPersistenceException</code>를 시작으로 나뉩니다.</p>
<p>원인: <code>QRTZ_JOB_DETAILS.JOB_CLASS_NAME</code>는 namespace와 Assembly를 포함한 전체 유형 이름을 저장합니다. 유형이 이동할 때, 저장된 이름 더 이상 해결하지. 작업의 트리거는 <code>ERROR</code>로 이동하여 실패가 작업을 구축하기 때문에, 그것을 실행하지; <a href="#/best-practices#what-the-trigger-states-mean">트리거 상태가 의미하는 것</a>을 볼 수 있습니다.</p>
<p><strong>해결: 저장된 이름을 다시 작성합니다.</strong></p>
<pre data-lang="sql"><code>UPDATE QRTZ_JOB_DETAILS
SET JOB_CLASS_NAME = 'NewNamespace.NewClassName, NewAssembly'
WHERE JOB_CLASS_NAME = 'OldNamespace.OldClassName, OldAssembly';</code></pre>
<p>을 실행하는 배포하는 동안의 이름을 변경합니다. 그 후, <code>ERROR</code>에 도달 한 어떤 트리거를 <code>IScheduler.ResetTriggerFromErrorState</code>.</p>
<p><strong>해결: 이름 (4.x) 선언.</strong> 새로운 유형에 오래된 이름을 맵고, 오래된 이름을 나르는 모든 저장 행은 해결을 유지합니다. 이 배치에 맞는: 노드는 여전히 오래된 빌드에 새로운 것을 읽는 동안 오래된 이름을 쓰고, 그래서 아무것도 다시 쓰기해야 하는 동안 실행.</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UseTypeLoader(loader =&gt;
{
    // Old assembly-qualified name as stored, and the type it means now. Keep the entry until
    // every row that could carry the old name has been rewritten or has aged out.
    loader.Map("Acme.Jobs.NightlyReport, Acme.Jobs", typeof(NightlyRollupJob));
}));</code></pre>
<p>같은지도는 구성에서 바인딩, 그래서 이름은 <code>appsettings.json</code>에서 배포 할 수 있습니다, 재건없이:</p>
<pre data-lang="json"><code>{
  "Quartz": {
    "TypeLoader": {
      "Aliases": {
        "Acme.Jobs.NightlyReport, Acme.Jobs": "Acme.Jobs.NightlyRollupJob, Acme.Jobs"
      }
    }
  }
}</code></pre>
<p>지도가 어떻게 행동하는지:</p>
<ul>
<li>적용 대상은 Quartz가 런타임에 문자열을 타입으로 변환하는 모든 곳입니다. 예를 들어 저장된 <code>JOB_CLASS_NAME</code>, XML 또는 JSON 일정 데이터에 지정한 작업 이름, <code>quartz.plugin.&lt;name&gt;.type</code> 키가 해당합니다.</li>
<li>어디에도: 평면 키는 스케줄러의 자신의 구성 요소 (작업 저장, 스레드 풀, serializer, 잠금 핸들러, 작업 공장, 인스턴스 ID 생성기, 시간 공급자, 연결 공급자)를 칭하는 동안 해결됩니다 서비스 수집이 여전히 내장되고, 어떤 옵션 앞에, 그리고 별칭되지 않습니다. 각 이름은 편집 할 수 있는 파일에 유형입니다.</li>
<li>일치: 열쇠는 전체적인 저장된 이름, 또는 집합을 시작하는 comma의 앞에 부분 일치합니다. <code>Acme.Jobs.NightlyReport</code>는 그것 후에 어떤 집합 철망든지 덮습니다; <code>Acme.Jobs.NightlyReport, Acme.Jobs</code>는 그 것만 포함합니다.</li>
<li>유효성: alias의 대상 이름이 로드할 수 없는 유형이 시작될 때 실패하지 않는 반면, 두 개의 반쪽을 naming, 오히려 나중에 <code>TypeLoadException</code>에 대한 죽은 이름.</li>
<li>범위: 유형 선적은 콘테이너 넓은입니다. 어떤 스케줄러의 건축업자든지를 통해서 선언한 이름은 콘테이너에 있는 각 스케줄러에 적용합니다.</li>
<li><strong>아무것도 쓰여지지 않습니다.</strong> A job read under the aliased name 유지 오래된 철자 <code>JOB_CLASS_NAME</code>. 롤아웃 중에 별명을 안전하게 만들어서 <code>UPDATE</code>를 결국 은퇴하게 합니다. <code>Quartz.Impl.SimpleTypeLoader</code>에 대한 <code>Debug</code> 로깅을 활성화하기 전에 별명을 기록하는지 볼 수 있습니다.</li>
</ul>
<p><strong>해결: 당신의 자신의 (4.x)의 유형 장전기.</strong> 답변이 테이블이 아닙니다 (이름은 플러그인 <code>AssemblyLoadContext</code>에서 해결되었거나 목록보다는 naming 계획), <code>ITypeLoader</code>, 단일 방법 구현 및 <code>UseTypeLoader&lt;T&gt;()</code>로 등록하십시오.</p>
<pre data-lang="csharp"><code>/// &lt;summary&gt;
/// Resolves the type names stored in JOB_CLASS_NAME, translating the ones that have since moved.
/// &lt;/summary&gt;
public sealed class RenameAwareTypeLoader : ITypeLoader
{
    // Old assembly-qualified name as stored, new type. Keep an entry until every row that could
    // carry the old name has been rewritten or has aged out.
    private static readonly Dictionary&lt;string, Type&gt; renamed = new(StringComparer.Ordinal)
    {
        ["Acme.Jobs.NightlyReport, Acme.Jobs"] = typeof(NightlyRollupJob)
    };

    public Type? LoadType(string name)
    {
        if (string.IsNullOrEmpty(name))
        {
            return null;
        }

        if (renamed.TryGetValue(name, out Type? moved))
        {
            return moved;
        }

        // A name that cannot be resolved must throw rather than return null: Quartz only asks when
        // it already knows a type is required.
        return Type.GetType(name, throwOnError: true);
    }
}</code></pre>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UseTypeLoader&lt;RenameAwareTypeLoader&gt;());</code></pre>
<ul>
<li>그것은 전체 컨테이너에 대한 로더를 대체, 그리고 그것을 가진 선언 된지도:지도는 로더 Quartz 배에 의해 읽습니다.</li>
<li>해결 할 수없는 이름을 던야합니다. Quartz는 유형이 요구될 때만 묻습니다, 그래서 <code>null</code>는 점에 아무 것도 없이 나중에 실패할 것입니다. <code>null</code> 또는 빈 이름만 <code>null</code>을 반환합니다.</li>
</ul>
<p>Loader Quartz는 <strong>Quartz의 자체</strong> 3.x → 4.0 이름을 매번 경고로 표시하므로 구성이 수정될 수 있습니다.</p>
<ul>
<li><code>Quartz.Spi.*</code>을 <code>Quartz.Extensibility.*</code>로</li>
<li><code>Quartz.Simpl.*</code>을 <code>Quartz.Impl.*</code>로</li>
<li><code>Quartz.Job.*</code>을 <code>Quartz.Jobs.*</code>로</li>
<li><code>Quartz.Plugin.*</code>을 <code>Quartz.Plugins.*</code>로</li>
<li><code>Quartz.Listener.*</code>을 <code>Quartz.Listeners.*</code>로</li>
<li>작업 저장소의 오래된 이름 (<code>JobStoreTX</code>, <code>JobStoreCMT</code>) 및 어셈블리는 핵심 패키지로 합병</li>
</ul>
<p><strong>Prevention:</strong></p>
<ul>
<li>실행중인 작업 클래스 이름과 namespaces stable 전반에 걸쳐 릴리스.</li>
<li>이름을 바꾸려면, alias를 배포에서 이름을 변경하는 유형 (4.x), 나중에 데이터베이스를 업데이트 한 후, 아무도 별명을 안타.</li>
<li>한 곳에서 입력한 이름을 지정합니다. 작업 클래스의 <code>public static readonly JobKey</code>, 그리고 <code>AddJob&lt;T&gt;()</code>를 통해 등록을 입력 이름 문자열보다는.</li>
</ul>
<h2 id="database-connection-issues">데이터베이스 연결 문제 설명</h2>
<p>증상: <code>JobPersistenceException</code> 내부 <code>SqlException</code>/<code>NpgsqlException</code>, "Couldn't get triggers" 오류, 또는 "Object는 DBNull" 오류에서 캐스트 할 수 없습니다.</p>
<p><strong>일반적인 원인:</strong></p>
<ol>
<li>연결 풀 너무 작습니다. 풀은 짐의 밑에 실행합니다.<ul>
<li>최소: 스레드 풀 크기 + 3.</li>
<li>클러스터 관리에 대한 추가 연결을 필요로한다.</li>
</ul>
</li>
<li>연결 timeouts. 데이터베이스는 느리거나 네트워크가 신뢰할 수 있습니다.<ul>
<li>저장의 <code>CommandTimeout</code> (<code>JobStore:CommandTimeout</code> 4.x, <code>quartz.jobStore.commandTimeout</code>에서 3.22), 연결 문자열 키워드가 아닌. 모든 문에 저장 문제를 경계하고 잠금 문에 도달하는 유일한 설정입니다; 모든 드라이버는 연결 문자열과 같은, 그리고 ODP.NET은 아무도 없습니다.</li>
<li>스케줄러와 데이터베이스 서버간에 네트워크 대기시간을 확인합니다.</li>
<li>문이 느리게 찔러서 전체 클러스터를 떼어내면 커넥션이 Gone이라는 것을 볼 수 있습니다. <a href="#/troubleshooting#a-lock-held-by-a-connection-that-is-gone">↗ Gone이 연결에 의해 잠금을 해제합니다</a></li>
</ul>
</li>
<li><strong>Lock contention.</strong> 여러 스케줄러 인스턴스는 동일한 행에 맞습니다.<ul>
<li>두 스케줄러는 이름 (<code>Scheduler:InstanceName</code>, 또는 <code>quartz.scheduler.instanceName</code>)를 공유할 때만 클러스터가 될 수 있고, 클러스터링을 모두 활성화해야 합니다.</li>
<li>같은 테이블에서 여러 개의 비 클러스터를 지적하지 마십시오 (최고의 연습 참조). <a href="#/best-practices#one-name-per-cluster-one-id-per-node">↗ 클러스터 당 하나의 이름 노드 당 하나의 ID</a></li>
</ul>
</li>
</ol>
<h3 id="datasource-configuration-example">Datasource Configuration 예제</h3>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.UsePersistentStore(s =&gt;
    {
        s.UseSystemTextJsonSerializer();
        s.UseSqlServer(connectionString);
        // Ensure your connection string has an adequate pool size
        // e.g., "...;Max Pool Size=25;"
    });
});</code></pre>
<h2 id="scheduler-in-web-environments">Web Environments의 Scheduler</h2>
<h3 id="iis-app-pool-recycling">IIS App Pool Recycling</h3>
<p>기본적으로 IIS 재생 및 정지 idle 응용 풀, 스케줄러를 중지. 수정 :</p>
<ul>
<li><strong>IIS 8+:</strong> 사전 로드 활성화를 가진 "Always Running"로 사이트를 구성합니다. Application 초기화 참조. <a href="https://learn.microsoft.com/en-us/iis/get-started/whats-new-in-iis-8/iis-80-application-initialization">↗ Application Initialization</a></li>
<li>호스팅 서비스 통합 (추천)을 사용하여 Quartz은 ASP.NET 핵심 응용 수명주기를 따릅니다.</li>
</ul>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    // configure jobs and triggers
});
services.AddQuartzHostedService(q =&gt; q.WaitForJobsToComplete = true);</code></pre>
<ul>
<li>별도의 프로세스를 실행합니다. 중요한 스케줄링을 위해, 스케줄러를 Windows Service 또는 Linux 시스템 서비스로 실행하여 웹 애플리케이션 내에서.</li>
</ul>
<h3 id="graceful-shutdown">Graceful Shutdown</h3>
<p>애플리케이션이 종료 될 때 완료 작업을 완료하려면:</p>
<pre data-lang="csharp"><code>services.AddQuartzHostedService(options =&gt;
{
    options.WaitForJobsToComplete = true;
});</code></pre>
<p>작업은 <code>IJobExecutionContext.CancellationToken</code>을 확인해야하므로 그들은 신속하게 종료에 응답해야 합니다. Shutdown은 시간 제한에 대한 마감 시간을 참조하십시오. <a href="#/best-practices#shutdown-has-a-deadline">↗ Shutdown이 마감일</a></p>
<h2 id="common-error-messages">Common Error Messages</h2>
<table>
<thead>
<tr>
<th>오류</th>
<th>똑같이 원인</th>
<th>제품 설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>ObjectAlreadyExistsException</code></td>
<td>이미 존재하는 작업 또는 트리거를 계획</td>
<td><code>scheduler.RescheduleJob()</code>는 트리거를 대체하거나 <code>scheduler.Exists()</code> (3.x: <code>scheduler.CheckExists()</code>)로 먼저 확인</td>
</tr>
<tr>
<td><code>JobPersistenceException</code></td>
<td>작업 저장소 작업에 데이터베이스 오류</td>
<td>연결, 풀 사이즈 및 쿼리 타임 아웃을 확인</td>
</tr>
<tr>
<td><code>SchedulerException: Scheduler has been shutdown</code></td>
<td><code>Shutdown()</code> 이후 스케줄러 호출</td>
<td>애플리케이션의 스케줄러 수명주기를 수정합니다.</td>
</tr>
<tr>
<td>작업 실행에 <code>TypeLoadException</code></td>
<td>작업 클래스 이름을 변경하거나 이동</td>
<td><code>QRTZ_JOB_DETAILS</code>의 <code>JOB_CLASS_NAME</code>을 업데이트하거나 이름을 변경하십시오. 작업 탈주 실패를 참조하십시오. <a href="#/troubleshooting#job-deserialization-failures-after-refactoring">↗ 재공장 후 작업 탈주 실패</a></td>
</tr>
<tr>
<td><code>JobExecutionException</code></td>
<td><code>IJob.Execute()</code> 내부의 비핸드 예외</td>
<td>작업에서 잡기 설명합니다. 모범 사례를 참조하십시오. <a href="#/best-practices#what-happens-when-a-job-throws">↗ 작업이 던질 때 무슨 일이 일어나는지</a></td>
</tr>
</tbody></table>
`,
  en: `<p>Common Quartz.NET problems, by symptom, with how to diagnose and fix each.</p>
<h2 id="scheduler-stops-executing-jobs">Scheduler Stops Executing Jobs</h2>
<p><strong>Symptoms:</strong> jobs stop firing after hours or days. No errors in the logs. The scheduler appears to
be running, but no triggers fire.</p>
<p><strong>Common causes:</strong></p>
<ol>
<li><strong>Thread pool exhaustion.</strong> Long-running jobs occupy every worker; other jobs wait and eventually
misfire.<ul>
<li>Check the thread pool size (default 10): <code>ThreadPool:MaxConcurrency</code> in 4.x,
<code>quartz.threadPool.threadCount</code> as a flat key on both versions. Raise it if you run many jobs
at once.</li>
<li>Make sure jobs do not block threads indefinitely. Use cancellation tokens and timeouts.</li>
<li>Consider <code>[DisallowConcurrentExecution]</code> so one slow job cannot take every thread.</li>
</ul>
</li>
<li><strong>Database connectivity.</strong> Transient database errors during trigger acquisition can leave the
scheduler unable to pick up new triggers.<ul>
<li>Check the connection string and the connection pool configuration.</li>
<li>Make the connection pool at least the thread count + 3 (see
<a href="#/best-practices#the-connection-pool-is-the-thread-pool-plus-three">Best Practices</a>).</li>
<li>Check the database server's logs for connection timeouts or deadlocks.</li>
</ul>
</li>
<li><strong>Unhandled exceptions in listeners.</strong> An exception from an <code>IJobListener</code>, <code>ITriggerListener</code> or
<code>ISchedulerListener</code> can disrupt the scheduling cycle.<ul>
<li>Wrap listener code in try-catch (see
<a href="#/best-practices#listeners-run-in-the-middle-of-everything">Best Practices</a>).</li>
</ul>
</li>
</ol>
<p><strong>Diagnosis:</strong></p>
<ol>
<li>Enable debug logging for the <code>Quartz</code> namespace to see trigger acquisition.</li>
<li>Check <code>QRTZ_FIRED_TRIGGERS</code> for jobs that never completed.</li>
<li>Check <code>QRTZ_TRIGGERS</code> for triggers stuck in unexpected states (see the next section).</li>
<li>Check that the scheduler is still firing: <code>scheduler.Status</code> is <code>SchedulerStatus.Running</code> in 4.x;
on 3.x, <code>scheduler.IsStarted</code> is <code>true</code> and <code>scheduler.InStandbyMode</code> is <code>false</code>.</li>
</ol>
<h2 id="triggers-stuck-in-acquired-state">Triggers Stuck in ACQUIRED State</h2>
<p><strong>Symptoms:</strong> triggers show <code>TRIGGER_STATE = 'ACQUIRED'</code> in the database but never fire. New triggers
are not picked up.</p>
<p><strong>Causes:</strong></p>
<ul>
<li>The scheduler instance that acquired the trigger crashed or lost connectivity before firing it.</li>
<li>A transient database error during the fire-and-complete cycle: the reservation was written, but
the statement that would have fired or released it did not run.</li>
</ul>
<p><strong>Diagnosis:</strong></p>
<pre data-lang="sql"><code>-- Find stuck triggers
SELECT TRIGGER_NAME, TRIGGER_GROUP, TRIGGER_STATE, NEXT_FIRE_TIME
FROM QRTZ_TRIGGERS
WHERE TRIGGER_STATE = 'ACQUIRED';

-- Find fired triggers that never completed
SELECT * FROM QRTZ_FIRED_TRIGGERS
WHERE STATE = 'ACQUIRED';</code></pre>
<p><strong>Resolution: the store already does this.</strong> On both versions, clustered or not,
<code>RecoverStaleAcquiredTriggers</code> runs on the persistent store's misfire loop, every
<code>MisfireHandlerFrequency</code> (by default the misfire threshold, one minute).</p>
<ul>
<li>For each of <strong>this node's own</strong> fired-trigger rows still <code>ACQUIRED</code> past the stale threshold, it
sets the trigger back to <code>WAITING</code> (from <code>ACQUIRED</code> or <code>BLOCKED</code>, since a
<code>[DisallowConcurrentExecution]</code> job's trigger may have moved on) and deletes the row.</li>
<li>The stale threshold is <strong>twice the misfire threshold, with a floor of two minutes</strong>. The floor keeps
it clear of normal acquisition, which takes at most one <code>IdleWaitTime</code> (30 seconds by default) plus
the time to fire. There is no separate setting; widening <code>MisfireThreshold</code> widens it.</li>
</ul>
<p>So stuck rows disappear on their own, a minute or two after they stopped moving. The sweep does not
touch:</p>
<ul>
<li><strong>Rows with another instance id.</strong> Rows left by a node that is gone are cleaned up by cluster
recovery once that node is declared failed; see
<a href="#/quartz-4.x/operations#when-a-peer-takes-over">Operating a Cluster (4.x)</a>. For this node's rows
swept by a peer that decided <em>it</em> was gone, see <a href="#/troubleshooting#clock-skew-between-nodes">Clock Skew Between Nodes</a>.</li>
<li><strong>Rows in <code>EXECUTING</code> state.</strong> They describe a job the node believes is running, and the node is
the authority on that.</li>
</ul>
<p>Wait one sweep. If nothing changes, find which instance id owns the rows. In 4.x,
<code>IScheduler.QueryFireInstances(new FireInstanceQuery { State = null })</code> lists them without SQL, and
<code>QueryClusterNodes()</code> says which of those instance ids still exist.</p>
<p><strong>Resolution, as a fallback:</strong></p>
<ol>
<li><strong>Restart the scheduler.</strong> A non-clustered scheduler frees every <code>ACQUIRED</code> and <code>BLOCKED</code> trigger
and deletes every fired-trigger row at startup. A clustered one does the same for its own rows on
its first check-in.</li>
<li><strong>Manual recovery.</strong> If a restart is not possible, put the stuck triggers back to <code>WAITING</code>:</li>
</ol>
<pre data-lang="sql"><code>UPDATE QRTZ_TRIGGERS
SET TRIGGER_STATE = 'WAITING'
WHERE TRIGGER_STATE = 'ACQUIRED'
  AND NEXT_FIRE_TIME &lt; :currentTimeInMillis;</code></pre>
<blockquote class="warn">
<p><strong>WARNING</strong> 
Update the database by hand only as a last resort, and never against a running cluster: the row you
edit may be one a node is about to fire, and its paired fired-trigger row is left behind. Prefer the
sweep or a restart.</p>
</blockquote>
<p><strong>Prevention:</strong></p>
<ul>
<li>Size the database connection pool adequately.</li>
<li>Run clustered if you run several scheduler instances; clustering recovers failed nodes
automatically.</li>
<li>Keep jobs short to narrow the window for failures.</li>
</ul>
<h2 id="a-lock-held-by-a-connection-that-is-gone">A Lock Held by a Connection That Is Gone</h2>
<p><strong>Symptoms:</strong> every node of a cluster stops firing at the same moment, and the log is silent: no
exception, no misfire, no <code>SchedulerError</code>, not even a retry. The processes are healthy and the
scheduler reports itself running. In the database, a session is waiting on <code>QRTZ_LOCKS</code>, and the
session blocking it belongs to a client that no longer exists.</p>
<p><strong>Diagnosis:</strong> ask the database who is blocking whom, then whether the blocker's client still exists.</p>
<pre data-lang="sql"><code>-- Oracle
SELECT sid, serial#, status, last_call_et, blocking_session, event
FROM v$session
WHERE blocking_session IS NOT NULL
   OR sid IN (SELECT blocking_session FROM v$session WHERE blocking_session IS NOT NULL);

-- PostgreSQL: the blocker is the one sitting in 'idle in transaction'
SELECT pid, state, wait_event_type, wait_event, state_change, pg_blocking_pids(pid) AS blocked_by
FROM pg_stat_activity
WHERE backend_type = 'client backend';

-- SQL Server
SELECT session_id, blocking_session_id, wait_type, wait_time, command
FROM sys.dm_exec_requests
WHERE blocking_session_id &lt;&gt; 0;

-- MySQL
SELECT * FROM performance_schema.data_lock_waits;</code></pre>
<p>It is this problem if the blocking session has been idle as long as the outage has lasted and belongs
to a node whose process is gone.</p>
<p><strong>Cause:</strong> a node held the <code>TRIGGER_ACCESS</code> row lock, and its connection died without telling the
server.</p>
<ul>
<li>Killing the process sends a TCP reset, and the server ends the session at once. Killing a node
therefore does <em>not</em> reproduce this.</li>
<li>Cutting the network under a live process sends nothing: the socket is aborted on the client side
and no FIN or RST reaches the server. The server keeps the session, its open transaction and the
row lock until <em>it</em> notices the client is gone.</li>
<li>When the node comes back, it connects on a fresh session and queues behind its own ghost.</li>
</ul>
<p><strong>Quartz cannot release that lock, and neither can any other client.</strong> A row lock belongs to the
session that took it; only the server can end a session that is no longer there. A blocked lock
statement returns nothing and throws nothing, so the handler's retry loop, the store's
transient-failure handling and the scheduler's error listener all wait with it in silence. Since
<a href="https://github.com/quartznet/quartznet/issues/3764">#3764</a>, Quartz can make the wait finite and
visible.</p>
<p>There are two fixes, for different halves of the problem. Apply both.</p>
<h3 id="make-the-wait-finite">Make the wait finite</h3>
<p>This turns a stall into a failure the scheduler reports and recovers from. It does not free the lock.</p>
<ul>
<li><strong><code>CommandTimeout</code></strong>: <code>JobStore:CommandTimeout</code> in 4.x, <code>quartz.jobStore.commandTimeout</code> from 3.22.
It applies to every statement the store issues, the lock statement included, on every database.
On Oracle, ODP.NET's
<a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/odpnt/CommandCommandTimeout.html"><code>CommandTimeout</code></a>
cancels the statement rather than ending the wait on the server. The cancel usually surfaces as
<code>ORA-01013</code>, and on some managed-driver versions as <code>ORA-03111</code>. Either way Quartz treats it as a
failed statement.</li>
<li><strong>A wait timeout in the lock statement itself.</strong> Oracle has no session-level DML lock wait timeout,
so on Oracle this is the cleaner option: <code>FOR UPDATE WAIT 20</code> fails the statement with <code>ORA-30006</code>
after twenty seconds.</li>
</ul>
<pre data-lang="csharp"><code>q.UsePersistentStore(s =&gt;
{
    s.UseSystemTextJsonSerializer();
    s.UseOracle(connectionString);

    s.ConfigureStore(options =&gt;
    {
        // Bounds every statement the store issues, the lock statement included: what would
        // have been a wait with no end becomes a failure the store retries and reports.
        options.CommandTimeout = TimeSpan.FromSeconds(30);

        // And Oracle's own wait timeout, written into the lock statement itself, which
        // fails it with ORA-30006 after twenty seconds. {0} is the table prefix, and the
        // @ parameter prefix is rewritten for the driver.
        options.SelectWithLockSql =
            "SELECT * FROM {0}LOCKS WHERE SCHED_NAME = @schedulerName AND LOCK_NAME = @lockName FOR UPDATE WAIT 20";
    });
});</code></pre>
<p>On 3.x the same statement is a flat key:</p>
<pre data-lang="text"><code>quartz.jobStore.selectWithLockSQL = SELECT * FROM {0}LOCKS WHERE SCHED_NAME = @schedulerName AND LOCK_NAME = @lockName FOR UPDATE WAIT 20</code></pre>
<ul>
<li><strong>PostgreSQL:</strong> <a href="https://www.postgresql.org/docs/current/runtime-config-client.html#GUC-LOCK-TIMEOUT"><code>lock_timeout</code></a>
aborts any statement that waits longer than it for a lock. Npgsql sets it per connection with
<code>Options=-c lock_timeout=20000</code> in the connection string.</li>
<li><strong>MySQL:</strong> <a href="https://dev.mysql.com/doc/refman/8.4/en/innodb-parameters.html#sysvar_innodb_lock_wait_timeout"><code>innodb_lock_wait_timeout</code></a>
already bounds the waiter at 50 seconds by default.</li>
</ul>
<p><strong>What Quartz then does:</strong></p>
<ul>
<li>The row-lock handler tries the statement <code>MaxRetry</code> times (three by default, a second apart), then
throws <code>LockException</code>.</li>
<li>The scheduler thread reports the first failure through <code>ISchedulerListener.SchedulerError</code> and backs
off <code>DbRetryInterval</code> before trying again.</li>
<li>The check-in and misfire loops log every <code>RetryableActionErrorLogThreshold</code>-th consecutive failure
as an error.</li>
</ul>
<p>None of it is fatal. The scheduler picks up by itself the moment the lock is released; the cluster is
now loud instead of silent.</p>
<p>On 4.x it is loud before the timeout expires, too. An acquisition waiting longer than
<code>JobStore:LockWaitWarningThreshold</code> (30 seconds by default) logs <strong>warning 3716</strong> once, naming the
lock and how long it has waited. Every acquisition is measured on the
<code>quartz.jobstore.lock.wait.duration</code> histogram, tagged with <code>quartz.jobstore.lock</code>. Alert on that
warning: while a lock wait is in progress, nothing else in Quartz produces a signal.</p>
<h3 id="make-the-server-drop-the-dead-session">Make the server drop the dead session</h3>
<p>This half frees the lock. It is configured on the database server, not in Quartz.</p>
<table>
<thead>
<tr>
<th>Database</th>
<th>Server setting</th>
<th>Default</th>
</tr>
</thead>
<tbody><tr>
<td>Oracle</td>
<td><a href="https://docs.oracle.com/en/database/oracle/oracle-database/21/netrf/parameters-for-the-sqlnet.ora.html"><code>SQLNET.EXPIRE_TIME=n</code></a> in the <strong>server's</strong> <code>sqlnet.ora</code></td>
<td><code>0</code> (off)</td>
</tr>
<tr>
<td>Oracle</td>
<td><a href="https://docs.oracle.com/en/database/oracle/oracle-database/23/refrn/MAX_IDLE_BLOCKER_TIME.html"><code>MAX_IDLE_BLOCKER_TIME</code></a> (19c and later, minutes, <code>ALTER SYSTEM</code>, per-PDB)</td>
<td>—</td>
</tr>
<tr>
<td>PostgreSQL</td>
<td><a href="https://www.postgresql.org/docs/current/runtime-config-connection.html#GUC-TCP-KEEPALIVES-IDLE"><code>tcp_keepalives_idle</code> / <code>_interval</code> / <code>_count</code></a></td>
<td><code>0</code>: the operating system's values</td>
</tr>
<tr>
<td>PostgreSQL</td>
<td><a href="https://www.postgresql.org/docs/current/runtime-config-client.html#GUC-IDLE-IN-TRANSACTION-SESSION-TIMEOUT"><code>idle_in_transaction_session_timeout</code></a></td>
<td>—</td>
</tr>
<tr>
<td>SQL Server</td>
<td><a href="https://learn.microsoft.com/en-us/sql/tools/configuration-manager/tcp-ip-properties-protocols-tab">Keep Alive</a> on the TCP/IP protocol, in SQL Server Configuration Manager</td>
<td><a href="https://learn.microsoft.com/en-us/archive/blogs/sql_protocols/understand-special-tcpip-property-keep-alive-in-sql-server-2005">30 seconds, one-second retransmission interval</a></td>
</tr>
<tr>
<td>MySQL</td>
<td>OS keepalive (<code>net.ipv4.tcp_keepalive_time</code>), and <code>wait_timeout</code></td>
<td>Two hours on Linux; eight hours</td>
</tr>
</tbody></table>
<ul>
<li><strong>Oracle <code>EXPIRE_TIME</code></strong> is dead connection detection. It probes every <em>n</em> minutes and closes the
connection when the client is gone, which ends the session and rolls its transaction back. Left at
<code>0</code>, you depend on the operating system's TCP keepalive, typically two hours. A single-digit number
of minutes is usual.</li>
<li><strong>Oracle <code>MAX_IDLE_BLOCKER_TIME</code></strong> ends a session that has been <strong>idle while blocking another
session</strong> for that long. A session running a long statement is never idle, so a long query or a
slow job is not a candidate. The only Quartz session it can reach is one idle between the
statements of a lock-holding transaction, which lasts milliseconds unless the process is paused; if
one is caught there, the commit fails and the store retries. A few minutes is a good backstop next
to <code>EXPIRE_TIME</code>.</li>
<li><strong>PostgreSQL:</strong> setting the keepalives makes the server notice a gone client on its own schedule.
<code>idle_in_transaction_session_timeout</code> ends a session idle inside an open transaction, which is
exactly the shape of a lock-holding ghost.</li>
<li><strong>SQL Server</strong> enables keep-alive on every connection, unlike the operating system default, so an
orphaned connection is usually dropped within a minute and this case rarely lasts long.</li>
<li><strong>MySQL:</strong> the dead session lives until the OS keepalive gives up or <code>wait_timeout</code> closes the idle
connection. Tune the keepalive: <code>innodb_lock_wait_timeout</code> covers the waiter, and nothing else
covers the holder.</li>
</ul>
<blockquote class="warn">
<p><strong>WARNING</strong>
<strong>Client-side keepalive is not a substitute.</strong> ODP.NET's <code>Keep Alive=true</code>, <code>(ENABLE=BROKEN)</code> in a
connect descriptor, and the client-side <code>EXPIRE_TIME</code> of newer clients help the <em>client</em> notice a
dead <em>server</em>. None of them frees a lock held by a session on the server, which is the direction
this failure runs in.</p>
</blockquote>
<h3 id="rehearsing-it">Rehearsing it</h3>
<p>Reproduce it before you need to:</p>
<ol>
<li>In a clustered node, put a breakpoint after the lock statement, or suspend the process.</li>
<li>Disable that machine's network adapter. Do not kill the process: that sends the reset that makes
the server clean up.</li>
<li>Every other node stops firing within one lock attempt. On 4.x, warning 3716 appears after
<code>LockWaitWarningThreshold</code> and the lock-wait histogram climbs.</li>
<li>With the server-side setting in place, the server drops the session, the lock is released and the
cluster resumes on its own.</li>
</ol>
<h2 id="the-misfire-sweep-times-out">The Misfire Sweep Times Out</h2>
<p><strong>Symptoms:</strong> <code>JobPersistenceException</code> with an inner timeout from the misfire handler, repeating every
minute; <code>Handling the first N triggers of M misfired triggers</code> in the log, never catching up; the
scheduler otherwise alive but firing late.</p>
<p><strong>Cause:</strong> the sweep does too much work per pass for the time it is allowed, or the query that finds
misfired triggers is scanning. Three settings and one index decide it.</p>
<p>The sweep runs on every node. Each pass starts with a <code>COUNT</code> that takes no cluster-wide lock, to avoid
paying for the lock when there is nothing to do:
<code>WHERE SCHED_NAME = ? AND MISFIRE_INSTR &lt;&gt; -1 AND NEXT_FIRE_TIME &lt;= ? AND TRIGGER_STATE = ?</code>.</p>
<ul>
<li><strong>4.x</strong> serves it from the acquisition index <code>IDX_QRTZ_T_NFT_ST</code> on
<code>(SCHED_NAME, TRIGGER_STATE, NEXT_FIRE_TIME ASC, PRIORITY DESC, MISFIRE_INSTR)</code>: two equalities, a
range, and <code>MISFIRE_INSTR</code> in the index so the <code>&lt;&gt; -1</code> never leaves it. 4.0 drops the second index,
<code>IDX_QRTZ_T_NFT_ST_MISFIRE</code>, that four dialects had
(<a href="https://github.com/quartznet/quartznet/issues/3656">#3656</a>): it led with <code>MISFIRE_INSTR</code>, compared
with <code>&lt;&gt;</code>, so it could not seek, and no measured optimizer picked it
(<a href="https://github.com/quartznet/quartznet/issues/3608">#3608</a>).</li>
<li><strong>3.x</strong> still ships <code>IDX_QRTZ_T_NFT_ST_MISFIRE</code> and sweeps from it.</li>
<li>A schema older than the <a href="#/database/schema-changes#version-3-20">3.20 index migration</a> has a
different index shape. On a large <code>QRTZ_TRIGGERS</code>, this query is where a slow database first shows.</li>
</ul>
<pre data-lang="csharp"><code>q.UsePersistentStore(s =&gt;
{
    s.UseSystemTextJsonSerializer();
    s.UseSqlServer(connectionString);

    s.ConfigureStore(options =&gt;
    {
        // A pass handles at most this many triggers, then commits. Lower it when the
        // sweep is timing out; the loop comes straight back for the rest.
        options.MaxMisfiresToHandleAtATime = 20;

        // How often the sweep runs. Defaults to MisfireThreshold.
        options.MisfireHandlerFrequency = TimeSpan.FromMinutes(1);

        // Applied to every statement the store issues, this one included.
        options.CommandTimeout = TimeSpan.FromSeconds(30);
    });
});</code></pre>
<p><strong>Resolution:</strong></p>
<ul>
<li><strong>Apply the current index set:</strong> <a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/3.20"><code>migrations/3.20</code></a>
on 3.x, or section 5 of <a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.0"><code>migrations/4.0</code></a>
on 4.x. This helps most and costs least.</li>
<li><strong>Lower <code>MaxMisfiresToHandleAtATime</code></strong> (default 20). It bounds one pass; the loop comes back for the
rest after a 50 ms pause, so a smaller number means more, shorter transactions, not less progress.</li>
<li><strong>Raise <code>CommandTimeout</code></strong> (<code>JobStore:CommandTimeout</code> in 4.x) if the statements are slow rather
than blocked. It applies to every statement the store issues, so a node waiting on the cluster-wide
lock also waits this long before it can fail and retry.</li>
<li><strong>Raise <code>MisfireThreshold</code></strong> if the schedule can tolerate more lateness. Fewer triggers cross the
line, so there is less to sweep.</li>
</ul>
<blockquote class="warn">
<p><strong>WARNING</strong>
<strong>A non-clustered scheduler's startup sweep is unbounded on purpose</strong>, on both versions. It handles
<em>every</em> misfired trigger in one pass, ignoring <code>MaxMisfiresToHandleAtATime</code>, so that a scheduler
starting after a long outage catches up before it fires. It is the pass most likely to time out on a
large schedule, and the batch size does not affect it; only the index and the timeout do. A clustered
scheduler has no such pass: its startup work is the first cluster check-in, which recovers fired
triggers rather than misfires, and the ordinary bounded sweep catches up afterwards.</p>
</blockquote>
<h2 id="clock-skew-between-nodes">Clock Skew Between Nodes</h2>
<p><strong>Symptoms:</strong> jobs run twice; a node logs
<code>This scheduler instance (…) is still active but was recovered by another instance in the cluster</code>;
nodes flip between <code>Alive</code> and <code>Failed</code> in the cluster listing with no matching outage.</p>
<p><strong>Cause:</strong> clustered failure detection compares a timestamp one node wrote with another node's clock.
A node whose clock runs ahead of a peer's by more than the slack writes off a healthy peer, releases
its acquired triggers and re-runs its recovery-requesting jobs while the peer is still executing them.</p>
<p><strong>The database's clock plays no part.</strong> <code>LAST_CHECKIN_TIME</code> holds the writing node's own clock
reading, and no SQL in the store asks the server for the time (no <code>GETDATE()</code>, <code>now()</code> or <code>SYSDATE</code>).
Setting the database server's clock does not fix this. Only the nodes' clocks agreeing with <em>each
other</em> matters, within the failed node's stored check-in interval plus the deciding node's check-in
misfire threshold.</p>
<p><strong>Resolution:</strong> run a time-synchronisation service on every node; ordinary NTP is orders of magnitude
inside the requirement. If you cannot guarantee that, or that the process gets CPU promptly (a
starved process shows the same symptom with a perfect clock), widen the window with
<code>quartz.jobStore.clusterCheckinMisfireThreshold</code>.</p>
<p><strong>What the written-off node does, on 4.x.</strong> A node that finds its own <code>QRTZ_SCHEDULER_STATE</code> row gone
on a check-in other than its first has been failed out by a peer. It:</p>
<ul>
<li>writes the row back; until then, the rest of the cluster does not see it;</li>
<li>logs the warning above (event id <code>3501</code>), plus one naming the peer that recovered it (<code>3515</code>), or
saying the peer cannot be named because more than one node has a state row and no row records who
recovered whom (<code>3516</code>);</li>
<li>counts the event on <code>quartz.cluster.recovery.trigger</code> with <code>quartz.cluster.recovered.instance.id</code>
set to its <strong>own</strong> instance id. Alert on that series: it is a node reporting that it was written
off while running. The count is 1, not a number of triggers; the peer's own measurement carries
that number under the same attribute.</li>
</ul>
<p>It does not recover its own fired triggers. The peer already released, rescheduled and deleted them,
so a second pass would schedule a second recovery trigger for a firing already being replayed.</p>
<p>On 3.x the node logs the warning and otherwise carries on. Neither version makes this <em>safe</em>: the
peer took over work from a process that is still running it, and only the clock fixes that. Rows
left in <code>ACQUIRED</code> by the same event clean themselves up; see
<a href="#/troubleshooting#triggers-stuck-in-acquired-state">Triggers Stuck in ACQUIRED State</a>.</p>
<p><a href="#/best-practices#clocks-in-a-cluster">Clocks in a cluster</a> has the arithmetic, the default window,
and why a pause matters more than an inaccurate clock. On 4.x,
<a href="#/quartz-4.x/operations#when-a-peer-takes-over">Operating a Cluster (4.x)</a> states the exact
predicate, and <code>IScheduler.QueryClusterNodes()</code> shows what each node believes about the others.</p>
<h2 id="misfire-handling">Misfire Handling</h2>
<p>A <strong>misfire</strong> is a trigger whose scheduled fire time passed without the job running. Causes: the
scheduler was shut down, no worker thread was free, or the system was under heavy load.</p>
<h3 id="how-it-works">How It Works</h3>
<ol>
<li>On startup, and periodically while running, Quartz finds triggers whose <code>NEXT_FIRE_TIME</code> is at or
before <code>now - misfireThreshold</code>.</li>
<li>It applies each misfired trigger's misfire instruction.</li>
</ol>
<p>The default misfire threshold is 60 seconds for a persistent store: <code>JobStore:MisfireThreshold</code> in
4.x, <code>quartz.jobStore.misfireThreshold</code> as a flat key on both versions.</p>
<p>The threshold instant itself counts as late. In 4.x the rule is the same everywhere: the in-memory
store, the persistent store's periodic sweep, and the single-trigger path a resumed or unblocked
trigger takes. On 3.x the persistent store's sweep uses strictly <em>before</em>, so a trigger due at exactly
<code>now - misfireThreshold</code> is misfired in memory and, for one tick, not in the database.</p>
<h3 id="misfire-instructions-by-trigger-type">Misfire Instructions by Trigger Type</h3>
<p>Quartz 4.x names the instructions on one enum per family (<code>SimpleTriggerMisfireInstruction</code>,
<code>CronTriggerMisfireInstruction</code> and so on). Quartz 3.x names the same values as constants under
<code>MisfireInstruction</code>, sometimes spelled longer.</p>
<table>
<thead>
<tr>
<th>Trigger Type</th>
<th>4.x</th>
<th>3.x</th>
<th>Behavior</th>
</tr>
</thead>
<tbody><tr>
<td><strong>SimpleTrigger</strong></td>
<td><code>FireNow</code></td>
<td><code>FireNow</code></td>
<td>Fire immediately, remaining repeat count unchanged</td>
</tr>
<tr>
<td></td>
<td><code>NowWithExistingCount</code></td>
<td><code>RescheduleNowWithExistingRepeatCount</code></td>
<td>Fire now, keep original repeat count</td>
</tr>
<tr>
<td></td>
<td><code>NowWithRemainingCount</code></td>
<td><code>RescheduleNowWithRemainingRepeatCount</code></td>
<td>Fire now, only remaining repeats</td>
</tr>
<tr>
<td></td>
<td><code>NextWithExistingCount</code></td>
<td><code>RescheduleNextWithExistingCount</code></td>
<td>Skip to next scheduled time, keep original count</td>
</tr>
<tr>
<td></td>
<td><code>NextWithRemainingCount</code></td>
<td><code>RescheduleNextWithRemainingCount</code></td>
<td>Skip to next scheduled time, remaining count</td>
</tr>
<tr>
<td><strong>CronTrigger</strong></td>
<td><code>FireAndProceed</code></td>
<td><code>FireOnceNow</code></td>
<td>Fire immediately once, then resume schedule</td>
</tr>
<tr>
<td></td>
<td><code>DoNothing</code></td>
<td><code>DoNothing</code></td>
<td>Skip missed firings, wait for next scheduled time</td>
</tr>
<tr>
<td><strong>RecurrenceTrigger</strong></td>
<td><code>FireAndProceed</code> (default)</td>
<td>—</td>
<td>Fire immediately once, then resume schedule</td>
</tr>
<tr>
<td></td>
<td><code>DoNothing</code></td>
<td>—</td>
<td>Skip missed firings, wait for next scheduled time</td>
</tr>
</tbody></table>
<p>Every family also has:</p>
<ul>
<li><code>IgnoreMisfires</code>: fires every missed firing, as fast as it can.</li>
<li><code>SmartPolicy</code>: the default. For <code>CronTrigger</code> and <code>RecurrenceTrigger</code> it fires once now and
resumes; for <code>SimpleTrigger</code> it depends on the repeat count.</li>
</ul>
<p><a href="#/best-practices#choosing-a-misfire-instruction-by-its-consequence">Choosing a misfire instruction</a>
covers which to pick.</p>
<h3 id="tuning">Tuning</h3>
<p>If triggers misfire often under normal load:</p>
<ul>
<li>Raise the thread pool size: <code>ThreadPool:MaxConcurrency</code> in 4.x, <code>quartz.threadPool.threadCount</code> as
a flat key on both versions.</li>
<li>Raise the misfire threshold if small delays are acceptable: <code>JobStore:MisfireThreshold</code> in 4.x,
<code>quartz.jobStore.misfireThreshold</code> as a flat key on both.</li>
<li>Spread high-frequency triggers across several scheduler instances with clustering.</li>
</ul>
<h2 id="job-deserialization-failures-after-refactoring">Job Deserialization Failures After Refactoring</h2>
<p><strong>Symptoms:</strong> after renaming a job class, changing its namespace or moving it to another assembly,
the scheduler throws <code>TypeLoadException</code> or <code>JobPersistenceException</code> on startup.</p>
<p><strong>Cause:</strong> <code>QRTZ_JOB_DETAILS.JOB_CLASS_NAME</code> stores the full type name, including namespace and
assembly. When the type moves, the stored name no longer resolves. The job's trigger goes to <code>ERROR</code>
rather than firing, because the failure is in <em>building</em> the job, not running it; see
<a href="#/best-practices#what-the-trigger-states-mean">What the trigger states mean</a>.</p>
<p><strong>Resolution: rewrite the stored name.</strong></p>
<pre data-lang="sql"><code>UPDATE QRTZ_JOB_DETAILS
SET JOB_CLASS_NAME = 'NewNamespace.NewClassName, NewAssembly'
WHERE JOB_CLASS_NAME = 'OldNamespace.OldClassName, OldAssembly';</code></pre>
<p>Run it during the deployment that renames the type. Afterwards, clear any triggers that reached
<code>ERROR</code> with <code>IScheduler.ResetTriggerFromErrorState</code>.</p>
<p><strong>Resolution: declare the rename (4.x).</strong> Map the old name to the new type, and every stored row
carrying the old name keeps resolving. This suits a rolling deployment: nodes still on the old build
write the old name while the new ones read it, so nothing needs rewriting while both run.</p>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UseTypeLoader(loader =&gt;
{
    // Old assembly-qualified name as stored, and the type it means now. Keep the entry until
    // every row that could carry the old name has been rewritten or has aged out.
    loader.Map("Acme.Jobs.NightlyReport, Acme.Jobs", typeof(NightlyRollupJob));
}));</code></pre>
<p>The same map binds from configuration, so a rename can ship in <code>appsettings.json</code> with the
deployment, without a rebuild:</p>
<pre data-lang="json"><code>{
  "Quartz": {
    "TypeLoader": {
      "Aliases": {
        "Acme.Jobs.NightlyReport, Acme.Jobs": "Acme.Jobs.NightlyRollupJob, Acme.Jobs"
      }
    }
  }
}</code></pre>
<p>How the map behaves:</p>
<ul>
<li><strong>Where it applies:</strong> wherever Quartz turns a <strong>string</strong> into a type at run time: a stored
<code>JOB_CLASS_NAME</code>, a job named in XML or JSON scheduling data, a <code>quartz.plugin.&lt;name&gt;.type</code> key.</li>
<li><strong>Where it does not:</strong> the flat keys naming a scheduler's own components (job store, thread pool,
serializer, lock handler, job factory, instance id generator, time provider, connection provider)
are resolved while the service collection is still being built, before any options exist, and are
<strong>not</strong> aliased. Each names a type in a file you can edit.</li>
<li><strong>Matching:</strong> a key matches the whole stored name, or the part before the comma that starts the
assembly. <code>Acme.Jobs.NightlyReport</code> covers any assembly spelling after it;
<code>Acme.Jobs.NightlyReport, Acme.Jobs</code> covers only that one.</li>
<li><strong>Validation:</strong> an alias whose target names no loadable type <strong>fails at startup</strong>, naming both
halves of the entry, rather than surfacing later as a <code>TypeLoadException</code> about the dead name.</li>
<li><strong>Scope:</strong> type loading is container-wide. A rename declared through any scheduler's builder applies
to every scheduler in the container.</li>
<li><strong>Nothing is written back.</strong> A job read under an aliased name keeps the old spelling in
<code>JOB_CLASS_NAME</code>. That makes the alias safe during a rollout, and makes the <code>UPDATE</code> above the way to
retire it eventually. Enable <code>Debug</code> logging for <code>Quartz.Impl.SimpleTypeLoader</code> to see whether
anything still hits an alias before you remove it.</li>
</ul>
<p><strong>Resolution: a type loader of your own (4.x).</strong> When the answer is not a table (a name resolved out of
a plugin's <code>AssemblyLoadContext</code>, or a naming scheme rather than a list), implement <code>ITypeLoader</code>, a
single method, and register it with <code>UseTypeLoader&lt;T&gt;()</code>:</p>
<pre data-lang="csharp"><code>/// &lt;summary&gt;
/// Resolves the type names stored in JOB_CLASS_NAME, translating the ones that have since moved.
/// &lt;/summary&gt;
public sealed class RenameAwareTypeLoader : ITypeLoader
{
    // Old assembly-qualified name as stored, new type. Keep an entry until every row that could
    // carry the old name has been rewritten or has aged out.
    private static readonly Dictionary&lt;string, Type&gt; renamed = new(StringComparer.Ordinal)
    {
        ["Acme.Jobs.NightlyReport, Acme.Jobs"] = typeof(NightlyRollupJob)
    };

    public Type? LoadType(string name)
    {
        if (string.IsNullOrEmpty(name))
        {
            return null;
        }

        if (renamed.TryGetValue(name, out Type? moved))
        {
            return moved;
        }

        // A name that cannot be resolved must throw rather than return null: Quartz only asks when
        // it already knows a type is required.
        return Type.GetType(name, throwOnError: true);
    }
}</code></pre>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt; q.UseTypeLoader&lt;RenameAwareTypeLoader&gt;());</code></pre>
<ul>
<li>It replaces the loader for the whole container, and the declared map with it: the map is read by
the loader Quartz ships.</li>
<li>It must <strong>throw</strong> for a name it cannot resolve. Quartz asks only when it knows a type is required,
so a <code>null</code> would fail later with nothing to point at. Return <code>null</code> only for a null or empty name.</li>
</ul>
<p>The loader Quartz ships also maps <strong>Quartz's own</strong> 3.x → 4.0 renames, logging a warning each time so
the configuration can be corrected:</p>
<ul>
<li><code>Quartz.Spi.*</code> as <code>Quartz.Extensibility.*</code></li>
<li><code>Quartz.Simpl.*</code> as <code>Quartz.Impl.*</code></li>
<li><code>Quartz.Job.*</code> as <code>Quartz.Jobs.*</code></li>
<li><code>Quartz.Plugin.*</code> as <code>Quartz.Plugins.*</code></li>
<li><code>Quartz.Listener.*</code> as <code>Quartz.Listeners.*</code></li>
<li>the job stores' old names (<code>JobStoreTX</code>, <code>JobStoreCMT</code>) and the assemblies merged into the core
package</li>
</ul>
<p><strong>Prevention:</strong></p>
<ul>
<li>Keep job class names and namespaces stable across releases.</li>
<li>To rename, declare the alias in the deployment that renames the type (4.x), and update the database
in a later one, once nothing hits the alias.</li>
<li>Name the type in one place: a <code>public static readonly JobKey</code> on the job class, and registration
through <code>AddJob&lt;T&gt;()</code> rather than a type-name string.</li>
</ul>
<h2 id="database-connection-issues">Database Connection Issues</h2>
<p><strong>Symptoms:</strong> <code>JobPersistenceException</code> with an inner <code>SqlException</code>/<code>NpgsqlException</code>, intermittent
"Couldn't obtain triggers" errors, or "Object cannot be cast from DBNull" errors.</p>
<p><strong>Common causes:</strong></p>
<ol>
<li><strong>Connection pool too small.</strong> The pool runs out under load.<ul>
<li>Minimum: thread pool size + 3.</li>
<li>Clustered setups need extra connections for cluster management.</li>
</ul>
</li>
<li><strong>Connection timeouts.</strong> The database is slow or the network unreliable.<ul>
<li>Set the store's <code>CommandTimeout</code> (<code>JobStore:CommandTimeout</code> in 4.x,
<code>quartz.jobStore.commandTimeout</code> from 3.22), not a connection-string keyword. It bounds every
statement the store issues and is the only setting that reaches the lock statement; not every
driver has a connection-string equivalent, and ODP.NET has none.</li>
<li>Check network latency between the scheduler and the database server.</li>
<li>If the statements are stuck rather than slow, and the whole cluster with them, see
<a href="#/troubleshooting#a-lock-held-by-a-connection-that-is-gone">A Lock Held by a Connection That Is Gone</a>.</li>
</ul>
</li>
<li><strong>Lock contention.</strong> Several scheduler instances compete for the same rows.<ul>
<li>Two schedulers share a name (<code>Scheduler:InstanceName</code>, or <code>quartz.scheduler.instanceName</code>) only
when they are meant to be one cluster, and then both must have clustering enabled.</li>
<li>Never point several non-clustered schedulers at the same tables (see
<a href="#/best-practices#one-name-per-cluster-one-id-per-node">Best Practices</a>).</li>
</ul>
</li>
</ol>
<h3 id="datasource-configuration-example">Datasource Configuration Example</h3>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    q.UsePersistentStore(s =&gt;
    {
        s.UseSystemTextJsonSerializer();
        s.UseSqlServer(connectionString);
        // Ensure your connection string has an adequate pool size
        // e.g., "...;Max Pool Size=25;"
    });
});</code></pre>
<h2 id="scheduler-in-web-environments">Scheduler in Web Environments</h2>
<h3 id="iis-app-pool-recycling">IIS App Pool Recycling</h3>
<p>By default IIS recycles and stops idle application pools, which stops the scheduler. Fixes:</p>
<ul>
<li><strong>IIS 8+:</strong> configure the site as "Always Running" with preload enabled. See
<a href="https://learn.microsoft.com/en-us/iis/get-started/whats-new-in-iis-8/iis-80-application-initialization">Application Initialization</a>.</li>
<li><strong>Use the hosted service integration</strong> (recommended), so Quartz follows the ASP.NET Core
application lifecycle:</li>
</ul>
<pre data-lang="csharp"><code>services.AddQuartz(q =&gt;
{
    // configure jobs and triggers
});
services.AddQuartzHostedService(q =&gt; q.WaitForJobsToComplete = true);</code></pre>
<ul>
<li><strong>Run a separate process.</strong> For critical scheduling, run the scheduler as a Windows Service or a
Linux systemd service instead of inside a web application.</li>
</ul>
<h3 id="graceful-shutdown">Graceful Shutdown</h3>
<p>To give jobs time to complete when the application shuts down:</p>
<pre data-lang="csharp"><code>services.AddQuartzHostedService(options =&gt;
{
    options.WaitForJobsToComplete = true;
});</code></pre>
<p>Jobs should check <code>IJobExecutionContext.CancellationToken</code> so they respond to shutdown promptly. See
<a href="#/best-practices#shutdown-has-a-deadline">Shutdown has a deadline</a> for the time limits.</p>
<h2 id="common-error-messages">Common Error Messages</h2>
<table>
<thead>
<tr>
<th>Error</th>
<th>Likely cause</th>
<th>Resolution</th>
</tr>
</thead>
<tbody><tr>
<td><code>ObjectAlreadyExistsException</code></td>
<td>Scheduling a job or trigger whose key already exists</td>
<td><code>scheduler.RescheduleJob()</code> to replace a trigger, or check first with <code>scheduler.Exists()</code> (3.x: <code>scheduler.CheckExists()</code>)</td>
</tr>
<tr>
<td><code>JobPersistenceException</code></td>
<td>Database error in a job store operation</td>
<td>Check connectivity, pool size and query timeouts</td>
</tr>
<tr>
<td><code>SchedulerException: Scheduler has been shutdown</code></td>
<td>Calling the scheduler after <code>Shutdown()</code></td>
<td>Fix the application's scheduler lifecycle</td>
</tr>
<tr>
<td><code>TypeLoadException</code> on job execution</td>
<td>Job class renamed or moved</td>
<td>Declare the rename (4.x) or update <code>JOB_CLASS_NAME</code> in <code>QRTZ_JOB_DETAILS</code>; see <a href="#/troubleshooting#job-deserialization-failures-after-refactoring">Job Deserialization Failures</a></td>
</tr>
<tr>
<td><code>JobExecutionException</code></td>
<td>Unhandled exception inside <code>IJob.Execute()</code></td>
<td>Catch it in the job; see <a href="#/best-practices#what-happens-when-a-job-throws">Best Practices</a></td>
</tr>
</tbody></table>
`
})
