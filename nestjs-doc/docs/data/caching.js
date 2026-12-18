registerDocument("/data/caching", {
  ko: `<p>Caching는 애플리케이션의 성능을 향상시키기위한 간단하고 효과적인 기술입니다. 캐시는 자주 사용되는 데이터에 빠른 액세스를 제공하는 임시 저장 층 역할을하므로 반복적으로 동일한 정보를 fetch 또는 compute 할 필요가 없습니다. 결과는 빠른 응답 시간 및 더 나은 전반적인 효율성입니다.</p>
<h2 id="installation">설치</h2>
<p>Nest에서 캐싱 시작하려면 <code>@nestjs/cache-manager</code> 패키지를 <code>cache-manager</code> 패키지와 함께 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm install @nestjs/cache-manager cache-manager</code></pre>
<p>기본적으로 모든 것은 메모리에 저장됩니다. <code>cache-manager</code>는 후드 아래에 <a href="https://keyv.org/docs/">Keyv</a>를 사용하므로 적절한 패키지를 설치함으로써 Redis와 같은 다른 스토리지 솔루션으로 전환 할 수 있습니다. 아래에서 대안 캐시 저장을 사용해보십시오. <a href="#/data/caching#using-alternative-cache-stores">↗ Using alternative Cache stores</a></p>
<h2 id="in-memory-cache">In-memory 캐시</h2>
<p>애플리케이션에 캐싱을 활성화하려면 <code>CacheModule</code>을 가져 와서 <code>register()</code> 방법을 사용하여 구성하십시오.</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { CacheModule } from '@nestjs/cache-manager';
import { AppController } from './app.controller.js';

@Module({
  imports: [CacheModule.register()],
  controllers: [AppController],
})
export class AppModule {}</code></pre>
<p>이 설정은 기본 설정으로 in-memory 캐싱을 초기화하므로 즉시 캐싱 데이터를 시작할 수 있습니다.</p>
<h2 id="interacting-with-the-cache-store">캐시 저장소와 상호 작용</h2>
<p>캐시 관리자 인스턴스와 상호 작용하려면 <code>CACHE_MANAGER</code> 토큰을 사용하여 클래스에 주입하십시오.</p>
<pre data-lang="typescript"><code>constructor(@Inject(CACHE_MANAGER) private cacheManager: Cache) {}</code></pre>
<blockquote>
<p><code>Cache</code> 클래스와 <code>CACHE_MANAGER</code> 토큰은 <code>@nestjs/cache-manager</code> 패키지에서 모두 가져오기됩니다.</p>
</blockquote>
<p><code>Cache</code> 인스턴스 (<code>cache-manager</code> 패키지에서)의 <code>get()</code> 메소드를 사용하여 캐시에서 항목을 검색합니다. 아이템이 캐시에 존재하지 않는 경우 <code>get()</code>는 <code>undefined</code> (<code>cache-manager</code> v6 반환 <code>null</code> 대신)을 반환합니다. 의문을 덮어 놓을 때 두 가지를 다.</p>
<pre data-lang="typescript"><code>const value = await this.cacheManager.get('key');</code></pre>
<p>캐시에 항목을 추가하려면 <code>set()</code> 방법을 사용하십시오.</p>
<pre data-lang="typescript"><code>await this.cacheManager.set('key', 'value');</code></pre>
<blockquote>
<p><strong>Note</strong> 기본 in-memory 저장소는 복사본 대신 값에 참고를 유지: <code>get()</code>는 <code>set()</code>로 전달 된 동일한 객체를 반환하므로, 그 객체를 나중에 캐시 된 항목을 변경합니다. read-only로 캐시된 값을 처리하거나, 변경하기 전에 값을 복사합니다. 대안 캐시 저장을 사용하여 Keyv 상점은 JSON 대신에 값을 직렬화, 그래서 클래스 인스턴스는 일반 객체와 <code>Date</code> 객체가 문자열로 돌아옵니다. <a href="#/data/caching#using-alternative-cache-stores">↗ Using alternative Cache stores</a></p>
</blockquote>
<p>특정 키에 TTL (확장 시간)을 지정할 수 있습니다.</p>
<pre data-lang="typescript"><code>await this.cacheManager.set('key', 'value', 1000);</code></pre>
<p>여기에 캐시 항목은 1 초 후에 만료됩니다.</p>
<p>만료되지 않은 항목을 저장하려면 <code>0</code>의 TTL을 통과하십시오.</p>
<pre data-lang="typescript"><code>await this.cacheManager.set('key', 'value', 0);</code></pre>
<p>캐시에서 아이템을 제거하려면 <code>del()</code> 방법을 사용하십시오.</p>
<pre data-lang="typescript"><code>await this.cacheManager.del('key');</code></pre>
<p>전체 캐시를 삭제하려면 <code>clear()</code> 방법을 사용하십시오.</p>
<pre data-lang="typescript"><code>await this.cacheManager.clear();</code></pre>
<h2 id="auto-caching-responses">Auto-caching 응답</h2>
<blockquote>
<p><a href="#/graphql/quick-start">GraphQL</a> 애플리케이션에서 경고, 상호명은 각 필드의 해결사에 별도로 실행됩니다. 결과적으로 <code>CacheModule</code> (문 응답을 캐시하는 상호용)가 제대로 작동하지 않습니다.</p>
</blockquote>
<p>자동 캐시 응답을 자동적으로, 당신이 데이터를 캐시하고 싶은 <code>CacheInterceptor</code>를 결합하십시오:</p>
<pre data-lang="typescript"><code>@Controller()
@UseInterceptors(CacheInterceptor)
export class AppController {
  @Get()
  findAll(): string[] {
    return [];
  }
}</code></pre>
<blockquote>
<p>경고 기본적으로 <code>GET</code> 엔드포인트만 캐시되어 있습니다(이 체크를 우회하여 라우트 핸들러에 <code>@CacheKey()</code>를 명시하십시오). 또한, 기본 응답 객체를 주입하는 HTTP 경로 (<code>@Res()</code>)는 <code>CacheInterceptor</code>를 사용할 수 없습니다. 자세한 내용은 응답 매핑을 참조하십시오. <a href="#/interceptors#response-mapping">↗ response mapping</a></p>
</blockquote>
<p>보일러판을 줄이기 위해, 당신은 전 세계 모든 엔드포인트에 <code>CacheInterceptor</code>을 묶을 수 있습니다:</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { CacheModule, CacheInterceptor } from '@nestjs/cache-manager';
import { AppController } from './app.controller.js';
import { APP_INTERCEPTOR } from '@nestjs/core';

@Module({
  imports: [CacheModule.register()],
  controllers: [AppController],
  providers: [
    {
      provide: APP_INTERCEPTOR,
      useClass: CacheInterceptor,
    },
  ],
})
export class AppModule {}</code></pre>
<h2 id="time-to-live-ttl">Time-to-live (TTL)</h2>
<p>기본적으로 <code>ttl</code>은 설정되지 않습니다. 캐시 항목이 만료되지 않습니다 (<code>0</code>로 설정과 동일). 사용자 정의 <a href="https://en.wikipedia.org/wiki/Time_to_live">TTL</a>을 지정하려면 <code>ttl</code> 옵션을 <code>register()</code> 방법로 전달하십시오.</p>
<pre data-lang="typescript"><code>CacheModule.register({
  ttl: 5000, // milliseconds
});</code></pre>
<h2 id="use-module-globally">전 세계적으로 사용 모듈</h2>
<p>다른 모듈에서 <code>CacheModule</code>을 사용하려면 (다른 Nest 모듈과 함께) 가져올 필요가 있습니다. 대안으로, 아래 보이는 것처럼, 옵션 객체의 <code>isGlobal</code> 속성을 설정하여 글로벌 모듈로 선언합니다. 그 경우, 일단 <code>CacheModule</code>는 루트 모듈 (예를들면 <code>AppModule</code>)에로드되어 다른 모듈에서 가져올 필요가 없습니다. <a href="#/modules#global-modules">↗ global module</a></p>
<pre data-lang="typescript"><code>CacheModule.register({
  isGlobal: true,
});</code></pre>
<h2 id="global-cache-overrides">Global cache overrides</h2>
<p><code>CacheInterceptor</code>이 전 세계적으로 경계될 때, 캐시 항목은 요청 URL에서 자동으로 생성된 키에 저장됩니다. 각 각 각별별별 캐시 설정(<code>@CacheKey()</code> 및 <code>@CacheTTL()</code>)을 통해 개별 컨트롤러 방법의 캐싱 전략을 사용자 정의할 수 있습니다. 다른 캐시 상점을 사용할 때 가장 관련이 있습니다. <a href="#/data/caching#using-alternative-cache-stores">↗ different cache stores</a></p>
<p>또한 <code>@CacheTTL()</code> 데코레이터를 컨트롤러에 적용하여 TTL을 모든 경로에 설정할 수 있습니다. 컨트롤러 레벨과 방법 레벨 TTL 설정 모두 정의되면, 방법 레벨 설정은 우선 순위를 유지.</p>
<pre data-lang="typescript"><code>@Controller()
@CacheTTL(5000)
export class AppController {
  @CacheKey('custom_key')
  @CacheTTL(2000)
  findAll(): string[] {
    return [];
  }
}</code></pre>
<blockquote>
<p><code>@CacheKey()</code> 및 <code>@CacheTTL()</code> 데코레이터는 <code>@nestjs/cache-manager</code> 패키지에서 가져오기됩니다.</p>
</blockquote>
<p><code>@CacheKey()</code> 데코레이터를 사용하여 <code>@CacheTTL()</code> 데코레이터를 사용하지 않고 키 만 TTL 만 배제 할 수 있습니다. 데코레이터로 overridden 설정은 모듈에 등록 된 기본을 사용 (<a href="#/data/caching#time-to-live-ttl">Time-to-live (TTL)</a> 참조).</p>
<h2 id="websockets-and-microservices">WebSockets 및 Microservices</h2>
<p><code>CacheInterceptor</code>을 WebSocket 가입자 및 마이크로서비스 패턴(사용된 운송의 무장)에 적용할 수 있습니다.</p>
<pre data-lang="typescript"><code>@CacheKey('events')
@UseInterceptors(CacheInterceptor)
@SubscribeMessage('events')
handleEvent(client: Client, data: string[]): string[] {
  return [];
}</code></pre>
<pre data-lang="javascript"><code>@CacheKey('events')
@UseInterceptors(CacheInterceptor)
@SubscribeMessage('events')
handleEvent(client, data) {
  return [];
}</code></pre>
<p>이 맥락에서 <code>@CacheKey()</code> 데코레이터는 필요합니다. 그것은 저장하고 캐시 된 데이터를 검색하는 데 사용되는 키를 지정합니다. 그것 없이, 응답은 캐시되지 않습니다. 또한, 모든 것을 훔치지 않도록 주의하십시오. Data를 쿼리하는 것보다 사업 운영을 수행하는 것은 결코 캐시되지 않습니다.</p>
<p><code>@CacheTTL()</code> 데코레이터로 캐시 만료 시간을 지정할 수 있습니다. 기본 TTL을 무시하면 다음과 같습니다.</p>
<pre data-lang="typescript"><code>@CacheKey('events')
@CacheTTL(1000)
@UseInterceptors(CacheInterceptor)
@SubscribeMessage('events')
handleEvent(client: Client, data: string[]): string[] {
  return [];
}</code></pre>
<pre data-lang="javascript"><code>@CacheKey('events')
@CacheTTL(1000)
@UseInterceptors(CacheInterceptor)
@SubscribeMessage('events')
handleEvent(client, data) {
  return [];
}</code></pre>
<blockquote>
<p>HTTP 애플리케이션에서 <strong>Hint</strong>, <code>@CacheTTL()</code> 데코레이터는 해당 <code>@CacheKey()</code> 장식품없이 작동합니다. WebSocket 및 microservice 컨텍스트에서 <code>@CacheKey()</code>없이 효과가 없습니다. 키가 없으면 아무런 영향을 미치지 않습니다.</p>
</blockquote>
<h2 id="adjust-tracking">추적을 조정합니다.</h2>
<p>기본적으로 Nest는 요청 URL(HTTP 앱에서) 또는 <code>@CacheKey()</code> 데코레이터(WebSocket 및 microservice 앱에서)를 통해 캐시 키 설정된 요청 URL(HTTPS 앱에서)을 사용하여 엔드포인트로 캐시 레코드를 연결합니다. 다른 요인에 따라 레코드를 추적 할 수 있습니다. 예를 들어, HTTP 헤더 (예 : <code>Authorization</code>는 <code>profile</code> 엔드 포인트를 올바르게 식별합니다).</p>
<p><code>CacheInterceptor</code>의 서브클래스를 만들고 <code>trackBy()</code> 메소드를 무시합니다.</p>
<pre data-lang="typescript"><code>@Injectable()
class HttpCacheInterceptor extends CacheInterceptor {
  trackBy(context: ExecutionContext): string | undefined {
    return 'key';
  }
}</code></pre>
<h2 id="using-alternative-cache-stores">대체 캐시 상점을 사용하여</h2>
<p>다른 캐시 저장소로 전환하려면 먼저 적절한 패키지를 설치합니다. 예를 들어, Redis를 사용하려면 <code>@keyv/redis</code> 패키지를 설치하십시오. 아래 예는 <code>cacheable</code> 패키지에서 in-memory 저장소를 사용합니다.</p>
<pre data-lang="bash"><code>$ npm install @keyv/redis cacheable</code></pre>
<p>이 곳에서는 <code>CacheModule</code>을 여러 상점으로 등록할 수 있습니다.</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { CacheModule } from '@nestjs/cache-manager';
import { AppController } from './app.controller.js';
import { createKeyv } from '@keyv/redis';
import { Keyv } from 'keyv';
import { KeyvCacheableMemory } from 'cacheable';

@Module({
  imports: [
    CacheModule.registerAsync({
      useFactory: async () =&gt; {
        const redisStore = createKeyv('redis://localhost:6379');
        redisStore.on('error', (err) =&gt; console.error('Redis error:', err));

        return {
          stores: [
            new Keyv({
              store: new KeyvCacheableMemory({ ttl: 60000, lruSize: 5000 }),
            }),
            redisStore,
          ],
        };
      },
    }),
  ],
  controllers: [AppController],
})
export class AppModule {}</code></pre>
<p>이 예제는 <code>stores</code> : <code>CacheableMemory</code> 및 Redis 저장소를 등록합니다. <code>CacheableMemory</code>은 <code>KeyvCacheableMemory</code> 저장 어댑터로 만든 인 메모리 저장소입니다. Redis 저장소는 <code>@keyv/redis</code>에서 <code>createKeyv()</code>  헬퍼로 만들어집니다. <code>stores</code> 배열은 <code>stores</code>를 지정합니다. 배열의 첫 번째 저장소는 기본 저장소이며 나머지는 <code>stores</code>가 떨어지는 것입니다.</p>
<blockquote>
<p>항상 경고는 <code>'error'</code> 청취자에 Redis 상점, 위와 같이. Redis 연결 방울이 되면, 저장소는 <code>'error'</code> 이벤트를 방출하고 Keyv는 어떤 소리도 들지 않는다면, 애플리케이션을 충돌할 수 있습니다.</p>
</blockquote>
<p>Keyv 문서는 사용 가능한 상점에 대한 자세한 정보를 참조하십시오. <a href="https://keyv.org/docs/">↗ Keyv documentation</a></p>
<h2 id="async-configuration">비동기 설정</h2>
<p>컴파일 시간에 statically 대신 모듈 옵션을 동시에 전달할 수 있습니다. 이 경우 <code>registerAsync()</code> 메소드를 사용하여 동기화 구성을 처리하는 여러 가지 방법을 제공합니다.</p>
<p>1개의 접근은 공장 기능을 이용하는 것입니다:</p>
<pre data-lang="typescript"><code>CacheModule.registerAsync({
  useFactory: () =&gt; ({
    ttl: 5000,
  }),
});</code></pre>
<p>공장은 다른 모든 비동기 단위 공장과 같이 행동합니다: 그것은 <code>async</code>일 수 있고 <code>inject</code>를 통해서 <code>inject</code> 의존도 할 수 있습니다.</p>
<pre data-lang="typescript"><code>CacheModule.registerAsync({
  imports: [ConfigModule],
  useFactory: async (configService: ConfigService) =&gt; ({
    ttl: configService.get('CACHE_TTL'),
  }),
  inject: [ConfigService],
});</code></pre>
<p>또는 <code>useClass</code> 문법을 사용할 수 있습니다.</p>
<pre data-lang="typescript"><code>CacheModule.registerAsync({
  useClass: CacheConfigService,
});</code></pre>
<p><code>CacheModule</code> 내부 <code>CacheConfigService</code>을 즉시 구현하고 옵션 객체를 얻기 위해 사용합니다. <code>CacheConfigService</code>은 <code>CacheOptionsFactory</code> 인터페이스를 구현하여 구성 옵션을 제공합니다.</p>
<pre data-lang="typescript"><code>@Injectable()
class CacheConfigService implements CacheOptionsFactory {
  createCacheOptions(): CacheModuleOptions {
    return {
      ttl: 5000,
    };
  }
}</code></pre>
<p>다른 모듈에서 가져온 기존 구성 프로바이더를 사용하려면 <code>useExisting</code> 구문을 사용하십시오.</p>
<pre data-lang="typescript"><code>CacheModule.registerAsync({
  imports: [ConfigModule],
  useExisting: ConfigService,
});</code></pre>
<p><code>useClass</code>과 동일하게 동작하며, 1가지 중요한 차이점: <code>CacheModule</code>는 이미 생성된 <code>ConfigService</code>를 대신하여 가져오기된 모듈을 직접 사용합니다.</p>
<blockquote>
<p><strong>Hint</strong> <code>CacheModule#register</code>, <code>CacheModule#registerAsync</code> 및 <code>CacheOptionsFactory</code>는 저장 사양 구성 옵션을 축소하는 옵션 일반 (타입 인수)을 허용하여 유형 안전을 만듭니다.</p>
</blockquote>
<p><code>extraProviders</code>을 <code>registerAsync()</code>로 전달할 수 있습니다. 이 프로바이더는 모듈의 프로바이더와 합병됩니다.</p>
<pre data-lang="typescript"><code>CacheModule.registerAsync({
  imports: [ConfigModule],
  useClass: ConfigService,
  extraProviders: [MyAdditionalProvider],
});</code></pre>
<p>이 공장은 공장 기능 또는 종류 constructor에 추가 의존도를 제공 할 때 유용합니다.</p>
<h2 id="example">예제</h2>
<p>작업 예는 캐시 샘플에서 사용할 수 있습니다. <a href="https://github.com/nestjs/nest/tree/master/sample/20-cache">↗ cache sample</a></p>
`,
  en: `<p>Caching is a straightforward and effective <strong>technique</strong> for improving your application's performance. A cache acts as a temporary storage layer that provides quick access to frequently used data, so you don't have to fetch or compute the same information repeatedly. The result is faster response times and better overall efficiency.</p>
<h2 id="installation">Installation</h2>
<p>To get started with caching in Nest, install the <code>@nestjs/cache-manager</code> package along with the <code>cache-manager</code> package:</p>
<pre data-lang="bash"><code>$ npm install @nestjs/cache-manager cache-manager</code></pre>
<p>By default, everything is stored in memory. Because <code>cache-manager</code> uses <a href="https://keyv.org/docs/">Keyv</a> under the hood, you can switch to a different storage solution, such as Redis, by installing the appropriate package. See <a href="#/data/caching#using-alternative-cache-stores">Using alternative Cache stores</a> below.</p>
<h2 id="in-memory-cache">In-memory cache</h2>
<p>To enable caching in your application, import the <code>CacheModule</code> and configure it using the <code>register()</code> method:</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { CacheModule } from '@nestjs/cache-manager';
import { AppController } from './app.controller.js';

@Module({
  imports: [CacheModule.register()],
  controllers: [AppController],
})
export class AppModule {}</code></pre>
<p>This setup initializes in-memory caching with the default settings, so you can start caching data immediately.</p>
<h2 id="interacting-with-the-cache-store">Interacting with the Cache store</h2>
<p>To interact with the cache manager instance, inject it into your class using the <code>CACHE_MANAGER</code> token, as follows:</p>
<pre data-lang="typescript"><code>constructor(@Inject(CACHE_MANAGER) private cacheManager: Cache) {}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>Cache</code> class and the <code>CACHE_MANAGER</code> token are both imported from the <code>@nestjs/cache-manager</code> package.</p>
</blockquote>
<p>Use the <code>get()</code> method of the <code>Cache</code> instance (from the <code>cache-manager</code> package) to retrieve items from the cache. If the item doesn't exist in the cache, <code>get()</code> returns <code>undefined</code> (<code>cache-manager</code> v6 returned <code>null</code> instead). Treat both as a cache miss when migrating.</p>
<pre data-lang="typescript"><code>const value = await this.cacheManager.get('key');</code></pre>
<p>To add an item to the cache, use the <code>set()</code> method:</p>
<pre data-lang="typescript"><code>await this.cacheManager.set('key', 'value');</code></pre>
<blockquote>
<p><strong>Note</strong> The default in-memory store keeps a reference to the value instead of a copy: <code>get()</code> returns the same object that was passed to <code>set()</code>, so changing that object afterwards also changes the cached entry. Treat cached values as read-only, or copy a value before changing it. The Keyv stores in <a href="#/data/caching#using-alternative-cache-stores">Using alternative Cache stores</a> serialize values to JSON instead, so class instances come back as plain objects and <code>Date</code> objects come back as strings.</p>
</blockquote>
<p>You can specify a TTL (expiration time in milliseconds) for a specific key, as follows:</p>
<pre data-lang="typescript"><code>await this.cacheManager.set('key', 'value', 1000);</code></pre>
<p>Here, the cache item expires after one second.</p>
<p>To store an item that never expires, pass a TTL of <code>0</code>:</p>
<pre data-lang="typescript"><code>await this.cacheManager.set('key', 'value', 0);</code></pre>
<p>To remove an item from the cache, use the <code>del()</code> method:</p>
<pre data-lang="typescript"><code>await this.cacheManager.del('key');</code></pre>
<p>To clear the entire cache, use the <code>clear()</code> method:</p>
<pre data-lang="typescript"><code>await this.cacheManager.clear();</code></pre>
<h2 id="auto-caching-responses">Auto-caching responses</h2>
<blockquote>
<p><strong>Warning</strong> In <a href="#/graphql/quick-start">GraphQL</a> applications, interceptors are executed separately for each field resolver. As a result, <code>CacheModule</code> (which uses interceptors to cache responses) doesn't work properly there.</p>
</blockquote>
<p>To cache responses automatically, bind the <code>CacheInterceptor</code> where you want to cache data:</p>
<pre data-lang="typescript"><code>@Controller()
@UseInterceptors(CacheInterceptor)
export class AppController {
  @Get()
  findAll(): string[] {
    return [];
  }
}</code></pre>
<blockquote>
<p><strong>Warning</strong> By default, only <code>GET</code> endpoints are cached (an explicit <code>@CacheKey()</code> on a route handler bypasses this check). Also, HTTP routes that inject the native response object (<code>@Res()</code>) can't use the <code>CacheInterceptor</code>. See <a href="#/interceptors#response-mapping">response mapping</a> for more details.</p>
</blockquote>
<p>To reduce boilerplate, you can bind <code>CacheInterceptor</code> to all endpoints globally:</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { CacheModule, CacheInterceptor } from '@nestjs/cache-manager';
import { AppController } from './app.controller.js';
import { APP_INTERCEPTOR } from '@nestjs/core';

@Module({
  imports: [CacheModule.register()],
  controllers: [AppController],
  providers: [
    {
      provide: APP_INTERCEPTOR,
      useClass: CacheInterceptor,
    },
  ],
})
export class AppModule {}</code></pre>
<h2 id="time-to-live-ttl">Time-to-live (TTL)</h2>
<p>By default, <code>ttl</code> isn't set, so cache entries never expire (the same as setting it to <code>0</code>). To specify a custom <a href="https://en.wikipedia.org/wiki/Time_to_live">TTL</a>, pass the <code>ttl</code> option to the <code>register()</code> method:</p>
<pre data-lang="typescript"><code>CacheModule.register({
  ttl: 5000, // milliseconds
});</code></pre>
<h2 id="use-module-globally">Use module globally</h2>
<p>To use <code>CacheModule</code> in other modules, you need to import it (as with any Nest module). Alternatively, declare it as a <a href="#/modules#global-modules">global module</a> by setting the <code>isGlobal</code> property of the options object to <code>true</code>, as shown below. In that case, once <code>CacheModule</code> is loaded in the root module (e.g., <code>AppModule</code>), you don't need to import it in other modules.</p>
<pre data-lang="typescript"><code>CacheModule.register({
  isGlobal: true,
});</code></pre>
<h2 id="global-cache-overrides">Global cache overrides</h2>
<p>When the <code>CacheInterceptor</code> is bound globally, cache entries are stored under a key that is generated automatically from the request URL. You can override certain cache settings (<code>@CacheKey()</code> and <code>@CacheTTL()</code>) on a per-method basis to customize the caching strategy for individual controller methods. This is most relevant when using <a href="#/data/caching#using-alternative-cache-stores">different cache stores</a>.</p>
<p>You can also apply the <code>@CacheTTL()</code> decorator to a controller to set the TTL for all of its routes. When both controller-level and method-level TTL settings are defined, the method-level setting takes priority.</p>
<pre data-lang="typescript"><code>@Controller()
@CacheTTL(5000)
export class AppController {
  @CacheKey('custom_key')
  @CacheTTL(2000)
  findAll(): string[] {
    return [];
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>@CacheKey()</code> and <code>@CacheTTL()</code> decorators are imported from the <code>@nestjs/cache-manager</code> package.</p>
</blockquote>
<p>You can use the <code>@CacheKey()</code> decorator with or without a corresponding <code>@CacheTTL()</code> decorator, and vice versa, to override only the key or only the TTL. Settings that aren't overridden with a decorator use the defaults registered with the module (see <a href="#/data/caching#time-to-live-ttl">Time-to-live (TTL)</a>).</p>
<h2 id="websockets-and-microservices">WebSockets and Microservices</h2>
<p>You can also apply the <code>CacheInterceptor</code> to WebSocket subscribers and microservice patterns (regardless of the transport used).</p>
<pre data-lang="typescript"><code>@CacheKey('events')
@UseInterceptors(CacheInterceptor)
@SubscribeMessage('events')
handleEvent(client: Client, data: string[]): string[] {
  return [];
}</code></pre>
<pre data-lang="javascript"><code>@CacheKey('events')
@UseInterceptors(CacheInterceptor)
@SubscribeMessage('events')
handleEvent(client, data) {
  return [];
}</code></pre>
<p>In these contexts, the <code>@CacheKey()</code> decorator is required: it specifies the key used to store and retrieve the cached data. Without it, responses aren't cached. Also, keep in mind that you <strong>shouldn't cache everything</strong>. Never cache actions that perform business operations rather than only querying data.</p>
<p>You can also specify a cache expiration time (TTL) with the <code>@CacheTTL()</code> decorator, which overrides the default TTL:</p>
<pre data-lang="typescript"><code>@CacheKey('events')
@CacheTTL(1000)
@UseInterceptors(CacheInterceptor)
@SubscribeMessage('events')
handleEvent(client: Client, data: string[]): string[] {
  return [];
}</code></pre>
<pre data-lang="javascript"><code>@CacheKey('events')
@CacheTTL(1000)
@UseInterceptors(CacheInterceptor)
@SubscribeMessage('events')
handleEvent(client, data) {
  return [];
}</code></pre>
<blockquote>
<p><strong>Hint</strong> In HTTP applications, the <code>@CacheTTL()</code> decorator works with or without a corresponding <code>@CacheKey()</code> decorator. In WebSocket and microservice contexts, it has no effect without <code>@CacheKey()</code>, because nothing is cached without a key.</p>
</blockquote>
<h2 id="adjust-tracking">Adjust tracking</h2>
<p>By default, Nest uses the request URL (in HTTP apps) or the cache key set through the <code>@CacheKey()</code> decorator (in WebSocket and microservice apps) to associate cache records with your endpoints. Sometimes you might want to track records based on other factors, for example, HTTP headers (e.g., <code>Authorization</code> to correctly identify <code>profile</code> endpoints).</p>
<p>To do that, create a subclass of <code>CacheInterceptor</code> and override the <code>trackBy()</code> method:</p>
<pre data-lang="typescript"><code>@Injectable()
class HttpCacheInterceptor extends CacheInterceptor {
  trackBy(context: ExecutionContext): string | undefined {
    return 'key';
  }
}</code></pre>
<h2 id="using-alternative-cache-stores">Using alternative Cache stores</h2>
<p>To switch to a different cache store, first install the appropriate package. For example, to use Redis, install the <code>@keyv/redis</code> package. The example below also uses the in-memory store from the <code>cacheable</code> package:</p>
<pre data-lang="bash"><code>$ npm install @keyv/redis cacheable</code></pre>
<p>With this in place, you can register the <code>CacheModule</code> with multiple stores, as shown below:</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { CacheModule } from '@nestjs/cache-manager';
import { AppController } from './app.controller.js';
import { createKeyv } from '@keyv/redis';
import { Keyv } from 'keyv';
import { KeyvCacheableMemory } from 'cacheable';

@Module({
  imports: [
    CacheModule.registerAsync({
      useFactory: async () =&gt; {
        const redisStore = createKeyv('redis://localhost:6379');
        redisStore.on('error', (err) =&gt; console.error('Redis error:', err));

        return {
          stores: [
            new Keyv({
              store: new KeyvCacheableMemory({ ttl: 60000, lruSize: 5000 }),
            }),
            redisStore,
          ],
        };
      },
    }),
  ],
  controllers: [AppController],
})
export class AppModule {}</code></pre>
<p>This example registers two stores: <code>CacheableMemory</code> and a Redis store. <code>CacheableMemory</code> is an in-memory store created with the <code>KeyvCacheableMemory</code> storage adapter, while the Redis store is created with the <code>createKeyv()</code> helper from <code>@keyv/redis</code>. The <code>stores</code> array specifies the stores you want to use. The first store in the array is the default store, and the rest are fallback stores.</p>
<blockquote>
<p><strong>Warning</strong> Always attach an <code>'error'</code> listener to the Redis store, as shown above. When the Redis connection drops, the store emits an <code>'error'</code> event, and Keyv throws if nothing listens for it, which can crash your application.</p>
</blockquote>
<p>See the <a href="https://keyv.org/docs/">Keyv documentation</a> for more information on the available stores.</p>
<h2 id="async-configuration">Async configuration</h2>
<p>You may want to pass module options asynchronously instead of statically at compile time. In this case, use the <code>registerAsync()</code> method, which provides several ways to handle async configuration.</p>
<p>One approach is to use a factory function:</p>
<pre data-lang="typescript"><code>CacheModule.registerAsync({
  useFactory: () =&gt; ({
    ttl: 5000,
  }),
});</code></pre>
<p>The factory behaves like all other asynchronous module factories: it can be <code>async</code> and can inject dependencies through <code>inject</code>.</p>
<pre data-lang="typescript"><code>CacheModule.registerAsync({
  imports: [ConfigModule],
  useFactory: async (configService: ConfigService) =&gt; ({
    ttl: configService.get('CACHE_TTL'),
  }),
  inject: [ConfigService],
});</code></pre>
<p>Alternatively, you can use the <code>useClass</code> syntax:</p>
<pre data-lang="typescript"><code>CacheModule.registerAsync({
  useClass: CacheConfigService,
});</code></pre>
<p>This construction instantiates <code>CacheConfigService</code> inside <code>CacheModule</code> and uses it to get the options object. <code>CacheConfigService</code> has to implement the <code>CacheOptionsFactory</code> interface to provide the configuration options:</p>
<pre data-lang="typescript"><code>@Injectable()
class CacheConfigService implements CacheOptionsFactory {
  createCacheOptions(): CacheModuleOptions {
    return {
      ttl: 5000,
    };
  }
}</code></pre>
<p>To use an existing configuration provider imported from a different module, use the <code>useExisting</code> syntax:</p>
<pre data-lang="typescript"><code>CacheModule.registerAsync({
  imports: [ConfigModule],
  useExisting: ConfigService,
});</code></pre>
<p>This works the same as <code>useClass</code>, with one critical difference: <code>CacheModule</code> looks up imported modules to reuse an already-created <code>ConfigService</code> instead of instantiating its own.</p>
<blockquote>
<p><strong>Hint</strong> <code>CacheModule#register</code>, <code>CacheModule#registerAsync</code>, and <code>CacheOptionsFactory</code> accept an optional generic (type argument) that narrows down store-specific configuration options, making them type-safe.</p>
</blockquote>
<p>You can also pass <code>extraProviders</code> to the <code>registerAsync()</code> method. These providers are merged with the module's providers:</p>
<pre data-lang="typescript"><code>CacheModule.registerAsync({
  imports: [ConfigModule],
  useClass: ConfigService,
  extraProviders: [MyAdditionalProvider],
});</code></pre>
<p>This is useful when you want to provide additional dependencies to the factory function or the class constructor.</p>
<h2 id="example">Example</h2>
<p>A working example is available in the <a href="https://github.com/nestjs/nest/tree/master/sample/20-cache">cache sample</a>.</p>
`
})
