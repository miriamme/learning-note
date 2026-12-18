registerDocument("/docs/pages/api-reference/edge", {
  ko: `<p>Next.js에는 두 개의 서버 실행 시간이있어 애플리케이션에 사용할 수 있습니다.</p>
<ul>
<li>Node.js Runtime (default)는 Node.js API에 접근하고 애플리케이션 렌더링에 사용됩니다.</li>
<li><a href="#/docs/app/api-reference/file-conventions/proxy">Proxy</a>에서 사용되는 API의 더 제한된 세트를 포함하는 Edge Runtime. <a href="#/docs/pages/api-reference/edge#reference">↗ set of APIs</a></li>
</ul>
<h2 id="caveats">동굴</h2>
<ul>
<li>Edge Runtime은 모든 Node.js API를 지원하지 않습니다. 일부 패키지는 예상대로 작동하지 않을 수 있습니다.</li>
<li>Edge Runtime은 Incremental Static Regeneration (ISR)를 지원하지 않습니다.</li>
<li>모두 runtimes는 배포 어댑터에 따라 스트리밍을 지원할 수 있습니다. <a href="#/docs/app/api-reference/file-conventions/loading">↗ streaming</a></li>
</ul>
<h2 id="reference">레퍼런스</h2>
<p>Edge Runtime은 다음 API를 지원합니다.</p>
<h3 id="network-apis">Network API</h3>
<table>
<thead>
<tr>
<th>API</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/Blob"><code>Blob</code></a></td>
<td>Represents a blob</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/Fetch_API"><code>fetch</code></a></td>
<td>리소스를 Fetches에</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/FetchEvent"><code>FetchEvent</code></a></td>
<td>fetch 이벤트를 나타냅니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/File"><code>File</code></a></td>
<td>Represents 파일</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/FormData"><code>FormData</code></a></td>
<td>Represents 양식 데이터</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/Headers"><code>Headers</code></a></td>
<td>Represents HTTP 헤더</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/Request"><code>Request</code></a></td>
<td>HTTP 요청을 대표한다</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/Response"><code>Response</code></a></td>
<td>HTTP 응답을 나타냅니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/URLSearchParams"><code>URLSearchParams</code></a></td>
<td>Represents URL 검색 매개 변수</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/WebSocket"><code>WebSocket</code></a></td>
<td>웹 소켓 연결을 대표합니다.</td>
</tr>
</tbody></table>
<h3 id="encoding-apis">Encoding APIs</h3>
<table>
<thead>
<tr>
<th>API</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><a href="https://developer.mozilla.org/en-US/docs/Web/API/atob"><code>atob</code></a></td>
<td>base-64 인코딩 문자열</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/en-US/docs/Web/API/btoa"><code>btoa</code></a></td>
<td>base-64에 문자열을 인코딩</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/TextDecoder"><code>TextDecoder</code></a></td>
<td>Uint8Array를 문자열로 구분합니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/TextDecoderStream"><code>TextDecoderStream</code></a></td>
<td>스트림에 대한 Chainable 디코더</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/TextEncoder"><code>TextEncoder</code></a></td>
<td>Uint8Array로 문자열을 인코딩합니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/TextEncoderStream"><code>TextEncoderStream</code></a></td>
<td>스트림에 대한 Chainable encoder</td>
</tr>
</tbody></table>
<h3 id="stream-apis">Stream APIs</h3>
<table>
<thead>
<tr>
<th>API</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/ReadableStream"><code>ReadableStream</code></a></td>
<td>Represents a readable stream</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/ReadableStreamBYOBReader"><code>ReadableStreamBYOBReader</code></a></td>
<td>ReadableStream의 리더를 대표합니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/ReadableStreamDefaultReader"><code>ReadableStreamDefaultReader</code></a></td>
<td>ReadableStream의 리더를 대표합니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/TransformStream"><code>TransformStream</code></a></td>
<td>변환 스트림을 대표합니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/WritableStream"><code>WritableStream</code></a></td>
<td>릴랙트 스트림을 대표합니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/WritableStreamDefaultWriter"><code>WritableStreamDefaultWriter</code></a></td>
<td>WritableStream의 작가를 대표합니다.</td>
</tr>
</tbody></table>
<h3 id="crypto-apis">Crypto APIs</h3>
<table>
<thead>
<tr>
<th>API</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/Window/crypto"><code>crypto</code></a></td>
<td>플랫폼의 암호화 기능에 대한 액세스를 제공합니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/CryptoKey"><code>CryptoKey</code></a></td>
<td>암호화 키</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/SubtleCrypto"><code>SubtleCrypto</code></a></td>
<td>해싱, 서명, 암호화 또는 해독과 같은 일반적인 암호화 원시법에 대한 액세스를 제공합니다.</td>
</tr>
</tbody></table>
<h3 id="web-standard-apis">Web Standard APIs</h3>
<table>
<thead>
<tr>
<th>API</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/AbortController"><code>AbortController</code></a></td>
<td>원하는대로 하나 이상의 DOM 요청을 구할 수 있습니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array"><code>Array</code></a></td>
<td>값의 배열을 나타냅니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer"><code>ArrayBuffer</code></a></td>
<td>일반, 고정 길이의 원료 바이너리 데이터 버퍼를 나타냅니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Atomics"><code>Atomics</code></a></td>
<td>정적 방법으로 atomic 작업을 제공합니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/BigInt"><code>BigInt</code></a></td>
<td>전체적인 수를 arbitrary 정밀도로 표현합니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/BigInt64Array"><code>BigInt64Array</code></a></td>
<td>64비트의 형식 배열을 호출합니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/BigUint64Array"><code>BigUint64Array</code></a></td>
<td>64비트의 정수형 배열을 나타냅니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Boolean"><code>Boolean</code></a></td>
<td>논리적 인 존재를 대표하고 두 가지 값을 가질 수 있습니다 : <code>true</code> 및 <code>false</code></td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/WindowOrWorkerGlobalScope/clearInterval"><code>clearInterval</code></a></td>
<td><code>setInterval()</code>로 호출하여 이전에 설립 된 반복 동작을 취소</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/WindowOrWorkerGlobalScope/clearTimeout"><code>clearTimeout</code></a></td>
<td><code>setTimeout()</code>로 호출하여 이전에 설립 된 반복 동작을 취소</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/Console"><code>console</code></a></td>
<td>브라우저의 디버깅 콘솔에 대한 액세스 제공</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/DataView"><code>DataView</code></a></td>
<td><code>ArrayBuffer</code>의 일반적인 전망</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Date"><code>Date</code></a></td>
<td>플랫폼 의존 형식의 시간에 한 순간을 나타냅니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/decodeURI"><code>decodeURI</code></a></td>
<td><code>encodeURI</code> 또는 유사한 일상에서 이전에 생성 한 Uniform Resource Identifier (URI)를 해독하십시오.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/decodeURIComponent"><code>decodeURIComponent</code></a></td>
<td><code>encodeURIComponent</code> 또는 유사한 일상에서 이전에 생성 한 Uniform Resource Identifier (URI) 컴포넌트를 디코딩합니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/DOMException"><code>DOMException</code></a></td>
<td>DOM에서 발생하는 오류를 나타냅니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/encodeURI"><code>encodeURI</code></a></td>
<td>캐릭터의 각 인스턴스를 1, 2, 3, 4개의 스텝 스텝으로 교체하여 UTF-8 인코딩을 나타내는 획일한 리소스 식별자(URI)를 인코딩합니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/encodeURIComponent"><code>encodeURIComponent</code></a></td>
<td>캐릭터의 각 인스턴스를 1, 2, 3, 4개의 스텝 스텝 스텝으로 교체하여 UTF-8 인코딩을 나타내는 획일한 리소스 식별자(URI) 컴포넌트를 인코딩합니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error"><code>Error</code></a></td>
<td>의문을 실행하거나 속성에 접근하려고 할 때 오류를 나타냅니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/EvalError"><code>EvalError</code></a></td>
<td>글로벌 기능 <code>eval()</code>에 대한 오류를 나타냅니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Float32Array"><code>Float32Array</code></a></td>
<td>32비트 부동점 번호의 유형 배열을 나타냅니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Float64Array"><code>Float64Array</code></a></td>
<td>64비트 부동점 번호의 유형 배열을 나타냅니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Function"><code>Function</code></a></td>
<td>Represents 함수</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Infinity"><code>Infinity</code></a></td>
<td>수학적 인 Infinity 가치를 대표합니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Int8Array"><code>Int8Array</code></a></td>
<td>8비트의 타입 배열을 호출합니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Int16Array"><code>Int16Array</code></a></td>
<td>16비트의 타입 배열을 대표한다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Int32Array"><code>Int32Array</code></a></td>
<td>integers에 서명된 32비트의 유형 배열을 대표합니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Intl"><code>Intl</code></a></td>
<td>국제화 및 현지화 기능에 대한 접근</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/isFinite"><code>isFinite</code></a></td>
<td>값이 finite 숫자인지 결정</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/isNaN"><code>isNaN</code></a></td>
<td>값이 <code>NaN</code>인지 또는 아닙니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/JSON"><code>JSON</code></a></td>
<td>JavaScript 값을 JSON 형식으로 변환하는 기능을 제공합니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Map"><code>Map</code></a></td>
<td>각 값이 한 번만 발생할 수 있는 값의 수집을 나타냅니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Math"><code>Math</code></a></td>
<td>수학 함수와 상수에 대한 접근</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Number"><code>Number</code></a></td>
<td>숫자 값 대표</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object"><code>Object</code></a></td>
<td>모든 JavaScript 객체의 기초인 객체를 나타냅니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/parseFloat"><code>parseFloat</code></a></td>
<td>문자열 인수를 파고 부동점 번호를 반환합니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/parseInt"><code>parseInt</code></a></td>
<td>문자열 인수를 파고 지정된 radix의 정수를 반환합니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>Promise</code></a></td>
<td>비동기 작동의 eventual Complete (또는 실패)를 대표하고 그 결과 값</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Proxy">프록시</a></td>
<td>기본 작업에 대한 사용자 정의 행동을 정의하는 데 사용되는 객체를 나타냅니다 (예 : 속성 조회, 할당, enumeration, 함수 invocation 등)</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/queueMicrotask"><code>queueMicrotask</code></a></td>
<td>실행할 마이크로트스크</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RangeError"><code>RangeError</code></a></td>
<td>값이 설정 또는 허용 값의 범위에 있지 않을 때 오류를 나타냅니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/ReferenceError"><code>ReferenceError</code></a></td>
<td>비-existent 변수가 참조될 때 오류를 나타냅니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Reflect"><code>Reflect</code></a></td>
<td>interceptable JavaScript 작업에 대한 방법을 제공합니다</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp"><code>RegExp</code></a></td>
<td>정규 표현식을 대표하여 캐릭터의 조합을 일치시킬 수 있습니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Set"><code>Set</code></a></td>
<td>각 값이 한 번만 발생할 수 있는 값의 수집을 나타냅니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/setInterval"><code>setInterval</code></a></td>
<td>반복적으로 함수를 호출, 각 호출 사이에 고정 시간 지연</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/setTimeout"><code>setTimeout</code></a></td>
<td>함수를 호출하거나 밀리 초의 지정된 수 이후에 표현을 평가합니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer"><code>SharedArrayBuffer</code></a></td>
<td>일반, 고정 길이의 원료 바이너리 데이터 버퍼를 나타냅니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String"><code>String</code></a></td>
<td>문자의 순서</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/Web_Workers_API/Structured_clone_algorithm"><code>structuredClone</code></a></td>
<td>값을 넓히는</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Symbol"><code>Symbol</code></a></td>
<td>객체 속성의 키로 사용되는 고유하고 immutable 데이터 유형</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/SyntaxError"><code>SyntaxError</code></a></td>
<td>구문을 구문하기 위해 오류를 나타냅니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/TypeError"><code>TypeError</code></a></td>
<td>값이 예상되지 않은 경우 오류를 나타냅니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array"><code>Uint8Array</code></a></td>
<td>8비트의 정수형 배열을 나타냅니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Uint8ClampedArray"><code>Uint8ClampedArray</code></a></td>
<td>0-255에 클램프된 8비트 무신호 정수의 타입 배열을 나타냅니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Uint32Array"><code>Uint32Array</code></a></td>
<td>32비트의 정수형 배열을 나타냅니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/URIError"><code>URIError</code></a></td>
<td>글로벌 URI 처리 기능이 잘못 된 경우 오류를 나타냅니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/URL"><code>URL</code></a></td>
<td>오브젝트 URL을 생성하는 데 사용되는 정적 방법을 제공하는 객체를 나타냅니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/URLPattern"><code>URLPattern</code></a></td>
<td>URL 패턴을 나타냅니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/URLSearchParams"><code>URLSearchParams</code></a></td>
<td>key/value 쌍의 수집을 대표합니다</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/WeakMap"><code>WeakMap</code></a></td>
<td>키가 약하게 참조되는 키/값 쌍의 컬렉션을 나타냅니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/WeakSet"><code>WeakSet</code></a></td>
<td>각 객체가 한 번만 발생할 수 있는 개체의 컬렉션을 나타냅니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/WebAssembly"><code>WebAssembly</code></a></td>
<td>WebAssembly에 대한 액세스 제공</td>
</tr>
</tbody></table>
<h3 id="nextjs-specific-polyfills">Next.js 특정 폴리필</h3>
<ul>
<li><a href="https://nodejs.org/api/async_context.html#class-asynclocalstorage"><code>AsyncLocalStorage</code></a></li>
</ul>
<h3 id="environment-variables">환경 변수</h3>
<p><code>process.env</code>을 사용하여 <code>next dev</code> 및 <code>next build</code> 모두 <a href="#/docs/app/guides/environment-variables">환경 변수</a>에 액세스 할 수 있습니다.</p>
<h3 id="unsupported-apis">지원되지 않은 API</h3>
<p>Edge Runtime은 다음과 같은 제한이 있습니다.</p>
<ul>
<li>Native Node.js APIs는 지원되지 않습니다. 예를 들어, filesystem에 읽거나 쓰기할 수 없습니다.</li>
<li><code>node_modules</code>은 ES 모듈을 구현하고 native Node.js API를 사용하지 않는 한 긴 사용 가능</li>
<li><code>require</code>을 직접 호출하면 허용되지 않습니다. 대신 ES 모듈을 사용하십시오.</li>
</ul>
<p>다음 JavaScript 언어 기능은 비활성화되어 있으며, 작동하지 않습니다.</p>
<table>
<thead>
<tr>
<th>API</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/eval"><code>eval</code></a></td>
<td>문자열로 표현된 JavaScript 코드</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Function"><code>new Function(evalString)</code></a></td>
<td>인수로 제공되는 코드와 새로운 기능을 만듭니다.</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/WebAssembly/compile"><code>WebAssembly.compile</code></a></td>
<td>버퍼 소스에서 WebAssembly 모듈을 컴파일</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/WebAssembly/instantiate"><code>WebAssembly.instantiate</code></a></td>
<td>Compiles 및 버퍼 소스에서 WebAssembly 모듈을 즉시 구현</td>
</tr>
</tbody></table>
<p>드문 경우, 코드를 포함할 수 있습니다 (또는 가져오기) 일부 동적 코드 평가 문은 실행 시간에 도달 할 수 없으며 나무 쿨링에 의해 제거 될 수 없습니다. 프록시 설정으로 특정 파일을 허용하는 체크를 편안하게 할 수 있습니다.</p>
<pre data-lang='ts title="proxy.ts"'><code>export const config = {
  unstable_allowDynamic: [
    // allows a single file
    '/lib/utilities.js',
    // use a glob to allow anything in the function-bind 3rd party module
    '**/node_modules/function-bind/**',
  ],
}</code></pre>
<p><code>unstable_allowDynamic</code>은 <a href="https://github.com/micromatch/micromatch#matching-features">glob</a>, 또는 globs의 배열, 특정 파일에 대한 동적 코드 평가를 무시. globs는 애플리케이션 루트 폴더에 상대입니다.</p>
<p>이 문이 Edge에서 실행되는 경우, 그들은 runtime 오류를 발생시키고 원인을 경고한다.</p>
`,
  en: `<p>Next.js has two server runtimes you can use in your application:</p>
<ul>
<li>The <strong>Node.js Runtime</strong> (default), which has access to all Node.js APIs and is used for rendering your application.</li>
<li>The <strong>Edge Runtime</strong> which contains a more limited <a href="#/docs/pages/api-reference/edge#reference">set of APIs</a>, used in <a href="#/docs/app/api-reference/file-conventions/proxy">Proxy</a>.</li>
</ul>
<h2 id="caveats">Caveats</h2>
<ul>
<li>The Edge Runtime does not support all Node.js APIs. Some packages may not work as expected.</li>
<li>The Edge Runtime does not support Incremental Static Regeneration (ISR).</li>
<li>Both runtimes can support <a href="#/docs/app/api-reference/file-conventions/loading">streaming</a> depending on your deployment adapter.</li>
</ul>
<h2 id="reference">Reference</h2>
<p>The Edge Runtime supports the following APIs:</p>
<h3 id="network-apis">Network APIs</h3>
<table>
<thead>
<tr>
<th>API</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/Blob"><code>Blob</code></a></td>
<td>Represents a blob</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/Fetch_API"><code>fetch</code></a></td>
<td>Fetches a resource</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/FetchEvent"><code>FetchEvent</code></a></td>
<td>Represents a fetch event</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/File"><code>File</code></a></td>
<td>Represents a file</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/FormData"><code>FormData</code></a></td>
<td>Represents form data</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/Headers"><code>Headers</code></a></td>
<td>Represents HTTP headers</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/Request"><code>Request</code></a></td>
<td>Represents an HTTP request</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/Response"><code>Response</code></a></td>
<td>Represents an HTTP response</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/URLSearchParams"><code>URLSearchParams</code></a></td>
<td>Represents URL search parameters</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/WebSocket"><code>WebSocket</code></a></td>
<td>Represents a websocket connection</td>
</tr>
</tbody></table>
<h3 id="encoding-apis">Encoding APIs</h3>
<table>
<thead>
<tr>
<th>API</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><a href="https://developer.mozilla.org/en-US/docs/Web/API/atob"><code>atob</code></a></td>
<td>Decodes a base-64 encoded string</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/en-US/docs/Web/API/btoa"><code>btoa</code></a></td>
<td>Encodes a string in base-64</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/TextDecoder"><code>TextDecoder</code></a></td>
<td>Decodes a Uint8Array into a string</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/TextDecoderStream"><code>TextDecoderStream</code></a></td>
<td>Chainable decoder for streams</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/TextEncoder"><code>TextEncoder</code></a></td>
<td>Encodes a string into a Uint8Array</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/TextEncoderStream"><code>TextEncoderStream</code></a></td>
<td>Chainable encoder for streams</td>
</tr>
</tbody></table>
<h3 id="stream-apis">Stream APIs</h3>
<table>
<thead>
<tr>
<th>API</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/ReadableStream"><code>ReadableStream</code></a></td>
<td>Represents a readable stream</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/ReadableStreamBYOBReader"><code>ReadableStreamBYOBReader</code></a></td>
<td>Represents a reader of a ReadableStream</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/ReadableStreamDefaultReader"><code>ReadableStreamDefaultReader</code></a></td>
<td>Represents a reader of a ReadableStream</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/TransformStream"><code>TransformStream</code></a></td>
<td>Represents a transform stream</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/WritableStream"><code>WritableStream</code></a></td>
<td>Represents a writable stream</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/WritableStreamDefaultWriter"><code>WritableStreamDefaultWriter</code></a></td>
<td>Represents a writer of a WritableStream</td>
</tr>
</tbody></table>
<h3 id="crypto-apis">Crypto APIs</h3>
<table>
<thead>
<tr>
<th>API</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/Window/crypto"><code>crypto</code></a></td>
<td>Provides access to the cryptographic functionality of the platform</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/CryptoKey"><code>CryptoKey</code></a></td>
<td>Represents a cryptographic key</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/SubtleCrypto"><code>SubtleCrypto</code></a></td>
<td>Provides access to common cryptographic primitives, like hashing, signing, encryption or decryption</td>
</tr>
</tbody></table>
<h3 id="web-standard-apis">Web Standard APIs</h3>
<table>
<thead>
<tr>
<th>API</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/AbortController"><code>AbortController</code></a></td>
<td>Allows you to abort one or more DOM requests as and when desired</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array"><code>Array</code></a></td>
<td>Represents an array of values</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer"><code>ArrayBuffer</code></a></td>
<td>Represents a generic, fixed-length raw binary data buffer</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Atomics"><code>Atomics</code></a></td>
<td>Provides atomic operations as static methods</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/BigInt"><code>BigInt</code></a></td>
<td>Represents a whole number with arbitrary precision</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/BigInt64Array"><code>BigInt64Array</code></a></td>
<td>Represents a typed array of 64-bit signed integers</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/BigUint64Array"><code>BigUint64Array</code></a></td>
<td>Represents a typed array of 64-bit unsigned integers</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Boolean"><code>Boolean</code></a></td>
<td>Represents a logical entity and can have two values: <code>true</code> and <code>false</code></td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/WindowOrWorkerGlobalScope/clearInterval"><code>clearInterval</code></a></td>
<td>Cancels a timed, repeating action which was previously established by a call to <code>setInterval()</code></td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/WindowOrWorkerGlobalScope/clearTimeout"><code>clearTimeout</code></a></td>
<td>Cancels a timed, repeating action which was previously established by a call to <code>setTimeout()</code></td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/Console"><code>console</code></a></td>
<td>Provides access to the browser's debugging console</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/DataView"><code>DataView</code></a></td>
<td>Represents a generic view of an <code>ArrayBuffer</code></td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Date"><code>Date</code></a></td>
<td>Represents a single moment in time in a platform-independent format</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/decodeURI"><code>decodeURI</code></a></td>
<td>Decodes a Uniform Resource Identifier (URI) previously created by <code>encodeURI</code> or by a similar routine</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/decodeURIComponent"><code>decodeURIComponent</code></a></td>
<td>Decodes a Uniform Resource Identifier (URI) component previously created by <code>encodeURIComponent</code> or by a similar routine</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/DOMException"><code>DOMException</code></a></td>
<td>Represents an error that occurs in the DOM</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/encodeURI"><code>encodeURI</code></a></td>
<td>Encodes a Uniform Resource Identifier (URI) by replacing each instance of certain characters by one, two, three, or four escape sequences representing the UTF-8 encoding of the character</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/encodeURIComponent"><code>encodeURIComponent</code></a></td>
<td>Encodes a Uniform Resource Identifier (URI) component by replacing each instance of certain characters by one, two, three, or four escape sequences representing the UTF-8 encoding of the character</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error"><code>Error</code></a></td>
<td>Represents an error when trying to execute a statement or accessing a property</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/EvalError"><code>EvalError</code></a></td>
<td>Represents an error that occurs regarding the global function <code>eval()</code></td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Float32Array"><code>Float32Array</code></a></td>
<td>Represents a typed array of 32-bit floating point numbers</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Float64Array"><code>Float64Array</code></a></td>
<td>Represents a typed array of 64-bit floating point numbers</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Function"><code>Function</code></a></td>
<td>Represents a function</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Infinity"><code>Infinity</code></a></td>
<td>Represents the mathematical Infinity value</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Int8Array"><code>Int8Array</code></a></td>
<td>Represents a typed array of 8-bit signed integers</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Int16Array"><code>Int16Array</code></a></td>
<td>Represents a typed array of 16-bit signed integers</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Int32Array"><code>Int32Array</code></a></td>
<td>Represents a typed array of 32-bit signed integers</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Intl"><code>Intl</code></a></td>
<td>Provides access to internationalization and localization functionality</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/isFinite"><code>isFinite</code></a></td>
<td>Determines whether a value is a finite number</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/isNaN"><code>isNaN</code></a></td>
<td>Determines whether a value is <code>NaN</code> or not</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/JSON"><code>JSON</code></a></td>
<td>Provides functionality to convert JavaScript values to and from the JSON format</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Map"><code>Map</code></a></td>
<td>Represents a collection of values, where each value may occur only once</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Math"><code>Math</code></a></td>
<td>Provides access to mathematical functions and constants</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Number"><code>Number</code></a></td>
<td>Represents a numeric value</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object"><code>Object</code></a></td>
<td>Represents the object that is the base of all JavaScript objects</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/parseFloat"><code>parseFloat</code></a></td>
<td>Parses a string argument and returns a floating point number</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/parseInt"><code>parseInt</code></a></td>
<td>Parses a string argument and returns an integer of the specified radix</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>Promise</code></a></td>
<td>Represents the eventual completion (or failure) of an asynchronous operation, and its resulting value</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Proxy"><code>Proxy</code></a></td>
<td>Represents an object that is used to define custom behavior for fundamental operations (e.g. property lookup, assignment, enumeration, function invocation, etc)</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/queueMicrotask"><code>queueMicrotask</code></a></td>
<td>Queues a microtask to be executed</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RangeError"><code>RangeError</code></a></td>
<td>Represents an error when a value is not in the set or range of allowed values</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/ReferenceError"><code>ReferenceError</code></a></td>
<td>Represents an error when a non-existent variable is referenced</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Reflect"><code>Reflect</code></a></td>
<td>Provides methods for interceptable JavaScript operations</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp"><code>RegExp</code></a></td>
<td>Represents a regular expression, allowing you to match combinations of characters</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Set"><code>Set</code></a></td>
<td>Represents a collection of values, where each value may occur only once</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/setInterval"><code>setInterval</code></a></td>
<td>Repeatedly calls a function, with a fixed time delay between each call</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/setTimeout"><code>setTimeout</code></a></td>
<td>Calls a function or evaluates an expression after a specified number of milliseconds</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer"><code>SharedArrayBuffer</code></a></td>
<td>Represents a generic, fixed-length raw binary data buffer</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String"><code>String</code></a></td>
<td>Represents a sequence of characters</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/Web_Workers_API/Structured_clone_algorithm"><code>structuredClone</code></a></td>
<td>Creates a deep copy of a value</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Symbol"><code>Symbol</code></a></td>
<td>Represents a unique and immutable data type that is used as the key of an object property</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/SyntaxError"><code>SyntaxError</code></a></td>
<td>Represents an error when trying to interpret syntactically invalid code</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/TypeError"><code>TypeError</code></a></td>
<td>Represents an error when a value is not of the expected type</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array"><code>Uint8Array</code></a></td>
<td>Represents a typed array of 8-bit unsigned integers</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Uint8ClampedArray"><code>Uint8ClampedArray</code></a></td>
<td>Represents a typed array of 8-bit unsigned integers clamped to 0-255</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Uint32Array"><code>Uint32Array</code></a></td>
<td>Represents a typed array of 32-bit unsigned integers</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/URIError"><code>URIError</code></a></td>
<td>Represents an error when a global URI handling function was used in a wrong way</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/URL"><code>URL</code></a></td>
<td>Represents an object providing static methods used for creating object URLs</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/URLPattern"><code>URLPattern</code></a></td>
<td>Represents a URL pattern</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/API/URLSearchParams"><code>URLSearchParams</code></a></td>
<td>Represents a collection of key/value pairs</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/WeakMap"><code>WeakMap</code></a></td>
<td>Represents a collection of key/value pairs in which the keys are weakly referenced</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/WeakSet"><code>WeakSet</code></a></td>
<td>Represents a collection of objects in which each object may occur only once</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/WebAssembly"><code>WebAssembly</code></a></td>
<td>Provides access to WebAssembly</td>
</tr>
</tbody></table>
<h3 id="nextjs-specific-polyfills">Next.js Specific Polyfills</h3>
<ul>
<li><a href="https://nodejs.org/api/async_context.html#class-asynclocalstorage"><code>AsyncLocalStorage</code></a></li>
</ul>
<h3 id="environment-variables">Environment Variables</h3>
<p>You can use <code>process.env</code> to access <a href="#/docs/app/guides/environment-variables">Environment Variables</a> for both <code>next dev</code> and <code>next build</code>.</p>
<h3 id="unsupported-apis">Unsupported APIs</h3>
<p>The Edge Runtime has some restrictions including:</p>
<ul>
<li>Native Node.js APIs <strong>are not supported</strong>. For example, you can't read or write to the filesystem.</li>
<li><code>node_modules</code> <em>can</em> be used, as long as they implement ES Modules and do not use native Node.js APIs.</li>
<li>Calling <code>require</code> directly is <strong>not allowed</strong>. Use ES Modules instead.</li>
</ul>
<p>The following JavaScript language features are disabled, and <strong>will not work:</strong></p>
<table>
<thead>
<tr>
<th>API</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/eval"><code>eval</code></a></td>
<td>Evaluates JavaScript code represented as a string</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Function"><code>new Function(evalString)</code></a></td>
<td>Creates a new function with the code provided as an argument</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/WebAssembly/compile"><code>WebAssembly.compile</code></a></td>
<td>Compiles a WebAssembly module from a buffer source</td>
</tr>
<tr>
<td><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/WebAssembly/instantiate"><code>WebAssembly.instantiate</code></a></td>
<td>Compiles and instantiates a WebAssembly module from a buffer source</td>
</tr>
</tbody></table>
<p>In rare cases, your code could contain (or import) some dynamic code evaluation statements which <em>cannot be reached at runtime</em> and which cannot be removed by treeshaking.
You can relax the check to allow specific files with your Proxy configuration:</p>
<pre data-lang='ts title="proxy.ts"'><code>export const config = {
  unstable_allowDynamic: [
    // allows a single file
    '/lib/utilities.js',
    // use a glob to allow anything in the function-bind 3rd party module
    '**/node_modules/function-bind/**',
  ],
}</code></pre>
<p><code>unstable_allowDynamic</code> is a <a href="https://github.com/micromatch/micromatch#matching-features">glob</a>, or an array of globs, ignoring dynamic code evaluation for specific files. The globs are relative to your application root folder.</p>
<p>Be warned that if these statements are executed on the Edge, <em>they will throw and cause a runtime error</em>.</p>
`
})
