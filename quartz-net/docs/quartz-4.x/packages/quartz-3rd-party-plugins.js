// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/packages/quartz-3rd-party-plugins", {
  ko: `<p><code>Quartz.NET</code>과 통합 된 다른 저자에 의해 패키지. <code>Quartz.NET</code> 프로젝트는 그들을 유지하지 않습니다; 각 주 자체 Quartz 버전 호환성.</p>
<h2 id="migrations">미그레이션</h2>
<h3 id="appany-quartz-entityframeworkcore-migrations"><a href="https://github.com/appany/AppAny.Quartz.EntityFrameworkCore.Migrations">AppAny.Quartz.EntityFrameworkCore.Migrations</a></h3>
<p>생성 및 EF 코어 마이그레이션이있는 <code>Quartz.NET</code> 스키마, Quartz 3.x 및 4.x에 대한.</p>
<p>4.9 이상에서는 <a href="#/quartz-4.x/packages/entity-framework-core">Quartz.EntityFrameworkCore</a> 공식을 사용하며 Quartz의 자체 스키마에서 <code>PostgreSQL</code>, SQL Server, <code>MySQL</code>, SQLite, Oracle 및 Firebird로 생성됩니다. <code>AppAny</code>를 이동하면 마이그레이션이 가능합니다. <a href="#/quartz-4.x/packages/entity-framework-core#moving-off-appany">↗ AppAny을 끄는 설명입니다</a></p>
<h3 id="weasel-quartz"><a href="https://github.com/Hawxy/Weasel.Quartz">Weasel.Quartz</a></h3>
<p><code>PostgreSQL</code> 을 실행하는 지원 비-EF 및 Marten 프로젝트, Quartz 3.x.</p>
<p>4.x에서 <code>PostgreSQL</code>, SQL Server, <code>MySQL</code>, Oracle, Firebird 및 SQLite를 Quartz의 자체 스키마에서 생성 된 모델로 Quartz.Weasel 패키지를 사용합니다. <a href="#/quartz-4.x/packages/weasel#moving-off-weasel-quartz-postgres">Weasel.Quartz.Postgres에서 이동</a>하면 첫 번째 변경 사항을 적용한다는 것을 말한다. <a href="#/quartz-4.x/packages/weasel">↗ Weasel 스키마 관리</a></p>
<h2 id="database-implementations">데이터베이스 구현</h2>
<h3 id="quartz-net-ravendb"><a href="https://github.com/ravendb/quartznet-RavenDB">Quartz.NET-RavenDB</a></h3>
<p><code>RavenDB</code>의 작업 저장소.</p>
<h3 id="quartzredisjobstore"><a href="https://github.com/icyice80/QuartzRedisJobStore">QuartzRedisJobStore</a></h3>
<p>Redis에 작업 저장소, <code>StackExchange.Redis</code>를 사용하여. Quartz-redis-jobstore의 포트; 그것은 Redis 클러스터를지지 않습니다. <a href="https://github.com/jlinn/quartz-redis-jobstore">↗ quartz-redis-jobstore</a></p>
<h3 id="quartz-net-cosmosdb"><a href="https://github.com/Oriflame/cosmosdb-quartznet">Quartz.NET-CosmosDB</a></h3>
<p>Azure Cosmos DB에 작업 저장소.</p>
<h3 id="quartz-net-mongodb"><a href="https://github.com/glucaci/mongodb-quartz-net">Quartz.NET-MongoDB</a></h3>
<p><code>MongoDB</code>의 작업 저장소.</p>
<h2 id="dependency-injection">Dependency Injection</h2>
<h3 id="autofac-extras-quartz"><a href="https://github.com/alphacloud/Autofac.Extras.Quartz">Autofac.Extras.Quartz</a></h3>
<p>Autofac 통합.</p>
<h2 id="dashboards">Dashboards</h2>
<h3 id="crystalquartz"><a href="https://github.com/guryanovev/CrystalQuartz">CrystalQuartz</a></h3>
<p>플러그인 웹 UI, 스케줄러 내부에서 호스팅되는 경우, watches를 실행합니다.</p>
<h3 id="silkierquartz"><a href="https://github.com/MaiKeBing/SilkierQuartz">SilkierQuartz</a></h3>
<p>웹 관리 도구, 자체 실행-history 플러그인 및 EF Core는 그 역사를 위해 저장소.</p>
<blockquote class="warn">
<p>경고 Neither는 <code>Quartz.NET</code> 4.0 출시가 아직 2026-08-30의대로, 4.0에 내장 된 릴리스를 게시하지 않았다 :</p>
<ul>
<li><code>SilkierQuartz</code> 10.0.0는 Quartz 3.18.0에 달려 있습니다.</li>
<li><code>CrystalQuartz</code> 7.3.0의 Quartz 3 어댑터는 3.x 인터페이스에 대해 컴파일됩니다.</li>
</ul>
<p>두 호출 <code>IScheduler.GetMetaData()</code>, <code>IScheduler.GetCurrentlyExecutingJobs()</code> 및 <code>IsStarted</code> / <code>InStandbyMode</code> / <code>IsShutdown</code>, 모든 이름이 변경되거나 4.0에서 제거; 마이그레이션 가이드 부록은 교체를 나열합니다. 호스트의 Quartz 어셈블리에 두 번 바인딩되므로 대시보드가 제공되지 않을 때 잘못이 실패합니다. <a href="#/quartz-4.x/migration-guide#appendix-what-happened-to-a-name">↗ Appendix 이름에 무슨 일이 있었는지</a></p>
<p><a href="#/quartz-4.x/packages/dashboard">Quartz.Dashboard</a>, 이 저장소에서, 에 내장 4.0.</p>
</blockquote>
<h2 id="message-buses">메시지 버스</h2>
<h3 id="masstransit-quartz"><a href="https://www.nuget.org/packages/MassTransit.Quartz">MassTransit.Quartz</a></h3>
<p><code>MassTransit</code>의 메시지 스케줄러, <code>Quartz.NET</code>.</p>
<blockquote class="warn">
<p>2026-09-26의 <code>Quartz.NET</code> 3.x를 필요로 하는 <strong>주의</strong> —</p>
<table>
<thead>
<tr>
<th>버전</th>
<th>Quartz과 <code>Quartz.Extensions.Hosting</code>에 따라</th>
<th><code>Quartz.NET</code> 4.x에</th>
</tr>
</thead>
<tbody><tr>
<td>9.2.2</td>
<td><code>&gt;= 3.22.0</code>, 위 경계</td>
<td>실패합니다.</td>
</tr>
<tr>
<td>8.5.10, 최신 8.x</td>
<td><code>&gt;= 3.18.1</code>, 위 경계</td>
<td>실패합니다.</td>
</tr>
</tbody></table>
<p>오픈 소스 <code>develop</code> 지점은 3.18.1 (<a href="https://github.com/MassTransit/MassTransit/blob/develop/Directory.Packages.props">Directory.Packages.props</a>)에 대한 빌드. Neither 범위는 위 경계가 있으므로 Quartz 4.x가 3.x API에 대해 컴파일 된 패키지의 밑에 4.x를 가져옵니다. 두 버전은 동일한 방법을 실패:</p>
<ul>
<li>혼자 Quartz 4.x : <code>AddQuartz</code> 및 <code>AddQuartzHostedService</code>는 <code>CS0121</code> 실패. <code>MassTransit.Quartz</code>은 3.x <code>Quartz.Extensions.Hosting</code> 및 <code>Quartz.Extensions.DependencyInjection</code>를 가져 와서 제거 할 패키지 참조가 없습니다.</li>
<li>빈 4.x <code>Quartz.Extensions.Hosting</code>도 : 빌드 성공과 호스트는 <code>FileNotFoundException: Could not load file or assembly 'Quartz.Extensions.Hosting, Version=3.22.0.0'</code> (<code>3.18.1.0</code> 8.x)로 시작하지 못합니다.</li>
</ul>
<p><code>Quartz.NET</code> 3.x. Pin에 애플리케이션을 유지 4.0 이하,그래서 그래프에서 4.x 패키지는 실행 대신 <code>NU1605</code>과 복원 실패:</p>
<pre data-lang="xml"><code>&lt;PackageReference Include="Quartz" Version="[3.22.0, 4.0)" /&gt;</code></pre>
</blockquote>
<h2 id="schedules">일정</h2>
<h3 id="naturalcron-quartz"><a href="https://github.com/hugoj0s3/NaturalCron">NaturalCron.Quartz</a></h3>
<p>인간 읽기 쉬운 계획. <code>WithNaturalCronSchedule(...)</code>은 <code>WithCronSchedule(...)</code>를 <code>TriggerBuilder</code>로 교체하고 "월요일과 금요일 사이 매일 6:00pm", 또는 유창한 빌더와 같은 문장을 걸립니다. Cron 표현은 함께 작동 유지.</p>
`,
  en: `<p>Packages by other authors that integrate with Quartz.NET. The Quartz.NET project does not maintain them; each
states its own Quartz version compatibility.</p>
<h2 id="migrations">Migrations</h2>
<h3 id="appany-quartz-entityframeworkcore-migrations"><a href="https://github.com/appany/AppAny.Quartz.EntityFrameworkCore.Migrations">AppAny.Quartz.EntityFrameworkCore.Migrations</a></h3>
<p>Creates and migrates the Quartz.NET schema with EF Core migrations, for Quartz 3.x and 4.x.</p>
<p>On 4.9 and later, use the official <a href="#/quartz-4.x/packages/entity-framework-core">Quartz.EntityFrameworkCore</a>, whose model is
generated from Quartz's own schema for PostgreSQL, SQL Server, MySQL, SQLite, Oracle and Firebird.
<a href="#/quartz-4.x/packages/entity-framework-core#moving-off-appany">Moving off AppAny</a> is one migration.</p>
<h3 id="weasel-quartz"><a href="https://github.com/Hawxy/Weasel.Quartz">Weasel.Quartz</a></h3>
<p>Runtime PostgreSQL migration support for non-EF and Marten projects, for Quartz 3.x.</p>
<p>On 4.x, use the official <a href="#/quartz-4.x/packages/weasel">Quartz.Weasel packages</a>, which cover PostgreSQL, SQL Server, MySQL, Oracle, Firebird and SQLite
with a model generated from Quartz's own schema. <a href="#/quartz-4.x/packages/weasel#moving-off-weasel-quartz-postgres">Moving off Weasel.Quartz.Postgres</a>
says what the first apply changes.</p>
<h2 id="database-implementations">Database Implementations</h2>
<h3 id="quartz-net-ravendb"><a href="https://github.com/ravendb/quartznet-RavenDB">Quartz.NET-RavenDB</a></h3>
<p>Job store on RavenDB.</p>
<h3 id="quartzredisjobstore"><a href="https://github.com/icyice80/QuartzRedisJobStore">QuartzRedisJobStore</a></h3>
<p>Job store on Redis, using StackExchange.Redis. A port of
<a href="https://github.com/jlinn/quartz-redis-jobstore">quartz-redis-jobstore</a>; it does not support Redis Cluster.</p>
<h3 id="quartz-net-cosmosdb"><a href="https://github.com/Oriflame/cosmosdb-quartznet">Quartz.NET-CosmosDB</a></h3>
<p>Job store on Azure Cosmos DB.</p>
<h3 id="quartz-net-mongodb"><a href="https://github.com/glucaci/mongodb-quartz-net">Quartz.NET-MongoDB</a></h3>
<p>Job store on MongoDB.</p>
<h2 id="dependency-injection">Dependency Injection</h2>
<h3 id="autofac-extras-quartz"><a href="https://github.com/alphacloud/Autofac.Extras.Quartz">Autofac.Extras.Quartz</a></h3>
<p>Autofac integration.</p>
<h2 id="dashboards">Dashboards</h2>
<h3 id="crystalquartz"><a href="https://github.com/guryanovev/CrystalQuartz">CrystalQuartz</a></h3>
<p>A pluggable web UI, hosted inside the application whose scheduler it watches.</p>
<h3 id="silkierquartz"><a href="https://github.com/MaiKeBing/SilkierQuartz">SilkierQuartz</a></h3>
<p>Web management tools, with its own execution-history plugin and EF Core stores for that history.</p>
<blockquote class="warn">
<p><strong>WARNING</strong>  Neither has a Quartz.NET 4.0 release yet
As of 2026-08-30, neither had published a release built against 4.0:</p>
<ul>
<li>SilkierQuartz 10.0.0 depends on <code>Quartz</code> 3.18.0.</li>
<li>CrystalQuartz 7.3.0's Quartz 3 adapter is compiled against the 3.x interface.</li>
</ul>
<p>Both call <code>IScheduler.GetMetaData()</code>, <code>IScheduler.GetCurrentlyExecutingJobs()</code> and <code>IsStarted</code> /
<code>InStandbyMode</code> / <code>IsShutdown</code>, all renamed or removed in 4.0; the
<a href="#/quartz-4.x/migration-guide#appendix-what-happened-to-a-name">migration guide appendix</a> lists the replacements. Both
bind to the host's <code>Quartz</code> assembly, so the mismatch fails when the dashboard is served, not at compile time.</p>
<p><a href="#/quartz-4.x/packages/dashboard"><code>Quartz.Dashboard</code></a>, from this repository, is built against 4.0.</p>
</blockquote>
<h2 id="message-buses">Message buses</h2>
<h3 id="masstransit-quartz"><a href="https://www.nuget.org/packages/MassTransit.Quartz">MassTransit.Quartz</a></h3>
<p>MassTransit's message scheduler, on Quartz.NET.</p>
<blockquote class="warn">
<p><strong>WARNING</strong>  It needs Quartz.NET 3.x
As of 2026-09-26:</p>
<table>
<thead>
<tr>
<th>Version</th>
<th>Depends on <code>Quartz</code> and <code>Quartz.Extensions.Hosting</code></th>
<th>On Quartz.NET 4.x</th>
</tr>
</thead>
<tbody><tr>
<td>9.2.2</td>
<td><code>&gt;= 3.22.0</code>, no upper bound</td>
<td>fails</td>
</tr>
<tr>
<td>8.5.10, the latest 8.x</td>
<td><code>&gt;= 3.18.1</code>, no upper bound</td>
<td>fails</td>
</tr>
</tbody></table>
<p>The open-source <code>develop</code> branch builds against 3.18.1
(<a href="https://github.com/MassTransit/MassTransit/blob/develop/Directory.Packages.props"><code>Directory.Packages.props</code></a>).
Neither range has an upper bound, so a project that references <code>Quartz</code> 4.x gets 4.x under a package
compiled against the 3.x API. Both versions fail the same way:</p>
<ul>
<li><strong><code>Quartz</code> 4.x alone:</strong> <code>AddQuartz</code> and <code>AddQuartzHostedService</code> fail with <code>CS0121</code>. MassTransit.Quartz
brings the 3.x <code>Quartz.Extensions.Hosting</code> and <code>Quartz.Extensions.DependencyInjection</code> with it, so there
is no package reference to remove.</li>
<li><strong>With the empty 4.x <code>Quartz.Extensions.Hosting</code> too:</strong> the build succeeds and the host fails to start
with <code>FileNotFoundException: Could not load file or assembly 'Quartz.Extensions.Hosting, Version=3.22.0.0'</code>
(<code>3.18.1.0</code> on 8.x).</li>
</ul>
<p>Keep the application on Quartz.NET 3.x. Pin it below 4.0, so that a 4.x package anywhere in the graph
fails the restore with <code>NU1605</code> instead of the run:</p>
<pre data-lang="xml"><code>&lt;PackageReference Include="Quartz" Version="[3.22.0, 4.0)" /&gt;</code></pre>
</blockquote>
<h2 id="schedules">Schedules</h2>
<h3 id="naturalcron-quartz"><a href="https://github.com/hugoj0s3/NaturalCron">NaturalCron.Quartz</a></h3>
<p>Human-readable schedules. <code>WithNaturalCronSchedule(...)</code> replaces <code>WithCronSchedule(...)</code> on a <code>TriggerBuilder</code>
and takes a sentence, such as "Every day between monday and friday at 6:00pm", or a fluent builder. Cron
expressions keep working alongside it.</p>
`
})
