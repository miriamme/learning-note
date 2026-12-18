registerDocument("/observability/sdk", {
  ko: `<p><code>@nestjs/observe</code> SDK는 애플리케이션의 요청, 작업, 오류, 로그, 추적을 <a href="https://www.observe.nestjs.com/">NestJS Observe</a> 대시보드에 가져 오는 것입니다. Nest의 요청 수명주기로 훅 - 컨트롤러, 인터셉터, 해결사, 큐 소비자 - 오히려 프로세스에 일반 Node.js 에이전트를 볼트보다, 그래서 대쉬보드에서 어떤 쇼의 대부분 수동 스팬 배선을 필요로하지 않습니다.</p>
<blockquote>
<p>아직 설정 가치가 있는지? 라이브 데모는이 계측이 생성 된 것을 보여줍니다 - 추적, 폭포, 오류 및 바쁜 서비스에서 작업 - 아무것도 설치하지 않고. <a href="https://www.observe-demo.nestjs.com/dashboard">↗ live demo</a></p>
</blockquote>
<h2 id="installation">설치</h2>
<p>SDK를 설정하는 두 가지 방법이 있습니다. 즉, 한 개의 명령이 있습니다.</p>
<p>하나의 명령으로. 프로젝트의 디렉터리에 다음을 실행:</p>
<pre data-lang="bash"><code>$ npx @nestjs/observe link</code></pre>
<p>명령은 8-letter 코드를 인쇄합니다. Observ.nestjs.com/link에서 입력하면 먼저 계정을 가지고 있지 않고 approve를 호출합니다. 명령은 <code>OBSERVE_APP_KEY</code>와 OBSERVE _APP_SECRET, git-ignores <code>.env</code>로 프로젝트의 키 쌍을 <code>.env</code>에 기록하고, 배열 시작 (시작, 시작:dev를 실행하는 모든 스크립트에 <code>--env-file .env</code>를 추가합니다., 그리고 시작: Nest 새로운 프로젝트에서 디버그). <a href="https://www.observe.nestjs.com/link">↗ observe.nestjs.com/link</a></p>
<p>아직 SDK를 사용하지 않는 경우, 명령은 패키지 관리자로 <code>@nestjs/observe</code>을 설치하고 아래에서 <a href="#/observability/sdk#quick-start">빠른 시작</a>에서 3개의 편집을 만듭니다. 그것은 당신에게 너무 전에 당신을 감사. 링크를 참조 터미널에서 정확히 어떤 변경. <a href="#/observability/sdk#linking-from-the-terminal">↗ 터미널에서 연결하기</a></p>
<blockquote>
<p>경고 SDK는 <code>@nestjs/core</code> v11.1.4 이상 (그 릴리스에 도입 된 <code>instrument</code> 애플리케이션 옵션에 의존), <code>@nestjs/graphql</code> v13.4.4 이상 애플리케이션 사용 GraphQL 경우. Earlier 버전은 SDK가 필요하게 훅이 부족합니다.</p>
</blockquote>
<p>손으로. SDK를 설치:</p>
<pre data-lang="bash"><code>$ npm i @nestjs/observe</code></pre>
<p>그리고 아래 <a href="#/observability/sdk#quick-start">빠른 시작</a>에서 세 개의 편집을 만들면 프로젝트의 API 키 페이지 (<a href="#/observability/overview#first-project">첫 번째 프로젝트</a> 참조)에서 API 키 생성 및 <code>OBSERVE_APP_KEY</code> 및 <code>OBSERVE_APP_SECRET</code>로 키 쌍을 설정합니다. 이것은 명령이 당신에게 배선을 남길 수있는 방법입니다.</p>
<h2 id="quick-start">빠른 시작</h2>
<p>통합은 3 단계가 걸립니다. 먼저 <code>createObserveModule()</code>을 <code>app.module.ts</code> 또는 다른 루트 레벨 파일로 호출합니다. 그것은 일치 한 쌍을 반환 - Nest 모듈과 <code>instrument</code> 후크 - 같은 구성에 바인딩 :</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY!,
      appSecret: process.env.OBSERVE_APP_SECRET!,
      serviceId: 'cats-app',
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}</code></pre>
<p>둘째, <code>ObserveModule.forRoot()</code>을 <code>serviceId</code> 이상으로 루트 모듈로 가져 오기 (위쪽으로 표시). 세 번째, <code>ObserveInstrument</code>를 <code>NestFactory.create()</code>로 전달하므로 SDK는 트래픽을 처리하기 전에 애플리케이션에 첨부합니다.</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<blockquote>
<p><strong>Fastify</strong>Adapter (또는 명시된 어댑터)로 Fastify, 어댑터는 두 번째 인수가 걸립니다, 그래서 애플리케이션 옵션 - 따라서 <code>instrument</code> - 세 번째로 이동:</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create&lt;NestFastifyApplication&gt;(
  AppModule,
  new FastifyAdapter(),
  { instrument: ObserveInstrument },
);</code></pre>
<p>어댑터가 침묵적으로 떨어지는 두 번째 인수로 옵션 객체를 전달하고 SDK는 결코 첨부되지 않습니다.</p>
</blockquote>
<p>그것은 통합을 완료. 애플리케이션이 트래픽, 요청, 오류 및 추적을 수신하면 프로젝트의 대시보드에 표시되며, exporter가 구성되지 않고 schema가 디자인할 수 없습니다. 동일한 <code>instrument</code> 선택권은 <code>NestFactory.createMicroservice()</code>와 <code>NestFactory.createApplicationContext()</code>에 의해 받아들여집니다, 그래서 노동자 및 독립 신청은 동일한 방법을 도구로 만들었습니다.</p>
<blockquote>
<p><strong>Hint</strong> <code>createObserveModule()</code> 자체는 추적 ids가 생성되는 방법을 제어하는 옵션 객체를 가지고, <a href="#/observability/sdk#error-source-context">오류 소스 컨텍스트</a>가 캡처되는 방법, 그리고 어떤 프로바이더가 계측됩니다 - 아래 추적 상관 및 오류 소스 컨텍스처를 참조하십시오. 다른 모든 것은 <code>ObserveModule.forRoot()</code>를 통해 구성됩니다. <a href="#/observability/sdk#trace-correlation">↗ Trace correlation</a></p>
</blockquote>
<h2 id="configuring-the-module">모듈 구성 설명.</h2>
<p>빠른 시작에서 자격 증명을 넘어, 이 옵션은 SDK가 어떻게 귀하의 애플리케이션을 식별하는 방법을 결정, 그것은 기록을 전송하는, 그리고 얼마나 많은 그것은 자신에 대해 알려줍니다.</p>
<h3 id="authenticating-and-identifying-the-application">Authenticating 및 식별</h3>
<pre data-lang="typescript"><code>ObserveModule.forRoot({
  appKey: process.env.OBSERVE_APP_KEY!,
  appSecret: process.env.OBSERVE_APP_SECRET!,
  serviceId: 'cats-app',
});</code></pre>
<table>
<thead>
<tr>
<th>옵션</th>
<th>타입</th>
<th>기본값</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>appKey</code></td>
<td><code>string</code></td>
<td>*필수</td>
<td><code>.env</code>로 <code>OBSERVE_APP_KEY</code>로 <code>npx @nestjs/observe link</code>로 작성하거나 프로젝트의 API 키 페이지에서 생성 - <a href="#/observability/overview#first-project">첫 번째 프로젝트</a>를 참조하십시오. 소스 컨트롤에서 유지하십시오.</td>
</tr>
<tr>
<td><code>appSecret</code></td>
<td><code>string</code></td>
<td>*필수</td>
<td><code>appKey</code>, 동일한 방식으로 문제, <code>OBSERVE_APP_SECRET</code>로 작성. 소스 제어에서 유지.</td>
</tr>
<tr>
<td><code>serviceId</code></td>
<td><code>string</code></td>
<td>*필수</td>
<td>대시보드에서 이 애플리케이션을 식별합니다. 동일한 서비스의 여러 인스턴스를 실행하면, 인스턴스(hostname, container id)당 값이 고유한 값을 사용하여 Profiler에서 apart를 알려줍니다.</td>
</tr>
<tr>
<td><code>serviceVersion</code></td>
<td><code>string | false</code></td>
<td>불행히</td>
<td>배포 식별 - semantic 버전, 커밋 해시 또는 다른 식별자, 대부분의 50 문자. 설정되지 않을 때 SDK는 시작시 (아래 참조); <code>false</code>은 아무도보고.</td>
</tr>
</tbody></table>
<p>모든 요청 및 작업은 그것을 제공 한 <strong>릴리스</strong>를 기록합니다. 이는 릴리스의 전망이 무엇인지: 그들 앞에 비교된 각 버전, 그리고 변경된 것에 대한 사실입니다. <code>serviceVersion</code>을 설정할 필요가 없습니다. 설정되지 않을 때 SDK는 애플리케이션이 시작될 때 릴리스를 infers, 그 중 첫 번째에서: <a href="#/observability/dashboard#releases-and-their-verdicts">↗ verdict</a></p>
<ol>
<li><strong>OBSERVE_SERVICE_VERSION</strong> 환경, 코드 터치 없이 명시 적으로 원하는 배포를 위해.</li>
<li>플랫폼 또는 CI가 실행 시간에 노출합니다. Vercel, Render, Railway, Heroku (dyno metadata 포함), Coolify 및 Dokku, 또는 GitHub Actions, GitLab CI, Bitbucket Pipelines, CircleCI, Buildkite, Azure Pipelines 및 AWS CodeBuild 애플리케이션을위한 CI 작업 부츠. <code>GIT_COMMIT_SHA</code>, <code>GIT_COMMIT</code>, <code>GIT_SHA</code>, <code>COMMIT_SHA</code>, <code>SOURCE_VERSION</code>도 읽습니다.</li>
<li>이 커밋은 프로세스가 실행되는 곳을 체크하며 저장소 <code>.git</code>에서 읽습니다.</li>
<li>컨테이너 플랫폼 이름은 각각 배치됩니다. Cloud Run's <code>K_REVISION</code>, Azure Container Apps' <code>CONTAINER_APP_REVISION</code>.</li>
</ol>
<p>자체 파이프라인에 의해 구축 된 컨테이너 이미지는 일반적으로 <code>.git</code> 및 CI 변수를 제외한 빌드가 이미지로 살아남지 않기 때문에 이러한 것을 운반합니다. 시간을 건설하는 것에 대한 커밋을 핸디:</p>
<pre data-lang="bash"><code>$ docker build --build-arg GIT_SHA=$(git rev-parse HEAD) .</code></pre>
<p><code>ARG GIT_SHA</code> 및 <code>ENV OBSERVE_SERVICE_VERSION=$GIT_SHA</code> 와 함께 Dockerfile에 있습니다. <code>serviceVersion</code>은 위와 모든 승리를 전달합니다. 인페스트레이션은 <code>git rev-parse HEAD</code>가 디스플레이를 위해 디스플레이를 단축하고, 전체적으로 볼 수 있는 것이고, 문제 해결을 할 때 FixedInVersion로 전달하는 것이 무엇인지에 대해 설명합니다.</p>
<figure><img alt="Releases" loading="lazy" src="https://www.observe.nestjs.com/docs/sdk/deployments.webp"/></figure>
<h3 id="linking-from-the-terminal">터미널에서 연결하기</h3>
<p><code>npx @nestjs/observe link</code>은 브라우저에서 비밀을 복사하지 않고 개발자의 기계에 키 쌍을 넣고 아직 사용하지 않는 애플리케이션에 SDK를 설정합니다. 프로젝트 디렉터리에서 실행 (<code>package.json</code>) 중 하나, 또는 <code>--cwd &lt;dir&gt;</code>와 함께 포인트:</p>
<ol>
<li><code>BCDF-GHJK</code>과 같은 8 개의 터미널 코드를 인쇄하고 브라우저에서 Observ.nestjs.com/link를 엽니다. <code>--no-browser</code>, CI, 또는 터미널이 없는 경우, 주소만 인쇄합니다. 코드는 15 분 후에 만료됩니다. 아직 SDK를 사용하지 않는 경우, 명령은 코드 아래, 즉, 설치하고 한 번에 연결됩니다. <a href="https://www.observe.nestjs.com/link">↗ observe.nestjs.com/link</a></li>
<li>그 페이지에 코드를 입력합니다. 아직 계정이 없다면 먼저 가입하십시오. 서명하면 로그인하십시오. 어느 방법, 나중에 코드를 다시 오십시오.</li>
<li>요청을 확인: 페이지는 기계의 hostname과 패키지 이름이 전송된 명령을 보여줍니다. 그런 다음 열쇠가 간다. 페이지는 최신 프로젝트를 제안하고 패키지가 끝나고 새 애플리케이션을 만들지 못하면 아직 없습니다. 새로운 프로젝트에 대해 모두 변경할 수 있습니다.</li>
<li>Approve. 대쉬보드는 그 애플리케이션에 대한 새로운 API 키가 문제이며, 명령은 프로젝트에 쓰입니다.</li>
</ol>
<p>각 프로젝트에서 명령은 세 개의 파일로 변경됩니다.</p>
<ul>
<li><strong>.env</strong>은 <code>OBSERVE_APP_KEY</code> 및 <code>OBSERVE_APP_SECRET</code>, 단 하나 인용, 이전 쌍을 교체하고 다른 모든 라인을 떠나기로. 새로운 <code>.env</code>은 당신만 읽을 수 있도록 만들어졌습니다. 인용은 deliberate입니다: 열쇠 또는 비밀은 <code>$</code>와 <code>&amp;</code>를 포함할 수 있습니다, <code>dotenv-expand</code> (또는 <code>ConfigModule</code> <code>expandVariables</code>)는, 그리고 쉘 소싱 파일이 중지 될 것입니다.</li>
<li><strong>.gitignore</strong>은 <code>.env</code> 항목이 이미 무시되지 않는 한 (<code>nest new</code>)에 의해 생성 된 프로젝트에서.</li>
<li><strong>package.json</strong>: <code>nest start</code>가 <code>--env-file .env</code>: <code>start</code>, <code>start:dev</code>, <code>start:debug</code>을 <code>nest new</code>로 생성한 프로젝트에서 실행되는 모든 스크립트, 그리고 monorepo의 per-application 스크립트도 가져옵니다. 이미 env 파일을 통과하는 스크립트는 혼자 남아, 그래서 <code>start:prod</code> (<code>node dist/main</code>)입니다. <code>start</code> 또는 <code>start:dev</code> 스크립트는 다른 방법도 혼자 남아 있지만 명령 이름은 <code>.env</code>을 직접로드 할 수 있습니다 (예를 들어 <code>node --env-file=.env</code>).</li>
</ul>
<p>SDK를 사용하지 않는 애플리케이션에서 아직 (소스 파일 가져 오기 <code>@nestjs/observe</code>), 명령은 SDK를 최대 설정, <code>nest new</code>는 다음과 같습니다.</p>
<ul>
<li>SDK는 0.3.16)에서 명령어의 자체 버전(<code>@nestjs/observe@^0.3.16</code>에 설치됩니다. 명령은 프로젝트의 lockfile이 (pnpm, Yarn, Bun, npm)에 속한 패키지 관리자를 사용하여 저장소의 루트를 찾고 작업 공간에 패키지가 루트의 lockfile을 찾습니다. lockfile 없이 <code>package.json</code>의 <code>packageManager</code> 필드에 의해 이름을 붙이고 npm는 그렇지 않으면 사용합니다. <code>@nestjs/observe</code>는 이미 설치되었지만 명령보다 이전은 동일한 방식으로 업그레이드됩니다. 그 경우, <code>npx</code> <code>@nestjs/observe</code>@latest 링크를 실행하면, 일반 <code>npx</code>가 프로젝트에 설치된 버전을 실행합니다.</li>
<li>root 모듈은 <code>NestFactory.create()</code> (이 가져 오기에 따라)에 전달되며 <code>createObserveModule()</code> 호출 및 <code>ObserveModule.forRoot()</code>을 가져가서 <code>imports</code>의 첫 번째 항목으로 전달합니다. 옵션은 <code>OBSERVE_APP_KEY</code>와 OBSERVE _APP_SECRET에서 키 쌍을 읽고, 승인 된 애플리케이션의 이름으로 설정, 낮은 케이스, 공백으로 돌진 및 기타 비강화 감소 (<code>Cats API</code>는 고양이-api가됩니다).</li>
<li><strong>main.ts</strong>는 <code>instrument: ObserveInstrument</code>를 <code>NestFactory.create()</code>로 전달하며, 옵션 객체 안에는 새로운 옵션 인수가 없으면 됩니다.</li>
</ul>
<p>편집은 각 파일의 인용, 반콜, 그리고 들여쓰고, 파일 변경 또는 수행 할 수 있습니다. 명령은 <code>git diff</code>로 검토 할 수 있으므로 명령을 나열합니다.</p>
<p>일부 프로젝트에서 명령은 배선을 가져와 왜 인쇄합니다. <a href="#/observability/sdk#quick-start">빠른 시작</a>은 편집을 확인합니다. 이 작업 공간에는 JavaScript 프로젝트에서 여러 애플리케이션 (키는 그들 중 하나에 속한다), 그리고 그것이 안전하게 코드를 편집 할 수 없습니다, 예를 들어 <code>main.ts</code>가 상대 경로보다 오히려 경로 별명을 통해 루트 모듈을 가져올 때, 가져오기이 일반 배열이 아닌 경우, 또는 악기 옵션이 이미 통과 될 때. 설치가 실패하면 명령은 설치 명령을 인쇄하여 직접 실행하고 배선을 그대로 나타냅니다.</p>
<p>코드를 요청하기 전에 명령은 SDK를 설치해야 할 프로젝트가 나타날 것입니다. <code>@nestjs/core</code>이 없거나 11보다 오래된 NestJS 버전을 실행하십시오.</p>
<p>키가 도착할 때까지 기록되지는 않습니다. 그래서 거부, 만료 또는 중단 된 링크는 프로젝트가 변경되지 않습니다.</p>
<blockquote>
<p>경고는 코드를 직접 시작, 단지 때만 당신의 터미널에 일치. 코드는 URL에서 수행되지 않고 입력되어 아무도 그들을 위해 키를 승인하는 링크를 보낼 수 없습니다.</p>
</blockquote>
<p>키는 프로젝트의 API 키 페이지에 다른 어떤 것과 같은, <code>CLI</code>라는 이름을 따서 발행 된 시간, 그리고 1 년 후에 만료; 새로운 것을 다시 명령을 실행. <code>.env</code>는 명령을 ran는 기계에 머물기 때문에 각 팀원 (또는 각 추가 기계)는 <code>npx @nestjs/observe link</code>을 실행하고 동일한 애플리케이션에 대한 자체의 열쇠를 가져옵니다.</p>
<h3 id="reading-the-key-pair-from-the-environment">환경에서 키 쌍을 읽는 설명.</h3>
<p><code>appKey</code> 또는 <code>appSecret</code>가 설정되지 않거나 빈 경우 <code>nest new</code>가 <code>'YOUR_APP_KEY'</code> 및 <code>'YOUR_APP_SECRET'</code>를 생성하는 위주를 보유하고 있으며 <code>ObserveModule</code>는 대신 <code>OBSERVE_APP_KEY</code> 또는 <code>OBSERVE_APP_SECRET</code>을 읽습니다. 이 프로젝트는 한 번에 한 번에 관찰 보고서로 생성 된 것을 <code>AppModule</code>로 변경하지 않고 연결됩니다. 항상 승리를 통과하는 값, 동일한 낙하는 <code>forRootAsync()</code>가 해결하는 옵션에 적용됩니다.</p>
<p>옵션이 해결 될 때 변수가 읽습니다 (<code>forRoot()</code>의 경우, <code>AppModule</code> 파일이 가져올 때), 그래서 그들은 이미 <code>process.env</code>에 있어야한다. <code>--env-file</code> 플래그는 어떤 모듈이 실행되기 전에로드합니다.</p>
<p>프로덕션에서 <code>OBSERVE_APP_KEY</code>와 OBSERVE _APP_SECRET를 설정하여 환경 (당신의 플랫폼의 비밀 또는 환경 설정)을 배송보다 오히려<code>.env</code>. 시작을 위한 Nest 새로운 뛰기 노드 dist/main에 의해 생성된 프로젝트: <code>.env</code> anyway를 로드하지 않는, 그리고 Nest 시작은 존재하지 않는 <code>--env-file</code>을 건너 뛰고, 신선한 복제 또는 CI는 <code>.env</code> 없이 계속 실행합니다. 프로젝트의 <strong>API Keys</strong> 페이지에서 자체의 키를 생산하기 때문에 개발 키가 보고에서 멈추지 않는 것을 수정하십시오.</p>
<blockquote>
<p><code>link</code> 명령을 힌트하고 환경이 떨어지는 것은 <code>@nestjs/observe</code> 0.3.15 이상이 필요합니다. SDK를 설치 및 배선을 사용하지 않는 애플리케이션에 아직 0.3.16 이상이 필요합니다.</p>
</blockquote>
<h3 id="turning-the-sdk-off-outside-production">외부 프로덕션에서 SDK를 턴링하는 것</h3>
<p>보고서에서 환경을 유지하려면 - 로컬 개발, CI 실행 - <code>ObserveModule</code> 가져 오기를 유지하고 가짜 자격 증명을 통과하는 것보다 <code>enabled</code>로 전환, 이는 전송 및 거부 :</p>
<pre data-lang="typescript"><code>ObserveModule.forRoot({
  enabled: process.env.NODE_ENV === 'production',
  appKey: process.env.OBSERVE_APP_KEY ?? '',
  appSecret: process.env.OBSERVE_APP_SECRET ?? '',
  serviceId: 'cats-app',
});</code></pre>
<p><code>enabled: false</code> 레코드 및 아무것도 전송 - 추적, 실행 시간 미터, 또는 로그, 어떤 수집가에 대한 요청 없음 - 그리고 자격 증명이 필요하지 않습니다. 모듈은 장소에 머물므로 <code>TracerService</code>는 여전히 주입되고 호출 할 수 있습니다. 자격 증명을 제거하지 않고 아무것도 보내지 만, 일반적으로 환경 변수를 도달하지 않는 프로세스를 의미하는 프로덕션에서 모든 시작에 경고를 기록합니다. <code>enabled</code>는 <code>@nestjs/observe</code> 0.3.13 이상이어야 합니다.</p>
<h3 id="asynchronous-configuration">Asynchronous 구성</h3>
<p>자격 증명은 <code>process.env</code>에서 직접 구성 프로바이더에서 온 경우, <code>forRootAsync()</code>를 사용합니다. 동일한 <code>useFactory</code>/<code>inject</code>, <code>useClass</code> 및 <code>useExisting</code> 모양을 다른 Nest 동적인 단위 (<code>createObserveOptions()</code> 방법에 <code>ObserveOptionsFactory</code>를 실행합니다), 플러스 <code>extraProviders</code> 및 <code>global</code>를 받아들입니다:</p>
<pre data-lang='typescript title="app.module.ts"'><code>ObserveModule.forRootAsync({
  imports: [ConfigModule],
  inject: [ConfigService],
  useFactory: (config: ConfigService) =&gt; ({
    appKey: config.getOrThrow('OBSERVE_APP_KEY'),
    appSecret: config.getOrThrow('OBSERVE_APP_SECRET'),
    serviceId: config.get('SERVICE_ID', 'cats-app'),
    serviceVersion: config.get('GIT_SHA'),
  }),
});</code></pre>
<h3 id="collector-endpoint">수집가 엔드포인트</h3>
<pre data-lang="typescript"><code>ObserveModule.forRoot({
  // ...
  endpoint: 'https://observe-api.nestjs.com',
});</code></pre>
<p><code>endpoint</code> (기본 <code>'https://observe-api.nestjs.com'</code>)는 수집가의 기본 URL입니다. 텔레메틱 및 프로파일은 그것을 공유하므로 두 가지는 다른 장소에서 결코 포인트 할 수 없습니다. config를 터치하지 않고 <code>OBSERVE_ENDPOINT</code> 환경 변수를 설정한다. NestJS Observe는 호스팅 서비스이며 <code>observe-api.nestjs.com</code>는 유일한 수집가입니다. 트래픽이 전달 프록시를 통해 떠나거나 일괄 처리를 허용하는 스텁에서 테스트 환경을 점유 할 때 <code>endpoint</code>을 변경하십시오.</p>
<h3 id="debugging-the-sdk-itself">SDK 자체를 디버깅하는 것</h3>
<pre data-lang="typescript"><code>ObserveModule.forRoot({
  // ...
  debug: true,
});</code></pre>
<p><code>debug</code> (기본 <code>false</code>)는 SDK에서 콘솔에 추가 진단 정보를 기록합니다. 기기 작업이 진행되고 프로덕션에서 턴합니다.</p>
<h3 id="shutdown">Shutdown</h3>
<p>애플리케이션이 닫을 때 - <code>app.close()</code>, 또는 <code>SIGTERM</code> 한 번 <code>app.enableShutdownHooks()</code>는 호출되었습니다 - SDK는 마지막 배치 이후 완료된 요청 및 작업, 오류, 로그 라인이 종료되기 전에 버퍼링되고 마지막 실행 시간 샘플. 대부분의 <code>shutdownFlushTimeout</code> (기본 <code>2000</code> ms) 수집가에 기다린 다음 애플리케이션을 종료 할 수 있습니다. <code>0</code>은 최종 전송을 건너 뛰습니다.</p>
<p>두 가지는 그것을 만드는 것을 결정합니다 :</p>
<ul>
<li><strong>Signals.</strong> Nest는 <code>SIGTERM</code>에 폐쇄 후크를 실행합니다. 부트 스트랩에서 <code>app.enableShutdownHooks()</code>라는 애플리케이션이 호출되면. 그것 없이, 배치 또는 가늠자에서 과정은 한 번에 과정을 끝냅니다, 그리고 원격 측정의 마지막 몇 초는 잃습니다.</li>
<li><strong>모듈 주문.</strong> 글로벌 모듈은 가져오기의 역순으로 종료됩니다. 종료에서 여전히 실행되는 작업은 <code>ObserveModule</code>이 <code>BullModule</code> 이전에 와서, 루트 모듈의 <code>imports</code>에서 큐를 등록하는 모든 모듈의 앞에만보고됩니다.</li>
</ul>
<p>실제 자격 증명을 가진 애플리케이션을 부팅하는 테스트 스위트에서, <code>shutdownFlushTimeout: 0</code>을 설정, 그래서 모든 <code>app.close()</code>는 당신의 프로젝트에 테스트 요청을 보내거나 수집가에 대기 테스트 환경을 도달 할 수 없습니다. 최종 전송은 <code>@nestjs/observe</code> 0.3.10 이상이어야 합니다.</p>
<h2 id="automatic-instrumentation">자동 계측</h2>
<p>이 섹션의 모든 것은 자체의 코드없이 기록됩니다. SDK를 설치하면 충분합니다. 옵션은 좁거나 꺼집니다.</p>
<h3 id="database-queries-and-outbound-http">데이터베이스 쿼리 및 아웃 바운드 HTTP</h3>
<p><code>@nestjs/observe</code> 0.3.0부터 데이터베이스 쿼리 및 아웃 바운드 요청은 구성이 없는 스팬으로 나타날 수 있으므로 그 방식으로 배열된 메서드를 사용합니다. 느린 저장소 호출은 그것을 기다리고있는 표시.</p>
<figure><img alt="A query opened in the waterfall" loading="lazy" src="https://www.observe.nestjs.com/docs/telemetry/sql.webp"/></figure>
<p>데이터베이스는 ORM : <code>pg</code>, <code>mysql2</code>, <code>mssql</code> 및 <code>mongodb</code>보다 드라이버에 이미 의존하는 경우 감지됩니다. TypeORM, MikroORM, Drizzle, Mongoose, Knex, Sequelize 및 Prisma의 드라이버 어댑터를 모두 naming하지 않고. SQL Server는 예외입니다. <code>mssql</code>는 TypeORM과 Prisma의 SQL Server 어댑터가 켜져 있지만 Knex, Sequelize 및 MikroORM은 <code>tedious</code>를 직접 통해 SQL Server에 대해 이야기합니다. 아직 (<code>mssql/msnodesqlv8</code>는 없습니다). ORMs는 드라이버의 자신의 Nest 사본을 발송 (MikroORM 및 Mongoose는 버전이 불멸 할 때마다) 너무 취급됩니다. 운전자의 자체 관리(연결 핸즈, 인증, 핑)가 기록되지 않습니다. 쿼리 스팬은 동사 및 테이블 (<code>SELECT users</code>)로 라벨을 붙이고 각 리터럴 제거 - 문자열, 숫자, <code>IN (...)</code> 목록 및 코멘트가 처리가 나기 전에 대체되고, 경계 매개 변수는 전혀 읽지 않습니다. 한 부모의 밑에 반복된 쿼리는 숫자로 단일 노드로 접습니다. N+1는 47개 이상의 행이 아닌 <code>SELECT order_items ×47</code>로 읽습니다.</p>
<p>다른 클라이언트, Redis 및 Kafka 그들 중, 도서관에 악기가 되지 않습니다. Nest 애플리케이션은 거의 항상 프로바이더로 등록하지만, 공장에서 <code>ioredis</code> 클라이언트는 <code>ClientsModule</code>에서 <code>ClientKafka</code> - 및 SDK 레코드는 모든 프로바이더의 메소드 호출을 기록합니다. 클라이언트의 각 호출은 그 메소드에서 스팬이며, <code>ioredis</code> 명령으로 약속을 반환하는 것이 좋습니다. 클라이언트가 생성하고 외부 의존성 주입을 호출하지 않습니다.</p>
<p>Outbound HTTP는 Node의 자체 진단 채널에서 읽습니다. <code>fetch</code>, <code>undici</code>, <code>node:http</code> (axios, got, most SDK)에 내장 된 모든 것은 패치가 없습니다. 스팬은 <code>GET api.example.com</code>을 라벨링하고 민감한 쿼리 매개 변수로 URL을 운반합니다. SDK는 또한 현재 추적 ID를 <code>x-request-id</code>로 보냅니다. 이는 HTTP-to-HTTP를 자동 추적하는 것입니다. <a href="#/observability/opentelemetry#running-beside-opentelemetry">openTelemetry</a> 옵션으로, W3C <code>traceparent</code>을 보내서 다음을 수행합니다. <code>http.traceContext: false</code>은 헤더를 꺼리고 <code>propagateTraceId</code>는 두 헤더가 이동하는 것을 결정합니다. <a href="#/observability/distributed-tracing#http-to-http">↗ HTTP-to-HTTP tracing</a></p>
<pre data-lang="typescript"><code>ObserveModule.forRoot({
  // ...
  outgoing: {
    database: true,
    http: {
      ignore: (url) =&gt; url.startsWith('https://internal-metrics.'),
      // Only forward the trace id to your own services
      propagateTraceId: (url) =&gt; url.includes('.svc.cluster.local'),
    },
  },
});</code></pre>
<p><code>outgoing: false</code>을 설정하여 모든 것을 꺼낼 수 있습니다. 또는 <code>database: false</code> / <code>http: false</code>을 개별적으로 설정하십시오.</p>
<blockquote>
<p>이 스팬은 청구되지 않습니다. 그들은 이미 전송된 방법에 대해 자세히 설명합니다. 따라서 Observability Events 또는 레이트 캡을 통해 계산하지 않습니다. 10개의 쿼리를 실행하는 요청은 이전과 동일합니다.</p>
</blockquote>
<h3 id="model-calls">모델 통화</h3>
<p><code>@nestjs/observe</code> 0.3.20 이후, <code>fetch</code>는 모델 프로바이더에 대한 모델 프로바이더도 기록합니다. 이 모델은 입력, 출력 및 캐시 입력 토큰을 프로바이더의 응답 상태, 스트림, 첫 번째 이벤트에 시간. OpenAI, Azure OpenAI, Anthropic, Google Gemini 및 Vertex AI, Amazon Bedrock, Mistral, Groq, OpenRouter, 함께 AI, DeepSeek, xAI, Cohere, 그리고 Perplexity는 호스트가 인정하고, 공식 SDK, Vercel AI SDK 및 LangChain은 모두 이름을 지지 않고 덮여있다.</p>
<ul>
<li><strong>응답이 통과로 읽으십시오.</strong> SDK는 코드가 실행되고, 스트림이 포함되고, 변하지 않는 한 응답을 읽습니다. 코드 취소는 프로바이더에서 취소됩니다.</li>
<li>Prompts 및 완료는 결코 보내지 않습니다. 모델과 토큰은 프로세스를 떠나는 것입니다.</li>
<li><code>fetch</code>만. <code>node:http</code> - axios 또는 Bedrock의 AWS SDK의 기본 클라이언트를 통해 호출 - 모델 또는 토큰없이 정규 아웃 바운드 스팬을 유지합니다.</li>
</ul>
<p>프로바이더 (LiteLLM, Portkey, your own proxy) 또는 OpenAI 호환 API가 호스트에 의해 추가 된 자체 호스팅 모델에 게이트웨이, 그 통화는 프로바이더 <code>custom</code> 태그입니다. <code>outgoing: { llm: false }</code>는 일반 스팬을 유지하면서 읽기 모델 통화를 중지합니다.</p>
<pre data-lang="typescript"><code>ObserveModule.forRoot({
  // ...
  outgoing: {
    llm: { hosts: ['llm-gateway.internal:4000'] },
  },
});</code></pre>
<p>생산 규칙은 많은 모델이 요청을 호출하는 방법을 경계 할 수 있습니다. <a href="#/observability/production-rules">↗ production rule</a></p>
<h3 id="websocket-gateways">WebSocket Gateways</h3>
<p><code>@SubscribeMessage()</code>에 의해 처리 된 메시지는 <code>ws</code> 프로토콜과 <code>GatewayClass:pattern</code>의 작동 ID, 플랫폼 어댑터에 요청으로보고됩니다. <code>ws</code> 옵션 블록은 <code>ignore</code>, <code>tags</code>, <code>setAttributes</code> 및 <code>getUserId</code> 후크를 다른 운송으로 가져갑니다. 각각 <code>{ gateway, pattern, client, data }</code>을받습니다. 연결 및 단선은 가동이 아니며 보고되지 않습니다.</p>
<h3 id="queues">큐</h3>
<p><code>@nestjs/bullmq</code>과 원래 <code>@nestjs/bull</code>는 모두 계측됩니다. 모든 프로세서 실행은 대기, 시도 번호 및 결과와 함께 작업으로보고됩니다. 추적 작업에서 추가 작업은 작업의 추적 ID를 상속 - <a href="#/observability/distributed-tracing#queue-jobs-bullmq-and-bull">Distributed tracing</a>을 참조하십시오.</p>
<h3 id="runtime-metrics-and-profiling">Runtime 메트릭과 프로파일링</h3>
<pre data-lang="typescript"><code>ObserveModule.forRoot({
  // ...
  runtimeMetrics: true,
  runtimeMetricsInterval: 60000,
});</code></pre>
<p><code>runtimeMetrics</code> (기본 <code>true</code>) 샘플 메모리, CPU, 쓰레기 수집 및 이벤트 루프 대기 시간 간격 (<code>runtimeMetricsInterval</code>, 기본 <code>60000</code> ms) 및 <strong>Profiler</strong> 피드. 애플리케이션의 심박수로 동일한 샘플 두 배: 그들이 도착을 중지할 때 텔레메틱 침묵 경고 화재, 이는 외부 조사 없이 경량 가동 시간을 제공.</p>
<h2 id="errors-and-failed-requests">오류와 실패한 요청</h2>
<p>컨트롤러, 결의자, 또는 작업이 자동으로 캡처되는 오류. 이 옵션은 다음과 같이 무엇을 결정합니다. 실패 프레임의 소스 코드, 그리고 실패한 요청의 헤더와 몸.</p>
<h3 id="error-source-context">오류 소스 컨텍스트</h3>
<p>컨트롤러, 결산, 작업, 또는 스팬이 자동으로 캡처되는 오류. <code>sourceContext</code>이 활성화되면 (기본값), SDK는 캡처 오류의 각 인앱 스택 프레임의 소스 라인을 읽고 그에 첨부합니다. 이 대시보드는 스택 추적과 함께 실패 코드를 표시 할 수 있습니다. 심지어 빌드에서 생산 실패를 위해 체크 아웃하지 않아도됩니다.</p>
<pre data-lang='typescript title="app.module.ts"'><code>export const { ObserveModule, ObserveInstrument } = createObserveModule({
  sourceContext: {
    linesOfContext: 5,
    maxFrames: 5,
    sourceMaps: false,
  },
});</code></pre>
<p><code>createObserveModule()</code>의 옵션은 <code>forRoot()</code>가 아닌 createObservesModule()입니다. set <code>sourceContext: false</code> to disable it, 또는 object를 기본값을 조정합니다.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>타입</th>
<th>기본값</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>linesOfContext</code></td>
<td><code>number</code></td>
<td><code>5</code></td>
<td>라인은 프레임의 라인의 측면에 읽습니다.</td>
</tr>
<tr>
<td><code>maxFrames</code></td>
<td><code>number</code></td>
<td><code>5</code></td>
<td>몇 가지 인앱 프레임, 스택의 상단에서 계산, 첨부 된 소스를 얻을. 깊은 스택에 페이로드를 경계.</td>
</tr>
<tr>
<td><code>sourceMaps</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>컴파일된 프레임을 다시 읽는 소스의 앞에 소스 맵을 통해 해결합니다. Node의 자체 소스 맵 지원 (<code>--enable-source-maps</code> 또는 <code>process.setSourceMapsEnabled(true)</code>)없이 프로세스가 컴파일 된 출력을 실행하는 경우만 필요합니다. 그 위에 프레임은 이미 원래 위치를 수행하고 이것은 중복됩니다. 컴파일된 파일당 map 파스를 먼저 저장하고, 이후 캐시된 값으로 저장합니다.</td>
</tr>
</tbody></table>
<blockquote>
<p>경고 이 배는 애플리케이션의 소스 코드의 조각을 해제 (보통 오류의 주위에 일반적으로 몇 줄), 그들은 오류에 따라 저장되는 곳. <code>node_modules</code>과 Node 내부에 프레임은 결코 읽지 않으며, 응용 소스 만. 어떤 소스를 배송하면 코드를 사용할 수 없습니다.</p>
</blockquote>
<figure><img alt="Error card with source context" loading="lazy" src="https://www.observe.nestjs.com/docs/telemetry/error-with-source.webp"/></figure>
<h3 id="capturing-failed-and-slow-requests">Capturing 실패와 느린 요청</h3>
<p>HTTP 요청이 실패하면 SDK는 작은, 고정 허용 목록의 헤더를 따라 - <code>user-agent</code>, <code>content-type</code>, <code>content-length</code>, <code>accept</code>, <code>host</code>, <code>origin</code> 및 <code>referer</code>. 이 정통의 아무도 또는 콜러를 식별합니다. <code>slowerThanMs</code>을 설정하면, 적어도 긴이 같은 방법을 캡처하고 실패하거나하지 않는 요청. 일반 요청은 아무것도 기록합니다. 요청 몸은 기본적으로 꺼집니다. 명시적으로 그(것)들을 원하면 됩니다:</p>
<pre data-lang="typescript"><code>ObserveModule.forRoot({
  // ...
  http: {
    capture: {
      headers: ['user-agent', 'x-tenant-id'],
      body: { maxBytes: 4096 }, // default 2048, at most 16384
      slowerThanMs: 2000,
    },
  },
});</code></pre>
<p>모든 캡처는 <a href="#/observability/sdk#logs">redaction</a>을 통해 전달합니다. 프로세스를 나타날 전에 : 민감한 키 (<code>password</code>, <code>token</code>, <code>authorization</code>, ...)는 신체 내부 이름에 의해 마스크되며, 그 값 대신 <code>[REDACTED]</code>를 감지하는 민감한 헤더 레코드를 naming합니다. <code>capture: false</code> 레코드 아무것도. 캡처는 요청 카드로 요청의 세부 페이지에 표시됩니다.</p>
<h2 id="logs-and-trace-correlation">로그와 추적 상관 관계</h2>
<p>모든 실행은 추적 ID를 가져옵니다. 이 옵션은 로그 라인이 어떻게 되돌아가는지 결정합니다. 대시보드에 전달되거나, id로 스탬프됩니다. 로그 스택은 추적에 연결될 수 있습니다.</p>
<h3 id="logs">로그</h3>
<pre data-lang="typescript"><code>ObserveModule.forRoot({
  // ...
  forwardLogs: true,
  redaction: {
    enabled: true,
    keys: ['internalToken'],
    patterns: [/acct_[a-z0-9]{16}/gi],
  },
});</code></pre>
<p><code>forwardLogs</code> (기본 <code>false</code>)는 어플리케이션의 로그 라인을 전송합니다 (N Nest <code>Logger</code>)를 통해 대쉬보드에 기록한 경우 각 라인이 기록되었을 때 활성화된 추적과 관련이 있습니다. 실행 페이지에서 각 라인은 기록되었을 때 비행에 있었던 경간의 추적의 시계에 배치됩니다. 앞으로 로그인하면 Pro와 위에 있습니다.</p>
<p>Forwarding logs는 인프라에 이동하여 제어하지 않고, 그래서 중복은 기본적으로 있습니다. 동일한 중복은 모든 캡처 오류 및 캡처 된 요청 데이터의 메시지와 스택을 스크럽, 여부 또는 <code>forwardLogs</code>은에:</p>
<table>
<thead>
<tr>
<th><code>redaction</code> 필드</th>
<th>타입</th>
<th>기본값</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>enabled</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>모든 것에 스크럽을 수 있습니다.</td>
</tr>
<tr>
<td><code>useDefaultPatterns</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td><code>patterns</code>: 베어 토큰, JWT, AWS 키 에이즈, PEM 개인 키, URL의 암호 (<code>scheme://user:password@host</code>), <code>key=value</code> 비밀, 루언-무효 카드 번호. <code>patterns</code>로 도매를 교체하는 경우에만 무능합니다; 앞으로 로그에 대한 지원된 케이스가 사실이 없습니다.</td>
</tr>
<tr>
<td><code>patterns</code></td>
<td><code>RegExp[]</code></td>
<td>-</td>
<td>마스크에 추가 패턴, 비밀은 코드베이스의 방식에 모양 (내부 토큰 접두사, 고객 식별자). 항상 글로벌으로 적용되므로 경기는 라인의 첫 번째 발생에 제한되지 않습니다.</td>
</tr>
<tr>
<td><code>keys</code></td>
<td><code>string[]</code></td>
<td>-</td>
<td>값이 마스킹 outright (로그 속성, 캡처 헤더 및 바디, URL 쿼리 문자열), 내장 목록의 상단에 추가 키. 케이스에 민감한 경우와 <code>-</code>/<code>_</code>를 무시하는, 그래서 <code>apiKey</code>, <code>api_key</code>, <code>API-KEY</code>는 1개의 입장입니다.</td>
</tr>
<tr>
<td><code>replacement</code></td>
<td><code>string</code></td>
<td><code>'[REDACTED]'</code></td>
<td>모든 일치를 대체하는 텍스트.</td>
</tr>
</tbody></table>
<blockquote>
<p><code>forwardLogs</code>을 끄는 것도, SDK augments <code>ConsoleLogger</code>는 각 행이 추적 실행에 기록되어 추적 ID (<code>attachTraceIdToLogs</code>는 추적 상관 관계 참조)를 수행합니다. 로그인 콘텐츠가 어디에나 발송하지 않고 대쉬보드에서 추적을 통해 자신의 로그 집계를 숨길 수 있습니다. <a href="#/observability/sdk#trace-correlation">↗ Trace correlation</a></p>
</blockquote>
<h3 id="trace-correlation">Trace 상관관계</h3>
<p>이 <code>createObserveModule()</code>의 옵션도 있습니다. 요청이 추적 ID를 얻는 방법과 자신의 로그에서 표시하는 방법을 형성합니다.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { randomUUID } from 'node:crypto';

export const { ObserveModule, ObserveInstrument } = createObserveModule({
  traceIdKey: 'traceId',
  traceIdGenerator: (req: any) =&gt; req.headers['x-request-id'] ?? randomUUID(),
  attachTraceIdToLogs: true,
});</code></pre>
<table>
<thead>
<tr>
<th>옵션</th>
<th>타입</th>
<th>기본값</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>traceIdKey</code></td>
<td><code>string</code></td>
<td><code>'traceId'</code></td>
<td>요청 컨텍스트에서 추적 ID를 저장하는 데 사용되는 키는 <code>TracerService</code>을 통해 나중에 검색할 수 있습니다.</td>
</tr>
<tr>
<td><code>traceIdGenerator</code></td>
<td><code>(req: unknown) =&gt; string</code></td>
<td>잘 형성된 <code>x-request-id</code> (HTTP 헤더, 또는 마이크로서비스 패킷 메타데이터)를 채택하면 UUID v7</td>
<td>요청 당 추적 ID 생성. HTTP 요청 객체와 호출; 다른 프로토콜에 대한 그것은 전송 상황에 수신.</td>
</tr>
<tr>
<td><code>attachTraceIdToLogs</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Augments <code>ConsoleLogger</code>은 로그 메시지에 추적 ID를 포함, 그래서 로그는 <code>forwardLogs</code>없이 추적과 관련 될 수 있습니다. 기본 텍스트 형식에서 ID는 메시지 (<code>Trace ID: &lt;id&gt;</code>) 후 선을 종료합니다. <a href="#/application/logger#json-logging">JSON 로깅</a>으로 <code>traceId</code> 필드입니다. 추적 실행 밖에서 작성된 라인은 변경되지 않습니다.</td>
</tr>
</tbody></table>
<p>기본 발전기가 들어오는 <code>x-request-id</code>를 채택하기 때문에 HTTP 서비스의 체인은 이미 추가 구성없이 하나의 추적을 공유합니다. OpenTelemetry와 함께 장비 된 서비스는 대신 <code>traceparent</code>에서 추적을 전달합니다. <code>openTelemetry</code> 옵션은 <code>forRoot()</code>을 읽고 전송합니다. <a href="#/observability/opentelemetry#running-beside-opentelemetry">OpenTelemetry 옆에 실행</a>하십시오. 마이크로서비스 운송과 동일하게 적용됩니다. TCP 및 Redis는 <code>@nestjs/microservices</code> 12.0.4 이상, NATS, Kafka, RabbitMQ, MQTT 5 및 12.3.3 이상에서 gRPC에 적용됩니다. 이전 버전과 GraphQL의 주위에 전파는 몇 줄이 걸립니다 - 분산 된 추적을 참조하십시오. <a href="#/observability/distributed-tracing">↗ 분산 추적</a></p>
<h2 id="shaping-what-is-recorded">기록 된 것을 Shaping</h2>
<p>이 옵션은 SDK 레코드 (요청이 되었는지, 그것이 우려되는지)를 풍부하고 당신이 필요로하지 않는 것을 계속합니다.</p>
<h3 id="associating-users-with-telemetry">통신을 가진 Associating 사용자</h3>
<p><code>getUserId</code>은 수신 요청을 읽고 식별하는 모든 시스템을 <strong>사용자</strong> ID, 계정 ID 또는 10D-scoped ID에 사용하는 것을 반환합니다. 한 번 설정하고 사용자의 뷰는 자동으로 포뮬러를 볼 수 있습니다.</p>
<pre data-lang="typescript"><code>ObserveModule.forRoot({
  // ...
  http: {
    getUserId: (req) =&gt; req.user?.id ?? 'anonymous',
  },
});</code></pre>
<p>동일한 옵션은 <code>rpc</code> (운송 ID 및 <code>BaseRpcContext</code>), <code>grpc</code> (전화 객체 수신), <code>graphql</code> (GraphQL 컨텍스트 수신, HTTP 요청을 삽입하지 않고 작업) 및 <code>ws</code> ( 게이트웨이 메시지를 수신)에 따라 각각 HTTP 요청 대신 운송의 자체 컨텍스트를 읽습니다. 사용자 식별자가 선택되어 있는지: 한 번없이 트래픽은 여전히 사용자의 전망과 같은 곳에서 보여줍니다. 대쉬보드는 opaque 문자열로 식별자를 치료하고 이름을 또는 이메일로 해결하지 못하게 합니다. 개인적으로 식별하는 모든 내부 ID를 선호합니다.</p>
<h3 id="tags-and-custom-attributes">태그와 사용자 정의 속성</h3>
<p><code>http</code>, <code>rpc</code>, <code>grpc</code>, <code>graphql</code> 및 <code>jobs</code>는 각 요청마다 자신의 데이터를 첨부하는 동일한 두 가지 옵션을 허용합니다.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>Applies</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>tags</code></td>
<td>동일한 정적 <code>Record&lt;string, string&gt;</code>을 각 요청에</td>
<td>관찰에 전송. 전화 당 다를 수 없는 상수, 예를 들어, <code>project</code>, <code>env</code>, <code>region</code>.</td>
</tr>
<tr>
<td><code>setAttributes</code></td>
<td>요청/call/job의 기능, 키값 쌍을 돌려</td>
<td>애플리케이션에서 Kept. per-call에 대한 귀하의 코드를 읽고 나중에, 예를 들어, tenant id, 기능 플래그.</td>
</tr>
</tbody></table>
<pre data-lang="typescript"><code>ObserveModule.forRoot({
  // ...
  http: {
    tags: { project: 'cats-app', env: process.env.NODE_ENV ?? 'development' },
    setAttributes: (req) =&gt; ({ tenantId: req.headers['x-tenant-id'] }),
  },
  jobs: {
    setAttributes: (job) =&gt; ({ queueName: job.queueName, jobName: job.name }),
  },
});</code></pre>
<p><code>tags</code>은 <code>tags</code>로 표시된 결과 요청 또는 작업에 표시되며, 상세 페이지에서 검색할 수 있으며 볼 수 있습니다.</p>
<p><code>setAttributes</code> 값은 Observe로 보내지 않으며 대쉬보드에 표시되지 않습니다. 각 호출이 시작되면, 요청 된 속성에 기록되어, <code>setAttribute()</code>를 호출하는 것과 같은 각 키에 대해 직접, 그래서 호출 할 수 있는 코드 처리는 getAttribute ()로 읽을 수 있습니다. 함수는 어떤 수송이 있는지 수신합니다. <code>http</code>, 수송 ID 및 <code>BaseRpcContext</code>에 대한 요청은 <code>grpc</code>의 콜 오브젝트, <code>graphql</code>에 대한 해결 정보 및 GraphQL 컨텍스트, 그리고 <code>{ queueName, name, id }</code> 작업에 대한. <a href="#/observability/manual-instrumentation#request-scoped-attributes">↗ request-scoped attributes</a></p>
<p><code>traceIdKey</code>과 같은 키는, 또는 SDK의 자체 <code>#</code>-prefixed 키 중 하나처럼, 경고로 왼쪽, 그래서 요청은 자신의 추적 ID를 선택할 수 없습니다.</p>
<p>대시보드의 대시값을 볼 수 있도록 <code>TracerService</code>(Environmentation)을 가진 스팬에 태그로 추가합니다. <a href="#/observability/manual-instrumentation">↗ 수동 계측</a></p>
<pre data-lang="typescript"><code>const span = await this.tracerService.activeSpan();
span.addTags({ tenantId: String(this.tracerService.getAttribute('tenantId')) });</code></pre>
<blockquote>
<p><strong>Hint</strong> A GraphQL 서버는 보통 HTTP 엔드포인트이므로 요청은 이미 <code>http</code> 옵션에 따라 다릅니다. <code>http.ignore</code>는 GraphQL 레이어가 참조하기 전에 요청을 삭제하고 <code>http.getUserId</code>는 HTTP를 통해 쿼리에 대한 사용자를 공급합니다. <code>graphql</code> 블록은 해결자 당 작업 당, 하자 요청 내부에서 일어나는 것을 조정하고, <code>graphql.getUserId</code>는 이미 WebSocket에 가입과 같은 HTTP 추적 내부에없는 운영에만 상담됩니다.</p>
</blockquote>
<h3 id="ignoring-noisy-operations">아이 들의 작업</h3>
<p>모든 상행 수송 블록 (<code>http</code>, <code>rpc</code>, <code>grpc</code>, <code>graphql</code> 및 <code>ws</code>)은 상태 검사 엔드 포인트, 내부 프로브 또는 추적 가치가없는 다른 어떤 다른 사람과 일치하기 위해 계측을 완전히 건너 <code>ignore</code> 옵션이 있습니다.</p>
<pre data-lang="typescript"><code>ObserveModule.forRoot({
  // ...
  http: {
    ignore: ['/health', { method: 'GET', path: /^\\/internal\\// }],
  },
  rpc: {
    ignore: (transportId, ctx) =&gt;
      ctx instanceof TcpContext &amp;&amp; ctx.getPattern() === 'ping',
  },
  grpc: {
    ignore: (call) =&gt; call.path.endsWith('/Health/Check'),
  },
  graphql: {
    ignore: (info) =&gt; info.fieldName === 'healthcheck',
  },
});</code></pre>
<p><code>http.ignore</code>는 경로의 배열을 받아들입니다, <code>{ method, path }</code> 쌍 (<code>path</code>는 문자열 또는 <code>RegExp</code>일 수 있습니다), 및 일반 <code>RegExp</code>s 또는 요청에 따라 단일 사전 함수. <code>rpc.ignore</code>, <code>grpc.ignore</code> 및 <code>graphql.ignore</code>은 운송의 자체 컨텍스트 (<code>@nestjs/microservices</code> 운송 ID 및 <code>BaseRpcContext</code>, gRPC 통화 객체 및 GraphQL은 각각 정보를 해결합니다)를 미리 결정합니다. GraphQL 필드 이름 일치는 필드 리드, 그 필드뿐만 아니라 전체 작동을 건너 뛰고 있습니다. 작업은 최종적으로 측정되므로 추적 또는 아닙니다.</p>
<p><code>ignore</code>은 모든 곳에서 생성되는 원격 측정을 중지합니다. 대쉬보드의 서빙 컨트롤 드롭 필터는 다른 도구입니다. 그들은 이미 생성 된 이벤트를 ingestion에서 청구 된 볼륨을 줄이기 위해 버려. <code>ignore</code>을 사용하면 추적을 할 수 없게 할 때, 드롭 필터를 사용하여 SDK를 이미 생성하는 데이터에 비용을 조정 할 때 사용합니다.</p>
<p><code>http</code>은 <code>queryParamsObfuscateRegex</code>, <code>RegExp</code>를 추가적으로 전송하기 전에 민감한 쿼리 문자열 값을 마스크합니다. 항상 잘 알려진 민감한 매개 변수 (<code>token</code>, <code>password</code>, <code>code</code>, <code>signature</code> 등)를 마스크 내장 반응의 상단에 적용됩니다.</p>
<h3 id="trace-sampling-and-batching">Trace 샘플링 및 일괄 처리 설명.</h3>
<pre data-lang="typescript"><code>ObserveModule.forRoot({
  // ...
  tracesSampleRate: 0.25,
  maxTracesPerBatch: 1000,
  flushInterval: 5000,
});</code></pre>
<table>
<thead>
<tr>
<th>옵션</th>
<th>타입</th>
<th>기본값</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>tracesSampleRate</code></td>
<td><code>number | ((protocol: 'http' | 'rpc' | 'grpc' | 'graphql' | 'ws', attributes) =&gt; boolean)</code></td>
<td><code>1.0</code></td>
<td>추적의 분수 전송, 또는 추적 결정에 대 한 사전. <code>0</code>는 모든 것을 전달 하지 않고 <code>() =&gt; false</code>를 전달; <code>1.0</code>는 모든 전송; <code>0.1</code>는 1<code>0</code>%.</td>
</tr>
<tr>
<td><code>maxTracesPerBatch</code></td>
<td><code>number</code></td>
<td><code>1000</code></td>
<td>많은 추적이 일괄 처리 당 나가는지, 높 점성 신청에 양을 경계하기 위하여 모자를 씌웁니다.</td>
</tr>
<tr>
<td><code>flushInterval</code></td>
<td><code>number</code> (ms)</td>
<td><code>5000</code></td>
<td>자주 SDK 배치 및 수집 추적을 보낼 수 있습니다.</td>
</tr>
</tbody></table>
<p>텔레메틱은 프로세스에 버퍼링되며 각 요청으로 인라인보다 플러시 간격에 배송됩니다. 여기에서 샘플링은 SDK가 생성된 것을 결정합니다. 대쉬보드의 per-project 지출 제어 (스팬 샘플링, 레이트 캡, 드롭 필터) 이미 전송 된 것에 행동하고, 당신은 redeploy 없이 그들을 바꿀 수 있습니다.</p>
<h2 id="declaring-objectives-in-code">코드의 객관적 선언</h2>
<p><code>@Objective()</code>는 handler 옆에 어떤 경로가 약속하는지, 관찰은 각 약속을 <a href="#/observability/dashboard#slos">SLO</a>로 전환합니다. 목적은 서면, 검토, 및 경로로 버전화, 같은 변화에서:</p>
<pre data-lang="typescript"><code>import { Objective } from '@nestjs/observe';

@Controller('orders')
export class OrdersController {
  @Post()
  @Objective({ availability: 99.9, latency: { underMs: 300, target: 99 } })
  create(@Body() dto: CreateOrderDto) {
    return this.ordersService.create(dto);
  }
}</code></pre>
<table>
<thead>
<tr>
<th>옵션</th>
<th>어떤 약속</th>
</tr>
</thead>
<tbody><tr>
<td><code>availability</code></td>
<td>이 요청의 비율은 unhandled 오류로 실패하지 않습니다 - <code>99.9</code> 3 개의 9s.</td>
</tr>
<tr>
<td><code>latency</code></td>
<td><code>{ underMs, target }</code>: <code>underMs</code> 밀리 초 미만의 요청에 따라 <code>target</code> %의 요청 마감.</td>
</tr>
<tr>
<td><code>windowDays</code></td>
<td>롤링 창은 이상 심사 : 7, 14, 28 (기본값) 또는 30 일.</td>
</tr>
<tr>
<td><code>name</code></td>
<td>대시보드가 경로 대신, 그리고 약속을 호출하는 것.</td>
</tr>
</tbody></table>
<p>대상은 90에서 99.999로 실행되며 핸들러는 10 <code>@Objective()</code>로 이동할 수 있습니다. 그 경계 이외의 모든 것은 로그아웃되고 애플리케이션이 시작될 때 남깁니다. 각 약속은 SLO가되고 애플리케이션에 따라 핸들러가 역할을하고, 한 번의 경로가 트래픽을 가지고 있다고합니다. 그 다음 코드에서 그것을 소유: 대상을 변경, 창, 또는 이름과 배치, 그리고 같은 SLO 이동. 대쉬보드는 코드에 SLO를 선언하고 편집하지 않으며, 데코레이터가 장소에 있기 때문에, SDK가 매 경로의 목표 시간을 넓히기 때문에, 마지막으로 삭제하지 않습니다. 은퇴하기 위해, 데코레이터를 제거, 다음 SLO를 삭제. SLOs는 (Scale 또는 Enterprise); 다른 계획에는 선언이 전송되고 무시됩니다.</p>
<h2 id="full-configuration-reference">전체 구성 참조</h2>
<p>한 눈에 모든 옵션. <code>createObserveModule()</code> 아래에 나열된 옵션은 거기 설정해야 합니다. 다른 모든 것은 <code>forRoot()</code> / <code>forRootAsync()</code>로 이동합니다.</p>
<table>
<thead>
<tr>
<th>어디</th>
<th>옵션</th>
<th>제품정보</th>
</tr>
</thead>
<tbody><tr>
<td><code>createObserveModule()</code></td>
<td><code>sourceContext</code></td>
<td>오류 스택 프레임에 첨부 소스 라인</td>
</tr>
<tr>
<td><code>createObserveModule()</code></td>
<td><code>traceIdKey</code></td>
<td>Context 키에 추적 ID가 저장됩니다.</td>
</tr>
<tr>
<td><code>createObserveModule()</code></td>
<td><code>traceIdGenerator</code></td>
<td>각 요청이 추적 ID를 얻는 방법</td>
</tr>
<tr>
<td><code>createObserveModule()</code></td>
<td><code>attachTraceIdToLogs</code></td>
<td><code>ConsoleLogger</code> 출력에 추적 ID를 추가합니다.</td>
</tr>
<tr>
<td><code>createObserveModule()</code></td>
<td><code>skipInstrumentation</code></td>
<td>기기에서 프로바이더 인스턴스를 제외하는 것</td>
</tr>
<tr>
<td><code>forRoot()</code></td>
<td><code>appKey</code>, <code>appSecret</code></td>
<td>Project API 키 쌍 (또는 <code>OBSERVE_APP_KEY</code>, <code>OBSERVE_APP_SECRET</code>)</td>
</tr>
<tr>
<td><code>forRoot()</code></td>
<td><code>endpoint</code></td>
<td>수집가 기본 URL (또는 <code>OBSERVE_ENDPOINT</code>)</td>
</tr>
<tr>
<td><code>forRoot()</code></td>
<td><code>enabled</code></td>
<td><code>false</code> 레코드 및 배포 및 CI에 대한 아무것도 전송</td>
</tr>
<tr>
<td><code>forRoot()</code></td>
<td><code>serviceId</code>, <code>serviceVersion</code></td>
<td>응용 및 릴리즈 정체성 (출시 해제시 인페리)</td>
</tr>
<tr>
<td><code>forRoot()</code></td>
<td><code>http</code>, <code>rpc</code>, <code>grpc</code>, <code>graphql</code></td>
<td>Per-transport <code>tags</code>, <code>setAttributes</code>, <code>getUserId</code>, <code>ignore</code></td>
</tr>
<tr>
<td><code>forRoot()</code></td>
<td><code>jobs</code></td>
<td>큐 및 예약 된 작업에 대한 <code>tags</code> 및 <code>setAttributes</code></td>
</tr>
<tr>
<td><code>forRoot()</code></td>
<td><code>http.queryParamsObfuscateRegex</code></td>
<td>Mask 민감한 쿼리 문자열 값</td>
</tr>
<tr>
<td><code>forRoot()</code></td>
<td><code>http.capture</code></td>
<td>실패하고 느린 요청을 위해 기록된 헤더 (그리고 선택적으로 몸)</td>
</tr>
<tr>
<td><code>forRoot()</code></td>
<td><code>outgoing</code></td>
<td>데이터베이스 쿼리 및 아웃 바운드 HTTP 스팬; 모델 호출 <code>outgoing.llm</code></td>
</tr>
<tr>
<td><code>forRoot()</code></td>
<td><code>openTelemetry</code></td>
<td>W3C <code>traceparent</code> 에서, OpenTelemetry SDK 옆에</td>
</tr>
<tr>
<td><code>forRoot()</code></td>
<td><code>otlp</code></td>
<td>OTLP를 OpenTelemetry 백엔드에 내보내기</td>
</tr>
<tr>
<td><code>forRoot()</code></td>
<td><code>ws</code></td>
<td>WebSocket Gateway <code>tags</code>, <code>setAttributes</code>, <code>getUserId</code>, <code>ignore</code></td>
</tr>
<tr>
<td><code>forRoot()</code></td>
<td><code>runtimeMetrics</code>, <code>runtimeMetricsInterval</code></td>
<td>Profiler 표본과 heartbeat</td>
</tr>
<tr>
<td><code>forRoot()</code></td>
<td><code>forwardLogs</code>, <code>redaction</code></td>
<td>Logs 스트리밍 및 스크럽</td>
</tr>
<tr>
<td><code>forRoot()</code></td>
<td><code>tracesSampleRate</code></td>
<td>추적의 Fraction (또는 predicate)</td>
</tr>
<tr>
<td><code>forRoot()</code></td>
<td><code>maxTracesPerBatch</code>, <code>flushInterval</code></td>
<td>Batching</td>
</tr>
<tr>
<td><code>forRoot()</code></td>
<td><code>spanCollapse</code></td>
<td>반복된 sibling 경간 (기본값 임계값 <code>20</code>, 가장 느린 <code>3</code>)</td>
</tr>
<tr>
<td><code>forRoot()</code></td>
<td><code>shutdownFlushTimeout</code></td>
<td>신청이 최종 전송을 기다리는 방법 (기본값 <code>2000</code> ms)</td>
</tr>
<tr>
<td><code>forRoot()</code></td>
<td><code>debug</code></td>
<td>SDK 진단</td>
</tr>
</tbody></table>
<h2 id="where-to-go-next">다음으로 갈 곳</h2>
<ul>
<li><a href="#/observability/manual-instrumentation">수동 계측</a> - 자신의 스팬을 추가, 핸들 오류 캡처, 요청-경로 속성을 첨부, 및 사용자 정의 미터를보고.</li>
<li>분산된 추적 - HTTP, gRPC, microservice 수송, 그리고 GraphQL를 통해 하나의 추적을 유지. <a href="#/observability/distributed-tracing">↗ 분산 추적</a></li>
<li><a href="#/observability/dashboard">Dashboard</a> - SDK가 실행되면 보여주는 것은 무엇이며, 각 다른 레이아웃이 다시 나타낸다.</li>
</ul>
`,
  en: `<p>The <code>@nestjs/observe</code> SDK is what gets your application's requests, jobs, errors, logs, and traces into your <a href="https://www.observe.nestjs.com/" title="NestJS Observe">NestJS Observe</a> dashboard. It hooks into Nest's own request lifecycle - controllers, interceptors, resolvers, queue consumers - rather than bolting a generic Node.js agent onto the process, so most of what shows up in the dashboard needs no manual span wiring.</p>
<blockquote>
<p><strong>Hint</strong> Not sure it is worth the setup yet? The <a href="https://www.observe-demo.nestjs.com/dashboard" title="NestJS Observe live demo">live demo</a> shows what this instrumentation produces - traces, waterfalls, errors and jobs from a busy service - without installing anything.</p>
</blockquote>
<h2 id="installation">Installation</h2>
<p>There are two ways to set up the SDK: one command that does it for you, or the same steps by hand.</p>
<p><strong>With one command.</strong> Run the following in your project's directory:</p>
<pre data-lang="bash"><code>$ npx @nestjs/observe link</code></pre>
<p>The command prints an eight-letter code. Type it at <a href="https://www.observe.nestjs.com/link" title="Link a project to NestJS Observe">observe.nestjs.com/link</a>, signing up first if you don't have an account, and approve. The command then writes the project's key pair into <code>.env</code> as <code>OBSERVE_APP_KEY</code> and <code>OBSERVE_APP_SECRET</code>, git-ignores <code>.env</code>, and adds <code>--env-file .env</code> to every script that runs <code>nest start</code> (<code>start</code>, <code>start:dev</code>, and <code>start:debug</code> in a <code>nest new</code> project).</p>
<p>If the application doesn't use the SDK yet, the command also installs <code>@nestjs/observe</code> with your package manager and makes the three edits from the <a href="#/observability/sdk#quick-start">Quick start</a> below for you. It tells you so before you approve. See <a href="#/observability/sdk#linking-from-the-terminal">Linking from the terminal</a> for exactly what it changes.</p>
<blockquote>
<p><strong>Warning</strong> The SDK requires <code>@nestjs/core</code> v11.1.4 or later (it relies on the <code>instrument</code> application option introduced in that release), and <code>@nestjs/graphql</code> v13.4.4 or later if your application uses GraphQL. Earlier versions lack the hooks the SDK needs.</p>
</blockquote>
<p><strong>By hand.</strong> Install the SDK:</p>
<pre data-lang="bash"><code>$ npm i @nestjs/observe</code></pre>
<p>Then make the three edits from the <a href="#/observability/sdk#quick-start">Quick start</a> below, generate an API key on your project's <strong>API Keys</strong> page (see <a href="#/observability/overview#first-project">First project</a>), and set the key pair as <code>OBSERVE_APP_KEY</code> and <code>OBSERVE_APP_SECRET</code>. This is also the way to go wherever the command leaves the wiring to you.</p>
<h2 id="quick-start">Quick start</h2>
<p>The integration takes three steps. First, call <code>createObserveModule()</code> once, typically in <code>app.module.ts</code> or another root-level file. It returns a matched pair - a Nest module and an <code>instrument</code> hook - bound to the same configuration:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY!,
      appSecret: process.env.OBSERVE_APP_SECRET!,
      serviceId: 'cats-app',
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}</code></pre>
<p>Second, import <code>ObserveModule.forRoot()</code> into your root module with at least a <code>serviceId</code> (shown above). Third, pass <code>ObserveInstrument</code> to <code>NestFactory.create()</code> so the SDK attaches to the application before it starts handling traffic:</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<blockquote>
<p><strong>Fastify</strong> With <code>FastifyAdapter</code> (or any explicit adapter), the adapter takes the second argument, so the application options - and therefore <code>instrument</code> - move to the <strong>third</strong>:</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create&lt;NestFastifyApplication&gt;(
  AppModule,
  new FastifyAdapter(),
  { instrument: ObserveInstrument },
);</code></pre>
<p>Passing the options object as the second argument alongside an adapter silently drops them, and the SDK never attaches.</p>
</blockquote>
<p>That completes the integration. Once the application receives traffic, requests, errors, and traces appear in your project's dashboard within moments, with no exporter to configure and no schema to design. The same <code>instrument</code> option is accepted by <code>NestFactory.createMicroservice()</code> and <code>NestFactory.createApplicationContext()</code>, so workers and standalone applications are instrumented the same way.</p>
<blockquote>
<p><strong>Hint</strong> <code>createObserveModule()</code> itself takes an options object that controls how trace ids are generated, how error source context is captured, and which providers are instrumented - see <a href="#/observability/sdk#trace-correlation">Trace correlation</a> and <a href="#/observability/sdk#error-source-context">Error source context</a> below. Everything else is configured through <code>ObserveModule.forRoot()</code>.</p>
</blockquote>
<h2 id="configuring-the-module">Configuring the module</h2>
<p>Beyond the credentials in the quick start, these options decide how the SDK identifies your application, where it sends what it records, and how much it tells you about itself.</p>
<h3 id="authenticating-and-identifying-the-application">Authenticating and identifying the application</h3>
<pre data-lang="typescript"><code>ObserveModule.forRoot({
  appKey: process.env.OBSERVE_APP_KEY!,
  appSecret: process.env.OBSERVE_APP_SECRET!,
  serviceId: 'cats-app',
});</code></pre>
<table>
<thead>
<tr>
<th>Option</th>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>appKey</code></td>
<td><code>string</code></td>
<td>required</td>
<td>Written into <code>.env</code> as <code>OBSERVE_APP_KEY</code> by <code>npx @nestjs/observe link</code>, or generated from your project's <strong>API Keys</strong> page - see <a href="#/observability/overview#first-project">First project</a>. Keep it out of source control.</td>
</tr>
<tr>
<td><code>appSecret</code></td>
<td><code>string</code></td>
<td>required</td>
<td>Issued alongside <code>appKey</code>, the same way, and written as <code>OBSERVE_APP_SECRET</code>. Keep it out of source control.</td>
</tr>
<tr>
<td><code>serviceId</code></td>
<td><code>string</code></td>
<td>required</td>
<td>Identifies this application in your dashboard. If you run multiple instances of the same service, use a value unique per instance (hostname, container id) to tell them apart in the Profiler.</td>
</tr>
<tr>
<td><code>serviceVersion</code></td>
<td><code>string | false</code></td>
<td>inferred</td>
<td>Identifies the deployment - a semantic version, a commit hash, or any other identifier, at most 50 characters. When it isn't set, the SDK infers it at startup (see below); <code>false</code> reports none.</td>
</tr>
</tbody></table>
<p>Every request and job records the release that served it, which is what powers the <strong>Releases</strong> view: each version compared against the one before it, and a <a href="#/observability/dashboard#releases-and-their-verdicts">verdict</a> on what it changed. You usually don't need to set <code>serviceVersion</code>. When it isn't set, the SDK infers the release when the application starts, from the first of these that has one:</p>
<ol>
<li><strong><code>OBSERVE_SERVICE_VERSION</code></strong> in the environment, for a deploy that wants to be explicit without touching code.</li>
<li><strong>The commit your platform or CI exposes at runtime</strong>: Vercel, Render, Railway, Heroku (with dyno metadata), Coolify, and Dokku, or GitHub Actions, GitLab CI, Bitbucket Pipelines, CircleCI, Buildkite, Azure Pipelines, and AWS CodeBuild for an application a CI job boots. <code>GIT_COMMIT_SHA</code>, <code>GIT_COMMIT</code>, <code>GIT_SHA</code>, <code>COMMIT_SHA</code>, and <code>SOURCE_VERSION</code> are read too.</li>
<li><strong>The commit checked out where the process runs</strong>, read from the repository's <code>.git</code>.</li>
<li><strong>The revision a container platform names each deploy by</strong>: Cloud Run's <code>K_REVISION</code>, Azure Container Apps' <code>CONTAINER_APP_REVISION</code>.</li>
</ol>
<p>A container image built by your own pipeline usually carries none of these, since the build excludes <code>.git</code> and CI variables don't survive into the image. Hand it the commit at build time:</p>
<pre data-lang="bash"><code>$ docker build --build-arg GIT_SHA=$(git rev-parse HEAD) .</code></pre>
<p>with <code>ARG GIT_SHA</code> and <code>ENV OBSERVE_SERVICE_VERSION=$GIT_SHA</code> in the Dockerfile. A <code>serviceVersion</code> you pass yourself wins over all of the above. An inferred commit is reported in full, as <code>git rev-parse HEAD</code> prints it, and the dashboard shortens it for display; that full form is also what to pass as <code>fixedInVersion</code> when resolving an issue.</p>
<figure><img alt="Releases" loading="lazy" src="https://www.observe.nestjs.com/docs/sdk/deployments.webp"/></figure>
<h3 id="linking-from-the-terminal">Linking from the terminal</h3>
<p><code>npx @nestjs/observe link</code> puts a key pair on a developer's machine without copying a secret out of the browser, and sets the SDK up in an application that doesn't use it yet. Run it in the project's directory (the one with <code>package.json</code>), or point it there with <code>--cwd &lt;dir&gt;</code>:</p>
<ol>
<li>It prints an eight-letter code, such as <code>BCDF-GHJK</code>, and opens <a href="https://www.observe.nestjs.com/link" title="Link a project to NestJS Observe">observe.nestjs.com/link</a> in your browser. With <code>--no-browser</code>, in CI, or without a terminal, it only prints the address. The code expires after 15 minutes. If the application doesn't use the SDK yet, the command also says, below the code, that it will install and wire it once you approve.</li>
<li>Type the code on that page. If you don't have an account yet, you sign up first; if you're signed out, you sign in. Either way, you come back to the code afterwards.</li>
<li>Check the request: the page shows the hostname of the machine and the package name the command sent. Then choose where the key goes. The page proposes your newest project, and in it the application named after your package, or a new application if there isn't one yet. You can change both, including to a new project.</li>
<li>Approve. The dashboard issues a new API key for that application, and the command writes it into the project.</li>
</ol>
<p>In every project, the command changes up to three files:</p>
<ul>
<li><strong><code>.env</code></strong> receives <code>OBSERVE_APP_KEY</code> and <code>OBSERVE_APP_SECRET</code>, single-quoted, replacing an earlier pair and leaving every other line as it was. A new <code>.env</code> is created readable only by you. The quotes are deliberate: a key or secret can contain <code>$</code> and <code>&amp;</code>, which <code>dotenv-expand</code> (or <code>ConfigModule</code> with <code>expandVariables</code>) would rewrite, and at which a shell sourcing the file would stop.</li>
<li><strong><code>.gitignore</code></strong> gets a <code>.env</code> entry, unless the file is already ignored (as it is in a project generated by <code>nest new</code>).</li>
<li><strong><code>package.json</code></strong>: every script whose command begins with <code>nest start</code> gets <code>--env-file .env</code>: <code>start</code>, <code>start:dev</code>, and <code>start:debug</code> in a project generated by <code>nest new</code>, and a monorepo's per-application scripts as well. Scripts that already pass an env file are left alone, and so is <code>start:prod</code> (<code>node dist/main</code>). A <code>start</code> or <code>start:dev</code> script that starts the application some other way is left alone too, but the command names it, so you can load <code>.env</code> there yourself (for example, with <code>node --env-file=.env</code>).</li>
</ul>
<p>In an application that doesn't use the SDK yet (no source file imports <code>@nestjs/observe</code>), the command also sets the SDK up, the way <code>nest new</code> does:</p>
<ul>
<li><strong>The SDK</strong> is installed at the command's own version (<code>@nestjs/observe@^0.3.16</code> from 0.3.16). The command uses the package manager that the project's lockfile belongs to (pnpm, Yarn, Bun, or npm), looking up to the repository's root, so that a package in a workspace finds the root's lockfile. Without a lockfile, it uses the one named by the <code>packageManager</code> field in <code>package.json</code>, and npm otherwise. An <code>@nestjs/observe</code> that is already installed but older than the command is upgraded the same way. In that case, run <code>npx @nestjs/observe@latest link</code>, because plain <code>npx</code> runs the version installed in the project.</li>
<li><strong>The root module</strong>, the one <code>main.ts</code> passes to <code>NestFactory.create()</code> (found by following its import), gets the <code>createObserveModule()</code> call, and <code>ObserveModule.forRoot()</code> as the first entry of its <code>imports</code>. The options read the key pair from <code>OBSERVE_APP_KEY</code> and <code>OBSERVE_APP_SECRET</code>, and set <code>serviceId</code> to the name of the application you approved, lower-cased, with spaces turned into dashes and any other punctuation dropped (<code>Cats API</code> becomes <code>cats-api</code>).</li>
<li><strong><code>main.ts</code></strong> passes <code>instrument: ObserveInstrument</code> to <code>NestFactory.create()</code>, inside its options object, or as a new options argument if there is none.</li>
</ul>
<p>The edits follow each file's quotes, semicolons, and indentation, and either both files change or neither does. The command lists them, so you can review them with <code>git diff</code>.</p>
<p>In some projects, the command leaves the wiring to you and prints why; the <a href="#/observability/sdk#quick-start">Quick start</a> shows the edits to make. It does so in a workspace with several applications (the key belongs to one of them), in a JavaScript project, and wherever it can't edit the code safely, for example when <code>main.ts</code> imports the root module through a path alias rather than a relative path, when <code>imports</code> isn't a plain array, or when an <code>instrument</code> option is already passed. If the installation fails, the command prints the install command for you to run yourself, and leaves the wiring to you as well.</p>
<p>Before it asks for a code, the command turns away a project that it would have to install the SDK in but that has no <code>@nestjs/core</code>, or runs a NestJS version older than 11.</p>
<p>Nothing is written until the key arrives, so a denied, expired, or interrupted link leaves the project unchanged.</p>
<blockquote>
<p><strong>Warning</strong> Approve only a code you started yourself, and only when it matches your terminal. The code is typed rather than carried in a URL so that nobody can send you a link that approves a key for them.</p>
</blockquote>
<p>The key appears on the project's <strong>API Keys</strong> page like any other, named <code>CLI</code> followed by the time it was issued, and expires after a year; run the command again for a new one. <code>.env</code> stays on the machine that ran the command, so each teammate (or each additional machine) runs <code>npx @nestjs/observe link</code> as well and gets a key of its own for the same application.</p>
<h3 id="reading-the-key-pair-from-the-environment">Reading the key pair from the environment</h3>
<p>When <code>appKey</code> or <code>appSecret</code> is unset or empty, or still holds the placeholder that <code>nest new</code> generates (<code>'YOUR_APP_KEY'</code> and <code>'YOUR_APP_SECRET'</code>), <code>ObserveModule</code> reads <code>OBSERVE_APP_KEY</code> or <code>OBSERVE_APP_SECRET</code> from the environment instead. This is what lets a project generated with Observe report once it's linked, without any change to <code>AppModule</code>. A value you pass yourself always wins, and the same fallback applies to the options that <code>forRootAsync()</code> resolves.</p>
<p>The variables are read when the options are resolved (for <code>forRoot()</code>, when the <code>AppModule</code> file is imported), so they must already be in <code>process.env</code> at that point. The <code>--env-file</code> flag loads them before any module runs.</p>
<p>In production, set <code>OBSERVE_APP_KEY</code> and <code>OBSERVE_APP_SECRET</code> in the environment (your platform's secrets or environment settings) rather than shipping <code>.env</code>. A project generated by <code>nest new</code> runs <code>node dist/main</code> for <code>start:prod</code>, which doesn't load <code>.env</code> anyway, and <code>nest start</code> skips an <code>--env-file</code> that doesn't exist, so a fresh clone or a CI run without <code>.env</code> still starts. Give production a key of its own from the project's <strong>API Keys</strong> page, so revoking a development key never stops it from reporting.</p>
<blockquote>
<p><strong>Hint</strong> The <code>link</code> command and the environment fallback require <code>@nestjs/observe</code> 0.3.15 or later. Installing and wiring the SDK into an application that doesn't use it yet requires 0.3.16 or later.</p>
</blockquote>
<h3 id="turning-the-sdk-off-outside-production">Turning the SDK off outside production</h3>
<p>To keep an environment from reporting - local development, a CI run - keep <code>ObserveModule</code> imported and switch it off with <code>enabled</code>, rather than passing fake credentials, which are sent and refused:</p>
<pre data-lang="typescript"><code>ObserveModule.forRoot({
  enabled: process.env.NODE_ENV === 'production',
  appKey: process.env.OBSERVE_APP_KEY ?? '',
  appSecret: process.env.OBSERVE_APP_SECRET ?? '',
  serviceId: 'cats-app',
});</code></pre>
<p><code>enabled: false</code> records and sends nothing - no traces, runtime metrics, or logs, and no request to any collector - and needs no credentials. The module stays in place, so <code>TracerService</code> can still be injected and calling it is harmless. Leaving the credentials unset also sends nothing, but logs a warning at every start, since in production that usually means the environment variables never reached the process. <code>enabled</code> requires <code>@nestjs/observe</code> 0.3.13 or later.</p>
<h3 id="asynchronous-configuration">Asynchronous configuration</h3>
<p>When the credentials come from a configuration provider rather than directly from <code>process.env</code>, use <code>forRootAsync()</code>. It accepts the same <code>useFactory</code>/<code>inject</code>, <code>useClass</code>, and <code>useExisting</code> shapes as every other Nest dynamic module (a class implements <code>ObserveOptionsFactory</code> with a <code>createObserveOptions()</code> method), plus <code>extraProviders</code> and <code>global</code>:</p>
<pre data-lang='typescript title="app.module.ts"'><code>ObserveModule.forRootAsync({
  imports: [ConfigModule],
  inject: [ConfigService],
  useFactory: (config: ConfigService) =&gt; ({
    appKey: config.getOrThrow('OBSERVE_APP_KEY'),
    appSecret: config.getOrThrow('OBSERVE_APP_SECRET'),
    serviceId: config.get('SERVICE_ID', 'cats-app'),
    serviceVersion: config.get('GIT_SHA'),
  }),
});</code></pre>
<h3 id="collector-endpoint">Collector endpoint</h3>
<pre data-lang="typescript"><code>ObserveModule.forRoot({
  // ...
  endpoint: 'https://observe-api.nestjs.com',
});</code></pre>
<p><code>endpoint</code> (default <code>'https://observe-api.nestjs.com'</code>) is the base URL of the collector. Telemetry and profiles share it, so the two can never point at different places. To override it without touching the config, set the <code>OBSERVE_ENDPOINT</code> environment variable. NestJS Observe is a hosted service and <code>observe-api.nestjs.com</code> is the only collector it runs; change the endpoint when your traffic has to leave through a forwarding proxy, or to point a test environment at a stub that accepts the batches.</p>
<h3 id="debugging-the-sdk-itself">Debugging the SDK itself</h3>
<pre data-lang="typescript"><code>ObserveModule.forRoot({
  // ...
  debug: true,
});</code></pre>
<p><code>debug</code> (default <code>false</code>) logs additional diagnostic information from the SDK to the console. Use it while getting instrumentation working, and turn it off in production.</p>
<h3 id="shutdown">Shutdown</h3>
<p>When the application closes - <code>app.close()</code>, or a <code>SIGTERM</code> once <code>app.enableShutdownHooks()</code> has been called - the SDK sends what it still holds before it stops: the requests and jobs that finished since the last batch, their errors, the log lines buffered before shutdown began, and a last runtime sample. It waits at most <code>shutdownFlushTimeout</code> (default <code>2000</code> ms) for the collector, then lets the application exit; <code>0</code> skips the final send.</p>
<p>Two things decide what makes it in:</p>
<ul>
<li><strong>Signals.</strong> Nest runs shutdown hooks on <code>SIGTERM</code> only if the application called <code>app.enableShutdownHooks()</code> at bootstrap. Without it, a deploy or a scale-in ends the process at once, and the last few seconds of telemetry are lost.</li>
<li><strong>Module order.</strong> Global modules shut down in reverse order of import. A job still running at shutdown is reported only if <code>ObserveModule</code> comes before <code>BullModule</code>, and before any module that registers a queue, in your root module's <code>imports</code>.</li>
</ul>
<p>In test suites that boot the application with real credentials, set <code>shutdownFlushTimeout: 0</code>, so every <code>app.close()</code> doesn't send that test's requests to your project or wait on a collector the test environment can't reach. The final send requires <code>@nestjs/observe</code> 0.3.10 or later.</p>
<h2 id="automatic-instrumentation">Automatic instrumentation</h2>
<p>Everything in this section is recorded without any code of your own; installing the SDK is enough. The options only narrow it or switch it off.</p>
<h3 id="database-queries-and-outbound-http">Database queries and outbound HTTP</h3>
<p>Since <code>@nestjs/observe</code> 0.3.0, database queries and outbound requests appear as spans with no configuration, nested under the method that made them. A slow repository call shows <em>which</em> statement it was waiting on.</p>
<figure><img alt="A query opened in the waterfall" loading="lazy" src="https://www.observe.nestjs.com/docs/telemetry/sql.webp"/></figure>
<p>Databases are instrumented at the driver rather than the ORM: <code>pg</code>, <code>mysql2</code>, <code>mssql</code>, and <code>mongodb</code> are detected if your application already depends on them, which covers TypeORM, MikroORM, Drizzle, Mongoose, Knex, Sequelize, and Prisma's driver adapters without naming any of them. SQL Server is the exception: <code>mssql</code> is what TypeORM and Prisma's SQL Server adapter run on, but Knex, Sequelize, and MikroORM talk to SQL Server through <code>tedious</code> directly, which isn't covered yet (nor is <code>mssql/msnodesqlv8</code>). ORMs that ship their own nested copy of a driver (MikroORM and Mongoose do, whenever versions disagree) are handled too. The driver's own housekeeping (connection handshakes, authentication, pings) is not recorded. A query span is labeled with its verb and table (<code>SELECT users</code>) and carries the statement with <strong>every literal removed</strong> - strings, numbers, <code>IN (...)</code> lists, and comments are replaced before the span leaves the process, and bound parameters are never read at all. Repeated queries under one parent fold into a single node with a count, so an N+1 reads as <code>SELECT order_items ×47</code> rather than 47 rows.</p>
<p>Other clients, Redis and Kafka among them, aren't instrumented at the library. A Nest application almost always registers them as providers, though - an <code>ioredis</code> client from a factory, a <code>ClientKafka</code> from <code>ClientsModule</code> - and the SDK records every provider's method calls: each call on the client is a span under the method that made it, and one that returns a promise, as <code>ioredis</code> commands do, is timed until it settles. A client created and called outside dependency injection isn't recorded.</p>
<p>Outbound HTTP is read from Node's own diagnostics channels, so <code>fetch</code>, <code>undici</code>, and everything built on <code>node:http</code> (axios, got, most SDKs) are covered with nothing patched. The span is labeled <code>GET api.example.com</code> and carries the URL with sensitive query parameters masked. The SDK also sends the current trace id as <code>x-request-id</code>, which makes <a href="#/observability/distributed-tracing#http-to-http">HTTP-to-HTTP tracing</a> automatic. With the <a href="#/observability/opentelemetry#running-beside-opentelemetry"><code>openTelemetry</code></a> option on, it sends a W3C <code>traceparent</code> as well: <code>http.traceContext: false</code> keeps that header off, and <code>propagateTraceId</code> decides where both headers go.</p>
<pre data-lang="typescript"><code>ObserveModule.forRoot({
  // ...
  outgoing: {
    database: true,
    http: {
      ignore: (url) =&gt; url.startsWith('https://internal-metrics.'),
      // Only forward the trace id to your own services
      propagateTraceId: (url) =&gt; url.includes('.svc.cluster.local'),
    },
  },
});</code></pre>
<p>Set <code>outgoing: false</code> to switch all of it off, or <code>database: false</code> / <code>http: false</code> individually.</p>
<blockquote>
<p><strong>Hint</strong> These spans are <strong>not billed</strong>. They are detail about a method span you already sent, so they don't count toward your Observability Events or your rate cap. A request that runs ten queries costs the same as before.</p>
</blockquote>
<h3 id="model-calls">Model calls</h3>
<p>Since <code>@nestjs/observe</code> 0.3.20, a <code>fetch</code> to a model provider also records what the call used on its outbound span: the model, the input, output, and cached input tokens the provider's response states, and, for a stream, the time to its first event. OpenAI, Azure OpenAI, Anthropic, Google Gemini and Vertex AI, Amazon Bedrock, Mistral, Groq, OpenRouter, Together AI, DeepSeek, xAI, Cohere, and Perplexity are recognized by host, so the official SDKs, the Vercel AI SDK, and LangChain are all covered without being named.</p>
<ul>
<li><strong>Read as the response passes through.</strong> The SDK reads the response at the pace your code does, streams included, and hands it on unchanged. A stream your code cancels is cancelled at the provider too.</li>
<li><strong>Prompts and completions are never sent.</strong> Only the model and the token counts leave the process.</li>
<li><strong><code>fetch</code> only.</strong> A call made through <code>node:http</code> - axios, or the AWS SDK's default client for Bedrock - keeps its ordinary outbound span without the model or tokens.</li>
</ul>
<p>A gateway in front of the providers (LiteLLM, Portkey, your own proxy) or a self-hosted model with an OpenAI-compatible API is added by host, and its calls are tagged with the provider <code>custom</code>. <code>outgoing: { llm: false }</code> stops reading model calls while keeping their plain spans:</p>
<pre data-lang="typescript"><code>ObserveModule.forRoot({
  // ...
  outgoing: {
    llm: { hosts: ['llm-gateway.internal:4000'] },
  },
});</code></pre>
<p>A <a href="#/observability/production-rules">production rule</a> can bound how many model calls a request makes.</p>
<h3 id="websocket-gateways">WebSocket gateways</h3>
<p>Messages handled by <code>@SubscribeMessage()</code> are reported as requests with the <code>ws</code> protocol and an operation id of <code>GatewayClass:pattern</code>, on any platform adapter. The <code>ws</code> option block takes the same <code>ignore</code>, <code>tags</code>, <code>setAttributes</code>, and <code>getUserId</code> hooks as the other transports; each receives <code>{ gateway, pattern, client, data }</code>. Connections and disconnections are not operations and are not reported.</p>
<h3 id="queues">Queues</h3>
<p><code>@nestjs/bullmq</code> and the original <code>@nestjs/bull</code> are both instrumented: every processor run is reported as a job, with its queue wait, attempt number, and outcome. A job added from inside a traced operation inherits that operation's trace id - see <a href="#/observability/distributed-tracing#queue-jobs-bullmq-and-bull">Distributed tracing</a>.</p>
<h3 id="runtime-metrics-and-profiling">Runtime metrics and profiling</h3>
<pre data-lang="typescript"><code>ObserveModule.forRoot({
  // ...
  runtimeMetrics: true,
  runtimeMetricsInterval: 60000,
});</code></pre>
<p><code>runtimeMetrics</code> (default <code>true</code>) samples memory, CPU, garbage collection, and event loop latency on an interval (<code>runtimeMetricsInterval</code>, default <code>60000</code> ms) and feeds the <strong>Profiler</strong>. The same samples double as the application's heartbeat: a <strong>Telemetry silence</strong> alert fires when they stop arriving, which gives you lightweight uptime monitoring without an external probe.</p>
<h2 id="errors-and-failed-requests">Errors and failed requests</h2>
<p>An error that escapes a controller, resolver, or job is captured automatically. These options decide what comes with it: the source code around the failing frame, and the headers and body of the request that failed.</p>
<h3 id="error-source-context">Error source context</h3>
<p>Errors that propagate out of a controller, resolver, job, or span are captured automatically. When <code>sourceContext</code> is enabled (the default), the SDK also reads the source lines around each in-app stack frame of a captured error and attaches them. This lets the dashboard show the failing code alongside the stack trace, even for a production failure on a build you don't have checked out.</p>
<pre data-lang='typescript title="app.module.ts"'><code>export const { ObserveModule, ObserveInstrument } = createObserveModule({
  sourceContext: {
    linesOfContext: 5,
    maxFrames: 5,
    sourceMaps: false,
  },
});</code></pre>
<p>This is an option of <code>createObserveModule()</code>, not <code>forRoot()</code>. Set <code>sourceContext: false</code> to disable it, or pass an object to tune the defaults:</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>linesOfContext</code></td>
<td><code>number</code></td>
<td><code>5</code></td>
<td>Lines read on either side of the frame's line.</td>
</tr>
<tr>
<td><code>maxFrames</code></td>
<td><code>number</code></td>
<td><code>5</code></td>
<td>How many in-app frames, counted from the top of the stack, get source attached. Bounds the payload on deep stacks.</td>
</tr>
<tr>
<td><code>sourceMaps</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>Resolves compiled frames back through source maps before reading source. Only needed if the process runs compiled output <em>without</em> Node's own source map support (<code>--enable-source-maps</code> or <code>process.setSourceMapsEnabled(true)</code>); with that on, frames already carry original positions and this is redundant. Costs a map parse per compiled file on first touch, cached after.</td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Warning</strong> Enabling this ships fragments of your application's source code (usually a few lines around the error) to your dashboard, where they are stored alongside the error. Frames inside <code>node_modules</code> and Node internals are never read, only application source. Turn it off if shipping any source is not acceptable for your codebase.</p>
</blockquote>
<figure><img alt="Error card with source context" loading="lazy" src="https://www.observe.nestjs.com/docs/telemetry/error-with-source.webp"/></figure>
<h3 id="capturing-failed-and-slow-requests">Capturing failed and slow requests</h3>
<p>When an HTTP request <strong>fails</strong>, the SDK records a small, fixed allow-list of its headers alongside it - <code>user-agent</code>, <code>content-type</code>, <code>content-length</code>, <code>accept</code>, <code>host</code>, <code>origin</code> and <code>referer</code>. None of these authenticate or identify the caller. If you set <code>slowerThanMs</code>, requests that ran at least that long are captured the same way, failed or not. An ordinary request records nothing. Request bodies are <strong>off</strong> by default; turn them on explicitly if you want them:</p>
<pre data-lang="typescript"><code>ObserveModule.forRoot({
  // ...
  http: {
    capture: {
      headers: ['user-agent', 'x-tenant-id'],
      body: { maxBytes: 4096 }, // default 2048, at most 16384
      slowerThanMs: 2000,
    },
  },
});</code></pre>
<p>Everything captured passes through <a href="#/observability/sdk#logs"><code>redaction</code></a> before it leaves the process: sensitive keys (<code>password</code>, <code>token</code>, <code>authorization</code>, ...) are masked by name inside the body, and naming a sensitive header records <code>[REDACTED]</code> instead of its value. <code>capture: false</code> records nothing. The capture is shown on the request's detail page as a <strong>Request</strong> card.</p>
<h2 id="logs-and-trace-correlation">Logs and trace correlation</h2>
<p>Every execution gets a trace id. These options decide how your log lines relate to it: forwarded to the dashboard, or only stamped with the id so your own log stack can link to the trace.</p>
<h3 id="logs">Logs</h3>
<pre data-lang="typescript"><code>ObserveModule.forRoot({
  // ...
  forwardLogs: true,
  redaction: {
    enabled: true,
    keys: ['internalToken'],
    patterns: [/acct_[a-z0-9]{16}/gi],
  },
});</code></pre>
<p><code>forwardLogs</code> (default <code>false</code>) sends your application's log lines (anything written through Nest's <code>Logger</code>) to the dashboard, correlated to the trace that was active when each line was written. On an execution page, every line is placed on the trace's clock next to the span that was in flight when it was written. Log forwarding is available on Pro and above.</p>
<p>Forwarding logs moves them onto infrastructure you don't control, so redaction is on by default. The same redaction also scrubs the message and stack of every captured error and any captured request data, whether or not <code>forwardLogs</code> is on:</p>
<table>
<thead>
<tr>
<th><code>redaction</code> field</th>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>enabled</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Whether anything is scrubbed at all.</td>
</tr>
<tr>
<td><code>useDefaultPatterns</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Applies the built-in patterns: bearer tokens, JWTs, AWS key ids, PEM private keys, passwords in URLs (<code>scheme://user:password@host</code>), <code>key=value</code> secrets, and Luhn-valid card numbers. Disable only if you're replacing them wholesale with your own <code>patterns</code>; there's no supported case for forwarding logs unredacted.</td>
</tr>
<tr>
<td><code>patterns</code></td>
<td><code>RegExp[]</code></td>
<td>-</td>
<td>Extra patterns to mask, for secrets shaped in a way only your codebase knows (internal token prefixes, customer identifiers). Always applied as if global, so a match is never limited to the first occurrence in a line.</td>
</tr>
<tr>
<td><code>keys</code></td>
<td><code>string[]</code></td>
<td>-</td>
<td>Extra keys whose values are masked outright (in log attributes, captured headers and bodies, and URL query strings), on top of the built-in list. Compared case-insensitively and ignoring <code>-</code>/<code>_</code>, so <code>apiKey</code>, <code>api_key</code>, and <code>API-KEY</code> are one entry.</td>
</tr>
<tr>
<td><code>replacement</code></td>
<td><code>string</code></td>
<td><code>'[REDACTED]'</code></td>
<td>Text substituted for anything matched.</td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Hint</strong> Even with <code>forwardLogs</code> off, the SDK augments <code>ConsoleLogger</code> so every line written inside a traced execution carries its trace id (<code>attachTraceIdToLogs</code>, see <a href="#/observability/sdk#trace-correlation">Trace correlation</a>). That lets you correlate your own log aggregator with traces in the dashboard without shipping the log content anywhere.</p>
</blockquote>
<h3 id="trace-correlation">Trace correlation</h3>
<p>These are also options of <code>createObserveModule()</code>. They shape how requests get a trace id and how that id shows up in your own logs:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { randomUUID } from 'node:crypto';

export const { ObserveModule, ObserveInstrument } = createObserveModule({
  traceIdKey: 'traceId',
  traceIdGenerator: (req: any) =&gt; req.headers['x-request-id'] ?? randomUUID(),
  attachTraceIdToLogs: true,
});</code></pre>
<table>
<thead>
<tr>
<th>Option</th>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>traceIdKey</code></td>
<td><code>string</code></td>
<td><code>'traceId'</code></td>
<td>The key used to store the trace id in the request context, for later retrieval through <code>TracerService</code>.</td>
</tr>
<tr>
<td><code>traceIdGenerator</code></td>
<td><code>(req: unknown) =&gt; string</code></td>
<td>Adopts a well-formed <code>x-request-id</code> (HTTP header, or microservice packet metadata) if present, else a UUID v7</td>
<td>Generates the trace id per request. Called with the request object for HTTP; for other protocols it receives the transport context.</td>
</tr>
<tr>
<td><code>attachTraceIdToLogs</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Augments <code>ConsoleLogger</code> to include the trace id in log messages, so logs can be correlated with traces even without <code>forwardLogs</code>. In the default text format the id ends the line, after the message (<code>   Trace ID: &lt;id&gt;</code>); with <a href="#/application/logger#json-logging">JSON logging</a> it is a <code>traceId</code> field. Lines written outside a traced execution are unchanged.</td>
</tr>
</tbody></table>
<p>Because the default generator adopts an incoming <code>x-request-id</code>, a chain of HTTP services already shares one trace with no extra configuration. Services instrumented with OpenTelemetry pass the trace on in <code>traceparent</code> instead, which the <code>openTelemetry</code> option of <code>forRoot()</code> reads and sends - see <a href="#/observability/opentelemetry#running-beside-opentelemetry">Running beside OpenTelemetry</a>. The same applies to the microservice transports: TCP and Redis on <code>@nestjs/microservices</code> 12.0.4 or later, and NATS, Kafka, RabbitMQ, MQTT 5, and gRPC on 12.3.3 or later. Propagating across earlier versions and GraphQL takes a few lines - see <a href="#/observability/distributed-tracing">Distributed tracing</a>.</p>
<h2 id="shaping-what-is-recorded">Shaping what is recorded</h2>
<p>These options enrich what the SDK records (who a request was for, what it concerned) and keep out what you don't need.</p>
<h3 id="associating-users-with-telemetry">Associating users with telemetry</h3>
<p><code>getUserId</code> reads the incoming request and returns whatever identifier your system uses for a person: a user id, an account id, or a tenant-scoped id. Set it once and the <strong>Users</strong> view populates automatically:</p>
<pre data-lang="typescript"><code>ObserveModule.forRoot({
  // ...
  http: {
    getUserId: (req) =&gt; req.user?.id ?? 'anonymous',
  },
});</code></pre>
<p>The same option exists on <code>rpc</code> (receiving the transport id and the <code>BaseRpcContext</code>), <code>grpc</code> (receiving the call object), <code>graphql</code> (receiving the GraphQL context, for operations with no enclosing HTTP request), and <code>ws</code> (receiving the gateway message), each reading the transport's own context instead of an HTTP request. Reporting a user identifier is optional: traffic without one still shows up everywhere except the per-user views. The dashboard treats the identifier as an opaque string and never tries to resolve it into a name or an email, so prefer an opaque internal id over anything personally identifying.</p>
<h3 id="tags-and-custom-attributes">Tags and custom attributes</h3>
<p><code>http</code>, <code>rpc</code>, <code>grpc</code>, <code>graphql</code>, and <code>jobs</code> each accept the same two options for attaching your own data to every request they cover:</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Applies</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>tags</code></td>
<td>The same static <code>Record&lt;string, string&gt;</code> to every request</td>
<td>Sent to Observe. For constants that don't vary per call, e.g., <code>project</code>, <code>env</code>, <code>region</code>.</td>
</tr>
<tr>
<td><code>setAttributes</code></td>
<td>A function of the request/call/job, returning key-value pairs</td>
<td>Kept in your application. For per-call context your code reads later, e.g., a tenant id, a feature flag.</td>
</tr>
</tbody></table>
<pre data-lang="typescript"><code>ObserveModule.forRoot({
  // ...
  http: {
    tags: { project: 'cats-app', env: process.env.NODE_ENV ?? 'development' },
    setAttributes: (req) =&gt; ({ tenantId: req.headers['x-tenant-id'] }),
  },
  jobs: {
    setAttributes: (job) =&gt; ({ queueName: job.queueName, jobName: job.name }),
  },
});</code></pre>
<p><code>tags</code> appear as tags on the resulting request or job, and are searchable and visible on its detail page.</p>
<p><code>setAttributes</code> values are <strong>not sent to Observe</strong> and don't appear in the dashboard. As each call starts, they're written to its <a href="#/observability/manual-instrumentation#request-scoped-attributes">request-scoped attributes</a>, the same as calling <code>setAttribute()</code> for each key yourself, so any code handling that call can read them with <code>getAttribute()</code>. The function receives whatever the transport has: the request for <code>http</code>, the transport id and <code>BaseRpcContext</code> for <code>rpc</code>, the call object for <code>grpc</code>, the resolve info and GraphQL context for <code>graphql</code>, and <code>{ queueName, name, id }</code> for <code>jobs</code>.</p>
<p>A key named like <code>traceIdKey</code>, or like one of the SDK's own <code>#</code>-prefixed keys, is left out with a warning, so a request can't choose its own trace id.</p>
<p>To see a per-call value in the dashboard, add it as a tag on a span with <code>TracerService</code> (see <a href="#/observability/manual-instrumentation">Manual instrumentation</a>):</p>
<pre data-lang="typescript"><code>const span = await this.tracerService.activeSpan();
span.addTags({ tenantId: String(this.tracerService.getAttribute('tenantId')) });</code></pre>
<blockquote>
<p><strong>Hint</strong> A GraphQL server is usually an HTTP endpoint, so its requests are already subject to the <code>http</code> options: <code>http.ignore</code> drops a request before the GraphQL layer sees it, and <code>http.getUserId</code> supplies the user for queries over HTTP. The <code>graphql</code> block tunes what happens <em>inside</em> a request that was let through, per operation rather than per resolver, and <code>graphql.getUserId</code> is only consulted for operations that aren't already inside an HTTP trace, such as subscriptions over a WebSocket.</p>
</blockquote>
<h3 id="ignoring-noisy-operations">Ignoring noisy operations</h3>
<p>Every inbound transport block (<code>http</code>, <code>rpc</code>, <code>grpc</code>, <code>graphql</code>, and <code>ws</code>) has an <code>ignore</code> option that skips instrumentation entirely for matching calls, such as a health check endpoint, an internal probe, or anything else not worth a trace:</p>
<pre data-lang="typescript"><code>ObserveModule.forRoot({
  // ...
  http: {
    ignore: ['/health', { method: 'GET', path: /^\\/internal\\// }],
  },
  rpc: {
    ignore: (transportId, ctx) =&gt;
      ctx instanceof TcpContext &amp;&amp; ctx.getPattern() === 'ping',
  },
  grpc: {
    ignore: (call) =&gt; call.path.endsWith('/Health/Check'),
  },
  graphql: {
    ignore: (info) =&gt; info.fieldName === 'healthcheck',
  },
});</code></pre>
<p><code>http.ignore</code> accepts an array of paths, <code>{ method, path }</code> pairs (<code>path</code> can be a string or a <code>RegExp</code>), and plain <code>RegExp</code>s or a single predicate function over the request. <code>rpc.ignore</code>, <code>grpc.ignore</code>, and <code>graphql.ignore</code> are predicates over the transport's own context (the <code>@nestjs/microservices</code> transport id and <code>BaseRpcContext</code>, the gRPC call object, and the GraphQL resolve info respectively). Matching a GraphQL field name skips the whole operation that field leads, not only that field: an operation is measured end to end, so it is either traced or not.</p>
<p><code>ignore</code> stops telemetry from being generated at all. The dashboard's spend-control drop filters are a different tool: they discard already-generated events at ingestion to reduce billed volume. Use <code>ignore</code> when you don't want a trace to exist, and drop filters when you want to tune cost on data the SDK is already producing.</p>
<p><code>http</code> additionally takes <code>queryParamsObfuscateRegex</code>, a <code>RegExp</code> that masks sensitive query string values before they're sent. It is applied on top of the built-in redaction, which always masks well-known sensitive parameters (<code>token</code>, <code>password</code>, <code>code</code>, <code>signature</code>, and so on).</p>
<h3 id="trace-sampling-and-batching">Trace sampling and batching</h3>
<pre data-lang="typescript"><code>ObserveModule.forRoot({
  // ...
  tracesSampleRate: 0.25,
  maxTracesPerBatch: 1000,
  flushInterval: 5000,
});</code></pre>
<table>
<thead>
<tr>
<th>Option</th>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>tracesSampleRate</code></td>
<td><code>number | ((protocol: 'http' | 'rpc' | 'grpc' | 'graphql' | 'ws', attributes) =&gt; boolean)</code></td>
<td><code>1.0</code></td>
<td>Fraction of traces sent, or a predicate for per-trace decisions. <code>0</code> counts as unset and sends everything; pass <code>() =&gt; false</code> to send none. <code>1.0</code> sends everything; <code>0.1</code> sends 10%.</td>
</tr>
<tr>
<td><code>maxTracesPerBatch</code></td>
<td><code>number</code></td>
<td><code>1000</code></td>
<td>Caps how many traces go out per batch, to bound volume on high-traffic applications.</td>
</tr>
<tr>
<td><code>flushInterval</code></td>
<td><code>number</code> (ms)</td>
<td><code>5000</code></td>
<td>How often the SDK batches and sends collected traces.</td>
</tr>
</tbody></table>
<p>Telemetry is buffered in the process and shipped on the flush interval rather than inline with each request. Sampling here decides what the SDK <em>produces</em>. The dashboard's per-project spend controls (span sampling, rate caps, drop filters) act on what it has already sent, and you can change them without a redeploy.</p>
<h2 id="declaring-objectives-in-code">Declaring objectives in code</h2>
<p><code>@Objective()</code> states what a route promises next to the handler that has to keep it, and Observe turns each promise into an <a href="#/observability/dashboard#slos">SLO</a>. The objective is written, reviewed, and versioned with the route it covers, in the same change:</p>
<pre data-lang="typescript"><code>import { Objective } from '@nestjs/observe';

@Controller('orders')
export class OrdersController {
  @Post()
  @Objective({ availability: 99.9, latency: { underMs: 300, target: 99 } })
  create(@Body() dto: CreateOrderDto) {
    return this.ordersService.create(dto);
  }
}</code></pre>
<table>
<thead>
<tr>
<th>Option</th>
<th>What it promises</th>
</tr>
</thead>
<tbody><tr>
<td><code>availability</code></td>
<td>This percentage of requests don't fail with an unhandled error - <code>99.9</code> for three nines.</td>
</tr>
<tr>
<td><code>latency</code></td>
<td><code>{ underMs, target }</code>: <code>target</code> percent of requests finish in under <code>underMs</code> milliseconds.</td>
</tr>
<tr>
<td><code>windowDays</code></td>
<td>The rolling window it's judged over: 7, 14, 28 (the default), or 30 days.</td>
</tr>
<tr>
<td><code>name</code></td>
<td>What the dashboard calls it, instead of the route and the promise.</td>
</tr>
</tbody></table>
<p>Targets run from 90 to 99.999, and a handler can carry up to ten <code>@Objective()</code>s; anything outside those bounds is logged and left out when the application starts. Each promise becomes its own SLO, scoped to the application and the route the handler serves, and appears once the route has had traffic. From then on the code owns it: change a target, a window, or a name and deploy, and the same SLO moves. The dashboard marks a declared SLO <strong>in code</strong> and doesn't edit it, and deleting it there doesn't last while the decorator is in place, because the SDK restates each route's objectives hourly. To retire one, remove the decorator, then delete the SLO. SLOs need a plan that has them (Scale or Enterprise); on any other plan, declarations are sent and ignored.</p>
<h2 id="full-configuration-reference">Full configuration reference</h2>
<p>All options at a glance. Options listed under <code>createObserveModule()</code> must be set there; everything else goes to <code>forRoot()</code>/<code>forRootAsync()</code>.</p>
<table>
<thead>
<tr>
<th>Where</th>
<th>Option</th>
<th>Purpose</th>
</tr>
</thead>
<tbody><tr>
<td><code>createObserveModule()</code></td>
<td><code>sourceContext</code></td>
<td>Attach source lines to error stack frames</td>
</tr>
<tr>
<td><code>createObserveModule()</code></td>
<td><code>traceIdKey</code></td>
<td>Context key the trace id is stored under</td>
</tr>
<tr>
<td><code>createObserveModule()</code></td>
<td><code>traceIdGenerator</code></td>
<td>How each request obtains its trace id</td>
</tr>
<tr>
<td><code>createObserveModule()</code></td>
<td><code>attachTraceIdToLogs</code></td>
<td>Add the trace id to <code>ConsoleLogger</code> output</td>
</tr>
<tr>
<td><code>createObserveModule()</code></td>
<td><code>skipInstrumentation</code></td>
<td>Predicate that excludes provider instances from instrumentation</td>
</tr>
<tr>
<td><code>forRoot()</code></td>
<td><code>appKey</code>, <code>appSecret</code></td>
<td>Project API key pair (or <code>OBSERVE_APP_KEY</code>, <code>OBSERVE_APP_SECRET</code>)</td>
</tr>
<tr>
<td><code>forRoot()</code></td>
<td><code>endpoint</code></td>
<td>Collector base URL (or <code>OBSERVE_ENDPOINT</code>)</td>
</tr>
<tr>
<td><code>forRoot()</code></td>
<td><code>enabled</code></td>
<td><code>false</code> records and sends nothing, for development and CI</td>
</tr>
<tr>
<td><code>forRoot()</code></td>
<td><code>serviceId</code>, <code>serviceVersion</code></td>
<td>Application and release identity (the release is inferred when unset)</td>
</tr>
<tr>
<td><code>forRoot()</code></td>
<td><code>http</code>, <code>rpc</code>, <code>grpc</code>, <code>graphql</code></td>
<td>Per-transport <code>tags</code>, <code>setAttributes</code>, <code>getUserId</code>, <code>ignore</code></td>
</tr>
<tr>
<td><code>forRoot()</code></td>
<td><code>jobs</code></td>
<td><code>tags</code> and <code>setAttributes</code> for queue and scheduled jobs</td>
</tr>
<tr>
<td><code>forRoot()</code></td>
<td><code>http.queryParamsObfuscateRegex</code></td>
<td>Mask sensitive query string values</td>
</tr>
<tr>
<td><code>forRoot()</code></td>
<td><code>http.capture</code></td>
<td>Headers (and optionally body) recorded for failed and slow requests</td>
</tr>
<tr>
<td><code>forRoot()</code></td>
<td><code>outgoing</code></td>
<td>Database query and outbound HTTP spans; <code>outgoing.llm</code> for model calls</td>
</tr>
<tr>
<td><code>forRoot()</code></td>
<td><code>openTelemetry</code></td>
<td>W3C <code>traceparent</code> in and out, beside an OpenTelemetry SDK</td>
</tr>
<tr>
<td><code>forRoot()</code></td>
<td><code>otlp</code></td>
<td>Export spans over OTLP to your OpenTelemetry backend</td>
</tr>
<tr>
<td><code>forRoot()</code></td>
<td><code>ws</code></td>
<td>WebSocket gateway <code>tags</code>, <code>setAttributes</code>, <code>getUserId</code>, <code>ignore</code></td>
</tr>
<tr>
<td><code>forRoot()</code></td>
<td><code>runtimeMetrics</code>, <code>runtimeMetricsInterval</code></td>
<td>Profiler samples and heartbeat</td>
</tr>
<tr>
<td><code>forRoot()</code></td>
<td><code>forwardLogs</code>, <code>redaction</code></td>
<td>Logs streaming and scrubbing</td>
</tr>
<tr>
<td><code>forRoot()</code></td>
<td><code>tracesSampleRate</code></td>
<td>Fraction (or predicate) of traces to send</td>
</tr>
<tr>
<td><code>forRoot()</code></td>
<td><code>maxTracesPerBatch</code>, <code>flushInterval</code></td>
<td>Batching</td>
</tr>
<tr>
<td><code>forRoot()</code></td>
<td><code>spanCollapse</code></td>
<td>Collapse repeated sibling spans (default threshold <code>20</code>, keep slowest <code>3</code>)</td>
</tr>
<tr>
<td><code>forRoot()</code></td>
<td><code>shutdownFlushTimeout</code></td>
<td>How long closing the application waits for the final send (default <code>2000</code> ms)</td>
</tr>
<tr>
<td><code>forRoot()</code></td>
<td><code>debug</code></td>
<td>SDK diagnostics</td>
</tr>
</tbody></table>
<h2 id="where-to-go-next">Where to go next</h2>
<ul>
<li><a href="#/observability/manual-instrumentation">Manual instrumentation</a> - add your own spans, capture handled errors, attach request-scoped attributes, and report custom metrics.</li>
<li><a href="#/observability/distributed-tracing">Distributed tracing</a> - keep one trace across HTTP, gRPC, microservice transports, and GraphQL.</li>
<li><a href="#/observability/dashboard">Dashboard</a> - what shows up once the SDK is running, and how the views relate to each other.</li>
</ul>
`
})
