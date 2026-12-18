registerDocument("/data/sequelize", {
  ko: `<p><code>@nestjs/sequelize</code> 패키지는 Nest를 가진 <a href="https://sequelize.org/">Sequelize</a> ORM을 통합합니다. 또한 모델이 선언적으로 정의하도록 데코레이터를 제공하는 Sequelize-typescript 패키지를 사용합니다. <a href="https://github.com/RobinBuschmann/sequelize-typescript">↗ sequelize-typescript</a></p>
<p>그것을 사용하기 시작하려면 먼저 필요한 의존도를 설치하십시오. 이 장에서는, 우리는 대중적인 <a href="https://www.mysql.com/">MySQL</a> Relational DBMS를 사용하여, 그러나 Sequelize는 PostgreSQL, MySQL, Microsoft SQL Server, SQLite 및 MariaDB와 같은 많은 관계적인 데이타베이스를 위한 지원을 제공합니다. 이 장에서 우리가 걸어가는 절차는 Sequelize에 의해 지원되는 모든 데이터베이스에 동일합니다. 선택한 데이터베이스에 대해 관련 클라이언트 API 라이브러리를 설치해야 합니다.</p>
<pre data-lang="bash"><code>$ npm install --save @nestjs/sequelize sequelize sequelize-typescript mysql2
$ npm install --save-dev @types/sequelize</code></pre>
<p>설치 프로세스가 완료되면 <code>SequelizeModule</code>을 루트 <code>AppModule</code>로 가져올 수 있습니다.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';

@Module({
  imports: [
    SequelizeModule.forRoot({
      dialect: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'root',
      database: 'test',
      models: [],
    }),
  ],
})
export class AppModule {}</code></pre>
<p><code>forRoot()</code> 방법은 Sequelize constructor (더 읽기)에 의해 노출 된 모든 구성 속성을 지원합니다. 또한, 다음과 같이 설명된 몇 가지 추가 구성 속성이 있습니다. <a href="https://sequelize.org/docs/v6/getting-started/#connecting-to-a-database">↗ read more</a></p>
<table>
<tr>
<td><code>retryAttempts</code></td>
<td>데이터베이스에 연결하려고 시도 수 (기본값: <code>10</code>)</td>
</tr>
<tr>
<td><code>retryDelay</code></td>
<td>연결 재시 시도 (ms) 사이 지연 (기본값: <code>3000</code>)</td>
</tr>
<tr>
<td><code>autoLoadModels</code></td>
<td><code>true</code>이면, 모델이 자동으로 로드됩니다 (기본: <code>false</code>)</td>
</tr>
<tr>
<td><code>autoCloseConnection</code></td>
<td><code>true</code>이면, 연결이 닫힐 때의 애플리케이션이 종료됩니다 (기본값: <code>true</code>)</td>
</tr>
<tr>
<td><code>synchronize</code></td>
<td><code>true</code>이면 자동으로 로드된 모델이 동기화됩니다 (기본값: <code>true</code>)</td>
</tr>
</table>
<p>이 작업을 완료하면 <code>Sequelize</code> 객체는 전체 프로젝트 (모든 모듈을 가져야 함)를 주입 할 수 있습니다. 예를 들어:</p>
<pre data-lang='typescript title="app.service.ts"'><code>import { Injectable } from '@nestjs/common';
import { Sequelize } from 'sequelize-typescript';

@Injectable()
export class AppService {
  constructor(private sequelize: Sequelize) {}
}</code></pre>
<pre data-lang='javascript title="app.service.js"'><code>import { Injectable } from '@nestjs/common';
import { Sequelize } from 'sequelize-typescript';

@Dependencies(Sequelize)
@Injectable()
export class AppService {
  constructor(sequelize) {
    this.sequelize = sequelize;
  }
}</code></pre>
<h2 id="models">모델</h2>
<p>Active Record 패턴을 구현합니다. 이 패턴을 사용하면 데이터베이스와 상호 작용하는 모델 클래스를 직접 사용합니다. 예를 계속하려면 적어도 하나의 모델을 필요로합니다. <code>User</code> 모델을 정의하자.</p>
<pre data-lang='typescript title="user.model.ts"'><code>import { Column, Model, Table } from 'sequelize-typescript';

@Table
export class User extends Model {
  @Column
  firstName: string;

  @Column
  lastName: string;

  @Column({ defaultValue: true })
  isActive: boolean;
}</code></pre>
<blockquote>
<p><strong>Hint</strong>는 여기에서 사용할 수 있는 데코레이터에 대해 더 알아 봅니다. <a href="https://github.com/RobinBuschmann/sequelize-typescript#column">↗ here</a></p>
</blockquote>
<p><code>User</code> 모델 파일은 <code>users</code> 디렉터리에 앉아 있습니다. 이 디렉터리에는 <code>UsersModule</code>과 관련된 모든 파일이 포함되어 있습니다. 모델 파일을 유지하려면 어디를 결정할 수 있지만 해당 모듈 디렉터리에서 도메인 근처의 생성하는 것이 좋습니다.</p>
<p><code>User</code> 모델을 사용하기 시작하려면 모듈 <code>forRoot()</code> 방법 옵션에서 <code>models</code> 배열에 삽입하여 Sequelize에 대해 알아야합니다.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { User } from './users/user.model.js';

@Module({
  imports: [
    SequelizeModule.forRoot({
      dialect: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'root',
      database: 'test',
      models: [User],
    }),
  ],
})
export class AppModule {}</code></pre>
<p>다음, <code>UsersModule</code>을 살펴 보자 :</p>
<pre data-lang='typescript title="users.module.ts"'><code>import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { User } from './user.model.js';
import { UsersController } from './users.controller.js';
import { UsersService } from './users.service.js';

@Module({
  imports: [SequelizeModule.forFeature([User])],
  providers: [UsersService],
  controllers: [UsersController],
})
export class UsersModule {}</code></pre>
<p>이 모듈은 <code>forFeature()</code> 메소드를 사용하여 모델이 현재 범위에 등록되어 있는지 정의합니다. 그 자리에서 <code>UserModel</code>를 <code>UsersService</code>로 <code>@InjectModel()</code> 데코레이터를 사용하여 주입 할 수 있습니다.</p>
<pre data-lang='typescript title="users.service.ts"'><code>import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { User } from './user.model.js';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User)
    private userModel: typeof User,
  ) {}

  async findAll(): Promise&lt;User[]&gt; {
    return this.userModel.findAll();
  }

  findOne(id: string): Promise&lt;User&gt; {
    return this.userModel.findOne({
      where: {
        id,
      },
    });
  }

  async remove(id: string): Promise&lt;void&gt; {
    const user = await this.findOne(id);
    await user.destroy();
  }
}</code></pre>
<pre data-lang='javascript title="users.service.js"'><code>import { Injectable, Dependencies } from '@nestjs/common';
import { getModelToken } from '@nestjs/sequelize';
import { User } from './user.model.js';

@Injectable()
@Dependencies(getModelToken(User))
export class UsersService {
  constructor(usersRepository) {
    this.usersRepository = usersRepository;
  }

  async findAll() {
    return this.userModel.findAll();
  }

  findOne(id) {
    return this.userModel.findOne({
      where: {
        id,
      },
    });
  }

  async remove(id) {
    const user = await this.findOne(id);
    await user.destroy();
  }
}</code></pre>
<blockquote>
<p>공지 <code>UsersModule</code>을 루트 <code>AppModule</code>로 가져갈 것을 잊지 마세요.</p>
</blockquote>
<p><code>SequelizeModule.forFeature</code>을 가져 오는 모듈의 외부 모델을 사용하려면, 생성 된 프로바이더를 다시 내보내기해야 합니다. 이 모듈을 내보내기하여 이것을 할 수 있습니다.</p>
<pre data-lang='typescript title="users.module.ts"'><code>import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { User } from './user.entity.js';

@Module({
  imports: [SequelizeModule.forFeature([User])],
  exports: [SequelizeModule]
})
export class UsersModule {}</code></pre>
<p>이제 <code>UserHttpModule</code>에서 <code>UsersModule</code>을 가져 오면 <code>@InjectModel(User)</code>를 후자 모듈의 프로바이더에서 사용할 수 있습니다.</p>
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
<p>관계는 두 개 이상의 테이블 사이에 설립 된 협회입니다. 관계는 각 테이블에서 공통 필드에 따라 종종 차 및 외국 키를 포함.</p>
<p>관계의 세 가지 유형이 있습니다.</p>
<table>
<tr>
<td><code>One-to-one</code></td>
<td>1 차 테이블의 각 행에는 1개가 있고 외국 테이블에 있는 1개의 연관된 줄이 있습니다</td>
</tr>
<tr>
<td><code>One-to-many / Many-to-one</code></td>
<td>1 차 테이블의 각 행에는 외국 테이블에 있는 1개 이상 관련 줄이 있습니다</td>
</tr>
<tr>
<td><code>Many-to-many</code></td>
<td>1차 테이블의 각 행에는 많은 관련 행이 있습니다. 외국 테이블에 각 기록에는 1차 테이블에 많은 관련 행이 있다.</td>
</tr>
</table>
<p>모델의 관계를 정의하려면 해당 <strong>데코레이터</strong>를 사용합니다. 예를 들어, 각 <code>User</code>이 여러 사진을 가질 수 있다는 것을 정의하려면 <code>@HasMany()</code> 데코레이터를 사용하십시오.</p>
<pre data-lang='typescript title="user.model.ts"'><code>import { Column, Model, Table, HasMany } from 'sequelize-typescript';
import { Photo } from '../photos/photo.model.js';

@Table
export class User extends Model {
  @Column
  firstName: string;

  @Column
  lastName: string;

  @Column({ defaultValue: true })
  isActive: boolean;

  @HasMany(() =&gt; Photo)
  photos: Photo[];
}</code></pre>
<blockquote>
<p>Sequelize의 협회에 대해 더 알아 보려면이 장을 읽으십시오. <a href="https://github.com/RobinBuschmann/sequelize-typescript#model-association">↗ this</a></p>
</blockquote>
<h2 id="auto-load-models">Auto-load 모델</h2>
<p>연결 옵션의 모델 배열에 모델을 수동으로 추가 할 수 있습니다. 또한, 루트 모듈에서 모델의 참조는 애플리케이션 도메인 경계를 깰 및 애플리케이션의 다른 부분에 대한 구현 세부 사항을 누출하는 원인. 이 문제를 해결하려면 <code>autoLoadModels</code>를 설정하고 구성 객체의 속성을 동기화하여 자동으로 로드 모델을 (forRoot로 전달) 진정한, 아래 표시:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';

@Module({
  imports: [
    SequelizeModule.forRoot({
      ...
      autoLoadModels: true,
      synchronize: true,
    }),
  ],
})
export class AppModule {}</code></pre>
<p>지정된 옵션으로 <code>forFeature()</code> 메소드를 통해 등록된 모든 모델은 구성 객체의 <code>models</code> 배열에 자동으로 추가됩니다.</p>
<blockquote>
<p><code>forFeature()</code> 방법을 통해 등록하지 않는 모델 경고, 그러나 모델 (협회를 통해)에서 참조됩니다, 포함되지 않을 것입니다.</p>
</blockquote>
<h2 id="sequelize-transactions">Sequelize Transactions</h2>
<p>데이터베이스 거래는 데이터베이스에 대한 데이터베이스 관리 시스템 내에서 수행 된 작업 단위를 상징하고 다른 트랜잭션의 일관성과 신뢰할 수 있는 방법으로 처리됩니다. 일반적으로 데이터베이스에서 변경을 나타냅니다 (더 많은 것을 learn). <a href="https://en.wikipedia.org/wiki/Database_transaction">↗ learn more</a></p>
<p>Sequelize 트랜잭션을 처리하는 많은 다른 전략이 있습니다. 아래는 관리 거래 (자동 콜백)의 샘플 구현입니다. <a href="https://sequelize.org/docs/v6/other-topics/transactions/">↗ Sequelize transactions</a></p>
<p>먼저 <code>Sequelize</code> 객체를 정상의 방식으로 주입해야 합니다.</p>
<pre data-lang="typescript"><code>@Injectable()
export class UsersService {
  constructor(private sequelize: Sequelize) {}
}</code></pre>
<blockquote>
<p><code>Sequelize</code> 클래스는 <code>sequelize-typescript</code> 패키지에서 가져온 것입니다.</p>
</blockquote>
<p>이제, 우리는이 객체를 사용하여 트랜잭션을 만들 수 있습니다.</p>
<pre data-lang="typescript"><code>async createMany() {
  try {
    await this.sequelize.transaction(async t =&gt; {
      const transactionHost = { transaction: t };

      await this.userModel.create(
          { firstName: 'Abraham', lastName: 'Lincoln' },
          transactionHost,
      );
      await this.userModel.create(
          { firstName: 'John', lastName: 'Boothe' },
          transactionHost,
      );
    });
  } catch (err) {
    // Transaction has been rolled back
    // err is whatever rejected the promise chain returned to the transaction callback
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Note <code>Sequelize</code> 인스턴스는 트랜잭션을 시작에만 사용됩니다. 그러나이 클래스를 테스트하려면 전체 <code>Sequelize</code> 객체를 조롱해야 합니다 (그런 방법 노출). 따라서, 우리는 돕er 공장 클래스 (예를들면 <code>TransactionRunner</code>)를 사용하고 거래를 유지하기 위해 필요한 방법의 제한된 세트와 인터페이스를 정의하는 것이 좋습니다. 이 기술은이 방법을 꽤 곧게 조롱합니다.</p>
</blockquote>
<h2 id="migrations">미그레이션</h2>
<p><a href="https://sequelize.org/docs/v6/other-topics/migrations/">Migrations</a>는 데이터베이스에 기존 데이터를 보존하면서 애플리케이션의 데이터 모델과 동기화하는 데이터베이스 스키마를 업데이트하는 방법을 제공합니다. 생성, 실행, 그리고 역 이동, Sequelize는 전용 <a href="https://sequelize.org/docs/v6/other-topics/migrations/#installing-the-cli">CLI</a>를 제공합니다.</p>
<p>Migration 클래스는 Nest Application 소스 코드에서 분리됩니다. 그들의 lifecycle은 Sequelize CLI에 의해 유지됩니다. 따라서, 당신은 의존성 주입 및 다른 Nest 특정 기능을 마이그레이션 할 수 없습니다. 마이그레이션에 대해 더 알아보기 위해, Sequelize 문서의 가이드를 따르십시오. <a href="https://sequelize.org/docs/v6/other-topics/migrations/#installing-the-cli">↗ Sequelize documentation</a></p>
<h2 id="multiple-databases">여러 데이터베이스</h2>
<p>몇몇 프로젝트는 다수 데이타베이스 연결을 요구합니다. 이 모듈을 통해도 가능합니다. 여러 연결과 함께 작업하려면 먼저 연결을 만듭니다. 이 경우, 연결 naming은 필수된다.</p>
<p><code>Album</code> 의 엔티티티티가 자신의 데이터베이스에 저장되었습니다.</p>
<pre data-lang="typescript"><code>const defaultOptions = {
  dialect: 'postgres',
  port: 5432,
  username: 'user',
  password: 'password',
  database: 'db',
  synchronize: true,
};

@Module({
  imports: [
    SequelizeModule.forRoot({
      ...defaultOptions,
      host: 'user_db_host',
      models: [User],
    }),
    SequelizeModule.forRoot({
      ...defaultOptions,
      name: 'albumsConnection',
      host: 'album_db_host',
      models: [Album],
    }),
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p><code>name</code>을 연결하기 위해 <code>name</code>을 설정하지 않는 경우 <code>default</code>로 설정됩니다. <code>name</code>, 또는 동일한 <code>name</code>, 그렇지 않으면 overridden을 얻을 수 없습니다.</p>
</blockquote>
<p>이 시점에서 <code>User</code> 및 <code>Album</code> 모델이 자신의 연결에 등록되었습니다. 이 설정으로 <code>SequelizeModule.forFeature()</code> 방법 및 <code>@InjectModel()</code> 데코레이터를 연결하는 것을 사용해야 합니다. 연결 이름을 전달하지 않으면 <code>default</code> 연결이 사용됩니다.</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    SequelizeModule.forFeature([User]),
    SequelizeModule.forFeature([Album], 'albumsConnection'),
  ],
})
export class AppModule {}</code></pre>
<p>주어진 연결을 위해 <code>Sequelize</code> 인스턴스를 주입할 수 있습니다.</p>
<pre data-lang="typescript"><code>@Injectable()
export class AlbumsService {
  constructor(
    @InjectConnection('albumsConnection')
    private sequelize: Sequelize,
  ) {}
}</code></pre>
<p>또한 프로바이더에 <code>Sequelize</code> 인스턴스를 주입 할 수 있습니다.</p>
<pre data-lang="typescript"><code>@Module({
  providers: [
    {
      provide: AlbumsService,
      useFactory: (albumsSequelize: Sequelize) =&gt; {
        return new AlbumsService(albumsSequelize);
      },
      inject: [getConnectionToken('albumsConnection')],
    },
  ],
})
export class AlbumsModule {}</code></pre>
<h2 id="testing">테스트</h2>
<p>이 애플리케이션을 테스트하는 단위에 관해서, 우리는 일반적으로 데이터베이스 연결을 방지하고, 우리의 테스트 스위트를 독립적으로 유지하고 가능한 한 빨리 실행 프로세스. 그러나 우리의 클래스는 연결 인스턴스에서 끌어 넣는 모델에 따라 달라집니다. 어떻게 처리합니까? 이 솔루션은 모종 모델을 만들 것입니다. 이를 달성하기 위해, 우리는 <a href="#/fundamentals/custom-providers">사용자 정의 프로바이더</a>를 설정합니다. 각 등록 모델은 <code>&lt;ModelName&gt;Model</code> 토큰으로 자동 표현되며, <code>ModelName</code>는 모델 클래스의 이름입니다.</p>
<p><code>@nestjs/sequelize</code> 패키지는 주어진 모델에 따라 준비된 토큰을 반환하는 <code>getModelToken()</code> 기능을 노출합니다.</p>
<pre data-lang="typescript"><code>@Module({
  providers: [
    UsersService,
    {
      provide: getModelToken(User),
      useValue: mockModel,
    },
  ],
})
export class UsersModule {}</code></pre>
<p>이제 대용품의 모모모델은 <code>UserModel</code>로 사용될 것입니다. <code>@InjectModel()</code>의 장식을 사용하여 <code>UserModel</code>에 어떤 클래스가 묻을 때, Nest는 등록된 <code>mockModel</code> 객체를 사용합니다.</p>
<h2 id="async-configuration">비동기 설정</h2>
<p><code>SequelizeModule</code> 옵션이 기본적으로 대신 비동기적으로 전달할 수 있습니다. 이 경우 <code>forRootAsync()</code> 메소드를 사용하여 동기화 구성을 처리하는 여러 가지 방법을 제공합니다.</p>
<p>1개의 접근은 공장 기능을 이용하는 것입니다:</p>
<pre data-lang="typescript"><code>SequelizeModule.forRootAsync({
  useFactory: () =&gt; ({
    dialect: 'mysql',
    host: 'localhost',
    port: 3306,
    username: 'root',
    password: 'root',
    database: 'test',
    models: [],
  }),
});</code></pre>
<p>우리 공장은 다른 비동기 프로바이더 (예를들면, <code>async</code>이 될 수 있으며 <code>inject</code>를 통해 <code>inject</code> 의존성에 대응할 수 있습니다. <a href="#/fundamentals/async-providers">↗ asynchronous provider</a></p>
<pre data-lang="typescript"><code>SequelizeModule.forRootAsync({
  imports: [ConfigModule],
  useFactory: (configService: ConfigService) =&gt; ({
    dialect: 'mysql',
    host: configService.get('HOST'),
    port: +configService.get('PORT'),
    username: configService.get('USERNAME'),
    password: configService.get('PASSWORD'),
    database: configService.get('DATABASE'),
    models: [],
  }),
  inject: [ConfigService],
});</code></pre>
<p>또는 <code>useClass</code> 문법을 사용할 수 있습니다.</p>
<pre data-lang="typescript"><code>SequelizeModule.forRootAsync({
  useClass: SequelizeConfigService,
});</code></pre>
<p>위 건설은 <code>SequelizeModule</code> 내부 <code>SequelizeConfigService</code>을 즉시 구현하고 <code>createSequelizeOptions()</code>를 호출하여 옵션 객체를 제공 할 수 있습니다. <code>SequelizeConfigService</code>이 <code>SequelizeOptionsFactory</code> 인터페이스를 구현하는 것을 의미한다는 것을 참고하십시오.</p>
<pre data-lang="typescript"><code>@Injectable()
class SequelizeConfigService implements SequelizeOptionsFactory {
  createSequelizeOptions(): SequelizeModuleOptions {
    return {
      dialect: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'root',
      database: 'test',
      models: [],
    };
  }
}</code></pre>
<p><code>SequelizeModule</code> 내부 <code>SequelizeConfigService</code>의 생성을 방지하기 위해 다른 모듈에서 가져오기 된 프로바이더를 사용하려면 <code>useExisting</code> 구문을 사용할 수 있습니다.</p>
<pre data-lang="typescript"><code>SequelizeModule.forRootAsync({
  imports: [ConfigModule],
  useExisting: ConfigService,
});</code></pre>
<p>이 건설은 <code>useClass</code>과 같은 중요한 차이점을 가지고 작동합니다 - <code>SequelizeModule</code>는 새로운 것을 즉시하는 대신 기존 <code>ConfigService</code>를 재사용하는 모듈을 다시 볼 수 있습니다.</p>
<h2 id="observability">관측 가능성 개요</h2>
<p><a href="https://www.observe.nestjs.com/?ref=docs-sequelize">NestJS Observe</a>, 공식 관찰 플랫폼, 구성이 없는 Sequelize 쿼리를 기록합니다. PostgreSQL 및 MySQL에서 SDK는 드라이버의 밑면 (<code>pg</code> 또는 <code>mysql2</code>)를 설정하므로 모든 문은 값이 제거 된 프로바이더 방법 아래 경과되며, 대기중인 쿼리가 느리게 요청이 표시됩니다. MariaDB, SQLite 및 SQL Server 방언은 아직 (<code>mariadb</code>, <code>sqlite3</code> 및 <code>tedious</code>)를 사용하지 않는 드라이버에서 실행됩니다. <a href="#/observability/sdk#database-queries-and-outbound-http">데이터베이스 쿼리 및 아웃 바운드 HTTP</a>를 참조하십시오.</p>
<figure><img alt="A query opened in the waterfall" loading="lazy" src="https://www.observe.nestjs.com/docs/telemetry/sql.webp"/></figure>
<h2 id="example">예제</h2>
<p>작업 예제는 여기에 있습니다. <a href="https://github.com/nestjs/nest/tree/master/sample/07-sequelize">↗ here</a></p>
`,
  en: `<p>The <code>@nestjs/sequelize</code> package integrates the <a href="https://sequelize.org/">Sequelize</a> ORM with Nest. It also uses the <a href="https://github.com/RobinBuschmann/sequelize-typescript">sequelize-typescript</a> package, which provides decorators to define models declaratively.</p>
<p>To begin using it, we first install the required dependencies. In this chapter, we'll demonstrate using the popular <a href="https://www.mysql.com/">MySQL</a> Relational DBMS, but Sequelize provides support for many relational databases, such as PostgreSQL, MySQL, Microsoft SQL Server, SQLite, and MariaDB. The procedure we walk through in this chapter will be the same for any database supported by Sequelize. You'll simply need to install the associated client API libraries for your selected database.</p>
<pre data-lang="bash"><code>$ npm install --save @nestjs/sequelize sequelize sequelize-typescript mysql2
$ npm install --save-dev @types/sequelize</code></pre>
<p>Once the installation process is complete, we can import the <code>SequelizeModule</code> into the root <code>AppModule</code>.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';

@Module({
  imports: [
    SequelizeModule.forRoot({
      dialect: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'root',
      database: 'test',
      models: [],
    }),
  ],
})
export class AppModule {}</code></pre>
<p>The <code>forRoot()</code> method supports all the configuration properties exposed by the Sequelize constructor (<a href="https://sequelize.org/docs/v6/getting-started/#connecting-to-a-database">read more</a>). In addition, there are several extra configuration properties described below.</p>
<table>
<tr>
<td><code>retryAttempts</code></td>
<td>Number of attempts to connect to the database (default: <code>10</code>)</td>
</tr>
<tr>
<td><code>retryDelay</code></td>
<td>Delay between connection retry attempts (ms) (default: <code>3000</code>)</td>
</tr>
<tr>
<td><code>autoLoadModels</code></td>
<td>If <code>true</code>, models will be loaded automatically (default: <code>false</code>)</td>
</tr>
<tr>
<td><code>autoCloseConnection</code></td>
<td>If <code>true</code>, the connection is closed when the application shuts down (default: <code>true</code>)</td>
</tr>
<tr>
<td><code>synchronize</code></td>
<td>If <code>true</code>, automatically loaded models will be synchronized (default: <code>true</code>)</td>
</tr>
</table>
<p>Once this is done, the <code>Sequelize</code> object will be available to inject across the entire project (without needing to import any modules), for example:</p>
<pre data-lang='typescript title="app.service.ts"'><code>import { Injectable } from '@nestjs/common';
import { Sequelize } from 'sequelize-typescript';

@Injectable()
export class AppService {
  constructor(private sequelize: Sequelize) {}
}</code></pre>
<pre data-lang='javascript title="app.service.js"'><code>import { Injectable } from '@nestjs/common';
import { Sequelize } from 'sequelize-typescript';

@Dependencies(Sequelize)
@Injectable()
export class AppService {
  constructor(sequelize) {
    this.sequelize = sequelize;
  }
}</code></pre>
<h2 id="models">Models</h2>
<p>Sequelize implements the Active Record pattern. With this pattern, you use model classes directly to interact with the database. To continue the example, we need at least one model. Let's define the <code>User</code> model.</p>
<pre data-lang='typescript title="user.model.ts"'><code>import { Column, Model, Table } from 'sequelize-typescript';

@Table
export class User extends Model {
  @Column
  firstName: string;

  @Column
  lastName: string;

  @Column({ defaultValue: true })
  isActive: boolean;
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Learn more about the available decorators <a href="https://github.com/RobinBuschmann/sequelize-typescript#column">here</a>.</p>
</blockquote>
<p>The <code>User</code> model file sits in the <code>users</code> directory. This directory contains all files related to the <code>UsersModule</code>. You can decide where to keep your model files, however, we recommend creating them near their <strong>domain</strong>, in the corresponding module directory.</p>
<p>To begin using the <code>User</code> model, we need to let Sequelize know about it by inserting it into the <code>models</code> array in the module <code>forRoot()</code> method options:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { User } from './users/user.model.js';

@Module({
  imports: [
    SequelizeModule.forRoot({
      dialect: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'root',
      database: 'test',
      models: [User],
    }),
  ],
})
export class AppModule {}</code></pre>
<p>Next, let's look at the <code>UsersModule</code>:</p>
<pre data-lang='typescript title="users.module.ts"'><code>import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { User } from './user.model.js';
import { UsersController } from './users.controller.js';
import { UsersService } from './users.service.js';

@Module({
  imports: [SequelizeModule.forFeature([User])],
  providers: [UsersService],
  controllers: [UsersController],
})
export class UsersModule {}</code></pre>
<p>This module uses the <code>forFeature()</code> method to define which models are registered in the current scope. With that in place, we can inject the <code>UserModel</code> into the <code>UsersService</code> using the <code>@InjectModel()</code> decorator:</p>
<pre data-lang='typescript title="users.service.ts"'><code>import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { User } from './user.model.js';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User)
    private userModel: typeof User,
  ) {}

  async findAll(): Promise&lt;User[]&gt; {
    return this.userModel.findAll();
  }

  findOne(id: string): Promise&lt;User&gt; {
    return this.userModel.findOne({
      where: {
        id,
      },
    });
  }

  async remove(id: string): Promise&lt;void&gt; {
    const user = await this.findOne(id);
    await user.destroy();
  }
}</code></pre>
<pre data-lang='javascript title="users.service.js"'><code>import { Injectable, Dependencies } from '@nestjs/common';
import { getModelToken } from '@nestjs/sequelize';
import { User } from './user.model.js';

@Injectable()
@Dependencies(getModelToken(User))
export class UsersService {
  constructor(usersRepository) {
    this.usersRepository = usersRepository;
  }

  async findAll() {
    return this.userModel.findAll();
  }

  findOne(id) {
    return this.userModel.findOne({
      where: {
        id,
      },
    });
  }

  async remove(id) {
    const user = await this.findOne(id);
    await user.destroy();
  }
}</code></pre>
<blockquote>
<p><strong>Notice</strong> Don't forget to import the <code>UsersModule</code> into the root <code>AppModule</code>.</p>
</blockquote>
<p>If you want to use the model outside of the module which imports <code>SequelizeModule.forFeature</code>, you'll need to re-export the providers generated by it.
You can do this by exporting the whole module, like this:</p>
<pre data-lang='typescript title="users.module.ts"'><code>import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { User } from './user.entity.js';

@Module({
  imports: [SequelizeModule.forFeature([User])],
  exports: [SequelizeModule]
})
export class UsersModule {}</code></pre>
<p>Now if we import <code>UsersModule</code> in <code>UserHttpModule</code>, we can use <code>@InjectModel(User)</code> in the providers of the latter module.</p>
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
<p>Relations are associations established between two or more tables. Relations are based on common fields from each table, often involving primary and foreign keys.</p>
<p>There are three types of relations:</p>
<table>
<tr>
<td><code>One-to-one</code></td>
<td>Every row in the primary table has one and only one associated row in the foreign table</td>
</tr>
<tr>
<td><code>One-to-many / Many-to-one</code></td>
<td>Every row in the primary table has one or more related rows in the foreign table</td>
</tr>
<tr>
<td><code>Many-to-many</code></td>
<td>Every row in the primary table has many related rows in the foreign table, and every record in the foreign table has many related rows in the primary table</td>
</tr>
</table>
<p>To define relations in models, use the corresponding <strong>decorators</strong>. For example, to define that each <code>User</code> can have multiple photos, use the <code>@HasMany()</code> decorator.</p>
<pre data-lang='typescript title="user.model.ts"'><code>import { Column, Model, Table, HasMany } from 'sequelize-typescript';
import { Photo } from '../photos/photo.model.js';

@Table
export class User extends Model {
  @Column
  firstName: string;

  @Column
  lastName: string;

  @Column({ defaultValue: true })
  isActive: boolean;

  @HasMany(() =&gt; Photo)
  photos: Photo[];
}</code></pre>
<blockquote>
<p><strong>Hint</strong> To learn more about associations in Sequelize, read <a href="https://github.com/RobinBuschmann/sequelize-typescript#model-association">this</a> chapter.</p>
</blockquote>
<h2 id="auto-load-models">Auto-load models</h2>
<p>Manually adding models to the <code>models</code> array of the connection options can be tedious. In addition, referencing models from the root module breaks application domain boundaries and causes leaking implementation details to other parts of the application. To solve this issue, automatically load models by setting both <code>autoLoadModels</code> and <code>synchronize</code> properties of the configuration object (passed into the <code>forRoot()</code> method) to <code>true</code>, as shown below:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';

@Module({
  imports: [
    SequelizeModule.forRoot({
      ...
      autoLoadModels: true,
      synchronize: true,
    }),
  ],
})
export class AppModule {}</code></pre>
<p>With that option specified, every model registered through the <code>forFeature()</code> method will be automatically added to the <code>models</code> array of the configuration object.</p>
<blockquote>
<p><strong>Warning</strong> Note that models that aren't registered through the <code>forFeature()</code> method, but are only referenced from the model (via an association), won't be included.</p>
</blockquote>
<h2 id="sequelize-transactions">Sequelize Transactions</h2>
<p>A database transaction symbolizes a unit of work performed within a database management system against a database, and treated in a coherent and reliable way independent of other transactions. A transaction generally represents any change in a database (<a href="https://en.wikipedia.org/wiki/Database_transaction">learn more</a>).</p>
<p>There are many different strategies to handle <a href="https://sequelize.org/docs/v6/other-topics/transactions/">Sequelize transactions</a>. Below is a sample implementation of a managed transaction (auto-callback).</p>
<p>First, we need to inject the <code>Sequelize</code> object into a class in the normal way:</p>
<pre data-lang="typescript"><code>@Injectable()
export class UsersService {
  constructor(private sequelize: Sequelize) {}
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>Sequelize</code> class is imported from the <code>sequelize-typescript</code> package.</p>
</blockquote>
<p>Now, we can use this object to create a transaction.</p>
<pre data-lang="typescript"><code>async createMany() {
  try {
    await this.sequelize.transaction(async t =&gt; {
      const transactionHost = { transaction: t };

      await this.userModel.create(
          { firstName: 'Abraham', lastName: 'Lincoln' },
          transactionHost,
      );
      await this.userModel.create(
          { firstName: 'John', lastName: 'Boothe' },
          transactionHost,
      );
    });
  } catch (err) {
    // Transaction has been rolled back
    // err is whatever rejected the promise chain returned to the transaction callback
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Note that the <code>Sequelize</code> instance is used only to start the transaction. However, to test this class would require mocking the entire <code>Sequelize</code> object (which exposes several methods). Thus, we recommend using a helper factory class (e.g., <code>TransactionRunner</code>) and defining an interface with a limited set of methods required to maintain transactions. This technique makes mocking these methods pretty straightforward.</p>
</blockquote>
<h2 id="migrations">Migrations</h2>
<p><a href="https://sequelize.org/docs/v6/other-topics/migrations/">Migrations</a> provide a way to incrementally update the database schema to keep it in sync with the application's data model while preserving existing data in the database. To generate, run, and revert migrations, Sequelize provides a dedicated <a href="https://sequelize.org/docs/v6/other-topics/migrations/#installing-the-cli">CLI</a>.</p>
<p>Migration classes are separate from the Nest application source code. Their lifecycle is maintained by the Sequelize CLI. Therefore, you are not able to leverage dependency injection and other Nest specific features with migrations. To learn more about migrations, follow the guide in the <a href="https://sequelize.org/docs/v6/other-topics/migrations/#installing-the-cli">Sequelize documentation</a>.</p>
<h2 id="multiple-databases">Multiple databases</h2>
<p>Some projects require multiple database connections. This can also be achieved with this module. To work with multiple connections, first create the connections. In this case, connection naming becomes <strong>mandatory</strong>.</p>
<p>Suppose you have an <code>Album</code> entity stored in its own database.</p>
<pre data-lang="typescript"><code>const defaultOptions = {
  dialect: 'postgres',
  port: 5432,
  username: 'user',
  password: 'password',
  database: 'db',
  synchronize: true,
};

@Module({
  imports: [
    SequelizeModule.forRoot({
      ...defaultOptions,
      host: 'user_db_host',
      models: [User],
    }),
    SequelizeModule.forRoot({
      ...defaultOptions,
      name: 'albumsConnection',
      host: 'album_db_host',
      models: [Album],
    }),
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p><strong>Notice</strong> If you don't set the <code>name</code> for a connection, its name is set to <code>default</code>. Please note that you shouldn't have multiple connections without a name, or with the same name, otherwise they will get overridden.</p>
</blockquote>
<p>At this point, you have <code>User</code> and <code>Album</code> models registered with their own connection. With this setup, you have to tell the <code>SequelizeModule.forFeature()</code> method and the <code>@InjectModel()</code> decorator which connection should be used. If you do not pass any connection name, the <code>default</code> connection is used.</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    SequelizeModule.forFeature([User]),
    SequelizeModule.forFeature([Album], 'albumsConnection'),
  ],
})
export class AppModule {}</code></pre>
<p>You can also inject the <code>Sequelize</code> instance for a given connection:</p>
<pre data-lang="typescript"><code>@Injectable()
export class AlbumsService {
  constructor(
    @InjectConnection('albumsConnection')
    private sequelize: Sequelize,
  ) {}
}</code></pre>
<p>It's also possible to inject any <code>Sequelize</code> instance to the providers:</p>
<pre data-lang="typescript"><code>@Module({
  providers: [
    {
      provide: AlbumsService,
      useFactory: (albumsSequelize: Sequelize) =&gt; {
        return new AlbumsService(albumsSequelize);
      },
      inject: [getConnectionToken('albumsConnection')],
    },
  ],
})
export class AlbumsModule {}</code></pre>
<h2 id="testing">Testing</h2>
<p>When it comes to unit testing an application, we usually want to avoid making a database connection, keeping our test suites independent and their execution process as fast as possible. But our classes might depend on models that are pulled from the connection instance. How do we handle that? The solution is to create mock models. In order to achieve that, we set up <a href="#/fundamentals/custom-providers">custom providers</a>. Each registered model is automatically represented by a <code>&lt;ModelName&gt;Model</code> token, where <code>ModelName</code> is the name of your model class.</p>
<p>The <code>@nestjs/sequelize</code> package exposes the <code>getModelToken()</code> function which returns a prepared token based on a given model.</p>
<pre data-lang="typescript"><code>@Module({
  providers: [
    UsersService,
    {
      provide: getModelToken(User),
      useValue: mockModel,
    },
  ],
})
export class UsersModule {}</code></pre>
<p>Now a substitute <code>mockModel</code> will be used as the <code>UserModel</code>. Whenever any class asks for <code>UserModel</code> using an <code>@InjectModel()</code> decorator, Nest will use the registered <code>mockModel</code> object.</p>
<h2 id="async-configuration">Async configuration</h2>
<p>You may want to pass your <code>SequelizeModule</code> options asynchronously instead of statically. In this case, use the <code>forRootAsync()</code> method, which provides several ways to deal with async configuration.</p>
<p>One approach is to use a factory function:</p>
<pre data-lang="typescript"><code>SequelizeModule.forRootAsync({
  useFactory: () =&gt; ({
    dialect: 'mysql',
    host: 'localhost',
    port: 3306,
    username: 'root',
    password: 'root',
    database: 'test',
    models: [],
  }),
});</code></pre>
<p>Our factory behaves like any other <a href="#/fundamentals/async-providers">asynchronous provider</a> (e.g., it can be <code>async</code> and it's able to inject dependencies through <code>inject</code>).</p>
<pre data-lang="typescript"><code>SequelizeModule.forRootAsync({
  imports: [ConfigModule],
  useFactory: (configService: ConfigService) =&gt; ({
    dialect: 'mysql',
    host: configService.get('HOST'),
    port: +configService.get('PORT'),
    username: configService.get('USERNAME'),
    password: configService.get('PASSWORD'),
    database: configService.get('DATABASE'),
    models: [],
  }),
  inject: [ConfigService],
});</code></pre>
<p>Alternatively, you can use the <code>useClass</code> syntax:</p>
<pre data-lang="typescript"><code>SequelizeModule.forRootAsync({
  useClass: SequelizeConfigService,
});</code></pre>
<p>The construction above will instantiate <code>SequelizeConfigService</code> inside <code>SequelizeModule</code> and use it to provide an options object by calling <code>createSequelizeOptions()</code>. Note that this means that the <code>SequelizeConfigService</code> has to implement the <code>SequelizeOptionsFactory</code> interface, as shown below:</p>
<pre data-lang="typescript"><code>@Injectable()
class SequelizeConfigService implements SequelizeOptionsFactory {
  createSequelizeOptions(): SequelizeModuleOptions {
    return {
      dialect: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'root',
      database: 'test',
      models: [],
    };
  }
}</code></pre>
<p>In order to prevent the creation of <code>SequelizeConfigService</code> inside <code>SequelizeModule</code> and use a provider imported from a different module, you can use the <code>useExisting</code> syntax.</p>
<pre data-lang="typescript"><code>SequelizeModule.forRootAsync({
  imports: [ConfigModule],
  useExisting: ConfigService,
});</code></pre>
<p>This construction works the same as <code>useClass</code> with one critical difference - <code>SequelizeModule</code> will lookup imported modules to reuse an existing <code>ConfigService</code> instead of instantiating a new one.</p>
<h2 id="observability">Observability</h2>
<p><a href="https://www.observe.nestjs.com/?ref=docs-sequelize" title="NestJS Observe">NestJS Observe</a>, our official observability platform, records Sequelize queries with no configuration. On PostgreSQL and MySQL, the SDK instruments the driver underneath (<code>pg</code> or <code>mysql2</code>), so every statement is a span under the provider method that ran it, with its values removed, and a slow request shows which query it was waiting on. The MariaDB, SQLite, and SQL Server dialects run on drivers that aren't instrumented yet (<code>mariadb</code>, <code>sqlite3</code>, and <code>tedious</code>). See <a href="#/observability/sdk#database-queries-and-outbound-http">Database queries and outbound HTTP</a>.</p>
<figure><img alt="A query opened in the waterfall" loading="lazy" src="https://www.observe.nestjs.com/docs/telemetry/sql.webp"/></figure>
<h2 id="example">Example</h2>
<p>A working example is available <a href="https://github.com/nestjs/nest/tree/master/sample/07-sequelize">here</a>.</p>
`
})
