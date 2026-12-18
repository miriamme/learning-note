registerDocument("/observability/mcp-server", {
  ko: `<p>NestJS Observe는 <a href="https://modelcontextprotocol.io/">MCP</a> 서버를 노출하므로 MCP 호환 클라이언트 (Claude Code, Claude Desktop, Cursor, VS Code 또는 에이전트가 직접 작성한 경우) 대쉬보드 데이터를 프린트로 복사하는 대신 프로젝트를 직접 쿼리할 수 있습니다. 회귀와 각 릴리스가 변경되는, 느린 가동, 오류 그룹, 추적, 작업, 경고, 및 생산 규칙은 사용할 수 있습니다 : 동일한 데이터 대시 보드 쇼, 정확히 무엇을 볼 수 범위. 두 도구는 코드를 작업에 에이전트에 대 한 이루어집니다: 수정 하기 전에 읽을 컨텍스트 팩, 그리고 배포 후 읽는 릴리스 verdict.</p>
<p>MCP 서버는 유료 플랜(Pro 및 위)에 포함되어 있습니다. 각 프로젝트에 대해 지불하는 플랜을 다음과 같습니다. 유료 팀의 프로젝트에 초대 된 무료 계정의 회원은 해당 프로젝트에 사용할 수 있습니다.</p>
<blockquote>
<p><strong>Hint</strong> MCP는 대리인에 telemetry를 얻는 2가지의 방법의 한개입니다. Copy Agent prompt button (<a href="#/observability/dashboard#handing-a-failure-to-a-coding-agent">대시보드</a> 참조)는 한 번의 텍스트로 한 페이지를 단일 붙여 넣기 합니다. MCP는 질문 (추적을 따르는, 각 대답을 릴레이하지 않고 오류가 여전히 삐걱거리는지 확인)를 묻는 데 필요한 대리인을 위해 입니다.</p>
</blockquote>
<p>endpoint는 <code>POST https://observe-api.nestjs.com/mcp</code>에서 Streamable HTTP를 사용합니다. 그것은 무정합니다. 개방 할 세션이 없으며, 살아있을뿐만 아니라 요청 자체를 초과하지 않습니다.</p>
<h2 id="connecting-a-client">클라이언트를 연결하는 설명입니다.</h2>
<p>클라이언트에게 URL과 다른 것을 제공하지 않습니다. 먼저 호출, 서버는 자격 증명을 필요로하고 그 자리에 도착하는 응답. MCP의 OAuth Sign-in - Claude Code, Claude Desktop 및 claude.ai, Cursor 및 VS Code를 지원하는 클라이언트는 모든 것을 지원합니다. 그러면 대시보드에 브라우저를 열고 연결이 발생하며 클라이언트는 복사, 붙여넣기 또는 파일에 보관할 수 없습니다.</p>
<p><strong>Claude Code</strong></p>
<pre data-lang="bash"><code>$ claude mcp add observe --transport http https://observe-api.nestjs.com/mcp</code></pre>
<p>그런 다음 Claude Code 내부 <code>/mcp</code>을 실행하고 <code>observe</code>를 선택하고 인증; 브라우저는 승인 페이지에서 열립니다.</p>
<p><strong>Claude Desktop and claude.ai</strong>: <strong>Settings → Connectors</strong>의 밑에, 그것의 URL로 <code>https://observe-api.nestjs.com/mcp</code>를 가진 관례 연결관을 추가하십시오. 그것을 연결해서 승인 페이지를 엽니다.</p>
<p><strong>Cursor</strong>: <code>~/.cursor/mcp.json</code>(모든 프로젝트) 또는 <code>.cursor/mcp.json</code>(하나 프로젝트)에 URL을 추가하고, Cursor가 서버를 필요에 따라 목록으로 로그인할 때:</p>
<pre data-lang="json"><code>{
  "mcpServers": {
    "observe": { "url": "https://observe-api.nestjs.com/mcp" }
  }
}</code></pre>
<p>VS Code (Copilot Agent Mode): <code>.vscode/mcp.json</code>에서 하나의 작업 공간 또는 사용자 <code>mcp.json</code> 모두에 대한. VS Code 먼저 시작하면 로그인하도록 요청합니다:</p>
<pre data-lang="json"><code>{
  "servers": {
    "observe": {
      "type": "http",
      "url": "https://observe-api.nestjs.com/mcp"
    }
  }
}</code></pre>
<p>승인 페이지는 클라이언트의 이름을 보여줍니다 (그들의 주장, 그래서 단지 자신을 시작 연결 만 승인), 브라우저가 다시 간다, 그리고 당신이 서명 한 계정. 요청은 10 분 지속됩니다. Approving은 "Cursor (OAuth와 연결)"과 같은 클라이언트가 이름을 따서 개인 MCP 토큰을 만들고 직접 클라이언트에 손을 잡고; 그것은 정확하고 프로젝트 권한이 있으며 MCP 토큰의 밑에 수정할 때까지 지속됩니다. 새로 고침 흐름이 없습니다 : 토큰이 재조정 된 클라이언트는 <code>401</code>을 가져 와서 다시 시도 할 수 있습니다.</p>
<h2 id="connecting-with-a-token">토큰과 연결</h2>
<p>브라우저를 열 수 없는 경우 - CI, 스크립트, 에이전트가 작성된 MCP의 OAuth sign-in없이 클라이언트 - 토큰을 직접 만들고 <code>Authorization: Bearer &lt;token&gt;</code> 헤더에 보냅니다.</p>
<h3 id="getting-a-token">토큰을 얻기에</h3>
<p>MCP 토큰은 MCP 토큰의 대시보드에 채굴됩니다.</p>
<ul>
<li>Create 토큰을 클릭하고 이름을 부여하고, 선택적으로 만료를 설정합니다. MCP 클라이언트가 새로 고침 흐름이 없기 때문에 만료되지 않은 토큰.</li>
<li>비밀 (<code>omcp_...</code>)는 한번에 표시되며, 이를 만들기 위해 응답합니다. 즉시 복사; 그것의 해시만 저장됩니다, 그래서 다시 retrieved 할 수 없습니다. 잃을 경우 토큰을 수정하고 다른 분을 수정하십시오.</li>
<li>토큰은 사용자가 만든 것과 같이 행동하며, 정확한 프로젝트 권한이 있습니다. 범위는 없습니다. 대시보드에서 볼 수 있다면, 토큰은 MCP를 통해 읽을 수 있으며, 토큰을 할 수 없습니다.</li>
</ul>
<p>같은 페이지에서 토큰을 공개하면 즉시 차단됩니다. 토큰 관리 자체는 deliberately 대시보드 전용입니다. MCP 토큰은 MCP 토큰을 채굴하거나 수정할 수 없습니다. 그래서 누출 된 자격은 자신의 삶을 확장 할 수 없습니다.</p>
<h3 id="configuring-a-client-with-a-token">토큰을 클라이언트로 구성하는 설명입니다.</h3>
<p>HTTP가 URL과 그 하나 헤더와 연결되는 모든 클라이언트. 클라이언트는 구성 파일이 생명과 열쇠가 호출되는 곳에서만 다릅니다.</p>
<p><strong>Claude Code</strong></p>
<pre data-lang="bash"><code>$ claude mcp add observe --transport http https://observe-api.nestjs.com/mcp --header "Authorization: Bearer &lt;token&gt;"</code></pre>
<p>Claude Desktop 및 기타 <code>mcpServers</code> 클라이언트</p>
<pre data-lang="json"><code>{
  "mcpServers": {
    "observe": {
      "url": "https://observe-api.nestjs.com/mcp",
      "headers": { "Authorization": "Bearer &lt;token&gt;" }
    }
  }
}</code></pre>
<p><strong>Cursor</strong>는 <code>~/.cursor/mcp.json</code> (모든 프로젝트) 또는 <code>.cursor/mcp.json</code> (하나 프로젝트)의 동일한 <code>mcpServers</code> 모양을 사용하고 <code>url</code> 및 <code>headers</code> 내부 <code>\${env:...}</code>를 확장하여 필요한 파일에서 토큰을 유지하는 방법을 알아보십시오.</p>
<pre data-lang="json"><code>{
  "mcpServers": {
    "observe": {
      "url": "https://observe-api.nestjs.com/mcp",
      "headers": { "Authorization": "Bearer \${env:OBSERVE_MCP_TOKEN}" }
    }
  }
}</code></pre>
<p>VS Code (Copilot Agent Mode)는 <code>servers</code>을 <code>mcpServers</code>보다 사용하고 명시된 <code>type</code>를 원하며 암호화된 토큰을 위해 한 번에 신속하게 생성 할 수 있습니다. <code>.vscode/mcp.json</code>에서 하나의 작업 공간 또는 사용자 <code>mcp.json</code>를 모두 위해 :</p>
<pre data-lang="json"><code>{
  "inputs": [
    {
      "type": "promptString",
      "id": "observe-token",
      "description": "NestJS Observe MCP token",
      "password": true
    }
  ],
  "servers": {
    "observe": {
      "type": "http",
      "url": "https://observe-api.nestjs.com/mcp",
      "headers": { "Authorization": "Bearer \${input:observe-token}" }
    }
  }
}</code></pre>
<p>자신의 대리인. 공식 TypeScript SDK를 사용하면 엔드포인트는 <code>StreamableHTTPClientTransport</code>이고 토큰은 <code>requestInit.headers</code>에서 갑니다.</p>
<pre data-lang="typescript"><code>const client = new Client({ name: 'my-agent', version: '1.0.0' });

await client.connect(
  new StreamableHTTPClientTransport(new URL('https://observe-api.nestjs.com/mcp'), {
    requestInit: {
      headers: { Authorization: \`Bearer \${process.env.OBSERVE_MCP_TOKEN}\` },
    },
  }),
);

const { tools } = await client.listTools();</code></pre>
<p>클라이언트의 구성을 디버깅하기 전에 엔드포인트와 토큰이 작동한다는 것을 확인합니다. 이 명령은 서버 광고 도구 목록을 나열합니다.</p>
<pre data-lang="bash"><code>$ curl -s https://observe-api.nestjs.com/mcp \\
  -H "Authorization: Bearer &lt;token&gt;" \\
  -H "Content-Type: application/json" \\
  -H "Accept: application/json, text/event-stream" \\
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'</code></pre>
<p>도구 목록이 다시되면 자격 증명은 유효하며 여전히 깨진 것은 클라이언트 측입니다. A <strong>401</strong>은 토큰이 누락되거나 만료되거나 수정되거나, 헤더가 잘못되었습니다. A <strong>405</strong>는 클라이언트가 <code>GET</code> 또는 <code>DELETE</code>를 보냈습니다; 이 엔드포인트에 모든 MCP 요청은 <code>POST</code>이어야합니다.</p>
<h2 id="an-example-investigation">예를 들어 조사</h2>
<p>도구는 endpoints보다 오히려 조사 주위에 형성된다, 그래서 각각의 대답은 다음 질문의 요구를 수행. 배포를 공급하고 뭔가 잘못 보인다 :</p>
<ol>
<li>"마지막 배포 후 어떤 회귀?" - <code>find_regressions</code>는 서버 오류율 (5xx)과 각 릴리스 경계 (당신의 <code>serviceVersion</code> 값)의 측면을 비교하고, 작업을 저하와 함께 더 악한 것을 만든 릴리스를 이름을 따.</li>
<li>"작업을 보라." - <code>get_operation_details</code>은 <code>traceId</code>로 경로의 대기 시간 및 오류 요약을 반환합니다.</li>
<li>"그런 요청은 실제로 어떻게 합니까?"- <code>get_trace</code>는 폭포에 추적 ID를 해결: 모든 실행 아래, 서비스 전반에 걸쳐, 경간 나무.</li>
<li>"코드가 어떻게 일어난 동안 말 했습니까?" - <code>get_trace_logs</code>는 동일한 추적 ID 아래 방출 된 모든 로그 라인을 반환합니다. 주문.</li>
</ol>
<p>오류 및 배경 작업은 동일한 모양을 따릅니다 : <code>list_error_groups</code> → <code>get_error_details</code> → <code>get_trace</code> 및 <code>list_jobs</code> → <code>get_job_details</code> → <code>get_trace</code>. 모든 경우 <code>list_projects</code>로 시작하며 거의 모든 진단 도구가 <code>projectId</code>을 걸립니다.</p>
<h2 id="before-an-edit-and-after-a-deploy">편집 전에 설명하고 배포 후.</h2>
<p>코드 자체에 작업하는 에이전트는 두 가지 순간을 요구:</p>
<ul>
<li>편집하기 전에 <code>get_context_pack</code>은 에이전트의 컨텍스트에 대한 프로젝트 크기의 간단한을 반환합니다. 그것의 뜨거운 경로와 그들의 대기 시간, 플레키 의존성, SLOs 및 생산 규칙은 유지해야 합니다. <code>get_method_impact</code>는 얼마나 많은 무게가 어떻게 운반합니까? - 어떻게 종종 실행, 그것의 자신의 시간, 그것의 오류율, 그리고 애플리케이션이 변경하기 전에 - 실행. <a href="#/observability/production-rules">↗ production rules</a></li>
<li>배포 후 <code>get_release_verdict</code>은 코드가 어떻게 작동하고 다시 실행했는지에 변경되는 것을 말한다. 릴리스가 오류를 수정하지 못했을 때 <code>verify_fix</code>는 릴리스의 자신의 요청에 오류가 중지되었는지 말한다. <code>resolve_issue</code> 이전에 인용하는 증거. 그런 다음 <code>create_production_rule</code> 핀은 변경이 계속되어야합니다.</li>
</ul>
<p>서버 이름은 클라이언트가 연결될 때 이 명령을 사용하여, 그래서 이 도구에 대한 연결 대리인 도달을 전달합니다.</p>
<h2 id="available-tools">사용 가능한 도구</h2>
<p>거의 모든 도구는 읽기 전용입니다. 쓰기가 서비스의 설정 아래 나열된 것들. 대부분의 진단 도구는 범위를 공유합니다: 필요한 <code>projectId</code>, 선택 <code>applicationId</code> 하나 서비스에 좁은, 그리고 선택 <code>timeInterval</code> 보기 뒤 창 (<code>1h</code>, <code>3h</code>, <code>12h</code>, <code>1d</code>, <code>3d</code>, <code>7d</code>, <code>30d</code>), <code>1d</code>에 기본값. <a href="#/observability/mcp-server#setting-up-a-service">↗ Setting up a service</a></p>
<table>
<thead>
<tr>
<th>도구</th>
<th>어떤 대답</th>
</tr>
</thead>
<tbody><tr>
<td><code>list_projects</code></td>
<td>팀과 애플리케이션 카운트와 함께 회원이되는 모든 프로젝트. 프로젝트 ids를 해결하기 위해 여기에서 시작하십시오.</td>
</tr>
<tr>
<td><code>get_project</code></td>
<td>액세스 레벨 및 구독 상태를 포함하여 id에 의한 하나의 프로젝트.</td>
</tr>
<tr>
<td><code>search</code></td>
<td>프로젝트, 애플리케이션, 경고 규칙, SLOs 및 문제에서 전체 텍스트 검색.</td>
</tr>
<tr>
<td><code>get_context_pack</code></td>
<td>코드 편집하기 전에로드 한 프로젝트의 간단한, 약 2,500 토큰 : 가장 바쁜 경로 및 작업, 가장 자신의 시간과 실패 또는 느린 아웃 바운드 통화 및 문, SLOs, 조용한 경로, 그리고 마지막 날에 개최되는 방법에 대한 생산 규칙. JSON으로 돌아와 <code>AGENTS.md</code> 또는 <code>CLAUDE.md</code>의 Markdown으로 다시 돌아갑니다.</td>
</tr>
<tr>
<td><code>get_method_impact</code></td>
<td>변경하기 전에 하나의 방법의 무게 : 통화 당 분, 자신의 시간, 오류율, 일주일의 나머지에 대한 마지막 날, 그리고 그것을 실행 애플리케이션. pg SELECT 명령과 같은 메서드, 아웃바운드 METHOD 호스트 또는 문이 걸립니다.</td>
</tr>
<tr>
<td><code>find_regressions</code></td>
<td>더 나쁜 것을 만든 릴리즈 : 서버 오류율 (5xx) 및 대기 시간 전에. 각 릴리스 경계 이후, 특정 작업과 함께 각 1 급.</td>
</tr>
<tr>
<td><code>get_release_verdict</code></td>
<td>한 번의 릴리스의 베라딕트 : 코드가 어떻게 행동하는지 변경하는지 (바운드 호스트 및 문 추가, 호출은 더 적은 자주, 새로운 오류 그룹, 갔다 조용한 경로) 그리고 회귀 여부.</td>
</tr>
<tr>
<td><code>diff_release</code></td>
<td>요청당 호출 또는 호출 당 호출하는 것과 같은 NestJS 방법의 문 모양, 아웃바운드 호출, 그리고 NestJS 방법 하나 릴리스 경계를 건너 이동: 새로운 N+1, 외부 호출 추가 또는 삭제, 자신의 코드가 느린 것을 얻은 방법.</td>
</tr>
<tr>
<td><code>verify_fix</code></td>
<td>릴리스가 오류 그룹을 고정 여부, 그 릴리스의 자신의 요청에 실패 경로에 판단: 고정, 고정되지 않음, 너무 일찍 말해, 또는 충분한 데이터. 카운트는 요청 행에서 온다, 누구는 결코 샘플되지 않습니다, 그리고 그것은 아무것도 쓸 수 없습니다.</td>
</tr>
<tr>
<td><code>list_slow_operations</code></td>
<td>창에서 가장 느린 HTTP 작업, p95에 의해 순위, 따라 볼륨과 함께, 그래서 노력은 무엇을 느리고 뜨거운.</td>
</tr>
<tr>
<td><code>get_operation_details</code></td>
<td>1개의 노선: 대기시간 및 과실 요약 플러스 최근의 개별 요청, 각 기간, 상태, <code>traceId</code>.</td>
</tr>
<tr>
<td><code>get_trace</code></td>
<td><code>traceId</code>은 서비스, 요청 및 작업 전반에 걸쳐 랜을 실행하는 모든 실행에 해결했습니다. 각 스팬과 함께.</td>
</tr>
<tr>
<td><code>get_trace_logs</code></td>
<td><code>traceId</code> 아래에 방출된 모든 로그 라인은 순서대로.</td>
</tr>
<tr>
<td><code>list_error_groups</code></td>
<td>지문에 의해 그룹화 된 오류, 발생 조사에 의해 순위, 클래스, 샘플 메시지 및 스택 추적, 첫 번째 / 마지막 본, 및 도입 출시.</td>
</tr>
<tr>
<td><code>get_error_details</code></td>
<td>최근 한 오류 클래스의 발생: per-occurrence 메시지, 상태, 사용자, <code>traceId</code>, 플러스 요약.</td>
</tr>
<tr>
<td><code>get_error_trend</code></td>
<td>오류가 성장하거나 창을 뚫는지 여부는 이미 방향으로 분류됩니다.</td>
</tr>
<tr>
<td><code>get_affected_users</code></td>
<td>한 오류 클래스의 폭발 반경 : 사용자가 그것을 명중하고 얼마나 자주.</td>
</tr>
<tr>
<td><code>list_jobs</code></td>
<td>창에서 배경 작업 성능, 작업 이름과 큐 당: 볼륨, 기간, 실패 수.</td>
</tr>
<tr>
<td><code>get_job_details</code></td>
<td>한 명에 한 명명: 기간 및 대기 시간 요약과 최근의 개인 실행, 상태와 <code>traceId</code>과 각각.</td>
</tr>
<tr>
<td><code>list_classes</code>, <code>get_class_methods</code></td>
<td><strong>서비스</strong>보기 (시간, 총 시간, 통화, 오류)에 따라 NestJS 클래스의 시간이 갈 경우, 뜨거운 클래스의 방법이 뜨거운 것입니다.</td>
</tr>
<tr>
<td><code>get_service_map</code></td>
<td>프로젝트 전반에 걸쳐 누구에게 전화하는 것은: 그 애플리케이션, 큐는 그들이 작동, 데이터베이스 그들은 쿼리, 그리고 그들이 호출하는 외부 호스트, 호출, 통화, 오류, 평균 기간.</td>
</tr>
<tr>
<td><code>list_issues</code>, <code>get_issue</code></td>
<td>프로젝트 전반에 걸쳐 문제, 그리고 그 의견과 활동으로 한 가지 문제.</td>
</tr>
<tr>
<td><code>get_incident_record</code></td>
<td>문제는 뒤에 나타났습니다. 그것이 시작될 때, 출시가 함께 왔을 때, 도달 한 해제, 그것을 고정 된 해제, 그리고 어떻게 검증이 갔다, 한 번에.</td>
</tr>
<tr>
<td><code>list_slos</code></td>
<td>현재 상태와 오류 판독 화상을 가진 프로젝트의 SLOs.</td>
</tr>
<tr>
<td><code>list_rule_violations</code></td>
<td>프로젝트의 생산 규칙, 각 창에 개최되는 방법, 그리고 그 추적. <a href="#/observability/production-rules">↗ production rules</a></td>
</tr>
<tr>
<td><code>list_alert_rules</code>, <code>list_alert_events</code></td>
<td>모든 프로젝트의 규칙을 경고하고, 그들의 전투 기록.</td>
</tr>
</tbody></table>
<p>서비스 설정과 문제 해결, 생산 규칙을 피하고, 경고 규칙, 오류 그룹 상태 및 기존 생산 규칙을 포함하여 MCP를 통해 생성하거나 변경할 수 없습니다. 대시보드에 있는 그 체재. 도구 결과 또한 시간 bucketed 차트 시리즈 대쉬보드 엔드 포인트 반환, 때문에 버킷 값 비용 컨텍스트의 수백 및 그들에서 파생 된 요약보다 덜 말.</p>
<h2 id="setting-up-a-service">서비스를 설정하는 설명입니다.</h2>
<p>이 글은 쓸 도구입니다. 각은 일치하는 대쉬보드 버튼과 동일한 서비스를 통해 진행되므로 프로젝트의 역할과 플랜의 제한은 그와 같이 정확히 적용되며, refusal은 도구의 답변으로 돌아옵니다. 삭제, 이름, 또는 MCP를 통해 수정할 수 없습니다.</p>
<table>
<thead>
<tr>
<th>도구</th>
<th>무엇을 의미한다.</th>
</tr>
</thead>
<tbody><tr>
<td><code>list_applications</code></td>
<td>하나의 프로젝트의 응용. 복제하기 전에 확인.</td>
</tr>
<tr>
<td><code>create_project</code></td>
<td>기존 팀에서 프로젝트 생성 (ID를 통과) 또는 프로젝트 후 새로운 이름.</td>
</tr>
<tr>
<td><code>create_application</code></td>
<td>프로젝트에서 1 NestJS 서비스를 등록합니다. 이름은 MCP를 통해 변경되지 않고 SDK를 제공하는 <code>serviceId</code>과 일치해야 합니다.</td>
</tr>
<tr>
<td><code>create_api_key</code></td>
<td>SDK가 정해진 키 쌍을 발행합니다. 비밀은 한 번 돌려줍니다. 잘 잡힌 클라이언트는 git-ignored 환경 파일에 그것을 쓰고 반복하지 않습니다.</td>
</tr>
<tr>
<td><code>resolve_issue</code></td>
<td>수정된 배 후에 해결된 문제점을 표시하고, 미리 파악한 기본선에 대하여 검증을 시작합니다.</td>
</tr>
<tr>
<td><code>create_production_rule</code></td>
<td>한 작업에 생산 규칙을 핀 : 각 요청 또는 작업이 호출 될 수 있으며 얼마나 많은 시간을 할 수 있습니다. 그것은 액세스 및 유료 계획 작성을 필요로한다; 대시보드에 규칙을 편집하고 삭제. <a href="#/observability/production-rules">↗ production rule</a></td>
</tr>
</tbody></table>
<p>이 도구로, 에이전트는 "작용되지 않음"에서 "수신"으로 저장소를 취할 수 있습니다. "이 서비스에 대한 NestJS Observe 설정"은 <code>list_projects</code> → <code>create_application</code> → <code>create_api_key</code>가되고, 설치 및 SDK 가이드에서 세 가지 코드 편집이됩니다. <a href="#/observability/sdk">↗ SDK guide</a></p>
`,
  en: `<p>NestJS Observe exposes an <a href="https://modelcontextprotocol.io/">MCP</a> server, so an MCP-compatible client (Claude Code, Claude Desktop, Cursor, VS Code, or an agent you wrote yourself) can query your projects directly instead of you copying dashboard data into a prompt. Regressions and what each release changed, slow operations, error groups, traces, jobs, alerts, and production rules are available: the same data the dashboard shows, scoped to exactly what you can see. Two tools are made for an agent at work on your code: a context pack to read before an edit, and a release verdict to read after a deploy.</p>
<p>The MCP server is included in every paid plan (Pro and above). It follows the plan that pays for each project: a member on a Free account who is invited into a paid team's projects can use it on those projects.</p>
<blockquote>
<p><strong>Hint</strong> MCP is one of two ways to get telemetry to an agent. The <strong>Copy agent prompt</strong> button (see <a href="#/observability/dashboard#handing-a-failure-to-a-coding-agent">Dashboard</a>) packages one page as text for a single paste. MCP is for an agent that needs to keep asking questions (follow a trace, check whether the error is still firing) without you relaying each answer.</p>
</blockquote>
<p>The endpoint speaks Streamable HTTP at <code>POST https://observe-api.nestjs.com/mcp</code>. It's stateless: there's no session to open, nothing to keep alive, and no setup beyond the request itself.</p>
<h2 id="connecting-a-client">Connecting a client</h2>
<p>Give your client the URL and nothing else. The first time it calls, the server answers that it needs credentials and where to get them. A client that supports MCP's OAuth sign-in - Claude Code, Claude Desktop and claude.ai, Cursor, and VS Code all do - then opens your browser on the dashboard, you approve the connection there, and the client carries on, with no token to copy, paste, or keep in a file.</p>
<p><strong>Claude Code</strong></p>
<pre data-lang="bash"><code>$ claude mcp add observe --transport http https://observe-api.nestjs.com/mcp</code></pre>
<p>Then run <code>/mcp</code> inside Claude Code, pick <code>observe</code>, and authenticate; your browser opens on the approval page.</p>
<p><strong>Claude Desktop and claude.ai</strong>: under <strong>Settings → Connectors</strong>, add a custom connector with <code>https://observe-api.nestjs.com/mcp</code> as its URL. Connecting it opens the approval page.</p>
<p><strong>Cursor</strong>: add the URL to <code>~/.cursor/mcp.json</code> (every project) or <code>.cursor/mcp.json</code> (one project), and log in when Cursor lists the server as needing it:</p>
<pre data-lang="json"><code>{
  "mcpServers": {
    "observe": { "url": "https://observe-api.nestjs.com/mcp" }
  }
}</code></pre>
<p><strong>VS Code (Copilot agent mode)</strong>: in <code>.vscode/mcp.json</code> for one workspace, or your user <code>mcp.json</code> for all of them. VS Code asks you to sign in when the server first starts:</p>
<pre data-lang="json"><code>{
  "servers": {
    "observe": {
      "type": "http",
      "url": "https://observe-api.nestjs.com/mcp"
    }
  }
}</code></pre>
<p>The approval page shows the client's name (its own claim, so approve only a connection you just started yourself), the address your browser goes back to, and the account you're signed in as. A request lasts 10 minutes. Approving creates a personal MCP token named after the client, such as "Cursor (connected with OAuth)", and hands it to the client directly; it acts as you, with your exact project permissions, and lasts until you revoke it under <strong>MCP tokens</strong>. There's no refresh flow: a client whose token was revoked gets a <code>401</code> and asks you to approve again.</p>
<h2 id="connecting-with-a-token">Connecting with a token</h2>
<p>For anything that can't open a browser - CI, a script, an agent you wrote, a client without MCP's OAuth sign-in - create a token yourself and send it in an <code>Authorization: Bearer &lt;token&gt;</code> header.</p>
<h3 id="getting-a-token">Getting a token</h3>
<p>Personal MCP tokens are minted in the dashboard under <strong>MCP tokens</strong>.</p>
<ul>
<li>Click <strong>Create token</strong>, give it a name, and optionally set an expiry. A token with no expiry never expires, because MCP clients have no refresh flow.</li>
<li>The secret (<code>omcp_...</code>) is shown <strong>once</strong>, in the response to creating it. Copy it immediately; only its hash is stored, so it cannot be retrieved again. If you lose it, revoke the token and mint another.</li>
<li>Tokens act <strong>as the user who created them</strong>, with their exact project permissions. There is nothing to scope: if you can see it in the dashboard, the token can read it over MCP, and if you can't, neither can the token.</li>
</ul>
<p>Revoking a token from the same page cuts it off immediately. Token management itself is deliberately dashboard-only: an MCP token cannot mint or revoke MCP tokens, so a leaked credential can't extend its own life.</p>
<h3 id="configuring-a-client-with-a-token">Configuring a client with a token</h3>
<p>Any client that speaks Streamable HTTP connects with the URL and that one header. Clients differ only in where the config file lives and what its keys are called.</p>
<p><strong>Claude Code</strong></p>
<pre data-lang="bash"><code>$ claude mcp add observe --transport http https://observe-api.nestjs.com/mcp --header "Authorization: Bearer &lt;token&gt;"</code></pre>
<p><strong>Claude Desktop, and other <code>mcpServers</code> clients</strong></p>
<pre data-lang="json"><code>{
  "mcpServers": {
    "observe": {
      "url": "https://observe-api.nestjs.com/mcp",
      "headers": { "Authorization": "Bearer &lt;token&gt;" }
    }
  }
}</code></pre>
<p><strong>Cursor</strong> uses the same <code>mcpServers</code> shape in <code>~/.cursor/mcp.json</code> (every project) or <code>.cursor/mcp.json</code> (one project), and expands <code>\${env:...}</code> inside <code>url</code> and <code>headers</code>, which is how you keep the token out of a file you might commit:</p>
<pre data-lang="json"><code>{
  "mcpServers": {
    "observe": {
      "url": "https://observe-api.nestjs.com/mcp",
      "headers": { "Authorization": "Bearer \${env:OBSERVE_MCP_TOKEN}" }
    }
  }
}</code></pre>
<p><strong>VS Code (Copilot agent mode)</strong> uses <code>servers</code> rather than <code>mcpServers</code>, wants an explicit <code>type</code>, and can prompt for the token once and store it encrypted. In <code>.vscode/mcp.json</code> for one workspace, or your user <code>mcp.json</code> for all of them:</p>
<pre data-lang="json"><code>{
  "inputs": [
    {
      "type": "promptString",
      "id": "observe-token",
      "description": "NestJS Observe MCP token",
      "password": true
    }
  ],
  "servers": {
    "observe": {
      "type": "http",
      "url": "https://observe-api.nestjs.com/mcp",
      "headers": { "Authorization": "Bearer \${input:observe-token}" }
    }
  }
}</code></pre>
<p><strong>Your own agent.</strong> With the official TypeScript SDK, the endpoint is a <code>StreamableHTTPClientTransport</code> and the token goes in <code>requestInit.headers</code>:</p>
<pre data-lang="typescript"><code>const client = new Client({ name: 'my-agent', version: '1.0.0' });

await client.connect(
  new StreamableHTTPClientTransport(new URL('https://observe-api.nestjs.com/mcp'), {
    requestInit: {
      headers: { Authorization: \`Bearer \${process.env.OBSERVE_MCP_TOKEN}\` },
    },
  }),
);

const { tools } = await client.listTools();</code></pre>
<p>Before debugging a client's config, confirm that the endpoint and token work. This command lists the tools the server advertises:</p>
<pre data-lang="bash"><code>$ curl -s https://observe-api.nestjs.com/mcp \\
  -H "Authorization: Bearer &lt;token&gt;" \\
  -H "Content-Type: application/json" \\
  -H "Accept: application/json, text/event-stream" \\
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'</code></pre>
<p>If you get a tool list back, the credential is valid and anything still broken is client-side. A <strong>401</strong> means the token is missing, expired, or revoked, or the header is malformed. A <strong>405</strong> means the client sent <code>GET</code> or <code>DELETE</code>; every MCP request to this endpoint must be a <code>POST</code>.</p>
<h2 id="an-example-investigation">An example investigation</h2>
<p>The tools are shaped around investigations rather than endpoints, so each answer carries the key the next question needs. Suppose a deploy went out and something seems wrong:</p>
<ol>
<li><strong>"What regressed after the last deploy?"</strong> - <code>find_regressions</code> compares the server error rate (5xx) and latency either side of each release boundary (your <code>serviceVersion</code> values) and names the release that made things worse, along with the operations it degraded.</li>
<li><strong>"Show me that operation."</strong> - <code>get_operation_details</code> returns the route's latency and error summary plus recent individual requests, each with a <code>traceId</code>.</li>
<li><strong>"What did that request actually do?"</strong> - <code>get_trace</code> resolves the trace id into the waterfall: every execution under it, across services, with span trees.</li>
<li><strong>"What did the code say while it happened?"</strong> - <code>get_trace_logs</code> returns every log line emitted under the same trace id, in order.</li>
</ol>
<p>Errors and background jobs follow the same shape: <code>list_error_groups</code> → <code>get_error_details</code> → <code>get_trace</code>, and <code>list_jobs</code> → <code>get_job_details</code> → <code>get_trace</code>. In every case, start with <code>list_projects</code>, since almost every diagnostic tool takes a <code>projectId</code>.</p>
<h2 id="before-an-edit-and-after-a-deploy">Before an edit, and after a deploy</h2>
<p>An agent working on the code itself has two moments worth asking at:</p>
<ul>
<li><strong>Before editing</strong>, <code>get_context_pack</code> returns a brief of the project sized for an agent's context: its hot paths and their latency, flaky dependencies, SLOs, and the <a href="#/observability/production-rules">production rules</a> the code must keep. <code>get_method_impact</code> says how much weight a method carries - how often it runs, its own time, its error rate, and which applications run it - before it changes.</li>
<li><strong>After a deploy</strong>, <code>get_release_verdict</code> says what the release changed in how the code behaves and whether it regressed. When the release was meant to fix an error, <code>verify_fix</code> says whether the error stopped on the release's own requests - the evidence to cite before <code>resolve_issue</code>. Then <code>create_production_rule</code> pins what the change must keep doing.</li>
</ul>
<p>The server names this order in the instructions it sends when a client connects, so a connected agent reaches for these tools without being told to.</p>
<h2 id="available-tools">Available tools</h2>
<p>Almost every tool is read-only; the ones that write are listed under <a href="#/observability/mcp-server#setting-up-a-service">Setting up a service</a>. Most diagnostic tools share a scope: a required <code>projectId</code>, an optional <code>applicationId</code> to narrow to one service, and an optional <code>timeInterval</code> look-back window (<code>1h</code>, <code>3h</code>, <code>12h</code>, <code>1d</code>, <code>3d</code>, <code>7d</code>, <code>30d</code>), defaulting to <code>1d</code>.</p>
<table>
<thead>
<tr>
<th>Tool</th>
<th>What it answers</th>
</tr>
</thead>
<tbody><tr>
<td><code>list_projects</code></td>
<td>Every project you're a member of, with team and application counts. Start here to resolve project ids.</td>
</tr>
<tr>
<td><code>get_project</code></td>
<td>One project by id, including your access level and subscription state.</td>
</tr>
<tr>
<td><code>search</code></td>
<td>Full-text search over your projects, applications, alert rules, SLOs, and issues.</td>
</tr>
<tr>
<td><code>get_context_pack</code></td>
<td>A brief of one project to load before editing its code, about 2,500 tokens: the busiest routes and jobs, the methods with the most own time, failing or slow outbound calls and statements, SLOs, routes that went quiet, and the production rules with how each held over the last day. Returned as JSON and again as markdown for an <code>AGENTS.md</code> or <code>CLAUDE.md</code>.</td>
</tr>
<tr>
<td><code>get_method_impact</code></td>
<td>The weight of one method before you change it: calls per minute, own time per call, error rate, the last day against the rest of the week, and the applications that run it. It takes a method, an outbound <code>METHOD host</code>, or a statement such as <code>pg SELECT orders</code>.</td>
</tr>
<tr>
<td><code>find_regressions</code></td>
<td>Releases that made things worse: server error rate (5xx) and latency before vs. after each release boundary, with the specific operations each one degraded.</td>
</tr>
<tr>
<td><code>get_release_verdict</code></td>
<td>One release's verdict: what it changed in how the code behaves (outbound hosts and statements added, calls made more or less often, new error groups, routes that went quiet) and whether it regressed.</td>
</tr>
<tr>
<td><code>diff_release</code></td>
<td>The statement shapes, outbound calls, and NestJS methods whose calls per request or own time per call moved across one release boundary: a new N+1, an external call added or dropped, a method whose own code got slower.</td>
</tr>
<tr>
<td><code>verify_fix</code></td>
<td>Whether a release fixed an error group, judged on that release's own requests on the routes it failed on: fixed, not fixed, too early to tell, or not enough data. Counts come from request rows, which are never sampled, and it writes nothing.</td>
</tr>
<tr>
<td><code>list_slow_operations</code></td>
<td>The slowest HTTP operations in the window, ranked by p95, with volume alongside, so effort goes to what's slow <em>and</em> hot.</td>
</tr>
<tr>
<td><code>get_operation_details</code></td>
<td>One route: latency and error summary plus recent individual requests, each with duration, status, and <code>traceId</code>.</td>
</tr>
<tr>
<td><code>get_trace</code></td>
<td>A <code>traceId</code> resolved to every execution that ran under it - across services, requests, and jobs - each with its span tree.</td>
</tr>
<tr>
<td><code>get_trace_logs</code></td>
<td>Every log line emitted under a <code>traceId</code>, in order.</td>
</tr>
<tr>
<td><code>list_error_groups</code></td>
<td>Errors grouped by fingerprint, ranked by occurrence count, with class, sample message and stack trace, first/last seen, and the introducing release.</td>
</tr>
<tr>
<td><code>get_error_details</code></td>
<td>Recent occurrences of one error class: per-occurrence message, status, user, and <code>traceId</code>, plus a summary.</td>
</tr>
<tr>
<td><code>get_error_trend</code></td>
<td>Whether errors are growing or decaying over the window, already classified as a direction.</td>
</tr>
<tr>
<td><code>get_affected_users</code></td>
<td>The blast radius of one error class: which end users hit it and how often.</td>
</tr>
<tr>
<td><code>list_jobs</code></td>
<td>Background job performance in the window, per job name and queue: volume, duration, and failure counts.</td>
</tr>
<tr>
<td><code>get_job_details</code></td>
<td>One job name on one queue: duration and wait-time summaries plus recent individual executions, each with status and <code>traceId</code>.</td>
</tr>
<tr>
<td><code>list_classes</code>, <code>get_class_methods</code></td>
<td>Where the time goes per NestJS class, as on the <strong>Services</strong> view (own time, total time, calls, errors), then which method of a hot class is the hot one.</td>
</tr>
<tr>
<td><code>get_service_map</code></td>
<td>Who calls whom across the project: its applications, the queues they work, the databases they query, and the external hosts they call, each with calls, errors, and average duration.</td>
</tr>
<tr>
<td><code>list_issues</code>, <code>get_issue</code></td>
<td>Issues across your projects, and one issue with its comments and activity.</td>
</tr>
<tr>
<td><code>get_incident_record</code></td>
<td>The record an issue leaves behind: what it was about, when it started, the release it came in with, who it reached, the release that fixed it, and how verification went, on one timeline.</td>
</tr>
<tr>
<td><code>list_slos</code></td>
<td>A project's SLOs with current status and error-budget burn.</td>
</tr>
<tr>
<td><code>list_rule_violations</code></td>
<td>A project's <a href="#/observability/production-rules">production rules</a>, how each held over the window, and the traces that broke them.</td>
</tr>
<tr>
<td><code>list_alert_rules</code>, <code>list_alert_events</code></td>
<td>Alert rules across every project you can see, and their firing history.</td>
</tr>
</tbody></table>
<p>Apart from setting up a service, resolving an issue, and pinning a production rule, nothing can be created or changed through MCP, including alert rules, error-group status, and existing production rules. Those stay in the dashboard. Tool results also omit the time-bucketed chart series the dashboard endpoints return, because hundreds of bucket values cost context and say less than the summary derived from them.</p>
<h2 id="setting-up-a-service">Setting up a service</h2>
<p>These are the tools that write. Each goes through the same service as the matching dashboard button, so your role on the project and your plan's limits apply exactly as they do there, and a refusal comes back as the tool's answer. Nothing can be deleted, renamed, or revoked over MCP.</p>
<table>
<thead>
<tr>
<th>Tool</th>
<th>What it does</th>
</tr>
</thead>
<tbody><tr>
<td><code>list_applications</code></td>
<td>The applications of one project. Check it before creating a duplicate.</td>
</tr>
<tr>
<td><code>create_project</code></td>
<td>Creates a project, in an existing team (pass its id) or a new one named after the project.</td>
</tr>
<tr>
<td><code>create_application</code></td>
<td>Registers one NestJS service in a project. The name can't be changed over MCP and should match the <code>serviceId</code> you give the SDK.</td>
</tr>
<tr>
<td><code>create_api_key</code></td>
<td>Issues the key pair the SDK authenticates with. The secret is returned once; a well-behaved client writes it to your git-ignored environment file and does not repeat it.</td>
</tr>
<tr>
<td><code>resolve_issue</code></td>
<td>Marks an issue resolved after a fix ships, which starts verification against the pre-incident baseline.</td>
</tr>
<tr>
<td><code>create_production_rule</code></td>
<td>Pins a <a href="#/observability/production-rules">production rule</a> on one operation: what each request or job may call, and how many times. It needs Write access and a paid plan; editing and deleting a rule stay in the dashboard.</td>
</tr>
</tbody></table>
<p>With these tools, an agent can take a repository from "not instrumented" to "reporting" in one request: <em>"Set up NestJS Observe for this service"</em> becomes <code>list_projects</code> → <code>create_application</code> → <code>create_api_key</code>, followed by the install and the three code edits from the <a href="#/observability/sdk">SDK guide</a>.</p>
`
})
