// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/database/schema-changes", {
  ko: `<p>데이터베이스 스키마를 변경하는 모든 <code>Quartz.NET</code> 릴리스, 순서, 실행하는 마이그레이션과 당신이 그것을 건너면 무슨 일이 일어나는.</p>
<p><code>Quartz.NET</code>는 스키마를 무술하지 않습니다. 4.x 저장소는 자체가 누락 된 스키마를 생성하도록 요청했지만 기존의 한 가지를 이동할 수 없습니다. 가드 <code>CREATE TABLE</code>은 내부를 찾고없는 테이블을 건너 뛰기 때문에 테이블이 열을 누락했습니다. 현재 버전에서 대상 버전으로 읽고 각 섹션 목록을 실행하십시오. <a href="#/quartz-4.x/tutorial/job-stores#creating-the-schema">↗ 스키마 생성</a></p>
<blockquote class="warn">
<p><strong>WARNING</strong> 항상 당신의 생산 데이터베이스의 사본에 대한 테스트 환경에서 마이그레이션 스크립트를 실행.</p>
</blockquote>
<h2 id="how-to-use-this-page">이 페이지를 사용하는 방법</h2>
<p>스크립트는 <a href="https://github.com/quartznet/quartznet/tree/main/database/migrations">database/migrations/</a>, 버전 당 하나의 폴더에 살고 있습니다. 각 폴더에서, 스프릭스가 데이터베이스에 일치하는 파일을 실행합니다. <code>_sqlServer</code>, <code>_postgres</code>, <code>_mysql_innodb</code>, <code>_oracle</code>, <code>_sqlite</code>, <code>_firebird</code>. 각 파일은 편집이 없기 때문에 실행됩니다.</p>
<ul>
<li>당신이 어디와 어디 갈, ascending 순서, 그리고 아무도 건너 뛰는 사이에 모든 버전을 적용. 일부 마이그레이션 옵션 (당신은 그들을 멸종 할 수 있습니다), 하지만 그들은 합리적, 대안이 아닙니다. 3.17을 실행하고 나중에 3.19을 실행하면 3.17 열이 없어집니다. 다시 돌아와 그것을 추가하지 마십시오.</li>
<li><strong>재 실행은 안전합니다.</strong> SQL Server 1.0→2.0을 제외한 모든 스크립트는 동작하기 전에 확인을 합니다. 따라서 마이그레이션을 다시 실행하면 반 승인 마이그레이션이 재 실행될 수 있습니다. 예외는 SQLite <code>ADD COLUMN</code> : SQLite는 조건부 DDL이 없으며 두 번째 실행에 실패합니다.</li>
<li>신선한 설치가 필요 없습니다. <a href="https://github.com/quartznet/quartznet/tree/main/database/tables">database/tables/</a>의 스크립트는 이미 아래 모든 것을 만듭니다.</li>
</ul>
<h2 id="what-do-i-need">어떻게 해야 하나요?</h2>
<table>
<thead>
<tr>
<th>에 의해</th>
<th>Going to</th>
<th>실행하는 것</th>
</tr>
</thead>
<tbody><tr>
<td>1.x</td>
<td>any 2.x/3.x</td>
<td><a href="#/database/schema-changes#version-2-0">2.0</a>, <a href="#/database/schema-changes#version-2-2">2.2</a>, <a href="#/database/schema-changes#version-2-6">2.6</a>, 그 다음 3.x를 다음과 같이</td>
</tr>
<tr>
<td>2.0 / 2.1</td>
<td>3.x</td>
<td><a href="#/database/schema-changes#version-2-2">2.2</a>, <a href="#/database/schema-changes#version-2-6">2.6</a>, <a href="#/database/schema-changes#version-3-0">3.0</a>, 그 다음 옵션 3.x 하나</td>
</tr>
<tr>
<td>2.2–2.5</td>
<td>3.x</td>
<td><a href="#/database/schema-changes#version-2-6">2.6</a>, <a href="#/database/schema-changes#version-3-0">3.0</a>, 그 다음 옵션 3.x 하나</td>
</tr>
<tr>
<td>2.6</td>
<td>3.x</td>
<td><a href="#/database/schema-changes#version-3-0">3.0</a>, 그 다음 옵션 3.x 하나</td>
</tr>
<tr>
<td>3.0–3.16</td>
<td>최신 3.x</td>
<td><a href="#/database/schema-changes#version-3-17">3.17</a>, <a href="#/database/schema-changes#version-3-18">3.18</a>, <a href="#/database/schema-changes#version-3-19">3.19</a>, <a href="#/database/schema-changes#version-3-20">3.20</a>을 설명합니다. - 모든 옵션.</td>
</tr>
<tr>
<td>any 3.x</td>
<td>4.0 / 4.1</td>
<td><a href="#/database/schema-changes#version-4-0">4.0</a> - 필수, 그것은 3.17에서 모든 것을 접습니다</td>
</tr>
<tr>
<td>any 3.x</td>
<td>4.2</td>
<td><a href="#/database/schema-changes#version-4-0">4.0</a>, <a href="#/database/schema-changes#version-4-2">4.2</a>을 설명합니다. - 모두 필수.</td>
</tr>
<tr>
<td>any 3.x</td>
<td>4.3+</td>
<td><a href="#/database/schema-changes#version-4-0">4.0</a>, <a href="#/database/schema-changes#version-4-2">4.2</a>, 그 다음 <a href="#/database/schema-changes#version-4-3">4.3</a>을 설명합니다. - 모든 필수.</td>
</tr>
<tr>
<td>4.0 / 4.1</td>
<td>4.2</td>
<td><a href="#/database/schema-changes#version-4-2">4.2</a> 설명합니다. - 필수.</td>
</tr>
<tr>
<td>4.0 / 4.1</td>
<td>4.3+</td>
<td><a href="#/database/schema-changes#version-4-2">4.2</a>, 그 다음 <a href="#/database/schema-changes#version-4-3">4.3</a> — 모두 필수</td>
</tr>
<tr>
<td>4.2</td>
<td>4.3+</td>
<td><a href="#/database/schema-changes#version-4-3">4.3</a>을 설명합니다. - 필수; 그 후 <a href="#/database/schema-changes#version-4-6">4.6</a> +에 대한.</td>
</tr>
<tr>
<td>4.3</td>
<td>4.4 / 4.5</td>
<td>아무런 의무도 설명합니다. <a href="#/database/schema-changes#version-4-4">4.4</a> <code>UseExecutionHistory()</code>에서만.</td>
</tr>
<tr>
<td>4.3 / 4.4 / 4.5</td>
<td>4.6+</td>
<td><a href="#/database/schema-changes#version-4-6">4.6</a>: 버전, 중단 및 불 임계값 란 필수, 역사는 선택 색인합니다; <a href="#/database/schema-changes#version-4-4">4.4</a> <code>UseExecutionHistory()</code>에서만; <a href="#/database/schema-changes#version-4-7">4.7</a>+를 위해 그 후에 <a href="#/database/schema-changes#version-4-9">4.9</a>+를 위해;</td>
</tr>
<tr>
<td>4.6</td>
<td>4.7+</td>
<td><a href="#/database/schema-changes#version-4-7">4.7</a>: 고정 지연 란, 필수; 그 후에 <a href="#/database/schema-changes#version-4-9">4.9</a>+를 위해 4.9</td>
</tr>
<tr>
<td>4.7 / 4.8</td>
<td>4.9+</td>
<td><a href="#/database/schema-changes#version-4-9">4.9</a>: 발생 열, 필수; <code>UseExecutionHistory()</code>와 트리거 상태 테이블; misfire 역사의 트리거 인덱스 선택; <a href="#/database/schema-changes#version-4-10">4.10</a> +에 대 한 4.10</td>
</tr>
<tr>
<td>4.9</td>
<td>4.10+</td>
<td>아무것도 필수. <a href="#/database/schema-changes#version-4-10">4.10</a>, 두 스크립트 모두, <code>UseExecutionHistory()</code>과 함께</td>
</tr>
</tbody></table>
<h2 id="upgrading-to-4-x-is-mandatory">4.x에 업그레이드하는 것이 필수입니다</h2>
<p>이것은 당신이 끊을 수 없습니다 하나의 마이그레이션입니다.</p>
<ul>
<li><code>MISFIRE_ORIG_FIRE_TIME</code>, <code>EXECUTION_GROUP</code>, <code>PREFERRED_NODE</code> 및 <code>PREFERRED_NODE_AUTO</code>의 경우 스케줄러가 시작될 때 <strong>3.x</strong> 프로브. 열이 누락되면 경고를 기록하고 기능을 꺼냅니다. 그 마이그레이션은 3.x에 선택되어 있습니다.</li>
<li>4.x는 그 조사를 제거하고 모든 4개의 란 존재를 가정합니다. 그것은 또한 <code>QRTZ_TRIGGERS</code>에 2개의 란 3.x가, <code>RETRY_POLICY</code> 및 <code>RETRY_ATTEMPT</code>를 결코 가지고 있고, 테이블 3.x는 결코, <code>QRTZ_PAUSED_JOB_GRPS</code>를 결코 가지고 있었습니다.</li>
</ul>
<p>따라서 모든 선택적인 마이그레이션 적용을 가진 3.x 데이터베이스는 <a href="#/database/schema-changes#version-4-0">4.0</a>까지 4.x와 작동하지 않습니다 적용되었습니다.</p>
<p>4.x는 시작할 때 필요한 모든 테이블을 조회할 수 있는지 확인합니다. 이 마이그레이션으로 3.x의 기존 테이블에 추가되는 열마다 <code>SELECT &lt;column&gt; … WHERE 1 = 0</code>을 한 번씩 실행합니다. 테이블이나 해당 열이 없으면 연결을 거부하고 메시지에 열과 스크립트 이름을 표시합니다. 열의 타입이나 너비까지 검사하지는 않으므로 전체 스크립트를 실행하세요.</p>
<hr/>
<h2 id="version-2-0">버전 2.0</h2>
<p>1.x에서 업그레이드 할 때 필수. 나중에 이 실행 될 때까지 적용되지 않습니다.</p>
<p>1.x → 2.x 스키마 오버하울:</p>
<ul>
<li><p>청취 테이블이 떨어졌다는 것</p>
</li>
<li><p><code>varchar(1)</code> 플래그 컬럼이 실제 <code>bit</code> 컬럼이 되게 됩니다.</p>
</li>
<li><p><code>IS_STATEFUL</code>이 <code>IS_NONCONCURRENT</code> 및 <code>IS_UPDATE_DATA</code>로 대체됩니다.</p>
</li>
<li><p><code>SCHED_NAME</code>은 각 테이블에 추가되며, 1 차 키와 인덱스가 다시 제작됩니다.</p>
</li>
<li><p>스크립트를 설명합니다: <a href="https://github.com/quartznet/quartznet/blob/main/database/migrations/2.0/schema_10_to_20_upgrade_sqlServer.sql">migrations/2.0/schema_10_to_20_upgrade_sqlServer.sql</a>.</p>
</li>
<li><p>SQL Server만 가능합니다. 샘플이며 다른 데이터베이스에 적합한 필요입니다.</p>
</li>
<li><p>idempotent는 아닙니다. 그것은 방울과 물체를 unconditionally 재구성합니다, 그래서 부분적으로 migrated 데이터베이스에 실패합니다. 일단, restorable 사본에 그것을 달립니다.</p>
</li>
</ul>
<blockquote class="warn">
<p>스크립트 기본값은 <code>SCHED_NAME</code>에서 <code>TestScheduler</code>로 덮어줍니다. 기존 데이터가 있는 경우 <code>quartz.scheduler.instanceName</code>에 일치하기 위해 변경하십시오.</p>
</blockquote>
<h2 id="version-2-2">버전 2.2</h2>
<p>2.0 또는 2.1에서 업그레이드 할 때 필수.</p>
<p><code>SCHED_TIME</code>을 <code>QRTZ_FIRED_TRIGGERS</code>로 추가하므로 복구 작업은 예정된 모든 것을 볼 수 있으며 실제 실행 시간 (<a href="https://github.com/quartznet/quartznet/issues/113">#113</a>).</p>
<ul>
<li>스크립트를 설명합니다: <a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/2.2">migrations/2.2/</a> — 모든 데이터베이스.</li>
</ul>
<p>열은 기본적으로 <code>NOT NULL</code>이 아니며 <code>ALTER</code>는 행을 붙인 테이블에 실패합니다. <code>QRTZ_FIRED_TRIGGERS</code>는 인풋 항목 만 보유하므로 스케줄러를 멈추고 먼저 정리하십시오.</p>
<pre data-lang="sql"><code>DELETE FROM QRTZ_FIRED_TRIGGERS;</code></pre>
<h2 id="version-2-6">버전 2.6</h2>
<p>2.5 이하에서 격상할 때 필수.</p>
<p><code>TIME_ZONE_ID</code>과 <code>QRTZ_SIMPROP_TRIGGERS</code>를 <code>QRTZ_CRON_TRIGGERS</code>로 추가하므로 트리거의 시간대는 재시작 (<a href="https://github.com/quartznet/quartznet/issues/136">#136</a>)을 생존합니다.</p>
<ul>
<li>스크립트를 설명합니다: <a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/2.6">migrations/2.6/</a> — 모든 데이터베이스.</li>
</ul>
<blockquote>
<p>이 마이그레이션의 <strong>TIP</strong> 이전 사본은 <code>QRTZ_SIMPROP_TRIGGERS</code>을 변경했습니다. <code>QRTZ_CRON_TRIGGERS</code>는 열을 너무 필요로합니다 (<a href="https://github.com/quartznet/quartznet/issues/1985">#1985</a>). 당신이 2.5 → 2.6을 업그레이드하면 몇 시간 전에 테이블이 두 테이블이 있는지 확인하십시오.</p>
</blockquote>
<h2 id="version-3-0">버전 3.0</h2>
<p>2.6에서 SQL Server 데이터베이스를 업그레이드 할 때 필수.</p>
<p><code>VARBINARY(MAX)</code> (<a href="https://github.com/quartznet/quartznet/issues/291">#291</a>)에 deprecated <code>IMAGE</code> 열을 변환합니다: <code>QRTZ_CALENDARS.CALENDAR</code>, <code>QRTZ_JOB_DETAILS.JOB_DATA</code>, <code>QRTZ_BLOB_TRIGGERS.BLOB_DATA</code> 및 <code>QRTZ_TRIGGERS.JOB_DATA</code>.</p>
<ul>
<li>스크립트를 설명합니다: <a href="https://github.com/quartznet/quartznet/blob/main/database/migrations/3.0/schema_26_to_30_upgrade_sqlServer.sql">migrations/3.0/schema_26_to_30_upgrade_sqlServer.sql</a>.</li>
<li>SQL Server 만; 다른 방언은 <code>IMAGE</code>을 사용.</li>
</ul>
<h2 id="version-3-17">버전 3.17</h2>
<p><strong>3.x에 선택. 4.x에 요구되는.</strong></p>
<p><code>MISFIRE_ORIG_FIRE_TIME</code>을 <code>QRTZ_TRIGGERS</code> (<a href="https://github.com/quartznet/quartznet/issues/2899">#2899</a>)에 추가합니다. 그것은 잘못 처리가 덮어쓰기 전에 원래 예정된 실행 시간을 저장합니다.</p>
<ul>
<li>스크립트를 설명합니다: <a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/3.17">migrations/3.17/</a> — 모든 데이터베이스.</li>
</ul>
<p><code>AdoJobStore</code>가 작동을 유지하지만 "불이 이제"무화 정책 <code>ScheduledFireTimeUtc</code>는 <code>FireTimeUtc</code>와 동일하지만 트리거가 불에 되어야합니다. <code>RAMJobStore</code>는 비범죄입니다.</p>
<pre data-lang="sql"><code>-- SQL Server
ALTER TABLE QRTZ_TRIGGERS ADD MISFIRE_ORIG_FIRE_TIME bigint NULL;</code></pre>
<h2 id="version-3-18">버전 3.18</h2>
<p><strong>3.x에 선택. 4.x에 요구되는.</strong></p>
<p><code>EXECUTION_GROUP</code>을 <code>QRTZ_TRIGGERS</code> 및 <code>QRTZ_FIRED_TRIGGERS</code> (<a href="https://github.com/quartznet/quartznet/pull/3004">#3004</a>)에 추가합니다. 이 그룹 태그는 각 노드 스레드 제한이 강제로 수행됩니다. 두 테이블이 필요합니다.</p>
<ul>
<li>스크립트를 설명합니다: <a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/3.18">migrations/3.18/</a> — 모든 데이터베이스.</li>
</ul>
<p>만약 당신이 그것을 건너뛰기: 그룹은 여전히 작동하지만, 제한은 인수 쿼리보다 오히려 인수 후 인수에 의해 적용된다, 그래서 노드는 트리거를 인수 다음 다시 넣어. <a href="#/quartz-3.x/tutorial/execution-groups">↗ 실행 그룹</a></p>
<pre data-lang="sql"><code>-- SQL Server
ALTER TABLE QRTZ_TRIGGERS ADD EXECUTION_GROUP nvarchar(200) NULL;
ALTER TABLE QRTZ_FIRED_TRIGGERS ADD EXECUTION_GROUP nvarchar(200) NULL;</code></pre>
<h2 id="version-3-19">버전 3.19</h2>
<p><strong>3.x에 선택. 4.x에 요구되는.</strong></p>
<p><code>PREFERRED_NODE</code> 및 <code>PREFERRED_NODE_AUTO</code>를 <code>QRTZ_TRIGGERS</code> (<a href="https://github.com/quartznet/quartznet/pull/3013">#3013</a>, <a href="https://github.com/quartznet/quartznet/pull/3144">#3144</a>)로 추가하여 노드 친화성을 다시 합니다. <a href="#/quartz-3.x/tutorial/node-affinity">↗ 노드 선호도</a></p>
<ul>
<li>스크립트를 설명합니다: <a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/3.19">migrations/3.19/</a> — 모든 데이터베이스.</li>
</ul>
<p>둘 모두 열을 함께 추가합니다. Quartz은 노드 친화성을 모두 사용할 수 있습니다.</p>
<p>그것을 건너면 노드 친화도 사용할 수 없습니다. 스케줄러는 시작시 경고를 기록하고 3.18에서 정확히 동작합니다.</p>
<pre data-lang="sql"><code>-- SQL Server
ALTER TABLE QRTZ_TRIGGERS ADD PREFERRED_NODE nvarchar(200) NULL;
ALTER TABLE QRTZ_TRIGGERS ADD PREFERRED_NODE_AUTO bit NOT NULL DEFAULT 0;</code></pre>
<h2 id="version-3-20">버전 3.20</h2>
<p><strong>선택, 성능 만.</strong></p>
<p><code>AdoJobStore</code> 문제 (<a href="https://github.com/quartznet/quartznet/pull/3203">#3203</a>)와 함께 인덱스 설정 정렬.</p>
<ul>
<li><p>스크립트를 설명합니다: <a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/3.20">migrations/3.20/</a> — 모든 데이터베이스.</p>
</li>
<li><p>Quartz 문 필터 <code>SCHED_NAME</code> 먼저, 하지만 몇 가지 배송 인덱스는 그것을 리드하지 않았다 단일 스케줄러 조회를 제공 할 수 없습니다. <code>PostgreSQL</code>는 최악이었다 : 11 지수의 9는 영향을 받았다, <code>IDX_QRTZ_T_NFT_ST</code>는 잘못된 순서에 그것의 열을했다.</p>
</li>
<li><p>가장 넓은 것의 왼쪽 접두사인 인덱스는, 또는 그 진술은 스캔을 떨어뜨릴 수 없다.</p>
</li>
<li><p>SQLite 이전에는 이차 색인이 없었다, 그래서 모든 취득 poll는 전체 테이블 검사이었다; 이 추가한다.</p>
</li>
</ul>
<p>당신이 그것을 건너 뛰는 경우: 모든 작품, 더 많은 인덱스 유지 보수 쓰기 및 읽기에 더 나쁜 계획. 현재 <code>tables/</code> 스크립트에서 생성 된 데이터베이스 이미 일치.</p>
<blockquote>
<p><strong>TIP</strong> 에서 바쁜 <code>PostgreSQL</code> 데이터베이스 사용 <code>CREATE INDEX CONCURRENTLY</code> / <code>DROP INDEX CONCURRENTLY</code>. Neither는 트랜잭션 블록 내부에서 실행할 수 있으므로 그 진술을 한 번에 실행하십시오.</p>
</blockquote>
<h2 id="version-4-0">버전 4.0</h2>
<p>필수. 위 참조. <a href="#/database/schema-changes#upgrading-to-4-x-is-mandatory">↗ 4.x에 업그레이드하는 것이 필수입니다</a></p>
<ul>
<li>스크립트를 설명합니다: <a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.0">migrations/4.0/</a> — 모든 데이터베이스.</li>
</ul>
<p>두 개의 파일이 있으며 다른 순간에 실행됩니다.</p>
<table>
<thead>
<tr>
<th>파일 설명</th>
<th>상태</th>
<th>실행할 때</th>
</tr>
</thead>
<tbody><tr>
<td><code>schema_30_to_40_upgrade_&lt;db&gt;.sql</code></td>
<td><strong>필수 여부</strong></td>
<td>이제. 3.x 노드가 여전히 안전합니다.</td>
</tr>
<tr>
<td><code>schema_30_to_40_indexes_&lt;db&gt;.sql</code></td>
<td>선택 사항, 성능 만</td>
<td>마지막 3.x 노드가 종료되거나, 이후의 오프라인 업그레이드를 종료합니다.</td>
</tr>
</tbody></table>
<h3 id="the-upgrade-file">업그레이드 파일 설명</h3>
<p><a href="#/database/schema-changes#version-3-17">3.17</a>, <a href="#/database/schema-changes#version-3-18">3.18</a> 및 <a href="#/database/schema-changes#version-3-19">3.19</a>의 모든 것을 적용하고, 재기 란과 <code>QRTZ_PAUSED_JOB_GRPS</code> 테이블 플러스. 선택된 마이그레이션을 적용하거나 사용하지 않도록 하십시오. 각 문은 감시됩니다. 따라서 부분적으로 마이그레이션된 데이터베이스에 안전합니다.</p>
<table>
<thead>
<tr>
<th>#</th>
<th>변경</th>
<th>상태</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td><code>MISFIRE_ORIG_FIRE_TIME</code> 열</td>
<td>*필수</td>
</tr>
<tr>
<td>2</td>
<td><code>EXECUTION_GROUP</code> 열</td>
<td>*필수</td>
</tr>
<tr>
<td>3</td>
<td><code>PREFERRED_NODE</code> / <code>PREFERRED_NODE_AUTO</code> 열</td>
<td>*필수</td>
</tr>
<tr>
<td>4</td>
<td><code>RETRY_POLICY</code> / <code>RETRY_ATTEMPT</code> 열</td>
<td>*필수</td>
</tr>
<tr>
<td>5</td>
<td><code>QRTZ_PAUSED_JOB_GRPS</code> 테이블</td>
<td>*필수</td>
</tr>
</tbody></table>
<p>섹션 1–3 접은 그들의 3.x 카운터에서. 섹션 4 과 5는 4.x에서 새로운, 그리고 왜이 마이그레이션은 3.x에 완전히 마이그레이션 데이터베이스에 필요한 이유입니다.</p>
<ul>
<li><code>RETRY_POLICY</code> 및 <code>RETRY_ATTEMPT</code> <code>QRTZ_TRIGGERS</code>에 트리거의 재시험 정책 (<a href="https://github.com/quartznet/quartznet/issues/3520">#3520</a>) : 저장 문자열 형태로 정책, 그리고 실행 발생의 많은 반향이 이루어졌다. 두는 기본적으로 무효이므로 기존 행은 "재량 정책"으로 읽을 수 없으며 다시 채우는 것은 없습니다.</li>
<li><strong>QRTZ_PAUSED_JOB_GRPS</strong>은 <code>QRTZ_PAUSED_TRIGGER_GRPS</code> (<a href="https://github.com/quartznet/quartznet/issues/3336">#3336</a>)를 미러링하는 일시적인 작업 그룹 당 한 줄을 보유합니다. 3.x는 기록 없이 작업 그룹을 일시 중지합니다. <code>IsJobGroupPaused</code>는 모든 그룹에 대해 <code>false</code> 응답하고 일시 중지가 잃었습니다. 4.x는 그룹 이름을 기록하므로 <code>JobGroup.Paused</code>는 정확하고 <code>QueryJobGroups(new JobGroupQuery { Paused = true })</code> 목록입니다. 작업이 없으면 그룹이 일시 중지 될 수 있습니다.</li>
</ul>
<p>이전 4.0 미리보기에서: 다시 파일을 실행합니다. 모든 진술은 보호되므로 두 번째는 미리보기가 부족한 것을 적용합니다. 재발열 열, 이 테이블은 미리 미리 미리 미리 준비하고, 사전 릴리스로 설정된 인덱스가 이동했습니다. SQLite에서 업그레이드 파일의 섹션 1–4은 감시되지 않습니다 (조건 <code>ADD COLUMN</code>), 그래서 <code>PRAGMA table_info(QRTZ_TRIGGERS)</code>을 확인하고 그 열이 누락 된 섹션 만 실행합니다. 인덱스 파일은 SQLite에 가해져 있습니다.</p>
<h3 id="the-index-file">인덱스 파일 설명</h3>
<p><a href="#/database/schema-changes#version-3-20">3.20</a>을 초로하고 4.x 인덱스 모양을 착륙합니다. 3.x 노드가 실행되지 않는 경우 별도입니다. <code>IDX_QRTZ_T_NFT_ST_MISFIRE</code>을 떨어뜨릴 수 있으므로 3.x는 불이 떨어뜨리고 4.x는 읽지 않습니다 (<a href="https://github.com/quartznet/quartznet/issues/3656">#3656</a>).</p>
<ul>
<li>아래쪽으로 상단을 실행하십시오. 방울은 성공한 위 창조물을 가정합니다. 당신이 좋아하는 것과 같이 그것을 다시 실행하십시오. 모든 문은 감시됩니다.</li>
<li>A 4.x 노드는 업그레이드 파일과 데이터베이스에 대해 잘 시작하지만이 것은 아닙니다. 그렇지 않으면 찾을 곳을 스캔합니다.</li>
</ul>
<p>어떤 변화:</p>
<ul>
<li><code>IDX_QRTZ_J_G_N</code>과 <code>IDX_QRTZ_T_G_N</code>를 추가합니다. <code>ORDER BY JOB_GROUP, JOB_NAME</code> 및 <code>ORDER BY TRIGGER_GROUP, TRIGGER_NAME</code>를 가진 4.x 목록 쿼리 페이지 및 1 차 키는 이름 - 베타 그룹입니다. 이 인덱스가 각 페이지가 스캔 플러스 분류되지 않고 있습니다.</li>
<li><code>IDX_QRTZ_T_NFT_ST</code>, 인수 지수, <code>(SCHED_NAME, TRIGGER_STATE, NEXT_FIRE_TIME)</code>에서 <code>(SCHED_NAME, TRIGGER_STATE, NEXT_FIRE_TIME ASC, PRIORITY DESC, MISFIRE_INSTR)</code> (<a href="https://github.com/quartznet/quartznet/issues/3510">#3510</a>)로 재 쉐프.<ul>
<li><code>NEXT_FIRE_TIME ASC, PRIORITY DESC</code>에 의한 인수 명령; 매칭 방향의 인덱스는 엔진이 모든 후보를 읽고 분류하는 대신 첫 번째 항목을 취할 수 있도록합니다. SQL Server에서 5,000의 돌연변이에 대한 왕복은 21.6 ms 및 20,395 논리가 0.6 ms 및 8.로 읽습니다.</li>
<li><code>MISFIRE_INSTR</code>은 인수 창 아래에 잘못된 트리거의 백로를 한 번에 한 테이블을 볼 때 인덱스 안쪽에 건너 뛰게됩니다.</li>
<li>이름은 변경되지 않지만 열은 아닙니다. 스크립트는 인덱스를 다시 떨어 뜨립니다. 가드 <code>CREATE INDEX</code>은 이름을 가져 와서 오래된 모양을 유지합니다.</li>
<li>Firebird는 세 개의 열 색인을 유지합니다. 그것의 색인은 전체 인덱스에 대한 한 방향으로 가져다 주므로이 것을 표현할 수 없습니다.</li>
</ul>
</li>
<li><code>IDX_QRTZ_T_NFT_ST_MISFIRE</code>, SQL Server, <code>MySQL</code>, Oracle 및 Firebird가 <code>(SCHED_NAME, MISFIRE_INSTR, NEXT_FIRE_TIME, TRIGGER_STATE)</code> 및 <code>PostgreSQL</code> 및 SQLite를 통해 생성 된 것을 드롭하지 않는 것은 결코하지 않았다 (<a href="https://github.com/quartznet/quartznet/issues/3656">#3656</a>).<ul>
<li><code>MISFIRE_INSTR</code>과는 잘못된 두 문장 모두 <code>&lt;&gt; -1</code>와 비교하고 B-tree가 과거를 추구 할 수 있습니다. 이러한 진술 필터 <code>SCHED_NAME</code> 및 <code>TRIGGER_STATE</code> 범위에 의해 평등 및 <code>NEXT_FIRE_TIME</code>에 의해: reshaped 취득 지수의 주요한 열.</li>
<li>그 모든 4 엔진에 계획하여 측정 된 계획은 최적화가 문 (<a href="https://github.com/quartznet/quartznet/issues/3608">#3608</a>, <a href="https://github.com/quartznet/quartznet/issues/3656">#3656</a>)에 대해 그것을 선택하지 않습니다. MySQL은 <code>MySQLDelegate</code>이 <code>FORCE INDEX</code> 힌트에 이름을 붙은 것처럼 보입니다. 이제는 인수 인덱스를 이름을 붙입니다.</li>
<li>드롭은 목적에 동일한 파일에 다시 모양 후 온다, 그래서 다시 모양을 가지고하지 않은 스키마 먼저 가지고하지 않는 인덱스로 결코 왼쪽.</li>
</ul>
</li>
</ul>
<p>노드 친화는 데이터 마이그레이션이 필요 없습니다. 3.x 및 4.x 저장소 핀은 동일하게.</p>
<h3 id="sqlite-trigger-names">SQLite 트리거 이름</h3>
<p><code>database/tables/tables_sqlite.sql</code>는 이제 4개의 레지덴셜-긴급 트리거 <code>QRTZ_DELETE_SIMPLE_TRIGGER</code>, <code>QRTZ_DELETE_SIMPROP_TRIGGER</code>, <code>QRTZ_DELETE_CRON_TRIGGER</code> 및 <code>QRTZ_DELETE_BLOB_TRIGGER</code>를 이름을 붙입니다. 그들은 <code>DELETE_SIMPLE_TRIGGER</code>이었다 그래서, 테이블 접두사 없음, 그래서 두 Quartz 스키마는 자신의 테이블 접두사에 대한 하나의 SQLite 데이터베이스를 공유 할 수 없습니다: 두 번째 <code>CREATE TRIGGER</code> 첫 번째로 충돌.</p>
<p><strong>기존 데이터베이스에 아무런 동작이 필요 없습니다.</strong> Quartz의 아무것도이 트리거 이름을; SQLite는 <code>QRTZ_TRIGGERS</code>을 떠날 때 자체를 실행, 그래서 이전 스키마는 오래된 이름 아래 작업을 유지. 동일한 파일에 두 번째 Quartz 스키마를 넣어만 이름을 지정합니다.</p>
<pre data-lang="sql"><code>DROP TRIGGER DELETE_SIMPLE_TRIGGER;
DROP TRIGGER DELETE_SIMPROP_TRIGGER;
DROP TRIGGER DELETE_CRON_TRIGGER;
DROP TRIGGER DELETE_BLOB_TRIGGER;</code></pre>
<p>그런 다음 현재 <code>tables_sqlite.sql</code>에서 다시 생성, 테이블 접두사 <code>QRTZ_</code>를 교체. 이에 대한 마이그레이션 스크립트가 없습니다; 그것은 아무것도 Quartz 저장소 또는 읽지 않습니다.</p>
<blockquote>
<p><strong>TIP</strong> <code>4.0</code> 스크립트는 <code>main</code>에서만 라이브합니다. <code>3.x</code> 분기 링크는 사본을 운반하는 것보다 오히려, 이 업그레이드는 4.x의 스키마에 의해 결정되고 사본은 stale을 갈 것입니다. 위의 링크는 오른쪽입니다.</p>
</blockquote>
<hr/>
<h2 id="version-4-2">버전 4.2</h2>
<p>두 개의 스크립트; 단지 첫번째 필수입니다.</p>
<ul>
<li><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.2">migrations/4.2/add_continuations_&lt;db&gt;.sql</a> — 4.2 이상에 대한 필수, 모든 데이터베이스</li>
<li><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.2">migrations/4.2/add_execution_history_&lt;db&gt;.sql</a> - <strong>선택 사항</strong>, <code>UseExecutionHistory()</code>로 구성된 저장소에 의해서만 필요</li>
</ul>
<h3 id="the-continuation-columns">continuation 열</h3>
<p>4.2 이상에 대한 필수. 4.0 이후 첫 번째 스키마 변경.</p>
<p><code>QRTZ_TRIGGERS</code>의 3개의 무효 란은 조건부 오염을 나타낸다: 저장소에서, 또 다른 트리거의 실행를 위해 트리거 (<a href="https://github.com/quartznet/quartznet/issues/3805">#3805</a>).</p>
<table>
<thead>
<tr>
<th>(주)</th>
<th>그것이 무슨 일이 든 지</th>
</tr>
</thead>
<tbody><tr>
<td><code>CONTINUES_TRIGGER_NAME</code></td>
<td>이 것을 촉구하는 트리거의 이름은</td>
</tr>
<tr>
<td><code>CONTINUES_TRIGGER_GROUP</code></td>
<td>트리거 그룹</td>
</tr>
<tr>
<td><code>CONTINUATION_CONDITION</code></td>
<td>기다림을 풀어주는 결과, flags (below)</td>
</tr>
</tbody></table>
<p><code>CONTINUATION_CONDITION</code> 플래그: <code>1</code> 성공, <code>2</code> 실패, <code>4</code> 취소, <code>8</code> 에 veto, <code>15</code> 하지만 종료. 열 그 이름 부모 하지만 상태는 <code>15</code>로 읽지 않은 상태.</p>
<ul>
<li>대기 트리거는 새로운 <code>TRIGGER_STATE</code>, <code>AWAITING</code>이며, 그 동안 결코 인수되지 않습니다.</li>
<li>부모의 완성은 부모의 자신의 자물쇠와 거래 안쪽에 그것을 해결합니다. 조건 이름은 "지금"과 <code>START_TIME</code>의 나중에 다음 실행 시간과 일반 일정으로 트리거를 해제합니다. 다른 모든 outcome 삭제.</li>
<li>부모가 그것을 해결하는 노드이므로, 오염은 노드의 실패를 극복합니다.</li>
<li>모든 3개의 열은 기본값 없이 무효합니다, 그래서 기존의 행은 한 번에 유효하 아무 필요도 backfilling.</li>
<li>인덱스가 추가되지 않습니다. 룩업은 <code>SCHED_NAME = ? AND TRIGGER_STATE = 'AWAITING' AND CONTINUES_TRIGGER_NAME = ? AND CONTINUES_TRIGGER_GROUP = ?</code>입니다. 두 개의 주요한 평등 기둥은 <code>IDX_QRTZ_T_NFT_ST</code>가 이미 지도하는 것을 의미하며 <code>AWAITING</code>는 매우 오염을 사용하는 일정에서 작은 파티션입니다. 1개 추가하기 전에 측정.</li>
</ul>
<h3 id="rolling-4-1-→-4-2">4.1 → 4.2 롤링</h3>
<p><strong>4.1 노드가 여전히 동작하는 동안 마이그레이션을 실행합니다.</strong> 4.1 노드의 트리거 <code>INSERT</code>는 자체 열을 이름, 인수 및 불 청소를 선택 <code>WAITING</code>, 클러스터의 <code>ACQUIRED</code> 및 <code>BLOCKED</code>, 그래서 아무것도 <code>AWAITING</code> 행을 자신의 선택에 수행. 그러나 그것은 대기로 알 수없는 상태 문자열을 읽습니다.</p>
<ul>
<li><code>Normal</code>로 <code>AWAITING</code> 행을 보여줍니다.</li>
<li>단일 트리거 <code>PauseTrigger</code>은 <code>PAUSED</code>를 한 번에 작성하여 이력서가 그 부모없이 릴리스됩니다.</li>
<li>reschedule는 정규적인 트리거로 한을 묶습니다.</li>
</ul>
<p>4.1 노드는 모든 것에 대한 오염을 해결할 수 없습니다. 부모는 트리거를 떼어내고 그 곳에 쫓아 버리는 것을 기다리는 것을 막을 수 있습니다. 4.3 이후 노드의 불이행은 더 이상 부모가 더 이상 존재하지 않는 윤곽을 침전합니다. 4.1 노드에 완료된 보류된 한 오프 - 삭제된 부모가 정착된대로: <code>OnAnyOutcome</code>이 출시된 경우, 다른 조건은 <code>ERROR</code>에 주차됩니다. 반복 부모의 오염은 여전히 4.2 + 노드에 다음 완료를 기다리고 있습니다. 따라서 4.1 노드가 실행되는 동안, 일시 중지, 재시작 또는 재조정이 계속되지 않습니다.</p>
<ol>
<li><code>add_continuations_&lt;db&gt;.sql</code>을 실행합니다.</li>
<li>각 노드를 4.2로 변환합니다.</li>
<li>그런 다음 일정을 시작합니다.</li>
</ol>
<p>4.2 노드는 이 마이그레이션 없이 데이터베이스에 대해 시작을 거부합니다. 각 트리거를 저장하는 문에 세 개의 열을 모두 이름을 지정하기 때문입니다. 시작 체크는 열과 그 스크립트를 말한다.</p>
<p><code>ProvisionSchema()</code>은 여기에 도움이되지 않습니다 : 그것은 누락 된 테이블을 생성하고 기존 테이블에 열을 추가하지 않습니다. 스크립트를 실행하십시오.</p>
<h3 id="the-execution-history-tables">실행 역사 테이블</h3>
<p>선택 사항. <code>add_execution_history_&lt;db&gt;.sql</code>은 <code>UsePersistentStore(store =&gt; store.UseExecutionHistory())</code>만 읽거나 쓰기 (<a href="https://github.com/quartznet/quartznet/issues/3771">#3771</a>) 두 개의 테이블을 만듭니다.</p>
<table>
<thead>
<tr>
<th>테이블</th>
<th>1개의 줄 당</th>
</tr>
</thead>
<tbody><tr>
<td><code>QRTZ_EXECUTION_HISTORY</code></td>
<td>완성 된 실행</td>
</tr>
<tr>
<td><code>QRTZ_MISFIRE_HISTORY</code></td>
<td>미시드 발포</td>
</tr>
</tbody></table>
<ul>
<li><strong>QRTZ_EXECUTION_HISTORY</strong>은 ran 그것, 일 및 트리거, 실행을 때, 얼마나 긴 그것은 진드기에 걸렸다, 그것이 말한 것, 그것이 발생에 시도하는 것은 (<code>RETRY_ATTEMPT</code>) 그리고 트리거가 다른 (<code>RETRY_SCHEDULED</code>)로 대답하는지.</li>
<li><strong>QRTZ_MISFIRE_HISTORY</strong>는 트리거를 보유하고, 통지될 때 노드, 그리고 놓은 실행된 실행. 아무것도 란, 그래서 아무 기간이나 outcome가 없다; 왜 그것은 별도의 테이블이다.</li>
<li>둘 다 <code>(SCHED_NAME, ENTRY_ID)</code>에 의해 열쇠가 있습니다. 저장소은 <code>ENTRY_ID</code>를 <code>QRTZ_FIRED_TRIGGERS.ENTRY_ID</code>를 쓰고, 2개의 방언이 동일한 방법을 spell 시키는 정체성 란을 덧붙이고, 아무것도 수를 읽습니다.</li>
<li>Neither 테이블은 역사가 열거되어 트리거를 능가하고 이름을 작업하기 때문에 외국 열쇠가 있습니다. 스키마의 다른 문은 언급하지 않습니다.</li>
<li>각에는 세 가지 인덱스가 있습니다. <code>(SCHED_NAME, &lt;time&gt;)</code>은 연령 쿼리와 보존 스윕, <code>(SCHED_NAME, INSTANCE_NAME)</code>는 대쉬보드 노드 필터를 사용합니다.</li>
<li>작업 또는 트리거 이름의 검색은 스캔, deliberately: 그것은 인덱스가 봉사 할 수없는 in-memory 역사와 일치하기 위해 키를 낮출 수, 피드는 검색은 보존 창에 의해 경계. <code>RETRY_ATTEMPT</code> 및 <code>RETRY_SCHEDULED</code>는 인덱스되지 않습니다. "retries" 필터 (<code>SUCCEEDED = 0 AND RETRY_SCHEDULED = 0</code>)가 동일한 경계 피드를 통해 실행됩니다.</li>
</ul>
<p>당신이 그것을 필요로 할 때:</p>
<ul>
<li>이 테이블에 대한 아무런 역사를 유지하지 않는 스케줄러, 그래서 4.0 또는 4.1에 의해 생성 된 데이터베이스는 작동을 해제.</li>
<li>역사에 대한 구성 된 저장소은이 스크립트를 naming하지 않고 시작을 거부합니다.</li>
<li><code>database/tables/</code>의 신선한 설치는 그 어느 방법을 창조하고, <code>ProvisionSchema()</code>를 사용합니다. 이것은 하나의 4.2 스크립트 프로비저닝을 대체 할 수 있으므로, 누락 된 것이 전체 테이블이기 때문에 기존의 한 열이 아닙니다.</li>
</ul>
<p>두 방향으로 혼합 클러스터에서 안전합니다. 4.0 또는 4.1 노드는 이러한 테이블을 볼 수 없으며, 4.2 노드는 기록에 대한 요청이 아니라 그들을 읽을 수 없습니다. 한 역사 공유를 요청하는 노드와 각 행은 생성된 인스턴스 ID를 나타낸다.</p>
<p>저장은 테이블 자체를 다 묶고 <code>ExecutionHistoryOptions.Retention</code>(기본적으로 24시간)과 <code>MaxEntriesPerScheduler</code>(2,000); 영구 저장소의 실행 기록을 볼 수 있습니다. <a href="#/quartz-4.x/tutorial/job-stores#execution-history-in-the-database">↗ 데이터베이스의 실행 기록</a></p>
<h3 id="sql-server-memory-optimized-and-pre-2016-schemas">SQL 서버 메모리 최적화 및 pre-2016 스키마</h3>
<p>저장이 실행 역사를 유지 할 때 <code>tables_sqlServerMOT.sql</code> 또는 <code>tables_sqlServer_Below2016.sql</code>에서 생성 된 스키마에 필요한 경우. 4.2.1 및 4.3에서 고정.</p>
<ul>
<li>4.2.0에서 <code>RETRY_ATTEMPT</code> 및 <code>RETRY_SCHEDULED</code>없이 <code>QRTZ_EXECUTION_HISTORY</code>을 생성 한 두 개의 스크립트.</li>
<li><code>UseExecutionHistory()</code>을 사용하여 모든 기록은 <code>Invalid column name 'RETRY_ATTEMPT'</code>로 실패합니다.</li>
<li><code>tables_sqlServer.sql</code>, <code>add_execution_history_sqlServer.sql</code> 또는 <code>ProvisionSchema()</code>의 스키마는 이미 두 개의 열을 가지고 있습니다.</li>
</ul>
<p>두 개의 열을 추가합니다. 각 문은 가드므로 재 실행이 안전합니다.</p>
<pre data-lang="sql"><code>IF COL_LENGTH('dbo.QRTZ_EXECUTION_HISTORY', 'RETRY_ATTEMPT') IS NULL
    ALTER TABLE [dbo].[QRTZ_EXECUTION_HISTORY] ADD [RETRY_ATTEMPT] int NOT NULL DEFAULT 0;
IF COL_LENGTH('dbo.QRTZ_EXECUTION_HISTORY', 'RETRY_SCHEDULED') IS NULL
    ALTER TABLE [dbo].[QRTZ_EXECUTION_HISTORY] ADD [RETRY_SCHEDULED] bit NOT NULL DEFAULT 0;</code></pre>
<h2 id="version-4-3">버전 4.3</h2>
<p>다섯 개의 스크립트; 첫 번째 세는 필수 (<a href="https://github.com/quartznet/quartznet/issues/3874">#3874</a>, <a href="https://github.com/quartznet/quartznet/issues/3875">#3875</a>, <a href="https://github.com/quartznet/quartznet/issues/3879">#3879</a>).</p>
<table>
<thead>
<tr>
<th>스크립트</th>
<th>상태</th>
<th>추가</th>
</tr>
</thead>
<tbody><tr>
<td><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.3"><code>migrations/4.3/add_fire_progress_&lt;db&gt;.sql</code></a></td>
<td>4.3 이상에 대한 필수 사항 설명.</td>
<td><code>PROGRESS</code>, <code>PROGRESS_MESSAGE</code>에 <code>QRTZ_FIRED_TRIGGERS</code></td>
</tr>
<tr>
<td><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.3"><code>migrations/4.3/add_overlap_policy_&lt;db&gt;.sql</code></a></td>
<td>4.3 이상에 대한 필수 사항 설명.</td>
<td><code>OVERLAP_POLICY</code>에 <code>QRTZ_TRIGGERS</code></td>
</tr>
<tr>
<td><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.3"><code>migrations/4.3/add_pause_reason_&lt;db&gt;.sql</code></a></td>
<td>4.3 이상에 대한 필수 사항 설명.</td>
<td><code>PAUSE_REASON</code>, <code>PAUSED_BY</code>, <code>PAUSED_AT</code>, <code>QRTZ_TRIGGERS</code>, <code>QRTZ_PAUSED_TRIGGER_GRPS</code> 및 <code>QRTZ_PAUSED_JOB_GRPS</code></td>
</tr>
<tr>
<td><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.3"><code>migrations/4.3/add_execution_log_&lt;db&gt;.sql</code></a></td>
<td>선택 사항 설명합니다. <code>UseExecutionHistory()</code>에서만.</td>
<td><code>EXECUTION_LOG</code>에 <code>QRTZ_EXECUTION_HISTORY</code></td>
</tr>
<tr>
<td><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.3"><code>migrations/4.3/add_misfire_reason_&lt;db&gt;.sql</code></a></td>
<td>선택 사항 설명합니다. <code>UseExecutionHistory()</code>에서만.</td>
<td><code>REASON</code>에 <code>QRTZ_MISFIRE_HISTORY</code></td>
</tr>
</tbody></table>
<h3 id="the-progress-columns">진행 열</h3>
<table>
<thead>
<tr>
<th>(주)</th>
<th>그것이 무슨 일이 든 지</th>
</tr>
</thead>
<tbody><tr>
<td><code>PROGRESS</code></td>
<td>비율, 0에서 100, 실행 작업은 <code>ReportProgress</code>에 마지막으로 통과</td>
</tr>
<tr>
<td><code>PROGRESS_MESSAGE</code></td>
<td>그것은 그것을 통과 한 메시지, 250 문자에 truncated</td>
</tr>
</tbody></table>
<ul>
<li>최대 한번에 제출하면, 값 변경 시에만 <code>ENTRY_ID</code>에 의해 두 번째로 작성됩니다. 행은 쓰기 노드의 자체이므로 자물쇠가 찍지 않습니다.</li>
<li>Oracle은 <code>PROGRESS_MESSAGE</code>을 <code>VARCHAR2(1000)</code>로 선언합니다. <code>VARCHAR2</code>는 바이트를 계산하고, UTF-8의 250 문자는 1,000을 취할 수 있습니다.</li>
<li>Firebird는 문자 집합없이 데이터베이스에 250 바이트 인 <code>VARCHAR(250)</code>을 선언합니다. 저장소는 250 바이트로 메시지를 잘라냅니다. 바이트를 계산하는 텍스트 열을 참조하십시오. <a href="#/quartz-4.x/db/#text-columns-that-count-bytes-oracle-and-firebird">↗ 바이트를 계산하는 텍스트 컬럼: Oracle 및 Firebird</a></li>
<li>대시보드의 현재 실행 페이지가 클러스터를 표시하는 것을 의미하는 Fire-instance listing에 의해 읽으십시오.</li>
<li>인덱스 없음: 쓰기는 1 차 열쇠에 의하여 입니다.</li>
<li>4.3 노드는 그(것) 없이 시작될 것을 거부합니다; 시작 체크는 열과 스크립트를 명합니다.</li>
</ul>
<h3 id="the-execution-log-column">실행 로그 컬럼</h3>
<p><code>EXECUTION_LOG</code>은 로그 라인이 <code>UseExecutionLogCapture()</code>에 의해 캡처 된 실행을 기록합니다. 모든 방언에 큰 객체 : <code>nvarchar(max)</code>, <code>TEXT</code>, <code>LONGTEXT</code>, <code>CLOB</code>, <code>BLOB SUB_TYPE TEXT</code>.</p>
<ul>
<li>역사 목록은 결코 그것을 선택하지 않습니다; 하나의 항목의 읽기 만.</li>
<li><code>UseExecutionHistory()</code>로 구성된 저장소은 사용하지 않고 시작을 거부합니다. 다른 저장소은 그것을 위해 프로브가 없습니다.</li>
<li><code>QRTZ_EXECUTION_HISTORY</code>: 테이블을 변경하고 테이블이 누락되는 경우 데이터베이스에서만 실행하십시오. 테이블이 <code>4.2/add_execution_history_&lt;db&gt;.sql</code>를 먼저 실행하지 않고 데이터베이스를 실행하십시오.</li>
</ul>
<h3 id="the-overlap-policy-column">오버랩 정책 열</h3>
<p><code>OVERLAP_POLICY</code>는 트리거의 <code>OverlapPolicy</code>의 정수입니다.</p>
<table>
<thead>
<tr>
<th>값</th>
<th>정책</th>
</tr>
</thead>
<tbody><tr>
<td><code>NULL</code>, <code>0</code></td>
<td><code>Default</code></td>
</tr>
<tr>
<td><code>1</code></td>
<td><code>Skip</code></td>
</tr>
<tr>
<td><code>2</code></td>
<td><code>BufferOne</code></td>
</tr>
<tr>
<td><code>3</code></td>
<td><code>CancelPrevious</code></td>
</tr>
<tr>
<td><code>4</code></td>
<td><code>AllowAll</code></td>
</tr>
<tr>
<td><code>19</code></td>
<td><code>CancelPrevious</code>, 다른 정책에서 시작된 실행를 한 번 설정 아직도 실행할 수 있습니다; 저장소은 <code>16</code>를 한 번에 삭제하지 않습니다</td>
</tr>
</tbody></table>
<ul>
<li>트리거의 행의 나머지와 읽고 쓰여. 인덱스 없음.</li>
<li>4.3 노드는 사용하지 않고 시작을 거부합니다. 시작 체크는 열과 스크립트를 이름을 지정합니다.</li>
<li>각 정책은 다음과 같습니다. <a href="#/quartz-4.x/how-tos/overlap-policy">Overlap Policy</a>.</li>
</ul>
<h3 id="the-misfire-reason-column">불의 원인 기둥</h3>
<p><code>REASON</code> <code>QRTZ_MISFIRE_HISTORY</code>의 행이 왜 있다고 말합니다.</p>
<table>
<thead>
<tr>
<th>값</th>
<th>Reason</th>
</tr>
</thead>
<tbody><tr>
<td><code>NULL</code>, <code>0</code></td>
<td><code>Missed</code>: 불화; 트리거의 불 명령은 적용되었습니다</td>
</tr>
<tr>
<td><code>1</code></td>
<td><code>Overlap</code>: <code>OverlapPolicy.Skip</code>는 이전이 여전히 실행되기 때문에 실행를 떨어졌다</td>
</tr>
</tbody></table>
<ul>
<li><code>UseExecutionHistory()</code>로 구성된 저장소은 사용하지 않고 시작을 거부합니다. 다른 저장소은 그것을 위해 프로브가 없습니다.</li>
<li>실행 로그 컬럼에 관해서 <code>QRTZ_MISFIRE_HISTORY</code>을 가지고 있는 데이터베이스에서만 실행합니다.</li>
</ul>
<h3 id="the-pause-columns">일시적인 열</h3>
<p><code>QRTZ_TRIGGERS</code>과 두 개의 패용 그룹 테이블에 동일한 세 개의 열.</p>
<table>
<thead>
<tr>
<th>(주)</th>
<th>그것이 무슨 일이 든 지</th>
</tr>
</thead>
<tbody><tr>
<td><code>PAUSE_REASON</code></td>
<td>왜 일시적으로 자르고 250 자로 자르는지</td>
</tr>
<tr>
<td><code>PAUSED_BY</code></td>
<td>누가 물었다, 200 문자로 잘라; <code>quartz:retries-exhausted</code> 스케줄러가 retries가 밖으로 ran을 쫓아 때</td>
</tr>
<tr>
<td><code>PAUSED_AT</code></td>
<td>때 설명합니다. ticks.</td>
</tr>
</tbody></table>
<ul>
<li>4.3 노드는 이유나 요리스너를 제공하는 일시 중지를 위해 세 가지를 작성합니다. 4.2의 진술을 제공하지 않는 일시 중지와 <code>NULL</code>을 나타낸다.</li>
<li>4.3 노드는 자체 이력서에 트리거를 지웁니다. 그룹의 행은 재시작에 삭제됩니다.</li>
<li>트리거가 <code>PAUSED</code> 또는 <code>PAUSED_BLOCKED</code> 인 동안만 읽거나 그룹의 행이 존재하는 동안.</li>
<li>Oracle은 <code>PAUSE_REASON</code>과 <code>VARCHAR2(1000)</code>로 <code>PAUSED_BY</code>를 <code>VARCHAR2(800)</code>로 선언하며 <code>PROGRESS_MESSAGE</code>가 더 넓은 이유를 나타냅니다. Firebird는 <code>VARCHAR(1000)</code> 및 <code>VARCHAR(800)</code> : 기본 문자 세트없이 생성 된 데이터베이스에서 <code>VARCHAR</code> 카운트 바이트를 선언합니다.</li>
<li>인덱스가 없습니다. 4.3 노드는 그(것) 없이 시작될 것을 거부합니다. 시작 체크는 열과 스크립트를 명명합니다.</li>
<li>일시 기록 및 읽는 방법 : Reason과 함께 일시 중지. <a href="#/quartz-4.x/how-tos/pausing-with-a-reason">↗ 사유를 기록하며 일시 중지하기</a></li>
</ul>
<h3 id="rolling-4-2-→-4-3">롤링 4.2 → 4.3</h3>
<p>4.2 노드가 여전히 실행되는 동안 스크립트를 실행합니다. 모든 열은 기본적으로 무효이며 4.2 노드는 그 이름을 지지 않습니다. 그 실행는 진행 상황을 보고하지 않고, 역사 행은 로그를 수행하지 않으며, 불이 행은 불이 읽습니다.</p>
<p>각 노드를 돌리기 전에 오버랩 정책을 제공합니다. A 4.2 노드는 <code>OVERLAP_POLICY</code>을 무시하고 <code>Default</code>로 트리거를 불립니다.</p>
<p><strong>일시적인 이유를 재적으로 재적으로 하기 전에 각 노드를 롤합니다.</strong> 4.2 노드의 일시 중지는 열 <code>NULL</code>을 나타낸다. 그 이력서는 트리거의 열을 뒤에 나눕니다. 4.3 노드는 트리거가 일시적으로 일시적으로 일시 중지되는 동안만 읽습니다. 따라서, 그 후 버전에서는 이전의 이유를 보고 있습니다.</p>
<p><code>database/tables/</code>, <code>ProvisionSchema()</code>의 신선한 설치가 모든 4 열을 만듭니다.</p>
<h2 id="version-4-4">버전 4.4</h2>
<p>1개의 스크립트, 선택 사항: <code>UseExecutionHistory()</code>로 구성된 저장소만 필요(<a href="https://github.com/quartznet/quartznet/issues/3958">#3958</a>).</p>
<table>
<thead>
<tr>
<th>스크립트</th>
<th>상태</th>
<th>추가</th>
</tr>
</thead>
<tbody><tr>
<td><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.4"><code>migrations/4.4/add_execution_outcome_&lt;db&gt;.sql</code></a></td>
<td>선택 사항 설명합니다. <code>UseExecutionHistory()</code>에서만.</td>
<td><code>RESULT</code>, <code>SUMMARY</code>, <code>METRICS</code>, <code>MANUAL</code>, <code>FIRE_INSTANCE_ID</code>, <code>JOB_INPUT</code>, <code>JOB_INPUT_TOO_LARGE</code> <code>QRTZ_EXECUTION_HISTORY</code>; <code>IDX_QRTZ_EH_JOB_TIME</code>; <code>QRTZ_JOB_STATUS</code> 테이블</td>
</tr>
</tbody></table>
<ul>
<li><code>UseExecutionHistory()</code>로 구성된 저장소는 그 없이 시작될 수 없습니다. 시작 체크는 테이블이나 열과 스크립트를 의미합니다. 다른 저장소는 없습니다.</li>
<li><code>QRTZ_EXECUTION_HISTORY</code>: 첫 번째 문이 테이블을 변경하는 데이터베이스에서만 실행하십시오. 역사 4.2는 <code>4.3/add_execution_log_&lt;db&gt;.sql</code> 및 <code>add_misfire_reason_&lt;db&gt;.sql</code>를 먼저 필요로 합니다.</li>
</ul>
<h3 id="the-outcome-columns">outcome 열</h3>
<p><code>context.Result</code>을 통해 <code>QRTZ_EXECUTION_HISTORY</code>를 통해 보고된 실행.</p>
<table>
<thead>
<tr>
<th>(주)</th>
<th>그것이 무슨 일이 든 지</th>
<th>Declared as</th>
</tr>
</thead>
<tbody><tr>
<td><code>RESULT</code></td>
<td>실행의 <code>JobRunResult</code>의 정수</td>
<td><code>REASON</code>에 <code>QRTZ_MISFIRE_HISTORY</code></td>
</tr>
<tr>
<td><code>SUMMARY</code></td>
<td>1 줄을 설명하고 1,000 문자로 잘라냅니다.</td>
<td><code>ERROR_MESSAGE</code></td>
</tr>
<tr>
<td><code>METRICS</code></td>
<td>JSON으로 보고된 값들</td>
<td><code>EXECUTION_LOG</code></td>
</tr>
<tr>
<td><code>MANUAL</code></td>
<td><code>TriggerJob</code>이 실행을 붙은 것</td>
<td><code>SUCCEEDED</code>, nullable</td>
</tr>
<tr>
<td><code>FIRE_INSTANCE_ID</code></td>
<td>의 id, 그것의 경간에 행을 연결하고 범위로 이동합니다</td>
<td><code>QRTZ_FIRED_TRIGGERS.ENTRY_ID</code></td>
</tr>
</tbody></table>
<ul>
<li>모든 5는 기본적으로 무효합니다. 4.3 노드가 <code>NULL</code>을 나타낸 후, <code>SUCCEEDED</code>에서 읽는 결과를 봅니다.</li>
<li><code>FIRE_INSTANCE_ID</code>은 독특하지 않습니다. 실행 인스턴스 ID는 재시작에 내구성이 없으며, 역사는 결코 재조립되지 않습니다.</li>
</ul>
<h3 id="the-input-columns">입력 열</h3>
<p><code>QRTZ_EXECUTION_HISTORY</code>에 런치가 부여 된 것은 <code>ExecutionHistoryOptions.RecordInput</code> (<a href="https://github.com/quartznet/quartznet/issues/4012">#4012</a>)에서만 작성되었습니다.</p>
<table>
<thead>
<tr>
<th>(주)</th>
<th>그것이 무슨 일이 든 지</th>
<th>Declared as</th>
</tr>
</thead>
<tbody><tr>
<td><code>JOB_INPUT</code></td>
<td>런의 입력, 문자열은 <code>QRTZ_JOB_INPUT</code>에 저장</td>
<td><code>EXECUTION_LOG</code></td>
</tr>
<tr>
<td><code>JOB_INPUT_TOO_LARGE</code></td>
<td>입력이 <code>MaxInputBytes</code> 이상이었는지, 그래서 유지하지</td>
<td><code>SUCCEEDED</code>, nullable</td>
</tr>
</tbody></table>
<ul>
<li>두는 기본적으로 무효입니다. <code>JOB_INPUT</code>은 <code>NULL</code>는 아무것도 기록되지 않았습니다.</li>
<li>목록은 <code>JOB_INPUT</code>을 읽지 못했습니다. 단일 줄 읽음은 없습니다.</li>
</ul>
<h3 id="the-job-index">작업 인덱스</h3>
<p><code>IDX_QRTZ_EH_JOB_TIME</code>은 <code>(SCHED_NAME, JOB_GROUP, JOB_NAME, FIRED_TIME)</code>입니다. 한 번의 작업의 역사. 테이블은 <code>ExecutionHistoryOptions</code>에 의해 경계, 그래서 인덱스는 순간에 빌드.</p>
<h3 id="the-job-status-table">작업 상태 테이블</h3>
<p><code>QRTZ_JOB_STATUS</code>은 <code>(SCHED_NAME, JOB_GROUP, JOB_NAME)</code>가 키워진 일 당 한 행을 보유합니다. 이 저장소는 각 역사 행으로 쓰여져서 역사의 보존을 능가합니다.</p>
<table>
<thead>
<tr>
<th>(주)</th>
<th>그것이 무슨 일이 든 지</th>
</tr>
</thead>
<tbody><tr>
<td><code>FIRST_FIRED_TIME</code>, <code>LAST_FIRED_TIME</code></td>
<td>첫 번째 실행을 때, 그리고 마지막이 실행을 실행할 때</td>
</tr>
<tr>
<td><code>LAST_RESULT</code>, <code>LAST_SUMMARY</code></td>
<td>마지막 실행의 <code>RESULT</code> 및 <code>SUMMARY</code></td>
</tr>
<tr>
<td><code>LAST_RUN_TIME</code></td>
<td>마지막 실행이 걸린 방법, 진드기에</td>
</tr>
<tr>
<td><code>LAST_INSTANCE_NAME</code>, <code>LAST_ENTRY_ID</code></td>
<td>노드가 ran, 그리고 그 역사의 행</td>
</tr>
<tr>
<td><code>LAST_SUCCESS_TIME</code>, <code>LAST_FAILURE_TIME</code></td>
<td>마지막 성공할 때, 마지막으로 실패</td>
</tr>
<tr>
<td><code>LAST_FAILURE_MESSAGE</code></td>
<td>마지막 실패가 말했다.</td>
</tr>
<tr>
<td><code>CONSECUTIVE_FAILURES</code>, <code>RUN_COUNT</code>, <code>FAILURE_COUNT</code></td>
<td>카운터, <code>NOT NULL DEFAULT 0</code></td>
</tr>
</tbody></table>
<ul>
<li><code>NOT NULL</code>: 열쇠, <code>FIRST_FIRED_TIME</code>, <code>LAST_FIRED_TIME</code>, <code>LAST_RESULT</code>, <code>LAST_RUN_TIME</code>, <code>LAST_INSTANCE_NAME</code> 및 카운터.</li>
<li>외국 키가 없습니다. 4.3 노드가 작업을 삭제하면 행에 여행하지 않아 들리지 않습니다.</li>
</ul>
<h3 id="byte-widths">Byte 너비</h3>
<p><code>SUMMARY</code>, <code>LAST_SUMMARY</code> 및 <code>LAST_FAILURE_MESSAGE</code>는 <code>ERROR_MESSAGE</code>로 선언됩니다. Firebird에서 Oracle 및 <code>VARCHAR(1000)</code>에 <code>VARCHAR2(4000)</code>. 바이트를 계산하는 텍스트 열을 참조하십시오. <a href="#/quartz-4.x/db/#text-columns-that-count-bytes-oracle-and-firebird">↗ 바이트를 계산하는 텍스트 컬럼: Oracle 및 Firebird</a></p>
<h3 id="rolling-4-3-→-4-4">롤링 4.3 → 4.4</h3>
<p>4.3 노드가 여전히 실행되는 동안 스크립트를 실행합니다. 모든 열은 기본적으로 무효이며 4.3 노드는 그 이름을 붙지 않습니다. 역사는 결과를 나타낸다. 4.3 노드는 <code>QRTZ_JOB_STATUS</code>을 결코 만지지 않습니다. 롤업은 각 노드가 4.4까지 실행되는 4.4 노드만 기록합니다.</p>
<p><code>database/tables/</code>, <code>ProvisionSchema()</code>의 신선한 설치가 모두 생성됩니다.</p>
<h3 id="sql-server-one-foreign-key-fewer">SQL Server 한 외국 키가 몇 개 있습니다</h3>
<p><code>ProvisionSchema()</code> 더 이상 <code>FK_QRTZ_BLOB_TRIGGERS_QRTZ_TRIGGERS</code>를 생성하지 않습니다, <code>tables_sqlServer.sql</code> 결코 생성하지 (<a href="https://github.com/quartznet/quartznet/issues/3949">#3949</a>). 키가 유지되는 데이터베이스가 없으며 아무것도 그것에 달려 없습니다.</p>
<h2 id="version-4-6">버전 4.6</h2>
<p>4개의 스크립트: 3개의 필수 (<a href="https://github.com/quartznet/quartznet/issues/4067">#4067</a>, <a href="https://github.com/quartznet/quartznet/issues/4071">#4071</a>, <a href="https://github.com/quartznet/quartznet/issues/4070">#4070</a>), 1개의 선택 및 성과 단지 (<a href="https://github.com/quartznet/quartznet/issues/4072">#4072</a>). 4.5는 schema를 바꿨습니다.</p>
<table>
<thead>
<tr>
<th>스크립트</th>
<th>상태</th>
<th>추가</th>
</tr>
</thead>
<tbody><tr>
<td><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.6"><code>migrations/4.6/add_scheduler_version_&lt;db&gt;.sql</code></a></td>
<td>4.6 이상에 대한 필수 사항이</td>
<td><code>QUARTZ_VERSION</code>에 <code>QRTZ_SCHEDULER_STATE</code></td>
</tr>
<tr>
<td><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.6"><code>migrations/4.6/add_fired_trigger_interrupt_&lt;db&gt;.sql</code></a></td>
<td>4.6 이상에 대한 필수 사항이</td>
<td><code>INTERRUPT_REQUESTED_TIME</code>에 <code>QRTZ_FIRED_TRIGGERS</code></td>
</tr>
<tr>
<td><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.6"><code>migrations/4.6/add_trigger_misfire_threshold_&lt;db&gt;.sql</code></a></td>
<td>4.6 이상에 대한 필수 사항이</td>
<td><code>MISFIRE_THRESHOLD</code>에 <code>QRTZ_TRIGGERS</code></td>
</tr>
<tr>
<td><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.6"><code>migrations/4.6/add_execution_history_lookup_indexes_&lt;db&gt;.sql</code></a></td>
<td>선택 사항 설명 : 성능 만.</td>
<td><code>IDX_QRTZ_EH_FIRE_INST</code>과 <code>IDX_QRTZ_EH_TRIG_TIME</code>를 <code>QRTZ_EXECUTION_HISTORY</code>에</td>
</tr>
</tbody></table>
<h3 id="the-version-column">버전 열</h3>
<p><code>QUARTZ_VERSION</code>은 Quartz 버전 노드가 실행되며, <code>major.minor.patch</code>(<code>4.6.0</code>)로 각 체크인 <code>LAST_CHECKIN_TIME</code>로 작성됩니다.</p>
<table>
<thead>
<tr>
<th>값</th>
<th>의미</th>
</tr>
</thead>
<tbody><tr>
<td><code>NULL</code></td>
<td>4.6 이상 노드는 열을 작성하지 않는</td>
</tr>
<tr>
<td><code>4.6.0</code> 이상</td>
<td>잘못된 오류와 편집 쓰기가 행에 열거되는 노드는 읽습니다.</td>
</tr>
</tbody></table>
<ul>
<li>Nullable, 기본값 없음, <code>VARCHAR(20)</code> on all broect (<code>nvarchar(20)</code> on SQL Server, <code>VARCHAR2(20)</code> on Oracle). 사전 릴리스 태그가 저장되지 않습니다.</li>
<li>4.6 노드는 클러스터의 <code>TRIGGER_ACCESS</code> 잠금 없이 동시 실행을 허용하는 트리거의 라운드를 불이 켜져 있지만, 이 테이블의 모든 라이브 행은 4.6 이상으로 나뉩니다. <a href="#/quartz-4.x/operations#lock-free-firing-rounds">Lock-free 실행 라운드</a>를 참조하십시오.</li>
<li>인덱스가 없습니다. 열은 이미 체크 인을 읽습니다.</li>
<li>4.6 노드는 사용하지 않고 시작을 거부합니다. 시작 체크는 열과 스크립트를 이름을 지정합니다.</li>
</ul>
<h3 id="the-interrupt-column">중단 열</h3>
<p><code>INTERRUPT_REQUESTED_TIME</code>은 다른 노드가 <code>FIRED_TIME</code>처럼 틱스에서 중단 될 수 있도록 요청할 때입니다. <code>NULL</code>는 방해받지 못하는 것을 피링하는 것입니다.</p>
<ul>
<li>Nullable, 기본값 없음; <code>BIGINT</code> (<code>NUMBER(19)</code> on Oracle).</li>
<li><code>IScheduler.Interrupt</code>, <code>InterruptFireInstance</code> 및 클러스터링 저장소에 <code>CancelPrevious</code> 실행로 작성하여 다른 노드 실행을 실행합니다. 각 체크 인 후에 실행되는 노드에 의해 읽으십시오. 작업의 토큰을 취소합니다. 다른 노드에서 잉여를 알아보세요. <a href="#/quartz-4.x/tutorial/advanced-enterprise-features#interrupting-a-firing-on-another-node">↗ 다른 노드에서 실행 중인 작업 중단하기</a></li>
<li>행은 완료, 요청 및 모든 완료시 삭제됩니다.</li>
<li>인덱스가 없습니다. <code>SCHED_NAME</code>과 <code>INSTANCE_NAME</code>를 읽는 필터는 <code>IDX_QRTZ_FT_INST_JOB_REQ_RCVRY</code>가 함께 리드하고, 노드의 행은 실행가 붙습니다.</li>
<li>4.6 노드는 사용하지 않고 시작을 거부합니다. 시작 체크는 열과 스크립트를 이름을 지정합니다.</li>
</ul>
<h3 id="the-misfire-threshold-column">불 임계값 열</h3>
<p><code>MISFIRE_THRESHOLD</code>은 밀리 초에 있는 트리거의 자신의 불 임계입니다. <a href="#/quartz-4.x/tutorial/more-about-triggers#a-trigger-s-own-misfire-threshold">↗ 트리거의 자신의 불 임계값</a></p>
<table>
<thead>
<tr>
<th>값</th>
<th>의미</th>
</tr>
</thead>
<tbody><tr>
<td><code>NULL</code></td>
<td>저장 <code>MisfireThreshold</code>; 4.6 이상 노드를 행한다.</td>
</tr>
<tr>
<td>긍정적 인 번호</td>
<td>트리거가 실행을 떨어질 수 있는 방법</td>
</tr>
</tbody></table>
<ul>
<li>Nullable, 기본값 없음, 64 비트 정수 (<code>bigint</code>, <code>BIGINT</code>, <code>NUMBER(19)</code>).</li>
<li>인덱스 없음. 잘못된 검사 및 <code>NEXT_FIRE_TIME</code>에서 <code>IDX_QRTZ_T_NFT_ST</code> 이상 여전히 범위를 취득하고, 그 외에 잔여로 열을 읽습니다.</li>
<li>4.5 노드는 트리거의 임계값을 한번만 획득하므로, 각 노드는 4.6입니다. 행을 업데이트하는 4.5 노드는 열을 그대로 나타낸다.</li>
<li>4.6 노드는 사용하지 않고 시작을 거부합니다. 시작 체크는 열과 스크립트를 이름을 지정합니다.</li>
</ul>
<h3 id="rolling-4-5-→-4-6">4.5 → 4.6 롤링</h3>
<p>4.5 노드가 여전히 실행되는 동안 모든 세 가지 필수 스크립트를 실행합니다. 모든 세 개의 열은 기본적으로 무효이며 4.5 노드는 이름을 절대로 명명하지 않습니다. 그 상태의 행은 <code>NULL</code>을 읽습니다.</p>
<table>
<thead>
<tr>
<th>동안</th>
<th>4.6 노드</th>
</tr>
</thead>
<tbody><tr>
<td>어떤 라이브 행은 <code>NULL</code>, 아래 4.6 또는 읽을 수 없습니다</td>
<td><code>TRIGGER_ACCESS</code>을 매핑 라운드에 대 한 가져와 이벤트를 로그 3517 한 번</td>
</tr>
<tr>
<td>모든 라이브 행이 4.6 이상입니다.</td>
<td>실행는 잠금없이 동시 허용 작업의 라운드, 그리고 이벤트 3518 한 번</td>
</tr>
</tbody></table>
<p>체크 인 실패 임계 값이 복구되고 계산되지 않는 노드입니다. 롤아웃에 대한 구성이 필요 없습니다. 모든 노드를 롤아웃하고, 마지막 4.5 행이 종료된 후, 각 4.6 노드 스위치를 선택합니다. 같은 인스턴스 ID 아래 노드가 4.6 스탬프를 유지하지 않습니다. 첫 번째 체크 인 복구 및 신선한 것을 삽입하기 전에 자체 행을 삭제합니다.</p>
<p>4.5 노드는 <code>INTERRUPT_REQUESTED_TIME</code>을 읽지 않았습니다. 실행 요청은 기록되지 않고 응답하지 않으며 4.6 노드는 그런 노드 (event 3520) 당 한 번 말한다. <code>CancelPrevious</code>는 여전히 1 대를 기다리고 있습니다. 클러스터의 각 노드가 4.6에 필요합니다.</p>
<h3 id="the-history-lookup-indexes">역사 룩업 지수</h3>
<table>
<thead>
<tr>
<th>인덱스</th>
<th>제품정보</th>
<th>Serves</th>
</tr>
</thead>
<tbody><tr>
<td><code>IDX_QRTZ_EH_FIRE_INST</code></td>
<td><code>SCHED_NAME, FIRE_INSTANCE_ID</code></td>
<td><code>ExecutionHistoryQuery.FireInstanceId</code> : 1 개의 실행기 결과</td>
</tr>
<tr>
<td><code>IDX_QRTZ_EH_TRIG_TIME</code></td>
<td><code>SCHED_NAME, TRIGGER_GROUP, TRIGGER_NAME, FIRED_TIME</code></td>
<td><code>ExecutionHistoryQuery.Trigger</code> : 한 트리거의 역사, 최신</td>
</tr>
</tbody></table>
<ul>
<li>그(것)들을 위한 저장소 조사 없음. 각 보류가 일정의 행을 스캔하지 않고 : 1,000,000 행 이상 <code>PostgreSQL</code>, 60 ms, 드물게 실행 트리거의 경우 60 ms, 0.2 ms 이하.</li>
<li><code>MySQL</code>에서 4.9 이름은 낙관자의 수를 최적화하고 통계를 실행하는 최적화 된 힌트에서 <code>IDX_QRTZ_EH_TRIG_TIME</code>을 사용합니다. 많은 실행으로 트리거의 경우 <code>MySQL</code> 8.0 그렇지 않으면 1 차 열쇠를 읽습니다. 1.2 백만 중 200,000의 수가 437 ms 및 82 ms hinted되었습니다. 인덱스없이, 힌트는 경고로 무시됩니다.</li>
<li><code>QRTZ_EXECUTION_HISTORY</code>없이 데이터베이스에서 스크립트가 변경되지 않습니다. SQLite는 테이블을 먼저 체크 할 수 있으므로 데이터베이스에 하나가 있습니다.</li>
<li>4.4의 앞에 창조된 역사는 <code>4.4/add_execution_outcome_&lt;db&gt;.sql</code> 첫째로 필요로 합니다: <code>FIRE_INSTANCE_ID</code>는 그것의 란의 한개입니다.</li>
<li>혼합 클러스터의 안전 : 인덱스 변경 계획, 결과가 아닙니다.</li>
</ul>
<p><code>database/tables/</code>, <code>ProvisionSchema()</code>의 신선한 설치, 열과 인덱스 모두 만들.</p>
<h2 id="version-4-7">버전 4.7</h2>
<p>1개의 필수 스크립트 (<a href="https://github.com/quartznet/quartznet/issues/4140">#4140</a>).</p>
<table>
<thead>
<tr>
<th>스크립트</th>
<th>상태</th>
<th>추가</th>
</tr>
</thead>
<tbody><tr>
<td><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.7"><code>migrations/4.7/add_trigger_fixed_delay_&lt;db&gt;.sql</code></a></td>
<td>4.7 이상에 대한 필수 사항이</td>
<td><code>FIXED_DELAY</code>에 <code>QRTZ_TRIGGERS</code></td>
</tr>
</tbody></table>
<h3 id="the-fixed-delay-column">고정 지연 열</h3>
<p><code>FIXED_DELAY</code>은 간단한 트리거가 완료에서 측정됩니다. <a href="#/quartz-4.x/tutorial/simpletriggers#measured-from-completion">↗ 완료 시각을 기준으로 반복하기</a></p>
<table>
<thead>
<tr>
<th>값</th>
<th>의미</th>
</tr>
</thead>
<tbody><tr>
<td><code>NULL</code></td>
<td>고정 속도; 4.7 이상 노드를 모두 행합니다.</td>
</tr>
<tr>
<td>true</td>
<td>다음 실행은 이전 실행의 완료 플러스 간격</td>
</tr>
</tbody></table>
<ul>
<li>뉘블, 기본 없음, 불린 (<code>bit</code>, <code>BOOL</code>, <code>BOOLEAN</code>, <code>VARCHAR2(1)</code>, Oracle, <code>SMALLINT</code> Firebird).</li>
<li><code>QRTZ_TRIGGERS</code>보다 <code>QRTZ_SIMPLE_TRIGGERS</code> : 실행 라운드 후보는 읽기,이 테이블을 혼자 읽는, 라운드가 <code>TRIGGER_ACCESS</code>를 가지고 있는지 결정.</li>
<li>인덱스 없음. 취득은 <code>NEXT_FIRE_TIME</code> 옆에 그것을 읽고, 그것에 아무 것도 검색합니다.</li>
<li>4.7 노드가 시작하지 않고는 거부합니다. 시작 체크는 열과 스크립트를 이름을 지정합니다.</li>
</ul>
<h3 id="rolling-4-6-→-4-7">롤링 4.6 → 4.7</h3>
<p>4.6 노드가 여전히 실행되는 동안 스크립트를 실행합니다. 열은 기본적으로 무효하며 4.6 노드가 이름을 붙지 않습니다. 4.6 노드는 고정 속도에서 완료된 트리거를 실행하고, 실행된 실행에 따라 열을 줄 때 열을 나타낸다. 각 노드를 롤하면, 트리거가 완료된 상태에서 측정합니다.</p>
<h2 id="version-4-9">버전 4.9</h2>
<p>4개의 스크립트: 1개의 필수 (<a href="https://github.com/quartznet/quartznet/issues/4272">#4272</a>), <code>UseExecutionHistory()</code> (<a href="https://github.com/quartznet/quartznet/issues/4243">#4243</a>, <a href="https://github.com/quartznet/quartznet/issues/4333">#4333</a>)로 구성된 저장소을 위한 2개의 선택, 및 <code>UseExecutionHistory()</code> (<a href="https://github.com/quartznet/quartznet/pull/4479">#4479</a>)로 선택 1개 및 추천하는. 4.8는 스키마를 바꿨습니다.</p>
<table>
<thead>
<tr>
<th>스크립트</th>
<th>상태</th>
<th>추가</th>
</tr>
</thead>
<tbody><tr>
<td><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.9"><code>migrations/4.9/add_fired_trigger_occurrence_&lt;db&gt;.sql</code></a></td>
<td>4.9 이상에 대한 필수 사항</td>
<td><code>OCCURRENCE_TIME</code>과 <code>RETRY_ATTEMPT</code>를 <code>QRTZ_FIRED_TRIGGERS</code>에</td>
</tr>
<tr>
<td><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.9"><code>migrations/4.9/add_trigger_status_&lt;db&gt;.sql</code></a></td>
<td>선택 사항 설명합니다. <code>UseExecutionHistory()</code>에서만.</td>
<td><code>QRTZ_TRIGGER_STATUS</code> 테이블</td>
</tr>
<tr>
<td><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.9"><code>migrations/4.9/add_execution_due_delay_origin_&lt;db&gt;.sql</code></a></td>
<td>선택 사항 설명합니다. <code>UseExecutionHistory()</code>에서만.</td>
<td><code>DUE_TIME</code>, <code>START_DELAY</code>, <code>ORIGIN</code> 및 <code>EXCEPTION_TYPE</code>를 <code>QRTZ_EXECUTION_HISTORY</code>에</td>
</tr>
<tr>
<td><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.9"><code>migrations/4.9/add_misfire_history_trigger_index_&lt;db&gt;.sql</code></a></td>
<td><code>UseExecutionHistory()</code>에 권장되는 옵션</td>
<td><code>IDX_QRTZ_MH_TRIG_TIME</code>에 <code>QRTZ_MISFIRE_HISTORY</code></td>
</tr>
</tbody></table>
<p><code>MySQL</code>에서 신선한 설치는 바이너리 컬럼 <code>MEDIUMBLOB</code>을 선언합니다. 기존 데이터베이스는 <code>BLOB</code>를 유지하지 않고도 넓습니다. <a href="#/database/schema-changes#wider-binary-columns-on-mysql">↗ MySQL의 Wider 바이너리 컬럼</a></p>
<h3 id="the-occurrence-columns">발생 열</h3>
<p><code>OCCURRENCE_TIME</code>은 실행 봉사, <code>SCHED_TIME</code> 같은 진드기에서 발생한다 : 불의 원래 실행 시간, 다른 이전 실행 시간 실행 세트 또는 혼자 왼쪽. <code>RETRY_ATTEMPT</code>는 그 발생에 대한 시도는 것입니다. 실행할 때 두 번의 서류 작성; 예약은 <code>NULL</code> 모두 나옵니다. <code>SCHED_TIME</code>는 시도가 발생했을 때 의미를 유지한다.</p>
<table>
<thead>
<tr>
<th>값</th>
<th>의미</th>
</tr>
</thead>
<tbody><tr>
<td><code>NULL</code></td>
<td>4.9 개 이상의 노드를 연속으로 썼습니다. 복구는 시도 <code>0</code>로 인해 항상 시도 된 시간을 제공합니다.</td>
</tr>
<tr>
<td>설정</td>
<td>발생과 시도는 실행되었다 : 재참치 또는 불행한 잡음의 회복은 발생을 봉사하고 시도를 유지</td>
</tr>
</tbody></table>
<ul>
<li>Nullable, 기본값 없음, 인덱스 없음. 열은 열의 나머지와 읽습니다. 이미 읽힌 복구, 그리고 결코 검색되지 않았습니다.</li>
<li>4.9 노드는 그(것) 없이 시작될 것을 거부합니다; 시작 체크는 열과 스크립트를 명합니다.</li>
</ul>
<h3 id="the-trigger-status-table">트리거 상태 테이블</h3>
<p><code>QRTZ_TRIGGER_STATUS</code>는 <code>(SCHED_NAME, TRIGGER_GROUP, TRIGGER_NAME)</code>에 의해 키가 큰 트리거 당 한 줄을 보유하며 <a href="#/database/schema-changes#the-job-status-table">QRTZ_JOB_STATUS</a>의 열과 폭이 있습니다.</p>
<ul>
<li>저장소은 각 역사 행으로, 같은 거래에서, 작업의 행 후.</li>
<li>트리거가 완성 된 후 한 후 한 번을 제외하고 트리거의 자신의 열쇠의 모든 발포를 접습니다. 시리즈의 마지막 실행, 수동 실행, backfill 및 복구가 행을 남길 수 있습니다.</li>
<li>주요 키는 유일한 인덱스입니다.</li>
<li>외국 키가 없습니다. 4.8 노드가 트리거를 삭제하면 행에 여행하지 않아 들리지 않습니다. 역사의 청소는 마지막 실행이 가장 긴 보존보다 오래 났을 때 트리거의 행을 삭제합니다.</li>
<li><code>UseExecutionHistory()</code>로 구성된 저장소는 테이블과 스크립트를 사용하지 않고 시작을 거부합니다. 다른 저장소 프로브가 없습니다.</li>
<li>테이블을 만들고 아무것도 변경하므로 4.9의 다른 스크립트 이외의 주문에서 실행됩니다.</li>
</ul>
<h3 id="the-execution-history-s-due-time-start-delay-origin-and-exception-type">실행 역사의 시작 시간, 시작 지연, 기원 및 예외 유형</h3>
<p><code>QRTZ_EXECUTION_HISTORY</code>은 4개의 무산 열을, 모든 기본값 없이 얻습니다, 그래서 줄을 4.8 노드는 <code>NULL</code>를 나타낸다:</p>
<ul>
<li><code>DUE_TIME</code> — 실행이 발생했을 때: 발생하면, 뒤집어지는 구멍이 발생했을 때, 재기일 때의 발생이 발생했습니다.</li>
<li><code>START_DELAY</code> — 런의 작업이 시작된 후, 틱스: 시도가 호출될 때까지, 동일한 번호 <code>quartz.job.execution.start_delay</code> 레코드.</li>
<li><code>ORIGIN</code> — 왜 ran, <code>FiringOrigin</code>의 정수: 0 일정, 1 설명서, 2 백필.</li>
<li><code>EXCEPTION_TYPE</code> - 작업이 threw 인 것을 입력 한 전체 이름은 200 문자로 잘라냅니다.</li>
</ul>
<p>역사 페이지는 인해 시간과 지연이 발생하지 않는 데 돌진을 보여줍니다, 기원의 배지가 없습니다, 그리고 그 유형이 없는 실패에 대한 메시지 혼자.</p>
<ul>
<li><code>UseExecutionHistory()</code>로 구성된 저장소는 그(것) 없이 시작될 것을 거부합니다; 시작 체크는 열과 스크립트를 지명합니다. 그(것)들을 위한 다른 저장소 조사 없음.</li>
<li>그것은 4 개의 무산 열을 추가하고 아무것도 변경, 그래서 그것은 4.9의 다른 스크립트 옆에 어떤 순서에서 실행.</li>
</ul>
<h3 id="the-misfire-history-s-trigger-index">불의 역사의 트리거 색인</h3>
<table>
<thead>
<tr>
<th>인덱스</th>
<th>제품정보</th>
<th>Serves</th>
</tr>
</thead>
<tbody><tr>
<td><code>IDX_QRTZ_MH_TRIG_TIME</code></td>
<td><code>SCHED_NAME, TRIGGER_GROUP, TRIGGER_NAME, MISFIRE_TIME</code></td>
<td><code>MisfireHistoryQuery.Trigger</code>: 1개의 트리거의 불, 그것의 backfills 없이 최신,</td>
</tr>
</tbody></table>
<p>4.6의 <a href="#/database/schema-changes#the-history-lookup-indexes">IDX_QRTZ_EH_TRIG_TIME</a>의 쌍둥이. 그것 없이, 한 트리거의 불의 페이지는 페이지가 가득 때까지 스케줄러의 실행을 읽고, 그 수는 그들 모두를 읽습니다.</p>
<p>1.1 백만 불 이상, 그 중 100,000의 트리거의 첫 번째 페이지는 62에서 852 ms를 가지고, 그리고 1 ms의 밑에 SQLite, <code>PostgreSQL</code> 및 SQL Server. <code>MySQL</code> 8.0은 약간 불이 있는 트리거를 위해 그것을 이용합니다: 388 ms에서 1개 ms. 많은 트리거를 위해, 그것은 시간 색인 또는 1 차적인 열쇠를 더 싼 견적합니다, 4.9 <code>MySQL</code>의 읽습니다에서 낙관한 힌트를 나릅니다. 페이지는 시간 인덱스를 유지하고이를 다시 읽습니다: 753 ms에서 1 ms의 트리거에 대한 100,000. 이 이름: 296에서 41ms. 인덱스 없이, 카운트의 힌트는 경고로 무시됩니다.</p>
<ul>
<li>그것을 위한 저장소 조사 없음. <code>UseExecutionHistory()</code>과 동일하게 실행하십시오: 역사 페이지는 그 뒤집음으로 트리거의 실행을 읽고, 색인이 없는 것은 4.8's 보다는 더 느립니다. <code>MySQL</code>에서이 인덱스없이 페이지가 시간 인덱스를 읽지 않고 일정의 모든 실행을 읽고 정렬합니다. 4.8의 0.5 ms는 트리거를 위해 275 ms가되었습니다.</li>
<li><code>IncludeBackfills</code>로, 트리거의 불과 슬롯은 <code>UNION ALL</code>의 두 가지 지점으로 읽을 수 있습니다. 각 인덱스의 범위는 실행이됩니다.</li>
<li><code>QRTZ_MISFIRE_HISTORY</code>없이 데이터베이스에서 스크립트가 변경되지 않습니다. SQLite는 테이블을 먼저 체크 할 수 있으므로 데이터베이스에 하나가 있습니다.</li>
<li>큰 테이블에서 SQL Server는 인덱스를 오프라인으로 구축하므로 테이블에 쓰기가 시작될 때까지 기다리는 것을 씁니다. <code>WITH (ONLINE = ON)</code>을 판에 추가하면 됩니다. <code>MySQL</code>는 장소에 그것을 구축하고 글쓰기를합니다. 불의 역사는 그 보존에 의해 경계.</li>
<li>혼합 클러스터의 안전 : 인덱스 변경 계획, 결과가 아닙니다.</li>
</ul>
<h3 id="rolling-4-8-→-4-9">롤링 4.8 → 4.9</h3>
<p>발생 스크립트를 실행하는 동안 4.8 노드는 여전히: 열은 기본적으로 무해하며 4.8 노드는 그 이름을 붙지 않습니다. 4.8 노드가 실행되는 것은 시도 <code>0</code>로 인해 시도 된 시간에 복구를 실행하고 열을 발견하면 행을 업데이트 할 때 발견됩니다. 모든 노드를 롤, 그 후 4.9 노드를 기록하는 피싱에만 발생되는 복구에 의존합니다.</p>
<p>트리거 상태 스크립트를 언제든지 실행하십시오. 4.8 노드는 테이블을 결코 만지지 않습니다. 트리거 롤업은 모든 노드가 4.9까지 4.9 노드 레코드 만 계산합니다. 트리거의 마지막 실행은 이전의 실행 시간보다 오래 될 수 있으며, 4.8 노드의 성공은 실패 카운트를 취소하지 않습니다.</p>
<p>역사 열 스크립트를 실행할 때마다도. 4.8 노드는 자신의 열을 명명하고 4 <code>NULL</code>을 남길 수 있는 역사를 기록하며, 4.9 노드의 역사 페이지는 각 노드가 4.9까지 dashes로 읽습니다.</p>
<p>어떤 시간에 인덱스 스크립트를 실행, 그리고 <code>UseExecutionHistory()</code> 실행. 역사 페이지는 인덱스 없이 슬롯의 분기 스캔을 두 개 지점으로, 백필과 정확한 트리거의 실행을 읽습니다. 1.1 백만 불 이상, 첫 번째 페이지는 SQLite에 299 ms를했다, 의 139 4.8의 정확한 읽기에 대한 ms; 94 <code>PostgreSQL</code>에 62 ms에 대하여; 1,511 <code>MySQL</code>에 대한 844 ms에 대한, 그의 조사는 623 311 ms에.</p>
<p><code>database/tables/</code>, <code>ProvisionSchema()</code>, 각 열, 테이블 및 인덱스를 새로 설치합니다.</p>
<h3 id="wider-binary-columns-on-mysql"><code>MySQL</code>의 Wider 바이너리 컬럼</h3>
<p>선택 사항 및 <code>MySQL</code>에서만. 직렬 <code>JobDataMap</code> 또는 달력이 65,535 바이트를 초과 할 수 있다면 열을 넓히고, <code>BLOB</code>가 보유합니다. 그렇지 않으면 <code>MySQL</code>는 <code>Data too long for column 'JOB_DATA'</code>로 거부합니다.</p>
<table>
<thead>
<tr>
<th>(주)</th>
<th>4.9 전에</th>
<th>4.9의 신선한 설치</th>
</tr>
</thead>
<tbody><tr>
<td><code>QRTZ_JOB_DETAILS.JOB_DATA</code>, <code>QRTZ_TRIGGERS.JOB_DATA</code>, <code>QRTZ_BLOB_TRIGGERS.BLOB_DATA</code></td>
<td><code>BLOB NULL</code></td>
<td><code>MEDIUMBLOB NULL</code> (16 MB)</td>
</tr>
<tr>
<td><code>QRTZ_CALENDARS.CALENDAR</code></td>
<td><code>BLOB NOT NULL</code></td>
<td><code>MEDIUMBLOB NOT NULL</code> (16 MB)</td>
</tr>
</tbody></table>
<p>마이그레이션 스크립트가 없습니다. 테이블 접두사와 함께, 필요한 문장을 실행하십시오.</p>
<pre data-lang="sql"><code>ALTER TABLE QRTZ_JOB_DETAILS MODIFY JOB_DATA MEDIUMBLOB NULL;
ALTER TABLE QRTZ_TRIGGERS MODIFY JOB_DATA MEDIUMBLOB NULL;
ALTER TABLE QRTZ_BLOB_TRIGGERS MODIFY BLOB_DATA MEDIUMBLOB NULL;
ALTER TABLE QRTZ_CALENDARS MODIFY CALENDAR MEDIUMBLOB NOT NULL;</code></pre>
<blockquote class="warn">
<p>각 문은 테이블을 복사하고 블록을 씁니다. (온라인 DDL, 열 운영). <code>QRTZ_TRIGGERS</code>에 노드의 실행를 매번 묶습니다. 유지 보수 창에서 실행하십시오. <a href="https://dev.mysql.com/doc/refman/8.4/en/innodb-online-ddl-operations.html#online-ddl-column-operations">↗ online DDL, column operations</a></p>
</blockquote>
<ul>
<li>작업 저장소는 읽고 모두 같은 방법을 작성, 3.x 및 4.x에, 그래서 저장소 자체에 대한 문은 어떤 버전에서 안전.</li>
<li><code>Quartz.Weasel.MySQL</code>로, 각 노드가 4.9 이상으로 실행하면 넓습니다. 이전 노드의 시작은 열을 뒤로 축소합니다.</li>
<li>시작 스키마 체크, <code>Quartz.Weasel.MySQL</code> 및 <code>MoveQuartzTablesFromAppAny</code>는 이러한 열에 <code>BLOB</code>을 받아들입니다. 그들 중 아무도 열을 넓혀. <code>Quartz.Weasel.MySQL</code>은 또한 혼자 손으로 폭 넓은 <code>LONGBLOB</code>를 나타냅니다.</li>
<li>당신이 할 수 있는 큰지도를 유지: 작업 데이터에 속하는 것은 무엇을 볼 수. <a href="#/quartz-4.x/tutorial/job-data-map#what-does-not-belong-in-job-data">↗ 작업 데이터에 속하지 않는 것이 무엇인지</a></li>
</ul>
<h2 id="version-4-10">버전 4.10</h2>
<p>두 개의 스크립트, 모두 선택 사항 : <code>UseExecutionHistory()</code> (<a href="https://github.com/quartznet/quartznet/issues/4504">#4504</a>, <a href="https://github.com/quartznet/quartznet/issues/4520">#4520</a>)로 구성된 저장소에만. 둘 다 실행, 순서 중.</p>
<table>
<thead>
<tr>
<th>스크립트</th>
<th>상태</th>
<th>추가</th>
</tr>
</thead>
<tbody><tr>
<td><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.10"><code>migrations/4.10/add_execution_requested_by_&lt;db&gt;.sql</code></a></td>
<td>선택 사항 설명합니다. <code>UseExecutionHistory()</code>에서만.</td>
<td><code>REQUESTED_BY</code>에 <code>QRTZ_EXECUTION_HISTORY</code></td>
</tr>
<tr>
<td><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.10"><code>migrations/4.10/add_execution_items_&lt;db&gt;.sql</code></a></td>
<td>선택 사항 설명합니다. <code>UseExecutionHistory()</code>에서만.</td>
<td><code>ITEMS</code>, <code>ITEM_COUNT</code> 및 <code>FAILED_ITEM_COUNT</code>을 <code>QRTZ_EXECUTION_HISTORY</code>에</td>
</tr>
</tbody></table>
<h3 id="the-requester-column">requester 열</h3>
<p><code>REQUESTED_BY</code>은 수동 또는 백필 실행을 요청하는 것입니다 : <code>TriggerJobOptions.RequestedBy</code> 또는 <code>BackfillOptions.RequestedBy</code>가 이름을 따거나 HTTP API, MCP 또는 대시보드가 기록 된 통화입니다. 사용자 이름 또는 애플리케이션의 자신의 감사 항목 ID, 200 문자로 잘라.</p>
<ul>
<li><code>PAUSED_BY</code>의 폭과 유형은 일시 중지에 대한 동일한 사실을 기록합니다. Oracle 및 Firebird는 <code>PAUSED_BY</code>을 선언 한 것과 같이 바이트, 800에서 선언합니다.</li>
<li>Nullable, 기본값 없음, 인덱스 없음: 예정된 실행 이름 아무도, 행 4.9 노드는 <code>NULL</code>을 잎, 그리고 아무것도 그것에 검색. 역사 페이지는 요리스너가없는 돌진을 보여줍니다.</li>
<li><code>QRTZ_FIRED_TRIGGERS</code>은 열이 없습니다. 모든 저장소이 유지하고 모든 재시동 및 복구 사본을 복구하는 수동 트리거의 자신의 작업 데이터에 requester rides.</li>
<li><code>UseExecutionHistory()</code>로 구성된 저장소는 시작하지 않고도 중지합니다. 시작 체크는 열과 스크립트를 의미합니다. 다른 저장소 프로브가 없습니다.</li>
</ul>
<h3 id="the-item-columns">아이템 열</h3>
<p><code>JobRunReport.Items</code>에서 일한 각 일에 대해 실행되는 것은 다음과 같습니다. <a href="#/quartz-4.x/how-tos/job-outcomes#report-items">보고서 항목</a>을 참조하십시오.</p>
<table>
<thead>
<tr>
<th>(주)</th>
<th>타입</th>
<th>파악</th>
</tr>
</thead>
<tbody><tr>
<td><code>ITEMS</code></td>
<td><code>METRICS</code>과 같이 큰 텍스트</td>
<td>JSON 배열으로 항목, <code>[{"key":"acme","result":1,"message":"…"}]</code>, ASCII의 대부분의 16 KB에서 먼저 실패. 단일 엔트리 읽기 만 읽기.</td>
</tr>
<tr>
<td><code>ITEM_COUNT</code></td>
<td><code>RESULT</code>과 같이 정수</td>
<td>몇 가지 항목이보고 된, 모든 것, 나열 또는 아닙니다</td>
</tr>
<tr>
<td><code>FAILED_ITEM_COUNT</code></td>
<td>integer</td>
<td>그 중 몇 명이 실패했습니다. 역사 페이지의 " 실패한 항목" 필터는 <code>FAILED_ITEM_COUNT &gt; 0</code>을 읽습니다.</td>
</tr>
</tbody></table>
<ul>
<li>Nullable, 기본값 없음, 인덱스 없음: 항목이 보고되지 않은 실행, 그리고 4.9 노드가 쓴 행, <code>NULL</code>을 남깁니다. 필터는 예외형 필터로 시간 주문 스캔을 좁은.</li>
<li><code>result</code>은 <code>JobRunResult</code>의 정수이므로, <code>RESULT</code>가 추가된 회원은 나중에 다시 읽어줍니다.</li>
<li><code>UseExecutionHistory()</code>로 구성된 저장소는 그 없이 시작될 수 없습니다. 시작 체크는 첫 번째 열을 놓고 스크립트를 붙여줍니다. 다른 저장소는 없습니다.</li>
</ul>
<h3 id="rolling-4-9-→-4-10">롤링 4.9 → 4.10</h3>
<p><code>UseExecutionHistory()</code>의 첫 번째 4.10 노드 앞에 스크립트를 실행합니다. 4.9 노드는 자신의 열을 명명하고 새로운 <code>NULL</code>를 떠나는 역사의 행을 쓰고, 그(것)들을 읽지 못합니다. 4.10 노드가 요청한 4.9 노드가 실행되고, 행명은 아무도 없다. 요리스너는 트리거의 데이터에 머물러서, 4.10 노드가 기록하는 것을 복구하는 것을 피합니다. 4.9 노드 또는 대시보드는 4.10 노드를 읽는 것은 결과가 보이며, 실패한 항목의 키가 큰 요약을 보여줍니다.</p>
<p><code>database/tables/</code>, <code>ProvisionSchema()</code>의 신선한 설치, 열을 만듭니다.</p>
<h2 id="see-also">관련 문서</h2>
<ul>
<li><a href="https://github.com/quartznet/quartznet/blob/main/database/README.md">database/README.md</a> : 저장소에서 동일한 테이블</li>
<li>데이터베이스 Schema를 설명합니다. 각 테이블은 무엇을 보유합니다. <a href="#/quartz-3.x/db/">↗ 데이터베이스 스키마</a></li>
<li><a href="#/quartz-4.x/migration-guide">마이그레이션 가이드</a> : 3.x → 4.x 업그레이드의 나머지</li>
</ul>
`,
  en: `<p>Every Quartz.NET release that changed the database schema, in order, with the migration to run and
what happens if you skip it.</p>
<p>Quartz.NET never migrates your schema. A 4.x store asked to
<a href="#/quartz-4.x/tutorial/job-stores#creating-the-schema">provision its own</a> creates a missing
schema, but cannot move an existing one forward: a guarded <code>CREATE TABLE</code> skips a table that exists
without looking inside, so a table missing a column stays missing it. Read from your current version
down to your target version and run what each section lists.</p>
<blockquote class="warn">
<p><strong>WARNING</strong> 
Always run migration scripts in a test environment against a copy of your production database
first.</p>
</blockquote>
<h2 id="how-to-use-this-page">How to use this page</h2>
<p>Scripts live in <a href="https://github.com/quartznet/quartznet/tree/main/database/migrations"><code>database/migrations/</code></a>,
one folder per version. In each folder, run the file whose suffix matches your database: <code>_sqlServer</code>,
<code>_postgres</code>, <code>_mysql_innodb</code>, <code>_oracle</code>, <code>_sqlite</code>, <code>_firebird</code>. Each file runs as is, with no
editing.</p>
<ul>
<li><strong>Apply every version between where you are and where you are going, in ascending order, and skip
none.</strong> Some migrations are optional (you can defer them), but they are <em>cumulative</em>, not
alternatives. Skipping 3.17 and later running 3.19 leaves you without the 3.17 column; nothing
goes back and adds it.</li>
<li><strong>Re-running is safe.</strong> Every script except the SQL Server 1.0→2.0 one checks before it acts, so
re-running a migration is a no-op and a half-applied migration can be re-run. The exception is
SQLite <code>ADD COLUMN</code>: SQLite has no conditional DDL, so those statements fail on a second run.</li>
<li><strong>A fresh install needs none of this.</strong> The scripts in
<a href="https://github.com/quartznet/quartznet/tree/main/database/tables"><code>database/tables/</code></a> already
create everything below.</li>
</ul>
<h2 id="what-do-i-need">What do I need?</h2>
<table>
<thead>
<tr>
<th>Coming from</th>
<th>Going to</th>
<th>What to run</th>
</tr>
</thead>
<tbody><tr>
<td>1.x</td>
<td>any 2.x/3.x</td>
<td><a href="#/database/schema-changes#version-2-0">2.0</a>, <a href="#/database/schema-changes#version-2-2">2.2</a>, <a href="#/database/schema-changes#version-2-6">2.6</a>, then 3.x as below</td>
</tr>
<tr>
<td>2.0 / 2.1</td>
<td>3.x</td>
<td><a href="#/database/schema-changes#version-2-2">2.2</a>, <a href="#/database/schema-changes#version-2-6">2.6</a>, <a href="#/database/schema-changes#version-3-0">3.0</a>, then the optional 3.x ones</td>
</tr>
<tr>
<td>2.2–2.5</td>
<td>3.x</td>
<td><a href="#/database/schema-changes#version-2-6">2.6</a>, <a href="#/database/schema-changes#version-3-0">3.0</a>, then the optional 3.x ones</td>
</tr>
<tr>
<td>2.6</td>
<td>3.x</td>
<td><a href="#/database/schema-changes#version-3-0">3.0</a>, then the optional 3.x ones</td>
</tr>
<tr>
<td>3.0–3.16</td>
<td>latest 3.x</td>
<td><a href="#/database/schema-changes#version-3-17">3.17</a>, <a href="#/database/schema-changes#version-3-18">3.18</a>, <a href="#/database/schema-changes#version-3-19">3.19</a>, <a href="#/database/schema-changes#version-3-20">3.20</a> — all optional</td>
</tr>
<tr>
<td>any 3.x</td>
<td>4.0 / 4.1</td>
<td><a href="#/database/schema-changes#version-4-0">4.0</a> — <strong>mandatory</strong>, and it folds in everything from 3.17 onward</td>
</tr>
<tr>
<td>any 3.x</td>
<td>4.2</td>
<td><a href="#/database/schema-changes#version-4-0">4.0</a>, then <a href="#/database/schema-changes#version-4-2">4.2</a> — both <strong>mandatory</strong></td>
</tr>
<tr>
<td>any 3.x</td>
<td>4.3+</td>
<td><a href="#/database/schema-changes#version-4-0">4.0</a>, <a href="#/database/schema-changes#version-4-2">4.2</a>, then <a href="#/database/schema-changes#version-4-3">4.3</a> — all <strong>mandatory</strong></td>
</tr>
<tr>
<td>4.0 / 4.1</td>
<td>4.2</td>
<td><a href="#/database/schema-changes#version-4-2">4.2</a> — <strong>mandatory</strong></td>
</tr>
<tr>
<td>4.0 / 4.1</td>
<td>4.3+</td>
<td><a href="#/database/schema-changes#version-4-2">4.2</a>, then <a href="#/database/schema-changes#version-4-3">4.3</a> — both <strong>mandatory</strong></td>
</tr>
<tr>
<td>4.2</td>
<td>4.3+</td>
<td><a href="#/database/schema-changes#version-4-3">4.3</a> — <strong>mandatory</strong>; then <a href="#/database/schema-changes#version-4-6">4.6</a> for 4.6+</td>
</tr>
<tr>
<td>4.3</td>
<td>4.4 / 4.5</td>
<td>Nothing mandatory. <a href="#/database/schema-changes#version-4-4">4.4</a> only with <code>UseExecutionHistory()</code></td>
</tr>
<tr>
<td>4.3 / 4.4 / 4.5</td>
<td>4.6+</td>
<td><a href="#/database/schema-changes#version-4-6">4.6</a>: the version, interrupt and misfire threshold columns <strong>mandatory</strong>, the history indexes optional; <a href="#/database/schema-changes#version-4-4">4.4</a> only with <code>UseExecutionHistory()</code>; then <a href="#/database/schema-changes#version-4-7">4.7</a> for 4.7+; then <a href="#/database/schema-changes#version-4-9">4.9</a> for 4.9+</td>
</tr>
<tr>
<td>4.6</td>
<td>4.7+</td>
<td><a href="#/database/schema-changes#version-4-7">4.7</a>: the fixed-delay column, <strong>mandatory</strong>; then <a href="#/database/schema-changes#version-4-9">4.9</a> for 4.9+</td>
</tr>
<tr>
<td>4.7 / 4.8</td>
<td>4.9+</td>
<td><a href="#/database/schema-changes#version-4-9">4.9</a>: the occurrence columns, <strong>mandatory</strong>; the trigger status table only with <code>UseExecutionHistory()</code>; the misfire history's trigger index optional; then <a href="#/database/schema-changes#version-4-10">4.10</a> for 4.10+</td>
</tr>
<tr>
<td>4.9</td>
<td>4.10+</td>
<td>Nothing mandatory. <a href="#/database/schema-changes#version-4-10">4.10</a>, both scripts, only with <code>UseExecutionHistory()</code></td>
</tr>
</tbody></table>
<h2 id="upgrading-to-4-x-is-mandatory">Upgrading to 4.x is mandatory</h2>
<p>This is the one migration you cannot defer.</p>
<ul>
<li><strong>3.x</strong> probes for <code>MISFIRE_ORIG_FIRE_TIME</code>, <code>EXECUTION_GROUP</code>, <code>PREFERRED_NODE</code> and
<code>PREFERRED_NODE_AUTO</code> when the scheduler starts. If a column is missing, it logs a warning and
turns the feature off. That is why those migrations are optional on 3.x.</li>
<li><strong>4.x removed those probes</strong> and assumes all four columns exist. It also needs two columns 3.x
never had, <code>RETRY_POLICY</code> and <code>RETRY_ATTEMPT</code> on <code>QRTZ_TRIGGERS</code>, and a table 3.x never had,
<code>QRTZ_PAUSED_JOB_GRPS</code>.</li>
</ul>
<p>So even a 3.x database with every optional migration applied does not work with 4.x until
<a href="#/database/schema-changes#version-4-0">4.0</a> has been applied.</p>
<p>At startup, 4.x checks that every table it needs is queryable, and runs one
<code>SELECT &lt;column&gt; … WHERE 1 = 0</code> per column this migration adds to a table 3.x already had. A database
missing the table or any of those columns is refused, and the message names the column and the
script. The check cannot see a column's type or width, so run the whole script.</p>
<hr/>
<h2 id="version-2-0">Version 2.0</h2>
<p><strong>Required</strong> when upgrading from 1.x. Nothing later applies until this has run.</p>
<p>The 1.x → 2.x schema overhaul:</p>
<ul>
<li><p>the listener tables are dropped;</p>
</li>
<li><p><code>varchar(1)</code> flag columns become real <code>bit</code> columns;</p>
</li>
<li><p><code>IS_STATEFUL</code> is replaced by <code>IS_NONCONCURRENT</code> and <code>IS_UPDATE_DATA</code>;</p>
</li>
<li><p><code>SCHED_NAME</code> is added to every table, with the primary keys and indexes rebuilt around it.</p>
</li>
<li><p>Script: <a href="https://github.com/quartznet/quartznet/blob/main/database/migrations/2.0/schema_10_to_20_upgrade_sqlServer.sql"><code>migrations/2.0/schema_10_to_20_upgrade_sqlServer.sql</code></a></p>
</li>
<li><p>SQL Server only. It is a sample, and needs adapting for other databases.</p>
</li>
<li><p><strong>Not idempotent.</strong> It drops and recreates objects unconditionally, so it fails on a
partially-migrated database. Run it once, on a restorable copy.</p>
</li>
</ul>
<blockquote class="warn">
<p><strong>WARNING</strong> 
The script defaults <code>SCHED_NAME</code> to <code>TestScheduler</code>. If you have existing data, change it to
match your <code>quartz.scheduler.instanceName</code>.</p>
</blockquote>
<h2 id="version-2-2">Version 2.2</h2>
<p><strong>Required</strong> when upgrading from 2.0 or 2.1.</p>
<p>Adds <code>SCHED_TIME</code> to <code>QRTZ_FIRED_TRIGGERS</code>, so recovery jobs can see both the scheduled and the
actual fire time (<a href="https://github.com/quartznet/quartznet/issues/113">#113</a>).</p>
<ul>
<li>Scripts: <a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/2.2"><code>migrations/2.2/</code></a> — all databases</li>
</ul>
<p>The column is <code>NOT NULL</code> with no default, so the <code>ALTER</code> fails on a table that holds rows.
<code>QRTZ_FIRED_TRIGGERS</code> only holds in-flight entries, so stop the scheduler and clear it first:</p>
<pre data-lang="sql"><code>DELETE FROM QRTZ_FIRED_TRIGGERS;</code></pre>
<h2 id="version-2-6">Version 2.6</h2>
<p><strong>Required</strong> when upgrading from 2.5 or earlier.</p>
<p>Adds <code>TIME_ZONE_ID</code> to <code>QRTZ_SIMPROP_TRIGGERS</code> and <code>QRTZ_CRON_TRIGGERS</code>, so a trigger's time zone
survives a restart (<a href="https://github.com/quartznet/quartznet/issues/136">#136</a>).</p>
<ul>
<li>Scripts: <a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/2.6"><code>migrations/2.6/</code></a> — all databases</li>
</ul>
<blockquote>
<p><strong>TIP</strong> 
Older copies of this migration only altered <code>QRTZ_SIMPROP_TRIGGERS</code>. <code>QRTZ_CRON_TRIGGERS</code> needs the
column too (<a href="https://github.com/quartznet/quartznet/issues/1985">#1985</a>). If you upgraded 2.5→2.6
some time ago, check that both tables have it.</p>
</blockquote>
<h2 id="version-3-0">Version 3.0</h2>
<p><strong>Required</strong> when upgrading a SQL Server database from 2.6.</p>
<p>Converts the deprecated <code>IMAGE</code> columns to <code>VARBINARY(MAX)</code>
(<a href="https://github.com/quartznet/quartznet/issues/291">#291</a>):
<code>QRTZ_CALENDARS.CALENDAR</code>, <code>QRTZ_JOB_DETAILS.JOB_DATA</code>, <code>QRTZ_BLOB_TRIGGERS.BLOB_DATA</code> and
<code>QRTZ_TRIGGERS.JOB_DATA</code>.</p>
<ul>
<li>Script: <a href="https://github.com/quartznet/quartznet/blob/main/database/migrations/3.0/schema_26_to_30_upgrade_sqlServer.sql"><code>migrations/3.0/schema_26_to_30_upgrade_sqlServer.sql</code></a></li>
<li>SQL Server only; no other dialect used <code>IMAGE</code>.</li>
</ul>
<h2 id="version-3-17">Version 3.17</h2>
<p><strong>Optional on 3.x. Required on 4.x.</strong></p>
<p>Adds <code>MISFIRE_ORIG_FIRE_TIME</code> to <code>QRTZ_TRIGGERS</code>
(<a href="https://github.com/quartznet/quartznet/issues/2899">#2899</a>). It stores the original scheduled fire
time before misfire handling overwrites it.</p>
<ul>
<li>Scripts: <a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/3.17"><code>migrations/3.17/</code></a> — all databases</li>
</ul>
<p><strong>If you skip it:</strong> AdoJobStore keeps working, but for misfired triggers under the "fire now" misfire
policies <code>ScheduledFireTimeUtc</code> equals <code>FireTimeUtc</code>, instead of the time the trigger was <em>supposed</em>
to fire. <code>RAMJobStore</code> is unaffected.</p>
<pre data-lang="sql"><code>-- SQL Server
ALTER TABLE QRTZ_TRIGGERS ADD MISFIRE_ORIG_FIRE_TIME bigint NULL;</code></pre>
<h2 id="version-3-18">Version 3.18</h2>
<p><strong>Optional on 3.x. Required on 4.x.</strong></p>
<p>Adds <code>EXECUTION_GROUP</code> to <code>QRTZ_TRIGGERS</code> <em>and</em> <code>QRTZ_FIRED_TRIGGERS</code>
(<a href="https://github.com/quartznet/quartznet/pull/3004">#3004</a>). It carries the execution group tag that
per-node thread limits are enforced against. Both tables need it.</p>
<ul>
<li>Scripts: <a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/3.18"><code>migrations/3.18/</code></a> — all databases</li>
</ul>
<p><strong>If you skip it:</strong> <a href="#/quartz-3.x/tutorial/execution-groups">execution groups</a> still work, but
the limit is applied by in-memory filtering after acquisition rather than in the acquire query, so a
node acquires triggers it then has to put back.</p>
<pre data-lang="sql"><code>-- SQL Server
ALTER TABLE QRTZ_TRIGGERS ADD EXECUTION_GROUP nvarchar(200) NULL;
ALTER TABLE QRTZ_FIRED_TRIGGERS ADD EXECUTION_GROUP nvarchar(200) NULL;</code></pre>
<h2 id="version-3-19">Version 3.19</h2>
<p><strong>Optional on 3.x. Required on 4.x.</strong></p>
<p>Adds <code>PREFERRED_NODE</code> and <code>PREFERRED_NODE_AUTO</code> to <code>QRTZ_TRIGGERS</code>
(<a href="https://github.com/quartznet/quartznet/pull/3013">#3013</a>,
<a href="https://github.com/quartznet/quartznet/pull/3144">#3144</a>), which back
<a href="#/quartz-3.x/tutorial/node-affinity">node affinity</a>.</p>
<ul>
<li>Scripts: <a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/3.19"><code>migrations/3.19/</code></a> — all databases</li>
</ul>
<p><strong>Add both columns together.</strong> Quartz enables node affinity only when both are present.</p>
<p><strong>If you skip it:</strong> node affinity is unavailable. The scheduler logs a warning at startup and
otherwise behaves exactly as in 3.18.</p>
<pre data-lang="sql"><code>-- SQL Server
ALTER TABLE QRTZ_TRIGGERS ADD PREFERRED_NODE nvarchar(200) NULL;
ALTER TABLE QRTZ_TRIGGERS ADD PREFERRED_NODE_AUTO bit NOT NULL DEFAULT 0;</code></pre>
<h2 id="version-3-20">Version 3.20</h2>
<p><strong>Optional, performance only.</strong></p>
<p>Realigns the index set with the statements AdoJobStore issues
(<a href="https://github.com/quartznet/quartznet/pull/3203">#3203</a>).</p>
<ul>
<li><p>Scripts: <a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/3.20"><code>migrations/3.20/</code></a> — all databases</p>
</li>
<li><p>Every Quartz statement filters <code>SCHED_NAME</code> first, but several shipped indexes did not lead with it
and could not serve a single-scheduler lookup. PostgreSQL was worst: 9 of 11 indexes were affected,
and <code>IDX_QRTZ_T_NFT_ST</code> had its columns in the wrong order.</p>
</li>
<li><p>Indexes that are a leftmost prefix of a wider one, or that no statement can drive a scan from, are
dropped.</p>
</li>
<li><p>SQLite previously had no secondary indexes, so every acquire poll was a full table scan; this adds
them.</p>
</li>
</ul>
<p><strong>If you skip it:</strong> everything works, with more index maintenance on writes and worse plans on
reads. A database created from the current <code>tables/</code> script already matches.</p>
<blockquote>
<p><strong>TIP</strong> 
On a busy PostgreSQL database use <code>CREATE INDEX CONCURRENTLY</code> / <code>DROP INDEX CONCURRENTLY</code>.
Neither can run inside a transaction block, so run those statements one at a time.</p>
</blockquote>
<h2 id="version-4-0">Version 4.0</h2>
<p><strong>Mandatory.</strong> See <a href="#/database/schema-changes#upgrading-to-4-x-is-mandatory">above</a>.</p>
<ul>
<li>Scripts: <a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.0"><code>migrations/4.0/</code></a> — all databases</li>
</ul>
<p>There are <strong>two files</strong>, run at different moments:</p>
<table>
<thead>
<tr>
<th>File</th>
<th>Status</th>
<th>When to run it</th>
</tr>
</thead>
<tbody><tr>
<td><code>schema_30_to_40_upgrade_&lt;db&gt;.sql</code></td>
<td><strong>Mandatory</strong></td>
<td>Now. Everything in it is safe while 3.x nodes are still up.</td>
</tr>
<tr>
<td><code>schema_30_to_40_indexes_&lt;db&gt;.sql</code></td>
<td>Optional, performance only</td>
<td>Once the last 3.x node has shut down, or straight afterwards on an offline upgrade.</td>
</tr>
</tbody></table>
<h3 id="the-upgrade-file">The upgrade file</h3>
<p>It applies everything from <a href="#/database/schema-changes#version-3-17">3.17</a>, <a href="#/database/schema-changes#version-3-18">3.18</a> and <a href="#/database/schema-changes#version-3-19">3.19</a>,
plus the retry columns and the <code>QRTZ_PAUSED_JOB_GRPS</code> table. Run it whether or not you applied the
optional migrations; every statement is guarded, so it is safe on a partially-migrated database.</p>
<table>
<thead>
<tr>
<th>#</th>
<th>Change</th>
<th>Status</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td><code>MISFIRE_ORIG_FIRE_TIME</code> column</td>
<td>required</td>
</tr>
<tr>
<td>2</td>
<td><code>EXECUTION_GROUP</code> columns</td>
<td>required</td>
</tr>
<tr>
<td>3</td>
<td><code>PREFERRED_NODE</code> / <code>PREFERRED_NODE_AUTO</code> columns</td>
<td>required</td>
</tr>
<tr>
<td>4</td>
<td><code>RETRY_POLICY</code> / <code>RETRY_ATTEMPT</code> columns</td>
<td>required</td>
</tr>
<tr>
<td>5</td>
<td><code>QRTZ_PAUSED_JOB_GRPS</code> table</td>
<td>required</td>
</tr>
</tbody></table>
<p>Sections 1–3 fold in their 3.x counterparts. <strong>Sections 4 and 5 are new in 4.x</strong>, and are why this
migration is required even for a database fully migrated on 3.x.</p>
<ul>
<li><strong><code>RETRY_POLICY</code> and <code>RETRY_ATTEMPT</code></strong> on <code>QRTZ_TRIGGERS</code> back a trigger's retry policy
(<a href="https://github.com/quartznet/quartznet/issues/3520">#3520</a>): the policy in its stored string form,
and how many retries of the executing occurrence have been made. Both are nullable with no default,
so existing rows read as "no retry policy" and nothing needs backfilling.</li>
<li><strong><code>QRTZ_PAUSED_JOB_GRPS</code></strong> holds one row per paused job group, mirroring
<code>QRTZ_PAUSED_TRIGGER_GRPS</code> (<a href="https://github.com/quartznet/quartznet/issues/3336">#3336</a>). 3.x pauses
a job group without recording it, so <code>IsJobGroupPaused</code> answered <code>false</code> for every group and the
pause was lost on restart. 4.x records the group names, so <code>JobGroup.Paused</code> is accurate and
<code>QueryJobGroups(new JobGroupQuery { Paused = true })</code> lists them. A group with no jobs can be paused.</li>
</ul>
<p><strong>From an earlier 4.0 preview:</strong> run both files again. Every statement is guarded, so the second run
only applies what the preview lacked: the retry columns, this table on a preview old enough to
predate it, and the index set as a pre-release moved it. On SQLite the upgrade file's sections 1–4 are
not guarded (it has no conditional <code>ADD COLUMN</code>), so check <code>PRAGMA table_info(QRTZ_TRIGGERS)</code> and run
only the sections whose columns are missing. The index file is guarded on SQLite too.</p>
<h3 id="the-index-file">The index file</h3>
<p>It supersedes <a href="#/database/schema-changes#version-3-20">3.20</a> and lands the 4.x index shape. It is separate because it cannot
run while 3.x nodes are up: it drops <code>IDX_QRTZ_T_NFT_ST_MISFIRE</code>, which 3.x drives its misfire sweep
from and 4.x does not read (<a href="https://github.com/quartznet/quartznet/issues/3656">#3656</a>).</p>
<ul>
<li>Run it top to bottom: the drops assume the creates above them succeeded. Re-run it as often as you
like; every statement is guarded.</li>
<li>A 4.x node starts fine against a database with the upgrade file but not this one; it scans where it
would otherwise seek.</li>
</ul>
<p>What it changes:</p>
<ul>
<li><strong>Adds <code>IDX_QRTZ_J_G_N</code> and <code>IDX_QRTZ_T_G_N</code>.</strong> The 4.x listing queries page with
<code>ORDER BY JOB_GROUP, JOB_NAME</code> and <code>ORDER BY TRIGGER_GROUP, TRIGGER_NAME</code>, and the primary keys are
name-before-group. Without these indexes each page is a scan plus a sort.</li>
<li><strong>Reshapes <code>IDX_QRTZ_T_NFT_ST</code></strong>, the acquisition index, from
<code>(SCHED_NAME, TRIGGER_STATE, NEXT_FIRE_TIME)</code> to
<code>(SCHED_NAME, TRIGGER_STATE, NEXT_FIRE_TIME ASC, PRIORITY DESC, MISFIRE_INSTR)</code>
(<a href="https://github.com/quartznet/quartznet/issues/3510">#3510</a>).<ul>
<li>Acquisition orders by <code>NEXT_FIRE_TIME ASC, PRIORITY DESC</code>; an index with matching directions
lets the engine take the first entry instead of reading and sorting every candidate. On SQL
Server, a round trip against 5,000 due triggers goes from 21.6 ms and 20,395 logical reads to
0.6 ms and 8.</li>
<li><code>MISFIRE_INSTR</code> lets a backlog of misfired triggers below the acquisition window be skipped inside
the index rather than one table lookup at a time.</li>
<li>The name is unchanged but the columns are not, so the script drops the index before recreating it;
a guarded <code>CREATE INDEX</code> would find the name taken and keep the old shape.</li>
<li><strong>Firebird keeps the three-column index.</strong> Its indexes take one direction for the whole index, so
it cannot express this one.</li>
</ul>
</li>
<li><strong>Drops <code>IDX_QRTZ_T_NFT_ST_MISFIRE</code></strong>, which SQL Server, MySQL, Oracle and Firebird created over
<code>(SCHED_NAME, MISFIRE_INSTR, NEXT_FIRE_TIME, TRIGGER_STATE)</code> and PostgreSQL and SQLite never did
(<a href="https://github.com/quartznet/quartznet/issues/3656">#3656</a>).<ul>
<li>It leads with <code>MISFIRE_INSTR</code>, which both misfire statements compare with <code>&lt;&gt; -1</code>, and no B-tree
can seek past that. Those statements filter <code>SCHED_NAME</code> and <code>TRIGGER_STATE</code> by equality and
<code>NEXT_FIRE_TIME</code> by range: the reshaped acquisition index's leading columns.</li>
<li>Measured plan by plan on all four engines that had it, no optimizer picks it for either statement
(<a href="https://github.com/quartznet/quartznet/issues/3608">#3608</a>,
<a href="https://github.com/quartznet/quartznet/issues/3656">#3656</a>). MySQL only appeared to, because
<code>MySQLDelegate</code> named it in a <code>FORCE INDEX</code> hint; the hint now names the acquisition index.</li>
<li><strong>The drop comes after the reshape in the same file on purpose</strong>, so a schema that never took the
reshape takes it first and is never left with neither index.</li>
</ul>
</li>
</ul>
<p>Node affinity needs no data migration: 3.x and 4.x store pins identically.</p>
<h3 id="sqlite-trigger-names">SQLite trigger names</h3>
<p><code>database/tables/tables_sqlite.sql</code> now names its four referential-integrity triggers
<code>QRTZ_DELETE_SIMPLE_TRIGGER</code>, <code>QRTZ_DELETE_SIMPROP_TRIGGER</code>, <code>QRTZ_DELETE_CRON_TRIGGER</code> and
<code>QRTZ_DELETE_BLOB_TRIGGER</code>. They were <code>DELETE_SIMPLE_TRIGGER</code> and so on, with no table prefix, so two
Quartz schemas could not share one SQLite database whatever their table prefixes: the second
<code>CREATE TRIGGER</code> collided with the first.</p>
<p><strong>No action is required on an existing database.</strong> Nothing in Quartz names these triggers; SQLite runs
them itself when a row leaves <code>QRTZ_TRIGGERS</code>, so an older schema keeps working under the old names.
Rename them only to put a second Quartz schema in the same file:</p>
<pre data-lang="sql"><code>DROP TRIGGER DELETE_SIMPLE_TRIGGER;
DROP TRIGGER DELETE_SIMPROP_TRIGGER;
DROP TRIGGER DELETE_CRON_TRIGGER;
DROP TRIGGER DELETE_BLOB_TRIGGER;</code></pre>
<p>then re-create them from the current <code>tables_sqlite.sql</code>, replacing <code>QRTZ_</code> with your table prefix.
There is no migration script for this; it changes nothing Quartz stores or reads.</p>
<blockquote>
<p><strong>TIP</strong> 
The <code>4.0</code> scripts live on <code>main</code> only. The <code>3.x</code> branch links to them rather than carrying a copy,
because this upgrade is decided by 4.x's schema and a copy would go stale. The links above are the
right ones.</p>
</blockquote>
<hr/>
<h2 id="version-4-2">Version 4.2</h2>
<p>Two scripts; only the first is mandatory.</p>
<ul>
<li><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.2"><code>migrations/4.2/add_continuations_&lt;db&gt;.sql</code></a> — <strong>mandatory</strong> for 4.2 and later, all databases</li>
<li><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.2"><code>migrations/4.2/add_execution_history_&lt;db&gt;.sql</code></a> — <strong>optional</strong>, needed only by a store configured with <code>UseExecutionHistory()</code></li>
</ul>
<h3 id="the-continuation-columns">The continuation columns</h3>
<p><strong>Mandatory</strong> for 4.2 and later. The first schema change since 4.0.</p>
<p>Three nullable columns on <code>QRTZ_TRIGGERS</code> carry a <em>conditional continuation</em>: a trigger that waits, in
the store, for another trigger's firing to end
(<a href="https://github.com/quartznet/quartznet/issues/3805">#3805</a>).</p>
<table>
<thead>
<tr>
<th>Column</th>
<th>What it holds</th>
</tr>
</thead>
<tbody><tr>
<td><code>CONTINUES_TRIGGER_NAME</code></td>
<td>The name of the trigger whose firing this one waits for</td>
</tr>
<tr>
<td><code>CONTINUES_TRIGGER_GROUP</code></td>
<td>That trigger's group</td>
</tr>
<tr>
<td><code>CONTINUATION_CONDITION</code></td>
<td>The outcomes that release the wait, as flags (below)</td>
</tr>
</tbody></table>
<p><code>CONTINUATION_CONDITION</code> flags: <code>1</code> on success, <code>2</code> on failure, <code>4</code> on cancellation, <code>8</code> on veto,
<code>15</code> however it ends. A row that names a parent but has no condition reads as <code>15</code>.</p>
<ul>
<li>The waiting trigger is in a new <code>TRIGGER_STATE</code>, <code>AWAITING</code>, and is never acquired while there.</li>
<li>The parent's completion resolves it inside the parent's own lock and transaction. An outcome the
condition names releases the trigger into the ordinary schedule, with its next fire time the later
of "now" and its own <code>START_TIME</code>. Any other outcome deletes it.</li>
<li>The node that ran the parent resolves it, so a continuation survives the failure of the node that
scheduled it.</li>
<li>All three columns are nullable with no default, so existing rows are valid at once and nothing
needs backfilling.</li>
<li>No index is added. The lookup is
<code>SCHED_NAME = ? AND TRIGGER_STATE = 'AWAITING' AND CONTINUES_TRIGGER_NAME = ? AND CONTINUES_TRIGGER_GROUP = ?</code>;
its two leading equality columns are what <code>IDX_QRTZ_T_NFT_ST</code> already leads with, and <code>AWAITING</code> is
a small partition even in a schedule that uses continuations heavily. Measure before adding one.</li>
</ul>
<h3 id="rolling-4-1-→-4-2">Rolling 4.1 → 4.2</h3>
<p><strong>Run the migration while 4.1 nodes are still up.</strong> A 4.1 node's trigger <code>INSERT</code> names its own
columns, its acquisition and misfire sweeps select <code>WAITING</code>, and its cluster recovery touches
<code>ACQUIRED</code> and <code>BLOCKED</code>, so nothing it does on its own picks up an <code>AWAITING</code> row. But it reads an
unknown state string as waiting:</p>
<ul>
<li>it <em>reports</em> an <code>AWAITING</code> row as <code>Normal</code>;</li>
<li>its single-trigger <code>PauseTrigger</code> writes <code>PAUSED</code> over one, which a resume then releases without its
parent;</li>
<li>its reschedule rewrites one as an ordinary trigger.</li>
</ul>
<p>A 4.1 node cannot <strong>resolve</strong> a continuation at all: a parent completing there leaves the triggers
waiting on that firing where they are. Since 4.3, a node's misfire pass settles a continuation whose
parent trigger no longer exists — a spent one-off that completed on a 4.1 node — as a deleted parent is
settled: <code>OnAnyOutcome</code> is released, any other condition is parked in <code>ERROR</code>. A repeating parent's
continuations still wait for its next completion on a 4.2+ node. So while any 4.1 node runs, do not
pause, resume or reschedule a continuation from it, and:</p>
<ol>
<li>Run <code>add_continuations_&lt;db&gt;.sql</code>.</li>
<li>Roll every node to 4.2.</li>
<li><em>Then</em> start scheduling continuations.</li>
</ol>
<p>A 4.2 node refuses to start against a database without this migration, because it names all three
columns in the statement that stores every trigger. The startup check says which column and which
script.</p>
<p><code>ProvisionSchema()</code> does not help here: it creates missing tables and never adds a column to an
existing table. Run the script.</p>
<h3 id="the-execution-history-tables">The execution history tables</h3>
<p><strong>Optional.</strong> <code>add_execution_history_&lt;db&gt;.sql</code> creates two tables that only
<code>UsePersistentStore(store =&gt; store.UseExecutionHistory())</code> reads or writes
(<a href="https://github.com/quartznet/quartznet/issues/3771">#3771</a>):</p>
<table>
<thead>
<tr>
<th>Table</th>
<th>One row per</th>
</tr>
</thead>
<tbody><tr>
<td><code>QRTZ_EXECUTION_HISTORY</code></td>
<td>Finished execution</td>
</tr>
<tr>
<td><code>QRTZ_MISFIRE_HISTORY</code></td>
<td>Missed firing</td>
</tr>
</tbody></table>
<ul>
<li><strong><code>QRTZ_EXECUTION_HISTORY</code></strong> holds the node that ran it, the job and trigger, when it fired, how
long it took in ticks, whether it threw, what it said, which attempt at the occurrence it was
(<code>RETRY_ATTEMPT</code>) and whether the trigger answered it with another (<code>RETRY_SCHEDULED</code>).</li>
<li><strong><code>QRTZ_MISFIRE_HISTORY</code></strong> holds the trigger, the node that noticed, when it noticed, and the firing
that was missed. Nothing ran, so there is no duration or outcome; that is why it is a separate table.</li>
<li>Both are keyed by <code>(SCHED_NAME, ENTRY_ID)</code>. The store writes <code>ENTRY_ID</code> exactly as it writes
<code>QRTZ_FIRED_TRIGGERS.ENTRY_ID</code>, because no two dialects spell an identity column the same way, and
nothing reads the number.</li>
<li>Neither table has a foreign key, since a history row outlives the trigger and job it names. No other
statement in the schema mentions them.</li>
<li>Each has two indexes: <code>(SCHED_NAME, &lt;time&gt;)</code> for the age query and the retention sweep, and
<code>(SCHED_NAME, INSTANCE_NAME)</code> for the dashboard's node filter.</li>
<li>A search by job or trigger name is a scan, deliberately: it lowercases the key to match the
in-memory history, which no index can serve, and the feed it searches is bounded by the retention
window. <code>RETRY_ATTEMPT</code> and <code>RETRY_SCHEDULED</code> are not indexed either: the "failed after retries"
filter (<code>SUCCEEDED = 0 AND RETRY_SCHEDULED = 0</code>) runs over the same bounded feed.</li>
</ul>
<p>When you need it:</p>
<ul>
<li>A scheduler that keeps no history never probes for these tables, so a database created by 4.0 or
4.1 keeps working untouched.</li>
<li>A store configured for history refuses to start without them, naming this script.</li>
<li>A fresh install from <code>database/tables/</code> creates them either way, and so does <code>ProvisionSchema()</code>.
This is the one 4.2 script provisioning can replace, because what is missing is whole tables, not
columns of an existing one.</li>
</ul>
<p>It is safe in a mixed cluster in both directions. A 4.0 or 4.1 node cannot see these tables, and a 4.2
node that does not ask for history neither writes nor reads them. The nodes that do ask share one
history, and every row carries the instance id that produced it.</p>
<p>The store trims both tables itself, to <code>ExecutionHistoryOptions.Retention</code> (24 hours by default) and
<code>MaxEntriesPerScheduler</code> (2,000); see
<a href="#/quartz-4.x/tutorial/job-stores#execution-history-in-the-database">the persistent store's execution history</a>.</p>
<h3 id="sql-server-memory-optimized-and-pre-2016-schemas">SQL Server memory-optimized and pre-2016 schemas</h3>
<p><strong>Required</strong> for a schema created from <code>tables_sqlServerMOT.sql</code> or <code>tables_sqlServer_Below2016.sql</code>
under 4.2.0, when the store keeps execution history. Fixed in 4.2.1 and 4.3.</p>
<ul>
<li>Under 4.2.0, those two scripts created <code>QRTZ_EXECUTION_HISTORY</code> without <code>RETRY_ATTEMPT</code> and
<code>RETRY_SCHEDULED</code>.</li>
<li>With <code>UseExecutionHistory()</code> on, every history write fails with <code>Invalid column name 'RETRY_ATTEMPT'</code>.</li>
<li>A schema from <code>tables_sqlServer.sql</code>, <code>add_execution_history_sqlServer.sql</code> or <code>ProvisionSchema()</code>
already has both columns.</li>
</ul>
<p>Add the two columns. Each statement is guarded, so re-running it is safe:</p>
<pre data-lang="sql"><code>IF COL_LENGTH('dbo.QRTZ_EXECUTION_HISTORY', 'RETRY_ATTEMPT') IS NULL
    ALTER TABLE [dbo].[QRTZ_EXECUTION_HISTORY] ADD [RETRY_ATTEMPT] int NOT NULL DEFAULT 0;
IF COL_LENGTH('dbo.QRTZ_EXECUTION_HISTORY', 'RETRY_SCHEDULED') IS NULL
    ALTER TABLE [dbo].[QRTZ_EXECUTION_HISTORY] ADD [RETRY_SCHEDULED] bit NOT NULL DEFAULT 0;</code></pre>
<h2 id="version-4-3">Version 4.3</h2>
<p>Five scripts; the first three are mandatory
(<a href="https://github.com/quartznet/quartznet/issues/3874">#3874</a>,
<a href="https://github.com/quartznet/quartznet/issues/3875">#3875</a>,
<a href="https://github.com/quartznet/quartznet/issues/3879">#3879</a>).</p>
<table>
<thead>
<tr>
<th>Script</th>
<th>Status</th>
<th>Adds</th>
</tr>
</thead>
<tbody><tr>
<td><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.3"><code>migrations/4.3/add_fire_progress_&lt;db&gt;.sql</code></a></td>
<td><strong>Mandatory</strong> for 4.3 and later</td>
<td><code>PROGRESS</code>, <code>PROGRESS_MESSAGE</code> on <code>QRTZ_FIRED_TRIGGERS</code></td>
</tr>
<tr>
<td><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.3"><code>migrations/4.3/add_overlap_policy_&lt;db&gt;.sql</code></a></td>
<td><strong>Mandatory</strong> for 4.3 and later</td>
<td><code>OVERLAP_POLICY</code> on <code>QRTZ_TRIGGERS</code></td>
</tr>
<tr>
<td><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.3"><code>migrations/4.3/add_pause_reason_&lt;db&gt;.sql</code></a></td>
<td><strong>Mandatory</strong> for 4.3 and later</td>
<td><code>PAUSE_REASON</code>, <code>PAUSED_BY</code>, <code>PAUSED_AT</code> on <code>QRTZ_TRIGGERS</code>, <code>QRTZ_PAUSED_TRIGGER_GRPS</code> and <code>QRTZ_PAUSED_JOB_GRPS</code></td>
</tr>
<tr>
<td><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.3"><code>migrations/4.3/add_execution_log_&lt;db&gt;.sql</code></a></td>
<td>Optional: only with <code>UseExecutionHistory()</code></td>
<td><code>EXECUTION_LOG</code> on <code>QRTZ_EXECUTION_HISTORY</code></td>
</tr>
<tr>
<td><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.3"><code>migrations/4.3/add_misfire_reason_&lt;db&gt;.sql</code></a></td>
<td>Optional: only with <code>UseExecutionHistory()</code></td>
<td><code>REASON</code> on <code>QRTZ_MISFIRE_HISTORY</code></td>
</tr>
</tbody></table>
<h3 id="the-progress-columns">The progress columns</h3>
<table>
<thead>
<tr>
<th>Column</th>
<th>What it holds</th>
</tr>
</thead>
<tbody><tr>
<td><code>PROGRESS</code></td>
<td>The percentage, 0 to 100, a running job last passed to <code>ReportProgress</code></td>
</tr>
<tr>
<td><code>PROGRESS_MESSAGE</code></td>
<td>The message it passed with it, truncated to 250 characters</td>
</tr>
</tbody></table>
<ul>
<li>Written at most once a second per firing, and only when the value changes, by <code>ENTRY_ID</code>. The row is
the writing node's own, so no lock is taken.</li>
<li>Oracle declares <code>PROGRESS_MESSAGE</code> as <code>VARCHAR2(1000)</code>: <code>VARCHAR2</code> counts bytes, and 250 characters of
UTF-8 can take 1,000.</li>
<li>Firebird declares it <code>VARCHAR(250)</code>, which is 250 bytes in a database without a character set. The
store cuts the message to 250 bytes there; see
<a href="#/quartz-4.x/db/#text-columns-that-count-bytes-oracle-and-firebird">text columns that count bytes</a>.</li>
<li>Read by the fire-instance listing, which is what the dashboard's Currently Executing page shows
cluster-wide.</li>
<li>No index: the write is by primary key.</li>
<li>A 4.3 node refuses to start without them; the startup check names the column and the script.</li>
</ul>
<h3 id="the-execution-log-column">The execution log column</h3>
<p><code>EXECUTION_LOG</code> holds the log lines an execution wrote, captured by <code>UseExecutionLogCapture()</code>. A large
object on every dialect: <code>nvarchar(max)</code>, <code>TEXT</code>, <code>LONGTEXT</code>, <code>CLOB</code>, <code>BLOB SUB_TYPE TEXT</code>.</p>
<ul>
<li>The history listing never selects it; only the read of one entry does.</li>
<li>A store configured with <code>UseExecutionHistory()</code> refuses to start without it. No other store probes for
it.</li>
<li>Run it only on a database that has <code>QRTZ_EXECUTION_HISTORY</code>: it alters that table, and fails where the
table is missing. A database without the table runs <code>4.2/add_execution_history_&lt;db&gt;.sql</code> first.</li>
</ul>
<h3 id="the-overlap-policy-column">The overlap policy column</h3>
<p><code>OVERLAP_POLICY</code> is the integer of the trigger's <code>OverlapPolicy</code>.</p>
<table>
<thead>
<tr>
<th>Value</th>
<th>Policy</th>
</tr>
</thead>
<tbody><tr>
<td><code>NULL</code>, <code>0</code></td>
<td><code>Default</code></td>
</tr>
<tr>
<td><code>1</code></td>
<td><code>Skip</code></td>
</tr>
<tr>
<td><code>2</code></td>
<td><code>BufferOne</code></td>
</tr>
<tr>
<td><code>3</code></td>
<td><code>CancelPrevious</code></td>
</tr>
<tr>
<td><code>4</code></td>
<td><code>AllowAll</code></td>
</tr>
<tr>
<td><code>19</code></td>
<td><code>CancelPrevious</code>, set while a firing that started under another policy may still run; the store clears the <code>16</code> once none does</td>
</tr>
</tbody></table>
<ul>
<li>Read and written with the rest of the trigger's row. No index.</li>
<li>A 4.3 node refuses to start without it; the startup check names the column and the script.</li>
<li>What each policy does: <a href="#/quartz-4.x/how-tos/overlap-policy">Overlap Policy</a>.</li>
</ul>
<h3 id="the-misfire-reason-column">The misfire reason column</h3>
<p><code>REASON</code> says why a row of <code>QRTZ_MISFIRE_HISTORY</code> is there.</p>
<table>
<thead>
<tr>
<th>Value</th>
<th>Reason</th>
</tr>
</thead>
<tbody><tr>
<td><code>NULL</code>, <code>0</code></td>
<td><code>Missed</code>: a misfire; the trigger's misfire instruction was applied</td>
</tr>
<tr>
<td><code>1</code></td>
<td><code>Overlap</code>: <code>OverlapPolicy.Skip</code> dropped the firing because the previous one was still running</td>
</tr>
</tbody></table>
<ul>
<li>A store configured with <code>UseExecutionHistory()</code> refuses to start without it. No other store probes for
it.</li>
<li>Run it only on a database that has <code>QRTZ_MISFIRE_HISTORY</code>, as for the execution log column.</li>
</ul>
<h3 id="the-pause-columns">The pause columns</h3>
<p>The same three columns on <code>QRTZ_TRIGGERS</code> and on both paused-group tables.</p>
<table>
<thead>
<tr>
<th>Column</th>
<th>What it holds</th>
</tr>
</thead>
<tbody><tr>
<td><code>PAUSE_REASON</code></td>
<td>Why it was paused, cut to 250 characters</td>
</tr>
<tr>
<td><code>PAUSED_BY</code></td>
<td>Who asked, cut to 200 characters; <code>quartz:retries-exhausted</code> when the scheduler paused a trigger whose retries ran out</td>
</tr>
<tr>
<td><code>PAUSED_AT</code></td>
<td>When, in ticks</td>
</tr>
</tbody></table>
<ul>
<li>A 4.3 node writes all three for a pause that gives a reason or a requester. A pause that gives neither
runs 4.2's statements and leaves them <code>NULL</code>.</li>
<li>A 4.3 node clears a trigger's on its own resume. A group's row is deleted on resume.</li>
<li>Read only while the trigger is <code>PAUSED</code> or <code>PAUSED_BLOCKED</code>, or while the group's row exists.</li>
<li>Oracle declares <code>PAUSE_REASON</code> as <code>VARCHAR2(1000)</code> and <code>PAUSED_BY</code> as <code>VARCHAR2(800)</code>, for the reason
<code>PROGRESS_MESSAGE</code> is wider. Firebird declares them <code>VARCHAR(1000)</code> and <code>VARCHAR(800)</code>: in a database
created without a default character set, its <code>VARCHAR</code> counts bytes too.</li>
<li>No index. A 4.3 node refuses to start without them; the startup check names the column and the script.</li>
<li>What a pause records, and how to read it: <a href="#/quartz-4.x/how-tos/pausing-with-a-reason">Pausing with a Reason</a>.</li>
</ul>
<h3 id="rolling-4-2-→-4-3">Rolling 4.2 → 4.3</h3>
<p>Run the scripts while 4.2 nodes are still up. Every column is nullable with no default, and a 4.2 node
never names them: its firings read as having reported no progress, its history rows carry no log, and
its misfire rows read as misfires.</p>
<p><strong>Roll every node before giving a trigger an overlap policy.</strong> A 4.2 node ignores <code>OVERLAP_POLICY</code> and
fires the trigger as <code>Default</code> does, overlapping.</p>
<p><strong>Roll every node before relying on a pause reason.</strong> A 4.2 node's pause leaves the columns <code>NULL</code>, which
reads as no reason. Its resume leaves a trigger's columns behind. A 4.3 node reads them only while the
trigger is paused, so a later pause of it without a reason, on either version, reports the old reason.</p>
<p>A fresh install from <code>database/tables/</code>, and <code>ProvisionSchema()</code>, create all fourteen columns.</p>
<h2 id="version-4-4">Version 4.4</h2>
<p>One script, optional: only a store configured with <code>UseExecutionHistory()</code> needs it
(<a href="https://github.com/quartznet/quartznet/issues/3958">#3958</a>).</p>
<table>
<thead>
<tr>
<th>Script</th>
<th>Status</th>
<th>Adds</th>
</tr>
</thead>
<tbody><tr>
<td><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.4"><code>migrations/4.4/add_execution_outcome_&lt;db&gt;.sql</code></a></td>
<td>Optional: only with <code>UseExecutionHistory()</code></td>
<td><code>RESULT</code>, <code>SUMMARY</code>, <code>METRICS</code>, <code>MANUAL</code>, <code>FIRE_INSTANCE_ID</code>, <code>JOB_INPUT</code>, <code>JOB_INPUT_TOO_LARGE</code> on <code>QRTZ_EXECUTION_HISTORY</code>; <code>IDX_QRTZ_EH_JOB_TIME</code>; the <code>QRTZ_JOB_STATUS</code> table</td>
</tr>
</tbody></table>
<ul>
<li>A store configured with <code>UseExecutionHistory()</code> refuses to start without them; the startup check names
the table or column and the script. No other store probes for them.</li>
<li>Run it only on a database that has <code>QRTZ_EXECUTION_HISTORY</code>: its first statement alters that table. A
history 4.2 created needs <code>4.3/add_execution_log_&lt;db&gt;.sql</code> and <code>add_misfire_reason_&lt;db&gt;.sql</code> first.</li>
</ul>
<h3 id="the-outcome-columns">The outcome columns</h3>
<p>What a run reported through <code>context.Result</code>, on <code>QRTZ_EXECUTION_HISTORY</code>.</p>
<table>
<thead>
<tr>
<th>Column</th>
<th>What it holds</th>
<th>Declared as</th>
</tr>
</thead>
<tbody><tr>
<td><code>RESULT</code></td>
<td>The integer of the run's <code>JobRunResult</code></td>
<td><code>REASON</code> on <code>QRTZ_MISFIRE_HISTORY</code></td>
</tr>
<tr>
<td><code>SUMMARY</code></td>
<td>One line, cut to 1,000 characters</td>
<td><code>ERROR_MESSAGE</code></td>
</tr>
<tr>
<td><code>METRICS</code></td>
<td>The reported values, as JSON</td>
<td><code>EXECUTION_LOG</code></td>
</tr>
<tr>
<td><code>MANUAL</code></td>
<td>Whether <code>TriggerJob</code> fired it</td>
<td><code>SUCCEEDED</code>, nullable</td>
</tr>
<tr>
<td><code>FIRE_INSTANCE_ID</code></td>
<td>The firing's id, linking the row to its span and log scope</td>
<td><code>QRTZ_FIRED_TRIGGERS.ENTRY_ID</code></td>
</tr>
</tbody></table>
<ul>
<li>All five are nullable with no default. A row a 4.3 node wrote leaves them <code>NULL</code>, and its outcome is
read from <code>SUCCEEDED</code>.</li>
<li><code>FIRE_INSTANCE_ID</code> is neither unique nor indexed. A fire instance id is not durable across a restart,
and the history write is never retried.</li>
</ul>
<h3 id="the-input-columns">The input columns</h3>
<p>What the run was given, on <code>QRTZ_EXECUTION_HISTORY</code>, written only with <code>ExecutionHistoryOptions.RecordInput</code>
(<a href="https://github.com/quartznet/quartznet/issues/4012">#4012</a>).</p>
<table>
<thead>
<tr>
<th>Column</th>
<th>What it holds</th>
<th>Declared as</th>
</tr>
</thead>
<tbody><tr>
<td><code>JOB_INPUT</code></td>
<td>The run's input, the string stored under <code>QRTZ_JOB_INPUT</code></td>
<td><code>EXECUTION_LOG</code></td>
</tr>
<tr>
<td><code>JOB_INPUT_TOO_LARGE</code></td>
<td>Whether the input was over <code>MaxInputBytes</code>, and so not kept</td>
<td><code>SUCCEEDED</code>, nullable</td>
</tr>
</tbody></table>
<ul>
<li>Both are nullable with no default. <code>JOB_INPUT</code> is <code>NULL</code> when nothing was recorded.</li>
<li>The listing never reads <code>JOB_INPUT</code>; the single-row read does.</li>
</ul>
<h3 id="the-job-index">The job index</h3>
<p><code>IDX_QRTZ_EH_JOB_TIME</code> is <code>(SCHED_NAME, JOB_GROUP, JOB_NAME, FIRED_TIME)</code>: one job's history by time. The
table is bounded by <code>ExecutionHistoryOptions</code>, so the index builds in moments.</p>
<h3 id="the-job-status-table">The job status table</h3>
<p><code>QRTZ_JOB_STATUS</code> holds one row per job, keyed by <code>(SCHED_NAME, JOB_GROUP, JOB_NAME)</code>. The store writes it
with each history row, so it outlives the history's retention.</p>
<table>
<thead>
<tr>
<th>Column</th>
<th>What it holds</th>
</tr>
</thead>
<tbody><tr>
<td><code>FIRST_FIRED_TIME</code>, <code>LAST_FIRED_TIME</code></td>
<td>When the job first fired, and when its last run fired</td>
</tr>
<tr>
<td><code>LAST_RESULT</code>, <code>LAST_SUMMARY</code></td>
<td>The last run's <code>RESULT</code> and <code>SUMMARY</code></td>
</tr>
<tr>
<td><code>LAST_RUN_TIME</code></td>
<td>How long the last run took, in ticks</td>
</tr>
<tr>
<td><code>LAST_INSTANCE_NAME</code>, <code>LAST_ENTRY_ID</code></td>
<td>The node that ran it, and its history row</td>
</tr>
<tr>
<td><code>LAST_SUCCESS_TIME</code>, <code>LAST_FAILURE_TIME</code></td>
<td>When a run last succeeded, and last failed</td>
</tr>
<tr>
<td><code>LAST_FAILURE_MESSAGE</code></td>
<td>What the last failure said</td>
</tr>
<tr>
<td><code>CONSECUTIVE_FAILURES</code>, <code>RUN_COUNT</code>, <code>FAILURE_COUNT</code></td>
<td>Counters, <code>NOT NULL DEFAULT 0</code></td>
</tr>
</tbody></table>
<ul>
<li><code>NOT NULL</code>: the key, <code>FIRST_FIRED_TIME</code>, <code>LAST_FIRED_TIME</code>, <code>LAST_RESULT</code>, <code>LAST_RUN_TIME</code>,
<code>LAST_INSTANCE_NAME</code> and the counters.</li>
<li>No foreign key: a 4.3 node deleting a job must not trip on a row it has never heard of.</li>
</ul>
<h3 id="byte-widths">Byte widths</h3>
<p><code>SUMMARY</code>, <code>LAST_SUMMARY</code> and <code>LAST_FAILURE_MESSAGE</code> are declared as <code>ERROR_MESSAGE</code> is: <code>VARCHAR2(4000)</code> on
Oracle and <code>VARCHAR(1000)</code> on Firebird. See
<a href="#/quartz-4.x/db/#text-columns-that-count-bytes-oracle-and-firebird">text columns that count bytes</a>.</p>
<h3 id="rolling-4-3-→-4-4">Rolling 4.3 → 4.4</h3>
<p>Run the script while 4.3 nodes are still up. Every column is nullable with no default, and a 4.3 node
never names them: its history rows carry no outcome. A 4.3 node never touches <code>QRTZ_JOB_STATUS</code>, so the
rollup counts only the runs 4.4 nodes record until every node is 4.4.</p>
<p>A fresh install from <code>database/tables/</code>, and <code>ProvisionSchema()</code>, create all of it.</p>
<h3 id="sql-server-one-foreign-key-fewer">SQL Server: one foreign key fewer</h3>
<p><code>ProvisionSchema()</code> no longer creates <code>FK_QRTZ_BLOB_TRIGGERS_QRTZ_TRIGGERS</code>, which <code>tables_sqlServer.sql</code>
never created (<a href="https://github.com/quartznet/quartznet/issues/3949">#3949</a>). There is no script: a database
that has the key keeps it, and nothing depends on it.</p>
<h2 id="version-4-6">Version 4.6</h2>
<p>Four scripts: three mandatory (<a href="https://github.com/quartznet/quartznet/issues/4067">#4067</a>,
<a href="https://github.com/quartznet/quartznet/issues/4071">#4071</a>,
<a href="https://github.com/quartznet/quartznet/issues/4070">#4070</a>), one optional and performance only
(<a href="https://github.com/quartznet/quartznet/issues/4072">#4072</a>). 4.5 changed no schema.</p>
<table>
<thead>
<tr>
<th>Script</th>
<th>Status</th>
<th>Adds</th>
</tr>
</thead>
<tbody><tr>
<td><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.6"><code>migrations/4.6/add_scheduler_version_&lt;db&gt;.sql</code></a></td>
<td><strong>Mandatory</strong> for 4.6 and later</td>
<td><code>QUARTZ_VERSION</code> on <code>QRTZ_SCHEDULER_STATE</code></td>
</tr>
<tr>
<td><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.6"><code>migrations/4.6/add_fired_trigger_interrupt_&lt;db&gt;.sql</code></a></td>
<td><strong>Mandatory</strong> for 4.6 and later</td>
<td><code>INTERRUPT_REQUESTED_TIME</code> on <code>QRTZ_FIRED_TRIGGERS</code></td>
</tr>
<tr>
<td><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.6"><code>migrations/4.6/add_trigger_misfire_threshold_&lt;db&gt;.sql</code></a></td>
<td><strong>Mandatory</strong> for 4.6 and later</td>
<td><code>MISFIRE_THRESHOLD</code> on <code>QRTZ_TRIGGERS</code></td>
</tr>
<tr>
<td><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.6"><code>migrations/4.6/add_execution_history_lookup_indexes_&lt;db&gt;.sql</code></a></td>
<td>Optional: performance only</td>
<td><code>IDX_QRTZ_EH_FIRE_INST</code> and <code>IDX_QRTZ_EH_TRIG_TIME</code> on <code>QRTZ_EXECUTION_HISTORY</code></td>
</tr>
</tbody></table>
<h3 id="the-version-column">The version column</h3>
<p><code>QUARTZ_VERSION</code> is the Quartz version the node runs, as <code>major.minor.patch</code> (<code>4.6.0</code>), written with
<code>LAST_CHECKIN_TIME</code> at every check-in.</p>
<table>
<thead>
<tr>
<th>Value</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>NULL</code></td>
<td>A node older than 4.6, which never writes the column</td>
</tr>
<tr>
<td><code>4.6.0</code> or later</td>
<td>A node whose misfire and edit writes are held to the row they read</td>
</tr>
</tbody></table>
<ul>
<li>Nullable, no default, <code>VARCHAR(20)</code> on every dialect (<code>nvarchar(20)</code> on SQL Server, <code>VARCHAR2(20)</code> on
Oracle). A prerelease tag is not stored.</li>
<li>A 4.6 node fires a round of triggers whose jobs allow concurrent execution <strong>without</strong> the cluster's
<code>TRIGGER_ACCESS</code> lock, but only while every live row of this table carries 4.6 or later. See
<a href="#/quartz-4.x/operations#lock-free-firing-rounds">Lock-free firing rounds</a>.</li>
<li>No index. The column is read with the row the check-in already reads.</li>
<li>A 4.6 node refuses to start without it; the startup check names the column and the script.</li>
</ul>
<h3 id="the-interrupt-column">The interrupt column</h3>
<p><code>INTERRUPT_REQUESTED_TIME</code> is when another node asked for the firing to be interrupted, in ticks like
<code>FIRED_TIME</code>. <code>NULL</code> is a firing nobody asked to interrupt.</p>
<ul>
<li>Nullable, no default; <code>BIGINT</code> (<code>NUMBER(19)</code> on Oracle).</li>
<li>Written by <code>IScheduler.Interrupt</code>, <code>InterruptFireInstance</code> and a <code>CancelPrevious</code> fire on a clustered
store, for an executing firing another node runs. Read by the node running it after each check-in, which
cancels the job's token. See <a href="#/quartz-4.x/tutorial/advanced-enterprise-features#interrupting-a-firing-on-another-node">Interrupting a firing on another node</a>.</li>
<li>The row is deleted when the firing completes, request and all.</li>
<li>No index. The read filters <code>SCHED_NAME</code> and <code>INSTANCE_NAME</code>, which <code>IDX_QRTZ_FT_INST_JOB_REQ_RCVRY</code> leads
with, and one node's rows are the firings it holds.</li>
<li>A 4.6 node refuses to start without it; the startup check names the column and the script.</li>
</ul>
<h3 id="the-misfire-threshold-column">The misfire threshold column</h3>
<p><code>MISFIRE_THRESHOLD</code> is the trigger's own <a href="#/quartz-4.x/tutorial/more-about-triggers#a-trigger-s-own-misfire-threshold">misfire threshold</a>
in milliseconds.</p>
<table>
<thead>
<tr>
<th>Value</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>NULL</code></td>
<td>The store's <code>MisfireThreshold</code>; every row a node older than 4.6 writes</td>
</tr>
<tr>
<td>a positive number</td>
<td>How late the trigger may fire before it misfires</td>
</tr>
</tbody></table>
<ul>
<li>Nullable, no default, a 64-bit integer (<code>bigint</code>, <code>BIGINT</code>, <code>NUMBER(19)</code>).</li>
<li>No index. The misfire scan and acquisition still range over <code>IDX_QRTZ_T_NFT_ST</code> on <code>NEXT_FIRE_TIME</code>, and
read the column as a residual beside it.</li>
<li>A 4.5 node ignores it, so a cluster honours a trigger's threshold only once every node is 4.6. A 4.5 node
that updates the row leaves the column as it was.</li>
<li>A 4.6 node refuses to start without it; the startup check names the column and the script.</li>
</ul>
<h3 id="rolling-4-5-→-4-6">Rolling 4.5 → 4.6</h3>
<p>Run all three mandatory scripts while 4.5 nodes are still up. All three columns are nullable with no
default, and a 4.5 node never names them: its state row reads <code>NULL</code>.</p>
<table>
<thead>
<tr>
<th>While</th>
<th>A 4.6 node</th>
</tr>
</thead>
<tbody><tr>
<td>Any live row is <code>NULL</code>, below 4.6 or unreadable</td>
<td>Takes <code>TRIGGER_ACCESS</code> for every firing round, and logs event 3517 once</td>
</tr>
<tr>
<td>Every live row is 4.6 or later</td>
<td>Fires rounds of concurrent-allowed work without the lock, and logs event 3518 once</td>
</tr>
</tbody></table>
<p>A row past its check-in failure threshold is a node about to be recovered and does not count. Nothing
needs configuring for the rollout: roll every node, and each 4.6 node switches on its next check-in after
the last 4.5 row ages out. A node downgraded under the same instance id does not keep a 4.6 stamp: its
first check-in recovers and deletes its own earlier row before it inserts a fresh one.</p>
<p>A 4.5 node never reads <code>INTERRUPT_REQUESTED_TIME</code>. A request for its firing is recorded and never answered,
and a 4.6 node says so once per such node (event 3520). A <code>CancelPrevious</code> firing still waits for one, as
before. Interrupting across the cluster needs every node on 4.6.</p>
<h3 id="the-history-lookup-indexes">The history lookup indexes</h3>
<table>
<thead>
<tr>
<th>Index</th>
<th>Columns</th>
<th>Serves</th>
</tr>
</thead>
<tbody><tr>
<td><code>IDX_QRTZ_EH_FIRE_INST</code></td>
<td><code>SCHED_NAME, FIRE_INSTANCE_ID</code></td>
<td><code>ExecutionHistoryQuery.FireInstanceId</code>: one firing's outcome</td>
</tr>
<tr>
<td><code>IDX_QRTZ_EH_TRIG_TIME</code></td>
<td><code>SCHED_NAME, TRIGGER_GROUP, TRIGGER_NAME, FIRED_TIME</code></td>
<td><code>ExecutionHistoryQuery.Trigger</code>: one trigger's history, newest first</td>
</tr>
</tbody></table>
<ul>
<li>No store probes for them. Without them each lookup scans the scheduler's rows: on PostgreSQL over
1,000,000 rows, 60 ms for a firing and 261 ms for a rarely firing trigger, against under 0.2 ms with them.</li>
<li>On MySQL, 4.9 names <code>IDX_QRTZ_EH_TRIG_TIME</code> in an optimizer hint for a trigger's count and run statistics. For a
trigger with many runs, MySQL 8.0 otherwise reads the primary key: a count of 200,000 runs among 1.2 million took
437 ms, and 82 ms hinted. Without the index, the hint is ignored with a warning.</li>
<li>On a database without <code>QRTZ_EXECUTION_HISTORY</code> the script changes nothing. SQLite cannot check for the
table first, so run it there only on a database that has one.</li>
<li>A history created before 4.4 needs <code>4.4/add_execution_outcome_&lt;db&gt;.sql</code> first: <code>FIRE_INSTANCE_ID</code> is one of
its columns.</li>
<li>Safe under a mixed cluster: an index changes plans, not results.</li>
</ul>
<p>A fresh install from <code>database/tables/</code>, and <code>ProvisionSchema()</code>, create both columns and both indexes.</p>
<h2 id="version-4-7">Version 4.7</h2>
<p>One mandatory script (<a href="https://github.com/quartznet/quartznet/issues/4140">#4140</a>).</p>
<table>
<thead>
<tr>
<th>Script</th>
<th>Status</th>
<th>Adds</th>
</tr>
</thead>
<tbody><tr>
<td><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.7"><code>migrations/4.7/add_trigger_fixed_delay_&lt;db&gt;.sql</code></a></td>
<td><strong>Mandatory</strong> for 4.7 and later</td>
<td><code>FIXED_DELAY</code> on <code>QRTZ_TRIGGERS</code></td>
</tr>
</tbody></table>
<h3 id="the-fixed-delay-column">The fixed-delay column</h3>
<p><code>FIXED_DELAY</code> says a simple trigger is <a href="#/quartz-4.x/tutorial/simpletriggers#measured-from-completion">measured from completion</a>.</p>
<table>
<thead>
<tr>
<th>Value</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>NULL</code></td>
<td>A fixed rate; every row a node older than 4.7 writes</td>
</tr>
<tr>
<td>true</td>
<td>The next run is the previous run's completion plus the interval</td>
</tr>
</tbody></table>
<ul>
<li>Nullable, no default, a boolean (<code>bit</code>, <code>BOOL</code>, <code>BOOLEAN</code>, <code>VARCHAR2(1)</code> on Oracle, <code>SMALLINT</code> on Firebird).</li>
<li>On <code>QRTZ_TRIGGERS</code> rather than <code>QRTZ_SIMPLE_TRIGGERS</code>: a firing round's candidate read, which reads this
table alone, decides from it whether the round takes <code>TRIGGER_ACCESS</code>.</li>
<li>No index. Acquisition reads it beside <code>NEXT_FIRE_TIME</code>, and nothing searches on it.</li>
<li>A 4.7 node refuses to start without it; the startup check names the column and the script.</li>
</ul>
<h3 id="rolling-4-6-→-4-7">Rolling 4.6 → 4.7</h3>
<p>Run the script while 4.6 nodes are still up: the column is nullable with no default, and a 4.6 node never
names it. A 4.6 node runs a trigger measured from completion at a fixed rate, beside a running firing of it,
and leaves the column as it was when it updates the row. Roll every node, then make a trigger measure from
completion.</p>
<h2 id="version-4-9">Version 4.9</h2>
<p>Four scripts: one mandatory (<a href="https://github.com/quartznet/quartznet/issues/4272">#4272</a>), two optional, only
for a store configured with <code>UseExecutionHistory()</code> (<a href="https://github.com/quartznet/quartznet/issues/4243">#4243</a>,
<a href="https://github.com/quartznet/quartznet/issues/4333">#4333</a>), and one optional and recommended with <code>UseExecutionHistory()</code>
(<a href="https://github.com/quartznet/quartznet/pull/4479">#4479</a>). 4.8 changed no schema.</p>
<table>
<thead>
<tr>
<th>Script</th>
<th>Status</th>
<th>Adds</th>
</tr>
</thead>
<tbody><tr>
<td><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.9"><code>migrations/4.9/add_fired_trigger_occurrence_&lt;db&gt;.sql</code></a></td>
<td><strong>Mandatory</strong> for 4.9 and later</td>
<td><code>OCCURRENCE_TIME</code> and <code>RETRY_ATTEMPT</code> on <code>QRTZ_FIRED_TRIGGERS</code></td>
</tr>
<tr>
<td><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.9"><code>migrations/4.9/add_trigger_status_&lt;db&gt;.sql</code></a></td>
<td>Optional: only with <code>UseExecutionHistory()</code></td>
<td>The <code>QRTZ_TRIGGER_STATUS</code> table</td>
</tr>
<tr>
<td><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.9"><code>migrations/4.9/add_execution_due_delay_origin_&lt;db&gt;.sql</code></a></td>
<td>Optional: only with <code>UseExecutionHistory()</code></td>
<td><code>DUE_TIME</code>, <code>START_DELAY</code>, <code>ORIGIN</code> and <code>EXCEPTION_TYPE</code> on <code>QRTZ_EXECUTION_HISTORY</code></td>
</tr>
<tr>
<td><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.9"><code>migrations/4.9/add_misfire_history_trigger_index_&lt;db&gt;.sql</code></a></td>
<td>Optional, recommended with <code>UseExecutionHistory()</code></td>
<td><code>IDX_QRTZ_MH_TRIG_TIME</code> on <code>QRTZ_MISFIRE_HISTORY</code></td>
</tr>
</tbody></table>
<p>On MySQL, a fresh install also declares the binary columns <code>MEDIUMBLOB</code>. An existing database keeps <code>BLOB</code>
unless you <a href="#/database/schema-changes#wider-binary-columns-on-mysql">widen it</a>.</p>
<h3 id="the-occurrence-columns">The occurrence columns</h3>
<p><code>OCCURRENCE_TIME</code> is the occurrence the firing serves, in ticks like <code>SCHED_TIME</code>: a misfire's
original fire time, else the previous fire time the fire set or left alone. <code>RETRY_ATTEMPT</code> is which
attempt at that occurrence the firing is. A firing writes both when it starts; a reservation leaves
both <code>NULL</code>. <code>SCHED_TIME</code> keeps meaning when the attempt was due.</p>
<table>
<thead>
<tr>
<th>Value</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>NULL</code></td>
<td>A row a node older than 4.9 wrote: the recovery serves the time the attempt was due with attempt <code>0</code>, as it always has</td>
</tr>
<tr>
<td>set</td>
<td>The occurrence and the attempt the firing was: a recovery of a retry or a misfire catch-up serves the occurrence and keeps the attempt</td>
</tr>
</tbody></table>
<ul>
<li>Nullable, no default, no index. The columns are read with the rest of the row, which recovery
already reads, and never searched on.</li>
<li>A 4.9 node refuses to start without them; the startup check names the column and the script.</li>
</ul>
<h3 id="the-trigger-status-table">The trigger status table</h3>
<p><code>QRTZ_TRIGGER_STATUS</code> holds one row per trigger, keyed by <code>(SCHED_NAME, TRIGGER_GROUP, TRIGGER_NAME)</code>, with
<a href="#/database/schema-changes#the-job-status-table"><code>QRTZ_JOB_STATUS</code></a>'s columns and widths.</p>
<ul>
<li>The store writes it with each history row, in the same transaction, after the job's row.</li>
<li>It folds every firing of the trigger's own key except one after which the trigger is finalized: a one-off,
the last firing of a series, a manual run, a backfill and a recovery leave no row.</li>
<li>The primary key is its only index.</li>
<li>No foreign key: a 4.8 node deleting a trigger must not trip on a row it has never heard of. The history's
sweep deletes the row of a trigger that is gone once its last run is older than the longest retention.</li>
<li>A store configured with <code>UseExecutionHistory()</code> refuses to start without it; the startup check names the
table and the script. No other store probes for it.</li>
<li>It creates a table and alters nothing, so it runs in any order beside 4.9's other scripts.</li>
</ul>
<h3 id="the-execution-history-s-due-time-start-delay-origin-and-exception-type">The execution history's due time, start delay, origin and exception type</h3>
<p><code>QRTZ_EXECUTION_HISTORY</code> gains four nullable columns, all with no default, so a row a 4.8 node wrote leaves
them <code>NULL</code>:</p>
<ul>
<li><code>DUE_TIME</code> — when the run was due: the occurrence it serves, so a backfill is due when its slot was, and
a retry when its occurrence was.</li>
<li><code>START_DELAY</code> — how late the run's job started, in ticks: from when the attempt was due until the job was
called, the same number <code>quartz.job.execution.start_delay</code> records.</li>
<li><code>ORIGIN</code> — why it ran, the integer of <code>FiringOrigin</code>: 0 schedule, 1 manual, 2 backfill.</li>
<li><code>EXCEPTION_TYPE</code> — the full name of the type of what the job threw, cut to 200 characters.</li>
</ul>
<p>The History page shows a dash for a due time and a delay it does not have, no badge for an origin it does
not have, and the message alone for a failure whose type it does not have.</p>
<ul>
<li>A store configured with <code>UseExecutionHistory()</code> refuses to start without them; the startup check names the
column and the script. No other store probes for them.</li>
<li>It adds four nullable columns and alters nothing, so it runs in any order beside 4.9's other scripts.</li>
</ul>
<h3 id="the-misfire-history-s-trigger-index">The misfire history's trigger index</h3>
<table>
<thead>
<tr>
<th>Index</th>
<th>Columns</th>
<th>Serves</th>
</tr>
</thead>
<tbody><tr>
<td><code>IDX_QRTZ_MH_TRIG_TIME</code></td>
<td><code>SCHED_NAME, TRIGGER_GROUP, TRIGGER_NAME, MISFIRE_TIME</code></td>
<td><code>MisfireHistoryQuery.Trigger</code>: one trigger's misfires, newest first, with or without its backfills</td>
</tr>
</tbody></table>
<p>The twin of 4.6's <a href="#/database/schema-changes#the-history-lookup-indexes"><code>IDX_QRTZ_EH_TRIG_TIME</code></a>. Without it, a page of one trigger's misfires
reads the scheduler's misfires by time until the page is full, and its count reads all of them.</p>
<p>Over 1.1 million misfires, the first page of a trigger with 100,000 of them took 62 to 852 ms without it, and under
1 ms with it, on SQLite, PostgreSQL and SQL Server. MySQL 8.0 uses it for a trigger with few misfires: 388 ms to 1 ms.
For a trigger with many, it estimates the time index or the primary key cheaper, so from 4.9 MySQL's reads carry
optimizer hints. A page is kept off the time index and reads this one backwards: 753 ms to 1 ms for the trigger with
100,000. A count names this one: 296 to 41 ms. Without the index, the count's hint is ignored with a warning.</p>
<ul>
<li>No store probes for it. Run it with <code>UseExecutionHistory()</code> all the same: the History page reads a trigger's misfires
with its backfills, and without the index that read is slower than 4.8's. On MySQL, a page kept off the time index
without this index reads every misfire of the scheduler and sorts them: 0.5 ms in 4.8 became 275 ms for a trigger
misfiring now.</li>
<li>With <code>IncludeBackfills</code>, the trigger's misfires and its slots' are read as two branches of a <code>UNION ALL</code>, each a
range of the index, as its executions are.</li>
<li>On a database without <code>QRTZ_MISFIRE_HISTORY</code> the script changes nothing. SQLite cannot check for the table first,
so run it there only on a database that has one.</li>
<li>On a large table, SQL Server builds the index offline, so writes to the table wait until it is built, unless you add
<code>WITH (ONLINE = ON)</code> on an edition that has it. MySQL builds it in place and lets writes through. The misfire
history is bounded by its retention.</li>
<li>Safe under a mixed cluster: an index changes plans, not results.</li>
</ul>
<h3 id="rolling-4-8-→-4-9">Rolling 4.8 → 4.9</h3>
<p>Run the occurrence script while 4.8 nodes are still up: the columns are nullable with no default, and a 4.8 node never
names them. A firing a 4.8 node runs recovers at the time its attempt was due with attempt <code>0</code>, and leaves
the columns as it found them when it updates the row. Roll every node, then rely on a recovery serving the
occurrence only for firings a 4.9 node recorded.</p>
<p>Run the trigger status script at any time. A 4.8 node never touches the table, so the trigger rollup counts only the firings
4.9 nodes record until every node is 4.9: a trigger's last run can be older than its previous fire time, and a
4.8 node's success does not clear its failing count.</p>
<p>Run the history columns script at any time too. A 4.8 node writes history rows that name their own columns and
leave the four <code>NULL</code>, and never reads them; a 4.9 node's History page reads them as dashes until every node
is 4.9.</p>
<p>Run the index script at any time, and with <code>UseExecutionHistory()</code> do run it. The History page reads an exact
trigger's misfires with its backfills, as two branches whose slots' branch scans without the index. Over 1.1 million
misfires, that first page took 299 ms on SQLite, against 139 ms for 4.8's exact read; 94 against 62 ms on PostgreSQL;
1,511 against 844 ms on MySQL, whose count took 623 against 311 ms.</p>
<p>A fresh install from <code>database/tables/</code>, and <code>ProvisionSchema()</code>, create every column, the table and the index.</p>
<h3 id="wider-binary-columns-on-mysql">Wider binary columns on MySQL</h3>
<p>Optional, and only on MySQL. Widen the columns if a serialized <code>JobDataMap</code> or calendar can exceed 65,535
bytes, the most a <code>BLOB</code> holds. Otherwise MySQL refuses it with <code>Data too long for column 'JOB_DATA'</code>.</p>
<table>
<thead>
<tr>
<th>Column</th>
<th>Before 4.9</th>
<th>Fresh install from 4.9</th>
</tr>
</thead>
<tbody><tr>
<td><code>QRTZ_JOB_DETAILS.JOB_DATA</code>, <code>QRTZ_TRIGGERS.JOB_DATA</code>, <code>QRTZ_BLOB_TRIGGERS.BLOB_DATA</code></td>
<td><code>BLOB NULL</code></td>
<td><code>MEDIUMBLOB NULL</code> (16 MB)</td>
</tr>
<tr>
<td><code>QRTZ_CALENDARS.CALENDAR</code></td>
<td><code>BLOB NOT NULL</code></td>
<td><code>MEDIUMBLOB NOT NULL</code> (16 MB)</td>
</tr>
</tbody></table>
<p>No migration script widens them. Run the statements you need yourself, with your table prefix:</p>
<pre data-lang="sql"><code>ALTER TABLE QRTZ_JOB_DETAILS MODIFY JOB_DATA MEDIUMBLOB NULL;
ALTER TABLE QRTZ_TRIGGERS MODIFY JOB_DATA MEDIUMBLOB NULL;
ALTER TABLE QRTZ_BLOB_TRIGGERS MODIFY BLOB_DATA MEDIUMBLOB NULL;
ALTER TABLE QRTZ_CALENDARS MODIFY CALENDAR MEDIUMBLOB NOT NULL;</code></pre>
<blockquote class="warn">
<p><strong>WARNING</strong> 
Each statement copies its table and blocks writes to it while it runs
(<a href="https://dev.mysql.com/doc/refman/8.4/en/innodb-online-ddl-operations.html#online-ddl-column-operations">online DDL, column operations</a>).
On <code>QRTZ_TRIGGERS</code> that stalls every node's firing. Run them in a maintenance window.</p>
</blockquote>
<ul>
<li>The job store reads and writes both types the same way, on 3.x and 4.x, so for the store itself the statements are safe at any version.</li>
<li>With Quartz.Weasel.MySQL, widen only once every node runs 4.9 or later: an earlier node's startup apply narrows the column back.</li>
<li>The startup schema check, Quartz.Weasel.MySQL and <code>MoveQuartzTablesFromAppAny</code> accept <code>BLOB</code> on these columns.
None of them widens a column. Quartz.Weasel.MySQL also leaves a hand-widened <code>LONGBLOB</code> alone.</li>
<li>Keep a large map small where you can: see <a href="#/quartz-4.x/tutorial/job-data-map#what-does-not-belong-in-job-data">What does not belong in job data</a>.</li>
</ul>
<h2 id="version-4-10">Version 4.10</h2>
<p>Two scripts, both optional: only for a store configured with <code>UseExecutionHistory()</code>
(<a href="https://github.com/quartznet/quartznet/issues/4504">#4504</a>,
<a href="https://github.com/quartznet/quartznet/issues/4520">#4520</a>). Run both, in either order.</p>
<table>
<thead>
<tr>
<th>Script</th>
<th>Status</th>
<th>Adds</th>
</tr>
</thead>
<tbody><tr>
<td><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.10"><code>migrations/4.10/add_execution_requested_by_&lt;db&gt;.sql</code></a></td>
<td>Optional: only with <code>UseExecutionHistory()</code></td>
<td><code>REQUESTED_BY</code> on <code>QRTZ_EXECUTION_HISTORY</code></td>
</tr>
<tr>
<td><a href="https://github.com/quartznet/quartznet/tree/main/database/migrations/4.10"><code>migrations/4.10/add_execution_items_&lt;db&gt;.sql</code></a></td>
<td>Optional: only with <code>UseExecutionHistory()</code></td>
<td><code>ITEMS</code>, <code>ITEM_COUNT</code> and <code>FAILED_ITEM_COUNT</code> on <code>QRTZ_EXECUTION_HISTORY</code></td>
</tr>
</tbody></table>
<h3 id="the-requester-column">The requester column</h3>
<p><code>REQUESTED_BY</code> is who asked for a manual or backfill run: what <code>TriggerJobOptions.RequestedBy</code> or
<code>BackfillOptions.RequestedBy</code> named, or the caller the HTTP API, MCP or the dashboard recorded. A user name, or
an application's own audit entry id, cut to 200 characters.</p>
<ul>
<li>The width and type of <code>PAUSED_BY</code>, which records the same fact for a pause. Oracle and Firebird declare
it in bytes, 800, as they declare <code>PAUSED_BY</code>.</li>
<li>Nullable, no default, no index: a scheduled run names nobody, a row a 4.9 node wrote leaves it <code>NULL</code>, and
nothing searches on it. The History page shows a dash for a requester it does not have.</li>
<li><code>QRTZ_FIRED_TRIGGERS</code> gets no column. The requester rides on the manual trigger's own job data, which
every store keeps and every retry and recovery copies.</li>
<li>A store configured with <code>UseExecutionHistory()</code> refuses to start without it; the startup check names the
column and the script. No other store probes for it.</li>
</ul>
<h3 id="the-item-columns">The item columns</h3>
<p>What a run achieved for each thing it worked through, from <code>JobRunReport.Items</code>: see
<a href="#/quartz-4.x/how-tos/job-outcomes#report-items">Report items</a>.</p>
<table>
<thead>
<tr>
<th>Column</th>
<th>Type</th>
<th>Holds</th>
</tr>
</thead>
<tbody><tr>
<td><code>ITEMS</code></td>
<td>large text, as <code>METRICS</code></td>
<td>The items as a JSON array, <code>[{"key":"acme","result":1,"message":"…"}]</code>, failed ones first, of at most 16 KB of ASCII. Read by the single-entry read only.</td>
</tr>
<tr>
<td><code>ITEM_COUNT</code></td>
<td>integer, as <code>RESULT</code></td>
<td>How many items the run reported, every one, listed or not</td>
</tr>
<tr>
<td><code>FAILED_ITEM_COUNT</code></td>
<td>integer</td>
<td>How many of them failed. The History page's "with failed items" filter reads <code>FAILED_ITEM_COUNT &gt; 0</code>.</td>
</tr>
</tbody></table>
<ul>
<li>Nullable, no default, no index: a run that reported no items, and a row a 4.9 node wrote, leave them <code>NULL</code>.
The filter narrows a time-ordered scan, as the exception-type filter does.</li>
<li><code>result</code> is the integer of <code>JobRunResult</code>, as <code>RESULT</code> is, so a member added later reads back as itself.</li>
<li>A store configured with <code>UseExecutionHistory()</code> refuses to start without them; the startup check names the
first column it misses and the script. No other store probes for them.</li>
</ul>
<h3 id="rolling-4-9-→-4-10">Rolling 4.9 → 4.10</h3>
<p>Run the scripts at any time, before the first 4.10 node with <code>UseExecutionHistory()</code> starts. A 4.9 node writes
history rows that name their own columns and leave the new ones <code>NULL</code>, and never reads them. A run a 4.10
node asked for and a 4.9 node fired runs, and its row names nobody; the requester stays on the trigger's data,
so a 4.10 node that recovers that firing records it. A 4.9 node or dashboard reading a row a 4.10 node wrote
sees its result, and a summary that starts with the tally of its failed items.</p>
<p>A fresh install from <code>database/tables/</code>, and <code>ProvisionSchema()</code>, create the columns.</p>
<h2 id="see-also">See also</h2>
<ul>
<li><a href="https://github.com/quartznet/quartznet/blob/main/database/README.md"><code>database/README.md</code></a>: the same table, in the repository</li>
<li><a href="#/quartz-3.x/db/">Database Schema</a>: what each table holds</li>
<li><a href="#/quartz-4.x/migration-guide">Migration Guide</a>: the rest of the 3.x → 4.x upgrade</li>
</ul>
`
})
