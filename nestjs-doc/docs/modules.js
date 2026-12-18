registerDocument("/modules", {
  ko: `<p>모듈은 <code>@Module()</code> 데코레이터를 붙인 클래스입니다. 이 데코레이터는 <strong>Nest</strong>가 애플리케이션 구조를 구성하고 관리할 때 쓰는 메타데이터를 제공합니다.</p>
<figure><img alt="Modules" class="illustrative-image" loading="lazy" src="assets/Modules_1.png"/></figure>
<p>모든 Nest 앱에는 적어도 하나의 모듈인 루트 모듈이 있습니다. Nest는 여기서 시작해 모듈과 프로바이더의 관계와 의존성을 파악하는 내부 구조인 애플리케이션 그래프를 만듭니다. 작은 앱에는 루트 모듈만 있을 수도 있지만 대부분의 앱은 서로 밀접한 기능을 묶어 여러 모듈로 나눕니다. Nest는 구성 요소를 모듈 단위로 정리할 것을 권장합니다.</p>
<p><code>@Module()</code>은 모듈을 설명하는 속성이 담긴 객체 하나를 받습니다.</p>
<table>
<thead>
<tr>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><code>providers</code></td>
<td>Nest 인젝터가 인스턴스를 만들고 적어도 이 모듈 안에서 공유할 수 있는 프로바이더 목록입니다.</td>
</tr>
<tr>
<td><code>controllers</code></td>
<td>모듈에 정의된 컨트롤러 중 인스턴스를 생성할 대상입니다.</td>
</tr>
<tr>
<td><code>imports</code></td>
<td>이 모듈에 필요한 프로바이더를 내보내는 다른 모듈을 가져오는 목록입니다.</td>
</tr>
<tr>
<td><code>exports</code></td>
<td>이 모듈의 <code>providers</code> 중 이 모듈을 가져오는 외부 모듈에 공개할 항목입니다. 프로바이더 자체나 해당 토큰(<code>provide</code> 값)을 지정할 수 있습니다.</td>
</tr>
</tbody></table>
<p>모듈은 기본적으로 프로바이더를 캡슐화합니다. 현재 모듈에 속하거나 가져온 모듈이 명시적으로 내보낸 프로바이더만 주입할 수 있습니다. 내보낸 프로바이더가 모듈의 공개 인터페이스, 즉 API가 됩니다.</p>
<h2 id="root-module-from-metadata">메타데이터로 루트 모듈 구성하기</h2>
<p>작은 애플리케이션은 루트 모듈 클래스를 건너 <code>NestFactory.create()</code>에 메타 데이터를 전달 할 수 있습니다 :</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { CatsController } from './cats/cats.controller.js';
import { CatsService } from './cats/cats.service.js';

const app = await NestFactory.create({
  controllers: [CatsController],
  providers: [CatsService],
});
await app.listen(process.env.PORT ?? 3000);</code></pre>
<p>Nest는 <code>@Module()</code>을 클래스에 적용하여 <code>AppModule</code>라는 이름을 붙이고, 객체는 데코레이터, <code>imports</code> 포함과 동일한 속성을 가지고 있으며, 알 수없는 속성은 같은 방법을 시작으로 실패합니다. <code>NestFactory.createApplicationContext()</code>와 <code>NestFactory.createMicroservice()</code>는 그것을 역시 받아들입니다.</p>
<p>루트 모듈이 <a href="#/middleware">미들웨어</a> (its <code>configure()</code> 방법) 또는 라이프 사이클 후크를 자체적으로 필요로 할 때 클래스를 직접 작성하면 <code>app.select(AppModule)</code>에서 참조하거나 <code>nest generate</code>가 생성 된 것을 등록해야 합니다. <a href="#/fundamentals/lifecycle-events">↗ lifecycle hooks</a></p>
<h2 id="feature-modules">기능 모듈</h2>
<p>예를 들어 <code>CatsController</code> 및 <code>CatsService</code>는 밀접한 관련성이 있으며 같은 응용 도메인을 제공합니다. 따라서 기능 모듈로 그룹에 대한 감각을 만듭니다. 기능 모듈은 경계를 명확하게 유지하는 특정 기능에 대한 코드를 구성합니다. 이 애플리케이션 또는 팀 성장으로 더 중요하며, <a href="https://en.wikipedia.org/wiki/SOLID">SOLID</a> 원칙과 일치합니다.</p>
<p>다음, 우리는 <code>CatsModule</code>을 만들 것입니다. 그 그룹 컨트롤러와 서비스 :</p>
<pre data-lang='typescript title="cats/cats.module"'><code>import { Module } from '@nestjs/common';
import { CatsController } from './cats.controller.js';
import { CatsService } from './cats.service.js';

@Module({
  controllers: [CatsController],
  providers: [CatsService],
})
export class CatsModule {}</code></pre>
<blockquote>
<p>CLI를 가진 모듈을 만들려면, <code>$ nest g module cats</code>을 실행합니다.</p>
</blockquote>
<p><code>cats.module.ts</code> 파일에서 <code>CatsModule</code>을 정의하고 <code>cats</code> 디렉터리에 관련된 모든 것을 이동. 마지막 단계는 <code>app.module.ts</code> 파일에서 정의된 루트 모듈 (<code>AppModule</code>)로이 모듈을 가져올 것이다:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { CatsModule } from './cats/cats.module.js';

@Module({
  imports: [CatsModule],
})
export class AppModule {}</code></pre>
<p>디렉터리 구조는 다음과 같습니다.</p>
<div class="file-tree">
<div class="item">src</div>
<div class="children">
<div class="item">cats</div>
<div class="children">
<div class="item">dto</div>
<div class="children">
<div class="item">create-cat.dto.ts</div>
</div>
<div class="item">interfaces</div>
<div class="children">
<div class="item">cat.interface.ts</div>
</div>
<div class="item">cats.controller.ts</div>
<div class="item">cats.module.ts</div>
<div class="item">cats.service.ts</div>
</div>
<div class="item">app.module.ts</div>
<div class="item">main.ts</div>
</div>
</div>
<h2 id="shared-modules">공유 모듈</h2>
<p>Nest에서 모듈은 기본적으로 단일 톤이므로 여러 모듈 간의 동일한 인스턴스를 공유할 수 있습니다.</p>
<figure><img alt="Modules" class="illustrative-image" loading="lazy" src="assets/Shared_Module_1.png"/></figure>
<p>각 단위는 자동적으로 공유된 단위입니다: 한 번 창조해, 그것은 다른 어떤 단위든지에 의해 재사용될 수 있습니다. 다른 여러 모듈 사이에 <code>CatsService</code>의 인스턴스를 공유하려는 것을 권장합니다. 이렇게하려면, 첫번째 내보내기 단위의 <strong>export</strong>s 배열에 그것을 추가해서 <code>CatsService</code> 프로바이더:</p>
<pre data-lang='typescript title="cats.module.ts"'><code>import { Module } from '@nestjs/common';
import { CatsController } from './cats.controller.js';
import { CatsService } from './cats.service.js';

@Module({
  controllers: [CatsController],
  providers: [CatsService],
  exports: [CatsService],
})
export class CatsModule {}</code></pre>
<p><code>CatsModule</code>을 가져 오는 모든 모듈은 이제 <code>CatsService</code>에 액세스하고 다른 모듈과 동일한 인스턴스를 공유합니다.</p>
<p><code>CatsService</code>을 직접 등록하면 모든 모듈에서 작업할 수도 있지만 각 모듈은 서비스 자체의 인스턴스를 얻을 것입니다. 다중 인스턴스는 메모리 사용 증가 및 서비스가 내부 상태를 유지하면 의도적 상태와 같은 예기치 않은 동작을 일으킬 수 있습니다.</p>
<p><code>CatsModule</code>와 같은 모듈에서 <code>CatsService</code>을 캡슐화하고 <code>CatsModule</code>를 가져 오기를 보장하는 모든 모듈이 동일한 인스턴스를 재사용한다는 것을 보장합니다. 이 메모리 소비를 감소시키고, 공유 국가 및 리소스가 한 곳에서 관리되기 때문에 더 예측할 수 있습니다. 애플리케이션 전반에 걸쳐 효율적으로 서비스를 공유하는 것은 모듈성 및 의존성 주입의 핵심 이점 중 하나입니다.</p>
<h2 id="module-re-exporting">모듈 재 내보내기</h2>
<p>위와 같이, 모듈은 내부 프로바이더를 내보내기 할 수 있습니다. 그들은 또한 다시 내보내기 모듈을 가져올 수 있습니다. 아래 예에서 <code>CommonModule</code>은 <code>CoreModule</code>를 가져 오는 모든 모듈에 사용할 수 있는 <code>CoreModule</code>에서 가져오기되고 내보내기됩니다.</p>
<pre data-lang="typescript"><code>@Module({
  imports: [CommonModule],
  exports: [CommonModule],
})
export class CoreModule {}</code></pre>
<h2 id="dependency-injection">의존성 주입</h2>
<p>모듈 클래스는 또한 프로바이더를 주입 할 수 있습니다 (예 : 구성 목적에 대한):</p>
<pre data-lang='typescript title="cats.module.ts"'><code>import { Module } from '@nestjs/common';
import { CatsController } from './cats.controller.js';
import { CatsService } from './cats.service.js';

@Module({
  controllers: [CatsController],
  providers: [CatsService],
})
export class CatsModule {
  constructor(private catsService: CatsService) {}
}</code></pre>
<pre data-lang='javascript title="cats.module.js"'><code>import { Module, Dependencies } from '@nestjs/common';
import { CatsController } from './cats.controller.js';
import { CatsService } from './cats.service.js';

@Module({
  controllers: [CatsController],
  providers: [CatsService],
})
@Dependencies(CatsService)
export class CatsModule {
  constructor(catsService) {
    this.catsService = catsService;
  }
}</code></pre>
<p>그러나, 모듈 클래스는 원형 의존성 때문에 프로바이더로 스스로 주입 할 수 없습니다. <a href="#/fundamentals/circular-dependency">↗ circular dependencies</a></p>
<h2 id="global-modules">글로벌 모듈</h2>
<p>모듈의 동일한 세트를 어디에나 쓰일 수 있습니다. <a href="https://angular.dev">Angular</a>에서 <code>providers</code>은 글로벌 범위에 등록되어 정의된 한 번은 모든 곳에서 사용할 수 있습니다. 콘트라스트, 콘트라스트, 모듈 범위 내에서 <code>providers</code> 캡슐을 캡슐화: 모듈을 캡슐화하는 모듈을 가져다주는 모듈을 가져다 줄 다른 모듈의 <code>providers</code>을 사용할 수 없습니다.</p>
<p>박스 (예 : helpers 또는 데이터베이스 연결)에서 모든 곳에서 제공되는 프로바이더 세트를 만들기 위해 <code>@Global()</code> 데코레이터와 함께 모듈 글로벌을 만듭니다.</p>
<pre data-lang="typescript"><code>import { Module, Global } from '@nestjs/common';
import { CatsController } from './cats.controller.js';
import { CatsService } from './cats.service.js';

@Global()
@Module({
  controllers: [CatsController],
  providers: [CatsService],
  exports: [CatsService],
})
export class CatsModule {}</code></pre>
<p><code>@Global()</code> 데코레이터는 모듈을 글로벌로 만듭니다. 글로벌 모듈을 한번에 등록하고, 일반적으로 루트 또는 코어 모듈에. 위의 예에서 <code>CatsService</code> 프로바이더는 <code>CatsModule</code>를 <code>imports</code> 배열에 추가할 필요가 없다는 것을 주입하는 모든 곳에 사용할 수 있습니다.</p>
<blockquote>
<p>모든 것을 만들기 위해 <strong>Hint</strong>는 추천한 디자인 연습이 아닙니다. Global Module은 보일러판을 줄이고 <code>imports</code> 배열은 제어되는 명시된 방법으로 다른 모듈에 사용할 수 있는 모듈의 API를 만듭니다. 이 애플리케이션을 유지, 다른 사람이 필요로 모듈의 부품뿐만 아니라, 애플리케이션의 관련 부품 사이에 불필요한 연결 방지.</p>
</blockquote>
<h2 id="dynamic-modules">동적 모듈</h2>
<p>동적 모듈은 실행시에 구성되는 모듈을 만들 수 있습니다. 모듈의 프로바이더가 그것을 가져오기하는 단위에 의해 공급된 선택권에 의존할 때 유용합니다. 예를 들어, <code>FeatureFlagsModule</code>은 정적 <code>forRoot()</code> 방법을 통해 애플리케이션의 기능 플래그를받습니다.</p>
<pre data-lang='typescript title="feature-flags.module.ts"'><code>import { DynamicModule, Module } from '@nestjs/common';
import { FEATURE_FLAGS } from './feature-flags.constants.js';
import { FeatureFlagsService } from './feature-flags.service.js';

@Module({
  providers: [FeatureFlagsService],
  exports: [FeatureFlagsService],
})
export class FeatureFlagsModule {
  static forRoot(flags: Record&lt;string, boolean&gt;): DynamicModule {
    return {
      module: FeatureFlagsModule,
      providers: [{ provide: FEATURE_FLAGS, useValue: flags }],
    };
  }
}</code></pre>
<pre data-lang='javascript title="feature-flags.module.js"'><code>import { Module } from '@nestjs/common';
import { FEATURE_FLAGS } from './feature-flags.constants.js';
import { FeatureFlagsService } from './feature-flags.service.js';

@Module({
  providers: [FeatureFlagsService],
  exports: [FeatureFlagsService],
})
export class FeatureFlagsModule {
  static forRoot(flags) {
    return {
      module: FeatureFlagsModule,
      providers: [{ provide: FEATURE_FLAGS, useValue: flags }],
    };
  }
}</code></pre>
<p><code>FEATURE_FLAGS</code> 주입 토큰은 비 종류 기반 프로바이더 토큰에 설명 된 것과 같이 일반 일정 (<code>export const FEATURE_FLAGS = 'FEATURE_FLAGS';</code>)입니다. <a href="#/fundamentals/custom-providers#non-class-based-provider-tokens">↗ Non-class-based provider tokens</a></p>
<blockquote>
<p><strong>Hint</strong> <code>forRoot()</code> 방법은 동기 또는 비동기적으로 동적 모듈을 반환 할 수 있습니다 (즉, <code>Promise</code>)를 통해.</p>
</blockquote>
<p><code>forRoot()</code> 확장 (이상의)에 의해 반환된 속성은 <code>@Module()</code> 데코레이터에서 정의 된 메타 데이터입니다. 결과 모듈은 따라서 statically <code>FeatureFlagsService</code> 및 동적 등록 <code>FEATURE_FLAGS</code> 프로바이더를 선언했습니다. 그들은 동일한 단위에 속하기 때문에, 서비스는 깃발을 주입할 수 있습니다:</p>
<pre data-lang='typescript title="feature-flags.service.ts"'><code>import { Inject, Injectable } from '@nestjs/common';
import { FEATURE_FLAGS } from './feature-flags.constants.js';

@Injectable()
export class FeatureFlagsService {
  constructor(
    @Inject(FEATURE_FLAGS) private readonly flags: Record&lt;string, boolean&gt;,
  ) {}

  isEnabled(flag: string): boolean {
    return this.flags[flag] ?? false;
  }
}</code></pre>
<pre data-lang='javascript title="feature-flags.service.js"'><code>import { Dependencies, Injectable } from '@nestjs/common';
import { FEATURE_FLAGS } from './feature-flags.constants.js';

@Injectable()
@Dependencies(FEATURE_FLAGS)
export class FeatureFlagsService {
  constructor(flags) {
    this.flags = flags;
  }

  isEnabled(flag) {
    return this.flags[flag] ?? false;
  }
}</code></pre>
<p>모듈은 <code>FeatureFlagsService</code>만 내보내기하므로, flags는 모듈의 구현 세부 사항을 유지한다.</p>
<p><code>FeatureFlagsModule</code>을 다음과 같이 가져 오기 및 구성 :</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { FeatureFlagsModule } from './feature-flags/feature-flags.module.js';

@Module({
  imports: [
    FeatureFlagsModule.forRoot({
      newCheckout: true,
      betaDashboard: false,
    }),
  ],
})
export class AppModule {}</code></pre>
<p><code>FeatureFlagsModule.forRoot()</code>을 가져올 모듈만 <code>FeatureFlagsService</code>를 주입할 수 있습니다. 다른 모듈에서 <code>forRoot()</code>를 다시 호출하면 두 번째, 따로 설정된 인스턴스를 만들 수 있습니다. 단일 인스턴스를 공유하려면 모듈을 한 번 구성하고 다시 내보내기 합니다. 동적 모듈을 재 내보내려면 <code>exports</code> 배열의 모듈 클래스를 다시 <code>forRoot()</code> 호출하지 않고 나열하십시오.</p>
<pre data-lang='typescript title="core.module.ts"'><code>import { Module } from '@nestjs/common';
import { FeatureFlagsModule } from '../feature-flags/feature-flags.module.js';

@Module({
  imports: [
    FeatureFlagsModule.forRoot({
      newCheckout: true,
      betaDashboard: false,
    }),
  ],
  exports: [FeatureFlagsModule],
})
export class CoreModule {}</code></pre>
<p><code>CoreModule</code>을 가져 오는 모든 모듈은 이제 <code>FeatureFlagsService</code>를 주입하고 모든 것을 동일한 플래그를 공유 할 수 있습니다.</p>
<p>또는 <code>global</code> 범위의 동적 모듈을 등록하려면 <code>global</code> 속성을 <code>true</code>로 설정하십시오. <code>forRoot()</code>에 의해 반환된 객체. <code>FeatureFlagsService</code>는 어떤 모듈 가져오기없이 모든 곳에서 주입 할 수 있습니다.</p>
<pre data-lang="typescript"><code>return {
  global: true,
  module: FeatureFlagsModule,
  providers: [{ provide: FEATURE_FLAGS, useValue: flags }],
};</code></pre>
<blockquote>
<p>경고 위에서 언급 한대로 모든 것을 세계로 만드는 것은 좋은 디자인 결정이 아닙니다.</p>
</blockquote>
<p><code>ConfigService</code>에 의해 읽는 값과 같은 runtime에서만 알려진 옵션은 <code>forRoot()</code>의 비동기 변형을 호출합니다. <a href="#/fundamentals/dynamic-modules">동적 모듈</a> 챕터는이와 더 많은 것을 포함합니다.</p>
<blockquote>
<p><code>ConfigurableModuleBuilder</code>을 가진 높은 customizable 동적인 단위를 건축하는 방법을 배우기 위하여는, Configurable 단위 건축업자 섹션를 보십시오. <a href="#/fundamentals/dynamic-modules#configurable-module-builder">↗ Configurable module builder</a></p>
</blockquote>
`,
  en: `<p>A module is a class annotated with the <code>@Module()</code> decorator. The decorator provides metadata that <strong>Nest</strong> uses to organize and manage the application structure.</p>
<figure><img alt="Modules" class="illustrative-image" loading="lazy" src="assets/Modules_1.png"/></figure>
<p>Every Nest application has at least one module, the <strong>root module</strong>. It is the starting point from which Nest builds the <strong>application graph</strong>, the internal structure Nest uses to resolve relationships and dependencies between modules and providers. A very small application may have only a root module, but most applications have multiple modules, each encapsulating a closely related set of <strong>capabilities</strong>. Modules are the <strong>recommended</strong> way to organize your components.</p>
<p>The <code>@Module()</code> decorator takes a single object with properties that describe the module:</p>
<table>
<thead>
<tr>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><code>providers</code></td>
<td>the providers that will be instantiated by the Nest injector and that may be shared at least across this module</td>
</tr>
<tr>
<td><code>controllers</code></td>
<td>the set of controllers defined in this module that must be instantiated</td>
</tr>
<tr>
<td><code>imports</code></td>
<td>the list of imported modules that export the providers required in this module</td>
</tr>
<tr>
<td><code>exports</code></td>
<td>the subset of <code>providers</code> that this module provides and that should be available to other modules importing it. You can use either the provider itself or its token (the <code>provide</code> value)</td>
</tr>
</tbody></table>
<p>A module <strong>encapsulates</strong> its providers by default: you can inject only providers that are part of the current module or that are explicitly exported by an imported module. A module's exported providers form its public interface, or API.</p>
<h2 id="root-module-from-metadata">Root module from metadata</h2>
<p>A small application can skip the root module class and pass its metadata straight to <code>NestFactory.create()</code>:</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { CatsController } from './cats/cats.controller.js';
import { CatsService } from './cats/cats.service.js';

const app = await NestFactory.create({
  controllers: [CatsController],
  providers: [CatsService],
});
await app.listen(process.env.PORT ?? 3000);</code></pre>
<p>Nest applies <code>@Module()</code> to a class it creates, named <code>AppModule</code>, so the object takes the same properties as the decorator, <code>imports</code> included, and an unknown property fails at startup the same way. <code>NestFactory.createApplicationContext()</code> and <code>NestFactory.createMicroservice()</code> accept it too.</p>
<p>Write the class yourself when the root module needs <a href="#/middleware">middleware</a> (its <code>configure()</code> method) or <a href="#/fundamentals/lifecycle-events">lifecycle hooks</a> of its own, when you want to refer to it, as in <code>app.select(AppModule)</code>, or when <code>nest generate</code> should register what it creates in it.</p>
<h2 id="feature-modules">Feature modules</h2>
<p>In our example, <code>CatsController</code> and <code>CatsService</code> are closely related and serve the same application domain, so it makes sense to group them into a feature module. A feature module organizes the code for a specific feature, which keeps boundaries clear. This becomes more important as the application or team grows, and it aligns with the <a href="https://en.wikipedia.org/wiki/SOLID">SOLID</a> principles.</p>
<p>Next, we'll create a <code>CatsModule</code> that groups the controller and the service:</p>
<pre data-lang='typescript title="cats/cats.module"'><code>import { Module } from '@nestjs/common';
import { CatsController } from './cats.controller.js';
import { CatsService } from './cats.service.js';

@Module({
  controllers: [CatsController],
  providers: [CatsService],
})
export class CatsModule {}</code></pre>
<blockquote>
<p><strong>Hint</strong> To create a module with the CLI, run <code>$ nest g module cats</code>.</p>
</blockquote>
<p>Above, we defined <code>CatsModule</code> in the <code>cats.module.ts</code> file and moved everything related to it into the <code>cats</code> directory. The last step is to import this module into the root module (<code>AppModule</code>, defined in the <code>app.module.ts</code> file):</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { CatsModule } from './cats/cats.module.js';

@Module({
  imports: [CatsModule],
})
export class AppModule {}</code></pre>
<p>The directory structure now looks like this:</p>
<div class="file-tree">
<div class="item">src</div>
<div class="children">
<div class="item">cats</div>
<div class="children">
<div class="item">dto</div>
<div class="children">
<div class="item">create-cat.dto.ts</div>
</div>
<div class="item">interfaces</div>
<div class="children">
<div class="item">cat.interface.ts</div>
</div>
<div class="item">cats.controller.ts</div>
<div class="item">cats.module.ts</div>
<div class="item">cats.service.ts</div>
</div>
<div class="item">app.module.ts</div>
<div class="item">main.ts</div>
</div>
</div>
<h2 id="shared-modules">Shared modules</h2>
<p>In Nest, modules are <strong>singletons</strong> by default, so you can share the same instance of any provider between multiple modules.</p>
<figure><img alt="Modules" class="illustrative-image" loading="lazy" src="assets/Shared_Module_1.png"/></figure>
<p>Every module is automatically a <strong>shared module</strong>: once created, it can be reused by any other module. Suppose you want to share an instance of <code>CatsService</code> between several other modules. To do so, first <strong>export</strong> the <code>CatsService</code> provider by adding it to the module's <code>exports</code> array:</p>
<pre data-lang='typescript title="cats.module.ts"'><code>import { Module } from '@nestjs/common';
import { CatsController } from './cats.controller.js';
import { CatsService } from './cats.service.js';

@Module({
  controllers: [CatsController],
  providers: [CatsService],
  exports: [CatsService],
})
export class CatsModule {}</code></pre>
<p>Any module that imports <code>CatsModule</code> now has access to <code>CatsService</code> and shares the same instance with every other module that imports it.</p>
<p>Registering <code>CatsService</code> directly in every module that needs it would also work, but each module would then get its own separate instance of the service. Multiple instances increase memory usage and can cause unexpected behavior, such as inconsistent state if the service holds internal state.</p>
<p>Encapsulating <code>CatsService</code> in a module such as <code>CatsModule</code> and exporting it ensures that every module importing <code>CatsModule</code> reuses the same instance. This reduces memory consumption and makes behavior more predictable, because shared state and resources are managed in one place. Sharing services efficiently across the application is one of the key benefits of modularity and dependency injection.</p>
<h2 id="module-re-exporting">Module re-exporting</h2>
<p>As shown above, modules can export their internal providers. They can also re-export modules that they import. In the example below, <code>CommonModule</code> is both imported into <strong>and</strong> exported from <code>CoreModule</code>, which makes it available to any module that imports <code>CoreModule</code>.</p>
<pre data-lang="typescript"><code>@Module({
  imports: [CommonModule],
  exports: [CommonModule],
})
export class CoreModule {}</code></pre>
<h2 id="dependency-injection">Dependency injection</h2>
<p>A module class can also <strong>inject</strong> providers (e.g., for configuration purposes):</p>
<pre data-lang='typescript title="cats.module.ts"'><code>import { Module } from '@nestjs/common';
import { CatsController } from './cats.controller.js';
import { CatsService } from './cats.service.js';

@Module({
  controllers: [CatsController],
  providers: [CatsService],
})
export class CatsModule {
  constructor(private catsService: CatsService) {}
}</code></pre>
<pre data-lang='javascript title="cats.module.js"'><code>import { Module, Dependencies } from '@nestjs/common';
import { CatsController } from './cats.controller.js';
import { CatsService } from './cats.service.js';

@Module({
  controllers: [CatsController],
  providers: [CatsService],
})
@Dependencies(CatsService)
export class CatsModule {
  constructor(catsService) {
    this.catsService = catsService;
  }
}</code></pre>
<p>However, module classes themselves cannot be injected as providers due to <a href="#/fundamentals/circular-dependency">circular dependencies</a>.</p>
<h2 id="global-modules">Global modules</h2>
<p>Importing the same set of modules everywhere can become tedious. In <a href="https://angular.dev">Angular</a>, <code>providers</code> are registered in the global scope and, once defined, are available everywhere. Nest, by contrast, encapsulates providers inside the module scope: you can't use a module's providers elsewhere without first importing the module that encapsulates them.</p>
<p>To make a set of providers available everywhere out of the box (e.g., helpers or database connections), make the module <strong>global</strong> with the <code>@Global()</code> decorator:</p>
<pre data-lang="typescript"><code>import { Module, Global } from '@nestjs/common';
import { CatsController } from './cats.controller.js';
import { CatsService } from './cats.service.js';

@Global()
@Module({
  controllers: [CatsController],
  providers: [CatsService],
  exports: [CatsService],
})
export class CatsModule {}</code></pre>
<p>The <code>@Global()</code> decorator makes the module global-scoped. Register global modules <strong>only once</strong>, typically in the root or core module. In the example above, the <code>CatsService</code> provider is available everywhere, and modules that inject it don't need to add <code>CatsModule</code> to their <code>imports</code> array.</p>
<blockquote>
<p><strong>Hint</strong> Making everything global is not a recommended design practice. Global modules reduce boilerplate, but the <code>imports</code> array makes a module's API available to other modules in a controlled, explicit way. This keeps the application structure maintainable, shares only the parts of a module that others need, and avoids unnecessary coupling between unrelated parts of the application.</p>
</blockquote>
<h2 id="dynamic-modules">Dynamic modules</h2>
<p>Dynamic modules let you create modules that are configured at runtime. They are useful when a module's providers depend on options supplied by the module that imports it. For example, the following <code>FeatureFlagsModule</code> receives the application's feature flags through its static <code>forRoot()</code> method:</p>
<pre data-lang='typescript title="feature-flags.module.ts"'><code>import { DynamicModule, Module } from '@nestjs/common';
import { FEATURE_FLAGS } from './feature-flags.constants.js';
import { FeatureFlagsService } from './feature-flags.service.js';

@Module({
  providers: [FeatureFlagsService],
  exports: [FeatureFlagsService],
})
export class FeatureFlagsModule {
  static forRoot(flags: Record&lt;string, boolean&gt;): DynamicModule {
    return {
      module: FeatureFlagsModule,
      providers: [{ provide: FEATURE_FLAGS, useValue: flags }],
    };
  }
}</code></pre>
<pre data-lang='javascript title="feature-flags.module.js"'><code>import { Module } from '@nestjs/common';
import { FEATURE_FLAGS } from './feature-flags.constants.js';
import { FeatureFlagsService } from './feature-flags.service.js';

@Module({
  providers: [FeatureFlagsService],
  exports: [FeatureFlagsService],
})
export class FeatureFlagsModule {
  static forRoot(flags) {
    return {
      module: FeatureFlagsModule,
      providers: [{ provide: FEATURE_FLAGS, useValue: flags }],
    };
  }
}</code></pre>
<p>The <code>FEATURE_FLAGS</code> injection token is a plain constant (<code>export const FEATURE_FLAGS = 'FEATURE_FLAGS';</code>), as described in <a href="#/fundamentals/custom-providers#non-class-based-provider-tokens">Non-class-based provider tokens</a>.</p>
<blockquote>
<p><strong>Hint</strong> The <code>forRoot()</code> method may return a dynamic module either synchronously or asynchronously (i.e., via a <code>Promise</code>).</p>
</blockquote>
<p>The properties returned by <code>forRoot()</code> <strong>extend</strong> (rather than override) the metadata defined in the <code>@Module()</code> decorator. The resulting module therefore has both the statically declared <code>FeatureFlagsService</code> and the dynamically registered <code>FEATURE_FLAGS</code> provider. Because they belong to the same module, the service can inject the flags:</p>
<pre data-lang='typescript title="feature-flags.service.ts"'><code>import { Inject, Injectable } from '@nestjs/common';
import { FEATURE_FLAGS } from './feature-flags.constants.js';

@Injectable()
export class FeatureFlagsService {
  constructor(
    @Inject(FEATURE_FLAGS) private readonly flags: Record&lt;string, boolean&gt;,
  ) {}

  isEnabled(flag: string): boolean {
    return this.flags[flag] ?? false;
  }
}</code></pre>
<pre data-lang='javascript title="feature-flags.service.js"'><code>import { Dependencies, Injectable } from '@nestjs/common';
import { FEATURE_FLAGS } from './feature-flags.constants.js';

@Injectable()
@Dependencies(FEATURE_FLAGS)
export class FeatureFlagsService {
  constructor(flags) {
    this.flags = flags;
  }

  isEnabled(flag) {
    return this.flags[flag] ?? false;
  }
}</code></pre>
<p>The module exports only <code>FeatureFlagsService</code>, so the flags themselves stay an implementation detail of the module.</p>
<p>Import and configure the <code>FeatureFlagsModule</code> as follows:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { FeatureFlagsModule } from './feature-flags/feature-flags.module.js';

@Module({
  imports: [
    FeatureFlagsModule.forRoot({
      newCheckout: true,
      betaDashboard: false,
    }),
  ],
})
export class AppModule {}</code></pre>
<p>Only the module that imports <code>FeatureFlagsModule.forRoot()</code> can inject <code>FeatureFlagsService</code>. Calling <code>forRoot()</code> again in another module would create a second, separately configured instance. To share a single instance, configure the module once and re-export it. To re-export a dynamic module, list the module class in the <code>exports</code> array, without calling <code>forRoot()</code> again:</p>
<pre data-lang='typescript title="core.module.ts"'><code>import { Module } from '@nestjs/common';
import { FeatureFlagsModule } from '../feature-flags/feature-flags.module.js';

@Module({
  imports: [
    FeatureFlagsModule.forRoot({
      newCheckout: true,
      betaDashboard: false,
    }),
  ],
  exports: [FeatureFlagsModule],
})
export class CoreModule {}</code></pre>
<p>Every module that imports <code>CoreModule</code> can now inject <code>FeatureFlagsService</code>, and all of them share the same flags.</p>
<p>Alternatively, to register a dynamic module in the global scope, set the <code>global</code> property to <code>true</code> in the object returned by <code>forRoot()</code>. <code>FeatureFlagsService</code> then becomes injectable everywhere, without importing any module:</p>
<pre data-lang="typescript"><code>return {
  global: true,
  module: FeatureFlagsModule,
  providers: [{ provide: FEATURE_FLAGS, useValue: flags }],
};</code></pre>
<blockquote>
<p><strong>Warning</strong> As mentioned above, making everything global <strong>is not a good design decision</strong>.</p>
</blockquote>
<p>Options known only at runtime, such as values read by <code>ConfigService</code>, call for an asynchronous variant of <code>forRoot()</code>. The <a href="#/fundamentals/dynamic-modules">Dynamic modules</a> chapter covers this and more.</p>
<blockquote>
<p><strong>Hint</strong> To learn how to build highly customizable dynamic modules with <code>ConfigurableModuleBuilder</code>, see the <a href="#/fundamentals/dynamic-modules#configurable-module-builder">Configurable module builder</a> section.</p>
</blockquote>
`
})
