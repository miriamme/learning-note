registerDocument("/fundamentals/circular-dependency", {
  ko: `<p>원형 의존도는 두 개의 클래스가 서로 달려있을 때 발생합니다. 예를 들어, 클래스 A는 클래스 B를 필요로하며 클래스 B는 클래스 A를 필요로 합니다. 원형 의존도는 모듈과 프로바이더 사이에 Nest에서 발생할 수 있습니다.</p>
<p>가능한 원형 의존도를 피하십시오. 그러나 항상 그렇게 할 수 없습니다. 이러한 경우 Nest는 두 가지 방법으로 프로바이더 간의 원형 의존도를 해결합니다. 앞으로 언급하거나 <strong>ModuleRef</strong> 클래스를 사용하여 DI 컨테이너의 프로바이더 인스턴스를 검색합니다. 이 장은 두 기법뿐만 아니라 모듈 간의 원형 의존도를 해결하는 방법을 설명합니다.</p>
<blockquote>
<p>A 원형 의존도는 그룹 가져오기에 "barrel file"(<code>index.ts</code> 파일)을 이용하여 발생할 수 있습니다. 모듈 및 프로바이더 클래스에 대한 배럴 파일을 피하십시오. 특히, 배럴 파일과 같은 디렉터리 내에서 파일을 가져올 배럴 파일을 사용하지 마십시오. 즉 <code>cats/cats.controller</code>는 <code>cats</code> 파일을 가져 오기 위해 <code>cats/cats.service</code> 파일을 가져야하지 않아야합니다. 자세한 내용은 배럴 파일과 원형 의존성에 이 GitHub 문제점을 참조하십시오. <a href="https://github.com/nestjs/nest/issues/1181#issuecomment-430197191">↗ this GitHub issue on barrel files and circular dependencies</a></p>
</blockquote>
<h2 id="forward-reference">앞으로 참조</h2>
<p><code>forwardRef()</code> 유틸리티 기능으로 만든 앞으로 참조는 아직 정의되지 않은 Nest 참조 클래스를 하자. 예를 들어, <code>CatsService</code> 및 <code>CommonService</code>가 서로에 의존하면 관계의 양쪽 모두 <code>@Inject()</code> 및 <code>forwardRef()</code> 유틸리티를 사용하여 원형 의존도를 해결합니다. 다른, Nest는 즉시, 필수 메타 데이터의 모든 것이 사용할 수 없기 때문에. 다음은 예입니다:</p>
<pre data-lang='typescript title="cats.service.ts"'><code>@Injectable()
export class CatsService {
  constructor(
    @Inject(forwardRef(() =&gt; CommonService))
    private commonService: CommonService,
  ) {}
}</code></pre>
<pre data-lang='javascript title="cats.service.js"'><code>@Injectable()
@Dependencies(forwardRef(() =&gt; CommonService))
export class CatsService {
  constructor(commonService) {
    this.commonService = commonService;
  }
}</code></pre>
<blockquote>
<p><code>forwardRef()</code> 함수는 <code>@nestjs/common</code> 패키지에서 가져온다.</p>
</blockquote>
<p>즉 관계의 한쪽을 다룹니다. 이제 <code>CommonService</code>과 동일합니다.</p>
<pre data-lang='typescript title="common.service.ts"'><code>@Injectable()
export class CommonService {
  constructor(
    @Inject(forwardRef(() =&gt; CatsService))
    private catsService: CatsService,
  ) {}
}</code></pre>
<pre data-lang='javascript title="common.service.js"'><code>@Injectable()
@Dependencies(forwardRef(() =&gt; CatsService))
export class CommonService {
  constructor(catsService) {
    this.catsService = catsService;
  }
}</code></pre>
<blockquote>
<p>경고 순간의 순서는 indeterminate입니다. 코드를 먼저 호출하는 경우, 어떤 생성자도 의존하지 않습니다. <code>Scope.REQUEST</code>과 함께 프로바이더에 따라 원형 의존도는 정의 된 의존성에 납 할 수 있습니다. 더 많은 정보를 위해 요청된 원형 의존성에 대한 GitHub 이슈를 참조하세요. <a href="https://github.com/nestjs/nest/issues/5778">↗ this GitHub issue on request-scoped circular dependencies</a></p>
</blockquote>
<blockquote>
<p><code>forwardRef()</code> constructor Dependency를 가진 A 종류는 그 생성자 ran로 그 물질로 주입되지 않습니다. Nest는 constructor ran 이전에 생성된 위주자를 주입하고, 그 속성을 복사합니다. 결과적으로 클래스는 <code>#private</code> 필드를 사용하지 않고 <code>this</code>는 구성자에 캡처 할 수 없습니다 (예를 들어, 이벤트 청취자 또는 타이머)는 대상을 의미하지 않습니다. 애플리케이션의 나머지는 결코받지 않습니다. <code>forwardRef()</code>이 가져올 때도 적용되며, 가져오기 주문에 대해서만 사용 가능합니다. 원형 의존도는 <code>this</code>과 같은 quirks로 와서 일반의 나쁜 연습이므로, 할 때마다 사이클을 제거 할 코드를 재구성합니다.</p>
</blockquote>
<blockquote>
<p>의 경우, <code>forwardRef()</code>의 신뢰성을 읽지 마십시오. 자체 생성기는 아직 실행되지 않을 수 있으므로 <code>undefined</code>가 될 수 있으므로 내구성이 뛰어난 프로바이더는 나중에 요청을 복사합니다. 대신 필요한 경우 값을 읽어보십시오. <a href="#/fundamentals/injection-scopes#durable-providers">↗ durable</a></p>
</blockquote>
<h2 id="moduleref-class-alternative">ModuleRef 클래스 대안</h2>
<p><code>forwardRef()</code>에 대한 대안은 코드를 다시 설정하고 <code>ModuleRef</code> 클래스를 사용하여 (다른 방향으로) 원형 관계의 한쪽에 프로바이더를 검색합니다. <a href="#/fundamentals/module-ref">모듈 참조</a> 장에서 <code>ModuleRef</code> 유틸리티 클래스에 대해 자세히 알아보세요.</p>
<h2 id="module-forward-reference">단위 앞으로 참고</h2>
<p>모듈 간의 원형 의존도를 해결하려면 모듈 협회의 양쪽에 동일한 <code>forwardRef()</code> 유틸리티 기능을 사용하십시오. 예를 들어:</p>
<pre data-lang='typescript title="common.module.ts"'><code>@Module({
  imports: [forwardRef(() =&gt; CatsModule)],
})
export class CommonModule {}</code></pre>
<p>즉 관계의 한쪽을 다룹니다. 이제 <code>CatsModule</code>과 동일합니다.</p>
<pre data-lang='typescript title="cats.module.ts"'><code>@Module({
  imports: [forwardRef(() =&gt; CommonModule)],
})
export class CatsModule {}</code></pre>
`,
  en: `<p>A circular dependency occurs when two classes depend on each other. For example, class A needs class B, and class B also needs class A. Circular dependencies can arise in Nest between modules and between providers.</p>
<p>Avoid circular dependencies where possible, but you can't always do so. In such cases, Nest lets you resolve circular dependencies between providers in two ways: with <strong>forward referencing</strong>, or by using the <strong>ModuleRef</strong> class to retrieve a provider instance from the DI container. This chapter describes both techniques, as well as how to resolve circular dependencies between modules.</p>
<blockquote>
<p><strong>Warning</strong> A circular dependency can also be caused by using "barrel files" (<code>index.ts</code> files) to group imports. Avoid barrel files for module and provider classes. In particular, don't use a barrel file to import files within the same directory as the barrel file, i.e., <code>cats/cats.controller</code> should not import <code>cats</code> to import the <code>cats/cats.service</code> file. For more details, see <a href="https://github.com/nestjs/nest/issues/1181#issuecomment-430197191">this GitHub issue on barrel files and circular dependencies</a>.</p>
</blockquote>
<h2 id="forward-reference">Forward reference</h2>
<p>A <strong>forward reference</strong>, created with the <code>forwardRef()</code> utility function, lets Nest reference classes that aren't defined yet. For example, if <code>CatsService</code> and <code>CommonService</code> depend on each other, both sides of the relationship can use <code>@Inject()</code> and the <code>forwardRef()</code> utility to resolve the circular dependency. Otherwise, Nest won't instantiate them, because not all of the essential metadata will be available. Here's an example:</p>
<pre data-lang='typescript title="cats.service.ts"'><code>@Injectable()
export class CatsService {
  constructor(
    @Inject(forwardRef(() =&gt; CommonService))
    private commonService: CommonService,
  ) {}
}</code></pre>
<pre data-lang='javascript title="cats.service.js"'><code>@Injectable()
@Dependencies(forwardRef(() =&gt; CommonService))
export class CatsService {
  constructor(commonService) {
    this.commonService = commonService;
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>forwardRef()</code> function is imported from the <code>@nestjs/common</code> package.</p>
</blockquote>
<p>That covers one side of the relationship. Now do the same with <code>CommonService</code>:</p>
<pre data-lang='typescript title="common.service.ts"'><code>@Injectable()
export class CommonService {
  constructor(
    @Inject(forwardRef(() =&gt; CatsService))
    private catsService: CatsService,
  ) {}
}</code></pre>
<pre data-lang='javascript title="common.service.js"'><code>@Injectable()
@Dependencies(forwardRef(() =&gt; CatsService))
export class CommonService {
  constructor(catsService) {
    this.catsService = catsService;
  }
}</code></pre>
<blockquote>
<p><strong>Warning</strong> The order of instantiation is indeterminate. Make sure your code does not depend on which constructor is called first. Circular dependencies that depend on providers with <code>Scope.REQUEST</code> can lead to undefined dependencies. See <a href="https://github.com/nestjs/nest/issues/5778">this GitHub issue on request-scoped circular dependencies</a> for more information.</p>
</blockquote>
<blockquote>
<p><strong>Warning</strong> A class with a <code>forwardRef()</code> constructor dependency isn't injected as the object its constructor ran on. Nest injects a placeholder created before the constructor ran, and copies the properties the constructor set onto it. As a result, the class can't use <code>#private</code> fields, and <code>this</code> captured in its constructor (for example, in an event listener or a timer) refers to an object the rest of the application never receives. This applies even when <code>forwardRef()</code> is only used to work around the order of imports. Circular dependencies come with quirks like this one and are a bad practice in general, so restructure your code to remove the cycle whenever you can.</p>
</blockquote>
<blockquote>
<p><strong>Warning</strong> With request-scoped and <a href="#/fundamentals/injection-scopes#durable-providers">durable</a> providers, don't read a class that has a <code>forwardRef()</code> dependency in the constructor of a class that injects it. Its own constructor may not have run yet, so a value copied from it there can be <code>undefined</code>, and a durable provider keeps that copy for later requests. Read the value when you need it instead.</p>
</blockquote>
<h2 id="moduleref-class-alternative">ModuleRef class alternative</h2>
<p>An alternative to <code>forwardRef()</code> is to refactor your code and use the <code>ModuleRef</code> class to retrieve a provider on one side of the (otherwise) circular relationship. Learn more about the <code>ModuleRef</code> utility class in the <a href="#/fundamentals/module-ref">module reference</a> chapter.</p>
<h2 id="module-forward-reference">Module forward reference</h2>
<p>To resolve circular dependencies between modules, use the same <code>forwardRef()</code> utility function on both sides of the module association. For example:</p>
<pre data-lang='typescript title="common.module.ts"'><code>@Module({
  imports: [forwardRef(() =&gt; CatsModule)],
})
export class CommonModule {}</code></pre>
<p>That covers one side of the relationship. Now do the same with <code>CatsModule</code>:</p>
<pre data-lang='typescript title="cats.module.ts"'><code>@Module({
  imports: [forwardRef(() =&gt; CommonModule)],
})
export class CatsModule {}</code></pre>
`
})
