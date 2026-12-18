// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/packages/redis", {
  ko: `<p><a href="https://www.nuget.org/packages/Quartz.Extensions.Redis">Quartz.Extensions.Redis</a>는 Redis 기반 분산 잠금 핸들러 (<code>ILockHandler</code>)입니다. 그것은 클러스터 <code>Quartz.NET</code> 설정에서 데이터베이스 행 잠금을 대체; 작업 및 트리거 데이터 관계 데이터베이스에 체재. Quartz 4.0 이상 필요.</p>
<h2 id="installation">설치</h2>
<pre data-lang="shell"><code>dotnet add package Quartz.Extensions.Redis</code></pre>
<h2 id="why-redis-locks">왜 Redis 자물쇠?</h2>
<p><code>SELECT ... FOR UPDATE</code> 행 잠금으로 기본 <code>SelectForUpdateLockHandler</code> 좌표 트리거 취득. 무거운 스케줄로드 아래이 원인을 일으킬 수 있습니다:</p>
<ul>
<li>일부 데이터베이스 엔진에서 표 deadlocks</li>
<li>연결 timeouts 때 잠금을 얻는 것은 느립니다;</li>
<li><code>QRTZ_LOCKS</code> 테이블에 잠금 콘텐츠.</li>
</ul>
<p>Redis 핸들러는 Redis <code>SET NX PX</code> 잠금을 사용합니다.</p>
<h2 id="configuring">설정 방법</h2>
<h3 id="using-the-builder-recommended">Builder (추천)를 사용하여</h3>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UseSqlServer(connectionString);
    store.UseSystemTextJsonSerializer();
    store.UseClustering();
    store.UseRedisLockHandler(redis =&gt;
    {
        redis.RedisConfiguration = "redis-server:6379";
    });
}));</code></pre>
<p>같은 <code>UseRedisLockHandler</code> 통화는 호스트없이 작동합니다. <code>QuartzSchedulerBuilder.Create(q =&gt; …)</code> 내부.</p>
<p><code>UseClustering()</code>은 <code>InstanceId</code>를 설정하지 않는 한 생성 된 인스턴스 ID를 각 노드를 제공합니다. <code>quartz.scheduler.instanceId</code>이 없다면 <code>quartz.jobStore.clustered = true</code>을 사용합니다. 컨테이너의 노드를 남을 수 있습니다. <a href="#/quartz-4.x/operations#naming-a-node-in-a-container">↗ 컨테이너에서 노드 이름 지정하기</a></p>
<h2 id="configuration">설정</h2>
<p><code>RedisLockHandlerOptions</code>:</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>기본값</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>RedisConfiguration</code></td>
<td><code>localhost:6379</code></td>
<td><code>StackExchange.Redis</code> 연결 문자열</td>
</tr>
<tr>
<td><code>KeyPrefix</code></td>
<td><code>quartz:lock:</code></td>
<td>Redis 잠금 키에 대한 접두사 설명.</td>
</tr>
<tr>
<td><code>LockTimeToLive</code></td>
<td>30 초</td>
<td>Lock TTL을 설명합니다. 자물쇠는이 후 만료됩니다.</td>
</tr>
<tr>
<td><code>LockRetryInterval</code></td>
<td>100 밀리 초</td>
<td><code>SET NX</code> retries 사이의 대기</td>
</tr>
</tbody></table>
<pre data-lang="csharp"><code>store.UseRedisLockHandler(redis =&gt;
{
    redis.RedisConfiguration = "redis-server:6379";
    redis.LockTimeToLive = TimeSpan.FromSeconds(30);
    redis.LockRetryInterval = TimeSpan.FromMilliseconds(100);
});</code></pre>
<p>자물쇠 열쇠에 있는 스케줄러 이름은 선택권이 아닙니다: 일 저장소은 첫번째 사용의 앞에 <code>ILockHandler.Initialize(LockHandlerContext)</code>를 통해서 그것을 통과합니다.</p>
<h3 id="using-properties">속성을 사용하여</h3>
<p>플랫 키는 <code>quartz.jobStore.lockHandler.*</code> 아래입니다. 한 번 설정에 베어 번호는 밀리 초입니다.</p>
<pre data-lang="csharp"><code>NameValueCollection properties = new()
{
    ["quartz.jobStore.type"] = "Quartz.Impl.AdoJobStore.LocalTransactionJobStore, Quartz",
    ["quartz.jobStore.clustered"] = "true",
    ["quartz.jobStore.lockHandler.type"] = "Quartz.Extensions.Redis.RedisLockHandler, Quartz.Extensions.Redis",
    ["quartz.jobStore.lockHandler.redisConfiguration"] = "redis-server:6379",
    ["quartz.jobStore.lockHandler.lockTimeToLive"] = "30000"
};

await using StandaloneSchedulerFactory schedulerFactory = QuartzSchedulerBuilder.Create()
    .UseProperties(properties)
    .Build();</code></pre>
<h2 id="how-it-works">어떻게 작동 하는지</h2>
<ol>
<li>로컬 계층. 잠금 이름 당 <code>SemaphoreSlim</code>은 이미 잠금을 보유 할 때 Redis 라운드 스트립을 피합니다.</li>
<li><strong>Redis tier.</strong> <code>SET key value NX PX timeout</code>는 크로스 노드 자물쇠입니다. 키에는 스케줄러 이름, 예를 들어 <code>quartz:lock:MyScheduler:TRIGGER_ACCESS</code>가 포함됩니다.</li>
</ol>
<p>릴리스는 Lua check-and-delete 스크립트를 실행하므로 노드는 만료된 잠금을 해제하고 다른 노드로 가져갈 수 없습니다.</p>
<h2 id="considerations">고려 사항</h2>
<ul>
<li>TTL을 잠금. 30 초는 일반적인 스케줄링 작업을 다룹니다 (초로 밀리 초). 매우 느린 데이터베이스에 대해 증가합니다. 노드가 충돌하면, TTL 이후에는 잠금이 만료됩니다.</li>
<li>Redis는 사용할 수 없습니다. <code>AcquireLock</code>는 다른 어떤 스케줄러가 있는지 <code>LockException</code>를 던졌습니다.</li>
<li><strong>단일 성분 Redis.</strong> 핸들러는 일반 <code>SET NX</code> 잠금을 사용, Redlock하지. 단일 Redis 인스턴스 또는 Sentinel과 함께 복제 세트는 대부분의 배포에 충분합니다. 잠금은 자문 및 짧은 라이브입니다.</li>
</ul>
`,
  en: `<p><a href="https://www.nuget.org/packages/Quartz.Extensions.Redis">Quartz.Extensions.Redis</a> is a Redis-based distributed
lock handler (<code>ILockHandler</code>). It replaces database row locks in a clustered Quartz.NET setup; job and trigger
data stay in the relational database. Requires Quartz 4.0 or later.</p>
<h2 id="installation">Installation</h2>
<pre data-lang="shell"><code>dotnet add package Quartz.Extensions.Redis</code></pre>
<h2 id="why-redis-locks">Why Redis Locks?</h2>
<p>The default <code>SelectForUpdateLockHandler</code> coordinates trigger acquisition with <code>SELECT ... FOR UPDATE</code> row locks.
Under heavy scheduling load this can cause:</p>
<ul>
<li><strong>table deadlocks</strong> in some database engines;</li>
<li><strong>connection timeouts</strong> when obtaining locks is slow;</li>
<li><strong>lock contention</strong> on the <code>QRTZ_LOCKS</code> table.</li>
</ul>
<p>The Redis handler uses Redis <code>SET NX PX</code> locks instead.</p>
<h2 id="configuring">Configuring</h2>
<h3 id="using-the-builder-recommended">Using the builder (recommended)</h3>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt; q.UsePersistentStore(store =&gt;
{
    store.UseSqlServer(connectionString);
    store.UseSystemTextJsonSerializer();
    store.UseClustering();
    store.UseRedisLockHandler(redis =&gt;
    {
        redis.RedisConfiguration = "redis-server:6379";
    });
}));</code></pre>
<p>The same <code>UseRedisLockHandler</code> call works without a host, inside <code>QuartzSchedulerBuilder.Create(q =&gt; …)</code>.</p>
<p><code>UseClustering()</code> gives each node a generated instance id unless you set <code>InstanceId</code>; so does
<code>quartz.jobStore.clustered = true</code> below without <code>quartz.scheduler.instanceId</code>. See
<a href="#/quartz-4.x/operations#naming-a-node-in-a-container">Naming a node in a container</a>.</p>
<h2 id="configuration">Configuration</h2>
<p><code>RedisLockHandlerOptions</code>:</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>RedisConfiguration</code></td>
<td><code>localhost:6379</code></td>
<td>StackExchange.Redis connection string</td>
</tr>
<tr>
<td><code>KeyPrefix</code></td>
<td><code>quartz:lock:</code></td>
<td>Prefix for Redis lock keys</td>
</tr>
<tr>
<td><code>LockTimeToLive</code></td>
<td>30 seconds</td>
<td>Lock TTL; the lock expires after this</td>
</tr>
<tr>
<td><code>LockRetryInterval</code></td>
<td>100 milliseconds</td>
<td>Wait between <code>SET NX</code> retries</td>
</tr>
</tbody></table>
<pre data-lang="csharp"><code>store.UseRedisLockHandler(redis =&gt;
{
    redis.RedisConfiguration = "redis-server:6379";
    redis.LockTimeToLive = TimeSpan.FromSeconds(30);
    redis.LockRetryInterval = TimeSpan.FromMilliseconds(100);
});</code></pre>
<p>The scheduler name in the lock keys is not an option: the job store passes it through
<code>ILockHandler.Initialize(LockHandlerContext)</code> before first use.</p>
<h3 id="using-properties">Using properties</h3>
<p>The flat keys are under <code>quartz.jobStore.lockHandler.*</code>. A bare number in either time setting is milliseconds.</p>
<pre data-lang="csharp"><code>NameValueCollection properties = new()
{
    ["quartz.jobStore.type"] = "Quartz.Impl.AdoJobStore.LocalTransactionJobStore, Quartz",
    ["quartz.jobStore.clustered"] = "true",
    ["quartz.jobStore.lockHandler.type"] = "Quartz.Extensions.Redis.RedisLockHandler, Quartz.Extensions.Redis",
    ["quartz.jobStore.lockHandler.redisConfiguration"] = "redis-server:6379",
    ["quartz.jobStore.lockHandler.lockTimeToLive"] = "30000"
};

await using StandaloneSchedulerFactory schedulerFactory = QuartzSchedulerBuilder.Create()
    .UseProperties(properties)
    .Build();</code></pre>
<h2 id="how-it-works">How It Works</h2>
<ol>
<li><strong>Local tier.</strong> A <code>SemaphoreSlim</code> per lock name avoids Redis round-trips when this process already holds
the lock.</li>
<li><strong>Redis tier.</strong> <code>SET key value NX PX timeout</code> is the cross-node lock. The key includes the scheduler name,
for example <code>quartz:lock:MyScheduler:TRIGGER_ACCESS</code>.</li>
</ol>
<p>Release runs a Lua check-and-delete script, so a node cannot release a lock that expired and was taken by
another node.</p>
<h2 id="considerations">Considerations</h2>
<ul>
<li><strong>Lock TTL.</strong> 30 seconds covers typical scheduling operations (milliseconds to low seconds). Increase it for a
very slow database. If a node crashes, its lock expires after the TTL.</li>
<li><strong>Redis unavailable.</strong> <code>AcquireLock</code> throws a <code>LockException</code>, which the scheduler retries like any other.</li>
<li><strong>Single-instance Redis.</strong> The handler uses plain <code>SET NX</code> locks, not Redlock. A single Redis instance, or a
replica set with Sentinel, is enough for most deployments: the locks are advisory and short-lived.</li>
</ul>
`
})
