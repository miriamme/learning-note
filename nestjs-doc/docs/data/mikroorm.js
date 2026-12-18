registerDocument("/data/mikroorm", {
  ko: `<p><a href="https://mikro-orm.io">MikroORM</a>은 Data Mapper, Unit of Work, Identity Map 패턴을 기반으로 Node.js의 TypeScript ORM입니다. MongoDB, MySQL, MariaDB, PostgreSQL, SQLite, Microsoft SQL Server 및 Oracle을 지원합니다. <code>@mikro-orm/nestjs</code> 패키지는 Nest와 통합합니다. ORM과 <code>EntityManager</code>를 제공업체로서 등록하고 저장소 주입을 제공하며 모든 HTTP 요청에 대한 요청 컨텍스트를 생성하고 애플리케이션이 종료될 때 데이터베이스 연결을 닫습니다.</p>
<p>통합의 Nest 별 부분을 다룹니다. ORM 자체의 완전한 적용을 위한 MikroORM 문서를 참조하십시오. <a href="https://mikro-orm.io/docs">↗ MikroORM documentation</a></p>
<blockquote>
<p><strong>Note</strong> <code>@mikro-orm/nestjs</code>은 제 3 자 패키지이며 NestJS 핵심 팀에 의해 관리되지 않습니다. mikro-orm/nestjs 저장소에 라이브러리와 함께 어떤 문제를 신고하십시오. <a href="https://github.com/mikro-orm/nestjs">↗ mikro-orm/nestjs repository</a></p>
</blockquote>
<blockquote>
<p>MikroORM v7 및 <code>@mikro-orm/nestjs</code> v7을 대상으로합니다. MikroORm v6에서 업그레이드하면 MikroOR M v6를 v7 업그레이드 가이드에 볼 수 있습니다. <a href="https://mikro-orm.io/docs/upgrading-v6-to-v7">↗ MikroORM v6 to v7 upgrading guide</a></p>
</blockquote>
<h2 id="installation">설치</h2>
<p>MikroORM, 그 데코레이터 패키지 및 데이터베이스의 드라이버와 함께 Nest 모듈을 설치하십시오. 이 장은 SQLite를 사용합니다.</p>
<pre data-lang="bash"><code>$ npm i @mikro-orm/nestjs @mikro-orm/core @mikro-orm/decorators @mikro-orm/sqlite</code></pre>
<p>MikroORM은 <code>@mikro-orm/postgresql</code>, <code>@mikro-orm/mysql</code>, <code>@mikro-orm/mongodb</code>와 같은 각 지원되는 데이터베이스에 대한 드라이버 패키지를 제공합니다. MikroORm 빠른 시작 가이드를 전체 목록에서 참조하십시오. <a href="https://mikro-orm.io/docs/quick-start#installation">↗ MikroORM quick start guide</a></p>
<blockquote>
<p><code>MikroORM</code> v7 이후 <strong>Hint</strong>, 데코레이터는 @mikro-orm / 코어에서 더 이상 내보내기되지 않습니다. Nest 프로젝트는 레거시 (experimental) 데코레이터이므로 <code>@Entity()</code> 및 <code>@Property()</code>와 <code>@mikro-orm/decorators/legacy</code>와 같은 데코레이터를 가져옵니다. <code>EntityManager</code>, <code>EntityRepository</code>, 그리고 <code>MikroORM</code> 드라이버 패키지 (예: <code>@mikro-orm/sqlite</code>), 기타 유형 (예: EntityRe포지토리타입 기호) @mikro/core에서 가져 오기. 이 장의 스니펫은 관련 가져오기문을 포함합니다.</p>
</blockquote>
<p>설치가 완료되면 <code>MikroOrmModule</code>을 루트 <code>AppModule</code>로 가져가십시오.</p>
<pre data-lang="typescript"><code>// app.module.ts
import { Module } from '@nestjs/common';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { ReflectMetadataProvider } from '@mikro-orm/decorators/legacy';
import { SqliteDriver } from '@mikro-orm/sqlite';

@Module({
  imports: [
    MikroOrmModule.forRoot({
      driver: SqliteDriver,
      dbName: 'my-db-name.sqlite3',
      entities: ['./dist/**/*.entity.js'],
      entitiesTs: ['./src/**/*.entity.ts'],
      metadataProvider: ReflectMetadataProvider,
    }),
  ],
})
export class AppModule {}</code></pre>
<p><code>forRoot()</code> 방법은 <code>MikroORM.init()</code>와 동일한 구성 객체를 허용합니다. MikroORM 구성 문서를 완전한 옵션 목록에 참조하십시오. <code>entities</code> 및 <code>entitiesTs</code> glob 패턴은 엔터프라이즈 파일을 찾을 수있는 MikroORM을 말한다 : 컴파일 된 JavaScript (폴더 기반 검색)에서 실행할 때 TypeScript 소스와 <code>entities</code>에서 실행할 때 <code>entitiesTs</code>를 사용합니다. <a href="https://mikro-orm.io/docs/configuration">↗ MikroORM configuration documentation</a> <a href="https://mikro-orm.io/docs/folder-based-discovery">↗ folder-based discovery</a></p>
<blockquote>
<p>MikroORM v7 이후 <strong>Hint</strong>, <code>ReflectMetadataProvider</code>은 더 이상 기본 메타 데이터 프로바이더가 없습니다. 위에서 보이는 것처럼 명시적으로 설정하면, MikroORM infer 속성 유형의 메타데이터에서 TypeScript가 레거시 데코레이터를 방출합니다.</p>
</blockquote>
<p>또한 <code>forRoot()</code>은 다음과 같은 Nest-specific 옵션을 지원하며, 이 장에서 모든 것이 설명되었습니다.</p>
<table>
<tr>
<td><code>autoLoadEntities</code></td>
<td><code>true</code>이 <code>forFeature()</code>를 통해 등록한 엔티티티가 자동으로 구성에 추가됩니다 (기본: <code>false</code>)</td>
</tr>
<tr>
<td><code>registerRequestContext</code></td>
<td><code>true</code>이면, 요청을 생성하는 미들웨어를 모든 HTTP 요청(기본값: <code>true</code>)에 등록합니다.</td>
</tr>
<tr>
<td><code>forRoutesPath</code></td>
<td>요청 컨텍스트 미들웨어가 적용되는 경로(기본: 모든 경로)</td>
</tr>
<tr>
<td><code>scope</code></td>
<td><code>EntityManager</code> 프로바이더 (기본값: <code>Scope.DEFAULT</code>)의 주입 범위 <a href="#/fundamentals/injection-scopes">↗ injection scope</a></td>
</tr>
<tr>
<td><code>contextName</code></td>
<td>연결의 이름, 당신이 여러 데이터베이스에 연결할 때 필요한 <a href="#/data/mikroorm#multiple-databases">↗ multiple databases</a></td>
</tr>
</table>
<p>또는, <a href="https://mikro-orm.io/docs/quick-start#setting-up-the-commandline-tool">MikroORM CLI</a>가 사용 중인 별도의 <code>mikro-orm.config.ts</code> 파일에 구성을 유지할 수 있습니다. <code>defineConfig()</code> 헬스터는 <code>driver</code> 패키지에 의해 <code>driver</code> 옵션을 설정합니다 :</p>
<pre data-lang="typescript"><code>// mikro-orm.config.ts
import { ReflectMetadataProvider } from '@mikro-orm/decorators/legacy';
import { defineConfig } from '@mikro-orm/sqlite';

export default defineConfig({
  dbName: 'my-db-name.sqlite3',
  entities: ['./dist/**/*.entity.js'],
  entitiesTs: ['./src/**/*.entity.ts'],
  metadataProvider: ReflectMetadataProvider,
});</code></pre>
<p>그런 다음 <code>forRoot()</code>에 구성을 전달합니다. MikroORM v7 이후, <code>forRoot()</code>은 더 이상 빈 인수 목록을 허용하지 않기 때문에, 다음과 같이 구성을 통과해야 합니다.</p>
<pre data-lang="typescript"><code>// app.module.ts
import { Module } from '@nestjs/common';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import config from './mikro-orm.config.js';

@Module({
  imports: [MikroOrmModule.forRoot(config)],
})
export class AppModule {}</code></pre>
<p><code>MikroORM</code>과 <code>EntityManager</code> 객체는 다른 모듈을 가져와서 전체 프로젝트 전반에 걸쳐 주입을 사용할 수 있습니다.</p>
<pre data-lang="typescript"><code>import { Injectable } from '@nestjs/common';
import { EntityManager, MikroORM } from '@mikro-orm/sqlite';

@Injectable()
export class AppService {
  constructor(
    private readonly orm: MikroORM,
    private readonly em: EntityManager,
  ) {}
}</code></pre>
<blockquote>
<p><code>&lt;driver&gt;</code>가 <code>sqlite</code>, <code>postgresql</code>, <code>mysql</code> 또는 드라이버를 사용하려면 <code>@mikro-orm/&lt;driver&gt;</code> 패키지에서 <code>EntityManager</code> 및 <code>MikroORM</code> 가져 오기. <code>@mikro-orm/sql</code>이 의존성으로 설치되면 <code>EntityManager</code>을 가져올 수도 있습니다. <code>@mikro-orm/core</code>에 의해 내보내기 된 일반적인 클래스는 주입 토큰뿐만 아니라 등록됩니다.</p>
</blockquote>
<h2 id="repositories">관련 기사</h2>
<p>MikroORM은 저장소 디자인 패턴을 지원하므로 각 법인은 자체 저장소가 있습니다. MikroORM 저장소 문서를 참고하세요. 예를 계속하려면 <code>Photo</code> 의 엔터티를 정의하십시오. <a href="https://mikro-orm.io/docs/repositories">↗ MikroORM repositories documentation</a></p>
<pre data-lang="typescript"><code>// photo/photo.entity.ts
import { Entity, PrimaryKey, Property } from '@mikro-orm/decorators/legacy';

@Entity()
export class Photo {
  @PrimaryKey()
  id: number;

  @Property()
  name: string;
}</code></pre>
<blockquote>
<p><strong>Hint</strong> 게다가 데코레이터, MikroORM은 <code>defineEntity()</code> 헬퍼 또는 <code>EntitySchema</code> 클래스와 엔티티를 정의 할 수 있습니다. MikroORm 정의 엔티티티 가이드에서 자세히 알아보십시오. <a href="https://mikro-orm.io/docs/defining-entities">↗ MikroORM defining entities guide</a></p>
</blockquote>
<p>저장소가 현재 범위에 등록되어 있는 것을 정의하려면 <code>forFeature()</code> 메소드를 사용하십시오.</p>
<pre data-lang="typescript"><code>// photo/photo.module.ts
import { Module } from '@nestjs/common';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { Photo } from './photo.entity.js';
import { PhotoService } from './photo.service.js';
import { PhotoController } from './photo.controller.js';

@Module({
  imports: [MikroOrmModule.forFeature([Photo])],
  providers: [PhotoService],
  controllers: [PhotoController],
})
export class PhotoModule {}</code></pre>
<blockquote>
<p><strong>Note</strong> <code>forFeature()</code>을 통해 기본 <code>entities</code>를 등록하지 마십시오. 저장소가 없습니다. 기본 <code>entities</code>는 ORM 구성의 일부가 있어야 합니다 (예 : <code>forRoot()</code>)의 <code>entities</code> 옵션.</p>
</blockquote>
<p>그런 다음 <code>PhotoModule</code>을 루트 <code>AppModule</code>로 가져 오기 :</p>
<pre data-lang="typescript"><code>// app.module.ts
import { Module } from '@nestjs/common';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import config from './mikro-orm.config.js';
import { PhotoModule } from './photo/photo.module.js';

@Module({
  imports: [MikroOrmModule.forRoot(config), PhotoModule],
})
export class AppModule {}</code></pre>
<p>이제 <code>@InjectRepository()</code> 꾸러미를 사용하여 <code>Photo</code> 저장소를 <code>PhotoService</code>로 주입 할 수 있습니다.</p>
<pre data-lang="typescript"><code>// photo/photo.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@mikro-orm/nestjs';
import { EntityManager, EntityRepository } from '@mikro-orm/sqlite';
import { Photo } from './photo.entity.js';

@Injectable()
export class PhotoService {
  constructor(
    @InjectRepository(Photo)
    private readonly photoRepository: EntityRepository&lt;Photo&gt;,
    private readonly em: EntityManager,
  ) {}

  findAll(): Promise&lt;Photo[]&gt; {
    return this.photoRepository.findAll();
  }

  findOne(id: number): Promise&lt;Photo | null&gt; {
    return this.photoRepository.findOne({ id });
  }

  async create(name: string): Promise&lt;Photo&gt; {
    const photo = this.photoRepository.create({ name });
    await this.em.flush();
    return photo;
  }

  async remove(id: number): Promise&lt;void&gt; {
    const photo = await this.photoRepository.findOneOrFail({ id });
    await this.em.remove(photo).flush();
  }
}</code></pre>
<p>저장소는 <code>persist()</code> 또는 <code>flush()</code> 방법이 없습니다. 작업 패턴의 단위를 구현하는 <code>EntityManager</code>를 통해 작업을 작성합니다. 저장소의 <code>create()</code> 방법은 persistence에 대한 새로운 엔티티티를 표시하고 <code>em.flush()</code>는 단일 트랜잭션의 데이터베이스에 모든 권고 사항을 작성합니다. <a href="https://mikro-orm.io/docs/unit-of-work">↗ Unit of Work</a></p>
<h2 id="using-custom-repositories">사용자 정의 저장소를 사용하여</h2>
<p>자신의 쿼리 방법을 추가하려면 <code>EntityRepository</code>을 확장하고 <code>repository</code> 옵션을 통해 클래스에 대한 엔티티티티를 포인트를 확장하십시오.</p>
<pre data-lang="typescript"><code>// author/author.entity.ts
import { EntityRepositoryType } from '@mikro-orm/core';
import { Entity, PrimaryKey, Property } from '@mikro-orm/decorators/legacy';
import { AuthorRepository } from './author.repository.js';

@Entity({ repository: () =&gt; AuthorRepository })
export class Author {
  // enables type inference in \`em.getRepository()\`
  [EntityRepositoryType]?: AuthorRepository;

  @PrimaryKey()
  id: number;

  @Property()
  name: string;
}</code></pre>
<pre data-lang="typescript"><code>// author/author.repository.ts
import { EntityRepository } from '@mikro-orm/sqlite';
import { Author } from './author.entity.js';

export class AuthorRepository extends EntityRepository&lt;Author&gt; {
  findByName(name: string): Promise&lt;Author | null&gt; {
    return this.findOne({ name });
  }
}</code></pre>
<p><code>Author</code> 엔티티티티티를 <code>forFeature()</code>로 전달하면 모듈은 사용자 정의 저장소 클래스를 제공업체로서 등록합니다. 따라서 <code>@InjectRepository()</code> 데코레이터없이 클래스에 의해 주입 할 수 있습니다 :</p>
<pre data-lang="typescript"><code>@Injectable()
export class AuthorService {
  constructor(private readonly authorRepository: AuthorRepository) {}
}</code></pre>
<h2 id="load-entities-automatically">Load entities를 자동으로</h2>
<p><code>entities</code>을 <code>entities</code>을 X 1 배열에 수동으로 추가하면, 또한, 루트 모듈에서 <code>entities</code>을 참조하는 것은 애플리케이션 도메인 경계와 누출 구현 세부 사항을 다른 부분에 애플리케이션. Glob 경로는이 문제를 해결하지만, 애플리케이션을 묶을 때 작동하지 않습니다 (예 : 모노레포에서) : MikroORM은 런타임에 일치하는 파일을보고 번들은 별도의 파일로 포함되지 않습니다. <a href="#/cli/monorepo">↗ monorepo</a></p>
<p>대안으로, 당신은 구성 객체의 <code>autoLoadEntities</code> 속성을 설정하여 entities를 자동으로로드 할 수 있습니다 (forRoot () 방법로 전달) <code>true</code>로, 아래에서 보이는 것과 같이:</p>
<pre data-lang="typescript"><code>// app.module.ts
import { Module } from '@nestjs/common';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { ReflectMetadataProvider } from '@mikro-orm/decorators/legacy';
import { SqliteDriver } from '@mikro-orm/sqlite';

@Module({
  imports: [
    MikroOrmModule.forRoot({
      driver: SqliteDriver,
      dbName: 'my-db-name.sqlite3',
      metadataProvider: ReflectMetadataProvider,
      autoLoadEntities: true,
    }),
  ],
})
export class AppModule {}</code></pre>
<p>이 옵션으로 활성화된 모든 엔티티티는 <code>forFeature()</code> 메소드를 통해 <code>entities</code> 배열에 자동으로 추가됩니다.</p>
<blockquote>
<p><code>forFeature()</code> 방법을 통해 등록하지 않는 항목은, 하지만 엔티티티 (관계를 통해)에서만 참조, <code>autoLoadEntities</code> 설정에 의해 포함되지 않습니다.</p>
</blockquote>
<blockquote>
<p><strong>Note</strong> <code>autoLoadEntities</code>은 MikroORM CLI에 영향을 미치지 않습니다. 이는 여전히 전체 목록의 엔티티티를 사용하여 CLI 구성을 필요로합니다. 그러나 CLI가 번들을 실행하지 않기 때문에 globs를 사용할 수 있습니다.</p>
</blockquote>
<h2 id="request-context">요청 컨텍스트</h2>
<p>MikroORM은 동시 요청 사이에 공유하지 않아 정체성 맵에 로드 된 엔티티티를 유지합니다. 각 요청은 <code>EntityManager</code>의 자체 포크를 깨끗 한 정체성 맵으로 필요로 합니다. <code>MikroOrmModule</code>는 이것을 처리합니다. <code>RequestContext</code> 내부의 각 HTTP 요청을 실행하는 모든 경로에 대한 미들웨어를 등록합니다. 그 상황에서, 당신이 주입하는 글로벌 <code>EntityManager</code> (그리고 그것에 따라 모든 저장소)는 투명하게 요청의 포크를 위임합니다. <a href="https://mikro-orm.io/docs/identity-map">↗ identity map</a></p>
<p>요청 컨텍스트 외에도 MikroORM은 <code>find()</code> 또는 <code>flush()</code>와 같은 정체지도에 따라 운영되는 글로벌 <code>EntityManager</code>을 사용하며 <code>ValidationError</code>를 던집니다. 다음 섹션에서는 HTTP 요청의 일부로 실행되지 않는 코드에 대한 컨텍스트를 만드는 방법을 보여줍니다. <a href="#/data/mikroorm#request-scoped-handlers-in-queues">↗ next section</a></p>
<p>경로를 설정하는 미들웨어를 적용하려면 <code>forRoutesPath</code> 옵션을 설정합니다. 그것을 비활성화하려면 <code>registerRequestContext</code>를 <code>false</code>로 설정합니다. 예를 들어, 미들웨어를 사용하는 대신, Nest가 <code>EntityManager</code> 프로바이더 요청스코프를 만들기 위해 <code>EntityManager</code> 포크를 만들 수 있습니다. <a href="#/fundamentals/injection-scopes">↗ request-scoped</a></p>
<pre data-lang="typescript"><code>// app.module.ts
import { Module, Scope } from '@nestjs/common';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import config from './mikro-orm.config.js';

@Module({
  imports: [
    MikroOrmModule.forRoot({
      ...config,
      registerRequestContext: false,
      scope: Scope.REQUEST,
    }),
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p><code>scope: Scope.REQUEST</code>을 통한 경고, <code>EntityManager</code>에 따라 모든 프로바이더 (재포재 포함)는 요청시스코프가됩니다. 이 성능에 영향을 미치는, 주입 범위 장에 설명. <a href="#/fundamentals/injection-scopes#performance">↗ injection scopes chapter</a></p>
</blockquote>
<h2 id="request-scoped-handlers-in-queues">큐에 대한 요청 범위의 핸들러</h2>
<p>Middleware는 HTTP 요청만을 위해 실행됩니다. 큐 소비자 및 예약 된 작업과 같은 흐름 밖에서 코드가 요청되지 않습니다. 따라서 한 사람이 만들 필요가 있습니다. <a href="#/application/queues">↗ queue</a> <a href="#/application/task-scheduling">↗ scheduled tasks</a></p>
<p>이 방법을 위해, <code>@CreateRequestContext()</code> 데코레이터를 사용합니다. <code>EntityManager</code>를 포크하고 새로운 컨텍스트 내부 장식 <code>async</code> 방법을 실행합니다. 데코레이터는 <code>orm</code> 속성 (<code>MikroORM</code> 인스턴스) 또는 <code>em</code> 속성 (<code>EntityManager</code>) 클래스를 통해 <code>EntityManager</code>를 봅니다. 따라서 그 이름 아래에서 그들 중 하나를 주입합니다.</p>
<pre data-lang="typescript"><code>import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { CreateRequestContext } from '@mikro-orm/decorators/legacy';
import { MikroORM } from '@mikro-orm/sqlite';
import { Photo } from './photo.entity.js';

@Injectable()
export class PhotoStatsService {
  private readonly logger = new Logger(PhotoStatsService.name);

  constructor(private readonly orm: MikroORM) {}

  @Cron(CronExpression.EVERY_HOUR)
  @CreateRequestContext()
  async logPhotoCount() {
    // runs in a separate context, with its own identity map
    const count = await this.orm.em.count(Photo);
    this.logger.log(\`Found \${count} photos\`);
  }
}</code></pre>
<blockquote>
<p><code>@Cron()</code>와 같은 다른 방법 데코레이터 아래에 방법의 위 <code>@CreateRequestContext()</code>를 직접 경고하십시오. 꾸러미는 래퍼로 방법을 대체합니다. 위 데코레이터는 그 래퍼에 메타 데이터를 첨부하지만, 아래에 나열된 데코레이터는 원래 방법에 메타 데이터를 첨부, 어떤 Nest는 결코 볼 수 없습니다 (이 예에서, 크론 작업이 등록되지 않을 것).</p>
</blockquote>
<blockquote>
<p>참고 이름이 제안되면이 데코레이터는 항상 새로운 컨텍스트를 만듭니다. 대신 <code>@EnsureRequestContext()</code>과 반대하면 다른 컨텍스트 내부에서 이미 실행되지 않는 경우에 만 생성됩니다. MikroORM v6의 앞에, <code>@CreateRequestContext()</code>는 <code>@UseRequestContext()</code>에게 불리고, v7의 앞에, <code>@mikro-orm/core</code>에서 내보내기되었습니다.</p>
</blockquote>
<h2 id="transactions">트랜잭션</h2>
<p>MikroORM은 <code>em.flush()</code>을 호출 할 때까지 모든 쓰기 작업을 수행 할 수 있으며, 한 트랜잭션에서 그들을 감싸. 거래 경계를 제어하려면 예를 들어 여러 번 플러시하거나 다른 쿼리와 변경을 결합하기 위해 <code>em.transactional()</code> 방법을 사용합니다.</p>
<pre data-lang="typescript"><code>import { Injectable } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/sqlite';
import { Photo } from './photo.entity.js';

@Injectable()
export class PhotoService {
  constructor(private readonly em: EntityManager) {}

  async createMany(names: string[]): Promise&lt;void&gt; {
    await this.em.transactional(async (em) =&gt; {
      for (const name of names) {
        em.create(Photo, { name });
      }
    });
  }
}</code></pre>
<p>콜백은 트랜잭션 내부에서 실행되는 포크 <code>EntityManager</code>을받습니다. 콜백이 완료되면, MikroORM은 포크를 플러시하고 거래를 커밋합니다. 콜백이 던져지면 MikroORM은 트랜잭션을 다시 구하고 오류를 재화합니다.</p>
<p>또는 <code>em.transactional()</code>의 장식 <code>async</code> 방법을 감싸는 <code>@Transactional()</code> 데코레이터를 사용합니다.</p>
<pre data-lang="typescript"><code>import { Injectable } from '@nestjs/common';
import { Transactional } from '@mikro-orm/decorators/legacy';
import { EntityManager } from '@mikro-orm/sqlite';
import { Photo } from './photo.entity.js';

@Injectable()
export class PhotoService {
  constructor(private readonly em: EntityManager) {}

  @Transactional()
  async createMany(names: string[]): Promise&lt;void&gt; {
    for (const name of names) {
      this.em.create(Photo, { name });
    }
  }
}</code></pre>
<p><code>@CreateRequestContext()</code>처럼, 데코레이터는 <code>EntityManager</code>를 통해 클래스의 <code>em</code> 또는 <code>orm</code> 속성을 찾아 클래스가없는 경우 현재 상황에 다시 떨어지는. 다른 거래에서 호출하면 <code>em.transactional()</code>는 Nested Transaction(a savepoint)을 시작하며 <code>@Transactional()</code>는 기본적으로 기존 거래에 참여합니다. 제안 옵션에 대한 MikroORM 거래 문서를 참조하십시오, 고립 수준, 잠금. <a href="https://mikro-orm.io/docs/transactions">↗ MikroORM transactions documentation</a></p>
<h2 id="serialization">직렬화</h2>
<p>MikroORM entities는 MikroORm의 일련 규칙을 적용하는 <code>toJSON()</code> 방법이 있습니다: 그것은 omits에 의하여 숨겨지는 재산, 적용합니다 주문 재산 serializers를, 그리고 일렬로 세워진 목표 및 그들의 주된 열쇠로 비축한 관계. handler가 엔티티티티를 반환하면 Nest는 JSON으로 변환하므로이 규칙은 자동으로 적용됩니다. <a href="https://mikro-orm.io/docs/serializing">↗ serialization rules</a></p>
<blockquote>
<p>경고는 Nest의 내장 serializer (<code>ClassSerializerInterceptor</code>)를 MikroORM entities로 사용하지 않습니다. 그것은 <code>class-transformer</code>에 의존, 이는 MikroORM 관계에 사용 래퍼를 이해하지 않는: 그것은 <code>Reference</code>의 내부 구조를 직렬화하고 <code>Collection</code>를 반전 무한 리큐 션 (최대 호출 스택 크기 초과) 오류). <a href="#/application/serialization">↗ Nest's built-in serializer</a></p>
</blockquote>
<p>대신, MikroORM의 옵션과 함께 일관화 구성:</p>
<pre data-lang="typescript"><code>// book/book.entity.ts
import { type Rel } from '@mikro-orm/core';
import { Entity, ManyToOne, PrimaryKey, Property } from '@mikro-orm/decorators/legacy';
import { Author } from '../author/author.entity.js';

@Entity()
export class Book {
  @PrimaryKey()
  id: number;

  @Property()
  title: string;

  @Property({ hidden: true }) // Equivalent of class-transformer's \`@Exclude()\`
  hiddenField: number = Date.now();

  @Property({ persist: false }) // Similar to class-transformer's \`@Expose()\`. Only exists in memory, but is serialized.
  count?: number;

  @ManyToOne(() =&gt; Author, {
    serializer: (author: Author) =&gt; author.name,
    serializedName: 'authorName',
  }) // Equivalent of class-transformer's \`@Transform()\`
  author: Rel&lt;Author&gt;;
}</code></pre>
<blockquote>
<p><strong>Hint</strong>는 각 다른 사람에, <code>Rel&lt;T&gt;</code> (또는 <code>Ref&lt;T&gt;</code>)에서 관계의 유형을 감싸고 <code>@mikro-orm/core</code>에서 표적을, 위 보인 것과 같이 관계 장식새김에 표적성, 통과합니다. 그렇지 않으면 TypeScript는 관련 클래스를 직접 참조하는 decorator 메타데이터를 방출합니다. ESM 프로젝트에서 엔티티티 파일 사이의 원형 가져오기은 <code>ReferenceError</code> (예 : " 초기화하기 전에 'Author'에 액세스 할 수 없습니다.)로 시작하지 못했습니다.</p>
</blockquote>
<p>단일 라우트 핸들러에 대한 serialization을 제어하려면 <code>serialize()</code> 기능으로 명시적으로 엔티티티를 변환하여 드라이버 패키지와 <code>@mikro-orm/core</code>에 의해 내보내기됩니다. <code>populate</code>, <code>exclude</code>, <code>fields</code>, <code>groups</code>과 같은 옵션을 허용합니다.</p>
<pre data-lang="typescript"><code>@Get(':id')
async findOne(@Param('id', ParseIntPipe) id: number) {
  const book = await this.em.findOneOrFail(Book, { id }, { populate: ['author'] });
  return serialize(book, { fields: ['title', 'author'] }); // { title: '...', authorName: '...' }
}</code></pre>
<p>기본 규칙을 적용한 일반 객체를 얻으려면 <code>wrap(entity).toObject()</code>을 호출합니다.</p>
<h2 id="multiple-databases">여러 데이터베이스</h2>
<p>여러 데이터베이스에 연결하려면 데이터베이스 당 <code>MikroOrmModule.forRoot()</code>을 한 번 호출하고 각 연결 고유 <code>contextName</code>를 제공합니다. 이 설정에서 <code>registerRequestContext</code>를 <code>false</code>로 설정하여 기본 중간체는 단일, 이름 없는 연결만 사용합니다. 대신 <code>MikroOrmModule.forMiddleware()</code>를 한번에 가져다줍니다. 그것의 미들웨어는 모든 연결을 커버하는 요청 맥락을 만듭니다:</p>
<pre data-lang="typescript"><code>// app.module.ts
import { Module } from '@nestjs/common';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { ReflectMetadataProvider } from '@mikro-orm/decorators/legacy';
import { SqliteDriver } from '@mikro-orm/sqlite';
import { Album } from './album/album.entity.js';
import { Photo } from './photo/photo.entity.js';

@Module({
  imports: [
    MikroOrmModule.forRoot({
      contextName: 'photos',
      registerRequestContext: false,
      driver: SqliteDriver,
      dbName: 'photos.sqlite3',
      entities: [Photo],
      metadataProvider: ReflectMetadataProvider,
    }),
    MikroOrmModule.forRoot({
      contextName: 'albums',
      registerRequestContext: false,
      driver: SqliteDriver,
      dbName: 'albums.sqlite3',
      entities: [Album],
      metadataProvider: ReflectMetadataProvider,
    }),
    MikroOrmModule.forMiddleware(),
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p><code>MikroOrmModule.forRootAsync()</code>을 사용하는 경우 <code>contextName</code>를 <code>useFactory</code> 옆에 놓고 공장이 반환되는 옵션 객체 안에는 없습니다.</p>
</blockquote>
<p>이 설정으로 <code>forFeature()</code> 방법 및 <code>@InjectRepository()</code> 데코레이터에 컨텍스트 이름을 전달합니다.</p>
<pre data-lang="typescript"><code>// album/album.module.ts
@Module({
  imports: [MikroOrmModule.forFeature([Album], 'albums')],
  providers: [AlbumService],
})
export class AlbumModule {}</code></pre>
<p>특정 연결의 <code>MikroORM</code> 또는 <code>EntityManager</code>를 주입하려면 <code>@InjectMikroORM()</code> 및 <code>@InjectEntityManager()</code> 데코레이터를 사용하십시오.</p>
<pre data-lang="typescript"><code>// album/album.service.ts
import { Injectable } from '@nestjs/common';
import { InjectEntityManager, InjectMikroORM, InjectRepository } from '@mikro-orm/nestjs';
import { EntityManager, EntityRepository, MikroORM } from '@mikro-orm/sqlite';
import { Album } from './album.entity.js';

@Injectable()
export class AlbumService {
  constructor(
    @InjectRepository(Album, 'albums')
    private readonly albumRepository: EntityRepository&lt;Album&gt;,
    @InjectEntityManager('albums')
    private readonly em: EntityManager,
    @InjectMikroORM('albums')
    private readonly orm: MikroORM,
  ) {}
}</code></pre>
<p>모든 등록 된 <code>MikroORM</code> 인스턴스를 배열로 주입하려면 <code>@InjectMikroORMs()</code> 데코레이터를 사용하십시오.</p>
<h2 id="testing">테스트</h2>
<p>Unit 테스트가 애플리케이션되면, 데이터베이스 연결을 피하고, 테스트 스위트를 독립적으로 유지하고 빠르게. 그러나, 수업은 저장소와 <code>EntityManager</code>에 따라 달라집니다. 이러한 클래스를 해결하려면 <a href="#/fundamentals/custom-providers">사용자 정의 프로바이더</a>를 사용하여 모의 구현을 제공합니다.</p>
<p><code>@mikro-orm/nestjs</code> 패키지는 주어진 엔티티티티 (예를 들어 <code>'PhotoRepository'</code>, <code>Photo</code> 엔티티티)를 기반으로 준비된 주입 토큰을 반환하는 <code>getRepositoryToken()</code> 기능을 노출하여 저장소를 모방할 수 있습니다. 사용자 정의 저장소에 대한, 토큰으로 클래스를 사용:</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { getRepositoryToken } from '@mikro-orm/nestjs';
import { EntityManager } from '@mikro-orm/sqlite';
import { Photo } from './photo.entity.js';
import { PhotoService } from './photo.service.js';

@Module({
  providers: [
    PhotoService,
    {
      // or, for a custom repository: \`provide: PhotoRepository\`
      provide: getRepositoryToken(Photo),
      useValue: mockedRepository,
    },
    {
      provide: EntityManager,
      useValue: mockedEntityManager,
    },
  ],
})
export class PhotoModule {}</code></pre>
<p>이제 <code>mockedRepository</code> 객체는 <code>@InjectRepository(Photo)</code> 데코레이터를 사용하여 <code>Photo</code> 저장소에 대해이 모듈의 클래스가 요청하는 것을 주입합니다. 여러 데이터베이스의 경우, 두 번째 인수로 컨텍스트 이름을 전달합니다. 예를 들어, <code>getRepositoryToken(Album, 'albums')</code>. <a href="#/data/mikroorm#multiple-databases">↗ multiple databases</a></p>
<h2 id="async-configuration">비동기 설정</h2>
<p>모듈 옵션을 정적으로 전달해야 할 때 statically 대신 <code>forRootAsync()</code> 방법을 사용합니다. 가장 역동적인 모듈과 마찬가지로 Nest는 동기화 구성을 위한 여러 기법을 제공합니다.</p>
<p>1개의 기술은 공장 기능을 이용하기 위한 것입니다. 다른 공장 프로바이더 같이, 공장 기능은 <code>async</code>일 수 있고 <code>inject</code>를 통해서 <code>inject</code> 의존성을 할 수 있습니다: <a href="#/fundamentals/custom-providers#factory-providers-usefactory">↗ factory providers</a></p>
<pre data-lang="typescript"><code>MikroOrmModule.forRootAsync({
  imports: [ConfigModule],
  useFactory: (configService: ConfigService) =&gt; ({
    dbName: configService.getOrThrow&lt;string&gt;('DB_NAME'),
    autoLoadEntities: true,
    metadataProvider: ReflectMetadataProvider,
  }),
  inject: [ConfigService],
  driver: SqliteDriver,
});</code></pre>
<blockquote>
<p>경고 <code>driver</code> 옵션은 <code>useFactory</code> 옆에, 위와 같이 설정한다. 모듈은 <code>driver</code> 규격 <code>EntityManager</code> 및 <code>MikroORM</code> 클래스를 주입 토큰으로 등록하기 전에 <code>driver</code>을 알아야합니다. <code>driver</code> 패키지에서 <code>EntityManager</code>를 주입하지 않고 의존도 오류가 발생했습니다.</p>
</blockquote>
<p>또는, 당신은 아래에 표시된 것과 같이 공장 대신에 종류를 사용하여 <code>MikroOrmModule</code>를 구성할 수 있습니다:</p>
<pre data-lang="typescript"><code>MikroOrmModule.forRootAsync({
  useClass: MikroOrmConfigService,
  driver: SqliteDriver,
});</code></pre>
<p><code>MikroOrmModule</code> 내부 <code>MikroOrmConfigService</code>의 즉석 구조로 필요한 옵션 객체를 생성하는 것을 사용합니다. 이 예에서 <code>MikroOrmConfigService</code>은 <code>MikroOrmOptionsFactory</code> 인터페이스를 구현해야 하며 아래에서 볼 수 있습니다. <code>MikroOrmModule</code>는 공급된 클래스의 즉석 객체에 <code>createMikroOrmOptions()</code> 메소드를 호출합니다.</p>
<pre data-lang="typescript"><code>import { Injectable } from '@nestjs/common';
import { MikroOrmModuleOptions, MikroOrmOptionsFactory } from '@mikro-orm/nestjs';
import { ReflectMetadataProvider } from '@mikro-orm/decorators/legacy';

@Injectable()
export class MikroOrmConfigService implements MikroOrmOptionsFactory {
  createMikroOrmOptions(): MikroOrmModuleOptions {
    return {
      dbName: 'my-db-name.sqlite3',
      autoLoadEntities: true,
      metadataProvider: ReflectMetadataProvider,
    };
  }
}</code></pre>
<p><code>MikroOrmModule</code> 내부의 개인 복사를 만드는 대신 기존 옵션 프로바이더를 재사용하려면 <code>useExisting</code> 구문을 사용하십시오. 프로바이더는 <code>MikroOrmOptionsFactory</code> 공용영역을 실행해야 하고, <code>imports</code>에 목록으로 만들어진 단위는 그것을 내보내기해야 합니다:</p>
<pre data-lang="typescript"><code>MikroOrmModule.forRootAsync({
  imports: [DatabaseConfigModule],
  useExisting: MikroOrmConfigService,
  driver: SqliteDriver,
});</code></pre>
<h2 id="application-shutdown">Application 종료</h2>
<p><code>MikroOrmModule</code>은 ORM과 <code>onApplicationShutdown()</code> 라이프 사이클 후크에 데이터베이스 연결을 닫습니다. <code>app.close()</code>를 호출 할 때 통화를 나눕니다. 기본적으로, 하지만, Nest는 <code>SIGTERM</code>와 같은 프로세스 종료 신호를 듣지 않습니다. 따라서 처리가 종료되면 연결이 닫지 않습니다. 그 경우도 닫을 수 있도록, 폐쇄 후크를 활성화: <a href="#/fundamentals/lifecycle-events#application-shutdown">↗ shutdown hooks</a></p>
<pre data-lang="typescript"><code>// main.ts
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableShutdownHooks();
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<h2 id="observability">관측 가능성 개요</h2>
<p><a href="https://www.observe.nestjs.com/?ref=docs-mikroorm">NestJS Observe</a>, 공식 관찰 플랫폼, 구성이 없는 MikroORM 쿼리를 기록합니다. PostgreSQL, MySQL, MongoDB에서 SDK는, 배열된 복사 MikroORM를 포함하여, <code>pg</code>, <code>mysql2</code> 또는 <code>mongodb</code> 드라이버를 실행합니다. 이 모든 진술은, 그 값이 제거되고, 느린 요청은 대기 중 쿼리하는 것을 보여줍니다. MariaDB, SQLite 및 SQL Server는 아직 덮지 않습니다. <a href="#/observability/sdk#database-queries-and-outbound-http">데이터베이스 쿼리 및 아웃 바운드 HTTP</a>를 참조하십시오.</p>
<figure><img alt="A query opened in the waterfall" loading="lazy" src="https://www.observe.nestjs.com/docs/telemetry/sql.webp"/></figure>
<h2 id="example">예제</h2>
<p>MikroORM을 사용하여 NestJS를 사용하는 완벽한 애플리케이션을 위해 Nestjs-realworld-example-app 및 Nestjs-example-app 저장소를 참조하십시오. <a href="https://github.com/mikro-orm/nestjs-realworld-example-app">↗ nestjs-realworld-example-app</a> <a href="https://github.com/mikro-orm/nestjs-example-app">↗ nestjs-example-app</a></p>
`,
  en: `<p><a href="https://mikro-orm.io">MikroORM</a> is a TypeScript ORM for Node.js based on the Data Mapper, Unit of Work, and Identity Map patterns. It supports MongoDB, MySQL, MariaDB, PostgreSQL, SQLite, Microsoft SQL Server, and Oracle. The <code>@mikro-orm/nestjs</code> package integrates it with Nest: it registers the ORM and its <code>EntityManager</code> as providers, provides repository injection, creates a request context for every HTTP request, and closes the database connection when the application shuts down.</p>
<p>This chapter covers the Nest-specific parts of the integration. See the <a href="https://mikro-orm.io/docs">MikroORM documentation</a> for complete coverage of the ORM itself.</p>
<blockquote>
<p><strong>Note</strong> <code>@mikro-orm/nestjs</code> is a third-party package and is not managed by the NestJS core team. Report any issues with the library in the <a href="https://github.com/mikro-orm/nestjs">mikro-orm/nestjs repository</a>.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> This chapter targets MikroORM v7 and <code>@mikro-orm/nestjs</code> v7. If you're upgrading from MikroORM v6, see the <a href="https://mikro-orm.io/docs/upgrading-v6-to-v7">MikroORM v6 to v7 upgrading guide</a>.</p>
</blockquote>
<h2 id="installation">Installation</h2>
<p>Install the Nest module together with MikroORM, its decorators package, and the driver for your database. This chapter uses SQLite:</p>
<pre data-lang="bash"><code>$ npm i @mikro-orm/nestjs @mikro-orm/core @mikro-orm/decorators @mikro-orm/sqlite</code></pre>
<p>MikroORM provides a driver package for each supported database, such as <code>@mikro-orm/postgresql</code>, <code>@mikro-orm/mysql</code>, and <code>@mikro-orm/mongodb</code>. See the <a href="https://mikro-orm.io/docs/quick-start#installation">MikroORM quick start guide</a> for the full list.</p>
<blockquote>
<p><strong>Hint</strong> Since MikroORM v7, decorators are no longer exported from <code>@mikro-orm/core</code>. Nest projects use legacy (experimental) decorators, so import decorators such as <code>@Entity()</code> and <code>@Property()</code> from <code>@mikro-orm/decorators/legacy</code>. Import <code>EntityManager</code>, <code>EntityRepository</code>, and <code>MikroORM</code> from your driver package (e.g., <code>@mikro-orm/sqlite</code>), and other types (e.g., the <code>EntityRepositoryType</code> symbol) from <code>@mikro-orm/core</code>. The snippets in this chapter include the relevant import statements.</p>
</blockquote>
<p>Once the installation is complete, import the <code>MikroOrmModule</code> into the root <code>AppModule</code>:</p>
<pre data-lang="typescript"><code>// app.module.ts
import { Module } from '@nestjs/common';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { ReflectMetadataProvider } from '@mikro-orm/decorators/legacy';
import { SqliteDriver } from '@mikro-orm/sqlite';

@Module({
  imports: [
    MikroOrmModule.forRoot({
      driver: SqliteDriver,
      dbName: 'my-db-name.sqlite3',
      entities: ['./dist/**/*.entity.js'],
      entitiesTs: ['./src/**/*.entity.ts'],
      metadataProvider: ReflectMetadataProvider,
    }),
  ],
})
export class AppModule {}</code></pre>
<p>The <code>forRoot()</code> method accepts the same configuration object as <code>MikroORM.init()</code>. See the <a href="https://mikro-orm.io/docs/configuration">MikroORM configuration documentation</a> for the complete list of options. The <code>entities</code> and <code>entitiesTs</code> glob patterns tell MikroORM where to find your entity files: it uses <code>entitiesTs</code> when it runs from TypeScript sources and <code>entities</code> when it runs from compiled JavaScript (see <a href="https://mikro-orm.io/docs/folder-based-discovery">folder-based discovery</a>).</p>
<blockquote>
<p><strong>Hint</strong> Since MikroORM v7, <code>ReflectMetadataProvider</code> is no longer the default metadata provider. Set it explicitly, as shown above, to let MikroORM infer property types from the metadata that TypeScript emits for legacy decorators.</p>
</blockquote>
<p>In addition, <code>forRoot()</code> supports the following Nest-specific options, all described later in this chapter:</p>
<table>
<tr>
<td><code>autoLoadEntities</code></td>
<td>If <code>true</code>, entities registered through <code>forFeature()</code> are added to the configuration automatically (default: <code>false</code>)</td>
</tr>
<tr>
<td><code>registerRequestContext</code></td>
<td>If <code>true</code>, registers a middleware that creates a request context for every HTTP request (default: <code>true</code>)</td>
</tr>
<tr>
<td><code>forRoutesPath</code></td>
<td>The route path that the request context middleware applies to (default: all routes)</td>
</tr>
<tr>
<td><code>scope</code></td>
<td>The <a href="#/fundamentals/injection-scopes">injection scope</a> of the <code>EntityManager</code> provider (default: <code>Scope.DEFAULT</code>)</td>
</tr>
<tr>
<td><code>contextName</code></td>
<td>The name of the connection, required when you connect to <a href="#/data/mikroorm#multiple-databases">multiple databases</a></td>
</tr>
</table>
<p>Alternatively, you can keep your configuration in a separate <code>mikro-orm.config.ts</code> file, which the <a href="https://mikro-orm.io/docs/quick-start#setting-up-the-commandline-tool">MikroORM CLI</a> uses as well. The <code>defineConfig()</code> helper exported by your driver package sets the <code>driver</code> option for you:</p>
<pre data-lang="typescript"><code>// mikro-orm.config.ts
import { ReflectMetadataProvider } from '@mikro-orm/decorators/legacy';
import { defineConfig } from '@mikro-orm/sqlite';

export default defineConfig({
  dbName: 'my-db-name.sqlite3',
  entities: ['./dist/**/*.entity.js'],
  entitiesTs: ['./src/**/*.entity.ts'],
  metadataProvider: ReflectMetadataProvider,
});</code></pre>
<p>Then pass the configuration to <code>forRoot()</code>. Since MikroORM v7, <code>forRoot()</code> no longer accepts an empty argument list, so you must pass the configuration explicitly:</p>
<pre data-lang="typescript"><code>// app.module.ts
import { Module } from '@nestjs/common';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import config from './mikro-orm.config.js';

@Module({
  imports: [MikroOrmModule.forRoot(config)],
})
export class AppModule {}</code></pre>
<p>Afterward, the <code>MikroORM</code> and <code>EntityManager</code> objects are available for injection across the entire project, without importing any module elsewhere:</p>
<pre data-lang="typescript"><code>import { Injectable } from '@nestjs/common';
import { EntityManager, MikroORM } from '@mikro-orm/sqlite';

@Injectable()
export class AppService {
  constructor(
    private readonly orm: MikroORM,
    private readonly em: EntityManager,
  ) {}
}</code></pre>
<blockquote>
<p><strong>Note</strong> Import <code>EntityManager</code> and <code>MikroORM</code> from the <code>@mikro-orm/&lt;driver&gt;</code> package, where <code>&lt;driver&gt;</code> is <code>sqlite</code>, <code>postgresql</code>, <code>mysql</code>, or whichever driver you use, to get the driver-specific API. If you have <code>@mikro-orm/sql</code> installed as a dependency, you can also import the <code>EntityManager</code> from there. The generic classes exported by <code>@mikro-orm/core</code> are registered as injection tokens as well.</p>
</blockquote>
<h2 id="repositories">Repositories</h2>
<p>MikroORM supports the repository design pattern, so each entity has its own repository. See the <a href="https://mikro-orm.io/docs/repositories">MikroORM repositories documentation</a> for details. To continue the example, define a <code>Photo</code> entity:</p>
<pre data-lang="typescript"><code>// photo/photo.entity.ts
import { Entity, PrimaryKey, Property } from '@mikro-orm/decorators/legacy';

@Entity()
export class Photo {
  @PrimaryKey()
  id: number;

  @Property()
  name: string;
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Besides decorators, MikroORM can define entities with the <code>defineEntity()</code> helper or the <code>EntitySchema</code> class. Learn more in the <a href="https://mikro-orm.io/docs/defining-entities">MikroORM defining entities guide</a>.</p>
</blockquote>
<p>To define which repositories are registered in the current scope, use the <code>forFeature()</code> method:</p>
<pre data-lang="typescript"><code>// photo/photo.module.ts
import { Module } from '@nestjs/common';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { Photo } from './photo.entity.js';
import { PhotoService } from './photo.service.js';
import { PhotoController } from './photo.controller.js';

@Module({
  imports: [MikroOrmModule.forFeature([Photo])],
  providers: [PhotoService],
  controllers: [PhotoController],
})
export class PhotoModule {}</code></pre>
<blockquote>
<p><strong>Note</strong> Don't register your base entities via <code>forFeature()</code>, as there are no repositories for them. Base entities do, however, need to be part of the ORM configuration (e.g., the <code>entities</code> option of <code>forRoot()</code>).</p>
</blockquote>
<p>Then import the <code>PhotoModule</code> into the root <code>AppModule</code>:</p>
<pre data-lang="typescript"><code>// app.module.ts
import { Module } from '@nestjs/common';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import config from './mikro-orm.config.js';
import { PhotoModule } from './photo/photo.module.js';

@Module({
  imports: [MikroOrmModule.forRoot(config), PhotoModule],
})
export class AppModule {}</code></pre>
<p>You can now inject the <code>Photo</code> repository into the <code>PhotoService</code> using the <code>@InjectRepository()</code> decorator:</p>
<pre data-lang="typescript"><code>// photo/photo.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@mikro-orm/nestjs';
import { EntityManager, EntityRepository } from '@mikro-orm/sqlite';
import { Photo } from './photo.entity.js';

@Injectable()
export class PhotoService {
  constructor(
    @InjectRepository(Photo)
    private readonly photoRepository: EntityRepository&lt;Photo&gt;,
    private readonly em: EntityManager,
  ) {}

  findAll(): Promise&lt;Photo[]&gt; {
    return this.photoRepository.findAll();
  }

  findOne(id: number): Promise&lt;Photo | null&gt; {
    return this.photoRepository.findOne({ id });
  }

  async create(name: string): Promise&lt;Photo&gt; {
    const photo = this.photoRepository.create({ name });
    await this.em.flush();
    return photo;
  }

  async remove(id: number): Promise&lt;void&gt; {
    const photo = await this.photoRepository.findOneOrFail({ id });
    await this.em.remove(photo).flush();
  }
}</code></pre>
<p>Repositories don't have <code>persist()</code> or <code>flush()</code> methods, so write operations go through the <code>EntityManager</code>, which implements the <a href="https://mikro-orm.io/docs/unit-of-work">Unit of Work</a> pattern. The repository's <code>create()</code> method marks the new entity for persistence, and <code>em.flush()</code> writes all pending changes to the database in a single transaction.</p>
<h2 id="using-custom-repositories">Using custom repositories</h2>
<p>To add your own query methods, extend <code>EntityRepository</code> and point the entity to your class through the <code>repository</code> option:</p>
<pre data-lang="typescript"><code>// author/author.entity.ts
import { EntityRepositoryType } from '@mikro-orm/core';
import { Entity, PrimaryKey, Property } from '@mikro-orm/decorators/legacy';
import { AuthorRepository } from './author.repository.js';

@Entity({ repository: () =&gt; AuthorRepository })
export class Author {
  // enables type inference in \`em.getRepository()\`
  [EntityRepositoryType]?: AuthorRepository;

  @PrimaryKey()
  id: number;

  @Property()
  name: string;
}</code></pre>
<pre data-lang="typescript"><code>// author/author.repository.ts
import { EntityRepository } from '@mikro-orm/sqlite';
import { Author } from './author.entity.js';

export class AuthorRepository extends EntityRepository&lt;Author&gt; {
  findByName(name: string): Promise&lt;Author | null&gt; {
    return this.findOne({ name });
  }
}</code></pre>
<p>When you pass the <code>Author</code> entity to <code>forFeature()</code>, the module also registers the custom repository class itself as a provider. You can therefore inject it by its class, without the <code>@InjectRepository()</code> decorator:</p>
<pre data-lang="typescript"><code>@Injectable()
export class AuthorService {
  constructor(private readonly authorRepository: AuthorRepository) {}
}</code></pre>
<h2 id="load-entities-automatically">Load entities automatically</h2>
<p>Manually adding entities to the <code>entities</code> array of the configuration can be tedious. In addition, referencing entities from the root module breaks application domain boundaries and leaks implementation details to other parts of the application. Glob paths solve this issue, but they don't work when you bundle your application (e.g., in a <a href="#/cli/monorepo">monorepo</a>): MikroORM looks up the matching files at runtime, and a bundle doesn't contain them as separate files.</p>
<p>As an alternative, you can load entities automatically by setting the <code>autoLoadEntities</code> property of the configuration object (passed into the <code>forRoot()</code> method) to <code>true</code>, as shown below:</p>
<pre data-lang="typescript"><code>// app.module.ts
import { Module } from '@nestjs/common';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { ReflectMetadataProvider } from '@mikro-orm/decorators/legacy';
import { SqliteDriver } from '@mikro-orm/sqlite';

@Module({
  imports: [
    MikroOrmModule.forRoot({
      driver: SqliteDriver,
      dbName: 'my-db-name.sqlite3',
      metadataProvider: ReflectMetadataProvider,
      autoLoadEntities: true,
    }),
  ],
})
export class AppModule {}</code></pre>
<p>With this option enabled, every entity registered through the <code>forFeature()</code> method is automatically added to the <code>entities</code> array of the configuration object.</p>
<blockquote>
<p><strong>Note</strong> Entities that aren't registered through the <code>forFeature()</code> method, but are only referenced from an entity (via a relationship), won't be included by the <code>autoLoadEntities</code> setting.</p>
</blockquote>
<blockquote>
<p><strong>Note</strong> <code>autoLoadEntities</code> has no effect on the MikroORM CLI, which still needs a CLI config with the full list of entities. You can use globs there, however, as the CLI doesn't run your bundle.</p>
</blockquote>
<h2 id="request-context">Request context</h2>
<p>MikroORM keeps loaded entities in an <a href="https://mikro-orm.io/docs/identity-map">identity map</a>, which must not be shared between concurrent requests. Each request needs its own fork of the <code>EntityManager</code>, with a clean identity map. The <code>MikroOrmModule</code> handles this for you: it registers a middleware for all routes that runs each HTTP request inside a <code>RequestContext</code>. Within that context, the global <code>EntityManager</code> that you inject (and every repository that depends on it) transparently delegates to the request's fork.</p>
<p>Outside of a request context, MikroORM refuses to use the global <code>EntityManager</code> for operations that depend on the identity map, such as <code>find()</code> or <code>flush()</code>, and throws a <code>ValidationError</code>. The <a href="#/data/mikroorm#request-scoped-handlers-in-queues">next section</a> shows how to create a context for code that doesn't run as part of an HTTP request.</p>
<p>To apply the middleware to a subset of routes only, set the <code>forRoutesPath</code> option. To disable it, set <code>registerRequestContext</code> to <code>false</code>. For example, instead of using the middleware, you can let Nest create an <code>EntityManager</code> fork for every request by making the <code>EntityManager</code> provider <a href="#/fundamentals/injection-scopes">request-scoped</a>:</p>
<pre data-lang="typescript"><code>// app.module.ts
import { Module, Scope } from '@nestjs/common';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import config from './mikro-orm.config.js';

@Module({
  imports: [
    MikroOrmModule.forRoot({
      ...config,
      registerRequestContext: false,
      scope: Scope.REQUEST,
    }),
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p><strong>Warning</strong> With <code>scope: Scope.REQUEST</code>, every provider that depends on the <code>EntityManager</code> (including repositories) becomes request-scoped as well. This affects performance, as described in the <a href="#/fundamentals/injection-scopes#performance">injection scopes chapter</a>.</p>
</blockquote>
<h2 id="request-scoped-handlers-in-queues">Request scoped handlers in queues</h2>
<p>Middleware only runs for HTTP requests. Code outside of that flow, such as <a href="#/application/queues">queue</a> consumers and <a href="#/application/task-scheduling">scheduled tasks</a>, has no request context, so you need to create one yourself.</p>
<p>For these methods, use the <code>@CreateRequestContext()</code> decorator. It forks the <code>EntityManager</code> and runs the decorated <code>async</code> method inside a new context. The decorator looks up the <code>EntityManager</code> through the <code>orm</code> property (a <code>MikroORM</code> instance) or the <code>em</code> property (an <code>EntityManager</code>) of the class, so inject one of them under that name:</p>
<pre data-lang="typescript"><code>import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { CreateRequestContext } from '@mikro-orm/decorators/legacy';
import { MikroORM } from '@mikro-orm/sqlite';
import { Photo } from './photo.entity.js';

@Injectable()
export class PhotoStatsService {
  private readonly logger = new Logger(PhotoStatsService.name);

  constructor(private readonly orm: MikroORM) {}

  @Cron(CronExpression.EVERY_HOUR)
  @CreateRequestContext()
  async logPhotoCount() {
    // runs in a separate context, with its own identity map
    const count = await this.orm.em.count(Photo);
    this.logger.log(\`Found \${count} photos\`);
  }
}</code></pre>
<blockquote>
<p><strong>Warning</strong> Place <code>@CreateRequestContext()</code> directly above the method, below other method decorators such as <code>@Cron()</code>. The decorator replaces the method with a wrapper. Decorators listed above it attach their metadata to that wrapper, but decorators listed below it attach their metadata to the original method, which Nest never sees (in this example, the cron job wouldn't be registered).</p>
</blockquote>
<blockquote>
<p><strong>Note</strong> As the name suggests, this decorator always creates a new context, as opposed to its alternative <code>@EnsureRequestContext()</code>, which creates one only if the method isn't already running inside another context. Before MikroORM v6, <code>@CreateRequestContext()</code> was called <code>@UseRequestContext()</code>, and before v7, it was exported from <code>@mikro-orm/core</code>.</p>
</blockquote>
<h2 id="transactions">Transactions</h2>
<p>MikroORM queues all write operations until you call <code>em.flush()</code>, which then wraps them in a single transaction. To control the transaction boundaries yourself, for example, to flush several times or to combine the changes with other queries, use the <code>em.transactional()</code> method:</p>
<pre data-lang="typescript"><code>import { Injectable } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/sqlite';
import { Photo } from './photo.entity.js';

@Injectable()
export class PhotoService {
  constructor(private readonly em: EntityManager) {}

  async createMany(names: string[]): Promise&lt;void&gt; {
    await this.em.transactional(async (em) =&gt; {
      for (const name of names) {
        em.create(Photo, { name });
      }
    });
  }
}</code></pre>
<p>The callback receives a forked <code>EntityManager</code> that runs inside the transaction. When the callback completes, MikroORM flushes the fork and commits the transaction. If the callback throws, MikroORM rolls the transaction back and rethrows the error.</p>
<p>Alternatively, use the <code>@Transactional()</code> decorator, which wraps the decorated <code>async</code> method in <code>em.transactional()</code>:</p>
<pre data-lang="typescript"><code>import { Injectable } from '@nestjs/common';
import { Transactional } from '@mikro-orm/decorators/legacy';
import { EntityManager } from '@mikro-orm/sqlite';
import { Photo } from './photo.entity.js';

@Injectable()
export class PhotoService {
  constructor(private readonly em: EntityManager) {}

  @Transactional()
  async createMany(names: string[]): Promise&lt;void&gt; {
    for (const name of names) {
      this.em.create(Photo, { name });
    }
  }
}</code></pre>
<p>Like <code>@CreateRequestContext()</code>, the decorator finds the <code>EntityManager</code> through the <code>em</code> or <code>orm</code> property of the class, and falls back to the current context if the class has neither. When called inside another transaction, <code>em.transactional()</code> starts a nested transaction (a savepoint), while <code>@Transactional()</code> joins the existing transaction by default. See the <a href="https://mikro-orm.io/docs/transactions">MikroORM transactions documentation</a> for propagation options, isolation levels, and locking.</p>
<h2 id="serialization">Serialization</h2>
<p>MikroORM entities have a <code>toJSON()</code> method that applies MikroORM's <a href="https://mikro-orm.io/docs/serializing">serialization rules</a>: it omits hidden properties, applies custom property serializers, and serializes populated relations as nested objects and unpopulated relations as their primary keys. When a route handler returns an entity, Nest converts it to JSON, so these rules apply automatically.</p>
<blockquote>
<p><strong>Warning</strong> Don't use <a href="#/application/serialization">Nest's built-in serializer</a> (the <code>ClassSerializerInterceptor</code>) with MikroORM entities. It relies on <code>class-transformer</code>, which doesn't understand the wrappers that MikroORM uses for relations: it serializes the internal structure of a <code>Reference</code>, and traversing a <code>Collection</code> leads to infinite recursion (a "Maximum call stack size exceeded" error).</p>
</blockquote>
<p>Instead, configure serialization on the entity with MikroORM's options:</p>
<pre data-lang="typescript"><code>// book/book.entity.ts
import { type Rel } from '@mikro-orm/core';
import { Entity, ManyToOne, PrimaryKey, Property } from '@mikro-orm/decorators/legacy';
import { Author } from '../author/author.entity.js';

@Entity()
export class Book {
  @PrimaryKey()
  id: number;

  @Property()
  title: string;

  @Property({ hidden: true }) // Equivalent of class-transformer's \`@Exclude()\`
  hiddenField: number = Date.now();

  @Property({ persist: false }) // Similar to class-transformer's \`@Expose()\`. Only exists in memory, but is serialized.
  count?: number;

  @ManyToOne(() =&gt; Author, {
    serializer: (author: Author) =&gt; author.name,
    serializedName: 'authorName',
  }) // Equivalent of class-transformer's \`@Transform()\`
  author: Rel&lt;Author&gt;;
}</code></pre>
<blockquote>
<p><strong>Hint</strong> When entities reference each other, wrap the relation's type in <code>Rel&lt;T&gt;</code> (or use <code>Ref&lt;T&gt;</code>) from <code>@mikro-orm/core</code>, and pass the target entity to the relation decorator, as shown above. Otherwise, TypeScript emits decorator metadata that references the related class directly. In ESM projects, the circular imports between entity files then fail at startup with a <code>ReferenceError</code> (e.g., "Cannot access 'Author' before initialization").</p>
</blockquote>
<p>To control serialization for a single route handler, convert the entity explicitly with the <code>serialize()</code> function, which is exported by your driver package and by <code>@mikro-orm/core</code>. It accepts options such as <code>populate</code>, <code>exclude</code>, <code>fields</code>, and <code>groups</code>:</p>
<pre data-lang="typescript"><code>@Get(':id')
async findOne(@Param('id', ParseIntPipe) id: number) {
  const book = await this.em.findOneOrFail(Book, { id }, { populate: ['author'] });
  return serialize(book, { fields: ['title', 'author'] }); // { title: '...', authorName: '...' }
}</code></pre>
<p>To get a plain object with the default rules applied, call <code>wrap(entity).toObject()</code>.</p>
<h2 id="multiple-databases">Multiple databases</h2>
<p>To connect to multiple databases, call <code>MikroOrmModule.forRoot()</code> once per database, and give each connection a unique <code>contextName</code>. In this setup, set <code>registerRequestContext</code> to <code>false</code> on every connection, because the default middleware only works with a single, unnamed connection. Instead, import <code>MikroOrmModule.forMiddleware()</code> once. Its middleware creates a request context that covers all connections:</p>
<pre data-lang="typescript"><code>// app.module.ts
import { Module } from '@nestjs/common';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { ReflectMetadataProvider } from '@mikro-orm/decorators/legacy';
import { SqliteDriver } from '@mikro-orm/sqlite';
import { Album } from './album/album.entity.js';
import { Photo } from './photo/photo.entity.js';

@Module({
  imports: [
    MikroOrmModule.forRoot({
      contextName: 'photos',
      registerRequestContext: false,
      driver: SqliteDriver,
      dbName: 'photos.sqlite3',
      entities: [Photo],
      metadataProvider: ReflectMetadataProvider,
    }),
    MikroOrmModule.forRoot({
      contextName: 'albums',
      registerRequestContext: false,
      driver: SqliteDriver,
      dbName: 'albums.sqlite3',
      entities: [Album],
      metadataProvider: ReflectMetadataProvider,
    }),
    MikroOrmModule.forMiddleware(),
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p><strong>Notice</strong> If you use <code>MikroOrmModule.forRootAsync()</code>, set the <code>contextName</code> next to <code>useFactory</code>, not inside the options object that the factory returns.</p>
</blockquote>
<p>With this setup, pass the context name to the <code>forFeature()</code> method and the <code>@InjectRepository()</code> decorator:</p>
<pre data-lang="typescript"><code>// album/album.module.ts
@Module({
  imports: [MikroOrmModule.forFeature([Album], 'albums')],
  providers: [AlbumService],
})
export class AlbumModule {}</code></pre>
<p>To inject the <code>MikroORM</code> or <code>EntityManager</code> of a specific connection, use the <code>@InjectMikroORM()</code> and <code>@InjectEntityManager()</code> decorators:</p>
<pre data-lang="typescript"><code>// album/album.service.ts
import { Injectable } from '@nestjs/common';
import { InjectEntityManager, InjectMikroORM, InjectRepository } from '@mikro-orm/nestjs';
import { EntityManager, EntityRepository, MikroORM } from '@mikro-orm/sqlite';
import { Album } from './album.entity.js';

@Injectable()
export class AlbumService {
  constructor(
    @InjectRepository(Album, 'albums')
    private readonly albumRepository: EntityRepository&lt;Album&gt;,
    @InjectEntityManager('albums')
    private readonly em: EntityManager,
    @InjectMikroORM('albums')
    private readonly orm: MikroORM,
  ) {}
}</code></pre>
<p>To inject all registered <code>MikroORM</code> instances as an array, use the <code>@InjectMikroORMs()</code> decorator.</p>
<h2 id="testing">Testing</h2>
<p>When unit testing an application, you usually want to avoid a database connection, which keeps test suites independent and fast. However, your classes might depend on repositories and the <code>EntityManager</code>. To resolve these classes, provide mock implementations using <a href="#/fundamentals/custom-providers">custom providers</a>.</p>
<p>The <code>@mikro-orm/nestjs</code> package exposes a <code>getRepositoryToken()</code> function that returns a prepared injection token based on a given entity (e.g., <code>'PhotoRepository'</code> for the <code>Photo</code> entity), allowing you to mock the repository. For a custom repository, use its class as the token:</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { getRepositoryToken } from '@mikro-orm/nestjs';
import { EntityManager } from '@mikro-orm/sqlite';
import { Photo } from './photo.entity.js';
import { PhotoService } from './photo.service.js';

@Module({
  providers: [
    PhotoService,
    {
      // or, for a custom repository: \`provide: PhotoRepository\`
      provide: getRepositoryToken(Photo),
      useValue: mockedRepository,
    },
    {
      provide: EntityManager,
      useValue: mockedEntityManager,
    },
  ],
})
export class PhotoModule {}</code></pre>
<p>Now the <code>mockedRepository</code> object is injected wherever a class in this module asks for the <code>Photo</code> repository using the <code>@InjectRepository(Photo)</code> decorator. For <a href="#/data/mikroorm#multiple-databases">multiple databases</a>, pass the context name as the second argument, e.g., <code>getRepositoryToken(Album, 'albums')</code>.</p>
<h2 id="async-configuration">Async configuration</h2>
<p>When you need to pass module options asynchronously instead of statically, use the <code>forRootAsync()</code> method. As with most dynamic modules, Nest provides several techniques for async configuration.</p>
<p>One technique is to use a factory function. Like other <a href="#/fundamentals/custom-providers#factory-providers-usefactory">factory providers</a>, the factory function can be <code>async</code> and can inject dependencies through <code>inject</code>:</p>
<pre data-lang="typescript"><code>MikroOrmModule.forRootAsync({
  imports: [ConfigModule],
  useFactory: (configService: ConfigService) =&gt; ({
    dbName: configService.getOrThrow&lt;string&gt;('DB_NAME'),
    autoLoadEntities: true,
    metadataProvider: ReflectMetadataProvider,
  }),
  inject: [ConfigService],
  driver: SqliteDriver,
});</code></pre>
<blockquote>
<p><strong>Warning</strong> Set the <code>driver</code> option next to <code>useFactory</code>, as shown above. The module needs to know the driver before it calls the factory, to register the driver-specific <code>EntityManager</code> and <code>MikroORM</code> classes as injection tokens. Without it, injecting the <code>EntityManager</code> from your driver package fails with a dependency resolution error.</p>
</blockquote>
<p>Alternatively, you can configure the <code>MikroOrmModule</code> using a class instead of a factory, as shown below:</p>
<pre data-lang="typescript"><code>MikroOrmModule.forRootAsync({
  useClass: MikroOrmConfigService,
  driver: SqliteDriver,
});</code></pre>
<p>The construction above instantiates <code>MikroOrmConfigService</code> inside <code>MikroOrmModule</code>, using it to create the required options object. In this example, the <code>MikroOrmConfigService</code> has to implement the <code>MikroOrmOptionsFactory</code> interface, as shown below. The <code>MikroOrmModule</code> calls the <code>createMikroOrmOptions()</code> method on the instantiated object of the supplied class.</p>
<pre data-lang="typescript"><code>import { Injectable } from '@nestjs/common';
import { MikroOrmModuleOptions, MikroOrmOptionsFactory } from '@mikro-orm/nestjs';
import { ReflectMetadataProvider } from '@mikro-orm/decorators/legacy';

@Injectable()
export class MikroOrmConfigService implements MikroOrmOptionsFactory {
  createMikroOrmOptions(): MikroOrmModuleOptions {
    return {
      dbName: 'my-db-name.sqlite3',
      autoLoadEntities: true,
      metadataProvider: ReflectMetadataProvider,
    };
  }
}</code></pre>
<p>To reuse an existing options provider instead of creating a private copy inside the <code>MikroOrmModule</code>, use the <code>useExisting</code> syntax. The provider must implement the <code>MikroOrmOptionsFactory</code> interface, and a module listed in <code>imports</code> must export it:</p>
<pre data-lang="typescript"><code>MikroOrmModule.forRootAsync({
  imports: [DatabaseConfigModule],
  useExisting: MikroOrmConfigService,
  driver: SqliteDriver,
});</code></pre>
<h2 id="application-shutdown">Application shutdown</h2>
<p>The <code>MikroOrmModule</code> closes the ORM and its database connection in the <code>onApplicationShutdown()</code> lifecycle hook, which Nest calls when you call <code>app.close()</code>. By default, however, Nest doesn't listen for process termination signals such as <code>SIGTERM</code>, so the connection isn't closed when the process is terminated. To close it in that case too, enable <a href="#/fundamentals/lifecycle-events#application-shutdown">shutdown hooks</a>:</p>
<pre data-lang="typescript"><code>// main.ts
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableShutdownHooks();
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<h2 id="observability">Observability</h2>
<p><a href="https://www.observe.nestjs.com/?ref=docs-mikroorm" title="NestJS Observe">NestJS Observe</a>, our official observability platform, records MikroORM queries with no configuration. On PostgreSQL, MySQL, and MongoDB, the SDK instruments the driver underneath (<code>pg</code>, <code>mysql2</code>, or <code>mongodb</code>, including a nested copy MikroORM installs when versions disagree), so every statement is a span under the provider method that ran it, with its values removed, and a slow request shows which query it was waiting on. MariaDB, SQLite, and SQL Server aren't covered yet. See <a href="#/observability/sdk#database-queries-and-outbound-http">Database queries and outbound HTTP</a>.</p>
<figure><img alt="A query opened in the waterfall" loading="lazy" src="https://www.observe.nestjs.com/docs/telemetry/sql.webp"/></figure>
<h2 id="example">Example</h2>
<p>For complete applications that use NestJS with MikroORM, see the <a href="https://github.com/mikro-orm/nestjs-realworld-example-app">nestjs-realworld-example-app</a> and <a href="https://github.com/mikro-orm/nestjs-example-app">nestjs-example-app</a> repositories.</p>
`
})
