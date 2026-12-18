registerDocument("/openapi/security", {
  ko: `<p>특정 작업 용도를 정의하려면 <code>@ApiSecurity()</code> 데코레이터를 적용합니다.</p>
<pre data-lang="typescript"><code>@ApiSecurity('basic')
@Controller('cats')
export class CatsController {}</code></pre>
<p>애플리케이션을 실행하기 전에, <code>DocumentBuilder</code>을 사용하여 기본 문서에 보안 정의를 추가하십시오.</p>
<pre data-lang="typescript"><code>const options = new DocumentBuilder().addSecurity('basic', {
  type: 'http',
  scheme: 'basic',
});</code></pre>
<p>가장 인기있는 인증 기술 (예 : <code>basic</code> 및 <code>bearer</code>)는 내장되어 있으므로 위의 표시된대로 보안 메커니즘을 수동으로 정의 할 필요가 없습니다.</p>
<h2 id="basic-authentication">Basic 인증</h2>
<p>기본 인증을 활성화하려면 <code>@ApiBasicAuth()</code>을 사용하십시오.</p>
<pre data-lang="typescript"><code>@ApiBasicAuth()
@Controller('cats')
export class CatsController {}</code></pre>
<p>애플리케이션을 실행하기 전에, <code>DocumentBuilder</code>을 사용하여 기본 문서에 보안 정의를 추가하십시오.</p>
<pre data-lang="typescript"><code>const options = new DocumentBuilder().addBasicAuth();</code></pre>
<h2 id="bearer-authentication">Bearer 인증</h2>
<p>bearer 인증 활성화하려면 <code>@ApiBearerAuth()</code>을 사용하십시오.</p>
<pre data-lang="typescript"><code>@ApiBearerAuth()
@Controller('cats')
export class CatsController {}</code></pre>
<p>애플리케이션을 실행하기 전에, <code>DocumentBuilder</code>을 사용하여 기본 문서에 보안 정의를 추가하십시오.</p>
<pre data-lang="typescript"><code>const options = new DocumentBuilder().addBearerAuth();</code></pre>
<h2 id="oauth2-authentication">OAuth2 인증</h2>
<p>OAuth2를 활성화하려면 <code>@ApiOAuth2()</code>을 사용하십시오.</p>
<pre data-lang="typescript"><code>@ApiOAuth2(['pets:write'])
@Controller('cats')
export class CatsController {}</code></pre>
<p>애플리케이션을 실행하기 전에, <code>DocumentBuilder</code>을 사용하여 기본 문서에 보안 정의를 추가하십시오.</p>
<pre data-lang="typescript"><code>const options = new DocumentBuilder().addOAuth2();</code></pre>
<h2 id="cookie-authentication">쿠키 인증 설명.</h2>
<p>쿠키 인증 활성화를 위해 <code>@ApiCookieAuth()</code>을 사용합니다.</p>
<pre data-lang="typescript"><code>@ApiCookieAuth()
@Controller('cats')
export class CatsController {}</code></pre>
<p>애플리케이션을 실행하기 전에, <code>DocumentBuilder</code>을 사용하여 기본 문서에 보안 정의를 추가하십시오.</p>
<pre data-lang="typescript"><code>const options = new DocumentBuilder().addCookieAuth('optional-session-id');</code></pre>
`,
  en: `<p>To define which security mechanisms a specific operation uses, apply the <code>@ApiSecurity()</code> decorator:</p>
<pre data-lang="typescript"><code>@ApiSecurity('basic')
@Controller('cats')
export class CatsController {}</code></pre>
<p>Before you run your application, add the security definition to your base document using <code>DocumentBuilder</code>:</p>
<pre data-lang="typescript"><code>const options = new DocumentBuilder().addSecurity('basic', {
  type: 'http',
  scheme: 'basic',
});</code></pre>
<p>The most popular authentication techniques (e.g., <code>basic</code> and <code>bearer</code>) are built in, so you don't have to define their security mechanisms manually as shown above.</p>
<h2 id="basic-authentication">Basic authentication</h2>
<p>To enable basic authentication, use <code>@ApiBasicAuth()</code>:</p>
<pre data-lang="typescript"><code>@ApiBasicAuth()
@Controller('cats')
export class CatsController {}</code></pre>
<p>Before you run your application, add the security definition to your base document using <code>DocumentBuilder</code>:</p>
<pre data-lang="typescript"><code>const options = new DocumentBuilder().addBasicAuth();</code></pre>
<h2 id="bearer-authentication">Bearer authentication</h2>
<p>To enable bearer authentication, use <code>@ApiBearerAuth()</code>:</p>
<pre data-lang="typescript"><code>@ApiBearerAuth()
@Controller('cats')
export class CatsController {}</code></pre>
<p>Before you run your application, add the security definition to your base document using <code>DocumentBuilder</code>:</p>
<pre data-lang="typescript"><code>const options = new DocumentBuilder().addBearerAuth();</code></pre>
<h2 id="oauth2-authentication">OAuth2 authentication</h2>
<p>To enable OAuth2, use <code>@ApiOAuth2()</code>:</p>
<pre data-lang="typescript"><code>@ApiOAuth2(['pets:write'])
@Controller('cats')
export class CatsController {}</code></pre>
<p>Before you run your application, add the security definition to your base document using <code>DocumentBuilder</code>:</p>
<pre data-lang="typescript"><code>const options = new DocumentBuilder().addOAuth2();</code></pre>
<h2 id="cookie-authentication">Cookie authentication</h2>
<p>To enable cookie authentication, use <code>@ApiCookieAuth()</code>:</p>
<pre data-lang="typescript"><code>@ApiCookieAuth()
@Controller('cats')
export class CatsController {}</code></pre>
<p>Before you run your application, add the security definition to your base document using <code>DocumentBuilder</code>:</p>
<pre data-lang="typescript"><code>const options = new DocumentBuilder().addCookieAuth('optional-session-id');</code></pre>
`
})
