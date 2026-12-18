registerDocument("/fundamentals/custom-providers", {
  ko: `<p>이어 챕터는 다양한 종속 주입 (DI)과 Nest가 어떻게 사용했는지에 만족했습니다. 인스턴스(often service Provider)를 클래스에 주입하는 구성자 기반 의존성 주입입니다. Dependency 주입은 기본 수준에서 Nest 핵심으로 건설됩니다. 지금까지, 우리는 하나의 메인 패턴 만 탐구했습니다. 애플리케이션은 더 복잡하게 성장하므로 DI 시스템의 전체 기능 세트가 필요할 수 있으므로이 장은 더 자세히 살펴보십시오. <a href="#/providers#dependency-injection">↗ constructor-based</a></p>
<h2 id="di-fundamentals">의존성 주입의 기본 원리</h2>
<p>의존성 주입은 IoC 콘테이너 (우리의 경우에, NestJS 주배 체계에서)에 의존의 즉석을 삭제하는 통제 (IoC) 기술의 inversion입니다)는 당신의 자신의 부호에서 불완전하게 하는 대신에. 이 예에서 어떤 일이 일어나는지 검사합시다. <a href="https://en.wikipedia.org/wiki/Inversion_of_control">↗ inversion of control (IoC)</a> <a href="#/providers">↗ 프로바이더</a></p>
<p>먼저 프로바이더를 정의합니다. <code>@Injectable()</code> 데코레이터는 <code>CatsService</code> 클래스를 프로바이더로 표시합니다.</p>
<pre data-lang='typescript title="cats.service.ts"'><code>import { Injectable } from '@nestjs/common';
import type { Cat } from './interfaces/cat.interface.js';

@Injectable()
export class CatsService {
  private readonly cats: Cat[] = [];

  findAll(): Cat[] {
    return this.cats;
  }
}</code></pre>
<pre data-lang='javascript title="cats.service.js"'><code>import { Injectable } from '@nestjs/common';

@Injectable()
export class CatsService {
  constructor() {
    this.cats = [];
  }

  findAll() {
    return this.cats;
  }
}</code></pre>
<p>그런 다음 Nest가 프로바이더를 컨트롤러 클래스로 주입하도록 요청합니다.</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>import { Controller, Get } from '@nestjs/common';
import { CatsService } from './cats.service.js';
import type { Cat } from './interfaces/cat.interface.js';

@Controller('cats')
export class CatsController {
  constructor(private catsService: CatsService) {}

  @Get()
  async findAll(): Promise&lt;Cat[]&gt; {
    return this.catsService.findAll();
  }
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>import { Controller, Get, Dependencies } from '@nestjs/common';
import { CatsService } from './cats.service.js';

@Controller('cats')
@Dependencies(CatsService)
export class CatsController {
  constructor(catsService) {
    this.catsService = catsService;
  }

  @Get()
  async findAll() {
    return this.catsService.findAll();
  }
}</code></pre>
<p>마지막으로, 우리는 Nest IoC 콘테이너를 가진 프로바이더를 등록합니다:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { CatsController } from './cats/cats.controller.js';
import { CatsService } from './cats/cats.service.js';

@Module({
  controllers: [CatsController],
  providers: [CatsService],
})
export class AppModule {}</code></pre>
<p>3개의 중요한 단계는 이 일을 만듭니다:</p>
<ol>
<li><code>cats.service.ts</code>에서 <code>@Injectable()</code> 데코레이터는 Nest IoC 컨테이너가 관리 할 수 있는 클래스로 <code>CatsService</code>을 선언합니다.</li>
<li><code>cats.controller.ts</code>에서 <code>CatsController</code>는 생성기 주입을 가진 <code>CatsService</code> 토큰에 의존성을 선언합니다.</li>
</ol>
<pre data-lang="typescript"><code>  constructor(private catsService: CatsService)</code></pre>
<ol start="3">
<li><code>app.module.ts</code>에서는 <code>cats.service.ts</code> 파일에서 클래스 <code>CatsService</code>를 가진 토큰 <code>CatsService</code>를 연결합니다. 아래의 <a href="#/fundamentals/custom-providers#standard-providers">표준 프로바이더</a> 섹션은 이 협회 (등록이라고도 함)가 발생했는지 정확히 보여줍니다.</li>
</ol>
<p>Nest IoC 콘테이너가 <code>CatsController</code>를 즉시 전달할 때, 그것은 어떤 종속든지를 위한 첫번째 보기를 봅니다*. <code>CatsService</code> 의존성을 발견하면 <code>CatsService</code> 토큰을 보며 등록 단계 (#3 위) 당 <code>CatsService</code> 클래스를 반환합니다. <code>SINGLETON</code> 범위 (기본값)를 모을 때 Nest는 <code>CatsService</code> 인스턴스를 생성하고 캐시를 생성하고, 이미 캐시된 경우, 기존의 것을 반환합니다.</p>
<p>*이 설명은 점을 설명하는 것이 간단합니다. 현실에서, 의존성을 위한 코드를 분석하는 것은 애플리케이션 부트 스트랩에 일어나는 정교한 프로세스입니다. 한 키 속성은 의존성 분석 (또는 "통역성 그래프를 측정")이 넣는 것입니다 : 위의 예에서 <code>CatsService</code> 자체가 의존성이있는 경우, 그도 해결 될 것입니다. 의존성 그래프는 정확한 순서로 해결되는 것을 보장하며, 근본적으로 "bottom up" 이 메커니즘은 복잡한 의존성 그래프를 관리하기 위해 당신에게 도움이됩니다.</p>
<h2 id="standard-providers">표준 프로바이더</h2>
<p><code>@Module()</code> 데코레이터에 더 가까이 봐 보자. <code>app.module</code>에서 우리는 선언 :</p>
<pre data-lang="typescript"><code>@Module({
  controllers: [CatsController],
  providers: [CatsService],
})</code></pre>
<p><code>providers</code> 속성은 <code>providers</code>의 배열을 가지고 있습니다. 지금까지, 우리는 클래스 이름 목록으로 <code>providers</code>을 공급했습니다. 사실, 구문 <code>providers: [CatsService]</code>는 더 완전한 구문을 위해 간략합니다.</p>
<pre data-lang="typescript"><code>providers: [
  {
    provide: CatsService,
    useClass: CatsService,
  },
];</code></pre>
<p>이 명시된 구조는 등록 프로세스를 보여줍니다: 클래스 <code>CatsService</code>과 토큰 <code>CatsService</code>을 연관시킵니다. 짧은 표기는 가장 일반적인 사용 사례에 대한 편의성이며, 토큰은 동일한 이름과 클래스의 인스턴스를 요청하는 데 사용됩니다.</p>
<h2 id="custom-providers">사용자 정의 프로바이더</h2>
<p>때때로 당신의 필요조건은 어떤 표준 프로바이더 제안든지 넘어갑니다. 예를 들면:</p>
<ul>
<li>Nest 즉석 (또는 캐시된 인스턴스를 반환) 클래스를 가지고 대신 사용자 지정 인스턴스를 만들려면.</li>
<li>두 번째 의존성에서 기존 클래스를 재사용하고 싶습니다.</li>
<li>테스트에 대한 모의 버전으로 클래스를 배워하고 싶습니다.</li>
</ul>
<p>Nest는 이러한 사례를 처리하기 위해 사용자 정의 프로바이더를 정의하고 정의 할 수 있는 몇 가지 방법을 제공합니다. 다음 섹션은 각 것을 통해 걸어 봅니다.</p>
<blockquote>
<p><strong>Hint</strong> 만약 신뢰할수 있는 해상도로 문제가 발생하면 <code>NEST_DEBUG</code> 환경 변수를 설정하여 시작 중에 추가 의존성 해결 로그를 얻을 수 있습니다.</p>
</blockquote>
<h2 id="value-providers-usevalue">값 프로바이더 <code>useValue</code></h2>
<p><code>useValue</code> 구문은 상수도의 주입에 유용하며, Nest 컨테이너에 외부 라이브러리를 넣고, 또는 모의 객체로 실제 구현을 대체합니다. 예를 들어, Nest를 사용하려는 suppose는 테스트 목적으로 <code>CatsService</code>를 사용하도록 합니다.</p>
<pre data-lang="typescript"><code>import { CatsService } from './cats.service.js';

const mockCatsService = {
  /* mock implementation
  ...
  */
};

@Module({
  imports: [CatsModule],
  providers: [
    {
      provide: CatsService,
      useValue: mockCatsService,
    },
  ],
})
export class AppModule {}</code></pre>
<p>이 예에서 <code>CatsService</code> 토큰은 <code>mockCatsService</code> 모의 객체에 해결합니다. <code>useValue</code>는 값이 필요합니다. 이 경우 <code>CatsService</code> 클래스와 동일한 인터페이스를 가진 리터 객체가 교체됩니다. TypeScript의 구조형 태핑 때문에, <code>new</code>로 만든 리터 객체 또는 클래스 인스턴스를 포함하여 호환 인터페이스를 가진 객체를 사용할 수 있습니다. <a href="https://www.typescriptlang.org/docs/handbook/type-compatibility.html">↗ structural typing</a></p>
<h2 id="non-class-based-provider-tokens">비표준 프로바이더 토큰</h2>
<p>지금까지, 우리는 우리의 프로바이더 토큰 (<code>provide</code> 재산의 가치 <code>providers</code> 배열에 목록으로 만들어진 프로바이더의 가치)로 클래스 이름을 사용했습니다. 이 표준 패턴은 생성기 기반 주입과 함께 사용되며 토큰은 클래스 이름입니다. ( 토큰에 대한 리프레시를 위한 디디베이스.) 때때로 문자열이나 기호를 DI 토큰으로 사용할 수 있는 유연성이 필요합니다. 예를 들면: <a href="#/providers#dependency-injection">↗ constructor-based injection</a> <a href="#/fundamentals/custom-providers#di-fundamentals">↗ 의존성 주입의 기본 원리</a></p>
<pre data-lang="typescript"><code>import { connection } from './connection.js';

@Module({
  providers: [
    {
      provide: 'CONNECTION',
      useValue: connection,
    },
  ],
})
export class AppModule {}</code></pre>
<p>이 예에서, 우리는 문자열 값이 높은 토큰 (<code>'CONNECTION'</code>)을 외부 파일에서 가져온 <code>connection</code> 객체로 연결합니다.</p>
<blockquote>
<p>string 외에, 토큰 값으로 JavaScript 기호 또는 TypeScript <a href="https://www.typescriptlang.org/docs/handbook/enums.html">enums</a>를 사용할 수 있습니다. <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol">↗ symbols</a></p>
</blockquote>
<p>표준 생성기 기반 주입 패턴은 클래스 이름과 선언 할 수 있는 의존성을 요구합니다. <code>'CONNECTION'</code> 사용자 정의 프로바이더, 그러나, 문자열 값이 높은 토큰을 사용합니다. 프로바이더를 주입하려면 <code>@Inject()</code> 꾸러미를 사용하여 단일 인수가됩니다. 토큰. <a href="#/providers#dependency-injection">↗ constructor-based injection</a></p>
<pre data-lang="typescript"><code>@Injectable()
export class CatsRepository {
  constructor(@Inject('CONNECTION') connection: Connection) {}
}</code></pre>
<pre data-lang="javascript"><code>@Injectable()
@Dependencies('CONNECTION')
export class CatsRepository {
  constructor(connection) {}
}</code></pre>
<blockquote>
<p><code>@Inject()</code> 데코레이터는 <code>@nestjs/common</code> 패키지에서 가져오기됩니다.</p>
</blockquote>
<p><code>@Inject()</code>은 구성 인자 매개 변수에 제한되지 않습니다. 클래스 속성에 적용 할 수 있습니다. 해당 속성에 대한 속성 기반 주입을 참조하십시오. <a href="#/providers#property-based-injection">↗ property-based injection</a></p>
<p>위의 예는 문자열 <code>'CONNECTION'</code>을 직접 사용합니다. 깨끗한 코드 조직의 경우 <code>constants.ts</code>와 같은 별도의 파일에 토큰을 정의하고 기호 또는 enums로 필요한 곳에 가져다줍니다.</p>
<h2 id="interfaces-and-abstract-classes">인터페이스와 요약 클래스</h2>
<p>TypeScript 유형과 인터페이스는 컴파일 중에 지워져 있으므로 Nest는 실행시에 참조할 수 없습니다. 인터페이스는 신뢰할 수 있는 형태를 설명할 수 있지만, DI 토큰으로 자체적으로 사용할 수 없습니다.</p>
<p>Nest는 런타임 토큰을 통해 프로바이더를 해결하기 때문에, 인터페이스를 위해 프로바이더를 등록할 때 문자열 또는 <code>Symbol</code> 토큰을 사용합니다.</p>
<pre data-lang="typescript"><code>export interface LoggerService {
  log(message: string): void;
}

export const LOGGER_SERVICE = Symbol('LOGGER_SERVICE');

@Injectable()
export class PinoLoggerService implements LoggerService {
  log(message: string) {
    // implementation details
  }
}

@Module({
  providers: [
    {
      provide: LOGGER_SERVICE,
      useClass: PinoLoggerService,
    },
  ],
})
export class AppModule {}</code></pre>
<p>이 프로바이더를 주입하려면 토큰을 <code>@Inject()</code> 데코레이터로 전달하십시오.</p>
<pre data-lang="typescript"><code>@Injectable()
export class CatsService {
  constructor(
    @Inject(LOGGER_SERVICE)
    private readonly logger: LoggerService,
  ) {}
}</code></pre>
<p>인터페이스와 달리, 실행 시간에 존재합니다. TypeScript 계약과 DI 토큰 모두로 요약 클래스를 사용할 수 있습니다.</p>
<pre data-lang="typescript"><code>export abstract class LoggerService {
  abstract log(message: string): void;
}

@Injectable()
export class PinoLoggerService implements LoggerService {
  log(message: string) {
    // implementation details
  }
}

@Module({
  providers: [
    {
      provide: LoggerService,
      useClass: PinoLoggerService,
    },
  ],
})
export class AppModule {}</code></pre>
<p>요약 클래스 토큰으로, 생성기 기반 주입은 직접 요약 클래스 유형을 사용하고 <code>@Inject()</code>을 요구하지 않습니다.</p>
<pre data-lang="typescript"><code>@Injectable()
export class CatsService {
  constructor(private readonly logger: LoggerService) {}
}</code></pre>
<p>실행 DI 토큰이 클래스에서 분리되어야 할 때 문자열 또는 <code>Symbol</code> 토큰을 사용하십시오. <code>Symbol</code> 토큰은 라이브러리 및 더 큰 애플리케이션에 특히 유용합니다. 각 기호에는 동일한 문자열 토큰을 사용할 때 발생할 수 있는 사고 충돌을 피하는 고유 한 실행 시간 정체성을 가지고 있습니다. 기호 토큰을 사용할 때, 공유된 파일에서 내보내고 프로바이더가 등록되고 주입되는 동일한 기호 인스턴스를 재사용합니다. 한 개의 artifact가 계약과 실행 시간 토큰 모두 역할을 할 때 요약 클래스를 사용하며 간단하게 생성기 주입을 선호합니다. 일반 인터페이스는 컴파일 시간 검사 및 DI 토큰이 필요하지 않은 경우 유형이 사용 될 때 좋은 선택 남아 있습니다.</p>
<h2 id="class-providers-useclass">클래스 프로바이더 <code>useClass</code></h2>
<p><code>useClass</code> 구문은 역동적으로 토큰이 해결되는 클래스를 결정합니다. 예를 들어, suppose는 추상적 (또는 기본) <code>ConfigService</code> 클래스를 가지고 있으며, 현재 환경에 따라 구성 서비스의 다른 구현을 제공하기 위해 Nest를 원합니다. 다음 코드는이 전략을 구현합니다.</p>
<pre data-lang="typescript"><code>const configServiceProvider = {
  provide: ConfigService,
  useClass:
    process.env.NODE_ENV === 'development'
      ? DevelopmentConfigService
      : ProductionConfigService,
};

@Module({
  providers: [configServiceProvider],
})
export class AppModule {}</code></pre>
<p>이 표본에 있는 2개의 세부사항은 주목할 가치가 있습니다. 먼저, 우리는 <code>configServiceProvider</code>을 리터 객체로 정의하고, 모듈 데코레이터 <code>providers</code> 속성에 전달합니다. 이것은 단지 코드 조직; 그것은 기능적으로이 장에서 지금까지 사용되는 예와 동일합니다.</p>
<p>둘째, 토큰으로 <code>ConfigService</code> 클래스 이름을 사용합니다. <code>ConfigService</code>에 따라 어떤 클래스를 들어, Nest는 제공된 클래스 (<code>DevelopmentConfigService</code> 또는 <code>ProductionConfigService</code>)의 인스턴스를 주입하고 다른 곳에서 선언 될 수있는 기본 구현을 overriding (예를 들어, <code>ConfigService</code>는 <code>@Injectable()</code> 데코레이터 선언).</p>
<h2 id="factory-providers-usefactory">팩토리 프로바이더 <code>useFactory</code></h2>
<p><code>useFactory</code> 구문은 동적인 프로바이더를 만들 수 있습니다. 프로바이더의 가치는 공장 기능 반환의 무엇이든입니다. 공장 기능은 필요에 따라 간단하고 복잡 할 수 있습니다. 간단한 공장은 다른 어떤 프로바이더든지에 달려 있지 않을지도 모릅니다. 더 복잡한 공장은 그 결과를 계산해야 할 프로바이더를 주입 할 수 있습니다. 후자 케이스의 경우 공장 프로바이더 구문에는 관련 메커니즘의 쌍이 있습니다.</p>
<ol>
<li>공장 기능은 (선택) 인수를 받아들일 수 있습니다.</li>
<li>(선택 사항) <code>inject</code> 속성은 Nest가 해결하고 즉시의 공장 기능에 인수로 전달하는 다양한 프로바이더를 허용합니다. 이 프로바이더는 또한 선택으로 표시될 수 있습니다. 두 목록은 관련이 있습니다. Nest는 <code>inject</code> 목록에서 동일한 순서에서 인수로 공장 함수로 인스턴스를 전달합니다. 아래 예제는이를 보여줍니다.</li>
</ol>
<pre data-lang="typescript"><code>const connectionProvider = {
  provide: 'CONNECTION',
  useFactory: (optionsProvider: MyOptionsProvider, optionalProvider?: string) =&gt; {
    const options = optionsProvider.get();
    return new DatabaseConnection(options);
  },
  inject: [MyOptionsProvider, { token: 'SomeOptionalProvider', optional: true }],
  //       \\______________/             \\__________________/
  //        This provider                The provider with this token
  //        is mandatory.                can resolve to \`undefined\`.
};

@Module({
  providers: [
    connectionProvider,
    MyOptionsProvider, // class-based provider
    // { provide: 'SomeOptionalProvider', useValue: 'anything' },
  ],
})
export class AppModule {}</code></pre>
<pre data-lang="javascript"><code>const connectionProvider = {
  provide: 'CONNECTION',
  useFactory: (optionsProvider, optionalProvider) =&gt; {
    const options = optionsProvider.get();
    return new DatabaseConnection(options);
  },
  inject: [MyOptionsProvider, { token: 'SomeOptionalProvider', optional: true }],
  //       \\______________/            \\__________________/
  //        This provider               The provider with this token
  //        is mandatory.               can resolve to \`undefined\`.
};

@Module({
  providers: [
    connectionProvider,
    MyOptionsProvider, // class-based provider
    // { provide: 'SomeOptionalProvider', useValue: 'anything' },
  ],
})
export class AppModule {}</code></pre>
<h2 id="alias-providers-useexisting">별칭 프로바이더 <code>useExisting</code></h2>
<p><code>useExisting</code> syntax는 기존 프로바이더의 별명을 만들 수 있도록 동일한 프로바이더에 액세스 할 수 있는 두 가지 방법을 제공합니다. 아래 예에서 (문자 기반) 토큰 <code>'AliasedLoggerService'</code>는 (class-based) 토큰 <code>LoggerService</code>의 별칭입니다. 두 가지 다른 의존성, <code>'AliasedLoggerService'</code>에 하나, <code>LoggerService</code>에 하나. 두 종속점이 <code>SINGLETON</code> 범위로 지정되면, 둘 모두 같은 인스턴스로 해결합니다.</p>
<pre data-lang="typescript"><code>@Injectable()
class LoggerService {
  /* implementation details */
}

const loggerAliasProvider = {
  provide: 'AliasedLoggerService',
  useExisting: LoggerService,
};

@Module({
  providers: [LoggerService, loggerAliasProvider],
})
export class AppModule {}</code></pre>
<h2 id="non-service-based-providers">Non-service 기반 프로바이더</h2>
<p>프로바이더는 종종 공급 서비스를 제공하지만, 그들은 그에 제한되지 않습니다. 프로바이더는 어떤 가치를 공급할 수 있습니다. 예를 들어, 프로바이더는 현재 환경에 따라 구성 객체를 공급할 수 있습니다.</p>
<pre data-lang="typescript"><code>const configFactory = {
  provide: 'CONFIG',
  useFactory: () =&gt; {
    return process.env.NODE_ENV === 'development' ? devConfig : prodConfig;
  },
};

@Module({
  providers: [configFactory],
})
export class AppModule {}</code></pre>
<h2 id="export-custom-provider">내보내기 사용자 정의 프로바이더</h2>
<p>어떤 프로바이더와 같이, 주문 프로바이더는 그것의 declaring 단위에 배열됩니다. 다른 모듈에 표시하려면 토큰 또는 전체 프로바이더 객체를 사용하여 그것을 내보내야합니다.</p>
<p>다음 예제는 토큰에 의해 프로바이더를 내보내기합니다.</p>
<pre data-lang="typescript"><code>const connectionFactory = {
  provide: 'CONNECTION',
  useFactory: (optionsProvider: OptionsProvider) =&gt; {
    const options = optionsProvider.get();
    return new DatabaseConnection(options);
  },
  inject: [OptionsProvider],
};

@Module({
  providers: [connectionFactory],
  exports: ['CONNECTION'],
})
export class AppModule {}</code></pre>
<pre data-lang="javascript"><code>const connectionFactory = {
  provide: 'CONNECTION',
  useFactory: (optionsProvider) =&gt; {
    const options = optionsProvider.get();
    return new DatabaseConnection(options);
  },
  inject: [OptionsProvider],
};

@Module({
  providers: [connectionFactory],
  exports: ['CONNECTION'],
})
export class AppModule {}</code></pre>
<p>또는, 전체 프로바이더 객체를 내보내기:</p>
<pre data-lang="typescript"><code>const connectionFactory = {
  provide: 'CONNECTION',
  useFactory: (optionsProvider: OptionsProvider) =&gt; {
    const options = optionsProvider.get();
    return new DatabaseConnection(options);
  },
  inject: [OptionsProvider],
};

@Module({
  providers: [connectionFactory],
  exports: [connectionFactory],
})
export class AppModule {}</code></pre>
<pre data-lang="javascript"><code>const connectionFactory = {
  provide: 'CONNECTION',
  useFactory: (optionsProvider) =&gt; {
    const options = optionsProvider.get();
    return new DatabaseConnection(options);
  },
  inject: [OptionsProvider],
};

@Module({
  providers: [connectionFactory],
  exports: [connectionFactory],
})
export class AppModule {}</code></pre>
`,
  en: `<p>Earlier chapters touched on various aspects of <strong>dependency injection (DI)</strong> and how Nest uses it. One example is <a href="#/providers#dependency-injection">constructor-based</a> dependency injection, which injects instances (often service providers) into classes. Dependency injection is built into the Nest core at a fundamental level. So far, we've explored only one main pattern. As your application grows more complex, you may need the full feature set of the DI system, so this chapter explores it in more detail.</p>
<h2 id="di-fundamentals">DI fundamentals</h2>
<p>Dependency injection is an <a href="https://en.wikipedia.org/wiki/Inversion_of_control">inversion of control (IoC)</a> technique in which you delegate the instantiation of dependencies to the IoC container (in our case, the NestJS runtime system) instead of instantiating them imperatively in your own code. Let's examine what happens in this example from the <a href="#/providers">Providers</a> chapter.</p>
<p>First, we define a provider. The <code>@Injectable()</code> decorator marks the <code>CatsService</code> class as a provider.</p>
<pre data-lang='typescript title="cats.service.ts"'><code>import { Injectable } from '@nestjs/common';
import type { Cat } from './interfaces/cat.interface.js';

@Injectable()
export class CatsService {
  private readonly cats: Cat[] = [];

  findAll(): Cat[] {
    return this.cats;
  }
}</code></pre>
<pre data-lang='javascript title="cats.service.js"'><code>import { Injectable } from '@nestjs/common';

@Injectable()
export class CatsService {
  constructor() {
    this.cats = [];
  }

  findAll() {
    return this.cats;
  }
}</code></pre>
<p>Then we request that Nest inject the provider into our controller class:</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>import { Controller, Get } from '@nestjs/common';
import { CatsService } from './cats.service.js';
import type { Cat } from './interfaces/cat.interface.js';

@Controller('cats')
export class CatsController {
  constructor(private catsService: CatsService) {}

  @Get()
  async findAll(): Promise&lt;Cat[]&gt; {
    return this.catsService.findAll();
  }
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>import { Controller, Get, Dependencies } from '@nestjs/common';
import { CatsService } from './cats.service.js';

@Controller('cats')
@Dependencies(CatsService)
export class CatsController {
  constructor(catsService) {
    this.catsService = catsService;
  }

  @Get()
  async findAll() {
    return this.catsService.findAll();
  }
}</code></pre>
<p>Finally, we register the provider with the Nest IoC container:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { CatsController } from './cats/cats.controller.js';
import { CatsService } from './cats/cats.service.js';

@Module({
  controllers: [CatsController],
  providers: [CatsService],
})
export class AppModule {}</code></pre>
<p>Three key steps make this work:</p>
<ol>
<li>In <code>cats.service.ts</code>, the <code>@Injectable()</code> decorator declares <code>CatsService</code> as a class that the Nest IoC container can manage.</li>
<li>In <code>cats.controller.ts</code>, <code>CatsController</code> declares a dependency on the <code>CatsService</code> token with constructor injection:</li>
</ol>
<pre data-lang="typescript"><code>  constructor(private catsService: CatsService)</code></pre>
<ol start="3">
<li>In <code>app.module.ts</code>, we associate the token <code>CatsService</code> with the class <code>CatsService</code> from the <code>cats.service.ts</code> file. The <a href="#/fundamentals/custom-providers#standard-providers">Standard providers</a> section below shows exactly how this association (also called <em>registration</em>) occurs.</li>
</ol>
<p>When the Nest IoC container instantiates a <code>CatsController</code>, it first looks for any dependencies*. When it finds the <code>CatsService</code> dependency, it looks up the <code>CatsService</code> token, which returns the <code>CatsService</code> class, per the registration step (#3 above). Assuming <code>SINGLETON</code> scope (the default), Nest then either creates an instance of <code>CatsService</code>, caches it, and returns it, or, if an instance is already cached, returns the existing one.</p>
<p>*This explanation is simplified to illustrate the point. In reality, analyzing the code for dependencies is a sophisticated process that happens during application bootstrapping. One key property is that dependency analysis (or "creating the dependency graph") is <strong>transitive</strong>: in the example above, if <code>CatsService</code> itself had dependencies, those would be resolved too. The dependency graph ensures that dependencies are resolved in the correct order, essentially "bottom up". This mechanism relieves you from having to manage complex dependency graphs yourself.</p>
<h2 id="standard-providers">Standard providers</h2>
<p>Let's take a closer look at the <code>@Module()</code> decorator. In <code>app.module</code>, we declare:</p>
<pre data-lang="typescript"><code>@Module({
  controllers: [CatsController],
  providers: [CatsService],
})</code></pre>
<p>The <code>providers</code> property takes an array of providers. So far, we've supplied those providers as a list of class names. In fact, the syntax <code>providers: [CatsService]</code> is shorthand for the more complete syntax:</p>
<pre data-lang="typescript"><code>providers: [
  {
    provide: CatsService,
    useClass: CatsService,
  },
];</code></pre>
<p>This explicit construction shows the registration process: it associates the token <code>CatsService</code> with the class <code>CatsService</code>. The shorthand notation is a convenience for the most common use case, where the token is used to request an instance of the class with the same name.</p>
<h2 id="custom-providers">Custom providers</h2>
<p>Sometimes your requirements go beyond what <em>standard providers</em> offer. For example:</p>
<ul>
<li>You want to create a custom instance instead of having Nest instantiate (or return a cached instance of) a class.</li>
<li>You want to reuse an existing class in a second dependency.</li>
<li>You want to override a class with a mock version for testing.</li>
</ul>
<p>Nest lets you define custom providers to handle these cases, and offers several ways to define them. The following sections walk through each one.</p>
<blockquote>
<p><strong>Hint</strong> If you run into problems with dependency resolution, set the <code>NEST_DEBUG</code> environment variable to get extra dependency resolution logs during startup.</p>
</blockquote>
<h2 id="value-providers-usevalue">Value providers: <code>useValue</code></h2>
<p>The <code>useValue</code> syntax is useful for injecting a constant value, putting an external library into the Nest container, or replacing a real implementation with a mock object. For example, suppose you want Nest to use a mock <code>CatsService</code> for testing purposes:</p>
<pre data-lang="typescript"><code>import { CatsService } from './cats.service.js';

const mockCatsService = {
  /* mock implementation
  ...
  */
};

@Module({
  imports: [CatsModule],
  providers: [
    {
      provide: CatsService,
      useValue: mockCatsService,
    },
  ],
})
export class AppModule {}</code></pre>
<p>In this example, the <code>CatsService</code> token resolves to the <code>mockCatsService</code> mock object. <code>useValue</code> requires a value, in this case a literal object that has the same interface as the <code>CatsService</code> class it replaces. Because of TypeScript's <a href="https://www.typescriptlang.org/docs/handbook/type-compatibility.html">structural typing</a>, you can use any object with a compatible interface, including a literal object or a class instance created with <code>new</code>.</p>
<h2 id="non-class-based-provider-tokens">Non-class-based provider tokens</h2>
<p>So far, we've used class names as our provider tokens (the value of the <code>provide</code> property in a provider listed in the <code>providers</code> array). This matches the standard pattern used with <a href="#/providers#dependency-injection">constructor-based injection</a>, where the token is also a class name. (See <a href="#/fundamentals/custom-providers#di-fundamentals">DI fundamentals</a> for a refresher on tokens.) Sometimes you need the flexibility to use strings or symbols as DI tokens. For example:</p>
<pre data-lang="typescript"><code>import { connection } from './connection.js';

@Module({
  providers: [
    {
      provide: 'CONNECTION',
      useValue: connection,
    },
  ],
})
export class AppModule {}</code></pre>
<p>In this example, we associate a string-valued token (<code>'CONNECTION'</code>) with a pre-existing <code>connection</code> object imported from an external file.</p>
<blockquote>
<p><strong>Notice</strong> Besides strings, you can also use JavaScript <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol">symbols</a> or TypeScript <a href="https://www.typescriptlang.org/docs/handbook/enums.html">enums</a> as token values.</p>
</blockquote>
<p>The standard <a href="#/providers#dependency-injection">constructor-based injection</a> pattern <strong>requires</strong> the dependency to be declared with a class name. The <code>'CONNECTION'</code> custom provider, however, uses a string-valued token. To inject such a provider, use the <code>@Inject()</code> decorator, which takes a single argument: the token.</p>
<pre data-lang="typescript"><code>@Injectable()
export class CatsRepository {
  constructor(@Inject('CONNECTION') connection: Connection) {}
}</code></pre>
<pre data-lang="javascript"><code>@Injectable()
@Dependencies('CONNECTION')
export class CatsRepository {
  constructor(connection) {}
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>@Inject()</code> decorator is imported from the <code>@nestjs/common</code> package.</p>
</blockquote>
<p><code>@Inject()</code> isn't limited to constructor parameters: you can also apply it to a class property. See <a href="#/providers#property-based-injection">property-based injection</a> for when that's useful.</p>
<p>The examples above use the string <code>'CONNECTION'</code> directly for illustration. For clean code organization, define tokens in a separate file, such as <code>constants.ts</code>, and import them where needed, as you would with symbols or enums.</p>
<h2 id="interfaces-and-abstract-classes">Interfaces and abstract classes</h2>
<p>TypeScript types and interfaces are erased during compilation, so Nest can't reference them at runtime. An interface can describe the shape of a dependency, but it can't serve as a DI token by itself.</p>
<p>Because Nest resolves providers by runtime tokens, use a string or <code>Symbol</code> token when registering a provider for an interface:</p>
<pre data-lang="typescript"><code>export interface LoggerService {
  log(message: string): void;
}

export const LOGGER_SERVICE = Symbol('LOGGER_SERVICE');

@Injectable()
export class PinoLoggerService implements LoggerService {
  log(message: string) {
    // implementation details
  }
}

@Module({
  providers: [
    {
      provide: LOGGER_SERVICE,
      useClass: PinoLoggerService,
    },
  ],
})
export class AppModule {}</code></pre>
<p>To inject this provider, pass that token to the <code>@Inject()</code> decorator:</p>
<pre data-lang="typescript"><code>@Injectable()
export class CatsService {
  constructor(
    @Inject(LOGGER_SERVICE)
    private readonly logger: LoggerService,
  ) {}
}</code></pre>
<p>Abstract classes, unlike interfaces, exist at runtime. You can use an abstract class as both the TypeScript contract and the DI token:</p>
<pre data-lang="typescript"><code>export abstract class LoggerService {
  abstract log(message: string): void;
}

@Injectable()
export class PinoLoggerService implements LoggerService {
  log(message: string) {
    // implementation details
  }
}

@Module({
  providers: [
    {
      provide: LoggerService,
      useClass: PinoLoggerService,
    },
  ],
})
export class AppModule {}</code></pre>
<p>With an abstract class token, constructor-based injection uses the abstract class type directly and doesn't require <code>@Inject()</code>:</p>
<pre data-lang="typescript"><code>@Injectable()
export class CatsService {
  constructor(private readonly logger: LoggerService) {}
}</code></pre>
<p>Use string or <code>Symbol</code> tokens when the runtime DI token should be decoupled from a class. <code>Symbol</code> tokens are especially useful for libraries and larger applications: each symbol has a unique runtime identity, which avoids the accidental collisions that can occur when unrelated providers use the same string token. When using a symbol token, export it from a shared file and reuse the same symbol instance wherever the provider is registered and injected. Use an abstract class when one artifact should act as both the contract and the runtime token, and you prefer simpler constructor injection. A plain interface remains a good choice when the type is used only for compile-time checking and no DI token is needed.</p>
<h2 id="class-providers-useclass">Class providers: <code>useClass</code></h2>
<p>The <code>useClass</code> syntax lets you dynamically determine the class that a token resolves to. For example, suppose we have an abstract (or default) <code>ConfigService</code> class, and we want Nest to provide a different implementation of the configuration service depending on the current environment. The following code implements this strategy:</p>
<pre data-lang="typescript"><code>const configServiceProvider = {
  provide: ConfigService,
  useClass:
    process.env.NODE_ENV === 'development'
      ? DevelopmentConfigService
      : ProductionConfigService,
};

@Module({
  providers: [configServiceProvider],
})
export class AppModule {}</code></pre>
<p>Two details in this sample are worth noting. First, we define <code>configServiceProvider</code> as a literal object, then pass it in the module decorator's <code>providers</code> property. This is only code organization; it is functionally equivalent to the examples used so far in this chapter.</p>
<p>Second, we use the <code>ConfigService</code> class name as the token. For any class that depends on <code>ConfigService</code>, Nest injects an instance of the provided class (<code>DevelopmentConfigService</code> or <code>ProductionConfigService</code>), overriding any default implementation that may have been declared elsewhere (e.g., a <code>ConfigService</code> declared with an <code>@Injectable()</code> decorator).</p>
<h2 id="factory-providers-usefactory">Factory providers: <code>useFactory</code></h2>
<p>The <code>useFactory</code> syntax lets you create providers <strong>dynamically</strong>. The provider's value is whatever the factory function returns. The factory function can be as simple or as complex as needed. A simple factory may not depend on any other providers. A more complex factory can inject the providers it needs to compute its result. For the latter case, the factory provider syntax has a pair of related mechanisms:</p>
<ol>
<li>The factory function can accept (optional) arguments.</li>
<li>The (optional) <code>inject</code> property accepts an array of providers that Nest resolves and passes as arguments to the factory function during instantiation. These providers can also be marked as optional. The two lists are correlated: Nest passes the instances from the <code>inject</code> list to the factory function as arguments, in the same order. The example below demonstrates this.</li>
</ol>
<pre data-lang="typescript"><code>const connectionProvider = {
  provide: 'CONNECTION',
  useFactory: (optionsProvider: MyOptionsProvider, optionalProvider?: string) =&gt; {
    const options = optionsProvider.get();
    return new DatabaseConnection(options);
  },
  inject: [MyOptionsProvider, { token: 'SomeOptionalProvider', optional: true }],
  //       \\______________/             \\__________________/
  //        This provider                The provider with this token
  //        is mandatory.                can resolve to \`undefined\`.
};

@Module({
  providers: [
    connectionProvider,
    MyOptionsProvider, // class-based provider
    // { provide: 'SomeOptionalProvider', useValue: 'anything' },
  ],
})
export class AppModule {}</code></pre>
<pre data-lang="javascript"><code>const connectionProvider = {
  provide: 'CONNECTION',
  useFactory: (optionsProvider, optionalProvider) =&gt; {
    const options = optionsProvider.get();
    return new DatabaseConnection(options);
  },
  inject: [MyOptionsProvider, { token: 'SomeOptionalProvider', optional: true }],
  //       \\______________/            \\__________________/
  //        This provider               The provider with this token
  //        is mandatory.               can resolve to \`undefined\`.
};

@Module({
  providers: [
    connectionProvider,
    MyOptionsProvider, // class-based provider
    // { provide: 'SomeOptionalProvider', useValue: 'anything' },
  ],
})
export class AppModule {}</code></pre>
<h2 id="alias-providers-useexisting">Alias providers: <code>useExisting</code></h2>
<p>The <code>useExisting</code> syntax lets you create aliases for existing providers, which gives you two ways to access the same provider. In the example below, the (string-based) token <code>'AliasedLoggerService'</code> is an alias for the (class-based) token <code>LoggerService</code>. Assume we have two different dependencies, one on <code>'AliasedLoggerService'</code> and one on <code>LoggerService</code>. If both dependencies are specified with <code>SINGLETON</code> scope, they both resolve to the same instance.</p>
<pre data-lang="typescript"><code>@Injectable()
class LoggerService {
  /* implementation details */
}

const loggerAliasProvider = {
  provide: 'AliasedLoggerService',
  useExisting: LoggerService,
};

@Module({
  providers: [LoggerService, loggerAliasProvider],
})
export class AppModule {}</code></pre>
<h2 id="non-service-based-providers">Non-service based providers</h2>
<p>Providers often supply services, but they aren't limited to that. A provider can supply <strong>any</strong> value. For example, a provider can supply a configuration object based on the current environment:</p>
<pre data-lang="typescript"><code>const configFactory = {
  provide: 'CONFIG',
  useFactory: () =&gt; {
    return process.env.NODE_ENV === 'development' ? devConfig : prodConfig;
  },
};

@Module({
  providers: [configFactory],
})
export class AppModule {}</code></pre>
<h2 id="export-custom-provider">Export custom provider</h2>
<p>Like any provider, a custom provider is scoped to its declaring module. To make it visible to other modules, you must export it, using either its token or the full provider object.</p>
<p>The following example exports the provider by its token:</p>
<pre data-lang="typescript"><code>const connectionFactory = {
  provide: 'CONNECTION',
  useFactory: (optionsProvider: OptionsProvider) =&gt; {
    const options = optionsProvider.get();
    return new DatabaseConnection(options);
  },
  inject: [OptionsProvider],
};

@Module({
  providers: [connectionFactory],
  exports: ['CONNECTION'],
})
export class AppModule {}</code></pre>
<pre data-lang="javascript"><code>const connectionFactory = {
  provide: 'CONNECTION',
  useFactory: (optionsProvider) =&gt; {
    const options = optionsProvider.get();
    return new DatabaseConnection(options);
  },
  inject: [OptionsProvider],
};

@Module({
  providers: [connectionFactory],
  exports: ['CONNECTION'],
})
export class AppModule {}</code></pre>
<p>Alternatively, export the full provider object:</p>
<pre data-lang="typescript"><code>const connectionFactory = {
  provide: 'CONNECTION',
  useFactory: (optionsProvider: OptionsProvider) =&gt; {
    const options = optionsProvider.get();
    return new DatabaseConnection(options);
  },
  inject: [OptionsProvider],
};

@Module({
  providers: [connectionFactory],
  exports: [connectionFactory],
})
export class AppModule {}</code></pre>
<pre data-lang="javascript"><code>const connectionFactory = {
  provide: 'CONNECTION',
  useFactory: (optionsProvider) =&gt; {
    const options = optionsProvider.get();
    return new DatabaseConnection(options);
  },
  inject: [OptionsProvider],
};

@Module({
  providers: [connectionFactory],
  exports: [connectionFactory],
})
export class AppModule {}</code></pre>
`
})
