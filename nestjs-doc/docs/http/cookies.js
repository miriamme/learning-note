registerDocument("/http/cookies", {
  ko: `<p>HTTP 쿠키는 사용자의 브라우저 저장소가 작은 데이터입니다. 쿠키는 웹 사이트가 신뢰할 수 있는 메커니즘으로 설계되어있어 최신 정보를 기억합니다. 이용자가 다시 웹사이트를 방문할 때, 브라우저는 요청을 통해 쿠키를 자동으로 보냅니다.</p>
<p>NestJS v12.1부터 Nest는 상자에서 쿠키를 지원합니다. 동일한 API는 각 HTTP 어댑터 (Express, Fastify, 또는 자체 어댑터 확장 <code>AbstractHttpAdapter</code>)에 작동하며 추가 패키지가 필요하지 않습니다.</p>
<ul>
<li><code>@Cookies()</code> 및 <code>@SignedCookies()</code> 매개 변수 데코레이터는 요청으로 전송 된 쿠키를 읽습니다.</li>
<li>HTTP 어댑터의 <code>setCookie()</code> 및 <code>clearCookie()</code> 방법은 <code>Set-Cookie</code> 응답 헤더를 작성</li>
<li><code>cookies</code> 애플리케이션 옵션은 <code>cookies</code>을 회전 비밀에 대한 지원으로 서명 할 수 있습니다.</li>
</ul>
<p>이미 <code>cookie-parser</code> 또는 <code>@fastify/cookie</code>를 사용하는 애플리케이션은 변경되지 않는 작업을 계속합니다. <code>cookie-parser</code>이나 <code>@fastify/cookie</code>를 사용하여 두 가지 접근법이 상호 작용하는 방법을 배우십시오. <a href="#/http/cookies#using-cookie-parser-or-fastifycookie">↗ Using cookie-parser or @fastify/cookie</a></p>
<h2 id="reading-cookies">독서 쿠키</h2>
<p><code>@Cookies()</code> 데코레이터를 사용하여 들어오는 요청에서 쿠키를 추출하십시오. 쿠키를 단일 쿠키를 추출하거나 쿠키 이름에 의해 키가 있는 객체로 모든 쿠키를 얻을 수 있도록 쿠키 이름을 전달합니다.</p>
<pre data-lang="typescript"><code>import { Controller, Cookies, Get } from '@nestjs/common';

@Controller('preferences')
export class PreferencesController {
  @Get()
  findAll(@Cookies() cookies: Record&lt;string, string&gt;) {
    return cookies;
  }

  @Get('theme')
  findTheme(@Cookies('theme') theme?: string) {
    return theme ?? 'light';
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong>는 <code>@nestjs/common</code> 패키지에서 <code>@Cookies()</code> 데코레이터를 가져갑니다.</p>
</blockquote>
<p><code>undefined</code>에 대한 해결을 보내지 않은 이름의 쿠키. Nest는 <code>Cookie</code> 헤더를 만 파는 매개 변수가 쿠키를 요청하고 요청 당 최대 한 번에 요청합니다. 값은 % 디코딩이며, 동일한 이름은 한 번 이상 나타나면 첫 번째 발생 승리 (브라우저는 가장 특정 경로로 쿠키를 보냅니다).</p>
<p><code>@Query()</code> 또는 <code>@Param()</code>로, 당신은 쿠키 이름 후에 관을 통과할 수 있습니다: <a href="#/pipes">↗ pipes</a></p>
<pre data-lang="typescript"><code>@Get('cart')
findCart(@Cookies('cartSize', ParseIntPipe) cartSize: number) {
  return { cartSize };
}</code></pre>
<p>이 곳에서 <code>cartSize=abc</code> 쿠키는 <code>400 Bad Request</code> 응답에서 결과가 발생하므로 파이프의 <code>optional</code> 옵션을 활성화하지 않는 한 누락 된 쿠키를 사용합니다.</p>
<blockquote>
<p><strong>Hint</strong> Pipes는 <code>ArgumentMetadata</code>의 <code>type</code> 속성과 쿠키 매개 변수를 <code>'custom'</code>로 설정합니다. 그 결과, 글로벌 <code>ValidationPipe</code>는 <code>validateCustomDecorators</code> 옵션을 활성화하지 않는 한 그들을 건너 뛸 수 있습니다.</p>
</blockquote>
<blockquote>
<p>경고 <code>@Cookies()</code> 서명을 확인하지 않습니다. 클라이언트에서 이 값이 똑똑해져서 탬퍼가 될 수 있으므로 <code>@SignedCookies()</code> 대신 신뢰해야 할 값을 읽으십시오 (Signing Cookies). <a href="#/http/cookies#signing-cookies">↗ Signing cookies</a></p>
</blockquote>
<h2 id="setting-and-clearing-cookies">쿠키 설정 및 정리 설명.</h2>
<p>쿠키는 HTTP 어댑터를 통해 작성되며, 이 목적을 위해 두 가지 방법을 노출합니다.</p>
<ul>
<li><code>setCookie(response, name, value, options?)</code>에 <code>Set-Cookie</code> 헤더를 응답에 추가합니다.</li>
<li><code>clearCookie(response, name, options?)</code>는 <code>Set-Cookie</code> 헤더를 추가하여 즉시 쿠키를 만료합니다.</li>
</ul>
<p>두 방법 모두 기본 응답 객체를 첫 번째 인수로 가져다. 라우트 핸들러에서 <code>HttpAdapterHost</code> (<a href="#/faq/http-adapter">HTTP 어댑터</a> 참조)를 주입하고 <code>@Res()</code> 데코레이터와 <code>passthrough</code> 옵션이 활성화 된 응답 객체의 보유를 얻을 수 있습니다.</p>
<pre data-lang="typescript"><code>import { Body, Controller, Delete, Put, Res } from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';

@Controller('preferences')
export class PreferencesController {
  constructor(private readonly adapterHost: HttpAdapterHost) {}

  @Put('theme')
  setTheme(
    @Body('theme') theme: string,
    @Res({ passthrough: true }) res: unknown,
  ) {
    this.adapterHost.httpAdapter.setCookie(res, 'theme', theme, {
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 365, // one year, in seconds
    });
  }

  @Delete('theme')
  resetTheme(@Res({ passthrough: true }) res: unknown) {
    this.adapterHost.httpAdapter.clearCookie(res, 'theme');
  }
}</code></pre>
<blockquote>
<p>logic을 프레임워크에 처리하는 응답을 떠나기 위해 <code>passthrough</code> 옵션을 <code>true</code>로 설정하십시오. 상세 내용은 컨트롤러 장의 라이브러리별 접근 섹션을 참조하십시오. <a href="#/controllers#library-specific-approach">↗ library-specific approach</a></p>
</blockquote>
<p>컨트롤러는 응답 객체의 유형을 알 필요가 없습니다: <code>setCookie()</code>는 아래 플랫폼이 제공하는 것을 허용합니다 ( Express <code>Response</code>, <code>FastifyReply</code> 등), 이는 코드 플랫폼의 기동을 유지. 각 통화는 자체 세트 쿠키 헤더를 추가하므로 요청을 처리하는 동안 모든 쿠키 세트가 전송됩니다. 이 방법만 응답 객체를 필요로하기 때문에, <code>context.switchToHttp().getResponse()</code>를 사용하여 가드 또는 인터셉터에서 호출할 수 있습니다.</p>
<blockquote>
<p><strong>Hint</strong> <code>setCookie()</code> 및 <code>clearCookie()</code>는 <code>HttpServer</code> 인터페이스의 선택적 멤버입니다. <code>AbstractHttpAdapter</code>는 <code>appendHeader()</code> 방법의 상단에 한 번 구현하므로 <code>ExpressAdapter</code> 및 <code>FastifyAdapter</code>을 포함한 모든 어댑터가 지원합니다.</p>
</blockquote>
<p>쿠키 값은 문자열이어야 합니다. <code>encodeURIComponent()</code> (그리고 <code>@Cookies()</code>로 다시 디코딩)로 항상 % 인코딩되어 있으므로 어떤 문자열이 저장하는 것이 안전합니다. 다른 유형을 직접 변환, 예를 들어 <code>JSON.stringify()</code>.</p>
<p><code>options</code> 인수 (<code>CookieSerializeOptions</code> 인터페이스, <code>@nestjs/common</code>에서 내보내기)는 다음과 같은 속성을 허용합니다.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>설명</th>
<th>기본값</th>
</tr>
</thead>
<tbody><tr>
<td><code>path</code></td>
<td><code>Path</code> 속성.</td>
<td><code>'/'</code></td>
</tr>
<tr>
<td><code>domain</code></td>
<td><code>Domain</code> 속성. 유효한 호스트 이름이어야, 선택적으로 최고의 점. omitted 때, 쿠키는 호스트 전용입니다.</td>
<td>설정하지 않습니다.</td>
</tr>
<tr>
<td><code>maxAge</code></td>
<td><code>Max-Age</code> 속성, 초. 정수가 있어야합니다.</td>
<td>설정하지 않습니다.</td>
</tr>
<tr>
<td><code>expires</code></td>
<td><code>Expires</code> 속성, <code>Date</code>. 브라우저는 <code>maxAge</code>에 대한 선행을 둘 다 설정할 때.</td>
<td>설정하지 않습니다.</td>
</tr>
<tr>
<td><code>httpOnly</code></td>
<td><code>HttpOnly</code> 속성. 클라이언트 측 JavaScript에서 쿠키를 숨깁니다.</td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>secure</code></td>
<td><code>Secure</code> 속성. 브라우저는 HTTPS를 통해 쿠키를 보냅니다.</td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>sameSite</code></td>
<td><code>SameSite</code> 속성: <code>'strict'</code>, <code>'lax'</code> 또는 <code>'none'</code>. <code>'none'</code>는 <code>secure: true</code>를 요구합니다.</td>
<td>설정하지 않습니다.</td>
</tr>
<tr>
<td><code>partitioned</code></td>
<td><code>Partitioned</code> 속성 (CHIPS). <code>secure: true</code>를 요구합니다.</td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>priority</code></td>
<td><code>Priority</code> 속성 (비표준, 크롬에 의해 명예): <code>'low'</code>, <code>'medium'</code> 또는 <code>'high'</code>.</td>
<td>설정하지 않습니다.</td>
</tr>
<tr>
<td><code>signed</code></td>
<td>첫 번째 구성 비밀로 값을 서명합니다. 쿠키를 서명하십시오. <a href="#/http/cookies#signing-cookies">↗ Signing cookies</a></td>
<td><code>false</code></td>
</tr>
</tbody></table>
<p><code>path</code>과는 별도로 값이 없습니다. <code>httpOnly</code>는 Express와 <code>@fastify/cookie</code>의 동작과 일치합니다. 자격 증명 또는 세션 식별자를 수행하는 쿠키의 경우 <code>httpOnly</code>, <code>secure</code> 및 <code>sameSite</code>를 명시적으로 설정합니다.</p>
<blockquote>
<p>경고 <code>maxAge</code>는 RFC 6265 및 <code>@fastify/cookie</code>에서 초에서 표현됩니다. Express' <code>res.cookie()</code> 방법은 밀리 초에 <code>maxAge</code>을 가져다 하므로, 변경되지 않은 값은 쿠키가 1000 배 이상 살 수 있습니다. 1 일 동안, <code>60 * 60 * 24</code>를 통과하십시오.</p>
</blockquote>
<p><code>clearCookie()</code>는 <code>Max-Age=0</code>과 과거의 <code>Expires</code> 날짜를 가진 빈 쿠키를 작성합니다. 브라우저는 경로와 도메인이 설정된 것을 설정할 때 쿠키를 제거하므로 두 가지 방법 모두에 동일한 값을 전달합니다. <code>path</code> default to <code>/</code> in both of them, <code>clearCookie(res, 'theme')</code>는 setCookie(res, ‘theme', value)로 설정된 쿠키를 삭제합니다. <code>maxAge</code>, 만료 및 서명 옵션은 <code>clearCookie()</code>에 의해 무시됩니다.</p>
<h2 id="signing-cookies">Signing 쿠키</h2>
<p>서명된 쿠키는 클라이언트가 그것을 탬퍼링했는지 여부를 감지 할 수 있는 값 옆에 HMAC 서명을 수행합니다. 서명을 활성화하려면 <code>NestFactory.create()</code> 방법의 <code>cookies</code> 옵션을 통해 비밀을 전달하십시오.</p>
<pre data-lang="typescript"><code>// main.ts
const app = await NestFactory.create(AppModule, {
  cookies: {
    secret: process.env.COOKIE_SECRET,
  },
});</code></pre>
<p>그런 다음 <code>signed</code> 옵션과 쿠키를 설정하고 <code>@SignedCookies()</code> 데코레이터로 다시 읽으십시오.</p>
<pre data-lang="typescript"><code>import {
  Body,
  Controller,
  Get,
  Post,
  Res,
  SignedCookies,
  UnauthorizedException,
} from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly adapterHost: HttpAdapterHost,
    private readonly authService: AuthService,
  ) {}

  @Post('login')
  async signIn(
    @Body() signInDto: SignInDto,
    @Res({ passthrough: true }) res: unknown,
  ) {
    const user = await this.authService.signIn(signInDto);
    this.adapterHost.httpAdapter.setCookie(res, 'uid', String(user.id), {
      signed: true,
      httpOnly: true,
      secure: true,
      sameSite: 'lax',
      maxAge: 60 * 60, // one hour, in seconds
    });
  }

  @Get('profile')
  getProfile(@SignedCookies('uid') userId?: string) {
    if (!userId) {
      throw new UnauthorizedException();
    }
    return this.authService.findProfile(userId);
  }

  @Post('logout')
  signOut(@Res({ passthrough: true }) res: unknown) {
    this.adapterHost.httpAdapter.clearCookie(res, 'uid');
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong>는 <code>@nestjs/common</code> 패키지에서 <code>@SignedCookies()</code> 데코레이터를 가져갑니다.</p>
</blockquote>
<p><code>@SignedCookies('uid')</code>은 서명이 검증될 때 원래의 불신호로 해결합니다. 쿠키가 누락되면 서명되지 않았거나, 탬퍼링되었거나, 구성되지 않은 비밀과 서명되었거나 <code>undefined</code>로 해결합니다. <code>@SignedCookies()</code>는 이름없이 호출됩니다. 서명이 검증된 쿠키만 포함되는 객체를 반환합니다. <code>@Cookies()</code>처럼, 쿠키 이름 후 파이프를받습니다.</p>
<blockquote>
<p>경고 서명은 결코 만료되지 않습니다. 서버는 비밀이 구성되는 것과 같이 서명한 값을 허용합니다: <code>maxAge</code>와 <code>clearCookie()</code>는 브라우저에 영향을 미치기 때문에, 사용자가 표시한 후에 <code>uid</code> 쿠키를 여전히 작동합니다. 서버에서 세션을 종료하려면 쿠키에 임의 세션 ID를 저장하고 세션을 유지하고, 만료, 서버에서.</p>
</blockquote>
<p><code>signed</code> 옵션이 오류를 발생시킬 때, <code>setCookie()</code>이 멈춘 경우, <code>@SignedCookies()</code> 매개 변수를 다시 해결하지 않도록 <code>signed</code> 쿠키를 제공 (<code>cookie-parser</code>가 <code>signed</code> 쿠키를 제공하지 않는 경우, 아래 참조), <code>500 Internal Server Error</code> 응답 대신 <code>undefined</code> 쿠키로 자동 읽는. 빈 비밀 (비어 있는 문자열, 빈 배열, 또는 빈 항목과 배열) 애플리케이션이 생성 될 때 던져. <a href="#/http/cookies#using-cookie-parser-or-fastifycookie">↗ below</a></p>
<blockquote>
<p>환경 변수가 <a href="#/application/configuration#schema-validation">설정</a>되지 않기 때문에 <code>undefined</code>인 <code>secret</code>를 경고합니다. 이 애플리케이션은 시작, 과 오류만 표면 때 요청 세트 또는 서명 된 쿠키를 읽습니다. 시작에서 설정할 수 있는 예를 들어, 구성 챕터에 설명된 것과 같이 설정할 수 있습니다.</p>
</blockquote>
<blockquote>
<p>경고 표시는 쿠키의 무결성을 보호하고 기밀이 아닙니다. 값은 일반 텍스트에 저장되며 클라이언트는 그것을 읽을 수 있습니다. 로그인 쿠키에 민감한 데이터를 저장하지 마십시오. <code>cookie-signature</code> 패키지와 마찬가지로 쿠키 이름은 서명 된 데이터의 일부가 아니라 클라이언트가 다른 이름 아래를 보낼 때 하나의 쿠키에 서명 한 값이 명시되어 있습니다. 이 때문에 클라이언트가 ( 테마 또는 반환 URL과 같은) 사용자를 식별하는 쿠키와 같은 비밀과 같은 비밀을 의미하지 않습니다.</p>
</blockquote>
<h3 id="rotating-secrets">Rotating secrets</h3>
<p>쿠키가 서명하지 않고 비밀을 대체하려면, 비밀의 배열을 통과합니다. Nest는 첫 비밀과 함께 새로운 쿠키를 표시하고 모든 것에 대한 들어오는 쿠키를 검증합니다.</p>
<pre data-lang="typescript"><code>// main.ts
const app = await NestFactory.create(AppModule, {
  cookies: {
    // Signs with the first secret, verifies with all of them.
    secret: ['current-secret', 'previous-secret'],
  },
});</code></pre>
<p>회전하려면 배열의 시작 부분에 새로운 비밀을 추가하고 만료 된 모든 쿠키가 서명 한 이전 하나를 제거하십시오. 서명은 일정한 시간에 비해, 모든 비밀에 대한, 그래서 응답 시간은 일치 비밀을 밝혀하지 않습니다.</p>
<h3 id="signature-format">서명 형식</h3>
<p><code>cookie-signature</code> 패키지의 형식의 Nest 표지 쿠키, <code>cookie-parser</code> 및 <code>express-session</code> 사용뿐만 아니라 : <code>s:</code> 접두사, 값, 도트 및 HMAC-SHA256 패딩없이 Base64의 값의 다이제스트를 따라,. 결과 :</p>
<ul>
<li>Express (<code>signed</code> 옵션 <code>res.cookie()</code>), <code>cookie-parser</code> 또는 <code>express-session</code>가 동일한 비밀을 가진 쿠키 <code>signed</code>는 내장 API로 이동한 후 확인하며 <code>cookie-parser</code>는 Nest <code>signed</code>을 검증할 수 있습니다.</li>
<li><code>@fastify/cookie</code>에 서명한 값은 <code>s:</code> 접두사, 확인 및 omits를 omits. 반대 방향은 작동하지 않습니다 : <code>@fastify/cookie</code>의 <code>unsignCookie()</code> 방법은 <code>s:</code> 접두사로 서명 한 쿠키를 확인할 수 없습니다.</li>
</ul>
<h2 id="invalid-names-and-attributes">잘못된 이름과 속성</h2>
<p><code>setCookie()</code>과 <code>clearCookie()</code>는 이식 대신 잘못된 입력을 거부하므로 쿠키 이름이나 속성은 <code>;</code>, CR 또는 LF 문자를 통해 추가 속성 또는 헤더를 주입 할 수 없습니다. 그들은 <code>TypeError</code>를 던질 때:</p>
<ul>
<li>이름은 유효한 RFC 7230 토큰이 아닙니다 (예를 들어, 스페이스, <code>;</code>, <code>=</code> 또는 제어 문자가 포함되어 있습니다)</li>
<li><code>path</code>은 <code>;</code>, 또는 외부 인쇄 가능한 ASCII를 포함합니다</li>
<li><code>domain</code>은 유효 호스트 이름이 아닙니다 (대략적인 점은 허용됩니다)</li>
<li><code>maxAge</code>는 정수가 아니며 <code>expires</code>는 유효 <code>Date</code>가 아닙니다.</li>
<li><code>sameSite</code> 또는 <code>priority</code>가 허용된 값 중 하나가 아닙니다.</li>
<li><code>sameSite</code>은 <code>'none'</code>, <code>partitioned</code>는 <code>true</code>이며 <code>secure</code>는 <code>true</code>이 아닙니다. 브라우저는 이러한 쿠키를 침묵적으로 삭제하므로 Nest는 실수를 대신보고</li>
<li>값이 문자열이 아닌</li>
</ul>
<p>값의 내용은 결코 거부되지 않습니다. 즉, <code>;</code>, CR 또는 LF가 <code>%3B</code>, <code>%0D</code> 또는 <code>%0A</code>가 됩니다.</p>
<p>이 오류는 HTTP 예외가 아닙니다. 즉, 라우트 핸들러에서 던져질 때 클라이언트는 <code>500 Internal Server Error</code> 응답을받습니다. 쿠키 이름 또는 속성이 사용자 입력에서 제공되면 <code>setCookie()</code>를 호출하기 전에 검증됩니다.</p>
<blockquote>
<p><strong>Hint</strong> Nest는 <code>__Host-</code> 및 <code>__Secure-</code> 쿠키 이름 접두사의 규칙을 시행하지 않습니다. 당신이 그들을 사용하는 경우, 그들이 자신을 요구하는 속성을 설정하십시오 : <code>secure: true</code>, <code>path: '/'</code> 및 <code>domain</code> <code>__Host-</code>.</p>
</blockquote>
<h2 id="using-cookie-parser-or-fastifycookie">쿠키-parser 또는 @fastify/cookie를 사용하여</h2>
<p>내장 지원이 가능하기 전에, <code>cookie-parser</code> 미들웨어 (Express) 또는 <code>@fastify/cookie</code> 플러그인 (Fastify)를 읽어보십시오. 그(것)들을 사용하 사용하, 건축 데코레이터는 그들과 협력합니다:</p>
<ul>
<li><code>@Cookies()</code>는 <code>req.cookies</code>를 중간웨어 또는 플러그인이 그것을 팝업 할 때마다 반환하고 <code>Cookie</code> 헤더를 다른 사람으로 덮어줍니다. 그 패키지의 행동은 그러므로 넘어갑니다. 예를 들어 <code>cookie-parser</code>는 <code>req.cookies</code>에서 <code>req.signedCookies</code>로 서명된 쿠키를 움직이고 <code>j:</code>을 끄는 JSON 쿠키를 객체로 바꿔줍니다.</li>
<li><code>cookies.secret</code> 애플리케이션이 설정되면 <code>@SignedCookies()</code>는 항상 Nest 비밀에 대한 <code>Cookie</code> 헤더를 검증하고 <code>req.signedCookies</code>를 무시합니다. 같은 비밀 (또는 비밀)을 중간으로 구성, 그래서 쿠키는 서명 유지 확인.</li>
<li><code>cookies.secret</code> 옵션이 없다면 <code>@SignedCookies()</code>는 <code>cookie-parser</code> (비밀이 부여된 경우)에 의해 <code>req.signedCookies</code> 객체로 다시 돌아갑니다. 쿠키를 누락으로 잘못 표시된 것으로 간주합니다. <code>@fastify/cookie</code>는 <code>req.signedCookies</code>를, Fastify에, <code>@SignedCookies()</code>는 <code>cookies.secret</code> 옵션을 요구합니다.</li>
</ul>
<p>Nest는 <code>req.cookies</code> 자체를 할당하지 않습니다. <code>cookie-parser</code> 또는 <code>@fastify/cookie</code>를 제거하면 내장 데코레이터와 어댑터 방법으로 <code>request.cookies</code> (또는 <code>reply.setCookie()</code>)를 읽는 코드가 교체됩니다. 마찬가지로, 애플리케이션이 <code>createParamDecorator()</code>을 가진 자체 <code>@Cookies()</code> 데코레이터를 정의하면 내장 된 것과 함께 교체 할 수 있습니다. <code>res.cookie()</code> 통화를 <code>setCookie()</code>로 교체하면 밀리 초에서 초로 <code>maxAge</code>을 변환하는 것을 기억하십시오.</p>
<h3 id="express-cookie-parser">Express (cookie-parser)</h3>
<p>먼저, 쿠키-parser 패키지를 설치 (그리고 유형, TypeScript 사용자에 대한): <a href="https://github.com/expressjs/cookie-parser">↗ cookie-parser</a></p>
<pre data-lang="shell"><code>$ npm i cookie-parser
$ npm i -D @types/cookie-parser</code></pre>
<p>설치가 완료되면, <code>cookie-parser</code> 미들웨어를 전세계적으로 적용(예를 들어, <code>main.ts</code> 파일에서):</p>
<pre data-lang="typescript"><code>import cookieParser from 'cookie-parser';
// somewhere in your initialization file
app.use(cookieParser('my-secret'));</code></pre>
<p>첫 번째 인수는 서명 쿠키를 확인하기 위해 사용되는 옵션 비밀 (또는 비밀의 배열)입니다. 미들웨어는 <code>Cookie</code> 헤더를 파고 <code>req.cookies</code>로 쿠키를 노출하고 비밀이 제공된 경우 <code>req.signedCookies</code>로 확인된 서명 쿠키(확인되지 않은 쿠키는 <code>false</code>) 값을 가지고 있습니다. 다른 옵션에 대한 쿠키 파서 저장소를 참조하십시오. <a href="https://github.com/expressjs/cookie-parser">↗ cookie-parser repository</a></p>
<p>이 곳에서는 <code>@Cookies()</code> 및 <code>@SignedCookies()</code> 데코레이터와 쿠키를 읽을 수 있습니다. 또는 요청 객체에서 :</p>
<pre data-lang="typescript"><code>@Get()
findAll(@Req() request: Request) {
  console.log(request.cookies); // or "request.cookies['cookieKey']"
  // or console.log(request.signedCookies);
}</code></pre>
<p>전송 응답에 쿠키를 부착하려면 어댑터의 <code>setCookie()</code> 방법 또는 <code>Response#cookie()</code> 방법을 사용하십시오.</p>
<pre data-lang="typescript"><code>@Get()
findAll(@Res({ passthrough: true }) response: Response) {
  response.cookie('key', 'value');
}</code></pre>
<blockquote>
<p><strong>Hint</strong>는 <code>@Req()</code> 및 <code>@Res()</code> 장식품을 <code>@nestjs/common</code> 패키지, <code>Request</code> 및 <code>Response</code>에서 <code>express</code> 패키지로 가져갑니다.</p>
</blockquote>
<h3 id="fastify-fastifycookie">Fastify (@fastify/cookie)</h3>
<p>첫째로, 필요한 포장을 설치하십시오:</p>
<pre data-lang="shell"><code>$ npm i @fastify/cookie</code></pre>
<p>설치가 완료되면 <code>@fastify/cookie</code> 플러그인을 등록하십시오.</p>
<pre data-lang="typescript"><code>import fastifyCookie from '@fastify/cookie';

// somewhere in your initialization file
const app = await NestFactory.create&lt;NestFastifyApplication&gt;(AppModule, new FastifyAdapter());
await app.register(fastifyCookie, {
  secret: 'my-secret', // for cookies signature
});</code></pre>
<p>이 곳에서는 <code>@Cookies()</code> 데코레이터 또는 요청 객체에서 쿠키를 읽을 수 있습니다.</p>
<pre data-lang="typescript"><code>@Get()
findAll(@Req() request: FastifyRequest) {
  console.log(request.cookies); // or "request.cookies['cookieKey']"
}</code></pre>
<p>엑소시팅 응답에 쿠키를 부착하려면 어댑터 <code>setCookie()</code> 방법 또는 <code>FastifyReply#setCookie()</code> 방법(쿠키를 전송하는 @fastify/cookie 문서를 참조)를 사용하십시오. <a href="https://github.com/fastify/fastify-cookie#sending">↗ @fastify/cookie documentation on sending cookies</a></p>
<pre data-lang="typescript"><code>@Get()
findAll(@Res({ passthrough: true }) response: FastifyReply) {
  response.setCookie('key', 'value');
}</code></pre>
<blockquote>
<p><strong>Hint</strong>는 <code>@Req()</code> 및 <code>@Res()</code> 장식품을 <code>@nestjs/common</code> 패키지, <code>FastifyRequest</code> 및 <code>FastifyReply</code>에서 <code>fastify</code> 패키지로 가져갑니다.</p>
</blockquote>
`,
  en: `<p>An <strong>HTTP cookie</strong> is a small piece of data that the user's browser stores. Cookies were designed as a reliable mechanism for websites to remember stateful information. When the user visits the website again, the browser automatically sends the cookie with the request.</p>
<p>Starting with NestJS v12.1, Nest supports cookies out of the box. The same API works on every HTTP adapter (Express, Fastify, or your own adapter extending <code>AbstractHttpAdapter</code>), and no extra package is needed:</p>
<ul>
<li>the <code>@Cookies()</code> and <code>@SignedCookies()</code> parameter decorators read the cookies sent with the request</li>
<li>the HTTP adapter's <code>setCookie()</code> and <code>clearCookie()</code> methods write <code>Set-Cookie</code> response headers</li>
<li>the <code>cookies</code> application option enables signed cookies, with support for rotating secrets</li>
</ul>
<p>Applications that already use <code>cookie-parser</code> or <code>@fastify/cookie</code> keep working unchanged. See <a href="#/http/cookies#using-cookie-parser-or-fastifycookie">Using cookie-parser or @fastify/cookie</a> to learn how the two approaches interact.</p>
<h2 id="reading-cookies">Reading cookies</h2>
<p>Use the <code>@Cookies()</code> decorator to extract cookies from the incoming request. Pass a cookie name to extract a single cookie, or omit it to get all cookies as an object keyed by cookie name.</p>
<pre data-lang="typescript"><code>import { Controller, Cookies, Get } from '@nestjs/common';

@Controller('preferences')
export class PreferencesController {
  @Get()
  findAll(@Cookies() cookies: Record&lt;string, string&gt;) {
    return cookies;
  }

  @Get('theme')
  findTheme(@Cookies('theme') theme?: string) {
    return theme ?? 'light';
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Import the <code>@Cookies()</code> decorator from the <code>@nestjs/common</code> package.</p>
</blockquote>
<p>A named cookie that was not sent resolves to <code>undefined</code>. Nest parses the <code>Cookie</code> header only when a parameter asks for cookies, and at most once per request. Values are percent-decoded, and when the same name appears more than once, the first occurrence wins (browsers send the cookie with the most specific path first).</p>
<p>As with <code>@Query()</code> or <code>@Param()</code>, you can pass <a href="#/pipes">pipes</a> after the cookie name:</p>
<pre data-lang="typescript"><code>@Get('cart')
findCart(@Cookies('cartSize', ParseIntPipe) cartSize: number) {
  return { cartSize };
}</code></pre>
<p>With this in place, a <code>cartSize=abc</code> cookie results in a <code>400 Bad Request</code> response, and so does a missing cookie, unless you enable the pipe's <code>optional</code> option.</p>
<blockquote>
<p><strong>Hint</strong> Pipes receive cookie parameters with the <code>type</code> property of <code>ArgumentMetadata</code> set to <code>'custom'</code>. As a result, a global <code>ValidationPipe</code> skips them unless you enable its <code>validateCustomDecorators</code> option.</p>
</blockquote>
<blockquote>
<p><strong>Warning</strong> <code>@Cookies()</code> does not verify signatures. Its values come straight from the client and may have been tampered with, so read any value you need to trust with <code>@SignedCookies()</code> instead (see <a href="#/http/cookies#signing-cookies">Signing cookies</a>).</p>
</blockquote>
<h2 id="setting-and-clearing-cookies">Setting and clearing cookies</h2>
<p>Cookies are written through the HTTP adapter, which exposes two methods for this purpose:</p>
<ul>
<li><code>setCookie(response, name, value, options?)</code> appends a <code>Set-Cookie</code> header to the response</li>
<li><code>clearCookie(response, name, options?)</code> appends a <code>Set-Cookie</code> header that expires the cookie immediately</li>
</ul>
<p>Both methods take the native response object as their first argument. In a route handler, inject the <code>HttpAdapterHost</code> (see <a href="#/faq/http-adapter">HTTP adapter</a>) and get hold of the response object with the <code>@Res()</code> decorator, with its <code>passthrough</code> option enabled:</p>
<pre data-lang="typescript"><code>import { Body, Controller, Delete, Put, Res } from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';

@Controller('preferences')
export class PreferencesController {
  constructor(private readonly adapterHost: HttpAdapterHost) {}

  @Put('theme')
  setTheme(
    @Body('theme') theme: string,
    @Res({ passthrough: true }) res: unknown,
  ) {
    this.adapterHost.httpAdapter.setCookie(res, 'theme', theme, {
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 365, // one year, in seconds
    });
  }

  @Delete('theme')
  resetTheme(@Res({ passthrough: true }) res: unknown) {
    this.adapterHost.httpAdapter.clearCookie(res, 'theme');
  }
}</code></pre>
<blockquote>
<p><strong>Warning</strong> To leave the response handling logic to the framework, set the <code>passthrough</code> option to <code>true</code>, as shown above. See the <a href="#/controllers#library-specific-approach">library-specific approach</a> section of the Controllers chapter for details.</p>
</blockquote>
<p>The controller never needs to know the type of the response object: <code>setCookie()</code> accepts whatever the underlying platform provides (an Express <code>Response</code>, a <code>FastifyReply</code>, and so on), which keeps the code platform-agnostic. Each call appends its own <code>Set-Cookie</code> header, so all the cookies set while handling a request are sent, on every platform. Because these methods only need the response object, you can also call them from a guard or an interceptor, using <code>context.switchToHttp().getResponse()</code>.</p>
<blockquote>
<p><strong>Hint</strong> <code>setCookie()</code> and <code>clearCookie()</code> are optional members of the <code>HttpServer</code> interface. <code>AbstractHttpAdapter</code> implements them once, on top of its <code>appendHeader()</code> method, so every adapter that extends it (including <code>ExpressAdapter</code> and <code>FastifyAdapter</code>) supports them.</p>
</blockquote>
<p>The cookie value must be a string. It is always percent-encoded with <code>encodeURIComponent()</code> (and decoded again by <code>@Cookies()</code>), so any string is safe to store. Convert other types yourself, for example with <code>JSON.stringify()</code>.</p>
<p>The <code>options</code> argument (the <code>CookieSerializeOptions</code> interface, exported from <code>@nestjs/common</code>) accepts the following attributes:</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Description</th>
<th>Default</th>
</tr>
</thead>
<tbody><tr>
<td><code>path</code></td>
<td><code>Path</code> attribute.</td>
<td><code>'/'</code></td>
</tr>
<tr>
<td><code>domain</code></td>
<td><code>Domain</code> attribute. Must be a valid host name, optionally with a leading dot. When omitted, the cookie is host-only.</td>
<td>not set</td>
</tr>
<tr>
<td><code>maxAge</code></td>
<td><code>Max-Age</code> attribute, in <strong>seconds</strong>. Must be an integer.</td>
<td>not set</td>
</tr>
<tr>
<td><code>expires</code></td>
<td><code>Expires</code> attribute, as a <code>Date</code>. Browsers give precedence to <code>maxAge</code> when both are set.</td>
<td>not set</td>
</tr>
<tr>
<td><code>httpOnly</code></td>
<td><code>HttpOnly</code> attribute. Hides the cookie from client-side JavaScript.</td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>secure</code></td>
<td><code>Secure</code> attribute. The browser only sends the cookie over HTTPS.</td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>sameSite</code></td>
<td><code>SameSite</code> attribute: <code>'strict'</code>, <code>'lax'</code> or <code>'none'</code>. <code>'none'</code> requires <code>secure: true</code>.</td>
<td>not set</td>
</tr>
<tr>
<td><code>partitioned</code></td>
<td><code>Partitioned</code> attribute (CHIPS). Requires <code>secure: true</code>.</td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>priority</code></td>
<td><code>Priority</code> attribute (non-standard, honored by Chromium): <code>'low'</code>, <code>'medium'</code> or <code>'high'</code>.</td>
<td>not set</td>
</tr>
<tr>
<td><code>signed</code></td>
<td>Signs the value with the first configured secret. See <a href="#/http/cookies#signing-cookies">Signing cookies</a>.</td>
<td><code>false</code></td>
</tr>
</tbody></table>
<p>Apart from <code>path</code>, no attribute has a default value, <code>httpOnly</code> included, which matches the behavior of Express and <code>@fastify/cookie</code>. For cookies that carry credentials or session identifiers, set <code>httpOnly</code>, <code>secure</code> and <code>sameSite</code> explicitly.</p>
<blockquote>
<p><strong>Warning</strong> <code>maxAge</code> is expressed in <strong>seconds</strong>, as in RFC 6265 and <code>@fastify/cookie</code>. Express' <code>res.cookie()</code> method takes <code>maxAge</code> in <strong>milliseconds</strong>, so a value carried over from it unchanged makes the cookie live 1000 times longer. For one day, pass <code>60 * 60 * 24</code>.</p>
</blockquote>
<p><code>clearCookie()</code> writes an empty cookie with <code>Max-Age=0</code> and an <code>Expires</code> date in the past. Browsers only remove a cookie when the <code>path</code> and <code>domain</code> match the ones it was set with, so pass the same values to both methods. Since <code>path</code> defaults to <code>/</code> in both of them, <code>clearCookie(res, 'theme')</code> clears a cookie set with <code>setCookie(res, 'theme', value)</code>. The <code>maxAge</code>, <code>expires</code> and <code>signed</code> options are ignored by <code>clearCookie()</code>.</p>
<h2 id="signing-cookies">Signing cookies</h2>
<p>A signed cookie carries an HMAC signature next to its value, which lets the server detect whether the client tampered with it. To enable signing, pass a secret through the <code>cookies</code> option of the <code>NestFactory.create()</code> method:</p>
<pre data-lang="typescript"><code>// main.ts
const app = await NestFactory.create(AppModule, {
  cookies: {
    secret: process.env.COOKIE_SECRET,
  },
});</code></pre>
<p>Then, set cookies with the <code>signed</code> option and read them back with the <code>@SignedCookies()</code> decorator:</p>
<pre data-lang="typescript"><code>import {
  Body,
  Controller,
  Get,
  Post,
  Res,
  SignedCookies,
  UnauthorizedException,
} from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly adapterHost: HttpAdapterHost,
    private readonly authService: AuthService,
  ) {}

  @Post('login')
  async signIn(
    @Body() signInDto: SignInDto,
    @Res({ passthrough: true }) res: unknown,
  ) {
    const user = await this.authService.signIn(signInDto);
    this.adapterHost.httpAdapter.setCookie(res, 'uid', String(user.id), {
      signed: true,
      httpOnly: true,
      secure: true,
      sameSite: 'lax',
      maxAge: 60 * 60, // one hour, in seconds
    });
  }

  @Get('profile')
  getProfile(@SignedCookies('uid') userId?: string) {
    if (!userId) {
      throw new UnauthorizedException();
    }
    return this.authService.findProfile(userId);
  }

  @Post('logout')
  signOut(@Res({ passthrough: true }) res: unknown) {
    this.adapterHost.httpAdapter.clearCookie(res, 'uid');
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Import the <code>@SignedCookies()</code> decorator from the <code>@nestjs/common</code> package.</p>
</blockquote>
<p><code>@SignedCookies('uid')</code> resolves to the original, unsigned value when the signature verifies. When the cookie is missing, is not signed, was tampered with, or was signed with a secret that is not configured, it resolves to <code>undefined</code>. Called without a name, <code>@SignedCookies()</code> returns an object that contains only the cookies whose signature verifies. Like <code>@Cookies()</code>, it accepts pipes after the cookie name.</p>
<blockquote>
<p><strong>Warning</strong> A signature never expires. The server accepts a signed value for as long as its secret is configured: <code>maxAge</code> and <code>clearCookie()</code> only affect the browser, so a copied <code>uid</code> cookie still works after the user signs out. To end sessions on the server, store a random session ID in the cookie and keep the session, and its expiry, on the server.</p>
</blockquote>
<p>Signing fails loudly when no secret is configured: <code>setCookie()</code> with the <code>signed</code> option throws an error, and so does resolving a <code>@SignedCookies()</code> parameter (unless <code>cookie-parser</code> provides signed cookies, see <a href="#/http/cookies#using-cookie-parser-or-fastifycookie">below</a>), which results in a <code>500 Internal Server Error</code> response instead of every signed cookie silently reading as <code>undefined</code>. An empty secret (an empty string, an empty array, or an array with an empty entry) throws when the application is created.</p>
<blockquote>
<p><strong>Warning</strong> A <code>secret</code> that is <code>undefined</code>, for example because an environment variable is not set, counts as no secret at all. The application starts, and the error only surfaces when a request sets or reads a signed cookie. Validate your configuration at startup, for example as described in the <a href="#/application/configuration#schema-validation">Configuration</a> chapter.</p>
</blockquote>
<blockquote>
<p><strong>Warning</strong> Signing protects the integrity of a cookie, not its confidentiality: the value is stored in plain text, and the client can read it. Do not store sensitive data in a signed cookie. Also note that, as with the <code>cookie-signature</code> package, the cookie name is not part of the signed data, so a value signed for one cookie also verifies when the client sends it under another name. Because of this, don't sign values that the client chooses (such as a theme or a return URL) with the same secret as a cookie that identifies a user.</p>
</blockquote>
<h3 id="rotating-secrets">Rotating secrets</h3>
<p>To replace a secret without invalidating the cookies signed with it, pass an array of secrets. Nest signs new cookies with the first secret and verifies incoming cookies against all of them:</p>
<pre data-lang="typescript"><code>// main.ts
const app = await NestFactory.create(AppModule, {
  cookies: {
    // Signs with the first secret, verifies with all of them.
    secret: ['current-secret', 'previous-secret'],
  },
});</code></pre>
<p>To rotate, add the new secret at the beginning of the array, and remove the previous one once every cookie signed with it has expired. Signatures are compared in constant time, and against every secret, so the response time does not reveal which secret matched.</p>
<h3 id="signature-format">Signature format</h3>
<p>Nest signs cookies in the format of the <code>cookie-signature</code> package, which <code>cookie-parser</code> and <code>express-session</code> use as well: the <code>s:</code> prefix, followed by the value, a dot, and the HMAC-SHA256 digest of the value in base64, without padding. As a result:</p>
<ul>
<li>cookies signed with the same secret by Express (the <code>signed</code> option of <code>res.cookie()</code>), <code>cookie-parser</code> or <code>express-session</code> keep verifying after you move to the built-in API, and <code>cookie-parser</code> can verify cookies signed by Nest</li>
<li>values signed by <code>@fastify/cookie</code>, which omits the <code>s:</code> prefix, verify as well. The opposite direction does not work: the <code>unsignCookie()</code> method of <code>@fastify/cookie</code> cannot verify cookies signed by Nest, because of the <code>s:</code> prefix</li>
</ul>
<h2 id="invalid-names-and-attributes">Invalid names and attributes</h2>
<p><code>setCookie()</code> and <code>clearCookie()</code> reject invalid input instead of escaping it, so neither a cookie name nor an attribute can inject additional attributes or headers through <code>;</code>, CR or LF characters. They throw a <code>TypeError</code> when:</p>
<ul>
<li>the name is not a valid RFC 7230 token (for example, it contains spaces, <code>;</code>, <code>=</code> or control characters)</li>
<li><code>path</code> contains a <code>;</code>, or a character outside printable ASCII</li>
<li><code>domain</code> is not a valid host name (a leading dot is allowed)</li>
<li><code>maxAge</code> is not an integer, or <code>expires</code> is not a valid <code>Date</code></li>
<li><code>sameSite</code> or <code>priority</code> is not one of the allowed values</li>
<li><code>sameSite</code> is <code>'none'</code>, or <code>partitioned</code> is <code>true</code>, while <code>secure</code> is not <code>true</code>. Browsers silently drop such cookies, so Nest reports the mistake instead</li>
<li>the value is not a string</li>
</ul>
<p>The content of the value is never rejected: since it is percent-encoded, a <code>;</code>, CR or LF in a value becomes <code>%3B</code>, <code>%0D</code> or <code>%0A</code>.</p>
<p>These errors are not HTTP exceptions, so when one is thrown from a route handler, the client receives a <code>500 Internal Server Error</code> response. If a cookie name or an attribute comes from user input, validate it before calling <code>setCookie()</code>.</p>
<blockquote>
<p><strong>Hint</strong> Nest does not enforce the rules of the <code>__Host-</code> and <code>__Secure-</code> cookie name prefixes. If you use them, set the attributes they require yourself: <code>secure: true</code> for both, plus <code>path: '/'</code> and no <code>domain</code> for <code>__Host-</code>.</p>
</blockquote>
<h2 id="using-cookie-parser-or-fastifycookie">Using cookie-parser or @fastify/cookie</h2>
<p>Before the built-in support was available, reading cookies required the <code>cookie-parser</code> middleware (Express) or the <code>@fastify/cookie</code> plugin (Fastify). Applications that use them keep working, and the built-in decorators cooperate with them:</p>
<ul>
<li><code>@Cookies()</code> returns <code>req.cookies</code> as is whenever a middleware or plugin has populated it, and only parses the <code>Cookie</code> header itself otherwise. The behavior of that package therefore carries over. For example, <code>cookie-parser</code> moves signed cookies from <code>req.cookies</code> to <code>req.signedCookies</code> when it is given a secret, and turns <code>j:</code>-prefixed JSON cookies into objects.</li>
<li>When the <code>cookies.secret</code> application option is set, <code>@SignedCookies()</code> always verifies the raw <code>Cookie</code> header against the Nest secrets, and ignores <code>req.signedCookies</code>. Configure the same secret (or secrets) as your middleware, so that the cookies it signed keep verifying.</li>
<li>Without the <code>cookies.secret</code> option, <code>@SignedCookies()</code> falls back to the <code>req.signedCookies</code> object populated by <code>cookie-parser</code> (when it is given a secret), and treats the cookies it marked as invalid as missing. <code>@fastify/cookie</code> does not populate <code>req.signedCookies</code>, so on Fastify, <code>@SignedCookies()</code> requires the <code>cookies.secret</code> option.</li>
</ul>
<p>Nest never assigns <code>req.cookies</code> itself. If you remove <code>cookie-parser</code> or <code>@fastify/cookie</code>, replace any code that reads <code>request.cookies</code> (or calls <code>reply.setCookie()</code>) with the built-in decorators and adapter methods. Likewise, if your application defines its own <code>@Cookies()</code> decorator with <code>createParamDecorator()</code>, you can replace it with the built-in one. When you replace <code>res.cookie()</code> calls with <code>setCookie()</code>, remember to convert <code>maxAge</code> from milliseconds to seconds.</p>
<h3 id="express-cookie-parser">Express (cookie-parser)</h3>
<p>First, install the <a href="https://github.com/expressjs/cookie-parser">cookie-parser</a> package (and its types, for TypeScript users):</p>
<pre data-lang="shell"><code>$ npm i cookie-parser
$ npm i -D @types/cookie-parser</code></pre>
<p>Once the installation is complete, apply the <code>cookie-parser</code> middleware globally (for example, in your <code>main.ts</code> file):</p>
<pre data-lang="typescript"><code>import cookieParser from 'cookie-parser';
// somewhere in your initialization file
app.use(cookieParser('my-secret'));</code></pre>
<p>The first argument is an optional secret (or an array of secrets) used to verify signed cookies. The middleware parses the <code>Cookie</code> header and exposes the cookies as <code>req.cookies</code> and, if a secret was provided, the verified signed cookies as <code>req.signedCookies</code> (a signed cookie that fails verification has the value <code>false</code>). See the <a href="https://github.com/expressjs/cookie-parser">cookie-parser repository</a> for the other options.</p>
<p>With this in place, you can read cookies with the <code>@Cookies()</code> and <code>@SignedCookies()</code> decorators, or from the request object:</p>
<pre data-lang="typescript"><code>@Get()
findAll(@Req() request: Request) {
  console.log(request.cookies); // or "request.cookies['cookieKey']"
  // or console.log(request.signedCookies);
}</code></pre>
<p>To attach a cookie to an outgoing response, use the adapter's <code>setCookie()</code> method or the <code>Response#cookie()</code> method:</p>
<pre data-lang="typescript"><code>@Get()
findAll(@Res({ passthrough: true }) response: Response) {
  response.cookie('key', 'value');
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Import the <code>@Req()</code> and <code>@Res()</code> decorators from the <code>@nestjs/common</code> package, and <code>Request</code> and <code>Response</code> from the <code>express</code> package.</p>
</blockquote>
<h3 id="fastify-fastifycookie">Fastify (@fastify/cookie)</h3>
<p>First, install the required package:</p>
<pre data-lang="shell"><code>$ npm i @fastify/cookie</code></pre>
<p>Once the installation is complete, register the <code>@fastify/cookie</code> plugin:</p>
<pre data-lang="typescript"><code>import fastifyCookie from '@fastify/cookie';

// somewhere in your initialization file
const app = await NestFactory.create&lt;NestFastifyApplication&gt;(AppModule, new FastifyAdapter());
await app.register(fastifyCookie, {
  secret: 'my-secret', // for cookies signature
});</code></pre>
<p>With this in place, you can read cookies with the <code>@Cookies()</code> decorator, or from the request object:</p>
<pre data-lang="typescript"><code>@Get()
findAll(@Req() request: FastifyRequest) {
  console.log(request.cookies); // or "request.cookies['cookieKey']"
}</code></pre>
<p>To attach a cookie to an outgoing response, use the adapter's <code>setCookie()</code> method or the <code>FastifyReply#setCookie()</code> method (see the <a href="https://github.com/fastify/fastify-cookie#sending">@fastify/cookie documentation on sending cookies</a>):</p>
<pre data-lang="typescript"><code>@Get()
findAll(@Res({ passthrough: true }) response: FastifyReply) {
  response.setCookie('key', 'value');
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Import the <code>@Req()</code> and <code>@Res()</code> decorators from the <code>@nestjs/common</code> package, and <code>FastifyRequest</code> and <code>FastifyReply</code> from the <code>fastify</code> package.</p>
</blockquote>
`
})
