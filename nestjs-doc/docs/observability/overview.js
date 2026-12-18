registerDocument("/observability/overview", {
  ko: `<p><a href="https://www.observe.nestjs.com/">NestJS Observe</a>는 NestJS 애플리케이션의 공식 자동 인적 애플리케이션 성능 모니터링(APM) 및 관측성 플랫폼입니다. SDK를 설치하고 API 키를 추가하고 애플리케이션은 스트리밍 요청, 배경 작업, 오류, 로그 및 추적을 시작으로 대시보드에 - 수동 스팬 배선 없음, 수집가 실행되지 않음, 스키마 디자인 없음, 손으로 빌드 할 대시보드 없음.</p>
<blockquote>
<p><strong>Hint</strong> 이 장은 <code>@nestjs/observe</code> SDK와 NestJS 애플리케이션을 어떻게 측정하고 그 계측이 당신에게주는 방법을 다룹니다. 대시보드를 찾고 있다면, Observ.nestjs.com으로 이동하거나 라이브 데모를 열거나, 바쁜 서비스 데이터에 대한 전체 대시보드를 열고, 기호화가 없고 설치가 불가능합니다. <a href="https://www.observe.nestjs.com/">↗ observe.nestjs.com</a> <a href="https://www.observe-demo.nestjs.com/dashboard">↗ live demo</a></p>
</blockquote>
<h2 id="how-it-differs-from-a-generic-nodejs-apm">일반적인 Node.js APM과 어떻게 다른지</h2>
<p>Generic Node.js APM Agent는 HTTP 서버와 데이터베이스 드라이버에 연결하여 블랙 박스와 같이 모든 것을 남깁니다. NestJS Observe는 Nest의 요청 수명주기를 둘러 쌓아 왔습니다. 컨트롤러, 가드, 인터셉터, 파이프, 결산자, 큐 소비자 - 이렇게 telemetry는 어휘에 표현되어있어 코드가 <code>OrdersService.recalculate</code>, <code>POST /orders</code>가 아닌 구문에 표현됩니다. 그것은 또한 왜 그것은 NestJS 클래스와 방법 당 소요 시간을 표시 할 수 있습니다, 노선 당뿐만 아니라, 왜 무정화 애플리케이션에서 흔적 폭포 이미 전화 그래프처럼 읽을 수 있습니다.</p>
<p>SDK는 <code>NestFactory.create()</code>의 <code>instrument</code> 애플리케이션 옵션 (<code>@nestjs/core</code> v11.1.4 이후 사용 가능)을 통해 프레임워크에 부착하므로 모든 컨트롤러, 프로바이더, 해결자 및 Nest 와이어로 큐어 소비자를 볼 수 있습니다. 프로세스 전체 패치 및 코드의 나머지 앞에 가져 오기가 아무것도 없습니다.</p>
<p><a href="#/observability/opentelemetry#running-beside-opentelemetry">OpenTelemetry</a>에 대한 교체는 아닙니다. Observe는 시스템의 Nest 서비스를 커버하고, 그 자체 또는 OpenTelemetry 옆에있는 모든 백업 또는 부분이 있는지 여부를 이미 가지고, 다른 언어로 작성된 서비스 OpenTelemetry을 통해 추적을 공유합니다. OpenTelemetry를 참조하십시오.</p>
<h2 id="what-it-offers">어떤 제안</h2>
<p>SDK가 실행되면, 모든 계획 - 무료 계층을 포함 - 당신을 제공합니다:</p>
<ul>
<li>HTTP, GraphQL, gRPC 및 <code>@nestjs/microservices</code> 운송에 대한 모니터링 요청: 처리량, 지연 시간 (평균 및 p95), 작동 당 실패율, 그리고 모든 단일 실행에 대한 세부 페이지.</li>
<li>모든 스팬의 폭포와 분산 된 추적은 요청 랜, 자기 시간 순위를 통해 시간이 실제로 갔다, 그리고 서비스 전반에 걸쳐 상관 관계는 번 추적 id는 전파됩니다 (분리 추적 참조). <a href="#/observability/distributed-tracing">↗ 분산 추적</a></li>
<li>스택 추적을 통한 <strong>오류 모니터링</strong>, 실패 프레임의 주위에 소스 라인, 그리고 결함으로 발생의 서버 측 그룹화.</li>
<li><strong>Jobs</strong> - 큐 소비자와 cron 실행 (예를 들어, BullMQ) 요청과 같은 처리를 얻을, 플러스 대기 시간 및 재시 시도.</li>
<li><strong>서비스</strong> - 일류, 일류의 고장, 자신의 시간 대. 당신의 애플리케이션을 통해 총 시간.</li>
<li>Runtime 프로파일링 - CPU, 메모리, 이벤트 루프 지연 및 활용, 쓰레기 수집, 프로세스 내에서 샘플 및 인스턴스에 비해.</li>
<li>릴리즈 - 모든 요청 및 작업은 제공 된 버전을 기록, 각 <strong>릴리스</strong>는 verdict를 가져옵니다: 배포가 더 악한 것, 그리고 쿼리, 아웃 바운드 통화, 그리고 방법 (참고 및 그들의 베라딕스 참조) 이후 다르게 행동 여부. <a href="#/observability/dashboard#releases-and-their-verdicts">↗ Releases and their verdicts</a></li>
<li><strong>사용자 정의 미터</strong> - 카운터, 게이지 및 summaries는 자신의 코드에서보고.</li>
<li><strong>사용자</strong> - 사용자 활동 당, 실제로 수행 된 행동으로 그룹화, 애플리케이션이 사용자 식별자를보고 할 때.</li>
<li>문제 - 작업에 대한 프로젝트-경시 추적은 통신을 돕는 데, 사건 기록과 함께, 오류를 고정하고, 미리 파악된 기본에 대한 검증을 한 번 해결합니다.</li>
<li>내장 경고 - 오류 관찰이 나타나지 않은 경우 이메일, 그리고, 그 오류율이 비정상적인 또는 조용한 전환 때, 시계 주위에 실행하는 애플리케이션에 대한.</li>
<li>Copy Agent prompt - 한 번의 클릭은 실패한 요청, 느린 작업, 또는 자동 유지 프롬프트로 추적을 켤 수 있습니다.</li>
</ul>
<p>이 웹 사이트는 귀하가 웹 사이트를 탐색하는 동안 귀하의 경험을 향상시키기 위해 쿠키를 사용합니다. 이 쿠키들 중에서 필요에 따라 분류 된 쿠키는 웹 사이트의 기본적인 기능을 수행하는 데 필수적이므로 브라우저에 저장됩니다. 또한이 웹 사이트의 사용 방식을 분석하고 이해하는 데 도움이되는 제 3 자 쿠키를 사용합니다. 이러한 쿠키 중 일부를 선택 해제하면 검색 환경에 영향을 미칠 수 있습니다. 이러한 쿠키 중 일부 웹 사이트의 사용 횟수는 브라우저에 저장됩니다 (예 : 웹 사이트). 이러한 쿠키 중 일부는 웹 사이트의 기본적인 기능을 사용하여 웹 사이트의 사용 경로를 분석하고 분석합니다. 더 높은 계층은 <strong>SSO</strong>와 <strong>SLOs</strong>를 오류 예산과 화상 비율 경고를 추가합니다. <a href="#/observability/mcp-server">↗ MCP 서버</a></p>
<h2 id="how-it-is-organized">어떻게 구성되는지</h2>
<p>NestJS Observe는 3개의 층에서 당신의 telemetry를 편성합니다:</p>
<ul>
<li>팀은 사용자의 컬렉션입니다. 모든 프로젝트는 정확히 하나의 팀에 속하며 팀 멤버는 한 번에 한 개 이상의 프로젝트에 누군가 액세스를 부여하는 방법입니다. 구독은 팀당 관리됩니다.</li>
<li>프로젝트는 제품 또는 환경에 따라 일반적으로 하나씩 배하는 애플리케이션의 컬렉션입니다 (예 : <code>storefront-production</code>, <code>storefront-staging</code>). 프로젝트는 경고, 문제, SLOs 및 API 키가 범위가되는 것입니다.</li>
<li>애플리케이션은 단일 NestJS 서비스입니다 - REST API, worker, microservice - SDK와 장비되고 프로젝트로 보고합니다. 프로젝트는 일반적으로 하나의 애플리케이션 (웹 API 및 큐어 노동자 뒤에, 예를 들어), 그래서 당신은 여전히 하나까지 필터링하는 동안 하나의 시스템으로 볼 수 있습니다.</li>
</ul>
<figure><img alt="Projects overview" loading="lazy" src="https://www.observe.nestjs.com/docs/overview/projects.webp"/></figure>
<p>모든 프로젝트 구성원은 3개의 액세스 레벨 중 하나가 있습니다 - 읽기, 쓰기, 또는 관리자 - 원격 측정을 볼 수 있는지 여부를 제어하고, 알림 규칙, 애플리케이션 및 API 키 생성, 또는 회원 관리 및 제어를 만들 수 있는지 여부를 통제하십시오.</p>
<h2 id="subscribing">Subscribing</h2>
<p>Observ.nestjs.com에 가입하십시오. <strong>무료</strong> 플랜은 결제 세부 사항이 필요 없으며 이미 오류 모니터링, 분산 추적 및 자동 인적, 그래서 당신은 애플리케이션을 악기를 할 수 있으며 더 많은 것을 필요로 할지 결정하기 전에 실제 추적을 볼 수 있습니다. <a href="https://www.observe.nestjs.com/">↗ observe.nestjs.com</a></p>
<p>사용법은 <strong>Observability Events (OEs)</strong>에서 미터로 잽니다 - 요구, 배경 일, 과실, 기록 입장, 또는 추적은 당신의 신청 보고서를 경간합니다. 이벤트는 합병보다 훨씬 더 추가합니다. 자신의 방법의 세를 통해 ran 요청은 두 로그 라인을 썼고, 한 오류가 7 이벤트를 제기했습니다. 에이전트의 자신의 데이터베이스 query 및 아웃 바운드 HTTP 스팬은 이미 계산 된 방법에 대해 자세히 알고 있기 때문에 계산하지 않습니다. 플랜은 매달 포함 된 이벤트, 보존 창 및 기능의 허용을 설정하면 다음과 같습니다.</p>
<table>
<thead>
<tr>
<th>계획</th>
<th align="right">포함 된 이벤트 / 월.</th>
<th>Retention</th>
<th>로그 및 경고</th>
<th>SSO 및 SLOs</th>
</tr>
</thead>
<tbody><tr>
<td>무료</td>
<td align="right">300k</td>
<td>3 일</td>
<td>✗</td>
<td>✗</td>
</tr>
<tr>
<td>Pro</td>
<td align="right">25M</td>
<td>30 일</td>
<td>✓</td>
<td>✗</td>
</tr>
<tr>
<td>규모</td>
<td align="right">200M</td>
<td>90 일</td>
<td>✓</td>
<td>✓</td>
</tr>
<tr>
<td>Enterprise</td>
<td align="right">협상 된</td>
<td>협상 된</td>
<td>✓</td>
<td>✓</td>
</tr>
</tbody></table>
<p>무료 녹화 요청, 작업 및 오류를 과거의 허용, 대신 단계에 세부 사항을 제공합니다:</p>
<ul>
<li><strong>소요시간</strong> 애플리케이션은 1 UTC의 일 (달의 수당 10)에서 30,000 이벤트를 보내면 대부분의 추적 폭포는 00:00 UTC까지 일시 중지되므로 한 달에 한 번의 노이즈를 보낼 수 없습니다. 뒤를 열면 수당을 향해 계산하지 마십시오.</li>
<li>300k 이벤트를 통해 섭취된 섭취량은 감소했습니다. 차트는 라이브이지만 대부분의 추적은 그들의 스팬 없이 도착합니다.</li>
<li>600k 이벤트에서 다시 썼습니다. 수당 두 번에 수집가가가는 다음 기간까지 <code>429</code>과 새로운 telemetry를 대답합니다. 그것은 떨어지지 않습니다.</li>
</ul>
<p>하루가 떨어졌거나 제스처가 감소되었지만 서버 오류, 실패한 작업, 그리고 1 초 미만의 모든 느린 전체 추적을 유지합니다. Pro 및 Scale은 하드 스톱 대신 초과 할 수 있으므로 추가 백만 이벤트 당 청구되므로 바쁜 달은 잃어버린 원격 측정을 의미하지 않습니다.</p>
<p>7 일 이상 데이터를 유지 계획에서, 빠른 성공 (초 1 초 미만, 5xx, 실패한 작업 없음)이 7 일 후에 떨어졌다 실행의 경향 나무; 느리고 실패한 것은 전체 보존 창에 대한 폭포를 유지합니다. 실행 자체, 과 모든 %ile, 오류율, 과 SLO, 전체 창에 보관됩니다. 연간 청구는 월간 가격에 대해 할인됩니다. 현재 가격, 좌석 수 및 과량 비율을 위해, 가격을 보십시오 페이지. <a href="https://www.observe.nestjs.com/">↗ pricing page</a></p>
<p>업그레이드하려면 Billing → 프로젝트를 소유하는 팀에 대한 구독을 관리하십시오. 동일한 지역에서는 사용 페이지는 허용, 프로젝트로 끊어지는, 허용에 대한 Observability 이벤트를 추적하고, 할당량 알림을 설정할 수 있습니다 (최대 5 임계값, 예를 들어 50 %, 80 %, 100 %) 사용은 교차하는 경우 이메일을 얻을 수 있습니다.</p>
<blockquote>
<p><strong>Hint</strong> Ingestion volume은 per-project 지출 제어를 통해 redeploy 없이 제어 가능: 추적하곤, 분당 비율 모자, 그리고 <code>/health*</code> 같은 알려진 트래픽에 대한 드롭 필터. 샘플링은 항상 서버 오류와 느린 추적을 유지합니다. 비율 모자는 런웨이 볼륨을위한 천장입니다 : 배치는 전체를 잃고 오류가 포함되어 있습니다. SDK 측에서 생성된 것으로 부터 통신을 중지할 수 있습니다. - Ignoring noisy operation을 참조하세요. <a href="#/observability/sdk#ignoring-noisy-operations">↗ Ignoring noisy operations</a></p>
</blockquote>
<p>Pro 및 Scale에서 Billing → Spend 컨트롤은 과잉이 비용을 지불 할 수 있는지 캡을 캡. 스파이크 보호 (Pro에 기본적으로, 그리고 가늠자에 첫 달 동안) 사용 수술 후와 이달의 과량, 오늘의 속도로, $ 50 이상에 올 것입니다. 월급료는 월급료가 한 번에 한 번에 한하여 설정한 금액에 도달합니다. $ 0의 예산은 포함 된 이벤트를 통해 아무것도 수집합니다. 과잉은 일시적으로 일시적으로, 서버 오류, 실패한 작업, 및 실행 시간과 사용자 정의 메트릭스는 흐름을 유지, 비비 청구; 포함 된 이벤트가 떨어졌다, 빌링되지 않는, 1st 때까지, 또는 당신이 이력서까지, 예산을 변경하거나 업그레이드. SDK 0.3.13 이상 스위치만 전송하는 것은 일시 중지가 지속되는 동안 유지.</p>
<h2 id="first-project">첫 번째 프로젝트</h2>
<p>첫 번째 프로젝트의 가장 빠른 방법은 터미널에서 시작합니다. 프로젝트 디렉터리에서 <code>npx @nestjs/observe link</code>을 실행하고, 그것을 코드를 입력하면 Observ.nestjs.com/link에서 인쇄, 계정을 가지고 있지 않은 경우 먼저 서명. Approving은 프로젝트와 애플리케이션을 만들지 않고 아직 가지고 있지 않은 경우 API 키가 문제, 이는 명령은 프로젝트의 <code>.env</code>로 작성합니다. 아직 <a href="#/observability/sdk">SDK</a>를 사용하지 않는 경우, 명령은 설치하고 <a href="#/observability/sdk#linking-from-the-terminal">터미널에서 연결하기</a>를 참고합니다. Observe가 <code>nest new</code>에 의해 생성 된 프로젝트는 설치 후이 단계를 올바르게 제공합니다. <a href="https://www.observe.nestjs.com/link">↗ observe.nestjs.com/link</a></p>
<p>대신 대시보드에서 시작하면 새로운 계정이 실제 페이지를 통해 걸어가는 짧은 설정 가이드를 제공합니다. Create Project를 강조하면 애플리케이션과 API 키 추가 및 첫 번째 이벤트를 기다리는 배너에 새로운 프로젝트를 수행해야 합니다. 손으로 동일한 단계:</p>
<ol>
<li>프로젝트를 만들고 이름을 부여합니다.</li>
<li>애플리케이션을 추가합니다. 애플리케이션은 이름보다 아무것도 필요로하지 않습니다. 즉, 해당 경로는 프로세스를 처리하고, SDK가 전송하는 telemetry에서 발견되는 지표를 측정합니다.</li>
<li>프로젝트의 API 키 페이지에서 API 키 생성. 각 열쇠에는 이름 (국적 발달을 위해 하나, CI를 위해 1, 생산을 위해 1) 및 선택적인 expiration 날짜가 있습니다. 키 쌍 (<code>appKey</code> 및 <code>appSecret</code>)은 한 번에 표시됩니다, 생성에서, 그래서 당신의 비밀 저장소에 즉시 복사. 키는 프로젝트에 따라 다릅니다. 모든 애플리케이션은 해당 프로젝트에서 동일한 키를 사용합니다.</li>
<li><a href="#/observability/sdk">SDK</a> 챕터를 따르는 애플리케이션을 악기. Telemetry는 애플리케이션 수신 트래픽의 순간 내에서 나타낸다.</li>
</ol>
<blockquote>
<p>코딩 에이전트로 설정하면 새로운 키의 비밀을 보여주는 대화 상자에서 복사 설정 프롬프트 버튼을 사용합니다. 설치 명령을 결합, 세 개의 코드 편집, 그리고 자격 증명 하나에 한 번의 프롬프트. <a href="#/observability/mcp-server#setting-up-a-service">MCP 서버</a>와 연결된 에이전트는 애플리케이션과 키 자체를 만들 수 있습니다.</p>
</blockquote>
<figure><img alt="API keys" loading="lazy" src="https://www.observe.nestjs.com/docs/applications/api-keys.webp"/></figure>
<blockquote>
<p>경고 치료 <code>appKey</code> 및 <code>appSecret</code> 다른 자격과 같은: 환경 변수 또는 비밀 관리자에서 그들을 읽으십시오, 소스 제어에 절대로. 동시에 동일한 페이지에서 키를 구할 수 있습니다. 애플리케이션은 더 이상 telemetry를 보낼 수 없습니다.</p>
</blockquote>
<h2 id="performance-overhead">성능 오버 헤드</h2>
<p>SDK는 요청에 매우 작은 추가: 일반적인 엔드포인트의 미디어 지연에 밀리 초의 10에 대한, 그리고 추적 통화 당 CPU의 몇 마이크로 초. 스팬은 요청에 봉사하는 실에 기록됩니다. 모든 <code>flushInterval</code> 스레드는 일괄 처리 및 작업 실 압축을 직렬화하고 그것을 보냅니다. 10월 2026일에서 SDK 없이 동일한 Nest 12 애플리케이션에 대해 측정, Express, Node 24 및 Apple M1 Pro:</p>
<table>
<thead>
<tr>
<th>Endpoint와</th>
<th>1 개의 추적 통화</th>
<th>9 개의 추적 통화</th>
<th>102개의 추적 통화</th>
</tr>
</thead>
<tbody><tr>
<td>150개의 요청/s에 추가된 Median latency</td>
<td>+0.10 ms</td>
<td>+0.09 ms</td>
<td>+0.45 ms</td>
</tr>
<tr>
<td>요청 당 CPU 추가, 완전히 바쁜 프로세스 설명.</td>
<td>+9 μs</td>
<td>+29 μs</td>
<td>+115 μs</td>
</tr>
<tr>
<td>150개의 요청/s에 CPU 추가</td>
<td>핵심의 +3.5 %</td>
<td>핵심의 +4%</td>
<td>코어의 + 10 %</td>
</tr>
</tbody></table>
<p>9개의 통화는 감시, 상호ceptor, 관, 관제사, 서비스 및 2개의 저장소입니다; 102는 반복에 있는 다른 프로바이더에게 부르는 서비스입니다. 엄지의 규칙으로, CPU 비용은 추적 통화 당 1-2.5 μs와 10 ms가 약 1 % 느리게 도착하는 요청을 가벼운 부하에서 요청 당 약 8 μs입니다. 메모리는 부팅과 32-64 MB에 약 11 MB로 성장하며, 유휴 프로세스는 SDK의 1 코어의 0.3-0.6%를 소비하며, 노동자 스레드에 거의 모든 것을 사용합니다.</p>
<p>스케일의 경우, 처리량 다른 Node.js 에이전트는 구속 엔드포인트에 타사 벤치 마크를 잃게 됩니다. Sentry, Datadog 130 μs 및 New Relic (<a href="https://benchmark.nodesource.com/">NodeSource</a>) 200 μs 및 OpenTelemetry (<a href="https://blog.platformatic.dev/the-hidden-cost-of-context">Platformatic</a>)에 대한 31-77 μs. 동일한 방식으로 작동되는 SDK는 1위 엔드포인트와 20μs에 7μs를 9위 통화에 추가합니다. 기계, 그리고 각 대리인 기록, 다른 것, 그래서 순위 보다는 오히려 방향으로 이것을 읽으십시오.</p>
<blockquote>
<p>벤치 마크와 전체 결과는 SDK 저장소에 있습니다. 클론에서 <code>npm run bench</code>을 실행하여 약 8 분에 자신의 하드웨어에 재현합니다. <a href="https://github.com/nestjs/observe/blob/master/bench/README.md">↗ SDK repository</a></p>
</blockquote>
<h2 id="where-to-go-next">다음으로 갈 곳</h2>
<ul>
<li><a href="#/observability/sdk">SDK</a> - 설치, 3 줄 빠른 시작, 모든 구성 옵션.</li>
<li><a href="#/observability/manual-instrumentation">수동 계측</a> - 사용자 정의 스팬, 핸들 오류, 요청-경로 속성 및 사용자 정의 미터.</li>
<li><a href="#/observability/distributed-tracing">분산 추적</a> - HTTP, gRPC, 마이크로서비스 운송, GraphQL에서 추적 ID를 전파합니다.</li>
<li><a href="#/observability/error-monitoring">오류 모니터링</a> - 캡처 된, 소스 컨텍스트, 그룹 오류가 결함으로, 오류에서 확인 된 수정으로 얻는.</li>
<li><a href="#/observability/dashboard">Dashboard</a> - 각보기가 한 번의 원격 측정이 흐르는 것을 보여주는 것, 그리고 어떻게 경고, SLOs, 그리고 그것에 문제점.</li>
<li>생산 규칙 - 요청 또는 작업이 수행 될 수 있는지 작성, 모든 유지 추적에 체크. <a href="#/observability/production-rules">↗ 프로덕션 규칙</a></li>
<li><a href="#/observability/mcp-server">MCP 서버</a> - Claude Code, Cursor, VS Code 또는 자체 에이전트에서 원격 측정을 쿼리합니다.</li>
</ul>
`,
  en: `<p><a href="https://www.observe.nestjs.com/" title="NestJS Observe">NestJS Observe</a> is the official, auto-instrumented application performance monitoring (APM) and observability platform for NestJS applications. Install the SDK, add an API key, and your application starts streaming requests, background jobs, errors, logs, and traces to your dashboard - no manual span wiring, no collector to run, no schema to design, no dashboards to build by hand.</p>
<blockquote>
<p><strong>Hint</strong> This chapter covers how to instrument a NestJS application with the <code>@nestjs/observe</code> SDK and what that instrumentation gives you. If you're looking for the dashboard itself, go to <a href="https://www.observe.nestjs.com/" title="NestJS Observe">observe.nestjs.com</a>, or open the <a href="https://www.observe-demo.nestjs.com/dashboard" title="NestJS Observe live demo">live demo</a> - the full dashboard over a busy service's data, with no signup and nothing to install.</p>
</blockquote>
<h2 id="how-it-differs-from-a-generic-nodejs-apm">How it differs from a generic Node.js APM</h2>
<p>Generic Node.js APM agents attach to the HTTP server and the database driver and leave everything in between as a black box. NestJS Observe is built around Nest's own request lifecycle - controllers, guards, interceptors, pipes, resolvers, queue consumers - so telemetry is expressed in the vocabulary you wrote the code in: <code>OrdersService.recalculate</code>, not <code>POST /orders</code>. That is also why it can show time spent per NestJS <strong>class and method</strong>, not only per route, and why a trace waterfall from an unmodified application already reads like a call graph.</p>
<p>The SDK attaches to the framework through the <code>instrument</code> application option of <code>NestFactory.create()</code> (available since <code>@nestjs/core</code> v11.1.4), so it sees every controller, provider, resolver, and queue consumer as Nest wires them - no process-wide patching, and nothing to import before the rest of your code.</p>
<p>It isn't a replacement for OpenTelemetry: Observe covers the Nest services in your system, whether that's all of your backend or part of it, on its own or beside the OpenTelemetry you already have, and services written in other languages share its traces through OpenTelemetry. See <a href="#/observability/opentelemetry#running-beside-opentelemetry">OpenTelemetry</a>.</p>
<h2 id="what-it-offers">What it offers</h2>
<p>Once the SDK is running, every plan - including the free tier - gives you:</p>
<ul>
<li><strong>Request monitoring</strong> for HTTP, GraphQL, gRPC, and <code>@nestjs/microservices</code> transports: throughput, latency (average and p95), failure rate per operation, and a detail page for every single execution.</li>
<li><strong>Distributed tracing</strong> with a waterfall of every span a request ran, self-time ranking to find where the time actually went, and correlation across services once a trace id is propagated (see <a href="#/observability/distributed-tracing">Distributed tracing</a>).</li>
<li><strong>Error monitoring</strong> with the stack trace, the source lines around the failing frame, and server-side grouping of occurrences into defects.</li>
<li><strong>Jobs</strong> - queue consumers and cron runs (for example, BullMQ) get the same treatment as requests, plus queue wait time and retry attempts.</li>
<li><strong>Services</strong> - a per-class, per-method breakdown of own time vs. total time across your application.</li>
<li><strong>Runtime profiling</strong> - CPU, memory, event loop delay and utilization, and garbage collection, sampled from inside the process and compared per instance.</li>
<li><strong>Releases</strong> - every request and job records the version that served it, and each release gets a verdict: whether the deploy made things worse, and which queries, outbound calls, and methods behave differently since (see <a href="#/observability/dashboard#releases-and-their-verdicts">Releases and their verdicts</a>).</li>
<li><strong>Custom metrics</strong> - counters, gauges, and summaries reported from your own code.</li>
<li><strong>Users</strong> - per-user activity, grouped into the actions they actually performed, when your application reports a user identifier.</li>
<li><strong>Issues</strong> - project-scoped tracking for the work your telemetry turns up, with an incident record, a check of whether a release fixed the error, and verification against the pre-incident baseline once you resolve one.</li>
<li><strong>Built-in alerts</strong> - an email when an error Observe has never seen appears, and, for an application that runs around the clock, when its error rate turns unusual or it goes quiet.</li>
<li><strong>Copy agent prompt</strong> - one click turns a failed request, slow job, or failing trace into a self-contained prompt for a coding agent.</li>
</ul>
<p>Paid plans add <strong>logs streaming</strong> (correlated to traces, with redaction on by default), <strong>alert rules</strong> (thresholds, anomaly detection, absence detection, Slack/webhook/email channels, and a starter set for every application), <strong><a href="#/observability/production-rules">production rules</a></strong> checked against every kept trace, public <strong><a href="#/observability/dashboard#status-pages">status pages</a></strong>, team management with an audit log, and an <strong>MCP server</strong> so an MCP-compatible agent can query your telemetry, judge its own deploys, and set up a new service (see <a href="#/observability/mcp-server">MCP server</a>). The higher tiers add <strong>SSO</strong> and <strong>SLOs</strong> with error budgets and burn-rate alerts.</p>
<h2 id="how-it-is-organized">How it is organized</h2>
<p>NestJS Observe organizes your telemetry in three layers:</p>
<ul>
<li>A <strong>team</strong> is a collection of users. Every project belongs to exactly one team, and team membership is how you grant someone access to more than one project at a time. Subscriptions are managed per team.</li>
<li>A <strong>project</strong> is a collection of applications that ship together, typically one per product or environment (e.g. <code>storefront-production</code>, <code>storefront-staging</code>). Projects are what alerts, issues, SLOs, and API keys are scoped to.</li>
<li>An <strong>application</strong> is a single NestJS service - a REST API, a worker, a microservice - instrumented with the SDK and reporting into a project. A project usually has more than one application (a web API and the queue workers behind it, for example), so you can see them as one system while still filtering down to either.</li>
</ul>
<figure><img alt="Projects overview" loading="lazy" src="https://www.observe.nestjs.com/docs/overview/projects.webp"/></figure>
<p>Every project member has one of three access levels - <strong>Read</strong>, <strong>Write</strong>, or <strong>Admin</strong> - controlling whether they can view telemetry, create alert rules, applications, and API keys, or manage members and spend controls.</p>
<h2 id="subscribing">Subscribing</h2>
<p>Sign up at <a href="https://www.observe.nestjs.com/" title="NestJS Observe">observe.nestjs.com</a>. The <strong>Free</strong> plan needs no payment details and already includes error monitoring, distributed tracing, and auto-instrumentation, so you can instrument an application and see real traces before deciding whether you need more.</p>
<p>Usage is metered in <strong>Observability Events (OEs)</strong> - one per request, background job run, error, log entry, or trace span your applications report. Events add up rather than merge: a request that ran through three of your own methods, wrote two log lines, and raised one error is seven events. The agent's own database-query and outbound-HTTP spans don't count, because they are detail about a method span that is already counted. Your plan sets a monthly allowance of included events, a retention window, and which features are unlocked:</p>
<table>
<thead>
<tr>
<th>Plan</th>
<th align="right">Included events / month</th>
<th>Retention</th>
<th>Logs &amp; alerts</th>
<th>SSO &amp; SLOs</th>
</tr>
</thead>
<tbody><tr>
<td>Free</td>
<td align="right">300k</td>
<td>3 days</td>
<td>✗</td>
<td>✗</td>
</tr>
<tr>
<td>Pro</td>
<td align="right">25M</td>
<td>30 days</td>
<td>✓</td>
<td>✗</td>
</tr>
<tr>
<td>Scale</td>
<td align="right">200M</td>
<td>90 days</td>
<td>✓</td>
<td>✓</td>
</tr>
<tr>
<td>Enterprise</td>
<td align="right">Negotiated</td>
<td>Negotiated</td>
<td>✓</td>
<td>✓</td>
</tr>
</tbody></table>
<p>Free keeps recording requests, jobs, and errors past its allowance, and gives up detail in stages instead:</p>
<ul>
<li><strong>A paced day.</strong> Once your applications send 30,000 events in one UTC day (a tenth of the month's allowance), most trace waterfalls pause until 00:00 UTC, so one noisy day can't spend the month. The spans held back don't count toward the allowance.</li>
<li><strong>Reduced ingest, past 300k events.</strong> Charts stay live, but most traces arrive without their spans.</li>
<li><strong>Refused, at 600k events.</strong> At twice the allowance, the collector answers new telemetry with a <code>429</code> until the next period. It's dropped, not queued.</li>
</ul>
<p>While a day is paced or ingest is reduced, server errors, failed jobs, and anything slower than 1 second keep their full traces. Pro and Scale allow overage instead of a hard stop, billed per additional million events, so a busy month doesn't mean lost telemetry.</p>
<p>On plans that keep data longer than 7 days, the span tree of an execution that was both fast and successful (under 1 second, no 5xx, no failed job) is dropped after 7 days; slow and failed ones keep their waterfall for the full retention window. The executions themselves, and every percentile, error rate, and SLO, are kept for the whole window. Annual billing is discounted against the monthly price. For current prices, seat counts, and overage rates, see the <a href="https://www.observe.nestjs.com/" title="NestJS Observe">pricing page</a>.</p>
<p>To upgrade, open <strong>Billing → Manage subscription</strong> for the team that owns your projects. From the same area, the <strong>Usage</strong> page tracks your Observability Events against the allowance, broken down by project, and lets you set <strong>quota notifications</strong> (up to five thresholds, e.g. 50%, 80%, 100%) to get an email when usage crosses one.</p>
<blockquote>
<p><strong>Hint</strong> Ingestion volume is controllable without a redeploy through per-project <strong>spend controls</strong>: trace-coherent span sampling, a per-minute rate cap, and drop filters for known-noisy traffic like <code>/health*</code>. Sampling always keeps server errors and slow traces. The rate cap is a ceiling for runaway volume: a batch refused over it is lost whole, errors included. You can also stop telemetry from being generated at all on the SDK side - see <a href="#/observability/sdk#ignoring-noisy-operations">Ignoring noisy operations</a>.</p>
</blockquote>
<p>On Pro and Scale, <strong>Billing → Spend controls</strong> also caps what overage can cost. <strong>Spike protection</strong> (on by default on Pro, and for the first month on Scale) pauses overage when usage surges and this month's overage, at today's pace, would come to $50 or more. A <strong>monthly overage budget</strong> pauses it once the month's overage reaches the amount you set; a budget of $0 collects nothing past the included events. While overage is paused, server errors, failed jobs, and runtime and custom metrics keep flowing, unbilled; everything else past the included events is dropped, not billed, until the 1st, or until you resume, change the budget, or upgrade. SDK 0.3.13 and later switch to sending only what a pause keeps while it lasts.</p>
<h2 id="first-project">First project</h2>
<p>The quickest way to a first project starts in your terminal. Run <code>npx @nestjs/observe link</code> in your project's directory and approve the code it prints at <a href="https://www.observe.nestjs.com/link" title="Link a project to NestJS Observe">observe.nestjs.com/link</a>, signing up first if you don't have an account. Approving creates the project and the application if you don't have them yet and issues an API key, which the command writes into the project's <code>.env</code>. If the application doesn't use the <a href="#/observability/sdk">SDK</a> yet, the command also installs it and wires it in - see <a href="#/observability/sdk#linking-from-the-terminal">Linking from the terminal</a>. A project generated by <code>nest new</code> with Observe offers this step right after installation.</p>
<p>Starting from the dashboard instead, a new account is offered a short <strong>setup guide</strong> that walks through the real pages - it highlights <em>Create Project</em>, then takes you into the new project to add an application and an API key, and finishes on the banner that waits for your first event. The same steps by hand:</p>
<ol>
<li><strong>Create a project</strong> and give it a name.</li>
<li><strong>Add an application</strong> to it. An application needs nothing beyond a name - the routes it serves, the jobs it processes, and the metrics it reports are all discovered from the telemetry the SDK sends.</li>
<li><strong>Generate an API key</strong> from the project's <strong>API Keys</strong> page. Each key has a name (one for local development, one for CI, one for production) and an optional expiration date. The key pair (<code>appKey</code> and <code>appSecret</code>) is shown once, at creation, so copy it into your secrets store right away. Keys are scoped to a project: every application whose telemetry should land in that project uses the same key.</li>
<li><strong>Instrument your application</strong> by following the <a href="#/observability/sdk">SDK</a> chapter. Telemetry starts appearing within moments of your application receiving traffic.</li>
</ol>
<blockquote>
<p><strong>Hint</strong> If you're setting up with a coding agent, use the <strong>Copy setup prompt</strong> button in the dialog that shows a new key's secret. It combines the install command, the three code edits, and the credentials into one prompt. An agent connected to the <a href="#/observability/mcp-server#setting-up-a-service">MCP server</a> can create the application and the key itself.</p>
</blockquote>
<figure><img alt="API keys" loading="lazy" src="https://www.observe.nestjs.com/docs/applications/api-keys.webp"/></figure>
<blockquote>
<p><strong>Warning</strong> Treat <code>appKey</code> and <code>appSecret</code> like any other credential: read them from environment variables or a secrets manager, never commit them to source control. You can revoke a key from the same page at any time; applications still using it can no longer send telemetry.</p>
</blockquote>
<h2 id="performance-overhead">Performance overhead</h2>
<p>The SDK adds very little to a request: about a tenth of a millisecond to the median latency of a typical endpoint, and a few microseconds of CPU per traced call. Spans are recorded on the thread that serves the request; every <code>flushInterval</code> that thread serializes the batch, and a worker thread compresses and sends it. Measured in October 2026 against the same Nest 12 application without the SDK, on Express, Node 24 and an Apple M1 Pro:</p>
<table>
<thead>
<tr>
<th>Endpoint with</th>
<th>1 traced call</th>
<th>9 traced calls</th>
<th>102 traced calls</th>
</tr>
</thead>
<tbody><tr>
<td>Median latency added at 150 requests/s</td>
<td>+0.10 ms</td>
<td>+0.09 ms</td>
<td>+0.45 ms</td>
</tr>
<tr>
<td>CPU added per request, process fully busy</td>
<td>+9 µs</td>
<td>+29 µs</td>
<td>+115 µs</td>
</tr>
<tr>
<td>CPU added at 150 requests/s</td>
<td>+3.5% of a core</td>
<td>+4% of a core</td>
<td>+10% of a core</td>
</tr>
</tbody></table>
<p>The nine calls are a guard, an interceptor, a pipe, a controller, a service and two repositories; the 102 are a service calling another provider in a loop. As a rule of thumb, the CPU cost is about 8 µs per request plus 1-2.5 µs per traced call, and at light load a request that takes 10 ms gets about 1% slower. Memory grows by about 11 MB at boot and 32-64 MB under load, and an idle process spends 0.3-0.6% of one core on the SDK, almost all of it on the worker thread.</p>
<p>For scale, the throughput other Node.js agents lose in third-party benchmarks on near-empty endpoints works out to 45 µs per request for Sentry, 130 µs for Datadog and 200 µs for New Relic (<a href="https://benchmark.nodesource.com/" title="NodeSource Node.js benchmarks">NodeSource</a>), and 31-77 µs for OpenTelemetry (<a href="https://blog.platformatic.dev/the-hidden-cost-of-context" title="The hidden cost of context">Platformatic</a>). Worked out the same way, the SDK adds 7 µs on the one-call endpoint and 20 µs on the nine-call one. Machines, and what each agent records, differ, so read this as a direction rather than a ranking.</p>
<blockquote>
<p><strong>Hint</strong> The benchmark and its full results are in the <a href="https://github.com/nestjs/observe/blob/master/bench/README.md" title="NestJS Observe SDK benchmark">SDK repository</a>. Run <code>npm run bench</code> in a clone to reproduce them on your own hardware in about 8 minutes.</p>
</blockquote>
<h2 id="where-to-go-next">Where to go next</h2>
<ul>
<li><a href="#/observability/sdk">SDK</a> - installation, the three-line quick start, and every configuration option.</li>
<li><a href="#/observability/manual-instrumentation">Manual instrumentation</a> - custom spans, handled errors, request-scoped attributes, and custom metrics.</li>
<li><a href="#/observability/distributed-tracing">Distributed tracing</a> - propagating a trace id across HTTP, gRPC, microservice transports, and GraphQL.</li>
<li><a href="#/observability/error-monitoring">Error monitoring</a> - what gets captured, source context, grouping errors into defects, and getting from an error to a verified fix.</li>
<li><a href="#/observability/dashboard">Dashboard</a> - what each view shows once telemetry is flowing, and how alerts, SLOs, and issues build on it.</li>
<li><a href="#/observability/production-rules">Production rules</a> - writing down what a request or job may do, checked on every kept trace.</li>
<li><a href="#/observability/mcp-server">MCP server</a> - querying your telemetry from Claude Code, Cursor, VS Code, or your own agent.</li>
</ul>
`
})
