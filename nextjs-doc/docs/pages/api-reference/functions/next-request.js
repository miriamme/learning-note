registerDocument("/docs/pages/api-reference/functions/next-request", {
  ko: `<p>NextRequest는 추가 편의 방법로 웹 요청 API를 확장합니다. <a href="https://developer.mozilla.org/docs/Web/API/Request">↗ Web Request API</a></p>
<h2 id="cookies"><code>cookies</code></h2>
<p>요청의 <a href="https://developer.mozilla.org/docs/Web/HTTP/Headers/Set-Cookie">Set-Cookie</a> 헤더를 읽거나 mutate.</p>
<h3 id="setname-value"><code>set(name, value)</code></h3>
<p>이름, 요청에 주어진 값으로 쿠키를 설정합니다.</p>
<pre data-lang="ts"><code>// Given incoming request /home
// Set a cookie to hide the banner
// request will have a \`Set-Cookie:show-banner=false;path=/home\` header
request.cookies.set('show-banner', 'false')</code></pre>
<h3 id="getname"><code>get(name)</code></h3>
<p>쿠키 이름을 부여하면 쿠키의 가치를 반환합니다. 쿠키가 발견되지 않은 경우 <code>undefined</code>은 반환됩니다. 여러 쿠키가 발견되면 첫 번째는 반환됩니다.</p>
<pre data-lang="ts"><code>// Given incoming request /home
// { name: 'show-banner', value: 'false', Path: '/home' }
request.cookies.get('show-banner')</code></pre>
<h3 id="getall"><code>getAll()</code></h3>
<p>쿠키 이름을 주기, 쿠키의 값을 반환합니다. 이름이 부여되지 않은 경우, 요청에 모든 쿠키를 반환합니다.</p>
<pre data-lang="ts"><code>// Given incoming request /home
// [
//   { name: 'experiments', value: 'new-pricing-page', Path: '/home' },
//   { name: 'experiments', value: 'winter-launch', Path: '/home' },
// ]
request.cookies.getAll('experiments')
// Alternatively, get all cookies for the request
request.cookies.getAll()</code></pre>
<h3 id="deletename"><code>delete(name)</code></h3>
<p>쿠키 이름을 부여, 요청에서 쿠키를 삭제.</p>
<pre data-lang="ts"><code>// Returns true for deleted, false is nothing is deleted
request.cookies.delete('experiments')</code></pre>
<h3 id="hasname"><code>has(name)</code></h3>
<p>쿠키 이름, <code>true</code>을 반환하면 쿠키가 요청에 존재합니다.</p>
<pre data-lang="ts"><code>// Returns true if cookie exists, false if it does not
request.cookies.has('experiments')</code></pre>
<h3 id="clear"><code>clear()</code></h3>
<p>요청에서 모든 쿠키를 제거하십시오.</p>
<pre data-lang="ts"><code>request.cookies.clear()</code></pre>
<h2 id="nexturl"><code>nextUrl</code></h2>
<p>다음을 포함한 추가 편의 방법을 가진 기본 <a href="https://developer.mozilla.org/docs/Web/API/URL">URL</a> API를 확장합니다.js 특정 속성.</p>
<pre data-lang="ts"><code>// Given a request to /home, pathname is /home
request.nextUrl.pathname
// Given a request to /home?name=lee, searchParams is { 'name': 'lee' }
request.nextUrl.searchParams</code></pre>
<p>다음 옵션은 다음과 같습니다.</p>
<table>
<thead>
<tr>
<th>(주)제이</th>
<th>타입</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>basePath</code></td>
<td><code>string</code></td>
<td>URL의 기본 경로. <a href="#/docs/pages/api-reference/config/next-config-js/basePath">↗ base path</a></td>
</tr>
<tr>
<td><code>buildId</code></td>
<td><code>string</code> | <code>undefined</code> _ 테크밸리 주식회사</td>
<td>Next.js 애플리케이션의 빌드 식별자. 사용자 정의 할 수 있습니다. <a href="#/docs/pages/api-reference/config/next-config-js/generateBuildId">↗ customized</a></td>
</tr>
<tr>
<td><code>defaultLocale</code></td>
<td><code>string</code> | <code>undefined</code> _ 테크밸리 주식회사</td>
<td>국제화의 기본 locale. <a href="#/docs/pages/guides/internationalization">↗ internationalization</a></td>
</tr>
<tr>
<td><code>domainLocale</code></td>
<td></td>
<td></td>
</tr>
<tr>
<td>- <code>defaultLocale</code></td>
<td><code>string</code></td>
<td>도메인 내의 기본 locale.</td>
</tr>
<tr>
<td>- <code>domain</code></td>
<td><code>string</code></td>
<td>특정한 locale와 관련있는 도메인.</td>
</tr>
<tr>
<td>- <code>http</code></td>
<td><code>boolean</code> | <code>undefined</code> _ 테크밸리 주식회사</td>
<td>도메인이 HTTP를 사용하는 경우 표시한다.</td>
</tr>
<tr>
<td><code>locales</code></td>
<td><code>string[]</code> | <code>undefined</code> _ 테크밸리 주식회사</td>
<td>사용 가능한 현지의 배열.</td>
</tr>
<tr>
<td><code>locale</code></td>
<td><code>string</code> | <code>undefined</code> _ 테크밸리 주식회사</td>
<td>현재 활동 중인 지역.</td>
</tr>
<tr>
<td><code>url</code></td>
<td><code>URL</code></td>
<td>URL 객체.</td>
</tr>
</tbody></table>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v15.0.0</code></td>
<td><code>ip</code> 및 <code>geo</code> 제거.</td>
</tr>
</tbody></table>
`,
  en: `<p>NextRequest extends the <a href="https://developer.mozilla.org/docs/Web/API/Request">Web Request API</a> with additional convenience methods.</p>
<h2 id="cookies"><code>cookies</code></h2>
<p>Read or mutate the <a href="https://developer.mozilla.org/docs/Web/HTTP/Headers/Set-Cookie"><code>Set-Cookie</code></a> header of the request.</p>
<h3 id="setname-value"><code>set(name, value)</code></h3>
<p>Given a name, set a cookie with the given value on the request.</p>
<pre data-lang="ts"><code>// Given incoming request /home
// Set a cookie to hide the banner
// request will have a \`Set-Cookie:show-banner=false;path=/home\` header
request.cookies.set('show-banner', 'false')</code></pre>
<h3 id="getname"><code>get(name)</code></h3>
<p>Given a cookie name, return the value of the cookie. If the cookie is not found, <code>undefined</code> is returned. If multiple cookies are found, the first one is returned.</p>
<pre data-lang="ts"><code>// Given incoming request /home
// { name: 'show-banner', value: 'false', Path: '/home' }
request.cookies.get('show-banner')</code></pre>
<h3 id="getall"><code>getAll()</code></h3>
<p>Given a cookie name, return the values of the cookie. If no name is given, return all cookies on the request.</p>
<pre data-lang="ts"><code>// Given incoming request /home
// [
//   { name: 'experiments', value: 'new-pricing-page', Path: '/home' },
//   { name: 'experiments', value: 'winter-launch', Path: '/home' },
// ]
request.cookies.getAll('experiments')
// Alternatively, get all cookies for the request
request.cookies.getAll()</code></pre>
<h3 id="deletename"><code>delete(name)</code></h3>
<p>Given a cookie name, delete the cookie from the request.</p>
<pre data-lang="ts"><code>// Returns true for deleted, false is nothing is deleted
request.cookies.delete('experiments')</code></pre>
<h3 id="hasname"><code>has(name)</code></h3>
<p>Given a cookie name, return <code>true</code> if the cookie exists on the request.</p>
<pre data-lang="ts"><code>// Returns true if cookie exists, false if it does not
request.cookies.has('experiments')</code></pre>
<h3 id="clear"><code>clear()</code></h3>
<p>Remove all cookies from the request.</p>
<pre data-lang="ts"><code>request.cookies.clear()</code></pre>
<h2 id="nexturl"><code>nextUrl</code></h2>
<p>Extends the native <a href="https://developer.mozilla.org/docs/Web/API/URL"><code>URL</code></a> API with additional convenience methods, including Next.js specific properties.</p>
<pre data-lang="ts"><code>// Given a request to /home, pathname is /home
request.nextUrl.pathname
// Given a request to /home?name=lee, searchParams is { 'name': 'lee' }
request.nextUrl.searchParams</code></pre>
<p>The following options are available:</p>
<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>basePath</code></td>
<td><code>string</code></td>
<td>The <a href="#/docs/pages/api-reference/config/next-config-js/basePath">base path</a> of the URL.</td>
</tr>
<tr>
<td><code>buildId</code></td>
<td><code>string</code> | <code>undefined</code></td>
<td>The build identifier of the Next.js application. Can be <a href="#/docs/pages/api-reference/config/next-config-js/generateBuildId">customized</a>.</td>
</tr>
<tr>
<td><code>defaultLocale</code></td>
<td><code>string</code> | <code>undefined</code></td>
<td>The default locale for <a href="#/docs/pages/guides/internationalization">internationalization</a>.</td>
</tr>
<tr>
<td><code>domainLocale</code></td>
<td></td>
<td></td>
</tr>
<tr>
<td>- <code>defaultLocale</code></td>
<td><code>string</code></td>
<td>The default locale within a domain.</td>
</tr>
<tr>
<td>- <code>domain</code></td>
<td><code>string</code></td>
<td>The domain associated with a specific locale.</td>
</tr>
<tr>
<td>- <code>http</code></td>
<td><code>boolean</code> | <code>undefined</code></td>
<td>Indicates if the domain is using HTTP.</td>
</tr>
<tr>
<td><code>locales</code></td>
<td><code>string[]</code> | <code>undefined</code></td>
<td>An array of available locales.</td>
</tr>
<tr>
<td><code>locale</code></td>
<td><code>string</code> | <code>undefined</code></td>
<td>The currently active locale.</td>
</tr>
<tr>
<td><code>url</code></td>
<td><code>URL</code></td>
<td>The URL object.</td>
</tr>
</tbody></table>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v15.0.0</code></td>
<td><code>ip</code> and <code>geo</code> removed.</td>
</tr>
</tbody></table>
`
})
