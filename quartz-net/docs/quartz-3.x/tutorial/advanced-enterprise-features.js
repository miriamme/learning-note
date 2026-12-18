// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-3.x/tutorial/advanced-enterprise-features", {
  ko: `<h2 id="clustering">클러스터링</h2>
<p>클러스터링은 <code>AdoJobStore</code> (<code>JobStoreTX</code> 또는 <code>JobStoreCMT</code>)에서만 작동합니다. 그것은 부하 균형과 작업 실패 오버 (<code>JobDetail</code>의 "복구 복구" 플래그가 true)를 제공합니다.</p>
<p>클러스터링을 활성화하려면:</p>
<ol>
<li><code>quartz.jobStore.clustered</code>을 "true"로 설정합니다.</li>
<li>모든 인스턴스에 동일한 Quartz 속성을 사용합니다. 허용된 차이점은 스레드 풀 크기와 <code>quartz.scheduler.instanceId</code>입니다.</li>
<li>노드마다 고유한 <code>instanceId</code>를 부여하세요. <code>AUTO</code>를 사용하면 노드별 속성 파일 없이도 자동으로 지정됩니다.</li>
</ol>
<p>로드 밸런싱 및 실패 오버 작업에 대한 구성 참조에서 <a href="#/quartz-3.x/configuration/reference#clustering">클러스터링</a>을 참조하십시오.</p>
<blockquote class="danger">
<p><strong>DANGER</strong> 절대 클러스터는 다른 두 번째로도 매우 정기적으로 실행되는 시간 동기화 서비스로 동기화되지 않는 한 별도의 기계를 클러스터를 분리합니다. <a href="https://www.nist.gov/pml/time-and-frequency-division/services/internet-time-service-its">https://www.nist.gov/pml/time-and-frequency-division/services/internet-time-service-its</a>를 참조하면 이 작업을 수행하는 방법에 대한 무죄가 있습니다.</p>
</blockquote>
<blockquote class="danger">
<p><strong>DANGER</strong>는 시작하지 않는 (<code>scheduler.Start()</code>) 다른 시작 (<code>Start()</code>ed) 인스턴스가 사용하는 데이터베이스 테이블의 동일한 세트에 대해 비 클러스터를 붙인 인스턴스. 당신은 심각한 데이터 손상을 얻을 수 있으며, erratic 행동을 볼 수 있습니다.</p>
</blockquote>
<blockquote class="danger">
<p><strong>DANGER</strong>는 노드가 충분한 CPU를 완료해야 합니다. 100% CPU의 노드는 작업 저장소를 업데이트할 수 없으며 다른 노드는 작업을 잃어버린 것으로 간주하고 재 실행에 의해 복구 할 수 있습니다.</p>
</blockquote>
`,
  en: `<h2 id="clustering">Clustering</h2>
<p>Clustering works only with the AdoJobStore (<code>JobStoreTX</code> or <code>JobStoreCMT</code>). It provides load balancing and job fail-over (when the JobDetail's "request recovery" flag is true).</p>
<p>To enable clustering:</p>
<ol>
<li>Set <code>quartz.jobStore.clustered</code> to "true".</li>
<li>Use the same Quartz properties on every instance. The allowed differences are the thread pool size and <code>quartz.scheduler.instanceId</code>.</li>
<li>Give each node a unique instanceId. <code>AUTO</code> does this without separate properties files.</li>
</ol>
<p>See <a href="#/quartz-3.x/configuration/reference#clustering">Clustering</a> in the configuration reference for how load balancing and fail-over work.</p>
<blockquote class="danger">
<p><strong>DANGER</strong> 
Never cluster separate machines unless their clocks are synchronized by a time-sync service that runs very regularly (clocks within a second of each other).
See <a href="https://www.nist.gov/pml/time-and-frequency-division/services/internet-time-service-its">https://www.nist.gov/pml/time-and-frequency-division/services/internet-time-service-its</a> if you are unfamiliar with how to do this.</p>
</blockquote>
<blockquote class="danger">
<p><strong>DANGER</strong> 
Never start (<code>scheduler.Start()</code>) a non-clustered instance against the same set of database tables that any other started (<code>Start()</code>ed) instance uses.
You may get serious data corruption, and will see erratic behavior.</p>
</blockquote>
<blockquote class="danger">
<p><strong>DANGER</strong> 
Make sure your nodes have enough CPU to complete jobs.
A node at 100% CPU may be unable to update the job store, and other nodes can then consider its jobs lost and recover them by re-running.</p>
</blockquote>
`
})
