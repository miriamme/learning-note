// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/tutorial/", {
  ko: `<blockquote>
<p>Quartz 4.0 이상에 적용됩니다.</p>
</blockquote>
<ul>
<li><a href="#/quartz-4.x/tutorial/using-quartz">1강 · Quartz 사용하기</a></li>
<li><a href="#/quartz-4.x/tutorial/jobs-and-triggers">2강 · 작업과 트리거</a></li>
<li><a href="#/quartz-4.x/tutorial/more-about-jobs">3강 · 작업과 JobDetail 자세히 보기</a></li>
<li><a href="#/quartz-4.x/tutorial/job-data-map">4강 · 작업 데이터</a></li>
<li><a href="#/quartz-4.x/tutorial/more-about-triggers">5강 · 트리거 자세히 보기</a></li>
<li><a href="#/quartz-4.x/tutorial/querying-jobs-and-triggers">6강 · 작업과 트리거 조회</a></li>
<li><a href="#/quartz-4.x/tutorial/simpletriggers">7강 · 단순 트리거</a></li>
<li><a href="#/quartz-4.x/tutorial/crontriggers">8강 · Cron 트리거</a></li>
<li><a href="#/quartz-4.x/tutorial/recurrencetrigger">9강 · <code>RecurrenceTrigger</code> (반복 규칙 트리거)</a></li>
<li><a href="#/quartz-4.x/tutorial/time-and-timeprovider">10강 · 시간과 TimeProvider</a></li>
<li><a href="#/quartz-4.x/tutorial/trigger-and-job-listeners">11강 · 트리거 및 작업 리스너</a></li>
<li><a href="#/quartz-4.x/tutorial/scheduler-listeners">12강 · 스케줄러 리스너</a></li>
<li><a href="#/quartz-4.x/tutorial/job-execution-middleware">13강 · 작업 실행 미들웨어</a></li>
<li><a href="#/quartz-4.x/tutorial/job-stores">14강 · 작업 저장소</a></li>
<li><a href="#/quartz-4.x/tutorial/configuration-resource-usage-and-scheduler-factory">15강 · 설정과 리소스 사용 및 스케줄러 구성</a></li>
<li><a href="#/quartz-4.x/tutorial/standalone-scheduler">16강 · 호스트 없이 스케줄러 만들기</a></li>
<li><a href="#/quartz-4.x/tutorial/advanced-enterprise-features">17강 · 클러스터링</a></li>
<li><a href="#/quartz-4.x/tutorial/execution-groups">18강 · 실행 그룹</a></li>
<li><a href="#/quartz-4.x/tutorial/node-affinity">19강 · 노드 선호도</a></li>
<li><a href="#/quartz-4.x/tutorial/testing">20강 · 테스트</a></li>
<li><a href="#/quartz-4.x/tutorial/compile-time-checks">21강 · 컴파일 시점 검사</a></li>
<li><a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes">22강 · 특성으로 작업 선언하기</a></li>
<li><a href="#/quartz-4.x/tutorial/delegate-jobs">23강 · 대리자 작업</a></li>
</ul>
<p>Cron 표현식의 문법은 <a href="#/quartz-4.x/cron-expressions">Cron 표현식 레퍼런스</a>를 참고하세요.</p>
<p><a href="#/quartz-4.x/how-tos/">실전 활용법</a>에서 다음 예제를 확인하세요.</p>
<ul>
<li><a href="#/quartz-4.x/how-tos/retrying-failed-jobs">실패한 작업 재시도</a> — 작업이 실패한 뒤 다시 실행하기</li>
<li><a href="#/quartz-4.x/how-tos/rescheduling-jobs">작업 일정 변경</a> — 일정을 바꾸거나 <code>Error</code> 상태에 멈춘 트리거 초기화하기</li>
<li><a href="#/quartz-4.x/how-tos/one-off-job">일회성 작업</a> — 특정 시각에 한 번 실행하고 끝내기</li>
<li><a href="#/quartz-4.x/how-tos/embedding-quartz-in-a-library">라이브러리에 Quartz 포함하기</a> — 라이브러리 사용자 대신 일정 등록하기</li>
</ul>
<p>직접 실행해 볼 수 있는 예제</p>
<table>
<thead>
<tr>
<th>프로그램</th>
<th>주요 기능</th>
</tr>
</thead>
<tbody><tr>
<td>콘솔 예제 모음(<code>dotnet run --project src/Quartz.Examples</code>) <a href="https://github.com/quartznet/quartznet/blob/main/src/Quartz.Examples/README.md">↗ console tour</a></td>
<td>단순 트리거, Cron 트리거, 작업 데이터, 실행 누락, 리스너, 캘린더, 클러스터링</td>
</tr>
<tr>
<td><a href="https://github.com/quartznet/quartznet/tree/main/src/Quartz.Examples.Worker"><code>Quartz.Examples.Worker</code></a></td>
<td>영구 저장소를 사용하는 워커 서비스</td>
</tr>
<tr>
<td><a href="https://github.com/quartznet/quartznet/tree/main/src/Quartz.Examples.AspNetCore"><code>Quartz.Examples.AspNetCore</code></a></td>
<td>상태 검사, HTTP API, 대시보드</td>
</tr>
<tr>
<td><a href="https://github.com/quartznet/quartznet/tree/main/src/Quartz.Examples.HttpClient"><code>Quartz.Examples.HttpClient</code></a></td>
<td>다른 프로세스에서 해당 API 호출</td>
</tr>
</tbody></table>
`,
  en: `<blockquote>
<p>Applies to Quartz 4.0 and later.</p>
</blockquote>
<ul>
<li><a href="#/quartz-4.x/tutorial/using-quartz">Lesson 1: Using Quartz</a></li>
<li><a href="#/quartz-4.x/tutorial/jobs-and-triggers">Lesson 2: Jobs And Triggers</a></li>
<li><a href="#/quartz-4.x/tutorial/more-about-jobs">Lesson 3: More About Jobs &amp; JobDetails</a></li>
<li><a href="#/quartz-4.x/tutorial/job-data-map">Lesson 4: Job Data</a></li>
<li><a href="#/quartz-4.x/tutorial/more-about-triggers">Lesson 5: More About Triggers</a></li>
<li><a href="#/quartz-4.x/tutorial/querying-jobs-and-triggers">Lesson 6: Querying Jobs and Triggers</a></li>
<li><a href="#/quartz-4.x/tutorial/simpletriggers">Lesson 7: SimpleTriggers</a></li>
<li><a href="#/quartz-4.x/tutorial/crontriggers">Lesson 8: CronTriggers</a></li>
<li><a href="#/quartz-4.x/tutorial/recurrencetrigger">Lesson 9: RecurrenceTrigger (RRULE)</a></li>
<li><a href="#/quartz-4.x/tutorial/time-and-timeprovider">Lesson 10: Time and TimeProvider</a></li>
<li><a href="#/quartz-4.x/tutorial/trigger-and-job-listeners">Lesson 11: TriggerListeners &amp; JobListeners</a></li>
<li><a href="#/quartz-4.x/tutorial/scheduler-listeners">Lesson 12: SchedulerListeners</a></li>
<li><a href="#/quartz-4.x/tutorial/job-execution-middleware">Lesson 13: Job Execution Middleware</a></li>
<li><a href="#/quartz-4.x/tutorial/job-stores">Lesson 14: JobStores</a></li>
<li><a href="#/quartz-4.x/tutorial/configuration-resource-usage-and-scheduler-factory">Lesson 15: Configuration, Resource Usage and Building a Scheduler</a></li>
<li><a href="#/quartz-4.x/tutorial/standalone-scheduler">Lesson 16: Building a Scheduler Without a Host</a></li>
<li><a href="#/quartz-4.x/tutorial/advanced-enterprise-features">Lesson 17: Clustering</a></li>
<li><a href="#/quartz-4.x/tutorial/execution-groups">Lesson 18: Execution Groups</a></li>
<li><a href="#/quartz-4.x/tutorial/node-affinity">Lesson 19: Node Affinity (Preferred Node)</a></li>
<li><a href="#/quartz-4.x/tutorial/testing">Lesson 20: Testing</a></li>
<li><a href="#/quartz-4.x/tutorial/compile-time-checks">Lesson 21: Compile-Time Checks</a></li>
<li><a href="#/quartz-4.x/tutorial/declaring-jobs-with-attributes">Lesson 22: Declaring Jobs with Attributes</a></li>
<li><a href="#/quartz-4.x/tutorial/delegate-jobs">Lesson 23: Delegate Jobs</a></li>
</ul>
<p>Cron expression syntax: <a href="#/quartz-4.x/cron-expressions">Cron Expression Reference</a>.</p>
<p>Recipes in the <a href="#/quartz-4.x/how-tos/">How To's</a>:</p>
<ul>
<li><a href="#/quartz-4.x/how-tos/retrying-failed-jobs">Retrying Failed Jobs</a> — re-fire a job after a failure</li>
<li><a href="#/quartz-4.x/how-tos/rescheduling-jobs">Rescheduling Jobs</a> — change a schedule, reset a trigger stuck in <code>Error</code></li>
<li><a href="#/quartz-4.x/how-tos/one-off-job">Running a Job Once</a> — run at a time, then finish</li>
<li><a href="#/quartz-4.x/how-tos/embedding-quartz-in-a-library">Embedding Quartz in a Library</a> — schedule on a consumer's behalf</li>
</ul>
<p>Runnable examples:</p>
<table>
<thead>
<tr>
<th>Program</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td><a href="https://github.com/quartznet/quartznet/blob/main/src/Quartz.Examples/README.md">console tour</a> (<code>dotnet run --project src/Quartz.Examples</code>)</td>
<td>simple triggers, cron triggers, job data, misfires, listeners, calendars, clustering</td>
</tr>
<tr>
<td><a href="https://github.com/quartznet/quartznet/tree/main/src/Quartz.Examples.Worker"><code>Quartz.Examples.Worker</code></a></td>
<td>a worker service with a persistent store</td>
</tr>
<tr>
<td><a href="https://github.com/quartznet/quartznet/tree/main/src/Quartz.Examples.AspNetCore"><code>Quartz.Examples.AspNetCore</code></a></td>
<td>health checks, the HTTP API, the dashboard</td>
</tr>
<tr>
<td><a href="https://github.com/quartznet/quartznet/tree/main/src/Quartz.Examples.HttpClient"><code>Quartz.Examples.HttpClient</code></a></td>
<td>drives that API from another process</td>
</tr>
</tbody></table>
`
})
