registerDocument("/migration-guide", {
  ko: `<p>이 문서는 NestJS 버전 11에서 버전 12로 마이그레이션을 통해 당신을 걸어. ESM 패키지의 12 센터, 업데이트 CLI 기본, 표준 Schema 기반 검증 및 직렬화를위한 일류 지원, 및 기본 관측성 지원. <a href="https://standardschema.dev/">↗ Standard Schema</a> <a href="#/observability/overview">↗ observability</a></p>
<blockquote>
<p>프로젝트가 v11보다 큰 버전에 있다면, 먼저 v11에 가져 오는 가이드에 대한 <a href="#/faq/versions">버전 호환성</a>을 참조하십시오.</p>
</blockquote>
<h2 id="upgrading-packages">업그레이드 패키지</h2>
<p>Nest CLI 자체를 업그레이드하여, 그와 함께 배의 밑에 사용된 업그레이드 명령:</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli@latest @nestjs/schematics@latest</code></pre>
<p>프로젝트가 로컬 dev 의존성으로 CLI를 유지한다면, TypeScript와 함께 업데이트하십시오. <code>@nestjs/schematics</code> v12는 TypeScript 6를 피어 의존성으로 요구합니다. npm은 TypeScript 5 옆에 설치하지 않습니다.</p>
<pre data-lang="bash"><code>$ npm i -D @nestjs/cli@latest @nestjs/schematics@latest typescript@^6</code></pre>
<p>npm이 여전히 피어 의존성 충돌을보고 있다면, 당신의 잠금 파일이 가장 가능성이 오래된 <code>ts-jest</code> 또는 <code>typescript-eslint</code> 릴리스를 핀으로 TypeScript 6.를 허용하지 않습니다. 둘 다 v11 CLI에 의해 생성된 프로젝트로 옵니다. <code>npm update ts-jest typescript-eslint</code>를 실행하여 현재 범위 내에서 더 새로운 릴리스로 이동하고, 다시 위의 명령을 실행합니다.</p>
<p>최신 CLI를 사용하여 프로젝트의 루트에서 <code>nest upgrade</code>을 실행하십시오.</p>
<pre data-lang="bash"><code>$ nest upgrade</code></pre>
<p>명령은 한 번에 v12 호환되는 주요에 모든 인식 <code>@nestjs/*</code> 패키지를 이동하므로 프레임워크, 플랫폼 어댑터 및 동반자 패키지는 동기화되어 설치합니다. 또한 v6에 TypeScript를 범프하고 이 가이드 (<code>nest-cli.json</code> 웹팩 옵션, GraphQL <code>playground</code> 및 구독 운송 변경, NATS 패키지 스왑 및 <code>@nestjs/config</code> 유효성 검사 옵션)에 설명 된 마이그레이션의 기계적 부품을 적용합니다. 마지막으로, 그것은 변경된 모든 보고서를 인쇄, 그리고 행동 변화에 노트는 당신을 위해 마이그레이션 할 수 없습니다. 파일을 만지지 않고 보고서를 보시려면 <code>--dry-run</code>를 먼저 명령을 실행하십시오. 단계와 옵션의 전체 목록에 대한 <a href="#/cli/usages#nest-upgrade">Nest 업그레이드</a>를 참조하십시오.</p>
<blockquote>
<p><strong>Hint</strong> <code>nest upgrade</code>은 <a href="https://npmjs.com/package/npm-check-updates">npm-check-updates (ncu)</a>가 이전에 권장되는 흐름을 대체합니다. 당신은 여전히 당신이 선호하는 경우 패키지를 업그레이드 할 수 있습니다; 어떤 문제든지 모든 Nest 패키지가 한 번에 동일한 주요로 이동한다는 것입니다. 명령은 CLI가 프로젝트 내부에 의존합니다. 왜 글로벌 이진을 먼저 업그레이드하는 것입니다.</p>
</blockquote>
<h2 id="nodejs-requirements">Node.js 요구 사항</h2>
<p>Node.js 요구 사항은 애플리케이션을 실행하거나 CLI를 사용하여 코드를 생성하는지 여부에 따라 다릅니다.</p>
<table>
<thead>
<tr>
<th>당신이 무엇을하고 있는지</th>
<th>최소 Node.js</th>
</tr>
</thead>
<tbody><tr>
<td>Nest 12 애플리케이션을 실행</td>
<td><strong>v20.19+</strong> 또는 <strong>v22.12+</strong> 22.x 라인에</td>
</tr>
<tr>
<td><code>nest new</code>, <code>nest generate</code>, <code>nest upgrade</code> (<code>@nestjs/schematics</code>)</td>
<td><strong>v22.22.3+</strong>, <strong>v24.15+</strong>, 또는 <strong>v26+</strong></td>
</tr>
</tbody></table>
<p><code>@nestjs/core</code> 자체는 여전히 <code>&gt;= 20</code>를 선언하지만, V12 패키지는 ESM 전용이며, CommonJS 애플리케이션에서 <code>require(esm)</code>에 의존하고 Node.js 20.19 및 22.12의 유일한 덧붙였다. 21.x 라인은 결코 그것을받지 않고 지원되지 않습니다. <code>nest upgrade</code>는 정확히 이것을 시행하고 이전 릴리스에서 실행하는 것을 거부합니다.</p>
<p>AWS Lambda는 해당 업스트림 Node.js 릴리스가 활성화될 때 Node.js 20, 22, 및 24 실행 시간에 기본적으로 <code>require(esm)</code>을 비활성화합니다. CommonJS Nest 12 애플리케이션을 실행하려면 Lambda runtimes에서 함수의 <code>NODE_OPTIONS</code> 환경 변수를 통해 활성화하십시오.</p>
<pre data-lang="text"><code>NODE_OPTIONS=--experimental-require-module</code></pre>
<p><code>NODE_OPTIONS</code>이 이미 다른 플래그를 포함한다면, 이 플래그를 기존 값에 추가합니다. AWS Lambda 문서를 세부 사항 및 실험 기능의 지원 제한에 대해 참조하십시오. <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-nodejs.html#nodejs-experimental">↗ AWS Lambda documentation</a></p>
<p>CLI의 schematics는 자신의 층을 가지고 있습니다 : <code>@nestjs/schematics</code>은 Node.js v22.22.3+, v24.15+, 또는 v26+, Angular devkit에서 상속됩니다. 비계 및 업그레이드는 따라서 프레임워크를 실행하기보다 더 새로운 실행 시간을 필요로합니다. 23.x 및 25.x 라인뿐만 아니라 22.x 및 24.x 릴리스가 제외됩니다.</p>
<blockquote>
<p>모든 요구 사항을 만족시키는 가장 간단한 방법은 최신 활성 LTS 릴리스를 실행하는 것입니다. 당신이 거기 머물 특정 이유가 있다면 최소한의 bare를 선택합니다. Node.js 20.19가 애플리케이션을 실행하는 것이 충분하다는 것을 염두에 두지 만 CLI의 발전기를 사용하지 않습니다.</p>
</blockquote>
<h2 id="esm-packages">ESM 패키지</h2>
<p>모든 핵심 Nest 패키지는 이제 ESM으로 배송됩니다. 대부분의 기존 애플리케이션의 경우, 현대 Node.js가 <code>require(esm)</code>을 지원하므로 몇 년 전에 발생했을 때 훨씬 덜 혼란스럽습니다.</p>
<blockquote>
<p>ESM에 자신의 애플리케이션을 마이그레이션하는 것은 완전히 선택적이고 v12에 업그레이드의 일부가 아닙니다. Nest의 ESM 패키지는 CommonJS에서 <code>require(esm)</code>을 통해 소모 될 수 있으므로 CommonJS 애플리케이션은 v12로 업그레이드하고 같은만큼 CommonJS를 유지 할 수 있습니다. <code>nest upgrade</code>는 모듈 형식을 혼자 나타낸다. 스위치가 기본 사항인지 여부. 결정하면,이 가이드의 마지막 두 섹션, <a href="#/migration-guide#switching-your-project-to-esm">ESM에 프로젝트를 전환</a>하고 <a href="#/migration-guide#moving-your-own-code-to-esm">ESM에 자신의 코드를 이동</a>, 그것을 통해 걸어.</p>
</blockquote>
<p>실로, 이것은 다음과 같다:</p>
<ul>
<li>많은 기존 CommonJS 애플리케이션은 전체 재 작성 없이 계속 작동</li>
<li>사용자 정의 부트 스트랩 스크립트, 도구 제작 및 테스트 런너를 검토하여 CommonJS 전용 패키지에 대해 가정합니다.</li>
<li>사용자 정의 번들러 또는 런타임 구성을 유지하면 모듈 형식을 실제로 사용하는지 확인하십시오.</li>
</ul>
<p>새로운 프로젝트를 위해 CLI는 이제 CommonJS와 ESM 프로젝트 레이아웃 사이에 선택할 수 있습니다.</p>
<h2 id="new-project-defaults">새로운 프로젝트의 기본 설명입니다.</h2>
<p><code>nest new</code> 이제 CommonJS 또는 ESM 프로젝트를 생성하는지 선택할 수 있습니다.</p>
<ul>
<li>ESM 프로젝트는 기본적으로 Vitest를 사용합니다 (CommonJS 프로젝트는 Jest를 사용합니다)</li>
<li>모든 생성 된 프로젝트는 기본적으로 oxlint를 사용합니다.</li>
</ul>
<p>이 유일한 것은 CLI 비계가 당신을 위해 무엇을 변경합니다. 기존 프로젝트는 자신의 일정에 현재 도구 및 마이그레이션을 유지할 수 있습니다.</p>
<h2 id="testing-stack">테스트 스택</h2>
<p>Nest의 테스트 유틸리티는 동일하게 유지됩니다. 주요 변화는 생성된 ESM 프로젝트에 의해 이용된 기본 스택이며 프레임워크의 자체 저장소와 샘플에 의해 사용됩니다. Vitest는 이제 ESM 워크플로우의 기본 기본입니다.</p>
<p>이미 다른 테스트 런너를 사용한다면 즉시 마이그레이션할 필요가 없습니다. <code>@nestjs/testing</code>은 테스트 런너 agnostic 남아 있습니다.</p>
<blockquote>
<p>Jest에 머물면 Node.js v24.9 이상에서만 ESM-only v12 패키지를 로드할 수 있습니다. (<code>ERR_REQUIRE_ASYNC_MODULE</code>)로 이전 버전이 실패합니다. Node.js v24.9+에서 테스트 스위트를 실행하거나, Vitest로 마이그레이션을 고려하십시오. <code>nest upgrade</code> 범프 v30에 조끼와 이에 대해 경고.</p>
</blockquote>
<p>당신은 논쟁을 결정할 때:</p>
<ul>
<li><code>test</code>, <code>test:watch</code>, <code>test:cov</code> 및 <code>test:e2e</code> 스크립트를 업데이트합니다.</li>
<li>모든 runner-specific globals를 검토하고 필요한 Vitest 동등물로 대체하십시오</li>
<li>당신의 <code>supertest</code> 가져 오기를 확인 E2E 테스트에서 당신의 가장 빠른 설정은 기본 가져 오기를 기대</li>
</ul>
<h2 id="linting-defaults">Linting 기본값</h2>
<p>새로운 생성 된 프로젝트는 기본적으로 oxlint를 사용합니다. 새로운 CLI 비계와 일치하기 위해 저장소를 원하면 마이그레이션해야 합니다.</p>
<h2 id="route-decorator-schemas">루트 데코레이터 스키마</h2>
<p>Nest는 <code>@Body()</code>, <code>@Query()</code>, <code>@Param()</code> 및 <code>@RawBody()</code>와 같은 파라미터 데코레이터를 경로로 새로운 <code>schema</code> 옵션을 추가합니다. <code>schema</code> 메타데이터는 Zod, Valibot, ArkType과 같은 표준 Schema 호환 라이브러리를 위해 설계되었습니다. <a href="https://standardschema.dev/">↗ Standard Schema</a></p>
<p>예를 들면:</p>
<pre data-lang="typescript"><code>@Post()
create(@Body({ schema: createUserSchema }) body: CreateUserDto) {
  return this.usersService.create(body);
}

@Get(':id')
findOne(@Param('id', { schema: z.coerce.number().int().positive() }) id: number) {
  return this.usersService.findOne(id);
}</code></pre>
<p>자체적으로, 데코레이터는 스키마 메타 데이터를 첨부합니다. 그것을 검증하기 위해, 내장 <code>StandardSchemaValidationPipe</code>을 등록하십시오.</p>
<pre data-lang="typescript"><code>app.useGlobalPipes(new StandardSchemaValidationPipe());</code></pre>
<p>이것은 전통적인 <code>ValidationPipe</code> 플러스 <code>class-validator</code> 흐름에 스키마 첫 번째 대안입니다. 동일한 스키마도 피드 OpenAPI 생성 (표준 스키마 (Zod, Valibot)를 참조 할 수 있습니다. <a href="#/openapi/introduction#standard-schema-zod-valibot">↗ Standard Schema (Zod, Valibot)</a></p>
<p>기존의 데코레이터 기반 접근은 완전히 지원되며 제거 할 계획이 없습니다. <code>schema</code> 옵션은 Zod와 같은 <code>schema</code>-first 라이브러리를 선호하는 팀에 대한 추가 선택입니다.</p>
<h2 id="standard-schema-serialization">Standard Schema serialization</h2>
<p>Nest는 <code>StandardSchemaSerializerInterceptor</code>을 도입하여 표준 Schema 생태계와 통합된 응답을 검증하고 변환합니다.</p>
<pre data-lang="typescript"><code>@UseInterceptors(StandardSchemaSerializerInterceptor)
@SerializeOptions({ schema: userResponseSchema })
@Get(':id')
findOne(@Param('id') id: string) {
  return this.usersService.findOne(id);
}</code></pre>
<p><code>class-transformer</code>의 데코레이터 대신 스키마를 원한다면, 응답 형성을 구동합니다.</p>
<h2 id="graphql-ide-configuration">GraphQL IDE 구성</h2>
<p>GraphiQL은 이제 기본 GraphQL IDE입니다. <code>graphiql: true</code>를 설정하는 대신 <code>graphiql</code> 옵션 객체를 지정해야 하는 경우.</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  graphiql: {
    url: '/graphql',
    headers: {
      authorization: 'Bearer &lt;token&gt;',
    },
    shouldPersistHeaders: true,
    isHeadersEditorEnabled: true,
  },
});</code></pre>
<p>GraphiQL을 활성화하면서 IDE endpoint 및 Editor 동작을 사용자 정의합니다.</p>
<h2 id="graphql-subscriptions-transport">GraphQL 구독 수송</h2>
<p>최신 <code>@nestjs/graphql</code> 릴리스는 <code>subscriptions-transport-ws</code>에 대한 지원을 제거합니다. 대신 GraphQL 구독에 <code>graphql-ws</code>를 사용하십시오.</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  subscriptions: {
    'graphql-ws': true,
  },
});</code></pre>
<p>애플리케이션이 <code>subscriptions-transport-ws</code>에 따라 달라지면 GraphQL 패키지 업그레이드의 일부로 마이그레이션 할 계획입니다.</p>
<h2 id="nats-v3">NATS v3</h2>
<p>마이크로서비스 패키지는 이제 NATS v3를 대상으로합니다. 이는 의존도 변화가 포함됩니다. NATS 운송을 사용하는 경우 <code>@nats-io/transport-node</code>로 오래된 <code>nats</code> 패키지를 교체하십시오.</p>
<pre data-lang="bash"><code>$ npm uninstall nats
$ npm install @nats-io/transport-node</code></pre>
<p>NATS 의 도움자가 직접 가져 오기면 <code>@nats-io/nats-core</code>을 설치하고 그 가져오기을 업데이트하십시오. NATS v3는 <code>StringCodec</code> 및 <code>JSONCodec</code> 돕기로 떨어졌습니다. 예를 들어, <code>headers()</code> 돕는자는 이제 <code>@nats-io/nats-core</code>에서 제공됩니다.</p>
<pre data-lang="typescript"><code>import * as nats from '@nats-io/nats-core';
import { NatsRecordBuilder } from '@nestjs/microservices';

const headers = nats.headers();
headers.set('x-version', '1.0.0');

const record = new NatsRecordBuilder(payload).setHeaders(headers).build();
return this.client.send('record-builder-duplex', record);</code></pre>
<p>또한 어떤 주문 serializers 또는 deserializers를 검토합니다. 이제는 JSON 문자열로 NATS 패킷을 직렬화하고, 사용자 정의 NATS deserializers는 <code>Uint8Array</code> 대신 전체 NATS 메시지 객체를 수신합니다. 연습에서, 사용자 정의 deserializers 수동으로 디코딩 바이트 대신 <code>msg.json()</code>로 페이로드를 읽을 수 있습니다.</p>
<h2 id="lifecycle-hook-ordering">Lifecycle 걸이 주문</h2>
<p>Lifecycle Hook은 이제 부품 계층 계층 수준으로 호출됩니다. <code>onModuleInit</code>, <code>onApplicationBootstrap</code>, 그리고 여러 프로바이더 또는 모듈이 서로에 따라 달라지는 폐쇄 후크의 실행 순서를 변경할 수 있습니다.</p>
<p>애플리케이션은 관련 프로바이더 간의 특정 후크 주문에 의존한다면, 업그레이드 중에 흐름을 검토하고 초기화 논리, 눈물다운 논리 또는 테스트에서 어떤 가정을 업데이트합니다.</p>
<h2 id="optional-is-no-longer-inherited-by-a-redeclared-constructor"><code>@Optional()</code>은 더 이상 redeclared constructor에 의해 상속되지 않습니다.</h2>
<p>Nest는 이제 구성자를 선언하는 클래스의 constructor 매개 변수의 선택적 마커를 읽습니다. 자체 생성기를 선언하는 subclass는 더 이상 부모의 생성자의 마크를 상속하지 않습니다. 따라서 Nest는 <code>undefined</code>와 같은 매개 변수를 해결 <code>UnknownDependenciesException</code>을 던집니다.</p>
<p>이것은 deliberate입니다: <code>undefined</code>에 완전히 해결하기 위해 사용 된 정품이 누락 된 의존성. subclass의 constructor에서 marker를 다시 결정하십시오.</p>
<pre data-lang="typescript"><code>@Injectable()
class Child extends Base {
  constructor(@Optional() options?: Options) {
    super(options);
  }
}</code></pre>
<p>NestJS v12.1부터 자체 생성자 없이 하위 클래스는 부모의 생성자의 선택적 표시기를 v11에서 유지한다. 버전 12.0.x는이 경우에 떨어졌다.</p>
<h2 id="class-validator-and-class-transformer">class-validator와 class-transformer</h2>
<p>기존의 데코레이터 기반 워크플로는 여전히 v12에서 작동합니다. <code>ValidationPipe</code> 및 <code>ClassSerializerInterceptor</code>는 지원 유지하고 여전히 클래스 기반 DTO 프로젝트에 적합합니다.</p>
<p>버전 12는 기존의 하나를 대체하는 것보다 내장 옵션을 확장합니다.</p>
<ul>
<li>DTO가 갖춰서 <code>ValidationPipe</code>을 사용하며,</li>
<li>유효한 라이브러리가 이미 Standard Schema 호환 스키마를 노출할 때 <code>StandardSchemaValidationPipe</code>을 사용하십시오.</li>
<li><code>ClassSerializerInterceptor</code>을 사용하면 <code>class-transformer</code>를 기반으로 한 응답</li>
<li><code>StandardSchemaSerializerInterceptor</code>을 사용하면 응답 모양이 schema에서 파생되어야합니다.</li>
</ul>
<h2 id="config-module">Config 모듈</h2>
<p><code>@nestjs/config</code>은 표준 슈마에 Joi-specific validation에서 이동합니다. <code>validationSchema</code> 옵션은 이제 Zod, Valibot 또는 ArkType과 같은 모든 표준 슈마 호환 스키마를 허용합니다. <a href="https://standardschema.dev/">↗ Standard Schema</a></p>
<pre data-lang="typescript"><code>import { z } from 'zod';

ConfigModule.forRoot({
  validationSchema: z.object({
    NODE_ENV: z
      .enum(['development', 'production', 'test', 'provision'])
      .default('development'),
    PORT: z.coerce.number().default(3000),
  }),
});</code></pre>
<p>검증은 더 이상 단일 라이브러리에 연결되지 않기 때문에, 우리는 이제 새로운 프로젝트에 Zod와 같은 현대 표준 Schema 라이브러리를 권장합니다, 구성 장은 주변을 다시 작성되었습니다. <a href="#/application/configuration#schema-validation">↗ Configuration chapter</a></p>
<p>기존의 Joi 스키마는 여전히 두 개의 동굴과 함께 작동합니다.</p>
<ul>
<li>Joi v18 또는 나중에 업그레이드해야 하며, Standard Schema 사양을 구현합니다.</li>
<li>이전에 <code>validationOptions</code> 아래 <code>validationOptions.libraryOptions</code>에서 직접 통과 한 라이브러리 별 설정</li>
</ul>
<pre data-lang="typescript"><code>// Before
validationOptions: {
  allowUnknown: false,
  abortEarly: true,
},

// After
validationOptions: {
  libraryOptions: {
    allowUnknown: false,
    abortEarly: true,
  },
},</code></pre>
<p>Joi schemas의 경우 <code>@nestjs/config</code>는 <code>allowUnknown: true</code> 및 <code>abortEarly: false</code>의 역사적인 기본을 유지하고, 당신이 그들 위에 통과하는 모든 것을 병합합니다.</p>
<h2 id="terminus-module">Terminus 모듈</h2>
<p>레거시 건강 지표 API, 버전 11에서 deprecated, 제거되었습니다. 사용자 정의 건강 지표가 <code>HealthIndicator</code>을 확장하거나 <code>HealthCheckError</code>를 던지면 <code>HealthIndicatorService</code>로 마이그레이션합니다.</p>
<p><strong>이전 접근법</strong></p>
<p>버전 12 전에, 사용자 정의 건강 지표는 <code>HealthCheckError</code>을 던질 수 없는 상태를보고 할 수 있습니다.</p>
<pre data-lang="typescript"><code>@Injectable()
export class DogHealthIndicator extends HealthIndicator {
  constructor(private readonly dogService: DogService) {
    super();
  }

  async isHealthy(key: string) {
    const badboys = await this.dogService.getBadboys();
    const isHealthy = badboys.length === 0;
    const result = this.getStatus(key, isHealthy, { badboys: badboys.length });

    if (!isHealthy) {
      throw new HealthCheckError('Dog check failed', result);
    }

    return result;
  }
}</code></pre>
<p><strong>업데이트 된 접근 (NestJS Terminus v12)</strong></p>
<p>버전 12에서 건강 지표는 두 가지 경우에 결과를 반환합니다. Throwing은 더 이상 건강 상태 보고서를 할 수 없습니다. 표시기 중 하나는 <code>up()</code> / <code>down()</code>을 명시적으로 반환하거나 작업이 던지기 때 <code>'down'</code>로 표시하는 <code>attempt()</code>에 작업을 손 :</p>
<pre data-lang="typescript"><code>@Injectable()
export class DogHealthIndicator {
  constructor(
    private readonly dogService: DogService,
    // Inject the \`HealthIndicatorService\` provided by the \`TerminusModule\`
    private readonly healthIndicatorService: HealthIndicatorService,
  ) {}

  async isHealthy(key: string) {
    const indicator = this.healthIndicatorService.check(key);
    const badboys = await this.dogService.getBadboys();

    if (badboys.length &gt; 0) {
      // Mark the indicator as "down" and add additional info to the response
      return indicator.down({ badboys: badboys.length });
    }

    // Mark the health indicator as "up"
    return indicator.up();
  }
}</code></pre>
<p>표시기만 작동이 성공했는지 알 필요가 있다면 (예 : 개 서비스는 가역 가능), <code>attempt()</code>은 더 짧은 형태입니다.</p>
<pre data-lang="typescript"><code>isHealthy(key: string) {
  return this.healthIndicatorService
    .check(key)
    .attempt(() =&gt; this.dogService.ping())
    .withTimeout(1000);
}</code></pre>
<p>내장 데이터베이스, 마이크로서비스 및 gRPC 지표의 <code>timeout</code> 옵션 (예 : <code>db.pingCheck('database', { timeout: 1500 })</code>)가 deprecated입니다. 대신 반환된 시도에 Chain <code>.withTimeout(1500)</code>. 자세한 내용은 Terminus 챕터를 참조하십시오. <a href="#/reliability/terminus#configuring-a-check">↗ Terminus chapter</a></p>
<h2 id="webpack-deprecation-in-cli-workflows">CLI 워크플로우에서 Webpack deprecation</h2>
<p>v12 릴리스는 <code>webpack</code>-centric CLI 워크플로우에서 이동을 표시합니다. Rspack은 이제 Monorepos에 대한 기본 번들러이며, <code>--webpack</code> / <code>--webpackPath</code> CLI 플래그 (<code>webpack</code> / <code>webpackConfigPath</code> 대응 <code>nest-cli.json</code>)는 <code>--builder rspack</code>의 호의로 나뉩니다. 프로젝트 생성 또는 빌드 설정이 <code>webpack</code>에 의존하면 시간이 넘겨집니다.</p>
<p>CLI는 지원 패키지 관리자로 <code>bun</code>을 추가하고 <code>decorator</code> schematic은 이제 <code>Reflector.createDecorator()</code> 양식에 데코레이터를 생성합니다. <code>angular</code> schematic이 제거되었습니다.</p>
<h2 id="new-cli-commands-and-flags">새로운 CLI 명령과 플래그</h2>
<p>CLI는 <code>deploy</code> 명령을 <a href="https://mau.nestjs.com/">Mau</a>로 전달하여 <code>@nestjs/mau</code>를 첫 번째 사용에서 dev 의존성으로 설치합니다.</p>
<pre data-lang="bash"><code>$ nest deploy</code></pre>
<p><code>nest build</code> 및 <code>nest start</code>는 또한 몇 가지 새로운 옵션을 선택:</p>
<ul>
<li><code>--rspackPath [path]</code>: Rspack 구성 파일 경로, deprecated <code>--webpackPath</code>에 반대</li>
<li><code>--emit-declarations</code>: SWC 빌더를 사용할 때 <code>.d.ts</code> 파일을 방출 (<code>nest-cli.json</code>에서 <code>emitDeclarations</code>로도 사용할 수 있음)</li>
<li><code>--no-type-check</code>을 설명합니다. 명시적으로 SWC 유형 검사를 비활성화합니다.</li>
<li><code>--silent</code> : 정보 컴파일러 로그를 억제합니다.</li>
</ul>
<p><code>nest build</code>은 <code>--all</code>과 결합될 때 평행선에 있는 Monorepo 프로젝트를 건설하는 <code>--parallel [concurrency]</code>도 지원합니다. 또한 <code>nest-cli.json</code>는 라이브러리 자산을 응용 빌드로 복사하기위한 <code>includeLibraryAssets</code> 속성을 얻습니다.</p>
<h2 id="route-conflict-diagnostics">경로 충돌 진단</h2>
<p>Nest는 선언 명령의 경로 등록. Express와 같은 순서 과민한 접합기에, 이것은 <code>@Get(':id')</code>가 <code>@Get('me')</code>가 그것을 선언한 후에 침묵하게 그림자를 수 있다는 것을 의미합니다. v12는 <code>NestApplicationOptions</code>에 2개의 <strong>opt-in</strong> 선택권을 이 주소에 추가합니다:</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule, {
  routeConflictPolicy: { duplicate: 'error', shadow: 'warn' },
  routeResolutionStrategy: 'specificity',
});</code></pre>
<p>이전 행동에 기본적으로 두 가지, 그래서 기존 애플리케이션은 당신이 설정하지 않는 한 불확실. 전체 설명에 대한 컨트롤러 챕터를 참조하십시오. <a href="#/controllers#route-conflicts-and-resolution-order">↗ Controllers chapter</a></p>
<h2 id="machine-readable-error-codes">Machine-readable 오류 코드</h2>
<p><code>HttpExceptionOptions</code>은 새로운 <code>errorCode</code> 속성을 수용합니다. 응답 몸으로 일관되게됩니다. 따라서 클라이언트는 메시지 문자열을 파싱 대신 안정적인 식별자에 분기 할 수 있습니다.</p>
<pre data-lang="typescript"><code>throw new BadRequestException('Password is too weak', {
  errorCode: 'WEAK_PASSWORD',
});</code></pre>
<p>예외 필터 챕터에서 Machine-readable error code를 참조하십시오. <a href="#/exception-filters#machine-readable-error-codes">↗ Machine-readable error codes</a></p>
<h2 id="structured-logging-params">구조화 로깅 파라스</h2>
<p><code>ConsoleLogger</code>은 이제 별도의 레코드를 방출 대신 동일한 로그 입력에 첨부 된 구조 된 파라스로 메시지를 전달하는 일반 객체를 처리합니다.</p>
<pre data-lang="typescript"><code>logger.log('User created', { userId: 1, email: 'foo@bar.com' });</code></pre>
<p>JSON 모드에서 <code>params</code> 키 아래 배열되거나 <code>flattenParams</code>를 활성화하면 루트 객체로 퍼집니다. 이 동작은 v12에서 기본적으로 켜집니다. <code>structuredParams: false</code>를 설정하여 이전 동작을 복원합니다. Logger 챕터에서 <a href="#/application/logger#structured-logging-params">Structured logging params</a>을 참조하십시오.</p>
<h2 id="native-observability-support">Native Observability 지원</h2>
<p>버전 12은 공식 <a href="#/observability/overview">@nestjs/observe</a> SDK를 통해 일류 관측성 지원을 추가합니다. 대신 일반 Node.js APM 에이전트를 HTTP 서버에 연결하면, SDK는 <code>instrument</code> 애플리케이션 옵션을 통해 Nest의 자신의 요청 수명주기에 연결합니다. 결과적으로 요청, 작업, 오류 및 추적은 컨트롤러, 프로바이더, 결의자 및 큐 소비자의 관점에서보고됩니다.</p>
<pre data-lang="typescript"><code>// app.module.ts
import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [ObserveModule.forRoot({ serviceId: 'cats-app' })],
})
export class AppModule {}</code></pre>
<pre data-lang="typescript"><code>// main.ts
import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';

const app = await NestFactory.create(AppModule, {
  instrument: ObserveInstrument,
});</code></pre>
<p>여기에 마이그레이션 할 것은 아무것도 없다 : 그것은 새로운, 선택 기능입니다. 자동적합이 무엇인지에 대한 Observability 챕터를 참조하고, 구성 옵션에 대한 SDK 참조. <a href="#/observability/overview">↗ Observability chapter</a> <a href="#/observability/sdk">↗ SDK reference</a></p>
<h2 id="other-notable-release-changes">다른 공개 변경 사항</h2>
<p>어떤 Nest 패키지에 따라 다음 변경 사항을 검토 할 수도 있습니다.</p>
<ul>
<li>Pipe transform Signatures는 더 강한 타입의 안전에 대해 세련되고 <code>ArgumentMetadata</code>은 이제 일반적인 매개 변수를 가지고 있습니다. 손으로 쓰기 기호가있는 사용자 정의 파이프는 유형이 조정 될 수 있습니다.</li>
<li><code>ValidationPipe</code> 오류 형식 : 새로운 <code>errorFormat</code> 옵션 (<code>'list'</code> 또는 <code>'grouped'</code>)은 유효 오류 응답의 모양을 제어합니다.</li>
<li>gRPC 예외 필터: <code>GrpcExceptionFilter</code>, 그리고 상태별 예외의 가족, <code>UNKNOWN</code> 대신 적절한 gRPC 상태 코드에 대한지도 오류. gRPC 챕터를 참조하십시오. <a href="#/microservices/grpc#exception-handling">↗ gRPC chapter</a></li>
<li>Regex Kafka 패턴 : <code>@MessagePattern()</code> 및 <code>@EventPattern()</code>는 이제 Kafka 운송에서 <code>RegExp</code>을받습니다. Kafka 챕터를 참조하십시오. <a href="#/microservices/kafka#regular-expression-patterns">↗ Kafka chapter</a></li>
<li>요청-경우 WebSocket Gateways: 게이트웨이는 이제 <code>REQUEST</code> 토큰을 통해 소켓 주입 가능한 요청경우 제공업체를 지원한다. 게이트웨이 챕터를 참조하십시오. <a href="#/websockets/gateways#request-scoped-gateways">↗ Gateways chapter</a></li>
<li>WebSocket 단자 이유: <code>handleDisconnect</code>는 이제 단자에 대한 이유를 받을 수 있습니다.</li>
<li>Microservices pre-request Hook: 메시지 핸들러가 호출되기 전에 새로운 후크 실행.</li>
<li>Express 우아한 폐쇄 : Express 어댑터는 이제 폐쇄에 인-Flight 요청을 배수합니다.</li>
<li>HTTP 어댑터 오류 매핑은 핵심, Express 및 Fastify 어댑터를 통해 재생되었습니다.</li>
</ul>
<p>이 영역 중 하나에 따라 업그레이드 후 테스트 스위트와 동일한 동작을 확인합니다.</p>
<h2 id="switching-your-project-to-esm">ESM에 프로젝트를 전환</h2>
<blockquote>
<p>선택 이 섹션과 다음 하나는 왜 그들은 지속되는 v12에 격상시키는의 일부가 아닙니다. CommonJS 애플리케이션은 v12에 변경되지 않습니다 : <code>nest upgrade</code>은 모듈 형식을 만지지 않으며 프레임워크의 아무것도 전환해야 합니다. ESM에 프로젝트를 이동하려는 경우만 읽으십시오. 어떤 일정에 맞는지.</p>
</blockquote>
<p>스위치 자체는 <code>package.json</code>에서 <code>tsconfig.json</code>로 작동하지 않습니다. <code>module</code>로 <code>type</code> 필드를 추가하십시오.</p>
<pre data-lang="json"><code>{
  "name": "my-app",
  "type": "module"
}</code></pre>
<p>단 하나의 필드는 Node<code>.js</code> (및 <code>"module": "nodenext"</code>, TypeScript를 통해)를 ESM으로 <code>.js</code> 출력을 치료합니다.</p>
<p><code>tsconfig.json</code>을 변경할 필요가 있는지 여부는 프로젝트가 얼마나 오래 된지에 따라 달라집니다.</p>
<ul>
<li>최근 v11 CLI (<code>@nestjs/schematics</code> 11.0.6 이상)로 생성 된 프로젝트는 이미 <code>"module": "nodenext"</code> 및 <code>"moduleResolution": "nodenext"</code>을 사용합니다. <code>tsconfig.json</code>의 아무것도 변경해야하며 <code>"type": "module"</code>를 충분히 추가합니다.</li>
<li>이전 릴리스 (v10 또는 초기 v11)로 생성 된 프로젝트는 일반적으로 <code>"module": "commonjs"</code> 및 <code>moduleResolution</code> 항목이 없습니다. <code>"type": "module"</code>를 추가하기 전에 두 업데이트 :</li>
</ul>
<pre data-lang="json"><code>{
  "compilerOptions": {
    "module": "nodenext",
    "moduleResolution": "nodenext",
    "resolvePackageJsonExports": true,
    "target": "ES2023"
  }
}</code></pre>
<p>참고를 위해 <code>nest new</code>가 생성하는 ESM 프로젝트에서 사용되는 완전한 <code>compilerOptions</code> 세트입니다.</p>
<pre data-lang="json"><code>{
  "compilerOptions": {
    "module": "nodenext",
    "moduleResolution": "nodenext",
    "resolvePackageJsonExports": true,
    "esModuleInterop": true,
    "isolatedModules": true,
    "declaration": true,
    "removeComments": true,
    "emitDecoratorMetadata": true,
    "experimentalDecorators": true,
    "allowSyntheticDefaultImports": true,
    "target": "ES2023",
    "sourceMap": true,
    "outDir": "./dist",
    "rootDir": ".",
    "incremental": true,
    "skipLibCheck": true,
    "strict": true,
    "strictPropertyInitialization": false,
    "types": ["vitest/globals", "node"]
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>nest-cli.json</code> 및 <code>tsconfig.build.json</code>는 CommonJS 및 ESM 프로젝트 변형과 동일하므로 변경 사항이 없습니다. 위의 <code>types</code> 항목은 ESM 프로젝트가 기본적으로 Vitest로만 다르기 때문에 다릅니다. Jest의 CommonJS 프로젝트는 <code>["node", "jest"]</code>를 대신 사용합니다.</p>
</blockquote>
<blockquote>
<p>경고 <code>"module": "nodenext"</code> 가장 가까운 <code>package.json</code>에서 각 파일의 모듈 형식을 파생합니다. <code>"type": "module"</code>를 추가하면 프로젝트의 모든 <code>.ts</code> 파일이 방출되고 TypeScript가 아래 설명된 누락된 가져오기 확장을 보고하는 방법을 변경합니다. 의향이 아닌 동일한 패스로 수정할 수 있습니다.</p>
</blockquote>
<h2 id="moving-your-own-code-to-esm">ESM에 자신의 코드를 이동</h2>
<p>구성으로, 가장 자주주의가 상대 가져오기과 CommonJS-only 글로벌이 필요한 코드를 두 가지.</p>
<p>상대 가져오기은 파일 확장을 수행해야 합니다 :</p>
<pre data-lang="typescript"><code>// Before
import { AppModule } from './app.module';

// After
import { AppModule } from './app.module.js';</code></pre>
<p>확장은 <code>.js</code> 소스 파일이 <code>.ts</code>이지만, specifier가 방출 된 파일에 나타납니다.</p>
<p><code>__dirname</code> 및 <code>__filename</code>는 ESM에 존재하지 않습니다. 대신 <code>import.meta.dirname</code>를 사용 (또는 <code>import.meta.url</code>를 <code>fileURLToPath</code> 이상 Node.js 버전):</p>
<pre data-lang="typescript"><code>// Before
protoPath: join(__dirname, 'hero/hero.proto'),

// After
protoPath: join(import.meta.dirname, 'hero/hero.proto'),</code></pre>
<p>마찬가지로 <code>require()</code>은 사용할 수 없습니다. 만약 당신이 interop에 필요한 경우, <code>node:module</code>에서 <code>createRequire(import.meta.url)</code>로 명시적으로 생성하십시오.</p>
<blockquote>
<p>이 문서의 전체에서 많은 코드 샘플은 위의 ESM 컨벤션을 사용합니다. 프로젝트가 여전히 CommonJS 인 경우 <code>.js</code> 확장을 드롭하고 <code>__dirname</code>을 유지하고 <code>bootstrap()</code>를 <code>await</code>없이 호출하십시오.</p>
</blockquote>
`,
  en: `<p>This article walks you through migrating from NestJS version 11 to version 12. Version 12 centers on ESM packages, updated CLI defaults, first-class support for <a href="https://standardschema.dev/">Standard Schema</a>-based validation and serialization, and native <a href="#/observability/overview">observability</a> support.</p>
<blockquote>
<p><strong>Hint</strong> If your project is on a major version older than v11, see <a href="#/faq/versions">Version compatibility</a> for the guides that bring it to v11 first.</p>
</blockquote>
<h2 id="upgrading-packages">Upgrading packages</h2>
<p>Start by upgrading the Nest CLI itself, because the upgrade command used below ships with it:</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli@latest @nestjs/schematics@latest</code></pre>
<p>If your project keeps the CLI as a local dev dependency, update it there as well, together with TypeScript. <code>@nestjs/schematics</code> v12 requires TypeScript 6 as a peer dependency, so npm refuses to install it next to TypeScript 5:</p>
<pre data-lang="bash"><code>$ npm i -D @nestjs/cli@latest @nestjs/schematics@latest typescript@^6</code></pre>
<p>If npm still reports a peer dependency conflict, your lockfile most likely pins an older <code>ts-jest</code> or <code>typescript-eslint</code> release that doesn't accept TypeScript 6. Both come with projects generated by the v11 CLI. Run <code>npm update ts-jest typescript-eslint</code> to move them to newer releases within their current ranges, then run the command above again.</p>
<p>With the latest CLI in place, run <code>nest upgrade</code> from the root of your project:</p>
<pre data-lang="bash"><code>$ nest upgrade</code></pre>
<p>The command moves every recognized <code>@nestjs/*</code> package to its v12-compatible major at once, so the framework, platform adapters, and companion packages stay in sync, and then installs them. It also bumps TypeScript to v6 and applies the mechanical parts of the migration described in this guide (<code>nest-cli.json</code> webpack options, the GraphQL <code>playground</code> and subscriptions transport changes, the NATS package swap, and <code>@nestjs/config</code> validation options). Finally, it prints a report of everything it changed, plus notes on the behavioral changes it can't migrate for you. To see that report without touching your files, run the command with <code>--dry-run</code> first. See <a href="#/cli/usages#nest-upgrade">nest upgrade</a> for the full list of steps and options.</p>
<blockquote>
<p><strong>Hint</strong> <code>nest upgrade</code> replaces the manual <a href="https://npmjs.com/package/npm-check-updates">npm-check-updates (ncu)</a> flow previously recommended here. You can still upgrade packages manually if you prefer; what matters is that every Nest package moves to the same major at once. The command only bumps the CLI dependency inside your project, which is why you upgrade the global binary first.</p>
</blockquote>
<h2 id="nodejs-requirements">Node.js requirements</h2>
<p>The Node.js requirement differs depending on whether you are <strong>running</strong> an application or <strong>generating</strong> code with the CLI:</p>
<table>
<thead>
<tr>
<th>What you are doing</th>
<th>Minimum Node.js</th>
</tr>
</thead>
<tbody><tr>
<td>Running a Nest 12 application</td>
<td><strong>v20.19+</strong>, or <strong>v22.12+</strong> on the 22.x line</td>
</tr>
<tr>
<td><code>nest new</code>, <code>nest generate</code>, <code>nest upgrade</code> (<code>@nestjs/schematics</code>)</td>
<td><strong>v22.22.3+</strong>, <strong>v24.15+</strong>, or <strong>v26+</strong></td>
</tr>
</tbody></table>
<p><code>@nestjs/core</code> itself still declares <code>&gt;= 20</code>, but the v12 packages are ESM-only, and consuming them from a CommonJS application relies on <code>require(esm)</code>, which is unflagged only from Node.js 20.19 and 22.12 onwards. The 21.x line never received it and is not supported. <code>nest upgrade</code> enforces exactly this and refuses to run on an older release.</p>
<p>AWS Lambda disables <code>require(esm)</code> by default on its Node.js 20, 22, and 24 runtimes, even when the corresponding upstream Node.js release enables it. To run a CommonJS Nest 12 application on these Lambda runtimes, enable it through the function's <code>NODE_OPTIONS</code> environment variable:</p>
<pre data-lang="text"><code>NODE_OPTIONS=--experimental-require-module</code></pre>
<p>If <code>NODE_OPTIONS</code> already contains other flags, append this flag to the existing value. See the <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-nodejs.html#nodejs-experimental">AWS Lambda documentation</a> for details and for the support limitations of experimental features.</p>
<p>The CLI's schematics have a higher floor of their own: <code>@nestjs/schematics</code> requires <strong>Node.js v22.22.3+, v24.15+, or v26+</strong>, inherited from the Angular devkit it builds on. Scaffolding and upgrading therefore need a newer runtime than running the framework does. The 23.x and 25.x lines, as well as earlier 22.x and 24.x releases, are excluded.</p>
<blockquote>
<p><strong>Hint</strong> The simplest way to satisfy every requirement is to run the latest active LTS release. Pick the bare minimum only if you have a specific reason to stay there. If you do, keep in mind that Node.js 20.19 is enough to run your application, but not to use the CLI's generators.</p>
</blockquote>
<h2 id="esm-packages">ESM packages</h2>
<p>All core Nest packages now ship as ESM. For most existing applications, this is much less disruptive than it would have been a few years ago, because modern Node.js releases support <code>require(esm)</code>.</p>
<blockquote>
<p><strong>Hint</strong> Migrating <strong>your own</strong> application to ESM is entirely optional and <strong>not</strong> part of upgrading to v12. Because Nest's ESM packages can be consumed from CommonJS through <code>require(esm)</code>, a CommonJS application can upgrade to v12 and stay CommonJS for as long as you like; <code>nest upgrade</code> deliberately leaves your module format alone. Whether you switch is a matter of preference. If you decide to, the last two sections of this guide, <a href="#/migration-guide#switching-your-project-to-esm">Switching your project to ESM</a> and <a href="#/migration-guide#moving-your-own-code-to-esm">Moving your own code to ESM</a>, walk you through it.</p>
</blockquote>
<p>In practice, this means:</p>
<ul>
<li>Many existing CommonJS applications continue to work without a full rewrite</li>
<li>Review custom bootstrapping scripts, build tooling, and test runners if they make assumptions about CommonJS-only packages</li>
<li>If you maintain a custom bundler or runtime configuration, make sure it matches the module format your project actually uses</li>
</ul>
<p>For new projects, the CLI now lets you choose between a CommonJS and an ESM project layout.</p>
<h2 id="new-project-defaults">New project defaults</h2>
<p><code>nest new</code> now prompts you to choose whether to generate a CommonJS or an ESM project.</p>
<ul>
<li>ESM projects use Vitest by default (CommonJS projects use Jest)</li>
<li>All generated projects use oxlint by default</li>
</ul>
<p>This only changes what the CLI scaffolds for you. Existing projects can keep their current tooling and migrate on their own schedule.</p>
<h2 id="testing-stack">Testing stack</h2>
<p>Nest's testing utilities remain the same. The main change is the default stack used by generated ESM projects and by the framework's own repositories and samples: Vitest is now the primary default for ESM workflows.</p>
<p>If your application already uses a different test runner, you don't need to migrate immediately. <code>@nestjs/testing</code> remains test-runner agnostic.</p>
<blockquote>
<p><strong>Warning</strong> If you stay on Jest, note that it can load the ESM-only v12 packages only on Node.js v24.9 or later (older versions fail with <code>ERR_REQUIRE_ASYNC_MODULE</code>). Run your test suite on Node.js v24.9+, or consider migrating to Vitest. <code>nest upgrade</code> bumps Jest to v30 and warns about this.</p>
</blockquote>
<p>When you do decide to migrate:</p>
<ul>
<li>Update your <code>test</code>, <code>test:watch</code>, <code>test:cov</code>, and <code>test:e2e</code> scripts</li>
<li>Review any runner-specific globals and replace them with Vitest equivalents where needed</li>
<li>Check your <code>supertest</code> imports in E2E tests if your Vitest setup expects default imports</li>
</ul>
<h2 id="linting-defaults">Linting defaults</h2>
<p>Newly generated projects use oxlint by default. You only need to migrate if you want your repository to match the new CLI scaffolding.</p>
<h2 id="route-decorator-schemas">Route decorator schemas</h2>
<p>Nest adds a new <code>schema</code> option to route parameter decorators such as <code>@Body()</code>, <code>@Query()</code>, <code>@Param()</code>, and <code>@RawBody()</code>. The schema metadata is designed for <a href="https://standardschema.dev/">Standard Schema</a>-compatible libraries such as Zod, Valibot, and ArkType.</p>
<p>For example:</p>
<pre data-lang="typescript"><code>@Post()
create(@Body({ schema: createUserSchema }) body: CreateUserDto) {
  return this.usersService.create(body);
}

@Get(':id')
findOne(@Param('id', { schema: z.coerce.number().int().positive() }) id: number) {
  return this.usersService.findOne(id);
}</code></pre>
<p>On its own, the decorator only attaches schema metadata. To validate against it, register the built-in <code>StandardSchemaValidationPipe</code>:</p>
<pre data-lang="typescript"><code>app.useGlobalPipes(new StandardSchemaValidationPipe());</code></pre>
<p>This is a schema-first alternative to the traditional <code>ValidationPipe</code> plus <code>class-validator</code> flow. The same schemas can also feed OpenAPI generation (see <a href="#/openapi/introduction#standard-schema-zod-valibot">Standard Schema (Zod, Valibot)</a>).</p>
<p>The existing decorator-based approach remains fully supported, and there are no plans to remove it. The <code>schema</code> option is an additional choice for teams that prefer schema-first libraries such as Zod.</p>
<h2 id="standard-schema-serialization">Standard Schema serialization</h2>
<p>Nest also introduces <code>StandardSchemaSerializerInterceptor</code>, which validates and transforms outgoing responses with the same Standard Schema ecosystem.</p>
<pre data-lang="typescript"><code>@UseInterceptors(StandardSchemaSerializerInterceptor)
@SerializeOptions({ schema: userResponseSchema })
@Get(':id')
findOne(@Param('id') id: string) {
  return this.usersService.findOne(id);
}</code></pre>
<p>Use it when you want a schema, instead of <code>class-transformer</code> decorators, to drive response shaping.</p>
<h2 id="graphql-ide-configuration">GraphQL IDE configuration</h2>
<p>GraphiQL is now the default GraphQL IDE. If you need to customize it, pass a <code>graphiql</code> options object instead of setting <code>graphiql: true</code>.</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  graphiql: {
    url: '/graphql',
    headers: {
      authorization: 'Bearer &lt;token&gt;',
    },
    shouldPersistHeaders: true,
    isHeadersEditorEnabled: true,
  },
});</code></pre>
<p>This customizes the IDE endpoint and editor behavior while keeping GraphiQL enabled.</p>
<h2 id="graphql-subscriptions-transport">GraphQL subscriptions transport</h2>
<p>The latest <code>@nestjs/graphql</code> release removes support for <code>subscriptions-transport-ws</code>. Use <code>graphql-ws</code> for GraphQL subscriptions instead.</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  subscriptions: {
    'graphql-ws': true,
  },
});</code></pre>
<p>If your application still depends on <code>subscriptions-transport-ws</code>, plan that migration as part of your GraphQL package upgrade.</p>
<h2 id="nats-v3">NATS v3</h2>
<p>The microservices package now targets NATS v3, which includes a breaking dependency change. If you use the NATS transport, replace the old <code>nats</code> package with <code>@nats-io/transport-node</code>:</p>
<pre data-lang="bash"><code>$ npm uninstall nats
$ npm install @nats-io/transport-node</code></pre>
<p>If your application imports NATS helpers directly, install <code>@nats-io/nats-core</code> as well and update those imports. NATS v3 also dropped the <code>StringCodec</code> and <code>JSONCodec</code> helpers. For example, the <code>headers()</code> helper now comes from <code>@nats-io/nats-core</code>:</p>
<pre data-lang="typescript"><code>import * as nats from '@nats-io/nats-core';
import { NatsRecordBuilder } from '@nestjs/microservices';

const headers = nats.headers();
headers.set('x-version', '1.0.0');

const record = new NatsRecordBuilder(payload).setHeaders(headers).build();
return this.client.send('record-builder-duplex', record);</code></pre>
<p>Also review any custom serializers or deserializers. Nest now serializes NATS packets as JSON strings, and custom NATS deserializers receive the full NATS message object instead of a raw <code>Uint8Array</code>. In practice, custom deserializers should read the payload with <code>msg.json()</code> instead of decoding bytes manually.</p>
<h2 id="lifecycle-hook-ordering">Lifecycle hook ordering</h2>
<p>Lifecycle hooks are now called by component hierarchy level. This can change the execution order of hooks such as <code>onModuleInit</code>, <code>onApplicationBootstrap</code>, and the shutdown hooks when multiple providers or modules depend on one another.</p>
<p>If your application relies on a specific hook order between related providers, review that flow during the upgrade and update any assumptions in initialization logic, teardown logic, or tests.</p>
<h2 id="optional-is-no-longer-inherited-by-a-redeclared-constructor"><code>@Optional()</code> is no longer inherited by a redeclared constructor</h2>
<p>Nest now reads the optional markers of constructor parameters from the class that declares the constructor. A subclass that declares its own constructor no longer inherits the markers of its parent's constructor, so Nest throws <code>UnknownDependenciesException</code> where v11 resolved such a parameter as <code>undefined</code>.</p>
<p>This is deliberate: a dependency that was genuinely missing used to resolve to <code>undefined</code> silently. Declare the marker again in the subclass's constructor:</p>
<pre data-lang="typescript"><code>@Injectable()
class Child extends Base {
  constructor(@Optional() options?: Options) {
    super(options);
  }
}</code></pre>
<p>Starting with NestJS v12.1, a subclass without its own constructor keeps the optional markers of its parent's constructor, as in v11. Versions 12.0.x dropped them in this case too.</p>
<h2 id="class-validator-and-class-transformer">class-validator and class-transformer</h2>
<p>The existing decorator-based workflow still works in v12. <code>ValidationPipe</code> and <code>ClassSerializerInterceptor</code> remain supported and are still a good fit for class-based DTO projects.</p>
<p>Version 12 broadens the built-in options rather than replacing the existing ones:</p>
<ul>
<li>Use <code>ValidationPipe</code> when your DTOs are class-based and rely on decorators</li>
<li>Use <code>StandardSchemaValidationPipe</code> when your validation library already exposes a Standard Schema-compatible schema</li>
<li>Use <code>ClassSerializerInterceptor</code> when your response shaping is based on <code>class-transformer</code></li>
<li>Use <code>StandardSchemaSerializerInterceptor</code> when your response shape should be derived from a schema</li>
</ul>
<h2 id="config-module">Config module</h2>
<p><code>@nestjs/config</code> moves from Joi-specific validation to <a href="https://standardschema.dev/">Standard Schema</a>. The <code>validationSchema</code> option now accepts any Standard Schema-compatible schema, such as Zod, Valibot, or ArkType.</p>
<pre data-lang="typescript"><code>import { z } from 'zod';

ConfigModule.forRoot({
  validationSchema: z.object({
    NODE_ENV: z
      .enum(['development', 'production', 'test', 'provision'])
      .default('development'),
    PORT: z.coerce.number().default(3000),
  }),
});</code></pre>
<p>Because validation is no longer tied to a single library, we now recommend a modern Standard Schema library such as Zod for new projects, and the <a href="#/application/configuration#schema-validation">Configuration chapter</a> has been rewritten around it.</p>
<p>Your existing Joi schemas still work, with two caveats:</p>
<ul>
<li>You must upgrade to <strong>Joi v18 or later</strong>, which implements the Standard Schema specification</li>
<li>Library-specific settings previously passed directly under <code>validationOptions</code> now go under <code>validationOptions.libraryOptions</code></li>
</ul>
<pre data-lang="typescript"><code>// Before
validationOptions: {
  allowUnknown: false,
  abortEarly: true,
},

// After
validationOptions: {
  libraryOptions: {
    allowUnknown: false,
    abortEarly: true,
  },
},</code></pre>
<p>For Joi schemas, <code>@nestjs/config</code> keeps its historical defaults of <code>allowUnknown: true</code> and <code>abortEarly: false</code>, and merges anything you pass on top of them.</p>
<h2 id="terminus-module">Terminus module</h2>
<p>The legacy health indicator API, deprecated in version 11, has been removed. If your custom health indicators still extend <code>HealthIndicator</code> or throw a <code>HealthCheckError</code>, migrate them to <code>HealthIndicatorService</code>.</p>
<p><strong>Previous Approach</strong></p>
<p>Before version 12, a custom health indicator could report an unhealthy state by throwing a <code>HealthCheckError</code>:</p>
<pre data-lang="typescript"><code>@Injectable()
export class DogHealthIndicator extends HealthIndicator {
  constructor(private readonly dogService: DogService) {
    super();
  }

  async isHealthy(key: string) {
    const badboys = await this.dogService.getBadboys();
    const isHealthy = badboys.length === 0;
    const result = this.getStatus(key, isHealthy, { badboys: badboys.length });

    if (!isHealthy) {
      throw new HealthCheckError('Dog check failed', result);
    }

    return result;
  }
}</code></pre>
<p><strong>Updated Approach (NestJS Terminus v12)</strong></p>
<p>In version 12, the health indicator returns its result in both cases. Throwing is no longer a way to report an unhealthy state. The indicator either returns <code>up()</code> / <code>down()</code> explicitly, or hands the operation to <code>attempt()</code>, which marks the indicator as <code>'down'</code> when the operation throws:</p>
<pre data-lang="typescript"><code>@Injectable()
export class DogHealthIndicator {
  constructor(
    private readonly dogService: DogService,
    // Inject the \`HealthIndicatorService\` provided by the \`TerminusModule\`
    private readonly healthIndicatorService: HealthIndicatorService,
  ) {}

  async isHealthy(key: string) {
    const indicator = this.healthIndicatorService.check(key);
    const badboys = await this.dogService.getBadboys();

    if (badboys.length &gt; 0) {
      // Mark the indicator as "down" and add additional info to the response
      return indicator.down({ badboys: badboys.length });
    }

    // Mark the health indicator as "up"
    return indicator.up();
  }
}</code></pre>
<p>If the indicator only needs to know whether an operation succeeded (e.g., that the dog service is reachable), <code>attempt()</code> is the shorter form:</p>
<pre data-lang="typescript"><code>isHealthy(key: string) {
  return this.healthIndicatorService
    .check(key)
    .attempt(() =&gt; this.dogService.ping())
    .withTimeout(1000);
}</code></pre>
<p>The <code>timeout</code> option of the built-in database, microservice, and gRPC indicators (e.g., <code>db.pingCheck('database', { timeout: 1500 })</code>) is deprecated. Chain <code>.withTimeout(1500)</code> on the returned attempt instead. See the <a href="#/reliability/terminus#configuring-a-check">Terminus chapter</a> for details.</p>
<h2 id="webpack-deprecation-in-cli-workflows">Webpack deprecation in CLI workflows</h2>
<p>The v12 release also marks the shift away from webpack-centric CLI workflows. Rspack is now the default bundler for monorepos, and the <code>--webpack</code> / <code>--webpackPath</code> CLI flags (and their <code>webpack</code> / <code>webpackConfigPath</code> counterparts in <code>nest-cli.json</code>) are deprecated in favor of <code>--builder rspack</code>. If your project generation or build setup relies on webpack, plan to migrate it over time.</p>
<p>The CLI also adds <code>bun</code> as a supported package manager, and the <code>decorator</code> schematic now generates decorators in the <code>Reflector.createDecorator()</code> form. The <code>angular</code> schematic has been removed.</p>
<h2 id="new-cli-commands-and-flags">New CLI commands and flags</h2>
<p>The CLI gains a <code>deploy</code> command that forwards to <a href="https://mau.nestjs.com/">Mau</a>, installing <code>@nestjs/mau</code> as a dev dependency on first use:</p>
<pre data-lang="bash"><code>$ nest deploy</code></pre>
<p><code>nest build</code> and <code>nest start</code> also pick up several new options:</p>
<ul>
<li><code>--rspackPath [path]</code>: path to a Rspack configuration file, the counterpart to the deprecated <code>--webpackPath</code></li>
<li><code>--emit-declarations</code>: emit <code>.d.ts</code> files when using the SWC builder (also available as <code>emitDeclarations</code> in <code>nest-cli.json</code>)</li>
<li><code>--no-type-check</code>: explicitly disable SWC type checking</li>
<li><code>--silent</code>: suppress informational compiler logs</li>
</ul>
<p><code>nest build</code> also supports <code>--parallel [concurrency]</code>, which builds monorepo projects in parallel when combined with <code>--all</code>. In addition, <code>nest-cli.json</code> gains an <code>includeLibraryAssets</code> property for copying library assets into an application build.</p>
<h2 id="route-conflict-diagnostics">Route conflict diagnostics</h2>
<p>Nest registers routes in declaration order. On order-sensitive adapters such as Express, this means <code>@Get(':id')</code> can silently shadow a <code>@Get('me')</code> declared after it. v12 adds two <strong>opt-in</strong> options to <code>NestApplicationOptions</code> to address this:</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule, {
  routeConflictPolicy: { duplicate: 'error', shadow: 'warn' },
  routeResolutionStrategy: 'specificity',
});</code></pre>
<p>Both default to the previous behavior, so existing applications are unaffected unless you set them. See the <a href="#/controllers#route-conflicts-and-resolution-order">Controllers chapter</a> for the full description.</p>
<h2 id="machine-readable-error-codes">Machine-readable error codes</h2>
<p><code>HttpExceptionOptions</code> accepts a new <code>errorCode</code> property. It is serialized into the response body, so clients can branch on a stable identifier instead of parsing the message string:</p>
<pre data-lang="typescript"><code>throw new BadRequestException('Password is too weak', {
  errorCode: 'WEAK_PASSWORD',
});</code></pre>
<p>See <a href="#/exception-filters#machine-readable-error-codes">Machine-readable error codes</a> in the Exception filters chapter.</p>
<h2 id="structured-logging-params">Structured logging params</h2>
<p><code>ConsoleLogger</code> now treats plain objects passed after the message as structured params attached to the same log entry, instead of emitting them as separate records:</p>
<pre data-lang="typescript"><code>logger.log('User created', { userId: 1, email: 'foo@bar.com' });</code></pre>
<p>In JSON mode, they are nested under a <code>params</code> key, or spread into the root object if you enable <code>flattenParams</code>. This behavior is on by default in v12; set <code>structuredParams: false</code> to restore the previous behavior. See <a href="#/application/logger#structured-logging-params">Structured logging params</a> in the Logger chapter.</p>
<h2 id="native-observability-support">Native observability support</h2>
<p>Version 12 adds first-class observability support through the official <a href="#/observability/overview"><code>@nestjs/observe</code></a> SDK. Instead of attaching a generic Node.js APM agent to the HTTP server, the SDK plugs into Nest's own request lifecycle through the <code>instrument</code> application option. As a result, requests, jobs, errors, and traces are reported in terms of your controllers, providers, resolvers, and queue consumers.</p>
<pre data-lang="typescript"><code>// app.module.ts
import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [ObserveModule.forRoot({ serviceId: 'cats-app' })],
})
export class AppModule {}</code></pre>
<pre data-lang="typescript"><code>// main.ts
import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';

const app = await NestFactory.create(AppModule, {
  instrument: ObserveInstrument,
});</code></pre>
<p>There is nothing to migrate here: it is a new, opt-in capability. See the <a href="#/observability/overview">Observability chapter</a> for what auto-instrumentation covers, and the <a href="#/observability/sdk">SDK reference</a> for configuration options.</p>
<h2 id="other-notable-release-changes">Other notable release changes</h2>
<p>Depending on which Nest packages you use, you may also want to review the following changes:</p>
<ul>
<li><strong>Pipe transform signatures</strong> have been refined for stronger type safety, and <code>ArgumentMetadata</code> now takes a generic parameter. Custom pipes with hand-written signatures may need their types adjusted.</li>
<li><strong><code>ValidationPipe</code> error format</strong>: the new <code>errorFormat</code> option (<code>'list'</code> or <code>'grouped'</code>) controls the shape of validation error responses.</li>
<li><strong>gRPC exception filter</strong>: <code>GrpcExceptionFilter</code>, plus a family of status-specific exceptions, maps errors to the proper gRPC status codes instead of <code>UNKNOWN</code>. See the <a href="#/microservices/grpc#exception-handling">gRPC chapter</a>.</li>
<li><strong>Regex Kafka patterns</strong>: <code>@MessagePattern()</code> and <code>@EventPattern()</code> now accept a <code>RegExp</code> on the Kafka transport. See the <a href="#/microservices/kafka#regular-expression-patterns">Kafka chapter</a>.</li>
<li><strong>Request-scoped WebSocket gateways</strong>: gateways now support request-scoped providers, with the socket injectable through the <code>REQUEST</code> token. See the <a href="#/websockets/gateways#request-scoped-gateways">Gateways chapter</a>.</li>
<li><strong>WebSocket disconnect reason</strong>: <code>handleDisconnect</code> can now receive the reason for the disconnection.</li>
<li><strong>Microservices pre-request hook</strong>: a new hook runs before a message handler is invoked.</li>
<li><strong>Express graceful shutdown</strong>: the Express adapter now drains in-flight requests on shutdown.</li>
<li><strong>HTTP adapter error mapping</strong> has been reworked across the core, Express, and Fastify adapters.</li>
</ul>
<p>If you depend on one of these areas, verify the corresponding behavior with your test suite after upgrading.</p>
<h2 id="switching-your-project-to-esm">Switching your project to ESM</h2>
<blockquote>
<p><strong>Optional</strong> This section and the next one are <strong>not</strong> part of upgrading to v12, which is why they come last. A CommonJS application runs on v12 unchanged: <code>nest upgrade</code> doesn't touch your module format, and nothing in the framework requires you to switch. Read on only if you <em>want</em> to move your project to ESM, on whatever schedule suits you.</p>
</blockquote>
<p>The switch itself happens in <code>package.json</code>, not in <code>tsconfig.json</code>. Add a <code>type</code> field set to <code>module</code>:</p>
<pre data-lang="json"><code>{
  "name": "my-app",
  "type": "module"
}</code></pre>
<p>That single field tells Node.js (and, through <code>"module": "nodenext"</code>, TypeScript) to treat your <code>.js</code> output as ESM.</p>
<p>Whether you also need to change <code>tsconfig.json</code> depends on how old your project is:</p>
<ul>
<li><strong>Projects generated with a recent v11 CLI</strong> (<code>@nestjs/schematics</code> 11.0.6 or later) already use <code>"module": "nodenext"</code> and <code>"moduleResolution": "nodenext"</code>. Nothing in <code>tsconfig.json</code> needs to change; adding <code>"type": "module"</code> is enough.</li>
<li><strong>Projects generated with earlier releases</strong> (v10, or early v11) typically still have <code>"module": "commonjs"</code> and no <code>moduleResolution</code> entry. Update both before adding <code>"type": "module"</code>:</li>
</ul>
<pre data-lang="json"><code>{
  "compilerOptions": {
    "module": "nodenext",
    "moduleResolution": "nodenext",
    "resolvePackageJsonExports": true,
    "target": "ES2023"
  }
}</code></pre>
<p>For reference, this is the complete <code>compilerOptions</code> set used by the ESM project that <code>nest new</code> generates:</p>
<pre data-lang="json"><code>{
  "compilerOptions": {
    "module": "nodenext",
    "moduleResolution": "nodenext",
    "resolvePackageJsonExports": true,
    "esModuleInterop": true,
    "isolatedModules": true,
    "declaration": true,
    "removeComments": true,
    "emitDecoratorMetadata": true,
    "experimentalDecorators": true,
    "allowSyntheticDefaultImports": true,
    "target": "ES2023",
    "sourceMap": true,
    "outDir": "./dist",
    "rootDir": ".",
    "incremental": true,
    "skipLibCheck": true,
    "strict": true,
    "strictPropertyInitialization": false,
    "types": ["vitest/globals", "node"]
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>nest-cli.json</code> and <code>tsconfig.build.json</code> are identical in the CommonJS and ESM project variants, so neither needs changes. The <code>types</code> entry above differs only because ESM projects default to Vitest; a CommonJS project on Jest uses <code>["node", "jest"]</code> instead.</p>
</blockquote>
<blockquote>
<p><strong>Warning</strong> <code>"module": "nodenext"</code> derives the module format of each file from the nearest <code>package.json</code>. Adding <code>"type": "module"</code> therefore changes how <strong>every</strong> <code>.ts</code> file in the project is emitted, and TypeScript starts reporting the missing import extensions described below. Expect to fix them in the same pass rather than incrementally.</p>
</blockquote>
<h2 id="moving-your-own-code-to-esm">Moving your own code to ESM</h2>
<p>With the configuration in place, the two things in your own code that most often need attention are relative imports and CommonJS-only globals.</p>
<p>Relative imports must carry a file extension:</p>
<pre data-lang="typescript"><code>// Before
import { AppModule } from './app.module';

// After
import { AppModule } from './app.module.js';</code></pre>
<p>The extension is <code>.js</code> even though the source file is <code>.ts</code>, because the specifier refers to the emitted file.</p>
<p><code>__dirname</code> and <code>__filename</code> do not exist in ESM. Use <code>import.meta.dirname</code> instead (or <code>import.meta.url</code> with <code>fileURLToPath</code> on older Node.js versions):</p>
<pre data-lang="typescript"><code>// Before
protoPath: join(__dirname, 'hero/hero.proto'),

// After
protoPath: join(import.meta.dirname, 'hero/hero.proto'),</code></pre>
<p>Similarly, <code>require()</code> is unavailable. If you need it for interop, create it explicitly with <code>createRequire(import.meta.url)</code> from <code>node:module</code>.</p>
<blockquote>
<p><strong>Hint</strong> Many code samples throughout these docs use the ESM conventions above. If your project is still CommonJS, drop the <code>.js</code> extensions, keep <code>__dirname</code>, and call <code>bootstrap()</code> without <code>await</code>.</p>
</blockquote>
`
})
