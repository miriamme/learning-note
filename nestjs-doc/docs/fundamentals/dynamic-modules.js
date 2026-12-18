registerDocument("/fundamentals/dynamic-modules", {
  ko: `<p>Modules 챕터는 Nest 모듈의 기본을 다루며 <a href="#/modules#dynamic-modules">동적 모듈</a>에 대한 간단한 소개를 포함합니다. 이 장은 주제에 확장합니다. 동적 모듈이 무엇인지, 어떻게 구축하고, 사용할 때. <a href="#/modules">↗ Modules chapter</a></p>
<h2 id="introduction">소개</h2>
<p>문서의 <strong>개요</strong> 섹션에서 대부분의 코드 예제는 정규 또는 정적, 모듈을 사용합니다. Modules는 <a href="#/providers">프로바이더</a>와 관제사와 같은 구성 요소의 그룹을 정의하여, 애플리케이션의 모듈 부분과 함께 맞습니다. 이 구성 요소에 대한 실행 상황에 따라, 또는 범위를 제공합니다. 예를 들어, 모듈에 정의 된 프로바이더는 내보내기되지 않고 모듈의 다른 구성원에 볼 수 있습니다. 프로바이더가 단위의 외부에 볼 필요가 있을 때, 그것은 그것의 주인 단위에서 첫째로 내보내기되고, 그 때 그것의 consuming 단위로 가져오기됩니다. <a href="#/controllers">↗ controllers</a></p>
<p>익숙한 예제를 고려하십시오. 먼저 <code>UsersModule</code>은 <code>UsersService</code>를 제공하고 내보내기합니다. <code>UsersModule</code>는 <code>UsersService</code>의 호스트 모듈입니다.</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { UsersService } from './users.service.js';

@Module({
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}</code></pre>
<p>다음 <code>AuthModule</code>은 <code>UsersModule</code>의 내보내기 프로바이더를 <code>AuthModule</code>에 <code>UsersModule</code> 가져 오기 :</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { UsersModule } from '../users/users.module.js';

@Module({
  imports: [UsersModule],
  providers: [AuthService],
  exports: [AuthService],
})
export class AuthModule {}</code></pre>
<p>이 생성물은 <code>UsersService</code>을 예로 주입하는 것을 허용하며 <code>AuthModule</code>에서 호스팅되는 <code>AuthService</code>는 다음과 같습니다.</p>
<pre data-lang="typescript"><code>import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';

@Injectable()
export class AuthService {
  constructor(private readonly usersService: UsersService) {}
  /*
    Implementation that makes use of this.usersService
  */
}</code></pre>
<p>우리는 정적 모듈 바인딩으로 이것을 참조할 것입니다. 모든 정보는 조립된 모듈을 와이어로 연결해야 하며, 호스트와 컨템포러리 모듈에 선언됩니다. Nest는 <code>UsersService</code> 내부 <code>AuthModule</code>를 사용하여 사용할 수 있습니다.</p>
<ol>
<li><code>UsersModule</code> 자체가 소비하는 모듈을 가져 와서 모든 의존성을 해결하는 즉시 <code>UsersModule</code>을 가져옵니다 (관례 프로바이더 참조). <a href="#/fundamentals/custom-providers">↗ 사용자 정의 프로바이더</a></li>
<li><code>AuthModule</code>을 즉시 <code>UsersModule</code>의 내보내기 프로바이더를 <code>AuthModule</code>에 구성 할 수 있도록 (<code>AuthModule</code>)에 선언 된 경우.</li>
<li><code>UsersService</code>의 인스턴스를 <code>AuthService</code>로 주입합니다.</li>
</ol>
<h2 id="dynamic-module-use-case">동적 모듈 사용 사례</h2>
<p>정적 모듈 바인딩으로, consuming 모듈은 호스트 모듈의 프로바이더가 구성되는 방식에 영향을 미치지 않습니다. 각 소비자를 위해 다르게 행동해야 하는 범용 모듈의 이 문제는, 사용되기 전에 약간의 구성을 필요로 하는 "플러그인"과 같은 많은 것.</p>
<p>예를 들어, entities의 public 식별자를 생성하는 모듈을 고려하십시오. <code>usr_</code>과 <code>ord_</code>과 같은 타입 접두사로 시작되는 정체제는, 어떤 종류의 엔티티티가 참조하는 것을 한 눈에 알려줍니다. 세대 논리는 모든 법인과 동일하며, 접두사는 다릅니다. 정적 바인딩으로 <code>IdGeneratorModule</code>는 하나의 발전기만 제공 할 수 있으며, 모든 모듈에 대해 하나의 방법을 구성하여 가져 오기를 수 있습니다. <code>UsersModule</code> 및 <code>OrdersModule</code>를 대신해야 하는 것은 각 모듈을 자체 접두사로 가져다 줍니다.</p>
<p><strong>동적 모듈</strong>이 재생될 때입니다. 동적 모듈은 다른 모듈 가져오기 위해 API를 제공하고 그 모듈의 속성과 동작을 시간에서 가져올 수 있습니다.</p>
<h2 id="dynamic-module-example">동적 모듈 예제</h2>
<p>모듈이 컨템포러리 모듈의 관점에서 어떻게 보일지부터 시작하게 되며, 그 후 뒤로 일합니다. 정적 가져오기은 방을 접목을 통과하지 않습니다.</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { IdGeneratorModule } from '../id-generator/id-generator.module.js';
import { UsersService } from './users.service.js';

@Module({
  imports: [IdGeneratorModule],
  providers: [UsersService],
})
export class UsersModule {}</code></pre>
<p>동적 가져오기, 다른 한편으로는 옵션 객체를 전달합니다. 두 가지 예의 <code>imports</code> 배열을 비교하십시오.</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { IdGeneratorModule } from '../id-generator/id-generator.module.js';
import { UsersService } from './users.service.js';

@Module({
  imports: [IdGeneratorModule.register({ prefix: 'usr' })],
  providers: [UsersService],
})
export class UsersModule {}</code></pre>
<p>동적 예의 이동 부분을 살펴 보자 :</p>
<ol>
<li><code>IdGeneratorModule</code>은 정상 클래스이므로 <code>register()</code>라는 정적 방법이 있어야 합니다. 이 방법은 클래스에 호출하기 때문에 정적이다, 클래스의 인스턴스에. 이 방법은 어떤 이름을 가질 수 있지만, 컨벤션에 의해 <code>register()</code>, <code>forRoot()</code> 또는 <code>forFeature()</code> ( Community Guide)라고합니다. <a href="#/fundamentals/dynamic-modules#community-guidelines">↗ Community guidelines</a></li>
<li><code>register()</code> 메소드를 정의하므로, 우리가 좋아하는 모든 인수를 수락 할 수 있습니다. 일반적으로, 여기서는 옵션 객체를 받아들입니다.</li>
<li><code>register()</code>에 의해 반환된 값은 <code>imports</code> 배열, 모듈 클래스와 함께 나타납니다, 그래서 그것은 뭔가 Nest가 모듈로 치료 할 수 있어야한다.</li>
</ol>
<p>사실 <code>register()</code>은 <code>DynamicModule</code>를 반환합니다. 동적 <code>module</code>는 런타임에 생성된 <code>module</code>입니다. 정적 <code>module</code>의 메타데이터와 동일한 속성을 가지고 있으며, <code>module</code>라는 추가 속성이 있습니다. 여기에 샘플 정적 <code>module</code> 선언, 비교에 대 한:</p>
<pre data-lang="typescript"><code>@Module({
  imports: [DogsModule],
  controllers: [CatsController],
  providers: [CatsService],
  exports: [CatsService],
})</code></pre>
<p>동적 <code>module</code>은 <code>module</code> 클래스를 참조하는 <code>module</code> 속성과 동일한 속성과 객체입니다.</p>
<blockquote>
<p>동적인 <code>module</code>를 위해, <code>module</code> 선택권 목표의 모든 재산은 <code>module</code>를 제외하고 선택적입니다.</p>
</blockquote>
<p>정적 <code>register()</code> 방법의 작업은 따라서 <code>DynamicModule</code> 인터페이스를 구현하는 객체를 반환합니다. 모듈을 <code>imports</code> 배열에 호출하면 모듈 클래스가 정적 케이스에 있음을 훨씬 더 많이 나열합니다. 차이점은 모듈의 속성이 <code>@Module()</code> 데코레이터에 고정 된 대신 지정된 프로그래밍 적으로이다.</p>
<p>2개의 세부사항은 그림을 완료합니다:</p>
<ol>
<li><code>@Module()</code> 데코레이터의 <code>imports</code> 배열은 모듈 클래스 (예 : <code>imports: [UsersModule]</code>)뿐만 아니라 정적 방법 (예 : <code>imports: [IdGeneratorModule.register(...)]</code>)에 의해 반환 된 동적 모듈을 허용합니다.</li>
<li>동적 모듈은 다른 모듈을 가져올 수 있습니다. 다른 모듈에서 프로바이더에 따라, 정적 모듈의 <code>@Module()</code> 데코레이터에 정확히 선택 <code>imports</code> 속성에 나열.</li>
</ol>
<p>마음으로, 여기에 동적 <code>IdGeneratorModule</code>의 첫 번째 버전입니다:</p>
<pre data-lang="typescript"><code>import { DynamicModule, Module } from '@nestjs/common';
import { IdGenerator } from './id-generator.js';

@Module({})
export class IdGeneratorModule {
  static register(): DynamicModule {
    return {
      module: IdGeneratorModule,
      providers: [IdGenerator],
      exports: [IdGenerator],
    };
  }
}</code></pre>
<p><code>IdGeneratorModule.register()</code> 호출은 <code>DynamicModule</code> 객체를 반환합니다. 속성은 현재 <code>@Module()</code> 데코레이터를 통해 메타데이터로 제공되었습니다.</p>
<blockquote>
<p><code>@nestjs/common</code>에서 <strong>Hint</strong> 가져 오기 <code>DynamicModule</code>.</p>
</blockquote>
<p>이 모듈은 아직 구성이 되지 않습니다., 하지만. 다음 주소가 있네요.</p>
<h2 id="module-configuration">Module 구성</h2>
<p>consuming 단위는 <code>register()</code>에 선택권을, 위 같이 통과합니다. 질문은 그(것)들을 필요로 하는 성분에 얻는 방법 입니다. <code>IdGeneratorModule</code> 호스트 및 주입 가능한 서비스, <code>IdGenerator</code>, 그리고 접두사에 필요한 <code>IdGenerator</code>를 내보내기합니다. 이제 서비스 하드 코드 :</p>
<pre data-lang="typescript"><code>import { Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';

@Injectable()
export class IdGenerator {
  generate(): string {
    const options = { prefix: 'usr' };
    return \`\${options.prefix}_\${randomUUID()}\`;
  }
}</code></pre>
<p><code>register()</code> 방법에서 <code>options</code> 객체를 <code>IdGenerator</code>로 전달하는 나머지 작업은, 우리는 그것을 할 수 있는 의존성 주입을 사용합니다. 이것은 키 포인트입니다: <code>IdGeneratorModule</code>는 <code>IdGenerator</code>을 제공, <code>IdGenerator</code>는 런타임에서만 공급되는 <code>options</code> 객체에 따라 달라집니다. 따라서, 런타임에서, 우리는 먼저 Nest IoC 콘테이너에 <code>options</code> 목표를 바인딩하고, 그 후에 Nest가 <code>IdGenerator</code>로 주입합니다. <strong>사용자 정의 프로바이더</strong> 장으로, 프로바이더는 어떤 가치, 뿐만 아니라 서비스, 그래서 일반 <code>options</code> 객체도 작동. <a href="#/fundamentals/custom-providers#non-service-based-providers">↗ be any value</a></p>
<p>먼저 인터페이스를 가진 옵션을 설명하고, 그(것)들을 위한 주입 토큰을 정의합니다. 별도의 파일에서 일정한 (또는 <code>Symbol</code>)로 정의된 토큰은 필요한 경우, 다음과 같이 가져올 수 있습니다.</p>
<pre data-lang='typescript title="id-generator.interfaces.ts"'><code>export interface IdGeneratorModuleOptions {
  prefix: string;
}

export const ID_GENERATOR_OPTIONS = 'ID_GENERATOR_OPTIONS';</code></pre>
<p>다음, 정적 <code>register()</code> 방법의 IoC 컨테이너에 옵션을 바인딩합니다. 모듈을 동적으로 구성하고 모듈의 속성 중 하나는 <code>providers</code>의 목록이므로 프로바이더로서의 옵션 객체를 정의합니다. <code>providers</code> 배열에주의를 기울여:</p>
<pre data-lang="typescript"><code>import { DynamicModule, Module } from '@nestjs/common';
import { IdGenerator } from './id-generator.js';
import {
  ID_GENERATOR_OPTIONS,
  IdGeneratorModuleOptions,
} from './id-generator.interfaces.js';

@Module({})
export class IdGeneratorModule {
  static register(options: IdGeneratorModuleOptions): DynamicModule {
    return {
      module: IdGeneratorModule,
      providers: [
        {
          provide: ID_GENERATOR_OPTIONS,
          useValue: options,
        },
        IdGenerator,
      ],
      exports: [IdGenerator],
    };
  }
}</code></pre>
<p>이제 <code>IdGenerator</code>에 옵션을 삽입합니다. 비 클래스 토큰으로 등록 된 프로바이더는 비 클래스 기반 프로바이더 토큰에 설명 된 <code>@Inject()</code> 데코레이터와 함께 주입됩니다. <a href="#/fundamentals/custom-providers#non-class-based-provider-tokens">↗ Non-class-based provider tokens</a></p>
<pre data-lang="typescript"><code>import { Inject, Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import {
  ID_GENERATOR_OPTIONS,
  type IdGeneratorModuleOptions,
} from './id-generator.interfaces.js';

@Injectable()
export class IdGenerator {
  constructor(
    @Inject(ID_GENERATOR_OPTIONS)
    private readonly options: IdGeneratorModuleOptions,
  ) {}

  generate(): string {
    return \`\${this.options.prefix}_\${randomUUID()}\`;
  }
}</code></pre>
<p>그 곳에, 각 consuming 단위는 그것의 자신의 발전기를 구성합니다:</p>
<pre data-lang="typescript"><code>@Module({
  imports: [IdGeneratorModule.register({ prefix: 'usr' })],
  providers: [UsersService],
})
export class UsersModule {}

@Module({
  imports: [IdGeneratorModule.register({ prefix: 'ord' })],
  providers: [OrdersService],
})
export class OrdersModule {}</code></pre>
<p><code>UsersService</code>과 <code>OrdersService</code> 모두 <code>IdGenerator</code>를 주입하지만, 각 모듈에 의해 구성 된 자체 인스턴스를받습니다. 사용자 식별자는 <code>usr_</code>로 시작하며 <code>ord_</code>로 주문 식별자.</p>
<p>작업 예제는 GitHub의 동적 모듈 샘플에서 사용할 수 있습니다. <a href="https://github.com/nestjs/nest/tree/master/sample/25-dynamic-modules">↗ dynamic modules sample</a></p>
<h2 id="community-guidelines">커뮤니티 가이드라인</h2>
<p><code>forRoot()</code>, <code>register()</code>, <code>forFeature()</code>, <code>@nestjs/</code> 패키지와 같은 방법을 볼 수 있으며, 다른 방법을 궁금해했습니다. 하드 규칙이 없지만 <code>@nestjs/</code> 패키지는 이러한 지침을 따르십시오.</p>
<ul>
<li><code>register()</code>은 <code>IdGeneratorModule</code>가 호출 모듈에 의해만 사용할 동적 모듈을 구성합니다. 예를 들어, <code>@nestjs/http-client</code>과 함께 <code>HttpClientModule.register({ baseUrl: 'someUrl' })</code>는 HTTP 클라이언트를 호출 모듈에 구성합니다. 다른 모듈은 <code>HttpClientModule.register({ baseUrl: 'somewhere else' })</code>를 호출하여 서로 다른 구성 클라이언트를 얻을 수 있습니다. 원하는 만큼 많은 모듈에서 이것을 할 수 있습니다.</li>
<li><code>forRoot()</code>은 한 번 동적 모듈을 구성하고 여러 곳에서 구성을 재사용합니다 (고객이 인식하지 않고도 가능). 이것은 왜 신청이 하나 <code>GraphQLModule.forRoot()</code>, 1 <code>TypeOrmModule.forRoot()</code>가 있고, 등 있습니다.</li>
<li><code>forFeature()</code>은 <code>forRoot()</code>로 설정된 구성을 사용하지만, 모듈을 재구성하는 호출 모듈의 필요성을 위해 일부를 modify(예: 모듈을 사용할 수 있는 경우, 또는 로그거를 사용해야 하는 경우).</li>
</ul>
<p>이 각각의 비동기 부트, <code>registerAsync()</code>, <code>forRootAsync()</code>, <code>forFeatureAsync()</code>, 즉 동일한 것을 의미하지만 Nest의 의존성 주입을 통해 구성을 해결합니다.</p>
<h2 id="dynamic-module-identity">동적 모듈 정체성</h2>
<p>기본적으로 Nest는 객체 참조(<code>moduleIdGeneratorAlgorithm: 'reference'</code>)에 의해 각 동적 모듈을 식별합니다. 두 가지 다른 모듈에서 <code>IdGeneratorModule.register({ prefix: 'usr' })</code> 호출은 두 가지 명백한 동적 모듈 객체를 생산하고 따라서 두 개의 별도의 모듈 인스턴스 (그리고 별도의 인스턴스)를 구성할 수 있습니다. 옵션이 동일 할 때.</p>
<p>여러 모듈의 동적 모듈의 단일 인스턴스를 공유하려면, 반환 <code>DynamicModule</code>을 공유 변수에 할당하고 필요한 경우 가져 오기, 또는 모듈에서 한 번 가져 오기 및 다시 내보내기. <a href="#/modules#dynamic-modules">↗ re-export it</a></p>
<p>직렬 정의가 아닌 동적 모듈을 병합하려면 <code>moduleIdGeneratorAlgorithm</code>을 <code>'deep-hash'</code>로 설정하면 애플리케이션을 생성 할 때 (또는 마이크로서비스, 응용 컨텍스트 또는 테스트 모듈):</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule, {
  moduleIdGeneratorAlgorithm: 'deep-hash',
});</code></pre>
<p><code>'deep-hash'</code>과 함께, 직렬화와 해시 각 동적 모듈 정의를 분리, 그래서 하나의 모듈 인스턴스를 직렬화 한 통화를 분리. 동적 모듈에 부착 된 대형 객체를 직렬화하여 시작 오버 헤드를 추가하고, 연속적으로 식별 할 수없는 정의.</p>
<blockquote>
<p><a href="#/fundamentals/testing">테스트</a>에서 <strong>Hint</strong>, <code>Test.createTestingModule()</code>은 두 번째 인수 (<code>Test.createTestingModule(metadata, { moduleIdGeneratorAlgorithm: 'deep-hash' })</code>)와 동일한 옵션을 허용합니다. <code>overrideModule()</code>는이 설정에 관계없이 객체 참조로 동적 모듈을 일치시킵니다.</p>
</blockquote>
<h2 id="configurable-module-builder">구성 가능한 모듈 빌더</h2>
<p>비동기 방법(<code>registerAsync()</code>, <code>forRootAsync()</code> 등)을 노출하는 매우 복잡한 모듈을 수동으로 제작하여 특히 새로운컴퍼스를 위한 복잡한 모듈을 만듭니다. 이를 단순화하기 위해 Nest는 <code>ConfigurableModuleBuilder</code> 클래스를 제공합니다. 이는 몇 가지 코드의 "블루 프린트" 모듈을 구성합니다.</p>
<p>예를 들어 <code>ConfigurableModuleBuilder</code>를 사용하려면 <code>IdGeneratorModule</code>을 변환하십시오. <code>IdGeneratorModuleOptions</code> 인터페이스를 유지하지만 빌더는 주입 토큰을 생성하므로 <code>ID_GENERATOR_OPTIONS</code> 상수는 더 이상 필요하지 않습니다.</p>
<p><code>id-generator.module-definition.ts</code>라는 <code>id-generator.module.ts</code>과 함께 새로운 파일을 만들고 <code>ConfigurableModuleBuilder</code>를 사용하여 <code>IdGeneratorModule</code> 정의를 생성하십시오.</p>
<pre data-lang='typescript title="id-generator.module-definition.ts"'><code>import { ConfigurableModuleBuilder } from '@nestjs/common';
import type { IdGeneratorModuleOptions } from './id-generator.interfaces.js';

export const { ConfigurableModuleClass, MODULE_OPTIONS_TOKEN } =
  new ConfigurableModuleBuilder&lt;IdGeneratorModuleOptions&gt;().build();</code></pre>
<pre data-lang='javascript title="id-generator.module-definition.js"'><code>import { ConfigurableModuleBuilder } from '@nestjs/common';

export const { ConfigurableModuleClass, MODULE_OPTIONS_TOKEN } =
  new ConfigurableModuleBuilder().build();</code></pre>
<p>다음, <code>id-generator.module.ts</code>을 변경하여 생성 된 <code>ConfigurableModuleClass</code>를 확장하십시오.</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { IdGenerator } from './id-generator.js';
import { ConfigurableModuleClass } from './id-generator.module-definition.js';

@Module({
  providers: [IdGenerator],
  exports: [IdGenerator],
})
export class IdGeneratorModule extends ConfigurableModuleClass {}</code></pre>
<p>어떤 동적 모듈과 마찬가지로 생성 된 방법으로 반환 된 메타 데이터는 <code>@Module()</code> 데코레이터에 메타 데이터를 확장하므로 <code>IdGenerator</code>는 생성 된 옵션 프로바이더와 함께 제공되고 내보내기됩니다.</p>
<p>마지막으로 <code>IdGenerator</code>을 <code>ID_GENERATOR_OPTIONS</code> 토큰 대신 생성 된 옵션 프로바이더를 업데이트하십시오.</p>
<pre data-lang="typescript"><code>import { Inject, Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import type { IdGeneratorModuleOptions } from './id-generator.interfaces.js';
import { MODULE_OPTIONS_TOKEN } from './id-generator.module-definition.js';

@Injectable()
export class IdGenerator {
  constructor(
    @Inject(MODULE_OPTIONS_TOKEN)
    private readonly options: IdGeneratorModuleOptions,
  ) {}

  generate(): string {
    return \`\${this.options.prefix}_\${randomUUID()}\`;
  }
}</code></pre>
<p><code>ConfigurableModuleClass</code> 확장은 <code>IdGeneratorModule</code>를 <code>register()</code> 방법 (설명서 구현이 된대로)뿐만 아니라 <code>registerAsync()</code>를 제공하여 소비자가 모듈을 비동기적으로 구성 할 수 있습니다. 예를 들면, 뒤에 오는 공장은 <a href="#/application/configuration">@nestjs/config</a>에서 <code>ConfigService</code>를 가진 접두사를 읽습니다:</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { IdGeneratorModule } from '../id-generator/id-generator.module.js';
import { UsersService } from './users.service.js';

@Module({
  imports: [
    IdGeneratorModule.registerAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) =&gt; ({
        prefix: configService.getOrThrow&lt;string&gt;('USER_ID_PREFIX'),
      }),
      inject: [ConfigService],
    }),
  ],
  providers: [UsersService],
})
export class UsersModule {}</code></pre>
<p><code>registerAsync()</code> 방법은 다음과 같은 속성을 가진 객체를 가지고 있습니다.</p>
<pre data-lang="typescript"><code>{
  /**
   * Modules whose exported providers the factory, class, or existing
   * provider depends on.
   */
  imports?: ModuleMetadata['imports'];
  /**
   * Function returning options (or a Promise resolving to options) to configure the
   * module.
   */
  useFactory?: (...args: any[]) =&gt; Promise&lt;ModuleOptions&gt; | ModuleOptions;
  /**
   * Dependencies that a Factory may inject.
   */
  inject?: FactoryProvider['inject'];
  /**
   * Injection token resolving to a class that will be instantiated as a provider.
   * The class must implement the corresponding interface.
   */
  useClass?: Type&lt;
    ConfigurableModuleOptionsFactory&lt;ModuleOptions, FactoryClassMethodKey&gt;
  &gt;;
  /**
   * Injection token resolving to an existing provider. The provider must implement
   * the corresponding interface.
   */
  useExisting?: Type&lt;
    ConfigurableModuleOptionsFactory&lt;ModuleOptions, FactoryClassMethodKey&gt;
  &gt;;
  /**
   * List of parent module's providers that will be filtered to only provide necessary
   * providers for the 'inject' array.
   */
  provideInjectionTokensFrom?: Provider[];
}</code></pre>
<p>이 속성을 하나씩 걷다 보면:</p>
<ul>
<li><code>imports</code> - 동적 모듈로 가져올 모듈, 공장, 클래스 또는 기존 프로바이더가 내보내기 된 프로바이더를 주입 할 수 있도록 공장, 클래스. <code>imports</code> <code>ConfigModule</code> 위의 예는 <code>ConfigService</code>을 주입합니다.</li>
<li><code>useFactory</code> - 옵션 객체를 반환하는 기능. 그것은 동시 또는 비동기일 수 있습니다. 공장 기능에 <code>inject</code> 의존성에, <code>inject</code> 재산을 이용합니다. 위의 예는이 변형을 사용합니다.</li>
<li><code>inject</code> - 공장 기능으로 <code>inject</code>에 의존성의 배열. 종점의 순서는 공장 기능의 모수의 순서를 일치해야 합니다.</li>
<li><code>useClass</code> - 프로바이더로 즉시 분류. 클래스는 기본으로 <code>create()</code> 메소드를 제공하여 해당 인터페이스를 구현해야 합니다. 아래 <a href="#/fundamentals/dynamic-modules#custom-options-factory-class">사용자 정의 옵션 공장 클래스</a>를 참조하십시오.</li>
<li><code>useExisting</code> - 클래스의 새로운 인스턴스를 만들려면 Nest를 파괴하는 대신 기존의 프로바이더를 재사용하는 <code>useClass</code>의 변형. 프로바이더는 <code>useClass</code> 종류와 동일한 인터페이스를 구현해야 (그리고 그래서 당신이 방법 이름을 변경하지 않는 <code>create()</code> 방법을 제공해야 합니다, 아래의 <a href="#/fundamentals/dynamic-modules#custom-options-factory-class">사용자 정의 옵션 공장 클래스</a>에 설명 된).</li>
<li><code>provideInjectionTokensFrom</code> - <code>useFactory</code> (또는 <code>useExisting</code>) 및 <code>inject</code>과 함께 사용 : Nest가 <code>inject</code>에 나열된 한 명을 선택하고 동적 모듈에서 등록합니다. 모듈이 동시 구성하는 배열 모듈에 자체 옵션을 전달할 때 유용합니다.</li>
</ul>
<p>항상 <code>useFactory</code>, <code>useClass</code>, <code>useExisting</code> 중 하나를 선택하여 상호적으로 독점적으로 제공됩니다.</p>
<h2 id="custom-method-key">사용자 정의 방법 키</h2>
<p>기본적으로 <code>ConfigurableModuleClass</code>은 <code>register()</code> 방법과 <code>registerAsync()</code> 카운터를 제공합니다. 다른 방법을 사용하려면 <code>ConfigurableModuleBuilder#setClassMethodName</code> 방법을 사용하십시오. 예를 들어, 모듈이 전체 애플리케이션을 위해 한 번 구성되지 않는 경우, 커뮤니티 가이드라인은 <code>forRoot()</code>를 제안합니다. <a href="#/fundamentals/dynamic-modules#community-guidelines">↗ community guidelines</a></p>
<pre data-lang='typescript title="id-generator.module-definition.ts"'><code>export const { ConfigurableModuleClass, MODULE_OPTIONS_TOKEN } =
  new ConfigurableModuleBuilder&lt;IdGeneratorModuleOptions&gt;()
    .setClassMethodName('forRoot')
    .build();</code></pre>
<pre data-lang='javascript title="id-generator.module-definition.js"'><code>export const { ConfigurableModuleClass, MODULE_OPTIONS_TOKEN } =
  new ConfigurableModuleBuilder().setClassMethodName('forRoot').build();</code></pre>
<p><code>ConfigurableModuleBuilder</code>을 지시하면 <code>forRoot()</code> 및 <code>forRootAsync()</code>를 노출시키는 클래스를 생성합니다.</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    IdGeneratorModule.forRoot({ prefix: 'id' }), // &lt;-- note "forRoot" instead of "register"
    // or alternatively:
    // IdGeneratorModule.forRootAsync({
    //   useFactory: () =&gt; ({ prefix: 'id' }),
    //   inject: [...any extra dependencies...],
    // }),
  ],
})
export class AppModule {}</code></pre>
<h2 id="custom-options-factory-class">사용자 정의 옵션 공장 클래스</h2>
<p><code>registerAsync()</code> 방법 (또는 <code>forRootAsync()</code> 또는 구성에 따라 다른 이름) 때문에 소비자는 모듈 옵션에 해결하는 프로바이더 정의를 통과 할 수 있으므로, 소비자는 옵션 객체를 구성하는 클래스를 공급 할 수 있습니다 :</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    IdGeneratorModule.registerAsync({
      useClass: IdGeneratorConfigService,
    }),
  ],
})
export class UsersModule {}</code></pre>
<p>기본적으로이 클래스는 모듈 옵션을 반환하는 <code>create()</code> 방법을 제공해야 합니다. <code>ConfigurableModuleOptionsFactory</code> 인터페이스는 <code>@nestjs/common</code>에서 내보내기,이 계약을 설명합니다.</p>
<pre data-lang="typescript"><code>import { ConfigurableModuleOptionsFactory, Injectable } from '@nestjs/common';
import type { IdGeneratorModuleOptions } from '../id-generator/id-generator.interfaces.js';

@Injectable()
export class IdGeneratorConfigService
  implements ConfigurableModuleOptionsFactory&lt;IdGeneratorModuleOptions, 'create'&gt;
{
  create(): IdGeneratorModuleOptions {
    return { prefix: 'usr' };
  }
}</code></pre>
<p>라이브러리가 다른 naming 컨벤션을 따르면 <code>ConfigurableModuleBuilder</code>을 지시하여 다른 방법을 기대합니다. 예를 들어 <code>createIdGeneratorOptions</code>는 <code>ConfigurableModuleBuilder#setFactoryMethodName</code> 방법 :</p>
<pre data-lang='typescript title="id-generator.module-definition.ts"'><code>export const { ConfigurableModuleClass, MODULE_OPTIONS_TOKEN } =
  new ConfigurableModuleBuilder&lt;IdGeneratorModuleOptions&gt;()
    .setFactoryMethodName('createIdGeneratorOptions')
    .build();</code></pre>
<pre data-lang='javascript title="id-generator.module-definition.js"'><code>export const { ConfigurableModuleClass, MODULE_OPTIONS_TOKEN } =
  new ConfigurableModuleBuilder()
    .setFactoryMethodName('createIdGeneratorOptions')
    .build();</code></pre>
<p>이제 <code>IdGeneratorConfigService</code> 클래스는 <code>createIdGeneratorOptions()</code> 대신 <code>create()</code> 방법을 노출해야 합니다.</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    IdGeneratorModule.registerAsync({
      useClass: IdGeneratorConfigService, // &lt;-- this class must provide the "createIdGeneratorOptions" method
    }),
  ],
})
export class UsersModule {}</code></pre>
<h2 id="extra-options">추가 옵션</h2>
<p>일부 경우에, 모듈은 어떻게 행동하는지 결정하는 추가 옵션을 필요로하지만 <code>MODULE_OPTIONS_TOKEN</code> 프로바이더에 포함되지 않아 모듈 내에서 등록 된 프로바이더에 의존하지 않기 때문에. 좋은 예는 <code>isGlobal</code> 플래그입니다. <code>IdGenerator</code>는 호스트 모듈이 글로벌 모듈로 등록되는지 알 필요가 없습니다.</p>
<p>그런 옵션을 위해 <code>ConfigurableModuleBuilder#setExtras</code> 방법을 사용합니다.</p>
<pre data-lang="typescript"><code>export const { ConfigurableModuleClass, MODULE_OPTIONS_TOKEN } =
  new ConfigurableModuleBuilder&lt;IdGeneratorModuleOptions&gt;()
    .setExtras(
      {
        isGlobal: false,
      },
      (definition, extras) =&gt; ({
        ...definition,
        global: extras.isGlobal,
      }),
    )
    .build();</code></pre>
<p><code>setExtras</code> 메소드에 전달된 첫 번째 인수는 추가 속성의 기본 값으로 객체입니다. 두 번째 인수는 자동 생성 모듈 정의 (<code>providers</code>, <code>exports</code>, 등) 및 <code>extras</code> 객체를 수신하는 기능이며, 추가 속성을 보유합니다 ( 소비자 또는 기본에 의해 지정되는). 함수는 수정된 모듈 정의를 반환합니다. 이 예에서 <code>extras.isGlobal</code> 속성은 모듈 정의의 <code>global</code> 속성에 할당되어 모듈이 <code>global</code>인지 결정합니다 (모듈 장에서 <a href="#/modules#dynamic-modules">동적 모듈</a> 참조).</p>
<p>이제이 모듈을 가져올 때 소비자는 추가 <code>isGlobal</code> 플래그를 통과 할 수 있습니다. 예를 들어, 모든 식별자의 경우 하나의 접두사를 사용하는 애플리케이션은 한 번, 글로벌:</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    IdGeneratorModule.register({
      isGlobal: true,
      prefix: 'id',
    }),
  ],
})
export class AppModule {}</code></pre>
<p>그러나 <code>isGlobal</code>이 추가 속성으로 선언 된 이래 <code>MODULE_OPTIONS_TOKEN</code>가 제공하는 옵션 객체의 일부가 아닙니다.</p>
<pre data-lang="typescript"><code>@Injectable()
export class IdGenerator {
  constructor(
    @Inject(MODULE_OPTIONS_TOKEN)
    private readonly options: IdGeneratorModuleOptions,
  ) {
    // "options" object will not have the "isGlobal" property
    // ...
  }
}</code></pre>
<h2 id="extending-auto-generated-methods">자동 생성 된 방법</h2>
<p>자동 생성된 정체되는 방법 (<code>register()</code>, <code>registerAsync()</code>, 등)는, 다음과 같이 필요로 하는 경우에 확장될 수 있습니다:</p>
<pre data-lang="typescript"><code>import { DynamicModule, Module } from '@nestjs/common';
import { IdGenerator } from './id-generator.js';
import {
  ASYNC_OPTIONS_TYPE,
  ConfigurableModuleClass,
  OPTIONS_TYPE,
} from './id-generator.module-definition.js';

@Module({
  providers: [IdGenerator],
  exports: [IdGenerator],
})
export class IdGeneratorModule extends ConfigurableModuleClass {
  static register(options: typeof OPTIONS_TYPE): DynamicModule {
    return {
      // your custom logic here
      ...super.register(options),
    };
  }

  static registerAsync(options: typeof ASYNC_OPTIONS_TYPE): DynamicModule {
    return {
      // your custom logic here
      ...super.registerAsync(options),
    };
  }
}</code></pre>
<p><code>OPTIONS_TYPE</code> 및 <code>ASYNC_OPTIONS_TYPE</code> 유형의 경우 모듈 정의 파일에서 내보내기해야 합니다.</p>
<pre data-lang="typescript"><code>export const {
  ConfigurableModuleClass,
  MODULE_OPTIONS_TOKEN,
  OPTIONS_TYPE,
  ASYNC_OPTIONS_TYPE,
} = new ConfigurableModuleBuilder&lt;IdGeneratorModuleOptions&gt;().build();</code></pre>
`,
  en: `<p>The <a href="#/modules">Modules chapter</a> covers the basics of Nest modules and includes a brief introduction to <a href="#/modules#dynamic-modules">dynamic modules</a>. This chapter expands on the subject: what dynamic modules are, how to build them, and when to use them.</p>
<h2 id="introduction">Introduction</h2>
<p>Most code examples in the <strong>Overview</strong> section of the documentation use regular, or static, modules. Modules define groups of components, such as <a href="#/providers">providers</a> and <a href="#/controllers">controllers</a>, that fit together as a modular part of an application. They provide an execution context, or scope, for these components. For example, providers defined in a module are visible to other members of the module without being exported. When a provider needs to be visible outside of a module, it is first exported from its host module, and then imported into its consuming module.</p>
<p>Consider a familiar example. First, a <code>UsersModule</code> provides and exports a <code>UsersService</code>. <code>UsersModule</code> is the <strong>host</strong> module for <code>UsersService</code>.</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { UsersService } from './users.service.js';

@Module({
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}</code></pre>
<p>Next, an <code>AuthModule</code> imports <code>UsersModule</code>, which makes <code>UsersModule</code>'s exported providers available inside <code>AuthModule</code>:</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { UsersModule } from '../users/users.module.js';

@Module({
  imports: [UsersModule],
  providers: [AuthService],
  exports: [AuthService],
})
export class AuthModule {}</code></pre>
<p>These constructs allow us to inject <code>UsersService</code> into, for example, the <code>AuthService</code> hosted in <code>AuthModule</code>:</p>
<pre data-lang="typescript"><code>import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';

@Injectable()
export class AuthService {
  constructor(private readonly usersService: UsersService) {}
  /*
    Implementation that makes use of this.usersService
  */
}</code></pre>
<p>We'll refer to this as <strong>static</strong> module binding. All the information Nest needs to wire the modules together is declared in the host and consuming modules. Nest makes <code>UsersService</code> available inside <code>AuthModule</code> by:</p>
<ol>
<li>Instantiating <code>UsersModule</code>, including transitively importing the modules that <code>UsersModule</code> itself consumes, and transitively resolving any dependencies (see <a href="#/fundamentals/custom-providers">Custom providers</a>).</li>
<li>Instantiating <code>AuthModule</code>, and making <code>UsersModule</code>'s exported providers available to components in <code>AuthModule</code> (as if they had been declared in <code>AuthModule</code>).</li>
<li>Injecting an instance of <code>UsersService</code> into <code>AuthService</code>.</li>
</ol>
<h2 id="dynamic-module-use-case">Dynamic module use case</h2>
<p>With static module binding, the consuming module has no way to <strong>influence</strong> how the providers of the host module are configured. This matters for general-purpose modules that need to behave differently for each consumer, much like a "plugin" that requires some configuration before it can be used.</p>
<p>As an example, consider a module that generates the public identifiers of your entities. Identifiers that start with a type prefix, such as <code>usr_</code> for users and <code>ord_</code> for orders, tell you at a glance what kind of entity they refer to. The generation logic is the same for every entity, and only the prefix differs. With static binding, an <code>IdGeneratorModule</code> could provide only one generator, configured one way for every module that imports it. What we need instead is for <code>UsersModule</code> and <code>OrdersModule</code> to each import the module with their own prefix.</p>
<p>This is where <strong>dynamic modules</strong> come into play. A dynamic module provides an API for importing one module into another and customizing the properties and behavior of that module at the time it is imported.</p>
<h2 id="dynamic-module-example">Dynamic module example</h2>
<p>It's helpful to start from how the module looks from the consuming module's perspective, and then work backwards. A static import leaves no room to pass a prefix:</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { IdGeneratorModule } from '../id-generator/id-generator.module.js';
import { UsersService } from './users.service.js';

@Module({
  imports: [IdGeneratorModule],
  providers: [UsersService],
})
export class UsersModule {}</code></pre>
<p>A dynamic import, on the other hand, passes an options object. Compare the <code>imports</code> arrays of the two examples:</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { IdGeneratorModule } from '../id-generator/id-generator.module.js';
import { UsersService } from './users.service.js';

@Module({
  imports: [IdGeneratorModule.register({ prefix: 'usr' })],
  providers: [UsersService],
})
export class UsersModule {}</code></pre>
<p>Let's look at the moving parts of the dynamic example:</p>
<ol>
<li><code>IdGeneratorModule</code> is a normal class, so it must have a <strong>static method</strong> called <code>register()</code>. The method is static because it's called on the class, not on an <strong>instance</strong> of the class. The method can have any name, but by convention it's called <code>register()</code>, <code>forRoot()</code>, or <code>forFeature()</code> (see <a href="#/fundamentals/dynamic-modules#community-guidelines">Community guidelines</a>).</li>
<li>We define the <code>register()</code> method ourselves, so it can accept any arguments we like. Typically, as here, it accepts an options object.</li>
<li>The value returned by <code>register()</code> appears in the <code>imports</code> array, alongside module classes, so it must be something Nest can treat as a module.</li>
</ol>
<p>In fact, <code>register()</code> returns a <code>DynamicModule</code>. A dynamic module is a module created at runtime. It has exactly the same properties as the metadata of a static module, plus one additional property called <code>module</code>. Here's a sample static module declaration, for comparison:</p>
<pre data-lang="typescript"><code>@Module({
  imports: [DogsModule],
  controllers: [CatsController],
  providers: [CatsService],
  exports: [CatsService],
})</code></pre>
<p>A dynamic module is an object with the same properties, plus the <code>module</code> property, which references the module class itself.</p>
<blockquote>
<p><strong>Hint</strong> For a dynamic module, all properties of the module options object are optional <strong>except</strong> <code>module</code>.</p>
</blockquote>
<p>The job of the static <code>register()</code> method is therefore to return an object that implements the <code>DynamicModule</code> interface. Calling it provides a module to the <code>imports</code> array, much like listing a module class does in the static case. The difference is that the module's properties are specified programmatically instead of being fixed in the <code>@Module()</code> decorator.</p>
<p>Two more details complete the picture:</p>
<ol>
<li>The <code>imports</code> array of the <code>@Module()</code> decorator accepts not only module classes (e.g., <code>imports: [UsersModule]</code>), but also the dynamic modules returned by static methods (e.g., <code>imports: [IdGeneratorModule.register(...)]</code>).</li>
<li>A dynamic module can itself import other modules. If it depends on providers from other modules, list them in its optional <code>imports</code> property, exactly as you would in the <code>@Module()</code> decorator of a static module.</li>
</ol>
<p>With this in mind, here's a first version of the dynamic <code>IdGeneratorModule</code>:</p>
<pre data-lang="typescript"><code>import { DynamicModule, Module } from '@nestjs/common';
import { IdGenerator } from './id-generator.js';

@Module({})
export class IdGeneratorModule {
  static register(): DynamicModule {
    return {
      module: IdGeneratorModule,
      providers: [IdGenerator],
      exports: [IdGenerator],
    };
  }
}</code></pre>
<p>Calling <code>IdGeneratorModule.register()</code> returns a <code>DynamicModule</code> object whose properties are essentially the same as those that, until now, we've provided as metadata through the <code>@Module()</code> decorator.</p>
<blockquote>
<p><strong>Hint</strong> Import <code>DynamicModule</code> from <code>@nestjs/common</code>.</p>
</blockquote>
<p>This module isn't configurable yet, though. Let's address that next.</p>
<h2 id="module-configuration">Module configuration</h2>
<p>The consuming module passes the options to <code>register()</code>, as shown above. The question is how to get them to the component that needs them. <code>IdGeneratorModule</code> hosts and exports an injectable service, <code>IdGenerator</code>, and it's <code>IdGenerator</code> that needs the prefix. For now, the service hard-codes it:</p>
<pre data-lang="typescript"><code>import { Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';

@Injectable()
export class IdGenerator {
  generate(): string {
    const options = { prefix: 'usr' };
    return \`\${options.prefix}_\${randomUUID()}\`;
  }
}</code></pre>
<p>Our remaining task is to pass the <code>options</code> object from the <code>register()</code> method to <code>IdGenerator</code>, and we'll use <em>dependency injection</em> to do it. This is the key point: <code>IdGeneratorModule</code> provides <code>IdGenerator</code>, and <code>IdGenerator</code> depends on an <code>options</code> object that is supplied only at runtime. So, at runtime, we first bind the <code>options</code> object to the Nest IoC container, and then let Nest inject it into <code>IdGenerator</code>. As the <strong>Custom providers</strong> chapter explains, providers can <a href="#/fundamentals/custom-providers#non-service-based-providers">be any value</a>, not only services, so a plain <code>options</code> object works too.</p>
<p>First, describe the options with an interface, and define an injection token for them. A token defined as a constant (or a <code>Symbol</code>) in a separate file can be imported wherever it's needed:</p>
<pre data-lang='typescript title="id-generator.interfaces.ts"'><code>export interface IdGeneratorModuleOptions {
  prefix: string;
}

export const ID_GENERATOR_OPTIONS = 'ID_GENERATOR_OPTIONS';</code></pre>
<p>Next, bind the options object to the IoC container in the static <code>register()</code> method. We are constructing a module dynamically, and one of the properties of a module is its list of providers, so we define the options object as a provider. Pay attention to the <code>providers</code> array:</p>
<pre data-lang="typescript"><code>import { DynamicModule, Module } from '@nestjs/common';
import { IdGenerator } from './id-generator.js';
import {
  ID_GENERATOR_OPTIONS,
  IdGeneratorModuleOptions,
} from './id-generator.interfaces.js';

@Module({})
export class IdGeneratorModule {
  static register(options: IdGeneratorModuleOptions): DynamicModule {
    return {
      module: IdGeneratorModule,
      providers: [
        {
          provide: ID_GENERATOR_OPTIONS,
          useValue: options,
        },
        IdGenerator,
      ],
      exports: [IdGenerator],
    };
  }
}</code></pre>
<p>Now inject the options into <code>IdGenerator</code>. A provider registered with a non-class token is injected with the <code>@Inject()</code> decorator, as described in <a href="#/fundamentals/custom-providers#non-class-based-provider-tokens">Non-class-based provider tokens</a>:</p>
<pre data-lang="typescript"><code>import { Inject, Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import {
  ID_GENERATOR_OPTIONS,
  type IdGeneratorModuleOptions,
} from './id-generator.interfaces.js';

@Injectable()
export class IdGenerator {
  constructor(
    @Inject(ID_GENERATOR_OPTIONS)
    private readonly options: IdGeneratorModuleOptions,
  ) {}

  generate(): string {
    return \`\${this.options.prefix}_\${randomUUID()}\`;
  }
}</code></pre>
<p>With that in place, each consuming module configures its own generator:</p>
<pre data-lang="typescript"><code>@Module({
  imports: [IdGeneratorModule.register({ prefix: 'usr' })],
  providers: [UsersService],
})
export class UsersModule {}

@Module({
  imports: [IdGeneratorModule.register({ prefix: 'ord' })],
  providers: [OrdersService],
})
export class OrdersModule {}</code></pre>
<p><code>UsersService</code> and <code>OrdersService</code> both inject <code>IdGenerator</code>, but each receives its own instance, configured by the module that imported it: user identifiers start with <code>usr_</code>, and order identifiers with <code>ord_</code>.</p>
<p>A working example is available in the <a href="https://github.com/nestjs/nest/tree/master/sample/25-dynamic-modules">dynamic modules sample</a> on GitHub.</p>
<h2 id="community-guidelines">Community guidelines</h2>
<p>You may have seen methods like <code>forRoot()</code>, <code>register()</code>, and <code>forFeature()</code> in some of the <code>@nestjs/</code> packages, and wondered how they differ. There is no hard rule, but the <code>@nestjs/</code> packages follow these guidelines:</p>
<ul>
<li><code>register()</code> configures a dynamic module for use only by the calling module, as our <code>IdGeneratorModule</code> does. For example, with <code>@nestjs/http-client</code>, <code>HttpClientModule.register({ baseUrl: 'someUrl' })</code> configures an HTTP client for the calling module. Another module can call <code>HttpClientModule.register({ baseUrl: 'somewhere else' })</code> to get a differently configured client. You can do this in as many modules as you want.</li>
<li><code>forRoot()</code> configures a dynamic module once and reuses that configuration in multiple places (possibly without the consumers being aware of it). This is why an application has one <code>GraphQLModule.forRoot()</code>, one <code>TypeOrmModule.forRoot()</code>, and so on.</li>
<li><code>forFeature()</code> uses the configuration set up by <code>forRoot()</code>, but modifies some of it for the needs of the calling module (e.g., which repositories the module has access to, or the context a logger should use).</li>
</ul>
<p>Each of these usually has an asynchronous counterpart, <code>registerAsync()</code>, <code>forRootAsync()</code>, and <code>forFeatureAsync()</code>, which means the same thing, but resolves the configuration through Nest's dependency injection.</p>
<h2 id="dynamic-module-identity">Dynamic module identity</h2>
<p>By default, Nest identifies each dynamic module by its object reference (<code>moduleIdGeneratorAlgorithm: 'reference'</code>). Calling <code>IdGeneratorModule.register({ prefix: 'usr' })</code> in two different modules produces two distinct dynamic module objects and therefore two separate module instances (and separate instances of their providers), even when the options are identical.</p>
<p>To share a single instance of a dynamic module across multiple modules, assign the returned <code>DynamicModule</code> to a shared variable and import it wherever needed, or import it once in a module and <a href="#/modules#dynamic-modules">re-export it</a>.</p>
<p>If you want Nest to merge dynamic modules whose serialized definitions match instead, set <code>moduleIdGeneratorAlgorithm</code> to <code>'deep-hash'</code> when creating the application (or a microservice, application context, or testing module):</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule, {
  moduleIdGeneratorAlgorithm: 'deep-hash',
});</code></pre>
<p>With <code>'deep-hash'</code>, Nest serializes and hashes each dynamic module definition, so separate calls whose definitions serialize identically share one module instance. Serializing large objects attached to a dynamic module adds startup overhead, and definitions that cannot be serialized fall back to reference identity.</p>
<blockquote>
<p><strong>Hint</strong> In <a href="#/fundamentals/testing">testing</a>, <code>Test.createTestingModule()</code> accepts the same option as its second argument (<code>Test.createTestingModule(metadata, { moduleIdGeneratorAlgorithm: 'deep-hash' })</code>). Note that <code>overrideModule()</code> still matches dynamic modules by object reference regardless of this setting.</p>
</blockquote>
<h2 id="configurable-module-builder">Configurable module builder</h2>
<p>Manually creating highly configurable dynamic modules that also expose asynchronous methods (<code>registerAsync()</code>, <code>forRootAsync()</code>, etc.) is complicated, especially for newcomers. To simplify this, Nest provides the <code>ConfigurableModuleBuilder</code> class, which constructs a module "blueprint" in a few lines of code.</p>
<p>As an example, let's convert the <code>IdGeneratorModule</code> above to use the <code>ConfigurableModuleBuilder</code>. It keeps the <code>IdGeneratorModuleOptions</code> interface, but the builder generates the injection token, so the <code>ID_GENERATOR_OPTIONS</code> constant is no longer needed.</p>
<p>Create a new file alongside <code>id-generator.module.ts</code>, named <code>id-generator.module-definition.ts</code>, and use the <code>ConfigurableModuleBuilder</code> to construct the <code>IdGeneratorModule</code> definition:</p>
<pre data-lang='typescript title="id-generator.module-definition.ts"'><code>import { ConfigurableModuleBuilder } from '@nestjs/common';
import type { IdGeneratorModuleOptions } from './id-generator.interfaces.js';

export const { ConfigurableModuleClass, MODULE_OPTIONS_TOKEN } =
  new ConfigurableModuleBuilder&lt;IdGeneratorModuleOptions&gt;().build();</code></pre>
<pre data-lang='javascript title="id-generator.module-definition.js"'><code>import { ConfigurableModuleBuilder } from '@nestjs/common';

export const { ConfigurableModuleClass, MODULE_OPTIONS_TOKEN } =
  new ConfigurableModuleBuilder().build();</code></pre>
<p>Next, change <code>id-generator.module.ts</code> to extend the generated <code>ConfigurableModuleClass</code>:</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { IdGenerator } from './id-generator.js';
import { ConfigurableModuleClass } from './id-generator.module-definition.js';

@Module({
  providers: [IdGenerator],
  exports: [IdGenerator],
})
export class IdGeneratorModule extends ConfigurableModuleClass {}</code></pre>
<p>As with any dynamic module, the metadata returned by the generated methods extends the metadata in the <code>@Module()</code> decorator, so <code>IdGenerator</code> is provided and exported alongside the generated options provider.</p>
<p>Finally, update <code>IdGenerator</code> to inject the generated options provider instead of the <code>ID_GENERATOR_OPTIONS</code> token:</p>
<pre data-lang="typescript"><code>import { Inject, Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import type { IdGeneratorModuleOptions } from './id-generator.interfaces.js';
import { MODULE_OPTIONS_TOKEN } from './id-generator.module-definition.js';

@Injectable()
export class IdGenerator {
  constructor(
    @Inject(MODULE_OPTIONS_TOKEN)
    private readonly options: IdGeneratorModuleOptions,
  ) {}

  generate(): string {
    return \`\${this.options.prefix}_\${randomUUID()}\`;
  }
}</code></pre>
<p>Extending <code>ConfigurableModuleClass</code> gives <code>IdGeneratorModule</code> not only the <code>register()</code> method (as the manual implementation did), but also <code>registerAsync()</code>, which lets consumers configure the module asynchronously. For example, the following factory reads the prefix with the <code>ConfigService</code> from <a href="#/application/configuration"><code>@nestjs/config</code></a>:</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { IdGeneratorModule } from '../id-generator/id-generator.module.js';
import { UsersService } from './users.service.js';

@Module({
  imports: [
    IdGeneratorModule.registerAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) =&gt; ({
        prefix: configService.getOrThrow&lt;string&gt;('USER_ID_PREFIX'),
      }),
      inject: [ConfigService],
    }),
  ],
  providers: [UsersService],
})
export class UsersModule {}</code></pre>
<p>The <code>registerAsync()</code> method takes an object with the following properties:</p>
<pre data-lang="typescript"><code>{
  /**
   * Modules whose exported providers the factory, class, or existing
   * provider depends on.
   */
  imports?: ModuleMetadata['imports'];
  /**
   * Function returning options (or a Promise resolving to options) to configure the
   * module.
   */
  useFactory?: (...args: any[]) =&gt; Promise&lt;ModuleOptions&gt; | ModuleOptions;
  /**
   * Dependencies that a Factory may inject.
   */
  inject?: FactoryProvider['inject'];
  /**
   * Injection token resolving to a class that will be instantiated as a provider.
   * The class must implement the corresponding interface.
   */
  useClass?: Type&lt;
    ConfigurableModuleOptionsFactory&lt;ModuleOptions, FactoryClassMethodKey&gt;
  &gt;;
  /**
   * Injection token resolving to an existing provider. The provider must implement
   * the corresponding interface.
   */
  useExisting?: Type&lt;
    ConfigurableModuleOptionsFactory&lt;ModuleOptions, FactoryClassMethodKey&gt;
  &gt;;
  /**
   * List of parent module's providers that will be filtered to only provide necessary
   * providers for the 'inject' array.
   */
  provideInjectionTokensFrom?: Provider[];
}</code></pre>
<p>Let's go through these properties one by one:</p>
<ul>
<li><code>imports</code> - modules to import into the dynamic module, so that the factory, class, or existing provider can inject their exported providers. The example above imports <code>ConfigModule</code> to inject <code>ConfigService</code>.</li>
<li><code>useFactory</code> - a function that returns the options object. It can be either synchronous or asynchronous. To inject dependencies into the factory function, use the <code>inject</code> property. The example above uses this variant.</li>
<li><code>inject</code> - an array of dependencies to inject into the factory function. The order of the dependencies must match the order of the factory function's parameters.</li>
<li><code>useClass</code> - a class to instantiate as a provider. The class must implement the corresponding interface, which by default means providing a <code>create()</code> method that returns the options object. See <a href="#/fundamentals/dynamic-modules#custom-options-factory-class">Custom options factory class</a> below.</li>
<li><code>useExisting</code> - a variant of <code>useClass</code> that reuses an existing provider instead of instructing Nest to create a new instance of the class. The provider must implement the same interface as a <code>useClass</code> class (and so must provide the <code>create()</code> method, unless you change the method name, as described in <a href="#/fundamentals/dynamic-modules#custom-options-factory-class">Custom options factory class</a> below).</li>
<li><code>provideInjectionTokensFrom</code> - used together with <code>useFactory</code> (or <code>useExisting</code>) and <code>inject</code>: a list of providers from which Nest picks the ones listed in <code>inject</code> and registers them in the dynamic module. This is useful when a module passes its own options on to a nested module that it configures asynchronously.</li>
</ul>
<p>Always choose exactly one of <code>useFactory</code>, <code>useClass</code>, and <code>useExisting</code>, as they are mutually exclusive.</p>
<h2 id="custom-method-key">Custom method key</h2>
<p>By default, <code>ConfigurableModuleClass</code> provides the <code>register()</code> method and its <code>registerAsync()</code> counterpart. To use a different method name, use the <code>ConfigurableModuleBuilder#setClassMethodName</code> method. For example, if your module is meant to be configured once for the entire application, the <a href="#/fundamentals/dynamic-modules#community-guidelines">community guidelines</a> suggest <code>forRoot()</code>:</p>
<pre data-lang='typescript title="id-generator.module-definition.ts"'><code>export const { ConfigurableModuleClass, MODULE_OPTIONS_TOKEN } =
  new ConfigurableModuleBuilder&lt;IdGeneratorModuleOptions&gt;()
    .setClassMethodName('forRoot')
    .build();</code></pre>
<pre data-lang='javascript title="id-generator.module-definition.js"'><code>export const { ConfigurableModuleClass, MODULE_OPTIONS_TOKEN } =
  new ConfigurableModuleBuilder().setClassMethodName('forRoot').build();</code></pre>
<p>This instructs <code>ConfigurableModuleBuilder</code> to generate a class that exposes <code>forRoot()</code> and <code>forRootAsync()</code> instead:</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    IdGeneratorModule.forRoot({ prefix: 'id' }), // &lt;-- note "forRoot" instead of "register"
    // or alternatively:
    // IdGeneratorModule.forRootAsync({
    //   useFactory: () =&gt; ({ prefix: 'id' }),
    //   inject: [...any extra dependencies...],
    // }),
  ],
})
export class AppModule {}</code></pre>
<h2 id="custom-options-factory-class">Custom options factory class</h2>
<p>Because the <code>registerAsync()</code> method (or <code>forRootAsync()</code>, or any other name, depending on the configuration) lets consumers pass a provider definition that resolves to the module options, a consumer can also supply a class that constructs the options object:</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    IdGeneratorModule.registerAsync({
      useClass: IdGeneratorConfigService,
    }),
  ],
})
export class UsersModule {}</code></pre>
<p>By default, this class must provide a <code>create()</code> method that returns the module options. The <code>ConfigurableModuleOptionsFactory</code> interface, exported from <code>@nestjs/common</code>, describes this contract:</p>
<pre data-lang="typescript"><code>import { ConfigurableModuleOptionsFactory, Injectable } from '@nestjs/common';
import type { IdGeneratorModuleOptions } from '../id-generator/id-generator.interfaces.js';

@Injectable()
export class IdGeneratorConfigService
  implements ConfigurableModuleOptionsFactory&lt;IdGeneratorModuleOptions, 'create'&gt;
{
  create(): IdGeneratorModuleOptions {
    return { prefix: 'usr' };
  }
}</code></pre>
<p>If your library follows a different naming convention, instruct <code>ConfigurableModuleBuilder</code> to expect a different method, for example, <code>createIdGeneratorOptions</code>, with the <code>ConfigurableModuleBuilder#setFactoryMethodName</code> method:</p>
<pre data-lang='typescript title="id-generator.module-definition.ts"'><code>export const { ConfigurableModuleClass, MODULE_OPTIONS_TOKEN } =
  new ConfigurableModuleBuilder&lt;IdGeneratorModuleOptions&gt;()
    .setFactoryMethodName('createIdGeneratorOptions')
    .build();</code></pre>
<pre data-lang='javascript title="id-generator.module-definition.js"'><code>export const { ConfigurableModuleClass, MODULE_OPTIONS_TOKEN } =
  new ConfigurableModuleBuilder()
    .setFactoryMethodName('createIdGeneratorOptions')
    .build();</code></pre>
<p>Now the <code>IdGeneratorConfigService</code> class must expose the <code>createIdGeneratorOptions()</code> method instead of <code>create()</code>:</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    IdGeneratorModule.registerAsync({
      useClass: IdGeneratorConfigService, // &lt;-- this class must provide the "createIdGeneratorOptions" method
    }),
  ],
})
export class UsersModule {}</code></pre>
<h2 id="extra-options">Extra options</h2>
<p>In some cases, a module needs extra options that determine how it behaves, but that shouldn't be included in the <code>MODULE_OPTIONS_TOKEN</code> provider, because they are irrelevant to the providers registered within the module. A good example is an <code>isGlobal</code> flag: <code>IdGenerator</code> doesn't need to know whether its host module is registered as a global module.</p>
<p>For such options, use the <code>ConfigurableModuleBuilder#setExtras</code> method:</p>
<pre data-lang="typescript"><code>export const { ConfigurableModuleClass, MODULE_OPTIONS_TOKEN } =
  new ConfigurableModuleBuilder&lt;IdGeneratorModuleOptions&gt;()
    .setExtras(
      {
        isGlobal: false,
      },
      (definition, extras) =&gt; ({
        ...definition,
        global: extras.isGlobal,
      }),
    )
    .build();</code></pre>
<p>The first argument passed to the <code>setExtras</code> method is an object with the default values of the extra properties. The second argument is a function that receives the auto-generated module definition (with <code>providers</code>, <code>exports</code>, etc.) and the <code>extras</code> object, which holds the extra properties (either specified by the consumer or the defaults). The function returns the modified module definition. In this example, the <code>extras.isGlobal</code> property is assigned to the <code>global</code> property of the module definition, which determines whether the module is global (see <a href="#/modules#dynamic-modules">Dynamic modules</a> in the Modules chapter).</p>
<p>Now, when importing this module, consumers can pass the additional <code>isGlobal</code> flag. For example, an application that uses one prefix for all of its identifiers can register the module once, globally:</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    IdGeneratorModule.register({
      isGlobal: true,
      prefix: 'id',
    }),
  ],
})
export class AppModule {}</code></pre>
<p>However, since <code>isGlobal</code> is declared as an extra property, it isn't part of the options object provided by <code>MODULE_OPTIONS_TOKEN</code>:</p>
<pre data-lang="typescript"><code>@Injectable()
export class IdGenerator {
  constructor(
    @Inject(MODULE_OPTIONS_TOKEN)
    private readonly options: IdGeneratorModuleOptions,
  ) {
    // "options" object will not have the "isGlobal" property
    // ...
  }
}</code></pre>
<h2 id="extending-auto-generated-methods">Extending auto-generated methods</h2>
<p>The auto-generated static methods (<code>register()</code>, <code>registerAsync()</code>, etc.) can be extended if needed, as follows:</p>
<pre data-lang="typescript"><code>import { DynamicModule, Module } from '@nestjs/common';
import { IdGenerator } from './id-generator.js';
import {
  ASYNC_OPTIONS_TYPE,
  ConfigurableModuleClass,
  OPTIONS_TYPE,
} from './id-generator.module-definition.js';

@Module({
  providers: [IdGenerator],
  exports: [IdGenerator],
})
export class IdGeneratorModule extends ConfigurableModuleClass {
  static register(options: typeof OPTIONS_TYPE): DynamicModule {
    return {
      // your custom logic here
      ...super.register(options),
    };
  }

  static registerAsync(options: typeof ASYNC_OPTIONS_TYPE): DynamicModule {
    return {
      // your custom logic here
      ...super.registerAsync(options),
    };
  }
}</code></pre>
<p>Note the <code>OPTIONS_TYPE</code> and <code>ASYNC_OPTIONS_TYPE</code> types, which must be exported from the module definition file:</p>
<pre data-lang="typescript"><code>export const {
  ConfigurableModuleClass,
  MODULE_OPTIONS_TOKEN,
  OPTIONS_TYPE,
  ASYNC_OPTIONS_TYPE,
} = new ConfigurableModuleBuilder&lt;IdGeneratorModuleOptions&gt;().build();</code></pre>
`
})
