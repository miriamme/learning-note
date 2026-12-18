registerDocument("/recipes/cqrs", {
  ko: `<p>간단한 <a href="https://en.wikipedia.org/wiki/Create,_read,_update_and_delete">CRUD</a> (Create, Read, Update 및 Delete) 애플리케이션의 흐름은 다음과 같이 설명 할 수 있습니다.</p>
<ol>
<li>컨트롤러 레이어는 HTTP 요청을 처리하고 서비스 레이어에 작업을 위임합니다.</li>
<li>서비스 층은 대부분의 비즈니스 논리 생활입니다.</li>
<li>서비스 이용 저장소 또는 DAOs는 변화하고 persist entities.</li>
<li>컨테이너의 가치를 위한 역할을 하고, setters와 getters와 함께 합니다.</li>
</ol>
<p>이 패턴은 일반적으로 작고 중간 크기의 애플리케이션에 충분하지만, 더 큰, 더 복잡한 것들에 대한 최고의 선택이 될 수 있습니다. 이러한 경우, <strong>CQRS</strong> (Command 및 Query Responsibility Segregation) 모델은 애플리케이션의 요구 사항에 따라 더 적합하고 확장 할 수 있습니다. 이 모델의 이점은 다음과 같습니다 :</p>
<ul>
<li>문제의 분리. 읽기 및 쓰기 작업은 별도의 모델로 처리됩니다.</li>
<li>확장성. 읽기 및 쓰기 작업은 독립적으로 확장 될 수 있습니다.</li>
<li><strong>Flexibility</strong>. 읽기 및 쓰기는 다른 자료 상점을 사용할 수 있습니다.</li>
<li>성능. 각 데이터 저장소는 작업 부하 (읽거나 쓰기)에 최적화 될 수 있습니다.</li>
</ul>
<p>이 모델을 지원하기 위해 Nest는 경량 CQRS 모듈을 제공합니다. 이 장은 그것을 사용하는 방법을 설명합니다. <a href="https://github.com/nestjs/cqrs">↗ CQRS module</a></p>
<h2 id="installation">설치</h2>
<p>첫째로, 필요한 포장을 설치하십시오:</p>
<pre data-lang="bash"><code>$ npm install --save @nestjs/cqrs</code></pre>
<p>설치가 완료되면 애플리케이션의 루트 모듈 (보통 <code>AppModule</code>) 및 <code>CqrsModule.forRoot()</code> 가져 오기 :</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';

@Module({
  imports: [CqrsModule.forRoot()],
})
export class AppModule {}</code></pre>
<p><code>forRoot()</code>은 옵션 구성 객체를 수용합니다. 옵션이 비동기적으로 (예 : 구성 서비스에서)를 제공하는 경우 <code>CqrsModule.forRootAsync()</code>를 대신 사용하십시오. 다음 옵션은 다음과 같습니다.</p>
<table>
<thead>
<tr>
<th>Attribute</th>
<th>설명</th>
<th>기본값</th>
</tr>
</thead>
<tbody><tr>
<td><code>commandPublisher</code></td>
<td>시스템의 디스패시턴 명령을 담당하는 출판사.</td>
<td><code>DefaultCommandPubSub</code></td>
</tr>
<tr>
<td><code>eventPublisher</code></td>
<td>게시된 이벤트에 사용된 출판사들은 방송되거나 처리될 수 있습니다.</td>
<td><code>DefaultPubSub</code></td>
</tr>
<tr>
<td><code>queryPublisher</code></td>
<td>게시 쿼리에 사용되는 출판사, 데이터 검색 작업을 트리거 할 수 있습니다.</td>
<td><code>DefaultQueryPubSub</code></td>
</tr>
<tr>
<td><code>unhandledExceptionPublisher</code></td>
<td><code>UnhandledExceptionBus</code>에 대한 비핸드 예외를 게시하는 출판사.</td>
<td><code>DefaultUnhandledExceptionPubSub</code></td>
</tr>
<tr>
<td><code>eventIdProvider</code></td>
<td>이벤트 인스턴스에서 독특한 이벤트 ID를 검색하는 서비스.</td>
<td><code>DefaultEventIdProvider</code></td>
</tr>
<tr>
<td><code>rethrowUnhandled</code></td>
<td>이벤트 핸들러와 sagas가 <code>UnhandledExceptionBus</code>에 게시 된 대신 재화하는 예외는 여부.</td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>sagaErrorStrategy</code></td>
<td>스트림이 던져진 후 사가는 무엇을: <code>'complete'</code>는 그것을 중지, <code>'resubscribe'</code>는 다시 구독.</td>
<td><code>'complete'</code></td>
</tr>
</tbody></table>
<h2 id="commands">이름 *</h2>
<p>명령은 애플리케이션을 변경합니다. 데이터 중심보다는 작업 기반이 있어야 합니다. 명령이 파견되면 해당 명령 핸들러에 의해 처리됩니다. 이는 애플리케이션 상태를 업데이트하는 책임입니다.</p>
<pre data-lang='typescript title="heroes-game.service.ts"'><code>@Injectable()
export class HeroesGameService {
  constructor(private commandBus: CommandBus) {}

  async killDragon(heroId: string, killDragonDto: KillDragonDto) {
    return this.commandBus.execute(
      new KillDragonCommand(heroId, killDragonDto.dragonId)
    );
  }
}</code></pre>
<pre data-lang='javascript title="heroes-game.service.js"'><code>@Injectable()
@Dependencies(CommandBus)
export class HeroesGameService {
  constructor(commandBus) {
    this.commandBus = commandBus;
  }

  async killDragon(heroId, killDragonDto) {
    return this.commandBus.execute(
      new KillDragonCommand(heroId, killDragonDto.dragonId)
    );
  }
}</code></pre>
<p><code>KillDragonCommand</code> 클래스의 <code>execute()</code> 메소드를 <code>CommandBus</code>로 전달합니다. 여기서 명령 클래스는 다음과 같습니다.</p>
<pre data-lang='typescript title="kill-dragon.command.ts"'><code>export class KillDragonCommand extends Command&lt;{
  actionId: string // This type represents the command execution result
}&gt; {
  constructor(
    public readonly heroId: string,
    public readonly dragonId: string,
  ) {
    super();
  }
}</code></pre>
<pre data-lang='javascript title="kill-dragon.command.js"'><code>export class KillDragonCommand extends Command {
  constructor(heroId, dragonId) {
    super();
    this.heroId = heroId;
    this.dragonId = dragonId;
  }
}</code></pre>
<p><code>KillDragonCommand</code> 클래스는 <code>Command</code> 클래스를 확장, 당신이 명령의 반환 유형을 정의 할 수 있는 <code>@nestjs/cqrs</code> 패키지에서 내보내는 유틸리티 클래스. 이 경우, 반환 유형은 <code>actionId</code> 속성을 가진 객체입니다. <code>KillDragonCommand</code> 명령이 파견되면 <code>CommandBus#execute()</code> 메소드의 반환 유형은 <code>Promise&lt;{ actionId: string }&gt;</code>로 인하여됩니다. 명령 핸들러가 콜러에 데이터를 반환 할 때 유용합니다.</p>
<blockquote>
<p><code>Command</code> 클래스를 확장하는 것은 선택 사항입니다. 명령의 반환 유형을 정의하는 데만 필요합니다.</p>
</blockquote>
<p><code>CommandBus</code>은 명령의 스트림을 나타냅니다. 적절한 핸들러에 명령을 파견합니다. <code>execute()</code> 방법은 핸들러에 의해 반환된 값에 대한 해결을 반환합니다.</p>
<p><code>KillDragonCommand</code> 명령에 대한 핸들러를 만들 수 있습니다.</p>
<pre data-lang='typescript title="kill-dragon.handler.ts"'><code>@CommandHandler(KillDragonCommand)
export class KillDragonHandler implements ICommandHandler&lt;KillDragonCommand&gt; {
  constructor(private repository: HeroesRepository) {}

  async execute(command: KillDragonCommand) {
    const { heroId, dragonId } = command;
    const hero = this.repository.findOneById(+heroId);

    hero.killEnemy(dragonId);
    await this.repository.persist(hero);

    // "ICommandHandler&lt;KillDragonCommand&gt;" forces you to return a value that matches the command's return type
    return {
      actionId: crypto.randomUUID(), // This value will be returned to the caller
    }
  }
}</code></pre>
<pre data-lang='javascript title="kill-dragon.handler.js"'><code>@CommandHandler(KillDragonCommand)
@Dependencies(HeroesRepository)
export class KillDragonHandler {
  constructor(repository) {
    this.repository = repository;
  }

  async execute(command) {
    const { heroId, dragonId } = command;
    const hero = this.repository.findOneById(+heroId);

    hero.killEnemy(dragonId);
    await this.repository.persist(hero);

    // "ICommandHandler&lt;KillDragonCommand&gt;" forces you to return a value that matches the command's return type
    return {
      actionId: crypto.randomUUID(), // This value will be returned to the caller
    }
  }
}</code></pre>
<p>이 핸들러는 저장소에서 <code>Hero</code> 엔티티티를 검색하고 <code>killEnemy()</code> 메소드를 호출하고 변경을 지속합니다. <code>KillDragonHandler</code> 클래스는 <code>ICommandHandler</code> 인터페이스를 구현합니다. 이는 <code>execute()</code> 메소드를 필요로 합니다. <code>execute()</code> 방법은 명령어 객체를 인수로 받습니다.</p>
<p><code>ICommandHandler&lt;KillDragonCommand&gt;</code>은 <code>execute()</code>가 명령의 반환 유형 (그레, <code>actionId</code> 속성과 객체)와 일치하는 값을 반환합니다. <code>Command</code> 클래스를 확장하는 명령에만 적용됩니다. 다른 명령을 위해, 반환 유형은 제약이 없습니다.</p>
<p>마지막으로, 모듈의 프로바이더로 <code>KillDragonHandler</code>을 등록하십시오.</p>
<pre data-lang="typescript"><code>providers: [KillDragonHandler];</code></pre>
<h2 id="queries">Queries</h2>
<p>애플리케이션 상태에서 데이터를 검색합니다. 그들은 작업 기반보다 데이터 중심이어야한다. 쿼리가 파견되면 해당 쿼리 핸들러에 의해 처리됩니다. 이는 데이터를 검색하는 책임입니다.</p>
<p><code>QueryBus</code>은 <code>CommandBus</code>와 동일한 패턴을 따릅니다. Query 핸들러는 <code>IQueryHandler</code> 인터페이스를 구현하고 <code>@QueryHandler()</code> 데코레이터로 주석을 붙여줍니다. 쿼리 클래스로 시작하십시오.</p>
<pre data-lang="typescript"><code>export class GetHeroQuery extends Query&lt;Hero&gt; {
  constructor(public readonly heroId: string) {
    super();
  }
}</code></pre>
<p><code>Command</code> 클래스와 마찬가지로 <code>Query</code> 클래스는 쿼리의 반환 유형을 정의 할 수 있는 <code>@nestjs/cqrs</code> 패키지에서 내보내는 유틸리티 클래스입니다. 이 경우, 반환 유형은 <code>Hero</code> 객체입니다. <code>GetHeroQuery</code> 쿼리가 파견되면 <code>QueryBus#execute()</code> 방법의 반환 유형은 <code>Promise&lt;Hero&gt;</code>로 인하여됩니다.</p>
<p>영웅을 검색하려면 쿼리 핸들러를 만듭니다.</p>
<pre data-lang='typescript title="get-hero.handler.ts"'><code>@QueryHandler(GetHeroQuery)
export class GetHeroHandler implements IQueryHandler&lt;GetHeroQuery&gt; {
  constructor(private repository: HeroesRepository) {}

  async execute(query: GetHeroQuery) {
    return this.repository.findOneById(query.heroId);
  }
}</code></pre>
<pre data-lang='javascript title="get-hero.handler.js"'><code>@QueryHandler(GetHeroQuery)
@Dependencies(HeroesRepository)
export class GetHeroHandler {
  constructor(repository) {
    this.repository = repository;
  }

  async execute(query) {
    return this.repository.findOneById(query.heroId);
  }
}</code></pre>
<p><code>GetHeroHandler</code> 클래스는 <code>IQueryHandler</code> 인터페이스를 구현합니다. 이는 <code>execute()</code> 메소드를 필요로 합니다. <code>execute()</code> 방법은 쿼리의 반환 유형 (이 경우 <code>Hero</code> 객체)와 일치하는 데이터를 반환해야 합니다.</p>
<p>마지막으로, 모듈의 프로바이더로 <code>GetHeroHandler</code>을 등록하십시오.</p>
<pre data-lang="typescript"><code>providers: [GetHeroHandler];</code></pre>
<p>쿼리를 파견하려면 <code>QueryBus</code>을 사용하십시오.</p>
<pre data-lang="typescript"><code>const hero = await this.queryBus.execute(new GetHeroQuery(heroId)); // "hero" will be auto-inferred as "Hero" type</code></pre>
<h2 id="events">이벤트</h2>
<p>Application state의 변경 사항에 대한 다른 부분을 통지합니다. 그들은 <strong>모델</strong>에 의해 파견 또는 직접 <code>EventBus</code>을 통해. 이벤트가 파견되면 해당 이벤트 핸들러에 의해 처리됩니다. 예를 들어, 읽기 모델을 업데이트합니다.</p>
<p>데모 목적으로, 이벤트 클래스를 만들 수 있습니다:</p>
<pre data-lang='typescript title="hero-killed-dragon.event.ts"'><code>export class HeroKilledDragonEvent {
  constructor(
    public readonly heroId: string,
    public readonly dragonId: string,
  ) {}
}</code></pre>
<pre data-lang='javascript title="hero-killed-dragon.event.js"'><code>export class HeroKilledDragonEvent {
  constructor(heroId, dragonId) {
    this.heroId = heroId;
    this.dragonId = dragonId;
  }
}</code></pre>
<p><code>EventBus.publish()</code> 방법에서 이벤트를 직접 파견 할 수 있지만 모델에서 파견 할 수도 있습니다. <code>killEnemy()</code> 메소드가 호출될 때 <code>Hero</code> 모델을 <code>HeroKilledDragonEvent</code> 이벤트를 파견할 수 있도록 업데이트합시다.</p>
<pre data-lang='typescript title="hero.model.ts"'><code>export class Hero extends AggregateRoot {
  constructor(private id: string) {
    super();
  }

  killEnemy(enemyId: string) {
    // Business logic
    this.apply(new HeroKilledDragonEvent(this.id, enemyId));
  }
}</code></pre>
<pre data-lang='javascript title="hero.model.js"'><code>export class Hero extends AggregateRoot {
  constructor(id) {
    super();
    this.id = id;
  }

  killEnemy(enemyId) {
    // Business logic
    this.apply(new HeroKilledDragonEvent(this.id, enemyId));
  }
}</code></pre>
<p><code>apply()</code> 메서드는 이벤트를 파견합니다. 이 이벤트 객체를 인수로 받아들입니다. 그러나 모델은 <code>EventBus</code>의 인식이 아니며 두 개의 연결을해야 합니다. <code>EventPublisher</code> 클래스는 다음과 같습니다.</p>
<pre data-lang='typescript title="kill-dragon.handler.ts"'><code>@CommandHandler(KillDragonCommand)
export class KillDragonHandler implements ICommandHandler&lt;KillDragonCommand&gt; {
  constructor(
    private repository: HeroesRepository,
    private publisher: EventPublisher,
  ) {}

  async execute(command: KillDragonCommand) {
    const { heroId, dragonId } = command;
    const hero = this.publisher.mergeObjectContext(
      await this.repository.findOneById(+heroId),
    );
    hero.killEnemy(dragonId);
    hero.commit();

    return {
      actionId: crypto.randomUUID(),
    };
  }
}</code></pre>
<pre data-lang='javascript title="kill-dragon.handler.js"'><code>@CommandHandler(KillDragonCommand)
@Dependencies(HeroesRepository, EventPublisher)
export class KillDragonHandler {
  constructor(repository, publisher) {
    this.repository = repository;
    this.publisher = publisher;
  }

  async execute(command) {
    const { heroId, dragonId } = command;
    const hero = this.publisher.mergeObjectContext(
      await this.repository.findOneById(+heroId),
    );
    hero.killEnemy(dragonId);
    hero.commit();

    return {
      actionId: crypto.randomUUID(),
    };
  }
}</code></pre>
<p><code>EventPublisher#mergeObjectContext</code> 메서드는 이벤트 게시자를 제공한 객체로 병합합니다. 이 객체는 <code>IAggregateRoot</code> 인터페이스를 구현해야 합니다 (또는 <code>AggregateRoot</code> 클래스를 확장). 일단 합병되면, 객체는 이벤트 스트림에 이벤트를 게시 할 수 있습니다.</p>
<p><code>apply()</code>과 적용된 이벤트는 모델 <code>commit()</code> 방식에 전화할 때까지 큐레이션됩니다. 적용된대로 이벤트를 파견하려면 <code>autoCommit</code> 속성을 <code>true</code>로 설정하십시오.</p>
<pre data-lang="typescript"><code>export class Hero extends AggregateRoot {
  constructor(private id: string) {
    super();
    this.autoCommit = true;
  }
}</code></pre>
<p>이벤트 게시자를 기존 객체보다 클래스에 병합하려면 <code>EventPublisher#mergeClassContext</code> 메소드를 사용하십시오.</p>
<pre data-lang="typescript"><code>const HeroModel = this.publisher.mergeClassContext(Hero);
const hero = new HeroModel('id'); // &lt;-- HeroModel is a class</code></pre>
<p><code>HeroModel</code> 클래스의 모든 인스턴스는 이제 <code>mergeObjectContext()</code> 메소드를 호출하지 않고 이벤트를 게시 할 수 있습니다.</p>
<p><code>@nestjs/cqrs</code> 12.1의 모델 <code>commit()</code>, <code>publish()</code> 및 <code>publishAll()</code>는 이벤트 버스가 반환되는지, 어떤 이벤트 게시자 반환. 기본값 in-memory publisher는 이벤트 핸들러를 기다릴 수 없기 때문에 아무것도 반환합니다. 비동기 출판사와 같은 메시지 브로커에 쓰기, <code>await hero.commit()</code> 그것을 기다리고 실패 때.</p>
<p>모든 3은 또한 파견자 컨텍스트를 받아, 이벤트 발행인이 모델의 장소에 도착합니다. 명령 핸들러는 이 방법을 전달할 수 있습니다. 게시자에 대해 다음과 같이 쓰십시오.</p>
<pre data-lang="typescript"><code>await hero.commit({ transaction: tx });</code></pre>
<p><code>commit()</code>은 게시자가 기다리지 않고 이벤트 버스에 손을 잡고 동시에 모델의 이벤트를 명확하게하므로 다시 두 번 동일한 이벤트를 게시하지 마십시오. <code>commit()</code>이 실패한 경우, 다시 롤하고 새로 로드된 모델과 다시 명령을 실행합니다.</p>
<h2 id="flexible-aggregate-roots">유연한 골재 뿌리</h2>
<p><code>AggregateRoot</code> 클래스는 도메인 모델에 이벤트 구동 기능을 추가 할 수 있는 기본 클래스입니다. 그러나, 이 접근법은 <code>AggregateRoot</code>을 직접 확장하기 위해 도메인 엔티티티티가 이미 설치된 엔티티티 상속 계층 (예 : <code>Monster</code> 또는 <code>Vehicle</code>과 같은 기본 <code>Entity</code> 클래스 또는 도메인 별 기본 클래스)가 있다면 제한 될 수 있습니다.</p>
<p>더 융통성을 위해, <code>@nestjs/cqrs</code> 포장은 집계 뿌리를 실행하는 3개의 접근법을 지원합니다:</p>
<p><strong>접근 1: 전통 (클래스 인허가)</strong></p>
<p>이것은 이전 예에서 보이는 표준 접근법입니다. 그것은 간단한 시나리오와 그린 필드 프로젝트에 잘 작동합니다.</p>
<pre data-lang="typescript"><code>export class Hero extends AggregateRoot {
  constructor(private id: string) {
    super();
  }

  killEnemy(enemyId: string) {
    this.apply(new HeroKilledDragonEvent(this.id, enemyId));
  }
}</code></pre>
<p><strong>접근 2: Mixin (현재 계층을 위해)</strong></p>
<p>이미 기본 클래스가 있고 <code>AggregateRoot</code>을 직접 확장 할 수 없다면 <code>WithAggregateRoot&lt;EventBase, TBase&gt;()</code> Mixin 기능을 사용하십시오. 기존 기본 클래스에 넣는 루트 동작을 적용합니다.</p>
<pre data-lang='typescript title="dragon.model.ts"'><code>abstract class Monster {
  constructor(protected readonly id: string) {}
  abstract roar(): void;
}

export class Dragon extends WithAggregateRoot(Monster) {
  roar(): void {
    console.log('Roarrrr!');
  }

  die(): void {
    this.roar();
    this.apply(new DragonDiedEvent(this.id)); // Provided by the mixin
  }
}</code></pre>
<pre data-lang='javascript title="dragon.model.js"'><code>class Monster {
  constructor(id) {
    this.id = id;
  }
}

export class Dragon extends WithAggregateRoot(Monster) {
  roar() {
    console.log('Roarrrr!');
  }

  die() {
    this.roar();
    this.apply(new DragonDiedEvent(this.id));
  }
}</code></pre>
<p><strong>Approach 3 : 사용자 정의 구현</strong></p>
<p>최대 제어를 위해, 또는 당신의 도메인 층을 완전하게 기구 가성비를 지키는 것은, <code>IAggregateRoot</code> 공용영역을 직접 실행합니다:</p>
<pre data-lang="typescript"><code>export class CustomEntity implements IAggregateRoot {
  autoCommit = false;
  private events: IEvent[] = [];

  getUncommittedEvents() {
    return this.events;
  }

  publish(event: IEvent, dispatcherContext?: unknown) {
    // custom logic
  }

  publishAll(events: IEvent[], dispatcherContext?: unknown) {
    // custom logic
  }

  commit(dispatcherContext?: unknown) {
    // custom logic, such as:
    // return this.publishAll(this.events.splice(0), dispatcherContext);
  }

  uncommit() {
    // custom logic
  }

  apply(event: IEvent) {
    this.events.push(event);
  }

  loadFromHistory(history: IEvent[]) {
    // custom logic
  }
}</code></pre>
<p><code>IAggregateRoot</code> 인터페이스를 구현하는 모든 객체를 수용하는 <code>EventPublisher</code>과 함께 작동합니다. <code>@nestjs/cqrs</code> 12.1, <code>mergeObjectContext()</code> 및 <code>mergeClassContext()</code>의 경우 모델 <code>publish()</code> 및 <code>publishAll()</code> 방법을 제공합니다. <code>commit()</code>은 <code>publishAll()</code>에 전달하여 디스패시터 컨텍스트를 지원합니다. 매개 변수는 선택 사항입니다. 그 방법도 아무것도 반환하지 않고 구현, 여전히 인터페이스를 만족.</p>
<h2 id="manual-event-publishing">수동 이벤트 게시 설명.</h2>
<p>모델로 이동하지 않고 이벤트를 게시하려면 <code>EventBus#publish()</code> 메소드를 직접 호출하십시오.</p>
<pre data-lang="typescript"><code>this.eventBus.publish(new HeroKilledDragonEvent(heroId, dragonId));</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>EventBus</code>는 주입 가능한 클래스입니다.</p>
</blockquote>
<p>각 사건에는 다수 사건 핸들러가 있을 수 있습니다.</p>
<pre data-lang='typescript title="hero-killed-dragon.handler.ts"'><code>@EventsHandler(HeroKilledDragonEvent)
export class HeroKilledDragonHandler implements IEventHandler&lt;HeroKilledDragonEvent&gt; {
  constructor(private repository: HeroesRepository) {}

  handle(event: HeroKilledDragonEvent) {
    // Business logic
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Event Handlers는 전통적인 HTTP 요청 컨텍스트를 실행합니다.</p>
<ul>
<li>명령 핸들러에서 오류가 발생하면 내장 <a href="#/exception-filters">예외 필터</a>에 의해 여전히 붙잡을 수 있습니다.</li>
<li>이벤트 핸들러에 버려진 오류는 예외 필터에 의해 붙잡지 않을 수 있으므로 <code>try/catch</code> 블록을 사용하여 보상 이벤트를 트리거하거나 선택한 다른 접근법을 시키십시오. <a href="#/recipes/cqrs#sagas">↗ saga</a></li>
<li>명령 핸들러가 반환된 값은 여전히 HTTP 응답에서 클라이언트로 다시 보내질 수 있습니다.</li>
<li>Event Handlers는 HTTP 응답을 보낼 수 없습니다. 클라이언트에 정보를 보내려면 <a href="#/websockets/gateways">WebSockets</a>, 서버 상태 이벤트 또는 기타 메커니즘을 사용하십시오. <a href="#/http/server-sent-events">↗ server-sent events</a></li>
</ul>
</blockquote>
<p>명령과 쿼리와 마찬가지로, <code>HeroKilledDragonHandler</code>을 모듈에 공급하는 것과 같이 등록하십시오.</p>
<pre data-lang="typescript"><code>providers: [HeroKilledDragonHandler];</code></pre>
<h2 id="sagas">사가</h2>
<p>사가는 이벤트를 듣고 새로운 명령을 트리거 할 수 있는 긴 실행 과정입니다. 사가는 일반적으로 복잡한 워크플로우를 관리하기 위해 사용됩니다. 예를 들어, 사용자가 표시할 때, saga는 <code>UserRegisteredEvent</code>을 듣고 사용자에게 환영 이메일을 보내 줄 수 있습니다.</p>
<p>사가는 1..* 이벤트를 듣게 될 수 있습니다. <a href="https://github.com/ReactiveX/rxjs">RxJS</a> 라이브러리를 사용하면 필터, 맵, 포크 및 통합 이벤트 스트림을 사용하여 정교한 워크플로우를 구축할 수 있습니다. 각 saga는 명령 인스턴스를 방출 <code>Observable</code>을 반환합니다. 각 방출된 명령은 <code>CommandBus</code>에 의해 동시에 파견됩니다.</p>
<blockquote>
<p><strong>Hint</strong> Sagas는 메모리에서 실행됩니다. 재시작을 살아야 할 프로세스를 위해, 튼튼한 sagas를 참조하십시오. <a href="#/recipes/cqrs#durable-sagas">↗ Durable sagas</a></p>
</blockquote>
<p><code>HeroKilledDragonEvent</code>을 듣고 <code>DropAncientItemCommand</code> 명령을 파견하는 사가를 만들 수 있습니다.</p>
<pre data-lang='typescript title="heroes-game.saga.ts"'><code>@Injectable()
export class HeroesGameSagas {
  @Saga()
  dragonKilled = (events$: Observable&lt;any&gt;): Observable&lt;ICommand&gt; =&gt; {
    return events$.pipe(
      ofType(HeroKilledDragonEvent),
      map((event) =&gt; new DropAncientItemCommand(event.heroId, fakeItemID)),
    );
  }
}</code></pre>
<pre data-lang='javascript title="heroes-game.saga.js"'><code>@Injectable()
export class HeroesGameSagas {
  @Saga()
  dragonKilled = (events$) =&gt; {
    return events$.pipe(
      ofType(HeroKilledDragonEvent),
      map((event) =&gt; new DropAncientItemCommand(event.heroId, fakeItemID)),
    );
  }
}</code></pre>
<blockquote>
<p><code>ofType</code> 연산자와 <code>@Saga()</code> 데코레이터는 <code>@nestjs/cqrs</code> 패키지에서 내보내기됩니다.</p>
</blockquote>
<p><code>@Saga()</code> 데코레이터는 사가로 속성을 표시합니다. <code>events$</code> 인수는 모든 이벤트의 <code>Observable</code> 스트림입니다. <code>ofType</code> 연산자는 지정된 이벤트 유형에 의해 스트림을 필터링하고, <code>map</code> 연산자는 각 이벤트를 새로운 명령 인스턴스로 맵합니다.</p>
<p>이 예에서, 각 <code>HeroKilledDragonEvent</code>는 <code>DropAncientItemCommand</code> 명령으로 맵핑되어 <code>CommandBus</code>가 자동으로 파견됩니다.</p>
<p>쿼리, 명령 및 이벤트 핸들러와 마찬가지로, 모듈의 프로바이더로 <code>HeroesGameSagas</code>을 등록하십시오.</p>
<pre data-lang="typescript"><code>providers: [HeroesGameSagas];</code></pre>
<h2 id="durable-sagas">내구성 sagas</h2>
<p>사가와 이벤트 핸들러는 메모리에서 실행됩니다. 프로세스가 이벤트와 명령 사이에 중지하면 사가 파견을 하게 됩니다. 명령은 결코 파견되지 않습니다. 주문 후 지불을 기다리는 것과 같은 여러 이벤트를 결합 한 사가를 결합하고 시간 이후에 포기하고 다시 시작을 본 이벤트를 잃습니다. 해당 목록의 거래가 끝난 후 바로 게시된 이벤트는 여전히 그에 도달합니다.</p>
<p>프로세스가 재시작 및 배포를 살아야 할 때, 이벤트 시작 및 신호가 대신 내구성 있는 워크플로를 해보자. <code>@nestjs/workflows/cqrs</code> 항목 포인트 맵 이벤트를 워크플로우로 변환하므로 코드를 실행 명령 및 게시 이벤트를 유지하십시오. <a href="#/reliability/workflows">↗ durable workflow</a></p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/workflows</code></pre>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { WorkflowsModule } from '@nestjs/workflows';
import { WorkflowsCqrsModule } from '@nestjs/workflows/cqrs';

@Module({
  imports: [CqrsModule.forRoot(), WorkflowsModule.forRoot(), WorkflowsCqrsModule],
  providers: [PlaceOrderHandler, OrderFulfilmentWorkflow],
})
export class AppModule {}</code></pre>
<p>저장을 등록할 때까지 <code>WorkflowsModule</code>은 메모리에서 워크플로우를 유지한다. <code>NODE_ENV=production</code>로, 저장이 등록되거나 <code>allowInMemoryStorage: true</code>가 설정되지 않는 대신 시작하지 못합니다. PostgreSQL 또는 MySQL에서, 패키지의 <code>PostgresWorkflowStore</code> 또는 <code>MySqlWorkflowStore</code>를 프로바이더로 등록하고, 데이터베이스 클라이언트에서 이미 사용중인 데이터베이스 클라이언트에서 작업 흐름을 유지하면서 데이터베이스에서 작업 흐름을 유지할 수 있습니다. 작업 흐름은 데이터베이스에서 라이브하며, 시작 및 신호는 트랜잭션에 참여할 수 있습니다. <a href="#/reliability/workflows#keep-workflows-in-your-database">↗ Keep workflows in your database</a></p>
<p><code>@StartOn()</code>은 이벤트가 게시될 때 워크플로를 시작하고 <code>@SignalOn()</code>는 다른 것을 기다리는 인스턴스를 깨어냅니다.</p>
<pre data-lang='typescript title="order-fulfilment.workflow.ts"'><code>@Workflow('order-fulfilment')
@StartOn(OrderPlacedEvent, {
  id: (event) =&gt; \`order-\${event.order.id}\`,
  input: (event) =&gt; event.order,
})
@SignalOn(OrderDeliveredEvent, {
  signal: shipmentDelivered,
  key: (event) =&gt; event.delivery.reference,
})
export class OrderFulfilmentWorkflow implements WorkflowRunner&lt;Order, FulfilmentResult&gt; {
  constructor(private readonly commandBus: CommandBus) {}

  async run(ctx: WorkflowContext, order: Order): Promise&lt;FulfilmentResult&gt; {
    const charge = await ctx.step('charge-payment', ({ idempotencyKey }) =&gt;
      this.commandBus.execute(new ChargePaymentCommand(order, idempotencyKey)),
    );

    const delivery = await ctx.waitForSignal('await-delivery', shipmentDelivered, {
      key: order.id,
      timeout: '3d',
    });
    // ...
  }
}</code></pre>
<p>명령 핸들러는 <code>publish()</code>, CQRS의 파견자 컨텍스트의 두 번째 인수로 트랜잭션을 전달합니다. 작업 흐름은 그 거래에서 생성되므로 주문이 저장 된 경우만 존재합니다.</p>
<pre data-lang='typescript title="place-order.handler.ts"'><code>return this.db.transaction(async (tx) =&gt; {
  await tx.insert(orders).values(order);
  await this.eventBus.publish(new OrderPlacedEvent(order), { transaction: tx });
  return order;
});</code></pre>
<p>집회의 이벤트는 같은 방법을 이동합니다. <code>@nestjs/cqrs</code> 12.1의 경우, 같은 콜백에서 집단 <code>commit()</code>에 거래를 전달하고, 이를 기다립니다: 작업 흐름이 시작되고 신호되면 해결합니다.</p>
<pre data-lang="typescript"><code>await order.commit({ transaction: tx });</code></pre>
<p>작업 흐름의 상태는 데이터베이스에 살고 있으므로 재시작 및 배포를 능가합니다. 완료 단계는 다시 실행하지 않고 프로세스가 동일한 idempotency 키와 다시 실행하여, 이는 지불 프로바이더에게 명령을 손으로. 반복된 이벤트는 인스턴스를 처음 시작한다. 이벤트 핸들러와 sagas는 여전히 모든 이벤트를받습니다. 워크플로우 후에. CQRS와 함께 튼튼한 워크플로를 참조하여 출판, 집계의 각 방법의 보증을 제공합니다. <a href="#/reliability/workflows#with-cqrs">↗ Durable workflows with CQRS</a></p>
<h2 id="unhandled-exceptions">Unhandled 예외</h2>
<p>Event Handlers는 비동기적으로 실행되므로, 항상 의도적인 상태로 진입하여 애플리케이션을 방지하기 위해 예외를 처리해야 합니다. 예외가 처리되지 않는 경우 <code>EventBus</code> 로그를 <code>UnhandledExceptionInfo</code> 객체를 생성하고 <code>UnhandledExceptionBus</code> 스트림에 밀어줍니다. sagas에 의해 던져지고 명령 핸들러가 sagas 파견 명령을 실행하여 예외에 동일하게 적용됩니다. <code>UnhandledExceptionBus</code>는 <code>Observable</code>입니다. 즉, 별도의 예외를 처리하기 위해 가입할 수 있습니다. <code>rethrowUnhandled</code> 옵션이 <code>true</code>로 설정되면, 이러한 예외는 <code>UnhandledExceptionBus</code>에 게시 된 대신 재화됩니다.</p>
<pre data-lang="typescript"><code>private destroy$ = new Subject&lt;void&gt;();

constructor(private unhandledExceptionsBus: UnhandledExceptionBus) {
  this.unhandledExceptionsBus
    .pipe(takeUntil(this.destroy$))
    .subscribe((exceptionInfo) =&gt; {
      // Handle exception here
      // e.g. send it to external service, terminate process, or publish a new event
    });
}

onModuleDestroy() {
  this.destroy$.next();
  this.destroy$.complete();
}</code></pre>
<p>특정 예외 유형만 처리하려면 <code>UnhandledExceptionBus.ofType()</code> 연산자를 사용하여 <code>instanceof</code>과 예외 필터링:</p>
<pre data-lang="typescript"><code>this.unhandledExceptionsBus
  .pipe(
    takeUntil(this.destroy$),
    UnhandledExceptionBus.ofType(TransactionNotAllowedException),
  )
  .subscribe((exceptionInfo) =&gt; {
    // Handle exception here
  });</code></pre>
<p>다음은 <code>TransactionNotAllowedException</code>의 인스턴스만 구독자가 됩니다.</p>
<p><code>UnhandledExceptionInfo</code> 객체는 다음과 같은 속성을 포함합니다:</p>
<pre data-lang="typescript"><code>export interface UnhandledExceptionInfo&lt;
  Cause = IEvent | ICommand,
  Exception = any,
&gt; {
  /**
   * The exception that was thrown.
   */
  exception: Exception;
  /**
   * The cause of the exception (event or command reference).
   */
  cause: Cause;
}</code></pre>
<p>Unless <code>rethrowUnhandled</code>은 설정되지 않고, 스트림이 기본으로 중지를 던지는 saga는: 오류가 출판되고 로그를 기록하고, saga는 나중에 이벤트를 무시합니다. 사가의 스트림에 다시 대신, <code>sagaErrorStrategy</code> 옵션 <code>'resubscribe'</code>을 설정:</p>
<pre data-lang="typescript"><code>CqrsModule.forRoot({ sagaErrorStrategy: 'resubscribe' });</code></pre>
<p>첫 번째 구독은 100m 후 발생하며 30초까지 각 오류가 있는 지연이 두 배로 발생했습니다. 오류가 이전 후 1 분 이상 걸리는 경우 100m에서 다시 시작합니다. 성공적인 이벤트는 다시 재설정하지 않습니다. 사가 대기 중 발표 된 이벤트는 놓고, <code>startWith</code>과 같은 구독에 방출되는 연산자는 모든 구독에 다시 실행합니다. <code>rethrowUnhandled</code> 세트로 오류가 재발견되지 않고 saga는 재발견되지 않습니다.</p>
<p>전략 중 하나로서, 여전히 사가 내의 비행에서 (예를 들어, <code>delay</code> 또는 비동기 <code>mergeMap</code>)에서 대기는보고하지 않고 떨어졌다. 다른 사람들에게 영향을 미치는 한 나쁜 이벤트를 유지하기 위해 내부 <code>mergeMap</code> 내부 이벤트 당 오류를 잡아 :</p>
<pre data-lang="typescript"><code>@Saga()
dragonKilled = (events$: Observable&lt;any&gt;): Observable&lt;ICommand&gt; =&gt; {
  return events$.pipe(
    ofType(HeroKilledDragonEvent),
    mergeMap((event) =&gt;
      of(event).pipe(
        map((event) =&gt; new DropAncientItemCommand(event.heroId, fakeItemID)),
        catchError((error) =&gt; {
          // Handle the error for this event only
          return EMPTY;
        }),
      ),
    ),
  );
}</code></pre>
<h2 id="subscribing-to-all-events">모든 행사에 대해</h2>
<p><code>CommandBus</code>, <code>QueryBus</code>, <code>EventBus</code>는 모든 관찰 가능. 이 수단은 전체 스트림을 구독 할 수 있으며 예를 들어 모든 이벤트를 처리 할 수 있습니다. 콘솔에 로그인하거나 이벤트 저장소에 저장하십시오.</p>
<pre data-lang="typescript"><code>private destroy$ = new Subject&lt;void&gt;();

constructor(private eventBus: EventBus) {
  this.eventBus
    .pipe(takeUntil(this.destroy$))
    .subscribe((event) =&gt; {
      // Save events to database
    });
}

onModuleDestroy() {
  this.destroy$.next();
  this.destroy$.complete();
}</code></pre>
<h2 id="request-scoping">견적 요청</h2>
<p>다른 프로그래밍 언어에서 온 경우, Nest에서 놀랄 수 있습니다. 대부분의 것들은 수신 요청에 따라 공유됩니다. 데이터베이스에 연결 풀, 글로벌 상태와 단일 톤 서비스, 그리고 더 많은. Node.js는 요청/response 멀티 스레드 무인 모델을 따르지 않습니다. 각 요청이 분리된 스레드로 처리됩니다. 단 하나톤 인스턴스를 사용하는 결과가 귀하의 애플리케이션에 안전합니다.</p>
<p>그러나 핸들러의 요청 기반 수명이 바람직하다는 점은 GraphQL 애플리케이션, 요청 추적, 또는 멀티텐시브에서 per-request 캐싱과 같은 바람직하다. <a href="#/fundamentals/injection-scopes">주입 범위</a> 장을 참조하여 범위를 제어하는 방법을 배우십시오.</p>
<p>CQRS와 함께 요청된 프로바이더를 사용하여 <code>CommandBus</code>, <code>QueryBus</code>, <code>EventBus</code>가 단일톤이기 때문에 복잡할 수 있습니다. <code>@nestjs/cqrs</code> 패키지는 각 처리 명령, 쿼리, 또는 이벤트에 대한 요청-경쟁 핸들러의 새로운 인스턴스를 자동으로 생성하여이 기능을 처리합니다.</p>
<p>핸들러 요청을 만들기 위해, 중:</p>
<ol>
<li>요청시의 프로바이더에 따라.</li>
<li><code>@CommandHandler()</code>, <code>@QueryHandler()</code> 또는 <code>@EventsHandler()</code> 데코레이터에서 <code>REQUEST</code>에 해당 범위를 정확하게 설정 :</li>
</ol>
<pre data-lang="typescript"><code>@CommandHandler(KillDragonCommand, {
  scope: Scope.REQUEST,
})
export class KillDragonHandler {
  // Implementation here
}</code></pre>
<p>요청경우 프로바이더로 요청전환을 거부하려면 <code>@Inject(REQUEST)</code> 데코레이터를 사용하십시오 (<code>REQUEST</code>는 <code>@nestjs/core</code>). CQRS에서는, 그러나, 요청 페이로드는 상황에 따라 달라집니다. 그것은 HTTP 요청, 예약 된 작업 또는 명령을 트리거하는 다른 작업 일 수 있습니다.</p>
<p>페이로드는 <code>AsyncContext</code> (<code>@nestjs/cqrs</code>에서 내보내기) 또는 확장 된 클래스의 인스턴스이어야합니다. 요청 상황에 따라 행동하고 요청 수명주기를 통해 접근 할 수 있는 데이터를 보유합니다.</p>
<pre data-lang="typescript"><code>import { AsyncContext } from '@nestjs/cqrs';

export class MyRequest extends AsyncContext {
  constructor(public readonly user: User) {
    super();
  }
}</code></pre>
<p>명령을 실행할 때, <code>CommandBus#execute()</code> 메소드에 두 번째 인수로 사용자 지정 요청 컨텍스트를 전달합니다.</p>
<pre data-lang="typescript"><code>const myRequest = new MyRequest(user);
await this.commandBus.execute(
  new KillDragonCommand(heroId, killDragonDto.dragonId),
  myRequest,
);</code></pre>
<p><code>MyRequest</code> 인스턴스를 <code>REQUEST</code> 프로바이더로 지정 핸들러에 사용할 수 있게 합니다.</p>
<pre data-lang="typescript"><code>@CommandHandler(KillDragonCommand, {
  scope: Scope.REQUEST,
})
export class KillDragonHandler {
  constructor(
    @Inject(REQUEST) private request: MyRequest, // Inject the request context
  ) {}

  // Handler implementation here
}</code></pre>
<p>쿼리는 같은 방법을 작동:</p>
<pre data-lang="typescript"><code>const myRequest = new MyRequest(user);
const hero = await this.queryBus.execute(new GetHeroQuery(heroId), myRequest);</code></pre>
<p>그리고 쿼리 핸들러에서:</p>
<pre data-lang="typescript"><code>@QueryHandler(GetHeroQuery, {
  scope: Scope.REQUEST,
})
export class GetHeroHandler {
  constructor(
    @Inject(REQUEST) private request: MyRequest, // Inject the request context
  ) {}

  // Handler implementation here
}</code></pre>
<p>이벤트에 대해 <code>EventBus#publish()</code>에 요청 컨텍스트를 전달할 수 있지만, 이것은 덜 일반적입니다. 대신 <code>EventPublisher</code>를 사용하여 요청 컨텍스트에 모델에 결합하십시오.</p>
<pre data-lang="typescript"><code>const hero = this.publisher.mergeObjectContext(
  await this.repository.findOneById(+heroId),
  this.request, // Inject the request context here
);</code></pre>
<p>이 이벤트를 처리하는 요청-scoped 이벤트 핸들러는 요청 상황에 접근할 수 있습니다.</p>
<p>사가는 항상 단 하나톤으로 긴 실행 프로세스를 관리하기 때문에 (비 싱글톤 프로바이더에 사가 등록 예외를 던집니다). 그러나, 당신은 이벤트 객체의 요청 맥락을 검색 할 수 있습니다:</p>
<pre data-lang="typescript"><code>@Saga()
dragonKilled = (events$: Observable&lt;any&gt;): Observable&lt;ICommand&gt; =&gt; {
  return events$.pipe(
    ofType(HeroKilledDragonEvent),
    map((event) =&gt; {
      const request = AsyncContext.of(event); // Retrieve the request context
      const command = new DropAncientItemCommand(event.heroId, fakeItemID);

      AsyncContext.merge(request, command); // Merge the request context into the command
      return command;
    }),
  );
}</code></pre>
<p>또는, <code>request.attachTo(command)</code> 메소드를 호출하여 요청 상황에 맞는 명령을 지정합니다.</p>
<h2 id="example">예제</h2>
<p>작업 예는 Nest cqrs-example 저장소에서 사용할 수 있습니다. <a href="https://github.com/kamilmysliwiec/nest-cqrs-example">↗ nest-cqrs-example repository</a></p>
`,
  en: `<p>The flow of simple <a href="https://en.wikipedia.org/wiki/Create,_read,_update_and_delete">CRUD</a> (Create, Read, Update and Delete) applications can be described as follows:</p>
<ol>
<li>The controllers layer handles HTTP requests and delegates tasks to the services layer.</li>
<li>The services layer is where most of the business logic lives.</li>
<li>Services use repositories or DAOs to change and persist entities.</li>
<li>Entities act as containers for values, with setters and getters.</li>
</ol>
<p>While this pattern is usually sufficient for small and medium-sized applications, it may not be the best choice for larger, more complex ones. In such cases, the <strong>CQRS</strong> (Command and Query Responsibility Segregation) model may be more appropriate and scalable, depending on the application's requirements. Benefits of this model include:</p>
<ul>
<li><strong>Separation of concerns</strong>. Read and write operations are handled by separate models.</li>
<li><strong>Scalability</strong>. Read and write operations can be scaled independently.</li>
<li><strong>Flexibility</strong>. Reads and writes can use different data stores.</li>
<li><strong>Performance</strong>. Each data store can be optimized for its workload (reads or writes).</li>
</ul>
<p>To support this model, Nest provides a lightweight <a href="https://github.com/nestjs/cqrs">CQRS module</a>. This chapter describes how to use it.</p>
<h2 id="installation">Installation</h2>
<p>First, install the required package:</p>
<pre data-lang="bash"><code>$ npm install --save @nestjs/cqrs</code></pre>
<p>Once the installation is complete, open the root module of your application (usually <code>AppModule</code>) and import <code>CqrsModule.forRoot()</code>:</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';

@Module({
  imports: [CqrsModule.forRoot()],
})
export class AppModule {}</code></pre>
<p><code>forRoot()</code> accepts an optional configuration object. To provide the options asynchronously (e.g., from a configuration service), use <code>CqrsModule.forRootAsync()</code> instead. The following options are available:</p>
<table>
<thead>
<tr>
<th>Attribute</th>
<th>Description</th>
<th>Default</th>
</tr>
</thead>
<tbody><tr>
<td><code>commandPublisher</code></td>
<td>The publisher responsible for dispatching commands to the system.</td>
<td><code>DefaultCommandPubSub</code></td>
</tr>
<tr>
<td><code>eventPublisher</code></td>
<td>The publisher used to publish events, allowing them to be broadcasted or processed.</td>
<td><code>DefaultPubSub</code></td>
</tr>
<tr>
<td><code>queryPublisher</code></td>
<td>The publisher used for publishing queries, which can trigger data retrieval operations.</td>
<td><code>DefaultQueryPubSub</code></td>
</tr>
<tr>
<td><code>unhandledExceptionPublisher</code></td>
<td>The publisher used to publish unhandled exceptions to the <code>UnhandledExceptionBus</code>.</td>
<td><code>DefaultUnhandledExceptionPubSub</code></td>
</tr>
<tr>
<td><code>eventIdProvider</code></td>
<td>Service that retrieves unique event IDs from event instances.</td>
<td><code>DefaultEventIdProvider</code></td>
</tr>
<tr>
<td><code>rethrowUnhandled</code></td>
<td>Whether exceptions thrown by event handlers and sagas are rethrown instead of being published to the <code>UnhandledExceptionBus</code>.</td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>sagaErrorStrategy</code></td>
<td>What a saga does after its stream throws: <code>'complete'</code> stops it, <code>'resubscribe'</code> subscribes to it again.</td>
<td><code>'complete'</code></td>
</tr>
</tbody></table>
<h2 id="commands">Commands</h2>
<p>Commands change the application state. They should be task-based rather than data-centric. When a command is dispatched, it is handled by a corresponding <strong>command handler</strong>, which is responsible for updating the application state.</p>
<pre data-lang='typescript title="heroes-game.service.ts"'><code>@Injectable()
export class HeroesGameService {
  constructor(private commandBus: CommandBus) {}

  async killDragon(heroId: string, killDragonDto: KillDragonDto) {
    return this.commandBus.execute(
      new KillDragonCommand(heroId, killDragonDto.dragonId)
    );
  }
}</code></pre>
<pre data-lang='javascript title="heroes-game.service.js"'><code>@Injectable()
@Dependencies(CommandBus)
export class HeroesGameService {
  constructor(commandBus) {
    this.commandBus = commandBus;
  }

  async killDragon(heroId, killDragonDto) {
    return this.commandBus.execute(
      new KillDragonCommand(heroId, killDragonDto.dragonId)
    );
  }
}</code></pre>
<p>The code above instantiates the <code>KillDragonCommand</code> class and passes it to the <code>execute()</code> method of the <code>CommandBus</code>. Here is the command class:</p>
<pre data-lang='typescript title="kill-dragon.command.ts"'><code>export class KillDragonCommand extends Command&lt;{
  actionId: string // This type represents the command execution result
}&gt; {
  constructor(
    public readonly heroId: string,
    public readonly dragonId: string,
  ) {
    super();
  }
}</code></pre>
<pre data-lang='javascript title="kill-dragon.command.js"'><code>export class KillDragonCommand extends Command {
  constructor(heroId, dragonId) {
    super();
    this.heroId = heroId;
    this.dragonId = dragonId;
  }
}</code></pre>
<p>The <code>KillDragonCommand</code> class extends the <code>Command</code> class, a utility class exported from the <code>@nestjs/cqrs</code> package that lets you define the command's return type. In this case, the return type is an object with an <code>actionId</code> property. Whenever the <code>KillDragonCommand</code> command is dispatched, the return type of the <code>CommandBus#execute()</code> method is inferred as <code>Promise&lt;{ actionId: string }&gt;</code>. This is useful when the command handler returns data to the caller.</p>
<blockquote>
<p><strong>Hint</strong> Extending the <code>Command</code> class is optional. You only need it to define the command's return type.</p>
</blockquote>
<p>The <code>CommandBus</code> represents a <strong>stream</strong> of commands. It dispatches commands to the appropriate handlers. The <code>execute()</code> method returns a promise that resolves to the value returned by the handler.</p>
<p>Let's create a handler for the <code>KillDragonCommand</code> command.</p>
<pre data-lang='typescript title="kill-dragon.handler.ts"'><code>@CommandHandler(KillDragonCommand)
export class KillDragonHandler implements ICommandHandler&lt;KillDragonCommand&gt; {
  constructor(private repository: HeroesRepository) {}

  async execute(command: KillDragonCommand) {
    const { heroId, dragonId } = command;
    const hero = this.repository.findOneById(+heroId);

    hero.killEnemy(dragonId);
    await this.repository.persist(hero);

    // "ICommandHandler&lt;KillDragonCommand&gt;" forces you to return a value that matches the command's return type
    return {
      actionId: crypto.randomUUID(), // This value will be returned to the caller
    }
  }
}</code></pre>
<pre data-lang='javascript title="kill-dragon.handler.js"'><code>@CommandHandler(KillDragonCommand)
@Dependencies(HeroesRepository)
export class KillDragonHandler {
  constructor(repository) {
    this.repository = repository;
  }

  async execute(command) {
    const { heroId, dragonId } = command;
    const hero = this.repository.findOneById(+heroId);

    hero.killEnemy(dragonId);
    await this.repository.persist(hero);

    // "ICommandHandler&lt;KillDragonCommand&gt;" forces you to return a value that matches the command's return type
    return {
      actionId: crypto.randomUUID(), // This value will be returned to the caller
    }
  }
}</code></pre>
<p>This handler retrieves the <code>Hero</code> entity from the repository, calls its <code>killEnemy()</code> method, and then persists the changes. The <code>KillDragonHandler</code> class implements the <code>ICommandHandler</code> interface, which requires an <code>execute()</code> method. The <code>execute()</code> method receives the command object as an argument.</p>
<p><code>ICommandHandler&lt;KillDragonCommand&gt;</code> requires <code>execute()</code> to return a value that matches the command's return type (here, an object with an <code>actionId</code> property). This only applies to commands that extend the <code>Command</code> class. For other commands, the return type isn't constrained.</p>
<p>Finally, register the <code>KillDragonHandler</code> as a provider in a module:</p>
<pre data-lang="typescript"><code>providers: [KillDragonHandler];</code></pre>
<h2 id="queries">Queries</h2>
<p>Queries retrieve data from the application state. They should be data-centric rather than task-based. When a query is dispatched, it is handled by a corresponding <strong>query handler</strong>, which is responsible for retrieving the data.</p>
<p>The <code>QueryBus</code> follows the same pattern as the <code>CommandBus</code>. Query handlers implement the <code>IQueryHandler</code> interface and are annotated with the <code>@QueryHandler()</code> decorator. Start with the query class:</p>
<pre data-lang="typescript"><code>export class GetHeroQuery extends Query&lt;Hero&gt; {
  constructor(public readonly heroId: string) {
    super();
  }
}</code></pre>
<p>Like the <code>Command</code> class, the <code>Query</code> class is a utility class exported from the <code>@nestjs/cqrs</code> package that lets you define the query's return type. In this case, the return type is a <code>Hero</code> object. Whenever the <code>GetHeroQuery</code> query is dispatched, the return type of the <code>QueryBus#execute()</code> method is inferred as <code>Promise&lt;Hero&gt;</code>.</p>
<p>To retrieve the hero, create a query handler:</p>
<pre data-lang='typescript title="get-hero.handler.ts"'><code>@QueryHandler(GetHeroQuery)
export class GetHeroHandler implements IQueryHandler&lt;GetHeroQuery&gt; {
  constructor(private repository: HeroesRepository) {}

  async execute(query: GetHeroQuery) {
    return this.repository.findOneById(query.heroId);
  }
}</code></pre>
<pre data-lang='javascript title="get-hero.handler.js"'><code>@QueryHandler(GetHeroQuery)
@Dependencies(HeroesRepository)
export class GetHeroHandler {
  constructor(repository) {
    this.repository = repository;
  }

  async execute(query) {
    return this.repository.findOneById(query.heroId);
  }
}</code></pre>
<p>The <code>GetHeroHandler</code> class implements the <code>IQueryHandler</code> interface, which requires an <code>execute()</code> method. The <code>execute()</code> method receives the query object as an argument and must return data that matches the query's return type (in this case, a <code>Hero</code> object).</p>
<p>Finally, register the <code>GetHeroHandler</code> as a provider in a module:</p>
<pre data-lang="typescript"><code>providers: [GetHeroHandler];</code></pre>
<p>To dispatch the query, use the <code>QueryBus</code>:</p>
<pre data-lang="typescript"><code>const hero = await this.queryBus.execute(new GetHeroQuery(heroId)); // "hero" will be auto-inferred as "Hero" type</code></pre>
<h2 id="events">Events</h2>
<p>Events notify other parts of the application about changes in the application state. They are dispatched by <strong>models</strong> or directly through the <code>EventBus</code>. When an event is dispatched, it is handled by the corresponding <strong>event handlers</strong>, which can, for example, update the read model.</p>
<p>For demonstration purposes, let's create an event class:</p>
<pre data-lang='typescript title="hero-killed-dragon.event.ts"'><code>export class HeroKilledDragonEvent {
  constructor(
    public readonly heroId: string,
    public readonly dragonId: string,
  ) {}
}</code></pre>
<pre data-lang='javascript title="hero-killed-dragon.event.js"'><code>export class HeroKilledDragonEvent {
  constructor(heroId, dragonId) {
    this.heroId = heroId;
    this.dragonId = dragonId;
  }
}</code></pre>
<p>While you can dispatch events directly with the <code>EventBus.publish()</code> method, you can also dispatch them from the model. Let's update the <code>Hero</code> model to dispatch the <code>HeroKilledDragonEvent</code> event when the <code>killEnemy()</code> method is called.</p>
<pre data-lang='typescript title="hero.model.ts"'><code>export class Hero extends AggregateRoot {
  constructor(private id: string) {
    super();
  }

  killEnemy(enemyId: string) {
    // Business logic
    this.apply(new HeroKilledDragonEvent(this.id, enemyId));
  }
}</code></pre>
<pre data-lang='javascript title="hero.model.js"'><code>export class Hero extends AggregateRoot {
  constructor(id) {
    super();
    this.id = id;
  }

  killEnemy(enemyId) {
    // Business logic
    this.apply(new HeroKilledDragonEvent(this.id, enemyId));
  }
}</code></pre>
<p>The <code>apply()</code> method dispatches events. It accepts an event object as an argument. However, the model isn't aware of the <code>EventBus</code>, so you need to connect the two. The <code>EventPublisher</code> class does that:</p>
<pre data-lang='typescript title="kill-dragon.handler.ts"'><code>@CommandHandler(KillDragonCommand)
export class KillDragonHandler implements ICommandHandler&lt;KillDragonCommand&gt; {
  constructor(
    private repository: HeroesRepository,
    private publisher: EventPublisher,
  ) {}

  async execute(command: KillDragonCommand) {
    const { heroId, dragonId } = command;
    const hero = this.publisher.mergeObjectContext(
      await this.repository.findOneById(+heroId),
    );
    hero.killEnemy(dragonId);
    hero.commit();

    return {
      actionId: crypto.randomUUID(),
    };
  }
}</code></pre>
<pre data-lang='javascript title="kill-dragon.handler.js"'><code>@CommandHandler(KillDragonCommand)
@Dependencies(HeroesRepository, EventPublisher)
export class KillDragonHandler {
  constructor(repository, publisher) {
    this.repository = repository;
    this.publisher = publisher;
  }

  async execute(command) {
    const { heroId, dragonId } = command;
    const hero = this.publisher.mergeObjectContext(
      await this.repository.findOneById(+heroId),
    );
    hero.killEnemy(dragonId);
    hero.commit();

    return {
      actionId: crypto.randomUUID(),
    };
  }
}</code></pre>
<p>The <code>EventPublisher#mergeObjectContext</code> method merges the event publisher into the provided object. This object must implement the <code>IAggregateRoot</code> interface (or extend the <code>AggregateRoot</code> class). Once merged, the object can publish events to the event stream.</p>
<p>Events applied with <code>apply()</code> are queued until you call the model's <code>commit()</code> method, which dispatches all outstanding events. To dispatch events as soon as they are applied, set the <code>autoCommit</code> property to <code>true</code>:</p>
<pre data-lang="typescript"><code>export class Hero extends AggregateRoot {
  constructor(private id: string) {
    super();
    this.autoCommit = true;
  }
}</code></pre>
<p>To merge the event publisher into a class rather than into an existing object, use the <code>EventPublisher#mergeClassContext</code> method:</p>
<pre data-lang="typescript"><code>const HeroModel = this.publisher.mergeClassContext(Hero);
const hero = new HeroModel('id'); // &lt;-- HeroModel is a class</code></pre>
<p>Every instance of the <code>HeroModel</code> class can now publish events without calling the <code>mergeObjectContext()</code> method.</p>
<p>As of <code>@nestjs/cqrs</code> 12.1, a model's <code>commit()</code>, <code>publish()</code> and <code>publishAll()</code> return what the event bus returns, which is whatever the event publisher returns. The default in-memory publisher returns nothing, as it doesn't wait for the event handlers. With an asynchronous publisher, such as one that writes to a message broker, <code>await hero.commit()</code> waits for it and throws when it fails.</p>
<p>All three also accept a dispatcher context, which the event publisher receives in place of the model. A command handler can pass its transaction this way, for a publisher that writes through it:</p>
<pre data-lang="typescript"><code>await hero.commit({ transaction: tx });</code></pre>
<p><code>commit()</code> clears the model's events as soon as it hands them to the event bus, without waiting for the publisher, so calling it again never publishes the same events twice. If an awaited <code>commit()</code> fails, roll back and run the command again with a freshly loaded model.</p>
<h2 id="flexible-aggregate-roots">Flexible Aggregate Roots</h2>
<p>The <code>AggregateRoot</code> class is a base class that you can extend to add event-driven capabilities to your domain models. However, this approach requires domain entities to extend <code>AggregateRoot</code> directly, which can be a limitation if your application already has an established entity inheritance hierarchy (e.g., a base <code>Entity</code> class or domain-specific base classes such as <code>Monster</code> or <code>Vehicle</code>).</p>
<p>For more flexibility, the <code>@nestjs/cqrs</code> package supports three approaches to implementing aggregate roots:</p>
<p><strong>Approach 1: Traditional (Class Inheritance)</strong></p>
<p>This is the standard approach shown in the previous examples. It works well for simple scenarios and greenfield projects.</p>
<pre data-lang="typescript"><code>export class Hero extends AggregateRoot {
  constructor(private id: string) {
    super();
  }

  killEnemy(enemyId: string) {
    this.apply(new HeroKilledDragonEvent(this.id, enemyId));
  }
}</code></pre>
<p><strong>Approach 2: Mixin (For existing hierarchies)</strong></p>
<p>If you already have a base class and can't extend <code>AggregateRoot</code> directly, use the <code>WithAggregateRoot&lt;EventBase, TBase&gt;()</code> mixin function. It applies aggregate root behavior to any existing base class.</p>
<pre data-lang='typescript title="dragon.model.ts"'><code>abstract class Monster {
  constructor(protected readonly id: string) {}
  abstract roar(): void;
}

export class Dragon extends WithAggregateRoot(Monster) {
  roar(): void {
    console.log('Roarrrr!');
  }

  die(): void {
    this.roar();
    this.apply(new DragonDiedEvent(this.id)); // Provided by the mixin
  }
}</code></pre>
<pre data-lang='javascript title="dragon.model.js"'><code>class Monster {
  constructor(id) {
    this.id = id;
  }
}

export class Dragon extends WithAggregateRoot(Monster) {
  roar() {
    console.log('Roarrrr!');
  }

  die() {
    this.roar();
    this.apply(new DragonDiedEvent(this.id));
  }
}</code></pre>
<p><strong>Approach 3: Custom Implementation</strong></p>
<p>For maximum control, or to keep your domain layer completely framework-agnostic, implement the <code>IAggregateRoot</code> interface directly:</p>
<pre data-lang="typescript"><code>export class CustomEntity implements IAggregateRoot {
  autoCommit = false;
  private events: IEvent[] = [];

  getUncommittedEvents() {
    return this.events;
  }

  publish(event: IEvent, dispatcherContext?: unknown) {
    // custom logic
  }

  publishAll(events: IEvent[], dispatcherContext?: unknown) {
    // custom logic
  }

  commit(dispatcherContext?: unknown) {
    // custom logic, such as:
    // return this.publishAll(this.events.splice(0), dispatcherContext);
  }

  uncommit() {
    // custom logic
  }

  apply(event: IEvent) {
    this.events.push(event);
  }

  loadFromHistory(history: IEvent[]) {
    // custom logic
  }
}</code></pre>
<p>All three approaches work with <code>EventPublisher</code>, which accepts any object that implements the <code>IAggregateRoot</code> interface. As of <code>@nestjs/cqrs</code> 12.1, <code>mergeObjectContext()</code> and <code>mergeClassContext()</code> give the model <code>publish()</code> and <code>publishAll()</code> methods that pass a dispatcher context on to the event bus and return its result. A custom <code>commit()</code> supports the dispatcher context by passing it on to <code>publishAll()</code>. The parameters are optional: an implementation without them, whose methods return nothing, still satisfies the interface.</p>
<h2 id="manual-event-publishing">Manual event publishing</h2>
<p>To publish an event without going through a model, call the <code>EventBus#publish()</code> method directly:</p>
<pre data-lang="typescript"><code>this.eventBus.publish(new HeroKilledDragonEvent(heroId, dragonId));</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>EventBus</code> is an injectable class.</p>
</blockquote>
<p>Each event can have multiple <strong>event handlers</strong>.</p>
<pre data-lang='typescript title="hero-killed-dragon.handler.ts"'><code>@EventsHandler(HeroKilledDragonEvent)
export class HeroKilledDragonHandler implements IEventHandler&lt;HeroKilledDragonEvent&gt; {
  constructor(private repository: HeroesRepository) {}

  handle(event: HeroKilledDragonEvent) {
    // Business logic
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Event handlers run outside the traditional HTTP request context:</p>
<ul>
<li>Errors thrown in command handlers can still be caught by the built-in <a href="#/exception-filters">exception filters</a>.</li>
<li>Errors thrown in event handlers can't be caught by exception filters, so you have to handle them yourself: with a <code>try/catch</code> block, with a <a href="#/recipes/cqrs#sagas">saga</a> that triggers a compensating event, or with another approach of your choice.</li>
<li>The value returned by a command handler can still be sent back to the client in the HTTP response.</li>
<li>Event handlers can't send HTTP responses. To send information to the client, use <a href="#/websockets/gateways">WebSockets</a>, <a href="#/http/server-sent-events">server-sent events</a>, or another mechanism.</li>
</ul>
</blockquote>
<p>As with commands and queries, register the <code>HeroKilledDragonHandler</code> as a provider in a module:</p>
<pre data-lang="typescript"><code>providers: [HeroKilledDragonHandler];</code></pre>
<h2 id="sagas">Sagas</h2>
<p>A saga is a long-running process that listens to events and may trigger new commands. Sagas are typically used to manage complex workflows. For example, when a user signs up, a saga may listen to the <code>UserRegisteredEvent</code> and send the user a welcome email.</p>
<p>A single saga may listen for 1..* events. With the <a href="https://github.com/ReactiveX/rxjs">RxJS</a> library, you can filter, map, fork, and merge event streams to build sophisticated workflows. Each saga returns an <code>Observable</code> that emits command instances. Each emitted command is then dispatched <strong>asynchronously</strong> by the <code>CommandBus</code>.</p>
<blockquote>
<p><strong>Hint</strong> Sagas run in memory. For processes that must survive restarts, see <a href="#/recipes/cqrs#durable-sagas">Durable sagas</a>.</p>
</blockquote>
<p>Let's create a saga that listens to the <code>HeroKilledDragonEvent</code> and dispatches the <code>DropAncientItemCommand</code> command.</p>
<pre data-lang='typescript title="heroes-game.saga.ts"'><code>@Injectable()
export class HeroesGameSagas {
  @Saga()
  dragonKilled = (events$: Observable&lt;any&gt;): Observable&lt;ICommand&gt; =&gt; {
    return events$.pipe(
      ofType(HeroKilledDragonEvent),
      map((event) =&gt; new DropAncientItemCommand(event.heroId, fakeItemID)),
    );
  }
}</code></pre>
<pre data-lang='javascript title="heroes-game.saga.js"'><code>@Injectable()
export class HeroesGameSagas {
  @Saga()
  dragonKilled = (events$) =&gt; {
    return events$.pipe(
      ofType(HeroKilledDragonEvent),
      map((event) =&gt; new DropAncientItemCommand(event.heroId, fakeItemID)),
    );
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>ofType</code> operator and the <code>@Saga()</code> decorator are exported from the <code>@nestjs/cqrs</code> package.</p>
</blockquote>
<p>The <code>@Saga()</code> decorator marks the property as a saga. The <code>events$</code> argument is an <code>Observable</code> stream of all events. The <code>ofType</code> operator filters the stream by the specified event type, and the <code>map</code> operator maps each event to a new command instance.</p>
<p>In this example, each <code>HeroKilledDragonEvent</code> is mapped to a <code>DropAncientItemCommand</code> command, which the <code>CommandBus</code> then dispatches automatically.</p>
<p>As with query, command, and event handlers, register the <code>HeroesGameSagas</code> as a provider in a module:</p>
<pre data-lang="typescript"><code>providers: [HeroesGameSagas];</code></pre>
<h2 id="durable-sagas">Durable sagas</h2>
<p>Sagas and event handlers run in memory. If the process stops between an event and the command a saga dispatches, the command is never dispatched. A saga that combines several events, such as one that waits for the payment after an order and gives up after an hour, loses the events it has seen on a restart. An event published just before the transaction behind it rolls back still reaches them.</p>
<p>When a process must survive restarts and deploys, let the events start and signal a <a href="#/reliability/workflows">durable workflow</a> instead. The <code>@nestjs/workflows/cqrs</code> entry point maps events to workflows, so your code keeps executing commands and publishing events:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/workflows</code></pre>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { WorkflowsModule } from '@nestjs/workflows';
import { WorkflowsCqrsModule } from '@nestjs/workflows/cqrs';

@Module({
  imports: [CqrsModule.forRoot(), WorkflowsModule.forRoot(), WorkflowsCqrsModule],
  providers: [PlaceOrderHandler, OrderFulfilmentWorkflow],
})
export class AppModule {}</code></pre>
<p>Until you register a store, <code>WorkflowsModule</code> keeps the workflows in memory. With <code>NODE_ENV=production</code>, startup instead fails unless a store is registered or <code>allowInMemoryStorage: true</code> is set. On PostgreSQL or MySQL, register the package's <code>PostgresWorkflowStore</code> or <code>MySqlWorkflowStore</code> as a provider, on the database client you already use, as <a href="#/reliability/workflows#keep-workflows-in-your-database">Keep workflows in your database</a> shows: the workflows then live in your database, and their starts and signals can join your transactions.</p>
<p><code>@StartOn()</code> starts the workflow when an event is published, and <code>@SignalOn()</code> wakes the instance that waits for another one:</p>
<pre data-lang='typescript title="order-fulfilment.workflow.ts"'><code>@Workflow('order-fulfilment')
@StartOn(OrderPlacedEvent, {
  id: (event) =&gt; \`order-\${event.order.id}\`,
  input: (event) =&gt; event.order,
})
@SignalOn(OrderDeliveredEvent, {
  signal: shipmentDelivered,
  key: (event) =&gt; event.delivery.reference,
})
export class OrderFulfilmentWorkflow implements WorkflowRunner&lt;Order, FulfilmentResult&gt; {
  constructor(private readonly commandBus: CommandBus) {}

  async run(ctx: WorkflowContext, order: Order): Promise&lt;FulfilmentResult&gt; {
    const charge = await ctx.step('charge-payment', ({ idempotencyKey }) =&gt;
      this.commandBus.execute(new ChargePaymentCommand(order, idempotencyKey)),
    );

    const delivery = await ctx.waitForSignal('await-delivery', shipmentDelivered, {
      key: order.id,
      timeout: '3d',
    });
    // ...
  }
}</code></pre>
<p>The command handler passes its transaction as the second argument of <code>publish()</code>, CQRS's dispatcher context. The workflow is then created in that transaction, so it exists if and only if the order was saved:</p>
<pre data-lang='typescript title="place-order.handler.ts"'><code>return this.db.transaction(async (tx) =&gt; {
  await tx.insert(orders).values(order);
  await this.eventBus.publish(new OrderPlacedEvent(order), { transaction: tx });
  return order;
});</code></pre>
<p>An aggregate's events go the same way. As of <code>@nestjs/cqrs</code> 12.1, pass the transaction to the aggregate's <code>commit()</code> in the same callback, and await it: it resolves once the workflows are started and signalled.</p>
<pre data-lang="typescript"><code>await order.commit({ transaction: tx });</code></pre>
<p>The workflow's state lives in your database, so it outlives restarts and deploys. A completed step never runs again, and a step the process died in runs again with the same idempotency key, which the command hands to the payment provider. A repeated event finds the instance the first one started. Your event handlers and sagas still receive every event, after the workflows. See <a href="#/reliability/workflows#with-cqrs">Durable workflows with CQRS</a> for the guarantees of each way of publishing, and aggregates.</p>
<h2 id="unhandled-exceptions">Unhandled exceptions</h2>
<p>Event handlers are executed asynchronously, so they must always handle exceptions properly to prevent the application from entering an inconsistent state. If an exception isn't handled, the <code>EventBus</code> logs it, creates an <code>UnhandledExceptionInfo</code> object, and pushes it to the <code>UnhandledExceptionBus</code> stream. The same applies to exceptions thrown by sagas and by command handlers executing commands that sagas dispatched. The <code>UnhandledExceptionBus</code> is an <code>Observable</code> that you can subscribe to in order to process unhandled exceptions. If the <code>rethrowUnhandled</code> option is set to <code>true</code>, these exceptions are rethrown instead of being published to the <code>UnhandledExceptionBus</code>.</p>
<pre data-lang="typescript"><code>private destroy$ = new Subject&lt;void&gt;();

constructor(private unhandledExceptionsBus: UnhandledExceptionBus) {
  this.unhandledExceptionsBus
    .pipe(takeUntil(this.destroy$))
    .subscribe((exceptionInfo) =&gt; {
      // Handle exception here
      // e.g. send it to external service, terminate process, or publish a new event
    });
}

onModuleDestroy() {
  this.destroy$.next();
  this.destroy$.complete();
}</code></pre>
<p>To handle only specific exception types, use the <code>UnhandledExceptionBus.ofType()</code> operator, which filters exceptions with <code>instanceof</code>:</p>
<pre data-lang="typescript"><code>this.unhandledExceptionsBus
  .pipe(
    takeUntil(this.destroy$),
    UnhandledExceptionBus.ofType(TransactionNotAllowedException),
  )
  .subscribe((exceptionInfo) =&gt; {
    // Handle exception here
  });</code></pre>
<p>Here, only exceptions that are instances of <code>TransactionNotAllowedException</code> reach the subscriber.</p>
<p>The <code>UnhandledExceptionInfo</code> object contains the following properties:</p>
<pre data-lang="typescript"><code>export interface UnhandledExceptionInfo&lt;
  Cause = IEvent | ICommand,
  Exception = any,
&gt; {
  /**
   * The exception that was thrown.
   */
  exception: Exception;
  /**
   * The cause of the exception (event or command reference).
   */
  cause: Cause;
}</code></pre>
<p>Unless <code>rethrowUnhandled</code> is set, a saga whose stream throws stops by default: the error is published and logged, and the saga ignores every later event. To subscribe to the saga's stream again instead, set the <code>sagaErrorStrategy</code> option to <code>'resubscribe'</code>:</p>
<pre data-lang="typescript"><code>CqrsModule.forRoot({ sagaErrorStrategy: 'resubscribe' });</code></pre>
<p>The first resubscription happens after 100 ms, and the delay doubles with each error up to 30 seconds. It starts again from 100 ms when an error comes a minute or more after the previous one; a successful event doesn't reset it. Events published while the saga waits are missed, and operators that emit on subscription, such as <code>startWith</code>, run again on every resubscription. With <code>rethrowUnhandled</code> set, the error is rethrown instead and the saga is not resubscribed.</p>
<p>With either strategy, events still in flight inside the saga when it throws (for example, waiting in <code>delay</code> or in an asynchronous <code>mergeMap</code>) are dropped without being reported. To keep one bad event from affecting the others, catch errors per event inside the inner <code>mergeMap</code>:</p>
<pre data-lang="typescript"><code>@Saga()
dragonKilled = (events$: Observable&lt;any&gt;): Observable&lt;ICommand&gt; =&gt; {
  return events$.pipe(
    ofType(HeroKilledDragonEvent),
    mergeMap((event) =&gt;
      of(event).pipe(
        map((event) =&gt; new DropAncientItemCommand(event.heroId, fakeItemID)),
        catchError((error) =&gt; {
          // Handle the error for this event only
          return EMPTY;
        }),
      ),
    ),
  );
}</code></pre>
<h2 id="subscribing-to-all-events">Subscribing to all events</h2>
<p><code>CommandBus</code>, <code>QueryBus</code>, and <code>EventBus</code> are all <strong>Observables</strong>. This means you can subscribe to the entire stream and, for example, process all events: log them to the console or save them to an event store.</p>
<pre data-lang="typescript"><code>private destroy$ = new Subject&lt;void&gt;();

constructor(private eventBus: EventBus) {
  this.eventBus
    .pipe(takeUntil(this.destroy$))
    .subscribe((event) =&gt; {
      // Save events to database
    });
}

onModuleDestroy() {
  this.destroy$.next();
  this.destroy$.complete();
}</code></pre>
<h2 id="request-scoping">Request-scoping</h2>
<p>If you're coming from other programming languages, you may be surprised that in Nest, most things are shared across incoming requests: a connection pool to the database, singleton services with global state, and more. Node.js doesn't follow the request/response multi-threaded stateless model, in which each request is processed by a separate thread. As a result, using singleton instances is <strong>safe</strong> for your applications.</p>
<p>However, there are edge cases where a request-based lifetime for a handler is desirable, such as per-request caching in GraphQL applications, request tracking, or multi-tenancy. See the <a href="#/fundamentals/injection-scopes">injection scopes</a> chapter to learn how to control scopes.</p>
<p>Using request-scoped providers alongside CQRS can be complex because the <code>CommandBus</code>, <code>QueryBus</code>, and <code>EventBus</code> are singletons. The <code>@nestjs/cqrs</code> package handles this by automatically creating a new instance of a request-scoped handler for each processed command, query, or event.</p>
<p>To make a handler request-scoped, either:</p>
<ol>
<li>Depend on a request-scoped provider.</li>
<li>Explicitly set its scope to <code>REQUEST</code> in the <code>@CommandHandler()</code>, <code>@QueryHandler()</code>, or <code>@EventsHandler()</code> decorator, as shown:</li>
</ol>
<pre data-lang="typescript"><code>@CommandHandler(KillDragonCommand, {
  scope: Scope.REQUEST,
})
export class KillDragonHandler {
  // Implementation here
}</code></pre>
<p>To inject the request payload into a request-scoped provider, use the <code>@Inject(REQUEST)</code> decorator (<code>REQUEST</code> is exported from <code>@nestjs/core</code>). In CQRS, however, the request payload depends on the context: it could be an HTTP request, a scheduled job, or any other operation that triggers a command.</p>
<p>The payload must be an instance of <code>AsyncContext</code> (exported from <code>@nestjs/cqrs</code>) or of a class that extends it. It acts as the request context and holds data that is accessible throughout the request lifecycle.</p>
<pre data-lang="typescript"><code>import { AsyncContext } from '@nestjs/cqrs';

export class MyRequest extends AsyncContext {
  constructor(public readonly user: User) {
    super();
  }
}</code></pre>
<p>When executing a command, pass the custom request context as the second argument to the <code>CommandBus#execute()</code> method:</p>
<pre data-lang="typescript"><code>const myRequest = new MyRequest(user);
await this.commandBus.execute(
  new KillDragonCommand(heroId, killDragonDto.dragonId),
  myRequest,
);</code></pre>
<p>This makes the <code>MyRequest</code> instance available as the <code>REQUEST</code> provider to the corresponding handler:</p>
<pre data-lang="typescript"><code>@CommandHandler(KillDragonCommand, {
  scope: Scope.REQUEST,
})
export class KillDragonHandler {
  constructor(
    @Inject(REQUEST) private request: MyRequest, // Inject the request context
  ) {}

  // Handler implementation here
}</code></pre>
<p>Queries work the same way:</p>
<pre data-lang="typescript"><code>const myRequest = new MyRequest(user);
const hero = await this.queryBus.execute(new GetHeroQuery(heroId), myRequest);</code></pre>
<p>And in the query handler:</p>
<pre data-lang="typescript"><code>@QueryHandler(GetHeroQuery, {
  scope: Scope.REQUEST,
})
export class GetHeroHandler {
  constructor(
    @Inject(REQUEST) private request: MyRequest, // Inject the request context
  ) {}

  // Handler implementation here
}</code></pre>
<p>For events, you can pass the request context to <code>EventBus#publish()</code>, but this is less common. Instead, use <code>EventPublisher</code> to merge the request context into a model:</p>
<pre data-lang="typescript"><code>const hero = this.publisher.mergeObjectContext(
  await this.repository.findOneById(+heroId),
  this.request, // Inject the request context here
);</code></pre>
<p>Request-scoped event handlers that handle these events have access to the request context.</p>
<p>Sagas are always singletons because they manage long-running processes (registering a saga in a non-singleton provider throws an exception). However, you can retrieve the request context from event objects:</p>
<pre data-lang="typescript"><code>@Saga()
dragonKilled = (events$: Observable&lt;any&gt;): Observable&lt;ICommand&gt; =&gt; {
  return events$.pipe(
    ofType(HeroKilledDragonEvent),
    map((event) =&gt; {
      const request = AsyncContext.of(event); // Retrieve the request context
      const command = new DropAncientItemCommand(event.heroId, fakeItemID);

      AsyncContext.merge(request, command); // Merge the request context into the command
      return command;
    }),
  );
}</code></pre>
<p>Alternatively, call the <code>request.attachTo(command)</code> method to attach the request context to the command.</p>
<h2 id="example">Example</h2>
<p>A working example is available in the <a href="https://github.com/kamilmysliwiec/nest-cqrs-example">nest-cqrs-example repository</a>.</p>
`
})
