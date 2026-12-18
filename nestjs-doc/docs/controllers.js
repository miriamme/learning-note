registerDocument("/controllers", {
  ko: `<p>컨트롤러는 들어오는 요청을 처리하고 클라이언트에 응답을 보냅니다.</p>
<figure><img alt="Controllers" class="illustrative-image" loading="lazy" src="assets/Controllers_1.png"/></figure>
<p>어떤 컨트롤러가 요청을 처리할지는 <strong>라우팅</strong> 메커니즘이 결정합니다. 하나의 컨트롤러는 보통 여러 경로를 담당하며 경로마다 다른 작업을 수행할 수 있습니다.</p>
<p>기본 컨트롤러는 클래스와 <strong>데코레이터</strong>로 만듭니다. 데코레이터는 필요한 메타데이터를 클래스에 연결합니다. Nest는 이 정보로 요청과 컨트롤러를 연결하는 라우팅 맵을 구성합니다.</p>
<blockquote>
<p>참고 — <a href="#/application/validation">유효성 검사</a>가 내장된 CRUD 컨트롤러를 만들려면 CLI의 <a href="#/recipes/crud-generator">CRUD 생성기</a> 명령인 <code>nest g resource [name]</code>을 실행하세요.</p>
</blockquote>
<h2 id="routing">라우팅</h2>
<p>다음 예제에서는 기본 컨트롤러 정의에 필수인 <code>@Controller()</code> 데코레이터에 선택 사항인 경로 접두사 <code>cats</code>를 지정합니다. 접두사로 관련 경로를 묶으면 반복을 줄일 수 있습니다. 예를 들어 고양이 데이터를 관리하는 경로를 <code>/cats</code> 아래로 묶으려면 <code>@Controller()</code>에 <code>cats</code>를 지정하세요. 파일 안의 각 경로에 같은 부분을 반복하지 않아도 됩니다.</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>import { Controller, Get } from '@nestjs/common';

@Controller('cats')
export class CatsController {
  @Get()
  findAll(): string {
    return 'This action returns all cats';
  }
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>import { Controller, Get } from '@nestjs/common';

@Controller('cats')
export class CatsController {
  @Get()
  findAll() {
    return 'This action returns all cats';
  }
}</code></pre>
<blockquote>
<p>참고 — CLI로 컨트롤러를 만들려면 <code>$ nest g controller [name]</code>을 실행하세요.</p>
</blockquote>
<p><code>findAll()</code> 앞의 <code>@Get()</code> 데코레이터는 특정 엔드포인트의 핸들러를 만들도록 Nest에 알려 줍니다. 엔드포인트는 HTTP 요청 메서드(여기서는 GET)와 경로로 결정됩니다. 핸들러의 경로는 컨트롤러에 설정한 접두사와 메서드 데코레이터의 경로를 합친 값입니다. 예제는 접두사 <code>cats</code>만 있고 메서드 경로는 없으므로 Nest는 <code>GET /cats</code> 요청을 이 핸들러에 연결합니다.</p>
<p>메서드 데코레이터에도 <code>@Get('breed')</code>처럼 경로를 지정했다면 최종 경로는 <code>GET /cats/breed</code>가 됩니다.</p>
<p><code>GET /cats</code> 요청이 오면 Nest는 사용자가 정의한 <code>findAll()</code>을 호출합니다. 경로를 연결할 메서드는 필요하지만 메서드 이름은 자유롭게 정할 수 있습니다.</p>
<p>이 메서드는 상태 코드 200과 함께 응답을 반환합니다. 여기서는 문자열을 반환합니다. 그 이유를 이해하려면 Nest가 응답을 다루는 두 가지 방식을 살펴봐야 합니다.</p>
<table>
<tr>
<td>표준 방식(권장)</td>
<td>이 내장 된 방법, 라우트 핸들러가 JavaScript 객체 또는 배열을 반환하면 자동으로 JSON으로 직렬화됩니다. JavaScript primitive type(e.g., <code>string</code>, <code>number</code>, <code>boolean</code>)을 반환하면 Nest는 직렬화 시도 없이 값을 보냅니다. 응답 처리는 그러므로 곧 입니다: 가치를 돌려보내고, Nest는 나머지를 돌립니다.<br/>
<br/>응답의 <a href="#/controllers#status-code">상태 코드</a>는 기본적으로 200이며 POST 요청을 제외하고는 201를 사용합니다. 핸들러 레벨에서 <code>@HttpCode(...)</code> 데코레이터를 추가하여이 동작을 변경할 수 있습니다 (<strong>상태 코드</strong> 참조).</td>
</tr>
<tr>
<td>라이브러리별 방식</td>
<td>라이브러리 별(예: Express) 응답 객체를 사용할 수 있습니다. <code>@Res()</code> 데코레이터와 라우트 핸들러 서명(예: <code>findAll(@Res() response)</code>)로 주입합니다. 이 접근법은 해당 객체에 노출된 네이티브 응답 처리 방법을 사용합니다. 예를 들어 Express와 함께 <code>response.status(200).send()</code> 같은 코드와 응답을 구성할 수 있습니다. <a href="https://expressjs.com/en/api.html#res">↗ response object</a></td>
</tr>
</table>
<blockquote>
<p>경고 Nest는 핸들러가 <code>@Res()</code> 또는 <code>@Next()</code>를 사용했을 때 감지하여 라이브러리 별 옵션을 선택했습니다. 두 가지 접근법이 동시에 사용되면 표준 접근법은 자동적으로 해당 경로에 대한 사용되지 않고 예상대로 작동합니다. 이를 결합하기 위해 (예를 들어, 쿠키 또는 헤더를 설정하는 응답 객체를 대신하여 프레임워크에 나머지를 떠난다) <code>passthrough</code> 옵션이 <code>true</code>에 <code>@Res({ passthrough: true })</code> 데코레이터로 설정하십시오.</p>
</blockquote>
<h2 id="request-object">요청 객체</h2>
<p>Handlers는 종종 클라이언트의 요청 세부 사항에 액세스해야 합니다. Nest는 아래 플랫폼의 <a href="https://expressjs.com/en/api.html#req">요청 객체</a>에 대한 액세스를 제공합니다 (기본값으로 이동). 액세스하려면 Nest를 주입하는 핸들러의 서명에 <code>@Req()</code> 데코레이터를 추가하십시오.</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>import { Controller, Get, Req } from '@nestjs/common';
import type { Request } from 'express';

@Controller('cats')
export class CatsController {
  @Get()
  findAll(@Req() request: Request): string {
    return 'This action returns all cats';
  }
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>import { Controller, Bind, Get, Req } from '@nestjs/common';

@Controller('cats')
export class CatsController {
  @Get()
  @Bind(Req())
  findAll(request) {
    return 'This action returns all cats';
  }
}</code></pre>
<blockquote>
<p><code>express</code> 태핑의 장점을 가져 오기 위해 (<code>request: Request</code> 매개 변수에 따라), <code>@types/express</code> 패키지를 설치합니다.</p>
</blockquote>
<p>요청 객체는 HTTP 요청을 나타내며 쿼리 문자열, 경로 매개 변수, HTTP 헤더 및 본문에 대한 속성을 가지고 있습니다. (<a href="https://expressjs.com/en/api.html#req">Express documentation</a> 참조). 대부분의 경우, 이 속성에 수동으로 액세스 할 필요가 없습니다. 대신 <code>@Body()</code> 또는 <code>@Query()</code>와 같은 전용 데코레이터를 사용하여 상자에서 사용할 수 있습니다. 다음 표는 제공된 데코레이터와 플랫폼 별 객체를 나열합니다.</p>
<table>
<tbody>
<tr>
<td><code>@Request(), @Req()</code></td>
<td><code>req</code></td></tr>
<tr>
<td><code>@Response(), @Res()</code><span class="table-code-asterisk">*</span></td>
<td><code>res</code></td>
</tr>
<tr>
<td><code>@Next()</code></td>
<td><code>next</code></td>
</tr>
<tr>
<td><code>@Session()</code></td>
<td><code>req.session</code></td>
</tr>
<tr>
<td><code>@Param(key?: string)</code></td>
<td><code>req.params</code> / <code>req.params[key]</code></td>
</tr>
<tr>
<td><code>@Body(key?: string)</code></td>
<td><code>req.body</code> / <code>req.body[key]</code></td>
</tr>
<tr>
<td><code>@Query(key?: string)</code></td>
<td><code>req.query</code> / <code>req.query[key]</code></td>
</tr>
<tr>
<td><code>@Headers(name?: string)</code></td>
<td><code>req.headers</code> / <code>req.headers[name]</code></td>
</tr>
<tr>
<td><code>@Cookies(name?: string)</code></td>
<td><code>name</code>이라는 <a href="">쿠키</a> / 쿠키 요청 (쿠키 참조)</td>
</tr>
<tr>
<td><code>@SignedCookies(name?: string)</code></td>
<td>인증된 서명 쿠키 / <code>name</code>라는 서명된 쿠키</td>
</tr>
<tr>
<td><code>@Ip()</code></td>
<td><code>req.ip</code></td>
</tr>
<tr>
<td><code>@HostParam()</code></td>
<td><code>req.hosts</code></td>
</tr>
</tbody>
</table>
<p>* HTTP 플랫폼 (예: Express 및 Fastify)을 통해 입력과 호환이 가능하며 Nest는 <code>@Res()</code> 및 <code>@Response()</code> 데코레이터를 제공합니다. <code>@Res()</code>는 <code>@Response()</code>의 별칭입니다. 직접 아래의 플랫폼의 네이티브 <code>response</code> 객체를 노출합니다. 그(것)들을 사용할 때, 또한 그(것)들의 전체적인 이점을 가지고 가기 위하여 언젠가킹 라이브러리(e.g., <code>@types/express</code>)를 위한 타이핑을 설치합니다. 라우트 핸들러에서 <code>@Res()</code> 또는 <code>@Response()</code>를 주입하면 핸들러에 라이브러리 별 모드로 나뉩니다. <code>response</code>를 관리 할 책임이 있습니다. <code>response</code> 객체(e.g., <code>res.json(...)</code> 또는 <code>res.send(...)</code>)의 메소드를 호출하여 <code>response</code>를 보내야 합니다. 그렇지 않으면 요청이 행해질 것입니다.</p>
<p><code>@Body()</code>, <code>@Query()</code>, <code>@Param()</code> 및 <code>@RawBody()</code>는 <code>schema</code> 및 <code>pipes</code> 속성을 가진 옵션 객체를 허용합니다. 이 링크를 첨부하면, Zod, Valibot 또는 ArkType과 같은 표준 Schema 호환 스키마를 직접 경로 매개 변수에 붙여 넣을 수 있습니다. <a href="https://standardschema.dev/">↗ Standard Schema</a></p>
<pre data-lang="typescript"><code>@Post()
create(@Body({ schema: createCatSchema }) createCatDto: CreateCatDto) {
  return this.catsService.create(createCatDto);
}

@Get(':id')
findOne(@Param('id', { schema: z.coerce.number().int().positive() }) id: number) {
  return this.catsService.findOne(id);
}</code></pre>
<p>자신의 경우,이 데코레이터는 메타 데이터로 스키마를 만 첨부합니다. 이를 위해 <code>StandardSchemaValidationPipe</code> 또는 <code>metadata.schema</code>를 읽는 사용자 정의 파이프를 등록하십시오.</p>
<blockquote>
<p>자신의 데코레이터를 만드는 방법을 배우려면, 사용자 정의 경로 데코레이터 장을 참조하십시오. <a href="#/custom-decorators">↗ Custom route decorators</a></p>
</blockquote>
<h2 id="resources">리소스</h2>
<p>이어, 우리는 고양이 리소스 (<strong>GET</strong> 루트)를 fetch하는 엔드포인트를 정의했습니다. 일반적으로, 우리는 또한 새로운 기록을 생성하는 엔드포인트를 원합니다. <strong>POST</strong> 핸들러를 추가합시다.</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>import { Controller, Get, Post } from '@nestjs/common';

@Controller('cats')
export class CatsController {
  @Post()
  create(): string {
    return 'This action adds a new cat';
  }

  @Get()
  findAll(): string {
    return 'This action returns all cats';
  }
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>import { Controller, Get, Post } from '@nestjs/common';

@Controller('cats')
export class CatsController {
  @Post()
  create() {
    return 'This action adds a new cat';
  }

  @Get()
  findAll() {
    return 'This action returns all cats';
  }
}</code></pre>
<p>Nest는 모든 표준 HTTP 메소드를 위한 데코레이터를 제공합니다: <code>@Get()</code>, <code>@Post()</code>, <code>@Put()</code>, <code>@Delete()</code>, @Fiatch(), <code>@Options()</code>, <code>@Head()</code>, <code>@QueryMethod()</code>. <code>QUERY</code> 메소드에 마지막 하나의 맵; <code>@Query()</code> 매개 변수의 데코레이터로 충돌을 방지하기 위해 <code>QueryMethod</code>라는 이름입니다. <code>@All()</code>는 모든 것을 처리하는 엔드포인트를 정의합니다.</p>
<h2 id="route-wildcards">와일드카드 경로</h2>
<p>Nest는 패턴 기반 노선도 지원합니다. 예를 들어, asterisk (<code>*</code>)는 문자의 조합과 일치하는 와일드카드로 동작합니다. 다음 예에서 <code>findAll()</code> 방법은 <code>abcd/</code>로 시작하는 모든 경로에 대해 실행되며, 다음과 같은 문자 수에 관계없이 실행됩니다.</p>
<pre data-lang="typescript"><code>@Get('abcd/*')
findAll() {
  return 'This route uses a wildcard';
}</code></pre>
<p><code>'abcd/*'</code> 경로 경로는 <code>abcd/</code>, <code>abcd/123</code>, <code>abcd/abc</code> 등과 일치합니다<code>.</code> 문자열 기반 경로에서, 하이픈 (<code>-</code>) 및 도트 (<code>.</code>)는 문자 그대로 해석됩니다<code>.</code></p>
<p>이 접근법은 Express, Fastify 및 Node 어댑터와 함께 작동합니다. Express v5, 그러나, 그것의 여정을 엄격하게 만들었습니다: 일반 Express에서, 와일드 카드는 경로에 대한 이름을 지정해야 (예를들면, <code>abcd/{*splat&amp;#125;</code>, <code>splat</code>는 특별한 의미가없는 와일드 카드 매개 변수에 대한 임의 이름). Nest는 Express의 호환성 레이어를 제공하므로 와일드카드로 이름이 없는 asterisk (<code>*</code>)를 사용할 수 있습니다.</p>
<p>경로의 중간에 asterisks를 들어 Express는 Wildcards (e.g., <code>ab{*splat&amp;#125;cd</code>)라는 이름을 따서 Fastify가 전혀 지원하지 않습니다. Node 어댑터는 Express 문법을 따릅니다.</p>
<h2 id="route-conflicts-and-resolution-order">경로 충돌과 처리 순서</h2>
<p>Nest는 선언 명령의 경로 등록. 기본적으로 Express 어댑터와 같은 순서 과민한 접합기에, parametric 노선은 그러므로 침묵하게 그림자 더 특정한 것을 수 있습니다:</p>
<pre data-lang="typescript"><code>@Controller('users')
export class UsersController {
  @Get(':id')
  findOne() {}

  @Get('me') // never reached: \`:id\` matches "me" first
  findMe() {}
}</code></pre>
<p>이것은 놓기 쉽습니다: 경고 없이 신청 부츠, 및 문제만 runtime에 표면, 요청이 잘못 핸들러에 파견될 때. <code>ParseIntPipe</code>과 같은 파이프는 여기에 도움이되지 않습니다. 라우팅은 파이프 실행 전에 핸들러를 선택하기 때문에.</p>
<p>NestJS v12는 이에 대해 감시하는 두 개의 opt-in <code>NestApplicationOptions</code> 속성을 추가합니다. 이전 행동에 기본적으로 두 가지이므로 기존 애플리케이션은 설정하지 않는 한 비공식적입니다.</p>
<p><strong>routeConflictPolicy</strong>은 부트 스트랩 시간 진단을 가능하게합니다. 충돌의 각 종류에 대해서는 <code>'off'</code> (기본값), <code>'warn'</code> 또는 <code>'error'</code>의 심각성을 가지고 있습니다.</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule, {
  routeConflictPolicy: { duplicate: 'error', shadow: 'warn' },
});</code></pre>
<table>
<tr>
<td><code>duplicate</code></td>
<td>두 개의 경로는 동일한 방법, 경로, 호스트 및 버전 공유.</td>
</tr>
<tr>
<td><code>shadow</code></td>
<td>두 개의 경로 패턴은 동일한 요청 (예, <code>/users/me</code> 및 <code>/users/:id</code>)와 일치 할 수 있습니다.</td>
</tr>
</table>
<p><code>'error'</code>과 함께, 모든 오프딩 쌍은 단일 <code>RouteConflictException</code>로 집계되며, 애플리케이션이 초기화 될 때 (<code>app.init()</code> 또는 <code>app.listen()</code>에서 <code>init()</code>로 호출하지 않는 경우). 이 방법, 당신은 한 번에 한 번에 모든 충돌을 볼 수 있습니다.</p>
<p><strong>routeResolutionStrategy</strong> 제어 등록 순서. <code>'specificity'</code>로 설정하면 가장 특정 경로가 먼저 등록합니다 (리터 세그먼트는 와일드 카드에 우선적으로 복용), 그래서 위의 예는 선언 순서에 관계없이 작동합니다 :</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule, {
  routeResolutionStrategy: 'specificity',
});</code></pre>
<p>기본값은 <code>'declaration'</code>이며, 이전 동작을 보존합니다.</p>
<blockquote>
<p><strong>Hint</strong> Apart from the <code>duplicate</code> policy, 이 옵션은 등록 주문이 일치하는 어댑터에만 해당합니다. <code>ExpressAdapter</code>는 순서에 민감한; <code>FastifyAdapter</code> 및 <code>NodeAdapter</code>는 특정한 경로에 이미 순위를 매기 때문에, 아닙니다. 두 개의 어댑터에서, '특성' 분류는 효과가 없으며 그림자 정책은 혼자 매개 변수 이름과 다른 경로 ( <code>/users/:id</code> 및 /users/ :username과 같은), 중복 정책은 모든 세 개의 어댑터에 영광. <code>RouteConflictPolicy</code>, RouteConflicitPolicyLevel 및 <code>RouteResolutionStrategy</code> 유형은 <code>@nestjs/common</code>에서 내보내기됩니다.</p>
</blockquote>
<h2 id="status-code">상태 코드</h2>
<p>언급했듯이, 기본 응답 <strong>상태 코드</strong>는 <strong>200</strong>이며 POST 요청을 제외하고는 기본적으로 <strong>201</strong>로 변경할 수 있습니다. 핸들러 레벨에서 <code>@HttpCode(...)</code> 데코레이터와 함께 이 동작을 변경할 수 있습니다</p>
<pre data-lang="typescript"><code>@Post()
@HttpCode(204)
create() {
  return 'This action adds a new cat';
}</code></pre>
<blockquote>
<p><code>@nestjs/common</code> 패키지에서 <strong>Hint</strong> Import <code>HttpCode</code>.</p>
</blockquote>
<p>종종 상태 코드는 정적이 아니지만 다양한 요인에 따라 달라집니다. 그 경우, 라이브러리 별 응답 객체를 사용 (<code>@Res()</code>) 또는 오류의 경우 예외를 던집니다.</p>
<h2 id="response-headers">응답 헤더</h2>
<p>사용자 지정 응답 헤더를 설정하려면 <code>@Header()</code> 데코레이터 또는 라이브러리 별 응답 객체 (그리고 <code>res.header()</code> 직접 호출)를 사용하십시오.</p>
<pre data-lang="typescript"><code>@Post()
@Header('Cache-Control', 'no-store')
create() {
  return 'This action adds a new cat';
}</code></pre>
<blockquote>
<p><code>@nestjs/common</code> 패키지에서 <strong>Hint</strong> Import <code>Header</code>.</p>
</blockquote>
<h2 id="redirection">리디렉션</h2>
<p>특정 URL에 대한 응답을 리디렉션하려면 <code>@Redirect()</code> 데코레이터 또는 라이브러리 별 응답 객체 (그리고 <code>res.redirect()</code> 직접 호출)를 사용하십시오.</p>
<p><code>@Redirect()</code>은 두 개의 옵션 인수, <code>url</code> 및 <code>statusCode</code>가 걸립니다. omitted 경우 <code>statusCode</code> 기본값은 <code>302</code> (<code>Found</code>)입니다.</p>
<pre data-lang="typescript"><code>@Get()
@Redirect('https://nestjs.com', 301)</code></pre>
<blockquote>
<p><strong>Hint</strong>는 HTTP 상태 코드 또는 리디렉션 URL을 동적으로 결정하기 위해 <code>HttpRedirectResponse</code> 인터페이스를 따르는 객체를 반환합니다 (<code>@nestjs/common</code>에서 내보내기).</p>
</blockquote>
<p><code>@Redirect()</code>의 데코레이터로 전달된 인수를 반환한 값은 반환됩니다. 예를 들어:</p>
<pre data-lang="typescript"><code>@Get('docs')
@Redirect('https://docs.nestjs.com', 302)
getDocs(@Query('version') version) {
  if (version &amp;&amp; version === '5') {
    return { url: 'https://docs.nestjs.com/v5/' };
  }
}</code></pre>
<pre data-lang="javascript"><code>@Get('docs')
@Redirect('https://docs.nestjs.com', 302)
@Bind(Query('version'))
getDocs(version) {
  if (version &amp;&amp; version === '5') {
    return { url: 'https://docs.nestjs.com/v5/' };
  }
}</code></pre>
<h2 id="route-parameters">경로 매개변수</h2>
<p>정적 경로가 요청의 일부로 동적 데이터를 허용 할 때 작동하지 않습니다 (예 : <code>GET /cats/1</code> id <code>1</code>). 매개변수를 가진 경로를 정의하려면, 아래 예제에서 <code>@Get()</code> 데코레이터로 URL에서 동적 값을 캡처하는 경로에 경로 매개 변수 토큰을 추가하십시오. <code>@Param()</code> 데코레이터와 함께 이러한 경로 매개 변수에 액세스 할 수 있으며, 메소드 서명에 추가 할 수 있습니다.</p>
<blockquote>
<p><strong>Hint</strong> Declare는 매개 변수가 정적 경로 후, 매개 변수가 정적으로 멈춰지는 트래픽을 가로지르지 않도록합니다. 이 를 감지하는 옵션에 대한 경로 충돌 및 해상도 순서를 참조 부츠 스트랩 또는 당신을 위해 해결. <a href="#/controllers#route-conflicts-and-resolution-order">↗ 경로 충돌과 처리 순서</a></p>
</blockquote>
<pre data-lang="typescript"><code>@Get(':id')
findOne(@Param() params: any): string {
  console.log(params.id);
  return \`This action returns a #\${params.id} cat\`;
}</code></pre>
<pre data-lang="javascript"><code>@Get(':id')
@Bind(Param())
findOne(params) {
  console.log(params.id);
  return \`This action returns a #\${params.id} cat\`;
}</code></pre>
<p><code>@Param()</code> 데코레이터는 메소드 매개 변수 (<code>params</code> 위의 예에서)를 장식하고, 메소드 내부의 매개 변수의 속성으로 사용할 수 있는 경로 매개 변수를 만듭니다. 코드 쇼로 <code>params.id</code>로 <code>id</code> 매개 변수에 액세스합니다. 또는, 데코레이터에 특정 매개 변수 토큰을 전달하고 방법 몸의 이름으로 직접 경로 매개 변수를 참조합니다.</p>
<blockquote>
<p><code>@nestjs/common</code> 패키지에서 <strong>Hint</strong> Import <code>Param</code>.</p>
</blockquote>
<pre data-lang="typescript"><code>@Get(':id')
findOne(@Param('id') id: string): string {
  return \`This action returns a #\${id} cat\`;
}</code></pre>
<pre data-lang="javascript"><code>@Get(':id')
@Bind(Param('id'))
findOne(id) {
  return \`This action returns a #\${id} cat\`;
}</code></pre>
<h2 id="sub-domain-routing">하위 도메인 라우팅</h2>
<p><code>@Controller()</code> 데코레이터는 <code>host</code> 옵션을 사용하여 수신 요청의 HTTP <code>host</code>가 특정 값과 일치하도록 할 수 있습니다.</p>
<pre data-lang='typescript title="admin.controller.ts"'><code>@Controller({ host: 'admin.example.com' })
export class AdminController {
  @Get()
  index(): string {
    return 'Admin page';
  }
}</code></pre>
<pre data-lang='javascript title="admin.controller.js"'><code>@Controller({ host: 'admin.example.com' })
export class AdminController {
  @Get()
  index() {
    return 'Admin page';
  }
}</code></pre>
<blockquote>
<p><strong>Fastify</strong>가 Nest를지지하지 않기 때문에 기본 Express 어댑터 또는 하위 도메인 라우팅에 의존하면 Node 어댑터를 사용하십시오.</p>
</blockquote>
<p>경로 경로처럼, 호스트 옵션은 호스트 이름의 해당 위치에 동적 값을 캡처 할 수 있습니다, 아래 <code>@Controller()</code> 데코레이터에서 호스트 매개 변수 토큰으로. 호스트 매개 변수에 액세스 할 수 있습니다. <code>@HostParam()</code> 데코레이터, 메소드 서명에 추가.</p>
<pre data-lang='typescript title="account.controller.ts"'><code>@Controller({ host: ':account.example.com' })
export class AccountController {
  @Get()
  getInfo(@HostParam('account') account: string) {
    return account;
  }
}</code></pre>
<pre data-lang='javascript title="account.controller.js"'><code>@Controller({ host: ':account.example.com' })
export class AccountController {
  @Get()
  @Bind(HostParam('account'))
  getInfo(account) {
    return account;
  }
}</code></pre>
<h2 id="state-sharing">상태 공유</h2>
<p>다른 프로그래밍 언어에서 오는 개발자들은 Nest에서 학습할 수 있으며 거의 모든 것이 들어오는 요청에 따라 공유됩니다. 이 데이터베이스 연결 풀, 단일 톤 서비스, 글로벌 상태, 그리고 더 많은 리소스를 포함. Node.js는 요청/response 멀티 스레드 무인 모델을 따르지 않습니다. 각 요청이 분리된 스레드로 처리됩니다. 결과, Nest의 단일 톤 인스턴스를 사용하여 완전히 안전합니다.</p>
<p>즉, 일부 가장자리 케이스는 GraphQL 애플리케이션, 요청 추적, 또는 멀티 텐시브에서 per-request 캐싱과 같은 컨트롤러에 대한 요청 기반 수명을 필요로 할 수 있습니다. 이 제어 방법을 배우려면, Injection Ranges를 참조하십시오. <a href="#/fundamentals/injection-scopes">↗ 주입 범위</a></p>
<h2 id="asynchronicity">비동기 처리</h2>
<p>현대 자바 스크립트는 동시 데이터 처리에 크게 의존하고, Nest는 완전히 <code>async</code> 기능을 지원합니다. <code>async</code> 함수는 항상 <code>Promise</code>를 반환하므로, 경로를 핸들러는 Nest가 자동으로 해결되는 deferred 값을 반환할 수 있습니다.</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@Get()
async findAll(): Promise&lt;any[]&gt; {
  return [];
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>@Get()
async findAll() {
  return [];
}</code></pre>
<p>Route 핸들러는 RxJS 관찰 가능한 스트림을 반환 할 수 있습니다. Nest는 내부 스트림에 가입하고 스트림이 완료되면 마지막 방출 값을 해결합니다. <a href="https://rxjs.dev/guide/observable">↗ observable streams</a></p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@Get()
findAll(): Observable&lt;any[]&gt; {
  return of([]);
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>@Get()
findAll() {
  return of([]);
}</code></pre>
<p>두 가지 접근법은 유효합니다; 당신의 요구에 가장 적합한 것을 선택하십시오.</p>
<h2 id="request-payloads">요청 본문</h2>
<p>이전 예의 POST 라우트 핸들러는 클라이언트 매개 변수를 허용하지 않았습니다. <code>@Body()</code> 데코레이터를 추가하여 수정하십시오.</p>
<p>우리가 진행하기 전에 (<strong>TypeScript</strong>를 사용한다면), 우리는 <strong>DTO</strong> (Data Transfer Object) 스키마를 정의해야 합니다. DTO는 네트워크에 전송된 데이터의 모양을 정의하는 객체입니다. TypeScript 인터페이스 또는 일반 클래스를 사용하여 DTO 스키마를 정의 할 수 있지만, 클래스는 권장된 선택입니다. 클래스는 JavaScript ES6 표준의 일부이므로 컴파일 된 JavaScript의 실제 엔티티티로 보존됩니다. TypeScript 인터페이스, 대조적으로, transpilation 동안 제거되므로 Nest는 런타임에 참조할 수 없습니다. 이 문제는 <strong>파이프</strong>와 같은 기능 때문에 실행 시간에 가변의 메타 유형에 액세스 할 수 있습니다, 클래스에서만 가능합니다.</p>
<p><code>CreateCatDto</code> 클래스 만들기:</p>
<pre data-lang='typescript title="create-cat.dto.ts"'><code>export class CreateCatDto {
  name: string;
  age: number;
  breed: string;
}</code></pre>
<p>그것은 세 가지 기본 속성이 있습니다. 우리는 이제 <code>CatsController</code> 내부의 새로운 DTO를 사용할 수 있습니다.</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@Post()
async create(@Body() createCatDto: CreateCatDto) {
  return 'This action adds a new cat';
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>@Post()
@Bind(Body())
async create(createCatDto) {
  return 'This action adds a new cat';
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>ValidationPipe</code>은 라우트 핸들러가받지 못하는 속성을 필터링 할 수 있습니다. 당신은 허용 속성을 흰색 목록, 그리고 흰 목록에없는 모든 속성은 결과 객체에서 자동으로 벗겨집니다. <code>CreateCatDto</code> 예제에서, 백리스트는 <code>name</code>, <code>age</code> 및 <code>breed</code> 속성으로 구성됩니다. <a href="#/application/validation#stripping-properties">Stripping 속성</a>에서 더 알아보기.</p>
</blockquote>
<h2 id="query-parameters">쿼리 매개변수</h2>
<p>수신 요청에서 쿼리 매개 변수를 추출하려면 <code>@Query()</code> 데코레이터를 사용하십시오.</p>
<p><code>age</code> 및 <code>breed</code>와 같은 쿼리 매개 변수에 의해 고양이의 목록을 필터링하는 경로를 고려하십시오. 먼저 <code>CatsController</code>의 쿼리 매개 변수를 정의합니다.</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@Get()
async findAll(@Query('age') age: number, @Query('breed') breed: string) {
  return \`This action returns all cats filtered by age: \${age} and breed: \${breed}\`;
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>@Get()
@Bind(Query('age'), Query('breed'))
async findAll(age, breed) {
  return \`This action returns all cats filtered by age: \${age} and breed: \${breed}\`;
}</code></pre>
<p>이 예에서 <code>@Query()</code> 데코레이터는 쿼리 문자열에서 <code>age</code> 및 <code>breed</code>의 값을 추출합니다. 예를 들어, 요청을 다음과 같이합니다.</p>
<pre data-lang="plaintext"><code>GET /cats?age=2&amp;breed=Persian</code></pre>
<p><code>age</code>의 결과 <code>'2'</code> 및 <code>breed</code>는 <code>'Persian'</code>입니다. Query 매개 변수 값은 문자열로 도착, <code>number</code> 타입의 주석은 혼자 변환하지 않습니다. <code>number</code>를 수신하려면 <code>ParseIntPipe</code> (관을 참조)와 같은 <a href="#/pipes">파이프</a>를 적용합니다.</p>
<p>애플리케이션이 배열 된 객체 또는 배열과 같은 더 복잡한 쿼리 매개 변수를 처리해야 할 경우 :</p>
<pre data-lang="plaintext"><code>?filter[where][name]=John&amp;filter[where][age]=30
?item[]=1&amp;item[]=2</code></pre>
<p>HTTP 어댑터 (Express, Fastify, Node)를 구성하여 적절한 쿼리 파서를 사용합니다. Express에서, 부유한 쿼리 객체를 지원하는 <code>extended</code> 파서를 사용합니다:</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.create&lt;NestExpressApplication&gt;(AppModule);
app.set('query parser', 'extended');</code></pre>
<pre data-lang='javascript title="main.js"'><code>const app = await NestFactory.create(AppModule);
app.set('query parser', 'extended');</code></pre>
<p>Fastify에서 <code>querystringParser</code> 라우터 옵션을 사용하십시오.</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.create&lt;NestFastifyApplication&gt;(
  AppModule,
  new FastifyAdapter({
    routerOptions: {
      querystringParser: (str) =&gt; qs.parse(str),
    },
  }),
);</code></pre>
<pre data-lang='javascript title="main.js"'><code>const app = await NestFactory.create(
  AppModule,
  new FastifyAdapter({
    routerOptions: {
      querystringParser: (str) =&gt; qs.parse(str),
    },
  }),
);</code></pre>
<p>Node 어댑터는 <code>querystringParser</code> 옵션이 직접 걸립니다.</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.create&lt;NestNodeApplication&gt;(
  AppModule,
  new NodeAdapter({
    querystringParser: (str) =&gt; qs.parse(str),
  }),
);</code></pre>
<pre data-lang='javascript title="main.js"'><code>const app = await NestFactory.create(
  AppModule,
  new NodeAdapter({
    querystringParser: (str) =&gt; qs.parse(str),
  }),
);</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>qs</code>은 배열과 배열을 지원하는 쿼리 문자열 파서입니다. <code>npm install qs</code>로 설치하십시오.</p>
</blockquote>
<h2 id="handling-errors">오류 처리</h2>
<p>처리 오류 (예 : 예외로 일하는) <a href="#/exception-filters">예외 필터</a> 챕터에 덮여있다.</p>
<h2 id="observing-routes-in-production">생산 경로에 대한 관찰 설명.</h2>
<p>기계에 완벽하게 행동하는 컨트롤러는 실제 트래픽에서 매우 다르게 작동 할 수 있습니다. 프로덕션에서, 질문은 "이 경로가 작동하지 않습니다?"하지만 "왜 <code>GET /cats/:id</code>은 화요일의 배포 후 40m에서 900m로 이동하고 모든 요청 또는 하나의 unlucky tenant?"</p>
<p>Route 핸들러는 그 질문에 답하기 위해 자연 단위이며 <a href="https://www.observe.nestjs.com/">NestJS Observe</a>는 정확히 그 단위에 대한 보고서를 보여줍니다. <code>@nestjs/observe</code> SDK 후크는 Nest의 요청 수명주기로 HTTP 서버를 감싸기보다는 모든 측정은 선언된 경로 패턴으로 표시됩니다 (<code>GET /cats/:id</code>, 10,000의 URL이 아닌). 각 노선은 다음과 같은 단일 라인으로 분류, 차트, 경고를 할 수 있습니다.</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule, {
  instrument: ObserveInstrument,
});</code></pre>
<p><code>ObserveModule.forRoot()</code>을 루트 모듈로 가져와 함께 전체 통합입니다. 그곳에서 느린 루트는 3개의 클릭으로 나뉩니다. p95의 경로 목록을 정렬합니다. 재귀가 일정하거나 spiky인지 확인하고 릴리스를 시작했는지 여부를 볼 수 있는 작업을 엽니다. 그런 다음 하나의 느린 실행을 열고 폭포를 읽어 컨트롤러, 서비스 방법, 또는 쿼리가 시간을 열었습니다. 시간은 클래스와 방법 당 속성, 대기 시간 추적, 그래서 <code>CatsService.findOne()</code> 지출 800 자신의 코드에 ms는 즉시 데이터베이스에 <code>CatsService.findOne()</code> 대기 800 ms에서 구별.</p>
<p><a href="#/observability/overview">Observability</a> 챕터를 참고하여 설정하고, <a href="#/observability/dashboard">Dashboard</a>는 단 하나의 요청으로 경고로부터 전체 도보를 찾습니다.</p>
<h2 id="full-resource-sample">전체 리소스 예제</h2>
<p>다음 예제는 기본 컨트롤러를 만들 수있는 다양한 데코레이터를 사용합니다. 컨트롤러는 내부 데이터를 액세스하고 조작하는 몇 가지 방법을 노출합니다.</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>import { Controller, Get, Query, Post, Body, Put, Param, Delete } from '@nestjs/common';
import { CreateCatDto, UpdateCatDto, ListAllEntities } from './dto.js';

@Controller('cats')
export class CatsController {
  @Post()
  create(@Body() createCatDto: CreateCatDto) {
    return 'This action adds a new cat';
  }

  @Get()
  findAll(@Query() query: ListAllEntities) {
    return \`This action returns all cats (limit: \${query.limit} items)\`;
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return \`This action returns a #\${id} cat\`;
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateCatDto: UpdateCatDto) {
    return \`This action updates a #\${id} cat\`;
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return \`This action removes a #\${id} cat\`;
  }
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>import { Controller, Get, Query, Post, Body, Put, Param, Delete, Bind } from '@nestjs/common';

@Controller('cats')
export class CatsController {
  @Post()
  @Bind(Body())
  create(createCatDto) {
    return 'This action adds a new cat';
  }

  @Get()
  @Bind(Query())
  findAll(query) {
    return \`This action returns all cats (limit: \${query.limit} items)\`;
  }

  @Get(':id')
  @Bind(Param('id'))
  findOne(id) {
    return \`This action returns a #\${id} cat\`;
  }

  @Put(':id')
  @Bind(Param('id'), Body())
  update(id, updateCatDto) {
    return \`This action updates a #\${id} cat\`;
  }

  @Delete(':id')
  @Bind(Param('id'))
  remove(id) {
    return \`This action removes a #\${id} cat\`;
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The Nest CLI는 모든 보일러판 코드를 자동으로 생성하는 발전기(schematic)를 제공합니다. 수동으로 작성할 필요가 없습니다. CRUD 발전기 레시피에서 더 자세히 알아보세요. <a href="#/recipes/crud-generator">↗ CRUD 생성기</a></p>
</blockquote>
<h2 id="getting-up-and-running">실행 준비</h2>
<p><code>CatsController</code>이 완전히 정의된 상태에서 Nest는 아직 알고 있지 않으며 클래스의 인스턴스를 만들지 않습니다.</p>
<p>컨트롤러는 항상 모듈에 속해야 합니다. 왜 <code>@Module()</code> 데코레이터에 <code>controllers</code> 배열을 포함해야 합니다. root <code>AppModule</code> 이외의 모듈을 정의하지 않았기 때문에 <code>CatsController</code>를 등록하려면 사용할 것입니다.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { CatsController } from './cats/cats.controller.js';

@Module({
  controllers: [CatsController],
})
export class AppModule {}</code></pre>
<p><code>@Module()</code>의 데코레이터를 통해 모듈 클래스에 부착 된이 메타 데이터로 Nest는 마운트에 컨트롤러가 결정할 수 있습니다.</p>
<h2 id="library-specific-approach">라이브러리별 구현 방법</h2>
<p>지금까지, 우리는 응답을 조작하는 표준 Nest 방법을 덮었습니다. 대안은 <code>@Res()</code> 데코레이터로 주입 된 라이브러리 별 응답 객체를 사용하는 것입니다. 차이를 강조하려면 <code>CatsController</code>를 다음과 같이 바꿔 씁니다. <a href="https://expressjs.com/en/api.html#res">↗ response object</a></p>
<pre data-lang="typescript"><code>import { Controller, Get, Post, Res, HttpStatus } from '@nestjs/common';
import type { Response } from 'express';

@Controller('cats')
export class CatsController {
  @Post()
  create(@Res() res: Response) {
    res.status(HttpStatus.CREATED).send();
  }

  @Get()
  findAll(@Res() res: Response) {
    res.status(HttpStatus.OK).json([]);
  }
}</code></pre>
<pre data-lang="javascript"><code>import { Controller, Get, Post, Bind, Res, HttpStatus } from '@nestjs/common';

@Controller('cats')
export class CatsController {
  @Post()
  @Bind(Res())
  create(res) {
    res.status(HttpStatus.CREATED).send();
  }

  @Get()
  @Bind(Res())
  findAll(res) {
    res.status(HttpStatus.OK).json([]);
  }
}</code></pre>
<p>이 접근법은 응답 객체(예, 헤더 조작 및 라이브러리 별 기능에 대한 액세스)를 통해 전체 제어를 제공함으로써 유연성을 더 제공합니다. 그러나 주의 사항과 함께 사용되어야 합니다. 그것은 일반적으로 더 명확하고 약간 downsides가 있습니다. 주요 단점은 코드가 플랫폼 의존이되는 것입니다. 다른 라이브러리가 응답 객체에 다른 API를 노출 할 수 있기 때문에. 또한 테스트 harder, 다른 것들 중 응답 객체를 모아야 할만큼.</p>
<p>또한, 이 접근법은 표준 응답 취급에 의존하는 Nest 기능과 호환성을 잃고, 인터셉터와 <code>@HttpCode()</code> / <code>@Header()</code> 데코레이터. 이를 해결하려면 <code>passthrough</code> 옵션을 활성화하십시오.</p>
<pre data-lang="typescript"><code>@Get()
findAll(@Res({ passthrough: true }) res: Response) {
  res.status(HttpStatus.OK);
  return [];
}</code></pre>
<pre data-lang="javascript"><code>@Get()
@Bind(Res({ passthrough: true }))
findAll(res) {
  res.status(HttpStatus.OK);
  return [];
}</code></pre>
<p>이 방법은 기본 응답 객체와 상호 작용할 수 있습니다 (예를 들어, 특정 조건을 기반으로 쿠키 또는 헤더를 설정) 프레임워크에 나머지를두고.</p>
`,
  en: `<p>Controllers are responsible for handling incoming <strong>requests</strong> and sending <strong>responses</strong> back to the client.</p>
<figure><img alt="Controllers" class="illustrative-image" loading="lazy" src="assets/Controllers_1.png"/></figure>
<p>A controller's purpose is to handle specific requests for the application. The <strong>routing</strong> mechanism determines which controller handles each request. A controller often has multiple routes, and each route can perform a different action.</p>
<p>To create a basic controller, you use classes and <strong>decorators</strong>. Decorators associate classes with the required metadata, which Nest uses to build a routing map that connects requests to their corresponding controllers.</p>
<blockquote>
<p><strong>Hint</strong> To create a CRUD controller with built-in <a href="#/application/validation">validation</a>, use the CLI's <a href="#/recipes/crud-generator">CRUD generator</a>: <code>nest g resource [name]</code>.</p>
</blockquote>
<h2 id="routing">Routing</h2>
<p>The following example uses the <code>@Controller()</code> decorator, which is <strong>required</strong> to define a basic controller, with an optional route path prefix of <code>cats</code>. A path prefix in the <code>@Controller()</code> decorator groups related routes and reduces repetitive code. For example, to group the routes that manage cat entities under the <code>/cats</code> path, specify the <code>cats</code> prefix in the <code>@Controller()</code> decorator. You then don't need to repeat that portion of the path for each route in the file.</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>import { Controller, Get } from '@nestjs/common';

@Controller('cats')
export class CatsController {
  @Get()
  findAll(): string {
    return 'This action returns all cats';
  }
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>import { Controller, Get } from '@nestjs/common';

@Controller('cats')
export class CatsController {
  @Get()
  findAll() {
    return 'This action returns all cats';
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> To create a controller using the CLI, run the <code>$ nest g controller [name]</code> command.</p>
</blockquote>
<p>The <code>@Get()</code> HTTP request method decorator placed before the <code>findAll()</code> method tells Nest to create a handler for a specific endpoint. An endpoint is defined by the HTTP request method (GET in this case) and the route path. The route path of a handler combines the (optional) prefix declared for the controller <strong>and</strong> any path specified in the method's decorator. Since the example sets a prefix (<code>cats</code>) and no path in the method decorator, Nest maps <code>GET /cats</code> requests to this handler.</p>
<p>If the method decorator also specified a path, such as <code>@Get('breed')</code>, the resulting route would be <code>GET /cats/breed</code>.</p>
<p>When a <code>GET /cats</code> request arrives, Nest routes it to the user-defined <code>findAll()</code> method. The method name is arbitrary: you must declare a method to bind the route to, but Nest attaches no significance to its name.</p>
<p>This method returns a 200 status code along with the associated response, which in this case is a string. To explain why, we need to introduce the two <strong>different</strong> options Nest provides for manipulating responses:</p>
<table>
<tr>
<td>Standard (recommended)</td>
<td>
      With this built-in method, when a route handler returns a JavaScript object or array, it is <strong>automatically</strong>
      serialized to JSON. When it returns a JavaScript primitive type (e.g., <code>string</code>, <code>number</code>, <code>boolean</code>), Nest sends the value without attempting to serialize it. Response handling is therefore straightforward: return the value, and Nest takes care of the rest.
      <br/>
<br/> The response's <strong>status code</strong> is 200 by default, except for POST
      requests, which use 201. You can change this behavior by adding the <code>@HttpCode(...)</code>
      decorator at the handler level (see <a href="#/controllers#status-code">Status code</a>).
    </td>
</tr>
<tr>
<td>Library-specific</td>
<td>
      You can use the library-specific (e.g., Express) <a href="https://expressjs.com/en/api.html#res" rel="nofollow" target="_blank">response object</a>, injected with the <code>@Res()</code> decorator in the route handler signature (e.g., <code>findAll(@Res() response)</code>). This approach lets you use the native response handling methods exposed by that object. For example, with Express, you can construct responses with code like <code>response.status(200).send()</code>.
    </td>
</tr>
</table>
<blockquote>
<p><strong>Warning</strong> Nest detects when a handler uses either <code>@Res()</code> or <code>@Next()</code>, which indicates that you have chosen the library-specific option. If both approaches are used at the same time, the standard approach is <strong>automatically disabled</strong> for that route and no longer works as expected. To combine them (for example, to inject the response object only to set cookies or headers while leaving the rest to the framework), set the <code>passthrough</code> option to <code>true</code> in the <code>@Res({ passthrough: true })</code> decorator.</p>
</blockquote>
<h2 id="request-object">Request object</h2>
<p>Handlers often need access to the client's <strong>request</strong> details. Nest provides access to the <a href="https://expressjs.com/en/api.html#req">request object</a> of the underlying platform (Express by default). To access it, add the <code>@Req()</code> decorator to the handler's signature, which instructs Nest to inject it.</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>import { Controller, Get, Req } from '@nestjs/common';
import type { Request } from 'express';

@Controller('cats')
export class CatsController {
  @Get()
  findAll(@Req() request: Request): string {
    return 'This action returns all cats';
  }
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>import { Controller, Bind, Get, Req } from '@nestjs/common';

@Controller('cats')
export class CatsController {
  @Get()
  @Bind(Req())
  findAll(request) {
    return 'This action returns all cats';
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> To take advantage of <code>express</code> typings (as in the <code>request: Request</code> parameter above), install the <code>@types/express</code> package.</p>
</blockquote>
<p>The request object represents the HTTP request and has properties for the query string, route parameters, HTTP headers, and body (see the <a href="https://expressjs.com/en/api.html#req">Express documentation</a>). In most cases, you don't need to access these properties manually. Instead, use dedicated decorators such as <code>@Body()</code> or <code>@Query()</code>, which are available out of the box. The following table lists the provided decorators and the platform-specific objects they represent.</p>
<table>
<tbody>
<tr>
<td><code>@Request(), @Req()</code></td>
<td><code>req</code></td></tr>
<tr>
<td><code>@Response(), @Res()</code><span class="table-code-asterisk">*</span></td>
<td><code>res</code></td>
</tr>
<tr>
<td><code>@Next()</code></td>
<td><code>next</code></td>
</tr>
<tr>
<td><code>@Session()</code></td>
<td><code>req.session</code></td>
</tr>
<tr>
<td><code>@Param(key?: string)</code></td>
<td><code>req.params</code> / <code>req.params[key]</code></td>
</tr>
<tr>
<td><code>@Body(key?: string)</code></td>
<td><code>req.body</code> / <code>req.body[key]</code></td>
</tr>
<tr>
<td><code>@Query(key?: string)</code></td>
<td><code>req.query</code> / <code>req.query[key]</code></td>
</tr>
<tr>
<td><code>@Headers(name?: string)</code></td>
<td><code>req.headers</code> / <code>req.headers[name]</code></td>
</tr>
<tr>
<td><code>@Cookies(name?: string)</code></td>
<td>request cookies / the cookie named <code>name</code> (see <a routerlink="/techniques/cookies">Cookies</a>)</td>
</tr>
<tr>
<td><code>@SignedCookies(name?: string)</code></td>
<td>verified signed cookies / the signed cookie named <code>name</code></td>
</tr>
<tr>
<td><code>@Ip()</code></td>
<td><code>req.ip</code></td>
</tr>
<tr>
<td><code>@HostParam()</code></td>
<td><code>req.hosts</code></td>
</tr>
</tbody>
</table>
<p><sup>* </sup>For compatibility with typings across underlying HTTP platforms (e.g., Express and Fastify), Nest provides the <code>@Res()</code> and <code>@Response()</code> decorators. <code>@Res()</code> is an alias for <code>@Response()</code>. Both directly expose the native <code>response</code> object of the underlying platform. When using them, also install the typings for the underlying library (e.g., <code>@types/express</code>) to take full advantage of them. When you inject either <code>@Res()</code> or <code>@Response()</code> in a route handler, you put Nest into <strong>library-specific mode</strong> for that handler, and you become responsible for managing the response. You must then send a response by calling a method on the <code>response</code> object (e.g., <code>res.json(...)</code> or <code>res.send(...)</code>); otherwise, the request will hang.</p>
<p><code>@Body()</code>, <code>@Query()</code>, <code>@Param()</code>, and <code>@RawBody()</code> also accept an options object with <code>schema</code> and <code>pipes</code> properties. This lets you attach <a href="https://standardschema.dev/">Standard Schema</a> compatible schemas, such as those created with Zod, Valibot, or ArkType, directly to route parameters.</p>
<pre data-lang="typescript"><code>@Post()
create(@Body({ schema: createCatSchema }) createCatDto: CreateCatDto) {
  return this.catsService.create(createCatDto);
}

@Get(':id')
findOne(@Param('id', { schema: z.coerce.number().int().positive() }) id: number) {
  return this.catsService.findOne(id);
}</code></pre>
<p>On their own, these decorators only attach the schema as metadata. To validate against it, register the built-in <code>StandardSchemaValidationPipe</code> or a custom pipe that reads <code>metadata.schema</code>.</p>
<blockquote>
<p><strong>Hint</strong> To learn how to create your own decorators, see the <a href="#/custom-decorators">Custom route decorators</a> chapter.</p>
</blockquote>
<h2 id="resources">Resources</h2>
<p>Earlier, we defined an endpoint to fetch the cats resource (<strong>GET</strong> route). Typically, we also want an endpoint that creates new records. Let's add a <strong>POST</strong> handler:</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>import { Controller, Get, Post } from '@nestjs/common';

@Controller('cats')
export class CatsController {
  @Post()
  create(): string {
    return 'This action adds a new cat';
  }

  @Get()
  findAll(): string {
    return 'This action returns all cats';
  }
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>import { Controller, Get, Post } from '@nestjs/common';

@Controller('cats')
export class CatsController {
  @Post()
  create() {
    return 'This action adds a new cat';
  }

  @Get()
  findAll() {
    return 'This action returns all cats';
  }
}</code></pre>
<p>Nest provides decorators for all standard HTTP methods: <code>@Get()</code>, <code>@Post()</code>, <code>@Put()</code>, <code>@Delete()</code>, <code>@Patch()</code>, <code>@Options()</code>, <code>@Head()</code>, and <code>@QueryMethod()</code>. The last one maps to the <code>QUERY</code> method; it is named <code>QueryMethod</code> to avoid a clash with the <code>@Query()</code> parameter decorator. In addition, <code>@All()</code> defines an endpoint that handles all of them.</p>
<h2 id="route-wildcards">Route wildcards</h2>
<p>Nest also supports pattern-based routes. For example, an asterisk (<code>*</code>) at the end of a path acts as a wildcard that matches any combination of characters. In the following example, the <code>findAll()</code> method is executed for any route that starts with <code>abcd/</code>, regardless of the number of characters that follow.</p>
<pre data-lang="typescript"><code>@Get('abcd/*')
findAll() {
  return 'This route uses a wildcard';
}</code></pre>
<p>The <code>'abcd/*'</code> route path matches <code>abcd/</code>, <code>abcd/123</code>, <code>abcd/abc</code>, and so on. In string-based paths, the hyphen (<code>-</code>) and the dot (<code>.</code>) are interpreted literally.</p>
<p>This approach works with Express, Fastify, and the Node adapter. Express v5, however, made its routing stricter: in plain Express, a wildcard must be named for the route to work (e.g., <code>abcd/{*splat&amp;#125;</code>, where <code>splat</code> is an arbitrary name for the wildcard parameter with no special meaning). Because Nest provides a compatibility layer for Express, you can still use an unnamed asterisk (<code>*</code>) as a wildcard.</p>
<p>For asterisks in the <strong>middle of a route</strong>, Express requires named wildcards (e.g., <code>ab{*splat&amp;#125;cd</code>), while Fastify does not support them at all. The Node adapter follows the Express syntax.</p>
<h2 id="route-conflicts-and-resolution-order">Route conflicts and resolution order</h2>
<p>Nest registers routes in declaration order. On order-sensitive adapters, such as the default Express adapter, a parametric route can therefore silently shadow a more specific one:</p>
<pre data-lang="typescript"><code>@Controller('users')
export class UsersController {
  @Get(':id')
  findOne() {}

  @Get('me') // never reached: \`:id\` matches "me" first
  findMe() {}
}</code></pre>
<p>This is easy to miss: the application boots without a warning, and the problem only surfaces at runtime, when a request is dispatched to the wrong handler. Pipes such as <code>ParseIntPipe</code> do not help here, because routing selects the handler <em>before</em> any pipe runs.</p>
<p>NestJS v12 adds two opt-in <code>NestApplicationOptions</code> properties that guard against this. Both default to the previous behavior, so existing applications are unaffected unless you set them.</p>
<p><strong><code>routeConflictPolicy</code></strong> enables bootstrap-time diagnostics. For each kind of conflict, it takes a severity of <code>'off'</code> (the default), <code>'warn'</code>, or <code>'error'</code>:</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule, {
  routeConflictPolicy: { duplicate: 'error', shadow: 'warn' },
});</code></pre>
<table>
<tr>
<td><code>duplicate</code></td>
<td>Two routes share an identical method, path, host, and version.</td>
</tr>
<tr>
<td><code>shadow</code></td>
<td>Two route patterns can match the same request (e.g., <code>/users/me</code> and <code>/users/:id</code>).</td>
</tr>
</table>
<p>With <code>'error'</code>, all offending pairs are aggregated into a single <code>RouteConflictException</code>, thrown when the application initializes (in <code>app.init()</code>, or in <code>app.listen()</code> if you don't call <code>init()</code> explicitly). This way, you see every conflict at once rather than one per restart.</p>
<p><strong><code>routeResolutionStrategy</code></strong> controls registration order. Setting it to <code>'specificity'</code> registers the most specific routes first (literal segments take precedence over parametric segments, which take precedence over wildcards), so the example above works regardless of declaration order:</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule, {
  routeResolutionStrategy: 'specificity',
});</code></pre>
<p>The default is <code>'declaration'</code>, which preserves the previous behavior.</p>
<blockquote>
<p><strong>Hint</strong> Apart from the <code>duplicate</code> policy, these options only matter on adapters where registration order affects matching. <code>ExpressAdapter</code> is order-sensitive; <code>FastifyAdapter</code> and <code>NodeAdapter</code> are not, because their routers already rank routes by specificity. On those two adapters, <code>'specificity'</code> sorting has no effect and the <code>shadow</code> policy only reports routes that differ by their parameter names alone (such as <code>/users/:id</code> and <code>/users/:username</code>), while the <code>duplicate</code> policy is honored on all three adapters. The <code>RouteConflictPolicy</code>, <code>RouteConflictPolicyLevel</code>, and <code>RouteResolutionStrategy</code> types are exported from <code>@nestjs/common</code>.</p>
</blockquote>
<h2 id="status-code">Status code</h2>
<p>As mentioned, the default response <strong>status code</strong> is <strong>200</strong>, except for POST requests, which default to <strong>201</strong>. You can change this behavior with the <code>@HttpCode(...)</code> decorator at the handler level.</p>
<pre data-lang="typescript"><code>@Post()
@HttpCode(204)
create() {
  return 'This action adds a new cat';
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Import <code>HttpCode</code> from the <code>@nestjs/common</code> package.</p>
</blockquote>
<p>Often, the status code isn't static but depends on various factors. In that case, use a library-specific <strong>response</strong> object (injected with <code>@Res()</code>) or, in case of an error, throw an exception.</p>
<h2 id="response-headers">Response headers</h2>
<p>To set a custom response header, use either the <code>@Header()</code> decorator or a library-specific response object (and call <code>res.header()</code> directly).</p>
<pre data-lang="typescript"><code>@Post()
@Header('Cache-Control', 'no-store')
create() {
  return 'This action adds a new cat';
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Import <code>Header</code> from the <code>@nestjs/common</code> package.</p>
</blockquote>
<h2 id="redirection">Redirection</h2>
<p>To redirect a response to a specific URL, use either the <code>@Redirect()</code> decorator or a library-specific response object (and call <code>res.redirect()</code> directly).</p>
<p><code>@Redirect()</code> takes two optional arguments, <code>url</code> and <code>statusCode</code>. If omitted, <code>statusCode</code> defaults to <code>302</code> (<code>Found</code>).</p>
<pre data-lang="typescript"><code>@Get()
@Redirect('https://nestjs.com', 301)</code></pre>
<blockquote>
<p><strong>Hint</strong> To determine the HTTP status code or the redirect URL dynamically, return an object that follows the <code>HttpRedirectResponse</code> interface (exported from <code>@nestjs/common</code>).</p>
</blockquote>
<p>Returned values override any arguments passed to the <code>@Redirect()</code> decorator. For example:</p>
<pre data-lang="typescript"><code>@Get('docs')
@Redirect('https://docs.nestjs.com', 302)
getDocs(@Query('version') version) {
  if (version &amp;&amp; version === '5') {
    return { url: 'https://docs.nestjs.com/v5/' };
  }
}</code></pre>
<pre data-lang="javascript"><code>@Get('docs')
@Redirect('https://docs.nestjs.com', 302)
@Bind(Query('version'))
getDocs(version) {
  if (version &amp;&amp; version === '5') {
    return { url: 'https://docs.nestjs.com/v5/' };
  }
}</code></pre>
<h2 id="route-parameters">Route parameters</h2>
<p>Routes with static paths don't work when you need to accept <strong>dynamic data</strong> as part of the request (e.g., <code>GET /cats/1</code> to get the cat with id <code>1</code>). To define a route with parameters, add route parameter <strong>tokens</strong> to the route path to capture the dynamic values from the URL, as the <code>@Get()</code> decorator in the example below shows. You can then access these route parameters with the <code>@Param()</code> decorator, added to the method signature.</p>
<blockquote>
<p><strong>Hint</strong> Declare routes with parameters after any static paths, so that the parameterized path doesn't intercept traffic destined for the static one. See <a href="#/controllers#route-conflicts-and-resolution-order">Route conflicts and resolution order</a> for the options that detect this at bootstrap or resolve it for you.</p>
</blockquote>
<pre data-lang="typescript"><code>@Get(':id')
findOne(@Param() params: any): string {
  console.log(params.id);
  return \`This action returns a #\${params.id} cat\`;
}</code></pre>
<pre data-lang="javascript"><code>@Get(':id')
@Bind(Param())
findOne(params) {
  console.log(params.id);
  return \`This action returns a #\${params.id} cat\`;
}</code></pre>
<p>The <code>@Param()</code> decorator decorates a method parameter (<code>params</code> in the example above), making the <strong>route</strong> parameters available as properties of that parameter inside the method. As the code shows, you access the <code>id</code> parameter as <code>params.id</code>. Alternatively, pass a specific parameter token to the decorator and reference the route parameter directly by name in the method body.</p>
<blockquote>
<p><strong>Hint</strong> Import <code>Param</code> from the <code>@nestjs/common</code> package.</p>
</blockquote>
<pre data-lang="typescript"><code>@Get(':id')
findOne(@Param('id') id: string): string {
  return \`This action returns a #\${id} cat\`;
}</code></pre>
<pre data-lang="javascript"><code>@Get(':id')
@Bind(Param('id'))
findOne(id) {
  return \`This action returns a #\${id} cat\`;
}</code></pre>
<h2 id="sub-domain-routing">Sub-domain routing</h2>
<p>The <code>@Controller()</code> decorator can take a <code>host</code> option to require that the HTTP host of incoming requests matches a specific value.</p>
<pre data-lang='typescript title="admin.controller.ts"'><code>@Controller({ host: 'admin.example.com' })
export class AdminController {
  @Get()
  index(): string {
    return 'Admin page';
  }
}</code></pre>
<pre data-lang='javascript title="admin.controller.js"'><code>@Controller({ host: 'admin.example.com' })
export class AdminController {
  @Get()
  index() {
    return 'Admin page';
  }
}</code></pre>
<blockquote>
<p><strong>Warning</strong> Since <strong>Fastify</strong> does not support nested routers, use the default Express adapter or the Node adapter if you rely on sub-domain routing.</p>
</blockquote>
<p>Like a route <code>path</code>, the <code>host</code> option can use tokens to capture the dynamic value at that position in the host name, as the host parameter token in the <code>@Controller()</code> decorator below shows. You can access host parameters declared this way with the <code>@HostParam()</code> decorator, added to the method signature.</p>
<pre data-lang='typescript title="account.controller.ts"'><code>@Controller({ host: ':account.example.com' })
export class AccountController {
  @Get()
  getInfo(@HostParam('account') account: string) {
    return account;
  }
}</code></pre>
<pre data-lang='javascript title="account.controller.js"'><code>@Controller({ host: ':account.example.com' })
export class AccountController {
  @Get()
  @Bind(HostParam('account'))
  getInfo(account) {
    return account;
  }
}</code></pre>
<h2 id="state-sharing">State sharing</h2>
<p>Developers coming from other programming languages may be surprised to learn that in Nest, nearly everything is shared across incoming requests. This includes resources such as the database connection pool, singleton services with global state, and more. Node.js doesn't follow the request/response multi-threaded stateless model, in which each request is handled by a separate thread. As a result, using singleton instances in Nest is fully <strong>safe</strong>.</p>
<p>That said, some edge cases may require request-based lifetimes for controllers, such as per-request caching in GraphQL applications, request tracking, or multi-tenancy. To learn how to control this, see <a href="#/fundamentals/injection-scopes">Injection scopes</a>.</p>
<h2 id="asynchronicity">Asynchronicity</h2>
<p>Modern JavaScript relies heavily on <strong>asynchronous</strong> data handling, and Nest fully supports <code>async</code> functions. An <code>async</code> function always returns a <code>Promise</code>, so a route handler can return a deferred value that Nest resolves automatically:</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@Get()
async findAll(): Promise&lt;any[]&gt; {
  return [];
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>@Get()
async findAll() {
  return [];
}</code></pre>
<p>Route handlers can also return RxJS <a href="https://rxjs.dev/guide/observable">observable streams</a>. Nest subscribes to the stream internally and resolves the last emitted value once the stream completes.</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@Get()
findAll(): Observable&lt;any[]&gt; {
  return of([]);
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>@Get()
findAll() {
  return of([]);
}</code></pre>
<p>Both approaches are valid; choose the one that best suits your needs.</p>
<h2 id="request-payloads">Request payloads</h2>
<p>The POST route handler in the previous example didn't accept any client parameters. Let's fix that by adding the <code>@Body()</code> decorator.</p>
<p>Before we proceed (if you're using TypeScript), we need to define the <strong>DTO</strong> (Data Transfer Object) schema. A DTO is an object that defines the shape of data sent over the network. You could define the DTO schema using <strong>TypeScript</strong> interfaces or plain classes, but <strong>classes</strong> are the recommended choice. Classes are part of the JavaScript ES6 standard, so they are preserved as real entities in the compiled JavaScript. TypeScript interfaces, by contrast, are removed during transpilation, so Nest can't reference them at runtime. This matters because features such as <strong>pipes</strong> rely on access to the metatype of variables at runtime, which is only possible with classes.</p>
<p>Create the <code>CreateCatDto</code> class:</p>
<pre data-lang='typescript title="create-cat.dto.ts"'><code>export class CreateCatDto {
  name: string;
  age: number;
  breed: string;
}</code></pre>
<p>It has three basic properties. We can now use the new DTO inside the <code>CatsController</code>:</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@Post()
async create(@Body() createCatDto: CreateCatDto) {
  return 'This action adds a new cat';
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>@Post()
@Bind(Body())
async create(createCatDto) {
  return 'This action adds a new cat';
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>ValidationPipe</code> can filter out properties that the route handler should not receive. You whitelist the acceptable properties, and any property not in the whitelist is automatically stripped from the resulting object. In the <code>CreateCatDto</code> example, the whitelist consists of the <code>name</code>, <code>age</code>, and <code>breed</code> properties. Learn more in <a href="#/application/validation#stripping-properties">Stripping properties</a>.</p>
</blockquote>
<h2 id="query-parameters">Query parameters</h2>
<p>To extract query parameters from incoming requests, use the <code>@Query()</code> decorator.</p>
<p>Consider a route that filters a list of cats by query parameters such as <code>age</code> and <code>breed</code>. First, define the query parameters in the <code>CatsController</code>:</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@Get()
async findAll(@Query('age') age: number, @Query('breed') breed: string) {
  return \`This action returns all cats filtered by age: \${age} and breed: \${breed}\`;
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>@Get()
@Bind(Query('age'), Query('breed'))
async findAll(age, breed) {
  return \`This action returns all cats filtered by age: \${age} and breed: \${breed}\`;
}</code></pre>
<p>In this example, the <code>@Query()</code> decorator extracts the values of <code>age</code> and <code>breed</code> from the query string. For example, a request to:</p>
<pre data-lang="plaintext"><code>GET /cats?age=2&amp;breed=Persian</code></pre>
<p>results in <code>age</code> being <code>'2'</code> and <code>breed</code> being <code>'Persian'</code>. Query parameter values arrive as strings, and the <code>number</code> type annotation alone doesn't convert them. To receive a number, apply a pipe such as <code>ParseIntPipe</code> (see <a href="#/pipes">Pipes</a>).</p>
<p>If your application needs to handle more complex query parameters, such as nested objects or arrays:</p>
<pre data-lang="plaintext"><code>?filter[where][name]=John&amp;filter[where][age]=30
?item[]=1&amp;item[]=2</code></pre>
<p>configure your HTTP adapter (Express, Fastify, or Node) to use an appropriate query parser. In Express, use the <code>extended</code> parser, which supports rich query objects:</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.create&lt;NestExpressApplication&gt;(AppModule);
app.set('query parser', 'extended');</code></pre>
<pre data-lang='javascript title="main.js"'><code>const app = await NestFactory.create(AppModule);
app.set('query parser', 'extended');</code></pre>
<p>In Fastify, use the <code>querystringParser</code> router option:</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.create&lt;NestFastifyApplication&gt;(
  AppModule,
  new FastifyAdapter({
    routerOptions: {
      querystringParser: (str) =&gt; qs.parse(str),
    },
  }),
);</code></pre>
<pre data-lang='javascript title="main.js"'><code>const app = await NestFactory.create(
  AppModule,
  new FastifyAdapter({
    routerOptions: {
      querystringParser: (str) =&gt; qs.parse(str),
    },
  }),
);</code></pre>
<p>The Node adapter takes the <code>querystringParser</code> option directly:</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.create&lt;NestNodeApplication&gt;(
  AppModule,
  new NodeAdapter({
    querystringParser: (str) =&gt; qs.parse(str),
  }),
);</code></pre>
<pre data-lang='javascript title="main.js"'><code>const app = await NestFactory.create(
  AppModule,
  new NodeAdapter({
    querystringParser: (str) =&gt; qs.parse(str),
  }),
);</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>qs</code> is a query string parser that supports nesting and arrays. Install it with <code>npm install qs</code>.</p>
</blockquote>
<h2 id="handling-errors">Handling errors</h2>
<p>Handling errors (i.e., working with exceptions) is covered in the <a href="#/exception-filters">Exception filters</a> chapter.</p>
<h2 id="observing-routes-in-production">Observing routes in production</h2>
<p>A controller that behaves perfectly on your machine can behave very differently under real traffic. In production, the question is never "does this route work?" but "why did <code>GET /cats/:id</code> go from 40 ms to 900 ms after Tuesday's deploy, and is it every request or one unlucky tenant?"</p>
<p>Route handlers are the natural unit for answering that question, and <a href="https://www.observe.nestjs.com/" title="NestJS Observe">NestJS Observe</a> reports on exactly that unit. Because the <code>@nestjs/observe</code> SDK hooks into Nest's own request lifecycle rather than wrapping the HTTP server, every measurement is labeled with the route pattern you declared (<code>GET /cats/:id</code>, not 10,000 distinct URLs). Each route is therefore a single line you can sort, chart, and alert on:</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule, {
  instrument: ObserveInstrument,
});</code></pre>
<p>Together with importing <code>ObserveModule.forRoot()</code> into your root module, that is the whole integration. From there, a slow route is three clicks away: sort the route list by p95; open the operation to see whether the regression is constant or spiky and whether it started with a release; then open one slow execution and read its waterfall to see which controller, service method, or query held the time. Time is attributed per <strong>class and method</strong>, with awaited time subtracted, so <code>CatsService.findOne()</code> spending 800 ms in its own code is immediately distinguishable from <code>CatsService.findOne()</code> waiting 800 ms on the database.</p>
<p>See the <a href="#/observability/overview">Observability</a> chapter to get set up, and <a href="#/observability/dashboard">Dashboard</a> for the full walk from an alert down to a single request.</p>
<h2 id="full-resource-sample">Full resource sample</h2>
<p>The following example uses several of the available decorators to create a basic controller. The controller exposes a few methods to access and manipulate internal data.</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>import { Controller, Get, Query, Post, Body, Put, Param, Delete } from '@nestjs/common';
import { CreateCatDto, UpdateCatDto, ListAllEntities } from './dto.js';

@Controller('cats')
export class CatsController {
  @Post()
  create(@Body() createCatDto: CreateCatDto) {
    return 'This action adds a new cat';
  }

  @Get()
  findAll(@Query() query: ListAllEntities) {
    return \`This action returns all cats (limit: \${query.limit} items)\`;
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return \`This action returns a #\${id} cat\`;
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateCatDto: UpdateCatDto) {
    return \`This action updates a #\${id} cat\`;
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return \`This action removes a #\${id} cat\`;
  }
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>import { Controller, Get, Query, Post, Body, Put, Param, Delete, Bind } from '@nestjs/common';

@Controller('cats')
export class CatsController {
  @Post()
  @Bind(Body())
  create(createCatDto) {
    return 'This action adds a new cat';
  }

  @Get()
  @Bind(Query())
  findAll(query) {
    return \`This action returns all cats (limit: \${query.limit} items)\`;
  }

  @Get(':id')
  @Bind(Param('id'))
  findOne(id) {
    return \`This action returns a #\${id} cat\`;
  }

  @Put(':id')
  @Bind(Param('id'), Body())
  update(id, updateCatDto) {
    return \`This action updates a #\${id} cat\`;
  }

  @Delete(':id')
  @Bind(Param('id'))
  remove(id) {
    return \`This action removes a #\${id} cat\`;
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The Nest CLI provides a generator (schematic) that automatically creates <strong>all the boilerplate code</strong>, so you don't have to write it manually. Learn more in the <a href="#/recipes/crud-generator">CRUD generator</a> recipe.</p>
</blockquote>
<h2 id="getting-up-and-running">Getting up and running</h2>
<p>Even with <code>CatsController</code> fully defined, Nest doesn't know about it yet and won't create an instance of the class.</p>
<p>Controllers must always belong to a module, which is why we include the <code>controllers</code> array in the <code>@Module()</code> decorator. Since we haven't defined any modules other than the root <code>AppModule</code>, we'll use it to register <code>CatsController</code>:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { CatsController } from './cats/cats.controller.js';

@Module({
  controllers: [CatsController],
})
export class AppModule {}</code></pre>
<p>With this metadata attached to the module class through the <code>@Module()</code> decorator, Nest can determine which controllers to mount.</p>
<h2 id="library-specific-approach">Library-specific approach</h2>
<p>So far, we've covered the standard Nest way of manipulating responses. The alternative is to use a library-specific <a href="https://expressjs.com/en/api.html#res">response object</a>, injected with the <code>@Res()</code> decorator. To highlight the differences, let's rewrite <code>CatsController</code> as follows:</p>
<pre data-lang="typescript"><code>import { Controller, Get, Post, Res, HttpStatus } from '@nestjs/common';
import type { Response } from 'express';

@Controller('cats')
export class CatsController {
  @Post()
  create(@Res() res: Response) {
    res.status(HttpStatus.CREATED).send();
  }

  @Get()
  findAll(@Res() res: Response) {
    res.status(HttpStatus.OK).json([]);
  }
}</code></pre>
<pre data-lang="javascript"><code>import { Controller, Get, Post, Bind, Res, HttpStatus } from '@nestjs/common';

@Controller('cats')
export class CatsController {
  @Post()
  @Bind(Res())
  create(res) {
    res.status(HttpStatus.CREATED).send();
  }

  @Get()
  @Bind(Res())
  findAll(res) {
    res.status(HttpStatus.OK).json([]);
  }
}</code></pre>
<p>This approach offers more flexibility by giving full control over the response object (e.g., header manipulation and access to library-specific features), but it should be used with caution. It is generally less clear and has some downsides. The main disadvantage is that your code becomes platform-dependent, since different underlying libraries may expose different APIs on the response object. It also makes testing harder, as you need to mock the response object, among other things.</p>
<p>In addition, this approach loses compatibility with Nest features that rely on standard response handling, such as interceptors and the <code>@HttpCode()</code> / <code>@Header()</code> decorators. To address this, enable the <code>passthrough</code> option:</p>
<pre data-lang="typescript"><code>@Get()
findAll(@Res({ passthrough: true }) res: Response) {
  res.status(HttpStatus.OK);
  return [];
}</code></pre>
<pre data-lang="javascript"><code>@Get()
@Bind(Res({ passthrough: true }))
findAll(res) {
  res.status(HttpStatus.OK);
  return [];
}</code></pre>
<p>This way, you can interact with the native response object (for example, to set cookies or headers based on specific conditions) while leaving the rest to the framework.</p>
`
})
