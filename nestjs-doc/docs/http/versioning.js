registerDocument("/http/versioning", {
  ko: `<blockquote>
<p><strong>Hint</strong> 이 장은 HTTP 기반 애플리케이션에만 적용됩니다.</p>
</blockquote>
<p>버전은 다른 버전의 컨트롤러 또는 개별 경로를 동일한 애플리케이션에서 실행할 수 있습니다. 애플리케이션은 종종 변경하고, 종종 애플리케이션의 이전 버전을 지원하는 동안 변경을 도입해야 합니다.</p>
<p>Nest는 4가지 유형의 버전 지원:</p>
<table>
<tr>
<td><a href="#/http/versioning#uri-versioning-type"><code>URI Versioning</code></a></td>
<td>버전은 요청의 URI 내에서 전달됩니다 (기본값)</td>
</tr>
<tr>
<td><a href="#/http/versioning#header-versioning-type"><code>Header Versioning</code></a></td>
<td>사용자 지정 요청 헤더는 버전을 지정합니다.</td>
</tr>
<tr>
<td><a href="#/http/versioning#media-type-versioning-type"><code>Media Type Versioning</code></a></td>
<td><code>Accept</code> 헤더의 요청은 버전을 지정합니다.</td>
</tr>
<tr>
<td><a href="#/http/versioning#custom-versioning-type"><code>Custom Versioning</code></a></td>
<td>요청의 모든 측면은 버전(s)을 지정할 수 있습니다. 버전(s)를 추출하는 사용자 정의 기능을 제공합니다.</td>
</tr>
</table>
<h2 id="uri-versioning-type">URI Versioning Type</h2>
<p>URI 버전은 <code>https://example.com/v1/route</code> 및 <code>https://example.com/v2/route</code>와 같은 요청의 URI 내에서 전달된 버전을 사용합니다.</p>
<blockquote>
<p>URI 버전으로, 버전은 URI에 자동 추가됩니다. 글로벌 경로 접두사 (하나가 존재하는 경우) 및 어떤 컨트롤러 또는 경로 경로. <a href="#/faq/global-prefix">↗ global path prefix</a></p>
</blockquote>
<p>URI 버전이 애플리케이션에 사용할 수 있도록 다음을 수행하십시오.</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.create(AppModule);
// or "app.enableVersioning()"
app.enableVersioning({
  type: VersioningType.URI,
});
await app.listen(process.env.PORT ?? 3000);</code></pre>
<blockquote>
<p>기본적으로 URI의 버전은 <code>v</code>로 자동 접두사됩니다. <code>prefix</code>를 변경하려면 <code>prefix</code> 키를 원하는 값으로 설정하거나 <code>false</code>로 설정하여 비활성화하십시오.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> <code>VersioningType</code> enum은 <code>type</code> 속성을 사용 하 여 <code>@nestjs/common</code> 패키지에서 가져온 수 있습니다.</p>
</blockquote>
<h2 id="header-versioning-type">Header Versioning Type</h2>
<p>Header Versioning은 사용자 지정 요청 헤더를 사용하여, 요청을 사용할 수 있는 버전을 지정합니다.</p>
<p>애플리케이션에 대한 헤더를 활성화하려면 다음을 수행하십시오.</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.create(AppModule);
app.enableVersioning({
  type: VersioningType.HEADER,
  header: 'Custom-Header',
});
await app.listen(process.env.PORT ?? 3000);</code></pre>
<p><code>header</code> 속성은 <code>header</code>의 이름이며, 요청의 버전을 포함.</p>
<blockquote>
<p><strong>Hint</strong> <code>VersioningType</code> enum은 <code>type</code> 속성을 사용 하 여 <code>@nestjs/common</code> 패키지에서 가져온 수 있습니다.</p>
</blockquote>
<h2 id="media-type-versioning-type">Media Type Versioning Type</h2>
<p>Media Type Versioning은 <code>Accept</code> 헤더를 사용하여 버전 지정을 합니다.</p>
<p><code>Accept</code> 헤더 안에, 버전은 반콜론(<code>;</code>)을 가진 미디어 유형에서 분리되어 <code>Accept: application/json;v=2</code>와 같은 요청을 사용할 수 있는 <code>key</code>-value 쌍을 나타냅니다. <code>key</code>는 버전의 접두사로 처리되므로 <code>key</code> 속성은 <code>key</code> 및 분리기 모두 포함해야 합니다.</p>
<p>애플리케이션에 대한 미디어 유형 버전 활성화하려면 다음을 수행하십시오.</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.create(AppModule);
app.enableVersioning({
  type: VersioningType.MEDIA_TYPE,
  key: 'v=',
});
await app.listen(process.env.PORT ?? 3000);</code></pre>
<p><code>key</code> 속성은 <code>key</code> 가치 쌍의 <code>key</code> 및 분리기 버전이 포함되어 있습니다. <code>Accept: application/json;v=2</code>의 경우 <code>key</code> 속성을 <code>v=</code>로 설정합니다.</p>
<blockquote>
<p><strong>Hint</strong> <code>VersioningType</code> enum은 <code>type</code> 속성을 사용 하 여 <code>@nestjs/common</code> 패키지에서 가져온 수 있습니다.</p>
</blockquote>
<h2 id="custom-versioning-type">Custom Versioning Type</h2>
<p>Custom Versioning은 버전(또는 버전)을 지정할 수 있는 요청의 어떤 측면을 사용합니다. Nest는 문자열 또는 문자열의 배열을 반환하는 <code>extractor</code> 함수와 수신 요청을 분석합니다.</p>
<p>requester가 여러 버전을 제공하면 추출기 함수는 가장 높은 버전에서 가장 낮은 문자열로 분류된 문자열의 배열을 반환할 수 있습니다. 가장 높은 가장 낮은 순서로 경로에 일치합니다.</p>
<p><code>extractor</code>이 빈 문자열 또는 배열을 반환하면, 버전 경로가 일치하지 않습니다, 그래서 하나의 요청은 <code>404</code> 응답 상태를 수신. <a href="#/http/versioning#version-neutral">VERSION_NEUTRAL</a> 경로는 여전히 일치합니다. 글로벌 기본 버전이 설정되지 않을 때 버전을 지정하지 않는 경로로. <a href="#/http/versioning#global-default-version">↗ global default version</a></p>
<p>예를 들어 수신 요청이 버전 <code>1</code>, <code>2</code> 및 <code>3</code>을 지원하는 것을 지정하면 <code>extractor</code>가 <code>['3', '2', '1']</code>를 반환해야 합니다. 가장 높은 노선 버전이 선택된 것을 보장합니다.</p>
<p><code>['3', '2', '1']</code> 버전이 추출되었지만, <code>2</code> 버전과 <code>1</code> 버전에만 있는 경로는 <code>2</code> 버전이 선택된 경로(version <code>3</code>는 무시됩니다)입니다.</p>
<blockquote>
<p>Express 및 Node 어댑터를 사용하여 <code>extractor</code>을 단일 버전(문자, 하나의 요소와 배열)로 돌려줍니다. 멀티레멘트 배열에서 가장 높은 매칭 버전을 선택하면, 경로가 등록 순서로 시도되었기 때문에, 믿을 수 없을 것입니다. 동작이 필요한 경우, Single-version과 가장 높은 매칭-version 선택 모두 지원하는 Fastify 어댑터를 사용합니다.</p>
</blockquote>
<p>애플리케이션에 대한 사용자 정의 버전 설정을 활성화하려면 <code>extractor</code> 기능을 만들고 <code>enableVersioning()</code>로 전달하십시오.</p>
<pre data-lang='typescript title="main.ts"'><code>// Example extractor that pulls out a list of versions from a custom header and turns it into a sorted array.
// This example uses Fastify, but Express requests can be processed in a similar way.
const extractor = (request: FastifyRequest): string | string[] =&gt;
  [request.headers['custom-versioning-field'] ?? '']
     .flatMap(v =&gt; v.split(','))
     .filter(v =&gt; !!v)
     .sort()
     .reverse()

const app = await NestFactory.create(AppModule);
app.enableVersioning({
  type: VersioningType.CUSTOM,
  extractor,
});
await app.listen(process.env.PORT ?? 3000);</code></pre>
<h2 id="usage">사용법</h2>
<p>버전은 버전 컨트롤러 및 개별 경로로 설정할 수 있으며, 특정 리소스가 버전에서 선택하도록 합니다. 사용법은 당신의 신청 용도를 versioning 유형과 동일하.</p>
<blockquote>
<p>공지 신청이 활성화되었지만 컨트롤러 또는 경로는 버전(세계 기본 버전이 설정되지 않음)을 지정하지 않습니다. 컨트롤러 또는 경로는 <a href="#/http/versioning#version-neutral">VERSION_NEUTRAL</a>처럼 동작합니다. URI 버전으로, 버전 (<code>/cats</code>없이 경로에서만 제공되며 <code>/v1/cats</code>는 <code>404</code> 응답 상태를받습니다). 다른 버전으로, 그것은 어떤 버전이 포함, 또는 아무도를 제공. 해당 컨트롤러 또는 루트가 없는 버전이 포함된 요청은 <code>404</code> 응답 상태를 수신하며 버전이 없는 요청이나 경로가 경로에 일치할 때만 요청합니다. <a href="#/http/versioning#global-default-version">↗ global default version</a></p>
</blockquote>
<h2 id="controller-versions">컨트롤러 버전</h2>
<p>이 버전은 컨트롤러에 적용되며, 그 컨트롤러 내에서 모든 노선의 버전을 설정할 수 있습니다.</p>
<p>컨트롤러에 버전을 추가하려면 다음을 수행하십시오.</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@Controller({
  version: '1',
})
export class CatsControllerV1 {
  @Get('cats')
  findAll(): string {
    return 'This action returns all cats for version 1';
  }
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>@Controller({
  version: '1',
})
export class CatsControllerV1 {
  @Get('cats')
  findAll() {
    return 'This action returns all cats for version 1';
  }
}</code></pre>
<h2 id="route-versions">노선 버전 설명.</h2>
<p>버전은 개별 경로에 적용 할 수 있습니다. 이 버전은 컨트롤러 버전과 같은 경로에 영향을 줄 다른 버전의 과도하게됩니다.</p>
<p>개별 경로에 버전을 추가하려면 다음을 수행하십시오.</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>import { Controller, Get, Version } from '@nestjs/common';

@Controller()
export class CatsController {
  @Version('1')
  @Get('cats')
  findAllV1(): string {
    return 'This action returns all cats for version 1';
  }

  @Version('2')
  @Get('cats')
  findAllV2(): string {
    return 'This action returns all cats for version 2';
  }
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>import { Controller, Get, Version } from '@nestjs/common';

@Controller()
export class CatsController {
  @Version('1')
  @Get('cats')
  findAllV1() {
    return 'This action returns all cats for version 1';
  }

  @Version('2')
  @Get('cats')
  findAllV2() {
    return 'This action returns all cats for version 2';
  }
}</code></pre>
<h2 id="multiple-versions">여러 버전</h2>
<p>여러 버전은 컨트롤러 또는 경로에 적용 할 수 있습니다. 여러 버전을 사용하려면, 배열에 버전을 설정:</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@Controller({
  version: ['1', '2'],
})
export class CatsController {
  @Get('cats')
  findAll(): string {
    return 'This action returns all cats for version 1 or 2';
  }
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>@Controller({
  version: ['1', '2'],
})
export class CatsController {
  @Get('cats')
  findAll() {
    return 'This action returns all cats for version 1 or 2';
  }
}</code></pre>
<h2 id="version-neutral">"Neutral"의 버전</h2>
<p>일부 컨트롤러 또는 경로는 버전과 동일하게 동작합니다. 이를 수용하려면 <code>VERSION_NEUTRAL</code> 기호에 버전을 설정하십시오.</p>
<p>수신 요청은 <code>VERSION_NEUTRAL</code> 컨트롤러 또는 지정된 버전에 관계없이 경로로 매핑됩니다. 요청이 전혀 버전이 포함되지 않을 때.</p>
<blockquote>
<p>URI 버전으로 <code>VERSION_NEUTRAL</code> 리소스는 URI 버전이 없습니다.</p>
</blockquote>
<p>버전 중립 컨트롤러 또는 루트를 추가하려면 다음을 수행하십시오.</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>import { Controller, Get, VERSION_NEUTRAL } from '@nestjs/common';

@Controller({
  version: VERSION_NEUTRAL,
})
export class CatsController {
  @Get('cats')
  findAll(): string {
    return 'This action returns all cats regardless of version';
  }
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>import { Controller, Get, VERSION_NEUTRAL } from '@nestjs/common';

@Controller({
  version: VERSION_NEUTRAL,
})
export class CatsController {
  @Get('cats')
  findAll() {
    return 'This action returns all cats regardless of version';
  }
}</code></pre>
<blockquote>
<p>공지 버전 중립 컨트롤러 또는 경로 등록, 또는 글로벌 기본 버전이 설정되지 않을 경우 버전을 지정하지 않는 하나, 어떤 버전 <code>controllers</code> 또는 경로 공유 경로 후: 모듈 <code>controllers</code> 배열에서 나중에 목록, 같은 컨트롤러에서 그들을 선언, 또는 그들의 이후에 등록 된 모듈에 넣어. 모듈의 자체 <code>controllers</code>은 <code>imports</code> 모듈의 이전에 등록되어 <code>imports</code> 배열의 순서에 가져온 모듈을 등록합니다. Express 및 Node 어댑터 및 URI 버전 이외의 버전 유형과 함께 경로는 등록 주문에서 시도되었으므로 먼저 등록 된 버전 중립 경로는 버전이 버전 된 것을 의미합니다. <a href="#/http/versioning#global-default-version">↗ global default version</a></p>
</blockquote>
<h2 id="global-default-version">Global default 버전</h2>
<p>각 컨트롤러 또는 개별 경로에 대한 버전을 제공하지 않거나, 특정 버전이 각 컨트롤러 또는 경로에 대한 기본으로 작동하거나, 하나를 지정하지 않는 경로에 대해 <code>defaultVersion</code>을 다음과 같이 설정하지 않는 경우:</p>
<pre data-lang='typescript title="main.ts"'><code>app.enableVersioning({
  // ...
  defaultVersion: '1',
  // or: defaultVersion: ['1', '2'],
  // or: defaultVersion: VERSION_NEUTRAL,
});</code></pre>
<h2 id="middleware-versioning">Middleware versioning</h2>
<p><a href="#/middleware">Middleware</a>는 특정 루트 <code>version</code>을 대상으로하는 메타데이터를 사용할 수 있습니다. 이렇게하려면 <code>MiddlewareConsumer.forRoutes()</code> 메소드로 전달된 루트 객체의 <code>version</code> 속성을 설정하십시오.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module, NestModule, MiddlewareConsumer, RequestMethod } from '@nestjs/common';
import { LoggerMiddleware } from './common/middleware/logger.middleware.js';
import { CatsModule } from './cats/cats.module.js';
import { CatsController } from './cats/cats.controller.js';

@Module({
  imports: [CatsModule],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware)
      .forRoutes({ path: 'cats', method: RequestMethod.GET, version: '2' });
  }
}</code></pre>
<p>URI 버전으로, 위의 코드는 <code>LoggerMiddleware</code> 버전 <code>'2'</code> 버전 <code>/cats</code> 엔드포인트에 적용되며, 각 버전은 자체 경로에 제공되어 있기 때문에.</p>
<blockquote>
<p>Header, Media Type 또는 Custom Versioning을 통해 엔드포인트의 모든 버전은 하나의 경로를 공유하므로, <code>/cats</code>의 모든 버전에 대한 요청을 중간에 실행합니다. 이 버전 유형의 단일 버전의 코드를 실행하려면, 해당 버전의 컨트롤러 또는 라우트 핸들러에 가드 또는 인터셉터를 사용합니다.</p>
</blockquote>
`,
  en: `<blockquote>
<p><strong>Hint</strong> This chapter applies only to HTTP-based applications.</p>
</blockquote>
<p>Versioning lets you run <strong>different versions</strong> of your controllers or individual routes within the same application. Applications change frequently, and you often need to introduce breaking changes while still supporting the previous version of the application.</p>
<p>Nest supports four types of versioning:</p>
<table>
<tr>
<td><a href="#/http/versioning#uri-versioning-type"><code>URI Versioning</code></a></td>
<td>The version is passed within the URI of the request (default)</td>
</tr>
<tr>
<td><a href="#/http/versioning#header-versioning-type"><code>Header Versioning</code></a></td>
<td>A custom request header specifies the version</td>
</tr>
<tr>
<td><a href="#/http/versioning#media-type-versioning-type"><code>Media Type Versioning</code></a></td>
<td>The <code>Accept</code> header of the request specifies the version</td>
</tr>
<tr>
<td><a href="#/http/versioning#custom-versioning-type"><code>Custom Versioning</code></a></td>
<td>Any aspect of the request may specify the version(s). You provide a custom function that extracts the version(s).</td>
</tr>
</table>
<h2 id="uri-versioning-type">URI Versioning Type</h2>
<p>URI Versioning uses the version passed within the URI of the request, such as <code>https://example.com/v1/route</code> and <code>https://example.com/v2/route</code>.</p>
<blockquote>
<p><strong>Notice</strong> With URI Versioning, the version is automatically added to the URI after the <a href="#/faq/global-prefix">global path prefix</a> (if one exists) and before any controller or route paths.</p>
</blockquote>
<p>To enable URI Versioning for your application, do the following:</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.create(AppModule);
// or "app.enableVersioning()"
app.enableVersioning({
  type: VersioningType.URI,
});
await app.listen(process.env.PORT ?? 3000);</code></pre>
<blockquote>
<p><strong>Notice</strong> By default, the version in the URI is automatically prefixed with <code>v</code>. To change the prefix, set the <code>prefix</code> key to your desired value, or set it to <code>false</code> to disable it.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> The <code>VersioningType</code> enum is available to use for the <code>type</code> property and is imported from the <code>@nestjs/common</code> package.</p>
</blockquote>
<h2 id="header-versioning-type">Header Versioning Type</h2>
<p>Header Versioning uses a custom, user-specified request header whose value specifies the version to use for the request.</p>
<p>To enable <strong>Header Versioning</strong> for your application, do the following:</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.create(AppModule);
app.enableVersioning({
  type: VersioningType.HEADER,
  header: 'Custom-Header',
});
await app.listen(process.env.PORT ?? 3000);</code></pre>
<p>The <code>header</code> property is the name of the header that contains the version of the request.</p>
<blockquote>
<p><strong>Hint</strong> The <code>VersioningType</code> enum is available to use for the <code>type</code> property and is imported from the <code>@nestjs/common</code> package.</p>
</blockquote>
<h2 id="media-type-versioning-type">Media Type Versioning Type</h2>
<p>Media Type Versioning uses the <code>Accept</code> header of the request to specify the version.</p>
<p>Within the <code>Accept</code> header, the version is separated from the media type with a semicolon (<code>;</code>), followed by a key-value pair that represents the version to use for the request, such as <code>Accept: application/json;v=2</code>. The key is treated as a prefix for the version, so the <code>key</code> property must include both the key and the separator.</p>
<p>To enable <strong>Media Type Versioning</strong> for your application, do the following:</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.create(AppModule);
app.enableVersioning({
  type: VersioningType.MEDIA_TYPE,
  key: 'v=',
});
await app.listen(process.env.PORT ?? 3000);</code></pre>
<p>The <code>key</code> property is the key and separator of the key-value pair that contains the version. For <code>Accept: application/json;v=2</code>, set the <code>key</code> property to <code>v=</code>.</p>
<blockquote>
<p><strong>Hint</strong> The <code>VersioningType</code> enum is available to use for the <code>type</code> property and is imported from the <code>@nestjs/common</code> package.</p>
</blockquote>
<h2 id="custom-versioning-type">Custom Versioning Type</h2>
<p>Custom Versioning uses any aspect of the request to specify the version (or versions). Nest analyzes the incoming request with an <code>extractor</code> function that returns a string or an array of strings.</p>
<p>If the requester provides multiple versions, the extractor function can return an array of strings sorted from the highest version to the lowest. Versions are matched to routes in order from highest to lowest.</p>
<p>If the <code>extractor</code> returns an empty string or array, no versioned route is matched, so a request to one receives a <code>404</code> response status. <a href="#/http/versioning#version-neutral"><code>VERSION_NEUTRAL</code></a> routes still match, as do routes that do not specify a version when no <a href="#/http/versioning#global-default-version">global default version</a> is set.</p>
<p>For example, if an incoming request specifies that it supports versions <code>1</code>, <code>2</code>, and <code>3</code>, the <code>extractor</code> <strong>must</strong> return <code>['3', '2', '1']</code>. This ensures that the highest possible route version is selected first.</p>
<p>If versions <code>['3', '2', '1']</code> are extracted, but routes exist only for versions <code>2</code> and <code>1</code>, the route that matches version <code>2</code> is selected (version <code>3</code> is ignored).</p>
<blockquote>
<p><strong>Notice</strong> With the Express and Node adapters, make your <code>extractor</code> return a single version (a string, or an array with one element). Selecting the highest matching version from a multi-element array <strong>does not reliably work</strong> with them, because routes that share a path are tried in registration order. If you need that behavior, use the Fastify adapter, which supports both single-version and highest-matching-version selection.</p>
</blockquote>
<p>To enable <strong>Custom Versioning</strong> for your application, create an <code>extractor</code> function and pass it to <code>enableVersioning()</code>:</p>
<pre data-lang='typescript title="main.ts"'><code>// Example extractor that pulls out a list of versions from a custom header and turns it into a sorted array.
// This example uses Fastify, but Express requests can be processed in a similar way.
const extractor = (request: FastifyRequest): string | string[] =&gt;
  [request.headers['custom-versioning-field'] ?? '']
     .flatMap(v =&gt; v.split(','))
     .filter(v =&gt; !!v)
     .sort()
     .reverse()

const app = await NestFactory.create(AppModule);
app.enableVersioning({
  type: VersioningType.CUSTOM,
  extractor,
});
await app.listen(process.env.PORT ?? 3000);</code></pre>
<h2 id="usage">Usage</h2>
<p>Versioning lets you version controllers and individual routes, and also lets certain resources opt out of versioning. Usage is the same regardless of the versioning type your application uses.</p>
<blockquote>
<p><strong>Notice</strong> If versioning is enabled for the application but a controller or route does not specify a version (and no <a href="#/http/versioning#global-default-version">global default version</a> is set), that controller or route behaves like a <a href="#/http/versioning#version-neutral"><code>VERSION_NEUTRAL</code></a> one. With URI Versioning, it is served only at its path without a version (<code>/cats</code>, while <code>/v1/cats</code> receives a <code>404</code> response status). With the other versioning types, it is served whatever version the request contains, or none. A request containing a version that has no corresponding controller or route receives a <code>404</code> response status, as does a request without a version when only versioned controllers or routes match its path.</p>
</blockquote>
<h2 id="controller-versions">Controller versions</h2>
<p>A version can be applied to a controller, setting the version for all routes within that controller.</p>
<p>To add a version to a controller, do the following:</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@Controller({
  version: '1',
})
export class CatsControllerV1 {
  @Get('cats')
  findAll(): string {
    return 'This action returns all cats for version 1';
  }
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>@Controller({
  version: '1',
})
export class CatsControllerV1 {
  @Get('cats')
  findAll() {
    return 'This action returns all cats for version 1';
  }
}</code></pre>
<h2 id="route-versions">Route versions</h2>
<p>A version can be applied to an individual route. This version overrides any other version that would affect the route, such as the controller version.</p>
<p>To add a version to an individual route, do the following:</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>import { Controller, Get, Version } from '@nestjs/common';

@Controller()
export class CatsController {
  @Version('1')
  @Get('cats')
  findAllV1(): string {
    return 'This action returns all cats for version 1';
  }

  @Version('2')
  @Get('cats')
  findAllV2(): string {
    return 'This action returns all cats for version 2';
  }
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>import { Controller, Get, Version } from '@nestjs/common';

@Controller()
export class CatsController {
  @Version('1')
  @Get('cats')
  findAllV1() {
    return 'This action returns all cats for version 1';
  }

  @Version('2')
  @Get('cats')
  findAllV2() {
    return 'This action returns all cats for version 2';
  }
}</code></pre>
<h2 id="multiple-versions">Multiple versions</h2>
<p>Multiple versions can be applied to a controller or route. To use multiple versions, set the version to an array:</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@Controller({
  version: ['1', '2'],
})
export class CatsController {
  @Get('cats')
  findAll(): string {
    return 'This action returns all cats for version 1 or 2';
  }
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>@Controller({
  version: ['1', '2'],
})
export class CatsController {
  @Get('cats')
  findAll() {
    return 'This action returns all cats for version 1 or 2';
  }
}</code></pre>
<h2 id="version-neutral">Version "Neutral"</h2>
<p>Some controllers or routes behave the same regardless of the version. To accommodate this, set the version to the <code>VERSION_NEUTRAL</code> symbol.</p>
<p>An incoming request is mapped to a <code>VERSION_NEUTRAL</code> controller or route regardless of the version specified, including when the request contains no version at all.</p>
<blockquote>
<p><strong>Notice</strong> With URI Versioning, a <code>VERSION_NEUTRAL</code> resource does not have the version in its URI.</p>
</blockquote>
<p>To add a version-neutral controller or route, do the following:</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>import { Controller, Get, VERSION_NEUTRAL } from '@nestjs/common';

@Controller({
  version: VERSION_NEUTRAL,
})
export class CatsController {
  @Get('cats')
  findAll(): string {
    return 'This action returns all cats regardless of version';
  }
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>import { Controller, Get, VERSION_NEUTRAL } from '@nestjs/common';

@Controller({
  version: VERSION_NEUTRAL,
})
export class CatsController {
  @Get('cats')
  findAll() {
    return 'This action returns all cats regardless of version';
  }
}</code></pre>
<blockquote>
<p><strong>Notice</strong> Register a version-neutral controller or route, or one that does not specify a version when no <a href="#/http/versioning#global-default-version">global default version</a> is set, after any versioned controllers or routes that share its path: list it later in the module's <code>controllers</code> array, declare it below them in the same controller, or put it in a module registered after theirs. A module's own controllers are registered before those of the modules it imports, and imported modules in the order of the <code>imports</code> array. With the Express and Node adapters and any versioning type other than URI Versioning, routes that share a path are tried in registration order, so a version-neutral route registered first also receives the requests meant for the versioned ones.</p>
</blockquote>
<h2 id="global-default-version">Global default version</h2>
<p>If you don't want to provide a version for each controller or individual route, or you want a specific version to act as the default for every controller or route that doesn't specify one, set the <code>defaultVersion</code> as follows:</p>
<pre data-lang='typescript title="main.ts"'><code>app.enableVersioning({
  // ...
  defaultVersion: '1',
  // or: defaultVersion: ['1', '2'],
  // or: defaultVersion: VERSION_NEUTRAL,
});</code></pre>
<h2 id="middleware-versioning">Middleware versioning</h2>
<p><a href="#/middleware">Middleware</a> can also use versioning metadata to target a specific route version. To do so, set the <code>version</code> property in the route object passed to the <code>MiddlewareConsumer.forRoutes()</code> method:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module, NestModule, MiddlewareConsumer, RequestMethod } from '@nestjs/common';
import { LoggerMiddleware } from './common/middleware/logger.middleware.js';
import { CatsModule } from './cats/cats.module.js';
import { CatsController } from './cats/cats.controller.js';

@Module({
  imports: [CatsModule],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware)
      .forRoutes({ path: 'cats', method: RequestMethod.GET, version: '2' });
  }
}</code></pre>
<p>With URI Versioning, the code above applies the <code>LoggerMiddleware</code> only to version <code>'2'</code> of the <code>/cats</code> endpoint, since each version is served at its own path.</p>
<blockquote>
<p><strong>Notice</strong> With Header, Media Type or Custom Versioning, all versions of an endpoint share one path, so the middleware runs for the requests to every version of <code>/cats</code>. To run code for a single version with these versioning types, use a guard or an interceptor on that version's controller or route handler instead.</p>
</blockquote>
`
})
