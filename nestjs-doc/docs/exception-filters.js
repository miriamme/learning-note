registerDocument("/exception-filters", {
  ko: `<p>Nest는 애플리케이션에서 처리하지 못한 모든 예외를 담당하는 예외 처리 계층을 내장하고 있습니다. 애플리케이션 코드에서 예외를 처리하지 않으면 이 계층이 예외를 받아 사용자에게 적절한 응답을 보냅니다.</p>
<figure>
<img alt="Exception filters" class="illustrative-image" loading="lazy" src="assets/Filter_1.png"/>
</figure>
<p>기본 전역 예외 필터가 이 역할을 맡습니다. <code>HttpException</code>과 그 하위 클래스의 예외를 처리하며, 알 수 없는 예외가 발생하면 다음 형태의 JSON 응답을 생성합니다.</p>
<pre data-lang="json"><code>{
  "statusCode": 500,
  "message": "Internal server error"
}</code></pre>
<blockquote>
<p><strong>Hint</strong> 글로벌 예외 필터 부분적으로 <code>http-errors</code> 라이브러리를 지원합니다. 라이브러리 생성이 인식되지 않은 예외에 대한 기본 <code>InternalServerErrorException</code> 응답 대신 해당 값으로 다시 전송되는 모양에서 <code>statusCode</code> 및 <code>message</code> 특성을 운반하는 데 어려움이 있습니다. NestJS v12.2로 시작하면 오류의 <code>expose</code> 속성이 <code>false</code> 인 경우 응답은 오류의 <code>message</code> 대신 상태 코드 (예 : <code>Bad Gateway</code>)의 표준 이유 구문을 수행합니다. <code>http-errors</code>은 <code>expose</code>를 <code>false</code>로 설정하여 500 이상의 상태 코드에 대해 <code>expose: true</code>을 <code>createError()</code>로 전달하여 <code>message</code>의 5xx 오류가 클라이언트에 대해 의미합니다.</p>
</blockquote>
<h2 id="throwing-standard-exceptions">표준 예외 던지기</h2>
<p>Nest는 <code>@nestjs/common</code> 패키지에 노출된 <code>HttpException</code> 클래스를 내장하고 있습니다. 일반적인 HTTP 기반 REST 및 GraphQL API를 위해 특정 오류 조건이 발생할 때 표준 HTTP 응답 객체를 보낼 수있는 가장 좋은 연습입니다.</p>
<p>예를 들어, <code>CatsController</code>에는 <code>findAll()</code> 메소드 (<code>GET</code> 라우트 핸들러)가 있습니다. 이 라우트 핸들러가 예외를 던지는 것을 가정하십시오. 이를 설명하기 위해 다음과 같이 하드 코드를 작성합니다.</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@Get()
async findAll() {
  throw new HttpException('Forbidden', HttpStatus.FORBIDDEN);
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>HttpStatus</code>는 <code>@nestjs/common</code> 패키지에서 가져오기 된 돕기 enum입니다.</p>
</blockquote>
<p>클라이언트가이 엔드포인트를 호출하면 응답은 다음과 같습니다.</p>
<pre data-lang="json"><code>{
  "statusCode": 403,
  "message": "Forbidden"
}</code></pre>
<p><code>HttpException</code> 생성자는 응답을 결정하는 두 가지 필수 인수를 취합니다.</p>
<ul>
<li><code>response</code> 인수는 JSON <code>response</code> body를 정의합니다. <code>string</code> 또는 <code>object</code>이 될 수 있으므로 아래 설명해 주세요.</li>
<li><code>status</code> 인수는 HTTP <code>status</code> 코드를 정의합니다. <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Status">↗ HTTP status code</a></li>
</ul>
<p>기본적으로 JSON 응답 몸에는 두 가지 속성이 있습니다.</p>
<ul>
<li><code>statusCode</code>: <code>status</code> 인수에서 제공되는 HTTP <code>status</code> 코드에 기본값</li>
<li><code>message</code>: <code>status</code>에 근거를 둔 HTTP 오류의 짧은 설명</li>
</ul>
<p>JSON <code>response</code> 몸의 메시지 부분만 무시하면 <code>response</code> 인수에 문자열을 공급합니다. JSON <code>response</code> 몸 전체를 override하려면 <code>response</code> 인수에 객체를 전달합니다. 객체를 직렬화하고 JSON <code>response</code> 몸으로 반환합니다.</p>
<blockquote>
<p><code>response</code> 인수로 전달된 <strong>Hint</strong> An <code>Error</code> 인스턴스는 <code>response</code> 본체로 직렬화되지 않습니다. Nest는 대신 상태에 기본 <code>{ statusCode, message }</code> 바디를 보내하므로 오류의 속성은 클라이언트에 노출되지 않습니다. 로그인을 위한 원래 오류를 유지하려면 <code>cause</code> 대신 전달하십시오. <code>response</code> 인수 자체에만 적용됩니다. <code>{ message: 'Payment failed', error }</code>와 같은 <code>response</code> 객체에 배열 된 오류는 다른 값과 같은 직렬화되고 일부 오류는 많은 일련화됩니다 (<code>AxiosError</code>에는 요청 헤더와 스택 추적이 포함됩니다). <code>cause</code>로 같은 오류를 전달합니다.</p>
</blockquote>
<p>두 번째 생성자 인수, <code>status</code>, 유효 HTTP <code>status</code> 코드이어야한다. 가장 좋은 연습은 <code>@nestjs/common</code>에서 가져온 <code>HttpStatus</code> enum을 사용하는 것입니다.</p>
<p>옵션 세 번째 생성자 인수, <code>options</code>, 오류 <a href="https://nodejs.org/en/blog/release/v16.9.0/#error-cause">cause</a>를 제공 할 수 있습니다. <code>cause</code> 객체는 응답 객체로 일련되지 않지만 <code>HttpException</code>가 던질 때 내부 오류에 대한 정보를 제공하는 것과 같이 로그인에 유용합니다.</p>
<p>다음은 전체 응답 몸에 과도한 원인을 제공합니다.</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@Get()
async findAll() {
  try {
    await this.service.findAll();
  } catch (error) {
    throw new HttpException({
      status: HttpStatus.FORBIDDEN,
      error: 'This is a custom message',
    }, HttpStatus.FORBIDDEN, {
      cause: error
    });
  }
}</code></pre>
<p>응답은 다음과 같이 보입니다.</p>
<pre data-lang="json"><code>{
  "status": 403,
  "error": "This is a custom message"
}</code></pre>
<h2 id="exceptions-logging">자주 묻는 질문</h2>
<p>기본적으로 예외 필터는 <code>HttpException</code>과 같은 내장 예외를 로그하지 않습니다 (그리고 그로부터 상속되는 예외). 이 예외는 일반 응용 흐름의 일부로 처리되므로 콘솔에 나타나지 않습니다. <code>WsException</code> 및 <code>RpcException</code>에 해당되는 것과 동일하게 적용됩니다.</p>
<p><code>HttpException</code>은 <code>@nestjs/common</code> 패키지에서 내보내기되는 <code>IntrinsicException</code> 클래스에서 상속합니다. 내장 예외 필터는 <code>IntrinsicException</code>의 인스턴스를 로그하지 않습니다. 이는 그들이 그로부터 정상적인 작동의 일부가 아닌 예외를 구별하는 방법을 구별하는 방법입니다.</p>
<p>이러한 예외를 로그하려면, 아래 <a href="#/exception-filters#exception-filters">예외 필터</a> 섹션에 설명 된 것과 같이 사용자 정의 예외 필터를 만듭니다.</p>
<h2 id="tracking-errors-in-production">생산의 추적 오류</h2>
<p>예외 필터는 클라이언트가 보는 것을 결정합니다. 자체적으로 <code>TypeError</code>이 <code>OrdersService</code>에서 12 분 전에 발사 된 것을 알려지지 않습니다. 체크 아웃의 4 %에 카트가 할인 된 아이템을 포함 한 고객 만. threw를 줄이면 알려지지 않습니다.</p>
<p>일반적으로 접근법은 스택 추적을 로그하고 나중에 검색하는 것입니다. 짧은 상태 : 컴파일 된 출력 (<code>/var/app/current/dist/orders/orders.service.js:35</code>)의 로그 파일 포인트에 스택 추적, 소스 컨텍스트를 운반하고, 이것이 첫 번째 발생 또는 10thousandth인지 알려지지 않습니다.</p>
<p><a href="https://www.observe.nestjs.com/">NestJS Observe</a>는 로그 라인보다는 일류 객체로 unhandled 오류를 치료합니다. 예외 레이어에 도달하는 모든 오류는 다음과 같이 캡처됩니다.</p>
<ul>
<li><strong>stack trace는 소스 코드와 함께 제공됩니다.</strong> 프레임은 <code>src/orders/orders.service.ts:35</code>로 소스 맵을 통해 해결되며 주변 라인은 인라인으로 표시됩니다. 따라서 모든 것을 복제하지 않고 오류 카드에서 실패 코드를 읽을 수 있습니다.</li>
<li><strong>Occurrences는 결함으로 그룹화됩니다.</strong> 같은 클래스와 스택 모양을 가진 오류는 카운트, 첫 번째 세인 및 마지막 세인 타임스탬프와 함께 한 지문 그룹으로 붕괴, 그것을 도입 한 해제. "새로운 v2.4.1"이 아닌 페이지를 읽는 사실입니다.</li>
<li><strong>실패는 상황에 따라 유지됩니다.</strong> 이 추적은, 사용자가 그것을 명중,그 요청시 기록된 로그,그런 전에 던지는 스팬은 모두 붙어,그래서 당신은 그것을 실패했을 때 요청이 수행 된 것을 볼 수 있습니다.</li>
</ul>
<figure><img alt="Error card with source context" loading="lazy" src="https://www.observe.nestjs.com/docs/telemetry/error-with-source.webp"/></figure>
<p>오류가 이미 자체 코드를 운반하기 때문에, 한 번의 클릭으로 코딩 에이전트에 손을 수 있습니다. 복사 에이전트 프롬프트 패키지 오류, 소스 라인, 느린 스팬, 그리고 주변 로그를 Claude Code, Cursor 또는 저장소가 있는 다른 도구에 대한 자체 포함 된 프롬프트에 복사합니다.</p>
<p>이 문서에 설명된 필터를 보완합니다. 오히려 그 대신: 필터는 응답을 형성, 계측 기록이 거기에 무슨 일이 있었는지. 모든 SDK 캡처에 대한 <a href="#/observability/error-monitoring">오류 모니터링</a>을 참조하십시오. 실패, 설정을위한 <a href="#/observability/overview">Observability</a> 장, 그리고 <a href="#/observability/dashboard#issues">대시보드</a>는 반복 오류를 자체 수정을 검증하는 트랙 된 문제로 전환합니다.</p>
<h2 id="custom-exceptions">사용자 정의 예외</h2>
<p>대부분의 경우, 사용자 정의 예외를 작성하고 다음 섹션에서 설명 된 내장 Nest HTTP 예외를 사용할 필요가 없습니다. 사용자 정의 예외가 필요한 경우, 기본 <code>HttpException</code> 클래스에서 상속되는 사용자 정의 예외가되는 것을 제외하고는 자신의 예외 계층을 만들 수있는 좋은 연습입니다. Nest는 예외를 인식하고 자동으로 오류 응답을 돌리십시오. 그런 사용자 정의 예외를 구현하자 :</p>
<pre data-lang='typescript title="forbidden.exception.ts"'><code>export class ForbiddenException extends HttpException {
  constructor() {
    super('Forbidden', HttpStatus.FORBIDDEN);
  }
}</code></pre>
<p><code>ForbiddenException</code>은 기본 <code>HttpException</code>를 확장하므로 내장 예외 핸들러와 함께 작동하므로 <code>findAll()</code> 방식 내부에 사용할 수 있습니다.</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@Get()
async findAll() {
  throw new ForbiddenException();
}</code></pre>
<h2 id="built-in-http-exceptions">내장된 HTTP 예외</h2>
<p>Nest는 기본 <code>HttpException</code>에서 상속되는 표준 예외 세트를 제공합니다. 그들은 <code>@nestjs/common</code> 패키지에서 노출되며 가장 일반적인 HTTP 예외를 나타냅니다.</p>
<ul>
<li><code>BadRequestException</code></li>
<li><code>UnauthorizedException</code></li>
<li><code>NotFoundException</code></li>
<li><code>ForbiddenException</code></li>
<li><code>NotAcceptableException</code></li>
<li><code>RequestTimeoutException</code></li>
<li><code>ConflictException</code></li>
<li><code>GoneException</code></li>
<li><code>HttpVersionNotSupportedException</code></li>
<li><code>PayloadTooLargeException</code></li>
<li><code>UnsupportedMediaTypeException</code></li>
<li><code>UnprocessableEntityException</code></li>
<li><code>InternalServerErrorException</code></li>
<li><code>NotImplementedException</code></li>
<li><code>ImATeapotException</code></li>
<li><code>MethodNotAllowedException</code></li>
<li><code>MisdirectedException</code></li>
<li><code>BadGatewayException</code></li>
<li><code>ServiceUnavailableException</code></li>
<li><code>GatewayTimeoutException</code></li>
<li><code>PreconditionFailedException</code></li>
</ul>
<p>모든 내장 예외는 <code>cause</code> 과 <code>options</code> 매개 변수를 통해 오류 설명도 제공 할 수 있습니다.</p>
<pre data-lang="typescript"><code>throw new BadRequestException('Something bad happened', {
  cause: new Error(),
  description: 'Some error description',
});</code></pre>
<p>응답은 다음과 같이 보입니다.</p>
<pre data-lang="json"><code>{
  "message": "Something bad happened",
  "error": "Some error description",
  "statusCode": 400
}</code></pre>
<h2 id="machine-readable-error-codes">Machine-readable 오류 코드</h2>
<p>예외의 <code>status</code> 및 <code>message</code>는 인간에게 충분히 오류를 설명하지만 클라이언트가 지점을 잡을 수 있도록합니다. 잘못된 이메일과 약한 암호와 같은 몇몇 명백한 실패는, <code>400 Bad Request</code>로 모든 표면을 할 수 있습니다, 클라이언트가 인간 읽기 쉬운 <code>message</code> 끈을 파서 그(것)들을 apart에게 알리기 위하여.</p>
<p>이를 피하기 위해 <code>options</code> 매개 변수를 통해 <code>errorCode</code>을 통과하십시오. 그것은 응답 몸으로 직렬화 된 안정적인 기계 읽기 쉬운 식별자입니다.</p>
<pre data-lang="typescript"><code>throw new BadRequestException('Password is too weak', {
  errorCode: 'WEAK_PASSWORD',
});</code></pre>
<p>응답은 보통 필드와 함께 코드를 나타낸다:</p>
<pre data-lang="json"><code>{
  "message": "Password is too weak",
  "error": "Bad Request",
  "statusCode": 400,
  "errorCode": "WEAK_PASSWORD"
}</code></pre>
<p><code>errorCode</code>는 선택적이며 <code>cause</code> 및 <code>description</code>과 결합 할 수 있습니다. <code>HttpException</code> 자체에서도 사용할 수 있으므로 사용자 정의 예외는 설정할 수 있습니다.</p>
<pre data-lang="typescript"><code>throw new HttpException(
  'Forbidden',
  HttpStatus.FORBIDDEN,
  { errorCode: 'ACCOUNT_SUSPENDED' },
);</code></pre>
<blockquote>
<p><strong>Hint</strong> Unlike <code>cause</code>, 이는 로깅을 위해 예정되고 직렬화되지 않습니다, <code>errorCode</code>는 응답 몸의 일부이며 클라이언트가 소모 될 것을 의미한다.</p>
</blockquote>
<h2 id="exception-filters">예외 필터</h2>
<p>내장 <strong>예외 필터</strong>는 많은 케이스를 자동으로 처리하지만 예외 레이어, 예를 들어, 로깅을 추가하거나 동적 요인을 기반으로 다른 JSON 스키마를 사용할 수 있도록 전체 제어를 원할 수 있습니다. 예외 필터는 이 목적을 정확히 설계. 그들은 당신이 실행의 정확한 흐름을 제어하고 응답의 내용이 클라이언트로 다시 전송.</p>
<p><code>HttpException</code> 클래스의 인스턴스인 예외를 잡는 예외 필터를 만들고 사용자의 응답 논리를 구현합니다. 이를 위해서는 아래 플랫폼 <code>Request</code> 및 <code>Response</code> 객체에 액세스해야 합니다. <code>Request</code> 객체를 사용하여 <code>url</code>을 추출하고 응답에 포함하며 <code>Response</code> 객체는 <code>response.json()</code> 방법을 사용하여 전송되는 응답의 직접 제어를 수행 할 수 있습니다.</p>
<pre data-lang='typescript title="http-exception.filter.ts"'><code>import { ExceptionFilter, Catch, ArgumentsHost, HttpException } from '@nestjs/common';
import type { Request, Response } from 'express';

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse&lt;Response&gt;();
    const request = ctx.getRequest&lt;Request&gt;();
    const status = exception.getStatus();

    response
      .status(status)
      .json({
        statusCode: status,
        timestamp: new Date().toISOString(),
        path: request.url,
      });
  }
}</code></pre>
<pre data-lang='javascript title="http-exception.filter.js"'><code>import { Catch, HttpException } from '@nestjs/common';

@Catch(HttpException)
export class HttpExceptionFilter {
  catch(exception, host) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();
    const status = exception.getStatus();

    response
      .status(status)
      .json({
        statusCode: status,
        timestamp: new Date().toISOString(),
        path: request.url,
      });
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> 모든 예외 필터는 일반 <code>ExceptionFilter&lt;T&gt;</code> 인터페이스를 구현해야 합니다. <code>catch(exception: T, host: ArgumentsHost)</code> 메소드를 표시된 서명으로 제공해야 합니다. <code>T</code>는 예외의 유형을 나타냅니다.</p>
</blockquote>
<blockquote>
<p><code>@nestjs/platform-fastify</code>을 사용한다면 <code>response.send()</code> 대신 <code>response.json()</code>를 사용하고 <code>fastify</code>에서 대응 유형을 가져다줍니다. <code>@nestjs/platform-node</code>로, 예는 변경되지 않습니다.</p>
</blockquote>
<p><code>@Catch(HttpException)</code> 데코레이터는 예외 필터에 필요한 메타 데이터를 결합하여 특정 필터가 <code>HttpException</code> 유형과 다른 아무것도 예외를 찾고 있다는 것을 말했습니다. <code>@Catch()</code> 데코레이터는 단일 매개 변수 또는 comma-separated 목록을 수락합니다. 한 번에 여러 유형의 예외 필터를 설정할 수 있습니다.</p>
<h2 id="arguments-host">Arguments 호스트</h2>
<p><code>catch()</code> 방법의 매개 변수를 살펴 보자. <code>exception</code> 매개변수는 현재 처리되는 <code>exception</code> 객체입니다. <code>host</code> 매개 변수는 <code>ArgumentsHost</code> 객체, 원래 핸들러에 전달되는 인수에 액세스하는 유틸리티입니다. 어떤 맥락에서 잘못되었습니다. 위의 코드 샘플에서, 우리는 <code>Request</code> 및 <code>Response</code> 객체를 얻기 위해 돕는 방법을 사용합니다. <code>exception</code>가 시작된 요청. <code>ArgumentsHost</code>는 실행 컨텍스트 챕터에서 전체로 덮여있다. <a href="#/fundamentals/execution-context">↗ execution context chapter</a></p>
<p>이 수준의 요약의 이유는 <code>ArgumentsHost</code>이 모든 컨텍스트에서 작동한다는 것입니다. HTTP 서버 컨텍스트는 여기에 사용되지만 microservices 및 WebSockets도 사용됩니다. 실행 컨텍스트 챕터는 동일한 객체를 통해 컨텍스트에 대한 언더리스 인수에 도달하는 방법을 보여줍니다. 이는 모든 것을 다루고 있는 단일 예외 필터를 작성할 수 있습니다. <a href="#/fundamentals/execution-context#host-handler-arguments">↗ underlying arguments</a></p>
<h2 id="binding-filters">Binding 필터</h2>
<p><code>CatsController</code>의 <code>create()</code> 메소드에 새로운 <code>HttpExceptionFilter</code>을 바인딩합시다.</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@Post()
@UseFilters(new HttpExceptionFilter())
async create(@Body() createCatDto: CreateCatDto) {
  throw new ForbiddenException();
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>@Post()
@UseFilters(new HttpExceptionFilter())
@Bind(Body())
async create(createCatDto) {
  throw new ForbiddenException();
}</code></pre>
<blockquote>
<p><code>@UseFilters()</code> 데코레이터는 <code>@nestjs/common</code> 패키지에서 가져오기됩니다.</p>
</blockquote>
<p><code>@Catch()</code> 데코레이터와 마찬가지로 <code>@UseFilters()</code>는 단일 필터 인스턴스 또는 필터 인스턴스의 comma-separated 목록을 허용합니다. 여기서, 우리는 <code>HttpExceptionFilter</code> 인스턴스를 배치합니다. 또는, 당신은 클래스를 통과 할 수 있습니다 (예를 들어의 상응), 이는 프레임워크에 대한 즉석을 잎하고 <strong>의존성 주입</strong>을 활성화.</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@Post()
@UseFilters(HttpExceptionFilter)
async create(@Body() createCatDto: CreateCatDto) {
  throw new ForbiddenException();
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>@Post()
@UseFilters(HttpExceptionFilter)
@Bind(Body())
async create(createCatDto) {
  throw new ForbiddenException();
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Prefer 바인딩 필터 대신에 클래스로 인스턴스를 할 때. 이것은 Nest가 전체 모듈을 통해 동일한 클래스의 인스턴스를 재사용 할 수 있기 때문에 메모리 사용량을 감소시킵니다.</p>
</blockquote>
<p>위의 예에서 <code>HttpExceptionFilter</code>은 <code>create()</code> 라우트 핸들러에만 적용되며, 이는 방법의 ROI를 갖습니다. 예외 필터는 다른 수준에서 범위 될 수 있습니다: 방법-경찰 (제어기, 결의자, 또는 게이트웨이의 방법), 컨트롤러-경찰, 또는 글로벌-경찰. 예를 들어, 컨트롤러-경시 필터를 설정하려면 다음을 수행하십시오.</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@Controller()
@UseFilters(new HttpExceptionFilter())
export class CatsController {}</code></pre>
<p><code>CatsController</code> 내부에 정의된 모든 라우트 핸들러에 대한 <code>HttpExceptionFilter</code>을 설정합니다.</p>
<p>글로벌 인스코프 필터를 만들기 위해 다음을 수행하십시오.</p>
<pre data-lang='typescript title="main.ts"'><code>async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalFilters(new HttpExceptionFilter());
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<blockquote>
<p><code>useGlobalFilters()</code> 방법 경고는 게이트웨이 또는 하이브리드 애플리케이션에 필터를 설정하지 않습니다.</p>
</blockquote>
<p>글로벌 인스코프 필터는 모든 컨트롤러 및 모든 라우트 핸들러에 대한 전체 애플리케이션을 통해 사용됩니다. 의존성 주입의 관점에서, 모든 모듈의 외부에서 등록 된 글로벌 필터 (<code>useGlobalFilters()</code>, 위의 예로)은 의존성을 주입 할 수 없기 때문에,이 모듈의 컨텍스트 밖에 발생. 이를 해결하려면 다음 구성을 사용하여 모든 모듈에서 글로벌 ROI 필터를 직접 등록 할 수 있습니다.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { APP_FILTER } from '@nestjs/core';

@Module({
  providers: [
    {
      provide: APP_FILTER,
      useClass: HttpExceptionFilter,
    },
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p>필터의 의존성 주입을 수행하는 데 이러한 접근 방식을 사용 할 때 필터는이 건설이 고용되는 모듈에 관계없이 글로벌입니다. 필터 (<code>HttpExceptionFilter</code> 위의 예에서)가 정의된 모듈에 등록하십시오. 또한 <code>useClass</code>는 <a href="#/fundamentals/custom-providers">사용자 정의 프로바이더</a>를 등록하는 유일한 방법이 아닙니다. 사용자 정의 프로바이더에 대해 자세히 알아보세요.</p>
</blockquote>
<blockquote>
<p>힌트 예외는 <a href="#/middleware#error-handling">미들웨어</a>로부터 던져진 것은 예외 레이어로 처리됩니다. handler가 선택되기 전에 Midware가 실행되기 때문에, 세계 예외 필터가 적용됨(<code>app.useGlobalFilters()</code> 또는 <code>APP_FILTER</code>). 방법-경로 및 컨트롤러-경로 <code>@UseFilters()</code> 바인딩은 보이지 않습니다.</p>
</blockquote>
<p><code>providers</code> 배열에 각각 추가하여이 기법에 필요한 필터로 등록할 수 있습니다.</p>
<h2 id="catch-everything">모든 것을 캐치</h2>
<p>타입에 관계없이 모든 불행한 예외를 잡기 위해 <code>@Catch()</code> 장식새김의 매개 변수 목록 빈, 즉, <code>@Catch()</code>를 남겨두십시오.</p>
<blockquote>
<p>경고 "모든 불행한 예외" 여기에 요청의 핸들러 체인을 전파하는 모든 예외는 다음과 같습니다. 미들웨어, 가드, 인터셉터, 파이프 및 라우트 핸들러 자체. 예외 레이어는 invocation를 감싸고, 그래서 그것을 통해 여행하는 오류를 볼 수 있습니다. 캐치 올 필터는 <code>process.on('uncaughtException')</code> 및 <code>process.on('unhandledRejection')</code>에 대한 교체가 아닙니다. <code>setTimeout</code> 콜백에서 오류가 발생하므로 핸들러 밖에 방출 된 이벤트의 청취자 또는 시작된 요청을 결코 기다리지 않는 약속에서 필터가 잘못되지 않습니다. 이러한 오류는 여전히 충돌하거나 프로세스를 분해하고 Node.js 문서에 설명된 것과 같이 프로세스 수준에서 처리되어야 합니다. <a href="https://nodejs.org/api/process.html#event-uncaughtexception">↗ Node.js documentation</a></p>
</blockquote>
<p>아래 예는 플랫폼에 적합한 객체입니다. 이 예제는 플랫폼 별 <code>Request</code> 및 <code>Response</code> 객체를 직접 사용하는 것보다 <a href="#/faq/http-adapter">HTTP 어댑터</a>를 통해 응답을 전달하므로 Express와 Fastify와 동일한 필터가 작동합니다.</p>
<pre data-lang="typescript"><code>import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';

@Catch()
export class CatchEverythingFilter implements ExceptionFilter {
  constructor(private readonly httpAdapterHost: HttpAdapterHost) {}

  catch(exception: unknown, host: ArgumentsHost): void {
    // In certain situations \`httpAdapter\` might not be available in the
    // constructor, so resolve it here.
    const { httpAdapter } = this.httpAdapterHost;

    const ctx = host.switchToHttp();

    const httpStatus =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const responseBody = {
      statusCode: httpStatus,
      timestamp: new Date().toISOString(),
      path: httpAdapter.getRequestUrl(ctx.getRequest()),
    };

    httpAdapter.reply(ctx.getResponse(), responseBody, httpStatus);
  }
}</code></pre>
<blockquote>
<p>경고 캐치-everything 필터를 특정 예외 유형에 바인딩하면 캐치-everYthing 필터를 먼저 선언하므로 더 구체적인 필터는 여전히 유형이 경계 될 수 있습니다.</p>
</blockquote>
<h2 id="inheritance">Inheritance</h2>
<p>일반적으로, 애플리케이션의 요구 사항에 맞게 완벽하게 맞춤형 예외 필터를 만들 수 있습니다. 그러나, 일부 경우에 당신은 내장 글로벌 예외 필터를 확장하고 특정 조건 하에서 행동을 무시할 수 있습니다.</p>
<p>기본 필터에 대한 예외 처리를 삭제하려면 <code>BaseExceptionFilter</code>을 확장하고 <code>catch()</code> 메소드를 호출합니다.</p>
<pre data-lang='typescript title="all-exceptions.filter.ts"'><code>import { Catch, ArgumentsHost } from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';

@Catch()
export class AllExceptionsFilter extends BaseExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    super.catch(exception, host);
  }
}</code></pre>
<pre data-lang='javascript title="all-exceptions.filter.js"'><code>import { Catch } from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';

@Catch()
export class AllExceptionsFilter extends BaseExceptionFilter {
  catch(exception, host) {
    super.catch(exception, host);
  }
}</code></pre>
<blockquote>
<p><code>BaseExceptionFilter</code>을 확장하는 경고 방법 -스코프 및 컨트롤러 -스코프 필터는 <code>new</code>로 즉시 처리되지 않아야합니다. 대신 프레임워크가 자동으로 즉시 수행 할 수 있습니다.</p>
</blockquote>
<p>글로벌 필터는 두 가지 방법으로 기본 필터를 확장 할 수 있습니다.</p>
<p>첫번째는 주문 세계적인 여과기를 순간적으로 할 때 건축업자에 <code>HttpAdapter</code> 참고를 통과하는 것입니다:</p>
<pre data-lang="typescript"><code>async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const { httpAdapter } = app.get(HttpAdapterHost);
  app.useGlobalFilters(new AllExceptionsFilter(httpAdapter));

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p>두번째는 <code>APP_FILTER</code> 토큰으로 필터를 등록하는 것입니다. <a href="#/exception-filters#binding-filters">↗ as shown earlier</a></p>
`,
  en: `<p>Nest comes with a built-in <strong>exceptions layer</strong> that processes all unhandled exceptions raised while an incoming request or message is being handled. When your application code does not handle an exception, this layer catches it and automatically sends an appropriate, user-friendly response.</p>
<figure>
<img alt="Exception filters" class="illustrative-image" loading="lazy" src="assets/Filter_1.png"/>
</figure>
<p>Out of the box, this is done by a built-in <strong>global exception filter</strong>, which handles exceptions of type <code>HttpException</code> (and its subclasses). When an exception is <strong>unrecognized</strong> (it is neither an <code>HttpException</code> nor a class that inherits from <code>HttpException</code>), the built-in exception filter generates the following default JSON response:</p>
<pre data-lang="json"><code>{
  "statusCode": 500,
  "message": "Internal server error"
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The global exception filter partially supports the <code>http-errors</code> library. A thrown error that carries <code>statusCode</code> and <code>message</code> properties in the shape that library produces is sent back with those values, instead of the default <code>InternalServerErrorException</code> response for unrecognized exceptions. Starting with NestJS v12.2, if the error's <code>expose</code> property is <code>false</code>, the response carries the standard reason phrase for its status code (for example, <code>Bad Gateway</code>) instead of the error's message. <code>http-errors</code> sets <code>expose</code> to <code>false</code> for status codes of 500 and above, so pass <code>expose: true</code> to <code>createError()</code> when the message of a 5xx error is meant for the client.</p>
</blockquote>
<h2 id="throwing-standard-exceptions">Throwing standard exceptions</h2>
<p>Nest provides a built-in <code>HttpException</code> class, exposed from the <code>@nestjs/common</code> package. For typical HTTP-based REST and GraphQL APIs, it's best practice to send standard HTTP response objects when certain error conditions occur.</p>
<p>For example, the <code>CatsController</code> has a <code>findAll()</code> method (a <code>GET</code> route handler). Let's assume that this route handler throws an exception. To demonstrate this, we'll hard-code it as follows:</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@Get()
async findAll() {
  throw new HttpException('Forbidden', HttpStatus.FORBIDDEN);
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>HttpStatus</code> is a helper enum imported from the <code>@nestjs/common</code> package.</p>
</blockquote>
<p>When the client calls this endpoint, the response looks like this:</p>
<pre data-lang="json"><code>{
  "statusCode": 403,
  "message": "Forbidden"
}</code></pre>
<p>The <code>HttpException</code> constructor takes two required arguments that determine the response:</p>
<ul>
<li>The <code>response</code> argument defines the JSON response body. It can be a <code>string</code> or an <code>object</code>, as described below.</li>
<li>The <code>status</code> argument defines the <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Status">HTTP status code</a>.</li>
</ul>
<p>By default, the JSON response body contains two properties:</p>
<ul>
<li><code>statusCode</code>: defaults to the HTTP status code provided in the <code>status</code> argument</li>
<li><code>message</code>: a short description of the HTTP error based on the <code>status</code></li>
</ul>
<p>To override only the message portion of the JSON response body, supply a string in the <code>response</code> argument. To override the entire JSON response body, pass an object in the <code>response</code> argument. Nest serializes the object and returns it as the JSON response body.</p>
<blockquote>
<p><strong>Hint</strong> An <code>Error</code> instance passed as the <code>response</code> argument is not serialized into the response body. Nest sends the default <code>{ statusCode, message }</code> body for the status instead, so the properties of the error are not exposed to the client. To keep the original error for logging, pass it as the <code>cause</code> instead. This applies only to the <code>response</code> argument itself: an error nested in a response object, such as <code>{ message: 'Payment failed', error }</code>, is serialized like any other value, and some errors serialize a lot (an <code>AxiosError</code> includes the request headers and the stack trace). Pass such errors as the <code>cause</code>, too.</p>
</blockquote>
<p>The second constructor argument, <code>status</code>, should be a valid HTTP status code. Best practice is to use the <code>HttpStatus</code> enum imported from <code>@nestjs/common</code>.</p>
<p>An optional <strong>third</strong> constructor argument, <code>options</code>, can be used to provide an error <a href="https://nodejs.org/en/blog/release/v16.9.0/#error-cause">cause</a>. The <code>cause</code> object is not serialized into the response object, but it is useful for logging, as it provides information about the inner error that caused the <code>HttpException</code> to be thrown.</p>
<p>Here's an example that overrides the entire response body and provides an error cause:</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@Get()
async findAll() {
  try {
    await this.service.findAll();
  } catch (error) {
    throw new HttpException({
      status: HttpStatus.FORBIDDEN,
      error: 'This is a custom message',
    }, HttpStatus.FORBIDDEN, {
      cause: error
    });
  }
}</code></pre>
<p>The response then looks like this:</p>
<pre data-lang="json"><code>{
  "status": 403,
  "error": "This is a custom message"
}</code></pre>
<h2 id="exceptions-logging">Exceptions logging</h2>
<p>By default, the exception filter does not log built-in exceptions such as <code>HttpException</code> (and any exceptions that inherit from it). These exceptions are treated as part of the normal application flow, so they don't appear in the console. The same applies to <code>WsException</code> and <code>RpcException</code> in their respective contexts.</p>
<p><code>HttpException</code> inherits from the <code>IntrinsicException</code> class, which is exported from the <code>@nestjs/common</code> package. The built-in exception filters never log instances of <code>IntrinsicException</code>, which is how they distinguish exceptions that are part of normal operation from those that are not.</p>
<p>To log these exceptions, create a custom exception filter, as described in the <a href="#/exception-filters#exception-filters">Exception filters</a> section below.</p>
<h2 id="tracking-errors-in-production">Tracking errors in production</h2>
<p>An exception filter decides what the <em>client</em> sees. On its own, it does not tell you that a <code>TypeError</code> started firing in <code>OrdersService</code> twelve minutes ago, on 4% of checkouts, only for customers whose cart contains a discounted item. Nor does it tell you which line threw.</p>
<p>The usual approach is to log the stack trace and search for it later, which falls short: a stack trace in a log file points at compiled output (<code>/var/app/current/dist/orders/orders.service.js:35</code>), carries no source context, and does not tell you whether this is the first occurrence or the ten-thousandth.</p>
<p><a href="https://www.observe.nestjs.com/" title="NestJS Observe">NestJS Observe</a> treats an unhandled error as a first-class object rather than a log line. Every error that reaches the exceptions layer is captured along with the request that caused it, and:</p>
<ul>
<li><strong>The stack trace comes with source code.</strong> The frame is resolved through your source maps back to <code>src/orders/orders.service.ts:35</code>, and the surrounding lines are shown inline, so you can read the failing code in the error card without cloning anything.</li>
<li><strong>Occurrences are grouped into defects.</strong> Errors with the same class and stack shape collapse into one fingerprinted group with a count, first-seen and last-seen timestamps, and the release that introduced it. "New since v2.4.1" is a fact you read off the page rather than infer.</li>
<li><strong>The failure keeps its context.</strong> The trace it belonged to, the user who hit it, the logs written during that request, and the spans that ran before the throw are all attached, so you can see what the request was doing when it failed.</li>
</ul>
<figure><img alt="Error card with source context" loading="lazy" src="https://www.observe.nestjs.com/docs/telemetry/error-with-source.webp"/></figure>
<p>Because the error already carries its own code, you can hand it to a coding agent in one click: <strong>Copy agent prompt</strong> packages the error, the trimmed stack trace with source lines, the slow spans, and the surrounding logs into a self-contained prompt for Claude Code, Cursor, or any other tool that has your repository open.</p>
<p>This complements the filters described in this chapter rather than replacing them: filters shape the response, while instrumentation records what happened on the way there. See <a href="#/observability/error-monitoring">Error monitoring</a> for everything the SDK captures about a failure, the <a href="#/observability/overview">Observability</a> chapter for setup, and <a href="#/observability/dashboard#issues">Dashboard</a> for turning a recurring error into a tracked issue that verifies its own fix.</p>
<h2 id="custom-exceptions">Custom exceptions</h2>
<p>In most cases, you won't need to write custom exceptions and can use the built-in Nest HTTP exceptions described in the next section. If you do need custom exceptions, it's good practice to create your own <strong>exception hierarchy</strong>, in which your custom exceptions inherit from the base <code>HttpException</code> class. Nest then recognizes your exceptions and automatically takes care of the error responses. Let's implement such a custom exception:</p>
<pre data-lang='typescript title="forbidden.exception.ts"'><code>export class ForbiddenException extends HttpException {
  constructor() {
    super('Forbidden', HttpStatus.FORBIDDEN);
  }
}</code></pre>
<p>Since <code>ForbiddenException</code> extends the base <code>HttpException</code>, it works with the built-in exception handler, so we can use it inside the <code>findAll()</code> method.</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@Get()
async findAll() {
  throw new ForbiddenException();
}</code></pre>
<h2 id="built-in-http-exceptions">Built-in HTTP exceptions</h2>
<p>Nest provides a set of standard exceptions that inherit from the base <code>HttpException</code>. They are exposed from the <code>@nestjs/common</code> package and represent many of the most common HTTP exceptions:</p>
<ul>
<li><code>BadRequestException</code></li>
<li><code>UnauthorizedException</code></li>
<li><code>NotFoundException</code></li>
<li><code>ForbiddenException</code></li>
<li><code>NotAcceptableException</code></li>
<li><code>RequestTimeoutException</code></li>
<li><code>ConflictException</code></li>
<li><code>GoneException</code></li>
<li><code>HttpVersionNotSupportedException</code></li>
<li><code>PayloadTooLargeException</code></li>
<li><code>UnsupportedMediaTypeException</code></li>
<li><code>UnprocessableEntityException</code></li>
<li><code>InternalServerErrorException</code></li>
<li><code>NotImplementedException</code></li>
<li><code>ImATeapotException</code></li>
<li><code>MethodNotAllowedException</code></li>
<li><code>MisdirectedException</code></li>
<li><code>BadGatewayException</code></li>
<li><code>ServiceUnavailableException</code></li>
<li><code>GatewayTimeoutException</code></li>
<li><code>PreconditionFailedException</code></li>
</ul>
<p>All the built-in exceptions can also provide an error <code>cause</code> and an error description through the <code>options</code> parameter:</p>
<pre data-lang="typescript"><code>throw new BadRequestException('Something bad happened', {
  cause: new Error(),
  description: 'Some error description',
});</code></pre>
<p>The response then looks like this:</p>
<pre data-lang="json"><code>{
  "message": "Something bad happened",
  "error": "Some error description",
  "statusCode": 400
}</code></pre>
<h2 id="machine-readable-error-codes">Machine-readable error codes</h2>
<p>The <code>status</code> and <code>message</code> of an exception describe an error well enough for humans, but they are awkward for clients to branch on. Several distinct failures, such as an invalid email and a weak password, can all surface as <code>400 Bad Request</code>, which forces the client to parse the human-readable message string to tell them apart.</p>
<p>To avoid that, pass an <code>errorCode</code> through the <code>options</code> parameter. It is a stable, machine-readable identifier that is serialized into the response body:</p>
<pre data-lang="typescript"><code>throw new BadRequestException('Password is too weak', {
  errorCode: 'WEAK_PASSWORD',
});</code></pre>
<p>The response then carries the code alongside the usual fields:</p>
<pre data-lang="json"><code>{
  "message": "Password is too weak",
  "error": "Bad Request",
  "statusCode": 400,
  "errorCode": "WEAK_PASSWORD"
}</code></pre>
<p><code>errorCode</code> is optional and can be combined with <code>cause</code> and <code>description</code>. It is also available on <code>HttpException</code> itself, so custom exceptions can set it too:</p>
<pre data-lang="typescript"><code>throw new HttpException(
  'Forbidden',
  HttpStatus.FORBIDDEN,
  { errorCode: 'ACCOUNT_SUSPENDED' },
);</code></pre>
<blockquote>
<p><strong>Hint</strong> Unlike <code>cause</code>, which is intended for logging and is never serialized, <code>errorCode</code> is part of the response body and is meant to be consumed by clients.</p>
</blockquote>
<h2 id="exception-filters">Exception filters</h2>
<p>The built-in exception filter handles many cases automatically, but you may want <strong>full control</strong> over the exceptions layer, e.g., to add logging or to use a different JSON schema based on dynamic factors. <strong>Exception filters</strong> are designed for exactly this purpose. They let you control the exact flow of execution and the content of the response sent back to the client.</p>
<p>Let's create an exception filter that catches exceptions that are instances of the <code>HttpException</code> class and implements custom response logic for them. To do this, we need access to the underlying platform <code>Request</code> and <code>Response</code> objects. We'll use the <code>Request</code> object to extract the original <code>url</code> and include it in the response, and the <code>Response</code> object to take direct control of the response that is sent, using the <code>response.json()</code> method.</p>
<pre data-lang='typescript title="http-exception.filter.ts"'><code>import { ExceptionFilter, Catch, ArgumentsHost, HttpException } from '@nestjs/common';
import type { Request, Response } from 'express';

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse&lt;Response&gt;();
    const request = ctx.getRequest&lt;Request&gt;();
    const status = exception.getStatus();

    response
      .status(status)
      .json({
        statusCode: status,
        timestamp: new Date().toISOString(),
        path: request.url,
      });
  }
}</code></pre>
<pre data-lang='javascript title="http-exception.filter.js"'><code>import { Catch, HttpException } from '@nestjs/common';

@Catch(HttpException)
export class HttpExceptionFilter {
  catch(exception, host) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();
    const status = exception.getStatus();

    response
      .status(status)
      .json({
        statusCode: status,
        timestamp: new Date().toISOString(),
        path: request.url,
      });
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> All exception filters should implement the generic <code>ExceptionFilter&lt;T&gt;</code> interface. This requires you to provide the <code>catch(exception: T, host: ArgumentsHost)</code> method with its indicated signature. <code>T</code> indicates the type of the exception.</p>
</blockquote>
<blockquote>
<p><strong>Warning</strong> If you are using <code>@nestjs/platform-fastify</code>, use <code>response.send()</code> instead of <code>response.json()</code>, and import the corresponding types from <code>fastify</code>. With <code>@nestjs/platform-node</code>, the example works unchanged.</p>
</blockquote>
<p>The <code>@Catch(HttpException)</code> decorator binds the required metadata to the exception filter, telling Nest that this particular filter is looking for exceptions of type <code>HttpException</code> and nothing else. The <code>@Catch()</code> decorator accepts a single parameter or a comma-separated list, which lets you set up the filter for several types of exceptions at once.</p>
<h2 id="arguments-host">Arguments host</h2>
<p>Let's look at the parameters of the <code>catch()</code> method. The <code>exception</code> parameter is the exception object currently being processed. The <code>host</code> parameter is an <code>ArgumentsHost</code> object, a utility that gives you access to the arguments passed to the original handler, whatever context it was invoked in. In the code sample above, we use its helper methods to obtain the <code>Request</code> and <code>Response</code> objects of the request in which the exception originated. <code>ArgumentsHost</code> is covered in full in the <a href="#/fundamentals/execution-context">execution context chapter</a>.</p>
<p>The reason for this level of abstraction is that <code>ArgumentsHost</code> works in every context: the HTTP server context used here, but also microservices and WebSockets. The execution context chapter shows how to reach the <a href="#/fundamentals/execution-context#host-handler-arguments">underlying arguments</a> for <strong>any</strong> context through the same object, which lets you write a single exception filter that operates across all of them.</p>
<h2 id="binding-filters">Binding filters</h2>
<p>Let's bind our new <code>HttpExceptionFilter</code> to the <code>create()</code> method of the <code>CatsController</code>.</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@Post()
@UseFilters(new HttpExceptionFilter())
async create(@Body() createCatDto: CreateCatDto) {
  throw new ForbiddenException();
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>@Post()
@UseFilters(new HttpExceptionFilter())
@Bind(Body())
async create(createCatDto) {
  throw new ForbiddenException();
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>@UseFilters()</code> decorator is imported from the <code>@nestjs/common</code> package.</p>
</blockquote>
<p>Like the <code>@Catch()</code> decorator, <code>@UseFilters()</code> accepts a single filter instance or a comma-separated list of filter instances. Here, we created the <code>HttpExceptionFilter</code> instance in place. Alternatively, you can pass the class (instead of an instance), which leaves instantiation to the framework and enables <strong>dependency injection</strong>.</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@Post()
@UseFilters(HttpExceptionFilter)
async create(@Body() createCatDto: CreateCatDto) {
  throw new ForbiddenException();
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>@Post()
@UseFilters(HttpExceptionFilter)
@Bind(Body())
async create(createCatDto) {
  throw new ForbiddenException();
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Prefer binding filters by class instead of by instance when possible. This reduces <strong>memory usage</strong>, since Nest can reuse instances of the same class across your entire module.</p>
</blockquote>
<p>In the example above, the <code>HttpExceptionFilter</code> is applied only to the <code>create()</code> route handler, which makes it method-scoped. Exception filters can be scoped at different levels: method-scoped (a method of a controller, resolver, or gateway), controller-scoped, or global-scoped. For example, to set up a controller-scoped filter, do the following:</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@Controller()
@UseFilters(new HttpExceptionFilter())
export class CatsController {}</code></pre>
<p>This sets up the <code>HttpExceptionFilter</code> for every route handler defined inside the <code>CatsController</code>.</p>
<p>To create a global-scoped filter, do the following:</p>
<pre data-lang='typescript title="main.ts"'><code>async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalFilters(new HttpExceptionFilter());
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<blockquote>
<p><strong>Warning</strong> The <code>useGlobalFilters()</code> method does not set up filters for gateways or hybrid applications.</p>
</blockquote>
<p>Global-scoped filters are used across the whole application, for every controller and every route handler. In terms of dependency injection, global filters registered from outside of any module (with <code>useGlobalFilters()</code>, as in the example above) cannot inject dependencies, since this happens outside the context of any module. To solve this, you can register a global-scoped filter <strong>directly from any module</strong> using the following construction:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { APP_FILTER } from '@nestjs/core';

@Module({
  providers: [
    {
      provide: APP_FILTER,
      useClass: HttpExceptionFilter,
    },
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p><strong>Hint</strong> When you use this approach to perform dependency injection for the filter, the filter is global regardless of the module in which this construction is employed. Register it in the module where the filter (<code>HttpExceptionFilter</code> in the example above) is defined. Also, <code>useClass</code> is not the only way to register a custom provider. Learn more about <a href="#/fundamentals/custom-providers">custom providers</a>.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> Exceptions thrown from <a href="#/middleware#error-handling">middleware</a> are also processed by the exceptions layer. Because middleware runs before a route handler is selected, only <strong>global</strong> exception filters apply (<code>app.useGlobalFilters()</code> or <code>APP_FILTER</code>). Method-scoped and controller-scoped <code>@UseFilters()</code> bindings are not invoked.</p>
</blockquote>
<p>You can register as many filters as needed with this technique by adding each one to the <code>providers</code> array.</p>
<h2 id="catch-everything">Catch everything</h2>
<p>To catch <strong>every</strong> unhandled exception, regardless of its type, leave the <code>@Catch()</code> decorator's parameter list empty, i.e., <code>@Catch()</code>.</p>
<blockquote>
<p><strong>Warning</strong> "Every unhandled exception" here means every exception that propagates out of the handler chain of a request: middleware, guards, interceptors, pipes, and the route handler itself. The exceptions layer wraps that invocation, so it only sees errors that travel back through it. A catch-all filter is <strong>not</strong> a replacement for <code>process.on('uncaughtException')</code> and <code>process.on('unhandledRejection')</code>. An error thrown from a <code>setTimeout</code> callback, from a listener of an event emitted outside the handler, or from a promise that is never awaited leaves the request that started it, so no filter is invoked. Those errors still crash or destabilize the process and must be handled at the process level, as described in the <a href="https://nodejs.org/api/process.html#event-uncaughtexception">Node.js documentation</a>.</p>
</blockquote>
<p>The example below is platform-agnostic: it delivers the response through the <a href="#/faq/http-adapter">HTTP adapter</a> rather than using the platform-specific <code>Request</code> and <code>Response</code> objects directly, so the same filter works with both Express and Fastify.</p>
<pre data-lang="typescript"><code>import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';

@Catch()
export class CatchEverythingFilter implements ExceptionFilter {
  constructor(private readonly httpAdapterHost: HttpAdapterHost) {}

  catch(exception: unknown, host: ArgumentsHost): void {
    // In certain situations \`httpAdapter\` might not be available in the
    // constructor, so resolve it here.
    const { httpAdapter } = this.httpAdapterHost;

    const ctx = host.switchToHttp();

    const httpStatus =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const responseBody = {
      statusCode: httpStatus,
      timestamp: new Date().toISOString(),
      path: httpAdapter.getRequestUrl(ctx.getRequest()),
    };

    httpAdapter.reply(ctx.getResponse(), responseBody, httpStatus);
  }
}</code></pre>
<blockquote>
<p><strong>Warning</strong> When combining a catch-everything filter with one bound to a specific exception type, declare the catch-everything filter <strong>first</strong>, so the more specific filter can still handle the type it is bound to.</p>
</blockquote>
<h2 id="inheritance">Inheritance</h2>
<p>Typically, you'll create fully customized exception filters tailored to your application's requirements. However, in some cases you may want to extend the built-in <strong>global exception filter</strong> and override its behavior only under certain conditions.</p>
<p>To delegate exception processing to the base filter, extend <code>BaseExceptionFilter</code> and call the inherited <code>catch()</code> method.</p>
<pre data-lang='typescript title="all-exceptions.filter.ts"'><code>import { Catch, ArgumentsHost } from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';

@Catch()
export class AllExceptionsFilter extends BaseExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    super.catch(exception, host);
  }
}</code></pre>
<pre data-lang='javascript title="all-exceptions.filter.js"'><code>import { Catch } from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';

@Catch()
export class AllExceptionsFilter extends BaseExceptionFilter {
  catch(exception, host) {
    super.catch(exception, host);
  }
}</code></pre>
<blockquote>
<p><strong>Warning</strong> Method-scoped and controller-scoped filters that extend the <code>BaseExceptionFilter</code> should not be instantiated with <code>new</code>. Instead, let the framework instantiate them automatically.</p>
</blockquote>
<p>Global filters <strong>can</strong> extend the base filter, in one of two ways.</p>
<p>The first is to pass the <code>HttpAdapter</code> reference to the constructor when instantiating the custom global filter:</p>
<pre data-lang="typescript"><code>async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const { httpAdapter } = app.get(HttpAdapterHost);
  app.useGlobalFilters(new AllExceptionsFilter(httpAdapter));

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p>The second is to register the filter with the <code>APP_FILTER</code> token, <a href="#/exception-filters#binding-filters">as shown earlier</a>.</p>
`
})
