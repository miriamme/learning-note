registerDocument("/deployment", {
  ko: `<p>NestJS 애플리케이션을 생산할 준비가 되면, 가능한 한 효율적으로 실행할 수 있는 핵심 단계가 있습니다. 이 가이드는 NestJS 애플리케이션을 성공적으로 배포하기위한 필수 팁과 모범 사례를 다룹니다.</p>
<p>인프라를 관리하지 않는 경우, <a href="https://mau.nestjs.com/">Mau</a>, 우리의 공식 배포 플랫폼은 단일 명령으로 AWS에서 생산할 수 있습니다. Mau와 함께 쉬운 배포로 직진하거나 호스팅 선택에 적용하는 언더리스 개념에 대해 읽으십시오. <a href="#/deployment#easy-deployment-with-mau">↗ Easy deployment with Mau</a></p>
<h2 id="prerequisites">사전 준비</h2>
<p>NestJS 애플리케이션을 배포하기 전에 다음을 수행하십시오.</p>
<ul>
<li>배포를 준비하는 작업 NestJS 애플리케이션입니다.</li>
<li>애플리케이션을 호스트할 수 있는 배포 플랫폼 또는 서버에 액세스합니다.</li>
<li>모든 필요한 환경 변수는 애플리케이션에 설정.</li>
<li>필요한 모든 서비스, 데이터베이스와 같은, 설정 및 이동 준비가.</li>
<li>Node.js 20.19 이상 (22.12 이상 22.x 라인에) 설치하여 배포 플랫폼에 설치하여 <a href="#/first-steps#prerequisites">Prerequisites</a>에 설명합니다. 활성 LTS에서 여전히 Node.js 버전을 미리 작성하십시오.</li>
</ul>
<blockquote>
<p>힌트와 <a href="https://mau.nestjs.com/">Mau</a>, 위 목록의 대부분은 당신을 위해 처리됩니다: 그것은 서버, 데이터베이스 및 브로커의 애플리케이션 필요, 그리고 환경 변수, 그래서 단지 prerequisite 왼쪽 애플리케이션 자체.</p>
</blockquote>
<h2 id="building-your-application">애플리케이션을 구축</h2>
<p>NestJS 애플리케이션을 구축하려면, TypeScript 코드를 JavaScript로 컴파일하십시오. 이 프로세스는 컴파일된 파일이 포함된 <code>dist</code> 디렉터리를 생성합니다. 다음 명령을 실행하여 애플리케이션을 빌드:</p>
<pre data-lang="bash"><code>$ npm run build</code></pre>
<p>이 명령은 일반적으로 두건의 밑에 <code>nest build</code>을 실행합니다. TypeScript 컴파일러의 주위에 래퍼가 일부 추가 기능(예: 복사 자산과 같은)을 사용합니다. 사용자 정의 빌드 스크립트가 있다면 직접 실행할 수 있습니다. Nest CLI monorepos의 경우, 인수 (<code>npm run build my-app</code>)로 구축 할 프로젝트의 이름을 전달합니다.</p>
<p>성공적인 컴파일 후, 컴파일된 파일이 포함된 프로젝트 루트의 <code>dist</code> 디렉터리를 참조해야 하며, <code>main.js</code>를 입력한 항목으로 볼 수 있습니다. 프로젝트의 루트 디렉터리에 <code>.ts</code> 파일이 있는 경우 (그리고 <code>tsconfig.json</code>는 컴파일하도록 구성), <code>dist</code> 디렉터리에 컴파일되어 있는 디렉터리 구조가 변경되는 <code>dist/main.js</code> 대신 <code>dist/src/main.js</code>를 얻습니다. 서버 구성을 할 때 그 마음을 지키십시오.</p>
<h2 id="production-environment">프로덕션 환경</h2>
<p>당신의 프로덕션 환경은 당신의 신청이 외부 사용자에게 접근할 수 있는 곳에 입니다. <a href="https://aws.amazon.com/">AWS</a>(EC2, ECS 등), <a href="https://azure.microsoft.com/">Azure</a>, <a href="https://cloud.google.com/">Google Cloud</a>, 또는 <a href="https://www.hetzner.com/">Hetzner</a>와 같은 관리되는 전용 서버와 같은 클라우드 기반 플랫폼이 될 수 있습니다.</p>
<p>배포 프로세스를 단순화하고 수동 설정 방지하기 위해, 당신은 <a href="https://mau.nestjs.com/">Mau</a>를 사용할 수 있습니다, AWS에 NestJS 애플리케이션을 배포하기위한 공식 플랫폼. AWS의 이점을 직접 구성할 필요가 없는 밑에 나열된 이점을 제공합니다. <a href="#/deployment#easy-deployment-with-mau">Mau와 쉽게 배포</a>할 수 있습니다.</p>
<p><a href="https://mau.nestjs.com/">Mau</a>와 같은 클라우드 기반 플랫폼 또는 서비스를 사용하는 프로 중 일부는 다음과 같습니다.</p>
<ul>
<li>Scalability: 사용자 기반으로 애플리케이션을 확장합니다.</li>
<li>보안: 내장 보안 기능 및 규정 준수 인증에서 혜택.</li>
<li>모니터링: 실시간 응용의 성능과 건강을 모니터링합니다.</li>
<li>신뢰성: 당신의 신청을 항상 높은 가동 시간 보장으로 유효합니다 확신하십시오.</li>
</ul>
<p>다른 한편으로는 클라우드 기반 플랫폼은 일반적으로 자체 호스팅보다 비싸고, 아래 인프라를 통해 더 적은 통제가 있을 수 있습니다. 간단한 VPS는 더 많은 비용 효율적인 솔루션을 찾고 있다면 좋은 선택이 될 수 있으며, 서버 자체를 관리하는 기술 전문 지식을 가지고 있습니다. 서버 유지 보수, 보안 및 백업과 같은 작업을 처리 할 필요가 있다는 것을 염두에 두십시오.</p>
<h2 id="node_envproduction">NODE_ENV=production</h2>
<p>Node.js와 NestJS의 개발과 <code>production</code> 사이의 기술적으로 차이는 없지만 <code>production</code> 환경에서 애플리케이션을 실행할 때 <code>NODE_ENV</code> 환경 변수를 <code>production</code>로 설정하는 것이 좋습니다. 이 변수에 따라 다른 생태계의 라이브러리가 다른 환경 (예를 들어, 출력을 비활성화하거나 비활성화).</p>
<p>애플리케이션을 시작할 때 <code>NODE_ENV</code> 환경 변수를 설정할 수 있습니다.</p>
<pre data-lang="bash"><code>$ NODE_ENV=production node dist/main.js</code></pre>
<p>또는 클라우드 프로바이더의 대시보드에 설정.</p>
<h2 id="running-your-application">애플리케이션을 실행</h2>
<p>생산에 NestJS 애플리케이션을 실행하려면 다음 명령을 사용하십시오.</p>
<pre data-lang="bash"><code>$ node dist/main.js # Adjust this based on your entry point location</code></pre>
<p>이 명령은 <code>app.listen()</code> (<code>3000</code>)로 전달된 포트에 들어있는 애플리케이션을 시작합니다. <code>PORT</code> 환경 변수가 설정되지 않는 경우 새로 생성 된 프로젝트. 배포 플랫폼이 포트에 트래픽을 전달하는지 확인합니다.</p>
<p>또는 <code>nest start</code> 명령을 사용할 수 있습니다. <code>node dist/main.js</code> 주위에 래퍼, 하나의 키 차이: 그것은 애플리케이션을 시작 하기 전에 <code>nest build</code> 실행, 그래서 당신은 수동 <code>npm run build</code>를 실행할 필요가 없습니다.</p>
<h2 id="health-checks">상태 검사</h2>
<p>상태 검사는 생산에 NestJS 애플리케이션의 건강과 상태를 모니터링하는 데 필수적입니다. 상태 검사 엔드포인트로 앱이 예상되고 중요한 것은 문제로 응답할 수 있다는 것을 정기적으로 확인할 수 있습니다.</p>
<p>NestJS에서, 당신은 데이터베이스 연결, 외부 서비스 및 사용자 정의 지표에 대한 체크를 지원하는 <strong>@nestjs/terminus</strong> 패키지와 상태 검사를 구현할 수 있습니다.</p>
<p>상태 검사 (Terminus) 챕터를 참조하여 NestJS 애플리케이션에서 상태 검사를 수행하는 방법을 배우십시오. <a href="#/reliability/terminus">↗ health checks (Terminus)</a></p>
<h2 id="logging">로깅</h2>
<p>로깅은 모든 생산 관련 애플리케이션에 필수적입니다. 오류, 모니터 동작 및 문제 해결 문제를 추적하는 데 도움이됩니다. NestJS에서 내장 로그거로 로그인을 관리하거나 외부 라이브러리를 선택하면 더욱 고급 기능을 필요로 합니다. <a href="#/application/logger">↗ built-in logger</a></p>
<p>로그인에 대한 모범 사례:</p>
<ul>
<li>Log errors, 예외는 아닙니다: 벌레잡기 및 문제 해결 속도를 위해 상세한 오류 메시지에 초점을 맞추십시오.</li>
<li>민감한 데이터를 피하십시오: 암호 또는 토큰과 같은 민감한 정보를 결코 로그하지 마십시오.</li>
<li>상관 관계 ID를 사용하십시오: 분산된 시스템에서는, 당신의 로그에서 서비스 전반에 걸쳐 요청을 추적하는 고유 식별자(correlation ID와 같은)를 포함합니다.</li>
<li>로그 레벨을 사용합니다: severity (예를들면 <code>info</code>, <code>warn</code>, <code>error</code>), 디버그 또는 동서 로그를 사용하여 소음을 줄이기 위해.</li>
</ul>
<blockquote>
<p><a href="https://aws.amazon.com/">AWS</a>(<a href="https://mau.nestjs.com/">Mau</a> 또는 직접)를 사용한다면 JSON 로깅을 고려하여 로그를 파싱하고 분석하기 쉬운 방법을 고려하십시오.</p>
</blockquote>
<p>분산 애플리케이션에 대한 Elasticsearch, Loggly, 또는 Datadog과 같은 중앙화된 로깅 서비스가 매우 유용합니다. 이 도구는 로그 집계, 검색 및 시각화를 제공하며 애플리케이션의 성능과 행동을 쉽게 모니터링하고 분석 할 수 있습니다.</p>
<h2 id="observability">관측 가능성 개요</h2>
<p>상태 검사 및 로그는 애플리케이션이 올 것인지 알려줍니다. 그들은 마지막 배포 후 느린 경로가 있는지 말해 주지 않습니다. 클래스가 시간을 점화하거나, 그 라인은 threw. 그 경우, <a href="https://www.observe.nestjs.com/">NestJS Observe</a>와 애플리케이션을 계측하여 공식 관찰 플랫폼 : <code>@nestjs/observe</code> SDK를 설치하고 API 키 및 요청, 작업, 오류, 로그 및 추적을 실행할 수 있는 수동 스팬 배선이나 수집가가가가없는 대시보드로 스트리밍합니다.</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule, {
  instrument: ObserveInstrument,
});</code></pre>
<p>전체 설정에 대한 <a href="#/observability/overview">Observability</a> 챕터를 참조, 버전 배포 <code>serviceVersion</code> 그래서 각 릴리스는 그들에 대해 비교.</p>
<h2 id="scaling-up-or-out">확장 또는 밖으로</h2>
<p>NestJS 애플리케이션을 확장하여 트래픽을 크게 처리하고 최적의 성능을 보장합니다. 스케일링을위한 두 가지 주요 전략이 있습니다 : 수직 스케일링 및 수평 스케일링. 모두 이해하는 것은 당신이 당신의 애플리케이션을 설계하여 효율적으로 부하를 관리 할 수 있습니다.</p>
<p>수직 스케일링은 종종 "scaling up"으로 언급되며 단일 서버의 리소스를 증가하여 성능을 향상시킵니다. 이것은 당신의 기존하는 기계에 CPU, 렘, 또는 저장 더 많은 것을 의미할 수 있었습니다. 고려해야 할 중요한 점:</p>
<ul>
<li>Simplicity: 수직 스케일링은 일반적으로 여러 인스턴스를 관리하기 보다는 기존 서버를 업그레이드해야 하기 때문에 구현하는 것이 더 간단합니다.</li>
<li>제한: 당신이 단일 기계를 가늠자할 수 있는 얼마나 많은에 육체적인 한계가 있습니다. 일단 당신이 최대 수용량을 도달하면, 당신은 다른 선택권을 고려할 필요가 있을지도 모릅니다.</li>
<li>비용 효과: 온건한 교통을 가진 신청을 위해, 수직 스케일링은 추가 인프라를 위한 필요를 감소시키기 때문에 비용 효과적일 수 있습니다.</li>
</ul>
<p>예: NestJS 앱이 가상 머신에서 호스팅되고 피크 시간 동안 천천히 실행되는 것을 알면, VM을 더 큰 인스턴스로 업그레이드 할 수 있습니다. 일반적으로 프로바이더 대시보드에서 더 큰 인스턴스 유형을 선택하여.</p>
<p>수평 스케일링, 또는 "scaling out", 더 많은 서버 또는 인스턴스를 추가하여 부하를 배포합니다. 이 전략은 클라우드 환경에서 널리 사용되고 높은 트래픽을 예상하는 응용 분야에 필수적입니다. 혜택 및 고려사항:</p>
<ul>
<li>증가된 용량: 애플리케이션의 더 많은 인스턴스를 추가하면 성능 향상 없이 동시 사용자의 수가 더 커질 수 있습니다.</li>
<li>중복: 하나의 서버의 실패는 전체 애플리케이션을 가져가지 않습니다. 트래픽은 나머지 서버 중 중복 될 수 있기 때문입니다.</li>
<li>로드 밸런싱: 여러 인스턴스를 효과적으로 관리하기 위해, 로드밸런서(Nginx 또는 AWS Elastic Load Balancing)을 사용하여 서버에서 수신 트래픽을 균등하게 배포합니다.</li>
</ul>
<p>예: NestJS 애플리케이션을 위해 높은 트래픽을 경험하면 클라우드 환경에서 여러 인스턴스를 배포하고 요청을 경로를 위해 로드밸런서를 사용하여 단일 인스턴스가 병목이 없다는 것을 보장 할 수 있습니다.</p>
<p><a href="https://www.docker.com/">Docker</a> 및 container Orchestration 플랫폼과 같은 컨테이너화 기술로 <a href="https://kubernetes.io/">Kubernetes</a>는 이 프로세스를 곧게 만듭니다. <a href="https://aws.amazon.com/elasticloadbalancing/">AWS Elastic Load Balancing</a> 또는 <a href="https://azure.microsoft.com/en-us/services/load-balancer/">Azure Load Balancer</a>와 같은 클라우드 별 로드밸런서를 사용하여 애플리케이션 인스턴스를 통해 트래픽을 배포할 수 있습니다.</p>
<blockquote>
<p><strong>Hint</strong> <a href="https://mau.nestjs.com/">Mau</a>는 AWS에서 수평 스케일링에 대한 내장 지원 제공하므로 NestJS 애플리케이션의 여러 인스턴스를 배포하고 몇 번의 클릭만으로 관리 할 수 있습니다.</p>
</blockquote>
<h2 id="some-other-tips">다른 팁들</h2>
<p>NestJS 애플리케이션을 배포 할 때 이러한 추가 팁을 유지하십시오.</p>
<ul>
<li><strong>보안</strong>: SQL Injection 및 XSS와 같은 일반적인 위협으로부터 애플리케이션을 보호합니다. 자세한 내용은 "Security" 카테고리에서 "Security" 섹션을 참조하십시오. <a href="#/security/helmet">↗ Helmet</a> <a href="#/security/cors">↗ CORS</a></li>
<li>모니터링: <a href="https://prometheus.io/">Prometheus</a> 또는 <a href="https://newrelic.com/">New Relic</a>와 같은 모니터링 도구를 사용하여 애플리케이션의 성능과 건강을 추적합니다. 클라우드 제공업체와 Mau는 <a href="https://aws.amazon.com/cloudwatch/">AWS CloudWatch</a>와 같은 내장 모니터링 서비스를 제공 할 수 있습니다.</li>
<li>환경 변수를 하드코딩하지 마십시오: API 키, 비밀번호, 또는 코드를 사용하여 민감한 정보를 해독하지 마십시오. 환경변수 또는 비밀 관리자를 사용하여 이러한 값을 안전하게 저장하고 액세스하십시오.</li>
<li>백업: 일정하게 백업 데이터를 백업하여 사건의 경우 데이터 손실을 방지합니다.</li>
<li>Automate 배포: CI/CD 파이프라인을 사용하여 배포 프로세스를 자동화하고 환경 전반에 걸쳐 일관성을 보장합니다.</li>
<li>제한 속도: 학대를 방지하고 DDoS 공격으로부터의 애플리케이션을 보호하는 데 제한 속도. 세부 사항에 대한 제한 장을 참조하거나 <a href="https://aws.amazon.com/waf/">AWS WAF</a>와 같은 서비스를 사용하십시오. <a href="#/security/rate-limiting">↗ rate limiting</a></li>
</ul>
<h2 id="dockerizing-your-application">애플리케이션을 도우미화하는 것</h2>
<p><a href="https://www.docker.com/">Docker</a>는 컨테이너를 호출하는 표준화된 단위로 분산된 장치로 구성된 표준화된 장치로 구성된 개발자 패키지 애플리케이션을 설계하도록 하는 플랫폼입니다. 컨테이너는 경량, 휴대용, 절연, 로컬 개발부터 생산까지 다양한 환경에서 애플리케이션을 배포하는 데 이상적입니다.</p>
<p>NestJS 애플리케이션을 도킹의 이점:</p>
<ul>
<li>일관성: Docker는 당신의 신청이 어떤 기계든지에 동일한 방법을 실행한다는 것을 보증합니다, “내 기계에 작동” 문제 삭제.</li>
<li>고립: 각 콘테이너는 그것의 자신의 고립한 환경에, 의존성 사이 충돌 방지합니다 실행합니다.</li>
<li>확장성: 다른 기계 또는 클라우드 인스턴스를 통해 여러 컨테이너를 실행하여 애플리케이션을 확장할 수 있습니다.</li>
<li>Portability: 컨테이너는 변경 없이 환경 사이 이동, 그래서 당신은 다른 플랫폼에 당신의 신청을 배치할 수 있습니다.</li>
</ul>
<p>Docker를 설치하려면 Docker 웹 사이트에 지침을 따르십시오. Docker가 설치되면 NestJS 프로젝트에서 <code>Dockerfile</code>을 만듭니다. Docker가 컨테이너 이미지를 구축하는 데 사용되는 지침을 포함하는 텍스트 파일입니다. <a href="https://www.docker.com/get-started">↗ Docker website</a></p>
<p>NestJS 애플리케이션에 대한 샘플 <code>Dockerfile</code>입니다.</p>
<pre data-lang="bash"><code># Use the official Node.js image as the base image
FROM node:24

# Set the working directory inside the container
WORKDIR /usr/src/app

# Copy package.json and package-lock.json to the working directory
COPY package*.json ./

# Install the application dependencies
RUN npm install

# Copy the rest of the application files
COPY . .

# Build the NestJS application
RUN npm run build

# Expose the application port
EXPOSE 3000

# Command to run the application
CMD ["node", "dist/main"]</code></pre>
<blockquote>
<p><strong>Hint</strong>는 Node.js 버전으로 <code>node:24</code>을 대체합니다. 프로젝트 사용 (NestJS v12는 Node.js 20.19 이상을 필요로 합니다. 또는 22.12 이상 22.x 라인). 공식 Docker Hub 저장소에서 Node.js Docker 이미지를 찾을 수 있습니다. <a href="https://hub.docker.com/_/node">↗ official Docker Hub repository</a></p>
</blockquote>
<p>이 기본 <code>Dockerfile</code>은 Node.js 환경을 설정하고 애플리케이션 의존성을 설치하고 NestJS 애플리케이션을 구축하고 실행합니다. 프로젝트 요구사항(예: 프로젝트 요구사항에 따라 다른 기본 이미지를 사용하거나 빌드 프로세스를 최적화하거나 생산 의존성을 설치하십시오).</p>
<p>다음, 프로젝트 루트의 <code>.dockerignore</code> 파일을 생성하여 파일 및 디렉터리 Docker가 이미지를 구축 할 때 무시해야 합니다.</p>
<pre data-lang="bash"><code>node_modules
dist
*.log
*.md
.git</code></pre>
<p>이 파일은 컨테이너 이미지에서 불필요한 파일을 유지하고 경량 유지. <code>Dockerfile</code>을 배치하면 Docker 이미지를 만들 수 있습니다. 터미널을 열고 프로젝트 디렉터리로 이동하고 다음 명령을 실행하십시오.</p>
<pre data-lang="bash"><code>docker build -t my-nestjs-app .</code></pre>
<p>이 명령에서:</p>
<ul>
<li><code>-t my-nestjs-app</code>: <code>my-nestjs-app</code>라는 이름으로 이미지를 태그합니다.</li>
<li><code>.</code>: 빌드 컨텍스트로 현재 디렉터리를 나타냅니다<code>.</code></li>
</ul>
<p>이미지를 구축 한 후 컨테이너로 실행하십시오.</p>
<pre data-lang="bash"><code>docker run -p 3000:3000 my-nestjs-app</code></pre>
<p>이 명령에서:</p>
<ul>
<li><code>-p 3000:3000</code>: 당신의 주인 기계에 항구 3000는 콘테이너에서 3000를 향합니다.</li>
<li><code>my-nestjs-app</code>: 실행할 이미지 지정.</li>
</ul>
<p>NestJS 애플리케이션은 Docker 컨테이너 내부에서 실행되어야 합니다.</p>
<p>클라우드 프로바이더로 Docker 이미지를 배포하거나 다른 사람들과 공유하려면 Container Regisy (Giller Hub, <a href="https://aws.amazon.com/ecr/">Amazon ECR</a> 또는 <a href="https://cloud.google.com/artifact-registry">Google Artifact Registry</a>와 같은)에 푸시하십시오. <a href="https://hub.docker.com/">↗ Docker Hub</a></p>
<p>레지스트리를 선택한 후 이미지를 밀어:</p>
<pre data-lang="bash"><code>docker login # Log in to your Docker registry
docker tag my-nestjs-app your-dockerhub-username/my-nestjs-app # Tag your image
docker push your-dockerhub-username/my-nestjs-app # Push your image</code></pre>
<p>Docker Hub 사용자 이름 또는 적절한 레지스트리 URL로 <code>your-dockerhub-username</code>을 교체하십시오. 이미지를 밀어 낸 후, 모든 기계에 끌어서 컨테이너로 실행할 수 있습니다.</p>
<p>AWS, Azure 및 Google Cloud와 같은 클라우드 제공은 컨테이너를 스케일로 배포 및 관리하는 것을 단순화하는 관리된 컨테이너 서비스를 제공합니다. 이 서비스는 자동차 확장, 로드 밸런싱, 그리고 생산에 있는 NestJS 애플리케이션을 모니터링과 같은 기능을 제공합니다.</p>
<h2 id="easy-deployment-with-mau">Mau와 쉽게 배포</h2>
<p><a href="https://mau.nestjs.com/">Mau</a>는 <a href="https://aws.amazon.com/">AWS</a>에서 NestJS 애플리케이션을 배포하는 공식 플랫폼입니다. 그것은 설명 된 모든 이전 섹션을 처리 (서버를 제공, 데이터베이스를 배선 및 브로커, 환경 변수를 관리, 스케일링, 모니터링, 및 CI/CD), 그래서 당신은 스스로 조립하지 않아도.</p>
<h3 id="deploying">Deploying</h3>
<p>NestJS v12의 것과 같이, Nest CLI는 <code>deploy</code> 명령을 발송합니다. 프로젝트 루트에서 실행하십시오:</p>
<pre data-lang="bash"><code>$ nest deploy</code></pre>
<p>Mau가 아직 설치되지 않은 경우, 명령은 <code>@nestjs/mau</code>을 dev 의존성으로 추가하고 계속됩니다. <code>mau deploy</code>로 전달되는 모든 옵션. 세부 사항에 대한 Nest 배치를 참조하십시오. <a href="#/cli/usages#nest-deploy">↗ nest deploy</a></p>
<p>Mau CLI를 전 세계적으로 설치하고 직접 호출 할 수 있습니다. 대화 형 프롬프트가 사용할 수없는 CI 환경에 적합한 선택입니다.</p>
<pre data-lang="bash"><code>$ npm install -g @nestjs/mau
$ mau deploy</code></pre>
<p>배포 완료되면 애플리케이션은 AWS에서 라이브, 일반적으로 첫 번째 실행의 분 안에.</p>
<h3 id="why-mau">왜 Mau</h3>
<p>Mau를 통해 인프라를 유지하고 유지하는 것은 몇 번의 클릭만으로 이루어집니다. 두건 중, Mau는 AWS의 복잡성을 파악하면서 강력한 신뢰할 수 있는 플랫폼을 제공하는 <strong>Amazon Web Services</strong>를 사용합니다. AWS의 장점을 학습하고 관리하지 않고, Mau를 만드는 것은 스타트업, 중소기업, 대형 기업 및 인프라를 구성하는 것보다 배운 개발자에게 적합합니다.</p>
<figure><img alt="Deployment" loading="lazy" src="https://www.mau.nestjs.com/docs/applications/dashboard.png"/></figure>
<p><a href="https://mau.nestjs.com/">Mau</a>로, 당신은 할 수 있습니다:</p>
<ul>
<li>NestJS 애플리케이션을 몇 번 클릭(API, microservices 등)로 배포합니다.</li>
<li>Provision 데이터베이스와 같은:<ul>
<li>PostgreSQL</li>
<li>MySQL</li>
<li>MongoDB (DocumentDB)</li>
<li>Redis</li>
<li>더 보기</li>
</ul>
</li>
<li>브로커 서비스를 설정:<ul>
<li>RabbitMQ</li>
<li>Kafka</li>
<li>NATS</li>
</ul>
</li>
<li>계획된 작업 (CRON 작업) 및 배경 근로자를 배포합니다.</li>
<li>lambda 함수와 serverless 애플리케이션을 배포합니다.</li>
<li>자동화된 배포를 위한 CI/CD 파이프라인을 설정합니다.</li>
<li>그리고 훨씬 더.</li>
</ul>
<h3 id="how-mau-maps-to-this-guide">이 가이드에 Mau 맵</h3>
<p>이전의 각 항목은 Mau에 대한 관리가 있습니다.</p>
<table>
<tr>
<td><a href="#/deployment#node_envproduction">환경 변수</a></td>
<td>서버에서 관리 대신 Mau 대시보드에 <code>NODE_ENV</code> 및 비밀을 설정합니다.</td>
</tr>
<tr>
<td><a href="#/deployment#logging">로깅</a></td>
<td>로그인은 대시보드에서 수집하고 볼 수 있습니다. JSON 로깅은 특히 유용합니다. Logger 챕터를 참조하십시오. <a href="#/application/logger">↗ Logger chapter</a></td>
</tr>
<tr>
<td><a href="#/deployment#scaling-up-or-out">Scaling</a></td>
<td>수평 스케일링에 대한 내장 지원: 애플리케이션의 여러 인스턴스를 실행하고 대시보드에서 관리.</td>
</tr>
<tr>
<td><a href="#/deployment#health-checks">상태 검사</a></td>
<td>Point Mau는 <a href="#/reliability/terminus">Terminus</a>와 unhealthy 인스턴스를 노출하여 처리됩니다.</td>
</tr>
<tr>
<td><a href="#/deployment#some-other-tips">모니터링 및 백업</a></td>
<td>미터는 AWS CloudWatch에서 와서 관리 된 데이터베이스는 자동으로 백업됩니다.</td>
</tr>
</table>
<p>오늘 가입하고 Mau로 배포하여 AWS에서 NestJS 애플리케이션을 최대로 활용하고 몇 분 안에 실행하십시오. <a href="https://mau.nestjs.com/">↗ deploy with Mau</a></p>
`,
  en: `<p>When you're ready to deploy your NestJS application to production, there are key steps you can take to ensure it runs as efficiently as possible. This guide covers essential tips and best practices for deploying your NestJS application successfully.</p>
<p>If you'd rather not manage infrastructure yourself, <a href="https://mau.nestjs.com/" title="Deploy Nest">Mau</a>, our official deployment platform, gets you to production on AWS with a single command. Jump straight to <a href="#/deployment#easy-deployment-with-mau">Easy deployment with Mau</a>, or read on for the underlying concepts that apply to any hosting choice.</p>
<h2 id="prerequisites">Prerequisites</h2>
<p>Before deploying your NestJS application, ensure you have:</p>
<ul>
<li>A working NestJS application that is ready for deployment.</li>
<li>Access to a deployment platform or server where you can host your application.</li>
<li>All necessary environment variables set up for your application.</li>
<li>Any required services, like a database, set up and ready to go.</li>
<li>Node.js 20.19 or later (22.12 or later on the 22.x line) installed on your deployment platform, as described in <a href="#/first-steps#prerequisites">Prerequisites</a>. Prefer a Node.js version that is still in active LTS.</li>
</ul>
<blockquote>
<p><strong>Hint</strong> With <a href="https://mau.nestjs.com/" title="Deploy Nest">Mau</a>, most of the list above is handled for you: it provisions the server, the databases and brokers your app needs, and the environment variables, so the only prerequisite left is the application itself.</p>
</blockquote>
<h2 id="building-your-application">Building your application</h2>
<p>To build your NestJS application, compile your TypeScript code into JavaScript. This process generates a <code>dist</code> directory containing the compiled files. Build your application by running the following command:</p>
<pre data-lang="bash"><code>$ npm run build</code></pre>
<p>This command typically runs <code>nest build</code> under the hood, which is a wrapper around the TypeScript compiler with some additional features (such as copying assets). If you have a custom build script, you can run it directly. For Nest CLI monorepos, pass the name of the project to build as an argument (<code>npm run build my-app</code>).</p>
<p>After a successful compilation, you should see a <code>dist</code> directory in your project root containing the compiled files, with <code>main.js</code> as the entry point. If you have any <code>.ts</code> files in the root directory of your project (and your <code>tsconfig.json</code> is configured to compile them), they are compiled into the <code>dist</code> directory as well, which changes the directory structure: instead of <code>dist/main.js</code>, you get <code>dist/src/main.js</code>. Keep that in mind when configuring your server.</p>
<h2 id="production-environment">Production environment</h2>
<p>Your production environment is where your application is accessible to external users. This could be a cloud-based platform like <a href="https://aws.amazon.com/">AWS</a> (with EC2, ECS, etc.), <a href="https://azure.microsoft.com/">Azure</a>, or <a href="https://cloud.google.com/">Google Cloud</a>, or a dedicated server you manage, such as <a href="https://www.hetzner.com/">Hetzner</a>.</p>
<p>To simplify the deployment process and avoid manual setup, you can use <a href="https://mau.nestjs.com/" title="Deploy Nest">Mau</a>, our official platform for deploying NestJS applications on AWS. It gives you the benefits of AWS listed below without requiring you to configure any of it yourself. See <a href="#/deployment#easy-deployment-with-mau">Easy deployment with Mau</a> for details.</p>
<p>Some of the pros of using a <strong>cloud-based platform</strong> or service like <a href="https://mau.nestjs.com/" title="Deploy Nest">Mau</a> include:</p>
<ul>
<li>Scalability: Scale your application as your user base grows.</li>
<li>Security: Benefit from built-in security features and compliance certifications.</li>
<li>Monitoring: Monitor your application's performance and health in real time.</li>
<li>Reliability: Ensure your application is always available with high uptime guarantees.</li>
</ul>
<p>On the other hand, cloud-based platforms are typically more expensive than self-hosting, and you may have less control over the underlying infrastructure. A simple VPS can be a good choice if you're looking for a more cost-effective solution and have the technical expertise to manage the server yourself. Keep in mind that you'll need to handle tasks like server maintenance, security, and backups manually.</p>
<h2 id="node_envproduction">NODE_ENV=production</h2>
<p>While there's technically no difference between development and production in Node.js and NestJS, it's good practice to set the <code>NODE_ENV</code> environment variable to <code>production</code> when running your application in a production environment, because some libraries in the ecosystem behave differently based on this variable (e.g., enabling or disabling debugging output).</p>
<p>You can set the <code>NODE_ENV</code> environment variable when starting your application:</p>
<pre data-lang="bash"><code>$ NODE_ENV=production node dist/main.js</code></pre>
<p>Alternatively, set it in your cloud provider's or Mau's dashboard.</p>
<h2 id="running-your-application">Running your application</h2>
<p>To run your NestJS application in production, use the following command:</p>
<pre data-lang="bash"><code>$ node dist/main.js # Adjust this based on your entry point location</code></pre>
<p>This command starts your application, which listens on the port passed to <code>app.listen()</code> (<code>3000</code> in newly generated projects, unless the <code>PORT</code> environment variable is set). Make sure your deployment platform routes traffic to that port.</p>
<p>Alternatively, you can use the <code>nest start</code> command. It is a wrapper around <code>node dist/main.js</code>, with one key difference: it runs <code>nest build</code> before starting the application, so you don't need to run <code>npm run build</code> manually.</p>
<h2 id="health-checks">Health checks</h2>
<p>Health checks are essential for monitoring the health and status of your NestJS application in production. With a health check endpoint, you can regularly verify that your app is running as expected and respond to issues before they become critical.</p>
<p>In NestJS, you can implement health checks with the <strong>@nestjs/terminus</strong> package, which supports checks for database connections, external services, and custom indicators.</p>
<p>See the <a href="#/reliability/terminus">health checks (Terminus)</a> chapter to learn how to implement health checks in your NestJS application.</p>
<h2 id="logging">Logging</h2>
<p>Logging is essential for any production-ready application. It helps you track errors, monitor behavior, and troubleshoot issues. In NestJS, you can manage logging with the <a href="#/application/logger">built-in logger</a>, or opt for external libraries if you need more advanced features.</p>
<p>Best practices for logging:</p>
<ul>
<li>Log errors, not exceptions: Focus on logging detailed error messages to speed up debugging and issue resolution.</li>
<li>Avoid sensitive data: Never log sensitive information such as passwords or tokens.</li>
<li>Use correlation IDs: In distributed systems, include unique identifiers (like correlation IDs) in your logs to trace requests across services.</li>
<li>Use log levels: Categorize logs by severity (e.g., <code>info</code>, <code>warn</code>, <code>error</code>), and disable debug or verbose logs in production to reduce noise.</li>
</ul>
<blockquote>
<p><strong>Hint</strong> If you're using <a href="https://aws.amazon.com/">AWS</a> (with <a href="https://mau.nestjs.com/" title="Deploy Nest">Mau</a> or directly), consider JSON logging to make it easier to parse and analyze your logs.</p>
</blockquote>
<p>For distributed applications, a centralized logging service such as Elasticsearch, Loggly, or Datadog is very useful. These tools offer log aggregation, search, and visualization, making it easier to monitor and analyze your application's performance and behavior.</p>
<h2 id="observability">Observability</h2>
<p>Health checks and logs tell you whether the application is up; they don't tell you which route got slower after the last deploy, which class is burning the time, or which line threw. For that, instrument the application with <a href="https://www.observe.nestjs.com/" title="NestJS Observe">NestJS Observe</a>, our official observability platform: install the <code>@nestjs/observe</code> SDK, pass an API key, and requests, jobs, errors, logs, and traces start streaming to a dashboard with no manual span wiring or collector to run.</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule, {
  instrument: ObserveInstrument,
});</code></pre>
<p>See the <a href="#/observability/overview">Observability</a> chapter for the full setup, including versioning deployments with <code>serviceVersion</code> so each release is compared against the one before it.</p>
<h2 id="scaling-up-or-out">Scaling up or out</h2>
<p>Scaling your NestJS application effectively is crucial for handling increased traffic and ensuring optimal performance. There are two primary strategies for scaling: <strong>vertical scaling</strong> and <strong>horizontal scaling</strong>. Understanding both helps you design your application to manage load efficiently.</p>
<p><strong>Vertical scaling</strong>, often referred to as "scaling up", involves increasing the resources of a single server to improve its performance. This could mean adding more CPU, RAM, or storage to your existing machine. Key points to consider:</p>
<ul>
<li>Simplicity: Vertical scaling is generally simpler to implement since you only need to upgrade your existing server rather than manage multiple instances.</li>
<li>Limitations: There are physical limits to how much you can scale a single machine. Once you reach the maximum capacity, you may need to consider other options.</li>
<li>Cost-effectiveness: For applications with moderate traffic, vertical scaling can be cost-effective, as it reduces the need for additional infrastructure.</li>
</ul>
<p>Example: If your NestJS app is hosted on a virtual machine and you notice that it's running slowly during peak hours, you can upgrade the VM to a larger instance with more resources, typically by selecting a larger instance type in your provider's dashboard.</p>
<p><strong>Horizontal scaling</strong>, or "scaling out", involves adding more servers or instances to distribute the load. This strategy is widely used in cloud environments and is essential for applications expecting high traffic. Benefits and considerations:</p>
<ul>
<li>Increased capacity: By adding more instances of your application, you can handle a larger number of concurrent users without degrading performance.</li>
<li>Redundancy: The failure of one server doesn't bring down your entire application, because traffic can be redistributed among the remaining servers.</li>
<li>Load balancing: To manage multiple instances effectively, use load balancers (like Nginx or AWS Elastic Load Balancing) to distribute incoming traffic evenly across your servers.</li>
</ul>
<p>Example: For a NestJS application experiencing high traffic, you can deploy multiple instances of your app in a cloud environment and use a load balancer to route requests, ensuring that no single instance becomes a bottleneck.</p>
<p>Containerization technologies like <a href="https://www.docker.com/">Docker</a> and container orchestration platforms such as <a href="https://kubernetes.io/">Kubernetes</a> make this process straightforward. You can also use cloud-specific load balancers like <a href="https://aws.amazon.com/elasticloadbalancing/">AWS Elastic Load Balancing</a> or <a href="https://azure.microsoft.com/en-us/services/load-balancer/">Azure Load Balancer</a> to distribute traffic across your application instances.</p>
<blockquote>
<p><strong>Hint</strong> <a href="https://mau.nestjs.com/" title="Deploy Nest">Mau</a> offers built-in support for horizontal scaling on AWS, so you can deploy multiple instances of your NestJS application and manage them with just a few clicks.</p>
</blockquote>
<h2 id="some-other-tips">Some other tips</h2>
<p>Keep these additional tips in mind when deploying your NestJS application:</p>
<ul>
<li><strong>Security</strong>: Protect your application from common threats such as SQL injection and XSS. See the chapters in the "Security" category, such as <a href="#/security/helmet">Helmet</a> and <a href="#/security/cors">CORS</a>, for details.</li>
<li><strong>Monitoring</strong>: Use monitoring tools like <a href="https://prometheus.io/">Prometheus</a> or <a href="https://newrelic.com/">New Relic</a> to track your application's performance and health. Cloud providers and Mau may offer built-in monitoring services (such as <a href="https://aws.amazon.com/cloudwatch/">AWS CloudWatch</a>).</li>
<li><strong>Do not hardcode environment variables</strong>: Avoid hardcoding sensitive information like API keys, passwords, or tokens in your code. Use environment variables or a secrets manager to store and access these values securely.</li>
<li><strong>Backups</strong>: Regularly back up your data to prevent data loss in case of an incident.</li>
<li><strong>Automate deployments</strong>: Use CI/CD pipelines to automate your deployment process and ensure consistency across environments.</li>
<li><strong>Rate limiting</strong>: Implement rate limiting to prevent abuse and protect your application from DDoS attacks. See the <a href="#/security/rate-limiting">rate limiting</a> chapter for details, or use a service like <a href="https://aws.amazon.com/waf/">AWS WAF</a> for advanced protection.</li>
</ul>
<h2 id="dockerizing-your-application">Dockerizing your application</h2>
<p><a href="https://www.docker.com/">Docker</a> is a platform that uses containerization to let developers package applications along with their dependencies into a standardized unit called a container. Containers are lightweight, portable, and isolated, which makes them ideal for deploying applications in various environments, from local development to production.</p>
<p>Benefits of Dockerizing your NestJS application:</p>
<ul>
<li>Consistency: Docker ensures that your application runs the same way on any machine, eliminating the "it works on my machine" problem.</li>
<li>Isolation: Each container runs in its own isolated environment, preventing conflicts between dependencies.</li>
<li>Scalability: You can scale your application by running multiple containers across different machines or cloud instances.</li>
<li>Portability: Containers move between environments without changes, so you can deploy your application on different platforms.</li>
</ul>
<p>To install Docker, follow the instructions on the <a href="https://www.docker.com/get-started">Docker website</a>. Once Docker is installed, create a <code>Dockerfile</code> in your NestJS project. It is a text file that contains the instructions Docker uses to build your container image.</p>
<p>Here's a sample <code>Dockerfile</code> for a NestJS application:</p>
<pre data-lang="bash"><code># Use the official Node.js image as the base image
FROM node:24

# Set the working directory inside the container
WORKDIR /usr/src/app

# Copy package.json and package-lock.json to the working directory
COPY package*.json ./

# Install the application dependencies
RUN npm install

# Copy the rest of the application files
COPY . .

# Build the NestJS application
RUN npm run build

# Expose the application port
EXPOSE 3000

# Command to run the application
CMD ["node", "dist/main"]</code></pre>
<blockquote>
<p><strong>Hint</strong> Replace <code>node:24</code> with the Node.js version your project uses (NestJS v12 requires Node.js 20.19 or later, or 22.12 or later on the 22.x line). You can find the available Node.js Docker images in the <a href="https://hub.docker.com/_/node">official Docker Hub repository</a>.</p>
</blockquote>
<p>This basic <code>Dockerfile</code> sets up a Node.js environment, installs the application dependencies, builds the NestJS application, and runs it. You can customize it based on your project requirements (e.g., use a different base image, optimize the build process, or install only production dependencies).</p>
<p>Next, create a <code>.dockerignore</code> file in your project root to specify which files and directories Docker should ignore when building the image:</p>
<pre data-lang="bash"><code>node_modules
dist
*.log
*.md
.git</code></pre>
<p>This file keeps unnecessary files out of the container image, keeping it lightweight. With the <code>Dockerfile</code> in place, you can build your Docker image. Open your terminal, navigate to your project directory, and run the following command:</p>
<pre data-lang="bash"><code>docker build -t my-nestjs-app .</code></pre>
<p>In this command:</p>
<ul>
<li><code>-t my-nestjs-app</code>: Tags the image with the name <code>my-nestjs-app</code>.</li>
<li><code>.</code>: Indicates the current directory as the build context.</li>
</ul>
<p>After building the image, run it as a container:</p>
<pre data-lang="bash"><code>docker run -p 3000:3000 my-nestjs-app</code></pre>
<p>In this command:</p>
<ul>
<li><code>-p 3000:3000</code>: Maps port 3000 on your host machine to port 3000 in the container.</li>
<li><code>my-nestjs-app</code>: Specifies the image to run.</li>
</ul>
<p>Your NestJS application should now be running inside a Docker container.</p>
<p>To deploy your Docker image to a cloud provider or share it with others, push it to a container registry (such as <a href="https://hub.docker.com/">Docker Hub</a>, <a href="https://aws.amazon.com/ecr/">Amazon ECR</a>, or <a href="https://cloud.google.com/artifact-registry">Google Artifact Registry</a>).</p>
<p>Once you've chosen a registry, push your image:</p>
<pre data-lang="bash"><code>docker login # Log in to your Docker registry
docker tag my-nestjs-app your-dockerhub-username/my-nestjs-app # Tag your image
docker push your-dockerhub-username/my-nestjs-app # Push your image</code></pre>
<p>Replace <code>your-dockerhub-username</code> with your Docker Hub username or the appropriate registry URL. After pushing your image, you can pull it on any machine and run it as a container.</p>
<p>Cloud providers like AWS, Azure, and Google Cloud offer managed container services that simplify deploying and managing containers at scale. These services provide features like auto-scaling, load balancing, and monitoring for your NestJS application in production.</p>
<h2 id="easy-deployment-with-mau">Easy deployment with Mau</h2>
<p><a href="https://mau.nestjs.com/" title="Deploy Nest">Mau</a> is our official platform for deploying NestJS applications on <a href="https://aws.amazon.com/">AWS</a>. It handles everything the previous sections described (provisioning the server, wiring up databases and brokers, managing environment variables, scaling, monitoring, and CI/CD), so you don't have to assemble it yourself.</p>
<h3 id="deploying">Deploying</h3>
<p>As of NestJS v12, the Nest CLI ships a <code>deploy</code> command. Run it from your project root:</p>
<pre data-lang="bash"><code>$ nest deploy</code></pre>
<p>If Mau isn't installed yet, the command offers to add <code>@nestjs/mau</code> as a dev dependency and then continues. Any options you pass are forwarded to <code>mau deploy</code>. See <a href="#/cli/usages#nest-deploy">nest deploy</a> for details.</p>
<p>You can also install the Mau CLI globally and invoke it directly. This is the right choice for CI environments, where interactive prompts aren't available:</p>
<pre data-lang="bash"><code>$ npm install -g @nestjs/mau
$ mau deploy</code></pre>
<p>Once the deployment completes, your application is live on AWS, typically within minutes of your first run.</p>
<h3 id="why-mau">Why Mau</h3>
<p>With Mau, provisioning and maintaining your infrastructure takes just a few clicks. Under the hood, Mau uses <strong>Amazon Web Services</strong> to give you a powerful and reliable platform, while abstracting away the complexity of AWS. You get the advantages of AWS without having to learn and manage its details, which makes Mau a good fit for startups, small-to-medium businesses, large enterprises, and any developer who would rather ship than configure infrastructure.</p>
<figure><img alt="Deployment" loading="lazy" src="https://www.mau.nestjs.com/docs/applications/dashboard.png"/></figure>
<p>With <a href="https://mau.nestjs.com/" title="Deploy Nest">Mau</a>, you can:</p>
<ul>
<li>Deploy your NestJS applications with just a few clicks (APIs, microservices, etc.).</li>
<li>Provision <strong>databases</strong> such as:<ul>
<li>PostgreSQL</li>
<li>MySQL</li>
<li>MongoDB (DocumentDB)</li>
<li>Redis</li>
<li>more</li>
</ul>
</li>
<li>Set up broker services like:<ul>
<li>RabbitMQ</li>
<li>Kafka</li>
<li>NATS</li>
</ul>
</li>
<li>Deploy scheduled tasks (<strong>CRON jobs</strong>) and background workers.</li>
<li>Deploy lambda functions and serverless applications.</li>
<li>Set up <strong>CI/CD pipelines</strong> for automated deployments.</li>
<li>And much more.</li>
</ul>
<h3 id="how-mau-maps-to-this-guide">How Mau maps to this guide</h3>
<p>Each topic covered earlier in this chapter has a managed equivalent in Mau:</p>
<table>
<tr>
<td><a href="#/deployment#node_envproduction">Environment variables</a></td>
<td>Set <code>NODE_ENV</code> and your secrets in the Mau dashboard instead of managing them on the server.</td>
</tr>
<tr>
<td><a href="#/deployment#logging">Logging</a></td>
<td>Logs are collected and viewable in the dashboard. JSON logging is especially useful here; see the <a href="#/application/logger">Logger chapter</a>.</td>
</tr>
<tr>
<td><a href="#/deployment#scaling-up-or-out">Scaling</a></td>
<td>Built-in support for horizontal scaling: run multiple instances of your application and manage them from the dashboard.</td>
</tr>
<tr>
<td><a href="#/deployment#health-checks">Health checks</a></td>
<td>Point Mau at the endpoint you expose with <a href="#/reliability/terminus">Terminus</a> and unhealthy instances are handled for you.</td>
</tr>
<tr>
<td><a href="#/deployment#some-other-tips">Monitoring and backups</a></td>
<td>Metrics come from AWS CloudWatch, and managed databases are backed up automatically.</td>
</tr>
</table>
<p>Sign up today and <a href="https://mau.nestjs.com/" title="Deploy Nest">deploy with Mau</a> to get your NestJS applications up and running on AWS in minutes.</p>
`
})
