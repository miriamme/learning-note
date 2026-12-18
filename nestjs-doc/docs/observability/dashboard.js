registerDocument("/observability/dashboard", {
  ko: `<p>애플리케이션이 기기화되고 데이터를 전송하면 프로젝트 대시보드가 자동으로 채우고 대시보드가 빌드할 수 없습니다. 이 장은 각보기 쇼, 각 다른 레이아웃이 어떻게 되돌아 지는지, 원격 측정의 상단에 내장 된 기능 (출판 verdicts, 상태 페이지, 경고, SLOs, 문제 및 에이전트 핸오프) 함께 적합. 전체 참조를 위해 NestJS Observe 문서를 참조하십시오. <a href="https://www.observe.nestjs.com/documentation">↗ NestJS Observe documentation</a></p>
<figure><img alt="Project dashboard" loading="lazy" src="https://www.observe.nestjs.com/docs/telemetry/dashboard.webp"/></figure>
<blockquote>
<p>아래 설명된 모든 보기는 라이브 데모에서 클릭할 수 있으며, 바쁜 서비스에서 생성된 데이터셋을 실행할 수 있습니다. 실제 요청 볼륨, 폭포, 오류, 작업 및 경고를 가진 추적. 계정이 없어 브라우저에서 완전히 실행할 수 없습니다. <a href="https://www.observe-demo.nestjs.com/dashboard">↗ live demo</a></p>
</blockquote>
<h2 id="how-the-views-nest">어떻게 볼 수 있는지</h2>
<p>거의 모든 telemetry보기는 세 가지 수준 중 하나에 속하며, 클릭하여 그들 사이를 이동:</p>
<ol>
<li><strong>Analytics</strong> - 목록보기. 선택된 창에서 보고된 모든 노선, 일, 경간, 또는 미터 당신의 신청은, 집계했습니다: 처리량, 대기권, 실패 비율. 이것은 당신이 뭔가를 알 수 있습니다.</li>
<li>운영 - 한 노선 (<code>GET /orders/:id</code>), 일명, 한 스팬 이름. 동시에 동일한 숫자, 그리고 그들 뒤에 개별 실행의 목록. 이것은 당신이 문제의 모양을 확인하는 곳: 일정한 또는 spiky, 어디에나 또는 1개의 방출.</li>
<li><strong>Execution</strong> - 단일 요청, 단일 작업 실행, 단일 스팬 invocation. 정확한 기간, 상태, 사용자, 태그, 오류가 제기, 그것이 모든 폭포, 그리고 로그는 썼다. 이것은 당신이 진단하는 곳이다.</li>
</ol>
<p>Aggregates는 뭔가 잘못되어 얼마나 많은 문제인지 말해줍니다. 단일 실행은 왜 당신에게 알려줍니다. 모든 전망은 1개의 통제 막대기 (시간 범위 및 선택적인 신청 여과기)를 공유하고, 페이지에 모든 것은 그것을 따릅니다.</p>
<h2 id="telemetry-views">Telemetry보기</h2>
<table>
<thead>
<tr>
<th>보기</th>
<th>어떤 것</th>
</tr>
</thead>
<tbody><tr>
<td><strong>제품정보</strong></td>
<td>모든 HTTP, GraphQL, gRPC, 마이크로서비스 및 WebSocket 게이트웨이 요청, 가동 중단. 요청 세부 사항 페이지는 경로 자체 기본 (" 95% 이상의 통화")에 대한 통화를 비교하고 프로세스가 struggling되었을 때,이 작업을 느리게하는 방법의 호스트 압력에 의해 주.</td>
</tr>
<tr>
<td><strong>서비스</strong></td>
<td>NestJS 클래스와 방법당 소요되는 시간은, 자신의 시간으로 나뉩니다 (모든 것을 기다리고 있 었음) 그리고 총 시간. 만 악기 수업이 나타날수록 짧은 목록은 낮은 적용을 의미하므로 트래픽이 낮습니다.</td>
</tr>
<tr>
<td><strong>오류</strong></td>
<td>모든 unhandled 오류, 작업에 의해 그룹화, 실패가 페이지를 이끌: 클래스, 메시지, 스택 추적, 소스 코드. 그룹은 결함 스위치 붕괴로 동일한 클래스와 스택 모양과 함께 발생하고 처음 / 마지막을 가진 하나의 지문 그룹과 그것을 도입 한 출시. <a href="#/observability/error-monitoring">오류 모니터링</a>을 참조하십시오.</td>
</tr>
<tr>
<td><strong>작업 설명.</strong></td>
<td>배경 작업 - 큐 소비자, cron 실행 - 대기 시간, 시도 번호, 및 실패 이유와 기간 및 실패율.</td>
</tr>
<tr>
<td><strong>스팬</strong></td>
<td>사용자 정의에 대한 분석은 <a href="#/observability/manual-instrumentation">TracerService.createSpan()</a>로 생성되며, 모든 경로에서 호출합니다. "어떻게 <code>OrdersService.recalculate</code>는 어디에나"라는 뜻입니다. 자체에 SDK 레코드를 읽는 것은 대신 각 실행의 폭포에서 읽습니다.</td>
</tr>
<tr>
<td><strong>Traces</strong></td>
<td>모든 서비스에서 추적 ID를 위한 폭포 - <a href="#/observability/distributed-tracing">Distributed tracing</a>을 참조하십시오.</td>
</tr>
<tr>
<td><strong>사용자</strong></td>
<td><code>getUserId</code>이 구성될 때 사용자 활동: 사용자 당 실패율, 그들이 수행한 행동으로 그룹화, 각 행동의 재생, 그들 사이 경로. 고객 스위치에 의한 그룹은 이메일 도메인에 의해 식별을 롤합니다.</td>
</tr>
<tr>
<td><strong>사용자 정의</strong></td>
<td>카운터, 게이지 및 summaries는 <a href="#/observability/manual-instrumentation#custom-metrics">TracerService</a>을 통해보고, 메트릭 이름과 라벨에 의해 그룹화.</td>
</tr>
<tr>
<td><strong>릴리스</strong></td>
<td>각 <code>serviceVersion</code>는 그 전에 비교 - 오류율, 지연, 그리고 측면에 의해 처리 - 배포가 더 악화되었거나 코드를 변경하는지 여부에 대한 verdict와. 릴리스와 그들의 verdicts를 참조하십시오. <a href="#/observability/dashboard#releases-and-their-verdicts">↗ Releases and their verdicts</a></td>
</tr>
<tr>
<td><strong>로그</strong></td>
<td>모든 서비스는 로그인 (<code>forwardLogs</code>에), 그들은 ran에 추적과 관련. 실행 페이지에서 각 라인은 비행에 있었던 경간의 추적의 시계에 배치됩니다.</td>
</tr>
<tr>
<td><strong>Profiler</strong></td>
<td>CPU, Memory, event loop 지연 및 활용, 애플리케이션당 쓰레기 수집, 1개 이상의 노드에서 애플리케이션이 실행될 때 per-instance comparison. 메모리 또는 이벤트 루프 지연 차트에서 스파이크를 클릭하여 그 순간에 실행되는 작업을 볼 수 있습니다. 기본 라인에서 편차에 의해 순위.</td>
</tr>
<tr>
<td><strong>규칙</strong></td>
<td>생산 규칙 : 요청 또는 작업이 수행 될 수 있으며, 모든 유지 추적에 대해 확인 할 수 있으며 각 규칙과 그들이 와서 릴리스를 깨는 흔적이 있습니다. 유료 계획. <a href="#/observability/production-rules">↗ 프로덕션 규칙</a></td>
</tr>
</tbody></table>
<figure><img alt="Services view" loading="lazy" src="https://www.observe.nestjs.com/docs/telemetry/services.webp"/></figure>
<h2 id="queries-outbound-calls-and-captured-requests">쿼리, 아웃바운드 통화 및 캡처 된 요청</h2>
<p>추적의 폭포에서 데이터베이스 쿼리 또는 아웃 바운드 HTTP 요청은 아이콘, 작동 (<code>SELECT orders</code>, <code>POST api.stripe.com</code>) 및 문 또는 URL을 사용하여 복제하지 않고 볼 수있는 방법 아래 자체의 행입니다. 행의 주의사항은 정항에 의해 놓은 전체 문들을 열고, 그 자리에 강조된 주주와 복사 버튼이 있습니다. 이 값은 결코 나타나지 않습니다. 에이전트가 아무것도 보내지기 전에 제거하기 때문입니다. 목록의 밑에 스팬 테이블은 당신의 신청의 방법만 입니다; 대리인의 조회 경간은 나가고 그들의 시간 조사는 호출 방법의 자신의으로, 그래서 테이블은 아직도 나의 방법의 한 시간이었습니다 “” 대답합니다. <strong>서비스</strong> 페이지는 동일한 규칙을 따릅니다: 운전사 (<code>pg</code>, <code>mysql2</code>, <code>mongodb</code>, <code>http</code>)는 종류로 목록이 아닙니다, 그리고 질문의 대기는 그것 ran 그것 방법의 자신의 시간으로 조사합니다.</p>
<figure><img alt="A query opened in the waterfall" loading="lazy" src="https://www.observe.nestjs.com/docs/telemetry/sql.webp"/></figure>
<p>에이전트가 요청의 자신의 입력을 유지 (그런 실패, 또는 당신이 구성 <a href="#/observability/sdk#capturing-failed-and-slow-requests">slowerThanMs</a> 임계값을 과거), 요청의 세부 카드는 두 개의 추가 접힌 행, 요청 헤더 및 요청 신체가 있습니다. 캡처하지 않은 것은 그런 행이 없습니다.</p>
<h2 id="the-service-map">서비스 맵</h2>
<p>프로젝트의 활동 → 지도 페이지는 애플리케이션, 큐, 데이터베이스가 서로 대화하는 방법을 보여줍니다. 애플리케이션 및 큐는 통화 순서로 오른쪽으로 실행, 그리고 데이터베이스와 외부 서비스 각 하나는 아래 걸음에 따라 달라집니다. 라인의 두께와 트래픽의 속도는 볼륨을 보여줍니다. 소프트 레드는 1% 이상의 오류율, 5% 이상 전체 빨간색, 찻잔은 건강하다. 노드가 어떤 노드를 통해 어떤 터치를 격리하고, 그 숫자를 클릭: 데이터베이스에 대한, 시간은 갔다; 애플리케이션에 대한, 그것은 호출하고 그 요청에 대한 링크와, 어떤 호출.</p>
<figure><img alt="Service map" loading="lazy" src="https://www.observe.nestjs.com/docs/telemetry/map.webp"/></figure>
<p>지도는 구성이 필요 없으며 새로운 것을 수집합니다. 데이터베이스 및 외부 호스트는 에이전트의 쿼리 및 아웃바운드-HTTP 스팬에서 온 작업에서 애플리케이션 작동, 그리고 추적 ID를 공유하는 실행에서 애플리케이션 사이의 dashed 라인. 각 애플리케이션은 드라이버 당 하나의 데이터베이스 노드를 가져옵니다, 그래서 포스트 그레스에 두 개의 서비스 일반적으로 두 개의 데이터베이스로 표시, 와이어에 아무것도하지 않기 때문에 그들은 하나를 공유 말한다. 외부 호스트는 대조적으로, 모든 통화로 공유되는 단일 노드로, 최대 8개의 busiest 앱을 통해 가장 큰 역할을 합니다. <a href="#/observability/sdk#database-queries-and-outbound-http">↗ query and outbound-HTTP spans</a> <a href="#/observability/distributed-tracing">↗ trace id</a></p>
<p>모든 라인이 없는 애플리케이션은 <code>0.3.0</code>보다 오래 오래 된 SDK를 실행하고 쿼리 또는 아웃바운드 통화를보고하지 않는 것입니다.</p>
<blockquote>
<p>응용 분야의 힌트 링크는 전체 창을 계산하는 것보다 가장 최근의 요청에서 inferred. "이 호출"으로 dashed 라인을 읽어, 정확한 총으로.</p>
</blockquote>
<h2 id="releases-and-their-verdicts">릴리스와 그들의 베토딕스</h2>
<p><strong>릴리스</strong>는 모든 <code>serviceVersion</code>을 나열합니다. 한 번을 열고, <strong>verdict</strong>로 이동합니다. 배포가 더 악화되었는지 여부, 어떤 것이 다른 것보다, 한 단어와 하나의 문장에서.</p>
<ul>
<li>회귀 - 서버 오류 (5xx)는 방출 경계를 통해 더 많은 소음을 얻었다.</li>
<li><strong>Changed</strong> - 서버 오류가 상승하지 않았지만 릴리스는 새로운 것을 의미합니다. 오류 그룹은 처음에 보았거나 조용한 갔다. 또는 코드 통화가 무엇인지 변경하십시오.</li>
<li>깨끗 - 그 중 아무도. 문장은 비교 된 것을 말한다, 그래서 너무 작은 telemetry에 깨끗한 verdict는 그것보다 더 읽지 않습니다.</li>
<li>충분한 데이터 - 너무 적은 요청은 판단 할 수 있습니다.</li>
</ul>
<p>이 웹 사이트는 귀하가 웹 사이트를 탐색하는 동안 귀하의 경험을 향상시키기 위해 쿠키를 사용합니다. 이 쿠키들 중에서 필요에 따라 분류 된 쿠키는 웹 사이트의 기본적인 기능을 수행하는 데 필수적이므로 브라우저에 저장됩니다. 또한이 웹 사이트의 사용 방식을 분석하고 이해하는 데 도움이되는 제 3 자 쿠키를 사용합니다. 이러한 쿠키 중 일부를 선택 해제하면 검색 환경에 영향을 미칠 수 있습니다. 이러한 쿠키 중 일부에 대한 자세한 내용은 www.apartments.com에서 확인하시기 바랍니다.</p>
<p>코드에서 변경 된 것은 쿼리, 아웃 바운드 호출 및 행동이 더 많은 소음으로 이동 한 방법을 나열합니다. 새로운 또는 <strong>Gone</strong>, 요청 당 44 × 더 자주 만든 성명 - 새로운 N + 1은 일반적으로이처럼 정확하게 읽고, 그 전에 긴 P95 이동 - 또는 자신의 시간 7.6 × 느린 방법. 릴리스 추가를 호출하거나 더 자주, 다음 릴리스를 깰 수있는 생산 규칙을 시작하는 규칙으로 핀을 제공합니다. 이 중 하나가 추가되는 것을 수집합니다. 그것은 대쉬보드의 나머지와 같은 요청 행과 per-method telemetry를 읽습니다. 에이전트는 <code>get_release_verdict</code>과 <a href="#/observability/mcp-server">MCP 서버</a>를 통해 동일한 verdict를 가져옵니다. <a href="#/observability/production-rules">↗ production rule</a></p>
<h2 id="status-pages">Status 페이지</h2>
<p>Pro 및 위에, 애플리케이션은 공공 상태 페이지가있을 수 있습니다 : 각 일 동안의 가용성과 p95 응답 시간은 90까지 유지, 당신이 그것을 사용하는 사람들에게 손을 수있는 주소에서. 애플리케이션 목록에서 애플리케이션의 행에 방송 아이콘을 클릭하거나 메뉴에서 상태 페이지를 선택하고 - 쓰기 또는 관리자 액세스가 충분합니다. 같은 장소에서 철수; 다시 게시 같은 주소를 다시 가져옵니다. 응답 시간은 기본적으로 켜집니다; 그것으로, 페이지는 혼자 가용성을 보여줍니다.</p>
<figure><img alt="Status page" loading="lazy" src="https://www.observe.nestjs.com/docs/applications/status-page.webp"/></figure>
<p>Availability는 서버 오류 (5xx); 클라이언트 오류 (4xx)로 실패하지 않은 요청의 공유입니다. 하루는 99.5 % 이상 운영되며 95 %의 고위 오류 및 그 아래 주요 오류가 표시됩니다. 20 개 이상의 요청이있는 하루는 국가없이 그림을 보여줍니다. 페이지는 매우 트래픽이 애플리케이션을 얻는 방법을 보여주는 적이 없으며, 관찰 된 경우 애플리케이션을 호출하지 못했습니다. 기록 된 요청이있는 하루는 정확히 그라고 말하고 일시 초과 컬렉션이 일시적으로 기록되고 그림에서 왼쪽으로 표시되었습니다. 페이지는 매 분마다 새로 고침하고 검색 엔진을 유지하십시오.</p>
<h2 id="handing-a-failure-to-a-coding-agent">코딩 에이전트에 실패를 핸딩</h2>
<p>추적을 읽는 것은 무슨 일이 있었는지 알려줍니다. 다음 단계는 항상 동일합니다. 그 코드를 찾아 변경하십시오. Copy Agent prompt 버튼은 한 번의 클릭으로 손전등이 됩니다. 자체 유지 마크 다운 프롬프트로 전체 페이지를 복사, Claude Code, Cursor 또는 저장소가 열리는 다른 도구로 붙여 넣을 준비가되어 있습니다.</p>
<p>버튼은 조사해야 할 유일한 것 같습니다 : 요청 또는 작업이 실패하거나 동료의 95 % 미만의 경우 또는 오류를 포함하는 추적. 프롬프트는 작업 framing, 작업 컨텍스트, 트림 스택 추적 및 소스 라인과 오류 (당신의 프로젝트 루트에 관계되는 경로, 그래서 <code>src/orders/orders.service.ts:35</code> 오히려 /var/app/current/dist/orders-orders.Service.js:35), 전화가 작업의 평균과 p95에 비교하는 방법, 자동 시간의 최고 스팬, 최대 40 로그 라인 선택 오류, 디폴트 퓨즈 및 디폴트 코드와 함께 디폴트 프로세스를 설명합니다.</p>
<figure><img alt="Copy agent prompt" loading="lazy" src="https://www.observe.nestjs.com/docs/telemetry/copy-agent-prompt.webp"/></figure>
<p>질문(자본을 로그에 따라 추적을 받으려면 오류가 여전히 피싱인지 확인하십시오)를 확인하려면 대신 <a href="#/observability/mcp-server">MCP 서버</a>에 연결하십시오.</p>
<h2 id="alerts">Alerts</h2>
<p>당신의 telemetry가 당신을 돌릴 때 통지를 경고합니다. 따라서 당신은 고객에서 찾을 수 없습니다. 규칙은이 가족 중 하나에서 1 미터를 표시합니다.</p>
<table>
<thead>
<tr>
<th>가족</th>
<th>미터법</th>
<th>Scoped</th>
</tr>
</thead>
<tbody><tr>
<td>(주)</td>
<td>오류율, p95 대기 시간, avg 대기 시간, 처리량</td>
<td>애플리케이션 및 선택적으로 하나의 경로 + 방법</td>
</tr>
<tr>
<td>작업 설명.</td>
<td>작업 실패율, 작업 처리량, p95 큐 대기</td>
<td>신청 및 선택적으로 일명 + 큐</td>
</tr>
<tr>
<td>Absence</td>
<td>Telemetry 침묵, 일 침묵</td>
<td>애플리케이션 또는 일명 + 큐</td>
</tr>
<tr>
<td>로그</td>
<td>매칭 로그 라인</td>
<td>패턴 및 선택적 레벨 + 로그거 컨텍스트</td>
</tr>
<tr>
<td>오류</td>
<td>새로운 오류 그룹</td>
<td>애플리케이션 또는 전체 프로젝트</td>
</tr>
<tr>
<td>Runtime</td>
<td>이벤트 루프 지연, CPU 사용, 메모리 사용</td>
<td>애플리케이션에 대해 설명합니다 (공정 당 샘플).</td>
</tr>
<tr>
<td>사용자 정의</td>
<td>어떤 사용자 정의 측정 귀하의 애플리케이션 보고서</td>
<td>메트릭 이름과 선택적으로 하나의 라벨</td>
</tr>
<tr>
<td>SLO</td>
<td>SLO의 화상 비율</td>
<td>SLO 자체</td>
</tr>
<tr>
<td>프로덕션 규칙</td>
<td>생산 규칙 위반</td>
<td>프로젝트 또는 애플리케이션에 대한 모든 규칙</td>
</tr>
</tbody></table>
<p>오류율은 서버 오류 (5xx)를 혼자 계산합니다. A 4xx는 클라이언트의 - 크롤러의 404, 만료 된 세션의 401, 실패한 검증 - 그래서 여전히 요청과 오류 조회에 표시하지만 오류 비율 규칙을 결코 여행하지 않습니다.</p>
<p>모든 규칙은 두 가지 모드 중 하나에서 실행됩니다. 고정 임계 값 (" 5 % 이상 오류율") 또는 무소한 감지, 이는 당신이 설정 한 감도보다 더 많은하여 최근 기본으로 나타날 때 불을 나타냅니다. Anomaly 모드는 종종 런타임 미터에 대한 더 나은 선택입니다. 한 서비스의 오른쪽에있는 고정 CPU 임계 값은 다음으로 잘못되지만 "그런 최근의 기본"은 모두 적용됩니다.</p>
<p>두 가족은 SDK 계측에 직접 의존합니다.</p>
<ul>
<li><strong>Absence 탐지.</strong> 텔레메틱 실런 규칙은 SDK의 <code>runtimeMetrics</code> 샘플러가 애플리케이션이 그렇지 않으면 요들 때도 방출되고, 한 번 불이 켜져있어 (2 분에서 7 일)을 설정하는 공차보다 더 긴 것입니다. 작업 침묵 규칙은 일명, 예를 들어, 실행하지 않은 cron과 동일합니다. 동일한 메커니즘은 외부 프로브 및 cron 모니터링없이 경량 가동 시간 모니터링을 제공합니다. 아무것도 불이 없다고보고 된 범위 : " 아직 통합되지 않음"은 "아래"가 아닙니다.</li>
<li>로그 패턴 경고는 윈도우 내에서 하위 문자열을 포함하는 로그 라인 ("<code>payment declined</code>이 15 분에서 10 배 이상 나타나면), <code>forwardLogs</code>가 필요합니다.</li>
</ul>
<p>규칙은 이메일, <strong>Slack</strong> (incoming <strong>webhook</strong>), 일반적인 webhook, <strong>in-app</strong> 알림을 통해 통보하거나 규칙의 심각성 및 범위로 미리 채워진 문제를 만들 수 있습니다. 규칙은 조용한 시간 동안의 정류 일정을 수행 할 수 있으며, 모든 국가 전환 (OK → Firing → Resolved)는 per-channel 배달 상태와 기록됩니다.</p>
<figure><img alt="Create alert" loading="lazy" src="https://www.observe.nestjs.com/docs/alerts/create-alert.webp"/></figure>
<p><strong>스타터 알림.</strong> 유료 플랜은 빈번하지 않습니다. 이 작업을 시작할 때, 애플리케이션이 프로젝트에 추가되면, 각 애플리케이션은 계정의 소유자와 표시 인앱을 이메일로 두 가지 규칙을 가져옵니다.</p>
<ul>
<li>비정상적인 오류율 - 15 분 이상 오류율에 대한 anomaly 규칙. 그것은 너무 얇은 판결에 불을 받지 않고, 애플리케이션보다 20 요청 및 5 더 많은 서버 오류를 기다립니다, 그래서 단일 실패 요청은 경고가되지 않습니다.</li>
<li>고요한 조용한 - 15 분 포용력을 가진 원격 측정 실런 규칙은, 신청이 일주일 동안 시계의 주위에 보고한 후에 추가했습니다, 그래서 밤새 잠이 페이지를 누구도 잇지 않는 노트북.</li>
</ul>
<p>그들은 일반 규칙입니다: 채널 또는 임계값을 편집하고, 꺼져, 또는 삭제합니다. 경고 규칙이 없는 무료에서는 동일한 두가 당신을 위해 지켜집니다: 시계의 주위에 달리는 신청은 비정상적인 과도한 과 조용히 갈기를 위해, 30 일마다 계정 당 가장 1개의 경고 이메일과 더불어 위탁됩니다.</p>
<p><strong>새로운 오류.</strong> 오류 관찰이 나타나기 전에 볼 수없는 경우 새로운 오류 그룹 규칙 화재. 그것은 불행한 실패를 계산합니다: 첫 번째 발생은 5xx에 응답하거나 HTTP 상태 (RPC 핸들러, 게이트웨이 메시지)와 입력 지점에 실패한 그룹. <code>NotFoundException</code> 또는 실패 유효성 검사와 같은 목적에 코드 threw 오류가 발생하지만 오류가 새로운 버그로 계산되지 않습니다. 모든 계획, 무료 포함, 또한 규칙을 작성하지 않고 내장 된 새로운 오류 이메일을 가져옵니다 : 프로젝트 당 하나의 이메일은 대부분의 6 일에서 새로운 오류를 나열합니다. 각 사람이 설정 → 새로운 오류 이메일에서 전환 할 수 있습니다.</p>
<h2 id="slos">SLOs</h2>
<p>SLOs는 "5 % 이상으로"를 "우리가 99.9% 약속하고 예산을 너무 빨리 소비합니다"로 켭니다. 이미 수집된 원격 측정에 대한 목적은 없습니다. 그래서 새로운 계측이 필요하지 않습니다. SLO는 세 개의 계층 개념으로 구성됩니다.</p>
<ul>
<li>SLI (서비스 수준 지표) : 창, 측정 가용성 (비접된 오류없이), 대기 시간 (비밀한 오류없이), 지연 (비밀이 설정된 임계값 아래에서 요청), 또는 작업 성공.</li>
<li><strong>Objective</strong>: SLI plus a target ratio (90-99.999%) 7, 14, 28, 또는 30 일의 압연 준수 창.</li>
<li>오류 예산 : 대상 (<code>1 − target</code>) 및 화상 비율을 놓고있는 방이 얼마나 빨리 소비되는지. 1.0의 화상 비율은 일정에 정확히 지출; 14.4는 28 일 예산이 약 2 일에서 사라질 것입니다.</li>
</ul>
<p>SLO는 핸들러 옆에 선언 할 수 있으므로 <a href="#/observability/sdk#declaring-objectives-in-code">@Objective()</a>과 함께 검토하고 버전이 표시됩니다. 화상 경보는 SLO 대신 원시 미터로 표기된 일반 경고 규칙입니다. 전형적인 시작점은 빠른 번개 규칙 (1 시간 창, 14.4×), 느린 화상 규칙 (6 시간, 6×), 그리고 속임수 규칙 (3 일, 1×)입니다. 수락 창은 당신의 계획이 telemetry를 유지하는 방법을 초과할 수 없습니다.</p>
<h2 id="issues">문제 설명.</h2>
<p>문제는 경량, 프로젝트-경시 추적으로, 원격 측정의 시작을 위한 작업에 대한 추적, 고정 또는 조사에 대한 대기 시간 회귀. 실행 페이지에서 손으로 작성한 후 오류 그룹을 하나씩 홍보하거나 경고를 열어 봅시다. 요청, 오류, 작업, 또는 추적에 문제가 링크가 나중에 시작, 그래서 누군가가 상황에 대 한 원격 측정을 가지고, 그것의 설명.</p>
<p>모든 문제는 통신에 연결됩니다. 사건 기록 : 그것이 (실행 클래스, 경로 또는 작업, 그리고 그것을 제기되는 경고 규칙)에 대해 썼다. 시작 및 종료되면, 그것은 도달 한 - 사용자, 그리고 그들의 이메일 도메인 뒤에 고객 회사 - 그리고 그 고정 된 릴리스, 한 번에. Copy Summary는 일반 텍스트로 클립보드에 전체 레코드를 넣거나, postmortem, 상태 업데이트 또는 고객에 대한 메모를 넣습니다.</p>
<figure><img alt="Incident record" loading="lazy" src="https://www.observe.nestjs.com/docs/issues/incident-record.webp"/></figure>
<p>오류 그룹에서 홍보 된 문제는 릴리스가 수정되었습니까? 릴리스를 선택하고, 대답은 그 릴리스의 자신의 요청에 판결, 경로에 오류가 실패, 얼마나 자주 그것을 실패하기 전에: 고정되지 않음, 너무 일찍 말하지, 또는 충분한 데이터. 이 오류 그룹은 같은 경로에 릴리스에서 처음 본 것을 보여줍니다. 오류가 던져진 곳을 새로운 지문을 제공합니다. 카운트는 요청 행에서 온다, 절대 샘플이없는, 그래서 대답은 곧 릴리스가 그 노선의 충분한 봉사로있다. 에이전트는 <code>verify_fix</code>과 같은 질문을합니다.</p>
<p>문제 해결 및 그 이름을 지정할 때 measurable (작업, 경고 규칙의 범위), 대쉬보드는 사전 통지 기본에 대한 작업의 원격 측정을보고 당신이 고정이 개최 여부를 알려줍니다. 그것은 검증에 문제가 이동, 그 자체에 닫거나 그것을 다시 이동 읽는 그것으로 끊어. 7 일 후에 아무것도 포함되지 않는 - 일반적으로 너무 작은 트래픽을 판단하기 - 그것은 분명하지 않고, 당신은 손으로 문제를 닫습니다. 이 릴리스가 발송된 수정을 (your <code>serviceVersion</code>)로 표시하면, 이 릴리스가 원격 측정에서 표시될 때까지 검증 대기합니다.</p>
<h2 id="a-worked-path-through-the-dashboard">대시보드를 통해 작업 경로</h2>
<p>전망은 순서에서 사용될 것을 디자인됩니다. 전형적인 조사:</p>
<ol>
<li>경고 화재 또는 요청 차트는 p95 상승을 보여줍니다.</li>
<li>경로를 정렬하여 지속 또는 실패율로 이동한 작업을 찾습니다.</li>
<li>작업을 엽니다. 일정한 또는 매끄럽습니까? 배포에서 시작했습니까? <strong>릴리스</strong>를 확인하고 릴리스의 verdict를 확인하십시오.</li>
<li>배포의 꼬리에서 단일 실행을 열고, 예를 들어, 한 번의 기본 카드 통화는 통화의 95 % 미만입니다.</li>
<li>폭포를 읽으십시오: 어느 때에 각자 시간을 붙들고?</li>
<li>실패하면 오류 카드 - 스택 추적 및 던짐의 소스 라인을 읽습니다.</li>
<li>그 추적에 대한 로그를 확인, hovering 라인은 그 자리에 올라갑니다.</li>
<li>에이전트 프롬프트를 복사하고 코딩 에이전트에 전체적인 것을 손으로, 또는 실행에 연결 된 문제를 열고 당신이 중지하는 것을 시작.</li>
</ol>
<p>동일한 경로는 <a href="#/observability/mcp-server">MCP 서버</a>의 에이전트에 사용할 수 있습니다, 한 단계 당 하나의 도구, 오히려보기를 통해 클릭 보다 질문을 할 때.</p>
`,
  en: `<p>Once an application is instrumented and sending data, its project dashboard fills in automatically, with no queries to write and no dashboards to build. This chapter covers what each view shows, how the views relate to each other, and how the features built on top of the telemetry (release verdicts, status pages, alerts, SLOs, issues, and the agent handoff) fit together. For the full reference, see the <a href="https://www.observe.nestjs.com/documentation" title="NestJS Observe documentation">NestJS Observe documentation</a>.</p>
<figure><img alt="Project dashboard" loading="lazy" src="https://www.observe.nestjs.com/docs/telemetry/dashboard.webp"/></figure>
<blockquote>
<p><strong>Hint</strong> Every view described below can be clicked through in the <a href="https://www.observe-demo.nestjs.com/dashboard" title="NestJS Observe live demo">live demo</a>, which runs the dashboard over a generated dataset from a busy service: realistic request volumes, traces with waterfalls, errors, jobs, and alerts. It needs no account and runs entirely in your browser.</p>
</blockquote>
<h2 id="how-the-views-nest">How the views nest</h2>
<p>Almost every telemetry view belongs to one of three levels, and you move between them by clicking through:</p>
<ol>
<li><strong>Analytics</strong> - the list view. Every route, job, span, or metric your applications reported in the selected window, aggregated: throughput, latency, failure rate. This is where you notice something.</li>
<li><strong>Operation</strong> - one route (<code>GET /orders/:id</code>), one job name, one span name. The same numbers over time, plus the list of individual executions behind them. This is where you confirm the shape of a problem: constant or spiky, everywhere or one release.</li>
<li><strong>Execution</strong> - a single request, a single job run, a single span invocation. Its exact duration, status, user, tags, the error it raised, the waterfall of everything it did, and the logs it wrote. This is where you diagnose.</li>
</ol>
<p>Aggregates tell you <em>that</em> something is wrong and how much it matters; a single execution tells you <em>why</em>. Every view shares one control bar (a time range and an optional application filter), and everything on the page follows it.</p>
<h2 id="telemetry-views">Telemetry views</h2>
<table>
<thead>
<tr>
<th>View</th>
<th>What it shows</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Requests</strong></td>
<td>Every HTTP, GraphQL, gRPC, microservice and WebSocket gateway request, broken down by operation. A request detail page compares the call against the route's own baseline ("slower than 95% of calls") and, when the process was struggling, states by how much host pressure slowed this operation.</td>
</tr>
<tr>
<td><strong>Services</strong></td>
<td>Time spent per NestJS <strong>class and method</strong>, split into own time (with everything awaited subtracted out) and total time. Only instrumented classes appear, so a short list means low coverage, not low traffic.</td>
</tr>
<tr>
<td><strong>Errors</strong></td>
<td>Every unhandled error, grouped by operation, with the failure leading the page: class, message, stack trace, and source code. The <strong>Group into defects</strong> switch collapses occurrences with the same class and stack shape into one fingerprinted group with first/last seen and the release that introduced it. See <a href="#/observability/error-monitoring">Error monitoring</a>.</td>
</tr>
<tr>
<td><strong>Jobs</strong></td>
<td>Background work - queue consumers, cron runs - with queue wait time, attempt number, and failure reason alongside duration and failure rate.</td>
</tr>
<tr>
<td><strong>Spans</strong></td>
<td>Analytics over the custom spans your code creates with <a href="#/observability/manual-instrumentation"><code>TracerService.createSpan()</code></a>, across every route that calls them - "how slow is <code>OrdersService.recalculate</code> everywhere", rather than "how slow is this one endpoint". The spans the SDK records on its own are read in each execution's waterfall instead.</td>
</tr>
<tr>
<td><strong>Traces</strong></td>
<td>The waterfall for a trace id, across every service that shares it - see <a href="#/observability/distributed-tracing">Distributed tracing</a>.</td>
</tr>
<tr>
<td><strong>Users</strong></td>
<td>Per-user activity when <code>getUserId</code> is configured: failure rate per user, calls grouped into the actions they performed, a replay of each action, and the paths between them. A <strong>Group by customer</strong> switch rolls identities up by email domain.</td>
</tr>
<tr>
<td><strong>Custom</strong></td>
<td>Counters, gauges, and summaries reported through <a href="#/observability/manual-instrumentation#custom-metrics"><code>TracerService</code></a>, grouped by metric name and labels.</td>
</tr>
<tr>
<td><strong>Releases</strong></td>
<td>Each <code>serviceVersion</code> compared against the one before it - error rate, latency, and throughput side by side - with a verdict on whether the deploy made things worse or changed what the code does. See <a href="#/observability/dashboard#releases-and-their-verdicts">Releases and their verdicts</a>.</td>
</tr>
<tr>
<td><strong>Logs</strong></td>
<td>Everything your services logged (with <code>forwardLogs</code> on), correlated to the traces they ran in. On an execution page, each line is placed on the trace's clock next to the span that was in flight.</td>
</tr>
<tr>
<td><strong>Profiler</strong></td>
<td>CPU, memory, event loop delay and utilization, and garbage collection per application, with per-instance comparison when an application runs on more than one node. Click a spike on the Memory or Event loop delay chart to see which operations ran at that moment, ranked by deviation from their baseline.</td>
</tr>
<tr>
<td><strong>Rules</strong></td>
<td><a href="#/observability/production-rules">Production rules</a>: what a request or job may do, checked against every kept trace, with the traces that broke each rule and the release they came from. Paid plans.</td>
</tr>
</tbody></table>
<figure><img alt="Services view" loading="lazy" src="https://www.observe.nestjs.com/docs/telemetry/services.webp"/></figure>
<h2 id="queries-outbound-calls-and-captured-requests">Queries, outbound calls, and captured requests</h2>
<p>In a trace's waterfall, a database query or an outbound HTTP request is a row of its own under the method that made it: an icon, the operation (<code>SELECT orders</code>, <code>POST api.stripe.com</code>), and the statement or URL beside it, visible without hovering. The row's caret opens the full statement laid out by clause, with its placeholders highlighted and a copy button. Values never appear, because the agent removes them before anything is sent. The spans table beneath lists only your application's methods; the agent's query spans are left out and their time counts as the calling method's own, so the table still answers "which of my methods took the time". The <strong>Services</strong> page follows the same rule: drivers (<code>pg</code>, <code>mysql2</code>, <code>mongodb</code>, <code>http</code>) are not listed as classes, and a query's wait counts as the own time of the method that ran it.</p>
<figure><img alt="A query opened in the waterfall" loading="lazy" src="https://www.observe.nestjs.com/docs/telemetry/sql.webp"/></figure>
<p>When the agent kept a request's own inputs (because it failed, or ran past the <a href="#/observability/sdk#capturing-failed-and-slow-requests"><code>slowerThanMs</code></a> threshold you configured), the request's <strong>Details</strong> card has two extra folded rows, <em>Request headers</em> and <em>Request body</em>. A request with nothing captured has no such rows.</p>
<h2 id="the-service-map">The service map</h2>
<p>A project's <strong>Activity → Map</strong> page shows how its applications, queues, and databases talk to each other. Applications and queues run left to right in call order, and the databases and external services each one depends on hang beneath it. A line's thickness and the speed of the traffic along it show volume. Soft red marks an error rate above 1%, full red above 5%, and teal means healthy. Hover over any node to isolate what it touches, and click it for its numbers: for a database, the statements the time went to; for an application, what it calls and what calls it, with a link to its requests.</p>
<figure><img alt="Service map" loading="lazy" src="https://www.observe.nestjs.com/docs/telemetry/map.webp"/></figure>
<p>The map needs no configuration and collects nothing new. Databases and external hosts come from the agent's <a href="#/observability/sdk#database-queries-and-outbound-http">query and outbound-HTTP spans</a>, queues from the jobs an application works, and the dashed lines between applications from executions that share a <a href="#/observability/distributed-tracing">trace id</a>. Each application gets one database node per driver, so two services on Postgres usually show as two databases, since nothing on the wire says they share one. An external host, by contrast, is a single node shared by every caller, up to the eight busiest per application.</p>
<p>An application with no lines at all is almost always running an SDK older than <code>0.3.0</code>, which does not report queries or outbound calls.</p>
<blockquote>
<p><strong>Hint</strong> Links between applications are inferred from the most recent requests rather than counted over the whole window. Read a dashed line as "this calls that", not as an exact total.</p>
</blockquote>
<h2 id="releases-and-their-verdicts">Releases and their verdicts</h2>
<p>The <strong>Releases</strong> view lists every <code>serviceVersion</code> your applications reported. Open one and it leads with a <strong>verdict</strong>: whether the deploy made things worse, and whether anything behaves differently since, in one word and one sentence.</p>
<ul>
<li><strong>Regression</strong> - server errors (5xx) rose across the release boundary by more than noise.</li>
<li><strong>Changed</strong> - server errors didn't rise, but the release does something new: an error group first seen in it, a route that went quiet, or a change in what the code calls.</li>
<li><strong>Clean</strong> - none of that. The sentence says what was compared, so a clean verdict over too little telemetry doesn't read as more than it is.</li>
<li><strong>Not enough data</strong> - too few requests either side to judge.</li>
</ul>
<p>Under the verdict is the evidence it rests on: the error groups first seen in the release, the routes that served steadily before the boundary and nothing after (requests are never sampled, so a route that went quiet really stopped), the outbound hosts, query shapes, and methods only one side of the boundary called, and caveats to read first - sampled spans, or a rolling deploy whose numbers describe a mix of versions.</p>
<p><strong>What changed in the code</strong> then lists the queries, outbound calls, and methods whose behavior moved by more than noise: <strong>New</strong> or <strong>Gone</strong>, a statement made <strong>44×</strong> more often per request - a new N+1 usually reads exactly like this, long before it moves a p95 - or a method whose own time is <strong>7.6× slower</strong>. A call the release added, or now makes more often, offers <strong>Pin as a rule</strong>, which starts a <a href="#/observability/production-rules">production rule</a> that names the next release to break it. None of this collects anything extra: it reads the same request rows and per-method telemetry as the rest of the dashboard. An agent gets the same verdict over the <a href="#/observability/mcp-server">MCP server</a> with <code>get_release_verdict</code>.</p>
<h2 id="status-pages">Status pages</h2>
<p>On Pro and above, an application can have a public <strong>status page</strong>: its availability and p95 response time for each day your plan keeps, up to 90, at an address you can hand to the people who use it. On the <strong>Applications</strong> list, click the broadcast icon on the application's row, or choose <strong>Status page</strong> from its menu, and switch it on - Write or Admin access is enough. Withdraw it from the same place; publishing it again brings back the same address. <strong>Show response times</strong> is on by default; with it off, the page shows availability alone.</p>
<figure><img alt="Status page" loading="lazy" src="https://www.observe.nestjs.com/docs/applications/status-page.webp"/></figure>
<p>Availability is the share of requests that didn't fail with a server error (5xx); client errors (4xx) don't count against it. A day is <strong>Operational</strong> at 99.5% or more, shows <strong>Elevated errors</strong> from 95%, and <strong>Major errors</strong> below that; a day with fewer than 20 requests shows its figure without a state. The page never shows how much traffic the application gets, and it never calls an application down for something Observe did: a day with no requests recorded says exactly that, and a day when overage collection was paused is marked partially recorded and left out of the figures. The page refreshes every minute and stays out of search engines.</p>
<h2 id="handing-a-failure-to-a-coding-agent">Handing a failure to a coding agent</h2>
<p>Reading a trace tells you what happened. The next step is always the same: find that code and change it. The <strong>Copy agent prompt</strong> button does that handoff in one click. It copies the entire page as a self-contained markdown prompt, ready to paste into Claude Code, Cursor, or any other tool that has your repository open.</p>
<p>The button appears only where there is something to investigate: a request or job that failed or ran slower than 95% of its peers, or a trace containing an error. The prompt carries the task framing, the operation context, the error with its trimmed stack trace and source lines (paths rewritten relative to your project root, so <code>src/orders/orders.service.ts:35</code> rather than <code>/var/app/current/dist/orders/orders.service.js:35</code>), how the call compares to the operation's average and p95, the top spans by self time, up to 40 log lines chosen errors-first, and closing instructions asking the agent to explain the root cause from the code and propose a fix as a diff with tests.</p>
<figure><img alt="Copy agent prompt" loading="lazy" src="https://www.observe.nestjs.com/docs/telemetry/copy-agent-prompt.webp"/></figure>
<p>For an agent that needs to keep asking questions (follow a trace into its logs, check whether an error is still firing), connect it to the <a href="#/observability/mcp-server">MCP server</a> instead.</p>
<h2 id="alerts">Alerts</h2>
<p>Alerts notify you when your telemetry crosses a threshold you care about, so you don't find out from a customer. A rule watches one metric from one of these families:</p>
<table>
<thead>
<tr>
<th>Family</th>
<th>Metrics</th>
<th>Scoped to</th>
</tr>
</thead>
<tbody><tr>
<td>Request</td>
<td>Error rate, p95 latency, avg latency, throughput</td>
<td>An application, and optionally one route + method</td>
</tr>
<tr>
<td>Job</td>
<td>Job failure rate, job throughput, p95 queue wait</td>
<td>An application, and optionally one job name + queue</td>
</tr>
<tr>
<td>Absence</td>
<td>Telemetry silence, job silence</td>
<td>An application, or one job name + queue</td>
</tr>
<tr>
<td>Logs</td>
<td>Matching log lines</td>
<td>A pattern, and optionally levels + logger context</td>
</tr>
<tr>
<td>Errors</td>
<td>New error groups</td>
<td>An application, or the whole project</td>
</tr>
<tr>
<td>Runtime</td>
<td>Event loop delay, CPU usage, memory usage</td>
<td>An application (sampled per process)</td>
</tr>
<tr>
<td>Custom</td>
<td>Any custom metric your application reports</td>
<td>A metric name, and optionally one label</td>
</tr>
<tr>
<td>SLO</td>
<td>SLO burn rate</td>
<td>The SLO itself</td>
</tr>
<tr>
<td>Production rules</td>
<td>Production rule violations</td>
<td>One rule, or every rule in a project or application</td>
</tr>
</tbody></table>
<p><strong>Error rate</strong> counts server errors (5xx) alone. A 4xx is the client's - a crawler's 404, an expired session's 401, a failed validation - so it never trips an error-rate rule, though it still shows on the Requests and Errors views.</p>
<p>Every rule runs in one of two modes: a <strong>fixed threshold</strong> ("error rate above 5%"), or <strong>anomaly detection</strong>, which fires when the metric deviates from its own recent baseline by more than a sensitivity you set. Anomaly mode is often the better choice for runtime metrics: a fixed CPU threshold that's right for one service is wrong for the next, but "unlike its own recent baseline" applies to both.</p>
<p>Two families depend directly on SDK instrumentation:</p>
<ul>
<li><strong>Absence detection.</strong> A <strong>Telemetry silence</strong> rule watches the runtime heartbeat the SDK's <code>runtimeMetrics</code> sampler emits even when the application is otherwise idle, and fires once it has been silent longer than a tolerance you set (2 minutes to 7 days). A <strong>Job silence</strong> rule does the same for one named job, e.g., a cron that didn't run. The same mechanism gives you both lightweight uptime monitoring without an external probe and cron monitoring. A scope that has never reported anything doesn't fire: "not yet integrated" isn't "down".</li>
<li><strong>Log-pattern alerts</strong> count log lines containing a substring within the window ("alert me when <code>payment declined</code> appears more than 10 times in 15 minutes"), and require <code>forwardLogs</code> to be on.</li>
</ul>
<p>A rule can notify through <strong>email</strong>, <strong>Slack</strong> (incoming webhook), a generic <strong>webhook</strong>, an <strong>in-app</strong> notification, or by <strong>creating an issue</strong> pre-filled with the rule's severity and scope. Rules can carry a recurring mute schedule for quiet hours, and every state transition (OK → Firing → Resolved) is recorded with per-channel delivery status.</p>
<figure><img alt="Create alert" loading="lazy" src="https://www.observe.nestjs.com/docs/alerts/create-alert.webp"/></figure>
<p><strong>Starter alerts.</strong> A paid plan doesn't start empty. When it begins, and whenever an application is added to a project it pays for, each application gets two rules that email the account's owner and show in-app:</p>
<ul>
<li><strong>Unusual error rate</strong> - an anomaly rule on the error rate over 15 minutes. It never fires on a baseline too thin to judge, and waits for 20 requests and 5 more server errors than the application usually has, so a single failed request isn't an alert.</li>
<li><strong>Went quiet</strong> - a telemetry silence rule with a 15-minute tolerance, added once the application has reported around the clock for a week, so a laptop that sleeps overnight doesn't page anyone.</li>
</ul>
<p>They are ordinary rules: edit their channels or thresholds, switch them off, or delete them. On Free, which has no alert rules, the same two are watched for you: an application that runs around the clock is checked for an unusual error rate and for going quiet, with at most one alert email per account every 30 days.</p>
<p><strong>New errors.</strong> A <em>new error groups</em> rule fires when an error Observe has never seen before appears. It counts unhandled failures only: a group whose first occurrence answered with a 5xx, or failed on an entry point with no HTTP status (an RPC handler, a gateway message). An error your code threw on purpose, such as a <code>NotFoundException</code> or a failed validation, still appears in the Errors view but doesn't count as a new bug. Every plan, Free included, also gets a built-in <strong>new-error email</strong> without creating a rule: one email per project listing the new errors, at most six a day. Each person can switch it off under <strong>Settings → New error emails</strong>.</p>
<h2 id="slos">SLOs</h2>
<p>SLOs turn "error rate above 5%" into "we promised 99.9% and we're spending the budget too fast". They're objectives over telemetry you already collect, so no new instrumentation is required. An SLO is built from three layered concepts:</p>
<ul>
<li><strong>SLI (service level indicator)</strong>: a ratio of good events to total events over a window, measuring availability (requests without an unhandled error), latency (requests under a threshold you set), or job success.</li>
<li><strong>Objective</strong>: the SLI plus a target percentage (90-99.999%) over a rolling compliance window of 7, 14, 28, or 30 days.</li>
<li><strong>Error budget</strong>: how much room you have to miss the target (<code>1 − target</code>), and <strong>burn rate</strong>, how fast that budget is being spent. A burn rate of 1.0 spends it exactly on schedule; 14.4 means a 28-day budget would be gone in about two days.</li>
</ul>
<p>An SLO can also be declared next to the handler it covers, with <a href="#/observability/sdk#declaring-objectives-in-code"><code>@Objective()</code></a>, so it is reviewed and versioned with the route. A burn-rate alert is a regular alert rule pointed at an SLO instead of a raw metric. Typical starting points are a fast-burn rule (1 hour window, 14.4×), a slow-burn rule (6 hours, 6×), and a trickle rule (3 days, 1×). A compliance window can't exceed how long your plan retains telemetry.</p>
<h2 id="issues">Issues</h2>
<p>Issues are lightweight, project-scoped tracking for the work that comes out of your telemetry, such as a recurring error worth fixing or a latency regression to investigate. Create them by hand from any execution page, promote an error group into one, or let a firing alert open one automatically. An issue links to the request, error, job, or trace it came from, so anyone opening it later has the telemetry in context, not only a description of it.</p>
<p>Every issue linked to telemetry opens with its <strong>incident record</strong>: what it was about (the error class, route, or job, and the alert rule that raised it), when it started and ended, the release it came in with, who it reached - users, and the customer companies behind their email domains - and the release that fixed it, on one timeline. <strong>Copy summary</strong> puts the whole record on your clipboard as plain text, for the postmortem, the status update, or the note to a customer.</p>
<figure><img alt="Incident record" loading="lazy" src="https://www.observe.nestjs.com/docs/issues/incident-record.webp"/></figure>
<p>An issue promoted from an error group also answers <strong>Did a release fix this?</strong> Pick a release, and the answer is judged on that release's own requests, on the routes the error failed on, against how often it failed there before: <strong>Fixed</strong>, <strong>Not fixed</strong>, <strong>Too early to tell</strong>, or <strong>Not enough data</strong>. It shows the error groups first seen in the release on the same routes too, because a fix that only moved where the error is thrown gives it a new fingerprint. The counts come from request rows, which are never sampled, so the answer is there as soon as the release has served enough of those routes. An agent asks the same question with <code>verify_fix</code>.</p>
<p>When you mark an issue resolved and it names something measurable (an operation, an alert rule's scope), the dashboard watches that operation's telemetry against its pre-incident baseline and tells you whether the fix held. It moves the issue to <strong>Verifying</strong>, then either closes it on its own or moves it back to <strong>Open</strong> with the reading that broke it. After 7 days with nothing conclusive - usually too little traffic to judge - it says so with <strong>Unverified</strong>, and you close the issue by hand. If you name the release the fix shipped in (your <code>serviceVersion</code>), verification waits until that release shows up in telemetry.</p>
<h2 id="a-worked-path-through-the-dashboard">A worked path through the dashboard</h2>
<p>The views are designed to be used in order. A typical investigation:</p>
<ol>
<li>An alert fires, or the <strong>Requests</strong> chart shows p95 climbing.</li>
<li>Sort the route list by duration or failure rate to find which operation moved.</li>
<li>Open the operation. Is it constant or spiky? Did it start at a deploy? Check <strong>Releases</strong>, and the release's verdict.</li>
<li>Open a single execution from the tail of the distribution, e.g., one the baseline card calls <em>slower than 95% of calls</em>.</li>
<li>Read the <strong>waterfall</strong>: which span holds the self time?</li>
<li>If it failed, read the <strong>error card</strong> - stack trace and the source lines around the throw.</li>
<li>Check the <strong>logs</strong> for that trace, hovering lines to line them up with the spans.</li>
<li><strong>Copy the agent prompt</strong> and hand the whole thing to a coding agent, or open an <strong>issue</strong> linked to the execution so whoever picks it up starts where you stopped.</li>
</ol>
<p>The same path is available to an agent over the <a href="#/observability/mcp-server">MCP server</a>, one tool per step, when you'd rather ask questions than click through views.</p>
`
})
