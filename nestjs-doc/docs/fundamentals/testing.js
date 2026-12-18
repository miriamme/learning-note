registerDocument("/fundamentals/testing", {
  ko: `<p>자동화된 테스트는 어떤 심각한 소프트웨어 개발 노력의 근본적인 부분입니다. 자동화는 개발 도중 개인 시험 또는 시험 스위트를 빨리 반복하게 쉬운, 그것에게 방출이 질과 성과 목표를 달성하는 것을 돕는 것을 돕습니다. 그것은 적용을 증가, 개발자에게 빠른 피드백 루프를 제공, 테스트는 소스 제어 체크 인, 기능 통합 및 버전 릴리스와 같은 개발 수명주기의 중요한 지점에서 실행을 보장합니다.</p>
<p>이 테스트는 단위 테스트, 엔드 투 엔드 (e2e) 테스트 및 통합 테스트를 포함하여 다양한 유형에 걸쳐 있습니다. 혜택이 명확하지만, 설정은 의식 할 수 있습니다. Nest는 효과적인 테스트를 포함하여 개발 모범 사례를 홍보하고 개발자와 팀 빌드 및 자동화 테스트를 돕는 다음 기능을 포함합니다. Nest:</p>
<ul>
<li>자동적으로 구성 요소 및 e2e 테스트를 위한 비계 단위 테스트</li>
<li>기본 툴링(테스트 러너와 같은 절연 모듈/application 로더를 구축)</li>
<li>테스트 툴에 대한 나머지 agnostic과 함께 <a href="https://vitest.dev/">Vitest</a> 및 <a href="https://github.com/visionmedia/supertest">Supertest</a>와의 통합을 제공합니다.</li>
<li>테스트 환경에서 사용할 수 있는 Nest 의존성 주입 시스템을 만들 수 있으므로 추가 설정없이 구성 요소를 조깅 할 수 있습니다.</li>
</ul>
<p>Nest가 특정 툴링을 강제하지 않기 때문에 어떤 테스트 프레임워크를 사용할 수 있습니다. 필요한 요소 교체 (테스트 런너와 같은), 그리고 당신은 여전히 Nest의 준비 테스트 시설에서 혜택을.</p>
<blockquote>
<p><strong>Hint</strong> Newly 생성 된 프로젝트는 기본적으로 Vitest를 사용합니다. Nest에 노출 된 테스트 API는 특정 런너에 의존하지 않습니다. 따라서 다른 도구와 동일한 패턴 작업도 마찬가지입니다.</p>
</blockquote>
<h2 id="installation">설치</h2>
<p>시작하려면 필요한 패키지를 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm i --save-dev @nestjs/testing</code></pre>
<h2 id="unit-testing">Unit 테스트</h2>
<p>다음 예제는 두 개의 클래스, <code>CatsController</code> 및 <code>CatsService</code>를 테스트합니다. <a href="https://vitest.dev/">Vitest</a>는 테스트 러너로 봉사하고 또한 조이, 스파이, 및 붓기를 위한 assertion 기능 그리고 시험 두 배 유틸리티를 제공합니다. 이 기본 테스트는 수동으로 클래스를 즉시 확인하고 컨트롤러 및 서비스가 API 계약을 충족하는 것을 확인합니다.</p>
<pre data-lang='typescript title="cats.controller.spec.ts"'><code>import { vi } from 'vitest';
import { CatsController } from './cats.controller.js';
import { CatsService } from './cats.service.js';

describe('CatsController', () =&gt; {
  let catsController: CatsController;
  let catsService: CatsService;

  beforeEach(() =&gt; {
    catsService = new CatsService();
    catsController = new CatsController(catsService);
  });

  describe('findAll', () =&gt; {
    it('should return an array of cats', async () =&gt; {
      const result = ['test'];
      vi.spyOn(catsService, 'findAll').mockImplementation(() =&gt; result);

      expect(await catsController.findAll()).toBe(result);
    });
  });
});</code></pre>
<pre data-lang='javascript title="cats.controller.spec.js"'><code>import { vi } from 'vitest';
import { CatsController } from './cats.controller.js';
import { CatsService } from './cats.service.js';

describe('CatsController', () =&gt; {
  let catsController;
  let catsService;

  beforeEach(() =&gt; {
    catsService = new CatsService();
    catsController = new CatsController(catsService);
  });

  describe('findAll', () =&gt; {
    it('should return an array of cats', async () =&gt; {
      const result = ['test'];
      vi.spyOn(catsService, 'findAll').mockImplementation(() =&gt; result);

      expect(await catsController.findAll()).toBe(result);
    });
  });
});</code></pre>
<blockquote>
<p><strong>Hint</strong>는 테스트 클래스의 테스트 파일을 유지. 테스트 파일 <code>.spec</code> 또는 <code>.test</code> 스프릭스가 있어야한다.</p>
</blockquote>
<p>위 표본이 삼관이기 때문에, 그것은 어떤 Nest 특정한 시험하지 않습니다. 그것은 심지어 의존성 주입을 사용하지 않습니다 (그것은 <code>CatsService</code>의 인스턴스를 <code>catsController</code> 직접 전달합니다). 테스트의이 형태, 수동으로 즉시 테스트되는 클래스를 호출, 종종 격리 된 테스트 호출, 프레임워크의 독립적이기 때문에. 다음 섹션에서는 Nest 기능의 더 광대한 사용을 만드는 애플리케이션을 테스트하는 데 도움이 더 진보 된 기능을 소개합니다.</p>
<h2 id="testing-utilities">테스트 유틸리티</h2>
<p><code>@nestjs/testing</code> 패키지는 더 강력한 테스트 프로세스를 위한 유틸리티 세트를 제공합니다. 내장 <code>Test</code> 클래스를 사용하여 이전 예제를 다시 작성하자:</p>
<pre data-lang='typescript title="cats.controller.spec.ts"'><code>import { vi } from 'vitest';
import { Test } from '@nestjs/testing';
import { CatsController } from './cats.controller.js';
import { CatsService } from './cats.service.js';

describe('CatsController', () =&gt; {
  let catsController: CatsController;
  let catsService: CatsService;

  beforeEach(async () =&gt; {
    const moduleRef = await Test.createTestingModule({
        controllers: [CatsController],
        providers: [CatsService],
      }).compile();

    catsService = moduleRef.get(CatsService);
    catsController = moduleRef.get(CatsController);
  });

  describe('findAll', () =&gt; {
    it('should return an array of cats', async () =&gt; {
      const result = ['test'];
      vi.spyOn(catsService, 'findAll').mockImplementation(() =&gt; result);

      expect(await catsController.findAll()).toBe(result);
    });
  });
});</code></pre>
<pre data-lang='javascript title="cats.controller.spec.js"'><code>import { vi } from 'vitest';
import { Test } from '@nestjs/testing';
import { CatsController } from './cats.controller.js';
import { CatsService } from './cats.service.js';

describe('CatsController', () =&gt; {
  let catsController;
  let catsService;

  beforeEach(async () =&gt; {
    const moduleRef = await Test.createTestingModule({
        controllers: [CatsController],
        providers: [CatsService],
      }).compile();

    catsService = moduleRef.get(CatsService);
    catsController = moduleRef.get(CatsController);
  });

  describe('findAll', () =&gt; {
    it('should return an array of cats', async () =&gt; {
      const result = ['test'];
      vi.spyOn(catsService, 'findAll').mockImplementation(() =&gt; result);

      expect(await catsController.findAll()).toBe(result);
    });
  });
});</code></pre>
<p><code>Test</code> 클래스는 전체 Nest 실행 시간을 근본적으로 모방하는 애플리케이션 실행 컨텍스트를 제공하지만, 조이팅 및 overriding을 포함한 클래스 인스턴스를 관리하기위한 후크를 제공합니다. <code>createTestingModule()</code> 메소드는 모듈 메타데이터 객체를 인수로 가져가(<code>@Module()</code> 데코레이터로 전달하는 것과 같은 객체)를 가지고 <code>TestingModuleBuilder</code> 인스턴스를 반환하며, 차례로는 몇 가지 방법을 제공합니다. 단위 테스트를 위해 중요한 것은 <code>compile()</code>입니다. 그것은 부트 스트랩 그것의 의존도 (similar에 애플리케이션은 <code>NestFactory.create()</code>을 사용하여 기존 <code>main.ts</code> 파일에 부트 스트랩), 및 테스트 준비가 <code>TestingModule</code>을 반환.</p>
<blockquote>
<p><strong>Hint</strong> <code>compile()</code> 방법은 비동기이므로 기다리고 있습니다. 모듈이 컴파일되면 <code>get()</code> 메소드를 사용하여 (제어기 및 프로바이더)를 선언하는 정적 인스턴스를 검색할 수 있습니다.</p>
</blockquote>
<p><code>TestingModule</code>은 동적적으로 범위 프로바이더 (전송 또는 요청시)를 해결 할 수 있는 기능을 포함하여 <a href="#/fundamentals/module-ref">모듈 참조</a> 클래스와 동일한 인스턴스 해상도 API를 노출합니다. <code>resolve()</code> 메소드를 사용하여 <code>get()</code> 메소드는 정적 인스턴스를 검색할 수 있습니다.</p>
<pre data-lang="typescript"><code>const moduleRef = await Test.createTestingModule({
  controllers: [CatsController],
  providers: [CatsService],
}).compile();

catsService = await moduleRef.resolve(CatsService);</code></pre>
<blockquote>
<p>경고 <code>resolve()</code> 방법은 자체 DI 컨테이너 하위 트리에서 제공하는 고유 한 인스턴스를 반환합니다. 각 하위 트리에는 독특한 컨텍스트 식별자가 있습니다. 이 메소드를 한 번 이상 호출하면 인스턴스 참조를 비교하면 해당 값이 동일하지 않습니다.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> <a href="#/fundamentals/module-ref">모듈 참조</a> 챕터의 기능에 대해 자세히 알아보세요.</p>
</blockquote>
<p>프로바이더의 생산 버전을 사용하는 대신, 당신은 테스트 목적을 위한 주문 프로바이더로 그것을 과도하게 할 수 있습니다. 예를 들어, 라이브 데이터베이스에 연결 대신 데이터베이스 서비스를 시뮬레이션 할 수 있습니다. Overrides는 end-to-end 테스트 섹션에서 덮여 있지만, 단위 테스트뿐만 아니라 사용할 수 있습니다. <a href="#/fundamentals/custom-providers">↗ custom provider</a> <a href="#/fundamentals/testing#end-to-end-testing">↗ end-to-end testing</a></p>
<h2 id="auto-mocking">Auto 조롱</h2>
<p>Nest는 또한 당신이 당신의 누락 된 종속의 모든에 적용 할 수 있는 조향 공장을 정의 할 수 있습니다. 수업이 많은 수의 의존도를 가지고 있으며, 모든 것을 모방하면 시간과 설정이 많이 걸릴 수 있습니다. 이 기능을 사용하기 위해 <code>createTestingModule()</code>에 <code>useMocker()</code> 방법을 체인, 당신의 의존성 조끼를 위한 공장을 통과하십시오. 공장은 선택적 토큰 ( Nest 프로바이더에 유효한 토큰)을 받고 모의 구현을 반환합니다. 아래 예제는 <code>vi.fn()</code>을 사용하여 <code>CatsService</code>에 대한 특정한 모조를 만듭니다.</p>
<pre data-lang="typescript"><code>import { vi } from 'vitest';

describe('CatsController', () =&gt; {
  let controller: CatsController;

  beforeEach(async () =&gt; {
    const moduleRef = await Test.createTestingModule({
      controllers: [CatsController],
    })
      .useMocker((token) =&gt; {
        const results = ['test1', 'test2'];
        if (token === CatsService) {
          return { findAll: vi.fn().mockResolvedValue(results) };
        }
      })
      .compile();

    controller = moduleRef.get(CatsController);
  });
});</code></pre>
<p>당신은 당신이 주문 프로바이더, 예를들면, <code>moduleRef.get(CatsService)</code>를 할 때 테스트 용기에서 이러한 조수를 검색 할 수 있습니다.</p>
<blockquote>
<p><strong>Hint</strong> 당신은 또한 스위트에 걸쳐 테스트 더블을 공유 할 때 <code>useMocker()</code>에 reusable 조이 공장 돕기를 직접 통과 할 수 있습니다.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> <code>REQUEST</code> 및 <code>INQUIRER</code> 프로바이더는 이미 상황에 미리 정의 된 때문에 자동 매치 될 수 없습니다. 그러나, 당신은 사용자 정의 프로바이더 구문 또는 <code>overrideProvider()</code> 방법을 사용하여 덮어쓰 수 있습니다.</p>
</blockquote>
<h2 id="end-to-end-testing">End-to-end 테스트</h2>
<p>개별 모듈과 클래스에 초점을 맞춘 단위 테스트와 달리, 최종 사용자들은 생산 시스템과 함께 있는 상호 작용의 종류와 모듈의 상호 작용을 다룹니다. 애플리케이션이 성장함에 따라 각 API 엔드포인트의 엔드투엔드 동작을 수동으로 테스트할 수 있습니다. 자동화된 엔드 투 엔드 테스트는 시스템의 전반적인 행동이 정확하고 만족하는 프로젝트 요구 사항을 충족한다는 것을 보증합니다. E2e 테스트는 단위 테스트에서 덮여있는 것과 비슷한 구성을 사용합니다. 또한 Nest는 <a href="https://github.com/visionmedia/supertest">Supertest</a> 라이브러리를 사용하여 HTTP 요청을 시뮬레이션하는 데 쉽게 사용할 수 있습니다.</p>
<pre data-lang='typescript title="cats.e2e-spec.ts"'><code>import request from 'supertest';
import { Test } from '@nestjs/testing';
import { CatsModule } from '../../src/cats/cats.module.js';
import { CatsService } from '../../src/cats/cats.service.js';
import { INestApplication } from '@nestjs/common';

describe('Cats', () =&gt; {
  let app: INestApplication;
  let catsService = { findAll: () =&gt; ['test'] };

  beforeAll(async () =&gt; {
    const moduleRef = await Test.createTestingModule({
      imports: [CatsModule],
    })
      .overrideProvider(CatsService)
      .useValue(catsService)
      .compile();

    app = moduleRef.createNestApplication();
    await app.init();
  });

  it(\`/GET cats\`, () =&gt; {
    return request(app.getHttpServer())
      .get('/cats')
      .expect(200)
      .expect({
        data: catsService.findAll(),
      });
  });

  afterAll(async () =&gt; {
    await app.close();
  });
});</code></pre>
<pre data-lang='javascript title="cats.e2e-spec.js"'><code>import request from 'supertest';
import { Test } from '@nestjs/testing';
import { CatsModule } from '../../src/cats/cats.module.js';
import { CatsService } from '../../src/cats/cats.service.js';

describe('Cats', () =&gt; {
  let app;
  let catsService = { findAll: () =&gt; ['test'] };

  beforeAll(async () =&gt; {
    const moduleRef = await Test.createTestingModule({
      imports: [CatsModule],
    })
      .overrideProvider(CatsService)
      .useValue(catsService)
      .compile();

    app = moduleRef.createNestApplication();
    await app.init();
  });

  it(\`/GET cats\`, () =&gt; {
    return request(app.getHttpServer())
      .get('/cats')
      .expect(200)
      .expect({
        data: catsService.findAll(),
      });
  });

  afterAll(async () =&gt; {
    await app.close();
  });
});</code></pre>
<blockquote>
<p>애플리케이션이 <a href="#/http/performance#node-adapter">Node 어댑터</a>에서 실행되면 <code>NodeAdapter</code> 인스턴스를 <code>createNestApplication()</code>로 전달합니다. 어댑터 없이 테스트 모듈은 Express 애플리케이션을 만듭니다. 따라서 테스트는 어댑터에서 애플리케이션을 사용하지 않으며 <code>@nestjs/platform-express</code> 패키지가 설치되지 않은 경우 실패합니다.</p>
<pre data-lang="ts"><code>app = moduleRef.createNestApplication&lt;NestNodeApplication&gt;(new NodeAdapter());</code></pre>
<p>Node 어댑터는 아래 보이는 Fastify 어댑터로 동일한 <code>app.inject()</code> 메소드를 가지고 있으므로, 테스트는 청취 서버 없이 요청을 보낼 수 있습니다.</p>
</blockquote>
<blockquote>
<p>HTTP 어댑터로 <a href="#/http/performance#fastify-adapter">Fastify</a>를 사용하는 경우 약간 다른 구성을 필요로하며 내장 테스트 기능을 가지고 있습니다.</p>
<pre data-lang="ts"><code>let app: NestFastifyApplication;

beforeAll(async () =&gt; {
  app = moduleRef.createNestApplication&lt;NestFastifyApplication&gt;(
    new FastifyAdapter(),
  );

  await app.init();
  await app.getHttpAdapter().getInstance().ready();
});

it(\`/GET cats\`, () =&gt; {
  return app
    .inject({
      method: 'GET',
      url: '/cats',
    })
    .then((result) =&gt; {
      expect(result.statusCode).toEqual(200);
      expect(result.payload).toEqual(/* expectedPayload */);
    });
});

afterAll(async () =&gt; {
  await app.close();
});</code></pre>
</blockquote>
<p>이 예제는 초기 설명 된 개념에 빌드합니다. <code>compile()</code> 방법 외에도 <code>createNestApplication()</code> 방법을 사용하여 전체 Nest 실행 환경을 즉시 구현합니다.</p>
<p>하나의 동굴: 애플리케이션이 <code>compile()</code> 방법로 컴파일되면 <code>HttpAdapterHost#httpAdapter</code>는 여전히 정의되지 않습니다. HTTP 어댑터 또는 서버가 컴파일 단계에서 생성되지 않기 때문입니다. 테스트가 <code>httpAdapter</code>이 필요하면 <code>createNestApplication()</code> 메소드를 사용하여 애플리케이션 인스턴스를 생성하거나 의존성 그래프가 초기화되는 동안이 의존성을 피하기 위해 프로젝트를 다시 설정하십시오.</p>
<p>예제를 깰 수 있습니다.</p>
<p>테스트는 <code>app</code> 변수에서 실행 <code>app</code>에 대한 참조를 저장하므로 HTTP 요청을 시뮬레이션 할 수 있습니다.</p>
<p>HTTP 요청은 Supertest에서 <code>request()</code> 함수와 시뮬레이션됩니다. 이 요청을 실행 Nest 앱으로 경로를 위해 테스트는 <code>request()</code>을 HTTP 청취자에게 참조합니다. (턴에서 Express 플랫폼에서 제공 될 수 있음). 건설 <code>request(app.getHttpServer())</code>를 파괴합니다. <code>request()</code>에 호출은 실제 HTTP 요청을 시뮬레이션하는 방법을 노출하는 Nest 앱에 연결된 HTTP 서버를 반환합니다. 예를 들어, <code>request(...).get('/cats')</code>는 네트워크에 들어오는 실제 <code>GET /cats</code> HTTP 요청과 동일하게 Nest 앱에 대한 요청을 시작한다.</p>
<p>예를 들어, <code>CatsService</code>의 변형 (test-double) 구현을 제공합니다. 이는 테스트가 확인 될 수 있습니다. <code>overrideProvider()</code>를 사용하여 이러한 교체 구현을 제공합니다. 마찬가지로 Nest는 <code>overrideModule()</code>, <code>overrideGuard()</code>, <code>overrideInterceptor()</code>, <code>overrideFilter()</code> 및 <code>overridePipe()</code> 방법을 사용하여 모듈, 가드, 인터셉터, 필터 및 파이프를 오버라이드 모듈, 가드 및 인터셉터에 제공합니다.</p>
<p>각의 역대 방법 (<code>overrideModule()</code>)는 <a href="#/fundamentals/custom-providers">사용자 정의 프로바이더</a>에 대해 설명한 세 가지 방법을 가진 객체를 반환합니다.</p>
<ul>
<li><code>useClass</code>: 객체(provider, guard, etc.)를 무시하는 인스턴스를 제공하는 인스턴스를 제공하는 클래스를 제공합니다.</li>
<li><code>useValue</code>: 객체를 무시하는 인스턴스를 공급합니다.</li>
<li><code>useFactory</code>: 객체를 과도하게 하는 인스턴스를 반환하는 <code>factory</code> 함수와 객체를 공급하고, 해당 함수를 전달하는 프로바이더를 나열하는 옵션 <code>inject</code> 배열을 선택합니다.</li>
</ul>
<p><code>overrideModule()</code>, 다른 한편으로는 <code>useModule()</code> 메소드를 가진 객체를 반환합니다. 이는 모듈을 공급하는 데 사용하므로 원래 모듈을 무시합니다.</p>
<pre data-lang="typescript"><code>const moduleRef = await Test.createTestingModule({
  imports: [AppModule],
})
  .overrideModule(CatsModule)
  .useModule(AlternateCatsModule)
  .compile();</code></pre>
<p>모듈은 참조에 의해 일치하므로 동적 모듈을 overriding하면 <code>overrideModule()</code>을 동일한 객체로 전달하여 애플리케이션에 등록 된 동적 모듈을 나타냅니다. 모듈의 공장 방법을 호출하면 다른 객체를 생성하고, 과도하게 침묵적으로 효과가 없습니다. <a href="#/fundamentals/dynamic-modules">↗ dynamic module</a></p>
<pre data-lang="typescript"><code>export const dynamicCatsModule = CatsModule.register({ folder: './cats' });

@Module({
  imports: [dynamicCatsModule],
})
export class AppModule {}</code></pre>
<pre data-lang="typescript"><code>const moduleRef = await Test.createTestingModule({
  imports: [AppModule],
})
  .overrideModule(dynamicCatsModule)
  .useModule(AlternateCatsModule)
  .compile();</code></pre>
<p>이 방법의 각, 차례로, <code>TestingModuleBuilder</code> 인스턴스를 반환, 그래서 당신은 유창한 스타일에 다른 방법을 체인 할 수. 체인의 끝에 <code>compile()</code>를 호출하여 Nest 즉석을 만들고 모듈을 초기화합니다. <a href="https://en.wikipedia.org/wiki/Fluent_interface">↗ fluent style</a></p>
<p>테스트 실행 시 사용자 지정 로그를 제공 할 수도 있습니다 (예를 들어, CI 서버에서). <code>setLogger()</code> 메소드를 사용 하 고 <code>LoggerService</code> 인터페이스를 충족 하는 객체를 전달 <code>TestingModuleBuilder</code> 테스트 중 로그에 대 한 방법 (기본적으로, 단지 "오류" 로그 콘솔에 기록 됩니다). 로그인한 것에 대한 주장은 <a href="#/fundamentals/testing#asserting-on-logs">CapturingLogger</a>를 사용합니다.</p>
<p>컴파일된 모듈에는 다음과 같은 테이블에 설명된 것과 같이 몇 가지 유용한 방법이 있습니다.</p>
<table>
<tr>
<td>
<code>createNestApplication()</code>
</td>
<td>주어진 모듈을 기반으로 Nest Application (<code>INestApplication</code> 인스턴스)를 작성하고 반환합니다. <code>init()</code> 메소드를 사용하여 애플리케이션을 수동으로 초기화해야 합니다.</td>
</tr>
<tr>
<td>
<code>createNestMicroservice()</code>
</td>
<td>주어진 모듈을 기반으로 Nest microservice (<code>INestMicroservice</code> 인스턴스)를 생성하고 반환합니다.</td>
</tr>
<tr>
<td>
<code>get()</code>
</td>
<td>Application context에서 사용할 수 있는 Controller 또는 Provider(Guards, Filter 등)의 정적 인스턴스를 검색합니다. <a href="#/fundamentals/module-ref">모듈 참조</a> 클래스의 동일한 방법을 사용합니다.</td>
</tr>
<tr>
<td>
<code>resolve()</code>
</td>
<td>컨트롤러 또는 프로바이더의 동적 생성 된 범위 인스턴스 (request or transient)를 검색 (Guards, 필터 등 포함) 애플리케이션 컨텍스트에서 사용할 수. <a href="#/fundamentals/module-ref">모듈 참조</a> 클래스의 동일한 방법을 사용합니다.</td>
</tr>
<tr>
<td>
<code>select()</code>
</td>
<td>모듈의 의존성 그래프를 통해 Navigates; 선택된 모듈에서 특정 인스턴스를 검색하는 데 사용할 수 있습니다 (<code>strict: true</code>) <code>get()</code> 방법에서 엄격한 모드와 함께 사용).</td>
</tr>
</table>
<blockquote>
<p><strong>Hint</strong>는 <code>test</code> 디렉터리에 e2e <code>test</code> 파일을 유지하십시오. 테스트 파일은 <code>.e2e-spec</code> suffix가 있어야 합니다.</p>
</blockquote>
<h2 id="testing-a-microservice">microservice를 테스트합니다.</h2>
<p>메시지 라우팅뿐만 아니라 핸들러를 테스트하려면 <code>createNestMicroservice()</code>과 마이크로서비스를 시작하고 운송을 통해 실제 요청을 보냅니다. 컨트롤러 메소드를 직접 호출하고, 이 메시지를 전달하는 것은 컨트롤러에 메시지 패턴입니다.</p>
<p>이 예제는 <code>@nestjs/microservices</code>에서 내장 TCP 전송을 사용하므로 외부 브로커가 필요하지 않습니다. 서버 포트를 <code>0</code>로 설정하여 운영 체제를 선택하여 무료 포트를 선택하고 <code>listen()</code>가 해결한 후 TCP 서버에서 포트를 읽습니다.</p>
<pre data-lang='typescript title="math.e2e-spec.ts"'><code>import { Controller } from '@nestjs/common';
import {
  ClientProxyFactory,
  MessagePattern,
  Transport,
} from '@nestjs/microservices';
import { Test } from '@nestjs/testing';
import type { AddressInfo, Server } from 'node:net';
import { firstValueFrom } from 'rxjs';

@Controller()
class MathController {
  @MessagePattern('sum')
  sum(values: number[]) {
    return values.reduce((total, value) =&gt; total + value, 0);
  }
}

it('routes a TCP message to the sum handler', async () =&gt; {
  const moduleRef = await Test.createTestingModule({
    controllers: [MathController],
  }).compile();
  const app = moduleRef.createNestMicroservice({
    transport: Transport.TCP,
    options: { port: 0 },
  });
  await app.listen();

  const { port } = app.unwrap&lt;Server&gt;().address() as AddressInfo;
  const client = ClientProxyFactory.create({
    transport: Transport.TCP,
    options: { port },
  });
  expect(await firstValueFrom(client.send('sum', [2, 3]))).toBe(5);

  await client.close();
  await app.close();
});</code></pre>
<h2 id="asserting-on-logs">로그에 대한 애스터팅</h2>
<p>코드 로그를 확인하려면 <code>CapturingLogger</code> (<code>@nestjs/testing</code>)에서 <code>setLogger()</code>로 전달됩니다. 그것은 프레임워크에서 모든 로그 호출을 기록하고 모든 <code>Logger</code> 인스턴스에서, 대신 인쇄의 구조 데이터로:</p>
<pre data-lang="typescript"><code>import { CapturingLogger, Test } from '@nestjs/testing';

const logger = new CapturingLogger();
const moduleRef = await Test.createTestingModule({
  providers: [PaymentsService],
})
  .setLogger(logger)
  .compile();

await moduleRef.get(PaymentsService).charge(order);

logger.assertLogged({ level: 'warn', context: 'PaymentsService', message: /retrying/ });
logger.assertNotLogged({ level: 'error' });</code></pre>
<p><code>assertLogged()</code>은 첫 번째 매칭 항목과 <code>assertNotLogged()</code>는 어떤 항목 일치하면 던집니다. <code>entries</code> (<code>assertLogged()</code> 용 캡처 된 하나, <code>assertNotLogged()</code> 용 일치 한 것)을 나열하는 일반 <code>Error</code>를 던짐, 그래서 그들은 어떤 테스트 러너와 함께 작동. <code>entries</code>를 직접 쿼리하려면 <code>entries</code>, <code>find()</code> 및 <code>filter()</code>을 사용하며 <code>clear()</code>을 호출하여 테스트 사이의 로그를 재설정합니다.</p>
<p>matcher는 모든 일치해야 하는 대상이 사전 함수 또는 대상입니다.</p>
<ul>
<li><code>level</code>: 로그 <code>level</code>.</li>
<li><code>context</code>: 문자열은 <code>context</code>을 정확히 일치, <code>RegExp</code>는 테스트에 대해.</li>
<li><code>message</code> : <code>message</code>이 포함될 때 문자열 일치는 <code>RegExp</code>가 테스트됩니다. 문자열 메시지만 (<code>Error</code>는 <code>message</code>을 통해 <code>message</code> 카운트로 기록됩니다.).</li>
<li><code>params</code>: 각 목록의 키가 깊게 Logger에 전달된 객체의 하나와 동일할 때 일치합니다.</li>
</ul>
<p>각 항목에는 <code>level</code>, <code>message</code>, <code>context</code>, <code>params</code>, <code>error</code>가 호출 (모든 경우), <code>stack</code> 및 <code>args</code>에 전달됩니다.</p>
<p>logger는 <code>NEST_LOG_LEVEL</code> 환경 변수에 관계없이 모든 레벨을 캡처합니다. 몇 가지를 캡처하려면 <code>logLevels</code> 옵션을 설정합니다. 또한 테스트 디버깅하면서 로그를 인쇄하려면 <code>print: true</code>를 통과하십시오. 다른 <code>ConsoleLogger</code> 옵션 (<code>json</code>와 같은)은 출력에 적용됩니다.</p>
<blockquote>
<p><strong>Hint</strong>는 <code>app.useLogger(logger)</code>로 로그를 설치할 수 있습니다. 그 경우, <code>compile()</code> 중 <code>InstanceLoader</code>에 의해 호출되기 전에 로그를 기록합니다. 캡처되지 않습니다.</p>
</blockquote>
<h2 id="overriding-globally-registered-enhancers">글로벌 등록 된 강화자를 배워</h2>
<p>글로벌 등록 보안 (또는 파이프, 인터셉터 또는 필터)이 있는 경우, 더 많은 단계를 통해 더 강화할 수 있습니다. recap에, 원래 등록은 다음과 같습니다 :</p>
<pre data-lang="typescript"><code>providers: [
  {
    provide: APP_GUARD,
    useClass: JwtAuthGuard,
  },
],</code></pre>
<p>이 <code>APP_*</code> 토큰을 통해 "다" 프로바이더로 가드를 등록합니다. <code>JwtAuthGuard</code>를 여기에서 교체 할 수 있도록 등록은이 슬롯의 기존 프로바이더를 사용해야 합니다.</p>
<pre data-lang="typescript"><code>providers: [
  {
    provide: APP_GUARD,
    useExisting: JwtAuthGuard,
    // ^^^^^^^^ notice the use of 'useExisting' instead of 'useClass'
  },
  JwtAuthGuard,
],</code></pre>
<blockquote>
<p><strong>Hint</strong> Change <code>useClass</code> to <code>useExisting</code> 는 토큰 뒤에 Nest 즉석이 아닌 등록 된 프로바이더를 참조합니다.</p>
</blockquote>
<p><code>JwtAuthGuard</code>은 이제 <code>TestingModule</code>를 만들 때 overridden 할 수 있는 정규 프로바이더로 Nest에 표시됩니다.</p>
<pre data-lang="typescript"><code>const moduleRef = await Test.createTestingModule({
  imports: [AppModule],
})
  .overrideProvider(JwtAuthGuard)
  .useClass(MockAuthGuard)
  .compile();</code></pre>
<p>모든 테스트는 이제 모든 요청에 <code>MockAuthGuard</code>을 사용합니다.</p>
<h2 id="testing-request-scoped-instances">테스트 요청-경시 인스턴스</h2>
<p>요청시 프로바이더는 각 수신 요청에 따라 고유하게 생성되며 요청 후 처리 된 후 인스턴스는 쓰레기 처리됩니다. 이 문제를 포즈, 당신이 테스트 요청에 특별히 생성 된 의존성 주입 하위 트리에 액세스 할 수 없기 때문에. <a href="#/fundamentals/injection-scopes">↗ Request-scoped</a></p>
<p>위 섹션에서 보이는 것과 같이 <code>resolve()</code> 방법은 동적 즉석 클래스를 검색합니다. 또한, 범위 프로바이더를 해결하는 것과 같이, 당신은 DI 컨테이너 하위 트리의 수명주기를 제어하는 고유의 컨텍스트 식별자를 통과 할 수 있습니다. 테스트 컨텍스트에서 두 개의 결합할 수 있습니다. <a href="#/fundamentals/module-ref#resolving-scoped-providers">↗ resolving scoped providers</a></p>
<p>전략은 모든 들어오는 요청에 대한 하위 트리를 만들 수있는이 특정 ID를 사용하여 컨텍스트 식별자 및 힘 Nest를 생성하는 것입니다. 이 방법은 테스트 요청을 위해 만든 인스턴스를 검색할 수 있습니다.</p>
<p>이를 달성하기 위해 <code>vi.spyOn()</code>을 <code>ContextIdFactory</code>에서 사용합니다.</p>
<pre data-lang="typescript"><code>const contextId = ContextIdFactory.create();
vi
  .spyOn(ContextIdFactory, 'getByRequest')
  .mockImplementation(() =&gt; contextId);</code></pre>
<p><code>contextId</code>을 사용하여 단일 생성 된 DI 컨테이너 하위 트리에 액세스 할 수 있습니다.</p>
<pre data-lang="typescript"><code>catsService = await moduleRef.resolve(CatsService, contextId);</code></pre>
`,
  en: `<p>Automated testing is an essential part of any serious software development effort. Automation makes it easy to repeat individual tests or test suites quickly during development, which helps ensure that releases meet quality and performance goals. It increases coverage, gives developers a faster feedback loop, and ensures that tests run at critical points in the development lifecycle, such as source control check-in, feature integration, and version release.</p>
<p>These tests span a variety of types, including unit tests, end-to-end (e2e) tests, and integration tests. While the benefits are clear, setting them up can be tedious. Nest promotes development best practices, including effective testing, and includes the following features to help developers and teams build and automate tests. Nest:</p>
<ul>
<li>automatically scaffolds default unit tests for components and e2e tests for applications</li>
<li>provides default tooling (such as a test runner that builds an isolated module/application loader)</li>
<li>provides integration with <a href="https://vitest.dev/">Vitest</a> and <a href="https://github.com/visionmedia/supertest">Supertest</a> while remaining agnostic to testing tools</li>
<li>makes the Nest dependency injection system available in the testing environment, so you can mock components without extra setup</li>
</ul>
<p>You can use any <strong>testing framework</strong> you like, because Nest doesn't force any specific tooling. Replace the elements you need (such as the test runner), and you still benefit from Nest's ready-made testing facilities.</p>
<blockquote>
<p><strong>Hint</strong> Newly generated projects use Vitest by default. The testing APIs exposed by Nest don't depend on a specific runner, so the same patterns work with other tools as well.</p>
</blockquote>
<h2 id="installation">Installation</h2>
<p>To get started, install the required package:</p>
<pre data-lang="bash"><code>$ npm i --save-dev @nestjs/testing</code></pre>
<h2 id="unit-testing">Unit testing</h2>
<p>The following example tests two classes, <code>CatsController</code> and <code>CatsService</code>, with <a href="https://vitest.dev/">Vitest</a>. Vitest serves as the test runner and also provides assertion functions and test-double utilities for mocking, spying, and stubbing. This basic test instantiates the classes manually and checks that the controller and service fulfill their API contract.</p>
<pre data-lang='typescript title="cats.controller.spec.ts"'><code>import { vi } from 'vitest';
import { CatsController } from './cats.controller.js';
import { CatsService } from './cats.service.js';

describe('CatsController', () =&gt; {
  let catsController: CatsController;
  let catsService: CatsService;

  beforeEach(() =&gt; {
    catsService = new CatsService();
    catsController = new CatsController(catsService);
  });

  describe('findAll', () =&gt; {
    it('should return an array of cats', async () =&gt; {
      const result = ['test'];
      vi.spyOn(catsService, 'findAll').mockImplementation(() =&gt; result);

      expect(await catsController.findAll()).toBe(result);
    });
  });
});</code></pre>
<pre data-lang='javascript title="cats.controller.spec.js"'><code>import { vi } from 'vitest';
import { CatsController } from './cats.controller.js';
import { CatsService } from './cats.service.js';

describe('CatsController', () =&gt; {
  let catsController;
  let catsService;

  beforeEach(() =&gt; {
    catsService = new CatsService();
    catsController = new CatsController(catsService);
  });

  describe('findAll', () =&gt; {
    it('should return an array of cats', async () =&gt; {
      const result = ['test'];
      vi.spyOn(catsService, 'findAll').mockImplementation(() =&gt; result);

      expect(await catsController.findAll()).toBe(result);
    });
  });
});</code></pre>
<blockquote>
<p><strong>Hint</strong> Keep your test files near the classes they test. Test files should have a <code>.spec</code> or <code>.test</code> suffix.</p>
</blockquote>
<p>Because the sample above is trivial, it doesn't test anything Nest-specific. It doesn't even use dependency injection (it passes an instance of <code>CatsService</code> to <code>catsController</code> directly). This form of testing, where you manually instantiate the classes being tested, is often called <strong>isolated testing</strong>, because it is independent of the framework. The following sections introduce more advanced capabilities that help you test applications that make more extensive use of Nest features.</p>
<h2 id="testing-utilities">Testing utilities</h2>
<p>The <code>@nestjs/testing</code> package provides a set of utilities for a more robust testing process. Let's rewrite the previous example using the built-in <code>Test</code> class:</p>
<pre data-lang='typescript title="cats.controller.spec.ts"'><code>import { vi } from 'vitest';
import { Test } from '@nestjs/testing';
import { CatsController } from './cats.controller.js';
import { CatsService } from './cats.service.js';

describe('CatsController', () =&gt; {
  let catsController: CatsController;
  let catsService: CatsService;

  beforeEach(async () =&gt; {
    const moduleRef = await Test.createTestingModule({
        controllers: [CatsController],
        providers: [CatsService],
      }).compile();

    catsService = moduleRef.get(CatsService);
    catsController = moduleRef.get(CatsController);
  });

  describe('findAll', () =&gt; {
    it('should return an array of cats', async () =&gt; {
      const result = ['test'];
      vi.spyOn(catsService, 'findAll').mockImplementation(() =&gt; result);

      expect(await catsController.findAll()).toBe(result);
    });
  });
});</code></pre>
<pre data-lang='javascript title="cats.controller.spec.js"'><code>import { vi } from 'vitest';
import { Test } from '@nestjs/testing';
import { CatsController } from './cats.controller.js';
import { CatsService } from './cats.service.js';

describe('CatsController', () =&gt; {
  let catsController;
  let catsService;

  beforeEach(async () =&gt; {
    const moduleRef = await Test.createTestingModule({
        controllers: [CatsController],
        providers: [CatsService],
      }).compile();

    catsService = moduleRef.get(CatsService);
    catsController = moduleRef.get(CatsController);
  });

  describe('findAll', () =&gt; {
    it('should return an array of cats', async () =&gt; {
      const result = ['test'];
      vi.spyOn(catsService, 'findAll').mockImplementation(() =&gt; result);

      expect(await catsController.findAll()).toBe(result);
    });
  });
});</code></pre>
<p>The <code>Test</code> class provides an application execution context that essentially mocks the full Nest runtime, but gives you hooks for managing class instances, including mocking and overriding. Its <code>createTestingModule()</code> method takes a module metadata object as its argument (the same object you pass to the <code>@Module()</code> decorator) and returns a <code>TestingModuleBuilder</code> instance, which in turn provides a few methods. For unit tests, the important one is <code>compile()</code>. It bootstraps a module with its dependencies (similar to the way an application is bootstrapped in the conventional <code>main.ts</code> file using <code>NestFactory.create()</code>), and returns a <code>TestingModule</code> that is ready for testing.</p>
<blockquote>
<p><strong>Hint</strong> The <code>compile()</code> method is <strong>asynchronous</strong>, so you have to await it. Once the module is compiled, you can retrieve any <strong>static</strong> instance it declares (controllers and providers) using the <code>get()</code> method.</p>
</blockquote>
<p><code>TestingModule</code> exposes the same instance-resolution API as the <a href="#/fundamentals/module-ref">module reference</a> class, including the ability to dynamically resolve scoped providers (transient or request-scoped). Use the <code>resolve()</code> method for this (the <code>get()</code> method can only retrieve static instances).</p>
<pre data-lang="typescript"><code>const moduleRef = await Test.createTestingModule({
  controllers: [CatsController],
  providers: [CatsService],
}).compile();

catsService = await moduleRef.resolve(CatsService);</code></pre>
<blockquote>
<p><strong>Warning</strong> The <code>resolve()</code> method returns a unique instance of the provider from its own <strong>DI container sub-tree</strong>. Each sub-tree has a unique context identifier. If you call this method more than once and compare the instance references, you'll see that they are not equal.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> Learn more about its features in the <a href="#/fundamentals/module-ref">module reference</a> chapter.</p>
</blockquote>
<p>Instead of using the production version of a provider, you can override it with a <a href="#/fundamentals/custom-providers">custom provider</a> for testing purposes. For example, you can mock a database service instead of connecting to a live database. Overrides are covered in the <a href="#/fundamentals/testing#end-to-end-testing">end-to-end testing</a> section, but they're available for unit tests as well.</p>
<h2 id="auto-mocking">Auto mocking</h2>
<p>Nest also lets you define a mock factory to apply to all of your missing dependencies. This is useful when a class has a large number of dependencies and mocking all of them would take a lot of time and setup. To use this feature, chain the <code>useMocker()</code> method onto <code>createTestingModule()</code>, passing a factory for your dependency mocks. The factory receives an optional token (any token that is valid for a Nest provider) and returns a mock implementation. The example below creates a specific mock for <code>CatsService</code> using <code>vi.fn()</code>.</p>
<pre data-lang="typescript"><code>import { vi } from 'vitest';

describe('CatsController', () =&gt; {
  let controller: CatsController;

  beforeEach(async () =&gt; {
    const moduleRef = await Test.createTestingModule({
      controllers: [CatsController],
    })
      .useMocker((token) =&gt; {
        const results = ['test1', 'test2'];
        if (token === CatsService) {
          return { findAll: vi.fn().mockResolvedValue(results) };
        }
      })
      .compile();

    controller = moduleRef.get(CatsController);
  });
});</code></pre>
<p>You can retrieve these mocks from the testing container as you would custom providers, e.g., <code>moduleRef.get(CatsService)</code>.</p>
<blockquote>
<p><strong>Hint</strong> You can also pass a reusable mock factory helper directly to <code>useMocker()</code> when you want to share test doubles across suites.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> <code>REQUEST</code> and <code>INQUIRER</code> providers cannot be auto-mocked, because they're already predefined in the context. However, you can <em>overwrite</em> them using the custom provider syntax or the <code>overrideProvider()</code> method.</p>
</blockquote>
<h2 id="end-to-end-testing">End-to-end testing</h2>
<p>Unlike unit testing, which focuses on individual modules and classes, end-to-end (e2e) testing covers the interaction of classes and modules at a more aggregate level, closer to the kind of interaction that end users have with the production system. As an application grows, it becomes hard to manually test the end-to-end behavior of each API endpoint. Automated end-to-end tests help ensure that the overall behavior of the system is correct and meets project requirements. E2e tests use a configuration similar to the one covered in <strong>unit testing</strong>. In addition, Nest makes it easy to use the <a href="https://github.com/visionmedia/supertest">Supertest</a> library to simulate HTTP requests.</p>
<pre data-lang='typescript title="cats.e2e-spec.ts"'><code>import request from 'supertest';
import { Test } from '@nestjs/testing';
import { CatsModule } from '../../src/cats/cats.module.js';
import { CatsService } from '../../src/cats/cats.service.js';
import { INestApplication } from '@nestjs/common';

describe('Cats', () =&gt; {
  let app: INestApplication;
  let catsService = { findAll: () =&gt; ['test'] };

  beforeAll(async () =&gt; {
    const moduleRef = await Test.createTestingModule({
      imports: [CatsModule],
    })
      .overrideProvider(CatsService)
      .useValue(catsService)
      .compile();

    app = moduleRef.createNestApplication();
    await app.init();
  });

  it(\`/GET cats\`, () =&gt; {
    return request(app.getHttpServer())
      .get('/cats')
      .expect(200)
      .expect({
        data: catsService.findAll(),
      });
  });

  afterAll(async () =&gt; {
    await app.close();
  });
});</code></pre>
<pre data-lang='javascript title="cats.e2e-spec.js"'><code>import request from 'supertest';
import { Test } from '@nestjs/testing';
import { CatsModule } from '../../src/cats/cats.module.js';
import { CatsService } from '../../src/cats/cats.service.js';

describe('Cats', () =&gt; {
  let app;
  let catsService = { findAll: () =&gt; ['test'] };

  beforeAll(async () =&gt; {
    const moduleRef = await Test.createTestingModule({
      imports: [CatsModule],
    })
      .overrideProvider(CatsService)
      .useValue(catsService)
      .compile();

    app = moduleRef.createNestApplication();
    await app.init();
  });

  it(\`/GET cats\`, () =&gt; {
    return request(app.getHttpServer())
      .get('/cats')
      .expect(200)
      .expect({
        data: catsService.findAll(),
      });
  });

  afterAll(async () =&gt; {
    await app.close();
  });
});</code></pre>
<blockquote>
<p><strong>Hint</strong> If your application runs on the <a href="#/http/performance#node-adapter">Node adapter</a>, pass a <code>NodeAdapter</code> instance to <code>createNestApplication()</code> as well. Without an adapter, the testing module creates an Express application, so the tests don't run on the adapter your application uses, and they fail if the <code>@nestjs/platform-express</code> package is not installed:</p>
<pre data-lang="ts"><code>app = moduleRef.createNestApplication&lt;NestNodeApplication&gt;(new NodeAdapter());</code></pre>
<p>The Node adapter has the same <code>app.inject()</code> method as the Fastify adapter shown below, so the tests can send requests without a listening server.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> If you use <a href="#/http/performance#fastify-adapter">Fastify</a> as your HTTP adapter, it requires a slightly different configuration and has built-in testing capabilities:</p>
<pre data-lang="ts"><code>let app: NestFastifyApplication;

beforeAll(async () =&gt; {
  app = moduleRef.createNestApplication&lt;NestFastifyApplication&gt;(
    new FastifyAdapter(),
  );

  await app.init();
  await app.getHttpAdapter().getInstance().ready();
});

it(\`/GET cats\`, () =&gt; {
  return app
    .inject({
      method: 'GET',
      url: '/cats',
    })
    .then((result) =&gt; {
      expect(result.statusCode).toEqual(200);
      expect(result.payload).toEqual(/* expectedPayload */);
    });
});

afterAll(async () =&gt; {
  await app.close();
});</code></pre>
</blockquote>
<p>This example builds on the concepts described earlier. In addition to the <code>compile()</code> method, it uses the <code>createNestApplication()</code> method to instantiate a full Nest runtime environment.</p>
<p>One caveat: when your application is compiled with the <code>compile()</code> method, <code>HttpAdapterHost#httpAdapter</code> is still undefined, because no HTTP adapter or server has been created during the compilation phase. If your test requires the <code>httpAdapter</code>, use the <code>createNestApplication()</code> method to create the application instance, or refactor your project to avoid this dependency while the dependency graph is initialized.</p>
<p>Let's break down the example.</p>
<p>The test saves a reference to the running app in the <code>app</code> variable, so it can use it to simulate HTTP requests.</p>
<p>HTTP requests are simulated with the <code>request()</code> function from Supertest. To route these requests to the running Nest app, the test passes <code>request()</code> a reference to the HTTP listener that underlies Nest (which, in turn, may be provided by the Express platform). Hence the construction <code>request(app.getHttpServer())</code>. The call to <code>request()</code> returns a wrapped HTTP server, connected to the Nest app, which exposes methods to simulate an actual HTTP request. For example, <code>request(...).get('/cats')</code> initiates a request to the Nest app that is identical to an <strong>actual</strong> <code>GET /cats</code> HTTP request coming in over the network.</p>
<p>The example also provides an alternate (test-double) implementation of <code>CatsService</code> that returns a hard-coded value the test can check for. Use <code>overrideProvider()</code> to provide such an alternate implementation. Similarly, Nest provides the <code>overrideModule()</code>, <code>overrideGuard()</code>, <code>overrideInterceptor()</code>, <code>overrideFilter()</code>, and <code>overridePipe()</code> methods to override modules, guards, interceptors, filters, and pipes, respectively.</p>
<p>Each of the override methods (except <code>overrideModule()</code>) returns an object with three methods that mirror those described for <a href="#/fundamentals/custom-providers">custom providers</a>:</p>
<ul>
<li><code>useClass</code>: you supply a class that is instantiated to provide the instance that overrides the object (provider, guard, etc.).</li>
<li><code>useValue</code>: you supply an instance that overrides the object.</li>
<li><code>useFactory</code>: you supply an object with a <code>factory</code> function that returns an instance that overrides the object, and an optional <code>inject</code> array listing the providers to pass to that function.</li>
</ul>
<p><code>overrideModule()</code>, on the other hand, returns an object with the <code>useModule()</code> method, which you use to supply a module that overrides the original module:</p>
<pre data-lang="typescript"><code>const moduleRef = await Test.createTestingModule({
  imports: [AppModule],
})
  .overrideModule(CatsModule)
  .useModule(AlternateCatsModule)
  .compile();</code></pre>
<p>Modules are matched by <strong>reference</strong>, so when overriding a <a href="#/fundamentals/dynamic-modules">dynamic module</a>, pass <code>overrideModule()</code> the same object that represents the registered dynamic module in the application. Calling the module's factory method again produces a different object, and the override silently has no effect:</p>
<pre data-lang="typescript"><code>export const dynamicCatsModule = CatsModule.register({ folder: './cats' });

@Module({
  imports: [dynamicCatsModule],
})
export class AppModule {}</code></pre>
<pre data-lang="typescript"><code>const moduleRef = await Test.createTestingModule({
  imports: [AppModule],
})
  .overrideModule(dynamicCatsModule)
  .useModule(AlternateCatsModule)
  .compile();</code></pre>
<p>Each of these methods, in turn, returns the <code>TestingModuleBuilder</code> instance, so you can chain them with other methods in the <a href="https://en.wikipedia.org/wiki/Fluent_interface">fluent style</a>. Call <code>compile()</code> at the end of the chain to make Nest instantiate and initialize the module.</p>
<p>You may also want to provide a custom logger when the tests run (for example, on a CI server). Use the <code>setLogger()</code> method and pass an object that fulfills the <code>LoggerService</code> interface to tell the <code>TestingModuleBuilder</code> how to log during tests (by default, only "error" logs are written to the console). To assert on what was logged, use the <a href="#/fundamentals/testing#asserting-on-logs"><code>CapturingLogger</code></a>.</p>
<p>The compiled module has several useful methods, as described in the following table:</p>
<table>
<tr>
<td>
<code>createNestApplication()</code>
</td>
<td>
      Creates and returns a Nest application (<code>INestApplication</code> instance) based on the given module.
      Note that you must manually initialize the application using the <code>init()</code> method.
    </td>
</tr>
<tr>
<td>
<code>createNestMicroservice()</code>
</td>
<td>
      Creates and returns a Nest microservice (<code>INestMicroservice</code> instance) based on the given module.
    </td>
</tr>
<tr>
<td>
<code>get()</code>
</td>
<td>
      Retrieves a static instance of a controller or provider (including guards, filters, etc.) available in the application context. Works like the same method of the <a href="#/fundamentals/module-ref">module reference</a> class.
    </td>
</tr>
<tr>
<td>
<code>resolve()</code>
</td>
<td>
      Retrieves a dynamically created scoped instance (request or transient) of a controller or provider (including guards, filters, etc.) available in the application context. Works like the same method of the <a href="#/fundamentals/module-ref">module reference</a> class.
    </td>
</tr>
<tr>
<td>
<code>select()</code>
</td>
<td>
      Navigates through the module's dependency graph; can be used to retrieve a specific instance from the selected module (used along with strict mode (<code>strict: true</code>) in the <code>get()</code> method).
    </td>
</tr>
</table>
<blockquote>
<p><strong>Hint</strong> Keep your e2e test files inside the <code>test</code> directory. Test files should have an <code>.e2e-spec</code> suffix.</p>
</blockquote>
<h2 id="testing-a-microservice">Testing a microservice</h2>
<p>To test message routing as well as the handler, start the microservice with <code>createNestMicroservice()</code> and send an actual request through its transport. Unlike calling the controller method directly, this exercises the mapping from the message pattern to the controller.</p>
<p>This example uses the built-in TCP transport from <code>@nestjs/microservices</code>, so it doesn't need an external broker. Set the server port to <code>0</code> to let the operating system choose a free port, then read that port from the TCP server after <code>listen()</code> resolves.</p>
<pre data-lang='typescript title="math.e2e-spec.ts"'><code>import { Controller } from '@nestjs/common';
import {
  ClientProxyFactory,
  MessagePattern,
  Transport,
} from '@nestjs/microservices';
import { Test } from '@nestjs/testing';
import type { AddressInfo, Server } from 'node:net';
import { firstValueFrom } from 'rxjs';

@Controller()
class MathController {
  @MessagePattern('sum')
  sum(values: number[]) {
    return values.reduce((total, value) =&gt; total + value, 0);
  }
}

it('routes a TCP message to the sum handler', async () =&gt; {
  const moduleRef = await Test.createTestingModule({
    controllers: [MathController],
  }).compile();
  const app = moduleRef.createNestMicroservice({
    transport: Transport.TCP,
    options: { port: 0 },
  });
  await app.listen();

  const { port } = app.unwrap&lt;Server&gt;().address() as AddressInfo;
  const client = ClientProxyFactory.create({
    transport: Transport.TCP,
    options: { port },
  });
  expect(await firstValueFrom(client.send('sum', [2, 3]))).toBe(5);

  await client.close();
  await app.close();
});</code></pre>
<h2 id="asserting-on-logs">Asserting on logs</h2>
<p>To check what your code logs, pass a <code>CapturingLogger</code> (exported from <code>@nestjs/testing</code>) to <code>setLogger()</code>. It records every log call, from the framework and from every <code>Logger</code> instance, as structured data instead of printing it:</p>
<pre data-lang="typescript"><code>import { CapturingLogger, Test } from '@nestjs/testing';

const logger = new CapturingLogger();
const moduleRef = await Test.createTestingModule({
  providers: [PaymentsService],
})
  .setLogger(logger)
  .compile();

await moduleRef.get(PaymentsService).charge(order);

logger.assertLogged({ level: 'warn', context: 'PaymentsService', message: /retrying/ });
logger.assertNotLogged({ level: 'error' });</code></pre>
<p><code>assertLogged()</code> returns the first matching entry, and <code>assertNotLogged()</code> throws if any entry matches. Both throw a plain <code>Error</code> that lists the entries (the captured ones for <code>assertLogged()</code>, the matching ones for <code>assertNotLogged()</code>), so they work with any test runner. To query the entries yourself, use <code>entries</code>, <code>find()</code> and <code>filter()</code>, and call <code>clear()</code> to reset the logger between tests.</p>
<p>A matcher is either a predicate function or an object whose criteria must all match:</p>
<ul>
<li><code>level</code>: the log level.</li>
<li><code>context</code>: a string matches the context exactly, a <code>RegExp</code> is tested against it.</li>
<li><code>message</code>: a string matches when the message contains it, a <code>RegExp</code> is tested against it. Only string messages match (an <code>Error</code> logged as the message counts, through its message).</li>
<li><code>params</code>: matches when each listed key is deeply equal to the one in the object passed to the logger.</li>
</ul>
<p>Each entry has the <code>level</code>, <code>message</code>, <code>context</code>, <code>params</code>, the <code>error</code> passed to the call (if any), the <code>stack</code> and the raw <code>args</code>.</p>
<p>The logger captures every level, regardless of the <code>NEST_LOG_LEVEL</code> environment variable. To capture fewer, set the <code>logLevels</code> option. To also print the logs while debugging a test, pass <code>print: true</code>; the other <code>ConsoleLogger</code> options (such as <code>json</code>) then apply to the output.</p>
<blockquote>
<p><strong>Hint</strong> You can also install the logger with <code>app.useLogger(logger)</code>. In that case, logs written before the call (for example, by the <code>InstanceLoader</code> during <code>compile()</code>) aren't captured.</p>
</blockquote>
<h2 id="overriding-globally-registered-enhancers">Overriding globally registered enhancers</h2>
<p>If you have a globally registered guard (or pipe, interceptor, or filter), you need to take a few more steps to override that enhancer. To recap, the original registration looks like this:</p>
<pre data-lang="typescript"><code>providers: [
  {
    provide: APP_GUARD,
    useClass: JwtAuthGuard,
  },
],</code></pre>
<p>This registers the guard as a "multi" provider through the <code>APP_*</code> token. To be able to replace <code>JwtAuthGuard</code> here, the registration needs to use an existing provider in this slot:</p>
<pre data-lang="typescript"><code>providers: [
  {
    provide: APP_GUARD,
    useExisting: JwtAuthGuard,
    // ^^^^^^^^ notice the use of 'useExisting' instead of 'useClass'
  },
  JwtAuthGuard,
],</code></pre>
<blockquote>
<p><strong>Hint</strong> Change <code>useClass</code> to <code>useExisting</code> to reference a registered provider instead of having Nest instantiate it behind the token.</p>
</blockquote>
<p><code>JwtAuthGuard</code> is now visible to Nest as a regular provider that can be overridden when creating the <code>TestingModule</code>:</p>
<pre data-lang="typescript"><code>const moduleRef = await Test.createTestingModule({
  imports: [AppModule],
})
  .overrideProvider(JwtAuthGuard)
  .useClass(MockAuthGuard)
  .compile();</code></pre>
<p>All your tests now use <code>MockAuthGuard</code> on every request.</p>
<h2 id="testing-request-scoped-instances">Testing request-scoped instances</h2>
<p><a href="#/fundamentals/injection-scopes">Request-scoped</a> providers are created uniquely for each incoming <strong>request</strong>, and the instance is garbage-collected after the request has been processed. This poses a problem, because you can't access a dependency injection sub-tree generated specifically for a tested request.</p>
<p>As shown in the sections above, the <code>resolve()</code> method retrieves a dynamically instantiated class. Also, as described in <a href="#/fundamentals/module-ref#resolving-scoped-providers">resolving scoped providers</a>, you can pass a unique context identifier to control the lifecycle of a DI container sub-tree. You can combine the two in a testing context.</p>
<p>The strategy is to generate a context identifier beforehand and force Nest to use this particular ID to create a sub-tree for all incoming requests. This way, you can retrieve the instances created for a tested request.</p>
<p>To accomplish this, use <code>vi.spyOn()</code> on the <code>ContextIdFactory</code>:</p>
<pre data-lang="typescript"><code>const contextId = ContextIdFactory.create();
vi
  .spyOn(ContextIdFactory, 'getByRequest')
  .mockImplementation(() =&gt; contextId);</code></pre>
<p>You can now use the <code>contextId</code> to access a single generated DI container sub-tree for any subsequent request.</p>
<pre data-lang="typescript"><code>catsService = await moduleRef.resolve(CatsService, contextId);</code></pre>
`
})
