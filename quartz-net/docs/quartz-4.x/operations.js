// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/operations", {
  ko: `<p><a href="#/quartz-4.x/tutorial/advanced-enterprise-features">클러스터링</a> ADO.NET 저장소를 가진 4.x 스케줄러를 위해. 클러스터를 구성하려면 클러스터링을 참조하십시오. 일정을 형성하는 결정에 대해서는 모범 사례를 참조하십시오. <a href="#/best-practices">↗ 권장 사항</a></p>
<h2 id="rolling-a-new-version-through-a-cluster">클러스터를 통해 새 버전을 롤링합니다</h2>
<h3 id="schema-first-then-nodes">Schema를 먼저 설명하고, 노드를 말합니다</h3>
<p><code>Quartz.NET</code>는 스키마를 무술하지 않습니다. <code>ProvisionSchema()</code> (<a href="#/quartz-4.x/tutorial/job-stores#creating-the-schema">JobStore:SchemaProvisioning = CreateIfMissing</a>)는 Quartz 테이블이없는 데이터베이스에 대한 신선한 설치 DD를 실행하고 테이블을 교체하지 않는 것을 하나에 아무것도하지 않습니다. 이 순서에서 배포:</p>
<ol>
<li><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations">database/migrations/</a>에서 마이그레이션을 적용: 데이터베이스의 버전과 대상 사이의 모든 폴더, ascending 순서.</li>
<li>노드를 한 번에 교체합니다.</li>
</ol>
<p>오래된 노드는 새로운 스키마를 허용한다. 새로운 노드는 오래된 것을 허용하지 않습니다. 마이그레이션은 다음과 같습니다.</p>
<ul>
<li>모든 문은 행동하기 전에 체크를, 그래서 스크립트는 두 번째 시간의 no-op이고 부분적으로 적용된 것은 재 실행될 수 있습니다. 예외는 SQLite의 <code>ADD COLUMN</code>이며, 조건이 없는 DDL입니다.</li>
<li>그들은 첨가제: 열 및 테이블 추가, 결코 떨어졌다 또는 좁은. 인덱스는 마이그레이션 제거 한 것 이다; 혼합 3.x와 4.0 창을 참조. <a href="#/quartz-4.x/operations#a-mixed-3-x-and-4-0-window">↗ 혼합 3.x 및 4.0 창</a></li>
</ul>
<p><strong>노드는 스키마에 대해 시작하지 않는 것을 거부합니다.</strong> 저장은 모든 테이블에 대해 <code>SELECT 1</code>을 실행하여 필요한 <code>SELECT &lt;column&gt; … WHERE 1 = 0</code> 각 칼럼에 대한 4.x는 테이블에 추가 3.x 이미 가지고. 누락된 것은 <code>SchedulerException: Database schema validation failed</code>로 실패하며, 실행하기 위해 마이그레이션 스크립트를 사용합니다.</p>
<ul>
<li>열이 결심되지 않은, 유형 또는 폭이 아닌지 확인합니다. 잘못된 손으로 만들어진 열은 여전히 그것을 묶는 첫 번째 문에 실패합니다.</li>
<li><code>JobStore:SchemaProvisioning = None</code>는 체크를 해제합니다. 좋은 이유가 없습니다.</li>
<li><code>CreateIfMissing</code>은 갭을 채우지 않습니다. Quartz 테이블 4.x가 생성되지 않은 데이터베이스 - 필요한 테이블이 존재하지만 3.x 스키마와 같은 필요한 열을 누락 - 거부되지 않습니다, 절반 완료. 누락된 테이블만 만들면, 그 시작을 시작으로, 스스로 검증되고 실행을 밝히게 합니다.</li>
</ul>
<blockquote class="warn">
<p><a href="https://github.com/quartznet/quartznet/tree/main/database/tables">database/tables/</a>의 신선한 설치 스크립트를 경고는 마이그레이션이 아닙니다. 각 방울 기존 Quartz 스키마를 다시 떨어 뜨릴 수 있습니다. 드롭 스위치 - SQL Server 및 <code>MySQL</code>, <code>DropDb</code>에 <code>@DropDb</code>는 다른 곳에서 파일을 기준으로 선언합니다. - 기본 <strong>1</strong>, 의미 드롭. <code>0</code>로만 생성합니다. SQLite에는 변수가 없습니다. <code>BEGIN DROP TABLES</code>와 <code>END DROP TABLES</code> 마커 사이에 블록을 삭제합니다.</p>
</blockquote>
<h3 id="replacing-the-nodes">노드를 해결하는 설명입니다</h3>
<p>스키마가 각 노드의 앞면을 한 번에 교체합니다. 각이 내려갑니다.</p>
<ul>
<li><strong>깨끗한 폐쇄는 예약을 다시 제공합니다.</strong> 스케줄링 루프가 멈추고 첫 번째를 기다립니다. 트리거는 인수했지만 실행가 <code>WAITING</code>에 다른 노드의 다음 패스를 위해 출시되지 않았으며 이미 투입 된 실행 된 실행가 떨어지지 않았습니다. 사망 과정도 하지 않습니다; 그것이 체크 인 복구에 대 한 기다릴 것.</li>
<li><strong>아직 기다릴 수없는 폐쇄는 할 수 있는지.</strong> 4.1 이후 그것은 몇 초 비행에서 실행을 제공 하 고 후 완료 작업 저장소 닫기 전에 보고, 나중에 완료는 거부 하 고 그것의 트리거 <code>BLOCKED</code>와 실행 <code>EXECUTING</code>을 나타. 창문이 닫힐 때 여전히 실행되는 작업은, 동료를 위해 회복합니다.</li>
<li>종료 중지가 다시 수 있습니다 (4.4, 기본값으로 해제). <code>ShutdownJobInterruption</code> 및 저장 <code>RecoverFiringsCancelledByShutdown</code>, 토큰에 중지 <code>RequestRecovery()</code> 작업은 복구 트리거로 저장되며, 동료는 체크 인 타임 아웃 이후 다음 인수에 실행됩니다. 종료 중지를 할 일을보십시오. <a href="#/quartz-4.x/how-tos/retrying-failed-jobs#a-job-a-shutdown-stops">↗ 종료 중지를 수행하는 작업 설명</a></li>
<li>클린 종료는 노드의 체크 인 행을 삭제합니다 (4.8). 실행가 더 큰 행을 남지 않는 노드는 <code>QRTZ_SCHEDULER_STATE</code> 행을 삭제하고 자동 핀을 해제하므로 동료는 아무것도 회복하고 이벤트 <code>3503</code>를 로그하지 않습니다. 실행를 떠난 노드는 다음과 같이 멈춥니다. 이 노드는 기본적으로 15초 후에 실패한 것으로, 추락처럼, 다른 노드에서 복구를 다시 실행하는 작업을 정확히 말했습니다. 모든 노드가 행을 유지하기 전에 각 노드는 각 노드가 <code>3503</code>를 끊어지게 멈췄습니다. <a href="#/best-practices#shutdown-has-a-deadline">WaitForJobsToComplete</a>를 사용하므로 노드가 종료 될 때 복구하지 않습니다.</li>
<li><strong>인스턴스 ID를 생성하는 노드는 다른 노드로 다시 나옵니다.</strong> 4.6 이후 모든 클러스터 노드는 <code>InstanceId</code> 세트가 없습니다. <code>GenerateInstanceId</code>는 호스트 이름과 타임스탬프를 사용하므로 각 재시작은 새로운 ID를 가져옵니다. 이전 실행 충돌 또는 왼쪽 실행 오래된 ID 아래 행을 유지, 클러스터 복구는 실패 노드의로 그것을 치료: 어느 노드가 그것을 복구하고 그것의 행을 삭제. 대시보드의 노드의 정체성, 실행열에 <code>INSTANCE_NAME</code>에서 <code>PREFERRED_NODE</code> 핀에서 배포를 생존하지 않습니다. - 컨테이너에 노드를 남을 수 있습니다. <a href="#/quartz-4.x/operations#naming-a-node-in-a-container">↗ 컨테이너에서 노드 이름 지정하기</a></li>
<li>변경된 일정은 각 노드(4.8)에서 승리합니다. 새로운 노드는 이전 노드를 트리거 할 수 있습니다. 대체로 그 인수를 취소: 오래된 노드는 오래된 트리거의 사본을 불지 않거나 다시 작성, 더 이상 보유하지 않는 아무것도로 이동. 다음 인수에 대체 실행, 그래서 개최 된 실행 시간은 아이들 기다리고까지 실행할 수 있습니다.</li>
<li>불평하지 않은 선언을 다시 승인하지 않는 (4.8). 상대 스케줄링을 통해, 시작은 저장된 트리거를 그대로 나타낸다. 시작은 실행 시간을 다시 놓지 않고 또 다른 노드가 실행을 덮지 않습니다. <a href="#/quartz-4.x/how-tos/rescheduling-jobs#what-a-start-keeps">↗ 시작할 때 유지되는 정보</a></li>
<li>Pruning은 하나의 버전 (4.9)을 실행하는 배포에 속합니다. <a href="#/quartz-4.x/how-tos/rescheduling-jobs#removing-what-the-code-no-longer-declares">PruneUndeclaredInGroups</a>을 사용하면 노드의 첫 시작은 소유 그룹에서 더 이상 이름을 지지 않습니다. 이전과 새로운 노드가 오버랩을 덮는 동안, 이전 노드의 시작은 새로운 코드가 제거된 것을 다시 저장하고, 다음 새로운 노드의 시작은 제거, <code>4034</code> 또는 <code>4035</code>로 기록된 각 제거. 다른 역할의 노드는 다른 그룹을 소유해야 합니다.</li>
</ul>
<h3 id="rolling-4-3-to-4-4">4.3에서 4.4 회전</h3>
<p><a href="#/quartz-4.x/tutorial/job-stores#execution-history-in-the-database">UseExecutionHistory()</a>과 함께 저장하는 것은 모두 할 수 있습니다. <a href="#/database/schema-changes#version-4-4">4.4/add_execution_outcome_&lt;db&gt;.sql</a>를 먼저 실행하십시오. 4.3 노드는 열과 테이블을 무시합니다.</p>
<table>
<thead>
<tr>
<th>롤의 동안</th>
<th>무슨 일이 일어나는지</th>
<th>Do</th>
</tr>
</thead>
<tbody><tr>
<td>4.3 노드가 청소합니다.</td>
<td>모든 4.3 노드는 단일 <code>Retention</code>보다 오래 연속적으로 삭제합니다.</td>
<td>압연하기 전에 4.3 노드에서 가장 긴 나이에 <code>Retention</code>을 올리십시오. 4.4 노드가 유지됩니다.</td>
</tr>
<tr>
<td>4.3 노드가 선출됩니다.</td>
<td>체크 인 행 수. 가장 낮은 라이브 ID가 있지만 4.4 노드는 패스를 건너 뛰기 : 더 짧은 나이 없음, <code>MaxEntriesPerJob</code> 없음</td>
<td>아무것도; 4.4 스윕은 노드가 교체 될 때 재개</td>
</tr>
<tr>
<td>일 당 상태</td>
<td>카운트는 4.4 노드만 기록됩니다. 4.3 노드는 상태 행을 쓰지 않습니다.</td>
<td>롤에서 시작으로 <code>RunCount</code> 및 <code>FailureCount</code>를 읽습니다.</td>
</tr>
<tr>
<td>4.3 행</td>
<td><code>RESULT</code>: 그들은 <code>SUCCEEDED</code> 플래그로 읽고 필터와 나이는 말한다</td>
<td>아무것도</td>
</tr>
</tbody></table>
<h3 id="rolling-4-5-to-4-6">4.5에서 4.6로 롤링</h3>
<p>schema가 변경되지 않습니다. 실행 그룹이 시계에 아무것도 없다는 클러스터 만: <a href="#/quartz-4.x/tutorial/execution-groups#routing-which-node-serves-a-group">↗ Routing 노드는 그룹을 제공합니다</a></p>
<table>
<thead>
<tr>
<th>롤의 동안</th>
<th>무슨 일이 일어나는지</th>
<th>Do</th>
</tr>
</thead>
<tbody><tr>
<td>4.5 노드가 최대</td>
<td>각 그룹을 제공합니다: 그룹 4.6 노드는 여전히 실행을 거부</td>
<td>refusal에 의존하기 전에 4.5 노드를 롤</td>
</tr>
<tr>
<td>4.5 노드가 실행을 붓습니다.</td>
<td>그것은 모든 불이 쇠고기, 제공 또는 아닙니다, 그래서 4.6 노드의 상태 검사는 그것을 위로하고있는 동안 비수기 그룹을 볼 수 없습니다</td>
<td>아무것도; 독서는 마지막 4.5 노드가 사라지면 신뢰할 수 있습니다.</td>
</tr>
<tr>
<td>4.6 노드가 그 역사를 뒤에 쓰게 됩니다. <a href="#/quartz-4.x/tutorial/job-stores#write-behind">↗ 뒤에 쓰기</a></td>
<td>행과 상태 업데이트는 4.5 노드가 쓰입니다. 4.5 노드가 겹을 다시 바꾸는 플러시입니다.</td>
<td>아무것도</td>
</tr>
</tbody></table>
<h3 id="a-mixed-3-x-and-4-0-window">혼합 3.x 및 4.0 창</h3>
<p>3.x에서 업그레이드하면 필수 4.0 마이그레이션을 의미하며 노드를 대체하므로 3.x 및 4.0 노드는 롤아웃 중에 테이블의 한 세트를 공유합니다. 자체를 계획 : 다른 트리거를 해제하지 않고 다른 사람이 잃거나 다른 때문에 시작을 거부합니다. <a href="#/database/schema-changes#version-4-0">↗ 버전 4.0</a></p>
<table>
<thead>
<tr>
<th>지역 설명</th>
<th>창문 중 규칙</th>
</tr>
</thead>
<tbody><tr>
<td>캘린더</td>
<td>3.x 노드에서만 작성합니다.</td>
</tr>
<tr>
<td>Serializer</td>
<td>JSON을 모두 설명하고, 같은 serializer.</td>
</tr>
<tr>
<td>Newtonsoft의 <code>Dictionary&lt;string, string&gt;</code> 작업 데이터</td>
<td>3.x 노드만 작성하거나 문자열로 저장</td>
</tr>
<tr>
<td><code>schema_30_to_40_indexes_&lt;db&gt;.sql</code></td>
<td>마지막 3.x 노드가 사라진 후 실행합니다.</td>
</tr>
<tr>
<td>재량 정책과 함께 Triggers</td>
<td>3.x 노드에서 재개하지 않습니다.</td>
</tr>
<tr>
<td>Cluster-scoped 실행 제한, 작업 유형 배당</td>
<td>사용할 수 없는 것과 같이 취급합니다.</td>
</tr>
<tr>
<td>Paused 작업 그룹</td>
<td>일시 중지, 재시작 및 일정 한 버전에서</td>
</tr>
</tbody></table>
<p><strong>왜 핵심 보유:</strong></p>
<ul>
<li><strong>3.x 노드는 migrated schema에 대해 작동합니다.</strong> 마이그레이션은 열과 하나의 테이블을 추가하고 옵션 인덱스 만 제거합니다. 3.x의 <code>INSERT</code> 문은 열을 명명하므로 새로운 <code>PREFERRED_NODE_AUTO NOT NULL DEFAULT 0</code>는 기본이 걸립니다. <code>MISFIRE_ORIG_FIRE_TIME</code>, <code>EXECUTION_GROUP</code>, <code>PREFERRED_NODE</code> 및 <code>PREFERRED_NODE_AUTO</code>의 경우 3.x 프로브가 시작되고 그 기능을 켜십시오.</li>
<li>둘 다 동일한 저장한 항해를 이용합니다: 트리거 국가 (<code>WAITING</code>, <code>ACQUIRED</code>, <code>EXECUTING</code>, <code>COMPLETE</code>, <code>BLOCKED</code>, <code>PAUSED</code>, <code>PAUSED_BLOCKED</code>, <code>ERROR</code>, <code>DELETED</code>), 일시 정지 모든 감적, 트리거 유형 신분자 (<code>SIMPLE</code>, <code>CRON</code>, <code>CAL_INT</code>, <code>DAILY_I</code>, <code>RECUR</code>, <code>BLOB</code>; 3.18), 자물쇠 이름 및 체크에서 <code>RECUR</code>. 작업 데이터는 아래와 같은 JSON입니다.</li>
<li>두 가지는 동일한 코디네이션 코드를 사용합니다. 실패는 (그래서 각 판단과 다른 복구), 인수 비교 및 스왑, 스칼프 노드의 자신의 행과 노드 친화 핀 스토리지에 범위를 갖는 스칼-acquired 스윕.</li>
</ul>
<p><strong>Calendars.</strong> 이 틈 비용 발포. 4.0는 <code>WeeklyCalendar</code>과 <code>MonthlyCalendar</code>를 하루 이름과 숫자로 작성합니다 (3.x: 위치 boolean 배열) 및 <code>DailyCalendar</code> <code>RangeStart</code> / <code>RangeEnd</code> (3.x : <code>RangeStartingTime</code> / <code>RangeEndingTime</code>). 4.0은 두 모양을 읽습니다. 3.x는 자체 만. 클러스터링 저장소는 달력 캐시를 건너 뛰기 때문에 3.x 노드는 모든 인수 패스에 실패합니다.</p>
<ul>
<li>노드 두 개로 구성된 3.20 클러스터에서 측정한 결과, 4.0 노드가 <code>AddCalendar</code>를 한 번 호출하자 두 3.x 노드 모두 <code>Couldn't retrieve calendar: Could not deserialize JSON</code> 오류를 각각 초당 약 60줄씩 기록했습니다. 1분이 되기 전에 약 1,630줄이 쌓였고 백오프가 적용된 뒤 20초에 한 번으로 줄었습니다. 해당 캘린더를 사용하는 트리거는 18초 늦게 실행됐습니다. 운영 장애로 이어질 수 있습니다.</li>
<li>기존 행은 안전합니다. 4.0 노드에서 <code>AddCalendar</code>만 손상됩니다.</li>
<li>수리: 3.x 프로세스에서 달력을 다시 작성합니다. 오류는 쓰기에서 중지하고 불분명 처리는 불분명한 실행를 잡습니다.</li>
</ul>
<p><strong>Serializer.</strong> 4.0는 <code>quartz.serializer.type = binary</code>을 시작으로 거부하므로 3.x 노드가 이진 작업 데이터를 썼는 클러스터는 롤아웃 전에 JSON으로 이동해야 합니다.</p>
<p>Newtonsoft의 문자열 사전. 4.0은 항상 System.Text.Json과 같은 일반 객체로 <code>Dictionary&lt;string, string&gt;</code> 값을 쓰입니다. 3.x는 Json.NET 유형 이름을 썼습니다. 문자열 사전은 serializers 모두 동일한 방법을 작성합니다. 3.x의 Newtonsoft 리더는 4.0의 양식을 읽을 수 없으며 Json.NET <code>JObject</code>를 반환합니다. 작업 데이터와는 달리, System.Text.Json 클러스터는 비범죄입니다. <a href="#/quartz-4.x/migration-guide#a-string-dictionary-is-written-the-same-way-by-both-serializers">↗ 문자열 사전은 serializers 모두에 의해 동일한 방법을 기록</a></p>
<p><strong>Indexes.</strong> Run <code>schema_30_to_40_upgrade_&lt;db&gt;.sql</code> now: it is additive and safe during the window. Run <code>schema_30_to_40_indexes_&lt;db&gt;.sql</code>, 이는 인덱스를 정렬, 마지막 3.x 노드가 사라지면. 그것은 방울:</p>
<table>
<thead>
<tr>
<th>데이터베이스</th>
<th>인덱스 파일이 3.x가 떨어졌다는 것</th>
</tr>
</thead>
<tbody><tr>
<td>SQL Server</td>
<td>Eight: <code>IDX_QRTZ_T_G_J</code>, <code>IDX_QRTZ_T_N_STATE</code>, <code>IDX_QRTZ_T_N_G_STATE</code>, <code>IDX_QRTZ_T_NEXT_FIRE_TIME</code>, <code>IDX_QRTZ_T_NFT_ST_MISFIRE</code>, <code>IDX_QRTZ_T_NFT_ST_MISFIRE_GRP</code>, <code>IDX_QRTZ_FT_G_J</code>, <code>IDX_QRTZ_FT_G_T</code></td>
</tr>
<tr>
<td>MySQL, Oracle, Firebird</td>
<td><code>IDX_QRTZ_J_GRP</code>, <code>IDX_QRTZ_J_REQ_RECOVERY</code>, <code>IDX_QRTZ_T_JG</code>, <code>IDX_QRTZ_FT_JG</code>, <code>IDX_QRTZ_FT_TG</code> 등 두 개의 불 지수와 8 개의 더 많은</td>
</tr>
<tr>
<td>PostgreSQL, SQLite</td>
<td>2: <code>IDX_QRTZ_J_REQ_RECOVERY</code> 및 <code>IDX_QRTZ_T_NEXT_FIRE_TIME</code>. 네이터는 불 인덱스를 만들었습니다.</td>
</tr>
</tbody></table>
<ul>
<li>열 4.x의 쿼리 사용으로 인한 교체. 존재할 경우, 두 개의 떨어졌다 인덱스는 3.x에 의해만 읽습니다: <code>IDX_QRTZ_T_NFT_ST_MISFIRE_GRP</code>은 4.x가 부과하지 않고 3.x의 문헌을 봉사하고, 3.x는 <code>IDX_QRTZ_T_NFT_ST_MISFIRE</code>에서 무화한 청소를 실행합니다. 4.0 더 이상 생성되지 않습니다 (<a href="https://github.com/quartznet/quartznet/issues/3656">#3656</a>).</li>
<li><code>PostgreSQL</code> 및 SQLite : 파일 방울과 <code>IDX_QRTZ_T_NFT_ST</code>을 다시 생성, 두 버전 모두에 인수; 두 개의 문 사이 3.x 노드가 전체 트리거 테이블을 스캔합니다.</li>
<li><strong>Firebird</strong>는 3.x 인수 인덱스를 유지하므로 불확실한 인덱스에만 기다립니다.</li>
<li>그것을 일찍 휴식 아무것도: 3.x 스캔을 찾는 데 사용, 큰 일정에 그것의 불 청소 시간을 만들 수 있습니다. 두 파일 감시 및 재 실행할 수 있습니다.</li>
</ul>
<p><strong>관련 기사</strong> <code>RETRY_POLICY</code>과 <code>RETRY_ATTEMPT</code>는 4.x 열이므로 3.x 노드에 실패한 작업은 재조합되지 않으며 시도 수는 사전에하지 않습니다. 3.x는 삭제 된 <code>IScheduler.RescheduleJob</code>를 구현하고 이름을 열지 않도록 3.x에서 재조합하는 것이 정책을 제거합니다. 3.x의 트리거 <code>UPDATE</code>는 열을 혼자 나타낸다, 그래서 일시 중지, 삭제 및 발포는 안전합니다.</p>
<p><strong>실행 제한.</strong> A 4.0 노드는 <code>EXECUTION_GROUP</code>의 <code>QRTZ_FIRED_TRIGGERS</code> 행을 계산하여 <code>ExecutionLimitScope.Cluster</code> (4.x 전용)을 구현합니다. 열 3.x는 불 트리거에 쓰지 않습니다. 모든 3.x 발포는 ungrouped로 계산합니다: 제한된 그룹의 천장은 그것을 놓고 ungrouped 물통은 위탁됩니다, 그래서 제한이 throttled 일 수 없는 그룹. Per-node 제한은 비범죄입니다. 작업 유형 배당은 4.x-only이며 노드당: 3.x 노드는 4.0 노드가 거부되는 작업 유형이 실행됩니다. <a href="#/quartz-4.x/how-tos/custom-job-store#excluding-job-types-from-acquisition">↗ 인수로부터 작업 유형</a></p>
<p>일시적인 작업 그룹. <code>QRTZ_PAUSED_JOB_GRPS</code>은 4.x 전용입니다. 두 버전은 트리거 상태에 동의하지만, 실행을 결정하는 것은, 그래서 어느 쪽에서 작동을 포장하지만, 기록적인 편익 :</p>
<ul>
<li>3.x 노드가 사용한 그룹은 기록되지 않습니다. <code>JobGroup.Paused</code>는 4.0 노드에서 <code>false</code>라고 합니다.</li>
<li>4.0에 의해 일시 중지 된 그룹은 3.x가 중단되거나 취소 된 것을 말한다. 4.0은 트리거가 실행되는 동안 그것을 일시적으로 일시적으로 사용.</li>
<li>기록된 그룹에서 작업에 대한 <strong>4.0</strong> 노드 저장소를 트리거 <code>PAUSED</code>; <strong>3.x</strong> 노드 저장소는 <code>WAITING</code>로 나뉩니다.</li>
</ul>
<p>롤아웃 후 테이블을 재구성합니다.</p>
<h4 id="what-has-not-been-established">설치되지 않은 것</h4>
<p>이 발견은 두 가지 지점을 읽는에서 온다. 이 저장소의 아무것도 테스트 두 버전에 대한 하나의 스키마, 아니 릴리스는 유효성 검사, 및 자바 Quartz의 문서는 그것을 커버하지 않습니다. 창은 위의 규칙에서 실행되지만 지원되는 꾸준한 상태는 아닙니다. 짧은 상태로 유지하십시오.</p>
<p>롤링 백은 마이그레이션이 첨가제이기 때문에 작동합니다 : 3.x 노드는 4.0 스키마에 대해 시작합니다. re-running <a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/3.20">migrations/3.20</a>에 의해 인덱스 파일의 방울을 다시 넣어, 3.x 노드에서 다시 쓰기 어떤 캘린더 a 4.0 노드가 쓴.</p>
<h2 id="naming-a-node-in-a-container">컨테이너에서 노드 이름 지정하기</h2>
<h3 id="what-the-default-gives-you-and-what-it-does-not">기본적으로 당신에게 제공, 그리고 그것이 아닙니다</h3>
<p><code>InstanceId</code>는 리터 <code>NON_CLUSTERED</code>에 기본적으로 기본값입니다. 노드는 인스턴스 ID에 의해 자체 체크인 행과 발포를 인식하므로, 두 노드는 하나의 멤버로서 하나의 행동을 공유하므로, 다른 행을 자체로 치료합니다. 이 기능을 감지하지 않습니다. 노드가 다른 사람이 구성 된 것을 볼 수 없습니다.</p>
<p>클러스터링된 스케줄러는 ID를 derive해야 합니다. 4.6, <code>UseClustering()</code>, <code>quartz.jobStore.clustered</code> 및 <code>JobStore:Clustering:Enabled</code>는 <code>GenerateInstanceId</code>를 설정할 때 <code>InstanceId</code>를 켭니다. 명시적으로 설정하면 다음을 읽습니다.</p>
<pre data-lang="csharp"><code>q.ConfigureScheduler(options =&gt;
{
    options.InstanceName = "orders";
    options.GenerateInstanceId = true;
});</code></pre>
<ul>
<li><code>GenerateInstanceId</code>는 등록 된 <code>IInstanceIdGenerator</code>를 실행합니다. 기본 호스트 이름을 플러스 고해상도 타임 탬프로 반환합니다. 해당 플랫 키는 <code>quartz.scheduler.instanceId = AUTO</code>입니다.</li>
<li>클러스터링 저장소만 생성기를 호출합니다. 클러스터링을 통해 id는 <code>NON_CLUSTERED</code>을 설정하는 것을 말합니다.</li>
<li>기본적으로는 독특하지만 안정적이지 않습니다. 타임스탬프는 같은 호스트 이름과 컨테이너 사이에 충돌을 방지하지만, 모든 재시작은 새로운 정체성입니다.</li>
</ul>
<p>안정되어 있는 ID는을 위해 사정합니다:</p>
<ul>
<li><strong>Node affinity</strong>: 더 이상 존재하지 않는 id에 덧붙여진 트리거는 아무도에 덧붙입니다.</li>
<li>배포를 통해 노드를 상관: 대쉬보드 클러스터 페이지, <code>FireInstance.SchedulerInstanceId</code>, <code>quartz.scheduler.id</code> 속성을 매 스팬과 로그 범위에 담긴다.</li>
<li>검사 테이블을 손으로 읽고 같은 기계를 명명하기 위해 어제의 행을 기대합니다.</li>
</ul>
<h3 id="taking-the-id-from-the-pod">팟에서 id를 가지고</h3>
<p>쿠버네티스에서는 <a href="https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/">StatefulSet</a> 및 <strong>Downward API</strong>를 사용합니다. <strong>StatefulSet</strong>는 pods <code>$(statefulset name)-$(ordinal)</code>이라는 이름을 붙이고, pod는 다른 노드에 재조정될 때 이름을 지도록 합니다. 이름을 주사하고 인스턴스 ID로 사용하십시오.</p>
<pre data-lang="yaml"><code>env:
  - name: POD_NAME
    valueFrom:
      fieldRef:
        fieldPath: metadata.name</code></pre>
<pre data-lang="csharp"><code>// POD_NAME comes from the Downward API: fieldRef fieldPath: metadata.name. On a StatefulSet
// that is "&lt;set&gt;-&lt;ordinal&gt;", which the same replica gets back after a restart.
string? podName = Environment.GetEnvironmentVariable("POD_NAME");

services.AddQuartz(q =&gt;
{
    q.ConfigureScheduler(options =&gt;
    {
        options.InstanceName = "orders";

        if (podName is { Length: &gt; 0 })
        {
            options.InstanceId = podName;
        }
        else
        {
            // Nothing injected the pod name — a developer's machine, or a manifest that has
            // not been updated. Fall back to a generated id, which is unique but not stable.
            options.GenerateInstanceId = true;
        }
    });

    q.UsePersistentStore(store =&gt;
    {
        store.UseSqlServer(connectionString);
        store.UseSystemTextJsonSerializer();
        store.UseClustering();
    });
});</code></pre>
<ul>
<li><code>else</code> 분기는 ID가 없을 때의 <code>UseClustering()</code> 동작을 재현합니다. 따라서 파드 이름을 읽는 곳에서 이전 매니페스트나 로컬 실행 이미지에 적용되는 대체 동작을 확인할 수 있습니다.</li>
<li><code>metadata.uid</code>을 사용하지 마십시오. 같은 이름으로 다시 생성 된 포드는 새 UID를 가져옵니다. 팟 이름을 피는 churn는.</li>
<li><code>quartz.scheduler.instanceId = SYS_PROP</code>은 환경 변수 <code>quartz.scheduler.instanceId</code> 또는 <code>quartz.scheduler.instanceIdGenerator.systemPropertyName</code> 이름을 읽는 발전기를 선택합니다. 3.x 구성 파일에 대한 존재; 4.x에서, 코드를 읽고 <code>InstanceId</code>을 할당, 또한 당신은 fallback을 작성 할 수.</li>
</ul>
<h3 id="when-two-pods-report-the-same-host-name">두 개의 pods가 동일한 호스트 이름을보고 할 때</h3>
<p>위험 사례는 호스트 이름에서 파생 된 고유하지 않은 호스트 이름입니다.</p>
<ul>
<li>배포 팟 이름, 그래서 호스트 이름, 임의의 suffix를 수행: pod 당 고유, 모든 재시작에 새로운.</li>
<li>두 개의 팟은 <code>hostNetwork: true</code> ( 노드의 호스트 이름에 대한 팟이) 아래 동일한 이름을보고, 또는 <code>spec.hostname</code>를 대신하여 리터럴으로 설정하면됩니다.</li>
<li><code>Quartz.NET</code>의 기본 발전기는 배회로로 인해 모두 살아납니다. <code>quartz.scheduler.instanceIdGenerator.type</code>을 통해 지명 된 호스트 이름 전용 발전기는 호스트 이름 변경되지 않습니다. <code>hostNetwork</code>가 휴식하는 기계 당 하나의 스케줄러에 대해 의미한다.</li>
</ul>
<p>두 멤버가 정체성을 공유하면서 각 노드는 다른 's fired-trigger rows를 자체로 취급합니다. 다시 시작 후 노드의 첫 번째 체크 인은 다른 노드를 실행하는 데 여전히 실행되고 <code>[DisallowConcurrentExecution]</code>은 실행중인 작업에 대해 유지 중지합니다.</p>
<h2 id="check-in-node-states-and-failover">Check-in, 노드 상태 및 실패</h2>
<h3 id="what-a-check-in-is">체크 인이 무엇인지</h3>
<p>각 노드는 <code>QRTZ_SCHEDULER_STATE</code>에 행을 쓰고, 각 <code>CheckinInterval</code> (기본적으로 7.5 초)를 타임 스탬프를 업데이트합니다. 노드와 리더 사이의 심박수는 없습니다. 한 노드는 썼고, 자신의 시계로 그것을 비교하여 읽을 때 다른 것을 판단합니다. <a href="#/quartz-4.x/operations#why-there-is-no-leader">↗ 왜 지도자가 없다</a></p>
<ul>
<li>첫 번째 체크인은 <code>Start()</code>에서 발생, 실행 전에. 노드의 이전 행을 실패한 인스턴스로 취급하므로, 마지막 실행이 다시 회복된 후 어느 쪽이든. 마지막으로 실행된 <code>InstanceId</code>만 충돌하거나 실행를 왼쪽으로 멈춰서, 깨끗한 종료가 삭제된 이후 (4.8). 생성 된 ID의 마지막 실행은 실패한 동료로 회복됩니다. 한 번 과시.</li>
<li>나중에 체크 인은 타임 탬프를 업데이트하고 실패한 동료를 찾습니다. 클러스터 전체 잠금을 가지고있을 때만.</li>
<li><strong>저장된 체크 인 간격은 한 번 썼습니다.</strong> <code>CHECKIN_INTERVAL</code>은 줄이 삽입될 때 설정됩니다. <code>LAST_CHECKIN_TIME</code>만 업데이트됩니다. <code>CheckinInterval</code>가 줄이 삭제될 때까지 오래된 값을 광고하는 것을 바꾸는 안정된 인스턴스 ID를 가진 노드는: 깨끗한 폐쇄 (4.8) 또는 복구로, 충돌 및 재시작에 의해, 삭제됩니다. 클러스터의 간격을 넓힐 때, 각 노드를 깨끗한 종료로 다시 시작합니다. 행을 유지 하는 노드는 한 번 선언 된 때까지 오래된 값을 광고.</li>
<li>체크 인 실패는 비소로 기록됩니다 : <code>RetryableActionErrorLogThreshold</code> 연속 실패 당 1 회 라인, <strong>4</strong> 기본으로. 아래 데이터베이스는 당신이 기대할 수 있는 줄의 1/4을 생산합니다.</li>
</ul>
<h3 id="when-a-peer-takes-over">동료가 넘을 때</h3>
<p>노드는 과거에 실패한 경우, 노드의 자신의 시계를 결정한다:</p>
<pre data-lang="text"><code>  peer's last check-in timestamp
+ max(peer's stored check-in interval, time since this node last checked in)
+ this node's CheckinMisfireThreshold</code></pre>
<ul>
<li>기본적으로 (두 번째 간격 7.5 초)는 동료의 마지막 타임스탬프 후에 약 15 초입니다.</li>
<li>중간 용어는 false verdicts에 대해 보호한다 : 분의 보조금에 대한 자신의 체크 인 루프에서 멀리있는 노드는 각 동료의 분을 slack, 그래서 데이터베이스 아웃은 다른 모든 죽은을 선언하는 첫 번째 노드 백과 함께 끝나지 않습니다.</li>
</ul>
<p><strong>창 내부의 판사된 노드 retries.</strong> 실패한 체크 인은 나머지 시간마다 반으로 회복됩니다. 각 시도는 <code>DbRetryInterval</code>보다 결코 늦지 않습니다. 기본적으로 약 11.25, 13.1, 14.1 및 14.5 초 마지막 행 후. 창이 닫는 후에만 시도 사이 <code>DbRetryInterval</code>를 다시 합니다. 임계 값보다 데이터베이스 blip 단축기는 노드의 행이 아니라 몇 가지 오류 줄을 요합니다.</p>
<ul>
<li>4.1 1이 전체 <code>DbRetryInterval</code>을 무시하고 마지막 후 다음 행 22.5 초를 썼다, 동료가 신뢰를 멈춘 후 7.5 초 (#3777).</li>
<li>윈도우 내부의 실패가 보고될 때만 재량할 수 있습니다. 15초간 연결한 연결 시도는 timeout이 실패한 시간에 의해 창을 보냈다; 그 문턱이 무엇인지.</li>
</ul>
<p>환경의 최악의 일시적 인 일시적 인 일시 중지 위에 <code>CheckinMisfireThreshold</code>을 설정하십시오. 15 초는 긴 쓰레기 수집 일시 정지보다 단축되며 메모리 보존 유지 보수를위한 30 초 Azure 문서보다 30 초 동안 작동하며 시간 동기화없이 기계의 시계 스쿠우보다 - <a href="#/best-practices#clocks-in-a-cluster">클러스터의 시계</a>를 참조하십시오.</p>
<p>테이크아웃:</p>
<ol>
<li>실패한 노드의 인수 트리거를 해제합니다.</li>
<li>의 일정 복구 트리거는 그 작업이 요청한 복구를 중단 한 실행;</li>
<li>실행가 더 큰 행의 나머지를 삭제;</li>
<li>노드 친화 핀을 자동으로 주장;</li>
<li>체크 인 행을 삭제합니다.</li>
</ol>
<p>불 트리거 행이 왼쪽이 마지막 두 개의 자체 (4.8)이 아니라, 그 후로 끝나는 노드는 다음과 같습니다. 이벤트 <code>3522</code>은 왼쪽 말한다; <code>3523</code>, <code>3524</code> 및 <code>3525</code>는 왜 종료가 행을 유지했는지 말한다.</p>
<p><code>[DisallowConcurrentExecution]</code> 작업 복구는 첫 번째 탐지에 다시 개최됩니다, 체크 인을 놓은 노드가 여전히 그것을 실행 할 수 있기 때문에. 아무것도 다시 열리지만 실패한 노드의 행은 stale timestamp로 유지되므로 <code>Failed</code>가 사라지지 않도록 유지한다.</p>
<h3 id="when-the-node-that-was-taken-over-is-still-running">아직 실행되지 않은 노드가 될 때</h3>
<p>이수는 틀릴 수 있습니다: , 통용된 콘테이너 또는 드리핑 시계는 썼던 작업 노드를 얻을 수 있습니다. 노드는 다음 체크 인에서 찾을 수 있습니다. <code>QRTZ_SCHEDULER_STATE</code> 행이 사라질 때. It:</p>
<ul>
<li>다시 한번 다시 기록합니다. 그 후 동료가 그것을 알지 못하고 <code>QueryClusterNodes()</code>을 다른 노드에서 목록이 아닙니다.</li>
<li>경고를 기록: <code>This scheduler instance (…) is still active but was recovered by another instance in the cluster</code> (event id <code>3501</code>), 그 후 하나는 동료를 명명 (<code>3515</code>) 또는 그것을 할 수 없습니다 (<code>3516</code>). 피어는 상태 행과 다른 노드일 때만 명명할 수 있습니다. 스키마는 누구를 복구하는 기록이 아닙니다.</li>
<li><code>quartz.cluster.recovery.trigger</code>에서 <code>quartz.cluster.recovered.instance.id</code>로 이벤트를 자신의 인스턴스 ID로 설정합니다. 복구된 노드에 경고 = "이 노드가 실패한 것으로보고 노드. 그것은 1을 계산; 동료의 자신의 측정은 얼마나 많은 발포가 걸렸다가.</li>
<li><strong>자체 실행기를 복구하지 않습니다.</strong> 이미 출시 된 동료는 트리거 액세스 잠금에서 삭제하고 재개했습니다. 다시 복구는 이미 재생되는 실행를 위해 두 번째 복구 트리거를 일정하게 할 것입니다.</li>
</ul>
<p>이 노드는 여전히 유해합니다. 동료는 여전히 이 노드를 작동하기 시작했으며 <code>[DisallowConcurrentExecution]</code>은 클러스터가 회복 된 것을 피하기 위해 영광을 가하지 않습니다. 원인을 수정, 거의 항상 시계 또는 일시 중지 — 시계 Skew 사이 Nodes. <a href="#/troubleshooting#clock-skew-between-nodes">↗ Nodes 사이 클럭 스쿠</a></p>
<h3 id="reading-the-cluster">클러스터를 읽는 설명</h3>
<p><code>IScheduler.QueryClusterNodes()</code>은 각에 verdict와 노드를 나열하므로 복구 스윕을 사전 처리하는 것과 같은 두 가지는 불멸할 수 없습니다.</p>
<table>
<thead>
<tr>
<th>국가</th>
<th>의미</th>
</tr>
</thead>
<tbody><tr>
<td><code>Alive</code></td>
<td>체크인은 체크아웃이 종료됩니다.</td>
</tr>
<tr>
<td><code>Overdue</code></td>
<td>체크 인을 놓았습니다. 일반적으로 로드 중; 과도한 노드에서 복구되지 않습니다.</td>
</tr>
<tr>
<td><code>Failed</code></td>
<td>위의 경계를 붙여. 노드에 의해 다음 체크 인 패스는 작업이 끝나고 더 이상 나열되지 않은 후 행을 삭제합니다.</td>
</tr>
</tbody></table>
<ul>
<li>건강한 장애는 <code>Failed</code>만큼 노드를 간략히 보여줍니다.</li>
<li>몇 분 동안 <code>Failed</code>을 유지 하는 노드는 swept가 되지 않습니다.: 다른 노드가 실행되고 클러스터 관리자가 데이터베이스에 갇혀 있지 않다는 것을 확인 합니다.</li>
<li>동일한 목록은 <a href="#/quartz-4.x/packages/http-api#cluster-nodes">HTTP API</a>에서 <code>GET {ApiPath}/schedulers/{name}/nodes</code>이며, 각 노드의 <code>Acquired</code> 및 <code>Executing</code> 카운트를 추가하는 <a href="#/quartz-4.x/packages/dashboard">대시보드</a>의 클러스터 페이지입니다.</li>
<li><code>GET {ApiPath}/schedulers</code>은 모든 스케줄러 프로세스가 알 수 있도록, 등록을 포함한 아무것도 내장되어 있지 않은 스케줄러가 존재하지 않는 한에서 말할 수 없습니다.</li>
</ul>
<h3 id="every-process-over-one-store">각 프로세스를 하나의 저장소에</h3>
<p>저장을 저장하는 동일한 방법 위에 모든 프로세스에, 노드 및 관리자 프로세스는 다음과 같습니다: 하나의 함수 모두 호출. 차이점은 무엇, 그리고 무엇 Quartz 말한다:</p>
<table>
<thead>
<tr>
<th>설치하기</th>
<th>그것은 다를 때</th>
<th>Quartz 말한다</th>
</tr>
</thead>
<tbody><tr>
<td>클러스터링을 설명합니다. 노드에.</td>
<td>클러스터가 없는 노드는 체크인 행과 잠금을 프로세스에 쓰지 않습니다. 클러스터 노드의 인수 트리거를 초기화하고, 인-Flight 실행를 삭제합니다. 클러스터 노드의 첫 번째 체크 인은 복제로 실행됩니다.</td>
<td>클러스터 노드가 이름(event <code>3527</code>)에 체크하는 동안 시작을 거부합니다. 실행하면, 그런 노드(4.11)당 <code>3529</code>로 한 번 로그합니다.</td>
</tr>
<tr>
<td>Clustering, <code>UseClusterObserver()</code>과 관리자 프로세스</td>
<td>아무것도, 이후 4.11: 관찰자는 클러스터링되는 데이터베이스와 잠금. 이전에는 프로세스에 고정되지 않은 관찰자, 그리고 그 글은 노드와 직렬화되지 않았습니다.</td>
<td>—</td>
</tr>
<tr>
<td>Scheduler 이름</td>
<td>모든 문은 이름에 스코어입니다. 다른 이름의 프로세스는 빈 일정을 읽고, 일정은 어디에도 실행되지 않습니다.</td>
<td>그 이름 아래는 아무것도 관찰자, 데이터베이스는 다른 이름을 보유하면서 <code>3531</code>는 (4.11)를 명명</td>
</tr>
<tr>
<td><code>StoreJobDataAsStrings</code></td>
<td>그 위에 처리, 그것을 끄고, 손으로 번호를 boolean을 문자열로 작성된지도를 읽고, <code>Dictionary&lt;string, string&gt;</code>과 같은 객체를 붙이는지도를 읽을 수 없습니다: 트리거는 <code>ERROR</code> 저장됩니다. 그것을 끄고, 그것을 작성한지도를 읽고, 작업은 숫자를 기대하는 문자열을 가져옵니다. <a href="#/quartz-4.x/tutorial/job-stores#storing-job-data-as-strings">문자열로 작업 데이터를 저장합니다.</a></td>
<td><code>3065</code>, 한 번 저장, 문자열에 대 한; <code>3026</code> 또는 <code>3064</code>, 설정 및 항목 이름을 명명, 지도에 대 한 그것을 읽을 수 없습니다</td>
</tr>
<tr>
<td>일련제: System.Text.Json 또는 Newtonsoft</td>
<td>둘 다 일 데이터 맵에 대해 동일한 JSON을 작성합니다. 번호 Newtonsoft는 다시 <code>long</code>입니다.</td>
<td>—</td>
</tr>
<tr>
<td>표 접두사에</td>
<td>두 개의 접두사는 테이블의 두 세트, 두 개의 스케줄러입니다.</td>
<td>—</td>
</tr>
</tbody></table>
<p>마지막으로 체크 인 행을 이름으로 찾습니다. 노드에서 몇 초 전에 중지 될 수 있습니다. 클러스터가 판단 될 때까지 기다리십시오. 체크 인, 간격 및 <code>CheckinMisfireThreshold</code>, 기본값에서 15 초가 <code>3526</code>로 기록됩니다. 5분 간격으로 노드가 5분 간격으로 기다렸다. 5분 정도의 노드가 나오지 않을 때 노드를 다시 복구하기 때문에 임계값이 대기된다. 이 시계의 앞을 각인 한 행은 한 간격과 임계값을 위해 기다립니다. 앞서 나타날 줄은 그 시작을 거부하고, 스케줄러는 <code>Created</code>를 유지하므로 노드가 사라지면 다시 시작할 수 있습니다. 시작 비용 전에 lapsed 행 아무것도. 최근 행이 충돌한 노드가거나, 이 사람이 과거에 클러스터를 잡은 것을 알기 때문에, 옹호적인 수를 갖는 것은 물론입니다.</p>
<p>시작이 기다립니다 동안, 스케줄러는 여전히 <code>Created</code>이므로 상태 검사 보고서는 건강하지 않습니다 : "창조하지만 결코 시작되지 않음"(일정에 따라 애플리케이션은 스스로 시작합니다). <code>AwaitApplicationStarted = false</code> 및 <code>StartDelay</code>가없는 호스팅 서비스는 호스트의 자신의 시작 내부를 기다리고 있으므로 호스트의 전체 대기 블록을 시작하므로 <code>HostOptions.StartupTimeout</code>에 대한 계산이 설정되면 계산합니다. 4.11 이후, 애플리케이션을 기다릴 스케줄러 옆에; 전에, 그런 시작은 배경에. 대기가 시작을 취소하는 시간 : 그것은 아무것도 설정하고 다시 시작 할 수 있습니다. 호스팅 서비스는 취소 된 시작을 실패로 취급하므로 호스트는 스케줄러 <code>Created</code>과 함께 시작하고 실행합니다. <code>4038</code>로 기록되지 않으며 상태 검사의 무소한 것은 이렇게 말합니다. 기본적으로 호스트가 시작된 후 대기 실행을 시작합니다. 다른 노드의 행 lapses까지 대기가 지속됩니다. 가장 체크 인 간격과 <code>CheckinMisfireThreshold</code>의 마지막 체크인 후, 기본값에서 15 초. 행이 성공하지 못하면 대기 중, 시작은 볼 수없는 마감시에 진행되며, 경고에서 이벤트 <code>3533</code>로 이렇게 말한다.</p>
<p>거부된 시작은 <code>SchedulerException</code>을 던지고, 오류에서 이벤트 <code>3527</code>를 로그하고, 스케줄러 <code>Created</code>를 나타낸다. 아무것도 그것을 retries. 스케줄러를 시작한 것에는 어떤 모습이 달려있다.</p>
<table>
<thead>
<tr>
<th>에 의해</th>
<th>당신이 볼 수있는 것</th>
</tr>
</thead>
<tbody><tr>
<td><code>AddQuartzHostedService()</code>, <code>AwaitApplicationStarted</code> (기본값)에</td>
<td>이 애플리케이션은 스케줄러없이 실행됩니다. 호스트가 시작된 후 실행하고 배경에 실패한 후, 복구가 실패한 시작으로. Event <code>3527</code>, 그런 다음 <code>4038</code> 오류에서 스케줄러를 이름을 붙이고 예외를 운반하고 상태 검사의 건강에 대한 : "창조하지만 결코 시작되지 않음"</td>
</tr>
<tr>
<td><code>StartFailureBehavior = StopHost</code>과 동일하게</td>
<td><code>3527</code> 및 <code>4038</code>, <code>4039</code> : 호스트 정지, 모든 스케줄러를 종료하고, 그 정지는 예외를 던지고, <code>RunAsync</code>는 던져서 프로세스가 비제로 종료합니다. <a href="#/quartz-4.x/packages/hosted-services-integration#when-a-scheduler-fails-to-start">스케줄러가 시작할 때</a></td>
</tr>
<tr>
<td><code>AddQuartzHostedService()</code>, <code>AwaitApplicationStarted = false</code>와 함께</td>
<td>호스트는 예외로 시작하지 못합니다.</td>
</tr>
<tr>
<td><code>Start()</code> 통화</td>
<td>예외 사항</td>
</tr>
</tbody></table>
<p>클러스터 노드를 복구하거나 같은 클러스터 설정을 모든 프로세스를 중지합니다. 그런 다음 프로세스를 다시 시작하거나 <code>Start()</code>을 호출하십시오. 거부 된 시작은 아무것도 설정하지 않습니다. 그래서 다음 하나는 실패 한 시작 후, 전체에서 실행됩니다. 대기 중의 시작 취소는 취소이며, 다음 시작은 너무 짧습니다. 한 번 폐쇄는 스케줄러와 끝납니다. 호스팅 서비스에서 실패한 시작은 없습니다. 정지 또는 스케줄러를 종료하는 애플리케이션 인 호스트는 <code>4038</code>가 없어서 <code>StopHost</code>는 호스트를 중지하지 않습니다. <a href="#/quartz-4.x/operations#a-start-that-fails">↗ 실패한 시작</a></p>
<h3 id="why-there-is-no-leader">왜 지도자가 없다</h3>
<p>모든 노드는 모든 클러스터 전체를 실행하고, 각 노드는 한 번에 실행하는 안전하지만. 리더는 선거와 실패 격차를 추가하고, 더 안전한 것을 만들 것입니다.</p>
<table>
<thead>
<tr>
<th>의무</th>
<th>모든 노드에서 안전합니다</th>
</tr>
</thead>
<tbody><tr>
<td>Check-in</td>
<td>각 노드는 <code>QRTZ_SCHEDULER_STATE</code> 행만 쓰입니다.</td>
</tr>
<tr>
<td>실패 노드 복구</td>
<td><code>STATE_ACCESS</code> 아래에서 실행하고 실패한 행을 다시 읽어보십시오. 첫 번째 노드는 복구합니다. 다음은 아무것도 찾을 수 없습니다.</td>
</tr>
<tr>
<td>Misfire 취급</td>
<td><code>TRIGGER_ACCESS</code> 아래 핸들링을 통해 한 번에 한 번 실행하고 나중에는 트리거를 다시 발견합니다. 노드 핸들을 올리기만 하면 그룹이 역할을 합니다. <a href="#/quartz-4.x/tutorial/execution-groups#routing-which-node-serves-a-group">↗ Routing 노드는 그룹을 제공합니다</a></td>
</tr>
<tr>
<td>Stale-acquisition 스윕</td>
<td>각 노드는 자체 <code>ACQUIRED</code> 행만 릴리즈합니다.</td>
</tr>
<tr>
<td>Interrupt 릴레이</td>
<td>요청은 실행의 자신의 <code>QRTZ_FIRED_TRIGGERS</code> 행에 작성되며, 실행된 노드만 읽습니다.</td>
</tr>
<tr>
<td>Execution-history 청소</td>
<td>삭제는 idempotent입니다.</td>
</tr>
</tbody></table>
<p>한 개의 의무는 하나 노드에서 실행되며, 안전에 대해 오히려 작업을 저장합니다. 실행-history 청소는 가장 낮은 인스턴스 ID (<a href="#/quartz-4.x/operations#who-sweeps-the-execution-history">아래</a>)와 라이브 노드에서 작동합니다.</p>
<p>정확히 하나의 노드에서 뭔가를 실행하려면:</p>
<ul>
<li>일정에서 작업: Quartz 작업을 합니다. 각 실행 시간은 클러스터의 한 노드에 실행; <code>[DisallowConcurrentExecution]</code> 다음을 겹쳐서 실행을 유지.</li>
<li>하나의 활성 프로세스 : 외부 리더 선거에서 실행. <a href="#/quartz-4.x/how-tos/external-leader">↗ 외부 리더 선출 방식으로 실행하기</a></li>
</ul>
<h3 id="who-sweeps-the-execution-history">누가 실행 역사를 청소하는 것</h3>
<p><a href="#/quartz-4.x/tutorial/job-stores#execution-history-in-the-database">UseExecutionHistory()</a>로, 클러스터의 역사를 한 노드 트리밍합니다. 각 패스 노드가 <code>QRTZ_SCHEDULER_STATE</code>를 읽고, 실제 행이 인스턴스 ID가 나디게 자신의 것보다 패스를 건너 뛰기 전에.</p>
<table>
<thead>
<tr>
<th>Question</th>
<th>답변</th>
</tr>
</thead>
<tbody><tr>
<td>라이브</td>
<td><code>LAST_CHECKIN_TIME + 2 × max(CHECKIN_INTERVAL, 7.5 s)</code>이 과거에 있지 않다는 것</td>
</tr>
<tr>
<td>누가 청소</td>
<td>가장 낮은 인스턴스 ID와 라이브 노드, ordinally 비교</td>
</tr>
<tr>
<td>행이 없습니다 ( 클러스터링되지 않음, SQLite).</td>
<td>모든 노드 스윕</td>
</tr>
<tr>
<td>더 스윕터가 중지합니다.</td>
<td>2개의 체크 인 간격은 순서 청소에 있는 다음 노드를 나중에 씁니다</td>
</tr>
<tr>
<td>Skipping</td>
<td>Debug, event <a href="#/quartz-4.x/log-events">3163</a>에서 한번 로그</td>
</tr>
</tbody></table>
<ul>
<li>잠금 행이 없고, 시도 잠금이 없습니다. 각 생각 두 노드는 가장 낮은 삭제 같은 행을 생각한다; 삭제는 불쾌합니다.</li>
<li>노드는 역사 행을 작성한 후 자체를 무시합니다. 즉, 인스턴스 ID를 어떻게 배우는지 알아봅니다.</li>
</ul>
<h2 id="what-the-tables-are-telling-you">테이블이 당신에게 말하는 것</h2>
<h3 id="fired-triggers-backlog-or-leak">Fired 트리거 backlog 또는 누출</h3>
<p><code>QRTZ_FIRED_TRIGGERS</code> 행은 트리거가 인수되면, 실행가 발생했을 때 업데이트되며, 실행가 완료되면 삭제됩니다. 건강한: 행 수는 concurrency를 추적하고, 가장 오래된 행은 당신의 가장 긴 실행 일 보다는 더 오래된 없습니다.</p>
<p>성장은 두 가지 중 하나입니다; 행의 나이는 그들에게 출발을 알려줍니다.</p>
<ul>
<li><strong>Backlog</strong>: 많은 행, 모든 젊은, 라이브 노드를 통해 확산. 더 많은 작업은 클러스터 끝보다 도착. 용량을 추가하거나 일정을 축소; 이것은 데이터베이스 문제가 아닙니다.</li>
<li>누출 : 나이가 들지 않는 행.<ul>
<li>오래된 <code>EXECUTING</code> 행은 결코 돌려받지 않는 작업입니다 (비동기 호출은 걸려, unawaited task), 노드는 여전히 그것을 보유합니다.</li>
<li>오래된 <code>ACQUIRED</code> 행은 트리거가 예약되어 결코 불이 켜지지 않습니다. stale-acquired 케이스, swept는 자동으로. <a href="#/troubleshooting#triggers-stuck-in-acquired-state">↗ ACQUIRED State의 Triggers Stuck</a></li>
<li>클러스터를 더 이상 목록이 나판이 아닌 행을 id. Orphans는 노드의 첫 번째 체크 인에서만 swept이므로 달에 클러스터를 올라 놓지 않았으므로 그에 대해 살펴본 적이 없습니다.</li>
</ul>
</li>
</ul>
<p><code>IScheduler.QueryFireInstances</code>은 SQL없이이 모든 답변을, 인스턴스 ID에 노드 목록에 합류 :</p>
<pre data-lang="csharp"><code>List&lt;ClusterNode&gt; nodes = await scheduler.QueryClusterNodes();
HashSet&lt;string&gt; known = nodes.Select(node =&gt; node.InstanceId).ToHashSet(StringComparer.Ordinal);

// State = null lists reservations as well as executions; the default lists executions only.
PagedResult&lt;FireInstance&gt; firings = await scheduler.QueryFireInstances(new FireInstanceQuery
{
    State = null,
    Take = 500
});

DateTimeOffset cutoff = timeProvider.GetUtcNow().AddHours(-1);

foreach (FireInstance firing in firings.Items)
{
    // A row whose node is no longer listed is a leak: no peer will recognise it as its own,
    // and only a node's first check-in sweeps firings with no scheduler-state row behind them.
    if (!known.Contains(firing.SchedulerInstanceId))
    {
        logger.LogWarning(
            "Firing {FireInstanceId} of {Trigger} belongs to {Node}, which the cluster no longer lists.",
            firing.FireInstanceId, firing.TriggerKey, firing.SchedulerInstanceId);
    }
    else if (firing.FireTimeUtc &lt; cutoff)
    {
        logger.LogWarning(
            "Firing {FireInstanceId} of {Trigger} has been {State} on {Node} since {FireTime}.",
            firing.FireInstanceId, firing.TriggerKey, firing.State, firing.SchedulerInstanceId,
            firing.FireTimeUtc);
    }
}</code></pre>
<p>여전히 살아 있는 노드의 stale <code>EXECUTING</code> 행을 지우려면 노드가 다시 시작하십시오. 첫 번째 체크 인은 자신의 왼쪽을 복구합니다. 다른 것은 라이브 노드의 행을 청소하지 않습니다. 노드는 실행중인 것에 대한 권한을 부여합니다.</p>
<h3 id="nothing-is-firing">아무것도 겨냥하고 있습니다</h3>
<p>가게가 다시 잡고 결코 인수되지 않았으므로 <code>QRTZ_FIRED_TRIGGERS</code>에 없습니다. 대시보드에서 4.9에서 트리거의 페이지는 트리거의 체크를 실행합니다. 왜 그것을 피하지 않습니까?. 손으로, 이 순서에서 검사하십시오: <a href="#/quartz-4.x/packages/dashboard#why-isn-t-it-firing">↗ 왜 그것을 뽑지 않습니까?</a></p>
<ol>
<li>대기. <code>IScheduler.Status</code>은 이렇게 말합니다. 상태 검사 보고서는 degraded, unhealthy, HTTP 프로브가 건강으로 읽을 수 없기 때문에 ASP.NET 코어 맵이 200로 분류되기 때문에 - Aspire how-to. <a href="#/quartz-4.x/how-tos/aspire">↗ Aspire에서 Quartz 실행하기</a></li>
<li>일시적으로 파동된 그룹. 파싱은 재시작에 따라 내구성이 있습니다.<ul>
<li><code>QRTZ_PAUSED_TRIGGER_GRPS</code>는 일시적인 트리거 그룹을 보유하고, 1로 저장되는 트리거는 <code>PAUSED</code>를 저장합니다.</li>
<li><code>QRTZ_PAUSED_JOB_GRPS</code> ( 새로 4.x)는 일시적인 작업 그룹을 보유하므로 <code>JobGroup.Paused</code> 및 <code>GET …/jobs/groups?paused=true</code>는 올바르게 응답하고 재시작을 살아남습니다. 3.x는 작업의 트리거를 그 순간에 일시적으로 포착하여 작업 그룹을 일시 중지하고 아무것도 기록합니다.</li>
<li>4.x에, 트리거는 일시적인 작업 그룹에 있는 일을 위해 나중에 저장됩니다 <code>PAUSED</code>, 일시적인 트리거 그룹을 위해 입니다. 3.x에서, 작업 그룹을 포장하는 것은 트리거만 가지고, 그리고 그 후 추가 작업이 불.</li>
<li>사건 도중에 그룹 일시 중지하고 재시작하지 않는 것은 일반적이고 침묵하는 원인입니다. 두 대쉬보드 목록은 깃발을 보여줍니다.</li>
</ul>
</li>
<li><strong>모든 트리거는 또는 오류로 차단됩니다.</strong> <code>BLOCKED</code>: 동일한 <code>[DisallowConcurrentExecution]</code> 작업의 또 다른 실행는 실행됩니다 — 위에 누출을 참조하십시오. <code>ERROR</code>: 작업은 내장되지 않을 수, 구성 루트 실패, 또는 그것의 실행는 연속에서 5 번 실패 — 실행에 실패하는 트리거를 참조하십시오. 원인을 수정하고 <code>ResetTriggerFromErrorState</code>로 맑게합니다. 트리거 상태는 무엇을 의미합니까? <a href="#/quartz-4.x/operations#a-trigger-that-fails-to-fire">↗ 불에 실패하는 트리거</a> <a href="#/best-practices#what-the-trigger-states-mean">↗ 트리거 상태가 의미하는 것</a></li>
<li><strong>잘못된 테이블.</strong> 잘못된 <code>JobStore:TablePrefix</code>은 올바른 데이터베이스에 연결되며, 테이블이 존재하는 때문에 빈 테이블 세트를 찾아, 스키마 검증을 통과하고, 건강하고 실행을보고 아무것도. 4.x는 하나의 경우 경고를 기록합니다. - 다른 접두사와 데이터베이스를 공유하는 두 개의 스케줄러 -하지만, 별도의 테이블 세트가 합법적이기 때문에 오류가 없습니다. 단일식식 케이스를 감지할 수 없습니다. 테이블의 행을 계산하기 때문에, 스케줄러는 실제로 포인트입니다.</li>
</ol>
<h2 id="backup-and-restore">백업 및 복원</h2>
<p>Quartz 테이블을 나머지 애플리케이션의 데이터베이스, 같은 일정과 같은 복구 포인트에 백업; 그들은 특별한 치료가 필요하지 않습니다. 복원은 관리해야, 테이블 기록 때문에 배포 된 시스템은 실행되는.</p>
<ul>
<li>모든 노드를 복원하기 전에 중지하고 나중에 시작하십시오. 라이브 노드는 그렇지 않으면 자신의 메모리보다 오래된 저장을 볼 수 있습니다.</li>
<li><strong>시점에서 복원은 작업의 기록을 복원, 작동하지 않습니다.</strong><ul>
<li>백업이 왼쪽으로 다시 트리거. <code>PREV_FIRE_TIME</code> 압연 된 밤 일 다시 밤; <a href="#/best-practices#assume-the-job-will-run-more-than-once">idempotent</a> 작업은 걱정하지 않습니다.</li>
<li>Fired-trigger rows는 이미 완료된 발포를 위해 다시 왔습니다. swept까지, 클러스터는 그 작업을 실행하고 <code>[DisallowConcurrentExecution]</code>은 작업 키를 보유합니다. 노드를 정리하기: 각 노드의 첫 번째 체크 인은 자체 행을 복구하고, 같은 패스의 orphans로 swept되는 인스턴스 ids의 행을 수행한다.</li>
<li>복구 포인트가 사라지면, 한 오프 트리거를 포함한 어떤 것이 뭔가에 응답으로 만든 애플리케이션을 트리거. 그 사정이 있다면, 그 근원에서 재분할 수 있습니다.</li>
</ul>
</li>
<li>일정을 충성하는 것은 일정을 재조립합니다. <code>AddJob</code> 및 <code>AddTrigger</code>를 <code>AddQuartz</code> 또는 스케줄링 데이터 파일에 포함시키거나, 일정은 소스 제어에 있으며 모든 시작에 적용됩니다.<ul>
<li><code>SchedulingOptions.OverwriteExistingData</code>은 기본적으로 시작되므로 복원 후 시작하면 선언 된 작업을 가져오고 코드가 말하는 것을 다시 트리거하고 백업 만 실행 상태를 커버해야 합니다.</li>
<li><code>SchedulingOptions.ExistingTriggers = Keep</code> (4.11)로 시작은 다시 선언하고 백업으로 각 복원 트리거를 나타냅니다. 백업에서 트리거가 생성됩니다. 작업자가 변경되는 것을 계속하십시오. <a href="#/quartz-4.x/how-tos/rescheduling-jobs#keeping-what-an-operator-changed">↗ 연산자가 변경되는 것을 계속</a></li>
<li>스케줄링 데이터 파일은 <code>SchedulingOptions</code>이 아닌 자체 처리 지침을 따릅니다. <a href="#/quartz-4.x/configuration/json#processingdirectives">↗ ProcessingDirectives</a></li>
</ul>
</li>
<li>필요 없음: <code>QRTZ_LOCKS</code> 행, 잠금 핸들러가 누락 될 때 쓰기. Quartz 데이터베이스 밖에서 상태를 유지.</li>
</ul>
<h2 id="timeouts-and-transient-failures">Timeouts 및 일시적인 실패</h2>
<h3 id="commandtimeout">CommandTimeout</h3>
<p><code>JobStore:CommandTimeout</code>는 잠금 핸들러의 행 잠금을 포함하여 모든 문 저장소 문제를 경계. 설정하지 않고, 각 문은 ADO.NET 공급자의 기본값을 30 초마다 가져옵니다. 과도한 상속이 없습니다. 각 문은 클러스터의 나머지를 잠글 수 있습니다.</p>
<pre data-lang="csharp"><code>q.UsePersistentStore(store =&gt;
{
    store.UseSqlServer(connectionString);
    store.UseSystemTextJsonSerializer();
    store.UseClustering();

    store.ConfigureStore(options =&gt;
    {
        // Every statement the store issues, the lock handler's included. Left unset it is
        // whatever the provider gives a new command, usually 30 seconds.
        options.CommandTimeout = TimeSpan.FromSeconds(15);

        // A deadlock or a dropped connection is retried this many times, this far apart.
        options.MaxTransientRetries = 3;
        options.TransientRetryInterval = TimeSpan.FromSeconds(1);

        // How long the misfire loop backs off after a failure that was not transient — a
        // database that is down rather than busy — and the check-in loop once a failed
        // check-in has spent the window its peers give it.
        options.DbRetryInterval = TimeSpan.FromSeconds(15);
    });
});</code></pre>
<ul>
<li>어떤 값을 결정: 노드는 명령이 실행될 때까지 잠금 일정을 해제하지 않고 중단 된 동료 뒤에 <code>QRTZ_LOCKS</code>에 차단. Shorter는 빠른 실패와 재시동으로 긴 축을 회전; 너무 짧은 이동 바쁜 데이터베이스를 재시동 폭풍으로.</li>
<li>ADO.NET은 전체 초를 계산하고 Quartz 라운드를 - <code>00:00:01.500</code>은 2 초로 적용됩니다. 하위 초 값이 <code>0</code>를 돌리기 때문에 모든 공급자가 "wait forever"로 읽습니다.</li>
<li><strong>동료가 멈추지 않는다.</strong> 노드의 네트워크가 차단되는 동안 잠금을 유지하면서 서버는 세션을 유지하고, 트랜잭션을 열고, 잠금을 열지 않기 때문에, 리셋이 도달하지 않기 때문입니다. Quartz은 다른 세션의 잠금을 해제 할 수 없습니다, 그래서 타임 아웃은 모든 클라이언트가 할 수 있습니다; 서버 측 설정은 죽은 세션을 종료 - Gone은 데이터베이스 당 반감기가 모두 연결에 의해 잠금을 해제. <a href="#/troubleshooting#a-lock-held-by-a-connection-that-is-gone">↗ Gone이 연결에 의해 잠금을 해제합니다</a></li>
<li>Oracle에서는 세션 레벨 DML 잠금 대기 시간 제한이 없습니다. 잠금 문에서 대기 시간 제한을 넣으십시오. <code>SelectWithLockSql</code> 종료 <code>FOR UPDATE WAIT 20</code>, <code>ORA-30006</code>로 실패하고 외부에서 취소하는 대신 서버에서 대기를 종료합니다.</li>
</ul>
<p><strong>경고 3716에 경고.</strong> 잠금 대기가 켜지면 <code>JobStore:LockWaitWarningThreshold</code> (30 초 기본적으로 <code>null</code>가 꺼짐)가 한 번 경고 3716를 기록하여 잠금을 남길 때 대기가 너무 멀리서 요리스너. 블록된 문이 아무것도 인상하기 때문에 노드의 유일한 신호입니다. 모든 취득은 <code>quartz.jobstore.lock.wait.duration</code>, 태그 <code>quartz.jobstore.lock</code> (<code>TRIGGER_ACCESS</code> 또는 <code>STATE_ACCESS</code>)에 측정됩니다.</p>
<h3 id="what-counts-as-transient">일시적 오류 판단 기준</h3>
<p>일시적인 실패는 <code>MaxTransientRetries</code>배 (기본값 3), <code>TransientRetryInterval</code>의 부 (기본값 1 초)를 retried. 4.x에 따라서 의미:</p>
<ul>
<li>예외 체인에서 <code>TimeoutException</code>을 어디에서</li>
<li>드라이버의 자신의 <code>DbException.IsTransient</code></li>
<li>클래스 <code>40</code> ("전환 롤백")의 SQLSTATE : <code>40001</code> 직렬화 실패, <code>PostgreSQL</code>의 <code>40P01</code> deadlock 검출, <code>40002</code>를 제외하고 클래스의 나머지, 동시에 동일한 실패하는 스트레이너드 제약 위반. 4.x 만. <code>IsTransient</code>가 잘못되는 드라이버를 잡습니다. Firebird는 직렬화 실패 <code>IsTransient: false</code>를보고, 상태 재시동은 존재합니다.</li>
<li>SQL Server의 일시적인 오류 번호, <code>SqlException.Errors</code>에서 읽은, 여기서 1205 (deadlock 피해자) <code>SqlClients</code>가 <code>SqlState</code> null을 두기 때문에 도착;</li>
<li>SQLite의 바쁜 및 고정 코드.</li>
</ul>
<p><code>AdoJobStoreOptions.IsTransient</code> (<code>Func&lt;Exception, bool&gt;</code>는 코드에 설정) 자신의 드라이버에 대한 조건을 추가합니다. 먼저 상담하고 추가 할 수 있습니다 : <code>false</code>는 아무도없는 것과 동일하므로 재스트 Quartz를 이미 만들 수 없습니다. 저장소의 자신의 예외를받습니다; <code>GetBaseException()</code> 드라이버에 도달합니다.</p>
<p><code>DbRetryInterval</code> (기본 15 초)는 분리됩니다. 그것은 얼마나 긴 misfire 루프가 일시적으로되지 않은 실패 후 다시 돌아갑니다 (아래로, 바쁘지 않은 데이터베이스), 그리고 한 번 실패 체크 인을 한 번 다시 체크 인 루프가 창을 보냈다, 그래서 클러스터는 죽은 서버에게 모든 7.5 초를 명중하지 않습니다. 창 안쪽에 체크 인 루프 retries sooner, <code>DbRetryInterval</code> 만 캡 대기 - 피어가 넘을 때 볼 수 있습니다. <a href="#/quartz-4.x/operations#when-a-peer-takes-over">↗ 동료가 넘을 때</a></p>
<p>실패 경계보다 더 이상 실패한 체크 인은 여전히 작동되는 동안 노드를 작성한 후, 심지어 불쾌한 실패를 유발하는 데 충분한 시간이 걸립니다. Hence는 일을 한 번 이상 실행합니다. <a href="#/best-practices#assume-the-job-will-run-more-than-once">↗ 작업이 한 번 이상 실행되도록</a></p>
<h3 id="a-trigger-that-fails-to-fire">불에 실패하는 트리거</h3>
<p>실패 실행는 혼자 undone, 그리고 배치 실행의 나머지. 트리거는 <code>WAITING</code>로 돌아갑니다, 다음 라운드에서 다시. 어떤 불이 저장소에 달려있다 :</p>
<table>
<thead>
<tr>
<th>저장소</th>
<th>실행가 실패합니다</th>
<th>각 실패 로그</th>
</tr>
</thead>
<tbody><tr>
<td>Persistent</td>
<td>데이터베이스는 재부가 치료되지 않을 이유를 거부합니다.</td>
<td>경고 <strong>3049</strong></td>
</tr>
<tr>
<td>In-memory (4.4)</td>
<td>트리거의 달력 또는 트리거 유형의 트리거가 이동 중</td>
<td>오류 <strong>2008</strong></td>
</tr>
<tr>
<td>어느 쪽 (4.4)</td>
<td>트리거의 불이 처리되는 동안 동일한 캘린더 또는 트리거 유형은 던집니다.</td>
<td>오류 <strong>3603</strong>, <strong>2010</strong> 메모리에서</td>
</tr>
</tbody></table>
<p>그 캘린더가 혼자 트리거를 끊는 것은 실패한 불. 불의 아무것도 쓴: 트리거는 실행 시간을 유지, 다음 패스는 다시 실행을 처리. 취득, 완료, 재시작 또는 불 검사는 그 부분이 간다.</p>
<table>
<thead>
<tr>
<th>불완전한 실패</th>
<th>분류되지 않음</th>
</tr>
</thead>
<tbody><tr>
<td>마지막 한 개의 불 임계 값 안에</td>
<td>아니. 불의 백로가 매 밀리 초마다 충족</td>
</tr>
<tr>
<td>애플리케이션 자체를 거래하는 데</td>
<td>No. 그것은 단지 로그인.</td>
</tr>
<tr>
<td>같은 단계에서 데이터베이스 실패에서</td>
<td>No. 단계가 뒤로 구르고 재조정됩니다.</td>
</tr>
<tr>
<td>같은 트리거의 불이 처리 된 후</td>
<td>예를 설명합니다. 새로운 실행의 첫 번째.</td>
</tr>
</tbody></table>
<p>행 (기본 5)에 <code>JobStore:MaxConsecutiveFireFailures</code> 실패 후에, 4.4에서 새로운:</p>
<table>
<thead>
<tr>
<th>무슨 일이 일어나는지</th>
<th>어디에서 보여줍니다</th>
</tr>
</thead>
<tbody><tr>
<td>트리거가 <code>ERROR</code>에 저장됩니다.</td>
<td><code>TriggerState.Error</code>을 설명합니다. 대쉬보드의 트리거 목록.</td>
</tr>
<tr>
<td><code>TriggerInError</code>이 제기됩니다.</td>
<td>모든 <code>ISchedulerListener</code></td>
</tr>
<tr>
<td>오류 <strong>3050</strong>은 한 번에 기록되어, <strong>2009</strong> in-memory store</td>
<td>트리거와 수를 이름</td>
</tr>
</tbody></table>
<ul>
<li>복구: 원인을 수정, 그 <code>ResetTriggerFromErrorState</code> 또는 대쉬보드의 재설정 오류 상태. 카운트는 다시 시작. 실패 트리거 복구. <a href="#/quartz-4.x/how-tos/rescheduling-jobs#recovering-triggers-that-failed">↗ 실패한 트리거를 복구하는 설명</a></li>
<li>영구 저장소에 의해 계산되지 않음 : 일시적 실패, 전체 배치의 실패, 실패 취득. 정전은 먼저 인수 실패, 그래서 아무것도 주차.</li>
<li>어떤 노드에서, 어떤 노드에서, 다시 계산을 시작합니다.</li>
<li>클러스터에서 각 노드는 혼자 계산합니다. 최악의 경우 노드 수의 제한 시간입니다.</li>
<li>정말 일시적 인 실패 : <code>IsTransient</code>에 추가, 대신 계산의.</li>
<li><strong>0</strong>은 4.3에서이 꺼집니다. <code>[DisallowConcurrentExecution]</code> 작업의 다른 트리거는 항상 실패한 트리거 뒤에 결코 실행을 붙입니다, 배치가 그런 일 당 1개의 트리거를 가지고 있기 때문에.</li>
</ul>
<h3 id="a-start-that-fails">실패한 시작</h3>
<p>실패한 시작은 버려지고 스케줄러 <code>Created</code>을 나타낸다: 그것은 아무것도 불고, <code>RunningSince</code>는 빈다. 원인을 수정하고 <code>Start()</code>를 다시 호출합니다. 다음 시작은 실패한 단계에서 계속 (4.11). 호스팅 서비스에서 호스트가 실패가 <code>4038</code>로 기록 된 것을 시작 한 후 시작된 후 시작하면 아무것도 다시 시작하십시오. <a href="#/quartz-4.x/packages/hosted-services-integration#when-a-scheduler-fails-to-start">스케줄러가 시작할 때</a> 실패합니다.</p>
<p>첫 번째 시작은 순서에 이러한 단계를 실행, 각 한 번:</p>
<ol>
<li><strong>저장소의 시작.</strong> 클러스터링되지 않음: 마지막 실행의 복구 왼쪽, 그 아래로 실패 데이터베이스. 클러스터링: 첫 번째 체크 인 및 그 루프, 아래로 실패하지 않는 데이터베이스; 다시 데이터베이스 답변까지 루프 체크. 그런 다음 불 핸들러.</li>
<li>각 플러그인의 시작, 플러그인이 추가되었습니다. 읽을 수없는 <code>FailOnSchedulingError</code>과 스케줄링 파일이 실패합니다.</li>
<li><code>PruneUndeclaredInGroups</code>의 prune, 설정할 때. 취소 만 실패; 다른 실패 <code>4036</code>로 기록, 시작이 켜집니다.</li>
</ol>
<table>
<thead>
<tr>
<th>실패한 시작 후</th>
<th>무슨 일이 일어나는지</th>
</tr>
</thead>
<tbody><tr>
<td>실패한 단계</td>
<td>다음 시작에 다시 실행합니다. 저장소은 먼저 불 핸들러를 멈추고 체크 인 루프를 시작했습니다.</td>
</tr>
<tr>
<td>완료된 단계</td>
<td>다시 실행하지 : 헌신 한 복구, 시작 플러그인</td>
</tr>
<tr>
<td>체크된 클러스터 노드</td>
<td>클러스터를 종료하면 종료가 됩니다. 다음 시작 체크는 노드가 참여하는 것과 같습니다.</td>
</tr>
<tr>
<td><code>Shutdown()</code> 시작 후 시작하지</td>
<td>완료된 단계가 설정된 것</td>
</tr>
<tr>
<td>시작 중의 종료</td>
<td>종료된 토큰 내에서 종료된 후, 종료된 후, 그 후 종료합니다. 시작은 절대 완료되지 않습니다.</td>
</tr>
</tbody></table>
<p><code>SchedulerStarting</code>은 모든 시작에 올려져 <code>SchedulerStarted</code>가 시작 완료되면. 4.11 이전에는 거절하거나 취소된 시작만 계속되었습니다. 다른 실패 후, 다음 <code>Start()</code>는 <code>Standby</code>가 걸리는 후 시작을 경로를 가져 와서 실행을 겪었다. 실패한 시작이 도달하지 않았다는 것을 결코 ran: 저장소의 회복과 misfire 핸들러, 나머지 플러그인, prune. 시작이 실패한 가게는 그 루프가 시작된 후, 스케줄러가 <code>Created</code> 이었는 동안 종료되었습니다.</p>
<h2 id="sizing-a-cluster">클러스터를 섞는 설명</h2>
<p>per-node arithmetic은 최고의 연습입니다. 최대 concurrency는 허용 계산이며 연결 풀은 스레드 풀 플러스 3입니다. 여러 노드와 함께: <a href="#/best-practices#max-concurrency-is-a-permit-count-not-a-thread-count">↗ 최대 통화는 허용 수, 스레드 수 없습니다</a> <a href="#/best-practices#the-connection-pool-is-the-thread-pool-plus-three">↗ 연결 풀은 스레드 풀 플러스 3입니다</a></p>
<ul>
<li><strong>데이터베이스의 연결 예산은 공유됩니다.</strong> 10개의 노드는 각각 25개의 서버로 250개의 연결을 제공합니다. Derive <code>MaxConcurrency</code>는 노드 수에 의해 나뉘는 데이터베이스의 예산에서; 노드를 추가하는 것은 데이터베이스 결정 뿐입니다.</li>
<li><strong>각 노드는 자체 불 핸들러를 실행합니다.</strong> 각 검사는 <code>MisfireHandlerFrequency</code> (기본값 <code>MisfireThreshold</code>, 1 분)를 매깁니다. <code>DoubleCheckLockMisfireHandler</code> (기본값) 스캔은 <code>COUNT</code>로 시작되며, 잠금이 필요없고, 무언가를 찾을 때만 클러스터 전체 잠금을 갖습니다. 같은 패스는 더 이상 부모가 더 이상 존재하고 잠금에서 그들을 침입하는 오염을 위해 보인다. 삭제 된 부모가 정착된다. 기본 비용: 1개의 조사 질문 및 1개의 색인을 붙인 조사는 노드 당 분 당 1개 조사를 검열했습니다; contended: 일과 가진 노드 당 분 당 한 자물쇠.</li>
<li>각 노드는 자체 클러스터 관리자를 실행합니다. 상태 테이블의 <code>SELECT</code>과 <code>CheckinInterval</code> 당 노드당 <code>UPDATE</code> 중 하나. 실행되는 노드는 또한 각 검사에서, 1개의 <code>SELECT</code> 더 많은 것 후에 그것의 중단 요구를 읽었습니다. 7.5초에서 10개의 아이들 노드는 160개의 문헌을 발행하고, 모든 실행된 실행된 실행된 노드는 240개의 이슈를 발행합니다. 4.9의 모든 노드가 중단 요청, 요일 또는 아닙니다. 더 짧은 간격은 더 빠른 실패 검출을 이 교통의 더 많은 것을 사기 위하여.</li>
<li><strong>배팅은 잔액을 위한 왕복을 거래합니다.</strong> 4.3 이후 클러스터링된 저장소의 자동 <code>MaxBatchSize</code>은 모든 지속 가능한 저장소에서 풀입니다. Load는 언젠가 될 수 있습니다: 10개의 트리거를 획득한 노드는 실행할 수 있습니다. 그것은 어쨌든 지불; 아래 테이블을 참조하십시오. 0의 출하 창에서 배치는 이미 트리거를 가지고; <code>BatchTriggerAcquisitionFireAheadTimeWindow</code>는 그것 안에 그를 추가합니다. 4.6 이후 라운드는 <code>TRIGGER_ACCESS</code> 만 잠금을 필요로 할 때, 그 크기 : 잠금없는 실행 라운드. 배팅 트리거 취득을 참조하십시오. <a href="#/quartz-4.x/operations#lock-free-firing-rounds">↗ Lock-free 실행 라운드</a> <a href="#/quartz-4.x/tutorial/advanced-enterprise-features#batching-trigger-acquisition">↗ Batching 트리거 인수</a></li>
</ul>
<p>일괄 처리는 클러스터를 구입, 잠금에서 모든 라운드와 4.3에 측정: 한 번에 2,000 한 오프, 내구성 <code>PostgreSQL</code>, 풀 10 노드 (<a href="https://github.com/quartznet/quartznet/issues/3900">#3900</a>):</p>
<table>
<thead>
<tr>
<th align="right">Nodes</th>
<th align="right">Batched에 대해 1 트리거</th>
<th align="right"><code>TRIGGER_ACCESS</code> 대기 p99</th>
<th align="right">가장 작은 노드 공유</th>
</tr>
</thead>
<tbody><tr>
<td align="right">2</td>
<td align="right">1.78-1.84×</td>
<td align="right">18-19 ms</td>
<td align="right">43 %</td>
</tr>
<tr>
<td align="right">4</td>
<td align="right">1.53-1.54×</td>
<td align="right">52-56 ms</td>
<td align="right">21 %</td>
</tr>
</tbody></table>
<p>더 많은 노드는 동시 실행 및 노드에 대한 용량을 추가하여 실패합니다. 그들은 하나 트리거를 더 빨리 만들지 않습니다 또는 1개의 일 끝 빨리; 1개의 긴 일 이익에 의해 일정 지배해 아무것도.</p>
<h2 id="lock-free-firing-rounds">Lock-free 실행 라운드</h2>
<p>4.6 이후 지속점에 대한 실행 라운드는 <code>TRIGGER_ACCESS</code>을 가지고있어 잠금을 필요로합니다. 이 작업을 수행하는 트리거의 라운드는 각 행을 비교 및 교환과 같은 거래에서 실행 시간과 실행를 방지, 클러스터 전체 잠금없이, 그래서 측면에 의해 클러스터 실행 측의 노드를 주장 할 수 있습니다. <code>LockFreeFiringRounds = false</code> (<code>quartz.jobStore.lockFreeFiringRounds</code>)는 4.5를 회복합니다. <a href="#/quartz-4.x/operations#sql-server">SQL Server</a>에서 4.7 이후, <a href="#/quartz-4.x/db/#sql-server-read-committed-snapshot">READ_COMMITTED_SNAPSHOT</a>가 필요하며, 2개 이상의 라이브 4.7 노드의 클러스터가 필요합니다. 아래 SQL Server를 참조하십시오.</p>
<p>아직 자물쇠가 걸립니다, <code>quartz.jobstore.lock.reason</code> 값에 의해 그것을보고:</p>
<table>
<thead>
<tr>
<th>Reason</th>
<th>언제</th>
<th>조치 방법</th>
</tr>
</thead>
<tbody><tr>
<td><code>serial_job</code></td>
<td>후보의 작업은 동시 실행을 멈 춥니 다</td>
<td>아무것도</td>
</tr>
<tr>
<td><code>overlap_policy</code></td>
<td>후보자의 트리거는 <code>Skip</code>, <code>BufferOne</code> 또는 <code>CancelPrevious</code>가 있고, 또는 완료에서 측정됩니다 <a href="#/quartz-4.x/tutorial/simpletriggers#measured-from-completion">↗ 완료 시각을 기준으로 반복하기</a></td>
<td>아무것도 설명합니다. <code>Default</code> 및 <code>AllowAll</code>는 잠금이 필요하지 않습니다.</td>
</tr>
<tr>
<td><code>cluster_limit</code></td>
<td>노드는 클러스터의 실행 제한이 있습니다.</td>
<td>아무것도; 자물쇠는 어떤 천장을 정확하게 만드는 것 이다</td>
</tr>
<tr>
<td><code>older_peer</code></td>
<td>라이브 노드는 4.6 (SQL Server에서 4.7) 이상이며, 이 노드는 아직 체크되지 않았습니다.</td>
<td>회전 향상을 완료합니다; 아래를 보십시오.</td>
</tr>
<tr>
<td><code>no_live_peer</code></td>
<td>SQL Server 및 저장소는 클러스터링되지 않거나 다른 라이브 노드가 클러스터에 없습니다.</td>
<td>아무것도; 단일 노드의 가장 빠른 라운드 4.5 's</td>
</tr>
<tr>
<td><code>hysteresis</code></td>
<td>이 한 번의 에스컬레이션 전에 라운드</td>
<td>아무것도; 아무것도에 대한 잠금을 필요로하는 고정 라운드는 그것을 종료</td>
</tr>
<tr>
<td><code>contention</code></td>
<td>잠금이 없는 라운드는 다른 노드에 대한 청구를 잃었다.</td>
<td>아무것도; 짧게 끝이 되었는 고정 라운드, 또는 2 s</td>
</tr>
<tr>
<td><code>definition_changed</code></td>
<td>작업 또는 트리거는 라운드의 읽기 및 그 주장 사이에 대체되었거나, 이 노드가 제공하지 않는 실행 그룹으로 이동</td>
<td>아무것도; 자물쇠의 밑에 둥근 ran 다시</td>
</tr>
<tr>
<td><code>isolation_level</code></td>
<td><code>TransactionIsolationLevel</code>이 모든 것을 설정하지만 <code>ReadCommitted</code>.</td>
<td>그것을 unset</td>
</tr>
<tr>
<td><code>acquire_within_lock</code></td>
<td><code>AcquireTriggersWithinLock = true</code></td>
<td>을 끄다</td>
</tr>
<tr>
<td><code>delegate</code></td>
<td>드라이버 delegate는 실행에 필요한 라운드에 부품이 없습니다.</td>
<td>배송된 delegate에서 파생된 설명입니다.</td>
</tr>
<tr>
<td><code>lock_all_operations</code></td>
<td>SQLite</td>
<td>아무것도</td>
</tr>
<tr>
<td><code>option_off</code></td>
<td><code>LockFreeFiringRounds = false</code></td>
<td>켜고 있습니다.</td>
</tr>
<tr>
<td><code>read_committed_snapshot_off</code></td>
<td>SQL Server 및 데이터베이스에는 <code>READ_COMMITTED_SNAPSHOT</code>이 꺼져 있거나 저장이 읽을 수 없습니다.</td>
<td><a href="#/quartz-4.x/db/#sql-server-read-committed-snapshot">켜고 있습니다.</a></td>
</tr>
</tbody></table>
<p>라운드는 첫 번째 읽기에서 결정합니다. 이 문서는 해당 문서의 모든 문서에 대한 저작권을 포함, 이 문서는 저작권법, 상표법, 상표법 및 기타 지적 재산권법에 따라 해석됩니다. 다음 라운드가 잠겨 때까지, 고정 라운드가 필요한 것은 아무것도 찾을 수 없습니다. 자물쇠가 4.5로 가져갈 한 트리거의 라운드는 다음과 같이 갖춰졌습니다. 그것을 사용하지 않고, 두 번째 거래에서 실행을 얻었다. <code>AcquireTriggersWithinLock</code> 및 클러스터-경로 제한은 잠금에서 취득을 유지.</p>
<p>각 노드의 같은 행에 잠금을 해제하는 라운드. 콘텐츠 아래, 라운드는 backlog가 명확하게 될 때까지 잠금을 취합니다. 다른 노드에 대한 청구를 잃어버린 라운드는 고정 후 라운드를 만들고 다음 한 번에 실행됩니다 (3060, Debug, 한 번 에피소드). 이 에피소드는 잠금을 해제하면 몇 번 트리거를 요청하거나, 두 초 후에, 한 라운드가 잠금없이 이동하면 노드가 여전히 계속 종료 여부를 볼 수 있습니다.</p>
<table>
<thead>
<tr>
<th>그것을 볼 수있는 곳</th>
<th>말한다</th>
</tr>
</thead>
<tbody><tr>
<td><code>quartz.trigger.acquisition.duration</code>, <code>quartz.trigger.acquired</code></td>
<td><code>quartz.jobstore.lock</code> : <code>none</code> 또는 <code>TRIGGER_ACCESS</code>; 고정 라운드 <code>quartz.jobstore.lock.reason</code></td>
</tr>
<tr>
<td><code>Quartz.JobStore.AcquireNextTriggers</code> 스팬</td>
<td>동일한 두 속성</td>
</tr>
<tr>
<td>시작 3056 이벤트</td>
<td>저장소의 구성이 모든에 잠금없는 라운드를 허용 여부, 그리고 어떤 잠금을 해제하면</td>
</tr>
<tr>
<td>이벤트 3517 및 3518</td>
<td>클러스터의 라운드는 이전 노드에 고정되어 있으며, 각 라이브 노드가 4.6 (SQL Server에서 4.7)</td>
</tr>
<tr>
<td>이벤트 3521</td>
<td>SQL Server 노드의 라운드가 고정되어 있지 않은 반면 다른 라이브 노드가 클러스터에 있습니다.</td>
</tr>
<tr>
<td>이벤트 3062 및 3063</td>
<td>SQL Server round의 실행는 잠금 아래 스케줄러에 넣었습니다.</td>
</tr>
</tbody></table>
<h3 id="sql-server">SQL Server</h3>
<p>라운드는 SQL Server에 2 개 이상의 라이브 4.7 노드 클러스터에만 잠금을 해제하지 않습니다. 이는 도움이되는데, 데이터베이스에는 <a href="#/quartz-4.x/db/#sql-server-read-committed-snapshot">READ_COMMITTED_SNAPSHOT</a>이 있습니다. 그렇지 않으면 각 라운드는 4.5 's입니다.</p>
<table>
<thead>
<tr>
<th>Reason</th>
<th>언제</th>
</tr>
</thead>
<tbody><tr>
<td><code>no_live_peer</code></td>
<td>저장은 클러스터가 아니며, 마지막 체크 인은 다른 라이브 노드가 없습니다 (변경 당 한 번 3521를 사용)</td>
</tr>
<tr>
<td><code>read_committed_snapshot_off</code></td>
<td>데이터베이스가 <code>READ_COMMITTED_SNAPSHOT</code>을 꺼져 있습니다.</td>
</tr>
</tbody></table>
<p>단일 노드는 <code>TRIGGER_ACCESS</code> Contention이 없습니다. 잠금이 추가된 문과 커밋이 없는 라운드, 하나의 노드에서 1-off 인구 조사가 9-28%의 적은 트리거를 두 번째로 떨어뜨릴 수 있습니다.</p>
<p>그것으로, 자물쇠 없는 둥근은 2개의 거래, 자물쇠의 밑에:</p>
<table>
<thead>
<tr>
<th>트랜잭션</th>
<th>동작</th>
</tr>
</thead>
<tbody><tr>
<td>Claim</td>
<td>후보자를 읽고, 실행 시간에 비교 및 교환을 가진 각 행을 주장하고, 청구되는 모든 트리거를 예약</td>
</tr>
<tr>
<td>(주)아이오</td>
<td>불에 <code>ACQUIRED</code>에서 다시 한 번의 불에, 그 주장을 열었다, 그들을 읽고, 그들을 불에</td>
</tr>
</tbody></table>
<ul>
<li>두 사이에 쉼표, 삭제 또는 재개가 불이 없습니다. 스케줄러는 예약을 공개합니다.</li>
<li>일체형, 또는 트리거는 <code>Skip</code>, <code>BufferOne</code> 또는 <code>CancelPrevious</code> 정책을 부여하거나, 2 사이는, 그 사이에는, 의의 불이 켜져 있는 스케줄러에 돌진된, 의 불이 켜집니다 (예를 들어 3062, 경고). 그래서 실패하는 불 (예를 들어 3063, 경고).</li>
<li>모든 라이브 노드는 4.7이 될 것입니다. 4.6 노드는 모든 SQL Server 라운드를 잠금하고, 하나는 4.7 피어를 너무 (<code>older_peer</code>)로 살 수 있습니다. 동료가 모두 사라지는 노드는 한 번에 다시 잠을 유지한다.</li>
<li>고정된 라운드는 변경되지 않습니다. 한 라운드는 4.5의 두 트랜잭션이며, 더 큰 것은 잠금에서 접힙니다.</li>
</ul>
<p>다른 데이터베이스는 접힌 라운드를 유지: 청구 및 실행 한 거래.</p>
<h3 id="rolling-upgrade-from-4-5">4.5에서 롤링 업그레이드</h3>
<p>각 4.6 노드는 <code>QRTZ_SCHEDULER_STATE</code> 행의 Quartz 버전을 <code>QUARTZ_VERSION</code> 열에서 <code>database/migrations/4.6/add_scheduler_version_&lt;db&gt;.sql</code>가 추가됩니다. 라운드는 한 번만 잠금을 해제하지 않습니다. 모든 라이브 행은 4.6 이상으로 이동: 4.5 노드는 키에 의해 잘못되거나 편집 된 트리거를 작성하고 잠금을 해제하여 4.6 노드가 그것을 보호 할 수 없습니다.</p>
<table>
<thead>
<tr>
<th>단계</th>
<th>무슨 일이 일어나는지</th>
</tr>
</thead>
<tbody><tr>
<td>4.5 노드가 가동되는 동안 마이그레이션을 수행한다.</td>
<td>열은 무해합니다. 4.5 노드는 <code>NULL</code>을 읽고 행합니다.</td>
</tr>
<tr>
<td>노드를 롤합니다.</td>
<td>4.5 행이 생길 때마다 4.6 라운드가 잠겨 있습니다 (<code>older_peer</code>; 이벤트 3517 한 번)</td>
</tr>
<tr>
<td>마지막 4.5 노드가 중지합니다.</td>
<td><code>CheckinInterval + CheckinMisfireThreshold</code> 이후의 행 연령, 또는 동료가 그것을 회복; 이벤트 3518, 라운드는 잠금을 해제</td>
</tr>
</tbody></table>
<p>클러스터가없는 저장소은 동료가 기다리고 있지 않습니다. 4.5까지 회전은 아무것도 필요하지 않습니다. 4.5 노드의 첫 번째 체크 인 복구 및 삭제 자신의 이전 행, 스탬프 및 모든. 스키마 측은 Schema 변화에 있습니다. <a href="#/database/schema-changes#version-4-6">↗ 버전 4.6</a></p>
<p>노드가 4.6인 한 번만 노드에 도달합니다. 4.5 노드에 대한 요청은 기록되지 않고 응답하지 않고 노드 로그 이벤트를 요청합니다. <code>CancelPrevious</code> 트리거는 여전히 그 실행를 기다리고 있습니다. 다른 노드에서 잉여를 알아보세요. <a href="#/quartz-4.x/tutorial/advanced-enterprise-features#interrupting-a-firing-on-another-node">↗ 다른 노드에서 실행 중인 작업 중단하기</a></p>
<h2 id="performance">(주)에이치</h2>
<p>이 유일한 최종 후보자입니다 4.0, <a href="https://github.com/quartznet/quartznet/blob/main/src/Quartz.Benchmark/README.md">src/Quartz.Benchmark/README.md</a>에서 요약, 이는 방법, 기계, 설정 및 동굴.</p>
<p><strong>비율로 그들을 읽으십시오, 용량 계획이 아닙니다.</strong> 1대의 기계, 루프백에 1개의 <code>PostgreSQL</code> 콘테이너, 1개의 노드, 클러스터링 없음. 저장, 네트워크 및 작업은 절대 번호를 결정합니다. 그 어느 것 이상은 같은 날에 동일한 기계에 3.20와 비교하는 것입니다.</p>
<h3 id="a-firing-end-to-end">끝으로 실행, 끝</h3>
<p>1개의 발포: 취득, 불, 아무것도 하지 않는 일을 실행, 완료. <code>MaxBatchSize</code>은 <code>MaxConcurrency</code>이 실행되고, 스케줄러가 풀보다 더 큰 배치를 거부합니다. <code>BatchTriggerAcquisitionFireAheadTimeWindow</code>는 배송된 0 대신 1초입니다. 배치는 첫 번째 트리거의 실행 시간에서 종료, 또는 그 나중에, 창 플러스, 그래서 0에 여전히 모든 트리거를 이미 복용. 이 그림은 4.3의 자동 <code>MaxBatchSize</code>를 미리 확인합니다; 4.2의 1의 선적 가치에, 배치는 1개의 트리거입니다.</p>
<table>
<thead>
<tr>
<th>저장소</th>
<th>MaxConcurrency</th>
<th>3.20</th>
<th>4.0</th>
<th>회계 당</th>
</tr>
</thead>
<tbody><tr>
<td>PostgreSQL</td>
<td>10</td>
<td>9.87 ms / 136 KB</td>
<td>6.18 ms / 56 KB</td>
<td>1.6x를 더 빨리 설명합니다. 2.4x는 쓰레기를 덜 웁니다.</td>
</tr>
<tr>
<td>PostgreSQL</td>
<td>50</td>
<td>9.21 ms / 132 KB</td>
<td>6.13 ms / 53 KB</td>
<td>1.5x의 더 빠른 2.5x의 쓰레기</td>
</tr>
<tr>
<td><code>RAMJobStore</code></td>
<td>10</td>
<td>2.58 µs / 3.25 KB</td>
<td>2.16 µs / 2.57 KB</td>
<td>1.2x를 더 빨리 설명합니다., 21 % 더 적은 쓰레기.</td>
</tr>
<tr>
<td><code>RAMJobStore</code></td>
<td>50</td>
<td>2.71 µs / 3.29 KB</td>
<td>1.81 µs / 2.57 KB</td>
<td>1.5x의 더 빠른, 21 %의 쓰레기</td>
</tr>
</tbody></table>
<ul>
<li><code>PostgreSQL</code> 노드당 초당 162번 실행, <code>RAMJobStore</code>에서 약 460,000 ~ 550,000원, 이 기계에 대해</li>
<li><code>PostgreSQL</code> 이득은 배치 된 실행 경로입니다 : 회계 비용 1.27 데이터베이스는 진술 당 1 라운드 여행을 비용하는 데 사용되는,.</li>
<li>in-memory 행은 로드 아래에 5 개의 교체 쌍의 매체이며 <code>PostgreSQL</code> 행과 같은 단일 숫자가 없습니다. 절대로, 비율을 읽으십시오. 벤치 마크 README에는 범위가 있습니다.</li>
<li>4.0 한 번 측정 1.4x 느리게 <code>RAMJobStore</code> (<a href="https://github.com/quartznet/quartznet/issues/3674">#3674</a>). 원인은 in-memory 저장소에 있었다: 사전 할당 및 실행 당 discarded, 그리고 3.x가 모니터를했다 어디로 비동기적으로 촬영 잠금, 그래서 대부분의 저장소은 실행 경로에 대한 통화를 중단하고 스레드 풀 홉을 지불. 둘 다 조정입니다. DI 범위, 중간 파이프 라인, 실행 그룹 ledger 및 재 서적 검사 각각은 3.x 코드보다 저렴 한 각각 교체, 또는 무료.</li>
</ul>
<p><strong>더 큰 풀은 더 빨리 실행하지 않습니다.</strong> 5배 <code>RAMJobStore</code>에서 약 17 %를 구입하고 <code>PostgreSQL</code>에서 아무 것도 저하가 없습니다. 노드의 저장 작업이 1개의 잠금에 직렬화되기 때문에 : 영구 저장소에 <code>TRIGGER_ACCESS</code>, 메모리의 저장소 자체 모니터. 4.3 이후 그의 작업은 동시 실행이 잠금없이 완료 할 수 있습니다, 그래서 병렬에 커밋을 완료; 취득과 실행는 여전히 그것을 가지고. <code>MaxConcurrency</code>는 한 번에 실행되는 작업을 더 많이 구입합니다. 클러스터를 세울 수 있습니다. <a href="#/quartz-4.x/operations#sizing-a-cluster">↗ 클러스터를 섞는 설명</a></p>
<h3 id="the-execution-history-s-status-row">실행 역사의 상태 행</h3>
<p><a href="#/quartz-4.x/tutorial/job-stores#execution-history-in-the-database">UseExecutionHistory()</a>로, 완료는 역사의 행과 그 작업의 <code>QRTZ_JOB_STATUS</code> 행을 하나의 트랜잭션에 기록합니다. 트리거가 완료되기 전에. 같은 순간에 완료 한 일의 실행은 그 행에 회전, 각이 그 커밋을 통해 유지.</p>
<p><code>--one-off-census</code>과 측정 : <code>PostgreSQL</code> 15.1, 500 원 오프 트리거, <code>MaxConcurrency</code> 10, 6 팔 이상 역사 :</p>
<table>
<thead>
<tr>
<th>History 글</th>
<th>Firings/s</th>
<th>회계 당 성명</th>
<th>회계 당 거래 설명</th>
</tr>
</thead>
<tbody><tr>
<td>Row을 혼자 설명합니다 (4.3).</td>
<td>113–248</td>
<td>1</td>
<td>1</td>
</tr>
<tr>
<td>행과 상태 (4.4)</td>
<td>77–189</td>
<td>2을 설명합니다. 3 작업의 첫 번째 실행.</td>
<td>1</td>
</tr>
</tbody></table>
<ul>
<li>역사가 떨어졌거나 많은 작업를 쌓아 올리는 것은 아무것도 기다리지 않습니다. 다른 글은 그 행이 걸립니다.</li>
<li>대기 상태 업데이트에 있습니다 : 500 대 당 3.3-20.7 s, 7–41 ms의 실행.</li>
<li><a href="#/quartz-4.x/tutorial/job-stores#write-behind">뒤에 쓰기</a>는 노동자를 끄고 각 작업의 상태를 한 번 플러시합니다. 그것은 충돌에 대한 역사의 한 간격으로 비용하고, lag을 훨씬 읽습니다.</li>
</ul>
<h3 id="scheduling-and-cron">Scheduling과 cron</h3>
<p>3.14 숫자는 다른 기계에서 출판 된 비교입니다. 4.2 숫자는 AMD Ryzen 9 5950X에서 벤치 마크 README에서 있습니다.</p>
<table>
<thead>
<tr>
<th>Operation</th>
<th>3.14</th>
<th>4.2</th>
</tr>
</thead>
<tbody><tr>
<td><code>CronExpression</code>을 파스</td>
<td>3.0–4.6 µs / 8.7–12.9 KB</td>
<td>219–291 ns / 504–656 B</td>
</tr>
<tr>
<td><code>GetNextValidTimeAfter</code></td>
<td>1.1–1.3 µs / 2.7–3.2 KB</td>
<td>31–46 ns / <strong>0 B</strong></td>
</tr>
<tr>
<td><code>ScheduleJob</code>, cron 트리거, <code>RAMJobStore</code>에</td>
<td>31 µs / 38.7 KB</td>
<td>7.3 µs / 4.5 KB</td>
</tr>
</tbody></table>
<p>또한 측정 : 인수 지수, 4 엔진에 100 천 개의 트리거 이상, 그리고 인수 시도 당 하나의 집계를 비용 클러스터 전체 실행 천장. <a href="#/quartz-4.x/db/#indexes-and-the-acquisition-index-in-particular">↗ Indexes 및 특정 인수 지수</a> <a href="#/quartz-4.x/tutorial/execution-groups#cluster-scoped-limits">↗ 클러스터 -scoped 한계</a></p>
<h3 id="against-other-net-schedulers">다른 .NET 스케줄러</h3>
<p><a href="https://github.com/quartznet/quartznet/blob/main/src/Quartz.Benchmark.Competitors/README.md">src/Quartz.Benchmark.Competitors</a>은 Quartz, <strong>TickerQ 10.4.0</strong> 및 <strong>Hangfire 1.8.25</strong>를 하나의 기계에 한 번에 실행하여 동일한 작업 한계를 가진 동일한 작업 부하를 통해 모든 측면에 실행 작업을 계산합니다.</p>
<table>
<thead>
<tr>
<th></th>
<th>Quartz.NET</th>
<th>TickerQ 10.4.0</th>
<th>Hangfire 1.8.25</th>
</tr>
</thead>
<tbody><tr>
<td>메모리에서 하나의 실행</td>
<td>3.9-5.5 µs / 3.5 KB</td>
<td>8.7-10.3 µs / 4.9-5.4 KB</td>
<td>14.9-17.1 µs / 24.4 KB</td>
</tr>
<tr>
<td>하나의 실행, <code>PostgreSQL</code></td>
<td>11.3-11.8 ms / 90 KB</td>
<td>2.9-3.2 ms / 49 KB</td>
<td>15.8 ms / 102 KB</td>
</tr>
<tr>
<td>실행 당 선언문을 설명합니다. <code>PostgreSQL</code>.</td>
<td>26.0</td>
<td>1.96</td>
<td>61.6</td>
</tr>
<tr>
<td>idle 노드에서 실행할 계획, p50 / p99</td>
<td>58-70 µs / 261-441 µs</td>
<td>14.7 ms / 15.6-16.0 ms</td>
<td>94-235 µs / 1.0-22.5 ms</td>
</tr>
<tr>
<td>한 일정을 작성합니다.</td>
<td>7.7-7.9 µs / 3.5 KB</td>
<td>1.1-1.3 µs / 562 B</td>
<td>6.5-7.1 µs / 7.2 KB</td>
</tr>
</tbody></table>
<ul>
<li>Quartz 열은 기본을 배송, 위 배치 된 설정이 아닌; 배치는 10.2-10.5 ms 및 19.6 문에 두 <code>PostgreSQL</code> 행을 이동합니다.</li>
<li>대기열은 각 라이브러리의 가장 빠른 "이 지금 실행": <code>StartNow</code> Quartz, TickerQ 용 <code>ExecutionTime</code>, Hangfire 용 <code>Enqueue</code>. Hangfire의 스케줄러를 통해 대신 30ms ( 벤치 마크 README에서)입니다.</li>
<li><code>MaxConcurrency</code>은 모두 세 가지입니다. Quartz의 기본입니다. TickerQ의 <code>Environment.ProcessorCount</code> 및 Hangfire의 <code>ProcessorCount × 5</code>입니다. 이 기계에 행렬을 부여 할 것입니다. 6teen 시간 노동자. 다른 두 가지는 더 빠른 설문 조사를 통해 배; 다른 모든 라이브러리의 기본입니다.</li>
</ul>
<p><strong>Results.</strong> Quartz은 메모리에서 빠른 실행을 시작, 덜 할당, 그리고 "지금 실행" 작업에 작업자에 작업의 순서의 확대 빨리. 기본적으로 1초 반복 일정에 3개 중 하나가 발생하면, 2초의 피피 밀리초 내에 6천개의 실행를 불이 켜집니다. 그것은 TickerQ에 데이터베이스 행을 명확하게 잃습니다 - 3.5-4 × 시간에 시간과 문에 10 개 이상의 - 6 ~ 8 번의 일정 쓰기 행. 그 부분의 작업로드: 이 행은 Quartz 완료 및 TickerQ의 잎에 삭제 한 일 오프 작업을 일정.</p>
<h3 id="what-has-been-run-against-a-cluster">클러스터에 대해 무엇을 실행했는지</h3>
<p>담그 시험: 2개의 클러스터화된 노드는 1개의 스케줄러 이름을, 런당 30 분 공유합니다. 작업 부하는 재큐런스, 오버랩 검출기 뒤에 <code>[DisallowConcurrentExecution]</code> 일을 포함하여 모든 트리거 가족을 커버, 항상 실패하는 작업에 대한 재시 정책, 그리고 <code>AddJobTimeout</code> 예산을 오버런. 유도된 실패: 대역에 있는 노드 모두 misfire 임계값을 지나서; <code>EXECUTING</code> 행이 왼쪽으로 사망하고 체크 인 나이를 갖는 노드; 노드가 재발한 한 번 교체했다.</p>
<p>모든 실행은 통과하고 같은 방법을 종료 : <code>ACQUIRED</code> 또는 <code>BLOCKED</code> 트리거, <code>QRTZ_FIRED_TRIGGERS</code> 빈, 일정에 모든 트리거 가족, 노드 (크립 관찰 된 컨커넥터 1)에서 일련 작업의 과잉 실행, 정확히 하나의 중단 된 실행는 생존자, 예상치 못한 스케줄러 오류 또는 비공개 작업 예외, 그리고 heap 및 처리는 시작보다 끝에서 더 큰 수를 계산합니다. 공차가 넓어지지 않았습니다. 고정장치의 주장은 방출입니다.</p>
<table>
<thead>
<tr>
<th>실행</th>
<th>일련 작업의 겨냥</th>
<th>Retry-policy 재 실행</th>
<th>중단 된 오버런</th>
<th>Heap / 핸들</th>
</tr>
</thead>
<tbody><tr>
<td>beta.1, PostgreSQL</td>
<td>2,662</td>
<td>356</td>
<td>178</td>
<td>5 MB / ~635</td>
</tr>
<tr>
<td>beta.1, SQL Server</td>
<td>2,367</td>
<td>346</td>
<td>175</td>
<td>5 MB / ~730</td>
</tr>
<tr>
<td><code>2e207e37b</code>, <code>PostgreSQL</code>, 2026-09-03의 릴리스 후보</td>
<td>2,661</td>
<td>356의 534 시도</td>
<td>178</td>
<td>4–5 MB / 619–640</td>
</tr>
<tr>
<td>rc.1 <code>97505ecce</code>, SQL Server, 2026-09-03</td>
<td>2,578</td>
<td>355의 532 시도</td>
<td>178</td>
<td>4–5 MB / 706–756</td>
</tr>
<tr>
<td>4.1 런타임 임계 <code>b67f0faa9a</code>, 2026-09-09 ( 클러스터)</td>
<td>2,645</td>
<td>356의 534 시도</td>
<td>178</td>
<td>—</td>
</tr>
</tbody></table>
<p>가족 (간단한 / 일상간 / 달력 / 초월 / 초월) 당 Firings, 생존자가 사망 한 노드의 발포를 재생할 때 :</p>
<ul>
<li>릴리스 후보자, <code>PostgreSQL</code> — 890 / 591 / 444 / 355 / 296; 죽일 후 두 번째. 6 개의 커밋이 베타 이후 Quartz을 터치했기 때문에 반복.1.</li>
<li><strong>rc.1, SQL Server</strong> — 890 / 594 / 446 / 357 / 297, 약 1%의 일정 내에서; <code>soak-node-a</code>은 동일한 두 번째로 재생, 사망한 노드의 <code>EXECUTING</code> 행이 끝에서 사라졌다. rc.1 방울 <code>IDX_QRTZ_T_NFT_ST_MISFIRE</code>이므로 새로운 <code>tables_sqlServer.sql</code>을 제공하므로 rc.1의 저장 변경을 커버하기 위해 매번 사용 된 작업 그룹 프로브가 모든 트리거 저장소를 만들고, 시작으로 전달되는 모든 3 개의 노드가 열 레벨 스키마 검증을 수행했습니다.</li>
<li>4.1 클러스터 - 890 / 591 / 444 / 354 / 296; 죽일 후 두 번째.</li>
</ul>
<p>4.0.0는 <code>97505ecce</code> 후 2 Quartz 커밋이며, 담근에 의해 도달하지 않습니다. <code>SelectJobForTrigger</code>는 이제 <code>IS_NONCONCURRENT</code> 및 <code>IS_UPDATE_DATA</code>를 선택하므로 작업 클래스가 여전히 플래그 (#3705)를 읽을 수 없습니다. 단, 리스케이닝, 편집 및 트리거를 해제하면됩니다. <code>QuartzHostedService</code>의 정지 경로가 변경; 고정 장치는 자체의 컨테이너에 노드를 구축하고 결코 그것을 입력하지 않습니다. 그림은 방출을 위해 서 있습니다.</p>
<p>런타임 추가된 10ant (4.1). 4.1는 컨테이너가 내장 된 후 스케줄러가 도착 할 수 있는 첫 번째 릴리스입니다. 4.1 이상 실행중인 경우, 3 번째 스케줄러는 <a href="#/quartz-4.x/multi-tenancy">ISchedulerRuntime.Add</a>을 통해 노드 A의 컨테이너에 추가되었으며 <code>SCHED_NAME</code>를 동일한 테이블에 사용하여 <code>[DisallowConcurrentExecution]</code> 작업이 매 2 초마다 정규 1 개씩 추가되었습니다. <code>ISchedulerRuntime.Restart</code>를 통해 3 분마다 3 분마다 3 번 배수로 다시 시작했으며 7 개 재건축, 13 세대마다 동일한 조리법에서 제거 및 재 추가되었습니다.</p>
<ul>
<li>그 일반 트리거는 1,796의 예정된 실행 시간 및 불각 한 번. 재건 간격은 두 번째로, 멀리 불 임계값 안쪽에, 그래서 각 세대는 그것을 놓은 것을 붙잡았다.</li>
<li>연속 작업의 피크 관찰 된 concurrency는 <strong>1</strong>3 세의 전반 898 개 이상의 실행였습니다. 트리거 행은 재건에 블록을 수행합니다.</li>
<li>배수가 포기되지 않고, 모든 재건은 예산에 대한 0.9 s 내에서 다시 실행되었다.</li>
<li>일정한 이름의 밑에 아무것도 <code>ACQUIRED</code> 또는 <code>BLOCKED</code>로 끝내고, 둘 다를 위해 빈 <code>QRTZ_FIRED_TRIGGERS</code>, 그리고 5 MB는 629–656의 뒤에 갭을 모든 thirty 표본의 맞은편에 취급합니다.</li>
<li>비 클러스터의 인스턴스 ID는 모든 세대의 <code>NON_CLUSTERED</code>입니다. id 발전기가 unshared 저장소에 호출되지 않기 때문에. 세대를 알리기 위해, 뭔가 다른 것을 사용: 고정 스탬프는 스케줄러의 <code>SchedulerContext</code> 레시피 실행으로.</li>
</ul>
<p>하네스는 <code>ClusteredSoakTestBase</code>의 <code>Quartz.Tests.Integration</code>: 선택 (<code>[Category("LongRunning")]</code>, <code>QUARTZ_SOAK_MINUTES</code>), CI에 있지 않은 태그 앞에 실행.</p>
<h2 id="health-checks-and-probes">상태 검사와 프로브</h2>
<p>Quartz asserts의 체크는 스케줄러가 실행을 수 있음을 증명합니다. 작업 저장소는 쿼리를 답변하고 클러스터링 할 때이 노드가 여전히 검사됩니다. <code>StaleFiringTolerance</code> 세트로, 그것은 또한 아무 schedulable도 나쁜 overdue는 주장합니다.</p>
<table>
<thead>
<tr>
<th>스케줄러</th>
<th>보고서</th>
</tr>
</thead>
<tbody><tr>
<td>실행, 저장 응답</td>
<td><em>healthy</em></td>
</tr>
<tr>
<td>대기 중</td>
<td><em>degraded</em></td>
</tr>
<tr>
<td>아래로 폐쇄하거나, 또는 저장소 threw</td>
<td><em>unhealthy</em></td>
</tr>
<tr>
<td><code>Created</code>에서 호스팅 서비스는 시작해야 합니다.</td>
<td><em>unhealthy</em></td>
</tr>
<tr>
<td><code>Created</code>에서 <code>AutoStart = false</code>로 애플리케이션을 시작</td>
<td><em>degraded</em></td>
</tr>
</tbody></table>
<p>마지막 행은 외부 지도자 선거를 위한 정상 상태이고 도서관에 있는 Quartz를 embedding. 표준 <code>IHealthChecksBuilder</code>에 대한 체크 등록은 ASP.NET 코어에서 아무것도 필요하므로 <code>dotnet/runtime</code> 이미지에서 작동합니다. <a href="#/quartz-4.x/how-tos/external-leader">↗ 외부 리더 선출 방식으로 실행하기</a> <a href="#/quartz-4.x/how-tos/embedding-quartz-in-a-library">↗ 라이브러리에 Quartz 포함하기</a></p>
<pre data-lang="csharp"><code>// Tagged, so a readiness endpoint can select it while the liveness endpoint does not: a
// scheduler in standby, or one whose database is unreachable, should leave the rotation
// without the process being killed.
services.AddHealthChecks().AddQuartz(options =&gt; options.Tags.Add("ready"));</code></pre>
<p>실행을 묻지 않는 한, 어떤 불이 밝히지 않습니다. 빈 일정, 일시적인 그룹 또는 별 스레드 풀은 건강합니다.</p>
<ul>
<li><code>QuartzHealthCheckOptions.StaleFiringTolerance</code> (<code>null</code>, 륙, 기본적으로) 변경: 저장의 불 임계값의 많은에 의해 과잉되는 스케이드 트리거는, 두 번 멀리 건강하고, 보고 이름은 트리거 및 때 그것은 불투명. 스케줄러가 멈춰야 하는 것을 말하십시오. <a href="#/quartz-4.x/packages/hosted-services-integration#saying-that-a-scheduler-has-stopped-firing">↗ 스케줄러가 멈춰 버린 것을 말함</a></li>
<li>즉, 특정 작업이 아닌 큐에 대해입니다. 또한 <code>quartz.job.execution.duration</code>의 수에서 정기적으로 볼 수있는 작업을 경고 - 관측이없는 histogram은 신호입니다 :</li>
</ul>
<pre data-lang="promql"><code># no execution of the nightly close in the last 25 hours, on any node of the cluster
sum(increase(quartz_job_execution_duration_count{quartz_job_name="nightly-close"}[25h])) == 0</code></pre>
<ul>
<li>지터와 재시행을 위한 창의 방을 남겨두고, 그 문제에 대한 경고를 지키십시오. 골동품에, 바쁜 함대는 한 일을 숨깁니다. 어떤 속성이 높고, 전망에서 떨어질 수 있습니다. 관찰 가능성. <a href="#/quartz-4.x/packages/opentelemetry-integration#metrics">↗ 미터법</a></li>
<li>작업이 부재되면 <code>NextFireTimeUtc</code>이 과거에 나타날 때 <code>Error</code>에 있는 트리거를 위해 저장소을 쿼리합니다. <code>new TriggerQuery { State = TriggerState.Normal, NextFireTimeBefore = cutoff }</code>는 공차 문제입니다.</li>
<li><code>QuartzHealthCheckOptions.RequiredJobs</code>, 또는 <code>RequireSuccessWithin</code> 작업에, 체크 자체에서 작업을 넣어: 그것의 창 내에서 성공하지 않은 필수 작업은 degraded, 또는 건강하지 않은 경우 당신이 그렇게 말하면, 그리고 실패 또는 <code>Error</code>에 트리거가 있습니다. 실행 기록을 읽습니다. 주의해야 할 작업 보기. <a href="#/quartz-4.x/how-tos/job-outcomes#jobs-that-need-attention">↗ 관심을 필요로하는 작업</a></li>
<li>실행 그룹을 경로를 노드에서 <code>QuartzHealthCheckOptions.UnservedExecutionGroupTolerance</code> (<code>3</code> 기본적으로)는 그룹의 schedulable 트리거가 역할을하지 않는 한, 이 노드는 많은 불 임계값을 통해 과도한, 계산과 가장 오래된 실행 시간으로 각 그룹을 명명: 라이브 노드가 제공되지 않습니다. 아무것도 찾지 못하는 노드는 쿼리가 없습니다. <a href="#/quartz-4.x/tutorial/execution-groups#routing-which-node-serves-a-group">↗ Routing 노드는 그룹을 제공합니다</a></li>
</ul>
<p><strong>클러스터의, 그것은에서 검사를 중지 한 노드 만보고.</strong> 클러스터 관리자가 데이터베이스에 쐐기가있는 노드는 여전히 실행를 발생시키고 <code>Running</code>을 말하면서 동료가 트리거를 회복합니다. 클러스터링 스케줄러가 degraded를 보고 노드를 naming하고 마지막 체크인이 <code>QuartzHealthCheckOptions.ClusterCheckinTolerance</code>(<code>3</code> by default)보다 이전되는 경우, 그 자체의 체크인 간격을 곱합니다. <code>null</code> 또는 <code>0</code>는 쿼리를 건너 뛰습니다. 피어의 상태에 대해 노드 목록을 사용하십시오. <a href="#/quartz-4.x/tutorial/advanced-enterprise-features">↗ 클러스터링</a></p>
<p><code>Degraded</code>은 기본적으로 HTTP 프로브를 전달합니다. ASP.NET 코어 맵 <code>Degraded</code>에서 200, <code>Healthy</code>처럼, 대기 스케줄러는 상태 코드를 읽는 데 건강하게 보입니다.</p>
<ul>
<li>회전 중에 대기 노드를 가져 오기 위해 <code>Degraded</code>에서 503로 <code>HealthCheckOptions.ResultStatusCodes</code>를 맵니다.</li>
<li><code>WithHttpHealthCheck</code>과 상호 작용합니다. 작업자가 프로젝트가 오염에 건강 종료점이 없다는 것을 포함하여 테이블을 만드는 Aspire. <a href="#/quartz-4.x/how-tos/aspire">↗ Aspire에서 Quartz 실행하기</a></li>
<li><code>AddQuartzHealthChecks(options =&gt; options.StandbyStatus = HealthStatus.Unhealthy)</code>은 상태 코드보다는 verdict 자체를 변경하므로, <code>HealthCheckService</code>를 직접 읽는 프로브는 그것을 볼 수 있습니다. <code>AutoStart = false</code>가 여전히 저해한 것을 보고 있기 때문에 <code>Created</code>의 스케줄러만 다룹니다.</li>
</ul>
<p>다른 것들을 볼 수 — Quartz 활동 소스, <code>quartz</code> 미터, 그리고 악기 커버 - 관찰 가능성과 시계에. <a href="#/quartz-4.x/packages/opentelemetry-integration">↗ 관측 가능성</a> <a href="#/best-practices#what-to-watch">↗ 무엇을 볼 수</a></p>
<h2 id="see-also">관련 문서</h2>
<ul>
<li>당신이 살고 전에 -이 페이지가 가정의 결정, 사전 배포 목록으로 <a href="#/quartz-4.x/production-checklist">↗ 프로덕션 배포 전 점검</a></li>
<li>실행 배포 업그레이드 - 주문 순서; 롤링 업그레이드는 여기에 단계 4 <a href="#/quartz-4.x/migration-guide#upgrading-a-running-deployment">↗ 운영 중인 배포 환경 업그레이드</a></li>
<li><a href="#/quartz-4.x/log-events">Log Events</a> — 모든 이벤트 ID, 그 수준 및 메시지 템플릿</li>
<li>클러스터를 구성하는 클러스터 <a href="#/quartz-4.x/tutorial/advanced-enterprise-features">↗ 클러스터링</a></li>
<li><a href="#/troubleshooting">문제 해결</a> - 증상 및 각 것에 대해 무엇을 할</li>
<li>모범 사례 — 이 페이지의 결정은 <a href="#/best-practices">↗ 권장 사항</a></li>
<li>데이터베이스 Schema 및 Schema 변경 - 테이블 보유 및 각 버전이 추가 된 것 <a href="#/quartz-4.x/db/">↗ 데이터베이스 스키마</a> <a href="#/database/schema-changes">↗ 데이터베이스 스키마 변경 이력</a></li>
<li><a href="https://github.com/quartznet/quartznet/blob/main/src/Quartz.Benchmark/README.md">Quartz.Benchmark</a> - 위의 숫자, 그 방법 및 동굴</li>
<li><a href="#/quartz-4.x/configuration/reference#persistent-job-store">Configuration Reference</a> — 모든 설정은 여기에, 기본값으로</li>
</ul>
`,
  en: `<p>For a 4.x scheduler with a clustered ADO.NET store. To configure a cluster, see
<a href="#/quartz-4.x/tutorial/advanced-enterprise-features">Clustering</a>; for the decisions that shape a schedule, see
<a href="#/best-practices">Best Practices</a>.</p>
<h2 id="rolling-a-new-version-through-a-cluster">Rolling a new version through a cluster</h2>
<h3 id="schema-first-then-nodes">Schema first, then nodes</h3>
<p>Quartz.NET never <em>migrates</em> its schema. <code>ProvisionSchema()</code>
(<a href="#/quartz-4.x/tutorial/job-stores#creating-the-schema"><code>JobStore:SchemaProvisioning = CreateIfMissing</code></a>) runs the
fresh-install DDL for a database with no Quartz tables, does nothing to one that has them, and never
alters a table. Deploy in this order:</p>
<ol>
<li><strong>Apply the migrations</strong> from
<a href="https://github.com/quartznet/quartznet/tree/main/database/migrations"><code>database/migrations/</code></a>: every
folder between the database's version and the target, in ascending order.</li>
<li><strong>Replace the nodes</strong>, one at a time.</li>
</ol>
<p>An old node tolerates a new schema; a new node does not tolerate an old one. The migrations are written
for this:</p>
<ul>
<li>Every statement checks before it acts, so a script is a no-op the second time and a partly applied one
can be re-run. The exception is SQLite's <code>ADD COLUMN</code>, which has no conditional DDL.</li>
<li>They are additive: columns and tables are added, never dropped or narrowed. Indexes are the one thing a
migration removes; see <a href="#/quartz-4.x/operations#a-mixed-3-x-and-4-0-window">A mixed 3.x and 4.0 window</a>.</li>
</ul>
<p><strong>A node refuses to start against a schema it cannot use.</strong> The store runs <code>SELECT 1</code> against every table
it needs, and <code>SELECT &lt;column&gt; … WHERE 1 = 0</code> for each column 4.x added to a table 3.x already had. A
missing one fails with <code>SchedulerException: Database schema validation failed</code>, naming it and the
migration script to run.</p>
<ul>
<li>It checks that a column resolves, not its type or width: a wrongly declared hand-built column still
fails on the first statement that binds it.</li>
<li><code>JobStore:SchemaProvisioning = None</code> turns the check off. There is no good reason to.</li>
<li><code>CreateIfMissing</code> does not fill gaps. A database whose Quartz tables 4.x did not create — a needed table
present but missing a needed column, such as a 3.x schema — is refused, not half-completed. Creating
only the missing <em>tables</em> would give a scheduler that starts, logs itself validated and fires nothing.</li>
</ul>
<blockquote class="warn">
<p><strong>WARNING</strong> 
The fresh-install scripts in <a href="https://github.com/quartznet/quartznet/tree/main/database/tables"><code>database/tables/</code></a>
are not migrations. <strong>Each drops the existing Quartz schema before recreating it.</strong> The drop switch —
<code>@DropDb</code> on SQL Server and MySQL, <code>DropDb</code> elsewhere, declared at the top of the file — defaults to
<strong>1</strong>, meaning drop. Set it to <code>0</code> for creation only. SQLite has no variables: delete the block between
the <code>BEGIN DROP TABLES</code> and <code>END DROP TABLES</code> markers.</p>
</blockquote>
<h3 id="replacing-the-nodes">Replacing the nodes</h3>
<p>Once the schema is ahead of every node, replace them one at a time. As each goes down and comes back:</p>
<ul>
<li><strong>A clean shutdown gives its reservations back.</strong> The scheduling loop is stopped and awaited first.
Triggers it acquired but had not fired are released to <code>WAITING</code> for another node's next pass, and a
firing it had already committed is dispatched, not dropped. A killed process does neither; what it
leaves waits for check-in recovery.</li>
<li><strong>A shutdown that does not wait still finishes what it can.</strong> Since 4.1 it gives executions in flight a
couple of seconds to report completion before the job store closes, because a later completion is
refused and leaves the firing <code>EXECUTING</code> with its trigger <code>BLOCKED</code>. A job still running when the window
closes is abandoned, for a peer to recover.</li>
<li><strong>A job the shutdown stops can be handed back</strong> (4.4, off by default). With <code>ShutdownJobInterruption</code> and
the store's <code>RecoverFiringsCancelledByShutdown</code>, a <code>RequestRecovery()</code> job that stops on its token is
stored as a recovery trigger, and a peer runs it on its next acquisition rather than a check-in timeout
later. See <a href="#/quartz-4.x/how-tos/retrying-failed-jobs#a-job-a-shutdown-stops">A job a shutdown stops</a>.</li>
<li><strong>A clean shutdown deletes the node's check-in row</strong> (4.8). A node that leaves no fired-trigger row
deletes its <code>QRTZ_SCHEDULER_STATE</code> row and releases its automatic pins, so its peers recover nothing and
log no event <code>3503</code>. A node that leaves a firing keeps its row: it is declared <em>failed</em> about fifteen
seconds later on the default settings, exactly like a crash, and its jobs that request recovery run again
on another node. Before 4.8 every node kept its row, so each one a deployment stopped logged <code>3503</code> on
its peers. Use <a href="#/best-practices#shutdown-has-a-deadline"><code>WaitForJobsToComplete</code></a> so a node has
nothing left to recover when it exits.</li>
<li><strong>A node that generates its instance id comes back as a different node.</strong> Since 4.6 that is every
clustered node with no <code>InstanceId</code> set. <code>GenerateInstanceId</code> uses the host name and a timestamp, so each
restart gets a new id. A previous run that crashed or left a firing kept its row under the old id, and
cluster recovery treats it as a failed node's: whichever node notices it recovers its firings and
deletes its rows. The node's identity in the dashboard, in <code>INSTANCE_NAME</code> on fired-trigger rows and in
a <code>PREFERRED_NODE</code> pin does not survive the deployment — see
<a href="#/quartz-4.x/operations#naming-a-node-in-a-container">Naming a node in a container</a>.</li>
<li><strong>A changed schedule wins on every node</strong> (4.8). A new node replaces a trigger the old nodes may hold
acquired for their next fire time. The replace cancels those acquisitions: an old node does not fire its
copy of the old trigger or write it back, and lets go of nothing it no longer holds. The replacement
fires on the next acquisition, so a held fire time can run up to an idle wait late.</li>
<li><strong>Re-applying an unchanged declaration disturbs nothing</strong> (4.8). With
<a href="#/quartz-4.x/how-tos/rescheduling-jobs#what-a-start-keeps">relative scheduling</a> on, a start leaves the stored
trigger as it is, another node's acquisition included. A start never puts back a fire time another node
fired while it re-applied the trigger.</li>
<li><strong>Pruning belongs to a deploy that runs one version</strong> (4.9). With
<a href="#/quartz-4.x/how-tos/rescheduling-jobs#removing-what-the-code-no-longer-declares"><code>PruneUndeclaredInGroups</code></a>, a
node's first start deletes what its declarations no longer name in the owned groups. While old and new
nodes overlap, an old node's start stores again what the new code removed, and the next new node's start
removes it, each removal logged as <code>4034</code> or <code>4035</code>. Nodes of different roles must own different groups.</li>
</ul>
<h3 id="rolling-4-3-to-4-4">Rolling 4.3 to 4.4</h3>
<p>Only a store with <a href="#/quartz-4.x/tutorial/job-stores#execution-history-in-the-database"><code>UseExecutionHistory()</code></a> has
anything to do. Run <a href="#/database/schema-changes#version-4-4"><code>4.4/add_execution_outcome_&lt;db&gt;.sql</code></a> first;
4.3 nodes ignore its columns and table.</p>
<table>
<thead>
<tr>
<th>During the roll</th>
<th>What happens</th>
<th>Do</th>
</tr>
</thead>
<tbody><tr>
<td>4.3 nodes sweep</td>
<td>Every 4.3 node deletes rows older than its single <code>Retention</code>, whatever their result</td>
<td>Before rolling, raise <code>Retention</code> on the 4.3 nodes to the longest age the 4.4 nodes keep</td>
</tr>
<tr>
<td>A 4.3 node is elected</td>
<td>Its check-in row counts. While it has the lowest live id, 4.4 nodes skip their passes: no shorter ages, no <code>MaxEntriesPerJob</code></td>
<td>Nothing; the 4.4 sweep resumes when that node is replaced</td>
</tr>
<tr>
<td>The status per job</td>
<td>Counts only runs 4.4 nodes recorded. A 4.3 node writes no status row</td>
<td>Read <code>RunCount</code> and <code>FailureCount</code> as starting at the roll</td>
</tr>
<tr>
<td>4.3 rows</td>
<td>No <code>RESULT</code>: they read, filter and age as their <code>SUCCEEDED</code> flag says</td>
<td>Nothing</td>
</tr>
</tbody></table>
<h3 id="rolling-4-5-to-4-6">Rolling 4.5 to 4.6</h3>
<p>No schema change. Only a cluster that
<a href="#/quartz-4.x/tutorial/execution-groups#routing-which-node-serves-a-group">routes execution groups</a> has anything to
watch:</p>
<table>
<thead>
<tr>
<th>During the roll</th>
<th>What happens</th>
<th>Do</th>
</tr>
</thead>
<tbody><tr>
<td>A 4.5 node is up</td>
<td>It serves every group: a group the 4.6 nodes refuse still runs on it</td>
<td>Roll the 4.5 nodes out before relying on a refusal</td>
</tr>
<tr>
<td>A 4.5 node sweeps misfires</td>
<td>It re-arms every misfired trigger, served or not, so the 4.6 nodes' health check sees no unserved group while it is up</td>
<td>Nothing; the reading becomes reliable once the last 4.5 node is gone</td>
</tr>
<tr>
<td>A 4.6 node <a href="#/quartz-4.x/tutorial/job-stores#write-behind">writes its history behind</a></td>
<td>Its rows and status updates are the ones a 4.5 node writes; a flush that finds a status a 4.5 node changed folds again</td>
<td>Nothing</td>
</tr>
</tbody></table>
<h3 id="a-mixed-3-x-and-4-0-window">A mixed 3.x and 4.0 window</h3>
<p>Upgrading from 3.x means the <a href="#/database/schema-changes#version-4-0">mandatory 4.0 migration</a>, then
replacing nodes, so 3.x and 4.0 nodes share one set of tables during the rollout. Scheduling itself holds:
neither version fires a trigger the other took, loses one, or refuses to start because of the other.</p>
<table>
<thead>
<tr>
<th>Area</th>
<th>Rule during the window</th>
</tr>
</thead>
<tbody><tr>
<td>Calendars</td>
<td>write them from 3.x nodes only</td>
</tr>
<tr>
<td>Serializer</td>
<td>JSON on both, and the same serializer</td>
</tr>
<tr>
<td><code>Dictionary&lt;string, string&gt;</code> job data on Newtonsoft</td>
<td>write it from 3.x nodes only, or store it as a string</td>
</tr>
<tr>
<td><code>schema_30_to_40_indexes_&lt;db&gt;.sql</code></td>
<td>run it after the last 3.x node is gone</td>
</tr>
<tr>
<td>Triggers with a retry policy</td>
<td>do not reschedule them from a 3.x node</td>
</tr>
<tr>
<td>Cluster-scoped execution limits, job-type exclusions</td>
<td>treat them as unavailable</td>
</tr>
<tr>
<td>Paused job groups</td>
<td>pause, resume and schedule into them from one version</td>
</tr>
</tbody></table>
<p><strong>Why the core holds:</strong></p>
<ul>
<li><strong>A 3.x node works against the migrated schema.</strong> The migration adds columns and one table and removes
only optional indexes. 3.x's <code>INSERT</code> statements name their columns, so the new
<code>PREFERRED_NODE_AUTO NOT NULL DEFAULT 0</code> takes its default. 3.x probes for <code>MISFIRE_ORIG_FIRE_TIME</code>,
<code>EXECUTION_GROUP</code>, <code>PREFERRED_NODE</code> and <code>PREFERRED_NODE_AUTO</code> at startup and turns those features on.</li>
<li><strong>Both use the same stored vocabulary</strong>: trigger states (<code>WAITING</code>, <code>ACQUIRED</code>, <code>EXECUTING</code>, <code>COMPLETE</code>,
<code>BLOCKED</code>, <code>PAUSED</code>, <code>PAUSED_BLOCKED</code>, <code>ERROR</code>, <code>DELETED</code>), the pause-all marker, trigger-type
discriminators (<code>SIMPLE</code>, <code>CRON</code>, <code>CAL_INT</code>, <code>DAILY_I</code>, <code>RECUR</code>, <code>BLOB</code>; <code>RECUR</code> since 3.18), lock
names and check-in columns. Job data is the same JSON except one value shape, below.</li>
<li><strong>Both use the same coordination code</strong>: the failure predicate (so each judges and recovers the other),
the acquisition compare-and-swap, the stale-acquired sweep scoped to the sweeping node's own rows, and
node-affinity pin storage.</li>
</ul>
<p><strong>Calendars.</strong> This break costs firings. 4.0 writes <code>WeeklyCalendar</code> and <code>MonthlyCalendar</code> as day names
and numbers (3.x: a positional boolean array) and <code>DailyCalendar</code> with <code>RangeStart</code>/<code>RangeEnd</code> (3.x:
<code>RangeStartingTime</code>/<code>RangeEndingTime</code>). 4.0 reads both shapes; 3.x only its own. A clustered store skips
its calendar cache, so a 3.x node fails on every <em>acquisition pass</em>.</p>
<ul>
<li>Measured on a two-node 3.20 cluster: one <code>AddCalendar</code> from a 4.0 node put both 3.x nodes into
<code>Couldn't retrieve calendar: Could not deserialize JSON</code> at about <strong>sixty error lines a second each</strong> —
roughly 1,630 lines in under a minute — before a backoff cut it to one every twenty seconds. The trigger
using that calendar fired 18 seconds late. Expect an incident.</li>
<li>Existing rows are safe; only <code>AddCalendar</code> from a 4.0 node does damage.</li>
<li>Repair: rewrite the calendar from a 3.x process. The errors stop at the write, and misfire handling
catches up the displaced firings.</li>
</ul>
<p><strong>Serializer.</strong> 4.0 refuses <code>quartz.serializer.type = binary</code> at startup, so a cluster whose 3.x nodes
wrote binary job data must move to JSON before the rollout.</p>
<p><strong>String dictionaries on Newtonsoft.</strong> 4.0 writes a <code>Dictionary&lt;string, string&gt;</code> value as a plain object,
as System.Text.Json always has; 3.x wrote the Json.NET type name beside it — see
<a href="#/quartz-4.x/migration-guide#a-string-dictionary-is-written-the-same-way-by-both-serializers">A string dictionary is written the same way by both serializers</a>.
3.x's Newtonsoft reader cannot read 4.0's form and returns a Json.NET <code>JObject</code>. Nothing else in job data
differs, and a System.Text.Json cluster is unaffected.</p>
<p><strong>Indexes.</strong> Run <code>schema_30_to_40_upgrade_&lt;db&gt;.sql</code> now: it is additive and safe during the window. Run
<code>schema_30_to_40_indexes_&lt;db&gt;.sql</code>, which realigns indexes, once the last 3.x node is gone. It drops:</p>
<table>
<thead>
<tr>
<th>Database</th>
<th>What the index file drops that 3.x had</th>
</tr>
</thead>
<tbody><tr>
<td>SQL Server</td>
<td>Eight: <code>IDX_QRTZ_T_G_J</code>, <code>IDX_QRTZ_T_N_STATE</code>, <code>IDX_QRTZ_T_N_G_STATE</code>, <code>IDX_QRTZ_T_NEXT_FIRE_TIME</code>, <code>IDX_QRTZ_T_NFT_ST_MISFIRE</code>, <code>IDX_QRTZ_T_NFT_ST_MISFIRE_GRP</code>, <code>IDX_QRTZ_FT_G_J</code>, <code>IDX_QRTZ_FT_G_T</code></td>
</tr>
<tr>
<td>MySQL, Oracle, Firebird</td>
<td>Those two misfire indexes and eight more, including <code>IDX_QRTZ_J_GRP</code>, <code>IDX_QRTZ_J_REQ_RECOVERY</code>, <code>IDX_QRTZ_T_JG</code>, <code>IDX_QRTZ_FT_JG</code> and <code>IDX_QRTZ_FT_TG</code></td>
</tr>
<tr>
<td>PostgreSQL, SQLite</td>
<td>Two: <code>IDX_QRTZ_J_REQ_RECOVERY</code> and <code>IDX_QRTZ_T_NEXT_FIRE_TIME</code>. Neither ever created a misfire index</td>
</tr>
</tbody></table>
<ul>
<li>The replacements lead with the columns 4.x's queries use. Where they exist, two dropped indexes are read
only by 3.x: <code>IDX_QRTZ_T_NFT_ST_MISFIRE_GRP</code> serves a 3.x statement with no 4.x counterpart, and 3.x runs
its misfire sweep from <code>IDX_QRTZ_T_NFT_ST_MISFIRE</code>, which 4.0 no longer creates
(<a href="https://github.com/quartznet/quartznet/issues/3656">#3656</a>).</li>
<li><strong>PostgreSQL and SQLite</strong>: the file drops and recreates <code>IDX_QRTZ_T_NFT_ST</code>, which <em>both</em> versions
acquire on; a 3.x node acquiring between the two statements scans the whole trigger table.</li>
<li><strong>Firebird</strong> keeps the 3.x acquisition index, so it waits only for the misfire index.</li>
<li>Running it early breaks nothing: 3.x scans where it used to seek, which on a large schedule can make its
misfire sweep time out. Both files are guarded and re-runnable.</li>
</ul>
<p><strong>Retry policies.</strong> <code>RETRY_POLICY</code> and <code>RETRY_ATTEMPT</code> are 4.x columns, so a job failing on a 3.x node is
not retried and its attempt count does not advance. 3.x implements <code>IScheduler.RescheduleJob</code> as a delete
and an insert that names neither column, so a reschedule from 3.x silently removes the policy. 3.x's
trigger <code>UPDATE</code> leaves both columns alone, so pausing, resuming, deleting and firing are safe.</p>
<p><strong>Execution limits.</strong> A 4.0 node enforces <code>ExecutionLimitScope.Cluster</code> (4.x only) by counting
<code>QRTZ_FIRED_TRIGGERS</code> rows by <code>EXECUTION_GROUP</code>, a column 3.x never writes on a fired trigger. Every 3.x
firing counts as <em>ungrouped</em>: a limited group's ceiling misses it and the ungrouped bucket is charged, so a
group you did not limit can be throttled. Per-node limits are unaffected.
<a href="#/quartz-4.x/how-tos/custom-job-store#excluding-job-types-from-acquisition">Job-type exclusions</a> are 4.x-only and
per node: a 3.x node runs a job type the 4.0 nodes refuse.</p>
<p><strong>Paused job groups.</strong> <code>QRTZ_PAUSED_JOB_GRPS</code> is 4.x-only. Both versions agree on trigger state, which
decides what fires, so pausing works from either, but the record drifts:</p>
<ul>
<li>A group paused by a 3.x node is not recorded: <code>JobGroup.Paused</code> on a 4.0 node says <code>false</code>.</li>
<li>A group paused by 4.0 and resumed or cleared by 3.x keeps its row: 4.0 reports it paused indefinitely
while its triggers run.</li>
<li>A trigger a <strong>4.0</strong> node stores for a job in a recorded-paused group is born <code>PAUSED</code>; one a <strong>3.x</strong> node
stores is born <code>WAITING</code>.</li>
</ul>
<p>Reconcile the table after the rollout.</p>
<h4 id="what-has-not-been-established">What has not been established</h4>
<p>These findings come from reading both branches. Nothing in this repository tests two versions against one
schema, no release is validated for it, and Java Quartz's documentation does not cover it. The window is
workable under the rules above but not a supported steady state: keep it short.</p>
<p><strong>Rolling back</strong> works because the migration is additive: a 3.x node starts against the 4.0 schema as is.
Put back the index file's drops by re-running
<a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/3.20"><code>migrations/3.20</code></a>, and rewrite
from a 3.x node any calendar a 4.0 node wrote.</p>
<h2 id="naming-a-node-in-a-container">Naming a node in a container</h2>
<h3 id="what-the-default-gives-you-and-what-it-does-not">What the default gives you, and what it does not</h3>
<p><code>InstanceId</code> defaults to the literal <code>NON_CLUSTERED</code>. A node recognises its own check-in row and firings by
its instance id, so two nodes sharing one act as one member, each treating the other's rows as its own.
Nothing detects this: no node can see what the others were configured with.</p>
<p>A clustered scheduler must derive an id. Since 4.6, <code>UseClustering()</code>, <code>quartz.jobStore.clustered</code> and
<code>JobStore:Clustering:Enabled</code> turn <code>GenerateInstanceId</code> on when you set neither it nor <code>InstanceId</code>. Set
explicitly, it reads:</p>
<pre data-lang="csharp"><code>q.ConfigureScheduler(options =&gt;
{
    options.InstanceName = "orders";
    options.GenerateInstanceId = true;
});</code></pre>
<ul>
<li><code>GenerateInstanceId</code> runs the registered <code>IInstanceIdGenerator</code>; the default returns the host name plus a
high-resolution timestamp. The equivalent flat key is <code>quartz.scheduler.instanceId = AUTO</code>.</li>
<li>Only a clustered store calls the generator. With clustering off, the id stays <code>NON_CLUSTERED</code> whatever
the setting says.</li>
<li>The default is <strong>unique but not stable</strong>: the timestamp prevents collisions even between containers
with the same host name, but every restart is a new identity.</li>
</ul>
<p>A stable id matters for:</p>
<ul>
<li><strong><a href="#/quartz-4.x/tutorial/node-affinity">Node affinity</a></strong>: a trigger pinned to an id that no longer exists is pinned
to nobody.</li>
<li><strong>Correlating a node across deployments</strong>: the dashboard's Cluster page,
<code>FireInstance.SchedulerInstanceId</code>, and the <code>quartz.scheduler.id</code> attribute on every span and log scope.</li>
<li><strong>Reading the check-in table by hand</strong> and expecting yesterday's rows to name the same machines.</li>
</ul>
<h3 id="taking-the-id-from-the-pod">Taking the id from the pod</h3>
<p>In Kubernetes, use a <strong>StatefulSet</strong> and the
<strong><a href="https://kubernetes.io/docs/concepts/workloads/pods/downward-api/">Downward API</a></strong>. A
<a href="https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/">StatefulSet</a> names its pods
<code>$(statefulset name)-$(ordinal)</code>, and a pod keeps that name when rescheduled on another node. Inject the
name and use it as the instance id:</p>
<pre data-lang="yaml"><code>env:
  - name: POD_NAME
    valueFrom:
      fieldRef:
        fieldPath: metadata.name</code></pre>
<pre data-lang="csharp"><code>// POD_NAME comes from the Downward API: fieldRef fieldPath: metadata.name. On a StatefulSet
// that is "&lt;set&gt;-&lt;ordinal&gt;", which the same replica gets back after a restart.
string? podName = Environment.GetEnvironmentVariable("POD_NAME");

services.AddQuartz(q =&gt;
{
    q.ConfigureScheduler(options =&gt;
    {
        options.InstanceName = "orders";

        if (podName is { Length: &gt; 0 })
        {
            options.InstanceId = podName;
        }
        else
        {
            // Nothing injected the pod name — a developer's machine, or a manifest that has
            // not been updated. Fall back to a generated id, which is unique but not stable.
            options.GenerateInstanceId = true;
        }
    });

    q.UsePersistentStore(store =&gt;
    {
        store.UseSqlServer(connectionString);
        store.UseSystemTextJsonSerializer();
        store.UseClustering();
    });
});</code></pre>
<ul>
<li>The <code>else</code> branch repeats what <code>UseClustering()</code> does when no id is set, so the fallback for an outdated
manifest, or the image run locally, is visible where the pod name is read.</li>
<li>Do not use <code>metadata.uid</code>. A pod recreated under the same name gets a new UID, which is the churn the pod
name avoids.</li>
<li><code>quartz.scheduler.instanceId = SYS_PROP</code> selects a generator that reads the environment variable
<code>quartz.scheduler.instanceId</code>, or the one <code>quartz.scheduler.instanceIdGenerator.systemPropertyName</code>
names. It exists for 3.x configuration files; in 4.x, read the variable in code and assign
<code>InstanceId</code>, which also lets you write the fallback.</li>
</ul>
<h3 id="when-two-pods-report-the-same-host-name">When two pods report the same host name</h3>
<p>The dangerous case is a host name that is not unique <em>and</em> an id derived from the host name alone.</p>
<ul>
<li>Deployment pod names, and so host names, carry a random suffix: unique per pod, new on every restart.</li>
<li>Two pods report the same name under <code>hostNetwork: true</code> (every pod on a node reports the node's host
name), or when a manifest sets <code>spec.hostname</code> to a literal instead of templating it.</li>
<li>Quartz.NET's default generator survives both, because of the timestamp. The host-name-only generator,
named through <code>quartz.scheduler.instanceIdGenerator.type</code>, returns the host name unchanged; it is meant
for one scheduler per machine, which <code>hostNetwork</code> breaks.</li>
</ul>
<p>With two members sharing an identity, each node treats the other's fired-trigger rows as its own. A
node's first check-in after a restart recovers firings another node is still executing, and
<code>[DisallowConcurrentExecution]</code> stops holding for the jobs that were running.</p>
<h2 id="check-in-node-states-and-failover">Check-in, node states and failover</h2>
<h3 id="what-a-check-in-is">What a check-in is</h3>
<p>Each node writes a row to <code>QRTZ_SCHEDULER_STATE</code> and updates its timestamp every <code>CheckinInterval</code>
(7.5 seconds by default). There is no heartbeat between nodes and <a href="#/quartz-4.x/operations#why-there-is-no-leader">no leader</a>: one
node judges another by reading the timestamp it wrote and comparing it with its own clock.</p>
<ul>
<li><strong>The first check-in</strong> happens during <code>Start()</code>, before firing begins. It treats the node's <em>own</em>
previous row as a failed instance, so whatever the last run left behind is recovered then. Only a fixed
<code>InstanceId</code> whose last run crashed or left a firing has a previous row, since a clean shutdown deletes
it (4.8). A generated id's last run is recovered as a failed peer, once overdue.</li>
<li><strong>Later check-ins</strong> update the timestamp and look for failed peers, taking the cluster-wide locks only
when there are any.</li>
<li><strong>The stored check-in interval is written once.</strong> <code>CHECKIN_INTERVAL</code> is set when the row is inserted;
only <code>LAST_CHECKIN_TIME</code> is updated. A node with a stable instance id that changes its <code>CheckinInterval</code>
keeps advertising the old value until its row is deleted and recreated: by a clean shutdown (4.8) or a
recovery, not by a crash and restart. When widening the interval across a cluster, restart each node
with a clean shutdown. A node that keeps its row advertises the old value until it has been declared
failed once.</li>
<li><strong>Check-in failures are logged sparsely</strong>: one line per <code>RetryableActionErrorLogThreshold</code> consecutive
failures, <strong>4</strong> by default. A database that is down produces a quarter of the lines you might expect.</li>
</ul>
<h3 id="when-a-peer-takes-over">When a peer takes over</h3>
<p>A node declares a peer failed when this is in the past, on the deciding node's own clock:</p>
<pre data-lang="text"><code>  peer's last check-in timestamp
+ max(peer's stored check-in interval, time since this node last checked in)
+ this node's CheckinMisfireThreshold</code></pre>
<ul>
<li>On the defaults (both intervals 7.5 seconds) that is about fifteen seconds after the peer's last
timestamp.</li>
<li>The middle term protects against false verdicts: a node that has been away from its own check-in loop
for a minute grants every peer a minute of slack, so a database outage does not end with the first node
back declaring all the others dead.</li>
</ul>
<p><strong>The judged node retries inside the window.</strong> A failed check-in is retried in half the remaining time
each attempt, never later than <code>DbRetryInterval</code> — on the defaults roughly 11.25, 13.1, 14.1 and 14.5
seconds after its last row. Only after the window closes does it back off <code>DbRetryInterval</code> between
attempts. A database blip shorter than the threshold costs a few error lines, not the node's row.</p>
<ul>
<li>Before 4.1 one failed check-in slept the full <code>DbRetryInterval</code> and wrote the next row 22.5 seconds after
the last, 7.5 seconds after peers stopped trusting it (#3777).</li>
<li>Retrying only helps when the failure <em>reports</em> inside the window. A connection attempt that hangs for a
15-second connect timeout has spent the window by the time it fails; that is what the threshold is for.</li>
</ul>
<p><strong>Set <code>CheckinMisfireThreshold</code> above your environment's worst pause, not its worst clock error.</strong> Fifteen
seconds is shorter than a long garbage-collection pause, than the thirty seconds Azure documents for
memory-preserving maintenance, and than the clock skew of a machine without time synchronisation — see
<a href="#/best-practices#clocks-in-a-cluster">Clocks in a cluster</a>.</p>
<p>A takeover:</p>
<ol>
<li>releases the failed node's acquired triggers;</li>
<li>schedules recovery triggers for its interrupted executions whose jobs requested recovery;</li>
<li>deletes the rest of its fired-trigger rows;</li>
<li>releases node-affinity pins it claimed automatically;</li>
<li>deletes its check-in row.</li>
</ol>
<p>A node that shuts down with no fired-trigger row left does the last two itself (4.8), so no takeover follows.
Event <code>3522</code> says it left; <code>3523</code>, <code>3524</code> and <code>3525</code> say why a shutdown kept the row.</p>
<p>Recovering a <code>[DisallowConcurrentExecution]</code> job is held back on first detection, because the node that
missed a check-in may still be running it. While anything is held back, the failed node's row stays with
its stale timestamp, so it keeps being reported <code>Failed</code> instead of disappearing.</p>
<h3 id="when-the-node-that-was-taken-over-is-still-running">When the node that was taken over is still running</h3>
<p>A takeover can be wrong: a stalled process, a paused container or a drifting clock can get a working node
written off. That node finds out at its next check-in, when its <code>QRTZ_SCHEDULER_STATE</code> row is gone. It:</p>
<ul>
<li><strong>writes the row back</strong>, which re-registers it. Until then its peers do not know it, and
<code>QueryClusterNodes()</code> on another node does not list it.</li>
<li><strong>logs a warning</strong>: <code>This scheduler instance (…) is still active but was recovered by another instance in the cluster</code> (event id <code>3501</code>), then one naming the peer (<code>3515</code>) or saying it cannot (<code>3516</code>). The
peer can be named only when it is the only other node with a state row; the schema does not record who
recovered whom.</li>
<li><strong>counts the event</strong> on <code>quartz.cluster.recovery.trigger</code> with <code>quartz.cluster.recovered.instance.id</code>
set to its own instance id. Alert on recovered node = reporting node to catch "this node is being
failed out". It counts 1; the peer's own measurement carries how many firings it took over.</li>
<li><strong>does not recover its own fired triggers.</strong> The peer already released, rescheduled and deleted them
under the trigger-access lock; recovering again would schedule a second recovery trigger for a firing
already being replayed.</li>
</ul>
<p>The takeover is still harmful: the peer has started work this node may still be doing, and
<code>[DisallowConcurrentExecution]</code> is not honoured across a firing the cluster believes recovered. Fix the
cause, nearly always the clock or a pause — see
<a href="#/troubleshooting#clock-skew-between-nodes">Clock Skew Between Nodes</a>.</p>
<h3 id="reading-the-cluster">Reading the cluster</h3>
<p><code>IScheduler.QueryClusterNodes()</code> lists the nodes with a verdict on each, from the same predicate the
recovery sweep uses, so the two cannot disagree:</p>
<table>
<thead>
<tr>
<th>State</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>Alive</code></td>
<td>Checked in within its own check-in interval.</td>
</tr>
<tr>
<td><code>Overdue</code></td>
<td>Has missed a check-in. Normal under load; nothing is recovered from an overdue node.</td>
</tr>
<tr>
<td><code>Failed</code></td>
<td>Past the boundary above. The next check-in pass by any node takes its work over and deletes its row, after which it is no longer listed.</td>
</tr>
</tbody></table>
<ul>
<li>A healthy failover shows a node as <code>Failed</code> briefly, then gone.</li>
<li>A node that stays <code>Failed</code> across several minutes of polling is not being swept: check that another
node is running and that its cluster manager is not stuck on the database.</li>
<li>The same listing is <code>GET {ApiPath}/schedulers/{name}/nodes</code> in the
<a href="#/quartz-4.x/packages/http-api#cluster-nodes">HTTP API</a>, and the Cluster page of the
<a href="#/quartz-4.x/packages/dashboard">dashboard</a>, which adds each node's <code>Acquired</code> and <code>Executing</code> counts.</li>
<li><code>GET {ApiPath}/schedulers</code> lists every scheduler the process knows, including registrations nothing has
built, so a scheduler that never started can be told from one that does not exist.</li>
</ul>
<h3 id="every-process-over-one-store">Every process over one store</h3>
<p>Build the store the same way in every process over it, nodes and admin processes alike: one function all of
them call. What a difference does, and what Quartz says about it:</p>
<table>
<thead>
<tr>
<th>Setting</th>
<th>When it differs</th>
<th>What Quartz says</th>
</tr>
</thead>
<tbody><tr>
<td>Clustering, on a node</td>
<td>A node that is not clustered writes no check-in row and locks in process. Its start-up resets the clustered nodes' acquired triggers and deletes their in-flight firings; a clustered node's first check-in recovers its firings as orphaned</td>
<td>Its start refuses while a clustered node checks in under its name (event <code>3527</code>). Running, it logs <code>3529</code> once per such node (4.11)</td>
</tr>
<tr>
<td>Clustering, on an admin process with <code>UseClusterObserver()</code></td>
<td>Nothing, since 4.11: an observer locks with the database whether or not it is clustered. Before, an observer that was not clustered locked in process, and its writes were not serialized with the nodes'</td>
<td>—</td>
</tr>
<tr>
<td>Scheduler name</td>
<td>Every statement is scoped to the name. A process under another name reads an empty schedule, and what it schedules runs nowhere</td>
<td>An observer with nothing under its name, while the database holds other names, logs <code>3531</code> naming them (4.11)</td>
</tr>
<tr>
<td><code>StoreJobDataAsStrings</code></td>
<td>A process with it on, reading a map written with it off, hands a number or a boolean to the job as its string, and cannot read a map holding an object, such as a <code>Dictionary&lt;string, string&gt;</code>: the trigger is stored <code>ERROR</code>. With it off, reading a map written with it on, the job gets strings where it expects numbers. See <a href="#/quartz-4.x/tutorial/job-stores#storing-job-data-as-strings">Storing job data as strings</a></td>
<td><code>3065</code>, once per store, for the strings; <code>3026</code> or <code>3064</code>, naming the setting and the entry, for a map it cannot read</td>
</tr>
<tr>
<td>Serializer: System.Text.Json or Newtonsoft</td>
<td>Both write the same JSON for a job data map. A number Newtonsoft reads back is a <code>long</code></td>
<td>—</td>
</tr>
<tr>
<td>Table prefix</td>
<td>Two prefixes are two sets of tables, and two schedulers</td>
<td>—</td>
</tr>
</tbody></table>
<p>A start that finds a recent check-in row under its name, from a node that may have stopped seconds ago, waits
until the row lapses, as the cluster would judge it: its check-in, its interval and <code>CheckinMisfireThreshold</code>,
fifteen seconds on the defaults, logged as <code>3526</code>. There is no cap: a node with a five-minute interval is
waited on for up to five minutes and the threshold, because starting earlier would recover beside a node that
is only not due yet. A row stamped ahead of this clock is waited on for one interval and the threshold. A row
that advances or appears meanwhile refuses the start, and the scheduler stays <code>Created</code>, so it can be started
again once that node has gone. Rows that lapsed before the start cost nothing. Only an advancing check-in
counts, because a recent row is also what a node that crashed, or this one's own clustered past, leaves.</p>
<p>While the start waits, the scheduler is still <code>Created</code>, so the health check reports <em>Unhealthy</em>: "created but
never started" (<em>Degraded</em> for a scheduler the application starts itself). With <code>AwaitApplicationStarted = false</code>
and no <code>StartDelay</code>, the hosted service awaits the start inside the host's own start, so the host's start blocks
for the whole wait, which counts against <code>HostOptions.StartupTimeout</code> when one is set. Since 4.11 that holds
beside a scheduler that waits for the application too; before, such a start ran in the background. A timeout
that ends the wait cancels the start: it set nothing up, and can be started again in full. The hosted service
treats a cancelled start as no failure, so the host goes on to start and runs with the scheduler <code>Created</code>:
nothing is logged as <code>4038</code>, and only the health check's <em>Unhealthy</em> says so. Under the default the wait runs after the host has started. The wait lasts until the other node's row
lapses: at most its check-in interval plus <code>CheckinMisfireThreshold</code> after its last check-in, fifteen seconds on
the defaults. If no read of the rows succeeds while it waits, the start goes on at the deadline without having
looked, and says so as event <code>3533</code> at warning.</p>
<p>A refused start throws a <code>SchedulerException</code>, logs event <code>3527</code> at error, and leaves the scheduler <code>Created</code>.
Nothing retries it. What that looks like depends on who started the scheduler:</p>
<table>
<thead>
<tr>
<th>Started by</th>
<th>What you see</th>
</tr>
</thead>
<tbody><tr>
<td><code>AddQuartzHostedService()</code>, with <code>AwaitApplicationStarted</code> on (the default)</td>
<td>The application runs without its scheduler. The start runs after the host has started and fails in the background, as a start whose recovery fails does. Event <code>3527</code>, then <code>4038</code> at error, which names the scheduler and carries the exception, and the health check's <em>Unhealthy</em>: "created but never started"</td>
</tr>
<tr>
<td>The same, with <code>StartFailureBehavior = StopHost</code></td>
<td><code>3527</code> and <code>4038</code>, then <code>4039</code>: the host stops, shutting every scheduler down, and its stop throws the exception, so <code>RunAsync</code> throws and the process exits non-zero. See <a href="#/quartz-4.x/packages/hosted-services-integration#when-a-scheduler-fails-to-start">When a scheduler fails to start</a></td>
</tr>
<tr>
<td><code>AddQuartzHostedService()</code>, with <code>AwaitApplicationStarted = false</code></td>
<td>The host fails to start, with the exception</td>
</tr>
<tr>
<td>Your own <code>Start()</code> call</td>
<td>The exception</td>
</tr>
</tbody></table>
<p>To recover, stop the clustered node or give every process the same clustering settings. Then restart the
process, or call <code>Start()</code> again: the refused start set nothing up, so the next one runs in full, as after any
<a href="#/quartz-4.x/operations#a-start-that-fails">start that fails</a>. A start cancelled while it waits is a cancellation, and the next start
runs in full too; one a shutdown interrupts ends with the scheduler. Under the hosted service neither is a
failed start: a host that stops, or an application that shuts the scheduler down, during the wait gets no
<code>4038</code>, and <code>StopHost</code> does not stop the host for it.</p>
<h3 id="why-there-is-no-leader">Why there is no leader</h3>
<p>Every node runs every cluster-wide duty, and each is safe however many nodes run it at once. A leader
would add an election and a failover gap, and make nothing safer.</p>
<table>
<thead>
<tr>
<th>Duty</th>
<th>Safe on every node because</th>
</tr>
</thead>
<tbody><tr>
<td>Check-in</td>
<td>Each node writes only its own <code>QRTZ_SCHEDULER_STATE</code> row.</td>
</tr>
<tr>
<td>Failed-node recovery</td>
<td>It runs under <code>STATE_ACCESS</code> and reads the failed rows again under it. The first node recovers; the next finds nothing.</td>
</tr>
<tr>
<td>Misfire handling</td>
<td>Handled under <code>TRIGGER_ACCESS</code>, so passes run one at a time and a later pass finds the trigger re-armed. Under <a href="#/quartz-4.x/tutorial/execution-groups#routing-which-node-serves-a-group">routing</a> a node handles only the groups it serves.</td>
</tr>
<tr>
<td>Stale-acquisition sweep</td>
<td>Each node releases only its own <code>ACQUIRED</code> rows.</td>
</tr>
<tr>
<td>Interrupt relay</td>
<td>A request is written on the firing's own <code>QRTZ_FIRED_TRIGGERS</code> row, and only the node running that firing reads it.</td>
</tr>
<tr>
<td>Execution-history sweep</td>
<td>Its deletes are idempotent.</td>
</tr>
</tbody></table>
<p>One duty runs on one node, to save work rather than for safety: the execution-history sweep, on the live
node with the lowest instance id (<a href="#/quartz-4.x/operations#who-sweeps-the-execution-history">below</a>).</p>
<p>To run something on exactly one node:</p>
<ul>
<li><strong>Work on a schedule:</strong> make it a Quartz job. Each fire time runs on one node of the cluster;
<code>[DisallowConcurrentExecution]</code> keeps one run from overlapping the next.</li>
<li><strong>One active process:</strong> <a href="#/quartz-4.x/how-tos/external-leader">Running under an External Leader Election</a>.</li>
</ul>
<h3 id="who-sweeps-the-execution-history">Who sweeps the execution history</h3>
<p>With <a href="#/quartz-4.x/tutorial/job-stores#execution-history-in-the-database"><code>UseExecutionHistory()</code></a>, one node trims
the cluster's history. Before each pass a node reads <code>QRTZ_SCHEDULER_STATE</code> and skips the pass if a live
row has an instance id ordinally lower than its own.</p>
<table>
<thead>
<tr>
<th>Question</th>
<th>Answer</th>
</tr>
</thead>
<tbody><tr>
<td>Live</td>
<td><code>LAST_CHECKIN_TIME + 2 × max(CHECKIN_INTERVAL, 7.5 s)</code> is not in the past</td>
</tr>
<tr>
<td>Who sweeps</td>
<td>The live node with the lowest instance id, compared ordinally</td>
</tr>
<tr>
<td>No rows (not clustered, SQLite)</td>
<td>Every node sweeps</td>
</tr>
<tr>
<td>The sweeper stops</td>
<td>Two check-in intervals later the next node in order sweeps</td>
</tr>
<tr>
<td>Skipping</td>
<td>Logged once at Debug, event <a href="#/quartz-4.x/log-events"><code>3163</code></a></td>
</tr>
</tbody></table>
<ul>
<li>There is no lock row and no try-lock. Two nodes that each think they are lowest delete the same rows;
the deletes are idempotent.</li>
<li>A node elects itself only after it has written a history row, which is how it learns its instance id.</li>
</ul>
<h2 id="what-the-tables-are-telling-you">What the tables are telling you</h2>
<h3 id="fired-triggers-backlog-or-leak">Fired triggers: backlog or leak</h3>
<p>A <code>QRTZ_FIRED_TRIGGERS</code> row is written when a trigger is <strong>acquired</strong>, updated when it <strong>fires</strong>, and
deleted when the firing completes. Healthy: the row count tracks concurrency, and the oldest row is no
older than your longest-running job.</p>
<p>Growth is one of two things; the age of the rows tells them apart:</p>
<ul>
<li><strong>Backlog</strong>: many rows, all young, spread across live nodes. More work arrives than the cluster
finishes. Add capacity or shrink the schedule; this is not a database problem.</li>
<li><strong>Leak</strong>: rows that do not age out.<ul>
<li>An old <code>EXECUTING</code> row is a job that never returned (a synchronous call that hangs, an unawaited task),
and the node is still holding it.</li>
<li>An old <code>ACQUIRED</code> row is a trigger reserved and never fired —
<a href="#/troubleshooting#triggers-stuck-in-acquired-state">the stale-acquired case</a>, swept
automatically.</li>
<li>A row whose instance id the cluster no longer lists is an orphan. Orphans are swept only on a node's
<em>first</em> check-in, so a cluster up for months has never looked for them.</li>
</ul>
</li>
</ul>
<p><code>IScheduler.QueryFireInstances</code> answers all of this without SQL, joined to the node listing on the
instance id:</p>
<pre data-lang="csharp"><code>List&lt;ClusterNode&gt; nodes = await scheduler.QueryClusterNodes();
HashSet&lt;string&gt; known = nodes.Select(node =&gt; node.InstanceId).ToHashSet(StringComparer.Ordinal);

// State = null lists reservations as well as executions; the default lists executions only.
PagedResult&lt;FireInstance&gt; firings = await scheduler.QueryFireInstances(new FireInstanceQuery
{
    State = null,
    Take = 500
});

DateTimeOffset cutoff = timeProvider.GetUtcNow().AddHours(-1);

foreach (FireInstance firing in firings.Items)
{
    // A row whose node is no longer listed is a leak: no peer will recognise it as its own,
    // and only a node's first check-in sweeps firings with no scheduler-state row behind them.
    if (!known.Contains(firing.SchedulerInstanceId))
    {
        logger.LogWarning(
            "Firing {FireInstanceId} of {Trigger} belongs to {Node}, which the cluster no longer lists.",
            firing.FireInstanceId, firing.TriggerKey, firing.SchedulerInstanceId);
    }
    else if (firing.FireTimeUtc &lt; cutoff)
    {
        logger.LogWarning(
            "Firing {FireInstanceId} of {Trigger} has been {State} on {Node} since {FireTime}.",
            firing.FireInstanceId, firing.TriggerKey, firing.State, firing.SchedulerInstanceId,
            firing.FireTimeUtc);
    }
}</code></pre>
<p>To clear a stale <code>EXECUTING</code> row of a node that is still alive, restart that node: its first check-in
recovers its own leftovers. Nothing else sweeps a live node's rows; the node is the authority on what it
is running.</p>
<h3 id="nothing-is-firing">Nothing is firing</h3>
<p>Work the store is holding back was never acquired, so it is not in <code>QRTZ_FIRED_TRIGGERS</code>. On the dashboard,
from 4.9, a trigger's page runs these checks for that trigger:
<a href="#/quartz-4.x/packages/dashboard#why-isn-t-it-firing">Why isn't it firing?</a>. By hand, check in this order:</p>
<ol>
<li><strong>Standby.</strong> <code>IScheduler.Status</code> says so. The health check reports <em>degraded</em>, not unhealthy, which an
HTTP probe reads as healthy, because ASP.NET Core maps degraded to 200 — see
<a href="#/quartz-4.x/how-tos/aspire">the Aspire how-to</a>.</li>
<li><strong>A paused group.</strong> Pausing is durable across restarts.<ul>
<li><code>QRTZ_PAUSED_TRIGGER_GRPS</code> holds paused <em>trigger</em> groups, and a trigger stored into one is stored
<code>PAUSED</code>.</li>
<li><code>QRTZ_PAUSED_JOB_GRPS</code> (new in 4.x) holds paused <em>job</em> groups, so <code>JobGroup.Paused</code> and
<code>GET …/jobs/groups?paused=true</code> answer correctly and survive a restart. 3.x pauses a job group by
pausing its jobs' triggers at that moment and records nothing.</li>
<li>On 4.x, a trigger stored later for a job in a paused job group is stored <code>PAUSED</code>, as it is for a
paused trigger group. On 3.x, pausing a job group pauses only the triggers it has then, and a job
added afterwards fires.</li>
<li>A group paused during an incident and never resumed is a common, silent cause. Both dashboard
listings show the flag.</li>
</ul>
</li>
<li><strong>Every trigger blocked or in error.</strong> <code>BLOCKED</code>: another firing of the same
<code>[DisallowConcurrentExecution]</code> job is running — see the leak above. <code>ERROR</code>: the job could not be
<em>built</em>, a composition-root failure, or its fire failed five times in a row — see
<a href="#/quartz-4.x/operations#a-trigger-that-fails-to-fire">A trigger that fails to fire</a>. Fix the cause, then clear it with
<code>ResetTriggerFromErrorState</code>. See
<a href="#/best-practices#what-the-trigger-states-mean">What the trigger states mean</a>.</li>
<li><strong>The wrong tables.</strong> A mistyped <code>JobStore:TablePrefix</code> connects to the right database, finds an empty
table set of its own, passes schema validation because those tables exist, starts, reports healthy and
fires nothing. 4.x logs a warning for one case — two schedulers in one container sharing a database
with different prefixes — but not an error, since separate table sets are legitimate. It cannot detect
the single-scheduler case. Count the rows in the tables the scheduler actually points at.</li>
</ol>
<h2 id="backup-and-restore">Backup and restore</h2>
<p>Back up the Quartz tables with the rest of the application's database, on the same schedule and to the
same recovery point; they need no special treatment. The restore needs care, because the tables record
what a distributed system is running.</p>
<ul>
<li><strong>Stop every node before restoring, and start them afterwards.</strong> A live node would otherwise see a store
older than its own memory of it.</li>
<li><strong>A point-in-time restore restores the record of the work, not the work.</strong><ul>
<li>Triggers fire again from where the backup left them. A nightly job whose <code>PREV_FIRE_TIME</code> rolled back
runs again that night; <a href="#/best-practices#assume-the-job-will-run-more-than-once">idempotent</a> jobs
do not care.</li>
<li>Fired-trigger rows come back for firings that already finished. Until swept, the cluster believes
those jobs are running and <code>[DisallowConcurrentExecution]</code> holds their job keys. Starting the nodes
clears them: each node's first check-in recovers its own rows, and rows of instance ids that are gone
are swept as orphans in the same pass.</li>
<li>Anything scheduled after the recovery point is gone, including one-off triggers an application created
in response to something. If those matter, make them re-derivable from their source.</li>
</ul>
</li>
<li><strong>Prefer redeploying the schedule to restoring it.</strong> With <code>AddJob</code> and <code>AddTrigger</code> in <code>AddQuartz</code>, or
a scheduling data file, the schedule is in source control and applied on every start.<ul>
<li><code>SchedulingOptions.OverwriteExistingData</code> is on by default, so a start after a restore brings declared
jobs and triggers back to what the code says, and the backup only has to cover runtime state.</li>
<li>With <code>SchedulingOptions.ExistingTriggers = Keep</code> (4.11), the start brings declared jobs back and leaves
each restored trigger as the backup has it; only a trigger missing from the backup is created. See
<a href="#/quartz-4.x/how-tos/rescheduling-jobs#keeping-what-an-operator-changed">Keeping what an operator changed</a>.</li>
<li>A scheduling data file follows its own
<a href="#/quartz-4.x/configuration/json#processingdirectives">processing directives</a>, not <code>SchedulingOptions</code>.</li>
</ul>
</li>
<li><strong>Not needed</strong>: <code>QRTZ_LOCKS</code> rows, which the lock handler writes when they are missing. Quartz keeps no
state outside the database.</li>
</ul>
<h2 id="timeouts-and-transient-failures">Timeouts and transient failures</h2>
<h3 id="commandtimeout">CommandTimeout</h3>
<p><code>JobStore:CommandTimeout</code> bounds every statement the store issues, including the lock handler's row lock.
Unset, each statement gets the ADO.NET provider's default, usually 30 seconds. There is no per-statement
override: every statement runs inside a lock the rest of the cluster waits on.</p>
<pre data-lang="csharp"><code>q.UsePersistentStore(store =&gt;
{
    store.UseSqlServer(connectionString);
    store.UseSystemTextJsonSerializer();
    store.UseClustering();

    store.ConfigureStore(options =&gt;
    {
        // Every statement the store issues, the lock handler's included. Left unset it is
        // whatever the provider gives a new command, usually 30 seconds.
        options.CommandTimeout = TimeSpan.FromSeconds(15);

        // A deadlock or a dropped connection is retried this many times, this far apart.
        options.MaxTransientRetries = 3;
        options.TransientRetryInterval = TimeSpan.FromSeconds(1);

        // How long the misfire loop backs off after a failure that was not transient — a
        // database that is down rather than busy — and the check-in loop once a failed
        // check-in has spent the window its peers give it.
        options.DbRetryInterval = TimeSpan.FromSeconds(15);
    });
});</code></pre>
<ul>
<li><strong>What decides the value</strong>: a node blocked on <code>QRTZ_LOCKS</code> behind a peer that stopped without releasing
the lock schedules nothing until the command times out. Shorter turns a long stall into a fast failure
and retry; too short turns a busy database into a retry storm.</li>
<li>ADO.NET counts whole seconds, and Quartz rounds <strong>up</strong> — <code>00:00:01.500</code> is applied as 2 seconds —
because rounding a sub-second value down gives <code>0</code>, which every provider reads as "wait forever".</li>
<li><strong>A peer need not have stopped.</strong> When a node's network is cut while it holds the lock, the server keeps
its session, open transaction and row lock, because no reset reached it. Quartz cannot free another
session's lock, so the timeout is all a client can do; a server-side setting ends the dead session —
<a href="#/troubleshooting#a-lock-held-by-a-connection-that-is-gone">A Lock Held by a Connection That Is Gone</a>
has both halves per database.</li>
<li><strong>On Oracle</strong>, which has no session-level DML lock wait timeout, put the wait timeout in the lock
statement: <code>SelectWithLockSql</code> ending <code>FOR UPDATE WAIT 20</code>, which fails with <code>ORA-30006</code> and ends the
wait in the server instead of cancelling from outside.</li>
</ul>
<p><strong>Alert on warning 3716.</strong> While a lock wait goes on, <code>JobStore:LockWaitWarningThreshold</code> (30 seconds by
default, <code>null</code> to turn off) logs <strong>warning 3716</strong> once per acquisition, naming the lock, the wait so far
and the requestor. It is the only signal of a node stalled on a lock, because a blocked statement raises
nothing. Every acquisition is also measured on <code>quartz.jobstore.lock.wait.duration</code>, tagged
<code>quartz.jobstore.lock</code> (<code>TRIGGER_ACCESS</code> or <code>STATE_ACCESS</code>).</p>
<h3 id="what-counts-as-transient">What counts as transient</h3>
<p>A transient failure is retried <code>MaxTransientRetries</code> times (default 3), <code>TransientRetryInterval</code> apart
(default 1 second). Transient on 4.x means:</p>
<ul>
<li>a <code>TimeoutException</code> anywhere in the exception chain;</li>
<li>the driver's own <code>DbException.IsTransient</code>;</li>
<li><strong>a SQLSTATE in class <code>40</code></strong> ("transaction rollback"): <code>40001</code> serialization failure, PostgreSQL's
<code>40P01</code> deadlock detected, and the rest of the class except <code>40002</code>, a deferred constraint violation that
fails identically every time. <strong>4.x only.</strong> It catches drivers whose <code>IsTransient</code> is wrong: Firebird
reports <code>IsTransient: false</code> for a serialization failure, the condition retrying exists for;</li>
<li>SQL Server's transient error numbers, read from <code>SqlException.Errors</code>, which is where 1205 (deadlock
victim) arrives because both SqlClients leave <code>SqlState</code> null;</li>
<li>SQLite's busy and locked codes.</li>
</ul>
<p><code>AdoJobStoreOptions.IsTransient</code> (a <code>Func&lt;Exception, bool&gt;</code> set in code) adds conditions for a driver of
your own. It is consulted first and can only add: <code>false</code> means the same as having none, so it cannot turn
off a retry Quartz already makes. It receives the store's own exception; reach the driver's with
<code>GetBaseException()</code>.</p>
<p><code>DbRetryInterval</code> (default 15 seconds) is separate. It is how long the misfire loop backs off after a
failure that was <em>not</em> transient (a database that is down, not busy), and how long the check-in loop backs
off once a failed check-in has spent its window, so a cluster does not hit a dead server every 7.5 seconds.
Inside the window the check-in loop retries sooner, and <code>DbRetryInterval</code> only caps the wait — see
<a href="#/quartz-4.x/operations#when-a-peer-takes-over">When a peer takes over</a>.</p>
<p>A check-in that fails for longer than the failure boundary gets the node written off while it is still
working, so an outage long enough to exhaust the retries also causes spurious failovers. Hence
<a href="#/best-practices#assume-the-job-will-run-more-than-once">assume the job will run more than once</a>.</p>
<h3 id="a-trigger-that-fails-to-fire">A trigger that fails to fire</h3>
<p>A fire that fails is undone alone, and the rest of the batch fires. The trigger goes back to <code>WAITING</code>,
first in the next round again. What fails a fire depends on the store:</p>
<table>
<thead>
<tr>
<th>Store</th>
<th>A fire fails when</th>
<th>Each failure logs</th>
</tr>
</thead>
<tbody><tr>
<td>Persistent</td>
<td>The database refuses it for a reason a retry will not cure, such as a constraint violation</td>
<td>Warning <strong>3049</strong></td>
</tr>
<tr>
<td>In-memory (4.4)</td>
<td>The trigger's calendar, or a trigger type of your own, throws while the trigger is moved on</td>
<td>Error <strong>2008</strong></td>
</tr>
<tr>
<td>Either (4.4)</td>
<td>The same calendar or trigger type throws while the trigger's misfire is handled</td>
<td>Error <strong>3603</strong>, <strong>2010</strong> in memory</td>
</tr>
</tbody></table>
<p>A misfire whose calendar throws fails that trigger alone. Nothing of the misfire is written: the trigger
keeps its fire time, and the next pass handles the misfire again. The acquisition, completion, resume or
misfire scan it was part of goes on.</p>
<table>
<thead>
<tr>
<th>A misfire failure</th>
<th>Counted</th>
</tr>
</thead>
<tbody><tr>
<td>Within the misfire threshold of the last one counted</td>
<td>No. A backlog of misfires meets it every few milliseconds</td>
</tr>
<tr>
<td>Inside a transaction the application owns</td>
<td>No. It is logged only</td>
</tr>
<tr>
<td>From a database failure in the same step</td>
<td>No. The step is rolled back and retried</td>
</tr>
<tr>
<td>After a misfire of the same trigger was handled</td>
<td>Yes, as the first of a new run</td>
</tr>
</tbody></table>
<p>After <code>JobStore:MaxConsecutiveFireFailures</code> failures in a row (default 5), new in 4.4:</p>
<table>
<thead>
<tr>
<th>What happens</th>
<th>Where it shows</th>
</tr>
</thead>
<tbody><tr>
<td>The trigger is stored <code>ERROR</code></td>
<td><code>TriggerState.Error</code>; the dashboard's trigger listing</td>
</tr>
<tr>
<td><code>TriggerInError</code> is raised</td>
<td>every <code>ISchedulerListener</code></td>
</tr>
<tr>
<td>Error <strong>3050</strong> is logged once, <strong>2009</strong> by the in-memory store</td>
<td>names the trigger and the count</td>
</tr>
</tbody></table>
<ul>
<li><strong>Recover</strong>: fix the cause, then <code>ResetTriggerFromErrorState</code> or the dashboard's <em>reset error state</em>.
The count starts again. See
<a href="#/quartz-4.x/how-tos/rescheduling-jobs#recovering-triggers-that-failed">Recovering triggers that failed</a>.</li>
<li><strong>Not counted</strong> by a persistent store: a transient failure, a failure of the whole batch, a failed
acquisition. An outage fails acquisition first, so it parks nothing.</li>
<li><strong>A fire that commits</strong>, on any node, starts the count again.</li>
<li><strong>In a cluster</strong> each node counts alone: the worst case is the limit times the node count.</li>
<li><strong>A failure that is really transient</strong>: add it to <code>IsTransient</code>, which retries it instead of counting it.</li>
<li><strong><code>0</code></strong> turns this off, as in 4.3. A <code>[DisallowConcurrentExecution]</code> job's other triggers then never
fire behind a trigger that always fails, because a batch takes one trigger per such job.</li>
</ul>
<h3 id="a-start-that-fails">A start that fails</h3>
<p>A failed start throws and leaves the scheduler <code>Created</code>: it fires nothing, and <code>RunningSince</code> is empty.
Fix the cause and call <code>Start()</code> again. The next start continues from the step that failed (4.11). Under the
hosted service, a start after the host has started that fails is logged as <code>4038</code>, and nothing starts it
again: see <a href="#/quartz-4.x/packages/hosted-services-integration#when-a-scheduler-fails-to-start">When a scheduler fails to start</a>.</p>
<p>A first start runs these steps in order, each once:</p>
<ol>
<li><strong>The store's start-up.</strong> Not clustered: the recovery of what the last run left, which a database that is
down fails. Clustered: the first check-in and its loop, which a database that is down does not fail; the
loop checks in again until the database answers. Then the misfire handler.</li>
<li><strong>Each plugin's start</strong>, in the order the plugins were added. A scheduling file with
<code>FailOnSchedulingError</code> that cannot be read fails it.</li>
<li><strong>The prune</strong> of <code>PruneUndeclaredInGroups</code>, when it is set. Only a cancellation fails it; any other failure
is logged as <code>4036</code>, and the start goes on.</li>
</ol>
<table>
<thead>
<tr>
<th>After a failed start</th>
<th>What happens</th>
</tr>
</thead>
<tbody><tr>
<td>The step that failed</td>
<td>Runs again on the next start. The store first stopped the misfire handler and the check-in loop it had started</td>
</tr>
<tr>
<td>The steps that completed</td>
<td>Not run again: a recovery that committed, a plugin that started</td>
</tr>
<tr>
<td>A clustered node that had checked in</td>
<td>Leaves the cluster, as a shutdown does. Its next start checks in as a node joining</td>
</tr>
<tr>
<td><code>Shutdown()</code> with no start after it</td>
<td>Releases what the completed steps set up</td>
</tr>
<tr>
<td>A shutdown during a start</td>
<td>Cancels it and waits for it to end, within the shutdown's token, then shuts down. The start never completes</td>
</tr>
</tbody></table>
<p><code>SchedulerStarting</code> is raised on every start, <code>SchedulerStarted</code> once the start completes. Before 4.11,
only a refused or cancelled start was continued like this. After any other failure, the next <code>Start()</code> took
the path a start after <code>Standby</code> takes, and fired. It never ran what the failed start had not reached: the
store's recovery and misfire handler, the remaining plugins, the prune. A store whose start-up failed after
its loops had started left them running while the scheduler was <code>Created</code>.</p>
<h2 id="sizing-a-cluster">Sizing a cluster</h2>
<p>The per-node arithmetic is in Best Practices:
<a href="#/best-practices#max-concurrency-is-a-permit-count-not-a-thread-count">max concurrency is a permit count</a>,
and <a href="#/best-practices#the-connection-pool-is-the-thread-pool-plus-three">the connection pool is the thread pool plus three</a>.
With several nodes:</p>
<ul>
<li><strong>The database's connection budget is shared.</strong> Ten nodes with a pool of 25 each present 250 connections
to one server. Derive <code>MaxConcurrency</code> from the database's budget divided by the node count; adding a
node is a database decision as well.</li>
<li><strong>Every node runs its own misfire handler.</strong> Each scans every <code>MisfireHandlerFrequency</code> (default
<code>MisfireThreshold</code>, one minute). With <code>DoubleCheckLockMisfireHandler</code> on (the default) the scan starts
with a <code>COUNT</code> that takes no lock, and takes the cluster-wide lock only when it finds something. The same
pass looks for continuations whose parent trigger no longer exists and settles them under the lock, as a
deleted parent is settled. Baseline cost: one count query and one indexed probe per minute per node;
contended: one lock per minute per node with work.</li>
<li><strong>Every node runs its own cluster manager</strong>: one <code>SELECT</code> of the state table and one <code>UPDATE</code> per node
per <code>CheckinInterval</code>. A node running a firing also reads its interrupt requests after each check-in, one
<code>SELECT</code> more. At 7.5 seconds, ten idle nodes issue 160 statements a minute, and ten nodes that are all
running firings issue 240. Before 4.9 every node read its interrupt requests, idle or not. A shorter
interval buys faster failure detection with more of this traffic.</li>
<li><strong>Batching trades round trips for balance.</strong> Since 4.3 a clustered store's automatic <code>MaxBatchSize</code> is
the pool, as on any persistent store. Load can become uneven: a node that acquires ten triggers holds
them until it can run them. It pays anyway; see the table below. At the shipped window of zero a batch
takes the triggers already due; <code>BatchTriggerAcquisitionFireAheadTimeWindow</code> adds those due within it.
Since 4.6 a round takes <code>TRIGGER_ACCESS</code> only when something in it needs the lock, whatever its size:
<a href="#/quartz-4.x/operations#lock-free-firing-rounds">Lock-free firing rounds</a>. See
<a href="#/quartz-4.x/tutorial/advanced-enterprise-features#batching-trigger-acquisition">Batching trigger acquisition</a>.</li>
</ul>
<p>What the batch buys a cluster, measured on 4.3 with every round under the lock: 2,000 one-offs due at
once, durable PostgreSQL, pool 10 a node (<a href="https://github.com/quartznet/quartznet/issues/3900">#3900</a>):</p>
<table>
<thead>
<tr>
<th align="right">Nodes</th>
<th align="right">Batched, against one trigger a round</th>
<th align="right"><code>TRIGGER_ACCESS</code> wait p99</th>
<th align="right">Smallest node share</th>
</tr>
</thead>
<tbody><tr>
<td align="right">2</td>
<td align="right">1.78-1.84×</td>
<td align="right">18-19 ms</td>
<td align="right">43 %</td>
</tr>
<tr>
<td align="right">4</td>
<td align="right">1.53-1.54×</td>
<td align="right">52-56 ms</td>
<td align="right">21 %</td>
</tr>
</tbody></table>
<p>More nodes add capacity for concurrent firings and a node to fail over to. They do not make one trigger
fire faster or one job finish sooner; a schedule dominated by one long job gains nothing.</p>
<h2 id="lock-free-firing-rounds">Lock-free firing rounds</h2>
<p>Since 4.6 a firing round on a persistent store takes <code>TRIGGER_ACCESS</code> only when something in it needs the
lock. A round of triggers whose jobs allow concurrent execution claims each row with a compare-and-swap on
its fire time and fires in the same transaction, with no cluster-wide lock, so the nodes of a cluster fire
side by side. <code>LockFreeFiringRounds = false</code> (<code>quartz.jobStore.lockFreeFiringRounds</code>) restores 4.5. On
SQL Server, since 4.7, they need <a href="#/quartz-4.x/db/#sql-server-read-committed-snapshot"><code>READ_COMMITTED_SNAPSHOT</code></a>
on and a cluster of two or more live 4.7 nodes; see <a href="#/quartz-4.x/operations#sql-server">SQL Server</a> below.</p>
<p>What still takes the lock, by the <code>quartz.jobstore.lock.reason</code> value that reports it:</p>
<table>
<thead>
<tr>
<th>Reason</th>
<th>When</th>
<th>What to do</th>
</tr>
</thead>
<tbody><tr>
<td><code>serial_job</code></td>
<td>A candidate's job disallows concurrent execution</td>
<td>Nothing</td>
</tr>
<tr>
<td><code>overlap_policy</code></td>
<td>A candidate's trigger has <code>Skip</code>, <code>BufferOne</code> or <code>CancelPrevious</code>, or is <a href="#/quartz-4.x/tutorial/simpletriggers#measured-from-completion">measured from completion</a></td>
<td>Nothing; <code>Default</code> and <code>AllowAll</code> need no lock</td>
</tr>
<tr>
<td><code>cluster_limit</code></td>
<td>The node has a cluster-scoped execution limit</td>
<td>Nothing; the lock is what makes the ceiling exact</td>
</tr>
<tr>
<td><code>older_peer</code></td>
<td>A live node is older than 4.6 (4.7 on SQL Server), or this node has not checked in yet</td>
<td>Finish the rolling upgrade; see below</td>
</tr>
<tr>
<td><code>no_live_peer</code></td>
<td>SQL Server, and the store is not clustered or no other live node is in its cluster</td>
<td>Nothing; a single node's fastest round is 4.5's</td>
</tr>
<tr>
<td><code>hysteresis</code></td>
<td>The round before this one escalated</td>
<td>Nothing; a locked round that needed the lock for nothing ends it</td>
</tr>
<tr>
<td><code>contention</code></td>
<td>A round without the lock lost a claim to another node</td>
<td>Nothing; a locked round that comes back short ends it, or 2 s</td>
</tr>
<tr>
<td><code>definition_changed</code></td>
<td>A job or trigger was replaced between the round's read and its claim, or moved to an execution group this node does not serve</td>
<td>Nothing; the round ran again under the lock</td>
</tr>
<tr>
<td><code>isolation_level</code></td>
<td><code>TransactionIsolationLevel</code> is set to anything but <code>ReadCommitted</code></td>
<td>Leave it unset</td>
</tr>
<tr>
<td><code>acquire_within_lock</code></td>
<td><code>AcquireTriggersWithinLock = true</code></td>
<td>Turn it off</td>
</tr>
<tr>
<td><code>delegate</code></td>
<td>The driver delegate takes no part in fire-on-acquire rounds</td>
<td>Derive from a shipped delegate</td>
</tr>
<tr>
<td><code>lock_all_operations</code></td>
<td>SQLite</td>
<td>Nothing</td>
</tr>
<tr>
<td><code>option_off</code></td>
<td><code>LockFreeFiringRounds = false</code></td>
<td>Turn it on</td>
</tr>
<tr>
<td><code>read_committed_snapshot_off</code></td>
<td>SQL Server, and the database has <code>READ_COMMITTED_SNAPSHOT</code> off, or the store could not read it</td>
<td><a href="#/quartz-4.x/db/#sql-server-read-committed-snapshot">Turn it on</a></td>
</tr>
</tbody></table>
<p>A round decides from its first read. A candidate only the lock decides rolls the round back before its
first write and runs it again locked (event 3057, Debug); a job or trigger found changed after the claim
does the same (event 3058, Warning). The next round starts locked, until a locked round finds nothing that
needed it. A round of one trigger that takes the lock takes it as 4.5 did: acquired without it, and fired
under it in a second transaction. <code>AcquireTriggersWithinLock</code> and a cluster-scoped limit keep the
acquisition under the lock.</p>
<p>Rounds that take no lock reach for the same rows on every node. Under contention, rounds take the lock
until the backlog clears: a round that lost a claim to another node makes the rounds after it locked, and
the next one runs at once (event 3060, Debug, once per episode). The episode ends when a locked round
acquires fewer triggers than it asked for, or after two seconds, when one round goes without the lock to
see whether the nodes still contend.</p>
<table>
<thead>
<tr>
<th>Where to see it</th>
<th>What it says</th>
</tr>
</thead>
<tbody><tr>
<td><code>quartz.trigger.acquisition.duration</code>, <code>quartz.trigger.acquired</code></td>
<td><code>quartz.jobstore.lock</code>: <code>none</code> or <code>TRIGGER_ACCESS</code>; <code>quartz.jobstore.lock.reason</code> on a locked round</td>
</tr>
<tr>
<td><code>Quartz.JobStore.AcquireNextTriggers</code> span</td>
<td>The same two attributes</td>
</tr>
<tr>
<td>Event 3056 at startup</td>
<td>Whether the store's configuration allows lock-free rounds at all, and what locks every round if not</td>
</tr>
<tr>
<td>Events 3517 and 3518</td>
<td>A cluster's rounds locked for an older node, and freed once every live node is 4.6 (4.7 on SQL Server)</td>
</tr>
<tr>
<td>Event 3521</td>
<td>A SQL Server node's rounds locked while no other live node is in its cluster</td>
</tr>
<tr>
<td>Events 3062 and 3063</td>
<td>A SQL Server round's fire handed to the scheduler under the lock</td>
</tr>
</tbody></table>
<h3 id="sql-server">SQL Server</h3>
<p>A round takes no lock on SQL Server only in a cluster of two or more live 4.7 nodes, because that is
where it helps, and only while the database has
<a href="#/quartz-4.x/db/#sql-server-read-committed-snapshot"><code>READ_COMMITTED_SNAPSHOT</code></a> on. Otherwise every round is
4.5's:</p>
<table>
<thead>
<tr>
<th>Reason</th>
<th>When</th>
</tr>
</thead>
<tbody><tr>
<td><code>no_live_peer</code></td>
<td>The store is not clustered, or the last check-in found no other live node (event 3521, once per change)</td>
</tr>
<tr>
<td><code>read_committed_snapshot_off</code></td>
<td>The database has <code>READ_COMMITTED_SNAPSHOT</code> off</td>
</tr>
</tbody></table>
<p>A single node has no <code>TRIGGER_ACCESS</code> contention to save. A round without the lock costs it extra statements
and commits, and on one node the one-off census fired 9–28% fewer triggers a second with it.</p>
<p>With it, a round without the lock is two transactions, neither under the lock:</p>
<table>
<thead>
<tr>
<th>Transaction</th>
<th>What it does</th>
</tr>
</thead>
<tbody><tr>
<td>Claim</td>
<td>Reads the candidates, claims each row with a compare-and-swap on its fire time, and reserves every trigger it claimed</td>
</tr>
<tr>
<td>Fire</td>
<td>Claims the due rows again, from <code>ACQUIRED</code> at the fire time the claim held them to, reads them, and fires them</td>
</tr>
</tbody></table>
<ul>
<li>A row paused, deleted or rescheduled between the two is not fired. The scheduler releases its
reservation.</li>
<li>A job made serial, or a trigger given a <code>Skip</code>, <code>BufferOne</code> or <code>CancelPrevious</code> policy or measured from
completion, between the two sends the round's due triggers back to the scheduler, which fires them under
the lock (event 3062, Warning). So does a fire that fails (event 3063, Warning).</li>
<li>Every live node has to be 4.7. A 4.6 node locks every SQL Server round, and while one is live its 4.7
peers do too (<code>older_peer</code>). A node whose peers have all gone keeps the lock until one is live again.</li>
<li>A locked round is unchanged: a round of one is 4.5's two transactions, and a larger one is folded
under the lock.</li>
</ul>
<p>The other databases keep the folded round: claim and fire in one transaction.</p>
<h3 id="rolling-upgrade-from-4-5">Rolling upgrade from 4.5</h3>
<p>Each 4.6 node stamps its Quartz version on its <code>QRTZ_SCHEDULER_STATE</code> row at every check-in, in the
<code>QUARTZ_VERSION</code> column that <code>database/migrations/4.6/add_scheduler_version_&lt;db&gt;.sql</code> adds. A round takes
no lock only once every live row carries 4.6 or later: a 4.5 node writes a misfired or edited trigger by
key and relies on the lock to keep a round off that row, which a 4.6 node cannot guard for it.</p>
<table>
<thead>
<tr>
<th>Step</th>
<th>What happens</th>
</tr>
</thead>
<tbody><tr>
<td>Run the migration while 4.5 nodes are up</td>
<td>The column is nullable; a 4.5 node ignores it and its row reads <code>NULL</code></td>
</tr>
<tr>
<td>Roll the nodes</td>
<td>Every 4.6 round is locked while any 4.5 row is live (<code>older_peer</code>; event 3517 once)</td>
</tr>
<tr>
<td>The last 4.5 node stops</td>
<td>Its row ages out after <code>CheckinInterval + CheckinMisfireThreshold</code>, or a peer recovers it; event 3518, and rounds go lock-free</td>
</tr>
</tbody></table>
<p>A store that is not clustered has no peers to wait for. Rolling back to 4.5 needs nothing: a 4.5 node's
first check-in recovers and deletes its own earlier row, stamp and all. The schema side is in
<a href="#/database/schema-changes#version-4-6">Schema changes</a>.</p>
<p>An interrupt reaches another node only once that node is 4.6. A request for a firing on a 4.5 node is
recorded and never answered, and the asking node logs event 3520 once per such node; a <code>CancelPrevious</code>
trigger still waits for that firing. See
<a href="#/quartz-4.x/tutorial/advanced-enterprise-features#interrupting-a-firing-on-another-node">Interrupting a firing on another node</a>.</p>
<h2 id="performance">Performance</h2>
<p>These are the only end-to-end firing figures published for 4.0, summarised from
<a href="https://github.com/quartznet/quartznet/blob/main/src/Quartz.Benchmark/README.md"><code>src/Quartz.Benchmark/README.md</code></a>,
which has the method, machine, settings and caveats.</p>
<p><strong>Read them as ratios, not a capacity plan.</strong> One machine, one PostgreSQL container over loopback, one
node, no clustering. Your storage, network and jobs decide the absolute numbers; what carries over is how
4.0 compares with 3.20 on the same machine on the same day.</p>
<h3 id="a-firing-end-to-end">A firing, end to end</h3>
<p>One firing: acquire, fire, run a job that does nothing, complete. <code>MaxBatchSize</code> equals <code>MaxConcurrency</code> in
these runs, since the scheduler refuses a batch larger than the pool.
<code>BatchTriggerAcquisitionFireAheadTimeWindow</code> is one second instead of the shipped zero. A batch ends at the
first trigger's fire time, or now if that is later, plus the window, so at zero it still takes every trigger
already due. These figures predate 4.3's automatic <code>MaxBatchSize</code>; at 4.2's shipped value of 1, a batch is
one trigger.</p>
<table>
<thead>
<tr>
<th>Store</th>
<th>MaxConcurrency</th>
<th>3.20</th>
<th>4.0</th>
<th>Per firing</th>
</tr>
</thead>
<tbody><tr>
<td>PostgreSQL</td>
<td>10</td>
<td>9.87 ms / 136 KB</td>
<td>6.18 ms / 56 KB</td>
<td>1.6x faster, 2.4x less garbage</td>
</tr>
<tr>
<td>PostgreSQL</td>
<td>50</td>
<td>9.21 ms / 132 KB</td>
<td>6.13 ms / 53 KB</td>
<td>1.5x faster, 2.5x less garbage</td>
</tr>
<tr>
<td><code>RAMJobStore</code></td>
<td>10</td>
<td>2.58 µs / 3.25 KB</td>
<td>2.16 µs / 2.57 KB</td>
<td>1.2x faster, 21 % less garbage</td>
</tr>
<tr>
<td><code>RAMJobStore</code></td>
<td>50</td>
<td>2.71 µs / 3.29 KB</td>
<td>1.81 µs / 2.57 KB</td>
<td>1.5x faster, 21 % less garbage</td>
</tr>
</tbody></table>
<ul>
<li>About 162 firings a second per node on PostgreSQL, and about 460,000 to 550,000 on <code>RAMJobStore</code>, on this
machine.</li>
<li>The PostgreSQL gain is the batched fire path: a firing costs <strong>1.27 database commits</strong>, where it used to
cost one round trip per statement.</li>
<li>The in-memory rows are medians of five alternating pairs under load, not tight single figures like the
PostgreSQL rows: read the ratio, not the absolute. The benchmark README has the ranges.</li>
<li>4.0 once measured 1.4x <em>slower</em> on <code>RAMJobStore</code>
(<a href="https://github.com/quartznet/quartznet/issues/3674">#3674</a>). The cause was in the in-memory store: a
dictionary allocated and discarded per firing, and a lock taken asynchronously where 3.x took a monitor,
so most store calls on the fire path suspended and paid a thread-pool hop. Both are fixed. The DI scope,
middleware pipeline, execution-group ledger and retry-policy check each measured cheaper than the 3.x
code they replaced, or free.</li>
</ul>
<p><strong>A bigger pool does not start firings faster.</strong> Five times the threads bought about 17 % on
<code>RAMJobStore</code> and nothing measurable on PostgreSQL, because a node's store operations serialised on one
lock: <code>TRIGGER_ACCESS</code> on a persistent store, the store's own monitor in memory. Since 4.3 a firing whose
job allows concurrent execution completes without that lock, so completions commit in parallel; acquisition
and the fire still take it. <code>MaxConcurrency</code> buys more <em>jobs</em> running at once — see
<a href="#/quartz-4.x/operations#sizing-a-cluster">Sizing a cluster</a>.</p>
<h3 id="the-execution-history-s-status-row">The execution history's status row</h3>
<p>With <a href="#/quartz-4.x/tutorial/job-stores#execution-history-in-the-database"><code>UseExecutionHistory()</code></a>, a completion writes
its history row and its job's <code>QRTZ_JOB_STATUS</code> row in one transaction, before the trigger completes. Runs of
one job that complete at the same moment take turns on that row, each holding it through its commit.</p>
<p>Measured with <code>--one-off-census</code>: PostgreSQL 15.1, one job fired by 500 one-off triggers, <code>MaxConcurrency</code> 10,
history on, over six arms:</p>
<table>
<thead>
<tr>
<th>History write</th>
<th>Firings/s</th>
<th>Statements per firing</th>
<th>Transactions per firing</th>
</tr>
</thead>
<tbody><tr>
<td>Row alone (4.3)</td>
<td>113–248</td>
<td>1</td>
<td>1</td>
</tr>
<tr>
<td>Row and status (4.4)</td>
<td>77–189</td>
<td>2; 3 on the job's first run</td>
<td>1</td>
</tr>
</tbody></table>
<ul>
<li>With the history off, or with runs spread over many jobs, nothing waits: no other write takes that row.</li>
<li>The wait is in the status update: 3.3–20.7 s per 500 firings, 7–41 ms a firing.</li>
<li><a href="#/quartz-4.x/tutorial/job-stores#write-behind">Write behind</a> takes the write off the worker and updates each
job's status once per flush. It costs up to one interval of history in a crash, and reads lag by as much.</li>
</ul>
<h3 id="scheduling-and-cron">Scheduling and cron</h3>
<p>The 3.14 figures are a published comparison's, from another machine. The 4.2 figures are from the
benchmark README, on an AMD Ryzen 9 5950X:</p>
<table>
<thead>
<tr>
<th>Operation</th>
<th>3.14</th>
<th>4.2</th>
</tr>
</thead>
<tbody><tr>
<td>Parse a <code>CronExpression</code></td>
<td>3.0–4.6 µs / 8.7–12.9 KB</td>
<td>219–291 ns / 504–656 B</td>
</tr>
<tr>
<td><code>GetNextValidTimeAfter</code></td>
<td>1.1–1.3 µs / 2.7–3.2 KB</td>
<td>31–46 ns / <strong>0 B</strong></td>
</tr>
<tr>
<td><code>ScheduleJob</code>, cron trigger, into <code>RAMJobStore</code></td>
<td>31 µs / 38.7 KB</td>
<td>7.3 µs / 4.5 KB</td>
</tr>
</tbody></table>
<p>Also measured: <a href="#/quartz-4.x/db/#indexes-and-the-acquisition-index-in-particular">the acquisition index</a>, over a
hundred thousand triggers on four engines, and
<a href="#/quartz-4.x/tutorial/execution-groups#cluster-scoped-limits">the cluster-wide execution ceiling</a>, which costs one
aggregate per acquisition attempt.</p>
<h3 id="against-other-net-schedulers">Against other .NET schedulers</h3>
<p><a href="https://github.com/quartznet/quartznet/blob/main/src/Quartz.Benchmark.Competitors/README.md"><code>src/Quartz.Benchmark.Competitors</code></a>
runs Quartz, <strong>TickerQ 10.4.0</strong> and <strong>Hangfire 1.8.25</strong> on one machine in one sitting, over the same
workloads with the same worker limit, counting inside the executing job on every side:</p>
<table>
<thead>
<tr>
<th></th>
<th>Quartz.NET</th>
<th>TickerQ 10.4.0</th>
<th>Hangfire 1.8.25</th>
</tr>
</thead>
<tbody><tr>
<td>One execution, in memory</td>
<td>3.9-5.5 µs / 3.5 KB</td>
<td>8.7-10.3 µs / 4.9-5.4 KB</td>
<td>14.9-17.1 µs / 24.4 KB</td>
</tr>
<tr>
<td>One execution, PostgreSQL</td>
<td>11.3-11.8 ms / 90 KB</td>
<td>2.9-3.2 ms / 49 KB</td>
<td>15.8 ms / 102 KB</td>
</tr>
<tr>
<td>Statements per execution, PostgreSQL</td>
<td>26.0</td>
<td>1.96</td>
<td>61.6</td>
</tr>
<tr>
<td>Schedule to execute on an idle node, p50 / p99</td>
<td>58-70 µs / 261-441 µs</td>
<td>14.7 ms / 15.6-16.0 ms</td>
<td>94-235 µs / 1.0-22.5 ms</td>
</tr>
<tr>
<td>Writing one schedule</td>
<td>7.7-7.9 µs / 3.5 KB</td>
<td>1.1-1.3 µs / 562 B</td>
<td>6.5-7.1 µs / 7.2 KB</td>
</tr>
</tbody></table>
<ul>
<li>The Quartz column uses <strong>shipped defaults</strong>, not the batched settings above; batching moves the two
PostgreSQL rows to 10.2-10.5 ms and 19.6 statements.</li>
<li>The latency row is each library's fastest "run this now": <code>StartNow</code> for Quartz, a null <code>ExecutionTime</code>
for TickerQ, <code>Enqueue</code> for Hangfire. Through Hangfire's scheduler instead it is 30 ms (in the benchmark
README).</li>
<li><code>MaxConcurrency</code> is ten on all three. That is Quartz's default; TickerQ's is <code>Environment.ProcessorCount</code>
and Hangfire's <code>ProcessorCount × 5</code>, which on this machine would have given Hangfire sixteen times the
workers. The other two also get a faster poll than they ship with; everything else is each library's
default.</li>
</ul>
<p><strong>Results.</strong> Quartz starts an execution faster in memory, allocates less, and gets a "run now" job to a
worker an order of magnitude sooner. On a one-second recurring schedule at its defaults it was the only
one of the three to fire all six thousand firings within fifty milliseconds of the due second. <strong>It loses
the database rows to TickerQ clearly</strong> — 3.5-4× on time and more than tenfold on statements — and the
schedule-writing row by six to eight times. Part of that is the workload: these rows schedule one-off
jobs, which Quartz deletes on completion and TickerQ leaves in its table.</p>
<h3 id="what-has-been-run-against-a-cluster">What has been run against a cluster</h3>
<p><strong>The soak test</strong>: two clustered nodes sharing one scheduler name, 30 minutes per run. The workload covers
every trigger family including recurrence, a <code>[DisallowConcurrentExecution]</code> job behind an overlap
detector, a retry policy over a job that always fails, and a job that overruns its <code>AddJobTimeout</code> budget.
Induced failures: both nodes in standby past the misfire threshold; one node killed with an <code>EXECUTING</code> row
left and its check-in aged; that node replaced once the survivor had recovered it.</p>
<p>Every run passed and ended the same way: no <code>ACQUIRED</code> or <code>BLOCKED</code> triggers, <code>QRTZ_FIRED_TRIGGERS</code>
empty, every trigger family on schedule, <strong>no overlapping firing of the serial job across nodes</strong> (peak
observed concurrency 1), exactly one interrupted firing recovered by the survivor, no unexpected scheduler
error or unobserved task exception, and heap and handle counts no larger at the end than at the start. No
tolerance was widened; the fixture's assertions are the release's.</p>
<table>
<thead>
<tr>
<th>Run</th>
<th>Serial job firings</th>
<th>Retry-policy re-fires</th>
<th>Overruns interrupted</th>
<th>Heap / handles</th>
</tr>
</thead>
<tbody><tr>
<td>beta.1, PostgreSQL</td>
<td>2,662</td>
<td>356</td>
<td>178</td>
<td>5 MB / ~635</td>
</tr>
<tr>
<td>beta.1, SQL Server</td>
<td>2,367</td>
<td>346</td>
<td>175</td>
<td>5 MB / ~730</td>
</tr>
<tr>
<td>release candidate <code>2e207e37b</code>, PostgreSQL, 2026-09-03</td>
<td>2,661</td>
<td>356 of 534 attempts</td>
<td>178</td>
<td>4–5 MB / 619–640</td>
</tr>
<tr>
<td>rc.1 <code>97505ecce</code>, SQL Server, 2026-09-03</td>
<td>2,578</td>
<td>355 of 532 attempts</td>
<td>178</td>
<td>4–5 MB / 706–756</td>
</tr>
<tr>
<td>4.1 runtime tenant <code>b67f0faa9a</code>, 2026-09-09 (cluster)</td>
<td>2,645</td>
<td>356 of 534 attempts</td>
<td>178</td>
<td>—</td>
</tr>
</tbody></table>
<p>Firings per family (simple / daily-time-interval / calendar-interval / cron / recurrence), and when the
survivor replayed the killed node's firing:</p>
<ul>
<li><strong>Release candidate, PostgreSQL</strong> — 890 / 591 / 444 / 355 / 296; a second after the kill. Repeated
because sixteen commits had touched <code>Quartz</code> since beta.1.</li>
<li><strong>rc.1, SQL Server</strong> — 890 / 594 / 446 / 357 / 297, within about 1% of the schedule; <code>soak-node-a</code>
replayed it in the same second, and the killed node's <code>EXECUTING</code> row was gone at the end. Run because
rc.1 drops <code>IDX_QRTZ_T_NFT_ST_MISFIRE</code>, so it provisioned a new <code>tables_sqlServer.sql</code>, and to cover
rc.1's store changes: the paused-job-group probe every trigger store makes, and column-level schema
validation, which all three nodes passed at startup.</li>
<li><strong>4.1 cluster</strong> — 890 / 591 / 444 / 354 / 296; a second after the kill.</li>
</ul>
<p>4.0.0 is two <code>Quartz</code> commits after <code>97505ecce</code>, and neither is reached by the soak. <code>SelectJobForTrigger</code>
now also selects <code>IS_NONCONCURRENT</code> and <code>IS_UPDATE_DATA</code>, so a process without the job's class still reads
its flags (#3705); only rescheduling, editing and deleting a trigger reach it. <code>QuartzHostedService</code>'s stop
path changed; the fixture builds its nodes in containers of its own and never enters it. The figures stand
for the release.</p>
<p><strong>A runtime-added tenant (4.1).</strong> 4.1 is the first release in which a scheduler can arrive after the
container is built. In the 4.1 run above, a third scheduler was added to node A's container through
<a href="#/quartz-4.x/multi-tenancy"><code>ISchedulerRuntime.Add</code></a>, under its own <code>SCHED_NAME</code> in the same tables, with a
<code>[DisallowConcurrentExecution]</code> job every two seconds and an ordinary one every second. It was restarted
through <code>ISchedulerRuntime.Restart</code> with a thirty-second drain every three minutes, and removed and re-added
from the same recipe every seven: twelve rebuilds, thirteen generations.</p>
<ul>
<li>Its ordinary trigger had <strong>1,796 scheduled fire times and fired each exactly once.</strong> A rebuild gap is
under a second, far inside the misfire threshold, so each generation caught up what it missed.</li>
<li>Its serial job's peak observed concurrency was <strong>1</strong> over 898 firings across the thirteen generations;
the trigger rows carry the block over a rebuild.</li>
<li>No drain was abandoned, and every rebuild was firing again within 0.9 s against a budget of ten.</li>
<li>It ended with nothing <code>ACQUIRED</code> or <code>BLOCKED</code> under either scheduler name, <code>QRTZ_FIRED_TRIGGERS</code> empty for
both, and a 5 MB live heap behind 629–656 handles across all thirty samples.</li>
<li><strong>A non-clustered scheduler's instance id is <code>NON_CLUSTERED</code> in every generation</strong>, because the id
generator is not called for an unshared store. To tell generations apart, use something else: the
fixture stamps an ordinal into the scheduler's <code>SchedulerContext</code> as the recipe runs.</li>
</ul>
<p>The harness is <code>ClusteredSoakTestBase</code> in <code>Quartz.Tests.Integration</code>: opt-in (<code>[Category("LongRunning")]</code>,
<code>QUARTZ_SOAK_MINUTES</code>), run before a tag, not in CI.</p>
<h2 id="health-checks-and-probes">Health checks and probes</h2>
<p>The check in <code>Quartz</code> asserts that the scheduler can fire, that its job store answers a query, and, when
clustered, that this node is still checking in. With <code>StaleFiringTolerance</code> set, it also asserts that
nothing schedulable is badly overdue.</p>
<table>
<thead>
<tr>
<th>Scheduler</th>
<th>Reports</th>
</tr>
</thead>
<tbody><tr>
<td>Running, store responds</td>
<td><em>healthy</em></td>
</tr>
<tr>
<td>In standby</td>
<td><em>degraded</em></td>
</tr>
<tr>
<td>Shutting down or shut down, or the store threw</td>
<td><em>unhealthy</em></td>
</tr>
<tr>
<td>In <code>Created</code>, and the hosted service should have started it</td>
<td><em>unhealthy</em></td>
</tr>
<tr>
<td>In <code>Created</code> with <code>AutoStart = false</code>, started by the application</td>
<td><em>degraded</em></td>
</tr>
</tbody></table>
<p>The last row is the normal state for <a href="#/quartz-4.x/how-tos/external-leader">an external leader election</a> and
<a href="#/quartz-4.x/how-tos/embedding-quartz-in-a-library">embedding Quartz in a library</a>. The check registers on the
standard <code>IHealthChecksBuilder</code> and needs nothing from ASP.NET Core, so it works on a <code>dotnet/runtime</code>
image.</p>
<pre data-lang="csharp"><code>// Tagged, so a readiness endpoint can select it while the liveness endpoint does not: a
// scheduler in standby, or one whose database is unreachable, should leave the rotation
// without the process being killed.
services.AddHealthChecks().AddQuartz(options =&gt; options.Tags.Add("ready"));</code></pre>
<p><strong>It does not assert that anything fires, unless you ask.</strong> An empty schedule, a paused group or a starved
thread pool is healthy.</p>
<ul>
<li><code>QuartzHealthCheckOptions.StaleFiringTolerance</code> (<code>null</code>, so off, by default) changes that: a schedulable
trigger overdue by more than that many of the store's misfire thresholds is <em>degraded</em>, twice as far is
<em>unhealthy</em>, and the report names the trigger and when it was due. See
<a href="#/quartz-4.x/packages/hosted-services-integration#saying-that-a-scheduler-has-stopped-firing">Saying that a scheduler has stopped firing</a>.</li>
<li>That is about the queue, not a particular job. Also alert on a job you expect to see regularly, from the
<em>count</em> of <code>quartz.job.execution.duration</code> — a histogram with no observations is the signal:</li>
</ul>
<pre data-lang="promql"><code># no execution of the nightly close in the last 25 hours, on any node of the cluster
sum(increase(quartz_job_execution_duration_count{quartz_job_name="nightly-close"}[25h])) == 0</code></pre>
<ul>
<li>Leave room in the window for jitter and a retry, and alert per job that matters: in aggregate, a busy
fleet hides one job that stopped. Which attributes are high-cardinality and should be dropped in a view:
<a href="#/quartz-4.x/packages/opentelemetry-integration#metrics">Observability</a>.</li>
<li>When a job's <em>absence</em> is the incident, query the store too for a trigger whose <code>NextFireTimeUtc</code> is far
in the past, or one in <code>Error</code>. <code>new TriggerQuery { State = TriggerState.Normal, NextFireTimeBefore = cutoff }</code>
is the query the tolerance issues.</li>
<li><code>QuartzHealthCheckOptions.RequiredJobs</code>, or <code>RequireSuccessWithin</code> on the job, puts a job in the check itself: a
required job that has not succeeded within its window is <em>degraded</em>, or <em>unhealthy</em> if you say so, and one that is
failing or has a trigger in <code>Error</code> is <em>degraded</em>. It reads the execution history. See
<a href="#/quartz-4.x/how-tos/job-outcomes#jobs-that-need-attention">Jobs that need attention</a>.</li>
<li>On a node that <a href="#/quartz-4.x/tutorial/execution-groups#routing-which-node-serves-a-group">routes execution groups</a>,
<code>QuartzHealthCheckOptions.UnservedExecutionGroupTolerance</code> (<code>3</code> by default) reports <em>degraded</em> when a
schedulable trigger of a group this node does not serve is overdue by more than that many misfire
thresholds, naming each group with a count and the oldest fire time: no live node is serving it. A node
that routes nothing makes no query.</li>
</ul>
<p><strong>Of the cluster, it reports only a node that has stopped checking in.</strong> A node whose cluster manager is
wedged on the database can still fire and say <code>Running</code> while its peers recover its triggers. So a
<strong>clustered</strong> scheduler reports <em>degraded</em>, naming the node and how late it is, when its last check-in is
older than <code>QuartzHealthCheckOptions.ClusterCheckinTolerance</code> (<code>3</code> by default) times its own check-in
interval. <code>null</code> or <code>0</code> skips the query. For the state of peers, use the
<a href="#/quartz-4.x/tutorial/advanced-enterprise-features">node listing</a>.</p>
<p><strong>Degraded passes an HTTP probe by default.</strong> ASP.NET Core maps <code>Degraded</code> to 200, like <code>Healthy</code>, so a
standby scheduler looks healthy to anything reading the status code.</p>
<ul>
<li>To take a standby node out of rotation, map <code>Degraded</code> to 503 in <code>HealthCheckOptions.ResultStatusCodes</code>.</li>
<li>Under Aspire this interacts with <code>WithHttpHealthCheck</code>; <a href="#/quartz-4.x/how-tos/aspire">the Aspire how-to</a> has the
table, including that a worker project has no health endpoint to poll.</li>
<li><code>AddQuartzHealthChecks(options =&gt; options.StandbyStatus = HealthStatus.Unhealthy)</code> changes the verdict
itself rather than its status code, so a probe reading the <code>HealthCheckService</code> directly sees it too. It
covers standby only; a scheduler in <code>Created</code> because <code>AutoStart = false</code> still reports degraded.</li>
</ul>
<p>What else to watch — the <code>Quartz</code> activity source, the <code>quartz</code> meter, and what the instruments cover —
is in <a href="#/quartz-4.x/packages/opentelemetry-integration">Observability</a> and
<a href="#/best-practices#what-to-watch">What to watch</a>.</p>
<h2 id="see-also">See also</h2>
<ul>
<li><a href="#/quartz-4.x/production-checklist">Before you go live</a> — the decisions this page assumes, as a pre-deploy list</li>
<li><a href="#/quartz-4.x/migration-guide#upgrading-a-running-deployment">Upgrading a running deployment</a> — the ordered
sequence; the rolling upgrade here is its step four</li>
<li><a href="#/quartz-4.x/log-events">Log Events</a> — every event id, its level and its message template</li>
<li><a href="#/quartz-4.x/tutorial/advanced-enterprise-features">Clustering</a> — configuring a cluster</li>
<li><a href="#/troubleshooting">Troubleshooting</a> — symptoms and what to do about each</li>
<li><a href="#/best-practices">Best Practices</a> — the decisions this page assumes</li>
<li><a href="#/quartz-4.x/db/">Database Schema</a> and <a href="#/database/schema-changes">Schema Changes</a> — what the tables hold and
what each version added</li>
<li><a href="https://github.com/quartznet/quartznet/blob/main/src/Quartz.Benchmark/README.md"><code>Quartz.Benchmark</code></a> — the numbers above, with their method and caveats</li>
<li><a href="#/quartz-4.x/configuration/reference#persistent-job-store">Configuration Reference</a> — every setting named here,
with its default</li>
</ul>
`
})
