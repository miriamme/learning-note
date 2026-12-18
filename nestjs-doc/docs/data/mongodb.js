registerDocument("/data/mongodb", {
  ko: `<p>Nest는 <a href="https://www.mongodb.com/">MongoDB</a> 데이터베이스와 통합하기위한 두 가지 방법을 지원합니다. MongoDB 커넥터가 있는 <a href="https://github.com/typeorm/typeorm">TypeORM</a> 모듈을 사용하여 MongoDB를 사용할 수 있습니다. 가장 인기있는 MongoDB 객체 모델링 도구입니다. 이 장은 전용 <code>@nestjs/mongoose</code> 패키지를 사용하여 후자의 설명을 설명합니다. <a href="#/data/typeorm">↗ TypeORM chapter</a> <a href="https://mongoosejs.com">↗ Mongoose</a></p>
<blockquote>
<p>MongoDB에서 완전한 CRUD REST API를 위해, 유효하게 한 ids, 중복 키 오류, cursor pagination 및 업데이트가 손실되지 않은 상태에서 Node.js 및 MongoDB를 사용하여 CRUD REST의 API를 빌드하십시오. <a href="#/tutorials/mongodb-crud-api">↗ Build a CRUD REST API with Node.js and MongoDB</a></p>
</blockquote>
<p>필요한 의존성을 설치하여 시작하십시오.</p>
<pre data-lang="bash"><code>$ npm i @nestjs/mongoose mongoose</code></pre>
<p>설치 프로세스가 완료되면 <code>MongooseModule</code>을 루트 <code>AppModule</code>로 가져가십시오.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [MongooseModule.forRoot('mongodb://localhost/nest')],
})
export class AppModule {}</code></pre>
<p><code>forRoot()</code> 방법은 Mongoose 연결 가이드에 설명 된 Mongoose 패키지에서 <code>mongoose.connect()</code>와 동일한 구성 객체를 허용합니다. <a href="https://mongoosejs.com/docs/connections.html">↗ Mongoose connections guide</a></p>
<h2 id="model-injection">Model Injection</h2>
<p>Mongoose와 함께, 모든 것은 <a href="https://mongoosejs.com/docs/guide.html">Schema</a>에서 파생됩니다. 각 스키마는 MongoDB 수집에 대한 맵을 맵핑하고 그 수집 내에서 문서의 모양을 정의합니다. Schemas는 <a href="https://mongoosejs.com/docs/models.html">모델</a> 정의에 사용됩니다. Models는 MongoDB 데이터베이스의 문서 작성 및 판독을 담당합니다.</p>
<p>NestJS 데코레이터와 스키마를 만들거나, Mongoose 자체로 수동으로 만들 수 있습니다. 슈마를 만들기 위해 데코레이터를 사용하여 크게 보일러판을 줄이고 전반적인 코드 판독성을 향상시킵니다.</p>
<p><code>CatSchema</code>을 정의하자:</p>
<pre data-lang='typescript title="schemas/cat.schema"'><code>import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type CatDocument = HydratedDocument&lt;Cat&gt;;

@Schema()
export class Cat {
  @Prop()
  name: string;

  @Prop()
  age: number;

  @Prop()
  breed: string;
}

export const CatSchema = SchemaFactory.createForClass(Cat);</code></pre>
<blockquote>
<p><strong>Hint</strong>는 <code>DefinitionsFactory</code> 클래스를 사용하여 원시 스키마 정의를 생성 할 수 있습니다 (<code>@nestjs/mongoose</code> 패키지에서). 이로 인해 당신은 수동으로 제공되는 메타 데이터에서 생성 된 스키마 정의를 수정 할 수 있습니다, 그것은 데코레이터와 모든 것을 나타내는 하드 될 수있는 가장자리 케이스에 유용합니다.</p>
</blockquote>
<p><code>@Schema()</code> 데코레이터는 schema 정의로 클래스를 표시합니다. <code>Cat</code> 클래스를 동일한 이름의 MongoDB 컬렉션에 맵하지만, 최종 컬렉션 이름은 <code>cats</code>입니다. 이 데코레이터는 단일 옵션 인수, 스키마 옵션 객체를 허용합니다. <code>mongoose.Schema</code> 클래스 생성기 (예, <code>new mongoose.Schema(_, options)</code>)의 두 번째 인수로 일반적으로 전달되는 객체로 생각하십시오. 사용 가능한 스키마 옵션에 대해 더 알아 보려면 Mongoose schema 옵션 문서를 참조하십시오. <a href="https://mongoosejs.com/docs/guide.html#options">↗ Mongoose schema options</a></p>
<p><code>@Prop()</code> 데코레이터는 문서에 속성을 정의합니다. 예를 들어, 위의 스키마 정의는 세 가지 속성을 정의합니다. <code>name</code>, <code>age</code> 및 <code>breed</code>. 이 속성의 스키마 유형은 TypeScript metadata (및 반사) 기능에 대한 자동적으로 감사입니다. 그러나, 어떤 유형의 복잡한 시나리오에서 불일치 않는 (예를 들어, 배열 또는 배열 객체 구조), 당신은 명시적으로 유형을 나타내는 것을, 다음과 같이: <a href="https://mongoosejs.com/docs/schematypes.html">↗ schema types</a></p>
<pre data-lang="typescript"><code>@Prop([String])
tags: string[];</code></pre>
<p>또는 <code>@Prop()</code> 데코레이터는 옵션 객체 인수를 허용 (사용 가능한 schema 유형 옵션에 대해 더 읽어). 속성이 필요한지 여부를 나타내거나 기본값을 지정하거나, immutable으로 표시할 수 있습니다. 예를 들면: <a href="https://mongoosejs.com/docs/schematypes.html#schematype-options">↗ available schema type options</a></p>
<pre data-lang="typescript"><code>@Prop({ required: true })
name: string;</code></pre>
<p>다른 모델과의 관계를 지정하려면 ( 나중에 팝업), <code>@Prop()</code> 장식품을 사용. 예를 들어 <code>Cat</code>가 <code>owners</code>라고 불리는 다른 컬렉션에 저장되는 <code>Owner</code>가 있다면 속성은 <code>type</code> 및 <code>ref</code> 옵션이 있어야 합니다.</p>
<pre data-lang="typescript"><code>import mongoose from 'mongoose';
import { Owner } from '../owners/schemas/owner.schema.js';

// inside the class definition
@Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Owner' })
owner: Owner;</code></pre>
<p>여러 소유자가 있다면, 속성 구성은 다음과 같습니다.</p>
<pre data-lang="typescript"><code>@Prop({ type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Owner' }] })
owners: Owner[];</code></pre>
<p>항상 다른 컬렉션에 대한 참조를 팝업하지 않으려면 <code>mongoose.Types.ObjectId</code>을 대신 입력으로 고려하십시오.</p>
<pre data-lang="typescript"><code>@Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Owner' })
// This ensures the field is not confused with a populated reference
owner: mongoose.Types.ObjectId;</code></pre>
<p>그런 다음, 선택적으로 그것을 나중에 팝업 할 필요가 있을 때, 올바른 유형을 지정하는 저장소 기능을 사용합니다:</p>
<pre data-lang="typescript"><code>import { Owner } from './schemas/owner.schema.js';

// e.g. inside a service or repository
async findAllPopulated() {
  return this.catModel.find().populate&lt;{ owner: Owner }&gt;("owner");
}</code></pre>
<blockquote>
<p><strong>Hint</strong> 만약 외국 문서가 Populate되지 않은 경우, 유형은 Mongoose 구성에 따라 <code>Owner | null</code>이 될 수 있습니다. 또는, 그것은 오류를 던질 수 있습니다, 어느 경우 유형은 <code>Owner</code>. <a href="https://mongoosejs.com/docs/populate.html#doc-not-found">↗ Mongoose configuration</a></p>
</blockquote>
<p>마지막으로, 당신은 또한 데코레이터에 익한 schema 정의를 통과 할 수 있습니다. 예를 들어, 속성은 클래스로 정의되지 않는 배열 객체를 나타냅니다. 이 경우 <code>@nestjs/mongoose</code> 패키지에서 <strong>raw</strong>() 함수를 다음과 같이 사용합니다.</p>
<pre data-lang="typescript"><code>@Prop(raw({
  firstName: { type: String },
  lastName: { type: String }
}))
details: Record&lt;string, any&gt;;</code></pre>
<p>또는, 당신은 데코레이터를 사용하지 않는 경우, 당신은 수동 스키마를 정의 할 수 있습니다. 예를 들어:</p>
<pre data-lang="typescript"><code>export const CatSchema = new mongoose.Schema({
  name: String,
  age: Number,
  breed: String,
});</code></pre>
<p><code>cat.schema</code> 파일은 <code>cats</code> 디렉터리에 <code>schemas</code> 폴더에 의존합니다. <code>CatsModule</code>도 정의됩니다. 선호하는 스키마 파일을 저장할 수 있지만, 적절한 모듈 디렉터리에서 관련 도메인 객체 근처에 저장하는 것이 좋습니다.</p>
<p><code>CatsModule</code>을 살펴 보자 :</p>
<pre data-lang='typescript title="cats.module.ts"'><code>import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CatsController } from './cats.controller.js';
import { CatsService } from './cats.service.js';
import { Cat, CatSchema } from './schemas/cat.schema.js';

@Module({
  imports: [MongooseModule.forFeature([{ name: Cat.name, schema: CatSchema }])],
  controllers: [CatsController],
  providers: [CatsService],
})
export class CatsModule {}</code></pre>
<p><code>MongooseModule</code>은 현재 범위에 등록해야 할 모델이 정의된 것을 포함하여 모듈을 구성하는 <code>forFeature()</code> 메소드를 제공합니다. 다른 모듈에서 모델을 사용하려면 <code>MongooseModule</code>을 <code>CatsModule</code>의 내보내기 배열에 추가하고 다른 모듈의 <code>CatsModule</code>을 가져다.</p>
<p>스키마를 등록하면 <code>@InjectModel()</code> 데코레이터를 사용하여 <code>Cat</code> 모델을 <code>CatsService</code>로 주입 할 수 있습니다.</p>
<pre data-lang='typescript title="cats.service.ts"'><code>import { Model } from 'mongoose';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Cat } from './schemas/cat.schema.js';
import { CreateCatDto } from './dto/create-cat.dto.js';

@Injectable()
export class CatsService {
  constructor(@InjectModel(Cat.name) private catModel: Model&lt;Cat&gt;) {}

  async create(createCatDto: CreateCatDto): Promise&lt;Cat&gt; {
    const createdCat = new this.catModel(createCatDto);
    return createdCat.save();
  }

  async findAll(): Promise&lt;Cat[]&gt; {
    return this.catModel.find().exec();
  }
}</code></pre>
<pre data-lang='javascript title="cats.service.js"'><code>import { Model } from 'mongoose';
import { Injectable, Dependencies } from '@nestjs/common';
import { getModelToken } from '@nestjs/mongoose';
import { Cat } from './schemas/cat.schema.js';

@Injectable()
@Dependencies(getModelToken(Cat.name))
export class CatsService {
  constructor(catModel) {
    this.catModel = catModel;
  }

  async create(createCatDto) {
    const createdCat = new this.catModel(createCatDto);
    return createdCat.save();
  }

  async findAll() {
    return this.catModel.find().exec();
  }
}</code></pre>
<h2 id="wait-for-indexes">인덱스를 기대합니다.</h2>
<p>Mongoose가 모델을 컴파일 할 때 모델의 컬렉션을 만들고, 배경에서 schema 선언을 색인을 구축합니다. Nest는 그 일을 기다릴 수 없습니다. 애플리케이션은 고유 한 인덱스가 존재하기 전에 요청을 제공 할 수 있으며, 예를 들어 컬렉션이 이미 복제를 보유했기 때문에 실패한 빌드는 비공식적입니다. 이 애플리케이션은 어쨌든 시작하고 인덱스를 복제 할 수 있습니다. 각 모델 프로바이더가 <code>model.init()</code>을 위해 기다리는 것을 위해 해결하기 전에 <code>waitForModelInit</code> (<code>@nestjs/mongoose</code> 12.0.2 이상에서 사용 가능)를 설정합니다.</p>
<pre data-lang="typescript"><code>@Module({
  imports: [MongooseModule.forRoot('mongodb://localhost/nest', { waitForModelInit: true })],
})
export class AppModule {}</code></pre>
<p><code>forRootAsync()</code>로, <code>uri</code> 옆에 공장에서 옵션을 반환합니다. 옵션으로, 주입된 모델은 이미 수집 및 인덱스를 가지고 있으며, 실패한 <code>init()</code>는 MongoDB 오류와 함께 애플리케이션의 시작을 실패: 독특한 인덱스 (<code>E11000</code>), 충돌 인덱스 옵션, 또는 인덱스를 만들 수있는 권한 아래 중복 키. 창업은 스스로 빌드를 기다리고 있으므로 대형 컬렉션에 새로운 인덱스가 지연됩니다.</p>
<p>옵션은 <code>forFeature()</code> 또는 <code>forFeatureAsync()</code> 항목에서 하나의 모델에 설정할 수 있으며, 연결의 설정이 방향에 덮여 있습니다. 모델의 신디 마이터는 다음과 같이 따릅니다.</p>
<pre data-lang="typescript"><code>MongooseModule.forFeature([{ name: Cat.name, schema: CatSchema, waitForModelInit: true }]),</code></pre>
<blockquote>
<p>연결이 아직 열리지 않는 동안 대기가 건너 뛰고 있습니다. <code>lazyConnection: true</code>. <code>autoIndex: false</code>로 <code>model.init()</code>는 인덱스를 구축하지 않습니다. 프로덕션에서, 릴리스 단계가 일반적으로 구축, 사용 <code>Model.diffIndexes()</code> 아무도 누락 된 확인.</p>
</blockquote>
<h2 id="connection">* 이름 *</h2>
<p>시간에, 당신은에 기본 API 호출을 만들기 위해 예를 들어, 기본 Mongoose 연결 객체에 액세스 할 필요가있을 수 있습니다. 다음으로 <code>@InjectConnection()</code> 데코레이터와 Mongoose 연결을 주입하십시오. <a href="https://mongoosejs.com/docs/api.html#Connection">↗ Mongoose Connection</a></p>
<pre data-lang="typescript"><code>import { Injectable } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import { Connection } from 'mongoose';

@Injectable()
export class CatsService {
  constructor(@InjectConnection() private connection: Connection) {}
}</code></pre>
<h2 id="sessions">수업시간</h2>
<p>Mongoose와 세션을 시작하려면 <code>@InjectConnection()</code>을 사용하여 데이터베이스 연결을 직접 <code>mongoose.startSession()</code>로 호출합니다. Nest Dependency Injection System과 통합하여 Nest가 관리하는 연결에 세션을 시작하게 됩니다.</p>
<p>세션을 시작하는 방법의 예입니다.</p>
<pre data-lang="typescript"><code>import { Injectable } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import { Connection } from 'mongoose';

@Injectable()
export class CatsService {
  constructor(@InjectConnection() private readonly connection: Connection) {}

  async startTransaction() {
    const session = await this.connection.startSession();
    session.startTransaction();
    // Your transaction logic here
  }
}</code></pre>
<p>이 예에서 <code>@InjectConnection()</code>은 Mongoose 연결을 서비스에 주입합니다. <code>connection.startSession()</code>를 호출하면 새로운 세션을 시작으로 데이터베이스 트랜잭션을 관리하고 여러 쿼리를 통해 원자 작업을 보장합니다. 거래 시작 후, 커밋하거나 논리를 기반으로 할당하거나, 세션을 종료하면됩니다.</p>
<h2 id="multiple-databases">여러 데이터베이스</h2>
<p>일부 프로젝트는 여러 데이터베이스 연결을 필요로하며, 이 모듈은 또한 지원합니다. 여러 연결과 함께 작업하려면 먼저 연결을 만듭니다. 이 경우 연결 이름을 딴 것은 필가져오기니다.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost/test', {
      connectionName: 'cats',
    }),
    MongooseModule.forRoot('mongodb://localhost/users', {
      connectionName: 'users',
    }),
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p><strong>Notice</strong> 이름이나 같은 이름과 같은 여러 연결을 만들지 마십시오. 그렇지 않으면 각 다른 것을 무시할 것입니다.</p>
</blockquote>
<p>이 설정으로, 당신은 <code>MongooseModule.forFeature()</code> 방법을 알려야한다.</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    MongooseModule.forFeature([{ name: Cat.name, schema: CatSchema }], 'cats'),
  ],
})
export class CatsModule {}</code></pre>
<p>주어진 연결을 위한 <code>Connection</code> 객체를 주입할 수 있습니다:</p>
<pre data-lang="typescript"><code>import { Injectable } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import { Connection } from 'mongoose';

@Injectable()
export class CatsService {
  constructor(@InjectConnection('cats') private connection: Connection) {}
}</code></pre>
<p>주어진 <code>Connection</code>를 사용자 정의 프로바이더로 주입하기 위해 (예를 들어, 공장 프로바이더), <code>getConnectionToken()</code> 기능을 사용하여, 인수로 연결의 이름을 전달합니다.</p>
<pre data-lang="typescript"><code>{
  provide: CatsService,
  useFactory: (catsConnection: Connection) =&gt; {
    return new CatsService(catsConnection);
  },
  inject: [getConnectionToken('cats')],
}</code></pre>
<p>이름을 지정한 연결에서 모델을 주입하려면, <code>@InjectModel()</code> 데코레이터에 두 번째 인수로 연결 이름을 전달합니다.</p>
<pre data-lang='typescript title="cats.service.ts"'><code>@Injectable()
export class CatsService {
  constructor(@InjectModel(Cat.name, 'cats') private catModel: Model&lt;Cat&gt;) {}
}</code></pre>
<pre data-lang='javascript title="cats.service.js"'><code>@Injectable()
@Dependencies(getModelToken(Cat.name, 'cats'))
export class CatsService {
  constructor(catModel) {
    this.catModel = catModel;
  }
}</code></pre>
<h2 id="hooks-middleware">Hooks (middleware)</h2>
<p>Middleware (일부 및 포스트 후크라고도 함)는 비동기 기능의 실행 중에 제어를 통과하는 기능입니다. Middleware는 schema 수준에 지정되며 플러그인 작성에 유용합니다 (Mongoose Middleware 문서를 참조). 모델이 Mongoose에서 작동하지 않는 한 <code>pre()</code> 또는 <code>post()</code> 호출. 모델 등록 전에 후크를 등록하려면 공장 프로바이더 (즉, <code>useFactory</code>)와 함께 <code>MongooseModule</code>의 <code>forFeatureAsync()</code> 방법을 사용하십시오. 이 기법을 사용하면 스키마 객체에 액세스 할 수 있으며 <code>pre()</code> 또는 <code>post()</code> 방법을 사용하여 스키마에 훅을 등록 할 수 있습니다. 예를 들면: <a href="https://mongoosejs.com/docs/middleware.html">↗ Mongoose middleware documentation</a></p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    MongooseModule.forFeatureAsync([
      {
        name: Cat.name,
        useFactory: () =&gt; {
          const schema = CatSchema;
          schema.pre('save', function () {
            console.log('Hello from pre save');
          });
          return schema;
        },
      },
    ]),
  ],
})
export class AppModule {}</code></pre>
<p>다른 공장 프로바이더 같이, 공장 기능은 <code>async</code>일 수 있고 <code>inject</code>를 통해서 <code>inject</code> 의존도 할 수 있습니다. <a href="#/fundamentals/custom-providers#factory-providers-usefactory">↗ factory providers</a></p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    MongooseModule.forFeatureAsync([
      {
        name: Cat.name,
        imports: [ConfigModule],
        useFactory: (configService: ConfigService) =&gt; {
          const schema = CatSchema;
          schema.pre('save', function() {
            console.log(
              \`\${configService.get('APP_NAME')}: Hello from pre save\`,
            );
          });
          return schema;
        },
        inject: [ConfigService],
      },
    ]),
  ],
})
export class AppModule {}</code></pre>
<h2 id="plugins">플러그인</h2>
<p>주어진 스키마에 대한 플러그인을 등록하려면 <code>forFeatureAsync()</code> 방법을 사용하십시오. <a href="https://mongoosejs.com/docs/plugins.html">↗ plugin</a></p>
<pre data-lang="typescript"><code>import autopopulate from 'mongoose-autopopulate';

@Module({
  imports: [
    MongooseModule.forFeatureAsync([
      {
        name: Cat.name,
        useFactory: () =&gt; {
          const schema = CatSchema;
          schema.plugin(autopopulate);
          return schema;
        },
      },
    ]),
  ],
})
export class AppModule {}</code></pre>
<p>한 번에 모든 스키마에 플러그인을 등록하려면 연결 객체의 <code>.plugin()</code> 메소드를 호출하십시오. 당신은 모델을 생성하기 전에 연결에 액세스해야 합니다; 이렇게하려면, <code>connectionFactory</code> 옵션을 사용:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import autopopulate from 'mongoose-autopopulate';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost/test', {
      connectionFactory: (connection) =&gt; {
        connection.plugin(autopopulate);
        return connection;
      }
    }),
  ],
})
export class AppModule {}</code></pre>
<h2 id="discriminators">Discriminators</h2>
<p><a href="https://mongoosejs.com/docs/discriminators.html">Discriminators</a>는 schema 상속 메커니즘입니다. 그들은 같은 하향 MongoDB 수집의 상단에 과잉 스키마를 가진 여러 모델을 가지고 있습니다.</p>
<p>단일 컬렉션의 다양한 종류의 이벤트를 추적하고 싶으신가요? 모든 이벤트에는 타임 탬프가 있습니다.</p>
<pre data-lang='typescript title="event.schema.ts"'><code>@Schema({ discriminatorKey: 'kind' })
export class Event {
  @Prop({
    type: String,
    required: true,
    enum: [ClickedLinkEvent.name, SignUpEvent.name],
  })
  kind: string;

  @Prop({ type: Date, required: true })
  time: Date;
}

export const EventSchema = SchemaFactory.createForClass(Event);</code></pre>
<blockquote>
<p><strong>Hint</strong> Mongoose는 기본적으로 <code>__t</code> 인 "discriminator Key"에 의해 디스크리스미터 모델에게 전달합니다. Mongoose는 <code>__t</code>을 schemas로 호출하고 문서가 인스턴스인 경우를 추적하는 데 사용됩니다. <code>discriminatorKey</code> 옵션을 사용하여 차별 경로를 정의 할 수 있습니다.</p>
</blockquote>
<p><code>SignUpEvent</code> 및 <code>ClickedLinkEvent</code> 인스턴스는 일반 이벤트와 동일한 컬렉션에 저장됩니다.</p>
<p>이제 <code>ClickedLinkEvent</code> 클래스를 정의할 수 있습니다.</p>
<pre data-lang='typescript title="click-link-event.schema.ts"'><code>@Schema()
export class ClickedLinkEvent {
  kind: string;
  time: Date;

  @Prop({ type: String, required: true })
  url: string;
}

export const ClickedLinkEventSchema = SchemaFactory.createForClass(ClickedLinkEvent);</code></pre>
<p>그리고 <code>SignUpEvent</code> 종류:</p>
<pre data-lang='typescript title="sign-up-event.schema.ts"'><code>@Schema()
export class SignUpEvent {
  kind: string;
  time: Date;

  @Prop({ type: String, required: true })
  user: string;
}

export const SignUpEventSchema = SchemaFactory.createForClass(SignUpEvent);</code></pre>
<p>이 곳에서는 주어진 스키마에 <code>discriminators</code>을 등록하는 <code>discriminators</code> 옵션을 사용합니다. <code>MongooseModule.forFeature()</code> 및 <code>MongooseModule.forFeatureAsync()</code> 모두와 함께 작동합니다.</p>
<pre data-lang='typescript title="event.module.ts"'><code>import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Event.name,
        schema: EventSchema,
        discriminators: [
          { name: ClickedLinkEvent.name, schema: ClickedLinkEventSchema },
          { name: SignUpEvent.name, schema: SignUpEventSchema },
        ],
      },
    ]),
  ]
})
export class EventsModule {}</code></pre>
<h2 id="testing">테스트</h2>
<p>Unit 테스트가 끝나면, 테스트 스위트를 설치하고 실행하기 위해 테스트 스위트를 유지하는 데이터베이스 연결을 피하고 싶습니다. 그러나, 클래스는 연결 인스턴스에서 끌어 넣는 모델에 따라 달라집니다. 이 클래스를 해결하려면, 조형 모델을 만듭니다.</p>
<p><code>@nestjs/mongoose</code> 패키지는 모델명에 따라 준비된 주입 토큰을 반환하는 <code>getModelToken()</code> 함수를 노출시킵니다. 이 토큰을 사용하면 <code>useClass</code>, <code>useValue</code> 및 <code>useFactory</code>를 포함한 표준 사용자 정의 제공 기술에 대한 모의 구현을 제공 할 수 있습니다. 예를 들면: <a href="#/fundamentals/custom-providers#di-fundamentals">↗ injection token</a> <a href="#/fundamentals/custom-providers">↗ custom provider</a></p>
<pre data-lang="typescript"><code>@Module({
  providers: [
    CatsService,
    {
      provide: getModelToken(Cat.name),
      useValue: catModel,
    },
  ],
})
export class CatsModule {}</code></pre>
<p>이 예에서, 하드 코딩 <code>catModel</code> (예를 들어)는 <code>@InjectModel()</code> 데코레이터를 사용하여 <code>Model&lt;Cat&gt;</code>를 주입 할 때마다 제공된다.</p>
<h2 id="async-configuration">비동기 설정</h2>
<p>모듈 옵션을 정적으로 전달해야 할 때 statically 대신 <code>forRootAsync()</code> 방법을 사용합니다. 가장 역동적인 모듈과 마찬가지로 Nest는 동기화 구성을 위한 여러 기법을 제공합니다.</p>
<p>1개의 기술은 공장 기능을 이용하기 위한 것입니다:</p>
<pre data-lang="typescript"><code>MongooseModule.forRootAsync({
  useFactory: () =&gt; ({
    uri: 'mongodb://localhost/nest',
  }),
});</code></pre>
<p>다른 공장 프로바이더 같이, 공장 기능은 <code>async</code>일 수 있고 <code>inject</code>를 통해서 <code>inject</code> 의존도 할 수 있습니다. <a href="#/fundamentals/custom-providers#factory-providers-usefactory">↗ factory providers</a></p>
<pre data-lang="typescript"><code>MongooseModule.forRootAsync({
  imports: [ConfigModule],
  useFactory: async (configService: ConfigService) =&gt; ({
    uri: configService.get&lt;string&gt;('MONGODB_URI'),
  }),
  inject: [ConfigService],
});</code></pre>
<p>또는, 당신은 아래에 표시된 것과 같이 공장 대신에 종류를 사용하여 <code>MongooseModule</code>를 구성할 수 있습니다:</p>
<pre data-lang="typescript"><code>MongooseModule.forRootAsync({
  useClass: MongooseConfigService,
});</code></pre>
<p><code>MongooseModule</code> 내부 <code>MongooseConfigService</code>의 즉석 구조로 필요한 옵션 객체를 생성하는 것을 사용합니다. 이 예에서 <code>MongooseConfigService</code>은 <code>MongooseOptionsFactory</code> 인터페이스를 구현해야 하며 아래에서 볼 수 있습니다. <code>MongooseModule</code>는 공급된 클래스의 즉석 객체에 <code>createMongooseOptions()</code> 메소드를 호출합니다.</p>
<pre data-lang="typescript"><code>@Injectable()
export class MongooseConfigService implements MongooseOptionsFactory {
  createMongooseOptions(): MongooseModuleOptions {
    return {
      uri: 'mongodb://localhost/nest',
    };
  }
}</code></pre>
<p><code>MongooseModule</code> 내부의 개인 복사를 만드는 대신 기존 옵션 프로바이더를 재사용하려면 <code>useExisting</code> 구문을 사용하십시오. 프로바이더는 <code>MongooseOptionsFactory</code> 인터페이스를 구현해야 합니다.</p>
<pre data-lang="typescript"><code>MongooseModule.forRootAsync({
  imports: [ConfigModule],
  useExisting: ConfigService,
});</code></pre>
<h2 id="connection-events">연결 이벤트</h2>
<p><code>onConnectionCreate</code> 구성 옵션을 사용하여 Mongoose 연결 이벤트를 듣게 될 수 있습니다. 연결이 생성되기 전에, 연결이 생성되기 때문에, 이 기능을 Nest 호출하여 <code>connected</code>, <code>open</code>, <code>disconnected</code>, <code>reconnected</code> 및 <code>disconnecting</code> 이벤트를 위한 청취를 등록할 수 있습니다. <a href="https://mongoosejs.com/docs/connections.html#connection-events">↗ connection events</a></p>
<pre data-lang="typescript"><code>MongooseModule.forRoot('mongodb://localhost/test', {
  onConnectionCreate: (connection: Connection) =&gt; {
    connection.on('connected', () =&gt; console.log('connected'));
    connection.on('open', () =&gt; console.log('open'));
    connection.on('disconnected', () =&gt; console.log('disconnected'));
    connection.on('reconnected', () =&gt; console.log('reconnected'));
    connection.on('disconnecting', () =&gt; console.log('disconnecting'));

    return connection;
  },
}),</code></pre>
<p>이 코드 스니펫은 <code>mongodb://localhost/test</code>의 MongoDB 데이터베이스에 연결됩니다. <code>onConnectionCreate</code> 옵션은 연결 상태 모니터링을위한 이벤트 스리스너를 설정합니다.</p>
<ul>
<li><code>connected</code>: 연결이 성공적으로 설치될 때 Triggered.</li>
<li><code>open</code>: 연결이 완전히 열릴 때 불은 가동을 위해 준비합니다.</li>
<li><code>disconnected</code>: 연결이 손실될 때 호출.</li>
<li><code>reconnected</code>: 연결이 분리된 후에 다시 설치될 때 호출됩니다.</li>
<li><code>disconnecting</code>: 연결이 닫는 과정에서 Occurs.</li>
</ul>
<p><code>MongooseModule.forRootAsync()</code>로 생성된 Async 구성에 있는 <code>onConnectionCreate</code> 속성도 사용할 수 있습니다:</p>
<pre data-lang="typescript"><code>MongooseModule.forRootAsync({
  useFactory: () =&gt; ({
    uri: 'mongodb://localhost/test',
    onConnectionCreate: (connection: Connection) =&gt; {
      // Register event listeners here
      return connection;
    },
  }),
}),</code></pre>
<h2 id="subdocuments">Subdocuments</h2>
<p>부모 문서 내에서 하위 문서에 배열하려면 다음과 같이 schemas를 정의하십시오.</p>
<pre data-lang='typescript title="name.schema.ts"'><code>@Schema()
export class Name {
  @Prop()
  firstName: string;

  @Prop()
  lastName: string;
}

export const NameSchema = SchemaFactory.createForClass(Name);</code></pre>
<p>그리고 그 다음 부모의 학자에 하위 문서 참조 :</p>
<pre data-lang='typescript title="person.schema.ts"'><code>@Schema()
export class Person {
  @Prop(NameSchema)
  name: Name;
}

export const PersonSchema = SchemaFactory.createForClass(Person);

export type PersonDocumentOverride = {
  name: Types.Subdocument&lt;Types.ObjectId&gt; &amp; Name;
};

export type PersonDocument = HydratedDocument&lt;Person, PersonDocumentOverride&gt;;</code></pre>
<p>여러 하위 문서가 포함될 경우 하위 문서의 배열을 사용합니다. 따라 속성의 유형을 무시해야 합니다.</p>
<pre data-lang='typescript title="person.schema.ts"'><code>@Schema()
export class Person {
  @Prop([NameSchema])
  name: Name[];
}

export const PersonSchema = SchemaFactory.createForClass(Person);

export type PersonDocumentOverride = {
  name: Types.DocumentArray&lt;Name&gt;;
};

export type PersonDocument = HydratedDocument&lt;Person, PersonDocumentOverride&gt;;</code></pre>
<h2 id="virtuals">가상 투어</h2>
<p>Mongoose에서 가상은 문서에 존재하는 속성이지만 MongoDB에 주장하지 않습니다. 대신, 그것은 접근할 때마다 역동적으로 계산됩니다. 가상은 일반적으로 <code>firstName</code> 및 <code>lastName</code>)을 결합하거나 기존 문서의 데이터를 다시 생성하는 속성을 생성하는 <code>fullName</code> 속성을 생성하는 것과 같은 파생 또는 계산 된 값을 위해 사용됩니다.</p>
<pre data-lang="ts"><code>class Person {
  @Prop()
  firstName: string;

  @Prop()
  lastName: string;

  @Virtual({
    get: function (this: Person) {
      return \`\${this.firstName} \${this.lastName}\`;
    },
  })
  fullName: string;
}</code></pre>
<blockquote>
<p><code>@Virtual()</code> 데코레이터는 <code>@nestjs/mongoose</code> 패키지에서 가져오기됩니다.</p>
</blockquote>
<p>이 예에서 <code>fullName</code> 가상은 <code>firstName</code> 및 <code>lastName</code>에서 파생됩니다. 액세스 할 때 정상적인 속성과 같은 행동조차도 MongoDB 문서에 저장되지 않습니다.</p>
<h2 id="observability">관측 가능성 개요</h2>
<p><a href="https://www.observe.nestjs.com/?ref=docs-mongo">NestJS Observe</a>, 공식 관찰 플랫폼, 구성이 없는 Mongoose 쿼리를 기록합니다. SDK는 <code>mongodb</code> 드라이버의 언네아스 Mongoose (버랜드 복사 Mongoose를 포함), 그래서 모든 명령은 프로바이더 방법의 밑에 그것을 ran, 그리고 그것을 기다리고있는 느린 요청 쇼로 보여줍니다. <a href="#/observability/sdk#database-queries-and-outbound-http">데이터베이스 쿼리 및 아웃 바운드 HTTP</a>를 참조하십시오.</p>
<h2 id="example">예제</h2>
<p>작업 예제는 Nestjs/nest 저장소에서 사용할 수 있습니다. <a href="https://github.com/nestjs/nest/tree/master/sample/06-mongoose">↗ nestjs/nest repository</a></p>
`,
  en: `<p>Nest supports two methods for integrating with the <a href="https://www.mongodb.com/">MongoDB</a> database. You can either use the <a href="https://github.com/typeorm/typeorm">TypeORM</a> module described in the <a href="#/data/typeorm">TypeORM chapter</a>, which has a connector for MongoDB, or use <a href="https://mongoosejs.com">Mongoose</a>, the most popular MongoDB object modeling tool. This chapter describes the latter, using the dedicated <code>@nestjs/mongoose</code> package.</p>
<blockquote>
<p><strong>Hint</strong> For a complete CRUD REST API on MongoDB, with validated ids, duplicate-key errors, cursor pagination and updates that are never lost, follow <a href="#/tutorials/mongodb-crud-api">Build a CRUD REST API with Node.js and MongoDB</a>.</p>
</blockquote>
<p>Start by installing the required dependencies:</p>
<pre data-lang="bash"><code>$ npm i @nestjs/mongoose mongoose</code></pre>
<p>Once the installation process is complete, import the <code>MongooseModule</code> into the root <code>AppModule</code>:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [MongooseModule.forRoot('mongodb://localhost/nest')],
})
export class AppModule {}</code></pre>
<p>The <code>forRoot()</code> method accepts the same configuration object as <code>mongoose.connect()</code> from the Mongoose package, as described in the <a href="https://mongoosejs.com/docs/connections.html">Mongoose connections guide</a>.</p>
<h2 id="model-injection">Model injection</h2>
<p>With Mongoose, everything is derived from a <a href="https://mongoosejs.com/docs/guide.html">Schema</a>. Each schema maps to a MongoDB collection and defines the shape of the documents within that collection. Schemas are used to define <a href="https://mongoosejs.com/docs/models.html">Models</a>. Models are responsible for creating and reading documents from the underlying MongoDB database.</p>
<p>You can create schemas with NestJS decorators, or manually with Mongoose itself. Using decorators to create schemas greatly reduces boilerplate and improves overall code readability.</p>
<p>Let's define the <code>CatSchema</code>:</p>
<pre data-lang='typescript title="schemas/cat.schema"'><code>import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type CatDocument = HydratedDocument&lt;Cat&gt;;

@Schema()
export class Cat {
  @Prop()
  name: string;

  @Prop()
  age: number;

  @Prop()
  breed: string;
}

export const CatSchema = SchemaFactory.createForClass(Cat);</code></pre>
<blockquote>
<p><strong>Hint</strong> You can also generate a raw schema definition using the <code>DefinitionsFactory</code> class (from the <code>@nestjs/mongoose</code> package). This allows you to manually modify the schema definition generated from the metadata you provided, which is useful for edge cases where it may be hard to represent everything with decorators.</p>
</blockquote>
<p>The <code>@Schema()</code> decorator marks a class as a schema definition. It maps the <code>Cat</code> class to a MongoDB collection of the same name, but with an additional "s" at the end, so the final collection name is <code>cats</code>. This decorator accepts a single optional argument, a schema options object. Think of it as the object you would normally pass as the second argument of the <code>mongoose.Schema</code> class constructor (e.g., <code>new mongoose.Schema(_, options)</code>). To learn more about the available schema options, see the <a href="https://mongoosejs.com/docs/guide.html#options">Mongoose schema options</a> documentation.</p>
<p>The <code>@Prop()</code> decorator defines a property in the document. For example, the schema definition above defines three properties: <code>name</code>, <code>age</code>, and <code>breed</code>. The <a href="https://mongoosejs.com/docs/schematypes.html">schema types</a> for these properties are automatically inferred thanks to TypeScript metadata (and reflection) capabilities. However, in more complex scenarios in which types cannot be implicitly reflected (for example, arrays or nested object structures), you must indicate the types explicitly, as follows:</p>
<pre data-lang="typescript"><code>@Prop([String])
tags: string[];</code></pre>
<p>Alternatively, the <code>@Prop()</code> decorator accepts an options object argument (read more about the <a href="https://mongoosejs.com/docs/schematypes.html#schematype-options">available schema type options</a>). With it, you can indicate whether a property is required, specify a default value, or mark it as immutable. For example:</p>
<pre data-lang="typescript"><code>@Prop({ required: true })
name: string;</code></pre>
<p>To specify a relation to another model (for populating later), use the <code>@Prop()</code> decorator as well. For example, if <code>Cat</code> has an <code>Owner</code> that is stored in a different collection called <code>owners</code>, the property should have <code>type</code> and <code>ref</code> options:</p>
<pre data-lang="typescript"><code>import mongoose from 'mongoose';
import { Owner } from '../owners/schemas/owner.schema.js';

// inside the class definition
@Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Owner' })
owner: Owner;</code></pre>
<p>If there are multiple owners, your property configuration should look as follows:</p>
<pre data-lang="typescript"><code>@Prop({ type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Owner' }] })
owners: Owner[];</code></pre>
<p>If you don't intend to always populate a reference to another collection, consider using <code>mongoose.Types.ObjectId</code> as the type instead:</p>
<pre data-lang="typescript"><code>@Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Owner' })
// This ensures the field is not confused with a populated reference
owner: mongoose.Types.ObjectId;</code></pre>
<p>Then, when you need to selectively populate it later, use a repository function that specifies the correct type:</p>
<pre data-lang="typescript"><code>import { Owner } from './schemas/owner.schema.js';

// e.g. inside a service or repository
async findAllPopulated() {
  return this.catModel.find().populate&lt;{ owner: Owner }&gt;("owner");
}</code></pre>
<blockquote>
<p><strong>Hint</strong> If there is no foreign document to populate, the type could be <code>Owner | null</code>, depending on your <a href="https://mongoosejs.com/docs/populate.html#doc-not-found">Mongoose configuration</a>. Alternatively, it might throw an error, in which case the type is <code>Owner</code>.</p>
</blockquote>
<p>Finally, you can also pass a <strong>raw</strong> schema definition to the decorator. This is useful when, for example, a property represents a nested object that is not defined as a class. For this, use the <code>raw()</code> function from the <code>@nestjs/mongoose</code> package, as follows:</p>
<pre data-lang="typescript"><code>@Prop(raw({
  firstName: { type: String },
  lastName: { type: String }
}))
details: Record&lt;string, any&gt;;</code></pre>
<p>Alternatively, if you prefer <strong>not using decorators</strong>, you can define a schema manually. For example:</p>
<pre data-lang="typescript"><code>export const CatSchema = new mongoose.Schema({
  name: String,
  age: Number,
  breed: String,
});</code></pre>
<p>The <code>cat.schema</code> file resides in a <code>schemas</code> folder in the <code>cats</code> directory, where the <code>CatsModule</code> is also defined. While you can store schema files wherever you prefer, we recommend storing them near their related <strong>domain</strong> objects, in the appropriate module directory.</p>
<p>Let's look at the <code>CatsModule</code>:</p>
<pre data-lang='typescript title="cats.module.ts"'><code>import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CatsController } from './cats.controller.js';
import { CatsService } from './cats.service.js';
import { Cat, CatSchema } from './schemas/cat.schema.js';

@Module({
  imports: [MongooseModule.forFeature([{ name: Cat.name, schema: CatSchema }])],
  controllers: [CatsController],
  providers: [CatsService],
})
export class CatsModule {}</code></pre>
<p>The <code>MongooseModule</code> provides the <code>forFeature()</code> method to configure the module, including defining which models should be registered in the current scope. To use the models in another module as well, add <code>MongooseModule</code> to the <code>exports</code> array of <code>CatsModule</code> and import <code>CatsModule</code> in the other module.</p>
<p>Once you've registered the schema, you can inject a <code>Cat</code> model into the <code>CatsService</code> using the <code>@InjectModel()</code> decorator:</p>
<pre data-lang='typescript title="cats.service.ts"'><code>import { Model } from 'mongoose';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Cat } from './schemas/cat.schema.js';
import { CreateCatDto } from './dto/create-cat.dto.js';

@Injectable()
export class CatsService {
  constructor(@InjectModel(Cat.name) private catModel: Model&lt;Cat&gt;) {}

  async create(createCatDto: CreateCatDto): Promise&lt;Cat&gt; {
    const createdCat = new this.catModel(createCatDto);
    return createdCat.save();
  }

  async findAll(): Promise&lt;Cat[]&gt; {
    return this.catModel.find().exec();
  }
}</code></pre>
<pre data-lang='javascript title="cats.service.js"'><code>import { Model } from 'mongoose';
import { Injectable, Dependencies } from '@nestjs/common';
import { getModelToken } from '@nestjs/mongoose';
import { Cat } from './schemas/cat.schema.js';

@Injectable()
@Dependencies(getModelToken(Cat.name))
export class CatsService {
  constructor(catModel) {
    this.catModel = catModel;
  }

  async create(createCatDto) {
    const createdCat = new this.catModel(createCatDto);
    return createdCat.save();
  }

  async findAll() {
    return this.catModel.find().exec();
  }
}</code></pre>
<h2 id="wait-for-indexes">Wait for indexes</h2>
<p>When Mongoose compiles a model, it creates the model's collection and builds the indexes its schema declares, in the background. Nest doesn't wait for that work: the application can serve requests before a unique index exists, and a build that fails, for example because the collection already holds duplicates, goes unnoticed. The application starts anyway and accepts the duplicates the index should have refused. To make each model provider wait for <code>model.init()</code> before it resolves, set <code>waitForModelInit</code> (available in <code>@nestjs/mongoose</code> 12.0.2 and later):</p>
<pre data-lang="typescript"><code>@Module({
  imports: [MongooseModule.forRoot('mongodb://localhost/nest', { waitForModelInit: true })],
})
export class AppModule {}</code></pre>
<p>With <code>forRootAsync()</code>, return the option from the factory, next to <code>uri</code>. With the option on, an injected model already has its collection and indexes, and a failed <code>init()</code> fails the application's startup with the MongoDB error: a duplicate key under a unique index (<code>E11000</code>), conflicting index options, or missing permissions to create an index. Startup also waits for the builds themselves, so a new index on a large collection delays it.</p>
<p>The option can also be set on one model, in a <code>forFeature()</code> or <code>forFeatureAsync()</code> entry, where it overrides the connection's setting in either direction. The model's discriminators follow it:</p>
<pre data-lang="typescript"><code>MongooseModule.forFeature([{ name: Cat.name, schema: CatSchema, waitForModelInit: true }]),</code></pre>
<blockquote>
<p><strong>Hint</strong> The wait is skipped while the connection isn't open yet, as with <code>lazyConnection: true</code>. With <code>autoIndex: false</code>, <code>model.init()</code> doesn't build indexes, so there's nothing to wait for. In production, where a release step usually builds them, use <code>Model.diffIndexes()</code> to check that none is missing.</p>
</blockquote>
<h2 id="connection">Connection</h2>
<p>At times, you may need to access the native <a href="https://mongoosejs.com/docs/api.html#Connection">Mongoose Connection</a> object, for example, to make native API calls on it. Inject the Mongoose connection with the <code>@InjectConnection()</code> decorator as follows:</p>
<pre data-lang="typescript"><code>import { Injectable } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import { Connection } from 'mongoose';

@Injectable()
export class CatsService {
  constructor(@InjectConnection() private connection: Connection) {}
}</code></pre>
<h2 id="sessions">Sessions</h2>
<p>To start a session with Mongoose, inject the database connection using <code>@InjectConnection()</code> rather than calling <code>mongoose.startSession()</code> directly. This integrates with the Nest dependency injection system and ensures the session is started on the connection that Nest manages.</p>
<p>Here's an example of how to start a session:</p>
<pre data-lang="typescript"><code>import { Injectable } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import { Connection } from 'mongoose';

@Injectable()
export class CatsService {
  constructor(@InjectConnection() private readonly connection: Connection) {}

  async startTransaction() {
    const session = await this.connection.startSession();
    session.startTransaction();
    // Your transaction logic here
  }
}</code></pre>
<p>In this example, <code>@InjectConnection()</code> injects the Mongoose connection into the service. You can then call <code>connection.startSession()</code> to begin a new session and use it to manage database transactions, ensuring atomic operations across multiple queries. After starting the transaction, remember to commit or abort it based on your logic, and end the session when you're done.</p>
<h2 id="multiple-databases">Multiple databases</h2>
<p>Some projects require multiple database connections, which this module also supports. To work with multiple connections, first create the connections. In this case, naming the connections is <strong>mandatory</strong>.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost/test', {
      connectionName: 'cats',
    }),
    MongooseModule.forRoot('mongodb://localhost/users', {
      connectionName: 'users',
    }),
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p><strong>Notice</strong> Don't create multiple connections without a name or with the same name, otherwise they will override each other.</p>
</blockquote>
<p>With this setup, you have to tell the <code>MongooseModule.forFeature()</code> method which connection to use:</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    MongooseModule.forFeature([{ name: Cat.name, schema: CatSchema }], 'cats'),
  ],
})
export class CatsModule {}</code></pre>
<p>You can also inject the <code>Connection</code> object for a given connection:</p>
<pre data-lang="typescript"><code>import { Injectable } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import { Connection } from 'mongoose';

@Injectable()
export class CatsService {
  constructor(@InjectConnection('cats') private connection: Connection) {}
}</code></pre>
<p>To inject a given <code>Connection</code> into a custom provider (for example, a factory provider), use the <code>getConnectionToken()</code> function, passing the name of the connection as an argument:</p>
<pre data-lang="typescript"><code>{
  provide: CatsService,
  useFactory: (catsConnection: Connection) =&gt; {
    return new CatsService(catsConnection);
  },
  inject: [getConnectionToken('cats')],
}</code></pre>
<p>To inject a model from a named connection, pass the connection name as the second argument to the <code>@InjectModel()</code> decorator:</p>
<pre data-lang='typescript title="cats.service.ts"'><code>@Injectable()
export class CatsService {
  constructor(@InjectModel(Cat.name, 'cats') private catModel: Model&lt;Cat&gt;) {}
}</code></pre>
<pre data-lang='javascript title="cats.service.js"'><code>@Injectable()
@Dependencies(getModelToken(Cat.name, 'cats'))
export class CatsService {
  constructor(catModel) {
    this.catModel = catModel;
  }
}</code></pre>
<h2 id="hooks-middleware">Hooks (middleware)</h2>
<p>Middleware (also called pre and post hooks) are functions that are passed control during the execution of asynchronous functions. Middleware is specified at the schema level and is useful for writing plugins (see the <a href="https://mongoosejs.com/docs/middleware.html">Mongoose middleware documentation</a>). Calling <code>pre()</code> or <code>post()</code> after compiling a model does not work in Mongoose. To register a hook <strong>before</strong> model registration, use the <code>forFeatureAsync()</code> method of the <code>MongooseModule</code> along with a factory provider (i.e., <code>useFactory</code>). With this technique, you can access a schema object, then use its <code>pre()</code> or <code>post()</code> method to register a hook on that schema. For example:</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    MongooseModule.forFeatureAsync([
      {
        name: Cat.name,
        useFactory: () =&gt; {
          const schema = CatSchema;
          schema.pre('save', function () {
            console.log('Hello from pre save');
          });
          return schema;
        },
      },
    ]),
  ],
})
export class AppModule {}</code></pre>
<p>Like other <a href="#/fundamentals/custom-providers#factory-providers-usefactory">factory providers</a>, the factory function can be <code>async</code> and can inject dependencies through <code>inject</code>.</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    MongooseModule.forFeatureAsync([
      {
        name: Cat.name,
        imports: [ConfigModule],
        useFactory: (configService: ConfigService) =&gt; {
          const schema = CatSchema;
          schema.pre('save', function() {
            console.log(
              \`\${configService.get('APP_NAME')}: Hello from pre save\`,
            );
          });
          return schema;
        },
        inject: [ConfigService],
      },
    ]),
  ],
})
export class AppModule {}</code></pre>
<h2 id="plugins">Plugins</h2>
<p>To register a <a href="https://mongoosejs.com/docs/plugins.html">plugin</a> for a given schema, use the <code>forFeatureAsync()</code> method:</p>
<pre data-lang="typescript"><code>import autopopulate from 'mongoose-autopopulate';

@Module({
  imports: [
    MongooseModule.forFeatureAsync([
      {
        name: Cat.name,
        useFactory: () =&gt; {
          const schema = CatSchema;
          schema.plugin(autopopulate);
          return schema;
        },
      },
    ]),
  ],
})
export class AppModule {}</code></pre>
<p>To register a plugin for all schemas at once, call the <code>.plugin()</code> method of the <code>Connection</code> object. You must access the connection before models are created; to do this, use the <code>connectionFactory</code> option:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import autopopulate from 'mongoose-autopopulate';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost/test', {
      connectionFactory: (connection) =&gt; {
        connection.plugin(autopopulate);
        return connection;
      }
    }),
  ],
})
export class AppModule {}</code></pre>
<h2 id="discriminators">Discriminators</h2>
<p><a href="https://mongoosejs.com/docs/discriminators.html">Discriminators</a> are a schema inheritance mechanism. They enable you to have multiple models with overlapping schemas on top of the same underlying MongoDB collection.</p>
<p>Suppose you want to track different types of events in a single collection. Every event has a timestamp.</p>
<pre data-lang='typescript title="event.schema.ts"'><code>@Schema({ discriminatorKey: 'kind' })
export class Event {
  @Prop({
    type: String,
    required: true,
    enum: [ClickedLinkEvent.name, SignUpEvent.name],
  })
  kind: string;

  @Prop({ type: Date, required: true })
  time: Date;
}

export const EventSchema = SchemaFactory.createForClass(Event);</code></pre>
<blockquote>
<p><strong>Hint</strong> Mongoose tells discriminator models apart by the "discriminator key", which is <code>__t</code> by default. Mongoose adds a String path called <code>__t</code> to your schemas and uses it to track which discriminator a document is an instance of.
You may also use the <code>discriminatorKey</code> option to define the path for discrimination.</p>
</blockquote>
<p><code>SignUpEvent</code> and <code>ClickedLinkEvent</code> instances will be stored in the same collection as generic events.</p>
<p>Now, let's define the <code>ClickedLinkEvent</code> class, as follows:</p>
<pre data-lang='typescript title="click-link-event.schema.ts"'><code>@Schema()
export class ClickedLinkEvent {
  kind: string;
  time: Date;

  @Prop({ type: String, required: true })
  url: string;
}

export const ClickedLinkEventSchema = SchemaFactory.createForClass(ClickedLinkEvent);</code></pre>
<p>And <code>SignUpEvent</code> class:</p>
<pre data-lang='typescript title="sign-up-event.schema.ts"'><code>@Schema()
export class SignUpEvent {
  kind: string;
  time: Date;

  @Prop({ type: String, required: true })
  user: string;
}

export const SignUpEventSchema = SchemaFactory.createForClass(SignUpEvent);</code></pre>
<p>With this in place, use the <code>discriminators</code> option to register discriminators for a given schema. It works with both <code>MongooseModule.forFeature()</code> and <code>MongooseModule.forFeatureAsync()</code>:</p>
<pre data-lang='typescript title="event.module.ts"'><code>import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Event.name,
        schema: EventSchema,
        discriminators: [
          { name: ClickedLinkEvent.name, schema: ClickedLinkEventSchema },
          { name: SignUpEvent.name, schema: SignUpEventSchema },
        ],
      },
    ]),
  ]
})
export class EventsModule {}</code></pre>
<h2 id="testing">Testing</h2>
<p>When unit testing an application, you usually want to avoid any database connection, which keeps test suites simpler to set up and faster to execute. However, your classes might depend on models that are pulled from the connection instance. To resolve these classes, create mock models.</p>
<p>To make this easier, the <code>@nestjs/mongoose</code> package exposes a <code>getModelToken()</code> function that returns a prepared <a href="#/fundamentals/custom-providers#di-fundamentals">injection token</a> based on a model name. Using this token, you can provide a mock implementation using any of the standard <a href="#/fundamentals/custom-providers">custom provider</a> techniques, including <code>useClass</code>, <code>useValue</code>, and <code>useFactory</code>. For example:</p>
<pre data-lang="typescript"><code>@Module({
  providers: [
    CatsService,
    {
      provide: getModelToken(Cat.name),
      useValue: catModel,
    },
  ],
})
export class CatsModule {}</code></pre>
<p>In this example, a hardcoded <code>catModel</code> (object instance) is provided whenever any consumer injects a <code>Model&lt;Cat&gt;</code> using the <code>@InjectModel()</code> decorator.</p>
<h2 id="async-configuration">Async configuration</h2>
<p>When you need to pass module options asynchronously instead of statically, use the <code>forRootAsync()</code> method. As with most dynamic modules, Nest provides several techniques for async configuration.</p>
<p>One technique is to use a factory function:</p>
<pre data-lang="typescript"><code>MongooseModule.forRootAsync({
  useFactory: () =&gt; ({
    uri: 'mongodb://localhost/nest',
  }),
});</code></pre>
<p>Like other <a href="#/fundamentals/custom-providers#factory-providers-usefactory">factory providers</a>, the factory function can be <code>async</code> and can inject dependencies through <code>inject</code>.</p>
<pre data-lang="typescript"><code>MongooseModule.forRootAsync({
  imports: [ConfigModule],
  useFactory: async (configService: ConfigService) =&gt; ({
    uri: configService.get&lt;string&gt;('MONGODB_URI'),
  }),
  inject: [ConfigService],
});</code></pre>
<p>Alternatively, you can configure the <code>MongooseModule</code> using a class instead of a factory, as shown below:</p>
<pre data-lang="typescript"><code>MongooseModule.forRootAsync({
  useClass: MongooseConfigService,
});</code></pre>
<p>The construction above instantiates <code>MongooseConfigService</code> inside <code>MongooseModule</code>, using it to create the required options object. In this example, the <code>MongooseConfigService</code> has to implement the <code>MongooseOptionsFactory</code> interface, as shown below. The <code>MongooseModule</code> calls the <code>createMongooseOptions()</code> method on the instantiated object of the supplied class.</p>
<pre data-lang="typescript"><code>@Injectable()
export class MongooseConfigService implements MongooseOptionsFactory {
  createMongooseOptions(): MongooseModuleOptions {
    return {
      uri: 'mongodb://localhost/nest',
    };
  }
}</code></pre>
<p>To reuse an existing options provider instead of creating a private copy inside the <code>MongooseModule</code>, use the <code>useExisting</code> syntax. The provider must implement the <code>MongooseOptionsFactory</code> interface:</p>
<pre data-lang="typescript"><code>MongooseModule.forRootAsync({
  imports: [ConfigModule],
  useExisting: ConfigService,
});</code></pre>
<h2 id="connection-events">Connection events</h2>
<p>You can listen to Mongoose <a href="https://mongoosejs.com/docs/connections.html#connection-events">connection events</a> using the <code>onConnectionCreate</code> configuration option. Nest calls this function with each connection as soon as the connection is created, before it opens, so you can register listeners for the <code>connected</code>, <code>open</code>, <code>disconnected</code>, <code>reconnected</code>, and <code>disconnecting</code> events, as demonstrated below:</p>
<pre data-lang="typescript"><code>MongooseModule.forRoot('mongodb://localhost/test', {
  onConnectionCreate: (connection: Connection) =&gt; {
    connection.on('connected', () =&gt; console.log('connected'));
    connection.on('open', () =&gt; console.log('open'));
    connection.on('disconnected', () =&gt; console.log('disconnected'));
    connection.on('reconnected', () =&gt; console.log('reconnected'));
    connection.on('disconnecting', () =&gt; console.log('disconnecting'));

    return connection;
  },
}),</code></pre>
<p>This code snippet establishes a connection to a MongoDB database at <code>mongodb://localhost/test</code>. The <code>onConnectionCreate</code> option sets up event listeners for monitoring the connection's status:</p>
<ul>
<li><code>connected</code>: Triggered when the connection is successfully established.</li>
<li><code>open</code>: Fires when the connection is fully opened and ready for operations.</li>
<li><code>disconnected</code>: Called when the connection is lost.</li>
<li><code>reconnected</code>: Invoked when the connection is re-established after being disconnected.</li>
<li><code>disconnecting</code>: Occurs when the connection is in the process of closing.</li>
</ul>
<p>You can also use the <code>onConnectionCreate</code> property in async configurations created with <code>MongooseModule.forRootAsync()</code>:</p>
<pre data-lang="typescript"><code>MongooseModule.forRootAsync({
  useFactory: () =&gt; ({
    uri: 'mongodb://localhost/test',
    onConnectionCreate: (connection: Connection) =&gt; {
      // Register event listeners here
      return connection;
    },
  }),
}),</code></pre>
<h2 id="subdocuments">Subdocuments</h2>
<p>To nest subdocuments within a parent document, define your schemas as follows:</p>
<pre data-lang='typescript title="name.schema.ts"'><code>@Schema()
export class Name {
  @Prop()
  firstName: string;

  @Prop()
  lastName: string;
}

export const NameSchema = SchemaFactory.createForClass(Name);</code></pre>
<p>And then reference the subdocument in the parent schema:</p>
<pre data-lang='typescript title="person.schema.ts"'><code>@Schema()
export class Person {
  @Prop(NameSchema)
  name: Name;
}

export const PersonSchema = SchemaFactory.createForClass(Person);

export type PersonDocumentOverride = {
  name: Types.Subdocument&lt;Types.ObjectId&gt; &amp; Name;
};

export type PersonDocument = HydratedDocument&lt;Person, PersonDocumentOverride&gt;;</code></pre>
<p>To include multiple subdocuments, use an array of subdocuments. Make sure to override the type of the property accordingly:</p>
<pre data-lang='typescript title="person.schema.ts"'><code>@Schema()
export class Person {
  @Prop([NameSchema])
  name: Name[];
}

export const PersonSchema = SchemaFactory.createForClass(Person);

export type PersonDocumentOverride = {
  name: Types.DocumentArray&lt;Name&gt;;
};

export type PersonDocument = HydratedDocument&lt;Person, PersonDocumentOverride&gt;;</code></pre>
<h2 id="virtuals">Virtuals</h2>
<p>In Mongoose, a <strong>virtual</strong> is a property that exists on a document but is not persisted to MongoDB. Instead, it is computed dynamically whenever it's accessed. Virtuals are typically used for derived or computed values, like combining fields (e.g., creating a <code>fullName</code> property by concatenating <code>firstName</code> and <code>lastName</code>), or for creating properties that rely on existing data in the document.</p>
<pre data-lang="ts"><code>class Person {
  @Prop()
  firstName: string;

  @Prop()
  lastName: string;

  @Virtual({
    get: function (this: Person) {
      return \`\${this.firstName} \${this.lastName}\`;
    },
  })
  fullName: string;
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>@Virtual()</code> decorator is imported from the <code>@nestjs/mongoose</code> package.</p>
</blockquote>
<p>In this example, the <code>fullName</code> virtual is derived from <code>firstName</code> and <code>lastName</code>. Even though it behaves like a normal property when accessed, it's never saved to the MongoDB document.</p>
<h2 id="observability">Observability</h2>
<p><a href="https://www.observe.nestjs.com/?ref=docs-mongo" title="NestJS Observe">NestJS Observe</a>, our official observability platform, records Mongoose queries with no configuration. The SDK instruments the <code>mongodb</code> driver underneath Mongoose (including the nested copy Mongoose installs when versions disagree), so every command shows up as a span under the provider method that ran it, and a slow request shows which query it was waiting on. See <a href="#/observability/sdk#database-queries-and-outbound-http">Database queries and outbound HTTP</a>.</p>
<h2 id="example">Example</h2>
<p>A working example is available in the <a href="https://github.com/nestjs/nest/tree/master/sample/06-mongoose">nestjs/nest repository</a>.</p>
`
})
