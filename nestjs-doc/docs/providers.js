registerDocument("/providers", {
  ko: `<p>프로바이더는 Nest의 핵심 개념입니다. 서비스, 리포지토리, 팩토리, 헬퍼 같은 클래스는 모두 프로바이더가 될 수 있습니다. 가장 중요한 특징은 다른 객체에 의존성으로 주입할 수 있다는 점입니다. 객체 사이의 연결은 Nest 런타임이 관리합니다.</p>
<figure><img alt="Providers" class="illustrative-image" loading="lazy" src="assets/Components_1.png"/></figure>
<p>이전 장에서 간단한 <code>CatsController</code>를 만들었습니다. 컨트롤러는 HTTP 요청을 처리하고 복잡한 작업은 <strong>프로바이더</strong>에 위임합니다. 가장 단순한 프로바이더는 <a href="#/modules">모듈</a>의 <code>providers</code> 배열에 등록한 일반 JavaScript 클래스입니다. 자세한 내용은 모듈을 참고하세요.</p>
<blockquote>
<p>참고 — Nest에서는 의존성을 객체 지향 방식으로 설계하고 구성할 수 있습니다. <a href="https://en.wikipedia.org/wiki/SOLID">SOLID 원칙</a>을 따르는 것이 좋습니다.</p>
</blockquote>
<h2 id="services">서비스</h2>
<p>먼저 <code>CatsService</code>를 만듭니다. 이 서비스는 <code>CatsController</code>에 필요한 데이터를 저장하고 조회합니다. 애플리케이션 로직을 캡슐화하므로 프로바이더로 만들기에 적합합니다.</p>
<pre data-lang='typescript title="cats.service.ts"'><code>import { Injectable } from '@nestjs/common';
import type { Cat } from './interfaces/cat.interface.js';

@Injectable()
export class CatsService {
  private readonly cats: Cat[] = [];

  create(cat: Cat) {
    this.cats.push(cat);
  }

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

  create(cat) {
    this.cats.push(cat);
  }

  findAll() {
    return this.cats;
  }
}</code></pre>
<blockquote>
<p>참고 — CLI로 서비스를 만들려면 <code>$ nest g service cats</code>를 실행하세요.</p>
</blockquote>
<p><code>CatsService</code>는 속성 하나와 메서드 두 개가 있는 기본 클래스입니다. 핵심은 <code>@Injectable()</code> 데코레이터입니다. 이 데코레이터는 클래스에 메타데이터를 추가해 Nest의 <a href="https://en.wikipedia.org/wiki/Inversion_of_control">IoC</a> 컨테이너가 <code>CatsService</code>를 관리할 수 있다고 선언합니다.</p>
<p>이 예제에서는 <code>Cat</code> 인터페이스도 사용합니다.</p>
<pre data-lang='typescript title="interfaces/cat.interface"'><code>export interface Cat {
  name: string;
  age: number;
  breed: string;
}</code></pre>
<p>고양이 정보를 저장하고 조회하는 서비스를 만들었으니 <code>CatsController</code>에서 사용해 봅시다.</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>import { Controller, Get, Post, Body } from '@nestjs/common';
import { CreateCatDto } from './dto/create-cat.dto.js';
import { CatsService } from './cats.service.js';
import type { Cat } from './interfaces/cat.interface.js';

@Controller('cats')
export class CatsController {
  constructor(private catsService: CatsService) {}

  @Post()
  async create(@Body() createCatDto: CreateCatDto) {
    this.catsService.create(createCatDto);
  }

  @Get()
  async findAll(): Promise&lt;Cat[]&gt; {
    return this.catsService.findAll();
  }
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>import { Controller, Get, Post, Body, Bind, Dependencies } from '@nestjs/common';
import { CatsService } from './cats.service.js';

@Controller('cats')
@Dependencies(CatsService)
export class CatsController {
  constructor(catsService) {
    this.catsService = catsService;
  }

  @Post()
  @Bind(Body())
  async create(createCatDto) {
    this.catsService.create(createCatDto);
  }

  @Get()
  async findAll() {
    return this.catsService.findAll();
  }
}</code></pre>
<p><code>CatsService</code>는 클래스 생성자를 통해 주입됩니다. 다음 절에서 Nest가 이 의존성을 어떻게 찾는지 설명합니다.</p>
<h2 id="dependency-injection">의존성 주입</h2>
<p>Nest는 <strong>의존성 주입</strong> 디자인 패턴을 중심으로 구축되어 있습니다. 개념에 대한 소개는 Angular 문서를 참조하십시오. <a href="https://angular.dev/guide/di">↗ Angular documentation</a></p>
<p>Nest는 그들의 유형에 따라 의존성을 해결합니다. 아래 예에서 Nest는 <code>catsService</code>의 인스턴스를 공급하여 <code>CatsService</code>를 해결합니다. 기본 (singleton) 범위로 Nest는 인스턴스를 한 번 만들고 각 클래스와 공유합니다. Nest는 컨트롤러의 생성기로 인스턴스를 전달합니다.</p>
<pre data-lang="typescript"><code>constructor(private catsService: CatsService) {}</code></pre>
<p>이 단 하나 선은 2개의 것을 합니다:</p>
<ul>
<li><code>private</code> 키워드는 <code>catsService</code>를 TypeScript 매개변수 속성으로 만듭니다. 클래스의 <code>catsService</code> 멤버를 선언하고 생성자 인수를 할당하므로 <code>this.catsService = catsService</code>를 직접 작성해야 할 필요가 없습니다.</li>
<li><code>CatsService</code> 타입의 주석은 Nest가 어떻게 해결되는지입니다. 컴파일 시간에서 TypeScript는 metadata로 constructor의 매개 변수 유형을 방출하고, 컨테이너는 metadata가 공급하는 것을 결정하도록 읽습니다.</li>
</ul>
<blockquote>
<p>경고 때문에 해상도는 방출 유형에 의존하므로, annotation은 실행 시간에 존재하는 무언가를 참조해야 합니다. 즉, 클래스. 인터페이스와 유형 별명이 컴파일 중에 지워집니다. <code>AppConfig</code>이 인터페이스인 경우 <code>constructor(private config: AppConfig)</code>는 토큰이 없는 Nest를 나타낸다. 애플리케이션은 "Nest can't resolve Dependencies" 오류가 발생하지 않는다. <code>import type</code> 클래스를 가져올 때 동일한 일이 발생하므로 가져오기은 늘리기 때문에. 클래스가 아닌 무언가를 주입하려면 토큰 아래에 등록하고 <code>@Inject()</code>과 명시적으로 주입하여 <a href="#/fundamentals/custom-providers#interfaces-and-abstract-classes">사용자 정의 프로바이더</a>에 설명되어 있습니다.</p>
</blockquote>
<h2 id="scopes">범위에</h2>
<p>기본적으로 프로바이더의 일생 ("경찰")는 신청 수명주기를 일치합니다. 애플리케이션 부트 스트랩이 되면, Nest는 모든 의존성을 해결합니다. 즉, 모든 프로바이더는 즉시 해결됩니다. 마찬가지로, 애플리케이션이 종료되면, 모든 프로바이더는 파괴됩니다. 또한 프로바이더에게 다른 범위를 제공 할 수 있습니다, 예를 들어, 요청을 확인 그래서 그것의 일생은 개별 요청에 연결. 세부 사항에 대한 <a href="#/fundamentals/injection-scopes">주입 범위</a> 장을 참조하십시오.</p>
<h2 id="custom-providers">사용자 정의 프로바이더</h2>
<p>Nest는 프로바이더 간의 관계를 관리하는 제어 (IoC) 컨테이너의 내장 변환을 가지고 있습니다. 컨테이너 언더핀 의존성 주입과 지금까지 보이는 클래스 기반 프로바이더보다 더 많은 지원: 당신은 또한 일반 값, 클래스, 동기 또는 비동기 공장과 프로바이더를 정의 할 수 있습니다. 예를 들어, Custom Provider 챕터를 참조하세요. <a href="#/fundamentals/custom-providers">↗ 사용자 정의 프로바이더</a></p>
<h2 id="optional-providers">옵션 프로바이더</h2>
<p>어떤 의존성도 항상 요구되지 않습니다. 예를 들어, 클래스는 구성 객체에 의존하지만, 제공되지 않을 때 기본 값으로 다시 떨어질 수 있습니다. 이러한 의존성은 선택이며, 그 부재는 오류를 발생시키지 않아야합니다.</p>
<p>선택으로 의존도를 표시하려면, 생성기 매개 변수에 <code>@Optional()</code> 데코레이터를 적용합니다:</p>
<pre data-lang="typescript"><code>import { Injectable, Optional, Inject } from '@nestjs/common';

@Injectable()
export class HttpService&lt;T&gt; {
  constructor(@Optional() @Inject('HTTP_OPTIONS') private httpClient: T) {}
}</code></pre>
<p>이 예제는 <a href="#/fundamentals/custom-providers">사용자 정의 프로바이더</a>를 주입하므로 <code>HTTP_OPTIONS</code> 사용자 정의 토큰을 <code>@Inject()</code>로 전달합니다. 이전 예제는 생성자 서명에서 클래스에 의해 식별되는 구성자 기반 주입을 사용했습니다. 사용자 정의 프로바이더 및 토큰에 대한 자세한 내용은 사용자 정의 프로바이더 장을 참조하십시오.</p>
<p><code>@Optional()</code>은 프로바이더가 누락 될 때 어떤 일이 일어나는지에 영향을 미칩니다. <code>HTTP_OPTIONS</code>에 등록되지 않은 경우, Nest는 <code>undefined</code>를 시작으로 실패합니다. 클래스는 일반적으로 인젝터 값의 merging에 의해, 일반적으로, 어떤 경우, 기본 세트 이상.</p>
<h2 id="property-based-injection">속성 기반 주입</h2>
<p>지금까지의 구성 요소 기반 주입를 사용하여, 프로바이더는 생성자를 통해 주입됩니다. 일부 경우에, 속성 기반 주입은 더 편리합니다. 예를 들어, 기본 클래스가 하나 이상의 프로바이더에 따라 각 하위 클래스에서 <code>super()</code>을 통과하면 조잡하게됩니다. 대신, 당신은 <code>@Inject()</code> 장식품을 직접 적용 할 수 있습니다 :</p>
<pre data-lang="typescript"><code>import { Injectable, Inject } from '@nestjs/common';

@Injectable()
export class HttpService&lt;T&gt; {
  @Inject('HTTP_OPTIONS')
  private readonly httpClient: T;
}</code></pre>
<blockquote>
<p>당신의 클래스가 다른 클래스를 확장하지 않으면, 생성기 기반 주입를 선호합니다. 구성 요소는 클래스를 의존하는 것이 명시적으로, 이는 <code>@Inject()</code>과 같은 속성을 더 쉽게 할 수 코드가 더 쉽게.</p>
</blockquote>
<h2 id="provider-registration">프로바이더 등록</h2>
<p>프로바이더 (<code>CatsService</code>)와 소비자 (<code>CatsController</code>)로, 당신은 그것을 주입을 수행 할 수 있도록 Nest와 함께 서비스를 등록해야 합니다. 이렇게하려면 모듈 파일 (<code>app.module.ts</code>)의 <code>@Module()</code> 데코레이터의 <code>providers</code> 배열에 서비스를 추가하십시오.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { CatsController } from './cats/cats.controller.js';
import { CatsService } from './cats/cats.service.js';

@Module({
  controllers: [CatsController],
  providers: [CatsService],
})
export class AppModule {}</code></pre>
<p>Nest는 이제 <code>CatsController</code> 클래스의 의존성을 해결 할 수 있습니다.</p>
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
<div class="item">cats.service.ts</div>
</div>
<div class="item">app.module.ts</div>
<div class="item">main.ts</div>
</div>
</div>
<h2 id="manual-instantiation">수동의 순간</h2>
<p>지금까지 Nest는 격리된 의존성을 자동적으로 해결했습니다. 일부 경우에, 당신은 신뢰할 수 있는 주입 시스템 및 검색 또는 즉시 프로바이더를 수동으로 단계로해야 합니다. 두 가지 기술이 이러한 사례를 커버:</p>
<ul>
<li>기존 인스턴스 또는 즉석 프로바이더를 동적으로 검색하려면, <a href="#/fundamentals/module-ref">모듈 참조</a> 챕터에 설명된 <code>ModuleRef</code>을 사용하십시오.</li>
<li><code>bootstrap()</code> 기능 (예 : <a href="#/standalone-applications">독립 애플리케이션</a> 또는 부트 스트랩에 구성 서비스를 사용하려면) 내에서 프로바이더를 얻으려면 Standalone 애플리케이션을 참조하십시오.</li>
</ul>
`,
  en: `<p>Providers are a core concept in Nest. Many of the basic Nest classes, such as services, repositories, factories, and helpers, can be treated as providers. The main idea behind a provider is that it can be <strong>injected</strong> as a dependency, which lets objects form relationships with each other. The Nest runtime takes care of "wiring up" these objects.</p>
<figure><img alt="Providers" class="illustrative-image" loading="lazy" src="assets/Components_1.png"/></figure>
<p>In the previous chapter, we built a basic <code>CatsController</code>. Controllers should handle HTTP requests and delegate more complex tasks to <strong>providers</strong>. In their simplest form, providers are plain JavaScript classes listed in the <code>providers</code> array of a module. For more details, see the <a href="#/modules">Modules</a> chapter.</p>
<blockquote>
<p><strong>Hint</strong> Nest lets you design and organize dependencies in an object-oriented way, so it's good practice to follow the <a href="https://en.wikipedia.org/wiki/SOLID">SOLID principles</a>.</p>
</blockquote>
<h2 id="services">Services</h2>
<p>Let's start by creating a <code>CatsService</code>. This service handles data storage and retrieval for the <code>CatsController</code>. Because it encapsulates application logic, it's a natural candidate for a provider.</p>
<pre data-lang='typescript title="cats.service.ts"'><code>import { Injectable } from '@nestjs/common';
import type { Cat } from './interfaces/cat.interface.js';

@Injectable()
export class CatsService {
  private readonly cats: Cat[] = [];

  create(cat: Cat) {
    this.cats.push(cat);
  }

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

  create(cat) {
    this.cats.push(cat);
  }

  findAll() {
    return this.cats;
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> To create a service with the CLI, run <code>$ nest g service cats</code>.</p>
</blockquote>
<p><code>CatsService</code> is a basic class with one property and two methods. The key addition is the <code>@Injectable()</code> decorator. It attaches metadata to the class, declaring that <code>CatsService</code> can be managed by the Nest <a href="https://en.wikipedia.org/wiki/Inversion_of_control">IoC</a> container.</p>
<p>The example also uses a <code>Cat</code> interface:</p>
<pre data-lang='typescript title="interfaces/cat.interface"'><code>export interface Cat {
  name: string;
  age: number;
  breed: string;
}</code></pre>
<p>Now that we have a service to store and retrieve cats, let's use it in the <code>CatsController</code>:</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>import { Controller, Get, Post, Body } from '@nestjs/common';
import { CreateCatDto } from './dto/create-cat.dto.js';
import { CatsService } from './cats.service.js';
import type { Cat } from './interfaces/cat.interface.js';

@Controller('cats')
export class CatsController {
  constructor(private catsService: CatsService) {}

  @Post()
  async create(@Body() createCatDto: CreateCatDto) {
    this.catsService.create(createCatDto);
  }

  @Get()
  async findAll(): Promise&lt;Cat[]&gt; {
    return this.catsService.findAll();
  }
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>import { Controller, Get, Post, Body, Bind, Dependencies } from '@nestjs/common';
import { CatsService } from './cats.service.js';

@Controller('cats')
@Dependencies(CatsService)
export class CatsController {
  constructor(catsService) {
    this.catsService = catsService;
  }

  @Post()
  @Bind(Body())
  async create(createCatDto) {
    this.catsService.create(createCatDto);
  }

  @Get()
  async findAll() {
    return this.catsService.findAll();
  }
}</code></pre>
<p><code>CatsService</code> is <strong>injected</strong> through the class constructor. The next section explains how Nest resolves it.</p>
<h2 id="dependency-injection">Dependency injection</h2>
<p>Nest is built around the <strong>dependency injection</strong> design pattern. For an introduction to the concept, see the <a href="https://angular.dev/guide/di">Angular documentation</a>.</p>
<p>Nest resolves dependencies by their type. In the example below, Nest resolves <code>catsService</code> by supplying an instance of <code>CatsService</code>. With the default (singleton) scope, Nest creates the instance once and shares it with every class that depends on it. Nest then passes the instance to the controller's constructor:</p>
<pre data-lang="typescript"><code>constructor(private catsService: CatsService) {}</code></pre>
<p>This single line does two things:</p>
<ul>
<li>The <code>private</code> keyword makes <code>catsService</code> a TypeScript <strong>parameter property</strong>: it declares a <code>catsService</code> member on the class and assigns the constructor argument to it, so you don't have to write <code>this.catsService = catsService</code> yourself.</li>
<li>The <code>CatsService</code> type annotation is what Nest resolves against. At compile time, TypeScript emits the constructor's parameter types as metadata, and the container reads that metadata to determine which provider to supply.</li>
</ul>
<blockquote>
<p><strong>Warning</strong> Because resolution relies on the emitted type, the annotation must refer to something that exists at runtime, that is, a <strong>class</strong>. Interfaces and type aliases are erased during compilation. If <code>AppConfig</code> is an interface, <code>constructor(private config: AppConfig)</code> leaves Nest with no token to look up, and the application fails at startup with a "Nest can't resolve dependencies" error. The same happens when you import a class with <code>import type</code>, because the import is erased as well. To inject something that isn't a class, register it under a token and inject it explicitly with <code>@Inject()</code>, as described in <a href="#/fundamentals/custom-providers#interfaces-and-abstract-classes">Custom providers</a>.</p>
</blockquote>
<h2 id="scopes">Scopes</h2>
<p>By default, a provider's lifetime ("scope") matches the application lifecycle. When the application bootstraps, Nest resolves every dependency, which means every provider is instantiated. Likewise, when the application shuts down, every provider is destroyed. You can also give a provider a different scope, for example, make it <strong>request-scoped</strong> so that its lifetime is tied to an individual request. See the <a href="#/fundamentals/injection-scopes">Injection scopes</a> chapter for details.</p>
<h2 id="custom-providers">Custom providers</h2>
<p>Nest has a built-in inversion of control (IoC) container that manages the relationships between providers. The container underpins dependency injection and supports more than the class-based providers shown so far: you can also define providers with plain values, classes, and synchronous or asynchronous factories. For examples, see the <a href="#/fundamentals/custom-providers">Custom providers</a> chapter.</p>
<h2 id="optional-providers">Optional providers</h2>
<p>Some dependencies are not always required. For example, a class might depend on a <strong>configuration object</strong> but fall back to default values when none is provided. Such a dependency is optional, and its absence should not cause an error.</p>
<p>To mark a dependency as optional, apply the <code>@Optional()</code> decorator to the constructor parameter:</p>
<pre data-lang="typescript"><code>import { Injectable, Optional, Inject } from '@nestjs/common';

@Injectable()
export class HttpService&lt;T&gt; {
  constructor(@Optional() @Inject('HTTP_OPTIONS') private httpClient: T) {}
}</code></pre>
<p>This example injects a custom provider, so it passes the <code>HTTP_OPTIONS</code> custom <strong>token</strong> to <code>@Inject()</code>. The previous examples used constructor-based injection, where each dependency is identified by its class in the constructor signature. For more on custom providers and their tokens, see the <a href="#/fundamentals/custom-providers">Custom providers</a> chapter.</p>
<p><code>@Optional()</code> only affects what happens when the provider is <em>missing</em>: if nothing is registered under <code>HTTP_OPTIONS</code>, Nest injects <code>undefined</code> instead of failing at startup. The class is therefore responsible for the fallback, typically by merging the injected value, if any, over a set of defaults.</p>
<h2 id="property-based-injection">Property-based injection</h2>
<p>The examples so far use constructor-based injection, where providers are injected through the constructor. In some cases, <strong>property-based injection</strong> is more convenient. For example, if a base class depends on one or more providers, passing them up through <code>super()</code> from every subclass becomes cumbersome. Instead, you can apply the <code>@Inject()</code> decorator directly to a property:</p>
<pre data-lang="typescript"><code>import { Injectable, Inject } from '@nestjs/common';

@Injectable()
export class HttpService&lt;T&gt; {
  @Inject('HTTP_OPTIONS')
  private readonly httpClient: T;
}</code></pre>
<blockquote>
<p><strong>Warning</strong> If your class doesn't extend another class, prefer <strong>constructor-based</strong> injection. The constructor states explicitly which dependencies the class requires, which makes the code easier to follow than properties annotated with <code>@Inject()</code>.</p>
</blockquote>
<h2 id="provider-registration">Provider registration</h2>
<p>With a provider (<code>CatsService</code>) and a consumer (<code>CatsController</code>) in place, you need to register the service with Nest so that it can perform the injection. To do so, add the service to the <code>providers</code> array of the <code>@Module()</code> decorator in the module file (<code>app.module.ts</code>):</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { CatsController } from './cats/cats.controller.js';
import { CatsService } from './cats/cats.service.js';

@Module({
  controllers: [CatsController],
  providers: [CatsService],
})
export class AppModule {}</code></pre>
<p>Nest can now resolve the dependencies of the <code>CatsController</code> class.</p>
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
<div class="item">cats.service.ts</div>
</div>
<div class="item">app.module.ts</div>
<div class="item">main.ts</div>
</div>
</div>
<h2 id="manual-instantiation">Manual instantiation</h2>
<p>So far, Nest has resolved dependencies automatically. In some cases, you may need to step outside the dependency injection system and retrieve or instantiate providers manually. Two techniques cover these cases:</p>
<ul>
<li>To retrieve existing instances or instantiate providers dynamically, use <code>ModuleRef</code>, described in the <a href="#/fundamentals/module-ref">Module reference</a> chapter.</li>
<li>To get providers within the <code>bootstrap()</code> function (e.g., for standalone applications or to use a configuration service during bootstrapping), see <a href="#/standalone-applications">Standalone applications</a>.</li>
</ul>
`
})
