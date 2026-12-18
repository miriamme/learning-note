registerDocument("/fundamentals/discovery-service", {
  ko: `<p><code>DiscoveryService</code>은 <code>@nestjs/core</code> 패키지에 의해 제공되며, 동적 검사 및 검색 프로바이더, 컨트롤러 및 NestJS 애플리케이션 내에서 메타 데이터가 가능합니다. 이 플러그인, 장식, 또는 런타임 인트로픽션에 의존하는 고급 기능을 구축 할 때 특히 유용합니다. 자동화 된 동적 행동으로 더 유연한 모듈 아키텍처를 구축 할 수 있습니다.</p>
<h2 id="getting-started">시작하기</h2>
<p><code>DiscoveryService</code>을 사용하기 전에 <code>DiscoveryModule</code>를 사용하여 사용하려는 모듈로 가져 오기. 이것은 신뢰할 수 있는 주입를 위해 사용할 수 있는 서비스를 만듭니다.</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { DiscoveryModule } from '@nestjs/core';
import { ExampleService } from './example.service.js';

@Module({
  imports: [DiscoveryModule],
  providers: [ExampleService],
})
export class ExampleModule {}</code></pre>
<p>모듈이 설정되면 동적 발견을 필요로하는 모든 프로바이더로 <code>DiscoveryService</code>을 주입 할 수 있습니다.</p>
<pre data-lang='typescript title="example.service.ts"'><code>@Injectable()
export class ExampleService {
  constructor(private readonly discoveryService: DiscoveryService) {}
}</code></pre>
<pre data-lang='javascript title="example.service.js"'><code>@Injectable()
@Dependencies(DiscoveryService)
export class ExampleService {
  constructor(discoveryService) {
    this.discoveryService = discoveryService;
  }
}</code></pre>
<h2 id="discovering-providers-and-controllers">Discovering Provider 및 Controllers</h2>
<p><code>DiscoveryService</code>의 주요 기능은 특정 조건을 기반으로 동적 처리 프로바이더에 유용합니다 애플리케이션에 등록 된 모든 프로바이더를 검색하는 것입니다. 다음 스니펫은 모든 프로바이더를 검색합니다.</p>
<pre data-lang="typescript"><code>const providers = this.discoveryService.getProviders();
console.log(providers);</code></pre>
<p>각 반환 객체는 프로바이더의 인스턴스, 토큰 및 클래스 (<code>metatype</code>)와 같은 정보를 보유하는 <code>InstanceWrapper</code>입니다. 마찬가지로, 애플리케이션 내에서 모든 등록 된 컨트롤러를 검색하려면, 사용 :</p>
<pre data-lang="typescript"><code>const controllers = this.discoveryService.getControllers();
console.log(controllers);</code></pre>
<p>컨트롤러가 동적으로 처리 될 필요가 있을 때 유용합니다. 예를 들어, 분석 추적 또는 자동 등록 메커니즘.</p>
<p>두 가지 방법 모두 옵션 객체를 수용합니다. <code>include</code> 배열 모듈 클래스를 통과하여 그 모듈에 대한 발견을 제한하십시오.</p>
<pre data-lang="typescript"><code>const providers = this.discoveryService.getProviders({
  include: [CatsModule],
});</code></pre>
<h2 id="extracting-metadata">메타데이터를 추출하는 설명입니다.</h2>
<p>제공업체와 컨트롤러를 발견하는 저쪽, <code>DiscoveryService</code>은 이 구성 요소에 부착된 메타데이터를 검색합니다. 이것은 특히 유용합니다 때 작동 시간에 메타 데이터를 저장하는 주문 데코레이터와 작업.</p>
<p>예를 들어 특정 메타데이터를 태그하는 데 사용되는 사용자 정의 데코레이터를 고려하십시오.</p>
<pre data-lang="typescript"><code>import { DiscoveryService } from '@nestjs/core';

export const FeatureFlag = DiscoveryService.createDecorator();</code></pre>
<p>나중에 정복 할 수 있는 서비스 상점 메타 데이터에이 데코레이터를 적용 :</p>
<pre data-lang="typescript"><code>import { Injectable } from '@nestjs/common';
import { FeatureFlag } from './custom-metadata.decorator.js';

@Injectable()
@FeatureFlag('experimental')
export class CustomService {}</code></pre>
<p>메타데이터가 프로바이더에게 이 방식으로 부착되면, 지정된 메타데이터를 기반으로 <code>DiscoveryService</code> 필터를 사용할 수 있습니다. 다음의 스니펫은 특정 메타데이터 값으로 태그된 프로바이더를 검색합니다:</p>
<pre data-lang="typescript"><code>const providers = this.discoveryService.getProviders();

const [provider] = providers.filter(
  (item) =&gt;
    this.discoveryService.getMetadataByDecorator(FeatureFlag, item) ===
    'experimental',
);

console.log(
  'Providers with the "experimental" feature flag metadata:',
  provider,
);</code></pre>
<p><code>DiscoveryService.createDecorator()</code>로 만든 데코레이터는 또한 그들이 장식하는 클래스를 등록, 그래서 당신은 <code>metadataKey</code> 옵션으로 데코레이터 <code>KEY</code>를 통과하여 그 클래스를 검색 할 수, 대신 모든 프로바이더를 필터링:</p>
<pre data-lang="typescript"><code>const providers = this.discoveryService.getProviders({
  metadataKey: FeatureFlag.KEY,
});</code></pre>
<p>동일한 데코레이터는 메소드에 적용 할 수 있습니다. 메소드 레벨 메타 데이터를 읽기 위해, <code>getMetadataByDecorator()</code>에 세 번째 인수로 메소드 이름을 전달합니다.</p>
<h2 id="conclusion">관련 기사</h2>
<p><code>DiscoveryService</code>은 NestJS 애플리케이션의 실행 시간 인트로픽션을 가능하게 합니다. 분석 프로바이더, 컨트롤러 및 메타 데이터는 역동적으로, 그것은 당신이 스캔 및 프로세스 프로바이더를 필요로 여부, extensible Frameworks, 플러그인 및 자동화 구동 기능을 위한 건물 블록 역할을, 더 처리를위한 메타 데이터를 추출, 또는 모듈 아키텍처를 구축.</p>
`,
  en: `<p>The <code>DiscoveryService</code>, provided by the <code>@nestjs/core</code> package, lets you dynamically inspect and retrieve providers, controllers, and their metadata within a NestJS application. This is particularly useful when building plugins, decorators, or advanced features that rely on runtime introspection, and lets you build more flexible, modular architectures with automated, dynamic behavior.</p>
<h2 id="getting-started">Getting started</h2>
<p>Before using <code>DiscoveryService</code>, import the <code>DiscoveryModule</code> into the module where you intend to use it. This makes the service available for dependency injection:</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { DiscoveryModule } from '@nestjs/core';
import { ExampleService } from './example.service.js';

@Module({
  imports: [DiscoveryModule],
  providers: [ExampleService],
})
export class ExampleModule {}</code></pre>
<p>Once the module is set up, you can inject <code>DiscoveryService</code> into any provider that needs dynamic discovery:</p>
<pre data-lang='typescript title="example.service.ts"'><code>@Injectable()
export class ExampleService {
  constructor(private readonly discoveryService: DiscoveryService) {}
}</code></pre>
<pre data-lang='javascript title="example.service.js"'><code>@Injectable()
@Dependencies(DiscoveryService)
export class ExampleService {
  constructor(discoveryService) {
    this.discoveryService = discoveryService;
  }
}</code></pre>
<h2 id="discovering-providers-and-controllers">Discovering providers and controllers</h2>
<p>A key capability of <code>DiscoveryService</code> is retrieving all registered providers in the application, which is useful for dynamically processing providers based on specific conditions. The following snippet retrieves all providers:</p>
<pre data-lang="typescript"><code>const providers = this.discoveryService.getProviders();
console.log(providers);</code></pre>
<p>Each returned object is an <code>InstanceWrapper</code>, which holds information such as the provider's instance, token, and class (<code>metatype</code>). Similarly, to retrieve all registered controllers within the application, use:</p>
<pre data-lang="typescript"><code>const controllers = this.discoveryService.getControllers();
console.log(controllers);</code></pre>
<p>This is useful when controllers need to be processed dynamically, e.g., for analytics tracking or automatic registration mechanisms.</p>
<p>Both methods accept an optional options object. Pass an <code>include</code> array of module classes to limit discovery to those modules:</p>
<pre data-lang="typescript"><code>const providers = this.discoveryService.getProviders({
  include: [CatsModule],
});</code></pre>
<h2 id="extracting-metadata">Extracting metadata</h2>
<p>Beyond discovering providers and controllers, <code>DiscoveryService</code> also retrieves metadata attached to these components. This is particularly valuable when working with custom decorators that store metadata at runtime.</p>
<p>For example, consider a custom decorator used to tag providers with specific metadata:</p>
<pre data-lang="typescript"><code>import { DiscoveryService } from '@nestjs/core';

export const FeatureFlag = DiscoveryService.createDecorator();</code></pre>
<p>Applying this decorator to a service stores metadata that can later be queried:</p>
<pre data-lang="typescript"><code>import { Injectable } from '@nestjs/common';
import { FeatureFlag } from './custom-metadata.decorator.js';

@Injectable()
@FeatureFlag('experimental')
export class CustomService {}</code></pre>
<p>Once metadata is attached to providers this way, you can use <code>DiscoveryService</code> to filter providers based on the assigned metadata. The following snippet retrieves a provider tagged with a specific metadata value:</p>
<pre data-lang="typescript"><code>const providers = this.discoveryService.getProviders();

const [provider] = providers.filter(
  (item) =&gt;
    this.discoveryService.getMetadataByDecorator(FeatureFlag, item) ===
    'experimental',
);

console.log(
  'Providers with the "experimental" feature flag metadata:',
  provider,
);</code></pre>
<p>Decorators created with <code>DiscoveryService.createDecorator()</code> also register the classes they decorate, so you can retrieve only those classes by passing the decorator's <code>KEY</code> as the <code>metadataKey</code> option, instead of filtering all providers yourself:</p>
<pre data-lang="typescript"><code>const providers = this.discoveryService.getProviders({
  metadataKey: FeatureFlag.KEY,
});</code></pre>
<p>The same decorator can also be applied to methods. To read method-level metadata, pass the method name as the third argument to <code>getMetadataByDecorator()</code>.</p>
<h2 id="conclusion">Conclusion</h2>
<p><code>DiscoveryService</code> enables runtime introspection in NestJS applications. By discovering providers, controllers, and their metadata dynamically, it serves as a building block for extensible frameworks, plugins, and automation-driven features, whether you need to scan and process providers, extract metadata for further processing, or build modular architectures.</p>
`
})
