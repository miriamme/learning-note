// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/packages/quartz-jobs", {
  ko: `<p><a href="https://www.nuget.org/packages/Quartz.Jobs">Quartz.Jobs</a>은 전자 메일 및 실행 기본 프로세스를 전송하는 등 준비된 유틸리티 작업을 제공합니다. namespace, 어셈블리 및 <code>NuGet</code> 패키지는 모든 <code>Quartz.Jobs</code>입니다. 3.x에서 namespace는 <code>Quartz.Job</code>; 구성 문자열 또는 오래된 철자에 저장 <code>JOB_CLASS_NAME</code> 여전히 경고와 함께,.</p>
<h2 id="installation">설치</h2>
<pre data-lang="shell"><code>dotnet add package Quartz.Jobs</code></pre>
<h2 id="how-these-jobs-are-configured">이러한 작업을 구성하는 방법</h2>
<p>각 작업은 <code>JobDataMap</code>에서 설정이 읽습니다. 키 아래에서 나열된 키 아래에. 키는 지속된 형태입니다: 작업 저장소가 쓰기, 클러스터 공유, XML 또는 JSON 스케줄링 파일 이름.</p>
<p>각 작업에는 정확히 그 키에 맵을 입력하고, 그것을 쓰는 확장이 있습니다. 저장 작업은 동일합니다; 옵션 유형은 misspelled 키와 잘못 입력 된 값을 방지합니다.</p>
<table>
<thead>
<tr>
<th>작업</th>
<th>옵션</th>
<th>확장 설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>DirectoryScanJob</code></td>
<td><code>DirectoryScanOptions</code></td>
<td><code>UsingDirectoryScanOptions(…)</code></td>
</tr>
<tr>
<td><code>FileScanJob</code></td>
<td><code>FileScanOptions</code></td>
<td><code>UsingFileScanOptions(…)</code></td>
</tr>
<tr>
<td><code>NativeJob</code></td>
<td><code>NativeJobOptions</code></td>
<td><code>UsingNativeJobOptions(…)</code></td>
</tr>
<tr>
<td><code>SendMailJob</code></td>
<td><code>SendMailOptions</code></td>
<td><code>UsingSendMailOptions(…)</code></td>
</tr>
</tbody></table>
<p>확장은 <code>JobBuilder.Create&lt;TJob&gt;()</code>에서 작동하며 구성자 <code>AddJob&lt;TJob&gt;(…)</code>가 전달되며, 체인이 계속됩니다. <code>Options.FromJobData(map)</code>는 작업의 데이터에서 설정을 다시 읽습니다.</p>
<h2 id="features">기능</h2>
<h3 id="directoryscanjob">DirectoryScanJob</h3>
<p>스캔은 이전 스캔 이후 변경된 파일의 감독을 스캔합니다. 파일이 업데이트되었을 때, 생성되거나 삭제된 경우 <code>IDirectoryScanListener</code>을 호출합니다.</p>
<pre data-lang="csharp"><code>IJobDetail job = JobBuilder.Create&lt;DirectoryScanJob&gt;()
    .WithIdentity("inboxScan")
    .UsingDirectoryScanOptions(new DirectoryScanOptions
    {
        Directories = ["/var/spool/inbox"],
        ScanListenerName = nameof(InboxListener),
        SearchPattern = "*.csv",
        IncludeSubDirectories = true,
        MinimumUpdateAge = TimeSpan.FromSeconds(30),
    })
    .Build();</code></pre>
<table>
<thead>
<tr>
<th>설치하기</th>
<th>작업 데이터 키 설명</th>
<th>기본값</th>
</tr>
</thead>
<tbody><tr>
<td><code>Directories</code></td>
<td><code>DIRECTORY_NAMES</code> (semicolon-separated) 또는 <code>DIRECTORY_NAME</code></td>
<td>—</td>
</tr>
<tr>
<td><code>DirectoryProviderName</code></td>
<td><code>DIRECTORY_PROVIDER_NAME</code></td>
<td>아무도 설명합니다. 위의 경로는 사용됩니다.</td>
</tr>
<tr>
<td><code>ScanListenerName</code></td>
<td><code>DIRECTORY_SCAN_LISTENER_NAME</code></td>
<td>*필수</td>
</tr>
<tr>
<td><code>SearchPattern</code></td>
<td><code>SEARCH_PATTERN</code></td>
<td><code>*</code></td>
</tr>
<tr>
<td><code>IncludeSubDirectories</code></td>
<td><code>INCLUDE_SUB_DIRECTORIES</code></td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>MinimumUpdateAge</code></td>
<td>밀리 초에서 <code>MINIMUM_UPDATE_AGE</code></td>
<td>5 초</td>
</tr>
</tbody></table>
<p><code>MinimumUpdateAge</code>는 얼마나 긴 파일이 보고되기 전에 변경되어야 한다는 것입니다, 그래서 다른 프로세스는 여전히 쓰기는 반 완성 이상으로 옮길 수 없습니다.</p>
<p>리스너는이 순서에서 해결됩니다:</p>
<ol>
<li>키 입력 : <code>AddKeyedSingleton&lt;IDirectoryScanListener&gt;("inbox", …)</code> 및 <code>ScanListenerName = "inbox"</code>.</li>
<li>유형 이름에 의하여 의존성 주입: <code>IDirectoryScanListener</code> (<code>AddSingleton&lt;IDirectoryScanListener, InboxListener&gt;()</code>)로 당신의 구현을 등록하고 <code>ScanListenerName = nameof(InboxListener)</code>를 놓으십시오.</li>
<li><strong>SchedulerContext</strong>: 키 아래 인스턴스를 저장하고, 키 이름을 지정합니다.</li>
</ol>
<blockquote class="warn">
<p>콘크리트 유형 혼자 등록하는 것은 4.0 rc.1까지 충분히 더 이상 <code>GetTypes()</code>를 가진 각 적재한 집합을 청소해서 해결되지 않았습니다, 그래서 <code>AddSingleton&lt;InboxListener&gt;()</code>는 찾아냈습니다, 그래서 다른 집합에서 동일한 이름 유형이었습니다. 지금 발견됩니다. <code>IDirectoryScanListener</code>로 리스너 등록, 또는 키 입력.</p>
</blockquote>
<pre data-lang="csharp"><code>scheduler.Context["inboxListener"] = new InboxListener();</code></pre>
<blockquote class="warn">
<p>스케줄러 컨텍스트가 비밀 저장소 <code>GET {ApiPath}/schedulers/{name}/context</code>가 <code>Convert.ToString</code>로 돌아올 때마다 모든 항목을 반환하지 않습니다. 컴파일러 생성된 <code>ToString</code>로 기록하거나 struct를 위해, 모든 필드입니다. 모든 공인 콜러는 작업의 데이터 맵으로 컨텍스트를 읽을 수 있습니다. 공유된 인스턴스 또는 이름을 저장하십시오; <code>IConfiguration</code>, 키 볼트 또는 컨테이너의 연결 문자열 및 API 키를 유지합니다.</p>
</blockquote>
<p>실행 시간에 감독을 선택하려면 <code>IDirectoryProvider</code>을 실행하고 <code>SchedulerContext</code>에서 인스턴스를 저장하고 <code>DirectoryProviderName</code>를 키로 설정합니다. 합병 작업 데이터를 수신하고 스캔 경로를 반환합니다.</p>
<p>작업은 마지막 수정 시간을 유지하고 파일 목록은 작업 세부의 데이터 맵에서 본, 그래서 <code>[PersistJobDataAfterExecution]</code>입니다. 파일 목록은 <code>CURRENT_FILE_LIST</code>에서 마지막 write ticks에 전체 경로의 <code>Dictionary&lt;string, string&gt;</code>입니다. 이는 직렬화기를 모두 허용한다. 4.0 rc.1 이전에는 <code>List&lt;FileInfo&gt;</code>가 읽을 수 없는 것이었습니다. 이때는 영구 저장소에 대한 첫 번째 실행가 지속될 수 없으며, HTTP API는 작업의 데이터 맵을 읽을 수 없습니다.</p>
<h3 id="filescanjob">FileScanJob</h3>
<p>한 파일의 마지막 순간을 확인합니다. 이전 체크 이후 변경 될 때, 작업은 <code>IFileScanListener</code>에서 발견 <code>SchedulerContext</code>를 호출합니다.</p>
<pre data-lang="csharp"><code>IJobDetail job = JobBuilder.Create&lt;FileScanJob&gt;()
    .WithIdentity("configWatch")
    .UsingFileScanOptions(new FileScanOptions
    {
        FileName = "/etc/app/settings.json",
        ScanListenerName = "settingsListener",
        MinimumUpdateAge = TimeSpan.FromSeconds(5),
    })
    .Build();</code></pre>
<table>
<thead>
<tr>
<th>설치하기</th>
<th>작업 데이터 키 설명</th>
<th>기본값</th>
</tr>
</thead>
<tbody><tr>
<td><code>FileName</code></td>
<td><code>FILE_NAME</code></td>
<td>*필수</td>
</tr>
<tr>
<td><code>ScanListenerName</code></td>
<td><code>FILE_SCAN_LISTENER_NAME</code></td>
<td>*필수</td>
</tr>
<tr>
<td><code>MinimumUpdateAge</code></td>
<td>밀리 초에서 <code>MINIMUM_UPDATE_AGE</code></td>
<td>5 초</td>
</tr>
</tbody></table>
<h3 id="nativejob">NativeJob</h3>
<p>별도의 프로세스에서 기본 실행을 실행합니다.</p>
<pre data-lang="csharp"><code>IJobDetail job = JobBuilder.Create&lt;NativeJob&gt;()
    .WithIdentity("dumbJob")
    .UsingNativeJobOptions(new NativeJobOptions
    {
        Command = "echo",
        Parameters = "\\"hi\\" &gt;&gt; foobar.txt",
    })
    .Build();

ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("dumbTrigger")
    .WithSimpleSchedule(x =&gt; x.WithInterval(TimeSpan.FromSeconds(5)).RepeatForever())
    .Build();

await scheduler.ScheduleJob(job, trigger);</code></pre>
<table>
<thead>
<tr>
<th>설치하기</th>
<th>작업 데이터 키 설명</th>
<th>기본값</th>
</tr>
</thead>
<tbody><tr>
<td><code>Command</code></td>
<td><code>command</code></td>
<td>*필수</td>
</tr>
<tr>
<td><code>Parameters</code></td>
<td><code>parameters</code></td>
<td>아무도</td>
</tr>
<tr>
<td><code>WaitForProcess</code></td>
<td><code>waitForProcess</code></td>
<td><code>true</code></td>
</tr>
<tr>
<td><code>ConsumeStreams</code></td>
<td><code>consumeStreams</code></td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>WorkingDirectory</code></td>
<td><code>workingDirectory</code></td>
<td>스케줄러의 설명입니다.</td>
</tr>
</tbody></table>
<table>
<thead>
<tr>
<th>플랫폼</th>
<th>어떤 실행</th>
</tr>
</thead>
<tbody><tr>
<td>Windows</td>
<td><code>cmd.exe /C &lt;Command&gt; &lt;Parameters&gt;</code>, <code>cmd.exe</code> 시스템 디렉터리에서, <code>PATH</code>에서</td>
</tr>
<tr>
<td>Linux</td>
<td><code>/bin/sh -c "&lt;Command&gt; &lt;Parameters&gt;"</code>: 두 개의 스크립트는, 그래서 쉘 파즈 인용 및 파이프</td>
</tr>
<tr>
<td>Elsewhere</td>
<td><code>&lt;Command&gt;</code> 자체를 설명합니다. <code>&lt;Parameters&gt;</code>는 인수로</td>
</tr>
</tbody></table>
<ul>
<li><code>WaitForProcess</code>을 사용하여 프로세스 종료 코드는 <code>IJobExecutionContext</code>의 작업 실행 결과입니다. 작업을 취소, 중단 또는 중단 작업을 중단, 프로세스를 죽이고 그 후손, 작업 <code>OperationCanceledException</code>와 함께 종료.</li>
<li><code>WaitForProcess</code>을 끄고, 작업이 한 번 완료하면 프로세스가 시작되고 프로세스가 작업에 어떤 일이 일어나는지 계속 유지됩니다.</li>
<li>출력의 많은 과정을 위해 <code>ConsumeStreams</code>를 켜십시오: 산출이 읽을 때까지 그것의 관 구획을 채우는 것은 읽습니다. 각 라인은 <code>7201</code> 이벤트로 로그아웃되며, <code>7202</code>로 stderr가 됩니다. <code>WaitForProcess</code>로 <code>myserver &amp;</code>와 같은 프로세스가 실행되지 않는 한, 작업 완료 전에 모든 것을 기록하고, 스트림이 출구 후 5 초 이상 열립니다. 그 작업은 완료 (<code>7204</code>를 벤), 그리고 그 프로세스의 라인은 로그를 유지. <a href="#/quartz-4.x/log-events">↗ 로그 이벤트</a></li>
</ul>
<blockquote class="danger">
<p><strong>DANGER</strong>는 오픈 스케줄링 엔드포인트가 <a href="#/quartz-4.x/packages/http-api">HTTP API</a>와 요청에서 문자열을 나타내는 작업들을 스케줄하는 것을 변경합니다. 호스트의 견인 경로에 대한 <code>Type.GetType</code>로 나중에 해결됩니다. 허용 목록이 없습니다. 이름의 모양 만 유효하다. <code>Quartz.Jobs</code>가 참조되면 <code>NativeJob</code>는 그 경로에 있으며 실행 가능한 실행 및 인수가 작업 데이터 이름을 실행합니다. 그런 과정에서 unauthenticated Quartz 엔드 포인트는 원격 코드 실행입니다. <a href="#/quartz-4.x/packages/dashboard">↗ 대시보드</a></p>
<p><strong>이 패키지를 참조하지 않고 가질 수 있습니다.</strong> <code>Quartz.Plugins</code>은 <code>Quartz.Jobs</code>에 따라 플러그인을 사용하여 애플리케이션입니다 ( XML 스케줄링, 말)는 <code>NativeJob</code>을 프로빙 경로에 있습니다. 복원 된 패키지 그래프를 확인, 프로젝트 파일이 아닙니다.</p>
<p>Neither 표면은 매핑이 승인에 대해 아무것도하지 않을 때 시작합니다. <code>DirectoryScanJob</code> 및 <code>FileScanJob</code>는 작업 데이터에서 경로가 발생하며 <code>SendMailJob</code>는 작업 데이터에서 SMTP 자격 증명을 읽습니다. SMTP 자격 증명은 작업 데이터에서 확인할 수 있습니다. <a href="#/quartz-4.x/packages/quartz-jobs#keep-the-smtp-credential-out-of-job-data">↗ SMTP 자격 증명을 작업 데이터에서 유지합니다</a></p>
</blockquote>
<h3 id="sendmailjob">SendMailJob</h3>
<p>이메일 보내기</p>
<pre data-lang="csharp"><code>IJobDetail job = JobBuilder.Create&lt;SendMailJob&gt;()
    .WithIdentity("nightlyDigest")
    .UsingSendMailOptions(new SendMailOptions
    {
        SmtpHost = "smtp.example.com",
        SmtpPort = 587,
        Sender = "scheduler@example.com",
        Recipient = "ops@example.com",
        Subject = "Nightly digest",
        Message = "Everything ran.",
    })
    .Build();</code></pre>
<table>
<thead>
<tr>
<th>설치하기</th>
<th>작업 데이터 키 설명</th>
<th>기본값</th>
</tr>
</thead>
<tbody><tr>
<td><code>SmtpHost</code></td>
<td><code>smtp_host</code></td>
<td>*필수</td>
</tr>
<tr>
<td><code>SmtpPort</code></td>
<td><code>smtp_port</code></td>
<td>클라이언트의 기본값</td>
</tr>
<tr>
<td><code>Sender</code></td>
<td><code>sender</code></td>
<td>*필수</td>
</tr>
<tr>
<td><code>Recipient</code></td>
<td><code>recipient</code></td>
<td>*필수</td>
</tr>
<tr>
<td><code>CcRecipient</code></td>
<td><code>cc_recipient</code></td>
<td>아무도</td>
</tr>
<tr>
<td><code>ReplyTo</code></td>
<td><code>reply_to</code></td>
<td>the sender</td>
</tr>
<tr>
<td><code>Subject</code></td>
<td><code>subject</code></td>
<td>*필수</td>
</tr>
<tr>
<td><code>Message</code></td>
<td><code>message</code></td>
<td>*필수</td>
</tr>
<tr>
<td><code>Encoding</code></td>
<td><code>encoding</code></td>
<td>기본 설정</td>
</tr>
<tr>
<td><code>EnableSsl</code></td>
<td><code>smtp_enable_ssl</code></td>
<td><code>false</code></td>
</tr>
</tbody></table>
<p><code>Send(MailInfo, CancellationToken)</code>을 <code>SmtpClient</code> 이외의 다른 것을 통해 보내거나 <code>BuildMessage(SendMailOptions)</code>를 사용하여 전송하기 전에 첨부 또는 헤더를 추가합니다.</p>
<blockquote class="warn">
<p>이 작업을 경고하는 것은 누구든지 <code>Sender</code>, <code>Recipient</code>, <code>Subject</code>, <code>Message</code> 및 <code>SmtpHost</code>를 일정할 수 있는 정통 릴레이입니다. 작업이 일정할 수 있는 사람은 서버를 통해 어떤 주소로 우편을 보낼 수 있습니다.</p>
</blockquote>
<p><code>EnableSsl</code>은 <code>SmtpClient</code>에서 기본적으로 꺼집니다. TLS를 제공하지 않는 서버에 대해 실패를 끄는 것은 같은 호스트에 기존의 릴레이와 같은. 네트워크를 건너는 모든 것에 대해 그것을 켜고, 그 인증에 대한 모든 것 : SMTP <code>AUTH LOGIN</code>는 base64, 암호화되지 않습니다.</p>
<h4 id="keep-the-smtp-credential-out-of-job-data">SMTP 자격 증명을 작업 데이터에서 유지합니다</h4>
<p><code>SendMailOptions</code>은 사용자 이름이나 비밀번호가 없습니다. 각 클러스터 노드는 <code>QRTZ_JOB_DETAILS</code>에 작업 데이터를 작성하고, 대시보드는 표시하고, 테이블의 수출은 그것을 나릅니다.</p>
<p>대신 컨테이너와 함께 자격 등록, 서버에 바인딩:</p>
<pre data-lang="csharp"><code>// Bound to the server it belongs to. The host to send through is job data, so a credential that
// answers for every host would go to whatever that data names.
CredentialCache credentials = new();
credentials.Add("smtp.example.com", 587, "Basic", new NetworkCredential("mailer", smtpPassword));

services.AddSingleton&lt;ICredentialsByHost&gt;(credentials);</code></pre>
<p><code>CredentialCache</code>을 사용하여 보안을 위해. <code>smtp_host</code>는 누구라도 일을 계획한 지에 의해 선택된 작업 데이터입니다. bare <code>NetworkCredential</code>는 모든 호스트에 대한 <code>ICredentialsByHost.GetCredential</code> 답변을 제공합니다. 로그인을 보낼 경우 base64 <code>AUTH LOGIN</code>로, 작업 데이터 이름을 호스트합니다.</p>
<table>
<thead>
<tr>
<th>인증 및 인증</th>
<th>결과</th>
</tr>
</thead>
<tbody><tr>
<td>작업의 호스트에 대한 항목 <code>CredentialCache</code></td>
<td>그 항목이 사용되었는지</td>
</tr>
<tr>
<td><code>CredentialCache</code>을 입력하지 않고</td>
<td>메일이 공개되지 않았습니다.</td>
</tr>
<tr>
<td>Bare <code>NetworkCredential</code></td>
<td>이 작업은 전송을 거부, 호스트를 명명하고 자격 증명을 바인딩하는 방법</td>
</tr>
<tr>
<td>당신의 자신의 <code>ICredentialsByHost</code></td>
<td><code>GetCredential(host, port, "Basic")</code>, 그 다음 <code>"login"</code>를 설명합니다. 그 대답은 사용됩니다.</td>
</tr>
</tbody></table>
<p>다른 비밀 (사용자는 개발, 키 볼트 또는 환경 변수 생산)에 비밀을 유지하고 <code>IConfiguration</code>을 통해 전달.</p>
<p>등록할 때 <code>smtp_username</code> 및 <code>smtp_password</code> 작업 데이터 키가 여전히 읽을 수 있으므로 이전 버전에서 작업이 전송을 유지하십시오. 위의 규칙은 해당 호스트의 동일한 데이터 이름부터 적용되지 않습니다. 작업은 경고를 사용했을 때, 등록 된 자격 승리.</p>
<h3 id="noopjob">NoOpJob</h3>
<p>아무것도. 위주자로 사용, 또는 작업에 부착 된 일정에 실행을 듣는.</p>
<h2 id="registering-these-jobs-with-the-container">컨테이너와 함께 이러한 작업을 등록하는 설명</h2>
<p>작업은 컨테이너에서 의존성 (<code>TimeProvider</code>, <code>IServiceProvider</code>, <code>ICredentialsByHost</code>)을 가져갑니다. 자신의 작업과 같은 작업을 등록하십시오.</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.AddJob&lt;NativeJob&gt;(j =&gt; j
        .WithIdentity("nightlyReport")
        .StoreDurably()
        .UsingNativeJobOptions(new NativeJobOptions
        {
            Command = "report.exe",
            Parameters = "--nightly",
            ConsumeStreams = true,
        }));

    q.AddTrigger&lt;NativeJob&gt;(t =&gt; t
        .ForJob("nightlyReport")
        .WithCronSchedule("0 0 2 * * ?"));
});</code></pre>
`,
  en: `<p><a href="https://www.nuget.org/packages/Quartz.Jobs">Quartz.Jobs</a> provides ready-made utility jobs, such as sending
e-mail and running native processes. The namespace, assembly and NuGet package are all <code>Quartz.Jobs</code>. In 3.x
the namespace was the singular <code>Quartz.Job</code>; a configuration string or stored <code>JOB_CLASS_NAME</code> with the old
spelling still resolves, with a warning.</p>
<h2 id="installation">Installation</h2>
<pre data-lang="shell"><code>dotnet add package Quartz.Jobs</code></pre>
<h2 id="how-these-jobs-are-configured">How these jobs are configured</h2>
<p>Each job reads its settings from its <code>JobDataMap</code>, under the keys listed with it below. The keys are the
persisted form: what a job store writes, a cluster shares, and an XML or JSON scheduling file names.</p>
<p>Each job also has an options type that maps to exactly those keys, and an extension that writes it. The stored
job is the same; the options type prevents misspelled keys and wrongly typed values.</p>
<table>
<thead>
<tr>
<th>Job</th>
<th>Options</th>
<th>Extension</th>
</tr>
</thead>
<tbody><tr>
<td><code>DirectoryScanJob</code></td>
<td><code>DirectoryScanOptions</code></td>
<td><code>UsingDirectoryScanOptions(…)</code></td>
</tr>
<tr>
<td><code>FileScanJob</code></td>
<td><code>FileScanOptions</code></td>
<td><code>UsingFileScanOptions(…)</code></td>
</tr>
<tr>
<td><code>NativeJob</code></td>
<td><code>NativeJobOptions</code></td>
<td><code>UsingNativeJobOptions(…)</code></td>
</tr>
<tr>
<td><code>SendMailJob</code></td>
<td><code>SendMailOptions</code></td>
<td><code>UsingSendMailOptions(…)</code></td>
</tr>
</tbody></table>
<p>The extensions work on <code>JobBuilder.Create&lt;TJob&gt;()</code> and on the configurator <code>AddJob&lt;TJob&gt;(…)</code> passes you, and
return the same builder so the chain continues. <code>Options.FromJobData(map)</code> reads the settings back from a job's
data.</p>
<h2 id="features">Features</h2>
<h3 id="directoryscanjob">DirectoryScanJob</h3>
<p>Scans directories for files whose last-modified time changed since the previous scan. When files were updated,
created or deleted, it calls an <code>IDirectoryScanListener</code>.</p>
<pre data-lang="csharp"><code>IJobDetail job = JobBuilder.Create&lt;DirectoryScanJob&gt;()
    .WithIdentity("inboxScan")
    .UsingDirectoryScanOptions(new DirectoryScanOptions
    {
        Directories = ["/var/spool/inbox"],
        ScanListenerName = nameof(InboxListener),
        SearchPattern = "*.csv",
        IncludeSubDirectories = true,
        MinimumUpdateAge = TimeSpan.FromSeconds(30),
    })
    .Build();</code></pre>
<table>
<thead>
<tr>
<th>Setting</th>
<th>Job data key</th>
<th>Default</th>
</tr>
</thead>
<tbody><tr>
<td><code>Directories</code></td>
<td><code>DIRECTORY_NAMES</code> (semicolon-separated), or <code>DIRECTORY_NAME</code> for one</td>
<td>—</td>
</tr>
<tr>
<td><code>DirectoryProviderName</code></td>
<td><code>DIRECTORY_PROVIDER_NAME</code></td>
<td>none; the paths above are used</td>
</tr>
<tr>
<td><code>ScanListenerName</code></td>
<td><code>DIRECTORY_SCAN_LISTENER_NAME</code></td>
<td>required</td>
</tr>
<tr>
<td><code>SearchPattern</code></td>
<td><code>SEARCH_PATTERN</code></td>
<td><code>*</code></td>
</tr>
<tr>
<td><code>IncludeSubDirectories</code></td>
<td><code>INCLUDE_SUB_DIRECTORIES</code></td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>MinimumUpdateAge</code></td>
<td><code>MINIMUM_UPDATE_AGE</code>, in milliseconds</td>
<td>5 seconds</td>
</tr>
</tbody></table>
<p><code>MinimumUpdateAge</code> is how long a file must be unchanged before it is reported, so a file another process is
still writing is not handed over half-finished.</p>
<p>The listener is resolved in this order:</p>
<ol>
<li><strong>A keyed registration</strong>: <code>AddKeyedSingleton&lt;IDirectoryScanListener&gt;("inbox", …)</code>, and
<code>ScanListenerName = "inbox"</code>.</li>
<li><strong>Dependency injection by type name</strong>: register your implementation <strong>as <code>IDirectoryScanListener</code></strong>
(<code>AddSingleton&lt;IDirectoryScanListener, InboxListener&gt;()</code>) and set <code>ScanListenerName = nameof(InboxListener)</code>.</li>
<li><strong><code>SchedulerContext</code></strong>: store the instance under a key, and name that key.</li>
</ol>
<blockquote class="warn">
<p><strong>WARNING</strong>  Registering the concrete type alone is no longer enough
Until 4.0 rc.1 the name was resolved by sweeping every loaded assembly with <code>GetTypes()</code>, so
<code>AddSingleton&lt;InboxListener&gt;()</code> was found, and so was a same-named type from any other assembly. Neither is
found now. Register the listener as <code>IDirectoryScanListener</code>, or key it.</p>
</blockquote>
<pre data-lang="csharp"><code>scheduler.Context["inboxListener"] = new InboxListener();</code></pre>
<blockquote class="warn">
<p><strong>WARNING</strong>  The scheduler context is not a secret store
<code>GET {ApiPath}/schedulers/{name}/context</code> returns <strong>every</strong> entry, falling back to <code>Convert.ToString</code>. For a
record or struct with a compiler-generated <code>ToString</code>, that is every field. Any authorized caller can read the
context, as with a job's data map. Store a shared <em>instance</em> or a name there; keep connection strings and API
keys in <code>IConfiguration</code>, a key vault or the container.</p>
</blockquote>
<p>To choose directories at run time, implement <code>IDirectoryProvider</code>, store the instance in the
<code>SchedulerContext</code>, and set <code>DirectoryProviderName</code> to that key. It receives the merged job data and returns the
paths to scan.</p>
<p>The job keeps the last modification time and file list it saw in the job detail's data map, so it is
<code>[PersistJobDataAfterExecution]</code>. The file list is a <code>Dictionary&lt;string, string&gt;</code> of full path to last-write
ticks under <code>CURRENT_FILE_LIST</code>, which both shipped serializers accept. Before 4.0 rc.1 it was a
<code>List&lt;FileInfo&gt;</code>, which neither can read back: the first firing against a persistent store failed to persist,
and the HTTP API refused to read the job's data map.</p>
<h3 id="filescanjob">FileScanJob</h3>
<p>Checks one file's last-modified time. When it changed since the previous check, the job calls an
<code>IFileScanListener</code> found in the <code>SchedulerContext</code>.</p>
<pre data-lang="csharp"><code>IJobDetail job = JobBuilder.Create&lt;FileScanJob&gt;()
    .WithIdentity("configWatch")
    .UsingFileScanOptions(new FileScanOptions
    {
        FileName = "/etc/app/settings.json",
        ScanListenerName = "settingsListener",
        MinimumUpdateAge = TimeSpan.FromSeconds(5),
    })
    .Build();</code></pre>
<table>
<thead>
<tr>
<th>Setting</th>
<th>Job data key</th>
<th>Default</th>
</tr>
</thead>
<tbody><tr>
<td><code>FileName</code></td>
<td><code>FILE_NAME</code></td>
<td>required</td>
</tr>
<tr>
<td><code>ScanListenerName</code></td>
<td><code>FILE_SCAN_LISTENER_NAME</code></td>
<td>required</td>
</tr>
<tr>
<td><code>MinimumUpdateAge</code></td>
<td><code>MINIMUM_UPDATE_AGE</code>, in milliseconds</td>
<td>5 seconds</td>
</tr>
</tbody></table>
<h3 id="nativejob">NativeJob</h3>
<p>Runs a native executable in a separate process.</p>
<pre data-lang="csharp"><code>IJobDetail job = JobBuilder.Create&lt;NativeJob&gt;()
    .WithIdentity("dumbJob")
    .UsingNativeJobOptions(new NativeJobOptions
    {
        Command = "echo",
        Parameters = "\\"hi\\" &gt;&gt; foobar.txt",
    })
    .Build();

ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("dumbTrigger")
    .WithSimpleSchedule(x =&gt; x.WithInterval(TimeSpan.FromSeconds(5)).RepeatForever())
    .Build();

await scheduler.ScheduleJob(job, trigger);</code></pre>
<table>
<thead>
<tr>
<th>Setting</th>
<th>Job data key</th>
<th>Default</th>
</tr>
</thead>
<tbody><tr>
<td><code>Command</code></td>
<td><code>command</code></td>
<td>required</td>
</tr>
<tr>
<td><code>Parameters</code></td>
<td><code>parameters</code></td>
<td>none</td>
</tr>
<tr>
<td><code>WaitForProcess</code></td>
<td><code>waitForProcess</code></td>
<td><code>true</code></td>
</tr>
<tr>
<td><code>ConsumeStreams</code></td>
<td><code>consumeStreams</code></td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>WorkingDirectory</code></td>
<td><code>workingDirectory</code></td>
<td>the scheduler's</td>
</tr>
</tbody></table>
<table>
<thead>
<tr>
<th>Platform</th>
<th>What runs</th>
</tr>
</thead>
<tbody><tr>
<td>Windows</td>
<td><code>cmd.exe /C &lt;Command&gt; &lt;Parameters&gt;</code>, with <code>cmd.exe</code> from the system directory, not from <code>PATH</code></td>
</tr>
<tr>
<td>Linux</td>
<td><code>/bin/sh -c "&lt;Command&gt; &lt;Parameters&gt;"</code>: the two are one script, so the shell parses quotes and pipes</td>
</tr>
<tr>
<td>Elsewhere</td>
<td><code>&lt;Command&gt;</code> itself, with <code>&lt;Parameters&gt;</code> as its arguments</td>
</tr>
</tbody></table>
<ul>
<li>With <code>WaitForProcess</code> on, the process exit code is the job execution result in the <code>IJobExecutionContext</code>.
Cancelling the job, by an interrupt or a shutdown that interrupts running jobs, kills the process and its
descendants, and the job ends with <code>OperationCanceledException</code>.</li>
<li>With <code>WaitForProcess</code> off, the job completes once the process has started, and the process keeps running
whatever happens to the job.</li>
<li>Turn <code>ConsumeStreams</code> on for a process with a lot of output: one that fills its pipe blocks until the output
is read. Each line is logged, stdout as event <code>7201</code> and stderr as <code>7202</code> (see <a href="#/quartz-4.x/log-events">Log Events</a>).
With <code>WaitForProcess</code> on, all of it is logged before the job completes, unless a process it left running,
such as <code>myserver &amp;</code>, keeps the streams open more than 5 seconds after it exits. The job then completes
(event <code>7204</code>), and that process's lines keep being logged.</li>
</ul>
<blockquote class="danger">
<p><strong>DANGER</strong>  Referencing this package changes what an open scheduling endpoint means
The <a href="#/quartz-4.x/packages/http-api">HTTP API</a> and the <a href="#/quartz-4.x/packages/dashboard">dashboard</a> schedule a job whose type is a <strong>string from the
request</strong>. It is resolved later with <code>Type.GetType</code> against the host's probing path. There is no allow-list;
only the shape of the name is validated. Once <code>Quartz.Jobs</code> is referenced, <code>NativeJob</code> is on that path, and it
runs the executable and arguments its job data names. An unauthenticated Quartz endpoint in such a process is
remote code execution.</p>
<p><strong>You may have this package without referencing it.</strong> <code>Quartz.Plugins</code> depends on <code>Quartz.Jobs</code>, so an
application using the plugins (for XML scheduling, say) has <code>NativeJob</code> on its probing path. Check your restored
package graph, not your project file.</p>
<p>Neither surface starts when its mapping says nothing about authorization. <code>DirectoryScanJob</code> and <code>FileScanJob</code>
also take their paths from job data, and <code>SendMailJob</code> reads an SMTP credential from job data unless one is
registered; see <a href="#/quartz-4.x/packages/quartz-jobs#keep-the-smtp-credential-out-of-job-data">Keep the SMTP credential out of job data</a>.</p>
</blockquote>
<h3 id="sendmailjob">SendMailJob</h3>
<p>Sends an e-mail.</p>
<pre data-lang="csharp"><code>IJobDetail job = JobBuilder.Create&lt;SendMailJob&gt;()
    .WithIdentity("nightlyDigest")
    .UsingSendMailOptions(new SendMailOptions
    {
        SmtpHost = "smtp.example.com",
        SmtpPort = 587,
        Sender = "scheduler@example.com",
        Recipient = "ops@example.com",
        Subject = "Nightly digest",
        Message = "Everything ran.",
    })
    .Build();</code></pre>
<table>
<thead>
<tr>
<th>Setting</th>
<th>Job data key</th>
<th>Default</th>
</tr>
</thead>
<tbody><tr>
<td><code>SmtpHost</code></td>
<td><code>smtp_host</code></td>
<td>required</td>
</tr>
<tr>
<td><code>SmtpPort</code></td>
<td><code>smtp_port</code></td>
<td>the client's default</td>
</tr>
<tr>
<td><code>Sender</code></td>
<td><code>sender</code></td>
<td>required</td>
</tr>
<tr>
<td><code>Recipient</code></td>
<td><code>recipient</code></td>
<td>required</td>
</tr>
<tr>
<td><code>CcRecipient</code></td>
<td><code>cc_recipient</code></td>
<td>none</td>
</tr>
<tr>
<td><code>ReplyTo</code></td>
<td><code>reply_to</code></td>
<td>the sender</td>
</tr>
<tr>
<td><code>Subject</code></td>
<td><code>subject</code></td>
<td>required</td>
</tr>
<tr>
<td><code>Message</code></td>
<td><code>message</code></td>
<td>required</td>
</tr>
<tr>
<td><code>Encoding</code></td>
<td><code>encoding</code></td>
<td>the default</td>
</tr>
<tr>
<td><code>EnableSsl</code></td>
<td><code>smtp_enable_ssl</code></td>
<td><code>false</code></td>
</tr>
</tbody></table>
<p>Override <code>Send(MailInfo, CancellationToken)</code> to send through something other than <code>SmtpClient</code>, or
<code>BuildMessage(SendMailOptions)</code> to add an attachment or header before sending.</p>
<blockquote class="warn">
<p><strong>WARNING</strong>  This job is an authenticated relay for whoever can schedule it
<code>Sender</code>, <code>Recipient</code>, <code>Subject</code>, <code>Message</code> and <code>SmtpHost</code> are all caller data. Anyone who can schedule a job
can send mail from any address to any address through your server.</p>
</blockquote>
<p><code>EnableSsl</code> is off by default, as in <code>SmtpClient</code>. Turning it on fails against a server that does not offer TLS,
such as an existing relay on the same host. Turn it on for anything that crosses a network you do not own, and
for anything that authenticates: SMTP <code>AUTH LOGIN</code> is base64, not encryption.</p>
<h4 id="keep-the-smtp-credential-out-of-job-data">Keep the SMTP credential out of job data</h4>
<p><code>SendMailOptions</code> has no user name or password on purpose. A persistent job store writes job data to
<code>QRTZ_JOB_DETAILS</code>; every cluster node reads it, the dashboard shows it, and any export of the table carries it.</p>
<p>Register the credential with the container instead, <strong>bound to its server</strong>:</p>
<pre data-lang="csharp"><code>// Bound to the server it belongs to. The host to send through is job data, so a credential that
// answers for every host would go to whatever that data names.
CredentialCache credentials = new();
credentials.Add("smtp.example.com", 587, "Basic", new NetworkCredential("mailer", smtpPassword));

services.AddSingleton&lt;ICredentialsByHost&gt;(credentials);</code></pre>
<p>Use <code>CredentialCache</code>, for security. <code>smtp_host</code> is job data, chosen by whoever scheduled the job. A bare
<code>NetworkCredential</code> answers <code>ICredentialsByHost.GetCredential</code> with itself for <em>every</em> host, which would send
the login, as base64 <code>AUTH LOGIN</code>, to any host the job data names.</p>
<table>
<thead>
<tr>
<th>Registered</th>
<th>Result</th>
</tr>
</thead>
<tbody><tr>
<td><code>CredentialCache</code> with an entry for the job's host</td>
<td>That entry is used</td>
</tr>
<tr>
<td><code>CredentialCache</code> with <strong>no</strong> entry for it</td>
<td>Mail is sent unauthenticated</td>
</tr>
<tr>
<td>Bare <code>NetworkCredential</code></td>
<td>The job <strong>refuses to send</strong>, naming the host and how to bind the credential</td>
</tr>
<tr>
<td>Your own <code>ICredentialsByHost</code></td>
<td>Asked <code>GetCredential(host, port, "Basic")</code>, then <code>"login"</code>; its answer is used</td>
</tr>
</tbody></table>
<p>Keep the password with your other secrets (user secrets in development, a key vault or environment variable in
production) and pass it in through <code>IConfiguration</code>.</p>
<p>When nothing is registered, the <code>smtp_username</code> and <code>smtp_password</code> job data keys are still read, so jobs from
earlier versions keep sending. The rule above does not apply to them, since the same data names the host. The
job logs a warning when it uses them, and a registered credential wins.</p>
<h3 id="noopjob">NoOpJob</h3>
<p>Does nothing. Use it as a placeholder, or to fire listeners on a schedule with no work attached.</p>
<h2 id="registering-these-jobs-with-the-container">Registering these jobs with the container</h2>
<p>The jobs take their dependencies (<code>TimeProvider</code>, <code>IServiceProvider</code>, <code>ICredentialsByHost</code>) from the container.
Register them like your own jobs:</p>
<pre data-lang="csharp"><code>builder.Services.AddQuartz(q =&gt;
{
    q.AddJob&lt;NativeJob&gt;(j =&gt; j
        .WithIdentity("nightlyReport")
        .StoreDurably()
        .UsingNativeJobOptions(new NativeJobOptions
        {
            Command = "report.exe",
            Parameters = "--nightly",
            ConsumeStreams = true,
        }));

    q.AddTrigger&lt;NativeJob&gt;(t =&gt; t
        .ForJob("nightlyReport")
        .WithCronSchedule("0 0 2 * * ?"));
});</code></pre>
`
})
