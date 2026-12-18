// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-2.x/tutorial/advanced-enterprise-features", {
  ko: `<h2 id="clustering">클러스터링</h2>
<p>현재 <code>AdoJobstore</code> (<code>JobStoreTX</code>)에서만 작동합니다. 기능에는 로드 균형과 작업이 포함됩니다 (<code>JobDetail</code>의 "복수 복구" 플래그가 true로 설정되면).</p>
<p>"quartz.jobStore.clustered" 속성을 "true"로 설정하여 클러스터링 가능 클러스터의 각 인스턴스는 Quartz 속성의 동일한 복사본을 사용해야 합니다. 이 예외는 다음과 같은 허용 예외와 동일한 속성을 사용할 것입니다 : 다른 스레드 풀 크기 및 "quartz.scheduler.instanceId" 속성에 대한 다른 값. 클러스터의 각 노드는 이 속성의 값으로 "AUTO"를 배치하여 쉽게 수행되는 유일한 인스턴스를 가지고 있습니다.</p>
<p>다른 기계에 클러스터링을 실행하지 마십시오. 시계는 매우 정기적으로 실행되는 시간 동기화 서비스 (daemon)의 일부 형태를 사용하여 동기화됩니다 (각 다른 두 번째로 있어야합니다). &lt;a href="https://www.nist.gov/pml/time-and-frequency-division/services/internet-time-service-its"&gt;https://www.neist.gov/Pml/time- and-frequency-diVISION/services/Internet-time-서비스-its&lt;/a&gt; 이 작업을 수행하는 방법에 대해 무해한 경우.</p>
<p>다른 인스턴스가 실행되는 테이블의 동일한 세트에 대해 비 클러스터 된 인스턴스를 불이 켜지 마십시오. 당신은 심각한 데이터 손상을 얻을 수 있으며 확실히 erratic 행동을 경험할 수 있습니다.</p>
`,
  en: `<h2 id="clustering">Clustering</h2>
<p>Clustering currently only works with the AdoJobstore (JobStoreTX). Features include load-balancing and job fail-over (if the JobDetail's "request recovery" flag is set to true).</p>
<p>Enable clustering by setting the "quartz.jobStore.clustered" property to "true".
Each instance in the cluster should use the same copy of the Quartz properties.
Exceptions of this would be to use properties that are identical, with the following allowable exceptions:
Different thread pool size, and different value for the "quartz.scheduler.instanceId" property.
Each node in the cluster MUST have a unique instanceId, which is easily done (without needing different properties files) by placing "AUTO" as the value of this property.</p>
<p>Never run clustering on separate machines, unless their clocks are synchronized using some form of time-sync service (daemon) that runs very regularly
(the clocks must be within a second of each other). See &lt;a href="https://www.nist.gov/pml/time-and-frequency-division/services/internet-time-service-its"&gt;https://www.nist.gov/pml/time-and-frequency-division/services/internet-time-service-its&lt;/a&gt;
if you are unfamiliar with how to do this.</p>
<p>Never fire-up a non-clustered instance against the same set of tables that any other instance is running against.
You may get serious data corruption, and will definitely experience erratic behavior.</p>
`
})
