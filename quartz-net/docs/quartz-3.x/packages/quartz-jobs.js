// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-3.x/packages/quartz-jobs", {
  ko: `<p><a href="https://www.nuget.org/packages/Quartz.Jobs">Quartz.Jobs</a>는 준비된 작업을 제공합니다.</p>
<h2 id="installation">설치</h2>
<pre data-lang="shell"><code>Install-Package Quartz.Jobs</code></pre>
<h2 id="features">기능</h2>
<h3 id="directoryscanjob">DirectoryScanJob</h3>
<p>마지막 검사 이후 디렉터리의 "마지막 수정 날짜"가 변경되었는지 확인하십시오. 파일이 업데이트 된 경우 (또는 생성 된) <code>SchedulerContext</code>에서 발견 된 <code>IDirectoryScanListener</code>을 다시 호출합니다.</p>
<h3 id="filescanjob">FileScanJob</h3>
<p>마지막 검사 이후의 파일 "마지막 수정 날짜"가 변경되었는지 확인합니다. 업데이트 된 경우 (또는 생성 된) <code>SchedulerContext</code>에서 발견 된 <code>IFileScanListener</code>을 다시 호출합니다.</p>
<h3 id="nativejob">NativeJob</h3>
<p>별도의 프로세스에서 기본 실행을 실행합니다.</p>
<p><strong>예제</strong></p>
<pre data-lang="csharp"><code>var job = new JobDetail("dumbJob", null, typeof(Quartz.Jobs.NativeJob));
job.JobDataMap.Put(Quartz.Jobs.NativeJob.PropertyCommand, "echo \\"hi\\" &gt;&gt; foobar.txt");
var trigger = TriggerUtils.MakeSecondlyTrigger(5);
trigger.Name = "dumbTrigger";
await scheduler.ScheduleJob(job, trigger);</code></pre>
<p><code>PropertyWaitForProcess</code>가 true인 경우, 프로세스의 정수 출구 값은 <code>JobExecutionContext</code>의 작업 실행 결과로 저장됩니다.</p>
<h3 id="sendmailjob">SendMailJob</h3>
<p>설정된 수신자에게 구성된 내용으로 전자 메일을 보냅니다.</p>
`,
  en: `<p><a href="https://www.nuget.org/packages/Quartz.Jobs">Quartz.Jobs</a> provides ready-made jobs.</p>
<h2 id="installation">Installation</h2>
<pre data-lang="shell"><code>Install-Package Quartz.Jobs</code></pre>
<h2 id="features">Features</h2>
<h3 id="directoryscanjob">DirectoryScanJob</h3>
<p>Checks whether any file's "last modified date" in a directory has changed since the last inspection. If files were updated (or created), it calls back an <code>IDirectoryScanListener</code> found in the <code>SchedulerContext</code>.</p>
<h3 id="filescanjob">FileScanJob</h3>
<p>Checks whether a file's "last modified date" has changed since the last inspection. If it was updated (or created), it calls back an <code>IFileScanListener</code> found in the <code>SchedulerContext</code>.</p>
<h3 id="nativejob">NativeJob</h3>
<p>Runs a native executable in a separate process.</p>
<p><strong>Example</strong></p>
<pre data-lang="csharp"><code>var job = new JobDetail("dumbJob", null, typeof(Quartz.Jobs.NativeJob));
job.JobDataMap.Put(Quartz.Jobs.NativeJob.PropertyCommand, "echo \\"hi\\" &gt;&gt; foobar.txt");
var trigger = TriggerUtils.MakeSecondlyTrigger(5);
trigger.Name = "dumbTrigger";
await scheduler.ScheduleJob(job, trigger);</code></pre>
<p>If PropertyWaitForProcess is true, the process's integer exit value is saved as the job execution result in the <code>JobExecutionContext</code>.</p>
<h3 id="sendmailjob">SendMailJob</h3>
<p>Sends an e-mail with the configured content to the configured recipient.</p>
`
})
