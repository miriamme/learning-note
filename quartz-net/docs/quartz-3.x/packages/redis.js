// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-3.x/packages/redis", {
  ko: `<p><a href="https://www.nuget.org/packages/Quartz.Extensions.Redis">Quartz.Extensions.Redis</a>는 <code>Quartz.NET</code> 설정에서 데이터베이스 행 잠금을 대체하는 Redis 기반 분산 잠금 핸들러 (<code>ISemaphore</code>)를 제공합니다.</p>
<blockquote>
<p><strong>TIP</strong> Quartz 3.18 이상 필요.</p>
</blockquote>
<h2 id="installation">설치</h2>
<pre data-lang="shell"><code>Install-Package Quartz.Extensions.Redis</code></pre>
<h2 id="why-redis-locks">왜 Redis 자물쇠?</h2>
<p>기본 <code>StdRowLockSemaphore</code>는 <code>SELECT ... FOR UPDATE</code>로 데이터베이스 행을 잠가 클러스터 노드 간 트리거 확보를 조정합니다. 스케줄링 부하가 높으면 다음 문제가 발생할 수 있습니다.</p>
<ul>
<li>테이블 deadlocks 에 특정 데이터베이스 엔진</li>
<li>잠금을 얻을 때 연결 시간 초과는 느립니다</li>
<li><code>QRTZ_LOCKS</code> 테이블에 잠금 contention에서 성능 분해</li>
</ul>
<p>Redis 자물쇠 핸들러는 Redis <code>SET NX PX</code> 분산 잠금을 사용하여 이러한 잠금을 대체합니다. 모든 작업 및 트리거 데이터는 관계 데이터베이스에 머물 수 있습니다.</p>
<h2 id="configuring">설정 방법</h2>
<h3 id="using-schedulerbuilder-recommended"><code>SchedulerBuilder</code> (추천)을 사용하여</h3>
<pre data-lang="csharp"><code>var schedulerFactory = SchedulerBuilder.Create()
    .UsePersistentStore(store =&gt;
    {
        store.UseSqlServer(connectionString);
        store.UseSystemTextJsonSerializer();
        store.UseClustering();
        store.UseRedisLockHandler(redis =&gt;
        {
            redis.RedisConfiguration = "redis-server:6379";
        });
    })
    .Build();</code></pre>
<h3 id="using-properties">속성을 사용하여</h3>
<pre data-lang="csharp"><code>var properties = new NameValueCollection
{
    ["quartz.jobStore.type"] = "Quartz.Impl.AdoJobStore.JobStoreTX, Quartz",
    ["quartz.jobStore.clustered"] = "true",
    ["quartz.jobStore.lockHandler.type"] = "Quartz.Impl.Redis.RedisSemaphore, Quartz.Extensions.Redis",
    ["quartz.jobStore.lockHandler.redisConfiguration"] = "redis-server:6379"
};</code></pre>
<h2 id="configuration-properties">구성 속성</h2>
<table>
<thead>
<tr>
<th>속성</th>
<th>기본값</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>redisConfiguration</code></td>
<td><code>localhost:6379</code></td>
<td><code>StackExchange.Redis</code> 연결 문자열</td>
</tr>
<tr>
<td><code>keyPrefix</code></td>
<td><code>quartz:lock:</code></td>
<td>Redis 잠금 키에 대한 접두사 설명.</td>
</tr>
<tr>
<td><code>lockTtlMilliseconds</code></td>
<td><code>30000</code></td>
<td>밀리 초에 TTL 잠금 (이 기간 후 자동 만료)</td>
</tr>
<tr>
<td><code>lockRetryIntervalMilliseconds</code></td>
<td><code>100</code></td>
<td><code>SET NX</code> 재try 시도 사이의 오염 간격</td>
</tr>
</tbody></table>
<p>모든 속성은 <code>quartz.jobStore.lockHandler.*</code> 아래에 설정됩니다. <code>schedName</code> 및 <code>tablePrefix</code> 속성은 자동으로 주사됩니다.</p>
<h2 id="how-it-works">어떻게 작동 하는지</h2>
<p>2개의 자물쇠 층:</p>
<ol>
<li><strong>Local tier:</strong> 락 이름 당 <code>SemaphoreSlim</code>는 동일한 과정을 이미 자물쇠를 붙들 때 Redis 둥근 지구를 저장합니다.</li>
<li><strong>Redis tier:</strong> <code>SET key value NX PX timeout</code>는 크로스 노드 배포 잠금입니다. 키에는 스케줄러 이름(예: <code>quartz:lock:MyScheduler:TRIGGER_ACCESS</code>)를 포함해 있습니다.</li>
</ol>
<p>Lock release는 Lua 스크립트에서 원자 검사 및 삭제이므로 노드가 만료된 잠금을 해제하고 다른 노드에 의해 재 취득되지 않습니다.</p>
<h2 id="considerations">고려 사항</h2>
<ul>
<li><strong>Lock TTL:</strong> 기본 30초 TTL은 일반적인 스케줄링 작업(밀리초에서 낮은 초)에 대한 충분한 암입니다. 데이터베이스가 매우 느리면 증가합니다. 노드가 충돌하면, TTL 이후에는 잠금이 만료됩니다.</li>
<li>Redis 가용성: Redis가 허용되지 않는 경우, <code>ObtainLock</code>는 <code>LockException</code>를 던져, 스케줄러는 표준 재량 메커니즘을 처리합니다.</li>
<li>단일 인스턴스 Redis: 이 간단한 <code>SET NX</code> 잠금, Redlock 알고리즘이 아닙니다. 단일 Redis 인스턴스 (또는 Sentinel과 함께 복제 세트)는 대부분의 배포에 충분하므로 잠금이 자문 및 짧은 라이브이기 때문입니다.</li>
</ul>
`,
  en: `<p><a href="https://www.nuget.org/packages/Quartz.Extensions.Redis">Quartz.Extensions.Redis</a> provides a Redis-based distributed lock handler (<code>ISemaphore</code>) that replaces database row locks in clustered Quartz.NET setups.</p>
<blockquote>
<p><strong>TIP</strong> 
Quartz 3.18 or later required.</p>
</blockquote>
<h2 id="installation">Installation</h2>
<pre data-lang="shell"><code>Install-Package Quartz.Extensions.Redis</code></pre>
<h2 id="why-redis-locks">Why Redis Locks?</h2>
<p>The default <code>StdRowLockSemaphore</code> coordinates trigger acquisition across cluster nodes with <code>SELECT ... FOR UPDATE</code> database row locks. Under heavy scheduling load this can cause:</p>
<ul>
<li><strong>Table deadlocks</strong> in certain database engines</li>
<li><strong>Connection timeouts</strong> when obtaining locks is slow</li>
<li><strong>Performance degradation</strong> from lock contention on the <code>QRTZ_LOCKS</code> table</li>
</ul>
<p>The Redis lock handler replaces these locks with Redis <code>SET NX PX</code> distributed locks. All job and trigger data stays in your relational database.</p>
<h2 id="configuring">Configuring</h2>
<h3 id="using-schedulerbuilder-recommended">Using SchedulerBuilder (recommended)</h3>
<pre data-lang="csharp"><code>var schedulerFactory = SchedulerBuilder.Create()
    .UsePersistentStore(store =&gt;
    {
        store.UseSqlServer(connectionString);
        store.UseSystemTextJsonSerializer();
        store.UseClustering();
        store.UseRedisLockHandler(redis =&gt;
        {
            redis.RedisConfiguration = "redis-server:6379";
        });
    })
    .Build();</code></pre>
<h3 id="using-properties">Using properties</h3>
<pre data-lang="csharp"><code>var properties = new NameValueCollection
{
    ["quartz.jobStore.type"] = "Quartz.Impl.AdoJobStore.JobStoreTX, Quartz",
    ["quartz.jobStore.clustered"] = "true",
    ["quartz.jobStore.lockHandler.type"] = "Quartz.Impl.Redis.RedisSemaphore, Quartz.Extensions.Redis",
    ["quartz.jobStore.lockHandler.redisConfiguration"] = "redis-server:6379"
};</code></pre>
<h2 id="configuration-properties">Configuration Properties</h2>
<table>
<thead>
<tr>
<th>Property</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>redisConfiguration</code></td>
<td><code>localhost:6379</code></td>
<td>StackExchange.Redis connection string</td>
</tr>
<tr>
<td><code>keyPrefix</code></td>
<td><code>quartz:lock:</code></td>
<td>Prefix for Redis lock keys</td>
</tr>
<tr>
<td><code>lockTtlMilliseconds</code></td>
<td><code>30000</code></td>
<td>Lock TTL in milliseconds (auto-expires after this duration)</td>
</tr>
<tr>
<td><code>lockRetryIntervalMilliseconds</code></td>
<td><code>100</code></td>
<td>Polling interval between <code>SET NX</code> retry attempts</td>
</tr>
</tbody></table>
<p>All properties are set under <code>quartz.jobStore.lockHandler.*</code>. The <code>schedName</code> and <code>tablePrefix</code> properties are injected automatically.</p>
<h2 id="how-it-works">How It Works</h2>
<p>Two lock tiers:</p>
<ol>
<li><strong>Local tier:</strong> a <code>SemaphoreSlim</code> per lock name saves Redis round-trips when the same process already holds the lock.</li>
<li><strong>Redis tier:</strong> <code>SET key value NX PX timeout</code> is the cross-node distributed lock. The key includes the scheduler name to isolate schedulers (e.g., <code>quartz:lock:MyScheduler:TRIGGER_ACCESS</code>).</li>
</ol>
<p>Lock release is an atomic check-and-delete in a Lua script, so a node cannot release a lock that has expired and been re-acquired by another node.</p>
<h2 id="considerations">Considerations</h2>
<ul>
<li><strong>Lock TTL:</strong> the default 30-second TTL is ample for typical scheduling operations (milliseconds to low seconds). Increase it if your database is very slow. If a node crashes, its lock expires after the TTL.</li>
<li><strong>Redis availability:</strong> if Redis is unreachable, <code>ObtainLock</code> throws a <code>LockException</code>, which the scheduler handles with its standard retry mechanism.</li>
<li><strong>Single-instance Redis:</strong> these are simple <code>SET NX</code> locks, not the Redlock algorithm. A single Redis instance (or a replica set with Sentinel) is enough for most deployments, because the locks are advisory and short-lived.</li>
</ul>
`
})
