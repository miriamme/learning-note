registerDocument("/openapi/introduction", {
  ko: `<p><a href="https://swagger.io/specification/">OpenAPI</a> 사양은 RESTful API를 설명하는 언어의 정의 형식입니다. Nest는 코드를 데코레이터에서 이러한 사양을 생성하는 전용 모듈을 제공합니다. <a href="https://github.com/nestjs/swagger">↗ module</a></p>
<h2 id="installation">설치</h2>
<p>시작하려면 필수 의존도를 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm install --save @nestjs/swagger</code></pre>
<blockquote>
<p>경고 당신이 Fastify를 사용하는 경우에, 또한 <code>@fastify/static</code>를 설치하십시오:</p>
<pre data-lang="bash"><code>$ npm install --save @fastify/static</code></pre>
</blockquote>
<h2 id="bootstrap">부트 스트랩</h2>
<p>설치가 완료되면 <code>main.ts</code> 파일을 열고 <code>SwaggerModule</code> 클래스를 사용하여 Swagger를 초기화합니다.</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('Cats example')
    .setDescription('The cats API description')
    .setVersion('1.0')
    .addTag('cats')
    .build();
  const documentFactory = () =&gt; SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, documentFactory);

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<blockquote>
<p><strong>Hint</strong>는 <code>SwaggerModule.createDocument()</code>을 공장 기능에 감싸는 것은 문서가 처음에 저장하는 첫번째 요청될 때까지 문서 생성을 답니다. resulting document는 <a href="https://swagger.io/specification/#openapi-document">OpenAPI Document</a> Specification에 따라 일련된 객체입니다. HTTP를 통해 제공 중에도 JSON 또는 YAML 파일로 저장할 수 있으며 다른 곳에서 사용할 수 있습니다.</p>
</blockquote>
<blockquote>
<p><code>createDocument()</code> eagerly (공장 기능보다 더 이상, 위와 같이) 호출하면 <code>app.enableVersioning()</code>가 먼저 실행되도록합니다. 그렇지 않으면 생성 된 <code>paths</code>는 버전 접두사가 누락됩니다. 공장 패턴은 문서가 처음 요청 될 때까지 구축되지 않기 때문에, 비정상적이다.</p>
</blockquote>
<p><code>DocumentBuilder</code>은 OpenAPI 사양에 따라 기본 문서입니다. 이 방법은 제목, 설명, 버전과 같은 속성을 설정할 수 있습니다. 전체 문서를 작성하기 위해 (모든 HTTP 경로 정의), <code>createDocument()</code> 클래스의 <code>SwaggerModule</code> 방법을 사용합니다. 두 가지 인수가 있습니다. 애플리케이션 인스턴스와 <code>DocumentBuilder#build()</code>에 의해 반환된 기본 문서 구성. <code>SwaggerDocumentOptions</code> 타입의 옵션 세 번째 인수는 문서 옵션 섹션에 덮여있다. <a href="#/openapi/introduction#document-options">↗ document options</a></p>
<p>다음, <code>setup()</code> 메소드를 호출합니다. 그것은 받아들입니다 :</p>
<ol>
<li>Swagger UI를 탑재하는 경로</li>
<li>Application 인스턴스</li>
<li>문서 객체 또는 그 반환 하는 공장 기능 (위로)</li>
<li>옵션 구성 객체 (설정 옵션을 참조) <a href="#/openapi/introduction#setup-options">↗ setup options</a></li>
</ol>
<p>이제 HTTP 서버를 시작하려면 다음 명령을 실행하십시오.</p>
<pre data-lang="bash"><code>$ npm run start</code></pre>
<p>애플리케이션이 실행되고 브라우저를 열고 <code>http://localhost:3000/api</code>로 이동하십시오. Swagger UI를 참조하십시오.</p>
<figure><img alt="Introduction" loading="lazy" src="assets/swagger1.png"/></figure>
<p><code>SwaggerModule</code>은 자동으로 모든 엔드포인트를 반영합니다.</p>
<blockquote>
<p><strong>Hint</strong> To generate and download the Swagger JSON file, <code>http://localhost:3000/api-json</code>로 이동 (Sustagger 문서가 <code>http://localhost:3000/api</code>에서 사용할 수 있음을 고려). <code>setup()</code> 방법의 <code>jsonDocumentUrl</code> 옵션과 선택의 경로에 노출 할 수 있습니다.</p>
<pre data-lang="typescript"><code>SwaggerModule.setup('swagger', app, documentFactory, {
  jsonDocumentUrl: 'swagger/json',
});</code></pre>
<p><code>http://localhost:3000/swagger/json</code>에 노출됩니다.</p>
</blockquote>
<blockquote>
<p>경고 <code>setup()</code>은 <code>/api</code>의 Swagger UI를 제공하며 <code>/api-json</code> 및 <code>/api-yaml</code>의 문서 (또는 <code>jsonDocumentUrl</code> 및 <code>yamlDocumentUrl</code>로 설정된 경로)는 모든 환경에서 애플리케이션에 도달 할 수 있는 사람에게 제공됩니다. <a href="#/guards">가드</a>는 이러한 경로에 대해 실행하지 않습니다, 그래서 글로벌 가드는 그들을 보호하지 않습니다, 그리고 Express와 노드 어댑터, <a href="#/middleware">미들웨어</a>는 <code>setup()</code>이 호출하기 전에 등록 된 경우에만 실행. <code>setup()</code>을 외부 생산으로 등록하거나 <code>app.use('/api', ...)</code>이 서로 다른 두 개의 개방을 남긴 때문에 모든 3 경로 앞에 자신의 미들웨어를 넣어:</p>
<pre data-lang="typescript"><code>if (process.env.NODE_ENV !== 'production') {
  SwaggerModule.setup('api', app, documentFactory);
}</code></pre>
</blockquote>
<blockquote>
<p><strong>Hint</strong> Swagger UI는 Nest의 내장 <a href="#/security/helmet">보안 헤더</a>의 기본 콘텐츠 보안 정책을 사용합니다. <code>customJs</code>/<code>customJsStr</code>를 통해 스크립트를 추가하거나 로컬 개발 이외의 일반 HTTP에서 Swagger UI를 제공하면 <a href="#/security/helmet#swagger-ui-and-graphql-ides">Swagger UI와 GraphQL IDE</a>를 조정합니다. <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP">↗ Content Security Policy</a></p>
</blockquote>
<blockquote>
<p>경고 <code>helmet</code>을 직접 Fastify로 등록하면 <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP">CSP</a>는 Swagger UI를 차단할 수 있습니다. 이 충돌을 해결하려면 아래 표시된 CSP를 구성하십시오.</p>
<pre data-lang="typescript"><code>app.register(helmet, {
  contentSecurityPolicy: {
    directives: {
      defaultSrc: [\`'self'\`],
      styleSrc: [\`'self'\`, \`'unsafe-inline'\`],
      imgSrc: [\`'self'\`, 'data:', 'validator.swagger.io'],
      scriptSrc: [\`'self'\`, \`https:\`, \`'unsafe-inline'\`],
    },
  },
});

// If you are not going to use CSP at all, you can use this:
app.register(helmet, {
  contentSecurityPolicy: false,
});</code></pre>
</blockquote>
<h2 id="document-options">문서 옵션 설명.</h2>
<p>문서 작성시 라이브러리의 행동을 미세 조정하기 위해 추가 옵션을 통과 할 수 있습니다. 이 옵션은 <code>SwaggerDocumentOptions</code> 유형입니다.</p>
<pre data-lang="typescript"><code>export interface SwaggerDocumentOptions {
  /**
   * List of modules to include in the specification
   */
  include?: Function[];

  /**
   * Additional, extra models that should be inspected and included in the specification
   */
  extraModels?: Function[];

  /**
   * If \`true\`, swagger will ignore the global prefix set through \`setGlobalPrefix()\` method
   */
  ignoreGlobalPrefix?: boolean;

  /**
   * If \`true\`, swagger will also load routes from the modules imported by \`include\` modules
   */
  deepScanRoutes?: boolean;

  /**
   * Custom operationIdFactory that will be used to generate the \`operationId\`
   * based on the \`controllerKey\`, \`methodKey\`, and version.
   * @default () =&gt; controllerKey_methodKey_version
   */
  operationIdFactory?: OperationIdFactory;

  /**
   * Custom linkNameFactory that will be used to generate the name of links
   * in the \`links\` field of responses
   *
   * @see [Link objects](https://swagger.io/docs/specification/links/)
   *
   * @default () =&gt; \`\${controllerKey}_\${methodKey}_from_\${fieldKey}\`
   */
  linkNameFactory?: (
    controllerKey: string,
    methodKey: string,
    fieldKey: string
  ) =&gt; string;

  /*
   * Generate tags automatically based on the controller name.
   * If \`false\`, you must use the \`@ApiTags()\` decorator to define tags.
   * Otherwise, the controller name without the suffix \`Controller\` will be used.
   * @default true
   */
  autoTagControllers?: boolean;

  /**
   * If \`true\`, swagger will only include routes that are decorated with the \`@ApiIncludeEndpoint()\` decorator
   * @default false
   */
  onlyIncludeDecoratedEndpoints?: boolean;

  /**
   * If \`true\`, \`default\` values that are non-plain objects at runtime
   * (e.g., \`new Date()\` or class instances) are omitted from the document,
   * so the document doesn't change on every restart.
   * @default false
   */
  excludeDynamicDefaults?: boolean;

  /**
   * If set, \`example\` and \`examples\` values on component schemas are
   * truncated once their nested object/array depth exceeds this number.
   * Per-property \`@ApiProperty({ exampleMaxDepth })\` overrides it.
   * @default undefined
   */
  exampleMaxDepth?: number;

  /**
   * Converts Standard Schema instances passed to route parameter decorators
   * into OpenAPI schemas (see "Standard Schema (Zod, Valibot)" below).
   */
  standardSchemaConverter?: StandardSchemaConverter;
}</code></pre>
<p>예를 들어 <code>UsersController_createUser</code> 대신 <code>createUser</code>과 같은 작동 이름을 생성하려면 다음을 설정하십시오.</p>
<pre data-lang="typescript"><code>const options: SwaggerDocumentOptions =  {
  operationIdFactory: (
    controllerKey: string,
    methodKey: string
  ) =&gt; methodKey
};
const documentFactory = () =&gt; SwaggerModule.createDocument(app, config, options);</code></pre>
<h2 id="standard-schema-zod-valibot">Standard Schema (Zod, Valibot)</h2>
<p>Nest route 매개변수의 데코레이터는 <code>schema</code> 옵션을 통해 표준 Schema 호환 <code>schema</code>을 받아들입니다 (제어기 장 참조): <a href="https://standardschema.dev/">↗ Standard Schema</a> <a href="#/controllers#request-object">↗ controllers</a></p>
<pre data-lang='typescript title="cats.controller.ts"'><code>import { Body, Controller, Post } from '@nestjs/common';
import { z } from 'zod';

const createCatSchema = z.object({
  name: z.string(),
  age: z.number().int().positive(),
  breed: z.string(),
});
type CreateCatDto = z.infer&lt;typeof createCatSchema&gt;;

@Controller('cats')
export class CatsController {
  @Post()
  create(@Body({ schema: createCatSchema }) createCatDto: CreateCatDto) {
    return this.catsService.create(createCatDto);
  }
}</code></pre>
<p>Swagger 모듈은 이러한 스키마를 선택하고 생성 된 문서의 요청 기관 및 매개 변수로 전환합니다.</p>
<h3 id="libraries-that-need-no-configuration">구성이 필요없는 라이브러리</h3>
<p>유효한 라이브러리가 <strong>Standard JSON Schema</strong> 확장을 구현하는 경우 (그것은, 그 schemas가 <code>~standard.jsonSchema</code>)를 노출하고, Nest는 schemas 자체를 변환하고, 구성할 수 없습니다. Zod 4.2 이상은 이 확장을 구현합니다. 예를 들어. Nest 요청 <code>openapi-3.0</code> 대상을 사용 하 고 <code>input</code> 또는 <code>output</code> 변형을 사용 하 여, 스키마가 요청 또는 응답을 설명 하는지 여부에 따라.</p>
<h3 id="supplying-a-converter">변환기를 공급하는 설명.</h3>
<p>확장을 노출하지 않는 라이브러리 (또는 변환을 제어 할 때), <code>SwaggerDocumentOptions</code>의 <code>standardSchemaConverter</code>을 제공합니다. 그것은 원료 schema와 <code>schemaType</code> 생성되고, 개조 된 OpenAPI 스키마를 반환합니다.</p>
<pre data-lang="typescript"><code>standardSchemaConverter?: (
  schema: unknown,
  options: { schemaType: 'input' | 'output' },
) =&gt; { schema: unknown; components?: Record&lt;string, any&gt; } | undefined;</code></pre>
<p>Nest는 기본 변환을 시도하기 전에 변환기를 호출합니다. <code>undefined</code>을 돌려 변환이 스키마를 처리하지 않는 Nest를 알려줍니다. 그래서 Nest는 위에서 설명 한 기본 변환으로 돌아갑니다. 이것은 하나의 변환기에서 여러 라이브러리를 지원하는 것이 안전합니다.</p>
<p><strong>Zod</strong>를 위해, 당신은 <a href="https://github.com/samchungy/zod-openapi">zod-openapi</a>를 사용할 수 있습니다:</p>
<pre data-lang="bash"><code>$ npm i --save-dev zod-openapi</code></pre>
<pre data-lang='typescript title="main.ts"'><code>import { SwaggerDocumentOptions, SwaggerModule } from '@nestjs/swagger';
import { createSchema } from 'zod-openapi';

const documentOptions: SwaggerDocumentOptions = {
  standardSchemaConverter: (schema, { schemaType }) =&gt; {
    const converted = createSchema(schema as never, {
      io: schemaType,
      openapiVersion: '3.0.0',
    });
    return { schema: converted.schema, components: converted.components };
  },
};

const documentFactory = () =&gt;
  SwaggerModule.createDocument(app, config, documentOptions);</code></pre>
<p><strong>Valibot</strong>의 경우 <a href="https://github.com/fabian-hiller/valibot/tree/main/packages/to-json-schema">@valibot/to-json-schema</a>를 사용하십시오.</p>
<pre data-lang="bash"><code>$ npm i --save-dev @valibot/to-json-schema</code></pre>
<pre data-lang='typescript title="main.ts"'><code>import { SwaggerDocumentOptions } from '@nestjs/swagger';
import { toJsonSchema } from '@valibot/to-json-schema';

const documentOptions: SwaggerDocumentOptions = {
  standardSchemaConverter: (schema, { schemaType }) =&gt; ({
    schema: toJsonSchema(schema as never, {
      target: 'openapi-3.0',
      typeMode: schemaType,
    }),
  }),
};</code></pre>
<p>두 개의 변환기는 하나의 존중과 다릅니다. <code>createSchema()</code>은 재사용 가능한 정의를 호이스트 할 수 있으므로 결과가 <code>components</code> 맵을 운반하고 Nest가 문서의 공유 <code>components</code>로 병합합니다. <code>toJsonSchema()</code>는 단일 자기 포함 된 스키마를 반환, 그래서 Valibot 변환기 미츠 <code>components</code>.</p>
<h3 id="supporting-several-libraries-at-once">한 번에 여러 라이브러리를 지원</h3>
<p>변환기는 <code>unknown</code>로 schema를 수신하므로 스키마의 프로바이더에 분기하고 동일한 애플리케이션에 하나의 라이브러리를 지원합니다. 모든 표준 Schema는 <code>~standard.vendor</code>에 납품업자를 드러냅니다:</p>
<pre data-lang='typescript title="main.ts"'><code>import { SwaggerDocumentOptions } from '@nestjs/swagger';
import { toJsonSchema } from '@valibot/to-json-schema';
import { createSchema } from 'zod-openapi';

function hasVendor(schema: unknown, vendor: string) {
  return (
    !!schema &amp;&amp;
    typeof schema === 'object' &amp;&amp;
    (schema as { '~standard'?: { vendor?: string } })['~standard']?.vendor ===
      vendor
  );
}

const documentOptions: SwaggerDocumentOptions = {
  standardSchemaConverter: (schema, { schemaType }) =&gt; {
    if (hasVendor(schema, 'zod')) {
      const converted = createSchema(schema as never, {
        io: schemaType,
        openapiVersion: '3.0.0',
      });
      return { schema: converted.schema, components: converted.components };
    }

    if (hasVendor(schema, 'valibot')) {
      return {
        schema: toJsonSchema(schema as never, {
          target: 'openapi-3.0',
          typeMode: schemaType,
        }),
      };
    }

    // Not handled here - let Nest fall back to native conversion
    return undefined;
  },
};</code></pre>
<blockquote>
<p>도서관 별 변환기를 호출하기 전에 프로바이더에 의해 항상 경고 좁은. Valibot schema를 <code>createSchema()</code>로 전달(또는 역)은 실직히 실패하는 문서 생성 시간에 던집니다.</p>
</blockquote>
<blockquote>
<p>힌트 <code>schemaType</code>은 여러분의 스코마가 변화하는 것을 수행하는 데 중요합니다. <code>input</code> 모양은 고객이 보내는 것입니다. <code>output</code> 모양은 여러분의 핸들러가 파싱 후 수신되는 것입니다. Nest 요청은 문서화 된 위치에 맞는 변형을 요청하므로 하드 코딩 대신 변환기로 바로 값을 전달합니다.</p>
</blockquote>
<h2 id="setup-options">Setup 옵션</h2>
<p><code>SwaggerCustomOptions</code> 인터페이스를 <code>SwaggerModule#setup()</code> 방법의 네 번째 인수로 구현하는 옵션 객체를 전달하여 Swagger UI를 구성할 수 있습니다.</p>
<pre data-lang="typescript"><code>export interface SwaggerCustomOptions {
  /**
   * If \`true\`, Swagger resources paths will be prefixed by the global prefix set through \`setGlobalPrefix()\`.
   * Default: \`false\`.
   * @see https://docs.nestjs.com/faq/global-prefix
   */
  useGlobalPrefix?: boolean;

  /**
   * If \`false\`, the Swagger UI will not be served. Only API definitions (JSON and YAML)
   * will be accessible (on \`/{path}-json\` and \`/{path}-yaml\`). To fully disable both the Swagger UI and API definitions, use \`raw: false\`.
   * Default: \`true\`.
   * @deprecated Use \`ui\` instead.
   */
  swaggerUiEnabled?: boolean;

  /**
   * If \`false\`, the Swagger UI will not be served. Only API definitions (JSON and YAML)
   * will be accessible (on \`/{path}-json\` and \`/{path}-yaml\`). To fully disable both the Swagger UI and API definitions, use \`raw: false\`.
   * Default: \`true\`.
   */
  ui?: boolean;

  /**
   * If \`true\`, raw definitions for all formats will be served.
   * Alternatively, you can pass an array to specify the formats to be served, e.g., \`raw: ['json']\` to serve only JSON definitions.
   * If set to \`false\` or an empty array, no definitions (JSON or YAML) will be served.
   * Use this option to control the availability of Swagger-related endpoints.
   * Default: \`true\`.
   */
  raw?: boolean | Array&lt;'json' | 'yaml'&gt;;

  /**
   * Url point the API definition to load in Swagger UI.
   */
  swaggerUrl?: string;

  /**
   * Path of the JSON API definition to serve.
   * Default: \`&lt;path&gt;-json\`.
   */
  jsonDocumentUrl?: string;

  /**
   * Path of the YAML API definition to serve.
   * Default: \`&lt;path&gt;-yaml\`.
   */
  yamlDocumentUrl?: string;

  /**
   * Hook allowing to alter the OpenAPI document before being served.
   * It's called after the document is generated and before it is served as JSON &amp; YAML.
   * The hook can return either a plain \`OpenAPIObject\` or a \`Promise&lt;OpenAPIObject&gt;\`.
   */
  patchDocumentOnRequest?: &lt;TRequest = any, TResponse = any&gt;(
    req: TRequest,
    res: TResponse,
    document: OpenAPIObject
  ) =&gt; OpenAPIObject | Promise&lt;OpenAPIObject&gt;;

  /**
   * If \`true\`, the selector of OpenAPI definitions is displayed in the Swagger UI interface.
   * Default: \`false\`.
   */
  explorer?: boolean;

  /**
   * Additional Swagger UI options
   */
  swaggerOptions?: SwaggerUiOptions;

  /**
   * Custom CSS styles to inject in Swagger UI page.
   */
  customCss?: string;

  /**
   * URL(s) of a custom CSS stylesheet to load in Swagger UI page.
   */
  customCssUrl?: string | string[];

  /**
   * URL(s) of custom JavaScript files to load in Swagger UI page.
   */
  customJs?: string | string[];

  /**
   * Custom JavaScript scripts to load in Swagger UI page.
   */
  customJsStr?: string | string[];

  /**
   * Custom favicon for Swagger UI page.
   */
  customfavIcon?: string;

  /**
   * Custom title for Swagger UI page.
   */
  customSiteTitle?: string;

  /**
   * File system path (ex: ./node_modules/swagger-ui-dist) containing static Swagger UI assets.
   */
  customSwaggerUiPath?: string;

  /**
   * @deprecated This property has no effect.
   */
  validatorUrl?: string;

  /**
   * @deprecated This property has no effect.
   */
  url?: string;

  /**
   * @deprecated This property has no effect.
   */
  urls?: Record&lt;'url' | 'name', string&gt;[];
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>ui</code> 및 <code>raw</code>는 독립적 인 옵션입니다. Swagger UI(<code>ui: false</code>)를 비활성화하면 API 정의(JSON/YAML)를 비활성화하지 않습니다. 가로적으로 API 정의를 비활성화 (<code>raw: []</code>) Swagger UI를 비활성화하지 않습니다.</p>
<p>예를 들어, Swagger UI를 비활성화하고 JSON API 정의를 사용할 수 있습니다.</p>
<pre data-lang="typescript"><code>const options: SwaggerCustomOptions = {
  ui: false, // Swagger UI is disabled
  raw: ['json'], // JSON API definition is still accessible (YAML is disabled)
};
SwaggerModule.setup('api', app, documentFactory, options);</code></pre>
<p>이 경우 <code>http://localhost:3000/api-json</code>은 여전히 접근 할 수 있지만 <code>http://localhost:3000/api</code> (S Swagger UI)는 아닙니다.</p>
</blockquote>
<h2 id="example">예제</h2>
<p>작업 예는 Nest 저장소에서 사용할 수 있습니다. <a href="https://github.com/nestjs/nest/tree/master/sample/11-swagger">↗ Nest repository</a></p>
`,
  en: `<p>The <a href="https://swagger.io/specification/">OpenAPI</a> specification is a language-agnostic definition format for describing RESTful APIs. Nest provides a dedicated <a href="https://github.com/nestjs/swagger">module</a> that generates such a specification from decorators in your code.</p>
<h2 id="installation">Installation</h2>
<p>To begin, install the required dependency:</p>
<pre data-lang="bash"><code>$ npm install --save @nestjs/swagger</code></pre>
<blockquote>
<p><strong>Warning</strong> If you use Fastify, also install <code>@fastify/static</code>:</p>
<pre data-lang="bash"><code>$ npm install --save @fastify/static</code></pre>
</blockquote>
<h2 id="bootstrap">Bootstrap</h2>
<p>Once the installation is complete, open the <code>main.ts</code> file and initialize Swagger using the <code>SwaggerModule</code> class:</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('Cats example')
    .setDescription('The cats API description')
    .setVersion('1.0')
    .addTag('cats')
    .build();
  const documentFactory = () =&gt; SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, documentFactory);

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<blockquote>
<p><strong>Hint</strong> Wrapping <code>SwaggerModule.createDocument()</code> in a factory function defers document generation until the document is first requested, which saves initialization time. The resulting document is a serializable object that conforms to the <a href="https://swagger.io/specification/#openapi-document">OpenAPI Document</a> specification. Instead of serving it over HTTP, you can also save it as a JSON or YAML file and use it elsewhere.</p>
</blockquote>
<blockquote>
<p><strong>Warning</strong> If you call <code>createDocument()</code> eagerly (rather than in a factory function, as shown above), make sure <code>app.enableVersioning()</code> runs first. Otherwise, the generated <code>paths</code> are missing the version prefix. The factory pattern is unaffected, because the document isn't built until it is first requested.</p>
</blockquote>
<p><code>DocumentBuilder</code> structures a base document that conforms to the OpenAPI Specification. Its methods let you set properties such as the title, description, and version. To create a full document (with all HTTP routes defined), use the <code>createDocument()</code> method of the <code>SwaggerModule</code> class. It takes two arguments: an application instance and the base document configuration returned by <code>DocumentBuilder#build()</code>. An optional third argument, of type <code>SwaggerDocumentOptions</code>, is covered in the <a href="#/openapi/introduction#document-options">document options</a> section.</p>
<p>Next, call the <code>setup()</code> method. It accepts:</p>
<ol>
<li>The path to mount the Swagger UI on</li>
<li>An application instance</li>
<li>The document object, or a factory function that returns it (as above)</li>
<li>An optional configuration object (see <a href="#/openapi/introduction#setup-options">setup options</a>)</li>
</ol>
<p>Now run the following command to start the HTTP server:</p>
<pre data-lang="bash"><code>$ npm run start</code></pre>
<p>While the application is running, open your browser and navigate to <code>http://localhost:3000/api</code>. You should see the Swagger UI.</p>
<figure><img alt="Introduction" loading="lazy" src="assets/swagger1.png"/></figure>
<p>The <code>SwaggerModule</code> automatically reflects all of your endpoints.</p>
<blockquote>
<p><strong>Hint</strong> To generate and download a Swagger JSON file, navigate to <code>http://localhost:3000/api-json</code> (assuming that your Swagger documentation is available under <code>http://localhost:3000/api</code>).
You can also expose it on a route of your choice with the <code>jsonDocumentUrl</code> option of the <code>setup()</code> method:</p>
<pre data-lang="typescript"><code>SwaggerModule.setup('swagger', app, documentFactory, {
  jsonDocumentUrl: 'swagger/json',
});</code></pre>
<p>This exposes it at <code>http://localhost:3000/swagger/json</code>.</p>
</blockquote>
<blockquote>
<p><strong>Warning</strong> <code>setup()</code> serves the Swagger UI at <code>/api</code>, and the document at <code>/api-json</code> and <code>/api-yaml</code> (or the paths you set with <code>jsonDocumentUrl</code> and <code>yamlDocumentUrl</code>), to anyone who can reach the application, in every environment. <a href="#/guards">Guards</a> don't run for these routes, so a global guard doesn't protect them, and with Express and the Node adapter, <a href="#/middleware">middleware</a> runs for them only if it's registered before <code>setup()</code> is called. Register <code>setup()</code> only outside production, or put your own middleware in front of all three paths, because <code>app.use('/api', ...)</code> alone leaves the other two open:</p>
<pre data-lang="typescript"><code>if (process.env.NODE_ENV !== 'production') {
  SwaggerModule.setup('api', app, documentFactory);
}</code></pre>
</blockquote>
<blockquote>
<p><strong>Hint</strong> Swagger UI works with the default <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP">Content Security Policy</a> of Nest's built-in <a href="#/security/helmet">security headers</a>. If you add scripts through <code>customJs</code>/<code>customJsStr</code>, or serve Swagger UI over plain HTTP outside local development, see <a href="#/security/helmet#swagger-ui-and-graphql-ides">Swagger UI and GraphQL IDEs</a> for the directives to adjust.</p>
</blockquote>
<blockquote>
<p><strong>Warning</strong> When you register <code>helmet</code> directly with Fastify instead, its <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP">CSP</a> can block the Swagger UI. To resolve this conflict, configure the CSP as shown below:</p>
<pre data-lang="typescript"><code>app.register(helmet, {
  contentSecurityPolicy: {
    directives: {
      defaultSrc: [\`'self'\`],
      styleSrc: [\`'self'\`, \`'unsafe-inline'\`],
      imgSrc: [\`'self'\`, 'data:', 'validator.swagger.io'],
      scriptSrc: [\`'self'\`, \`https:\`, \`'unsafe-inline'\`],
    },
  },
});

// If you are not going to use CSP at all, you can use this:
app.register(helmet, {
  contentSecurityPolicy: false,
});</code></pre>
</blockquote>
<h2 id="document-options">Document options</h2>
<p>When creating a document, you can pass extra options to fine-tune the library's behavior. These options are of type <code>SwaggerDocumentOptions</code>:</p>
<pre data-lang="typescript"><code>export interface SwaggerDocumentOptions {
  /**
   * List of modules to include in the specification
   */
  include?: Function[];

  /**
   * Additional, extra models that should be inspected and included in the specification
   */
  extraModels?: Function[];

  /**
   * If \`true\`, swagger will ignore the global prefix set through \`setGlobalPrefix()\` method
   */
  ignoreGlobalPrefix?: boolean;

  /**
   * If \`true\`, swagger will also load routes from the modules imported by \`include\` modules
   */
  deepScanRoutes?: boolean;

  /**
   * Custom operationIdFactory that will be used to generate the \`operationId\`
   * based on the \`controllerKey\`, \`methodKey\`, and version.
   * @default () =&gt; controllerKey_methodKey_version
   */
  operationIdFactory?: OperationIdFactory;

  /**
   * Custom linkNameFactory that will be used to generate the name of links
   * in the \`links\` field of responses
   *
   * @see [Link objects](https://swagger.io/docs/specification/links/)
   *
   * @default () =&gt; \`\${controllerKey}_\${methodKey}_from_\${fieldKey}\`
   */
  linkNameFactory?: (
    controllerKey: string,
    methodKey: string,
    fieldKey: string
  ) =&gt; string;

  /*
   * Generate tags automatically based on the controller name.
   * If \`false\`, you must use the \`@ApiTags()\` decorator to define tags.
   * Otherwise, the controller name without the suffix \`Controller\` will be used.
   * @default true
   */
  autoTagControllers?: boolean;

  /**
   * If \`true\`, swagger will only include routes that are decorated with the \`@ApiIncludeEndpoint()\` decorator
   * @default false
   */
  onlyIncludeDecoratedEndpoints?: boolean;

  /**
   * If \`true\`, \`default\` values that are non-plain objects at runtime
   * (e.g., \`new Date()\` or class instances) are omitted from the document,
   * so the document doesn't change on every restart.
   * @default false
   */
  excludeDynamicDefaults?: boolean;

  /**
   * If set, \`example\` and \`examples\` values on component schemas are
   * truncated once their nested object/array depth exceeds this number.
   * Per-property \`@ApiProperty({ exampleMaxDepth })\` overrides it.
   * @default undefined
   */
  exampleMaxDepth?: number;

  /**
   * Converts Standard Schema instances passed to route parameter decorators
   * into OpenAPI schemas (see "Standard Schema (Zod, Valibot)" below).
   */
  standardSchemaConverter?: StandardSchemaConverter;
}</code></pre>
<p>For example, to generate operation names like <code>createUser</code> instead of <code>UsersController_createUser</code>, set the following:</p>
<pre data-lang="typescript"><code>const options: SwaggerDocumentOptions =  {
  operationIdFactory: (
    controllerKey: string,
    methodKey: string
  ) =&gt; methodKey
};
const documentFactory = () =&gt; SwaggerModule.createDocument(app, config, options);</code></pre>
<h2 id="standard-schema-zod-valibot">Standard Schema (Zod, Valibot)</h2>
<p>Nest route parameter decorators accept a <a href="https://standardschema.dev/">Standard Schema</a> compatible schema through their <code>schema</code> option (see the <a href="#/controllers#request-object">controllers</a> chapter):</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>import { Body, Controller, Post } from '@nestjs/common';
import { z } from 'zod';

const createCatSchema = z.object({
  name: z.string(),
  age: z.number().int().positive(),
  breed: z.string(),
});
type CreateCatDto = z.infer&lt;typeof createCatSchema&gt;;

@Controller('cats')
export class CatsController {
  @Post()
  create(@Body({ schema: createCatSchema }) createCatDto: CreateCatDto) {
    return this.catsService.create(createCatDto);
  }
}</code></pre>
<p>The Swagger module picks up these schemas and turns them into request bodies and parameters in the generated document.</p>
<h3 id="libraries-that-need-no-configuration">Libraries that need no configuration</h3>
<p>If your validation library implements the <strong>Standard JSON Schema</strong> extension (that is, its schemas expose <code>~standard.jsonSchema</code>), Nest converts the schemas itself, and there is nothing to configure. Zod 4.2 and later implements this extension, for example. Nest requests the <code>openapi-3.0</code> target and uses the <code>input</code> or <code>output</code> variant, depending on whether the schema describes a request or a response.</p>
<h3 id="supplying-a-converter">Supplying a converter</h3>
<p>For libraries that don't expose that extension (or when you want to control the conversion yourself), provide a <code>standardSchemaConverter</code> in <code>SwaggerDocumentOptions</code>. It receives the raw schema and the <code>schemaType</code> being generated, and returns the converted OpenAPI schema:</p>
<pre data-lang="typescript"><code>standardSchemaConverter?: (
  schema: unknown,
  options: { schemaType: 'input' | 'output' },
) =&gt; { schema: unknown; components?: Record&lt;string, any&gt; } | undefined;</code></pre>
<p>Nest calls the converter before trying the native conversion. Returning <code>undefined</code> tells Nest that the converter doesn't handle this schema, so Nest falls back to the native conversion described above. This makes it safe to support several libraries from one converter.</p>
<p>For <strong>Zod</strong>, you can use <a href="https://github.com/samchungy/zod-openapi">zod-openapi</a>:</p>
<pre data-lang="bash"><code>$ npm i --save-dev zod-openapi</code></pre>
<pre data-lang='typescript title="main.ts"'><code>import { SwaggerDocumentOptions, SwaggerModule } from '@nestjs/swagger';
import { createSchema } from 'zod-openapi';

const documentOptions: SwaggerDocumentOptions = {
  standardSchemaConverter: (schema, { schemaType }) =&gt; {
    const converted = createSchema(schema as never, {
      io: schemaType,
      openapiVersion: '3.0.0',
    });
    return { schema: converted.schema, components: converted.components };
  },
};

const documentFactory = () =&gt;
  SwaggerModule.createDocument(app, config, documentOptions);</code></pre>
<p>For <strong>Valibot</strong>, use <a href="https://github.com/fabian-hiller/valibot/tree/main/packages/to-json-schema">@valibot/to-json-schema</a>:</p>
<pre data-lang="bash"><code>$ npm i --save-dev @valibot/to-json-schema</code></pre>
<pre data-lang='typescript title="main.ts"'><code>import { SwaggerDocumentOptions } from '@nestjs/swagger';
import { toJsonSchema } from '@valibot/to-json-schema';

const documentOptions: SwaggerDocumentOptions = {
  standardSchemaConverter: (schema, { schemaType }) =&gt; ({
    schema: toJsonSchema(schema as never, {
      target: 'openapi-3.0',
      typeMode: schemaType,
    }),
  }),
};</code></pre>
<p>The two converters differ in one respect. <code>createSchema()</code> can hoist reusable definitions, so its result carries a <code>components</code> map, which you pass through and Nest merges into the document's shared components. <code>toJsonSchema()</code> returns a single self-contained schema, so the Valibot converter omits <code>components</code>.</p>
<h3 id="supporting-several-libraries-at-once">Supporting several libraries at once</h3>
<p>Because the converter receives the schema as <code>unknown</code>, you can branch on the schema's vendor and support more than one library in the same application. Every Standard Schema exposes its vendor at <code>~standard.vendor</code>:</p>
<pre data-lang='typescript title="main.ts"'><code>import { SwaggerDocumentOptions } from '@nestjs/swagger';
import { toJsonSchema } from '@valibot/to-json-schema';
import { createSchema } from 'zod-openapi';

function hasVendor(schema: unknown, vendor: string) {
  return (
    !!schema &amp;&amp;
    typeof schema === 'object' &amp;&amp;
    (schema as { '~standard'?: { vendor?: string } })['~standard']?.vendor ===
      vendor
  );
}

const documentOptions: SwaggerDocumentOptions = {
  standardSchemaConverter: (schema, { schemaType }) =&gt; {
    if (hasVendor(schema, 'zod')) {
      const converted = createSchema(schema as never, {
        io: schemaType,
        openapiVersion: '3.0.0',
      });
      return { schema: converted.schema, components: converted.components };
    }

    if (hasVendor(schema, 'valibot')) {
      return {
        schema: toJsonSchema(schema as never, {
          target: 'openapi-3.0',
          typeMode: schemaType,
        }),
      };
    }

    // Not handled here - let Nest fall back to native conversion
    return undefined;
  },
};</code></pre>
<blockquote>
<p><strong>Warning</strong> Always narrow by vendor before calling a library-specific converter. Passing a Valibot schema to <code>createSchema()</code> (or the reverse) throws at document generation time instead of failing gracefully.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> <code>schemaType</code> matters when your schema performs transformations: the <code>input</code> shape is what clients send, and the <code>output</code> shape is what your handler receives after parsing. Nest requests the variant that fits the position being documented, so pass the value straight through to your converter instead of hardcoding one.</p>
</blockquote>
<h2 id="setup-options">Setup options</h2>
<p>You can configure Swagger UI by passing an options object that implements the <code>SwaggerCustomOptions</code> interface as the fourth argument of the <code>SwaggerModule#setup()</code> method.</p>
<pre data-lang="typescript"><code>export interface SwaggerCustomOptions {
  /**
   * If \`true\`, Swagger resources paths will be prefixed by the global prefix set through \`setGlobalPrefix()\`.
   * Default: \`false\`.
   * @see https://docs.nestjs.com/faq/global-prefix
   */
  useGlobalPrefix?: boolean;

  /**
   * If \`false\`, the Swagger UI will not be served. Only API definitions (JSON and YAML)
   * will be accessible (on \`/{path}-json\` and \`/{path}-yaml\`). To fully disable both the Swagger UI and API definitions, use \`raw: false\`.
   * Default: \`true\`.
   * @deprecated Use \`ui\` instead.
   */
  swaggerUiEnabled?: boolean;

  /**
   * If \`false\`, the Swagger UI will not be served. Only API definitions (JSON and YAML)
   * will be accessible (on \`/{path}-json\` and \`/{path}-yaml\`). To fully disable both the Swagger UI and API definitions, use \`raw: false\`.
   * Default: \`true\`.
   */
  ui?: boolean;

  /**
   * If \`true\`, raw definitions for all formats will be served.
   * Alternatively, you can pass an array to specify the formats to be served, e.g., \`raw: ['json']\` to serve only JSON definitions.
   * If set to \`false\` or an empty array, no definitions (JSON or YAML) will be served.
   * Use this option to control the availability of Swagger-related endpoints.
   * Default: \`true\`.
   */
  raw?: boolean | Array&lt;'json' | 'yaml'&gt;;

  /**
   * Url point the API definition to load in Swagger UI.
   */
  swaggerUrl?: string;

  /**
   * Path of the JSON API definition to serve.
   * Default: \`&lt;path&gt;-json\`.
   */
  jsonDocumentUrl?: string;

  /**
   * Path of the YAML API definition to serve.
   * Default: \`&lt;path&gt;-yaml\`.
   */
  yamlDocumentUrl?: string;

  /**
   * Hook allowing to alter the OpenAPI document before being served.
   * It's called after the document is generated and before it is served as JSON &amp; YAML.
   * The hook can return either a plain \`OpenAPIObject\` or a \`Promise&lt;OpenAPIObject&gt;\`.
   */
  patchDocumentOnRequest?: &lt;TRequest = any, TResponse = any&gt;(
    req: TRequest,
    res: TResponse,
    document: OpenAPIObject
  ) =&gt; OpenAPIObject | Promise&lt;OpenAPIObject&gt;;

  /**
   * If \`true\`, the selector of OpenAPI definitions is displayed in the Swagger UI interface.
   * Default: \`false\`.
   */
  explorer?: boolean;

  /**
   * Additional Swagger UI options
   */
  swaggerOptions?: SwaggerUiOptions;

  /**
   * Custom CSS styles to inject in Swagger UI page.
   */
  customCss?: string;

  /**
   * URL(s) of a custom CSS stylesheet to load in Swagger UI page.
   */
  customCssUrl?: string | string[];

  /**
   * URL(s) of custom JavaScript files to load in Swagger UI page.
   */
  customJs?: string | string[];

  /**
   * Custom JavaScript scripts to load in Swagger UI page.
   */
  customJsStr?: string | string[];

  /**
   * Custom favicon for Swagger UI page.
   */
  customfavIcon?: string;

  /**
   * Custom title for Swagger UI page.
   */
  customSiteTitle?: string;

  /**
   * File system path (ex: ./node_modules/swagger-ui-dist) containing static Swagger UI assets.
   */
  customSwaggerUiPath?: string;

  /**
   * @deprecated This property has no effect.
   */
  validatorUrl?: string;

  /**
   * @deprecated This property has no effect.
   */
  url?: string;

  /**
   * @deprecated This property has no effect.
   */
  urls?: Record&lt;'url' | 'name', string&gt;[];
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>ui</code> and <code>raw</code> are independent options. Disabling the Swagger UI (<code>ui: false</code>) doesn't disable the API definitions (JSON/YAML). Conversely, disabling the API definitions (<code>raw: []</code>) doesn't disable the Swagger UI.</p>
<p>For example, the following configuration disables the Swagger UI but keeps the JSON API definition available:</p>
<pre data-lang="typescript"><code>const options: SwaggerCustomOptions = {
  ui: false, // Swagger UI is disabled
  raw: ['json'], // JSON API definition is still accessible (YAML is disabled)
};
SwaggerModule.setup('api', app, documentFactory, options);</code></pre>
<p>In this case, <code>http://localhost:3000/api-json</code> is still accessible, but <code>http://localhost:3000/api</code> (the Swagger UI) is not.</p>
</blockquote>
<h2 id="example">Example</h2>
<p>A working example is available in the <a href="https://github.com/nestjs/nest/tree/master/sample/11-swagger">Nest repository</a>.</p>
`
})
