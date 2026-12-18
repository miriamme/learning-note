registerDocument("/application/queues", {
  ko: `<p>Queues는 일반적인 애플리케이션 스케일링 및 성능 문제로 처리하는 데 도움이되는 디자인 패턴입니다. 큐가 해결하는 데 도움이 될 수있는 문제의 일부 예는 다음과 같습니다.</p>
<ul>
<li>원활한 처리 피크. 예를 들어, 사용자가 임의 시간에 리소스 집중 작업을 시작할 수 있다면, 이 작업을 비동기적으로 수행 할 대신 큐에 추가 할 수 있습니다. Worker 프로세스는 제어 된 방식으로 큐에서 작업을 끌어냅니다. 애플리케이션이 성장함에 따라, queue 소비자가 백엔드 작업 처리량을 늘릴 수 있습니다.</li>
<li>Node.js 이벤트 루프를 차단할 수 있는 Monolithic 작업을 끊습니다. 예를 들어, 사용자 요청이 오디오 트랜스 코딩과 같은 CPU 집중적 인 작업을 필요로한다면, 이 작업을 다른 프로세스로 delegate 할 수 있으므로 사용자 인터페이스 프로세스가 응답합니다.</li>
<li>서비스 전반에 걸쳐 안정적인 통신 채널 제공. 예를 들어, 한 프로세스 또는 서비스에서 작업 (작업)을 큐어 할 수 있으며 다른 곳에서 소비 할 수 있습니다. 상태 이벤트를 듣는 경우, 어떤 프로세스 또는 서비스는 작업 수명주기의 완료, 오류 또는 기타 상태 변경으로 통보 할 수 있습니다. queue 프로듀서 또는 소비자가 실패할 때, 그들의 상태는 보존되고, 작업 처리는 노드 재시작시 자동으로 재개할 수 있습니다.</li>
</ul>
<p>Nest는 BullMQ 통합 및 <code>@nestjs/bull</code> 패키지를 위한 <code>@nestjs/bullmq</code> 패키지를 제공합니다. 둘 다 포장은 그들의 각각 도서관을, 동일한 팀에 의해 개발되는. Bull는 유지 보수 모드 (팀은 버그 만 수정)에 있으며 BullMQ는 적극적으로 개발되고 다양한 기능 세트로 현대 TypeScript 구현을 제공합니다. Bull가 요구 사항을 충족하면 신뢰할 수 있고 전투 테스트를 선택합니다.</p>
<p>모두 BullMQ와 Bull 사용 <a href="https://redis.io/">Redis</a>는 작업 데이터를 지속하기 위해 Redis 인스턴스를 실행해야 합니다. Redis-backed는 여러분의 큐어 아키텍처는 완전 배포 및 플랫폼 의존성 일 수 있습니다. 예를 들어, 하나의 노드 또는 기타 프로듀서, 소비자, 청취인, 다른 노드의 Node.js 플랫폼에서 다른 Node.js 플랫폼에 대한 소비자, 청취를 실행할 수 있습니다. <a href="#/application/queues#producers">↗ producers</a> <a href="#/application/queues#consumers">↗ consumers</a> <a href="#/application/queues#event-listeners">↗ listeners</a></p>
<blockquote>
<p>큐를 볼 수 힌트는 전체 애플리케이션에 이메일을 보내, retries 및 중복 전송, 이메일을 보내 및 Node.js에서 배경 작업을 실행. <a href="#/tutorials/background-jobs">↗ Send emails and run background jobs in Node.js</a></p>
</blockquote>
<p><code>@nestjs/bullmq</code> 및 <code>@nestjs/bull</code> 패키지를 다룹니다. 배경과 구현 세부 사항에 대해서는 BullMQ 문서와 Bull 참조를 참조하십시오. <a href="https://docs.bullmq.io/">↗ BullMQ documentation</a> <a href="https://github.com/OptimalBits/bull/blob/master/REFERENCE.md">↗ Bull reference</a></p>
<h2 id="bullmq-installation">BullMQ 설치</h2>
<p>BullMQ를 사용하기 시작하려면 필수 종속을 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm install --save @nestjs/bullmq bullmq ioredis</code></pre>
<p>설치 프로세스가 완료되면 <code>BullModule</code>을 루트 <code>AppModule</code>로 가져갑니다.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';

@Module({
  imports: [
    BullModule.forRoot({
      connection: {
        host: 'localhost',
        port: 6379,
      },
    }),
  ],
})
export class AppModule {}</code></pre>
<p><code>forRoot()</code> 메소드는 <code>bullmq</code> 구성 객체를 등록하여 애플리케이션 사용 (그렇지 않은 경우)에 등록 된 모든 큐를 등록합니다. 다음은 구성 속성의 몇 가지입니다.</p>
<ul>
<li><code>connection: ConnectionOptions</code> - Redis 연결을 구성하는 옵션. 자세한 내용은 연결 참조. <a href="https://docs.bullmq.io/guide/connections">↗ Connections</a></li>
<li><code>backendFactory: BullMQBackendFactory</code> - 플러그 가능 백엔드 (예 : PostgreSQL)의 공장 기능. 자세한 내용은 Pluggable 백엔드를 참조하십시오. <a href="#/application/queues#pluggable-backends-postgresql">↗ Pluggable backends</a></li>
<li><code>prefix: string</code> - 모든 큐 키에 대한 접두사 (기본값 <code>bull</code>).</li>
<li>defaultJobOptions: <a href="https://docs.bullmq.io/api/interfaces/v6.DefaultJobOptions.html">DefaultJobOptions</a> - 새로운 일자리의 기본 설정. 자세한 내용은 DefaultJobOptions를 참조하십시오. 이 <code>FlowProducer</code>를 통해 추가 작업에 대한 효과를 가지지 마십시오; 설명에 대한 bullmq #1034을 참조하십시오. <a href="https://github.com/taskforcesh/bullmq/issues/1034">↗ bullmq#1034</a></li>
<li>settings: <a href="https://docs.bullmq.io/api/interfaces/v6.AdvancedRepeatOptions.html">AdvancedRepeatOptions</a> - 반복 가능한 작업을위한 고급 설정. 이들은 일반적으로 변경되지 않아야합니다. 자세한 내용은 AdvancedRepeatOptions를 참조하십시오.</li>
<li><code>extraOptions</code> - 모듈 초기화를위한 추가 옵션. <a href="#/application/queues#manual-registration">수동 등록</a>을 참조하십시오.</li>
</ul>
<p>모든 옵션은 선택 사항입니다. <code>extraOptions</code>과는 BullMQ <code>Queue</code> 생성기로 직접 전달됩니다. 완전한 목록의 <code>Queue</code>Options API 참조를 참조하십시오. <a href="https://docs.bullmq.io/api/interfaces/v6.QueueOptions.html">↗ QueueOptions API reference</a></p>
<p>큐를 등록하려면 <code>BullModule.registerQueue()</code> 동적 모듈을 다음과 같이 가져가십시오.</p>
<pre data-lang="typescript"><code>BullModule.registerQueue({
  name: 'audio',
});</code></pre>
<blockquote>
<p><strong>Hint</strong>는 <code>registerQueue()</code> 메소드에 여러 구성 객체( 별도의 인수)를 전달하여 여러 큐를 만듭니다.</p>
</blockquote>
<p><code>registerQueue()</code> 방법 즉석 및 / 또는 등록 큐. Queues는 같은 자격 증명을 가진 Redis 데이터베이스와 동일한 underlying Redis 데이터베이스에 연결하는 모듈과 프로세스를 통해 공유됩니다. 각 큐는 <code>name</code> 속성에 의해 식별됩니다. 큐 <code>name</code>는 주입 토큰 (컨트롤러 및 프로바이더로 큐를 주입하기위한)과 큐어와 소비자 클래스와 청취자를 연결하는 데 필요한 인수로 두 역할을합니다.</p>
<p>특정 큐에 대한 사전 구성 옵션의 일부를 override 할 수 있습니다. 다음과 같습니다.</p>
<pre data-lang="typescript"><code>BullModule.registerQueue({
  name: 'audio',
  connection: {
    port: 6380,
  },
});</code></pre>
<p>BullMQ는 또한 일 간의 부모-아이 관계를 지원합니다. 이 흐름을 가능하게, 작업은 임의 깊이의 나무의 노드입니다. BullMQ 문서에서 더 많은 것을 배우기 위해 흐름을 참조하십시오. <a href="https://docs.bullmq.io/guide/flows">↗ Flows</a></p>
<p>유량 프로듀서에 등록하려면 <code>registerFlowProducer()</code> 방법을 사용하십시오.</p>
<pre data-lang="typescript"><code>BullModule.registerFlowProducer({
  name: 'flowProducerName',
});</code></pre>
<p>작업이 Redis에서 지속되기 때문에, 각 시간 이름은 즉석 (예를 들어, 앱이 시작하거나 재시작할 때), 이전의 불평한 세션에서 왼쪽으로 어떤 이전 작업을 처리하려고합니다.</p>
<p>각 큐는 하나 또는 많은 생산자, 소비자, 청취자가 있을 수 있습니다. 특정 주문에서 큐에서 작업에 대한 소비자는: FIFO (기본값), LIFO, 또는 우선 순위에 따라. 작업 옵션 섹션은 처리 순서를 제어하는 방법을 설명합니다. <a href="#/application/queues#job-options">↗ job options</a></p>
<h2 id="named-configurations">Named 구성</h2>
<p>queues가 여러 Redis 인스턴스에 연결되면, 지정된 구성으로 기술을 사용할 수 있습니다. 이 기능은 지정된 키에서 여러 구성을 등록 할 수 있으므로 큐 옵션에 표시 할 수 있습니다.</p>
<p>예를 들어, 애플리케이션에 몇 개의 큐에 의해 사용되는 추가 Redis 인스턴스 (기본값에서 출발)가 있기 때문에 다음과 같이 구성을 등록 할 수 있습니다.</p>
<pre data-lang="typescript"><code>BullModule.forRoot('alternative-config', {
  connection: {
    port: 6381,
  },
});</code></pre>
<p>위의 예에서 <code>'alternative-config'</code>은 구성 키입니다 (문자일 수 있습니다).</p>
<p><code>registerQueue()</code> 옵션 객체의 이 구성에 대한 현재 포인트를 지정할 수 있습니다.</p>
<pre data-lang="typescript"><code>BullModule.registerQueue({
  configKey: 'alternative-config',
  name: 'video',
});</code></pre>
<h2 id="pluggable-backends-postgresql">Pluggable 백엔드 (PostgreSQL)</h2>
<p>BullMQ는 사용자 정의 백엔드 공장을 통해 pluggable 저장 백엔드 (PostgreSQL과 같은)를 지원합니다. PostgreSQL 백엔드는 <code>ioredis</code> 대신 <code>pg</code> 패키지 (<code>npm install --save pg</code>)를 필요로 합니다. <code>BullModule.registerQueue()</code>의 <code>BullModule.forRoot()</code> 또는 per-queue에서 <code>backendFactory</code>을 전 세계적으로 구성할 수 있습니다.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { createPostgresBackend } from 'bullmq';

@Module({
  imports: [
    BullModule.forRoot({
      backendFactory: createPostgresBackend,
      connection: {
        host: 'localhost',
        port: 5432,
        user: 'postgres',
        password: 'password',
        database: 'mydb',
        migrate: true,
      },
    }),
  ],
})
export class AppModule {}</code></pre>
<p><code>migrate: true</code>은 시작시 BullMQ의 테이블을 생성하고, <code>bullmq</code> 스키마에서 자신의. 그것없이, 애플리케이션은 아직 가지고 있지 않는 데이터베이스에 실패.</p>
<p>구성 <code>backendFactory</code>은 <code>@Processor()</code> 및 <code>@QueueEventsListener()</code> 노동자 호스트를 포함한 모든 underlying BullMQ 구성 요소 (<code>Queue</code>, <code>Worker</code>, <code>QueueEvents</code> 및 <code>FlowProducer</code>)를 통해 자동으로 전파됩니다.</p>
<h2 id="producers">프로듀서</h2>
<p>작업 제작자는 큐에 작업을 추가합니다. 생산자는 일반적으로 애플리케이션 서비스 (Nest Provider)입니다. 큐에 작업을 추가하려면 먼저 서비스에 큐를 주입하십시오. <a href="#/providers">↗ providers</a></p>
<pre data-lang="typescript"><code>import { Injectable } from '@nestjs/common';
import { Queue } from 'bullmq';
import { InjectQueue } from '@nestjs/bullmq';

@Injectable()
export class AudioService {
  constructor(@InjectQueue('audio') private audioQueue: Queue) {}
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>@InjectQueue()</code> 데코레이터는 <code>registerQueue()</code> 메소드 호출 (예 : <code>'audio'</code>)에서 제공 한 것과 같이 이름을 따서 큐를 식별합니다.</p>
</blockquote>
<p>이제, queue의 <code>add()</code> 메소드를 호출하여 작업을 추가하고, 작업 이름과 사용자 정의 데이터 객체를 전달합니다. 작업 데이터는 Redis에 저장되기 때문에 serializable이어야 합니다. 데이터의 모양은 임의입니다; 당신의 작업의 semantics를 대표하기 위해 그것을 사용합니다. 이름은 소비자가 다른 종류의 일자리를 알 수 있습니다. <a href="#/application/queues#consumers">↗ consumer</a></p>
<pre data-lang="typescript"><code>const job = await this.audioQueue.add('transcode', {
  foo: 'bar',
});</code></pre>
<h2 id="job-options">작업 옵션 설명.</h2>
<p>작업은 추가 옵션이있을 수 있습니다. 작업 데이터 후 <code>Queue.add()</code> 방법의 세 번째 인수로 옵션 객체를 전달합니다. 작업 옵션 중 일부는 다음과 같습니다.</p>
<ul>
<li><code>priority</code>: <code>number</code> - <code>0</code>에서 2,<code>0</code>97,151로 우선 순위. <code>0</code> (기본값)는 명시되지 않는 <code>priority</code>; <code>priority</code>없이 작업은 사전 작업 전에 처리되며 우선 작업 중 낮은 숫자는 먼저 처리됩니다. 우선 순위를 사용하여 성능에 약간의 영향을 미치므로 필요한 경우만 사용하십시오.</li>
<li><code>delay</code>: <code>number</code> - 시간 (밀리 초에서) 이 작업이 처리 될 때까지 기다릴 수. 정확한 지연, 노동자 및 생산자는 그들의 시계 동기화해야 합니다.</li>
<li><code>attempts</code>: <code>number</code> - <code>attempts</code>의 전체 <code>number</code>는 작업을 완료 할 때까지 (기본값 1).</li>
<li><code>backoff</code>: number | <a href="https://docs.bullmq.io/api/interfaces/v6.BackoffOptions.html">BackoffOptions</a> - 작업이 실패하면 자동적인 화물을 위한 백오프 조정. BackoffOptions를 보십시오.</li>
<li><code>lifo</code>: <code>boolean</code> - <code>true</code>가면 왼쪽 대신 큐의 오른쪽 끝에 작업을 추가합니다 (기본 <code>false</code>).</li>
<li><code>jobId</code>: <code>string</code> - 작업 ID를 부여합니다. 기본적으로, 작업 ID는 고유한 정가져오기니다. 이 옵션을 사용한다면 ID를 보장하기 위해 최대입니다. 이미 존재하는 ID와 함께 일.</li>
<li><code>removeOnComplete</code>: <code>boolean | number | KeepJobs</code> - <code>true</code>가면 성공적으로 완료되면 작업을 제거합니다. 수는 유지해야 할 작업이 얼마나 많은지 지정하고 <code>KeepJobs</code> 객체는 최대 연령 및/또는 수를 지정합니다. 기본적으로, 작업은 완료된 설정에 보관됩니다.</li>
<li><code>removeOnFail</code>: <code>boolean | number | KeepJobs</code> - <code>true</code>가면 모든 시도 후 실패할 때 작업을 제거합니다. 번호 또는 <code>KeepJobs</code> 객체는 <code>removeOnComplete</code>로 작동합니다. 기본적으로 작업이 실패한 설정에 유지됩니다.</li>
<li><code>stackTraceLimit</code>: <code>number</code> - 실패한 일을 위해 기록된 더미 추적 선의 <code>number</code>를 제한합니다.</li>
</ul>
<blockquote>
<p><strong>Hint</strong> BullMQ는 더 이상 <code>Queue.add()</code>에서 <code>repeat</code> 옵션을 받아들입니다. 반복적으로 작업을 실행하려면 (예 : cron 패턴에서), <code>Queue#upsertJobScheduler()</code> 방법과 작업 스케줄러를 만듭니다. BullMQ 문서의 작업 스케줄러를 참조하십시오. <a href="https://docs.bullmq.io/guide/job-schedulers">↗ Job Schedulers</a></p>
</blockquote>
<p>다음은 작업 옵션으로 맞춤 작업의 몇 가지 예입니다.</p>
<p><code>delay</code>에 작업의 시작, <code>delay</code> 속성을 사용합니다.</p>
<pre data-lang="typescript"><code>const job = await this.audioQueue.add(
  'transcode',
  {
    foo: 'bar',
  },
  { delay: 3000 }, // 3 seconds delayed
);</code></pre>
<p>큐 (즉, <strong>LIFO</strong>로 처리, 첫 번째 아웃)의 오른쪽 끝에 작업을 추가하려면 <code>lifo</code> 속성을 <code>true</code>로 설정합니다.</p>
<pre data-lang="typescript"><code>const job = await this.audioQueue.add(
  'transcode',
  {
    foo: 'bar',
  },
  { lifo: true },
);</code></pre>
<p>직업을 우선 순위로, <code>priority</code> 속성을 사용합니다.</p>
<pre data-lang="typescript"><code>const job = await this.audioQueue.add(
  'transcode',
  {
    foo: 'bar',
  },
  { priority: 2 },
);</code></pre>
<p>옵션의 전체 목록의 경우, <a href="https://docs.bullmq.io/api/types/v6.JobsOptions.html">JobsOptions</a> 및 <a href="https://docs.bullmq.io/api/interfaces/v6.BaseJobOptions.html">BaseJobOptions</a> API 참조를 참조하십시오.</p>
<h2 id="consumers">소비자</h2>
<p>소비자는 큐에 추가된 작업이 처리하는 클래스 정의 방법이며, 큐에 이벤트를 듣거나 둘 다. <code>@Processor()</code> 데코레이터를 사용하여 소비자 클래스를 결정하십시오.</p>
<pre data-lang="typescript"><code>import { Processor } from '@nestjs/bullmq';

@Processor('audio')
export class AudioConsumer {}</code></pre>
<blockquote>
<p><strong>Hint</strong> Consumers는 <code>providers</code>로 등록해야 하며 <code>@nestjs/bullmq</code> 패키지는 픽업할 수 있습니다.</p>
</blockquote>
<p>데코레이터의 문자열 인수 (예 : <code>'audio'</code>)는 클래스와 연관 할 수 있는 큐의 이름입니다. 소비자 클래스는 <code>WorkerHost</code>을 확장하고 <code>process()</code> 방법을 구현해야 합니다.</p>
<pre data-lang="typescript"><code>import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';

@Processor('audio')
export class AudioConsumer extends WorkerHost {
  async process(job: Job&lt;any, any, string&gt;): Promise&lt;any&gt; {
    let progress = 0;
    for (let i = 0; i &lt; 100; i++) {
      await doSomething(job.data);
      progress += 1;
      await job.updateProgress(progress);
    }
    return {};
  }
}</code></pre>
<p>노동자가 아이들일 때마다 <code>process()</code> 방법은 호출되며 큐에서 처리하는 작업이 있습니다. <code>job</code> 객체를 유일한 인수로 받습니다. <code>job</code> 객체에 저장되어 나중에 액세스 할 수 있습니다. 예를 들어 <code>completed</code> 이벤트의 청취자.</p>
<p><code>Job</code> 객체는 여러 가지 방법이있어 국가와 상호 작용 할 수 있습니다. 예를 들어 위의 코드는 <code>updateProgress()</code> 메소드를 사용하여 작업의 진행 상황을 업데이트합니다. 완전한 목록에 대한 <code>Job</code> API 참조를 참조하십시오. <a href="https://docs.bullmq.io/api/classes/v6.Job.html">↗ Job API reference</a></p>
<p>Bull에서는 <code>name</code>을 <code>@Process()</code> 데코레이터로 전달하여 특정 유형 (특히 <code>name</code>)의 작업 만 처리 할 수 있다고 지적 할 수 있습니다.</p>
<blockquote>
<p>이 경고는 BullMQ와 함께 작동하지 않습니다. BullMQ 접근 방식을 읽어보십시오.</p>
</blockquote>
<pre data-lang="typescript"><code>@Process('transcode')
async transcode(job: Job&lt;unknown&gt;) { ... }</code></pre>
<p>BullMQ는 혼란을 초래하기 때문에이 행동을 지원하지 않습니다. 대신, 다른 서비스 또는 논리를 호출하는 작업 이름의 <code>switch</code> 문을 사용합니다.</p>
<pre data-lang="typescript"><code>import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';

@Processor('audio')
export class AudioConsumer extends WorkerHost {
  async process(job: Job&lt;any, any, string&gt;): Promise&lt;any&gt; {
    switch (job.name) {
      case 'transcode': {
        let progress = 0;
        for (let i = 0; i &lt; 100; i++) {
          await doSomething(job.data);
          progress += 1;
          await job.updateProgress(progress);
        }
        return {};
      }
      case 'concatenate': {
        await doSomeLogic2();
        break;
      }
    }
  }
}</code></pre>
<p>이것은 BullMQ 문서의 이름의 프로세서 섹션에서 덮여있다. <a href="https://docs.bullmq.io/patterns/named-processor">↗ named processor</a></p>
<h2 id="request-scoped-consumers">Request-scoped 소비자</h2>
<p>소비자가 요청을 받지 못하면 (<a href="#/fundamentals/injection-scopes#provider-scope">주입 범위</a>를 참조), 클래스의 새로운 인스턴스는 각 직업에 독점적으로 만들어집니다. 인스턴스는 작업이 완료된 후 쓰레기 수집됩니다.</p>
<pre data-lang="typescript"><code>@Processor({
  name: 'audio',
  scope: Scope.REQUEST,
})</code></pre>
<p>요청시경우 소비자 클래스는 역동적으로 적이고 범위가 단일 작업으로, <code>JOB_REF</code> 토큰을 사용하여 생성기를 통해 현재 작업을 주입 할 수 있습니다.</p>
<pre data-lang="typescript"><code>constructor(@Inject(JOB_REF) jobRef: Job) {
  console.log(jobRef);
}</code></pre>
<blockquote>
<p><code>JOB_REF</code> 토큰은 <code>@nestjs/bullmq</code> 패키지에서 가져오기됩니다.</p>
</blockquote>
<h2 id="event-listeners">Event listeners</h2>
<p>BullMQ는 큐 및/또는 작업 상태 변경이 발생할 때 이벤트의 집합을 방출합니다. <code>@OnWorkerEvent(event)</code> 데코레이터를 사용하여 노동자 수준에서 이러한 이벤트에 가입하거나 전용 청취 클래스와 <code>@OnQueueEvent(event)</code> 데코레이터를 사용하여 큐 레벨에서 구독 할 수 있습니다.</p>
<p>노동자 행사는 소비자 등급 (즉, <code>@Processor()</code> 데코레이터로 장식 된 클래스 내에서)에 선언해야 합니다. 이벤트를 듣고 싶은 이벤트를 가진 <code>@OnWorkerEvent(event)</code> 데코레이터를 사용하십시오. 예를 들어, 작업이 <code>audio</code> 큐의 활성 상태에 입력 할 때 방출 된 이벤트를 듣고 다음 구성을 사용하십시오. <a href="#/application/queues#consumers">↗ consumer</a></p>
<pre data-lang="typescript"><code>import { Processor, WorkerHost, OnWorkerEvent } from '@nestjs/bullmq';
import { Job } from 'bullmq';

@Processor('audio')
export class AudioConsumer extends WorkerHost {
  @OnWorkerEvent('active')
  onActive(job: Job) {
    console.log(
      \`Processing job \${job.id} of type \${job.name} with data \${job.data}...\`,
    );
  }

  // ...
}</code></pre>
<p>workerListener 인터페이스의 속성으로 작업자 이벤트와 인수의 전체 목록이 가능합니다. <a href="https://docs.bullmq.io/api/interfaces/v6.WorkerListener.html">↗ WorkerListener</a></p>
<p>큐 이벤트 청취자는 <code>@QueueEventsListener(queue)</code> 데코레이터를 사용해야하며 <code>@nestjs/bullmq</code>에서 제공하는 <code>QueueEventsHost</code> 클래스를 확장해야 합니다. 이벤트를 듣고 싶은 이벤트를 가진 <code>@OnQueueEvent(event)</code> 데코레이터를 사용하십시오. 예를 들어, 작업이 <code>audio</code> 큐의 활성 상태에 입력 할 때 방출 된 이벤트를 듣고 다음 구성을 사용하십시오.</p>
<pre data-lang="typescript"><code>import {
  QueueEventsHost,
  QueueEventsListener,
  OnQueueEvent,
} from '@nestjs/bullmq';

@QueueEventsListener('audio')
export class AudioEventsListener extends QueueEventsHost {
  @OnQueueEvent('active')
  onActive(job: { jobId: string; prev?: string }) {
    console.log(\`Processing job \${job.jobId}...\`);
  }

  // ...
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Queue 이벤트 청취자는 <code>providers</code>로 등록해야하므로 <code>@nestjs/bullmq</code> 패키지가 픽업 할 수 있습니다.</p>
</blockquote>
<p>queue 이벤트의 전체 목록과 인수는 <a href="https://docs.bullmq.io/api/interfaces/v6.QueueEventsListener.html">QueueEventsListener</a> 인터페이스의 속성으로 사용할 수 있습니다.</p>
<h2 id="queue-management">Queue 관리</h2>
<p><code>Queue</code>s는 다양한 국가에서 작업의 수를 검색하고 재채팅, 재채팅 등의 관리 기능을 위한 API를 가지고 있습니다. 전체 API에 대한 <code>Queue</code> API 참조를 참조하십시오. <code>Queue</code> 객체에 직접 이러한 메소드를 호출하여 일시 중지 및 이력서 예제에서 다음과 같이 표시됩니다. <a href="https://docs.bullmq.io/api/classes/v6.Queue.html">↗ Queue API reference</a></p>
<p><code>pause()</code> 메소드를 사용하여 큐를 일시 중지합니다. 일시적으로 큐는 이력서까지 새로운 작업을 처리하지 않지만 이미 처리 된 작업을 계속할 때까지.</p>
<pre data-lang="typescript"><code>await audioQueue.pause();</code></pre>
<p>일시적으로 사용 가능한 큐를 재개하려면 <code>resume()</code> 메소드를 다음과 같이 사용하십시오.</p>
<pre data-lang="typescript"><code>await audioQueue.resume();</code></pre>
<h2 id="observing-queues-in-production">생산에 큐를 관찰</h2>
<p>Queues는 HTTP 엔드포인트가 하지 않는 방식으로 실패합니다. 작업은 임의 사용자에 상태 코드를 반환하지 않습니다. 그것은 조용히, 세 번, 백 오프와, 그리고 단지 symptom은 결코 일어난 그 뭔가 다운스트림이다. 따라서 "이 큐가 유지되었는지?"라고하는 두 가지 질문과 "모든 일에 실행되는지?", 소비자의 자신의 로그는 그들 중 하나에 응답 할 수 없습니다.</p>
<p><a href="https://www.observe.nestjs.com/">NestJS Observe</a> instrument queue consumer는 자동으로, 동일한 방법 도구 컨트롤러: <code>@Processor()</code> 클래스와 핸들러는 작업으로 인식되므로 수동 스팬 배선이 필요하지 않습니다.</p>
<ul>
<li><strong>대기 시간이 실행 시간에서 별도로 측정됩니다.</strong> 실행하는 데 200ms를 걸리는 작업이지만 4 분 동안 큐에 앉아있는 작업은 느린 핸들러가 아니라 용량 문제입니다. 두 숫자는 측에 의해 보고됩니다, 그래서 당신은 당신이 가지고 있는 것을 말할 수 있습니다.</li>
<li><strong>런치 및 장애 이유가 기록됩니다.</strong> 당신은 시도에 성공했다 3 오히려 "극"과 "quietly degrading"의 차이를 볼 수 있습니다 성공보다 오히려.</li>
<li><strong>Silence는 경고합니다.</strong> 일 침묵 규칙은 당신이 선택하는 포용력 보다는 더 긴 보고하지 않는 지명한 일 때 불을 칩니다. 그것은 당신이 발견하는 방법 밤 청구 소비자가 밤에 실행 중지, 오히려 달의 끝보다.</li>
</ul>
<p>실패한 요청으로 같은 오류 카드를 수행 : 소스 라인과 해결 된 스택 추적, 실행 중에 기록 된 로그, 그리고 작업이 threw 전에 무슨 일이 있었는지 폭포. 설정에 대한 <a href="#/observability/overview">Observability</a> 챕터를 참조하십시오.</p>
<h2 id="separate-processes">별도의 프로세스</h2>
<p>작업 핸들러는 별도의 (공용) 프로세스에서 실행할 수 있습니다 (BioMQ 문서의 Sandboxed 프로세서 참조). 이 몇 가지 장점이 있습니다. <a href="https://docs.bullmq.io/guide/workers/sandboxed-processors">↗ Sandboxed processors</a></p>
<ul>
<li>이 과정은 샌드 박스, 그래서 충돌하면 노동자는 영향을 미치지 않습니다.</li>
<li>큐에 영향을 미치지 않고 코드를 차단할 수 있습니다 (작업은 멈춰서는 안됩니다).</li>
<li>멀티 코어 CPU의 더 나은 활용.</li>
<li>Redis에 연결.</li>
</ul>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { join } from 'node:path';

@Module({
  imports: [
    BullModule.registerQueue({
      name: 'audio',
      processors: [join(import.meta.dirname, 'processor.js')],
    }),
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p>경고 기능이 위조된 과정에서 실행되기 때문에, 의존성 주입 (그리고 IoC 콘테이너)는 유효하지 않습니다. 프로세서 함수는 (또는 create) 모든 인스턴스를 외부 의존성의 필요로 합니다.</p>
</blockquote>
<h2 id="async-configuration">비동기 설정</h2>
<p><code>bullmq</code> 옵션이 기본적으로 대신 사용할 수 있습니다. 이 경우 <code>forRootAsync()</code> 메소드를 사용하여 동기화 구성을 처리하는 여러 가지 방법을 제공합니다. 마찬가지로, queue 옵션을 비동기적으로 통과하려면 <code>registerQueueAsync()</code> 방법을 사용하십시오.</p>
<p>1개의 접근은 공장 기능을 이용하는 것입니다:</p>
<pre data-lang="typescript"><code>BullModule.forRootAsync({
  useFactory: () =&gt; ({
    connection: {
      host: 'localhost',
      port: 6379,
    },
  }),
});</code></pre>
<p>공장은 다른 비동기 프로바이더 (예를들면 <code>async</code>이 될 수 있으며 <code>inject</code>를 통해 <code>inject</code> 의존도가 될 수 있습니다)와 같은 행동합니다. <a href="#/fundamentals/async-providers">↗ asynchronous provider</a></p>
<pre data-lang="typescript"><code>BullModule.forRootAsync({
  imports: [ConfigModule],
  useFactory: async (configService: ConfigService) =&gt; ({
    connection: {
      host: configService.get('QUEUE_HOST'),
      port: configService.get('QUEUE_PORT'),
    },
  }),
  inject: [ConfigService],
});</code></pre>
<p>또는 <code>useClass</code> 문법을 사용할 수 있습니다.</p>
<pre data-lang="typescript"><code>BullModule.forRootAsync({
  useClass: BullConfigService,
});</code></pre>
<p><code>BullModule</code> 내부 <code>BullConfigService</code>을 즉시 구현하고 <code>createSharedConfiguration()</code>를 호출하여 옵션 객체를 제공하기 위해 사용합니다. <code>BullConfigService</code>은 <code>SharedBullConfigurationFactory</code> 인터페이스를 구현하는 데있어 다음과 같습니다.</p>
<pre data-lang="typescript"><code>@Injectable()
class BullConfigService implements SharedBullConfigurationFactory {
  createSharedConfiguration(): BullRootModuleOptions {
    return {
      connection: {
        host: 'localhost',
        port: 6379,
      },
    };
  }
}</code></pre>
<p><code>BullModule</code> 내부 <code>BullConfigService</code>을 생성하는 대신 다른 모듈에서 가져오기 된 프로바이더를 재사용하려면 <code>useExisting</code> 구문을 사용하십시오.</p>
<pre data-lang="typescript"><code>BullModule.forRootAsync({
  imports: [ConfigModule],
  useExisting: ConfigService,
});</code></pre>
<p>이 구조는 <code>useClass</code>과 같은 중요한 차이점을 사용합니다. <code>BullModule</code>는 새로운 것을 즉시하는 대신 기존 <code>ConfigService</code>를 재사용하기 위해 가져오기 된 모듈을 봅니다.</p>
<p>마찬가지로, 동시에 큐 옵션을 통과하려면 <code>registerQueueAsync()</code> 방법을 사용합니다. 공장 기능 밖에 <code>name</code> 속성을 지정하십시오.</p>
<pre data-lang="typescript"><code>BullModule.registerQueueAsync({
  name: 'audio',
  useFactory: () =&gt; ({
    connection: {
      host: 'localhost',
      port: 6379,
    },
  }),
});</code></pre>
<h2 id="manual-registration">수동 등록</h2>
<p>기본적으로 <code>BullModule</code>은 <code>onModuleInit</code> Lifecycle Hook에서 BullMQ 구성 요소(queues, Processors, event listener services)를 자동으로 등록합니다. 어떤 경우,이 행동은 당신이 원하는 것은 아닙니다. 자동 등록을 방지하려면 <code>manualRegistration</code>를 <code>BullModule</code>에서 활성화하십시오.</p>
<pre data-lang="typescript"><code>BullModule.forRoot({
  extraOptions: {
    manualRegistration: true,
  },
});</code></pre>
<p>수동으로 이러한 구성 요소를 등록하려면 <code>BullRegistrar</code>을 주입하고 <code>register()</code> 방법, <code>onModuleInit()</code> 또는 <code>onApplicationBootstrap()</code> 수명주기 후크 내에서 이상으로 호출하십시오.</p>
<pre data-lang="typescript"><code>import { Injectable, OnModuleInit } from '@nestjs/common';
import { BullRegistrar } from '@nestjs/bullmq';

@Injectable()
export class AudioService implements OnModuleInit {
  constructor(private bullRegistrar: BullRegistrar) {}

  onModuleInit() {
    if (yourConditionHere) {
      this.bullRegistrar.register();
    }
  }
}</code></pre>
<p><code>BullRegistrar#register()</code>을 호출 할 때까지, 불MQ 구성 요소 작업이 수행되지 않는, 어떤 작업이 처리되지 않습니다.</p>
<h2 id="bull-installation">Bull 설치</h2>
<blockquote>
<p>참고 BullMQ를 사용한다면, 이 섹션을 건너고 그 중 하나를 건너 뛰십시오.</p>
</blockquote>
<p>Bull를 사용하기 시작하려면 필수 종속을 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm install --save @nestjs/bull bull</code></pre>
<p>설치 프로세스가 완료되면 <code>BullModule</code>을 루트 <code>AppModule</code>로 가져갑니다.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';

@Module({
  imports: [
    BullModule.forRoot({
      redis: {
        host: 'localhost',
        port: 6379,
      },
    }),
  ],
})
export class AppModule {}</code></pre>
<p><code>forRoot()</code> 메소드는 <code>bull</code> 구성 객체를 등록하여 애플리케이션 사용 (그렇지 않은 경우)에 등록 된 모든 큐를 등록합니다. 구성 객체는 다음과 같은 속성 (모든 옵션)로 구성됩니다.</p>
<ul>
<li>limiter: <a href="https://github.com/OptimalBits/bull/blob/master/REFERENCE.md#queue">RateLimiter</a> - 큐의 작업이 처리되는 비율을 제어하는 옵션. 자세한 내용은 RateLimiter를 참조하십시오.</li>
<li>redis: <a href="https://github.com/OptimalBits/bull/blob/master/REFERENCE.md#queue">RedisOpts</a> - Redis 연결을 구성하는 옵션. 자세한 내용은 RedisOpts를 참조하십시오.</li>
<li><code>prefix: string</code> - 모든 큐 키에 대한 접두사.</li>
<li>defaultJobOptions: <a href="https://github.com/OptimalBits/bull/blob/master/REFERENCE.md#queueadd">JobOpts</a> - 새로운 일자리의 기본 설정을 제어하는 옵션. 자세한 내용은 JobOpts를 참조하십시오.</li>
<li>settings: <a href="https://github.com/OptimalBits/bull/blob/master/REFERENCE.md#queue">AdvancedSettings</a> - 고급 큐 설정. 이들은 일반적으로 변경되지 않습니다. 자세한 내용은 고급 설정 참조.</li>
</ul>
<p>이 옵션은 Bull <code>Queue</code> 생성기로 직접 전달됩니다. 세부 사항에 대한 Bull 참조의 <code>Queue</code> 섹션을 참조하십시오. <a href="https://github.com/OptimalBits/bull/blob/master/REFERENCE.md#queue">↗ Queue section of the Bull reference</a></p>
<p>큐를 등록하려면 <code>BullModule.registerQueue()</code> 동적 모듈을 다음과 같이 가져가십시오.</p>
<pre data-lang="typescript"><code>BullModule.registerQueue({
  name: 'audio',
});</code></pre>
<blockquote>
<p><strong>Hint</strong>는 <code>registerQueue()</code> 메소드에 여러 구성 객체( 별도의 인수)를 전달하여 여러 큐를 만듭니다.</p>
</blockquote>
<p><code>registerQueue()</code> 방법 즉석 및 / 또는 등록 큐. Queues는 같은 자격 증명을 가진 Redis 데이터베이스와 동일한 underlying Redis 데이터베이스에 연결하는 모듈과 프로세스를 통해 공유됩니다. 각 큐는 <code>name</code> 속성에 의해 식별됩니다. 큐 <code>name</code>는 주입 토큰 (컨트롤러 및 프로바이더로 큐를 주입하기위한)과 큐어와 소비자 클래스와 청취자를 연결하는 데 필요한 인수로 두 역할을합니다.</p>
<p>특정 큐에 대한 사전 구성 옵션의 일부를 override 할 수 있습니다. 다음과 같습니다.</p>
<pre data-lang="typescript"><code>BullModule.registerQueue({
  name: 'audio',
  redis: {
    port: 6380,
  },
});</code></pre>
<p>작업이 Redis에서 지속되기 때문에, 각 시간 이름은 즉석 (예를 들어, 앱이 시작하거나 재시작할 때), 이전의 불평한 세션에서 왼쪽으로 어떤 이전 작업을 처리하려고합니다.</p>
<p>각 큐는 하나 또는 많은 생산자, 소비자, 청취자가 있을 수 있습니다. 특정 주문에서 큐에서 작업에 대한 소비자는: FIFO (기본값), LIFO, 또는 우선 순위에 따라. 작업 옵션 섹션은 처리 순서를 제어하는 방법을 설명합니다. <a href="#/application/queues#job-options">↗ job options</a></p>
<h2 id="named-configurations-1">Named 구성</h2>
<p>queues가 여러 Redis 인스턴스에 연결되면, 지정된 구성으로 기술을 사용할 수 있습니다. 이 기능은 지정된 키에서 여러 구성을 등록 할 수 있으므로 큐 옵션에 표시 할 수 있습니다.</p>
<p>예를 들어, 애플리케이션에 몇 개의 큐에 의해 사용되는 추가 Redis 인스턴스 (기본값에서 출발)가 있기 때문에 다음과 같이 구성을 등록 할 수 있습니다.</p>
<pre data-lang="typescript"><code>BullModule.forRoot('alternative-config', {
  redis: {
    port: 6381,
  },
});</code></pre>
<p>위의 예에서 <code>'alternative-config'</code>은 구성 키입니다 (문자일 수 있습니다).</p>
<p><code>registerQueue()</code> 옵션 객체의 이 구성에 대한 현재 포인트를 지정할 수 있습니다.</p>
<pre data-lang="typescript"><code>BullModule.registerQueue({
  configKey: 'alternative-config',
  name: 'video',
});</code></pre>
<h2 id="producers-1">프로듀서</h2>
<p>작업 제작자는 큐에 작업을 추가합니다. 생산자는 일반적으로 애플리케이션 서비스 (Nest Provider)입니다. 큐에 작업을 추가하려면 먼저 서비스에 큐를 주입하십시오. <a href="#/providers">↗ providers</a></p>
<pre data-lang="typescript"><code>import { Injectable } from '@nestjs/common';
import type { Queue } from 'bull';
import { InjectQueue } from '@nestjs/bull';

@Injectable()
export class AudioService {
  constructor(@InjectQueue('audio') private audioQueue: Queue) {}
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>@InjectQueue()</code> 데코레이터는 <code>registerQueue()</code> 메소드 호출 (예 : <code>'audio'</code>)에서 제공 한 것과 같이 이름을 따서 큐를 식별합니다.</p>
</blockquote>
<p>이제, queue의 <code>add()</code> 메소드를 호출하여 작업을 추가하여 사용자 정의 데이터 객체를 전달합니다. 작업 데이터는 Redis에 저장되기 때문에 serializable이어야 합니다. 데이터의 모양은 임의입니다; 당신의 작업의 semantics를 대표하기 위해 그것을 사용합니다.</p>
<pre data-lang="typescript"><code>const job = await this.audioQueue.add({
  foo: 'bar',
});</code></pre>
<h2 id="named-jobs">Named 작업</h2>
<p>작업은 이름을 가질 수 있습니다. 이것은 주어진 이름과 작업만을 처리하는 전문 소비자를 만들 수 있습니다. <a href="#/application/queues#consumers">↗ consumers</a></p>
<pre data-lang="typescript"><code>const job = await this.audioQueue.add('transcode', {
  foo: 'bar',
});</code></pre>
<blockquote>
<p>이 문서는 저작권법에 따라 무단 전재를 금합니다. 무단 전재 및 재배포 금지는 저작권법의 보호를 받습니다. 소비자가 선택한 작업에 대한 자세한 정보를 확인하세요. <a href="#/application/queues#consumers">↗ consumers</a></p>
</blockquote>
<h2 id="job-options-1">작업 옵션 설명.</h2>
<p>작업은 추가 옵션이있을 수 있습니다. <code>Queue.add()</code> 방법의 작업 데이터 후 옵션 객체를 통과하십시오. 작업 옵션은 다음과 같습니다.</p>
<ul>
<li><code>priority</code>: <code>number</code> - 선택적인 <code>priority</code> 가치. 최대 1 (최고 <code>priority</code>)에서 MAX_INT (최고 <code>priority</code>)에 범위. 우선 순위를 사용하여 성과에 약간 충격이, 그래서 주의로 그(것)들을 사용하십시오.</li>
<li><code>delay</code>: <code>number</code> - 시간 (밀리 초에서) 이 작업이 처리 될 때까지 기다릴 수. 정확한 지연을 위해, 서버와 클라이언트 모두는 그들의 시계 동기화되어야한다.</li>
<li><code>attempts</code>: <code>number</code> - <code>attempts</code>의 전체 <code>number</code>가 완료 될 때까지 작업을 시도합니다.</li>
<li><code>repeat</code>: <a href="https://github.com/OptimalBits/bull/blob/master/REFERENCE.md#queueadd">RepeatOpts</a> - 클론 사양에 따라 작업을 반복합니다. <code>RepeatOpts</code>를 참조하십시오.</li>
<li><code>backoff</code>: number | <a href="https://github.com/OptimalBits/bull/blob/master/REFERENCE.md#queueadd">BackoffOpts</a> - 작업이 실패하면 자동적인 화물을 위한 백오프 조정. BackoffOpts를 보십시오.</li>
<li><code>lifo</code>: <code>boolean</code> - <code>true</code>가면 왼쪽 대신 큐의 오른쪽 끝에 작업을 추가합니다 (기본 <code>false</code>).</li>
<li><code>timeout</code>: <code>number</code> - <code>timeout</code> 오류가 발생한 후 밀리 초의 <code>number</code>.</li>
<li><code>jobId</code>: <code>number | string</code> - 작업 ID를 부여합니다. 기본적으로, 작업 ID는 고유한 정가져오기니다. 이 옵션을 사용한다면 ID를 보장하기 위해 최대입니다. 이미 존재하는 ID와 함께 일.</li>
<li><code>removeOnComplete</code>: <code>boolean | number</code> - <code>true</code>가 성공적으로 완료되면 작업을 제거하십시오. 많은 작업을 계속하는 방법을 지정합니다. 기본적으로 작업이 완료된 설정에 보관됩니다.</li>
<li><code>removeOnFail</code>: <code>boolean | number</code> - <code>true</code>가면 모든 시도 후 실패할 때 작업을 제거합니다. 숫자는 유지해야 할 작업들을 지정합니다. 기본적으로 작업은 실패한 설정에 보관됩니다.</li>
<li><code>stackTraceLimit</code>: <code>number</code> - 실패한 일을 위해 기록된 더미 추적 선의 <code>number</code>를 제한합니다.</li>
</ul>
<p>다음은 작업 옵션으로 맞춤 작업의 몇 가지 예입니다.</p>
<p><code>delay</code>에 작업의 시작, <code>delay</code> 속성을 사용합니다.</p>
<pre data-lang="typescript"><code>const job = await this.audioQueue.add(
  {
    foo: 'bar',
  },
  { delay: 3000 }, // 3 seconds delayed
);</code></pre>
<p>큐 (즉, <strong>LIFO</strong>로 처리, 첫 번째 아웃)의 오른쪽 끝에 작업을 추가하려면 <code>lifo</code> 속성을 <code>true</code>로 설정합니다.</p>
<pre data-lang="typescript"><code>const job = await this.audioQueue.add(
  {
    foo: 'bar',
  },
  { lifo: true },
);</code></pre>
<p>직업을 우선 순위로, <code>priority</code> 속성을 사용합니다.</p>
<pre data-lang="typescript"><code>const job = await this.audioQueue.add(
  {
    foo: 'bar',
  },
  { priority: 2 },
);</code></pre>
<h2 id="consumers-1">소비자</h2>
<p>소비자는 큐에 추가된 작업이 처리하는 클래스 정의 방법이며, 큐에 이벤트를 듣거나 둘 다. <code>@Processor()</code> 데코레이터를 사용하여 소비자 클래스를 결정하십시오.</p>
<pre data-lang="typescript"><code>import { Processor } from '@nestjs/bull';

@Processor('audio')
export class AudioConsumer {}</code></pre>
<blockquote>
<p><strong>Hint</strong> Consumers는 <code>providers</code>로 등록해야 하며 <code>@nestjs/bull</code> 패키지는 픽업할 수 있습니다.</p>
</blockquote>
<p>decorator의 문자열 인수 (예를 들어, <code>'audio'</code>)는 클래스 메소드와 연관시키는 큐의 이름입니다.</p>
<p>소비자 등급 내에서, <code>@Process()</code> 데코레이터와 핸들러 방법을 장식하여 작업 핸들러를 선언합니다.</p>
<pre data-lang="typescript"><code>import { Processor, Process } from '@nestjs/bull';
import type { Job } from 'bull';

@Processor('audio')
export class AudioConsumer {
  @Process()
  async transcode(job: Job&lt;unknown&gt;) {
    let progress = 0;
    for (let i = 0; i &lt; 100; i++) {
      await doSomething(job.data);
      progress += 1;
      await job.progress(progress);
    }
    return {};
  }
}</code></pre>
<p>장식 된 방법 (예 : <code>transcode()</code>)는 노동자가 아이들레일 때 호출되며 큐에 처리하는 작업이 있습니다. <code>job</code> 객체를 유일한 인수로 받습니다. <code>job</code> 객체에 저장되어 나중에 액세스 할 수 있습니다. 예를 들어 <code>completed</code> 이벤트의 청취자.</p>
<p><code>Job</code> 객체는 여러 가지 방법이있어 국가와 상호 작용 할 수 있습니다. 예를 들어 위의 코드는 <code>progress()</code> 메소드를 사용하여 작업의 진행 상황을 업데이트합니다. 완전한 <code>Job</code> API를 위한 Bull 참고의 <code>Job</code> 섹션를 보십시오. <a href="https://github.com/OptimalBits/bull/blob/master/REFERENCE.md#job">↗ Job section of the Bull reference</a></p>
<p><code>name</code>을 <code>@Process()</code> 데코레이터로 전달하여 특정 유형 (특히 <code>name</code>)의 작업 만 처리 할 수 있습니다. 소비자 클래스는 여러 <code>@Process()</code> 핸들러가 있으며, 각 작업 유형 (<code>name</code>)에 대해 하나씩 가능합니다. 작업 이름을 사용할 때, 각 <code>name</code>에 대한 핸들러가 있는지 확인하십시오.</p>
<pre data-lang="typescript"><code>@Process('transcode')
async transcode(job: Job&lt;unknown&gt;) { ... }</code></pre>
<blockquote>
<p>경고 같은 큐에 대한 여러 소비자를 정의 할 때, <code>@Process({ concurrency: 1 })</code>의 <code>concurrency</code> 옵션은 영향을받지 않습니다. 최소 <code>concurrency</code>은 정의된 소비자의 수에 해당합니다. <code>@Process()</code> 핸들러가 다른 이름을 사용하여 작업 이름을 처리하는 경우에도 적용됩니다.</p>
</blockquote>
<h2 id="request-scoped-consumers-1">Request-scoped 소비자</h2>
<p>소비자가 요청을 받지 못하면 (<a href="#/fundamentals/injection-scopes#provider-scope">주입 범위</a>를 참조), 클래스의 새로운 인스턴스는 각 직업에 독점적으로 만들어집니다. 인스턴스는 작업이 완료된 후 쓰레기 수집됩니다.</p>
<pre data-lang="typescript"><code>@Processor({
  name: 'audio',
  scope: Scope.REQUEST,
})</code></pre>
<p>요청시경우 소비자 클래스는 역동적으로 적이고 범위가 단일 작업으로, <code>JOB_REF</code> 토큰을 사용하여 생성기를 통해 현재 작업을 주입 할 수 있습니다.</p>
<pre data-lang="typescript"><code>constructor(@Inject(JOB_REF) jobRef: Job) {
  console.log(jobRef);
}</code></pre>
<blockquote>
<p><code>JOB_REF</code> 토큰은 <code>@nestjs/bull</code> 패키지에서 가져오기됩니다.</p>
</blockquote>
<h2 id="event-listeners-1">Event listeners</h2>
<p>Bull는 큐 및 / 또는 작업 상태 변경이 발생할 때 이벤트 세트를 방출합니다. <code>@nestjs/bull</code> 패키지는 표준 이벤트의 핵심 세트에 가입 할 수 있는 데코레이터의 세트를 내보내기합니다.</p>
<p>이벤트 청취자는 <code>@Processor()</code> 데코레이터로 장식 된 클래스 내에서 소비자 클래스 (즉,) 내에서 선언해야 합니다. 이벤트를 듣고, 아래 표에서 데코레이터 중 하나를 사용하여 이벤트에 대한 핸들러를 선언합니다. 예를 들어, 작업이 <code>audio</code> 큐의 활성 상태에 입력 할 때 방출 된 이벤트를 듣고 다음 구성을 사용하십시오. <a href="#/application/queues#consumers">↗ consumer</a></p>
<pre data-lang="typescript"><code>import { Processor, Process, OnQueueActive } from '@nestjs/bull';
import type { Job } from 'bull';

@Processor('audio')
export class AudioConsumer {

  @OnQueueActive()
  onActive(job: Job) {
    console.log(
      \`Processing job \${job.id} of type \${job.name} with data \${job.data}...\`,
    );
  }
  ...</code></pre>
<p>Bull는 분산 (다중 양극) 환경에서 작동하기 때문에, 그것은 이벤트 로컬의 개념을 정의합니다. 이벤트는 단일 프로세스 내에서 완전히 트리거 될 수 있습니다, 또는 다른 프로세스에서 공유 큐에. 행동이나 국가 변경이 로컬 프로세스에서 큐에 트리거 될 때 로컬 이벤트가 생성됩니다. 다른 말에서는, 당신의 사건 생산자와 소비자가 단일 과정에 국부적으로 때, 큐에 일어나는 모든 사건은 국부적으로 입니다.</p>
<p>여러 프로세스를 통해 큐가 공유될 때, 글로벌 이벤트가 재생됩니다. 다른 프로세스에 의해 트리거 된 이벤트 알림을 수신하는 한 프로세스의 청취자에 대한, 그것은 글로벌 이벤트에 등록해야 합니다.</p>
<p>Event Handlers는 해당 이벤트가 방출될 때마다 호출됩니다. 각 핸들러는 아래 표에 표시된 서명으로 호출되며, 해당 이벤트에 대한 정보를 제공합니다. 로컬 및 글로벌 이벤트 핸들러 시그니처의 한 가지 주요 차이점은 테이블 아래 논의됩니다.</p>
<table>
<tr>
<th>Local Event listeners</th>
<th>글로벌 이벤트 청취자</th>
<th>Handler 메서드 서명을 설명합니다 / 불일 때.</th>
</tr>
<tr>
<td><code>@OnQueueError()</code></td><td><code>@OnGlobalQueueError()</code></td><td><code>handler(error: Error)</code> - <code>error</code>가 발생했습니다. <code>error</code>는 <code>error</code> 트리거를 포함합니다.</td>
</tr>
<tr>
<td><code>@OnQueueWaiting()</code></td><td><code>@OnGlobalQueueWaiting()</code></td><td><code>handler(jobId: number | string)</code> - 작업이 곧 노동자가 속해지기 때문에 처리 될 기다리고 있습니다. <code>jobId</code>는이 상태를 입력 한 작업의 ID를 포함합니다.</td>
</tr>
<tr>
<td><code>@OnQueueActive()</code></td><td><code>@OnGlobalQueueActive()</code></td><td><code>handler(job: Job)</code> - 직업 <code>job</code>는 시작되었습니다.</td>
</tr>
<tr>
<td><code>@OnQueueStalled()</code></td><td><code>@OnGlobalQueueStalled()</code></td><td><code>handler(job: Job)</code> - 작업 <code>job</code>는 묶음으로 표시되었습니다. 이것은 이벤트 루프를 충돌하거나 일시 중지 <code>job</code> 근로자를 디버깅하는 데 유용합니다.</td>
</tr>
<tr>
<td><code>@OnQueueProgress()</code></td><td><code>@OnGlobalQueueProgress()</code></td><td><code>handler(job: Job, progress: number)</code> - <code>job</code>의 <code>progress</code>가 <code>progress</code> 값을 업데이트되었습니다.</td>
</tr>
<tr>
<td><code>@OnQueueCompleted()</code></td><td><code>@OnGlobalQueueCompleted()</code></td><td><code>handler(job: Job, result: any)</code> - <code>job</code> 성공적으로 <code>result</code> <code>result</code>로 완료.</td>
</tr>
<tr>
<td><code>@OnQueueFailed()</code></td><td><code>@OnGlobalQueueFailed()</code></td><td><code>handler(job: Job, err: Error)</code> - 작업 <code>job</code> 이유 <code>err</code> 실패.</td>
</tr>
<tr>
<td><code>@OnQueuePaused()</code></td><td><code>@OnGlobalQueuePaused()</code></td><td><code>handler()</code> - 큐는 일시적으로 사용되었습니다.</td>
</tr>
<tr>
<td><code>@OnQueueResumed()</code></td><td><code>@OnGlobalQueueResumed()</code></td><td><code>handler()</code> - 큐는 재개되었습니다.</td>
</tr>
<tr>
<td><code>@OnQueueCleaned()</code></td><td><code>@OnGlobalQueueCleaned()</code></td><td><code>handler(jobs: Job[], type: string)</code> - 오래된 <code>jobs</code>는 큐에서 청소되었습니다. <code>jobs</code>는 <code>jobs</code>의 정리 된 배열이며 <code>type</code>는 <code>jobs</code>의 <code>type</code>입니다.</td>
</tr>
<tr>
<td><code>@OnQueueDrained()</code></td><td><code>@OnGlobalQueueDrained()</code></td><td><code>handler()</code> - 대기 일 (일부 지연 작업이 아직 처리되지 않은 경우)을 처리 할 때마다 방출.</td>
</tr>
<tr>
<td><code>@OnQueueRemoved()</code></td><td><code>@OnGlobalQueueRemoved()</code></td><td><code>handler(job: Job)</code> - 작업 <code>job</code> 성공적으로 제거되었습니다.</td>
</tr>
</table>
<p>글로벌 이벤트를 듣는 경우, 방법 서명은 현지 카운터에서 약간 다를 수 있습니다. 특정한, 로컬 버전의 <code>job</code> 객체를 수신하는 모든 핸들러는 대신 글로벌 버전에서 <code>jobId</code> (<code>number | string</code>)을받습니다. 이러한 경우 실제 <code>job</code> 객체에 대한 참조를 얻으려면 <code>Queue#getJob()</code> 방법을 사용하십시오. 이 호출은 약속을 반환, 그래서 핸들러 <code>async</code>를 선언하고 그것을 기다리고. 예를 들면:</p>
<pre data-lang="typescript"><code>@OnGlobalQueueCompleted()
async onGlobalCompleted(jobId: number, result: any) {
  const job = await this.immediateQueue.getJob(jobId);
  console.log('(Global) on completed: job ', job.id, ' -&gt; result: ', result);
}</code></pre>
<blockquote>
<p><code>Queue</code> 객체에 액세스하려면 (<code>getJob()</code> 호출을 만들기 위해), 당신은 그것을 주입해야 합니다. 큐는 당신이 그것을 주입하는 모듈에 등록해야 합니다.</p>
</blockquote>
<p>특정 이벤트 리리스터 외에도 <code>BullQueueEvents</code> 또는 <code>BullQueueGlobalEvents</code> enum과 함께 일반 <code>@OnQueueEvent()</code> 데코레이터를 사용할 수 있습니다. 이벤트에 대해 더 자세히 알아 보려면 Bull Reference의 이벤트 섹션을 참조하십시오. <a href="https://github.com/OptimalBits/bull/blob/master/REFERENCE.md#events">↗ Events section of the Bull reference</a></p>
<h2 id="queue-management-1">Queue 관리</h2>
<p><code>Queue</code>s는 다양한 국가에서 작업의 수를 검색하고 재채팅, 재채팅 등의 관리 기능을 위한 API를 가지고 있습니다. 전체 API의 Bull 참고의 <code>Queue</code> 섹션을 참조하십시오. <code>Queue</code> 객체에 직접 이러한 메소드를 호출하여 일시 중지 및 이력서 예제에서 다음과 같이 표시됩니다. <a href="https://github.com/OptimalBits/bull/blob/master/REFERENCE.md#queue">↗ Queue section of the Bull reference</a></p>
<p><code>pause()</code> 메소드를 사용하여 큐를 일시 중지합니다. 일시적으로 큐는 이력서까지 새로운 작업을 처리하지 않지만 이미 처리 된 작업을 계속할 때까지.</p>
<pre data-lang="typescript"><code>await audioQueue.pause();</code></pre>
<p>일시적으로 사용 가능한 큐를 재개하려면 <code>resume()</code> 메소드를 다음과 같이 사용하십시오.</p>
<pre data-lang="typescript"><code>await audioQueue.resume();</code></pre>
<h2 id="separate-processes-1">별도의 프로세스</h2>
<p>작업 핸들러는 별도의 (공용) 프로세스에서 실행할 수 있습니다 (황소 문서에서 분리 프로세스 참조). 이 몇 가지 장점이 있습니다: <a href="https://github.com/OptimalBits/bull#separate-processes">↗ Separate processes</a></p>
<ul>
<li>이 과정은 샌드 박스, 그래서 충돌하면 노동자는 영향을 미치지 않습니다.</li>
<li>큐에 영향을 미치지 않고 코드를 차단할 수 있습니다 (작업은 멈춰서는 안됩니다).</li>
<li>멀티 코어 CPU의 더 나은 활용.</li>
<li>Redis에 연결.</li>
</ul>
<pre data-lang='ts title="app.module"'><code>import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';
import { join } from 'node:path';

@Module({
  imports: [
    BullModule.registerQueue({
      name: 'audio',
      processors: [join(import.meta.dirname, 'processor.js')],
    }),
  ],
})
export class AppModule {}</code></pre>
<p>기능이 위조된 과정에서 실행되기 때문에, 의존성 주입 (및 IoC 콘테이너)는 유효하지 않습니다. 프로세서 함수는 (또는 create) 모든 인스턴스를 외부 의존성의 필요로 합니다.</p>
<pre data-lang='ts title="processor"'><code>import { Job, DoneCallback } from 'bull';

export default function (job: Job, cb: DoneCallback) {
  console.log(\`[\${process.pid}] \${JSON.stringify(job.data)}\`);
  cb(null, 'It works');
}</code></pre>
<h2 id="async-configuration-1">비동기 설정</h2>
<p><code>bull</code> 옵션이 기본적으로 대신에 비동기적으로 전달할 수 있습니다. 이 경우 <code>forRootAsync()</code> 메소드를 사용하여 동기화 구성을 처리하는 여러 가지 방법을 제공합니다.</p>
<p>1개의 접근은 공장 기능을 이용하는 것입니다:</p>
<pre data-lang="typescript"><code>BullModule.forRootAsync({
  useFactory: () =&gt; ({
    redis: {
      host: 'localhost',
      port: 6379,
    },
  }),
});</code></pre>
<p>공장은 다른 비동기 프로바이더 (예를들면 <code>async</code>이 될 수 있으며 <code>inject</code>를 통해 <code>inject</code> 의존도가 될 수 있습니다)와 같은 행동합니다. <a href="#/fundamentals/async-providers">↗ asynchronous provider</a></p>
<pre data-lang="typescript"><code>BullModule.forRootAsync({
  imports: [ConfigModule],
  useFactory: async (configService: ConfigService) =&gt; ({
    redis: {
      host: configService.get('QUEUE_HOST'),
      port: configService.get('QUEUE_PORT'),
    },
  }),
  inject: [ConfigService],
});</code></pre>
<p>또는 <code>useClass</code> 문법을 사용할 수 있습니다.</p>
<pre data-lang="typescript"><code>BullModule.forRootAsync({
  useClass: BullConfigService,
});</code></pre>
<p><code>BullModule</code> 내부 <code>BullConfigService</code>을 즉시 구현하고 <code>createSharedConfiguration()</code>를 호출하여 옵션 객체를 제공하기 위해 사용합니다. <code>BullConfigService</code>은 <code>SharedBullConfigurationFactory</code> 인터페이스를 구현하는 데있어 다음과 같습니다.</p>
<pre data-lang="typescript"><code>@Injectable()
class BullConfigService implements SharedBullConfigurationFactory {
  createSharedConfiguration(): BullRootModuleOptions {
    return {
      redis: {
        host: 'localhost',
        port: 6379,
      },
    };
  }
}</code></pre>
<p><code>BullModule</code> 내부 <code>BullConfigService</code>을 생성하는 대신 다른 모듈에서 가져오기 된 프로바이더를 재사용하려면 <code>useExisting</code> 구문을 사용하십시오.</p>
<pre data-lang="typescript"><code>BullModule.forRootAsync({
  imports: [ConfigModule],
  useExisting: ConfigService,
});</code></pre>
<p>이 구조는 <code>useClass</code>과 같은 중요한 차이점을 사용합니다. <code>BullModule</code>는 새로운 것을 즉시하는 대신 기존 <code>ConfigService</code>를 재사용하기 위해 가져오기 된 모듈을 봅니다.</p>
<p>마찬가지로, 동시에 큐 옵션을 통과하려면 <code>registerQueueAsync()</code> 방법을 사용합니다. 공장 기능 밖에 <code>name</code> 속성을 지정하십시오.</p>
<pre data-lang="typescript"><code>BullModule.registerQueueAsync({
  name: 'audio',
  useFactory: () =&gt; ({
    redis: {
      host: 'localhost',
      port: 6379,
    },
  }),
});</code></pre>
<h2 id="example">예제</h2>
<p>작업 예는 26 인용 샘플에서 사용할 수 있습니다. <a href="https://github.com/nestjs/nest/tree/master/sample/26-queues">↗ 26-queues sample</a></p>
`,
  en: `<p>Queues are a design pattern that helps you deal with common application scaling and performance challenges. Some examples of problems that queues can help you solve are:</p>
<ul>
<li>Smooth out processing peaks. For example, if users can initiate resource-intensive tasks at arbitrary times, you can add these tasks to a queue instead of performing them synchronously. Worker processes then pull tasks from the queue in a controlled manner. As the application grows, you can add queue consumers to scale up back-end task handling.</li>
<li>Break up monolithic tasks that may otherwise block the Node.js event loop. For example, if a user request requires CPU-intensive work like audio transcoding, you can delegate this task to other processes, so user-facing processes remain responsive.</li>
<li>Provide a reliable communication channel across services. For example, you can queue tasks (jobs) in one process or service and consume them in another. By listening for status events, any process or service can be notified of completion, errors, or other state changes in the job lifecycle. When queue producers or consumers fail, their state is preserved, and task handling can resume automatically when nodes restart.</li>
</ul>
<p>Nest provides the <code>@nestjs/bullmq</code> package for BullMQ integration and the <code>@nestjs/bull</code> package for Bull integration. Both packages wrap their respective libraries, which are developed by the same team. Bull is in maintenance mode (the team only fixes bugs), while BullMQ is actively developed and offers a modern TypeScript implementation with a different set of features. If Bull meets your requirements, it remains a reliable, battle-tested choice.</p>
<p>Both BullMQ and Bull use <a href="https://redis.io/">Redis</a> to persist job data, so you need a running Redis instance. Because they are Redis-backed, your queue architecture can be fully distributed and platform-independent. For example, you can run some queue <a href="#/application/queues#producers">producers</a>, <a href="#/application/queues#consumers">consumers</a>, and <a href="#/application/queues#event-listeners">listeners</a> in Nest on one or more nodes, and other producers, consumers, and listeners on other Node.js platforms on other network nodes.</p>
<blockquote>
<p><strong>Hint</strong> To see a queue send email in a complete application, with retries and no duplicate sends, follow <a href="#/tutorials/background-jobs">Send emails and run background jobs in Node.js</a>.</p>
</blockquote>
<p>This chapter covers the <code>@nestjs/bullmq</code> and <code>@nestjs/bull</code> packages. For more background and implementation details, see the <a href="https://docs.bullmq.io/">BullMQ documentation</a> and the <a href="https://github.com/OptimalBits/bull/blob/master/REFERENCE.md">Bull reference</a>.</p>
<h2 id="bullmq-installation">BullMQ installation</h2>
<p>To begin using BullMQ, install the required dependencies.</p>
<pre data-lang="bash"><code>$ npm install --save @nestjs/bullmq bullmq ioredis</code></pre>
<p>Once the installation process is complete, import the <code>BullModule</code> into the root <code>AppModule</code>.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';

@Module({
  imports: [
    BullModule.forRoot({
      connection: {
        host: 'localhost',
        port: 6379,
      },
    }),
  ],
})
export class AppModule {}</code></pre>
<p>The <code>forRoot()</code> method registers a <code>bullmq</code> configuration object that all queues registered in the application use (unless specified otherwise). The following are a few of the configuration properties:</p>
<ul>
<li><code>connection: ConnectionOptions</code> - Options to configure the Redis connection. See <a href="https://docs.bullmq.io/guide/connections">Connections</a> for more information.</li>
<li><code>backendFactory: BullMQBackendFactory</code> - Factory function for pluggable backends (e.g., PostgreSQL). See <a href="#/application/queues#pluggable-backends-postgresql">Pluggable backends</a> for more information.</li>
<li><code>prefix: string</code> - Prefix for all queue keys (defaults to <code>bull</code>).</li>
<li><code>defaultJobOptions: DefaultJobOptions</code> - Default settings for new jobs. See <a href="https://docs.bullmq.io/api/interfaces/v6.DefaultJobOptions.html">DefaultJobOptions</a> for more information. These don't take effect for jobs added through a <code>FlowProducer</code>; see <a href="https://github.com/taskforcesh/bullmq/issues/1034">bullmq#1034</a> for an explanation.</li>
<li><code>settings: AdvancedRepeatOptions</code> - Advanced settings for repeatable jobs. These should usually not be changed. See <a href="https://docs.bullmq.io/api/interfaces/v6.AdvancedRepeatOptions.html">AdvancedRepeatOptions</a> for more information.</li>
<li><code>extraOptions</code> - Extra options for module initialization. See <a href="#/application/queues#manual-registration">Manual registration</a>.</li>
</ul>
<p>All options are optional. Apart from <code>extraOptions</code>, they are passed directly to the BullMQ <code>Queue</code> constructor. See the <a href="https://docs.bullmq.io/api/interfaces/v6.QueueOptions.html">QueueOptions API reference</a> for the complete list.</p>
<p>To register a queue, import the <code>BullModule.registerQueue()</code> dynamic module, as follows:</p>
<pre data-lang="typescript"><code>BullModule.registerQueue({
  name: 'audio',
});</code></pre>
<blockquote>
<p><strong>Hint</strong> Create multiple queues by passing multiple configuration objects (as separate arguments) to the <code>registerQueue()</code> method.</p>
</blockquote>
<p>The <code>registerQueue()</code> method instantiates and/or registers queues. Queues are shared across modules and processes that connect to the same underlying Redis database with the same credentials. Each queue is identified by its <code>name</code> property. The queue name serves both as an injection token (for injecting the queue into controllers and providers) and as an argument to decorators that associate consumer classes and listeners with queues.</p>
<p>You can also override some of the preconfigured options for a specific queue, as follows:</p>
<pre data-lang="typescript"><code>BullModule.registerQueue({
  name: 'audio',
  connection: {
    port: 6380,
  },
});</code></pre>
<p>BullMQ also supports parent-child relationships between jobs. This enables flows, where jobs are the nodes of trees of arbitrary depth. See <a href="https://docs.bullmq.io/guide/flows">Flows</a> in the BullMQ documentation to learn more.</p>
<p>To register a flow producer, use the <code>registerFlowProducer()</code> method:</p>
<pre data-lang="typescript"><code>BullModule.registerFlowProducer({
  name: 'flowProducerName',
});</code></pre>
<p>Because jobs are persisted in Redis, each time a named queue is instantiated (e.g., when an app starts or restarts), it attempts to process any old jobs left over from a previous unfinished session.</p>
<p>Each queue can have one or many producers, consumers, and listeners. Consumers retrieve jobs from the queue in a specific order: FIFO (the default), LIFO, or according to priorities. The <a href="#/application/queues#job-options">job options</a> section explains how to control the processing order.</p>
<h2 id="named-configurations">Named configurations</h2>
<p>If your queues connect to multiple Redis instances, you can use a technique called <strong>named configurations</strong>. This feature lets you register several configurations under specified keys, which you can then refer to in the queue options.</p>
<p>For example, assuming you have an additional Redis instance (apart from the default one) used by a few queues in your application, you can register its configuration as follows:</p>
<pre data-lang="typescript"><code>BullModule.forRoot('alternative-config', {
  connection: {
    port: 6381,
  },
});</code></pre>
<p>In the example above, <code>'alternative-config'</code> is a configuration key (it can be any string).</p>
<p>You can now point to this configuration in the <code>registerQueue()</code> options object:</p>
<pre data-lang="typescript"><code>BullModule.registerQueue({
  configKey: 'alternative-config',
  name: 'video',
});</code></pre>
<h2 id="pluggable-backends-postgresql">Pluggable backends (PostgreSQL)</h2>
<p>BullMQ supports pluggable storage backends (such as PostgreSQL) through custom backend factories. The PostgreSQL backend needs the <code>pg</code> package (<code>npm install --save pg</code>) instead of <code>ioredis</code>. You can configure a <code>backendFactory</code> globally in <code>BullModule.forRoot()</code> or per-queue in <code>BullModule.registerQueue()</code>.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { createPostgresBackend } from 'bullmq';

@Module({
  imports: [
    BullModule.forRoot({
      backendFactory: createPostgresBackend,
      connection: {
        host: 'localhost',
        port: 5432,
        user: 'postgres',
        password: 'password',
        database: 'mydb',
        migrate: true,
      },
    }),
  ],
})
export class AppModule {}</code></pre>
<p><code>migrate: true</code> creates BullMQ's tables at startup, in a <code>bullmq</code> schema of their own. Without it, the application fails on a database that doesn't have them yet.</p>
<p>The configured <code>backendFactory</code> is automatically propagated across all underlying BullMQ components (<code>Queue</code>, <code>Worker</code>, <code>QueueEvents</code>, and <code>FlowProducer</code>), including <code>@Processor()</code> and <code>@QueueEventsListener()</code> worker hosts.</p>
<h2 id="producers">Producers</h2>
<p>Job producers add jobs to queues. Producers are typically application services (Nest <a href="#/providers">providers</a>). To add jobs to a queue, first inject the queue into the service:</p>
<pre data-lang="typescript"><code>import { Injectable } from '@nestjs/common';
import { Queue } from 'bullmq';
import { InjectQueue } from '@nestjs/bullmq';

@Injectable()
export class AudioService {
  constructor(@InjectQueue('audio') private audioQueue: Queue) {}
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>@InjectQueue()</code> decorator identifies the queue by its name, as provided in the <code>registerQueue()</code> method call (e.g., <code>'audio'</code>).</p>
</blockquote>
<p>Now, add a job by calling the queue's <code>add()</code> method, passing a job name and a user-defined data object. Job data must be serializable, because jobs are stored in Redis. The shape of the data is arbitrary; use it to represent the semantics of your job. The name lets a <a href="#/application/queues#consumers">consumer</a> tell different kinds of jobs apart.</p>
<pre data-lang="typescript"><code>const job = await this.audioQueue.add('transcode', {
  foo: 'bar',
});</code></pre>
<h2 id="job-options">Job options</h2>
<p>Jobs can have additional options associated with them. Pass an options object as the third argument of the <code>Queue.add()</code> method, after the job data. Some of the job options are:</p>
<ul>
<li><code>priority</code>: <code>number</code> - Priority value, from 0 to 2,097,151. <code>0</code> (the default) means no explicit priority; jobs without a priority are processed before prioritized jobs, and among prioritized jobs, lower numbers are processed first. Using priorities has a slight impact on performance, so use them only when required.</li>
<li><code>delay</code>: <code>number</code> - Time (in milliseconds) to wait until this job can be processed. For accurate delays, workers and producers should have their clocks synchronized.</li>
<li><code>attempts</code>: <code>number</code> - The total number of attempts to try the job until it completes (defaults to 1).</li>
<li><code>backoff</code>: <code>number | BackoffOptions</code> - Backoff setting for automatic retries if the job fails. See <a href="https://docs.bullmq.io/api/interfaces/v6.BackoffOptions.html">BackoffOptions</a>.</li>
<li><code>lifo</code>: <code>boolean</code> - If <code>true</code>, adds the job to the right end of the queue instead of the left (default <code>false</code>).</li>
<li><code>jobId</code>: <code>string</code> - Overrides the job ID. By default, the job ID is a unique integer. If you use this option, it's up to you to ensure the ID is unique. A job with an ID that already exists is not added.</li>
<li><code>removeOnComplete</code>: <code>boolean | number | KeepJobs</code> - If <code>true</code>, removes the job when it successfully completes. A number specifies how many jobs to keep, and a <code>KeepJobs</code> object specifies a maximum age and/or count. By default, the job is kept in the completed set.</li>
<li><code>removeOnFail</code>: <code>boolean | number | KeepJobs</code> - If <code>true</code>, removes the job when it fails after all attempts. A number or <code>KeepJobs</code> object works as for <code>removeOnComplete</code>. By default, the job is kept in the failed set.</li>
<li><code>stackTraceLimit</code>: <code>number</code> - Limits the number of stack trace lines recorded for a failed job.</li>
</ul>
<blockquote>
<p><strong>Hint</strong> BullMQ no longer accepts a <code>repeat</code> option in <code>Queue.add()</code>. To run a job repeatedly (e.g., on a cron pattern), create a job scheduler with the <code>Queue#upsertJobScheduler()</code> method. See <a href="https://docs.bullmq.io/guide/job-schedulers">Job Schedulers</a> in the BullMQ documentation.</p>
</blockquote>
<p>Here are a few examples of customizing jobs with job options.</p>
<p>To delay the start of a job, use the <code>delay</code> property.</p>
<pre data-lang="typescript"><code>const job = await this.audioQueue.add(
  'transcode',
  {
    foo: 'bar',
  },
  { delay: 3000 }, // 3 seconds delayed
);</code></pre>
<p>To add a job to the right end of the queue (i.e., process it as <strong>LIFO</strong>, Last In First Out), set the <code>lifo</code> property to <code>true</code>.</p>
<pre data-lang="typescript"><code>const job = await this.audioQueue.add(
  'transcode',
  {
    foo: 'bar',
  },
  { lifo: true },
);</code></pre>
<p>To prioritize a job, use the <code>priority</code> property.</p>
<pre data-lang="typescript"><code>const job = await this.audioQueue.add(
  'transcode',
  {
    foo: 'bar',
  },
  { priority: 2 },
);</code></pre>
<p>For the full list of options, see the <a href="https://docs.bullmq.io/api/types/v6.JobsOptions.html">JobsOptions</a> and <a href="https://docs.bullmq.io/api/interfaces/v6.BaseJobOptions.html">BaseJobOptions</a> API references.</p>
<h2 id="consumers">Consumers</h2>
<p>A consumer is a <strong>class</strong> defining methods that process jobs added to the queue, listen for events on the queue, or both. Declare a consumer class using the <code>@Processor()</code> decorator as follows:</p>
<pre data-lang="typescript"><code>import { Processor } from '@nestjs/bullmq';

@Processor('audio')
export class AudioConsumer {}</code></pre>
<blockquote>
<p><strong>Hint</strong> Consumers must be registered as <code>providers</code> so the <code>@nestjs/bullmq</code> package can pick them up.</p>
</blockquote>
<p>The decorator's string argument (e.g., <code>'audio'</code>) is the name of the queue to associate with the class. The consumer class must extend <code>WorkerHost</code> and implement its <code>process()</code> method:</p>
<pre data-lang="typescript"><code>import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';

@Processor('audio')
export class AudioConsumer extends WorkerHost {
  async process(job: Job&lt;any, any, string&gt;): Promise&lt;any&gt; {
    let progress = 0;
    for (let i = 0; i &lt; 100; i++) {
      await doSomething(job.data);
      progress += 1;
      await job.updateProgress(progress);
    }
    return {};
  }
}</code></pre>
<p>The <code>process()</code> method is called whenever the worker is idle and there are jobs to process in the queue. It receives the <code>job</code> object as its only argument. The value it returns is stored in the job object and can be accessed later, for example, in a listener for the <code>completed</code> event.</p>
<p><code>Job</code> objects have multiple methods that allow you to interact with their state. For example, the code above uses the <code>updateProgress()</code> method to update the job's progress. See the <a href="https://docs.bullmq.io/api/classes/v6.Job.html">Job API reference</a> for the complete list.</p>
<p>In Bull, you could designate that a job handler method handles <strong>only</strong> jobs of a certain type (jobs with a specific <code>name</code>) by passing that <code>name</code> to the <code>@Process()</code> decorator, as shown below.</p>
<blockquote>
<p><strong>Warning</strong> This doesn't work with BullMQ. Read on for the BullMQ approach.</p>
</blockquote>
<pre data-lang="typescript"><code>@Process('transcode')
async transcode(job: Job&lt;unknown&gt;) { ... }</code></pre>
<p>BullMQ doesn't support this behavior, because it caused confusion. Instead, use a <code>switch</code> statement on the job name to call different services or logic for each kind of job:</p>
<pre data-lang="typescript"><code>import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';

@Processor('audio')
export class AudioConsumer extends WorkerHost {
  async process(job: Job&lt;any, any, string&gt;): Promise&lt;any&gt; {
    switch (job.name) {
      case 'transcode': {
        let progress = 0;
        for (let i = 0; i &lt; 100; i++) {
          await doSomething(job.data);
          progress += 1;
          await job.updateProgress(progress);
        }
        return {};
      }
      case 'concatenate': {
        await doSomeLogic2();
        break;
      }
    }
  }
}</code></pre>
<p>This is covered in the <a href="https://docs.bullmq.io/patterns/named-processor">named processor</a> section of the BullMQ documentation.</p>
<h2 id="request-scoped-consumers">Request-scoped consumers</h2>
<p>When a consumer is flagged as request-scoped (see <a href="#/fundamentals/injection-scopes#provider-scope">injection scopes</a>), a new instance of the class is created exclusively for each job. The instance is garbage-collected after the job completes.</p>
<pre data-lang="typescript"><code>@Processor({
  name: 'audio',
  scope: Scope.REQUEST,
})</code></pre>
<p>Because request-scoped consumer classes are instantiated dynamically and scoped to a single job, you can inject the current job through the constructor using the <code>JOB_REF</code> token.</p>
<pre data-lang="typescript"><code>constructor(@Inject(JOB_REF) jobRef: Job) {
  console.log(jobRef);
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>JOB_REF</code> token is imported from the <code>@nestjs/bullmq</code> package.</p>
</blockquote>
<h2 id="event-listeners">Event listeners</h2>
<p>BullMQ emits a set of events when queue and/or job state changes occur. You can subscribe to these events at the worker level using the <code>@OnWorkerEvent(event)</code> decorator, or at the queue level with a dedicated listener class and the <code>@OnQueueEvent(event)</code> decorator.</p>
<p>Worker events must be declared within a <a href="#/application/queues#consumers">consumer</a> class (i.e., within a class decorated with the <code>@Processor()</code> decorator). To listen for an event, use the <code>@OnWorkerEvent(event)</code> decorator with the event you want to handle. For example, to listen to the event emitted when a job enters the active state in the <code>audio</code> queue, use the following construct:</p>
<pre data-lang="typescript"><code>import { Processor, WorkerHost, OnWorkerEvent } from '@nestjs/bullmq';
import { Job } from 'bullmq';

@Processor('audio')
export class AudioConsumer extends WorkerHost {
  @OnWorkerEvent('active')
  onActive(job: Job) {
    console.log(
      \`Processing job \${job.id} of type \${job.name} with data \${job.data}...\`,
    );
  }

  // ...
}</code></pre>
<p>The complete list of worker events and their arguments is available as the properties of the <a href="https://docs.bullmq.io/api/interfaces/v6.WorkerListener.html">WorkerListener</a> interface.</p>
<p>Queue event listeners must use the <code>@QueueEventsListener(queue)</code> decorator and extend the <code>QueueEventsHost</code> class provided by <code>@nestjs/bullmq</code>. To listen for an event, use the <code>@OnQueueEvent(event)</code> decorator with the event you want to handle. For example, to listen to the event emitted when a job enters the active state in the <code>audio</code> queue, use the following construct:</p>
<pre data-lang="typescript"><code>import {
  QueueEventsHost,
  QueueEventsListener,
  OnQueueEvent,
} from '@nestjs/bullmq';

@QueueEventsListener('audio')
export class AudioEventsListener extends QueueEventsHost {
  @OnQueueEvent('active')
  onActive(job: { jobId: string; prev?: string }) {
    console.log(\`Processing job \${job.jobId}...\`);
  }

  // ...
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Queue event listeners must be registered as <code>providers</code> so the <code>@nestjs/bullmq</code> package can pick them up.</p>
</blockquote>
<p>The complete list of queue events and their arguments is available as the properties of the <a href="https://docs.bullmq.io/api/interfaces/v6.QueueEventsListener.html">QueueEventsListener</a> interface.</p>
<h2 id="queue-management">Queue management</h2>
<p>Queues have an API for management functions such as pausing and resuming, and retrieving the count of jobs in various states. See the <a href="https://docs.bullmq.io/api/classes/v6.Queue.html">Queue API reference</a> for the full API. Invoke these methods directly on the <code>Queue</code> object, as shown in the pause and resume examples below.</p>
<p>Pause a queue with the <code>pause()</code> method. A paused queue doesn't process new jobs until it's resumed, but jobs already being processed continue until they finish.</p>
<pre data-lang="typescript"><code>await audioQueue.pause();</code></pre>
<p>To resume a paused queue, use the <code>resume()</code> method, as follows:</p>
<pre data-lang="typescript"><code>await audioQueue.resume();</code></pre>
<h2 id="observing-queues-in-production">Observing queues in production</h2>
<p>Queues fail in ways that HTTP endpoints don't. A job doesn't return a status code to an impatient user. It retries quietly, three times, with backoff, and the only symptom is that something downstream never happened. The two questions that matter are therefore <em>"is this queue keeping up?"</em> and <em>"did that job run at all?"</em>, and the consumer's own logs can't answer either of them.</p>
<p><a href="https://www.observe.nestjs.com/" title="NestJS Observe">NestJS Observe</a> instruments queue consumers automatically, the same way it instruments controllers: <code>@Processor()</code> classes and their handlers are recognized as jobs, so no manual span wiring is needed:</p>
<ul>
<li><strong>Queue wait time is measured separately from execution time.</strong> A job that takes 200 ms to run but sat in the queue for four minutes is a capacity problem, not a slow handler. The two numbers are reported side by side, so you can tell which one you have.</li>
<li><strong>Attempts and failure reasons are recorded per run.</strong> You see that a job succeeded on attempt 3 rather than seeing only the success, which is usually the difference between "fine" and "quietly degrading".</li>
<li><strong>Silence is alertable.</strong> A <em>job silence</em> rule fires when a named job hasn't reported for longer than a tolerance you choose. That's how you find out that the nightly billing consumer stopped running on the night it stops, rather than at the end of the month.</li>
</ul>
<p>Failed jobs carry the same error card as failed requests: the resolved stack trace with source lines, the logs written during the run, and the waterfall of what the job did before it threw. See the <a href="#/observability/overview">Observability</a> chapter for setup.</p>
<h2 id="separate-processes">Separate processes</h2>
<p>Job handlers can also run in a separate (forked) process (see <a href="https://docs.bullmq.io/guide/workers/sandboxed-processors">Sandboxed processors</a> in the BullMQ documentation). This has several advantages:</p>
<ul>
<li>The process is sandboxed, so if it crashes, the worker isn't affected.</li>
<li>You can run blocking code without affecting the queue (jobs don't stall).</li>
<li>Better utilization of multi-core CPUs.</li>
<li>Fewer connections to Redis.</li>
</ul>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { join } from 'node:path';

@Module({
  imports: [
    BullModule.registerQueue({
      name: 'audio',
      processors: [join(import.meta.dirname, 'processor.js')],
    }),
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p><strong>Warning</strong> Because your function runs in a forked process, dependency injection (and the IoC container) isn't available. Your processor function must contain (or create) all instances of the external dependencies it needs.</p>
</blockquote>
<h2 id="async-configuration">Async configuration</h2>
<p>You may want to pass <code>bullmq</code> options asynchronously instead of statically. In this case, use the <code>forRootAsync()</code> method, which provides several ways to handle async configuration. Likewise, to pass queue options asynchronously, use the <code>registerQueueAsync()</code> method.</p>
<p>One approach is to use a factory function:</p>
<pre data-lang="typescript"><code>BullModule.forRootAsync({
  useFactory: () =&gt; ({
    connection: {
      host: 'localhost',
      port: 6379,
    },
  }),
});</code></pre>
<p>The factory behaves like any other <a href="#/fundamentals/async-providers">asynchronous provider</a> (e.g., it can be <code>async</code> and can inject dependencies through <code>inject</code>).</p>
<pre data-lang="typescript"><code>BullModule.forRootAsync({
  imports: [ConfigModule],
  useFactory: async (configService: ConfigService) =&gt; ({
    connection: {
      host: configService.get('QUEUE_HOST'),
      port: configService.get('QUEUE_PORT'),
    },
  }),
  inject: [ConfigService],
});</code></pre>
<p>Alternatively, you can use the <code>useClass</code> syntax:</p>
<pre data-lang="typescript"><code>BullModule.forRootAsync({
  useClass: BullConfigService,
});</code></pre>
<p>The construction above instantiates <code>BullConfigService</code> inside <code>BullModule</code> and uses it to provide an options object by calling <code>createSharedConfiguration()</code>. This means <code>BullConfigService</code> has to implement the <code>SharedBullConfigurationFactory</code> interface, as shown below:</p>
<pre data-lang="typescript"><code>@Injectable()
class BullConfigService implements SharedBullConfigurationFactory {
  createSharedConfiguration(): BullRootModuleOptions {
    return {
      connection: {
        host: 'localhost',
        port: 6379,
      },
    };
  }
}</code></pre>
<p>To reuse a provider imported from a different module instead of creating <code>BullConfigService</code> inside <code>BullModule</code>, use the <code>useExisting</code> syntax.</p>
<pre data-lang="typescript"><code>BullModule.forRootAsync({
  imports: [ConfigModule],
  useExisting: ConfigService,
});</code></pre>
<p>This construction works the same as <code>useClass</code> with one critical difference: <code>BullModule</code> looks up imported modules to reuse an existing <code>ConfigService</code> instead of instantiating a new one.</p>
<p>Likewise, to pass queue options asynchronously, use the <code>registerQueueAsync()</code> method. Specify the <code>name</code> attribute outside the factory function.</p>
<pre data-lang="typescript"><code>BullModule.registerQueueAsync({
  name: 'audio',
  useFactory: () =&gt; ({
    connection: {
      host: 'localhost',
      port: 6379,
    },
  }),
});</code></pre>
<h2 id="manual-registration">Manual registration</h2>
<p>By default, <code>BullModule</code> automatically registers BullMQ components (queues, processors, and event listener services) in the <code>onModuleInit</code> lifecycle hook. In some cases, this behavior isn't what you want. To prevent automatic registration, enable <code>manualRegistration</code> in <code>BullModule</code>:</p>
<pre data-lang="typescript"><code>BullModule.forRoot({
  extraOptions: {
    manualRegistration: true,
  },
});</code></pre>
<p>To register these components manually, inject <code>BullRegistrar</code> and call its <code>register()</code> method, ideally within the <code>onModuleInit()</code> or <code>onApplicationBootstrap()</code> lifecycle hook.</p>
<pre data-lang="typescript"><code>import { Injectable, OnModuleInit } from '@nestjs/common';
import { BullRegistrar } from '@nestjs/bullmq';

@Injectable()
export class AudioService implements OnModuleInit {
  constructor(private bullRegistrar: BullRegistrar) {}

  onModuleInit() {
    if (yourConditionHere) {
      this.bullRegistrar.register();
    }
  }
}</code></pre>
<p>Until you call <code>BullRegistrar#register()</code>, no BullMQ components work, which means no jobs are processed.</p>
<h2 id="bull-installation">Bull installation</h2>
<blockquote>
<p><strong>Note</strong> If you use BullMQ, skip this section and the ones that follow.</p>
</blockquote>
<p>To begin using Bull, install the required dependencies.</p>
<pre data-lang="bash"><code>$ npm install --save @nestjs/bull bull</code></pre>
<p>Once the installation process is complete, import the <code>BullModule</code> into the root <code>AppModule</code>.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';

@Module({
  imports: [
    BullModule.forRoot({
      redis: {
        host: 'localhost',
        port: 6379,
      },
    }),
  ],
})
export class AppModule {}</code></pre>
<p>The <code>forRoot()</code> method registers a <code>bull</code> configuration object that all queues registered in the application use (unless specified otherwise). A configuration object consists of the following properties (all optional):</p>
<ul>
<li><code>limiter: RateLimiter</code> - Options to control the rate at which the queue's jobs are processed. See <a href="https://github.com/OptimalBits/bull/blob/master/REFERENCE.md#queue">RateLimiter</a> for more information.</li>
<li><code>redis: RedisOpts</code> - Options to configure the Redis connection. See <a href="https://github.com/OptimalBits/bull/blob/master/REFERENCE.md#queue">RedisOpts</a> for more information.</li>
<li><code>prefix: string</code> - Prefix for all queue keys.</li>
<li><code>defaultJobOptions: JobOpts</code> - Options to control the default settings for new jobs. See <a href="https://github.com/OptimalBits/bull/blob/master/REFERENCE.md#queueadd">JobOpts</a> for more information.</li>
<li><code>settings: AdvancedSettings</code> - Advanced queue configuration settings. These should usually not be changed. See <a href="https://github.com/OptimalBits/bull/blob/master/REFERENCE.md#queue">AdvancedSettings</a> for more information.</li>
</ul>
<p>These options are passed directly to the Bull <code>Queue</code> constructor. See the <a href="https://github.com/OptimalBits/bull/blob/master/REFERENCE.md#queue">Queue section of the Bull reference</a> for details.</p>
<p>To register a queue, import the <code>BullModule.registerQueue()</code> dynamic module, as follows:</p>
<pre data-lang="typescript"><code>BullModule.registerQueue({
  name: 'audio',
});</code></pre>
<blockquote>
<p><strong>Hint</strong> Create multiple queues by passing multiple configuration objects (as separate arguments) to the <code>registerQueue()</code> method.</p>
</blockquote>
<p>The <code>registerQueue()</code> method instantiates and/or registers queues. Queues are shared across modules and processes that connect to the same underlying Redis database with the same credentials. Each queue is identified by its <code>name</code> property. The queue name serves both as an injection token (for injecting the queue into controllers and providers) and as an argument to decorators that associate consumer classes and listeners with queues.</p>
<p>You can also override some of the preconfigured options for a specific queue, as follows:</p>
<pre data-lang="typescript"><code>BullModule.registerQueue({
  name: 'audio',
  redis: {
    port: 6380,
  },
});</code></pre>
<p>Because jobs are persisted in Redis, each time a named queue is instantiated (e.g., when an app starts or restarts), it attempts to process any old jobs left over from a previous unfinished session.</p>
<p>Each queue can have one or many producers, consumers, and listeners. Consumers retrieve jobs from the queue in a specific order: FIFO (the default), LIFO, or according to priorities. The <a href="#/application/queues#job-options">job options</a> section explains how to control the processing order.</p>
<h2 id="named-configurations-1">Named configurations</h2>
<p>If your queues connect to multiple Redis instances, you can use a technique called <strong>named configurations</strong>. This feature lets you register several configurations under specified keys, which you can then refer to in the queue options.</p>
<p>For example, assuming you have an additional Redis instance (apart from the default one) used by a few queues in your application, you can register its configuration as follows:</p>
<pre data-lang="typescript"><code>BullModule.forRoot('alternative-config', {
  redis: {
    port: 6381,
  },
});</code></pre>
<p>In the example above, <code>'alternative-config'</code> is a configuration key (it can be any string).</p>
<p>You can now point to this configuration in the <code>registerQueue()</code> options object:</p>
<pre data-lang="typescript"><code>BullModule.registerQueue({
  configKey: 'alternative-config',
  name: 'video',
});</code></pre>
<h2 id="producers-1">Producers</h2>
<p>Job producers add jobs to queues. Producers are typically application services (Nest <a href="#/providers">providers</a>). To add jobs to a queue, first inject the queue into the service:</p>
<pre data-lang="typescript"><code>import { Injectable } from '@nestjs/common';
import type { Queue } from 'bull';
import { InjectQueue } from '@nestjs/bull';

@Injectable()
export class AudioService {
  constructor(@InjectQueue('audio') private audioQueue: Queue) {}
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>@InjectQueue()</code> decorator identifies the queue by its name, as provided in the <code>registerQueue()</code> method call (e.g., <code>'audio'</code>).</p>
</blockquote>
<p>Now, add a job by calling the queue's <code>add()</code> method, passing a user-defined data object. Job data must be serializable, because jobs are stored in Redis. The shape of the data is arbitrary; use it to represent the semantics of your job.</p>
<pre data-lang="typescript"><code>const job = await this.audioQueue.add({
  foo: 'bar',
});</code></pre>
<h2 id="named-jobs">Named jobs</h2>
<p>Jobs can have names. This lets you create specialized <a href="#/application/queues#consumers">consumers</a> that only process jobs with a given name.</p>
<pre data-lang="typescript"><code>const job = await this.audioQueue.add('transcode', {
  foo: 'bar',
});</code></pre>
<blockquote>
<p><strong>Warning</strong> When using named jobs, you must create a processor for each unique name added to a queue, or the queue reports that a processor for the given job is missing. See <a href="#/application/queues#consumers">consumers</a> for more information on consuming named jobs.</p>
</blockquote>
<h2 id="job-options-1">Job options</h2>
<p>Jobs can have additional options associated with them. Pass an options object after the job data in the <code>Queue.add()</code> method. The job options are:</p>
<ul>
<li><code>priority</code>: <code>number</code> - Optional priority value. Ranges from 1 (highest priority) to MAX_INT (lowest priority). Using priorities has a slight impact on performance, so use them with caution.</li>
<li><code>delay</code>: <code>number</code> - Time (in milliseconds) to wait until this job can be processed. For accurate delays, both server and clients should have their clocks synchronized.</li>
<li><code>attempts</code>: <code>number</code> - The total number of attempts to try the job until it completes.</li>
<li><code>repeat</code>: <code>RepeatOpts</code> - Repeats the job according to a cron specification. See <a href="https://github.com/OptimalBits/bull/blob/master/REFERENCE.md#queueadd">RepeatOpts</a>.</li>
<li><code>backoff</code>: <code>number | BackoffOpts</code> - Backoff setting for automatic retries if the job fails. See <a href="https://github.com/OptimalBits/bull/blob/master/REFERENCE.md#queueadd">BackoffOpts</a>.</li>
<li><code>lifo</code>: <code>boolean</code> - If <code>true</code>, adds the job to the right end of the queue instead of the left (default <code>false</code>).</li>
<li><code>timeout</code>: <code>number</code> - The number of milliseconds after which the job fails with a timeout error.</li>
<li><code>jobId</code>: <code>number | string</code> - Overrides the job ID. By default, the job ID is a unique integer. If you use this option, it's up to you to ensure the ID is unique. A job with an ID that already exists is not added.</li>
<li><code>removeOnComplete</code>: <code>boolean | number</code> - If <code>true</code>, removes the job when it successfully completes. A number specifies how many jobs to keep. By default, the job is kept in the completed set.</li>
<li><code>removeOnFail</code>: <code>boolean | number</code> - If <code>true</code>, removes the job when it fails after all attempts. A number specifies how many jobs to keep. By default, the job is kept in the failed set.</li>
<li><code>stackTraceLimit</code>: <code>number</code> - Limits the number of stack trace lines recorded for a failed job.</li>
</ul>
<p>Here are a few examples of customizing jobs with job options.</p>
<p>To delay the start of a job, use the <code>delay</code> property.</p>
<pre data-lang="typescript"><code>const job = await this.audioQueue.add(
  {
    foo: 'bar',
  },
  { delay: 3000 }, // 3 seconds delayed
);</code></pre>
<p>To add a job to the right end of the queue (i.e., process it as <strong>LIFO</strong>, Last In First Out), set the <code>lifo</code> property to <code>true</code>.</p>
<pre data-lang="typescript"><code>const job = await this.audioQueue.add(
  {
    foo: 'bar',
  },
  { lifo: true },
);</code></pre>
<p>To prioritize a job, use the <code>priority</code> property.</p>
<pre data-lang="typescript"><code>const job = await this.audioQueue.add(
  {
    foo: 'bar',
  },
  { priority: 2 },
);</code></pre>
<h2 id="consumers-1">Consumers</h2>
<p>A consumer is a <strong>class</strong> defining methods that process jobs added to the queue, listen for events on the queue, or both. Declare a consumer class using the <code>@Processor()</code> decorator as follows:</p>
<pre data-lang="typescript"><code>import { Processor } from '@nestjs/bull';

@Processor('audio')
export class AudioConsumer {}</code></pre>
<blockquote>
<p><strong>Hint</strong> Consumers must be registered as <code>providers</code> so the <code>@nestjs/bull</code> package can pick them up.</p>
</blockquote>
<p>The decorator's string argument (e.g., <code>'audio'</code>) is the name of the queue to associate with the class methods.</p>
<p>Within a consumer class, declare job handlers by decorating handler methods with the <code>@Process()</code> decorator.</p>
<pre data-lang="typescript"><code>import { Processor, Process } from '@nestjs/bull';
import type { Job } from 'bull';

@Processor('audio')
export class AudioConsumer {
  @Process()
  async transcode(job: Job&lt;unknown&gt;) {
    let progress = 0;
    for (let i = 0; i &lt; 100; i++) {
      await doSomething(job.data);
      progress += 1;
      await job.progress(progress);
    }
    return {};
  }
}</code></pre>
<p>The decorated method (e.g., <code>transcode()</code>) is called whenever the worker is idle and there are jobs to process in the queue. It receives the <code>job</code> object as its only argument. The value it returns is stored in the job object and can be accessed later, for example, in a listener for the <code>completed</code> event.</p>
<p><code>Job</code> objects have multiple methods that allow you to interact with their state. For example, the code above uses the <code>progress()</code> method to update the job's progress. See the <a href="https://github.com/OptimalBits/bull/blob/master/REFERENCE.md#job">Job section of the Bull reference</a> for the complete <code>Job</code> API.</p>
<p>You can designate that a job handler method handles <strong>only</strong> jobs of a certain type (jobs with a specific <code>name</code>) by passing that <code>name</code> to the <code>@Process()</code> decorator, as shown below. A consumer class can have multiple <code>@Process()</code> handlers, one for each job type (<code>name</code>). When you use named jobs, make sure there is a handler for each name.</p>
<pre data-lang="typescript"><code>@Process('transcode')
async transcode(job: Job&lt;unknown&gt;) { ... }</code></pre>
<blockquote>
<p><strong>Warning</strong> When you define multiple consumers for the same queue, the <code>concurrency</code> option in <code>@Process({ concurrency: 1 })</code> doesn't take effect. The minimum <code>concurrency</code> matches the number of consumers defined. This applies even if the <code>@Process()</code> handlers use different names to handle named jobs.</p>
</blockquote>
<h2 id="request-scoped-consumers-1">Request-scoped consumers</h2>
<p>When a consumer is flagged as request-scoped (see <a href="#/fundamentals/injection-scopes#provider-scope">injection scopes</a>), a new instance of the class is created exclusively for each job. The instance is garbage-collected after the job completes.</p>
<pre data-lang="typescript"><code>@Processor({
  name: 'audio',
  scope: Scope.REQUEST,
})</code></pre>
<p>Because request-scoped consumer classes are instantiated dynamically and scoped to a single job, you can inject the current job through the constructor using the <code>JOB_REF</code> token.</p>
<pre data-lang="typescript"><code>constructor(@Inject(JOB_REF) jobRef: Job) {
  console.log(jobRef);
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>JOB_REF</code> token is imported from the <code>@nestjs/bull</code> package.</p>
</blockquote>
<h2 id="event-listeners-1">Event listeners</h2>
<p>Bull emits a set of events when queue and/or job state changes occur. The <code>@nestjs/bull</code> package exports a set of decorators that let you subscribe to a core set of standard events.</p>
<p>Event listeners must be declared within a <a href="#/application/queues#consumers">consumer</a> class (i.e., within a class decorated with the <code>@Processor()</code> decorator). To listen for an event, use one of the decorators in the table below to declare a handler for the event. For example, to listen to the event emitted when a job enters the active state in the <code>audio</code> queue, use the following construct:</p>
<pre data-lang="typescript"><code>import { Processor, Process, OnQueueActive } from '@nestjs/bull';
import type { Job } from 'bull';

@Processor('audio')
export class AudioConsumer {

  @OnQueueActive()
  onActive(job: Job) {
    console.log(
      \`Processing job \${job.id} of type \${job.name} with data \${job.data}...\`,
    );
  }
  ...</code></pre>
<p>Because Bull operates in a distributed (multi-node) environment, it defines the concept of event locality. Events may be triggered either entirely within a single process, or on shared queues from different processes. A <strong>local</strong> event is produced when an action or state change is triggered on a queue in the local process. In other words, when your event producers and consumers are local to a single process, all events happening on queues are local.</p>
<p>When a queue is shared across multiple processes, <strong>global</strong> events come into play. For a listener in one process to receive an event notification triggered by another process, it must register for a global event.</p>
<p>Event handlers are invoked whenever their corresponding event is emitted. Each handler is called with the signature shown in the table below, which provides access to information relevant to the event. One key difference between local and global event handler signatures is discussed below the table.</p>
<table>
<tr>
<th>Local event listeners</th>
<th>Global event listeners</th>
<th>Handler method signature / When fired</th>
</tr>
<tr>
<td><code>@OnQueueError()</code></td><td><code>@OnGlobalQueueError()</code></td><td><code>handler(error: Error)</code> - An error occurred. <code>error</code> contains the triggering error.</td>
</tr>
<tr>
<td><code>@OnQueueWaiting()</code></td><td><code>@OnGlobalQueueWaiting()</code></td><td><code>handler(jobId: number | string)</code> - A job is waiting to be processed as soon as a worker is idle. <code>jobId</code> contains the ID of the job that has entered this state.</td>
</tr>
<tr>
<td><code>@OnQueueActive()</code></td><td><code>@OnGlobalQueueActive()</code></td><td><code>handler(job: Job)</code> - Job <code>job</code> has started.</td>
</tr>
<tr>
<td><code>@OnQueueStalled()</code></td><td><code>@OnGlobalQueueStalled()</code></td><td><code>handler(job: Job)</code> - Job <code>job</code> has been marked as stalled. This is useful for debugging job workers that crash or pause the event loop.</td>
</tr>
<tr>
<td><code>@OnQueueProgress()</code></td><td><code>@OnGlobalQueueProgress()</code></td><td><code>handler(job: Job, progress: number)</code> - Job <code>job</code>'s progress was updated to value <code>progress</code>.</td>
</tr>
<tr>
<td><code>@OnQueueCompleted()</code></td><td><code>@OnGlobalQueueCompleted()</code></td><td><code>handler(job: Job, result: any)</code> - Job <code>job</code> successfully completed with a result <code>result</code>.</td>
</tr>
<tr>
<td><code>@OnQueueFailed()</code></td><td><code>@OnGlobalQueueFailed()</code></td><td><code>handler(job: Job, err: Error)</code> - Job <code>job</code> failed with reason <code>err</code>.</td>
</tr>
<tr>
<td><code>@OnQueuePaused()</code></td><td><code>@OnGlobalQueuePaused()</code></td><td><code>handler()</code> - The queue has been paused.</td>
</tr>
<tr>
<td><code>@OnQueueResumed()</code></td><td><code>@OnGlobalQueueResumed()</code></td><td><code>handler()</code> - The queue has been resumed.</td>
</tr>
<tr>
<td><code>@OnQueueCleaned()</code></td><td><code>@OnGlobalQueueCleaned()</code></td><td><code>handler(jobs: Job[], type: string)</code> - Old jobs have been cleaned from the queue. <code>jobs</code> is an array of cleaned jobs, and <code>type</code> is the type of jobs cleaned.</td>
</tr>
<tr>
<td><code>@OnQueueDrained()</code></td><td><code>@OnGlobalQueueDrained()</code></td><td><code>handler()</code> - Emitted whenever the queue has processed all the waiting jobs (even if some delayed jobs are not yet processed).</td>
</tr>
<tr>
<td><code>@OnQueueRemoved()</code></td><td><code>@OnGlobalQueueRemoved()</code></td><td><code>handler(job: Job)</code> - Job <code>job</code> was successfully removed.</td>
</tr>
</table>
<p>When listening for global events, the method signatures can differ slightly from their local counterparts. Specifically, any handler that receives a <code>job</code> object in the local version receives a <code>jobId</code> (<code>number | string</code>) in the global version instead. To get a reference to the actual <code>job</code> object in such a case, use the <code>Queue#getJob()</code> method. This call returns a promise, so declare the handler <code>async</code> and await it. For example:</p>
<pre data-lang="typescript"><code>@OnGlobalQueueCompleted()
async onGlobalCompleted(jobId: number, result: any) {
  const job = await this.immediateQueue.getJob(jobId);
  console.log('(Global) on completed: job ', job.id, ' -&gt; result: ', result);
}</code></pre>
<blockquote>
<p><strong>Hint</strong> To access the <code>Queue</code> object (to make a <code>getJob()</code> call), you must inject it. The queue must also be registered in the module where you inject it.</p>
</blockquote>
<p>In addition to the specific event listener decorators, you can use the generic <code>@OnQueueEvent()</code> decorator in combination with either the <code>BullQueueEvents</code> or <code>BullQueueGlobalEvents</code> enum. See the <a href="https://github.com/OptimalBits/bull/blob/master/REFERENCE.md#events">Events section of the Bull reference</a> to learn more about events.</p>
<h2 id="queue-management-1">Queue management</h2>
<p>Queues have an API for management functions such as pausing and resuming, and retrieving the count of jobs in various states. See the <a href="https://github.com/OptimalBits/bull/blob/master/REFERENCE.md#queue">Queue section of the Bull reference</a> for the full API. Invoke these methods directly on the <code>Queue</code> object, as shown in the pause and resume examples below.</p>
<p>Pause a queue with the <code>pause()</code> method. A paused queue doesn't process new jobs until it's resumed, but jobs already being processed continue until they finish.</p>
<pre data-lang="typescript"><code>await audioQueue.pause();</code></pre>
<p>To resume a paused queue, use the <code>resume()</code> method, as follows:</p>
<pre data-lang="typescript"><code>await audioQueue.resume();</code></pre>
<h2 id="separate-processes-1">Separate processes</h2>
<p>Job handlers can also run in a separate (forked) process (see <a href="https://github.com/OptimalBits/bull#separate-processes">Separate processes</a> in the Bull documentation). This has several advantages:</p>
<ul>
<li>The process is sandboxed, so if it crashes, the worker isn't affected.</li>
<li>You can run blocking code without affecting the queue (jobs don't stall).</li>
<li>Better utilization of multi-core CPUs.</li>
<li>Fewer connections to Redis.</li>
</ul>
<pre data-lang='ts title="app.module"'><code>import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';
import { join } from 'node:path';

@Module({
  imports: [
    BullModule.registerQueue({
      name: 'audio',
      processors: [join(import.meta.dirname, 'processor.js')],
    }),
  ],
})
export class AppModule {}</code></pre>
<p>Because your function runs in a forked process, dependency injection (and the IoC container) isn't available. Your processor function must contain (or create) all instances of the external dependencies it needs.</p>
<pre data-lang='ts title="processor"'><code>import { Job, DoneCallback } from 'bull';

export default function (job: Job, cb: DoneCallback) {
  console.log(\`[\${process.pid}] \${JSON.stringify(job.data)}\`);
  cb(null, 'It works');
}</code></pre>
<h2 id="async-configuration-1">Async configuration</h2>
<p>You may want to pass <code>bull</code> options asynchronously instead of statically. In this case, use the <code>forRootAsync()</code> method, which provides several ways to handle async configuration.</p>
<p>One approach is to use a factory function:</p>
<pre data-lang="typescript"><code>BullModule.forRootAsync({
  useFactory: () =&gt; ({
    redis: {
      host: 'localhost',
      port: 6379,
    },
  }),
});</code></pre>
<p>The factory behaves like any other <a href="#/fundamentals/async-providers">asynchronous provider</a> (e.g., it can be <code>async</code> and can inject dependencies through <code>inject</code>).</p>
<pre data-lang="typescript"><code>BullModule.forRootAsync({
  imports: [ConfigModule],
  useFactory: async (configService: ConfigService) =&gt; ({
    redis: {
      host: configService.get('QUEUE_HOST'),
      port: configService.get('QUEUE_PORT'),
    },
  }),
  inject: [ConfigService],
});</code></pre>
<p>Alternatively, you can use the <code>useClass</code> syntax:</p>
<pre data-lang="typescript"><code>BullModule.forRootAsync({
  useClass: BullConfigService,
});</code></pre>
<p>The construction above instantiates <code>BullConfigService</code> inside <code>BullModule</code> and uses it to provide an options object by calling <code>createSharedConfiguration()</code>. This means <code>BullConfigService</code> has to implement the <code>SharedBullConfigurationFactory</code> interface, as shown below:</p>
<pre data-lang="typescript"><code>@Injectable()
class BullConfigService implements SharedBullConfigurationFactory {
  createSharedConfiguration(): BullRootModuleOptions {
    return {
      redis: {
        host: 'localhost',
        port: 6379,
      },
    };
  }
}</code></pre>
<p>To reuse a provider imported from a different module instead of creating <code>BullConfigService</code> inside <code>BullModule</code>, use the <code>useExisting</code> syntax.</p>
<pre data-lang="typescript"><code>BullModule.forRootAsync({
  imports: [ConfigModule],
  useExisting: ConfigService,
});</code></pre>
<p>This construction works the same as <code>useClass</code> with one critical difference: <code>BullModule</code> looks up imported modules to reuse an existing <code>ConfigService</code> instead of instantiating a new one.</p>
<p>Likewise, to pass queue options asynchronously, use the <code>registerQueueAsync()</code> method. Specify the <code>name</code> attribute outside the factory function.</p>
<pre data-lang="typescript"><code>BullModule.registerQueueAsync({
  name: 'audio',
  useFactory: () =&gt; ({
    redis: {
      host: 'localhost',
      port: 6379,
    },
  }),
});</code></pre>
<h2 id="example">Example</h2>
<p>A working example is available in the <a href="https://github.com/nestjs/nest/tree/master/sample/26-queues">26-queues sample</a>.</p>
`
})
