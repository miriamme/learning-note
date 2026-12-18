registerDocument("/mcp/testing", {
  ko: `<p>도구, 리소스 및 프롬프트는 프로바이더의 방법이므로 논리는 어떤 프로바이더와 같이 테스트됩니다. 메소드를 호출합니다. MCP가 그 주위에 추가하는 것은, schemas, 감시, 범위 및 결과의 모양, <code>@nestjs/mcp/testing</code>가 기억에 있는 신청에 연결하는 진짜 MCP 클라이언트를 통해서 시험됩니다.</p>
<h2 id="unit-tests">Unit 테스트</h2>
<p>Unit Test는 인수와 상황에 대한 메소드를 호출합니다.</p>
<pre data-lang='typescript title="orders/orders.tools.spec"'><code>import type { McpContext } from '@nestjs/mcp';
import { OrdersService } from './orders.service.js';
import { OrdersTools } from './orders.tools.js';

describe('OrdersTools', () =&gt; {
  it('changes the delivery address', async () =&gt; {
    const orders = {
      changeAddress: vi
        .fn()
        .mockResolvedValue({
          id: 'ord_123',
          address: '12 Whisker Lane, Leeds',
          status: 'pending',
        }),
    };
    const tools = new OrdersTools(orders as unknown as OrdersService);
    const ctx = { authInfo: { clientId: 'support-desk' } } as McpContext;

    const result = await tools.changeAddress(
      { orderId: 'ord_123', address: '12 Whisker Lane, Leeds' },
      ctx,
    );

    expect(result).toEqual({
      orderId: 'ord_123',
      address: '12 Whisker Lane, Leeds',
      status: 'pending',
    });
    expect(orders.changeAddress).toHaveBeenCalledWith(
      'ord_123',
      '12 Whisker Lane, Leeds',
      'support-desk',
    );
  });
});</code></pre>
<p>직접 호출은 모든 모듈을 추가합니다. 인수는 유효하지 않습니다, 가드 및 인터셉터가 실행되지 않습니다, 반환 값은 MCP 결과로 전환되지 않습니다. 클라이언트는 그(것)들을 시험합니다.</p>
<h2 id="the-in-memory-client">in-memory 클라이언트</h2>
<p><code>connectMcpClient()</code>은 HTTP 엔드포인트와 동일한 핸들러를 통해 공식 MCP SDK의 클라이언트를 연결한다. 토큰 체크, 스키마 및 모든 가드, 인터셉터, 파이프 및 필터. HTTP 서버가 없습니다. 클라이언트는 <code>@modelcontextprotocol/client</code>, dev 의존성에서 옵니다:</p>
<pre data-lang="bash"><code>$ npm i --save-dev @modelcontextprotocol/client</code></pre>
<p>순서 API는 토큰이 필요하므로 테스트는 몇 가지 테스트 토큰을 알고있는 한 가지로 검증기를 대체합니다.</p>
<pre data-lang='typescript title="test/test-token.verifier"'><code>import type { McpTokenVerifier } from '@nestjs/mcp';
import type { AuthInfo } from '@modelcontextprotocol/server';

const TOKENS: Record&lt;
  string,
  { clientId: string; scopes: string[]; team?: string }
&gt; = {
  'support-token': {
    clientId: 'support-desk',
    scopes: ['orders:read', 'orders:write'],
    team: 'support',
  },
  'warehouse-token': {
    clientId: 'warehouse',
    scopes: ['orders:read', 'orders:write'],
    team: 'warehouse',
  },
  'reader-token': { clientId: 'reporting', scopes: ['orders:read'] },
};

export class TestTokenVerifier implements McpTokenVerifier {
  async verifyAccessToken(token: string): Promise&lt;AuthInfo | null&gt; {
    const found = TOKENS[token];
    if (!found) {
      return null;
    }
    return {
      token,
      clientId: found.clientId,
      scopes: found.scopes,
      expiresAt: Math.floor(Date.now() / 1000) + 3600,
      resource: new URL('https://api.catstore.example/mcp'),
      extra: { team: found.team },
    };
  }
}</code></pre>
<p>실제 토큰처럼, 테스트 토큰은 미래의 <code>expiresAt</code>과 서버의 <code>resource</code>를 필요로 합니다. 테스트는 검증 클래스를 강화하고 토큰과 연결합니다.</p>
<pre data-lang='typescript title="test/orders.e2e-spec"'><code>import { Test, type TestingModule } from '@nestjs/testing';
import type { Client } from '@modelcontextprotocol/client';
import { connectMcpClient } from '@nestjs/mcp/testing';
import { AppModule } from '../src/app.module.js';
import { IdentityProviderTokenVerifier } from '../src/auth/identity-provider-token.verifier.js';
import { TestTokenVerifier } from './test-token.verifier.js';

describe('cat-store MCP server', () =&gt; {
  let moduleRef: TestingModule;
  let client: Client;

  beforeAll(async () =&gt; {
    moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(IdentityProviderTokenVerifier)
      .useClass(TestTokenVerifier)
      .compile();
    client = await connectMcpClient(moduleRef, { token: 'support-token' });
  });

  afterAll(async () =&gt; {
    await client.close();
    await moduleRef.close();
  });

  it('lists the tools', async () =&gt; {
    const { tools } = await client.listTools();
    expect(tools.map((tool) =&gt; tool.name)).toEqual(
      expect.arrayContaining(['find-order', 'change-address']),
    );
  });

  it('finds an order', async () =&gt; {
    const result = await client.callTool({
      name: 'find-order',
      arguments: { orderId: 'ord_123' },
    });
    expect(result.isError).toBeFalsy();
    expect(result.content).toEqual([
      { type: 'text', text: expect.stringContaining('ord_123') },
    ]);
  });
});</code></pre>
<p>클라이언트는 SDK의 자체 <code>Client</code>: <code>listTools()</code>, <code>callTool()</code>, <code>readResource()</code>, <code>getPrompt()</code> 및 나머지는 보조 통화가 무엇인지.</p>
<h2 id="results-and-errors">결과와 오류</h2>
<p>도구에서 잘못되는 것은 결과 모델이 읽기, 테스트 예외는 아닙니다. <code>isError</code> 및 텍스트는 모델이 말한 것을 말한다 :</p>
<pre data-lang='typescript title="test/orders.e2e-spec"'><code>it('tells the model about arguments the schema refuses', async () =&gt; {
  const result = await client.callTool({
    name: 'change-address',
    arguments: { orderId: 'ord_123', address: 'Leeds' },
  });
  expect(result.isError).toBe(true);
  expect(result.content).toEqual([
    { type: 'text', text: expect.stringContaining('Input validation error') },
  ]);
});

it('returns structured content, as the output schema describes it', async () =&gt; {
  const result = await client.callTool({
    name: 'change-address',
    arguments: { orderId: 'ord_123', address: '12 Whisker Lane, Leeds' },
  });
  expect(result.structuredContent).toEqual({
    orderId: 'ord_123',
    address: '12 Whisker Lane, Leeds',
    status: 'pending',
  });
});

it('answers a guard refusal with a tool error', async () =&gt; {
  const warehouse = await connectMcpClient(moduleRef, {
    token: 'warehouse-token',
  });
  try {
    const result = await warehouse.callTool({
      name: 'change-address',
      arguments: { orderId: 'ord_123', address: '12 Whisker Lane, Leeds' },
    });
    expect(result).toMatchObject({
      isError: true,
      content: [{ type: 'text', text: 'Forbidden resource' }],
    });
  } finally {
    await warehouse.close();
  }
});</code></pre>
<p>리소스 및 신속한 JSON-RPC 오류로 응답합니다. 클라이언트가 다음과 같이 던집니다.</p>
<pre data-lang='typescript title="test/orders.e2e-spec"'><code>it('reads an order', async () =&gt; {
  const { contents } = await client.readResource({ uri: 'orders://ord_123' });
  expect(JSON.parse((contents[0] as { text: string }).text)).toMatchObject({
    id: 'ord_123',
  });
});

it('knows no order that does not exist', async () =&gt; {
  await expect(
    client.readResource({ uri: 'orders://ord_404' }),
  ).rejects.toThrow();
});

it('drafts a reply', async () =&gt; {
  const { messages } = await client.getPrompt({
    name: 'draft-reply',
    arguments: { orderId: 'ord_123', tone: 'friendly' },
  });
  expect(messages[0].content).toMatchObject({
    type: 'text',
    text: expect.stringContaining('friendly'),
  });
});</code></pre>
<h2 id="tokens-and-scopes">토큰과 범위</h2>
<p>각 토큰에 대한 클라이언트를 연결하면 테스트가 필요합니다. 도구가 선언하지 않고 호출은 메소드 실행 전에 실패, 오류가 더 많은 액세스에 대한 사용자를 요청하는 실제 클라이언트에게 알려줍니다. 토큰이없는 클라이언트는 모두 연결할 수 없습니다.</p>
<pre data-lang='typescript title="test/orders.e2e-spec"'><code>import {
  InsufficientScopeError,
  SdkHttpError,
} from '@modelcontextprotocol/client';

it('asks for orders:write to change an address', async () =&gt; {
  const reader = await connectMcpClient(moduleRef, { token: 'reader-token' });
  try {
    const error = await reader
      .callTool({
        name: 'change-address',
        arguments: { orderId: 'ord_123', address: '12 Whisker Lane, Leeds' },
      })
      .catch((e: unknown) =&gt; e);
    expect(error).toBeInstanceOf(InsufficientScopeError);
    expect(error).toMatchObject({ requiredScope: 'orders:write' });
  } finally {
    await reader.close();
  }
});

it('refuses a client without a token', async () =&gt; {
  await expect(connectMcpClient(moduleRef)).rejects.toBeInstanceOf(
    SdkHttpError,
  );
});</code></pre>
<h2 id="headers-and-protocol-revisions">Headers 및 프로토콜 개정</h2>
<p><code>headers</code>는 <code>ctx.request.headers</code>에서 더 낮은 케이스에서 읽는 모든 요구, <code>headers</code>를, 보냅니다. <code>era: 'legacy'</code>는 2025 프로토콜 개정의 클라이언트로 연결하여 서버가 모두 작동한다는 것을 확인하기 위해:</p>
<pre data-lang='typescript title="test/orders.e2e-spec"'><code>it('serves clients of the 2025 revisions', async () =&gt; {
  const legacy = await connectMcpClient(moduleRef, {
    token: 'support-token',
    era: 'legacy',
  });
  try {
    expect(legacy.getProtocolEra()).toBe('legacy');
    expect(
      (
        await legacy.callTool({
          name: 'find-order',
          arguments: { orderId: 'ord_123' },
        })
      ).isError,
    ).toBeFalsy();
  } finally {
    await legacy.close();
  }
});</code></pre>
<blockquote>
<p><strong>Hint</strong> in-memory 클라이언트는 endpoint의 경로가 끝나는 곳을 시작합니다: 미들웨어, 그리고 모듈의 <code>decorators</code>에 주어진 감시, 실행하지 마십시오, <code>ctx.request</code>는 일반 <code>{ method, url, headers }</code> 객체입니다. HTTP를 통해 경로에 무슨 일이 일어나는지 테스트하십시오.</p>
</blockquote>
<h2 id="every-primitive-at-once">한 번에 모든 원시</h2>
<p><code>McpRegistry</code>은 시작에서 발견 된 모듈을 보유합니다. 테스트는 설명과 같은 자신의 규칙에 모든 도구를 보유 할 수 있습니다 모델과 함께 작동 할 수 있습니다 :</p>
<pre data-lang='typescript title="test/orders.e2e-spec"'><code>import { McpRegistry } from '@nestjs/mcp';

it('describes every tool for the model', () =&gt; {
  for (const tool of moduleRef.get(McpRegistry).tools) {
    expect(
      tool.options.description?.length,
      \`\${tool.name} needs a description\`,
    ).toBeGreaterThan(20);
  }
});</code></pre>
<p>레지스트리는 <code>connectMcpClient()</code>가 처음 접목할 때 채워집니다. 이 경우 <code>moduleRef.init()</code>를 먼저 호출하십시오.</p>
<h2 id="over-http">HTTP에</h2>
<p>경로 자체, 글로벌 접두사, 미들웨어, CORS 및 <code>Origin</code> 체크는 소켓에 테스트됩니다. 무료 포트에 애플리케이션을 시작하고 요청에 따라 다음을 보내주십시오.</p>
<pre data-lang='typescript title="test/mcp-endpoint.e2e-spec"'><code>import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { AppModule } from '../src/app.module.js';

describe('MCP endpoint', () =&gt; {
  let app: INestApplication;
  let url: URL;

  const listTools = (headers: Record&lt;string, string&gt; = {}) =&gt;
    fetch(url, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        accept: 'application/json, text/event-stream',
        ...headers,
      },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list' }),
    });

  beforeAll(async () =&gt; {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleRef.createNestApplication();
    await app.listen(0);
    url = new URL('/mcp', await app.getUrl());
  });

  afterAll(() =&gt; app.close());

  it('points a client without a token at the metadata', async () =&gt; {
    const response = await listTools();
    expect(response.status).toBe(401);
    expect(response.headers.get('www-authenticate')).toContain(
      'resource_metadata=',
    );
  });

  it('refuses a page from another site', async () =&gt; {
    const response = await listTools({ origin: 'https://elsewhere.example' });
    expect(response.status).toBe(403);
  });
});</code></pre>
<h2 id="the-stdio-entry-point">stdio 항목의 점</h2>
<p><code>stdio.ts</code>을 테스트하려면 클라이언트가 그것을 실행하는 방법을, 애플리케이션을 구축하고, SDK의 stdio 수송으로 시작하십시오:</p>
<pre data-lang='typescript title="test/stdio.e2e-spec"'><code>import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';

it('serves the tools over stdio', async () =&gt; {
  const client = new Client({ name: 'stdio-e2e', version: '1.0.0' });
  await client.connect(
    new StdioClientTransport({
      command: process.execPath,
      args: ['dist/stdio.js'],
    }),
  );
  try {
    const { tools } = await client.listTools();
    expect(tools.map((tool) =&gt; tool.name)).toContain('find-order');
  } finally {
    await client.close();
  }
});</code></pre>
<p>클라이언트가 프로세스의 stdin을 닫고, 애플리케이션은 아래로 닫습니다. 그것은 보조가 종료 될 때.</p>
`,
  en: `<p>Tools, resources and prompts are methods of providers, so their logic is tested like any provider's: call the method. What MCP adds around it, the schemas, guards, scopes and the shape of the results, is tested through a real MCP client, which <code>@nestjs/mcp/testing</code> connects to the application in memory.</p>
<h2 id="unit-tests">Unit tests</h2>
<p>A unit test calls the method with the arguments and the context it needs:</p>
<pre data-lang='typescript title="orders/orders.tools.spec"'><code>import type { McpContext } from '@nestjs/mcp';
import { OrdersService } from './orders.service.js';
import { OrdersTools } from './orders.tools.js';

describe('OrdersTools', () =&gt; {
  it('changes the delivery address', async () =&gt; {
    const orders = {
      changeAddress: vi
        .fn()
        .mockResolvedValue({
          id: 'ord_123',
          address: '12 Whisker Lane, Leeds',
          status: 'pending',
        }),
    };
    const tools = new OrdersTools(orders as unknown as OrdersService);
    const ctx = { authInfo: { clientId: 'support-desk' } } as McpContext;

    const result = await tools.changeAddress(
      { orderId: 'ord_123', address: '12 Whisker Lane, Leeds' },
      ctx,
    );

    expect(result).toEqual({
      orderId: 'ord_123',
      address: '12 Whisker Lane, Leeds',
      status: 'pending',
    });
    expect(orders.changeAddress).toHaveBeenCalledWith(
      'ord_123',
      '12 Whisker Lane, Leeds',
      'support-desk',
    );
  });
});</code></pre>
<p>A direct call skips everything the module adds: the arguments aren't validated, guards and interceptors don't run, and the return value isn't turned into an MCP result. The client tests those.</p>
<h2 id="the-in-memory-client">The in-memory client</h2>
<p><code>connectMcpClient()</code> connects a client of the official MCP SDK to the application, through the same handler as the HTTP endpoint: the token check, the schemas, and every guard, interceptor, pipe and filter. It starts no HTTP server. The client comes from <code>@modelcontextprotocol/client</code>, a dev dependency:</p>
<pre data-lang="bash"><code>$ npm i --save-dev @modelcontextprotocol/client</code></pre>
<p>The order API requires a token, so the tests replace its verifier with one that knows a few test tokens:</p>
<pre data-lang='typescript title="test/test-token.verifier"'><code>import type { McpTokenVerifier } from '@nestjs/mcp';
import type { AuthInfo } from '@modelcontextprotocol/server';

const TOKENS: Record&lt;
  string,
  { clientId: string; scopes: string[]; team?: string }
&gt; = {
  'support-token': {
    clientId: 'support-desk',
    scopes: ['orders:read', 'orders:write'],
    team: 'support',
  },
  'warehouse-token': {
    clientId: 'warehouse',
    scopes: ['orders:read', 'orders:write'],
    team: 'warehouse',
  },
  'reader-token': { clientId: 'reporting', scopes: ['orders:read'] },
};

export class TestTokenVerifier implements McpTokenVerifier {
  async verifyAccessToken(token: string): Promise&lt;AuthInfo | null&gt; {
    const found = TOKENS[token];
    if (!found) {
      return null;
    }
    return {
      token,
      clientId: found.clientId,
      scopes: found.scopes,
      expiresAt: Math.floor(Date.now() / 1000) + 3600,
      resource: new URL('https://api.catstore.example/mcp'),
      extra: { team: found.team },
    };
  }
}</code></pre>
<p>Like a real token, a test token needs an <code>expiresAt</code> in the future and the server's <code>resource</code>. The tests override the verifier class, and connect with a token:</p>
<pre data-lang='typescript title="test/orders.e2e-spec"'><code>import { Test, type TestingModule } from '@nestjs/testing';
import type { Client } from '@modelcontextprotocol/client';
import { connectMcpClient } from '@nestjs/mcp/testing';
import { AppModule } from '../src/app.module.js';
import { IdentityProviderTokenVerifier } from '../src/auth/identity-provider-token.verifier.js';
import { TestTokenVerifier } from './test-token.verifier.js';

describe('cat-store MCP server', () =&gt; {
  let moduleRef: TestingModule;
  let client: Client;

  beforeAll(async () =&gt; {
    moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(IdentityProviderTokenVerifier)
      .useClass(TestTokenVerifier)
      .compile();
    client = await connectMcpClient(moduleRef, { token: 'support-token' });
  });

  afterAll(async () =&gt; {
    await client.close();
    await moduleRef.close();
  });

  it('lists the tools', async () =&gt; {
    const { tools } = await client.listTools();
    expect(tools.map((tool) =&gt; tool.name)).toEqual(
      expect.arrayContaining(['find-order', 'change-address']),
    );
  });

  it('finds an order', async () =&gt; {
    const result = await client.callTool({
      name: 'find-order',
      arguments: { orderId: 'ord_123' },
    });
    expect(result.isError).toBeFalsy();
    expect(result.content).toEqual([
      { type: 'text', text: expect.stringContaining('ord_123') },
    ]);
  });
});</code></pre>
<p>The client is the SDK's own <code>Client</code>: <code>listTools()</code>, <code>callTool()</code>, <code>readResource()</code>, <code>getPrompt()</code> and the rest are what an assistant calls.</p>
<h2 id="results-and-errors">Results and errors</h2>
<p>What goes wrong in a tool is a result the model reads, not an exception in the test. <code>isError</code> and the text say what the model was told:</p>
<pre data-lang='typescript title="test/orders.e2e-spec"'><code>it('tells the model about arguments the schema refuses', async () =&gt; {
  const result = await client.callTool({
    name: 'change-address',
    arguments: { orderId: 'ord_123', address: 'Leeds' },
  });
  expect(result.isError).toBe(true);
  expect(result.content).toEqual([
    { type: 'text', text: expect.stringContaining('Input validation error') },
  ]);
});

it('returns structured content, as the output schema describes it', async () =&gt; {
  const result = await client.callTool({
    name: 'change-address',
    arguments: { orderId: 'ord_123', address: '12 Whisker Lane, Leeds' },
  });
  expect(result.structuredContent).toEqual({
    orderId: 'ord_123',
    address: '12 Whisker Lane, Leeds',
    status: 'pending',
  });
});

it('answers a guard refusal with a tool error', async () =&gt; {
  const warehouse = await connectMcpClient(moduleRef, {
    token: 'warehouse-token',
  });
  try {
    const result = await warehouse.callTool({
      name: 'change-address',
      arguments: { orderId: 'ord_123', address: '12 Whisker Lane, Leeds' },
    });
    expect(result).toMatchObject({
      isError: true,
      content: [{ type: 'text', text: 'Forbidden resource' }],
    });
  } finally {
    await warehouse.close();
  }
});</code></pre>
<p>Resources and prompts answer with JSON-RPC errors instead, which the client throws:</p>
<pre data-lang='typescript title="test/orders.e2e-spec"'><code>it('reads an order', async () =&gt; {
  const { contents } = await client.readResource({ uri: 'orders://ord_123' });
  expect(JSON.parse((contents[0] as { text: string }).text)).toMatchObject({
    id: 'ord_123',
  });
});

it('knows no order that does not exist', async () =&gt; {
  await expect(
    client.readResource({ uri: 'orders://ord_404' }),
  ).rejects.toThrow();
});

it('drafts a reply', async () =&gt; {
  const { messages } = await client.getPrompt({
    name: 'draft-reply',
    arguments: { orderId: 'ord_123', tone: 'friendly' },
  });
  expect(messages[0].content).toMatchObject({
    type: 'text',
    text: expect.stringContaining('friendly'),
  });
});</code></pre>
<h2 id="tokens-and-scopes">Tokens and scopes</h2>
<p>Connect a client for each token a test needs. A call without the scopes its tool declares fails before the method runs, with the error that tells a real client to ask the user for more access. A client without a token can't connect at all:</p>
<pre data-lang='typescript title="test/orders.e2e-spec"'><code>import {
  InsufficientScopeError,
  SdkHttpError,
} from '@modelcontextprotocol/client';

it('asks for orders:write to change an address', async () =&gt; {
  const reader = await connectMcpClient(moduleRef, { token: 'reader-token' });
  try {
    const error = await reader
      .callTool({
        name: 'change-address',
        arguments: { orderId: 'ord_123', address: '12 Whisker Lane, Leeds' },
      })
      .catch((e: unknown) =&gt; e);
    expect(error).toBeInstanceOf(InsufficientScopeError);
    expect(error).toMatchObject({ requiredScope: 'orders:write' });
  } finally {
    await reader.close();
  }
});

it('refuses a client without a token', async () =&gt; {
  await expect(connectMcpClient(moduleRef)).rejects.toBeInstanceOf(
    SdkHttpError,
  );
});</code></pre>
<h2 id="headers-and-protocol-revisions">Headers and protocol revisions</h2>
<p><code>headers</code> sends request headers with every request, which guards read from <code>ctx.request.headers</code>, in lowercase. <code>era: 'legacy'</code> connects as a client of the 2025 protocol revisions, to check that the server works for both:</p>
<pre data-lang='typescript title="test/orders.e2e-spec"'><code>it('serves clients of the 2025 revisions', async () =&gt; {
  const legacy = await connectMcpClient(moduleRef, {
    token: 'support-token',
    era: 'legacy',
  });
  try {
    expect(legacy.getProtocolEra()).toBe('legacy');
    expect(
      (
        await legacy.callTool({
          name: 'find-order',
          arguments: { orderId: 'ord_123' },
        })
      ).isError,
    ).toBeFalsy();
  } finally {
    await legacy.close();
  }
});</code></pre>
<blockquote>
<p><strong>Hint</strong> The in-memory client starts where the endpoint's route ends: middleware, and guards given in the module's <code>decorators</code>, don't run, and <code>ctx.request</code> is a plain <code>{ method, url, headers }</code> object. Test what happens on the route over HTTP.</p>
</blockquote>
<h2 id="every-primitive-at-once">Every primitive at once</h2>
<p><code>McpRegistry</code> holds what the module found at startup. A test can hold every tool to rules of your own, such as a description the model can work with:</p>
<pre data-lang='typescript title="test/orders.e2e-spec"'><code>import { McpRegistry } from '@nestjs/mcp';

it('describes every tool for the model', () =&gt; {
  for (const tool of moduleRef.get(McpRegistry).tools) {
    expect(
      tool.options.description?.length,
      \`\${tool.name} needs a description\`,
    ).toBeGreaterThan(20);
  }
});</code></pre>
<p>The registry is filled when the application initializes, which <code>connectMcpClient()</code> does; without it, call <code>moduleRef.init()</code> first.</p>
<h2 id="over-http">Over HTTP</h2>
<p>The route itself, the global prefix, middleware, CORS and the <code>Origin</code> check, is tested over a socket. Start the application on a free port, and send requests to it:</p>
<pre data-lang='typescript title="test/mcp-endpoint.e2e-spec"'><code>import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { AppModule } from '../src/app.module.js';

describe('MCP endpoint', () =&gt; {
  let app: INestApplication;
  let url: URL;

  const listTools = (headers: Record&lt;string, string&gt; = {}) =&gt;
    fetch(url, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        accept: 'application/json, text/event-stream',
        ...headers,
      },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list' }),
    });

  beforeAll(async () =&gt; {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleRef.createNestApplication();
    await app.listen(0);
    url = new URL('/mcp', await app.getUrl());
  });

  afterAll(() =&gt; app.close());

  it('points a client without a token at the metadata', async () =&gt; {
    const response = await listTools();
    expect(response.status).toBe(401);
    expect(response.headers.get('www-authenticate')).toContain(
      'resource_metadata=',
    );
  });

  it('refuses a page from another site', async () =&gt; {
    const response = await listTools({ origin: 'https://elsewhere.example' });
    expect(response.status).toBe(403);
  });
});</code></pre>
<h2 id="the-stdio-entry-point">The stdio entry point</h2>
<p>To test <code>stdio.ts</code> the way a client launches it, build the application, and start it with the SDK's stdio transport:</p>
<pre data-lang='typescript title="test/stdio.e2e-spec"'><code>import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';

it('serves the tools over stdio', async () =&gt; {
  const client = new Client({ name: 'stdio-e2e', version: '1.0.0' });
  await client.connect(
    new StdioClientTransport({
      command: process.execPath,
      args: ['dist/stdio.js'],
    }),
  );
  try {
    const { tools } = await client.listTools();
    expect(tools.map((tool) =&gt; tool.name)).toContain('find-order');
  } finally {
    await client.close();
  }
});</code></pre>
<p>Closing the client closes the process's stdin, and the application shuts down, as it does when the assistant quits.</p>
`
})
