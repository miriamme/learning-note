// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-4.x/how-tos/", {
  ko: `<p>각 페이지는 하나의 질문에 답합니다. <code>Quartz.NET</code>에 새로운? 자습서로 시작하십시오. <a href="#/quartz-4.x/tutorial/">↗ Quartz.NET 튜토리얼</a></p>
<ul>
<li>일하는 일 - 한 번에 일을 불, 지금 또는 주어진 시간에 <a href="#/quartz-4.x/how-tos/one-off-job">↗ 일회성 작업</a></li>
<li>재발견 작업 — 라이브 일정 변경, 재발견, 실패 트리거 복구 <a href="#/quartz-4.x/how-tos/rescheduling-jobs">↗ 작업 일정 변경</a></li>
<li><a href="#/quartz-4.x/how-tos/backfill">Backfill</a> — 선택된 과거의 범위에 트리거의 일정을 실행</li>
<li><a href="#/quartz-4.x/how-tos/retrying-failed-jobs">Retrying Failed Jobs</a> — 재발행 정책에 대한 트리거를 제공합니다</li>
<li>이유와 혐의로 옹호 - 왜 일시적으로 옹호하고, retries가 밖으로 ran을 쫓아 버릴 트리를 일시 중지 <a href="#/quartz-4.x/how-tos/pausing-with-a-reason">↗ 사유를 기록하며 일시 중지하기</a></li>
<li><a href="#/quartz-4.x/how-tos/job-continuations">Job Continuations</a> - 다른 트리거의 발포가 이름을 붙은 결과가 발생하면 트리거를 실행합니다.</li>
<li><a href="#/quartz-4.x/how-tos/overlap-policy">Overlap Policy</a> - 트리거의 실행가 여전히 다음으로 실행될 때 건너뛰기, 파악 또는 취소</li>
<li>진행 및 실행 로그 - 실행 작업이 얼마나 얼마나 얻고 있는지 보여주고, 그것이 기록 된 것을 계속 <a href="#/quartz-4.x/how-tos/progress-and-execution-logs">↗ 진행 상황과 실행 로그</a></li>
<li><a href="#/quartz-4.x/how-tos/job-outcomes">Job Outcomes</a> — 달성된 것을 말하고, 결과적으로 역사를 유지하고, 각 직무의 상태를 읽습니다.</li>
<li><a href="#/quartz-4.x/how-tos/multiple-triggers">Multiple Triggers</a> - 여러 트리거에서 일하는 것을 구동하고, 각각의 데이터를 제공합니다</li>
<li><a href="#/quartz-4.x/how-tos/job-template">작업 템플릿</a> — 작업 클래스에 대한 권장 스켈레톤</li>
<li>Aspire의 Quartz 실행 - 원격 측정, 건강 및 데이터베이스, <code>AppHost</code>에 유선 <a href="#/quartz-4.x/how-tos/aspire">↗ Aspire에서 Quartz 실행하기</a></li>
<li><code>Quartz.NET</code> 와 Wolverine — 메시지 버스로 cron-publishing, 상관 관계로 취소, 아웃 박스의 거래를 공유 <a href="#/quartz-4.x/how-tos/wolverine">↗ Wolverine과 Quartz.NET 함께 사용하기</a></li>
<li>Hangfire에서 오는 — API 매핑, 그리고 다른 semantics <a href="#/quartz-4.x/how-tos/coming-from-hangfire">↗ Hangfire에서 이전</a></li>
<li>TickerQ에서 오는 - API 매핑, 그리고 다른 semantics <a href="#/quartz-4.x/how-tos/coming-from-tickerq">↗ TickerQ에서 이전</a></li>
<li>Library의 Quartz를 Embedding — 애플리케이션 내에서 실행되는 패키지는 자체가 아닙니다. <a href="#/quartz-4.x/how-tos/embedding-quartz-in-a-library">↗ 라이브러리에 Quartz 포함하기</a></li>
<li>외부 리더 선거에서 실행 — 하나의 인스턴스, 시작 및 다른 구성 요소의 선거에 의해 중지 <a href="#/quartz-4.x/how-tos/external-leader">↗ 외부 리더 선출 방식으로 실행하기</a></li>
<li>출판 트림과 네이티브 AOT — 각 패키지 주장, 여전히 경고, 그리고 수정 <a href="#/quartz-4.x/how-tos/trimming-and-native-aot">↗ 트리밍 및 네이티브 AOT 게시</a></li>
</ul>
<p>Quartz을 확장 — 색인, 그 후에 4개의 솔기 <code>Quartz.Impl.AdoJobStore</code> 유형은 다음을 위해 존재합니다:</p>
<ul>
<li>Quartz 확장 - 열다, 닫히는 무엇이고 왜, 솔기에 대한 요청하는 방법 <a href="#/quartz-4.x/how-tos/extending-quartz">↗ Quartz 확장 범위와 기능 요청</a></li>
<li>자신의 작업 저장 — 새를 찾거나 저장소을 꾸며 스케줄링 데이터를 유지 <a href="#/quartz-4.x/how-tos/custom-job-store">↗ 작업 저장소 직접 만들기</a></li>
<li>새로운 데이터베이스에 대한 드라이버 Delegate - 데이터베이스 Quartz 지원은 다이얼을 배워하지 않습니다 <a href="#/quartz-4.x/how-tos/dialect-delegate">↗ 새 데이터베이스용 드라이버 델리게이트</a></li>
<li>사용자 정의 트리거 유형의 Persisting — blob 없이 당신의 자신의 트리거 가족 저장 <a href="#/quartz-4.x/how-tos/trigger-persistence-delegate">↗ 사용자 정의 트리거 저장하기</a></li>
<li>자신의 잠금 핸들러 — 다른 무언가와 <code>QRTZ_LOCKS</code> 행을 교체 <a href="#/quartz-4.x/how-tos/lock-handler">↗ 잠금 처리기 직접 만들기</a></li>
</ul>
<p>이 조리법은 위에 낳습니다:</p>
<ul>
<li><a href="#/quartz-4.x/cron-expressions">Cron Expression Reference</a> – Cron 필드와 특수문자 구문</li>
<li><a href="#/quartz-4.x/configuration/reference">설정 레퍼런스</a> — 타입 기반 옵션과 기존 형식의 옵션을 모두 확인합니다.</li>
</ul>
`,
  en: `<p>Each page answers one question. New to Quartz.NET? Start with the <a href="#/quartz-4.x/tutorial/">Tutorial</a>.</p>
<ul>
<li><a href="#/quartz-4.x/how-tos/one-off-job">One-Off Job</a> — fire a job once, now or at a given time</li>
<li><a href="#/quartz-4.x/how-tos/rescheduling-jobs">Rescheduling Jobs</a> — change a live schedule, retry a firing, recover a failed trigger</li>
<li><a href="#/quartz-4.x/how-tos/backfill">Backfill</a> — run a trigger's schedule over a past range you choose</li>
<li><a href="#/quartz-4.x/how-tos/retrying-failed-jobs">Retrying Failed Jobs</a> — give a trigger a retry policy</li>
<li><a href="#/quartz-4.x/how-tos/pausing-with-a-reason">Pausing with a Reason</a> — say why and who paused, and pause a trigger whose retries ran out</li>
<li><a href="#/quartz-4.x/how-tos/job-continuations">Job Continuations</a> — run a trigger when another trigger's firing ends with an outcome you name</li>
<li><a href="#/quartz-4.x/how-tos/overlap-policy">Overlap Policy</a> — skip, hold or cancel when a trigger's firing is still running as the next comes due</li>
<li><a href="#/quartz-4.x/how-tos/progress-and-execution-logs">Progress and Execution Logs</a> — show how far a running job has got, and keep what it logged</li>
<li><a href="#/quartz-4.x/how-tos/job-outcomes">Job Outcomes</a> — say what a run achieved, keep history by result, and read each job's status</li>
<li><a href="#/quartz-4.x/how-tos/multiple-triggers">Multiple Triggers</a> — drive one job from several triggers, and give each its own data</li>
<li><a href="#/quartz-4.x/how-tos/job-template">Job Template</a> — the recommended skeleton for a job class</li>
<li><a href="#/quartz-4.x/how-tos/aspire">Running Quartz under Aspire</a> — telemetry, health and the database, wired to an AppHost</li>
<li><a href="#/quartz-4.x/how-tos/wolverine">Quartz.NET with Wolverine</a> — cron-publishing into a message bus, cancelling by correlation, and sharing the outbox's transaction</li>
<li><a href="#/quartz-4.x/how-tos/coming-from-hangfire">Coming from Hangfire</a> — the API mapping, and the semantics that differ</li>
<li><a href="#/quartz-4.x/how-tos/coming-from-tickerq">Coming from TickerQ</a> — the API mapping, and the semantics that differ</li>
<li><a href="#/quartz-4.x/how-tos/embedding-quartz-in-a-library">Embedding Quartz in a Library</a> — a package that runs inside an application it does not own</li>
<li><a href="#/quartz-4.x/how-tos/external-leader">Running under an External Leader Election</a> — one instance, started and stopped by another component's election</li>
<li><a href="#/quartz-4.x/how-tos/trimming-and-native-aot">Publishing Trimmed and Native AOT</a> — what each package claims, what still warns, and the fixes</li>
</ul>
<p>Extending Quartz — the index, then the four seams the <code>Quartz.Impl.AdoJobStore</code> types exist for:</p>
<ul>
<li><a href="#/quartz-4.x/how-tos/extending-quartz">Extending Quartz</a> — what is open, what is closed and why, and how to ask for a seam</li>
<li><a href="#/quartz-4.x/how-tos/custom-job-store">A Job Store of Your Own</a> — keeping scheduling data somewhere new, or decorating a store</li>
<li><a href="#/quartz-4.x/how-tos/dialect-delegate">A Driver Delegate for a New Database</a> — supporting a database Quartz does not ship a dialect for</li>
<li><a href="#/quartz-4.x/how-tos/trigger-persistence-delegate">Persisting a Custom Trigger Type</a> — storing a trigger family of your own without a blob</li>
<li><a href="#/quartz-4.x/how-tos/lock-handler">A Lock Handler of Your Own</a> — replacing the <code>QRTZ_LOCKS</code> row with something else</li>
</ul>
<p>Reference material that these recipes lean on:</p>
<ul>
<li><a href="#/quartz-4.x/cron-expressions">Cron Expression Reference</a> — the cron field and special-character syntax</li>
<li><a href="#/quartz-4.x/configuration/reference">Configuration Reference</a> — every option, typed and legacy</li>
</ul>
`
})
