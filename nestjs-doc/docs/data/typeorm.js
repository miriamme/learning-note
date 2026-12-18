registerDocument("/data/typeorm", {
  ko: `<p><code>@nestjs/typeorm</code> 패키지는 Nest를 가진 <a href="https://github.com/typeorm/typeorm">TypeORM</a>을 통합합니다. TypeORM은 TypeScript에서 가장 성숙한 Object Relational Mappers (ORMs) 중 하나입니다. TypeScript에 쓰여진 때문에 Nest와 잘 통합됩니다.</p>
<p>시작하려면 필수 종속을 설치하십시오. 이 장은 <a href="https://www.mysql.com/">MySQL</a>을 사용하지만 TypeORM은 PostgreSQL, Oracle, Microsoft SQL Server 및 SQLite와 같은 다른 관계 데이터베이스를 지원하며, MongoDB와 같은 NoSQL 데이터베이스도 지원합니다. 이 장의 단계는 모든 데이터베이스 TypeORM 지원과 동일합니다. 데이터베이스에 대한 클라이언트 라이브러리를 설치해야 합니다.</p>
<pre data-lang="bash"><code>$ npm install --save @nestjs/typeorm typeorm mysql2</code></pre>
<p>설치가 완료되면 <code>TypeOrmModule</code>을 루트 <code>AppModule</code>로 가져가십시오.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'root',
      database: 'test',
      entities: [],
      synchronize: true,
    }),
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p>경고 생산에 있는 <code>synchronize: true</code>를 사용하지 마십시오; 그렇지 않으면, 당신은 생산 자료를 잃을 수 있습니다. <code>synchronize: process.env.NODE_ENV !== 'production'</code>와 함께 예시를 끄는 것은 자체에 충분하지 않습니다. 생산은 테이블을 전혀 얻지 않습니다. 대신 이전과 함께 스키마를 만듭니다. <a href="#/data/typeorm#migrations">↗ migrations</a></p>
</blockquote>
<p><code>forRoot()</code> 방법은 TypeORM <code>DataSource</code> 생성자에 의해 지원하는 모든 구성 속성을 허용합니다. 또한 다음의 추가 속성을 허용합니다. <a href="https://typeorm.io/docs/data-source/data-source-options#common-data-source-options">↗ DataSource constructor</a></p>
<table>
<tr>
<td><code>retryAttempts</code></td>
<td>데이터베이스에 연결하려고 시도 수 (기본값: <code>10</code>)</td>
</tr>
<tr>
<td><code>retryDelay</code></td>
<td>연결 재시 시도 사이의 지연, 밀리 초 (기본값 : <code>3000</code>)</td>
</tr>
<tr>
<td><code>toRetry</code></td>
<td>연결 오류를 수신하고 재발행 여부를 반환하는 기능. 기본적으로, 모든 오류가 재발행됩니다</td>
</tr>
<tr>
<td><code>verboseRetryLog</code></td>
<td><code>true</code>이면, 오류 메시지가 각 연결 재시그에 대한 로그 입력에 포함되어 있습니다 (기본값: <code>false</code>)</td>
</tr>
<tr>
<td><code>autoLoadEntities</code></td>
<td><code>true</code>이면, entities가 자동으로 로드됩니다 (기본값: <code>false</code>). 자동 로드 엔티티티를 참조하십시오. <a href="#/data/typeorm#auto-load-entities">↗ Auto-load entities</a></td>
</tr>
<tr>
<td><code>manualInitialization</code></td>
<td><code>true</code>이면, 모듈 초기화 중에 데이터 소스가 초기화되지 않아 연결이 설치되지 않고 마이그레이션이 실행되지 않습니다. <code>DataSource.initialize()</code>를 직접 호출하고 필요한 경우 핸들링을해야 합니다 (기본값 : <code>false</code>)</td>
</tr>
</table>
<blockquote>
<p>TypeORM 데이터 소스 옵션 문서에서 사용 가능한 옵션에 대해 자세히 알아보세요. <a href="https://typeorm.io/docs/data-source/data-source-options">↗ TypeORM data source options</a></p>
</blockquote>
<p>이 작업을 완료하면 어떤 모듈을 가져와서 프로젝트에서 TypeORM <code>DataSource</code> 및 <code>EntityManager</code> 객체를 어디에서 주입 할 수 있습니다. 예를 들어:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { DataSource } from 'typeorm';

@Module({
  imports: [TypeOrmModule.forRoot(), UsersModule],
})
export class AppModule {
  constructor(private dataSource: DataSource) {}
}</code></pre>
<pre data-lang='javascript title="app.module.js"'><code>import { DataSource } from 'typeorm';

@Dependencies(DataSource)
@Module({
  imports: [TypeOrmModule.forRoot(), UsersModule],
})
export class AppModule {
  constructor(dataSource) {
    this.dataSource = dataSource;
  }
}</code></pre>
<h2 id="repository-pattern">저장소 패턴</h2>
<p><a href="https://github.com/typeorm/typeorm">TypeORM</a>은 저장소 디자인 패턴을 지원하므로 각 법인은 자체 저장소를 가지고 있습니다. 데이터 소스에서 이러한 저장소를 얻을 수 있습니다.</p>
<p>예를 계속하려면 적어도 하나의 엔터티가 필요합니다. <code>User</code> 엔터티를 정의합시다.</p>
<pre data-lang='typescript title="user.entity.ts"'><code>import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ default: true })
  isActive: boolean;
}</code></pre>
<blockquote>
<p>TypeORM 문서에 대한 자세한 내용을 알아보십시오. <a href="https://typeorm.io/docs/entity/entities/">↗ TypeORM documentation</a></p>
</blockquote>
<p><code>User</code> 엔티티티티 파일은 <code>users</code> 디렉터리에 앉아 <code>UsersModule</code>과 관련된 모든 파일을 포함합니다. 원하는 모델 파일을 유지할 수 있지만 해당 모듈 디렉터리에서 도메인 근처의 배치를 권장합니다.</p>
<p><code>User</code> 엔티티티를 사용하기 위해서는 TypeORM이 <code>entities</code> 배열에 추가하여 <code>forRoot()</code> 옵션에 대해 알고 있습니다 (정적 glob 경로를 사용하지 않는 경우):</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users/user.entity.js';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'root',
      database: 'test',
      entities: [User],
      synchronize: true,
    }),
  ],
})
export class AppModule {}</code></pre>
<p>다음, <code>UsersModule</code>을 살펴 보자 :</p>
<pre data-lang='typescript title="users.module.ts"'><code>import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersService } from './users.service.js';
import { UsersController } from './users.controller.js';
import { User } from './user.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  providers: [UsersService],
  controllers: [UsersController],
})
export class UsersModule {}</code></pre>
<p>이 모듈은 현재 범위에 등록되어있는 <code>forFeature()</code> 메소드를 사용합니다. 그 곳에서 <code>User</code> 저장소를 <code>@InjectRepository()</code> 데코레이터로 <code>UsersService</code>로 주입 할 수 있습니다.</p>
<pre data-lang='typescript title="users.service.ts"'><code>import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity.js';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository&lt;User&gt;,
  ) {}

  findAll(): Promise&lt;User[]&gt; {
    return this.usersRepository.find();
  }

  findOne(id: number): Promise&lt;User | null&gt; {
    return this.usersRepository.findOneBy({ id });
  }

  async remove(id: number): Promise&lt;void&gt; {
    await this.usersRepository.delete(id);
  }
}</code></pre>
<pre data-lang='javascript title="users.service.js"'><code>import { Injectable, Dependencies } from '@nestjs/common';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from './user.entity.js';

@Injectable()
@Dependencies(getRepositoryToken(User))
export class UsersService {
  constructor(usersRepository) {
    this.usersRepository = usersRepository;
  }

  findAll() {
    return this.usersRepository.find();
  }

  findOne(id) {
    return this.usersRepository.findOneBy({ id });
  }

  async remove(id) {
    await this.usersRepository.delete(id);
  }
}</code></pre>
<blockquote>
<p>공지 <code>UsersModule</code>을 루트 <code>AppModule</code>로 가져갈 것을 잊지 마세요.</p>
</blockquote>
<p><code>TypeOrmModule.forFeature()</code>을 가져다 모듈 이외의 저장소를 사용하려면 프로바이더가 생성됩니다. 전체 모듈을 내보내기하여 이것을 할 수 있습니다.</p>
<pre data-lang='typescript title="users.module.ts"'><code>import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  exports: [TypeOrmModule]
})
export class UsersModule {}</code></pre>
<p>이제 <code>UsersModule</code>을 <code>UserHttpModule</code>로 가져가면 <code>@InjectRepository(User)</code>를 후자 모듈의 프로바이더에서 사용할 수 있습니다.</p>
<pre data-lang='typescript title="users-http.module.ts"'><code>import { Module } from '@nestjs/common';
import { UsersModule } from './users.module.js';
import { UsersService } from './users.service.js';
import { UsersController } from './users.controller.js';

@Module({
  imports: [UsersModule],
  providers: [UsersService],
  controllers: [UsersController]
})
export class UserHttpModule {}</code></pre>
<h2 id="relations">관계 설명.</h2>
<p>관계는 각 테이블에서 공통 필드에 따라 두 개 이상의 테이블 사이의 관계, 종종 차선 및 외국 키를 포함.</p>
<p>관계의 세 가지 유형이 있습니다.</p>
<table>
<tr>
<td><code>One-to-one</code></td>
<td>1차 테이블의 각 행에는 1개만 하나의 연관된 행이 있습니다. <code>@OneToOne()</code> 데코레이터를 사용하여 이 유형의 관계를 정의합니다.</td>
</tr>
<tr>
<td><code>One-to-many / Many-to-one</code></td>
<td>1차 테이블의 각 행에는 1개 이상 관련 행이 있습니다. <code>@OneToMany()</code> 및 <code>@ManyToOne()</code> 데코레이터를 사용하여 이 유형의 관계를 정의합니다.</td>
</tr>
<tr>
<td><code>Many-to-many</code></td>
<td>1 차 테이블의 각 행에는 많은 관련 행이 외국 테이블에 있고, 외국 테이블에 있는 각 행에는 많은 관계가 1 차적인 테이블에 있는 행이 있습니다. <code>@ManyToMany()</code> 데코레이터를 사용하여이 유형의 관계를 정의합니다.</td>
</tr>
</table>
<p>엔티티티티의 관계를 정의하려면 해당 <strong>데코레이터</strong>를 사용하십시오. 예를 들어, 각 <code>User</code>이 여러 사진을 가질 수 있다는 것을 정의하려면 <code>@OneToMany()</code> 데코레이터를 사용하십시오.</p>
<pre data-lang='typescript title="user.entity.ts"'><code>import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Photo } from '../photos/photo.entity.js';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ default: true })
  isActive: boolean;

  @OneToMany(type =&gt; Photo, photo =&gt; photo.user)
  photos: Photo[];
}</code></pre>
<blockquote>
<p>TypeORM의 관계에 대해 자세히 알아 보려면 TypeORM 문서를 방문하십시오. <a href="https://typeorm.io/docs/relations/relations">↗ TypeORM documentation</a></p>
</blockquote>
<h2 id="auto-load-entities">Auto-load entities</h2>
<p><code>entities</code>을 <code>entities</code>을 X 1 배열에 수동으로 추가하여 데이터 소스 옵션의 묶음이 될 수 있습니다. 또한, 루트 모듈에서 <code>entities</code>을 참조하는 것은 애플리케이션 도메인 경계와 누출 구현 세부 사항을 다른 부분에 애플리케이션. 이를 피하기 위해 <code>forRoot()</code>에서 <code>true</code>로 전달되는 옵션 객체의 <code>autoLoadEntities</code> 속성을 설정하십시오.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      ...
      autoLoadEntities: true,
    }),
  ],
})
export class AppModule {}</code></pre>
<p>이 옵션으로 활성화된 모든 엔티티티는 <code>forFeature()</code> 메소드를 통해 자동으로 <code>entities</code> 배열의 데이터 소스 옵션에 추가됩니다.</p>
<blockquote>
<p><code>forFeature()</code>을 통해 등록하지 않는 경고 엔티티티는 다른 엔티티티 (관계를 통해)에서만 참조되며 <code>autoLoadEntities</code> 설정에 의해 포함되지 않습니다.</p>
</blockquote>
<h2 id="separating-entity-definition">법인 정의를 구분합니다.</h2>
<p>당신은 모델 클래스에서 직접 엔티티티티와 그 열을 정의 할 수 있습니다, 데코레이터를 사용하여. 또는, 당신은 entities 및 그들의 열을 정의 할 수 있습니다. 별도의 파일에 대한 엔티티티티 스키마. <a href="https://typeorm.io/docs/entity/separating-entity-definition">↗ entity schemas</a></p>
<pre data-lang="typescript"><code>import { EntitySchema } from 'typeorm';
import { User } from './user.entity.js';

export const UserSchema = new EntitySchema&lt;User&gt;({
  name: 'User',
  target: User,
  columns: {
    id: {
      type: Number,
      primary: true,
      generated: true,
    },
    firstName: {
      type: String,
    },
    lastName: {
      type: String,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  relations: {
    photos: {
      type: 'one-to-many',
      target: 'Photo', // the name of the PhotoSchema
    },
  },
});</code></pre>
<blockquote>
<p><code>target</code> 옵션을 제공하면 <code>name</code> 옵션은 <code>target</code> 클래스의 <code>name</code>와 일치해야 합니다. <code>target</code>을 제공하지 않는 경우 <code>name</code>를 사용할 수 있습니다.</p>
</blockquote>
<p>Nest는 <code>EntitySchema</code> 인스턴스를 사용하여 엔티티티 클래스가 예상됩니다. 예를 들어:</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserSchema } from './user.schema.js';
import { UsersController } from './users.controller.js';
import { UsersService } from './users.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([UserSchema])],
  providers: [UsersService],
  controllers: [UsersController],
})
export class UsersModule {}</code></pre>
<h2 id="typeorm-transactions">TypeORM Transactions</h2>
<p>데이터베이스 거래는 데이터베이스에 대해 수행 한 단위이며, 일관성과 신뢰할 수 있는 방법으로 처리되며 다른 거래의 독립적 인 작업입니다. 일반적으로 거래는 데이터베이스에서 어떤 변경을 나타냅니다. <a href="https://en.wikipedia.org/wiki/Database_transaction">↗ database transaction</a></p>
<p>TypeORM 트랜잭션 처리에 대한 몇 가지 전략이 있습니다. 우리는 <code>QueryRunner</code> 클래스를 권장합니다. 트랜잭션을 통해 전체 제어를 제공하므로. <a href="https://typeorm.io/docs/advanced-topics/transactions/">↗ TypeORM transactions</a></p>
<p>먼저 <code>DataSource</code> 객체를 평소처럼 클래스로 주입합니다.</p>
<pre data-lang="typescript"><code>@Injectable()
export class UsersService {
  constructor(private dataSource: DataSource) {}
}</code></pre>
<blockquote>
<p><code>DataSource</code> 클래스는 <code>typeorm</code> 패키지에서 가져온 것입니다.</p>
</blockquote>
<p>그런 다음 거래를 만들려면:</p>
<pre data-lang="typescript"><code>async createMany(users: User[]) {
  const queryRunner = this.dataSource.createQueryRunner();

  await queryRunner.connect();
  await queryRunner.startTransaction();
  try {
    await queryRunner.manager.save(users[0]);
    await queryRunner.manager.save(users[1]);

    await queryRunner.commitTransaction();
  } catch (err) {
    // since we have errors, roll back the changes we made
    await queryRunner.rollbackTransaction();
  } finally {
    // you need to release a manually instantiated query runner
    await queryRunner.release();
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>dataSource</code>은 <code>QueryRunner</code>를 만들만 사용됩니다. 그러나이 클래스를 테스트하면 전체 <code>DataSource</code> 객체를 조롱해야 할 것입니다. 대신, 우리는 돕기 공장 클래스 (예, <code>QueryRunnerFactory</code>)을 권장합니다. 이는 트랜잭션을 관리하기 위해 필요한 방법과 인터페이스를 구현합니다. 이 방법은 똑똑하게 조롱한다.</p>
</blockquote>
<p>또는 <code>DataSource</code> 객체의 콜백 스타일 <code>transaction()</code> 메소드를 사용할 수 있습니다 (TypeORM 문서에서 트랜잭션을 작성하고 사용): <a href="https://typeorm.io/docs/advanced-topics/transactions/#creating-and-using-transactions">↗ Creating and using transactions</a></p>
<pre data-lang="typescript"><code>async createMany(users: User[]) {
  await this.dataSource.transaction(async manager =&gt; {
    await manager.save(users[0]);
    await manager.save(users[1]);
  });
}</code></pre>
<h2 id="subscribers">회사 소개</h2>
<p>TypeORM 가입자, 특정 단체 행사를들을 수 있습니다. <a href="https://typeorm.io/docs/advanced-topics/listeners-and-subscribers#what-is-a-subscriber">↗ subscribers</a></p>
<pre data-lang="typescript"><code>import {
  DataSource,
  EntitySubscriberInterface,
  EventSubscriber,
  InsertEvent,
} from 'typeorm';
import { User } from './user.entity.js';

@EventSubscriber()
export class UserSubscriber implements EntitySubscriberInterface&lt;User&gt; {
  constructor(dataSource: DataSource) {
    dataSource.subscribers.push(this);
  }

  listenTo() {
    return User;
  }

  beforeInsert(event: InsertEvent&lt;User&gt;) {
    console.log(\`BEFORE USER INSERTED: \`, event.entity);
  }
}</code></pre>
<blockquote>
<p>경고 이벤트 가입자는 요청시 할 수 없습니다. <a href="#/fundamentals/injection-scopes">↗ request-scoped</a></p>
</blockquote>
<p>이제 <code>UserSubscriber</code> 클래스를 <code>providers</code> 배열에 추가하십시오.</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.entity.js';
import { UsersController } from './users.controller.js';
import { UsersService } from './users.service.js';
import { UserSubscriber } from './user.subscriber.js';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  providers: [UsersService, UserSubscriber],
  controllers: [UsersController],
})
export class UsersModule {}</code></pre>
<h2 id="migrations">미그레이션</h2>
<p><a href="https://typeorm.io/docs/advanced-topics/migrations/">Migrations</a>는 데이터베이스에 기존 데이터를 보존하면서 애플리케이션의 데이터 모델과 동기화하는 데이터베이스 스키마를 업데이트하는 방법을 제공합니다. 생성, 실행 및 역 이동, TypeORM은 전용 <a href="https://typeorm.io/docs/advanced-topics/migrations/#creating-a-new-migration">CLI</a>를 제공합니다.</p>
<p>애플리케이션이 시작될 때 <code>migrations</code>를 종료하려면 컴파일된 마이그레이션 파일에서 <code>migrations</code>을 포인트로 설정하고 <code>migrationsRun</code>를 <code>synchronize</code>로 설정하십시오.</p>
<pre data-lang="typescript"><code>TypeOrmModule.forRoot({
  // ...connection options
  entities: [User],
  migrations: ['dist/migrations/*.js'],
  migrationsRun: true,
  synchronize: false,
}),</code></pre>
<p>또는, 새로운 버전이 시작되기 전에 TypeORM CLI (<code>typeorm migration:run</code>)를 배포 단계로 실행합니다.</p>
<p>미그레이션 클래스는 Nest 응용 소스 코드에서 분리되며 TypeORM은 수명주기를 관리합니다. 따라서, 당신은 재화에 있는 의존성 주입 또는 다른 Nest 특정한 특징을 사용할 수 없습니다. 더 많은 것을 배우려면 TypeORM 문서의 마이그레이션 가이드를 참조하십시오. <a href="https://typeorm.io/docs/advanced-topics/migrations/">↗ migrations guide</a></p>
<h2 id="multiple-databases">여러 데이터베이스</h2>
<p>일부 프로젝트는 여러 데이터베이스 연결을 필요로하며, 이 모듈은 또한 지원합니다. 여러 연결과 함께 작업하려면 먼저 만듭니다. 이 경우, 기본 이외의 모든 데이터 소스는 고유 한 <strong>이름</strong>을 가지고 있어야합니다.</p>
<p><code>Album</code> 의 엔티티티티가 자신의 데이터베이스에 저장되었습니다.</p>
<pre data-lang="typescript"><code>const defaultOptions = {
  type: 'postgres' as const,
  port: 5432,
  username: 'user',
  password: 'password',
  database: 'db',
  synchronize: true,
};

@Module({
  imports: [
    TypeOrmModule.forRoot({
      ...defaultOptions,
      host: 'user_db_host',
      entities: [User],
    }),
    TypeOrmModule.forRoot({
      ...defaultOptions,
      name: 'albumsConnection',
      host: 'album_db_host',
      entities: [Album],
    }),
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p><code>name</code>은 <code>default</code>입니다. <code>name</code>은 <code>name</code>과 같은 <code>name</code>과 같은 여러 데이터 소스를 등록하지 마십시오. 그렇지 않으면 각 다른 것을 무시합니다.</p>
</blockquote>
<blockquote>
<p><code>TypeOrmModule.forRootAsync()</code>을 사용한다면, <code>useFactory</code> 밖에 데이터 소스 이름을 설정해야 합니다. 예를 들어:</p>
<pre data-lang="typescript"><code>TypeOrmModule.forRootAsync({
  name: 'albumsConnection',
  useFactory: ...,
  inject: ...,
}),</code></pre>
<p>자세한 내용은 Nestjs/typeorm Issue #86을 참조하십시오. <a href="https://github.com/nestjs/typeorm/issues/86">↗ nestjs/typeorm issue #86</a></p>
</blockquote>
<p>이 시점에서 <code>User</code> 및 <code>Album</code> 엔티티티는 각각의 데이터 소스에 등록되어 있습니다. 이 설정으로 <code>TypeOrmModule.forFeature()</code> 방법 및 <code>@InjectRepository()</code> 데코레이터를 사용하려면 데이터 소스를 알려야합니다. 데이터 소스 이름을 전달하지 않으면 <code>default</code> 데이터 소스가 사용됩니다.</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    TypeOrmModule.forFeature([User]),
    TypeOrmModule.forFeature([Album], 'albumsConnection'),
  ],
})
export class AppModule {}</code></pre>
<p>주어진 데이터 소스에 대한 <code>DataSource</code> 또는 <code>EntityManager</code>를 주입 할 수 있습니다.</p>
<pre data-lang="typescript"><code>@Injectable()
export class AlbumsService {
  constructor(
    @InjectDataSource('albumsConnection')
    private dataSource: DataSource,
    @InjectEntityManager('albumsConnection')
    private entityManager: EntityManager,
  ) {}
}</code></pre>
<p><code>getDataSourceToken()</code> 기능을 사용하여 팩토리 프로바이더에 <code>DataSource</code>을 주입 할 수 있습니다.</p>
<pre data-lang="typescript"><code>@Module({
  providers: [
    {
      provide: AlbumsService,
      useFactory: (albumsConnection: DataSource) =&gt; {
        return new AlbumsService(albumsConnection);
      },
      inject: [getDataSourceToken('albumsConnection')],
    },
  ],
})
export class AlbumsModule {}</code></pre>
<h2 id="testing">테스트</h2>
<p>애플리케이션을 테스트 할 때, 당신은 일반적으로 데이터베이스에 연결 방지하고, 테스트 스위트를 독립적으로 유지하고 가능한 한 빨리. 그러나, 클래스는 데이터 소스 인스턴스에서 얻어지는 저장소에 의존할 수 있습니다. 이 솔루션은 <a href="#/fundamentals/custom-providers">사용자 정의 프로바이더</a>를 사용하여 모의 저장소를 만들 것입니다. 각 등록 저장소는 <code>&lt;EntityName&gt;Repository</code> 토큰에 의해 자동으로 표현되며, <code>EntityName</code>는 엔티티티티 클래스의 이름입니다.</p>
<p><code>@nestjs/typeorm</code> 패키지는 주어진 엔티티티티에 대한이 토큰을 반환하는 <code>getRepositoryToken()</code> 기능을 내보내기합니다. 이름의 데이터 소스의 경우, 데이터 소스 이름을 두 번째 인수로 전달합니다.</p>
<pre data-lang="typescript"><code>@Module({
  providers: [
    UsersService,
    {
      provide: getRepositoryToken(User),
      useValue: mockRepository,
    },
  ],
})
export class UsersModule {}</code></pre>
<p>이제 <code>mockRepository</code>은 <code>User</code> 저장소로 사용됩니다. <code>@InjectRepository(User)</code>로 클래스가 삽입되면 Nest는 <code>mockRepository</code> 객체를 등록합니다.</p>
<h2 id="async-configuration">비동기 설정</h2>
<p>모듈 옵션을 statically 대신에 동시에 전달할 수 있습니다. 이 경우 <code>forRootAsync()</code> 메소드를 사용하여 동기화 구성을 제공하는 여러 가지 방법을 지원합니다.</p>
<p>1개의 접근은 공장 기능을 이용하는 것입니다:</p>
<pre data-lang="typescript"><code>TypeOrmModule.forRootAsync({
  useFactory: () =&gt; ({
    type: 'mysql',
    host: 'localhost',
    port: 3306,
    username: 'root',
    password: 'root',
    database: 'test',
    entities: [],
    synchronize: true,
  }),
});</code></pre>
<p>공장은 다른 비동기 프로바이더 (예를들면 <code>async</code>이 될 수 있으며 <code>inject</code>를 통해 <code>inject</code> 의존도가 될 수 있습니다. <a href="#/fundamentals/async-providers">↗ asynchronous provider</a></p>
<pre data-lang="typescript"><code>TypeOrmModule.forRootAsync({
  imports: [ConfigModule],
  useFactory: (configService: ConfigService) =&gt; ({
    type: 'mysql',
    host: configService.get('HOST'),
    port: +configService.get('PORT'),
    username: configService.get('USERNAME'),
    password: configService.get('PASSWORD'),
    database: configService.get('DATABASE'),
    entities: [],
    synchronize: true,
  }),
  inject: [ConfigService],
});</code></pre>
<p>또는 <code>useClass</code> 문법을 사용할 수 있습니다.</p>
<pre data-lang="typescript"><code>TypeOrmModule.forRootAsync({
  useClass: TypeOrmConfigService,
});</code></pre>
<p><code>TypeOrmModule</code> 내부 <code>TypeOrmConfigService</code>을 즉시 구현하고 <code>createTypeOrmOptions()</code>를 호출하여 옵션 객체를 생성하는 데 사용됩니다. <code>TypeOrmConfigService</code>은 <code>TypeOrmOptionsFactory</code> 인터페이스를 구현하는 것을 의미합니다.</p>
<pre data-lang="typescript"><code>@Injectable()
export class TypeOrmConfigService implements TypeOrmOptionsFactory {
  createTypeOrmOptions(): TypeOrmModuleOptions {
    return {
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'root',
      database: 'test',
      entities: [],
      synchronize: true,
    };
  }
}</code></pre>
<p><code>TypeOrmModule</code> 내부 <code>TypeOrmConfigService</code>을 생성하는 대신 다른 모듈에서 가져오기 된 프로바이더를 재사용하려면 <code>useExisting</code> 구문을 사용하십시오.</p>
<pre data-lang="typescript"><code>TypeOrmModule.forRootAsync({
  imports: [ConfigModule],
  useExisting: ConfigService,
});</code></pre>
<p><code>useClass</code>과 동일하게 작동하며, 중요한 차이점은 <code>TypeOrmModule</code>는 기존 <code>ConfigService</code>를 새로운 것을 즉시 교체하는 데 가져오기 모듈을 봅니다.</p>
<blockquote>
<p><code>useFactory</code>, <code>useClass</code> 또는 <code>useExisting</code> 속성과 같은 수준에서 <code>name</code> 속성을 정의합니다. 이것은 Nest가 적절한 주입 토큰의 데이터 소스를 등록 할 수 있도록합니다.</p>
</blockquote>
<h2 id="custom-datasource-factory">Custom DataSource Factory</h2>
<p>동기화 구성 (<code>useFactory</code>, <code>useClass</code> 또는 <code>useExisting</code>)과 함께 <code>dataSourceFactory</code> 기능을 선택적으로 지정하여 <code>TypeOrmModule</code>를 드리기 대신 자체 TypeORM 데이터 소스를 제공 할 수 있습니다.</p>
<p><code>dataSourceFactory</code>은 TypeORM <code>DataSourceOptions</code>가 동기화 구성에 의해 해결된 TypeORM <code>DataSource</code>로 해결되는 <code>Promise</code>를 반환합니다. 반환된 데이터 소스가 아직 초기화되지 않은 경우 <code>TypeOrmModule</code>는 초기화 (<code>manualInitialization</code>가 설정되지 않음).</p>
<pre data-lang="typescript"><code>TypeOrmModule.forRootAsync({
  imports: [ConfigModule],
  inject: [ConfigService],
  // Use useFactory, useClass, or useExisting
  // to configure the DataSourceOptions.
  useFactory: (configService: ConfigService) =&gt; ({
    type: 'mysql',
    host: configService.get('HOST'),
    port: +configService.get('PORT'),
    username: configService.get('USERNAME'),
    password: configService.get('PASSWORD'),
    database: configService.get('DATABASE'),
    entities: [],
    synchronize: true,
  }),
  // dataSourceFactory receives the configured DataSourceOptions
  // and returns a Promise&lt;DataSource&gt;.
  dataSourceFactory: async (options) =&gt; {
    const dataSource = await new DataSource(options!).initialize();
    return dataSource;
  },
});</code></pre>
<blockquote>
<p><code>DataSource</code> 클래스는 <code>typeorm</code> 패키지에서 가져온 것입니다.</p>
</blockquote>
<h2 id="example">예제</h2>
<p>NestJS 저장소의 TypeORM 샘플 애플리케이션에서 작업 예제를 사용할 수 있습니다. <a href="https://github.com/nestjs/nest/tree/master/sample/05-sql-typeorm">↗ TypeORM sample application</a></p>
`,
  en: `<p>The <code>@nestjs/typeorm</code> package integrates <a href="https://github.com/typeorm/typeorm">TypeORM</a> with Nest. TypeORM is one of the most mature Object Relational Mappers (ORMs) available for TypeScript. Because it's written in TypeScript, it integrates well with Nest.</p>
<p>To get started, install the required dependencies. This chapter uses <a href="https://www.mysql.com/">MySQL</a>, but TypeORM supports many other relational databases, such as PostgreSQL, Oracle, Microsoft SQL Server, and SQLite, as well as NoSQL databases like MongoDB. The steps in this chapter are the same for every database TypeORM supports; you only need to install the client library for your database.</p>
<pre data-lang="bash"><code>$ npm install --save @nestjs/typeorm typeorm mysql2</code></pre>
<p>Once the installation is complete, import <code>TypeOrmModule</code> into the root <code>AppModule</code>:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'root',
      database: 'test',
      entities: [],
      synchronize: true,
    }),
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p><strong>Warning</strong> Don't use <code>synchronize: true</code> in production; otherwise, you can lose production data. Turning it off there, for example with <code>synchronize: process.env.NODE_ENV !== 'production'</code>, isn't enough on its own: production then gets no tables at all. Create its schema with <a href="#/data/typeorm#migrations">migrations</a> instead.</p>
</blockquote>
<p>The <code>forRoot()</code> method accepts all the configuration properties supported by the TypeORM <a href="https://typeorm.io/docs/data-source/data-source-options#common-data-source-options"><code>DataSource</code> constructor</a>. It also accepts the following extra properties:</p>
<table>
<tr>
<td><code>retryAttempts</code></td>
<td>Number of attempts to connect to the database (default: <code>10</code>)</td>
</tr>
<tr>
<td><code>retryDelay</code></td>
<td>Delay between connection retry attempts, in milliseconds (default: <code>3000</code>)</td>
</tr>
<tr>
<td><code>toRetry</code></td>
<td>Function that receives the connection error and returns whether to retry. By default, every error is retried</td>
</tr>
<tr>
<td><code>verboseRetryLog</code></td>
<td>If <code>true</code>, the error message is included in the log entry for each connection retry (default: <code>false</code>)</td>
</tr>
<tr>
<td><code>autoLoadEntities</code></td>
<td>If <code>true</code>, entities are loaded automatically (default: <code>false</code>). See <a href="#/data/typeorm#auto-load-entities">Auto-load entities</a></td>
</tr>
<tr>
<td><code>manualInitialization</code></td>
<td>If <code>true</code>, the data source isn't initialized during module initialization, so no connection is established and no migrations run. You must call <code>DataSource.initialize()</code> yourself and handle retries if needed (default: <code>false</code>)</td>
</tr>
</table>
<blockquote>
<p><strong>Hint</strong> Learn more about the available options in the <a href="https://typeorm.io/docs/data-source/data-source-options">TypeORM data source options</a> documentation.</p>
</blockquote>
<p>Once this is done, you can inject the TypeORM <code>DataSource</code> and <code>EntityManager</code> objects anywhere in the project, without importing any modules. For example:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { DataSource } from 'typeorm';

@Module({
  imports: [TypeOrmModule.forRoot(), UsersModule],
})
export class AppModule {
  constructor(private dataSource: DataSource) {}
}</code></pre>
<pre data-lang='javascript title="app.module.js"'><code>import { DataSource } from 'typeorm';

@Dependencies(DataSource)
@Module({
  imports: [TypeOrmModule.forRoot(), UsersModule],
})
export class AppModule {
  constructor(dataSource) {
    this.dataSource = dataSource;
  }
}</code></pre>
<h2 id="repository-pattern">Repository pattern</h2>
<p><a href="https://github.com/typeorm/typeorm">TypeORM</a> supports the <strong>repository design pattern</strong>, so each entity has its own repository. You obtain these repositories from the data source.</p>
<p>To continue the example, we need at least one entity. Let's define the <code>User</code> entity.</p>
<pre data-lang='typescript title="user.entity.ts"'><code>import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ default: true })
  isActive: boolean;
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Learn more about entities in the <a href="https://typeorm.io/docs/entity/entities/">TypeORM documentation</a>.</p>
</blockquote>
<p>The <code>User</code> entity file sits in the <code>users</code> directory, which contains all files related to the <code>UsersModule</code>. You can keep your model files wherever you like, but we recommend placing them near their <strong>domain</strong>, in the corresponding module directory.</p>
<p>To start using the <code>User</code> entity, let TypeORM know about it by adding it to the <code>entities</code> array in the <code>forRoot()</code> options (unless you use a static glob path):</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users/user.entity.js';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'root',
      database: 'test',
      entities: [User],
      synchronize: true,
    }),
  ],
})
export class AppModule {}</code></pre>
<p>Next, let's look at the <code>UsersModule</code>:</p>
<pre data-lang='typescript title="users.module.ts"'><code>import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersService } from './users.service.js';
import { UsersController } from './users.controller.js';
import { User } from './user.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  providers: [UsersService],
  controllers: [UsersController],
})
export class UsersModule {}</code></pre>
<p>This module uses the <code>forFeature()</code> method to define which repositories are registered in the current scope. With that in place, you can inject the <code>User</code> repository into <code>UsersService</code> with the <code>@InjectRepository()</code> decorator:</p>
<pre data-lang='typescript title="users.service.ts"'><code>import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity.js';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository&lt;User&gt;,
  ) {}

  findAll(): Promise&lt;User[]&gt; {
    return this.usersRepository.find();
  }

  findOne(id: number): Promise&lt;User | null&gt; {
    return this.usersRepository.findOneBy({ id });
  }

  async remove(id: number): Promise&lt;void&gt; {
    await this.usersRepository.delete(id);
  }
}</code></pre>
<pre data-lang='javascript title="users.service.js"'><code>import { Injectable, Dependencies } from '@nestjs/common';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from './user.entity.js';

@Injectable()
@Dependencies(getRepositoryToken(User))
export class UsersService {
  constructor(usersRepository) {
    this.usersRepository = usersRepository;
  }

  findAll() {
    return this.usersRepository.find();
  }

  findOne(id) {
    return this.usersRepository.findOneBy({ id });
  }

  async remove(id) {
    await this.usersRepository.delete(id);
  }
}</code></pre>
<blockquote>
<p><strong>Notice</strong> Don't forget to import the <code>UsersModule</code> into the root <code>AppModule</code>.</p>
</blockquote>
<p>To use the repository outside the module that imports <code>TypeOrmModule.forFeature()</code>, re-export the providers it generates. You can do this by exporting the whole module:</p>
<pre data-lang='typescript title="users.module.ts"'><code>import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  exports: [TypeOrmModule]
})
export class UsersModule {}</code></pre>
<p>Now, if you import <code>UsersModule</code> into <code>UserHttpModule</code>, you can use <code>@InjectRepository(User)</code> in the latter module's providers:</p>
<pre data-lang='typescript title="users-http.module.ts"'><code>import { Module } from '@nestjs/common';
import { UsersModule } from './users.module.js';
import { UsersService } from './users.service.js';
import { UsersController } from './users.controller.js';

@Module({
  imports: [UsersModule],
  providers: [UsersService],
  controllers: [UsersController]
})
export class UserHttpModule {}</code></pre>
<h2 id="relations">Relations</h2>
<p>Relations are associations between two or more tables, based on common fields from each table, often involving primary and foreign keys.</p>
<p>There are three types of relations:</p>
<table>
<tr>
<td><code>One-to-one</code></td>
<td>Every row in the primary table has one and only one associated row in the foreign table. Use the <code>@OneToOne()</code> decorator to define this type of relation.</td>
</tr>
<tr>
<td><code>One-to-many / Many-to-one</code></td>
<td>Every row in the primary table has one or more related rows in the foreign table. Use the <code>@OneToMany()</code> and <code>@ManyToOne()</code> decorators to define this type of relation.</td>
</tr>
<tr>
<td><code>Many-to-many</code></td>
<td>Every row in the primary table has many related rows in the foreign table, and every row in the foreign table has many related rows in the primary table. Use the <code>@ManyToMany()</code> decorator to define this type of relation.</td>
</tr>
</table>
<p>To define relations in entities, use the corresponding <strong>decorators</strong>. For example, to define that each <code>User</code> can have multiple photos, use the <code>@OneToMany()</code> decorator.</p>
<pre data-lang='typescript title="user.entity.ts"'><code>import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Photo } from '../photos/photo.entity.js';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ default: true })
  isActive: boolean;

  @OneToMany(type =&gt; Photo, photo =&gt; photo.user)
  photos: Photo[];
}</code></pre>
<blockquote>
<p><strong>Hint</strong> To learn more about relations in TypeORM, visit the <a href="https://typeorm.io/docs/relations/relations">TypeORM documentation</a>.</p>
</blockquote>
<h2 id="auto-load-entities">Auto-load entities</h2>
<p>Manually adding entities to the <code>entities</code> array of the data source options can be tedious. In addition, referencing entities from the root module breaks application domain boundaries and leaks implementation details to other parts of the application. To avoid this, set the <code>autoLoadEntities</code> property of the options object passed to <code>forRoot()</code> to <code>true</code>:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      ...
      autoLoadEntities: true,
    }),
  ],
})
export class AppModule {}</code></pre>
<p>With this option enabled, every entity registered through the <code>forFeature()</code> method is automatically added to the <code>entities</code> array of the data source options.</p>
<blockquote>
<p><strong>Warning</strong> Entities that aren't registered through <code>forFeature()</code>, and are only referenced from another entity (via a relation), aren't included by the <code>autoLoadEntities</code> setting.</p>
</blockquote>
<h2 id="separating-entity-definition">Separating entity definition</h2>
<p>You can define an entity and its columns directly in the model class, using decorators. Alternatively, you can define entities and their columns in separate files using <a href="https://typeorm.io/docs/entity/separating-entity-definition">entity schemas</a>.</p>
<pre data-lang="typescript"><code>import { EntitySchema } from 'typeorm';
import { User } from './user.entity.js';

export const UserSchema = new EntitySchema&lt;User&gt;({
  name: 'User',
  target: User,
  columns: {
    id: {
      type: Number,
      primary: true,
      generated: true,
    },
    firstName: {
      type: String,
    },
    lastName: {
      type: String,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  relations: {
    photos: {
      type: 'one-to-many',
      target: 'Photo', // the name of the PhotoSchema
    },
  },
});</code></pre>
<blockquote>
<p><strong>Warning</strong> If you provide the <code>target</code> option, the <code>name</code> option must match the name of the target class. If you don't provide <code>target</code>, you can use any name.</p>
</blockquote>
<p>Nest lets you use an <code>EntitySchema</code> instance wherever an entity class is expected. For example:</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserSchema } from './user.schema.js';
import { UsersController } from './users.controller.js';
import { UsersService } from './users.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([UserSchema])],
  providers: [UsersService],
  controllers: [UsersController],
})
export class UsersModule {}</code></pre>
<h2 id="typeorm-transactions">TypeORM Transactions</h2>
<p>A <a href="https://en.wikipedia.org/wiki/Database_transaction">database transaction</a> is a unit of work performed against a database and treated in a coherent and reliable way, independent of other transactions. A transaction generally represents any change in a database.</p>
<p>There are several strategies for handling <a href="https://typeorm.io/docs/advanced-topics/transactions/">TypeORM transactions</a>. We recommend the <code>QueryRunner</code> class, because it gives you full control over the transaction.</p>
<p>First, inject the <code>DataSource</code> object into a class as usual:</p>
<pre data-lang="typescript"><code>@Injectable()
export class UsersService {
  constructor(private dataSource: DataSource) {}
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>DataSource</code> class is imported from the <code>typeorm</code> package.</p>
</blockquote>
<p>Then use it to create a transaction:</p>
<pre data-lang="typescript"><code>async createMany(users: User[]) {
  const queryRunner = this.dataSource.createQueryRunner();

  await queryRunner.connect();
  await queryRunner.startTransaction();
  try {
    await queryRunner.manager.save(users[0]);
    await queryRunner.manager.save(users[1]);

    await queryRunner.commitTransaction();
  } catch (err) {
    // since we have errors, roll back the changes we made
    await queryRunner.rollbackTransaction();
  } finally {
    // you need to release a manually instantiated query runner
    await queryRunner.release();
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>dataSource</code> is used only to create the <code>QueryRunner</code>. However, testing this class would require mocking the entire <code>DataSource</code> object, which exposes many methods. Instead, we recommend a helper factory class (e.g., <code>QueryRunnerFactory</code>) that implements an interface with only the methods needed to manage transactions. This makes those methods straightforward to mock.</p>
</blockquote>
<p>Alternatively, you can use the callback-style <code>transaction()</code> method of the <code>DataSource</code> object (see <a href="https://typeorm.io/docs/advanced-topics/transactions/#creating-and-using-transactions">Creating and using transactions</a> in the TypeORM documentation):</p>
<pre data-lang="typescript"><code>async createMany(users: User[]) {
  await this.dataSource.transaction(async manager =&gt; {
    await manager.save(users[0]);
    await manager.save(users[1]);
  });
}</code></pre>
<h2 id="subscribers">Subscribers</h2>
<p>With TypeORM <a href="https://typeorm.io/docs/advanced-topics/listeners-and-subscribers#what-is-a-subscriber">subscribers</a>, you can listen to specific entity events.</p>
<pre data-lang="typescript"><code>import {
  DataSource,
  EntitySubscriberInterface,
  EventSubscriber,
  InsertEvent,
} from 'typeorm';
import { User } from './user.entity.js';

@EventSubscriber()
export class UserSubscriber implements EntitySubscriberInterface&lt;User&gt; {
  constructor(dataSource: DataSource) {
    dataSource.subscribers.push(this);
  }

  listenTo() {
    return User;
  }

  beforeInsert(event: InsertEvent&lt;User&gt;) {
    console.log(\`BEFORE USER INSERTED: \`, event.entity);
  }
}</code></pre>
<blockquote>
<p><strong>Warning</strong> Event subscribers cannot be <a href="#/fundamentals/injection-scopes">request-scoped</a>.</p>
</blockquote>
<p>Now, add the <code>UserSubscriber</code> class to the <code>providers</code> array:</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.entity.js';
import { UsersController } from './users.controller.js';
import { UsersService } from './users.service.js';
import { UserSubscriber } from './user.subscriber.js';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  providers: [UsersService, UserSubscriber],
  controllers: [UsersController],
})
export class UsersModule {}</code></pre>
<h2 id="migrations">Migrations</h2>
<p><a href="https://typeorm.io/docs/advanced-topics/migrations/">Migrations</a> provide a way to incrementally update the database schema to keep it in sync with the application's data model while preserving existing data in the database. To generate, run, and revert migrations, TypeORM provides a dedicated <a href="https://typeorm.io/docs/advanced-topics/migrations/#creating-a-new-migration">CLI</a>.</p>
<p>To apply pending migrations when the application starts, point <code>migrations</code> at the compiled migration files and set <code>migrationsRun</code>, with <code>synchronize</code> off:</p>
<pre data-lang="typescript"><code>TypeOrmModule.forRoot({
  // ...connection options
  entities: [User],
  migrations: ['dist/migrations/*.js'],
  migrationsRun: true,
  synchronize: false,
}),</code></pre>
<p>Alternatively, run them with the TypeORM CLI (<code>typeorm migration:run</code>) as a deployment step before the new version starts.</p>
<p>Migration classes are separate from the Nest application source code, and TypeORM manages their lifecycle. Therefore, you can't use dependency injection or other Nest-specific features in migrations. To learn more, see the <a href="https://typeorm.io/docs/advanced-topics/migrations/">migrations guide</a> in the TypeORM documentation.</p>
<h2 id="multiple-databases">Multiple databases</h2>
<p>Some projects require multiple database connections, which this module also supports. To work with multiple connections, first create them. In this case, every data source other than the default one must have a unique <strong>name</strong>.</p>
<p>Suppose you have an <code>Album</code> entity stored in its own database.</p>
<pre data-lang="typescript"><code>const defaultOptions = {
  type: 'postgres' as const,
  port: 5432,
  username: 'user',
  password: 'password',
  database: 'db',
  synchronize: true,
};

@Module({
  imports: [
    TypeOrmModule.forRoot({
      ...defaultOptions,
      host: 'user_db_host',
      entities: [User],
    }),
    TypeOrmModule.forRoot({
      ...defaultOptions,
      name: 'albumsConnection',
      host: 'album_db_host',
      entities: [Album],
    }),
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p><strong>Notice</strong> If you don't set a <code>name</code> for a data source, its name is <code>default</code>. Don't register multiple data sources without a name, or with the same name; otherwise, they override each other.</p>
</blockquote>
<blockquote>
<p><strong>Notice</strong> If you use <code>TypeOrmModule.forRootAsync()</code>, you must <strong>also</strong> set the data source name outside <code>useFactory</code>. For example:</p>
<pre data-lang="typescript"><code>TypeOrmModule.forRootAsync({
  name: 'albumsConnection',
  useFactory: ...,
  inject: ...,
}),</code></pre>
<p>For more details, see <a href="https://github.com/nestjs/typeorm/issues/86">nestjs/typeorm issue #86</a>.</p>
</blockquote>
<p>At this point, the <code>User</code> and <code>Album</code> entities are each registered with their own data source. With this setup, you have to tell the <code>TypeOrmModule.forFeature()</code> method and the <code>@InjectRepository()</code> decorator which data source to use. If you don't pass a data source name, the <code>default</code> data source is used.</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    TypeOrmModule.forFeature([User]),
    TypeOrmModule.forFeature([Album], 'albumsConnection'),
  ],
})
export class AppModule {}</code></pre>
<p>You can also inject the <code>DataSource</code> or <code>EntityManager</code> for a given data source:</p>
<pre data-lang="typescript"><code>@Injectable()
export class AlbumsService {
  constructor(
    @InjectDataSource('albumsConnection')
    private dataSource: DataSource,
    @InjectEntityManager('albumsConnection')
    private entityManager: EntityManager,
  ) {}
}</code></pre>
<p>You can also inject any <code>DataSource</code> into a factory provider by using the <code>getDataSourceToken()</code> function:</p>
<pre data-lang="typescript"><code>@Module({
  providers: [
    {
      provide: AlbumsService,
      useFactory: (albumsConnection: DataSource) =&gt; {
        return new AlbumsService(albumsConnection);
      },
      inject: [getDataSourceToken('albumsConnection')],
    },
  ],
})
export class AlbumsModule {}</code></pre>
<h2 id="testing">Testing</h2>
<p>When unit testing an application, you usually want to avoid connecting to a database, to keep test suites independent and as fast as possible. However, your classes might depend on repositories obtained from the data source instance. The solution is to create mock repositories using <a href="#/fundamentals/custom-providers">custom providers</a>. Each registered repository is automatically represented by an <code>&lt;EntityName&gt;Repository</code> token, where <code>EntityName</code> is the name of your entity class.</p>
<p>The <code>@nestjs/typeorm</code> package exports the <code>getRepositoryToken()</code> function, which returns this token for a given entity. For a named data source, pass the data source name as the second argument.</p>
<pre data-lang="typescript"><code>@Module({
  providers: [
    UsersService,
    {
      provide: getRepositoryToken(User),
      useValue: mockRepository,
    },
  ],
})
export class UsersModule {}</code></pre>
<p>Now <code>mockRepository</code> is used as the <code>User</code> repository. Whenever a class injects it with <code>@InjectRepository(User)</code>, Nest provides the registered <code>mockRepository</code> object.</p>
<h2 id="async-configuration">Async configuration</h2>
<p>You may want to pass the module options asynchronously instead of statically. In this case, use the <code>forRootAsync()</code> method, which supports several ways to provide async configuration.</p>
<p>One approach is to use a factory function:</p>
<pre data-lang="typescript"><code>TypeOrmModule.forRootAsync({
  useFactory: () =&gt; ({
    type: 'mysql',
    host: 'localhost',
    port: 3306,
    username: 'root',
    password: 'root',
    database: 'test',
    entities: [],
    synchronize: true,
  }),
});</code></pre>
<p>The factory behaves like any other <a href="#/fundamentals/async-providers">asynchronous provider</a> (e.g., it can be <code>async</code>, and it can inject dependencies through <code>inject</code>).</p>
<pre data-lang="typescript"><code>TypeOrmModule.forRootAsync({
  imports: [ConfigModule],
  useFactory: (configService: ConfigService) =&gt; ({
    type: 'mysql',
    host: configService.get('HOST'),
    port: +configService.get('PORT'),
    username: configService.get('USERNAME'),
    password: configService.get('PASSWORD'),
    database: configService.get('DATABASE'),
    entities: [],
    synchronize: true,
  }),
  inject: [ConfigService],
});</code></pre>
<p>Alternatively, you can use the <code>useClass</code> syntax:</p>
<pre data-lang="typescript"><code>TypeOrmModule.forRootAsync({
  useClass: TypeOrmConfigService,
});</code></pre>
<p>The construction above instantiates <code>TypeOrmConfigService</code> inside <code>TypeOrmModule</code> and uses it to create the options object by calling <code>createTypeOrmOptions()</code>. This means that <code>TypeOrmConfigService</code> has to implement the <code>TypeOrmOptionsFactory</code> interface:</p>
<pre data-lang="typescript"><code>@Injectable()
export class TypeOrmConfigService implements TypeOrmOptionsFactory {
  createTypeOrmOptions(): TypeOrmModuleOptions {
    return {
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'root',
      database: 'test',
      entities: [],
      synchronize: true,
    };
  }
}</code></pre>
<p>To reuse a provider imported from a different module instead of creating <code>TypeOrmConfigService</code> inside <code>TypeOrmModule</code>, use the <code>useExisting</code> syntax:</p>
<pre data-lang="typescript"><code>TypeOrmModule.forRootAsync({
  imports: [ConfigModule],
  useExisting: ConfigService,
});</code></pre>
<p>This works the same as <code>useClass</code>, with one critical difference: <code>TypeOrmModule</code> looks up imported modules to reuse an existing <code>ConfigService</code> instead of instantiating a new one.</p>
<blockquote>
<p><strong>Hint</strong> Define the <code>name</code> property at the same level as the <code>useFactory</code>, <code>useClass</code>, or <code>useExisting</code> property. This lets Nest register the data source under the appropriate injection token.</p>
</blockquote>
<h2 id="custom-datasource-factory">Custom DataSource Factory</h2>
<p>Together with async configuration (<code>useFactory</code>, <code>useClass</code>, or <code>useExisting</code>), you can optionally specify a <code>dataSourceFactory</code> function to provide your own TypeORM data source instead of letting <code>TypeOrmModule</code> create it.</p>
<p><code>dataSourceFactory</code> receives the TypeORM <code>DataSourceOptions</code> resolved by the async configuration and returns a <code>Promise</code> that resolves to a TypeORM <code>DataSource</code>. If the returned data source isn't initialized yet, <code>TypeOrmModule</code> initializes it (unless <code>manualInitialization</code> is set).</p>
<pre data-lang="typescript"><code>TypeOrmModule.forRootAsync({
  imports: [ConfigModule],
  inject: [ConfigService],
  // Use useFactory, useClass, or useExisting
  // to configure the DataSourceOptions.
  useFactory: (configService: ConfigService) =&gt; ({
    type: 'mysql',
    host: configService.get('HOST'),
    port: +configService.get('PORT'),
    username: configService.get('USERNAME'),
    password: configService.get('PASSWORD'),
    database: configService.get('DATABASE'),
    entities: [],
    synchronize: true,
  }),
  // dataSourceFactory receives the configured DataSourceOptions
  // and returns a Promise&lt;DataSource&gt;.
  dataSourceFactory: async (options) =&gt; {
    const dataSource = await new DataSource(options!).initialize();
    return dataSource;
  },
});</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>DataSource</code> class is imported from the <code>typeorm</code> package.</p>
</blockquote>
<h2 id="example">Example</h2>
<p>A working example is available in the <a href="https://github.com/nestjs/nest/tree/master/sample/05-sql-typeorm">TypeORM sample application</a> in the NestJS repository.</p>
`
})
