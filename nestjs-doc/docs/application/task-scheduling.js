registerDocument("/application/task-scheduling", {
  ko: `<p>작업 스케줄링은 고정 날짜와 시간에 임의 코드 (methods 또는 함수)를 실행할 수 있으며, 반복 간격에서 또는 지정된 지연 후 한 번. 리눅스 세계에서, 이것은 종종 <a href="https://en.wikipedia.org/wiki/Cron">cron</a>과 같은 도구로 OS 수준에서 처리됩니다. Node.js 앱의 경우, 몇몇 패키지는 <a href="https://github.com/kelektiv/node-cron">cron</a>-like 기능을 에뮬레이션합니다. Nest는 인기있는 Node.js cron 패키지와 통합되는 <code>@nestjs/schedule</code> 패키지를 제공합니다. 이 장은 <code>@nestjs/schedule</code> 패키지를 다룹니다.</p>
<h2 id="installation">설치</h2>
<p>그것을 사용하기 시작하려면 필수 종속을 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm install --save @nestjs/schedule</code></pre>
<p>작업 스케줄을 활성화하려면 <code>ScheduleModule</code>을 루트 <code>AppModule</code>로 가져와 <code>forRoot()</code> 정적 방법을 호출하여 아래 표시된 것과 같이:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';

@Module({
  imports: [
    ScheduleModule.forRoot()
  ],
})
export class AppModule {}</code></pre>
<p><code>forRoot()</code> 호출은 스케줄러를 초기화하고 앱 내에서 존재하는 모든 declarative cron 작업, <a href="#/application/task-scheduling#declarative-timeouts">timeouts</a> 및 간격을 등록합니다. 예정된 작업은 <code>onApplicationBootstrap</code> Lifecycle Hook에서 시작되며 모든 모듈이 적재되고 일정한 작업을 선언합니다. <a href="#/application/task-scheduling#declarative-cron-jobs">↗ cron jobs</a> <a href="#/application/task-scheduling#declarative-intervals">↗ intervals</a></p>
<blockquote>
<p>경고 통화 <code>forRoot()</code> 1 단위에서만. 각 추가 가져오기은 앱에서 <code>@Cron()</code>, <code>@Interval()</code> 및 <code>@Timeout()</code> 핸들러를 다시 등록하므로 3 개의 모듈에서 가져 오기가 각 작업이 3 번 실행됩니다.</p>
</blockquote>
<h2 id="declarative-cron-jobs">선언적인 cron 작업</h2>
<p>cron 작업은 자동으로 실행하기 위해 임의 함수 (method call)를 일정합니다. Cron 작업은 실행할 수 있습니다.</p>
<ul>
<li>지정된 날짜와 시간에 한 번.</li>
<li>재발급 기준. 재발급 작업은 지정된 간격 (예를들면, 일주일에 한 번, 매 5 분마다 한 번)에 지정된 즉시 실행할 수 있습니다.</li>
</ul>
<p><code>@Cron()</code> 데코레이터를 사용하여 cron 작업을 수행 할 수 있는 방법을 적용하여 다음과 같이 수행 할 수 있습니다.</p>
<pre data-lang="typescript"><code>import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';

@Injectable()
export class TasksService {
  private readonly logger = new Logger(TasksService.name);

  @Cron('45 * * * * *')
  handleCron() {
    this.logger.debug('Called when the current second is 45');
  }
}</code></pre>
<p>이 예에서 <code>handleCron()</code> 방법은 각각 현재 두 번째는 <code>45</code>라고합니다. 즉, <code>45</code>초표에서 1분당 한 번의 메소드가 실행됩니다.</p>
<p><code>@Cron()</code> 데코레이터는 다음과 같은 표준 cron 패턴을 지원합니다. <a href="https://man7.org/linux/man-pages/man5/crontab.5.html">↗ cron patterns</a></p>
<ul>
<li>Asterisks (예 : <code>*</code>)</li>
<li>범위와 목록 (예, <code>1-3,5</code>)</li>
<li>단계 (예, <code>*/2</code>)</li>
</ul>
<p>위의 예에서, 우리는 <code>45 * * * * *</code>을 데코레이터로 통과했습니다. 다음 키는 cron 패턴 문자열의 각 위치가 해석되는 방법을 보여줍니다.</p>
<pre class="language-javascript"><code class="language-javascript">
* * * * * *
| | | | | |
| | | | | day of week
| | | | months
| | | day of month
| | hours
| minutes
seconds (optional)
</code></pre>
<p>몇몇 표본 cron 본은:</p>
<table>
<tbody>
<tr>
<td><code>* * * * * *</code></td>
<td>각 두 번째 설명입니다.</td>
</tr>
<tr>
<td><code>45 * * * * *</code></td>
<td>45 초마다 각 분</td>
</tr>
<tr>
<td><code>0 10 * * * *</code></td>
<td>매 시간, 10 분의 시작</td>
</tr>
<tr>
<td><code>0 */30 9-17 * * *</code></td>
<td>오전 9시와 오후 5시 사이에 30 분마다</td>
</tr>
<tr>
<td><code>0 30 11 * * 1-5</code></td>
<td>월요일부터 금요일 오전 11시 30 분에</td>
</tr>
</tbody>
</table>
<p><code>@nestjs/schedule</code> 패키지는 일반적으로 사용되는 크론 패턴으로 <code>CronExpression</code> enum을 제공합니다. 다음과 같이이 enum을 사용할 수 있습니다.</p>
<pre data-lang="typescript"><code>import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';

@Injectable()
export class TasksService {
  private readonly logger = new Logger(TasksService.name);

  @Cron(CronExpression.EVERY_30_SECONDS)
  handleCron() {
    this.logger.debug('Called every 30 seconds');
  }
}</code></pre>
<p>이 예제에서 <code>handleCron()</code> 방법은 모든 <code>30</code> 초라고합니다. <code>@Cron()</code>로 자동 감싸인 모든 방법은 예외가 발생하면 <code>try-catch</code> 블록에 자동으로 감싸입니다.</p>
<p>또는 <code>@Cron()</code> 데코레이터에 JavaScript <code>Date</code> 객체를 공급할 수 있습니다. 이것은 지정된 날짜에서 정확히 한 번 실행하는 작업을 발생합니다.</p>
<blockquote>
<p><strong>Hint</strong> Use JavaScript date arithmetic to schedule jobs related to the current date. 예를 들어, <code>@Cron(new Date(Date.now() + 10 * 1000))</code>은 앱이 시작된 후 10 초를 실행하는 작업을 일정합니다.</p>
</blockquote>
<p><code>@Cron()</code> 데코레이터에 두 번째 매개 변수로 추가 옵션을 제공 할 수 있습니다.</p>
<table>
<tbody>
<tr>
<td><code>name</code></td>
<td>그 후 cron 작업을 액세스하고 제어 할 수 있습니다.</td>
</tr>
<tr>
<td><code>timeZone</code></td>
<td>실행의 시간대를 지정합니다. 이 시간대에 상대적인 시간을 조절합니다. 시간대가 유효하지 않은 경우 오류가 발생합니다. <a href="http://momentjs.com/timezone/">Moment Timezone</a> 웹 사이트에서 모든 사용 가능한 시간대를 확인할 수 있습니다.</td>
</tr>
<tr>
<td><code>utcOffset</code></td>
<td><code>timeZone</code> 옵션을 사용 대신 시간대의 오프셋을 지정합니다. <code>timeZone</code>과 결합하지 마십시오.</td>
</tr>
<tr>
<td><code>waitForCompletion</code></td>
<td><code>true</code>이면 cron 작업의 추가 인스턴스가 현재 <code>onTick</code> 콜백이 완료 될 때까지 실행되지 않습니다. 현재 cron 작업이 실행중인 동안 발생하는 모든 새로운 예정된 실행은 완전히 건너 뛰고 있습니다.</td>
</tr>
<tr>
<td><code>disabled</code></td>
<td><code>true</code>이면, 작업이 모두 실행되지 않습니다 (기본값는 <code>false</code>).</td>
</tr>
</tbody>
</table>
<pre data-lang="typescript"><code>import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';

@Injectable()
export class NotificationService {
  @Cron('* * 0 * * *', {
    name: 'notifications',
    timeZone: 'Europe/Paris',
  })
  triggerNotifications() {}
}</code></pre>
<p>동적 API를 사용하면 선언 된 후 cron 작업을 액세스하고 제어 할 수 있으며, cron job dynamically (런타임에 정의 된 cron 패턴과 함께)을 만듭니다. API를 통해 선언적인 cron 작업을 액세스하려면 <code>name</code>과 함께 작업에 대해 옵션 객체 (예: 데코레이터 선택 두 번째 인수)의 <code>name</code> 속성을 전달해야 합니다. <a href="#/application/task-scheduling#dynamic-schedule-module-api">↗ dynamic API</a></p>
<h2 id="declarative-intervals">선언 간격</h2>
<p>지정된 (recurring) 간격에서 실행해야 하는 방법을 선언하려면 <code>@Interval()</code> 데코레이터와 메서드 정의를 접두하십시오. 아래 보이는 것처럼 데코레이터에 대한 간격값을 밀리 초의 숫자로 전달하십시오.</p>
<pre data-lang="typescript"><code>@Interval(10000)
handleInterval() {
  this.logger.debug('Called every 10 seconds');
}</code></pre>
<blockquote>
<p><strong>Hint</strong> 이 메커니즘은 후드 아래에 JavaScript <code>setInterval()</code> 기능을 사용합니다. 이력서 작업을 일정으로 사용할 수도 있습니다.</p>
</blockquote>
<p>동적 API를 통해 클래스를 선언하는 외부에서 선언 간격을 제어하려면 다음 구성을 사용하여 이름과 간격을 연결하십시오. <a href="#/application/task-scheduling#dynamic-schedule-module-api">↗ dynamic API</a></p>
<pre data-lang="typescript"><code>@Interval('notifications', 2500)
handleInterval() {}</code></pre>
<p><code>@Interval()</code>과는 별도로 <code>try-catch</code> 블록에 자동 감싸는 방법, 예외가 발생하면 콘솔에 로그인됩니다.</p>
<p>동적 API는 동적 간격을 생성 할 수 있으며, 간격의 속성이 실행 시간에 정의되고 목록 및 삭제됩니다. <a href="#/application/task-scheduling#dynamic-intervals">↗ dynamic API</a></p>
<h2 id="declarative-timeouts">선언적인 타임아웃</h2>
<p>지정된 타임아웃 후 한 번 실행해야 하는 방법을 선언하려면 <code>@Timeout()</code> 데코레이터와 메서드 정의를 접두하십시오. Application start(밀리초)에서 decorator에 시간을 상쇄합니다.</p>
<pre data-lang="typescript"><code>@Timeout(5000)
handleTimeout() {
  this.logger.debug('Called once after 5 seconds');
}</code></pre>
<blockquote>
<p><strong>Hint</strong> 이 기계장치는 두건의 밑에 자바 스크립트 <code>setTimeout()</code> 기능을 이용합니다.</p>
</blockquote>
<p><code>@Timeout()</code>과는 별도로 <code>try-catch</code> 블록에 자동 감싸는 방법, 예외가 발생하면 콘솔에 로그인됩니다.</p>
<p>동적 API를 통해 클래스를 선언하는 외부에서 선언한 타임아웃을 제어하려면 다음 구성을 사용하여 이름을 가진 타임아웃을 연결하십시오. <a href="#/application/task-scheduling#dynamic-schedule-module-api">↗ dynamic API</a></p>
<pre data-lang="typescript"><code>@Timeout('notifications', 2500)
handleTimeout() {}</code></pre>
<p>동적 API는 동적 타임아웃을 만들 수 있으며, 타임아웃의 속성이 실행 시간에 정의되고, 목록 및 삭제할 수 있습니다. <a href="#/application/task-scheduling#dynamic-timeouts">↗ dynamic API</a></p>
<h2 id="dynamic-schedule-module-api">동적 스케줄 모듈 API</h2>
<p><code>@nestjs/schedule</code> 모듈은 선명한 cron 작업, 타임아웃 및 간격을 관리하기 위한 동적 API를 제공합니다. API는 동적 cron 작업, 타임 아웃 및 간격을 만들고 관리할 수 있도록 런타임에 정의된 속성을 정의합니다. <a href="#/application/task-scheduling#declarative-cron-jobs">↗ cron jobs</a> <a href="#/application/task-scheduling#declarative-timeouts">↗ timeouts</a> <a href="#/application/task-scheduling#declarative-intervals">↗ intervals</a></p>
<h2 id="dynamic-cron-jobs">동적 cron 작업</h2>
<p><code>SchedulerRegistry</code> API를 사용하여 코드에서 어디에서나 <code>CronJob</code> 인스턴스에 대한 참조를 가져옵니다. 먼저, <code>SchedulerRegistry</code> 표준 생성기 주입을 사용하여 주입하십시오.</p>
<pre data-lang="typescript"><code>constructor(private schedulerRegistry: SchedulerRegistry) {}</code></pre>
<blockquote>
<p><strong>Hint</strong>는 <code>@nestjs/schedule</code> 패키지에서 <code>SchedulerRegistry</code>을 가져갑니다.</p>
</blockquote>
<p>그런 다음 클래스에서 사용하십시오. cron job을 다음과 같은 선언으로 만들 수 있었습니다.</p>
<pre data-lang="typescript"><code>@Cron('* * 8 * * *', {
  name: 'notifications',
})
triggerNotifications() {}</code></pre>
<p>다음을 사용하여이 작업을 액세스 :</p>
<pre data-lang="typescript"><code>const job = this.schedulerRegistry.getCronJob('notifications');

job.stop();
console.log(job.lastDate());</code></pre>
<p><code>getCronJob()</code> 메소드는 cron job이라는 이름을 반환합니다. 반환된 <code>CronJob</code> 객체는 다음과 같은 메소드를 가지고 있습니다.</p>
<ul>
<li><code>stop()</code> - 실행 예정된 작업 중지.</li>
<li><code>start()</code> - 중지 된 작업을 다시 시작합니다.</li>
<li><code>setTime(time: CronTime)</code> - 일정을 업데이트하고 이미 실행 된 경우 작업을 다시 시작합니다. 작업이 중지되면 <code>start()</code>을 호출하여 새로운 일정에 실행하십시오.</li>
<li><code>lastDate()</code> - 작업의 마지막 실행을 나타내는 JavaScript <code>Date</code>를 반환, 또는 <code>null</code> 아직 실행되지 않은 경우.</li>
<li><code>nextDate()</code> - 다음 작업을 실행할 때 날짜의 <code>DateTime</code> 표현을 반환합니다.</li>
<li><code>nextDates(count: number)</code> - 작업 실행을 트리거 할 날짜의 다음 세트에 대한 <code>DateTime</code> 표현의 배열 (의 크기 <code>count</code>)를 반환합니다. <code>count</code> 기본값은 0이며 빈 배열을 반환합니다.</li>
</ul>
<blockquote>
<p><code>DateTime</code> 객체 (룩스톤 타입)에 <strong>Hint</strong> Call <code>toJSDate()</code>은 해당 JavaScript <code>Date</code>로 변환합니다. <a href="https://moment.github.io/luxon/">↗ Luxon</a></p>
</blockquote>
<p><code>SchedulerRegistry#addCronJob</code> 메소드를 동적으로 사용하는 새로운 Cron 작업을 만듭니다.</p>
<pre data-lang="typescript"><code>addCronJob(name: string, seconds: string) {
  const job = new CronJob(\`\${seconds} * * * * *\`, () =&gt; {
    this.logger.warn(\`time (\${seconds}) for job \${name} to run!\`);
  });

  this.schedulerRegistry.addCronJob(name, job);
  job.start();

  this.logger.warn(
    \`job \${name} added for each minute at \${seconds} seconds!\`,
  );
}</code></pre>
<p>이 코드는 <code>cron</code> 패키지에서 <code>CronJob</code> 클래스를 사용하여 <code>cron</code> 작업을 만듭니다. <code>CronJob</code> 생성기는 <code>cron</code> 패턴(<code>@Cron()</code> 데코레이터와 동일)을 첫 번째 인수로 옮기고 <code>cron</code> 타이머가 두 번째 인수로 불을 때 호출합니다. <code>SchedulerRegistry#addCronJob</code> 방법은 두 개의 인수가 걸립니다. <code>CronJob</code>의 이름을, <code>CronJob</code> 객체 자체. <a href="#/application/task-scheduling#declarative-cron-jobs">↗ decorator</a></p>
<blockquote>
<p>경고 <code>SchedulerRegistry</code>을 액세스하기 전에 주입하십시오. <code>cron</code> 패키지에서 <code>CronJob</code>를 가져 가라.</p>
</blockquote>
<p><code>SchedulerRegistry#deleteCronJob</code> 메소드를 사용하여 명명 된 cron 작업을 삭제하십시오. 다음과 같습니다.</p>
<pre data-lang="typescript"><code>deleteCron(name: string) {
  this.schedulerRegistry.deleteCronJob(name);
  this.logger.warn(\`job \${name} deleted!\`);
}</code></pre>
<p><code>SchedulerRegistry#getCronJobs</code> 메소드를 사용하여 모든 cron 작업을 나열하십시오. 다음과 같습니다.</p>
<pre data-lang="typescript"><code>getCrons() {
  const jobs = this.schedulerRegistry.getCronJobs();
  jobs.forEach((value, key, map) =&gt; {
    let next;
    try {
      next = value.nextDate().toJSDate();
    } catch (e) {
      next = 'error: next fire date is in the past!';
    }
    this.logger.log(\`job: \${key} -&gt; next: \${next}\`);
  });
}</code></pre>
<p><code>getCronJobs()</code> 메서드는 <code>Map</code>를 반환합니다. 이 코드는지도를 통해 그것을 저장하고 <code>nextDate()</code> 각 <code>CronJob</code>의 방법을 호출합니다. <code>CronJob</code> API에서 <code>nextDate()</code>는 이미 불을 겪고 미래의 발사 날짜가 없습니다.</p>
<h2 id="dynamic-intervals">동적인 간격</h2>
<p><code>SchedulerRegistry#getInterval</code> 방법의 간격에 대한 참조를 가져옵니다. 위, 표준 생성기 주입을 사용하여 <code>SchedulerRegistry</code> 주입 :</p>
<pre data-lang="typescript"><code>constructor(private schedulerRegistry: SchedulerRegistry) {}</code></pre>
<p>그런 다음 다음과 같이 사용하십시오:</p>
<pre data-lang="typescript"><code>const interval = this.schedulerRegistry.getInterval('notifications');
clearInterval(interval);</code></pre>
<p><code>SchedulerRegistry#addInterval</code> 메소드를 사용하여 동적으로 새로운 간격을 만듭니다.</p>
<pre data-lang="typescript"><code>addInterval(name: string, milliseconds: number) {
  const callback = () =&gt; {
    this.logger.warn(\`Interval \${name} executing at time (\${milliseconds})!\`);
  };

  const interval = setInterval(callback, milliseconds);
  this.schedulerRegistry.addInterval(name, interval);
}</code></pre>
<p>이 코드는 표준 JavaScript 간격을 생성, 다음 <code>SchedulerRegistry#addInterval</code> 메소드에 전달. 즉, 두 개의 인수가 걸립니다: 간격의 이름을, 그리고 간격 자체.</p>
<p><code>SchedulerRegistry#deleteInterval</code> 메소드를 사용하여 이름을 딴 간격을 다음과 같이 삭제하십시오.</p>
<pre data-lang="typescript"><code>deleteInterval(name: string) {
  this.schedulerRegistry.deleteInterval(name);
  this.logger.warn(\`Interval \${name} deleted!\`);
}</code></pre>
<p><code>SchedulerRegistry#getIntervals</code> 메소드를 사용하여 모든 간격의 이름을 나열합니다.</p>
<pre data-lang="typescript"><code>getIntervals() {
  const intervals = this.schedulerRegistry.getIntervals();
  intervals.forEach(key =&gt; this.logger.log(\`Interval: \${key}\`));
}</code></pre>
<h2 id="dynamic-timeouts">Dynamic Timeouts</h2>
<p><code>SchedulerRegistry#getTimeout</code> 메서드를 사용하여 타임아웃에 대한 참조를 가져옵니다. 위와 같이, 표준 생성기 주입을 사용하여 <code>SchedulerRegistry</code>를 주입하십시오:</p>
<pre data-lang="typescript"><code>constructor(private readonly schedulerRegistry: SchedulerRegistry) {}</code></pre>
<p>그런 다음 다음과 같이 사용하십시오:</p>
<pre data-lang="typescript"><code>const timeout = this.schedulerRegistry.getTimeout('notifications');
clearTimeout(timeout);</code></pre>
<p><code>SchedulerRegistry#addTimeout</code> 메소드를 사용하여 동적으로 새로운 타임 아웃을 만듭니다.</p>
<pre data-lang="typescript"><code>addTimeout(name: string, milliseconds: number) {
  const callback = () =&gt; {
    this.logger.warn(\`Timeout \${name} executing after (\${milliseconds})!\`);
  };

  const timeout = setTimeout(callback, milliseconds);
  this.schedulerRegistry.addTimeout(name, timeout);
}</code></pre>
<p>이 코드는 표준 자바 스크립트 타임 아웃을 생성, 그 다음 <code>SchedulerRegistry#addTimeout</code> 방법에 전달. 즉, 방법은 두 개의 인수를 가지고: 타임 아웃의 이름을, 그리고 타임 아웃 자체.</p>
<p><code>SchedulerRegistry#deleteTimeout</code> 메소드를 사용하여 지정된 타임 아웃을 삭제하십시오.</p>
<pre data-lang="typescript"><code>deleteTimeout(name: string) {
  this.schedulerRegistry.deleteTimeout(name);
  this.logger.warn(\`Timeout \${name} deleted!\`);
}</code></pre>
<p><code>SchedulerRegistry#getTimeouts</code> 메소드를 사용하여 모든 타임 아웃의 이름을 나열합니다.</p>
<pre data-lang="typescript"><code>getTimeouts() {
  const timeouts = this.schedulerRegistry.getTimeouts();
  timeouts.forEach(key =&gt; this.logger.log(\`Timeout: \${key}\`));
}</code></pre>
<h2 id="running-on-several-instances">여러 인스턴스에서 실행하는 것</h2>
<p>스케줄러는 모든 작업에서 애플리케이션의 모든 프로세스를 실행합니다. 로드밸런서 뒤에 세 개의 인스턴스를 사용하여 <code>@Cron('0 2 * * *')</code>과 함께 예정된 작업은 밤 3 번 실행합니다. 세 개의 송장 내보내기, 알림 이메일의 세 배치.</p>
<p>진드기에 한 인스턴스에 작업을 실행하려면 <a href="#/reliability/locks">@nestjs/locks</a>에서 <code>@OnOneInstance()</code>을 <code>@Cron()</code>, <code>@Interval()</code> 또는 <code>@Timeout()</code> 꾸러미 옆에 추가하십시오.</p>
<pre data-lang="typescript"><code>import { Injectable } from '@nestjs/common';
import { OnOneInstance } from '@nestjs/locks';
import { Cron } from '@nestjs/schedule';

@Injectable()
export class InvoicesJob {
  @Cron('0 2 * * *')
  @OnOneInstance({ key: 'invoices:nightly-export' })
  async exportInvoices() {
    // ...
  }
}</code></pre>
<p>인스턴스는 PostgreSQL 데이터베이스 또는 Redis와 같은 자물쇠 저장소를 통해 좌표합니다. 작업에 대한 첫 번째 인스턴스는 임대를 가져 와서 갱신하는 동안, 다른 인스턴스는 그 대신 쿼싱을 건너 뛰는 그들의 진드기를 건너 뛰습니다. 소유자가 중지되면, 또 다른 인스턴스는 다음 틱에서 작업을 수행한다. 그 간격보다 더 길게 걸릴 수있는 작업은 <code>@WithoutOverlapping()</code>을 얻고, 이전 실행이 여전히 진행되는 동안 진드기를 건너. <a href="#/reliability/locks">분산 잠금</a>은 모듈과 상점을 등록하는 방법을 보여줍니다.</p>
<h2 id="knowing-a-cron-job-actually-ran">cron 일자리를 실제로 알 수 있습니다.</h2>
<p>던지는 예정된 작업은 당신이 듣는 문제입니다. 멈춰야 할 예정된 작업 (공정 충돌, 컨테이너가 멸종되었는지, 배포는 <code>@Cron()</code> 표현을 태풍으로 배송했습니다)는 보고서가 누락 될 때까지 아무런 문제가 없습니다.</p>
<p>이것은 실패 모드 cron 모니터링은 존재, 및 <a href="https://www.observe.nestjs.com/">NestJS Observe</a>는 제 3 자 핑 서비스 또는 작업에 대한 심박 URL을 커버하는 그것의 방법을 밖으로 호출. 일정한 실행은 작업으로 보고되며, 큐어 소비자와 함께, 지속 시간, 결과, 실패 이유를 각각 포함합니다. 일 침묵 경고 규칙은 2 분에서 7 일까지 어느 곳에서나 설정된 공차 내에서 보고되지 않은 경우 불을 경고합니다. "<code>daily-invoices</code>이 지난 26 시간 동안보고되지 않은 경우 나를 경고하십시오.</p>
<p>두 세부 사항은이 실제를 noisy보다는. 아무것도 불이 없다고보고하지 않은 범위, 그래서 당신은 아직 통합되지 않은 무언가에 대한 페이지를하지 않고 작업 배 전에 규칙을 추가 할 수 있습니다. 그리고 규칙은 재발견 일정을 수행하므로 합법적으로 주말에 실행하지 않는 일은 토요일에 누군가가 일어나지 않습니다.</p>
<p>자체 진행 상황을 보고해야 하는 핸들러는 <code>TracerService</code>과 레코드 스팬 또는 사용자 정의 메트릭스를 실행 중으로 나눌 수 있습니다. 특정한 값은 추적에 묶지 않습니다. 따라서 그들은 cron 일 및 lifecycle 걸이에서 alike 보고될 수 있습니다. 그에 대한 매뉴얼 계측, 설정을위한 <a href="#/observability/overview">Observability</a> 장. <a href="#/observability/manual-instrumentation">↗ 수동 계측</a></p>
<h2 id="example">예제</h2>
<p>작업 예는 27 개 샘플에서 사용할 수 있습니다. <a href="https://github.com/nestjs/nest/tree/master/sample/27-scheduling">↗ 27-scheduling sample</a></p>
`,
  en: `<p>Task scheduling lets you run arbitrary code (methods or functions) at a fixed date and time, at recurring intervals, or once after a specified delay. In the Linux world, this is often handled at the OS level by tools like <a href="https://en.wikipedia.org/wiki/Cron">cron</a>. For Node.js apps, several packages emulate cron-like functionality. Nest provides the <code>@nestjs/schedule</code> package, which integrates with the popular Node.js <a href="https://github.com/kelektiv/node-cron">cron</a> package. This chapter covers the <code>@nestjs/schedule</code> package.</p>
<h2 id="installation">Installation</h2>
<p>To begin using it, install the required dependencies.</p>
<pre data-lang="bash"><code>$ npm install --save @nestjs/schedule</code></pre>
<p>To activate job scheduling, import the <code>ScheduleModule</code> into the root <code>AppModule</code> and call the <code>forRoot()</code> static method, as shown below:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';

@Module({
  imports: [
    ScheduleModule.forRoot()
  ],
})
export class AppModule {}</code></pre>
<p>The <code>forRoot()</code> call initializes the scheduler and registers any declarative <a href="#/application/task-scheduling#declarative-cron-jobs">cron jobs</a>, <a href="#/application/task-scheduling#declarative-timeouts">timeouts</a>, and <a href="#/application/task-scheduling#declarative-intervals">intervals</a> that exist within your app. The scheduled jobs start in the <code>onApplicationBootstrap</code> lifecycle hook, which ensures that all modules have loaded and declared their scheduled jobs.</p>
<blockquote>
<p><strong>Warning</strong> Call <code>forRoot()</code> in one module only. Each additional import registers every <code>@Cron()</code>, <code>@Interval()</code> and <code>@Timeout()</code> handler in your app again, so importing it in three modules makes each job run three times.</p>
</blockquote>
<h2 id="declarative-cron-jobs">Declarative cron jobs</h2>
<p>A cron job schedules an arbitrary function (method call) to run automatically. Cron jobs can run:</p>
<ul>
<li>Once, at a specified date and time.</li>
<li>On a recurring basis. Recurring jobs can run at a specified instant within a specified interval (e.g., once per hour, once per week, once every 5 minutes).</li>
</ul>
<p>Declare a cron job by applying the <code>@Cron()</code> decorator to the method that contains the code to execute, as follows:</p>
<pre data-lang="typescript"><code>import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';

@Injectable()
export class TasksService {
  private readonly logger = new Logger(TasksService.name);

  @Cron('45 * * * * *')
  handleCron() {
    this.logger.debug('Called when the current second is 45');
  }
}</code></pre>
<p>In this example, the <code>handleCron()</code> method is called each time the current second is <code>45</code>. In other words, the method runs once per minute, at the 45-second mark.</p>
<p>The <code>@Cron()</code> decorator supports the following standard <a href="https://man7.org/linux/man-pages/man5/crontab.5.html">cron patterns</a>:</p>
<ul>
<li>Asterisks (e.g., <code>*</code>)</li>
<li>Ranges and lists (e.g., <code>1-3,5</code>)</li>
<li>Steps (e.g., <code>*/2</code>)</li>
</ul>
<p>In the example above, we passed <code>45 * * * * *</code> to the decorator. The following key shows how each position in the cron pattern string is interpreted:</p>
<pre class="language-javascript"><code class="language-javascript">
* * * * * *
| | | | | |
| | | | | day of week
| | | | months
| | | day of month
| | hours
| minutes
seconds (optional)
</code></pre>
<p>Some sample cron patterns are:</p>
<table>
<tbody>
<tr>
<td><code>* * * * * *</code></td>
<td>every second</td>
</tr>
<tr>
<td><code>45 * * * * *</code></td>
<td>every minute, on the 45th second</td>
</tr>
<tr>
<td><code>0 10 * * * *</code></td>
<td>every hour, at the start of the 10th minute</td>
</tr>
<tr>
<td><code>0 */30 9-17 * * *</code></td>
<td>every 30 minutes between 9am and 5pm</td>
</tr>
<tr>
<td><code>0 30 11 * * 1-5</code></td>
<td>Monday to Friday at 11:30am</td>
</tr>
</tbody>
</table>
<p>The <code>@nestjs/schedule</code> package provides the <code>CronExpression</code> enum with commonly used cron patterns. You can use this enum as follows:</p>
<pre data-lang="typescript"><code>import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';

@Injectable()
export class TasksService {
  private readonly logger = new Logger(TasksService.name);

  @Cron(CronExpression.EVERY_30_SECONDS)
  handleCron() {
    this.logger.debug('Called every 30 seconds');
  }
}</code></pre>
<p>In this example, the <code>handleCron()</code> method is called every <code>30</code> seconds. Every method annotated with <code>@Cron()</code> is automatically wrapped in a <code>try-catch</code> block, so if an exception occurs, it's logged to the console.</p>
<p>Alternatively, you can supply a JavaScript <code>Date</code> object to the <code>@Cron()</code> decorator. This causes the job to execute exactly once, at the specified date.</p>
<blockquote>
<p><strong>Hint</strong> Use JavaScript date arithmetic to schedule jobs relative to the current date. For example, <code>@Cron(new Date(Date.now() + 10 * 1000))</code> schedules a job to run 10 seconds after the app starts.</p>
</blockquote>
<p>You can also supply additional options as the second parameter to the <code>@Cron()</code> decorator.</p>
<table>
<tbody>
<tr>
<td><code>name</code></td>
<td>
        Lets you access and control a cron job after it's been declared.
      </td>
</tr>
<tr>
<td><code>timeZone</code></td>
<td>
        Specifies the time zone for the execution. This modifies the actual time relative to your time zone. If the time zone is invalid, an error is thrown. You can check all available time zones on the <a href="http://momentjs.com/timezone/">Moment Timezone</a> website.
      </td>
</tr>
<tr>
<td><code>utcOffset</code></td>
<td>
        Specifies the offset of your time zone instead of using the <code>timeZone</code> option. Don't combine it with <code>timeZone</code>.
      </td>
</tr>
<tr>
<td><code>waitForCompletion</code></td>
<td>
        If <code>true</code>, no additional instances of the cron job run until the current <code>onTick</code> callback completes. Any new scheduled executions that occur while the current cron job is running are skipped entirely.
      </td>
</tr>
<tr>
<td><code>disabled</code></td>
<td>
        If <code>true</code>, the job is not executed at all (defaults to <code>false</code>).
      </td>
</tr>
</tbody>
</table>
<pre data-lang="typescript"><code>import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';

@Injectable()
export class NotificationService {
  @Cron('* * 0 * * *', {
    name: 'notifications',
    timeZone: 'Europe/Paris',
  })
  triggerNotifications() {}
}</code></pre>
<p>With the <a href="#/application/task-scheduling#dynamic-schedule-module-api">dynamic API</a>, you can access and control a cron job after it's been declared, or create a cron job dynamically (with its cron pattern defined at runtime). To access a declarative cron job via the API, you must associate the job with a name by passing the <code>name</code> property in the options object (the decorator's optional second argument).</p>
<h2 id="declarative-intervals">Declarative intervals</h2>
<p>To declare that a method should run at a specified (recurring) interval, prefix the method definition with the <code>@Interval()</code> decorator. Pass the interval value to the decorator as a number in milliseconds, as shown below:</p>
<pre data-lang="typescript"><code>@Interval(10000)
handleInterval() {
  this.logger.debug('Called every 10 seconds');
}</code></pre>
<blockquote>
<p><strong>Hint</strong> This mechanism uses the JavaScript <code>setInterval()</code> function under the hood. You can also use a cron job to schedule recurring jobs.</p>
</blockquote>
<p>To control your declarative interval from outside the declaring class via the <a href="#/application/task-scheduling#dynamic-schedule-module-api">dynamic API</a>, associate the interval with a name using the following construction:</p>
<pre data-lang="typescript"><code>@Interval('notifications', 2500)
handleInterval() {}</code></pre>
<p>Every method annotated with <code>@Interval()</code> is automatically wrapped in a <code>try-catch</code> block, so if an exception occurs, it's logged to the console.</p>
<p>The <a href="#/application/task-scheduling#dynamic-intervals">dynamic API</a> also enables <strong>creating</strong> dynamic intervals, where the interval's properties are defined at runtime, and <strong>listing and deleting</strong> them.</p>
<h2 id="declarative-timeouts">Declarative timeouts</h2>
<p>To declare that a method should run once after a specified timeout, prefix the method definition with the <code>@Timeout()</code> decorator. Pass the time offset from application startup (in milliseconds) to the decorator, as shown below:</p>
<pre data-lang="typescript"><code>@Timeout(5000)
handleTimeout() {
  this.logger.debug('Called once after 5 seconds');
}</code></pre>
<blockquote>
<p><strong>Hint</strong> This mechanism uses the JavaScript <code>setTimeout()</code> function under the hood.</p>
</blockquote>
<p>Every method annotated with <code>@Timeout()</code> is automatically wrapped in a <code>try-catch</code> block, so if an exception occurs, it's logged to the console.</p>
<p>To control your declarative timeout from outside the declaring class via the <a href="#/application/task-scheduling#dynamic-schedule-module-api">dynamic API</a>, associate the timeout with a name using the following construction:</p>
<pre data-lang="typescript"><code>@Timeout('notifications', 2500)
handleTimeout() {}</code></pre>
<p>The <a href="#/application/task-scheduling#dynamic-timeouts">dynamic API</a> also enables <strong>creating</strong> dynamic timeouts, where the timeout's properties are defined at runtime, and <strong>listing and deleting</strong> them.</p>
<h2 id="dynamic-schedule-module-api">Dynamic schedule module API</h2>
<p>The <code>@nestjs/schedule</code> module provides a dynamic API for managing declarative <a href="#/application/task-scheduling#declarative-cron-jobs">cron jobs</a>, <a href="#/application/task-scheduling#declarative-timeouts">timeouts</a>, and <a href="#/application/task-scheduling#declarative-intervals">intervals</a>. The API also lets you create and manage <strong>dynamic</strong> cron jobs, timeouts, and intervals, whose properties are defined at runtime.</p>
<h2 id="dynamic-cron-jobs">Dynamic cron jobs</h2>
<p>Obtain a reference to a <code>CronJob</code> instance by name from anywhere in your code using the <code>SchedulerRegistry</code> API. First, inject <code>SchedulerRegistry</code> using standard constructor injection:</p>
<pre data-lang="typescript"><code>constructor(private schedulerRegistry: SchedulerRegistry) {}</code></pre>
<blockquote>
<p><strong>Hint</strong> Import the <code>SchedulerRegistry</code> from the <code>@nestjs/schedule</code> package.</p>
</blockquote>
<p>Then use it in a class. Assume a cron job was created with the following declaration:</p>
<pre data-lang="typescript"><code>@Cron('* * 8 * * *', {
  name: 'notifications',
})
triggerNotifications() {}</code></pre>
<p>Access this job using the following:</p>
<pre data-lang="typescript"><code>const job = this.schedulerRegistry.getCronJob('notifications');

job.stop();
console.log(job.lastDate());</code></pre>
<p>The <code>getCronJob()</code> method returns the named cron job. The returned <code>CronJob</code> object has the following methods:</p>
<ul>
<li><code>stop()</code> - stops a job that is scheduled to run.</li>
<li><code>start()</code> - restarts a job that has been stopped.</li>
<li><code>setTime(time: CronTime)</code> - updates the schedule and restarts the job only if it was already running. If the job was stopped, call <code>start()</code> to run it on the new schedule.</li>
<li><code>lastDate()</code> - returns a JavaScript <code>Date</code> representing the last execution of the job, or <code>null</code> if it hasn't run yet.</li>
<li><code>nextDate()</code> - returns a <code>DateTime</code> representation of the date when the next execution of the job is scheduled.</li>
<li><code>nextDates(count: number)</code> - returns an array (of size <code>count</code>) of <code>DateTime</code> representations for the next set of dates that will trigger job execution. <code>count</code> defaults to 0, which returns an empty array.</li>
</ul>
<blockquote>
<p><strong>Hint</strong> Call <code>toJSDate()</code> on a <code>DateTime</code> object (a <a href="https://moment.github.io/luxon/">Luxon</a> type) to convert it to the equivalent JavaScript <code>Date</code>.</p>
</blockquote>
<p><strong>Create</strong> a new cron job dynamically using the <code>SchedulerRegistry#addCronJob</code> method, as follows:</p>
<pre data-lang="typescript"><code>addCronJob(name: string, seconds: string) {
  const job = new CronJob(\`\${seconds} * * * * *\`, () =&gt; {
    this.logger.warn(\`time (\${seconds}) for job \${name} to run!\`);
  });

  this.schedulerRegistry.addCronJob(name, job);
  job.start();

  this.logger.warn(
    \`job \${name} added for each minute at \${seconds} seconds!\`,
  );
}</code></pre>
<p>This code uses the <code>CronJob</code> class from the <code>cron</code> package to create the cron job. The <code>CronJob</code> constructor takes a cron pattern (like the <code>@Cron()</code> <a href="#/application/task-scheduling#declarative-cron-jobs">decorator</a>) as its first argument, and a callback to execute when the cron timer fires as its second argument. The <code>SchedulerRegistry#addCronJob</code> method takes two arguments: a name for the <code>CronJob</code>, and the <code>CronJob</code> object itself.</p>
<blockquote>
<p><strong>Warning</strong> Remember to inject the <code>SchedulerRegistry</code> before accessing it. Import <code>CronJob</code> from the <code>cron</code> package.</p>
</blockquote>
<p><strong>Delete</strong> a named cron job using the <code>SchedulerRegistry#deleteCronJob</code> method, as follows:</p>
<pre data-lang="typescript"><code>deleteCron(name: string) {
  this.schedulerRegistry.deleteCronJob(name);
  this.logger.warn(\`job \${name} deleted!\`);
}</code></pre>
<p><strong>List</strong> all cron jobs using the <code>SchedulerRegistry#getCronJobs</code> method, as follows:</p>
<pre data-lang="typescript"><code>getCrons() {
  const jobs = this.schedulerRegistry.getCronJobs();
  jobs.forEach((value, key, map) =&gt; {
    let next;
    try {
      next = value.nextDate().toJSDate();
    } catch (e) {
      next = 'error: next fire date is in the past!';
    }
    this.logger.log(\`job: \${key} -&gt; next: \${next}\`);
  });
}</code></pre>
<p>The <code>getCronJobs()</code> method returns a <code>Map</code>. This code iterates over the map and calls the <code>nextDate()</code> method of each <code>CronJob</code>. In the <code>CronJob</code> API, <code>nextDate()</code> throws an exception if a job has already fired and has no future firing date.</p>
<h2 id="dynamic-intervals">Dynamic intervals</h2>
<p>Obtain a reference to an interval with the <code>SchedulerRegistry#getInterval</code> method. As above, inject <code>SchedulerRegistry</code> using standard constructor injection:</p>
<pre data-lang="typescript"><code>constructor(private schedulerRegistry: SchedulerRegistry) {}</code></pre>
<p>Then use it as follows:</p>
<pre data-lang="typescript"><code>const interval = this.schedulerRegistry.getInterval('notifications');
clearInterval(interval);</code></pre>
<p><strong>Create</strong> a new interval dynamically using the <code>SchedulerRegistry#addInterval</code> method, as follows:</p>
<pre data-lang="typescript"><code>addInterval(name: string, milliseconds: number) {
  const callback = () =&gt; {
    this.logger.warn(\`Interval \${name} executing at time (\${milliseconds})!\`);
  };

  const interval = setInterval(callback, milliseconds);
  this.schedulerRegistry.addInterval(name, interval);
}</code></pre>
<p>This code creates a standard JavaScript interval, then passes it to the <code>SchedulerRegistry#addInterval</code> method.
That method takes two arguments: a name for the interval, and the interval itself.</p>
<p><strong>Delete</strong> a named interval using the <code>SchedulerRegistry#deleteInterval</code> method, as follows:</p>
<pre data-lang="typescript"><code>deleteInterval(name: string) {
  this.schedulerRegistry.deleteInterval(name);
  this.logger.warn(\`Interval \${name} deleted!\`);
}</code></pre>
<p><strong>List</strong> the names of all intervals using the <code>SchedulerRegistry#getIntervals</code> method, as follows:</p>
<pre data-lang="typescript"><code>getIntervals() {
  const intervals = this.schedulerRegistry.getIntervals();
  intervals.forEach(key =&gt; this.logger.log(\`Interval: \${key}\`));
}</code></pre>
<h2 id="dynamic-timeouts">Dynamic timeouts</h2>
<p>Obtain a reference to a timeout with the <code>SchedulerRegistry#getTimeout</code> method. As above, inject <code>SchedulerRegistry</code> using standard constructor injection:</p>
<pre data-lang="typescript"><code>constructor(private readonly schedulerRegistry: SchedulerRegistry) {}</code></pre>
<p>Then use it as follows:</p>
<pre data-lang="typescript"><code>const timeout = this.schedulerRegistry.getTimeout('notifications');
clearTimeout(timeout);</code></pre>
<p><strong>Create</strong> a new timeout dynamically using the <code>SchedulerRegistry#addTimeout</code> method, as follows:</p>
<pre data-lang="typescript"><code>addTimeout(name: string, milliseconds: number) {
  const callback = () =&gt; {
    this.logger.warn(\`Timeout \${name} executing after (\${milliseconds})!\`);
  };

  const timeout = setTimeout(callback, milliseconds);
  this.schedulerRegistry.addTimeout(name, timeout);
}</code></pre>
<p>This code creates a standard JavaScript timeout, then passes it to the <code>SchedulerRegistry#addTimeout</code> method.
That method takes two arguments: a name for the timeout, and the timeout itself.</p>
<p><strong>Delete</strong> a named timeout using the <code>SchedulerRegistry#deleteTimeout</code> method, as follows:</p>
<pre data-lang="typescript"><code>deleteTimeout(name: string) {
  this.schedulerRegistry.deleteTimeout(name);
  this.logger.warn(\`Timeout \${name} deleted!\`);
}</code></pre>
<p><strong>List</strong> the names of all timeouts using the <code>SchedulerRegistry#getTimeouts</code> method, as follows:</p>
<pre data-lang="typescript"><code>getTimeouts() {
  const timeouts = this.schedulerRegistry.getTimeouts();
  timeouts.forEach(key =&gt; this.logger.log(\`Timeout: \${key}\`));
}</code></pre>
<h2 id="running-on-several-instances">Running on several instances</h2>
<p>The scheduler runs every job in every process of your application. With three instances behind a load balancer, a job scheduled with <code>@Cron('0 2 * * *')</code> runs three times a night: three invoice exports, three batches of reminder emails.</p>
<p>To run a job on one instance per tick, add <code>@OnOneInstance()</code> from <a href="#/reliability/locks"><code>@nestjs/locks</code></a> next to its <code>@Cron()</code>, <code>@Interval()</code> or <code>@Timeout()</code> decorator:</p>
<pre data-lang="typescript"><code>import { Injectable } from '@nestjs/common';
import { OnOneInstance } from '@nestjs/locks';
import { Cron } from '@nestjs/schedule';

@Injectable()
export class InvoicesJob {
  @Cron('0 2 * * *')
  @OnOneInstance({ key: 'invoices:nightly-export' })
  async exportInvoices() {
    // ...
  }
}</code></pre>
<p>The instances coordinate through a lock store they share, such as your PostgreSQL database or Redis. The first instance to fire the job takes a lease on it and keeps renewing it while it's up, and the other instances skip their ticks instead of queuing them. If the owner stops, another instance takes the job over at its next tick. A job that can take longer than its interval also gets <code>@WithoutOverlapping()</code>, which skips a tick while the previous run is still going. <a href="#/reliability/locks">Distributed locks</a> shows how to register the module and the store.</p>
<h2 id="knowing-a-cron-job-actually-ran">Knowing a cron job actually ran</h2>
<p>A scheduled job that throws is a problem you will hear about. A scheduled job that silently <em>stops being scheduled</em> (the process crashed, the container was descheduled, a deploy shipped a <code>@Cron()</code> expression with a typo) is a problem nobody hears about until the report it generates is missing.</p>
<p>This is the failure mode cron monitoring exists for, and <a href="https://www.observe.nestjs.com/" title="NestJS Observe">NestJS Observe</a> covers it without a third-party ping service or a heartbeat URL for the job to call on its way out. Scheduled runs are reported as <strong>jobs</strong>, alongside queue consumers, each with its duration, outcome, and failure reason. A <strong>job silence</strong> alert rule fires when a named job hasn't reported within a tolerance you set, anywhere from 2 minutes to 7 days: <em>"alert me if <code>daily-invoices</code> has not reported in the last 26 hours"</em>.</p>
<p>Two details make this practical rather than noisy. A scope that has never reported anything doesn't fire, so you can add the rule before the job ships without being paged for something that isn't integrated yet. And rules carry a recurring mute schedule, so a job that legitimately doesn't run at weekends doesn't wake anyone on Saturday.</p>
<p>A handler that needs to report its own progress can inject <code>TracerService</code> and record spans or custom metrics from inside the run. Metrics in particular aren't tied to a trace, so they can be reported from cron jobs and lifecycle hooks alike. See <a href="#/observability/manual-instrumentation">Manual instrumentation</a> for that, and the <a href="#/observability/overview">Observability</a> chapter for setup.</p>
<h2 id="example">Example</h2>
<p>A working example is available in the <a href="https://github.com/nestjs/nest/tree/master/sample/27-scheduling">27-scheduling sample</a>.</p>
`
})
