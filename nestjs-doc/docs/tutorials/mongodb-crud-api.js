registerDocument("/tutorials/mongodb-crud-api", {
  ko: `<p>NestJS 및 Mongoose와 함께 TypeScript의 Node.js 및 MongoDB를 가진 CRUD REST API를 빌드하십시오. 검증된 입력, pagination 및 절대 손실되지 않는 업데이트.</p>
<p>API는 제품 카탈로그를 관리합니다: 제품, 페이지에 의하여 카탈로그 페이지를 목록으로 만들고, 그 분야의 일부를, 삭제하십시오. 그 중 대부분은 짧은. 이 튜토리얼은 보통 잘못 된 부분에서 시간을 보냅니다. 500, 동일한 SKU가되는 중복 된 ID, 쿼리 연산자는 필터로 smuggled, 페이지 사이에 제품을 반복하거나 건너 뛰는 목록, 두 사람 서로를 덮어.</p>
<p>결국, API는:</p>
<ul>
<li><a href="#/data/mongodb">@nestjs/mongoose</a>을 통해 MongoDB의 제품을 저장하고 <code>id</code> 대신 <code>_id</code> 및 <code>__v</code>로 모든 응답합니다.</li>
<li>모든 요청 신체, 쿼리 문자열 및 <a href="https://zod.dev/">Zod</a> 스키마와 경로 매개 변수를 유효성 검사, 또한 <code>$gt</code>과 같은 쿼리 연산자를 거부 값이 예상되는.</li>
<li>400의 변형 된 ObjectId, 404의 알 수없는 하나, 그리고 409 중복 SKU.</li>
<li>요청만 업데이트하면 stale copy에서 수정된 업데이트가 버전 번호로 변경됩니다.</li>
<li>카탈로그를 통해 페이지는 cursor, 카테고리에 의해 필터링, 가격 및 재고, 종류 중 하나에 대한 인덱스가 있습니다.</li>
<li>설정이 유효하지 않을 때 시작을 참조하거나, 고유 인덱스가 누락되거나 내장되지 않을 때.</li>
<li>보안 헤더를 전송, 브라우저 요청을 소스에서만 받아 목록을 작성하고, OpenAPI 문서에서 자체를 설명하고, 상태 검사를 응답하고, JSON 로그를 생산합니다.</li>
<li>실제 MongoDB 서버에 대한 테스트에서 concurrency 보증을 제공합니다.</li>
</ul>
<p>이들은 끝점이며, 각 것을 추가하는 섹션은 다음과 같습니다.</p>
<table>
<thead>
<tr>
<th>Endpoint</th>
<th>(주)제이</th>
</tr>
</thead>
<tbody><tr>
<td><code>POST /products</code>, <code>GET /products/:id</code>, <code>PATCH /products/:id</code>, <code>DELETE /products/:id</code></td>
<td><a href="#/tutorials/mongodb-crud-api#build-the-crud-endpoints">CRUD 엔드포인트를 구축합니다.</a></td>
</tr>
<tr>
<td><code>GET /products</code></td>
<td><a href="#/tutorials/mongodb-crud-api#paginate-filter-and-sort-the-list">Paginate, 필터 및 목록을 정렬합니다.</a></td>
</tr>
<tr>
<td><code>GET /health/live</code>, <code>GET /health/ready</code></td>
<td><a href="#/tutorials/mongodb-crud-api#add-health-checks">상태 검사를 추가합니다.</a></td>
</tr>
<tr>
<td><code>GET /docs</code></td>
<td><a href="#/tutorials/mongodb-crud-api#assemble-the-application">애플리케이션을 조립</a></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Hint</strong> 완료된 애플리케이션은 GitHub에서 Nestjs/example-mongodb-crud-api로, 테스트 및 CI 워크플로우로 사용됩니다. <a href="https://github.com/nestjs/example-mongodb-crud-api">↗ nestjs/example-mongodb-crud-api</a></p>
</blockquote>
<p>Node.js 22 이상, Docker가 로컬로 MongoDB를 실행할 필요가 있습니다. API에는 기호가 없습니다. MongoDB 부품이 집중에 머물지 않도록하십시오. 다음 튜토리얼을 연결하면 추가됩니다. <a href="#/tutorials/mongodb-crud-api#whats-next">↗ What's next</a></p>
<h2 id="create-the-project">프로젝트를 만듭니다.</h2>
<p><a href="#/cli/overview">Nest CLI</a>를 사용하여 프로젝트를 만듭니다. <code>--minimal</code>은 코드가 하나의 파일인 애플리케이션을 생성한다. 이 튜토리얼은 대체한다. <a href="#/observability/sdk">NestJS Observe SDK</a>, <code>@nestjs/observe</code>, 그 파일로 와이어를 설치합니다. 애플리케이션의 자체 파일이 유지됩니다.</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new products-api --minimal
$ cd products-api</code></pre>
<p><code>node:http</code>, Zod, <a href="#/application/configuration">@nestjs/config</a>, Mongoose 와 <a href="#/data/mongodb">@nestjs/mongoose</a>, OpenAPI 문서 및 상태 검사에 대한 패키지를 사용하여 Nest를 직접 실행하는 <a href="#/http/performance#node-adapter">Node 어댑터</a>를 설치하십시오. CLI가 설치된 Express 어댑터는 더 이상 필요하지 않습니다.</p>
<pre data-lang="bash"><code>$ npm uninstall @nestjs/platform-express @types/express
$ npm i --save @nestjs/platform-node zod @nestjs/config @nestjs/mongoose mongoose @nestjs/swagger @nestjs/terminus
$ npm i --save-dev @nestjs/testing vitest vite</code></pre>
<p>컨테이너에서 MongoDB를 시작하십시오.</p>
<pre data-lang="bash"><code>$ docker run -d --name catalog-db -p 27017:27017 mongo:8</code></pre>
<p>프로젝트의 루트 디렉터리에 URI를 <code>.env</code> 파일에 추가하십시오. <code>ConfigModule</code>는 시작시 파일을로드합니다.</p>
<pre data-lang="bash"><code>MONGODB_URI=mongodb://localhost:27017/catalog</code></pre>
<p>구성은 Zod schema입니다. <code>ConfigModule</code>은 시작에 대한 환경을 검증하고, 애플리케이션은 변수가 누락되거나 변형 될 때 시작을 거부합니다.</p>
<pre data-lang='typescript title="src/config.ts"'><code>import { z } from 'zod';

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().default(3000),
  // Not z.url(): a replica set's URI lists several hosts, which isn't a valid URL.
  MONGODB_URI: z.string().regex(/^mongodb(\\+srv)?:\\/\\/.+/, 'Expected a mongodb:// or mongodb+srv:// URI'),
  // The browser origins allowed to call the API, comma-separated. None by default.
  CORS_ORIGINS: z
    .string()
    .default('')
    .transform((value) =&gt; value.split(',').map((origin) =&gt; origin.trim()).filter(Boolean))
    .pipe(z.array(z.url())),
});

export type Env = z.infer&lt;typeof envSchema&gt;;</code></pre>
<p><code>MONGODB_URI</code>는 <code>z.url()</code>: 복제 세트의 연결 문자열은 <code>mongodb://db1:27017,db2:27017/catalog</code>, z.url(.)가 거부하는 것처럼, commas에 의해 분리된 호스트를 나열합니다.</p>
<p>이 파일은 다음과 같습니다.</p>
<div class="file-tree">
<div class="item">src</div>
<div class="children">
<div class="item">common</div>
<div class="children">
<div class="item">duplicate-key.filter.ts</div>
</div>
<div class="item">health</div>
<div class="children">
<div class="item">health.controller.ts</div>
<div class="item">health.module.ts</div>
</div>
<div class="item">products</div>
<div class="children">
<div class="item">product.schema.ts</div>
<div class="item">products.controller.ts</div>
<div class="item">products.module.ts</div>
<div class="item">products.schemas.ts</div>
<div class="item">products.service.ts</div>
</div>
<div class="item">app.module.ts</div>
<div class="item">config.ts</div>
<div class="item">create-indexes.ts</div>
<div class="item">main.ts</div>
</div>
</div>
<h2 id="model-products-with-mongoose">Mongoose와 모델 제품</h2>
<p>Mongoose와 함께 스키마는 수집 문서와 모델이 읽고 쓰기를 설명합니다. <code>@nestjs/mongoose</code>는 데코레이터 (모델 주입 참조) 클래스에서 스키마를 구축합니다. <a href="#/data/mongodb#model-injection">↗ Model injection</a></p>
<pre data-lang='typescript title="src/products/product.schema"'><code>import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import type { HydratedDocument } from 'mongoose';

@Schema({
  timestamps: true, // createdAt and updatedAt, set by Mongoose on every write
  versionKey: false, // no __v: \`version\` below is the one clients see
  toJSON: {
    virtuals: true, // adds \`id\`, the ObjectId as a string
    transform: (_doc, ret: Record&lt;string, unknown&gt;) =&gt; {
      delete ret._id;
      return ret;
    },
  },
})
export class Product {
  @Prop({ required: true })
  sku: string;

  @Prop({ required: true })
  name: string;

  @Prop({ default: '' })
  description: string;

  @Prop({ required: true })
  category: string;

  // Money in integer cents: no floating-point rounding.
  @Prop({ required: true, min: 1 })
  price: number;

  @Prop({ required: true, min: 0 })
  stock: number;

  // Incremented by every update; a client sends back the one it read.
  @Prop({ required: true, default: 1 })
  version: number;

  createdAt: Date;
  updatedAt: Date;
}

export type ProductDocument = HydratedDocument&lt;Product&gt;;

export const ProductSchema = SchemaFactory.createForClass(Product);

// Two products can't share a SKU, however many requests race to create one.
ProductSchema.index({ sku: 1 }, { unique: true });
// One index per filter and sort the list allows, with _id last as the tiebreaker.
ProductSchema.index({ createdAt: -1, _id: -1 });
ProductSchema.index({ price: 1, _id: 1 });
ProductSchema.index({ category: 1, createdAt: -1, _id: -1 });
ProductSchema.index({ category: 1, price: 1, _id: 1 });</code></pre>
<ul>
<li><code>id</code>, <code>_id</code>가 아닌. <code>toJSON</code> 옵션은 <code>id</code> 가상을 추가하고 ObjectId는 24character 문자열로 추가하고 <code>_id</code>를 제거합니다. <code>JSON.stringify()</code>로 반품 된 문서를 직렬화하여 <code>toJSON()</code>를 호출하므로 제품에는 <code>id</code>이 있습니다.</li>
<li><code>__v</code>은 없습니다. Mongoose의 <code>version</code> 키는 <code>save()</code>의 변경 사항만 변경되며, 배열 변경이 있을 때만 기본적으로 기본값으로 변경됩니다. API는 <code>version</code>가 모든 업데이트에 변경되는 것을 필요로하므로 자체 <code>version</code> 필드를 유지하고 <code>__v</code>을 꺼냅니다.</li>
<li>가격은 정수, 센트입니다. <code>19.99</code>은 부동점 번호로 정확하게 저장 할 수 없습니다. <code>1999</code>는 할 수 있습니다.</li>
<li><strong>인덱스는 schema에서 선언됩니다.</strong> <code>sku</code>의 독특한 인덱스는 중복 SKU가 불가능하다는 것입니다. 코드의 체크는 두 요청이 모두 쓰기 전에 확인할 수 있기 때문에 할 수 없습니다. 다른 4는 목록을 제공합니다. Mongoose는 <code>autoIndex</code> 옵션이 꺼지지 않는 경우 애플리케이션이 시작될 때 빌드합니다. 이는 생산이 원하는 것을 의미합니다. (제작 인덱스를 참조하십시오.). <a href="#/tutorials/mongodb-crud-api#paginate-filter-and-sort-the-list">↗ list</a> <a href="#/tutorials/mongodb-crud-api#create-indexes-in-production">↗ Create indexes in production</a></li>
</ul>
<h2 id="validate-requests-with-zod">Zod와 함께 유효한 요청</h2>
<p>클라이언트에서 오는 모든 값은 Mongoose에 도달하기 전에 스키마를 통해 이동합니다. 요청 스키마 :</p>
<pre data-lang='typescript title="src/products/products.schemas"'><code>import { z } from 'zod';

// 24 hex characters: anything else would make Mongoose throw a CastError, a 500.
export const objectId = z.string().regex(/^[0-9a-f]{24}$/, 'Invalid ObjectId');

// Upper-cased, so \`kb-001\` and \`KB-001\` are the same SKU to the unique index.
const sku = z
  .string()
  .trim()
  .regex(/^[A-Za-z0-9-]{3,32}$/, 'Expected 3 to 32 letters, digits or dashes')
  .toUpperCase();
const name = z.string().trim().min(1).max(200);
const description = z.string().max(5_000);
const category = z.string().trim().toLowerCase().min(1).max(50);
// In cents: 1999 is 19.99.
const price = z.number().int().positive().max(10_000_000);
const stock = z.number().int().min(0);

export const createProductSchema = z.object({
  sku,
  name,
  description: description.default(''),
  category,
  price,
  stock,
});
export type CreateProductDto = z.infer&lt;typeof createProductSchema&gt;;

// Every field optional, none nullable, plus the version the client read.
// Built from the field schemas: createProductSchema.partial() would keep
// the description's default, and clear it on every update.
export const updateProductSchema = z
  .object({ sku, name, description, category, price, stock })
  .partial()
  .extend({ version: z.number().int().positive() })
  .refine((dto) =&gt; Object.keys(dto).length &gt; 1, 'Nothing to update');
export type UpdateProductDto = z.infer&lt;typeof updateProductSchema&gt;;</code></pre>
<p><code>StandardSchemaValidationPipe</code>, 등록 된 글로벌 나중에, <code>schema</code> 선언 모든 매개 변수를 검증하고 핸들러에 <code>schema</code>의 출력을 전달합니다 : 트리메드 문자열, 위 케이스 SKU, 낮은 케이스 범주, 설명의 기본. 각 <code>schema</code>의 인퍼레이드 타입은 파라미터의 타입이므로 DTO 클래스가 없습니다 (<a href="#/application/validation#schema-based-validation">Schema-based validation</a> 참조).</p>
<h3 id="validate-mongodb-objectids">MongoDB ObjectIds를 검증합니다.</h3>
<p>Mongoose는 쿼리를 구축 할 때 ObjectId에 경로의 ID를 변환하고 문자열이 하나가되지 않을 때 클라이언트에 도달하는 <code>CastError</code>을 500 내부 서버 오류 : 서버가 깨져있을 때 요청이 발생했을 때 말한다. <code>objectId</code> 스키마 답변 400 Bad Request 대신, 어떤 쿼리가 실행되기 전에. 제품 일치는 404가 아니라는 유효한 ID: 요구는 벌금, 제품이 거기 없습니다.</p>
<blockquote>
<p><strong>Hint</strong> <code>@nestjs/mongoose</code>은 <code>ParseObjectIdPipe</code> 및 <code>IsObjectIdPipe</code>을 내보내기하여 무효 ID를 400에 응답합니다. schema는 동일한 메커니즘에 모든 매개 변수를 유지하고 OpenAPI 문서의 ID의 패턴을 문서화합니다.</p>
</blockquote>
<h3 id="refuse-nosql-operator-injection">Refuse NoSQL 연산자 주입</h3>
<p>MongoDB 쿼리는 객체이며 JSON 몸은 객체를 수행 할 수 있습니다. 몸의 <code>version</code>이 와서로 업데이트 필터에 도달하면 클라이언트가 이것을 보낼 수 있습니다.</p>
<pre data-lang="json"><code>{ "stock": 0, "version": { "$gte": 0 } }</code></pre>
<p>필터는 <code>version</code>과 일치할 것이며, 분실된 업데이트가 스테이트를 통해 작성할 수 있는 체크입니다. 스키마는 방어입니다 : <code>version</code>은 숫자와 <code>name</code> 문자열이어야하므로 값이 400의 모든 쿼리가 내장되기 전에 존재합니다. 최고 수준의 <code>$where</code>와 같은 <a href="#/application/validation#unknown-properties">알려진 속성</a>은 <code>z.object()</code> (Unknown 속성 참조)에 의해 벗겨집니다. 그리고 서비스는 각 필터 자체를 구축, 필드에 의해, 유효 값에서: 그것은 결코 손을 요청 신체 또는 쿼리 객체 Mongoose. <a href="#/tutorials/mongodb-crud-api#prevent-lost-updates-with-a-version">↗ lost updates</a></p>
<blockquote>
<p><strong>Hint</strong> Mongoose의 <code>sanitizeFilter</code> 옵션은 방어의 두 번째 라인입니다. <code>$eq</code>의 필터에 나타나는 <code>$</code> 키와 모든 객체를 감싸기 때문에 말 그대로 일치합니다. 자신의 연산자는 <code>mongoose.trusted()</code>로 표시해야 합니다. schema에 의해 검증 된 모든 값으로, 이 튜토리얼은 필요하지 않습니다.</p>
</blockquote>
<h2 id="build-the-crud-endpoints">CRUD 엔드포인트를 구축합니다.</h2>
<p>서비스는 읽음과 쓰기, 모델과 <code>@InjectModel()</code> 주입:</p>
<pre data-lang='typescript title="src/products/products.service"'><code>import { ConflictException, Injectable, NotFoundException, type OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import type { Model } from 'mongoose';
import { Product, type ProductDocument } from './product.schema.js';
import type { CreateProductDto, UpdateProductDto } from './products.schemas.js';

@Injectable()
export class ProductsService implements OnModuleInit {
  constructor(@InjectModel(Product.name) private readonly productModel: Model&lt;Product&gt;) {}

  async onModuleInit() {
    // In development and tests, the model arrives with its indexes built (waitForModelInit in AppModule).
    // With autoIndex off (production), a release step builds them: refuse to start if it didn't.
    const { toCreate } = await this.productModel.diffIndexes();
    if (toCreate.length &gt; 0) {
      throw new Error(\`Missing indexes on products: \${JSON.stringify(toCreate)}. Run npm run db:indexes.\`);
    }
  }

  create(dto: CreateProductDto): Promise&lt;ProductDocument&gt; {
    return this.productModel.create(dto);
  }

  async findOne(id: string): Promise&lt;ProductDocument&gt; {
    return (await this.productModel.findById(id)) ?? notFound();
  }

  async update(id: string, { version, ...changes }: UpdateProductDto): Promise&lt;ProductDocument&gt; {
    // One conditional statement: it matches only while the product is still at the
    // version the client read, and $set writes only the fields the client sent.
    const product = await this.productModel.findOneAndUpdate(
      { _id: id, version },
      { $set: changes, $inc: { version: 1 } },
      { returnDocument: 'after', runValidators: true },
    );
    if (product) {
      return product;
    }
    // Nothing matched: either there's no such product, or someone changed it first.
    if (!(await this.productModel.exists({ _id: id }))) {
      notFound();
    }
    throw new ConflictException(\`Product has changed since version \${version}\`, { errorCode: 'VERSION_CONFLICT' });
  }

  async remove(id: string): Promise&lt;void&gt; {
    const { deletedCount } = await this.productModel.deleteOne({ _id: id });
    if (deletedCount === 0) {
      notFound();
    }
  }

  // list() follows in the next section.
}

function notFound(): never {
  throw new NotFoundException('Product not found');
}</code></pre>
<ul>
<li><code>onModuleInit()</code> 인덱스를 확인합니다. <code>diffIndexes()</code>는 수집의 색인을 비교하고, 애플리케이션은 한 번 누락 된 경우 시작을 거부합니다. Mongoose가 인덱스를 구축하고 릴리스 단계가 없습니다. Elsewhere, Mongoose는 이미 서비스가 생성 된 시간에 의해 구축되었습니다. 연결의 <code>waitForModelInit</code> 옵션이 빌드를 기다리기 때문입니다 (<a href="#/tutorials/mongodb-crud-api#assemble-the-application">애플리케이션을 조립</a>하십시오). <a href="#/tutorials/mongodb-crud-api#create-indexes-in-production">↗ a release step</a></li>
<li><code>findOne()</code> 답변 404 언제 <code>findById()</code> 아무것도 찾을 수 있습니다. ID는 이미 검증 된, 그래서 이것은 "무효하지만 알 수없는"케이크입니다.</li>
<li><code>remove()</code>는 <code>deletedCount</code>를 검사합니다. 같은 문에서 삭제하는 것은 제품을 먼저 읽는 것보다.</li>
</ul>
<h3 id="update-only-the-fields-the-client-sent">클라이언트가 전송 한 필드 만 업데이트합니다.</h3>
<p><code>update()</code>는 <code>$set</code>를 가진 1개의 <code>findOneAndUpdate()</code>를 보냅니다. Zod는 클라이언트가 보내지 않았던 필드를 나타낸다. 그래서 <code>$set</code>는 해당 필드를 보내지 않았고, 다른 것은 아니었다. 가격은 이름을 나타낸 <code>PATCH</code>, 설명과 주식을 그 때로 바꾸는 것은 그 의미에서 바뀐다. 3 가지는 그를 깰 것 :</p>
<ul>
<li>전체 문서를 저장합니다. 제품을 읽고, 몸을 그것으로 merging하고 <code>save()</code> 또는 <code>replaceOne()</code>를 호출하여 모든 필드를 읽고, 그 다른 요청이 변경된 것을 포함하여.</li>
<li>업데이트 스키마에 기본입니다. <code>createProductSchema.partial()</code>는 설명의 .default(''')를 유지하고, 각 <code>PATCH</code>에 대한 설명을 명확하게 합니다.</li>
<li><code>$set</code>의 배열된 객체. <code>$set</code>은 필드 전체 값을 대체합니다. <code>dimensions</code> 객체의 경우 <code>PATCH</code>는 <code>width</code>만 <code>height</code>를 제거할 것입니다. 도트된 경로, <code>'dimensions.width'</code>로 배열된 객체의 한 속성을 설정합니다.</li>
</ul>
<p><code>null</code> 필드는 저장 <code>null</code>보다 400이므로 업데이트 할 수 없습니다. <code>runValidators: true</code>는 Mongoose가 <code>stock</code>의 <code>min: 0</code>와 같은 스키마의 자체 규칙을 적용하여 너무 업데이트합니다. 그렇지 않으면 <code>create()</code> 및 <code>save()</code>에서만 확인됩니다.</p>
<h3 id="prevent-lost-updates-with-a-version">버전으로 잃어버린 업데이트를 방지합니다.</h3>
<p>Ada와 Bob 모두는 <code>version</code> 1에서 키보드의 편집 양식을 열었습니다. Ada는 가격을 변경합니다; 1 분 후, 밥은 여전히 사본을 저장합니다. <code>version</code>가 없다면, 둘 다 성공하고, 밥의 형태가 각 필드를 보내면, Ada의 가격은 사라집니다. 그래서 모든 업데이트는 <code>version</code>이에서 만들어졌다는 것을 말한다. 업데이트 필터는 제품의 <code>_id</code>과 <code>version</code> 클라이언트가 전송되고 동일한 문 증가 <code>version</code>와 일치합니다. MongoDB는 <code>version</code> 1에서 만든 두 가지 업데이트로 필터와 업데이트가 적용되며 <code>version</code> 1에서 제품을 정확히 찾을 수 있습니다. 다른 변경은 아무것도, 그리고 서비스 대답 409 Conflict, 이는 클라이언트가 제품을 다시 읽고 사용자 결정하자. 두 번째 쿼리는 존재하지 않는 제품에서 apart를 호출하는 것을 말한다 (404). 409은 <code>errorCode</code>를 운반하므로 클라이언트는 메시지 (<a href="#/exception-filters#machine-readable-error-codes">Machine-readable error codes</a>)를 파싱하지 않고 중복 SKU에서 알려 드릴 수 있습니다.</p>
<p>이 낙관적인 통화: 사용자가 양식을 보면 잠겨 있지 않습니다. Mongoose의 <code>optimisticConcurrency</code> 스키마 옵션은 <code>save()</code>에만 동일하며 문서를 읽고 두 라운드 여행에서 그것을 작성합니다. 조건 업데이트는 하나가 필요합니다. 테스트는 끝에서 동일한 버전의 10 업데이트를 한 번에 보내고 정확히 하나의 적용을 확인합니다. <a href="#/tutorials/mongodb-crud-api#test-it">↗ test</a></p>
<h2 id="paginate-filter-and-sort-the-list">Paginate, 필터 및 목록을 정렬합니다.</h2>
<p><code>GET /products</code>은 카탈로그의 페이지를 반환, 기본 페이지 크기와 모자와, 그래서 요청은 전체 컬렉션을 읽습니다. 요청 스키마의 나머지 :</p>
<pre data-lang='typescript title="src/products/products.schemas"'><code>// ...

// The cursor is opaque to the client, but it's client input all the same: it's
// decoded and validated like the rest of the query, before it reaches a filter.
const cursor = z
  .base64url()
  .max(200)
  .transform((value, ctx) =&gt; {
    try {
      return JSON.parse(Buffer.from(value, 'base64url').toString('utf8')) as unknown;
    } catch {
      ctx.addIssue({ code: 'custom', message: 'Invalid cursor' });
      return z.NEVER;
    }
  })
  // The sort value (a price, or a creation time in milliseconds) and the _id of the page's last product.
  // Bounded: 1e300 is a number, but not a date MongoDB can compare with.
  .pipe(z.tuple([z.number().int().min(0).max(8.64e15), objectId]));

// Strict: an unknown or misspelled parameter is a 400, not an unfiltered list.
export const listProductsQuerySchema = z.strictObject({
  category: category.optional(),
  minPrice: z.coerce.number().int().min(0).optional(),
  maxPrice: z.coerce.number().int().min(0).optional(),
  inStock: z.stringbool().optional(),
  // Only the sorts that have an index: see the schema.
  sort: z.enum(['-createdAt', 'price', '-price']).default('-createdAt'),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  cursor: cursor.optional(),
});
export type ListProductsQuery = z.infer&lt;typeof listProductsQuerySchema&gt;;</code></pre>
<p><strong>cursor</strong>와 목록 페이지, 페이지와 건너뛰기(). 건너뛰기(<code>n</code>)는 <code>n</code> 제품을 돌려보내기 전에, 그래서 깊은 페이지가 느리게 되고, 누군가가 페이지 1을 읽는 동안 생성한 제품, 그래서 페이지 2는 제품을 반복합니다. 페이지의 마지막 제품 이름을 딴 다음 페이지는 그 후 시작한다. 클라이언트는 각 페이지의 <code>nextCursor</code>를 커서로 전달하고, <code>null</code>일 때 중지합니다.</p>
<ul>
<li><strong>정렬은 흰색 목록입니다.</strong> 각 허용된 종류는 해당 필드에 인덱스를 가지고 있으며, <code>category</code>을 필터링된 리스트에 들어서서면 MongoDB는 페이지가 깊어지는 인덱스 항목의 한 페이지를 읽습니다. 다른 모든 분야에 대한 정렬은 먼저 반품하기 전에 모든 일치하는 제품을 읽고 분류 할 것입니다. 정렬을 추가하려면 인덱스를 먼저 추가하십시오.</li>
<li>모든 종류의 <code>_id</code>로 끝납니다. 많은 제품은 가격을 공유하고, 타이 브레이커없이 주문은 정의되지 않습니다. 그래서 페이지는 반복하거나 하나를 건너뛸 수 있습니다. <code>_id</code>은 독특하고, 그래서 가격과 <code>_id</code>은 전체 주문이며, 커서는 모두 보유합니다.</li>
<li><strong>커서는 클라이언트 입력입니다.</strong> base64url-encoded JSON이며, 클라이언트가 자체를 전송하는 것을 멈추지 않습니다. schema dedes 및 검증, 그래서 가격이 400이다 연산자 객체와 기술 커서.</li>
<li><strong>쿼리 schema는 엄격합니다.</strong> <code>z.strictObject()</code>은 매개 변수를 선언하지 않습니다, 그래서 misspelled <code>?catgory=mice</code>는 400 오히려 필터링 카탈로그보다. Node adapter의 쿼리 파서는 <code>category[$ne]</code>라는 매개 변수로 <code>?category[$ne]=x</code>를 유지하며 동일한 이유를 거부합니다. <code>qs</code>와 같은 배열 객체를 구축하는 파서가 문자열 스키마가 거부하는 객체가 될 것입니다.</li>
</ul>
<p>서비스의 <code>list()</code>은 필터와 정렬에 쿼리를 켭니다.</p>
<pre data-lang='typescript title="src/products/products.service"'><code>import type { Model, QueryFilter } from 'mongoose';
import { Product, type ProductDocument } from './product.schema.js';
import type { CreateProductDto, ListProductsQuery, UpdateProductDto } from './products.schemas.js';

export interface ProductPage {
  items: ProductDocument[];
  /** Pass it back as \`cursor\` for the next page; \`null\` on the last one. */
  nextCursor: string | null;
}

// Each sort orders by _id last, so products with the same price keep a fixed order.
const sorts = {
  '-createdAt': { field: 'createdAt', direction: -1 },
  price: { field: 'price', direction: 1 },
  '-price': { field: 'price', direction: -1 },
} as const satisfies Record&lt;ListProductsQuery['sort'], unknown&gt;;

@Injectable()
export class ProductsService implements OnModuleInit {
  // ...

  async list({ category, minPrice, maxPrice, inStock, sort, limit, cursor }: ListProductsQuery): Promise&lt;ProductPage&gt; {
    const { field, direction } = sorts[sort];
    // Built field by field from validated values: no request object is ever spread into a filter.
    const filter: QueryFilter&lt;Product&gt; = {};
    if (category !== undefined) {
      filter.category = category;
    }
    if (minPrice !== undefined || maxPrice !== undefined) {
      filter.price = { $gte: minPrice ?? 0, $lte: maxPrice ?? Number.MAX_SAFE_INTEGER };
    }
    if (inStock !== undefined) {
      filter.stock = inStock ? { $gt: 0 } : 0;
    }
    if (cursor) {
      // The products after the cursor in sort order: a later sort value, or the same one and a later _id.
      const [lastValue, lastId] = cursor;
      const value = field === 'createdAt' ? new Date(lastValue) : lastValue;
      const after = direction === 1 ? '$gt' : '$lt';
      filter.$and = [
        { [field]: { [direction === 1 ? '$gte' : '$lte']: value } },
        { $or: [{ [field]: { [after]: value } }, { _id: { [after]: lastId } }] },
      ];
    }

    // One more than a page: if it comes back, there's a next page.
    const found = await this.productModel
      .find(filter)
      .sort({ [field]: direction, _id: direction })
      .limit(limit + 1);
    const items = found.slice(0, limit);
    const last = items.at(-1);
    const nextCursor =
      found.length &gt; limit &amp;&amp; last
        ? Buffer.from(JSON.stringify([+last[field], last.id])).toString('base64url')
        : null;
    return { items, nextCursor };
  }
}</code></pre>
<p><code>sort=-price</code>의 커서의 상태는 "낮은 가격, 또는 동일한 가격 및 낮은 <code>_id</code>"을 읽습니다. 가격은 외부 <code>$lte</code>는 MongoDB가 커서에서 인덱스 스캔을 시작합니다. <code>explain()</code>의 <code>?category=mice&amp;sort=-price&amp;limit=5</code>의 나중에 페이지에 <code>category_1_price_1__id_1</code> 인덱스, <code>SORT</code> 단계, 그리고 6 문서 검사: 페이지, 그리고 <code>list()</code>에 대한 하나의 추가 제품 다음 페이지.</p>
<p>컨트롤러는 5 개의 경로를 서비스로 맵, 매개 변수에 스키마와 함께합니다.</p>
<pre data-lang='typescript title="src/products/products.controller"'><code>import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post, Query } from '@nestjs/common';
import {
  createProductSchema,
  listProductsQuerySchema,
  objectId,
  updateProductSchema,
  type CreateProductDto,
  type ListProductsQuery,
  type UpdateProductDto,
} from './products.schemas.js';
import { ProductsService } from './products.service.js';

const productId = { schema: objectId };

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  list(@Query({ schema: listProductsQuerySchema }) query: ListProductsQuery) {
    return this.productsService.list(query);
  }

  @Get(':id')
  findOne(@Param('id', productId) id: string) {
    return this.productsService.findOne(id);
  }

  @Post()
  create(@Body({ schema: createProductSchema }) dto: CreateProductDto) {
    return this.productsService.create(dto);
  }

  @Patch(':id')
  update(@Param('id', productId) id: string, @Body({ schema: updateProductSchema }) dto: UpdateProductDto) {
    return this.productsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', productId) id: string) {
    return this.productsService.remove(id);
  }
}</code></pre>
<p><code>POST</code>는 <code>201 Created</code>를 기본적으로 제공하며 <code>DELETE</code>는 <code>204 No Content</code>를 설정하며, 반환하지 않습니다. 제품 모듈은 모델, 컨트롤러 및 서비스를 등록합니다.</p>
<pre data-lang='typescript title="src/products/products.module"'><code>import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Product, ProductSchema } from './product.schema.js';
import { ProductsController } from './products.controller.js';
import { ProductsService } from './products.service.js';

@Module({
  imports: [MongooseModule.forFeature([{ name: Product.name, schema: ProductSchema }])],
  controllers: [ProductsController],
  providers: [ProductsService],
})
export class ProductsModule {}</code></pre>
<p><code>MongooseModule.forFeature()</code>는 <code>MongooseModule.forRootAsync()</code>가 루트 모듈에 열거한 연결에 모델을 등록하고 <code>@InjectModel(Product.name)</code>로 주입할 수 있습니다.</p>
<h2 id="answer-409-for-duplicate-keys">중복 키에 대한 답변 409</h2>
<p>삽입 또는 업데이트가 두 개의 제품을 동일한 SKU를 제공 할 때 MongoDB는 <code>code</code>가 <code>11000</code> 인 <code>MongoServerError</code>과 함께 거부합니다. Nest는 오류가 없다는 것을 알고 있지 않습니다. 클라이언트는 500을 얻고, 그것이 행동 할 수없는 것을 말해줍니다. 기존 데이터와 충돌, 409, 예외 필터는 한 번에 모든 수집에 대해 말할 수 있습니다. <a href="#/exception-filters#inheritance">↗ exception filter</a></p>
<pre data-lang='typescript title="src/common/duplicate-key.filter"'><code>import { ConflictException, Catch, type ArgumentsHost } from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';
import { mongo } from 'mongoose';

const DUPLICATE_KEY = 11000;

/** A unique index refused the write: a 409 that names the field, rather than a 500. */
@Catch(mongo.MongoServerError)
export class DuplicateKeyFilter extends BaseExceptionFilter {
  catch(error: mongo.MongoServerError, host: ArgumentsHost) {
    if (error.code !== DUPLICATE_KEY) {
      // Any other database error is still a 500, and logged as one.
      return super.catch(error, host);
    }
    // keyValue holds the values the index refused, e.g. { sku: 'KB-001' }.
    const fields = Object.keys(error.keyValue ?? {});
    const message = \`This \${fields.join(', ') || 'key'} is already taken\`;
    super.catch(new ConflictException(message, { errorCode: 'DUPLICATE_KEY' }), host);
  }
}</code></pre>
<ul>
<li>그것은 Mongoose의 자신의 사본의 <code>MongoServerError</code>를 잡습니다 드라이버, <code>mongo</code> <code>mongoose</code>에서, 그래서 클래스는 하나의 Mongoose 던지기입니다.</li>
<li>다른 서버 오류가 <code>BaseExceptionFilter</code>로 이동, 이는 500 답변과 필터없이 로그,. MongoDB에서 아무것도에 대한 409에 응답 필터는 실제 실패를 숨길 것이다.</li>
<li>이 메시지는 <code>keyValue</code>을 보유하지 않는 필드를 명명합니다. 이 값은 1 일 echo를 1 일 echo가 아닌 메시지입니다.</li>
</ul>
<p>루트 모듈은 <code>APP_FILTER</code>, 나중에 섹션에서 그것을 등록합니다.</p>
<blockquote>
<p>삽입 전에 체크를 힌트는 "이 SKU가 찍은 것입니까?"와 같은 인덱스를 대체하지 않습니다. 두 요청은 삽입 전에 체크를 모두 할 수 있으며 두 삽입 모두 성공합니다. 최종 테스트는 10번 동일한 SKU로 한 번에 생성합니다. 인덱스는 한 번씩 봅니다.</p>
</blockquote>
<h2 id="add-health-checks">상태 검사를 추가합니다.</h2>
<p>컨테이너 플랫폼은 두 가지 질문을합니다. 과정이 살아 있으며 지금 요청을 할 수 있습니다. <a href="#/reliability/terminus">@nestjs/terminus</a> 모두 답변, Mongoose의 지표를 가지고, <code>@nestjs/mongoose</code>가 열거 된 연결 (다른 데이터베이스 표시기를 참조하십시오) : <a href="#/reliability/terminus#other-database-indicators">↗ Other database indicators</a></p>
<pre data-lang='typescript title="src/health/health.controller"'><code>import { Controller, Get } from '@nestjs/common';
import { HealthCheck, HealthCheckService, MongooseHealthIndicator } from '@nestjs/terminus';

@Controller('health')
export class HealthController {
  constructor(
    private readonly health: HealthCheckService,
    private readonly mongoose: MongooseHealthIndicator,
  ) {}

  @Get('live')
  @HealthCheck()
  live() {
    return this.health.check([]);
  }

  @Get('ready')
  @HealthCheck()
  ready() {
    return this.health.check([() =&gt; this.mongoose.pingCheck('mongodb').withTimeout('1s')]);
  }
}</code></pre>
<p>건강 모듈은 <code>HealthCheckService</code> 및 <code>MongooseHealthIndicator</code>를 제공하는 Terminus를 가져옵니다.</p>
<pre data-lang='typescript title="src/health/health.module"'><code>import { Module } from '@nestjs/common';
import { TerminusModule } from '@nestjs/terminus';
import { HealthController } from './health.controller.js';

@Module({
  imports: [TerminusModule],
  controllers: [HealthController],
})
export class HealthModule {}</code></pre>
<p>liveness check는 데이터베이스를 볼 수 없습니다. 재시작이 수리되지 않았습니다. readiness check는 MongoDB가 1초 이내에 ping을 대답하지 않을 때 실패하고, 플랫폼은 다시 통과할 때까지 인스턴스에 트래픽을 전송 중지합니다.</p>
<h2 id="assemble-the-application">애플리케이션을 조립</h2>
<p>루트 모듈은 구성에서 URI와 연결을 열고, 검증 파이프 및 모든 경로에 대한 필터를 등록:</p>
<pre data-lang='typescript title="src/app.module"'><code>import { Module, StandardSchemaValidationPipe } from '@nestjs/common';
import { APP_FILTER, APP_PIPE } from '@nestjs/core';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { createObserveModule } from '@nestjs/observe';
import { DuplicateKeyFilter } from './common/duplicate-key.filter.js';
import { envSchema, type Env } from './config.js';
import { HealthModule } from './health/health.module.js';
import { ProductsModule } from './products/products.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // First, so it shuts down last and still sends what the other modules did.
    ObserveModule.forRoot({
      // Empty until \`npx @nestjs/observe link\` writes the key pair into .env: the SDK then sends nothing.
      appKey: process.env.OBSERVE_APP_KEY ?? '',
      appSecret: process.env.OBSERVE_APP_SECRET ?? '',
      serviceId: 'products-api',
    }),
    ConfigModule.forRoot({ isGlobal: true, validationSchema: envSchema }),
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService&lt;Env, true&gt;) =&gt; ({
        uri: config.get('MONGODB_URI', { infer: true }),
        // How long a query waits for a reachable server before it fails (the driver's default is 30s).
        serverSelectionTimeoutMS: 5_000,
        // Builds the schemas' indexes at startup. Production builds them in a release step instead.
        autoIndex: config.get('NODE_ENV', { infer: true }) !== 'production',
        // Every model waits for its collection and indexes before it's injected.
        waitForModelInit: true,
      }),
    }),
    ProductsModule,
    HealthModule,
  ],
  providers: [
    { provide: APP_PIPE, useClass: StandardSchemaValidationPipe },
    { provide: APP_FILTER, useClass: DuplicateKeyFilter },
  ],
})
export class AppModule {}</code></pre>
<ul>
<li><strong>forRootAsync()</strong>은 <code>ConfigService</code>에서 URI를 읽습니다. <code>ConfigModule</code>가 검증된 후, 애플리케이션이 종료될 때 연결을 닫습니다. (<a href="#/data/mongodb#async-configuration">Async configuration</a> 참조).</li>
<li><strong>serverSelectionTimeoutMS</strong>은 도달 가능한 MongoDB 서버의 작업이 얼마나 기다립니다. 드라이버의 기본 30 초, 정전 중 요청은 500 전에 긴 걸린다. 5, 그것은 5 후 500을 얻었다.</li>
<li><strong>autoIndex</strong>은 생산 제외, 릴리스 단계는 인덱스를 구축. <a href="#/tutorials/mongodb-crud-api#create-indexes-in-production">↗ a release step</a></li>
<li><strong>waitForModelInit</strong>은 수집을 생성하고 주입되기 전에 인덱스를 구축하는 <code>model.init()</code>를 위해 각 모델의 대기를 만듭니다. Mongoose는 배경에서 그들을 구축하지 않고 : 애플리케이션은 <code>sku</code>의 고유 한 인덱스 이전에 요청을 제공 할 수 있으며 수집이 이미 복제 SKU를 보유하고 있다면, 빌드는 로그 라인없이 실패하고 애플리케이션은 그 이후로 중복을받습니다. 이를 통해 실패한 빌드는 MongoDB 오류로 시작을 중지합니다. <code>@nestjs/mongoose</code> 12.0.2 이상이 필요합니다. ( 인덱스를 기다리십시오). <a href="#/data/mongodb#wait-for-indexes">↗ Wait for indexes</a></li>
<li>파이프 및 필터는 <code>main.ts</code>에서 호출하는 것보다 <code>AppModule</code>의 프로바이더이므로 <code>main.ts</code>없이 <code>AppModule</code>을 부팅하는 테스트는 너무 얻습니다.</li>
<li><code>ObserveModule</code>은 <code>imports</code>에서 먼저, SDK의 빠른 시작으로: 모듈은 역순으로 종료, 그래서 그것은 지속 중지, 다른 사람이 기록 된 것을 보낼 (잠금 해제 참조). <code>createObserveModule()</code>는 <code>ObserveInstrument</code>로 돌려 줄이며 <code>main.ts</code>는 Nest로 전달합니다. <a href="#/observability/sdk#quick-start">↗ SDK's quick start</a> <a href="#/observability/sdk#shutdown">↗ Shutdown</a></li>
<li><strong>키 쌍은 프로젝트를 연결 할 때까지 빈.</strong> SDK가 아무 것도 보내지 않고, 시작에서 이렇게 말합니다. npx @nestjs/observe 링크는 <code>OBSERVE_APP_KEY</code>와 OBSERVE _APP_SECRET를 <code>.env</code>로 작성하고, 시작 스크립트에 <code>--env-file .env</code>를 추가하므로 <code>AppModule</code> 이전에는 SDK가 (단말에서 링크 참조)를 읽을 때 환경이 가져오기되기 전에 있습니다. <a href="#/observability/sdk#linking-from-the-terminal">↗ 터미널에서 연결하기</a></li>
</ul>
<p><code>main.ts</code>은 Node 어댑터에 애플리케이션을 생성하고 API의 가장자리에 속한 것을 추가합니다. 어댑터, 응용 옵션, <code>instrument</code> 중, 세 번째 인수는 다음과 같습니다.</p>
<pre data-lang='typescript title="src/main.ts"'><code>import { ConsoleLogger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule, ObserveInstrument } from './app.module.js';
import type { Env } from './config.js';

const production = process.env.NODE_ENV === 'production';
const app = await NestFactory.create&lt;NestNodeApplication&gt;(AppModule, new NodeAdapter(), {
  instrument: ObserveInstrument,
  // One JSON object per line in production; readable text in development.
  logger: new ConsoleLogger({ json: production }),
});
app.useSecurityHeaders();
app.enableShutdownHooks();

const config = app.get&lt;ConfigService&lt;Env, true&gt;&gt;(ConfigService);
app.enableCors({ origin: config.get('CORS_ORIGINS', { infer: true }) });

const document = new DocumentBuilder().setTitle('Products API').setVersion('1.0').build();
SwaggerModule.setup('docs', app, () =&gt; SwaggerModule.createDocument(app, document));

await app.listen(config.get('PORT', { infer: true }));</code></pre>
<ul>
<li><code>production</code>의 JSON 로그. <code>ConsoleLogger</code>은 <code>NODE_ENV</code>가 <code>production</code>이고, 읽기 쉬운 텍스트가 아닌 줄당 하나의 JSON 객체를 작성합니다. <code>ConfigModule</code> 이전에 생성 된 것은 <code>.env</code>를 읽습니다. 따라서 플랫폼이 설정 한 프로세스 환경에서 <code>NODE_ENV</code>를 읽습니다 . <a href="#/application/logger#json-logging">↗ JSON logging</a></li>
<li><a href="#/security/helmet">보안 헤더</a>. <code>app.useSecurityHeaders()</code>는 헤더 <a href="https://helmetjs.github.io/">Helmet</a>을 보내, 기본적으로, 모든 응답에, 오류 포함 (보안 헤더 참조).</li>
<li><strong>폐쇄 걸이.</strong> <code>enableShutdownHooks()</code>은 <code>SIGTERM</code>에 가까운 애플리케이션을 만듭니다. 컨테이너 플랫폼은 모든 배포에 전송합니다. 서버는 연결에 동의하고 <code>@nestjs/mongoose</code>는 MongoDB 연결을 닫습니다.</li>
<li><strong>구성에서 CORS.</strong> 브라우저 <code>origin</code>는 <code>CORS_ORIGINS</code>이 아닌 허용되지 않습니다. <code>origin</code>없이 호출 된 <code>enableCors()</code>는 <code>Access-Control-Allow-Origin: *</code> (<a href="#/security/cors#default-allowed-origins">기본 허용 된 기원</a> 참조)과 모든 웹 사이트에 응답 할 것입니다.</li>
<li><strong>OpenAPI 문서.</strong> <a href="#/openapi/introduction">@nestjs/swagger</a>은 컨트롤러에서 그것을 구축하고 요청 기관, 쿼리 매개 변수 및 경로 매개 변수를 유효 (표준 Schema 참조) 동일한 Zod 스키마에서 수행. Swagger UI는 <code>http://localhost:3000/docs</code>, <code>http://localhost:3000/docs-json</code> 문서에 있습니다. <a href="#/openapi/introduction#standard-schema-zod-valibot">↗ Standard Schema</a></li>
</ul>
<p>OpenAPI 문서의 id 매개 변수, <code>objectId</code>에서:</p>
<pre data-lang="json"><code>{
  "name": "id",
  "required": true,
  "in": "path",
  "schema": {
    "type": "string",
    "pattern": "^[0-9a-f]{24}$"
  }
}</code></pre>
<h2 id="try-it">그것을 시도한다.</h2>
<p>애플리케이션을 시작:</p>
<pre data-lang="bash"><code>$ npm run start</code></pre>
<p>제품을 만듭니다. 응답에는 <code>id</code> 및 <code>version</code> 및 <code>_id</code> 또는 <code>__v</code>가 없습니다.</p>
<pre data-lang="bash"><code>$ curl localhost:3000/products --json '{"sku":"kb-001","name":"Mechanical keyboard","description":"Hot-swappable switches","category":"Keyboards","price":12900,"stock":5}'
{"sku":"KB-001","name":"Mechanical keyboard","description":"Hot-swappable switches","category":"keyboards","price":12900,"stock":5,"version":1,"createdAt":"2026-11-23T18:54:18.607Z","updatedAt":"2026-11-23T18:54:18.607Z","id":"6b048bda3718dc2b670713ac"}</code></pre>
<p>같은 SKU는 같은 SKU이며, 고유한 인덱스는 거부합니다. 연산자 주입과 같은 객체는 MongoDB에 도달하지 않을 것입니다.</p>
<pre data-lang="bash"><code>$ curl localhost:3000/products --json '{"sku":"KB-001","name":"Compact keyboard","category":"keyboards","price":8900,"stock":3}'
{"message":"This sku is already taken","error":"Conflict","statusCode":409,"errorCode":"DUPLICATE_KEY"}
$ curl localhost:3000/products --json '{"sku":"KB-002","name":{"$gt":""},"category":"keyboards","price":8900,"stock":3}'
{"message":["name: Invalid input: expected string, received object"],"error":"Bad Request","statusCode":400}</code></pre>
<p>변형 된 ID는 클라이언트의 실수이며, 아무것도 누락 된 제품과 일치하지 않는 한 잘 형성 된 것 :</p>
<pre data-lang="bash"><code>$ curl localhost:3000/products/not-an-id
{"message":["Invalid ObjectId"],"error":"Bad Request","statusCode":400}
$ curl localhost:3000/products/507f1f77bcf86cd799439011
{"message":"Product not found","error":"Not Found","statusCode":404}</code></pre>
<p>버전 1.에서 가격을 변경합니다. 동일한 버전 1에서 두 번째 변경, 먼저 볼 수없는 클라이언트, 거부, 그래서 연산자의 버전입니다:</p>
<pre data-lang="bash"><code>$ curl -X PATCH localhost:3000/products/6b048bda3718dc2b670713ac --json '{"price":13900,"version":1}'
{"sku":"KB-001","name":"Mechanical keyboard","description":"Hot-swappable switches","category":"keyboards","price":13900,"stock":5,"version":2,"createdAt":"2026-11-23T18:54:18.607Z","updatedAt":"2026-11-23T18:54:29.338Z","id":"6b048bda3718dc2b670713ac"}
$ curl -X PATCH localhost:3000/products/6b048bda3718dc2b670713ac --json '{"stock":4,"version":1}'
{"message":"Product has changed since version 1","error":"Conflict","statusCode":409,"errorCode":"VERSION_CONFLICT"}
$ curl -X PATCH localhost:3000/products/6b048bda3718dc2b670713ac --json '{"stock":4,"version":{"$gte":0}}'
{"message":["version: Invalid input: expected number, received object"],"error":"Bad Request","statusCode":400}</code></pre>
<p>4 개의 마우스를 동일한 방법으로 추가, 두 개의 동일한 가격에, 그리고 페이지 가격을 통해, 두 번에. 두 번째 페이지는 커서를 시작 후, 마지막 제품 가격과 <code>_id</code>을 보유합니다. 필터 결합, 및 정렬 또는 매개 변수 schema 선언하지 않는 400 (<code>-g</code>는 패턴으로 브래킷을 읽는에서 컬을 중지):</p>
<pre data-lang="bash"><code>$ curl 'localhost:3000/products?category=mice&amp;sort=price&amp;limit=2'
{"items":[{"sku":"MS-001","name":"Wired mouse",...,"price":1900,"stock":12,...,"id":"6b048bef3718dc2b670713ae"},{"sku":"MS-002","name":"Wireless mouse",...,"price":2900,"stock":0,...,"id":"6b048bef3718dc2b670713af"}],"nextCursor":"WzI5MDAsIjZiMDQ4YmVmMzcxOGRjMmI2NzA3MTNhZiJd"}
$ curl 'localhost:3000/products?category=mice&amp;sort=price&amp;limit=2&amp;cursor=WzI5MDAsIjZiMDQ4YmVmMzcxOGRjMmI2NzA3MTNhZiJd'
{"items":[{"sku":"MS-003","name":"Vertical mouse",...,"price":2900,"stock":4,...,"id":"6b048bef3718dc2b670713b0"},{"sku":"MS-004","name":"Trackball",...,"price":4900,"stock":2,...,"id":"6b048bfc3718dc2b670713b1"}],"nextCursor":null}
$ curl 'localhost:3000/products?category=mice&amp;inStock=true&amp;maxPrice=3000'
{"items":[{"sku":"MS-003","name":"Vertical mouse",...,"price":2900,"stock":4,...},{"sku":"MS-001","name":"Wired mouse",...,"price":1900,"stock":12,...}],"nextCursor":null}
$ curl 'localhost:3000/products?sort=stock'
{"message":["sort: Invalid option: expected one of \\"-createdAt\\"|\\"price\\"|\\"-price\\""],"error":"Bad Request","statusCode":400}
$ curl -g 'localhost:3000/products?category[$ne]=mice'
{"message":["Unrecognized key: \\"category[$ne]\\""],"error":"Bad Request","statusCode":400}</code></pre>
<p>제품을 삭제합니다. 두 번째 삭제는 아무것도 찾을 수 없습니다.</p>
<pre data-lang="bash"><code>$ curl -i -X DELETE localhost:3000/products/6b048bda3718dc2b670713ac
HTTP/1.1 204 No Content
...
$ curl -X DELETE localhost:3000/products/6b048bda3718dc2b670713ac
{"message":"Product not found","error":"Not Found","statusCode":404}</code></pre>
<p>MongoDB가 응답을 중지 할 때, 읽음 체크는 1 초 시간 내에 실패합니다.</p>
<pre data-lang="bash"><code>$ curl localhost:3000/health/ready
{"status":"ok","info":{"mongodb":{"responseTime":5,"status":"up"}},"error":{},"details":{"mongodb":{"responseTime":5,"status":"up"}}}
$ docker pause catalog-db
$ curl -i localhost:3000/health/ready
HTTP/1.1 503 Service Unavailable
...
{"status":"error","info":{},"error":{"mongodb":{"message":"timeout of 1000ms exceeded","responseTime":1001,"status":"down"}},"details":{"mongodb":{"message":"timeout of 1000ms exceeded","responseTime":1001,"status":"down"}}}
$ curl localhost:3000/health/live
{"status":"ok","info":{},"error":{},"details":{}}
$ docker unpause catalog-db</code></pre>
<h2 id="test-it">테스트</h2>
<p>여기에서 중요한 것은 concurrency에 관한 보증이므로, 테스트는 실제 MongoDB 서버에서 실행되며, Node 어댑터가 제공된 <code>app.inject()</code>와 concurrent 요청을 보내서 서버가 듣는 것은 없습니다. 그들은 실제 <code>AppModule</code>을 하나의 변경으로 부팅 : 연결은 테스트 파일의 데이터베이스에 하나와 교체, <code>createTestApp()</code>을 empties 먼저:</p>
<pre data-lang='typescript title="test/test-app.ts"'><code>import { getConnectionToken } from '@nestjs/mongoose';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { Test } from '@nestjs/testing';
import { createConnection } from 'mongoose';
import { AppModule } from '../src/app.module.js';

/**
 * The real AppModule, on a database of its own: \`&lt;database in TEST_MONGODB_URI&gt;_&lt;name&gt;\`,
 * emptied first. Each test file passes its own name, so files run in parallel.
 */
export async function createTestApp(name: string): Promise&lt;NestNodeApplication&gt; {
  const server = await createConnection(process.env.TEST_MONGODB_URI!).asPromise();
  const connection = server.useDb(\`\${server.name}_\${name}\`);
  await connection.dropDatabase();

  const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
    .overrideProvider(getConnectionToken())
    .useValue(connection)
    .compile();
  const app = moduleRef.createNestApplication&lt;NestNodeApplication&gt;(new NodeAdapter());
  // Closing the application closes the connection too.
  return app.init();
}</code></pre>
<p><code>useDb()</code>은 첫 번째 연결 풀을 공유하고 애플리케이션을 닫습니다. 각 파일이 자체 데이터베이스를 가지고 있기 때문에, Vitest는 병렬에 파일을 실행할 수 있습니다. 테스트 구성은 애플리케이션을 제공합니다. 그것은 시작에서 검증; URI는 결코 사용되지 않습니다 :</p>
<pre data-lang='typescript title="vitest.config.e2e.ts"'><code>import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    root: './',
    include: ['test/**/*.e2e-spec.ts'],
    env: {
      // Validated at startup; the tests replace the connection with their own.
      MONGODB_URI: 'mongodb://unused-in-tests',
    },
  },
});</code></pre>
<p>첫 번째 파일은 CRUD 노선을 다루고 그들은 거부하는 것을:</p>
<pre data-lang='typescript title="test/products.e2e-spec"'><code>import type { NestNodeApplication } from '@nestjs/platform-node';
import { createTestApp } from './test-app.js';

const url = process.env.TEST_MONGODB_URI;

describe.skipIf(!url)('Products API (e2e)', () =&gt; {
  let app: NestNodeApplication;

  beforeAll(async () =&gt; {
    app = await createTestApp('products');
  });
  afterAll(() =&gt; app.close());

  const keyboard = {
    sku: 'kb-001',
    name: 'Mechanical keyboard',
    description: 'Hot-swappable switches',
    category: 'Keyboards',
    price: 12900,
    stock: 5,
  };

  async function create(payload: object) {
    const res = await app.inject({ method: 'POST', url: '/products', payload });
    expect(res.statusCode).toBe(201);
    return res.json&lt;{ id: string; version: number }&gt;();
  }

  it('creates, reads, updates and deletes a product, with \`id\` and no \`_id\` or \`__v\`', async () =&gt; {
    const created = await create(keyboard);
    expect(created).toMatchObject({ sku: 'KB-001', category: 'keyboards', version: 1 });
    expect(created).not.toHaveProperty('_id');
    expect(created).not.toHaveProperty('__v');

    const found = await app.inject({ method: 'GET', url: \`/products/\${created.id}\` });
    expect(found.json()).toEqual(created);

    const updated = await app.inject({
      method: 'PATCH',
      url: \`/products/\${created.id}\`,
      payload: { price: 13900, version: 1 },
    });
    expect(updated.statusCode).toBe(200);
    // Only the price changed: the fields the client didn't send are untouched.
    expect(updated.json()).toMatchObject({ ...created, price: 13900, version: 2, updatedAt: expect.any(String) });

    expect((await app.inject({ method: 'DELETE', url: \`/products/\${created.id}\` })).statusCode).toBe(204);
    expect((await app.inject({ method: 'GET', url: \`/products/\${created.id}\` })).statusCode).toBe(404);
  });

  it('answers 400 for a malformed id and 404 for an unknown one', async () =&gt; {
    for (const method of ['GET', 'PATCH', 'DELETE'] as const) {
      const res = await app.inject({ method, url: '/products/not-an-id', payload: { stock: 1, version: 1 } });
      expect(res.statusCode).toBe(400);
    }
    const unknown = await app.inject({ method: 'GET', url: '/products/507f1f77bcf86cd799439011' });
    expect(unknown.statusCode).toBe(404);
    const unknownUpdate = await app.inject({
      method: 'PATCH',
      url: '/products/507f1f77bcf86cd799439011',
      payload: { stock: 1, version: 1 },
    });
    expect(unknownUpdate.statusCode).toBe(404);
  });

  it('answers 409 for a duplicate SKU, in any letter case, on create and on update', async () =&gt; {
    await create({ ...keyboard, sku: 'MS-001', name: 'Mouse' });
    const duplicate = await app.inject({ method: 'POST', url: '/products', payload: { ...keyboard, sku: 'ms-001' } });
    expect(duplicate.statusCode).toBe(409);
    expect(duplicate.json()).toMatchObject({ errorCode: 'DUPLICATE_KEY' });

    const other = await create({ ...keyboard, sku: 'MS-002', name: 'Mouse 2' });
    const renamed = await app.inject({
      method: 'PATCH',
      url: \`/products/\${other.id}\`,
      payload: { sku: 'MS-001', version: other.version },
    });
    expect(renamed.statusCode).toBe(409);
  });

  it('refuses query operators wherever a value is expected', async () =&gt; {
    const { id } = await create({ ...keyboard, sku: 'OP-001' });
    const attempts = [
      { method: 'POST', url: '/products', payload: { ...keyboard, sku: 'OP-002', name: { $gt: '' } } },
      // A version of { $gte: 0 } would match any version, and skip the stale-write check.
      { method: 'PATCH', url: \`/products/\${id}\`, payload: { stock: 0, version: { $gte: 0 } } },
      { method: 'GET', url: '/products?category[$ne]=keyboards' },
      { method: 'GET', url: '/products?category=a&amp;category=b' },
      { method: 'GET', url: \`/products?cursor=\${encode([{ $gt: 0 }, id])}\` },
      { method: 'GET', url: \`/products?cursor=\${encode([1e300, id])}\` },
      { method: 'GET', url: '/products?sort=stock' },
    ] as const;
    for (const attempt of attempts) {
      expect((await app.inject(attempt)).statusCode).toBe(400);
    }
    const product = await app.inject({ method: 'GET', url: \`/products/\${id}\` });
    expect(product.json()).toMatchObject({ name: 'Mechanical keyboard', stock: 5, version: 1 });
  });

  it('refuses an update with nothing to update, or with a null field', async () =&gt; {
    const { id } = await create({ ...keyboard, sku: 'NU-001' });
    for (const payload of [{ version: 1 }, { name: null, version: 1 }, { price: 19.99, version: 1 }]) {
      expect((await app.inject({ method: 'PATCH', url: \`/products/\${id}\`, payload })).statusCode).toBe(400);
    }
  });

  it('pages through a filtered list in every sort, without repeating or skipping a product', async () =&gt; {
    // Twelve mice at four prices: ties that only the _id tiebreaker orders.
    const ids = new Set&lt;string&gt;();
    for (let i = 0; i &lt; 12; i++) {
      const { id } = await create({ sku: \`PG-\${i}\`, name: \`Mouse \${i}\`, category: 'mice', price: 1000 + (i % 4) * 500, stock: i % 3 });
      ids.add(id);
    }

    type Item = { id: string; price: number; createdAt: string };
    for (const [sort, key, sign] of [['-createdAt', 'createdAt', -1], ['price', 'price', 1], ['-price', 'price', -1]] as const) {
      const seen: Item[] = [];
      let cursor: string | null = null;
      do {
        const res = await app.inject({
          method: 'GET',
          url: \`/products?category=mice&amp;sort=\${sort}&amp;limit=5\${cursor ? \`&amp;cursor=\${cursor}\` : ''}\`,
        });
        expect(res.statusCode).toBe(200);
        const page: { items: Item[]; nextCursor: string | null } = res.json();
        seen.push(...page.items);
        cursor = page.nextCursor;
      } while (cursor);

      expect(seen.map((p) =&gt; p.id).sort()).toEqual([...ids].sort());
      expect(seen.every((p) =&gt; !('_id' in p))).toBe(true);
      const values = seen.map((p) =&gt; (key === 'price' ? p.price : Date.parse(p.createdAt)));
      expect(values).toEqual([...values].sort((a, b) =&gt; sign * (a - b)));
    }

    const inStock = await app.inject({ method: 'GET', url: '/products?category=mice&amp;inStock=true&amp;maxPrice=1500' });
    const items = inStock.json&lt;{ items: { price: number; stock: number }[] }&gt;().items;
    expect(items.length).toBeGreaterThan(0);
    expect(items.every((p) =&gt; p.stock &gt; 0 &amp;&amp; p.price &lt;= 1500)).toBe(true);
  });
});

function encode(value: unknown) {
  return Buffer.from(JSON.stringify(value)).toString('base64url');
}</code></pre>
<p>두 번째 파일은 동시 쓰기를 보냅니다. 같은 버전에서 만든 10 업데이트는 정확히 하나의 변경을 생성해야하며 10은 동일한 SKU로 정확히 하나의 제품을 만듭니다.</p>
<pre data-lang='typescript title="test/concurrency.e2e-spec"'><code>import type { NestNodeApplication } from '@nestjs/platform-node';
import { createTestApp } from './test-app.js';

const url = process.env.TEST_MONGODB_URI;

describe.skipIf(!url)('Concurrent writes (e2e)', () =&gt; {
  let app: NestNodeApplication;

  beforeAll(async () =&gt; {
    app = await createTestApp('concurrency');
  });
  afterAll(() =&gt; app.close());

  it('applies one of ten concurrent updates of the same version, and refuses the rest', async () =&gt; {
    const created = await app.inject({
      method: 'POST',
      url: '/products',
      payload: { sku: 'RACE-1', name: 'Desk mat', category: 'desk', price: 2500, stock: 10 },
    });
    const { id } = created.json&lt;{ id: string }&gt;();

    // Ten clients read version 1, and each sets a stock of its own.
    const results = await Promise.all(
      Array.from({ length: 10 }, (_, i) =&gt;
        app.inject({ method: 'PATCH', url: \`/products/\${id}\`, payload: { stock: i, version: 1 } }),
      ),
    );

    const statuses = results.map((res) =&gt; res.statusCode);
    expect(statuses.sort()).toEqual([200, ...Array(9).fill(409)]);
    const winner = results.find((res) =&gt; res.statusCode === 200)!.json&lt;{ stock: number }&gt;();
    const product = (await app.inject({ method: 'GET', url: \`/products/\${id}\` })).json();
    expect(product).toMatchObject({ version: 2, stock: winner.stock });
  });

  it('creates one of ten concurrent products with the same SKU', async () =&gt; {
    const results = await Promise.all(
      Array.from({ length: 10 }, (_, i) =&gt;
        app.inject({
          method: 'POST',
          url: '/products',
          payload: { sku: 'race-2', name: \`Lamp \${i}\`, category: 'desk', price: 4900, stock: 1 },
        }),
      ),
    );
    expect(results.map((res) =&gt; res.statusCode).sort()).toEqual([201, ...Array(9).fill(409)]);
  });
});</code></pre>
<p><code>package.json</code>에 스크립트를 추가:</p>
<pre data-lang="json"><code>"test:e2e": "vitest run --config ./vitest.config.e2e.ts"</code></pre>
<p>MongoDB 컨테이너에 대한 두 파일을 실행합니다. 그들의 데이터베이스는 URI의 이름을 따서 명명됩니다. <code>catalog_test_products</code>과 <code>catalog_test_concurrency</code> :</p>
<pre data-lang="bash"><code>$ TEST_MONGODB_URI=mongodb://localhost:27017/catalog_test npm run test:e2e

 Test Files  2 passed (2)
      Tests  8 passed (8)</code></pre>
<p><code>findOneAndUpdate()</code>의 필터에서 <code>version</code>을 <code>update()</code>에 제거하고 첫 번째 통화 테스트가 실패합니다. 모든 10 업데이트가 성공하면 각 결과를 1 이전에 기록합니다. <code>_id</code>의 커서의 상태에서 <code>list()</code>를 드롭하고, 질 테스트는 실패합니다 : 페이지 경계에서 가격을 공유하는 제품은 건너 뛰고 있습니다. <code>waitForModelInit</code>를 <code>AppModule</code>에서 제거하고 <code>onModuleInit()</code>은 여전히 Mongoose가 여전히 구축 된 동안 인덱스를 확인할 수 있습니다. 애플리케이션은 시작을 거부하고, 두 파일 모두 첫 번째 테스트 전에 실패합니다.</p>
<h2 id="create-indexes-in-production">생산에 인덱스 생성</h2>
<p>인덱스를 구축 전체 수집을 읽고, 모든 다른 요청을 느리게합니다. Mongoose의 문서는 noDE_ENV가 생산될 때, <code>AppModule</code>가 생산하는 그 이유를 위해 프로덕션에서 <code>autoIndex</code>를 돌리는 것을 권합니다. 릴리스 단계는 대신 인덱스를 구축, 한 번 릴리스 당, 새 버전 시작 전에:</p>
<pre data-lang='typescript title="src/create-indexes.ts"'><code>import { createConnection } from 'mongoose';
import { envSchema } from './config.js';
import { Product, ProductSchema } from './products/product.schema.js';

// A release step: builds the indexes the schemas declare, before the new version starts.
const { MONGODB_URI } = envSchema.parse(process.env);
const connection = await createConnection(MONGODB_URI, { autoIndex: false }).asPromise();
try {
  // Creates the missing indexes and changes nothing else: unlike syncIndexes(), it never drops one.
  await connection.model(Product.name, ProductSchema).createIndexes();
  console.log('Indexes of products:', (await connection.collection('products').indexes()).map((index) =&gt; index.name));
} finally {
  await connection.close();
}</code></pre>
<p><code>AppModule</code>이 생성되지 않고 시작하지 않고도 일반 Mongoose 스크립트입니다. <code>createIndexes()</code>는 누락 된 인덱스를 추가합니다. <code>syncIndexes()</code>는 또한 이유를 위해 손으로 추가 한 것을 포함하여 하나의 스키마를 선언하지 않습니다.</p>
<p><code>package.json</code>에 스크립트를 추가합니다. <code>--env-file-if-exists</code> (Node.js 22.9 이상)는 개발중인 <code>.env</code>를 읽고 플랫폼이 환경을 설정하는 것은 아무것도 변경합니다.</p>
<pre data-lang="json"><code>"db:indexes": "node --env-file-if-exists=.env dist/create-indexes.js"</code></pre>
<p>릴리스 단계가 실행되기 전에 생산 시작을 거부, 오히려 고유 한 인덱스없이 중복 SKU를 허용하지 않는 ( 스택 추적은 단축):</p>
<pre data-lang="bash"><code>$ npm run build
$ NODE_ENV=production npm run start:prod
...
Error: Missing indexes on products: [{"sku":1},{"createdAt":-1,"_id":-1},{"price":1,"_id":1},{"category":1,"createdAt":-1,"_id":-1},{"category":1,"price":1,"_id":1}]. Run npm run db:indexes.</code></pre>
<p>릴리스 단계 후, 그것은 시작, 그리고 JSON에 로그:</p>
<pre data-lang="bash"><code>$ npm run db:indexes
Indexes of products: [
  '_id_',
  'sku_1',
  'createdAt_-1__id_-1',
  'price_1__id_1',
  'category_1_createdAt_-1__id_-1',
  'category_1_price_1__id_1'
]
$ NODE_ENV=production npm run start:prod
...
{"level":"log","pid":2641,"timestamp":1795460206229,"message":"Nest application successfully started","context":"NestApplication"}</code></pre>
<h2 id="production-checklist">생산 체크리스트</h2>
<ul>
<li><code>NODE_ENV</code>을 <code>production</code>로 설정하고 <code>npm run build</code> 및 <code>npm run db:indexes</code>을 릴리스 단계로 실행합니다. 새 버전이 시작되기 전에. 큰 컬렉션에 새로운 인덱스는 빌드하는 동안 걸립니다: 쿼리가 필요한 릴리스 전에 자체의 릴리스에 추가.</li>
<li>MongoDB를 복제 세트로 실행하여 관리된 MongoDB 서비스로 실행합니다. 단일 서버는 실패의 단일 지점이며,이 API가 필요하지 않은 다중 문서 트랜잭션은 복제 세트가 필요합니다. 관리 서비스 <code>mongodb+srv://</code> URI는 구성의 체크를 전달합니다.</li>
<li><code>readWrite</code>의 데이터베이스 사용자를 데이터베이스에 만 해당하고 플랫폼의 비밀 저장소에 대한 자격 증명을 작성하여 실행중인 <code>MONGODB_URI</code>로 주입하거나 <code>.env</code> 파일을 갖는 데 사용됩니다.</li>
<li><code>CORS_ORIGINS</code>을 웹 앱의 기원으로 설정하면 계획과 경로가 없거나 브라우저가 API를 호출하지 않으면 빈 상태로 남깁니다.</li>
<li>상태 검사에서 플랫폼의 조사를 포인트: <code>/health/live</code>의 생동감, <code>/health/ready</code>의 읽음. MongoDB가 시작될 때, <code>@nestjs/mongoose</code>는 9번, 3초 출발, 각 시도 대기 <code>serverSelectionTimeoutMS</code>, 그리고 시작된 후 대략 70 초 동안 오류가 있는 프로세스 출구를 해제합니다.</li>
<li>플랫폼의 로그 드라이버와 stdout에서 JSON 로그를 수집합니다.</li>
<li>스키마 뒤에 필터에 도달하는 모든 값, 모든 새로운 경로, 커서 및 헤더에: 그것은 연산자 주입을 유지 하는 것 이다.</li>
<li>프로젝트의 <strong>API Keys</strong> 페이지에서 자체 관찰 키 쌍을 생산하십시오. <code>OBSERVE_APP_KEY</code> 및 <code>OBSERVE_APP_SECRET</code> 플랫폼의 환경 : <code>start:prod</code>는 <code>.env</code>을로드하지 않습니다. <a href="#/observability/overview">NestJS Observe</a>는 경로 당 지연 및 실패율과 모든 요청을 기록하고, MongoDB 쿼리와 함께, 그 ran 그 방법 아래 ran, 그들의 값 제거 (<a href="#/observability/sdk#database-queries-and-outbound-http">데이터베이스 쿼리 및 아웃 바운드 HTTP</a> 참조). 인덱스를 잃어버린 목록 쿼리는 사용자가 불평하기 전에 느린 경로로 보여줍니다.</li>
</ul>
<h2 id="whats-next">다음의 설명입니다.</h2>
<ul>
<li>JWT 액세스 및 재생 토큰으로 로그인하고 로그인하십시오. 각 제품을 소유자에게 제공합니다. JWT 인증으로 REST API를 구축하면이 것을 단계별로 API에 로그인합니다. <a href="#/tutorials/rest-api-jwt-authentication">↗ Build a REST API with JWT authentication</a></li>
<li>카탈로그를 편집 할 수 있는 결정 : 권한, 전자 상거래 자습서 직원을위한 것입니다. <a href="#/security/authorization">↗ 인가</a> <a href="#/tutorials/ecommerce-backend#let-staff-manage-the-catalog">↗ e-commerce tutorial</a></li>
<li>빠른 클라이언트가 API를 호출 할 수 있는 제한 : 제한 속도. <a href="#/security/rate-limiting">↗ 요청 빈도 제한</a></li>
<li><code>toJSON</code> 대신 스키마와 연결되는 연결 응답: <a href="#/application/serialization#schema-based-serialization">Schema 기반 serialization</a>.</li>
<li>모노오스의 더 많은 Nest에서 하위 문서에서 여러 데이터베이스에 이르기까지: <a href="#/data/mongodb">MongoDB</a>.</li>
</ul>
`,
  en: `<p>Build a CRUD REST API with Node.js and MongoDB in TypeScript, with NestJS and Mongoose: validated input, pagination, and updates that are never lost.</p>
<p>The API manages a product catalog: create a product, list the catalog page by page, read one, change some of its fields, delete it. Most of that is short. This tutorial spends its time on the parts that usually go wrong: a malformed id that becomes a 500, a duplicate SKU that does the same, a query operator smuggled into a filter, a list that repeats or skips products between pages, and two people who edit the same product at once and overwrite each other.</p>
<p>By the end, the API will:</p>
<ul>
<li>Store products in MongoDB through <a href="#/data/mongodb"><code>@nestjs/mongoose</code></a>, with <code>id</code> instead of <code>_id</code> and <code>__v</code> in every response.</li>
<li>Validate every request body, query string and route parameter with <a href="https://zod.dev/">Zod</a> schemas, which also refuse query operators such as <code>$gt</code> wherever a value is expected.</li>
<li>Answer 400 for a malformed ObjectId, 404 for an unknown one, and 409 for a duplicate SKU.</li>
<li>Update only the fields a request sends, and refuse an update made from a stale copy, with a version number.</li>
<li>Page through the catalog with a cursor, filtered by category, price and stock, in one of the sorts it has an index for.</li>
<li>Refuse to start when its configuration is invalid, or when the unique index it relies on is missing or can't be built.</li>
<li>Send security headers, accept browser requests only from the origins you list, describe itself in an OpenAPI document, answer health checks, and write JSON logs in production.</li>
<li>Prove the concurrency guarantees in tests against a real MongoDB server.</li>
</ul>
<p>These are the endpoints, and the section that adds each one:</p>
<table>
<thead>
<tr>
<th>Endpoint</th>
<th>Section</th>
</tr>
</thead>
<tbody><tr>
<td><code>POST /products</code>, <code>GET /products/:id</code>, <code>PATCH /products/:id</code>, <code>DELETE /products/:id</code></td>
<td><a href="#/tutorials/mongodb-crud-api#build-the-crud-endpoints">Build the CRUD endpoints</a></td>
</tr>
<tr>
<td><code>GET /products</code></td>
<td><a href="#/tutorials/mongodb-crud-api#paginate-filter-and-sort-the-list">Paginate, filter and sort the list</a></td>
</tr>
<tr>
<td><code>GET /health/live</code>, <code>GET /health/ready</code></td>
<td><a href="#/tutorials/mongodb-crud-api#add-health-checks">Add health checks</a></td>
</tr>
<tr>
<td><code>GET /docs</code></td>
<td><a href="#/tutorials/mongodb-crud-api#assemble-the-application">Assemble the application</a></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Hint</strong> The finished application is on GitHub as <a href="https://github.com/nestjs/example-mongodb-crud-api">nestjs/example-mongodb-crud-api</a>, with its tests and a CI workflow.</p>
</blockquote>
<p>You need Node.js 22 or later, and Docker to run MongoDB locally. The API has no sign-in, so that the MongoDB parts stay in focus; <a href="#/tutorials/mongodb-crud-api#whats-next">What's next</a> links the tutorial that adds it.</p>
<h2 id="create-the-project">Create the project</h2>
<p>Create the project with the <a href="#/cli/overview">Nest CLI</a>. <code>--minimal</code> generates an application whose code is one file, which this tutorial replaces. It also installs the <a href="#/observability/sdk">NestJS Observe SDK</a>, <code>@nestjs/observe</code>, and wires it into that file; the application's own files keep it:</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new products-api --minimal
$ cd products-api</code></pre>
<p>Install the <a href="#/http/performance#node-adapter">Node adapter</a>, which runs Nest directly on <code>node:http</code>, Zod, <a href="#/application/configuration"><code>@nestjs/config</code></a>, Mongoose with <a href="#/data/mongodb"><code>@nestjs/mongoose</code></a>, and the packages for the OpenAPI document and the health checks. The Express adapter that the CLI installed is no longer needed:</p>
<pre data-lang="bash"><code>$ npm uninstall @nestjs/platform-express @types/express
$ npm i --save @nestjs/platform-node zod @nestjs/config @nestjs/mongoose mongoose @nestjs/swagger @nestjs/terminus
$ npm i --save-dev @nestjs/testing vitest vite</code></pre>
<p>Start MongoDB in a container:</p>
<pre data-lang="bash"><code>$ docker run -d --name catalog-db -p 27017:27017 mongo:8</code></pre>
<p>Add its URI to a <code>.env</code> file in the project's root directory. <code>ConfigModule</code> loads the file at startup:</p>
<pre data-lang="bash"><code>MONGODB_URI=mongodb://localhost:27017/catalog</code></pre>
<p>The configuration is a Zod schema. <code>ConfigModule</code> validates the environment against it at startup, and the application refuses to start when a variable is missing or malformed:</p>
<pre data-lang='typescript title="src/config.ts"'><code>import { z } from 'zod';

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().default(3000),
  // Not z.url(): a replica set's URI lists several hosts, which isn't a valid URL.
  MONGODB_URI: z.string().regex(/^mongodb(\\+srv)?:\\/\\/.+/, 'Expected a mongodb:// or mongodb+srv:// URI'),
  // The browser origins allowed to call the API, comma-separated. None by default.
  CORS_ORIGINS: z
    .string()
    .default('')
    .transform((value) =&gt; value.split(',').map((origin) =&gt; origin.trim()).filter(Boolean))
    .pipe(z.array(z.url())),
});

export type Env = z.infer&lt;typeof envSchema&gt;;</code></pre>
<p><code>MONGODB_URI</code> isn't checked with <code>z.url()</code>: a replica set's connection string lists its hosts separated by commas, as in <code>mongodb://db1:27017,db2:27017/catalog</code>, which <code>z.url()</code> refuses.</p>
<p>The application will have these files:</p>
<div class="file-tree">
<div class="item">src</div>
<div class="children">
<div class="item">common</div>
<div class="children">
<div class="item">duplicate-key.filter.ts</div>
</div>
<div class="item">health</div>
<div class="children">
<div class="item">health.controller.ts</div>
<div class="item">health.module.ts</div>
</div>
<div class="item">products</div>
<div class="children">
<div class="item">product.schema.ts</div>
<div class="item">products.controller.ts</div>
<div class="item">products.module.ts</div>
<div class="item">products.schemas.ts</div>
<div class="item">products.service.ts</div>
</div>
<div class="item">app.module.ts</div>
<div class="item">config.ts</div>
<div class="item">create-indexes.ts</div>
<div class="item">main.ts</div>
</div>
</div>
<h2 id="model-products-with-mongoose">Model products with Mongoose</h2>
<p>With Mongoose, a schema describes the documents of a collection, and a model reads and writes them. <code>@nestjs/mongoose</code> builds the schema from a class with decorators (see <a href="#/data/mongodb#model-injection">Model injection</a>):</p>
<pre data-lang='typescript title="src/products/product.schema"'><code>import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import type { HydratedDocument } from 'mongoose';

@Schema({
  timestamps: true, // createdAt and updatedAt, set by Mongoose on every write
  versionKey: false, // no __v: \`version\` below is the one clients see
  toJSON: {
    virtuals: true, // adds \`id\`, the ObjectId as a string
    transform: (_doc, ret: Record&lt;string, unknown&gt;) =&gt; {
      delete ret._id;
      return ret;
    },
  },
})
export class Product {
  @Prop({ required: true })
  sku: string;

  @Prop({ required: true })
  name: string;

  @Prop({ default: '' })
  description: string;

  @Prop({ required: true })
  category: string;

  // Money in integer cents: no floating-point rounding.
  @Prop({ required: true, min: 1 })
  price: number;

  @Prop({ required: true, min: 0 })
  stock: number;

  // Incremented by every update; a client sends back the one it read.
  @Prop({ required: true, default: 1 })
  version: number;

  createdAt: Date;
  updatedAt: Date;
}

export type ProductDocument = HydratedDocument&lt;Product&gt;;

export const ProductSchema = SchemaFactory.createForClass(Product);

// Two products can't share a SKU, however many requests race to create one.
ProductSchema.index({ sku: 1 }, { unique: true });
// One index per filter and sort the list allows, with _id last as the tiebreaker.
ProductSchema.index({ createdAt: -1, _id: -1 });
ProductSchema.index({ price: 1, _id: 1 });
ProductSchema.index({ category: 1, createdAt: -1, _id: -1 });
ProductSchema.index({ category: 1, price: 1, _id: 1 });</code></pre>
<ul>
<li><strong><code>id</code>, not <code>_id</code>.</strong> The <code>toJSON</code> options add the <code>id</code> virtual, the ObjectId as a 24-character string, and remove <code>_id</code>. Nest serializes a returned document with <code>JSON.stringify()</code>, which calls its <code>toJSON()</code>, so every response that contains a product has <code>id</code>.</li>
<li><strong>No <code>__v</code>.</strong> Mongoose's own version key only changes in <code>save()</code>, and by default only when an array changes. The API needs a version that changes on every update, in the same statement, so it keeps its own <code>version</code> field and turns <code>__v</code> off.</li>
<li><strong>Prices are integers, in cents.</strong> <code>19.99</code> can't be stored exactly as a floating-point number; <code>1999</code> can.</li>
<li><strong>The indexes are declared in the schema.</strong> The unique index on <code>sku</code> is what makes a duplicate SKU impossible: a check in your code can't, since two requests can both check before either writes. The other four serve the <a href="#/tutorials/mongodb-crud-api#paginate-filter-and-sort-the-list">list</a>. Mongoose builds them when the application starts, unless its <code>autoIndex</code> option is off, which is what production wants (see <a href="#/tutorials/mongodb-crud-api#create-indexes-in-production">Create indexes in production</a>).</li>
</ul>
<h2 id="validate-requests-with-zod">Validate requests with Zod</h2>
<p>Every value that comes from the client goes through a schema before it reaches Mongoose. The request schemas:</p>
<pre data-lang='typescript title="src/products/products.schemas"'><code>import { z } from 'zod';

// 24 hex characters: anything else would make Mongoose throw a CastError, a 500.
export const objectId = z.string().regex(/^[0-9a-f]{24}$/, 'Invalid ObjectId');

// Upper-cased, so \`kb-001\` and \`KB-001\` are the same SKU to the unique index.
const sku = z
  .string()
  .trim()
  .regex(/^[A-Za-z0-9-]{3,32}$/, 'Expected 3 to 32 letters, digits or dashes')
  .toUpperCase();
const name = z.string().trim().min(1).max(200);
const description = z.string().max(5_000);
const category = z.string().trim().toLowerCase().min(1).max(50);
// In cents: 1999 is 19.99.
const price = z.number().int().positive().max(10_000_000);
const stock = z.number().int().min(0);

export const createProductSchema = z.object({
  sku,
  name,
  description: description.default(''),
  category,
  price,
  stock,
});
export type CreateProductDto = z.infer&lt;typeof createProductSchema&gt;;

// Every field optional, none nullable, plus the version the client read.
// Built from the field schemas: createProductSchema.partial() would keep
// the description's default, and clear it on every update.
export const updateProductSchema = z
  .object({ sku, name, description, category, price, stock })
  .partial()
  .extend({ version: z.number().int().positive() })
  .refine((dto) =&gt; Object.keys(dto).length &gt; 1, 'Nothing to update');
export type UpdateProductDto = z.infer&lt;typeof updateProductSchema&gt;;</code></pre>
<p><code>StandardSchemaValidationPipe</code>, registered globally later, validates every parameter that declares a <code>schema</code>, and passes the schema's output to the handler: trimmed strings, an upper-cased SKU, a lower-cased category, the description's default. Each schema's inferred type is the parameter's type, so there are no DTO classes (see <a href="#/application/validation#schema-based-validation">Schema-based validation</a>).</p>
<h3 id="validate-mongodb-objectids">Validate MongoDB ObjectIds</h3>
<p>Mongoose converts a route's id to an ObjectId when it builds the query, and when the string isn't one, it throws a <code>CastError</code>, which reaches the client as a 500 Internal Server Error: the server is broken, it says, when the request was. The <code>objectId</code> schema answers 400 Bad Request instead, before any query runs. A valid id that matches no product is a 404 Not Found: the request was fine, the product isn't there.</p>
<blockquote>
<p><strong>Hint</strong> <code>@nestjs/mongoose</code> also exports a <code>ParseObjectIdPipe</code> and an <code>IsObjectIdPipe</code>, which answer 400 for an invalid id too. The schema keeps every parameter on the same mechanism, and documents the id's pattern in the OpenAPI document.</p>
</blockquote>
<h3 id="refuse-nosql-operator-injection">Refuse NoSQL operator injection</h3>
<p>MongoDB queries are objects, and a JSON body can carry objects. If the body's <code>version</code> reached the update's filter as it came, a client could send this:</p>
<pre data-lang="json"><code>{ "stock": 0, "version": { "$gte": 0 } }</code></pre>
<p>The filter would match any version, and the check that prevents <a href="#/tutorials/mongodb-crud-api#prevent-lost-updates-with-a-version">lost updates</a> would let a stale write through. The schemas are the defense: <code>version</code> must be a number and <code>name</code> a string, so an object where a value belongs is a 400 before any query is built. Unknown properties, such as a top-level <code>$where</code>, are stripped by <code>z.object()</code> (see <a href="#/application/validation#unknown-properties">Unknown properties</a>). And the service builds each filter itself, field by field, from validated values: it never hands a request body or query object to Mongoose.</p>
<blockquote>
<p><strong>Hint</strong> Mongoose's <code>sanitizeFilter</code> option is a second line of defense: it wraps any object with a <code>$</code> key that appears in a filter in <code>$eq</code>, so it matches literally. Your own operators then need to be marked with <code>mongoose.trusted()</code>. With every value validated by a schema, this tutorial doesn't need it.</p>
</blockquote>
<h2 id="build-the-crud-endpoints">Build the CRUD endpoints</h2>
<p>The service does the reads and writes, with the model that <code>@InjectModel()</code> injects:</p>
<pre data-lang='typescript title="src/products/products.service"'><code>import { ConflictException, Injectable, NotFoundException, type OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import type { Model } from 'mongoose';
import { Product, type ProductDocument } from './product.schema.js';
import type { CreateProductDto, UpdateProductDto } from './products.schemas.js';

@Injectable()
export class ProductsService implements OnModuleInit {
  constructor(@InjectModel(Product.name) private readonly productModel: Model&lt;Product&gt;) {}

  async onModuleInit() {
    // In development and tests, the model arrives with its indexes built (waitForModelInit in AppModule).
    // With autoIndex off (production), a release step builds them: refuse to start if it didn't.
    const { toCreate } = await this.productModel.diffIndexes();
    if (toCreate.length &gt; 0) {
      throw new Error(\`Missing indexes on products: \${JSON.stringify(toCreate)}. Run npm run db:indexes.\`);
    }
  }

  create(dto: CreateProductDto): Promise&lt;ProductDocument&gt; {
    return this.productModel.create(dto);
  }

  async findOne(id: string): Promise&lt;ProductDocument&gt; {
    return (await this.productModel.findById(id)) ?? notFound();
  }

  async update(id: string, { version, ...changes }: UpdateProductDto): Promise&lt;ProductDocument&gt; {
    // One conditional statement: it matches only while the product is still at the
    // version the client read, and $set writes only the fields the client sent.
    const product = await this.productModel.findOneAndUpdate(
      { _id: id, version },
      { $set: changes, $inc: { version: 1 } },
      { returnDocument: 'after', runValidators: true },
    );
    if (product) {
      return product;
    }
    // Nothing matched: either there's no such product, or someone changed it first.
    if (!(await this.productModel.exists({ _id: id }))) {
      notFound();
    }
    throw new ConflictException(\`Product has changed since version \${version}\`, { errorCode: 'VERSION_CONFLICT' });
  }

  async remove(id: string): Promise&lt;void&gt; {
    const { deletedCount } = await this.productModel.deleteOne({ _id: id });
    if (deletedCount === 0) {
      notFound();
    }
  }

  // list() follows in the next section.
}

function notFound(): never {
  throw new NotFoundException('Product not found');
}</code></pre>
<ul>
<li><strong><code>onModuleInit()</code> checks the indexes.</strong> <code>diffIndexes()</code> compares the schema's indexes with the collection's, and the application refuses to start if one is missing. It matters in production, where Mongoose builds no index and <a href="#/tutorials/mongodb-crud-api#create-indexes-in-production">a release step</a> does. Elsewhere, Mongoose has already built them by the time the service is created, since the connection's <code>waitForModelInit</code> option waits for the build (see <a href="#/tutorials/mongodb-crud-api#assemble-the-application">Assemble the application</a>).</li>
<li><strong><code>findOne()</code> answers 404</strong> when <code>findById()</code> finds nothing. The id was already validated, so this is the "valid but unknown" case.</li>
<li><strong><code>remove()</code> checks <code>deletedCount</code></strong>, from the same statement that deletes, rather than reading the product first.</li>
</ul>
<h3 id="update-only-the-fields-the-client-sent">Update only the fields the client sent</h3>
<p><code>update()</code> sends one <code>findOneAndUpdate()</code> with <code>$set</code>. Zod leaves out the fields the client didn't send, so <code>$set</code> writes the fields it did send and no other: a <code>PATCH</code> that changes the price leaves the name, the description and the stock as they are, however they changed in the meantime. Three things would break that:</p>
<ul>
<li><strong>Saving a whole document.</strong> Reading the product, merging the body into it and calling <code>save()</code> or <code>replaceOne()</code> writes back every field it read, including those another request changed since.</li>
<li><strong>A default in the update schema.</strong> <code>createProductSchema.partial()</code> would keep <code>description</code>'s <code>.default('')</code>, and clear the description on every <code>PATCH</code> that doesn't send one.</li>
<li><strong>A nested object in <code>$set</code>.</strong> <code>$set</code> replaces a field's whole value: for a <code>dimensions</code> object, a <code>PATCH</code> with only its <code>width</code> would remove its <code>height</code>. Set one property of a nested object with a dotted path, <code>'dimensions.width'</code>.</li>
</ul>
<p>A <code>null</code> field is a 400 rather than a stored <code>null</code>, and so is an update with nothing to update. <code>runValidators: true</code> makes Mongoose apply the schema's own rules, such as <code>min: 0</code> on <code>stock</code>, to updates too; without it, it checks them only on <code>create()</code> and <code>save()</code>.</p>
<h3 id="prevent-lost-updates-with-a-version">Prevent lost updates with a version</h3>
<p>Ada and Bob both open the keyboard's edit form, at version 1. Ada changes the price; a minute later, Bob saves the copy he still has. Without a version, both requests succeed, and if Bob's form sends every field, Ada's price is gone. So every update says which version it was made from. The update's filter matches the product's <code>_id</code> and the <code>version</code> the client sent, and the same statement increments <code>version</code>. MongoDB applies the filter and the update to a document atomically, so of two updates made from version 1, exactly one finds the product at version 1. The other changes nothing, and the service answers 409 Conflict, which tells the client to read the product again and let the user decide. A second query tells that case apart from a product that doesn't exist (404). The 409 carries an <code>errorCode</code>, so a client can tell it from a duplicate SKU without parsing the message (see <a href="#/exception-filters#machine-readable-error-codes">Machine-readable error codes</a>).</p>
<p>This is optimistic concurrency: nothing is locked while a user looks at a form. Mongoose's <code>optimisticConcurrency</code> schema option does the same for <code>save()</code> only, which reads the document and then writes it, in two round trips; the conditional update needs one. The <a href="#/tutorials/mongodb-crud-api#test-it">test</a> at the end sends ten updates of the same version at once, and checks that exactly one is applied.</p>
<h2 id="paginate-filter-and-sort-the-list">Paginate, filter and sort the list</h2>
<p><code>GET /products</code> returns a page of the catalog, with a default page size and a cap, so no request reads the whole collection. The rest of the request schemas:</p>
<pre data-lang='typescript title="src/products/products.schemas"'><code>// ...

// The cursor is opaque to the client, but it's client input all the same: it's
// decoded and validated like the rest of the query, before it reaches a filter.
const cursor = z
  .base64url()
  .max(200)
  .transform((value, ctx) =&gt; {
    try {
      return JSON.parse(Buffer.from(value, 'base64url').toString('utf8')) as unknown;
    } catch {
      ctx.addIssue({ code: 'custom', message: 'Invalid cursor' });
      return z.NEVER;
    }
  })
  // The sort value (a price, or a creation time in milliseconds) and the _id of the page's last product.
  // Bounded: 1e300 is a number, but not a date MongoDB can compare with.
  .pipe(z.tuple([z.number().int().min(0).max(8.64e15), objectId]));

// Strict: an unknown or misspelled parameter is a 400, not an unfiltered list.
export const listProductsQuerySchema = z.strictObject({
  category: category.optional(),
  minPrice: z.coerce.number().int().min(0).optional(),
  maxPrice: z.coerce.number().int().min(0).optional(),
  inStock: z.stringbool().optional(),
  // Only the sorts that have an index: see the schema.
  sort: z.enum(['-createdAt', 'price', '-price']).default('-createdAt'),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  cursor: cursor.optional(),
});
export type ListProductsQuery = z.infer&lt;typeof listProductsQuerySchema&gt;;</code></pre>
<p>The list pages with a <strong>cursor</strong>, not with <code>page</code> and <code>skip()</code>. <code>skip(n)</code> walks past <code>n</code> products before it returns any, so deep pages get slower, and a product created while someone reads page 1 shifts every later one, so page 2 repeats a product. A cursor names the last product of the page, and the next page starts after it. The client passes each page's <code>nextCursor</code> back as <code>cursor</code>, and stops when it's <code>null</code>.</p>
<ul>
<li><strong>The sort is a whitelist.</strong> Each allowed sort has an index on its field, and one with <code>category</code> in front for a filtered list, so MongoDB reads one page of index entries however deep the page is. A sort on any other field would read and sort every matching product before returning the first. To add a sort, add its index first.</li>
<li><strong>Every sort ends with <code>_id</code>.</strong> Many products share a price, and without a tiebreaker their order isn't defined, so a page could repeat or skip one. <code>_id</code> is unique, so price and <code>_id</code> together are a total order, and the cursor holds both.</li>
<li><strong>The cursor is client input.</strong> It's base64url-encoded JSON, and nothing stops a client from sending its own. The schema decodes and validates it, so a crafted cursor with an operator object where the price belongs is a 400.</li>
<li><strong>The query schema is strict.</strong> <code>z.strictObject()</code> refuses parameters it doesn't declare, so a misspelled <code>?catgory=mice</code> is a 400 rather than an unfiltered catalog. The Node adapter's query parser keeps <code>?category[$ne]=x</code> as a parameter named <code>category[$ne]</code>, refused for the same reason; with a parser that builds nested objects, such as <code>qs</code>, it would be an object, which the string schema refuses.</li>
</ul>
<p>The service's <code>list()</code> turns the query into a filter and a sort:</p>
<pre data-lang='typescript title="src/products/products.service"'><code>import type { Model, QueryFilter } from 'mongoose';
import { Product, type ProductDocument } from './product.schema.js';
import type { CreateProductDto, ListProductsQuery, UpdateProductDto } from './products.schemas.js';

export interface ProductPage {
  items: ProductDocument[];
  /** Pass it back as \`cursor\` for the next page; \`null\` on the last one. */
  nextCursor: string | null;
}

// Each sort orders by _id last, so products with the same price keep a fixed order.
const sorts = {
  '-createdAt': { field: 'createdAt', direction: -1 },
  price: { field: 'price', direction: 1 },
  '-price': { field: 'price', direction: -1 },
} as const satisfies Record&lt;ListProductsQuery['sort'], unknown&gt;;

@Injectable()
export class ProductsService implements OnModuleInit {
  // ...

  async list({ category, minPrice, maxPrice, inStock, sort, limit, cursor }: ListProductsQuery): Promise&lt;ProductPage&gt; {
    const { field, direction } = sorts[sort];
    // Built field by field from validated values: no request object is ever spread into a filter.
    const filter: QueryFilter&lt;Product&gt; = {};
    if (category !== undefined) {
      filter.category = category;
    }
    if (minPrice !== undefined || maxPrice !== undefined) {
      filter.price = { $gte: minPrice ?? 0, $lte: maxPrice ?? Number.MAX_SAFE_INTEGER };
    }
    if (inStock !== undefined) {
      filter.stock = inStock ? { $gt: 0 } : 0;
    }
    if (cursor) {
      // The products after the cursor in sort order: a later sort value, or the same one and a later _id.
      const [lastValue, lastId] = cursor;
      const value = field === 'createdAt' ? new Date(lastValue) : lastValue;
      const after = direction === 1 ? '$gt' : '$lt';
      filter.$and = [
        { [field]: { [direction === 1 ? '$gte' : '$lte']: value } },
        { $or: [{ [field]: { [after]: value } }, { _id: { [after]: lastId } }] },
      ];
    }

    // One more than a page: if it comes back, there's a next page.
    const found = await this.productModel
      .find(filter)
      .sort({ [field]: direction, _id: direction })
      .limit(limit + 1);
    const items = found.slice(0, limit);
    const last = items.at(-1);
    const nextCursor =
      found.length &gt; limit &amp;&amp; last
        ? Buffer.from(JSON.stringify([+last[field], last.id])).toString('base64url')
        : null;
    return { items, nextCursor };
  }
}</code></pre>
<p>For <code>sort=-price</code>, the cursor's condition reads "a lower price, or the same price and a lower <code>_id</code>". The outer <code>$lte</code> on the price lets MongoDB start its index scan at the cursor. <code>explain()</code> on a later page of <code>?category=mice&amp;sort=-price&amp;limit=5</code> shows the <code>category_1_price_1__id_1</code> index, no <code>SORT</code> stage, and 6 documents examined: the page, and the one extra product that tells <code>list()</code> there's a next page.</p>
<p>The controller maps the five routes to the service, with the schemas on their parameters:</p>
<pre data-lang='typescript title="src/products/products.controller"'><code>import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post, Query } from '@nestjs/common';
import {
  createProductSchema,
  listProductsQuerySchema,
  objectId,
  updateProductSchema,
  type CreateProductDto,
  type ListProductsQuery,
  type UpdateProductDto,
} from './products.schemas.js';
import { ProductsService } from './products.service.js';

const productId = { schema: objectId };

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  list(@Query({ schema: listProductsQuerySchema }) query: ListProductsQuery) {
    return this.productsService.list(query);
  }

  @Get(':id')
  findOne(@Param('id', productId) id: string) {
    return this.productsService.findOne(id);
  }

  @Post()
  create(@Body({ schema: createProductSchema }) dto: CreateProductDto) {
    return this.productsService.create(dto);
  }

  @Patch(':id')
  update(@Param('id', productId) id: string, @Body({ schema: updateProductSchema }) dto: UpdateProductDto) {
    return this.productsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', productId) id: string) {
    return this.productsService.remove(id);
  }
}</code></pre>
<p><code>POST</code> answers <code>201 Created</code> by default, and <code>DELETE</code> sets <code>204 No Content</code>, since there's nothing to return. The products module registers the model, the controller and the service:</p>
<pre data-lang='typescript title="src/products/products.module"'><code>import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Product, ProductSchema } from './product.schema.js';
import { ProductsController } from './products.controller.js';
import { ProductsService } from './products.service.js';

@Module({
  imports: [MongooseModule.forFeature([{ name: Product.name, schema: ProductSchema }])],
  controllers: [ProductsController],
  providers: [ProductsService],
})
export class ProductsModule {}</code></pre>
<p><code>MongooseModule.forFeature()</code> registers the model on the connection that <code>MongooseModule.forRootAsync()</code> opens in the root module, and makes it injectable with <code>@InjectModel(Product.name)</code>.</p>
<h2 id="answer-409-for-duplicate-keys">Answer 409 for duplicate keys</h2>
<p>When an insert or an update would give two products the same SKU, MongoDB refuses it with a <code>MongoServerError</code> whose <code>code</code> is <code>11000</code>. Nest doesn't know that error, so the client gets a 500, which tells it nothing it can act on. It's a conflict with existing data, a 409, and an <a href="#/exception-filters#inheritance">exception filter</a> can say so for every collection at once:</p>
<pre data-lang='typescript title="src/common/duplicate-key.filter"'><code>import { ConflictException, Catch, type ArgumentsHost } from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';
import { mongo } from 'mongoose';

const DUPLICATE_KEY = 11000;

/** A unique index refused the write: a 409 that names the field, rather than a 500. */
@Catch(mongo.MongoServerError)
export class DuplicateKeyFilter extends BaseExceptionFilter {
  catch(error: mongo.MongoServerError, host: ArgumentsHost) {
    if (error.code !== DUPLICATE_KEY) {
      // Any other database error is still a 500, and logged as one.
      return super.catch(error, host);
    }
    // keyValue holds the values the index refused, e.g. { sku: 'KB-001' }.
    const fields = Object.keys(error.keyValue ?? {});
    const message = \`This \${fields.join(', ') || 'key'} is already taken\`;
    super.catch(new ConflictException(message, { errorCode: 'DUPLICATE_KEY' }), host);
  }
}</code></pre>
<ul>
<li><strong>It catches the <code>MongoServerError</code> of Mongoose's own copy of the driver</strong>, <code>mongo</code> from <code>mongoose</code>, so the class is the one Mongoose throws.</li>
<li><strong>Every other server error goes to <code>BaseExceptionFilter</code></strong>, which answers 500 and logs it, as without the filter. A filter that answered 409 for anything from MongoDB would hide real failures.</li>
<li><strong>The message names the field, not the value</strong>, which <code>keyValue</code> also holds: a message that echoes values would one day echo one it shouldn't.</li>
</ul>
<p>The root module registers it with <code>APP_FILTER</code>, in a later section.</p>
<blockquote>
<p><strong>Hint</strong> A check before the insert, such as "is this SKU taken?", doesn't replace the index. Two requests can both check before either inserts, and both inserts succeed. The test at the end sends ten creates with the same SKU at once: the index lets one through.</p>
</blockquote>
<h2 id="add-health-checks">Add health checks</h2>
<p>A container platform asks two questions: is the process alive, and can it serve requests right now. <a href="#/reliability/terminus"><code>@nestjs/terminus</code></a> answers both, and has an indicator for Mongoose, which pings the connection that <code>@nestjs/mongoose</code> opened (see <a href="#/reliability/terminus#other-database-indicators">Other database indicators</a>):</p>
<pre data-lang='typescript title="src/health/health.controller"'><code>import { Controller, Get } from '@nestjs/common';
import { HealthCheck, HealthCheckService, MongooseHealthIndicator } from '@nestjs/terminus';

@Controller('health')
export class HealthController {
  constructor(
    private readonly health: HealthCheckService,
    private readonly mongoose: MongooseHealthIndicator,
  ) {}

  @Get('live')
  @HealthCheck()
  live() {
    return this.health.check([]);
  }

  @Get('ready')
  @HealthCheck()
  ready() {
    return this.health.check([() =&gt; this.mongoose.pingCheck('mongodb').withTimeout('1s')]);
  }
}</code></pre>
<p>The health module imports Terminus, which provides <code>HealthCheckService</code> and <code>MongooseHealthIndicator</code>:</p>
<pre data-lang='typescript title="src/health/health.module"'><code>import { Module } from '@nestjs/common';
import { TerminusModule } from '@nestjs/terminus';
import { HealthController } from './health.controller.js';

@Module({
  imports: [TerminusModule],
  controllers: [HealthController],
})
export class HealthModule {}</code></pre>
<p>The liveness check doesn't look at the database: a restart wouldn't repair it. The readiness check fails when MongoDB doesn't answer the ping within one second, and the platform stops sending traffic to the instance until it passes again.</p>
<h2 id="assemble-the-application">Assemble the application</h2>
<p>The root module opens the connection with the URI from the configuration, and registers the validation pipe and the filter for every route:</p>
<pre data-lang='typescript title="src/app.module"'><code>import { Module, StandardSchemaValidationPipe } from '@nestjs/common';
import { APP_FILTER, APP_PIPE } from '@nestjs/core';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { createObserveModule } from '@nestjs/observe';
import { DuplicateKeyFilter } from './common/duplicate-key.filter.js';
import { envSchema, type Env } from './config.js';
import { HealthModule } from './health/health.module.js';
import { ProductsModule } from './products/products.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // First, so it shuts down last and still sends what the other modules did.
    ObserveModule.forRoot({
      // Empty until \`npx @nestjs/observe link\` writes the key pair into .env: the SDK then sends nothing.
      appKey: process.env.OBSERVE_APP_KEY ?? '',
      appSecret: process.env.OBSERVE_APP_SECRET ?? '',
      serviceId: 'products-api',
    }),
    ConfigModule.forRoot({ isGlobal: true, validationSchema: envSchema }),
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService&lt;Env, true&gt;) =&gt; ({
        uri: config.get('MONGODB_URI', { infer: true }),
        // How long a query waits for a reachable server before it fails (the driver's default is 30s).
        serverSelectionTimeoutMS: 5_000,
        // Builds the schemas' indexes at startup. Production builds them in a release step instead.
        autoIndex: config.get('NODE_ENV', { infer: true }) !== 'production',
        // Every model waits for its collection and indexes before it's injected.
        waitForModelInit: true,
      }),
    }),
    ProductsModule,
    HealthModule,
  ],
  providers: [
    { provide: APP_PIPE, useClass: StandardSchemaValidationPipe },
    { provide: APP_FILTER, useClass: DuplicateKeyFilter },
  ],
})
export class AppModule {}</code></pre>
<ul>
<li><strong><code>forRootAsync()</code></strong> reads the URI from <code>ConfigService</code>, after <code>ConfigModule</code> validated it, and closes the connection when the application shuts down (see <a href="#/data/mongodb#async-configuration">Async configuration</a>).</li>
<li><strong><code>serverSelectionTimeoutMS</code></strong> is how long an operation waits for a reachable MongoDB server. With the driver's default of 30 seconds, a request during an outage would hang that long before its 500; with five, it gets its 500 after five.</li>
<li><strong><code>autoIndex</code></strong> is on except in production, where <a href="#/tutorials/mongodb-crud-api#create-indexes-in-production">a release step</a> builds the indexes.</li>
<li><strong><code>waitForModelInit</code></strong> makes each model wait for <code>model.init()</code>, which creates the collection and builds the indexes, before it's injected. Without it, Mongoose builds them in the background: the application can serve requests before the unique index on <code>sku</code> exists, and if the collection already holds a duplicate SKU, the build fails without a log line and the application accepts duplicates from then on. With it, a failed build stops the startup with the MongoDB error. It needs <code>@nestjs/mongoose</code> 12.0.2 or later (see <a href="#/data/mongodb#wait-for-indexes">Wait for indexes</a>).</li>
<li><strong>The pipe and the filter are providers</strong> of <code>AppModule</code> rather than calls in <code>main.ts</code>, so the tests, which boot <code>AppModule</code> without <code>main.ts</code>, get them too.</li>
<li><strong><code>ObserveModule</code> comes first</strong> in <code>imports</code>, as the <a href="#/observability/sdk#quick-start">SDK's quick start</a> does: modules shut down in reverse order, so it stops last, and sends what the others recorded (see <a href="#/observability/sdk#shutdown">Shutdown</a>). <code>createObserveModule()</code> returns it with <code>ObserveInstrument</code>, which <code>main.ts</code> passes to Nest.</li>
<li><strong>The key pair is empty until you link the project.</strong> Without one, the SDK sends nothing, and says so at startup. <code>npx @nestjs/observe link</code> writes <code>OBSERVE_APP_KEY</code> and <code>OBSERVE_APP_SECRET</code> into <code>.env</code>, and adds <code>--env-file .env</code> to the <code>start</code> script, so they're in the environment before <code>AppModule</code> is imported, when the SDK reads them (see <a href="#/observability/sdk#linking-from-the-terminal">Linking from the terminal</a>).</li>
</ul>
<p><code>main.ts</code> creates the application on the Node adapter, and adds what belongs at the edge of any API. With an adapter, the application options, <code>instrument</code> among them, are the third argument:</p>
<pre data-lang='typescript title="src/main.ts"'><code>import { ConsoleLogger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule, ObserveInstrument } from './app.module.js';
import type { Env } from './config.js';

const production = process.env.NODE_ENV === 'production';
const app = await NestFactory.create&lt;NestNodeApplication&gt;(AppModule, new NodeAdapter(), {
  instrument: ObserveInstrument,
  // One JSON object per line in production; readable text in development.
  logger: new ConsoleLogger({ json: production }),
});
app.useSecurityHeaders();
app.enableShutdownHooks();

const config = app.get&lt;ConfigService&lt;Env, true&gt;&gt;(ConfigService);
app.enableCors({ origin: config.get('CORS_ORIGINS', { infer: true }) });

const document = new DocumentBuilder().setTitle('Products API').setVersion('1.0').build();
SwaggerModule.setup('docs', app, () =&gt; SwaggerModule.createDocument(app, document));

await app.listen(config.get('PORT', { infer: true }));</code></pre>
<ul>
<li><strong>JSON logs in production.</strong> <code>ConsoleLogger</code> writes one JSON object per line when <code>NODE_ENV</code> is <code>production</code>, and readable text otherwise (see <a href="#/application/logger#json-logging">JSON logging</a>). It's created before <code>ConfigModule</code> reads <code>.env</code>, so it reads <code>NODE_ENV</code> from the process environment, where your platform sets it.</li>
<li><strong>Security headers.</strong> <code>app.useSecurityHeaders()</code> sends the headers <a href="https://helmetjs.github.io/">Helmet</a> would, with its defaults, on every response, errors included (see <a href="#/security/helmet">Security headers</a>).</li>
<li><strong>Shutdown hooks.</strong> <code>enableShutdownHooks()</code> makes the application close on <code>SIGTERM</code>, which a container platform sends on every deploy: the server stops accepting connections, and <code>@nestjs/mongoose</code> closes the MongoDB connection.</li>
<li><strong>CORS from the configuration.</strong> No browser origin is allowed unless <code>CORS_ORIGINS</code> lists it. Called without an <code>origin</code>, <code>enableCors()</code> would answer every website with <code>Access-Control-Allow-Origin: *</code> (see <a href="#/security/cors#default-allowed-origins">Default allowed origins</a>).</li>
<li><strong>An OpenAPI document.</strong> <a href="#/openapi/introduction"><code>@nestjs/swagger</code></a> builds it from the controllers, and takes the request bodies, query parameters and route parameters from the same Zod schemas that validate them (see <a href="#/openapi/introduction#standard-schema-zod-valibot">Standard Schema</a>). Swagger UI is at <code>http://localhost:3000/docs</code>, and the document at <code>http://localhost:3000/docs-json</code>.</li>
</ul>
<p>The id parameter in the OpenAPI document, from <code>objectId</code>:</p>
<pre data-lang="json"><code>{
  "name": "id",
  "required": true,
  "in": "path",
  "schema": {
    "type": "string",
    "pattern": "^[0-9a-f]{24}$"
  }
}</code></pre>
<h2 id="try-it">Try it</h2>
<p>Start the application:</p>
<pre data-lang="bash"><code>$ npm run start</code></pre>
<p>Create a product. The response has <code>id</code> and <code>version</code>, and no <code>_id</code> or <code>__v</code>:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/products --json '{"sku":"kb-001","name":"Mechanical keyboard","description":"Hot-swappable switches","category":"Keyboards","price":12900,"stock":5}'
{"sku":"KB-001","name":"Mechanical keyboard","description":"Hot-swappable switches","category":"keyboards","price":12900,"stock":5,"version":1,"createdAt":"2026-11-23T18:54:18.607Z","updatedAt":"2026-11-23T18:54:18.607Z","id":"6b048bda3718dc2b670713ac"}</code></pre>
<p>The same SKU in lower case is the same SKU, and the unique index refuses it. A value that's an object, as an operator injection would send, never reaches MongoDB:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/products --json '{"sku":"KB-001","name":"Compact keyboard","category":"keyboards","price":8900,"stock":3}'
{"message":"This sku is already taken","error":"Conflict","statusCode":409,"errorCode":"DUPLICATE_KEY"}
$ curl localhost:3000/products --json '{"sku":"KB-002","name":{"$gt":""},"category":"keyboards","price":8900,"stock":3}'
{"message":["name: Invalid input: expected string, received object"],"error":"Bad Request","statusCode":400}</code></pre>
<p>A malformed id is the client's mistake, and a well-formed one that matches nothing is a missing product:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/products/not-an-id
{"message":["Invalid ObjectId"],"error":"Bad Request","statusCode":400}
$ curl localhost:3000/products/507f1f77bcf86cd799439011
{"message":"Product not found","error":"Not Found","statusCode":404}</code></pre>
<p>Change the price from version 1. A second change from the same version 1, by a client that didn't see the first, is refused, and so is a version that's an operator:</p>
<pre data-lang="bash"><code>$ curl -X PATCH localhost:3000/products/6b048bda3718dc2b670713ac --json '{"price":13900,"version":1}'
{"sku":"KB-001","name":"Mechanical keyboard","description":"Hot-swappable switches","category":"keyboards","price":13900,"stock":5,"version":2,"createdAt":"2026-11-23T18:54:18.607Z","updatedAt":"2026-11-23T18:54:29.338Z","id":"6b048bda3718dc2b670713ac"}
$ curl -X PATCH localhost:3000/products/6b048bda3718dc2b670713ac --json '{"stock":4,"version":1}'
{"message":"Product has changed since version 1","error":"Conflict","statusCode":409,"errorCode":"VERSION_CONFLICT"}
$ curl -X PATCH localhost:3000/products/6b048bda3718dc2b670713ac --json '{"stock":4,"version":{"$gte":0}}'
{"message":["version: Invalid input: expected number, received object"],"error":"Bad Request","statusCode":400}</code></pre>
<p>Add four mice the same way, two of them at the same price, and page through them by price, two at a time. The second page starts after the cursor, which holds the last product's price and <code>_id</code>. Filters combine, and a sort or a parameter the schema doesn't declare is a 400 (<code>-g</code> stops curl from reading the brackets as a pattern):</p>
<pre data-lang="bash"><code>$ curl 'localhost:3000/products?category=mice&amp;sort=price&amp;limit=2'
{"items":[{"sku":"MS-001","name":"Wired mouse",...,"price":1900,"stock":12,...,"id":"6b048bef3718dc2b670713ae"},{"sku":"MS-002","name":"Wireless mouse",...,"price":2900,"stock":0,...,"id":"6b048bef3718dc2b670713af"}],"nextCursor":"WzI5MDAsIjZiMDQ4YmVmMzcxOGRjMmI2NzA3MTNhZiJd"}
$ curl 'localhost:3000/products?category=mice&amp;sort=price&amp;limit=2&amp;cursor=WzI5MDAsIjZiMDQ4YmVmMzcxOGRjMmI2NzA3MTNhZiJd'
{"items":[{"sku":"MS-003","name":"Vertical mouse",...,"price":2900,"stock":4,...,"id":"6b048bef3718dc2b670713b0"},{"sku":"MS-004","name":"Trackball",...,"price":4900,"stock":2,...,"id":"6b048bfc3718dc2b670713b1"}],"nextCursor":null}
$ curl 'localhost:3000/products?category=mice&amp;inStock=true&amp;maxPrice=3000'
{"items":[{"sku":"MS-003","name":"Vertical mouse",...,"price":2900,"stock":4,...},{"sku":"MS-001","name":"Wired mouse",...,"price":1900,"stock":12,...}],"nextCursor":null}
$ curl 'localhost:3000/products?sort=stock'
{"message":["sort: Invalid option: expected one of \\"-createdAt\\"|\\"price\\"|\\"-price\\""],"error":"Bad Request","statusCode":400}
$ curl -g 'localhost:3000/products?category[$ne]=mice'
{"message":["Unrecognized key: \\"category[$ne]\\""],"error":"Bad Request","statusCode":400}</code></pre>
<p>Delete the product. A second delete finds nothing:</p>
<pre data-lang="bash"><code>$ curl -i -X DELETE localhost:3000/products/6b048bda3718dc2b670713ac
HTTP/1.1 204 No Content
...
$ curl -X DELETE localhost:3000/products/6b048bda3718dc2b670713ac
{"message":"Product not found","error":"Not Found","statusCode":404}</code></pre>
<p>When MongoDB stops answering, the readiness check fails within its one-second timeout, while the liveness check still passes:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/health/ready
{"status":"ok","info":{"mongodb":{"responseTime":5,"status":"up"}},"error":{},"details":{"mongodb":{"responseTime":5,"status":"up"}}}
$ docker pause catalog-db
$ curl -i localhost:3000/health/ready
HTTP/1.1 503 Service Unavailable
...
{"status":"error","info":{},"error":{"mongodb":{"message":"timeout of 1000ms exceeded","responseTime":1001,"status":"down"}},"details":{"mongodb":{"message":"timeout of 1000ms exceeded","responseTime":1001,"status":"down"}}}
$ curl localhost:3000/health/live
{"status":"ok","info":{},"error":{},"details":{}}
$ docker unpause catalog-db</code></pre>
<h2 id="test-it">Test it</h2>
<p>The guarantees that matter here are about concurrency, so the tests run against a real MongoDB server, and send concurrent requests with <code>app.inject()</code>, which the Node adapter provides, so no server has to listen. They boot the real <code>AppModule</code> with one change: the connection is replaced with one to a database of the test file's own, which <code>createTestApp()</code> empties first:</p>
<pre data-lang='typescript title="test/test-app.ts"'><code>import { getConnectionToken } from '@nestjs/mongoose';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { Test } from '@nestjs/testing';
import { createConnection } from 'mongoose';
import { AppModule } from '../src/app.module.js';

/**
 * The real AppModule, on a database of its own: \`&lt;database in TEST_MONGODB_URI&gt;_&lt;name&gt;\`,
 * emptied first. Each test file passes its own name, so files run in parallel.
 */
export async function createTestApp(name: string): Promise&lt;NestNodeApplication&gt; {
  const server = await createConnection(process.env.TEST_MONGODB_URI!).asPromise();
  const connection = server.useDb(\`\${server.name}_\${name}\`);
  await connection.dropDatabase();

  const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
    .overrideProvider(getConnectionToken())
    .useValue(connection)
    .compile();
  const app = moduleRef.createNestApplication&lt;NestNodeApplication&gt;(new NodeAdapter());
  // Closing the application closes the connection too.
  return app.init();
}</code></pre>
<p><code>useDb()</code> shares the first connection's pool, and closing the application closes both. Since each file has its own database, Vitest can run the files in parallel. The test configuration gives the application the environment it validates at startup; the URI is never used:</p>
<pre data-lang='typescript title="vitest.config.e2e.ts"'><code>import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    root: './',
    include: ['test/**/*.e2e-spec.ts'],
    env: {
      // Validated at startup; the tests replace the connection with their own.
      MONGODB_URI: 'mongodb://unused-in-tests',
    },
  },
});</code></pre>
<p>The first file covers the CRUD routes and what they refuse:</p>
<pre data-lang='typescript title="test/products.e2e-spec"'><code>import type { NestNodeApplication } from '@nestjs/platform-node';
import { createTestApp } from './test-app.js';

const url = process.env.TEST_MONGODB_URI;

describe.skipIf(!url)('Products API (e2e)', () =&gt; {
  let app: NestNodeApplication;

  beforeAll(async () =&gt; {
    app = await createTestApp('products');
  });
  afterAll(() =&gt; app.close());

  const keyboard = {
    sku: 'kb-001',
    name: 'Mechanical keyboard',
    description: 'Hot-swappable switches',
    category: 'Keyboards',
    price: 12900,
    stock: 5,
  };

  async function create(payload: object) {
    const res = await app.inject({ method: 'POST', url: '/products', payload });
    expect(res.statusCode).toBe(201);
    return res.json&lt;{ id: string; version: number }&gt;();
  }

  it('creates, reads, updates and deletes a product, with \`id\` and no \`_id\` or \`__v\`', async () =&gt; {
    const created = await create(keyboard);
    expect(created).toMatchObject({ sku: 'KB-001', category: 'keyboards', version: 1 });
    expect(created).not.toHaveProperty('_id');
    expect(created).not.toHaveProperty('__v');

    const found = await app.inject({ method: 'GET', url: \`/products/\${created.id}\` });
    expect(found.json()).toEqual(created);

    const updated = await app.inject({
      method: 'PATCH',
      url: \`/products/\${created.id}\`,
      payload: { price: 13900, version: 1 },
    });
    expect(updated.statusCode).toBe(200);
    // Only the price changed: the fields the client didn't send are untouched.
    expect(updated.json()).toMatchObject({ ...created, price: 13900, version: 2, updatedAt: expect.any(String) });

    expect((await app.inject({ method: 'DELETE', url: \`/products/\${created.id}\` })).statusCode).toBe(204);
    expect((await app.inject({ method: 'GET', url: \`/products/\${created.id}\` })).statusCode).toBe(404);
  });

  it('answers 400 for a malformed id and 404 for an unknown one', async () =&gt; {
    for (const method of ['GET', 'PATCH', 'DELETE'] as const) {
      const res = await app.inject({ method, url: '/products/not-an-id', payload: { stock: 1, version: 1 } });
      expect(res.statusCode).toBe(400);
    }
    const unknown = await app.inject({ method: 'GET', url: '/products/507f1f77bcf86cd799439011' });
    expect(unknown.statusCode).toBe(404);
    const unknownUpdate = await app.inject({
      method: 'PATCH',
      url: '/products/507f1f77bcf86cd799439011',
      payload: { stock: 1, version: 1 },
    });
    expect(unknownUpdate.statusCode).toBe(404);
  });

  it('answers 409 for a duplicate SKU, in any letter case, on create and on update', async () =&gt; {
    await create({ ...keyboard, sku: 'MS-001', name: 'Mouse' });
    const duplicate = await app.inject({ method: 'POST', url: '/products', payload: { ...keyboard, sku: 'ms-001' } });
    expect(duplicate.statusCode).toBe(409);
    expect(duplicate.json()).toMatchObject({ errorCode: 'DUPLICATE_KEY' });

    const other = await create({ ...keyboard, sku: 'MS-002', name: 'Mouse 2' });
    const renamed = await app.inject({
      method: 'PATCH',
      url: \`/products/\${other.id}\`,
      payload: { sku: 'MS-001', version: other.version },
    });
    expect(renamed.statusCode).toBe(409);
  });

  it('refuses query operators wherever a value is expected', async () =&gt; {
    const { id } = await create({ ...keyboard, sku: 'OP-001' });
    const attempts = [
      { method: 'POST', url: '/products', payload: { ...keyboard, sku: 'OP-002', name: { $gt: '' } } },
      // A version of { $gte: 0 } would match any version, and skip the stale-write check.
      { method: 'PATCH', url: \`/products/\${id}\`, payload: { stock: 0, version: { $gte: 0 } } },
      { method: 'GET', url: '/products?category[$ne]=keyboards' },
      { method: 'GET', url: '/products?category=a&amp;category=b' },
      { method: 'GET', url: \`/products?cursor=\${encode([{ $gt: 0 }, id])}\` },
      { method: 'GET', url: \`/products?cursor=\${encode([1e300, id])}\` },
      { method: 'GET', url: '/products?sort=stock' },
    ] as const;
    for (const attempt of attempts) {
      expect((await app.inject(attempt)).statusCode).toBe(400);
    }
    const product = await app.inject({ method: 'GET', url: \`/products/\${id}\` });
    expect(product.json()).toMatchObject({ name: 'Mechanical keyboard', stock: 5, version: 1 });
  });

  it('refuses an update with nothing to update, or with a null field', async () =&gt; {
    const { id } = await create({ ...keyboard, sku: 'NU-001' });
    for (const payload of [{ version: 1 }, { name: null, version: 1 }, { price: 19.99, version: 1 }]) {
      expect((await app.inject({ method: 'PATCH', url: \`/products/\${id}\`, payload })).statusCode).toBe(400);
    }
  });

  it('pages through a filtered list in every sort, without repeating or skipping a product', async () =&gt; {
    // Twelve mice at four prices: ties that only the _id tiebreaker orders.
    const ids = new Set&lt;string&gt;();
    for (let i = 0; i &lt; 12; i++) {
      const { id } = await create({ sku: \`PG-\${i}\`, name: \`Mouse \${i}\`, category: 'mice', price: 1000 + (i % 4) * 500, stock: i % 3 });
      ids.add(id);
    }

    type Item = { id: string; price: number; createdAt: string };
    for (const [sort, key, sign] of [['-createdAt', 'createdAt', -1], ['price', 'price', 1], ['-price', 'price', -1]] as const) {
      const seen: Item[] = [];
      let cursor: string | null = null;
      do {
        const res = await app.inject({
          method: 'GET',
          url: \`/products?category=mice&amp;sort=\${sort}&amp;limit=5\${cursor ? \`&amp;cursor=\${cursor}\` : ''}\`,
        });
        expect(res.statusCode).toBe(200);
        const page: { items: Item[]; nextCursor: string | null } = res.json();
        seen.push(...page.items);
        cursor = page.nextCursor;
      } while (cursor);

      expect(seen.map((p) =&gt; p.id).sort()).toEqual([...ids].sort());
      expect(seen.every((p) =&gt; !('_id' in p))).toBe(true);
      const values = seen.map((p) =&gt; (key === 'price' ? p.price : Date.parse(p.createdAt)));
      expect(values).toEqual([...values].sort((a, b) =&gt; sign * (a - b)));
    }

    const inStock = await app.inject({ method: 'GET', url: '/products?category=mice&amp;inStock=true&amp;maxPrice=1500' });
    const items = inStock.json&lt;{ items: { price: number; stock: number }[] }&gt;().items;
    expect(items.length).toBeGreaterThan(0);
    expect(items.every((p) =&gt; p.stock &gt; 0 &amp;&amp; p.price &lt;= 1500)).toBe(true);
  });
});

function encode(value: unknown) {
  return Buffer.from(JSON.stringify(value)).toString('base64url');
}</code></pre>
<p>The second file sends concurrent writes. Ten updates made from the same version must produce exactly one change, and ten creates with the same SKU exactly one product:</p>
<pre data-lang='typescript title="test/concurrency.e2e-spec"'><code>import type { NestNodeApplication } from '@nestjs/platform-node';
import { createTestApp } from './test-app.js';

const url = process.env.TEST_MONGODB_URI;

describe.skipIf(!url)('Concurrent writes (e2e)', () =&gt; {
  let app: NestNodeApplication;

  beforeAll(async () =&gt; {
    app = await createTestApp('concurrency');
  });
  afterAll(() =&gt; app.close());

  it('applies one of ten concurrent updates of the same version, and refuses the rest', async () =&gt; {
    const created = await app.inject({
      method: 'POST',
      url: '/products',
      payload: { sku: 'RACE-1', name: 'Desk mat', category: 'desk', price: 2500, stock: 10 },
    });
    const { id } = created.json&lt;{ id: string }&gt;();

    // Ten clients read version 1, and each sets a stock of its own.
    const results = await Promise.all(
      Array.from({ length: 10 }, (_, i) =&gt;
        app.inject({ method: 'PATCH', url: \`/products/\${id}\`, payload: { stock: i, version: 1 } }),
      ),
    );

    const statuses = results.map((res) =&gt; res.statusCode);
    expect(statuses.sort()).toEqual([200, ...Array(9).fill(409)]);
    const winner = results.find((res) =&gt; res.statusCode === 200)!.json&lt;{ stock: number }&gt;();
    const product = (await app.inject({ method: 'GET', url: \`/products/\${id}\` })).json();
    expect(product).toMatchObject({ version: 2, stock: winner.stock });
  });

  it('creates one of ten concurrent products with the same SKU', async () =&gt; {
    const results = await Promise.all(
      Array.from({ length: 10 }, (_, i) =&gt;
        app.inject({
          method: 'POST',
          url: '/products',
          payload: { sku: 'race-2', name: \`Lamp \${i}\`, category: 'desk', price: 4900, stock: 1 },
        }),
      ),
    );
    expect(results.map((res) =&gt; res.statusCode).sort()).toEqual([201, ...Array(9).fill(409)]);
  });
});</code></pre>
<p>Add a script to <code>package.json</code>:</p>
<pre data-lang="json"><code>"test:e2e": "vitest run --config ./vitest.config.e2e.ts"</code></pre>
<p>Run both files against the MongoDB container. Their databases are named after the URI's, here <code>catalog_test_products</code> and <code>catalog_test_concurrency</code>:</p>
<pre data-lang="bash"><code>$ TEST_MONGODB_URI=mongodb://localhost:27017/catalog_test npm run test:e2e

 Test Files  2 passed (2)
      Tests  8 passed (8)</code></pre>
<p>Remove <code>version</code> from the filter of <code>findOneAndUpdate()</code> in <code>update()</code>, and the first concurrency test fails: all ten updates succeed, each overwriting the one before. Drop the <code>_id</code> from the cursor's condition in <code>list()</code>, and the pagination test fails: products that share a price at a page boundary are skipped. Remove <code>waitForModelInit</code> from <code>AppModule</code>, and <code>onModuleInit()</code> can check the indexes while Mongoose is still building them: the application refuses to start, and both files fail before their first test.</p>
<h2 id="create-indexes-in-production">Create indexes in production</h2>
<p>Building an index reads the whole collection, and slows every other request while it runs. Mongoose's documentation recommends turning <code>autoIndex</code> off in production for that reason, which <code>AppModule</code> does when <code>NODE_ENV</code> is <code>production</code>. A release step builds the indexes instead, once per release, before the new version starts:</p>
<pre data-lang='typescript title="src/create-indexes.ts"'><code>import { createConnection } from 'mongoose';
import { envSchema } from './config.js';
import { Product, ProductSchema } from './products/product.schema.js';

// A release step: builds the indexes the schemas declare, before the new version starts.
const { MONGODB_URI } = envSchema.parse(process.env);
const connection = await createConnection(MONGODB_URI, { autoIndex: false }).asPromise();
try {
  // Creates the missing indexes and changes nothing else: unlike syncIndexes(), it never drops one.
  await connection.model(Product.name, ProductSchema).createIndexes();
  console.log('Indexes of products:', (await connection.collection('products').indexes()).map((index) =&gt; index.name));
} finally {
  await connection.close();
}</code></pre>
<p>It's a plain Mongoose script, since <code>AppModule</code> would refuse to start without the very indexes it creates. <code>createIndexes()</code> adds the missing indexes; <code>syncIndexes()</code> would also drop the ones the schema doesn't declare, including any added by hand for a reason.</p>
<p>Add a script to <code>package.json</code>. <code>--env-file-if-exists</code> (Node.js 22.9 or later) reads <code>.env</code> in development, and changes nothing where the platform sets the environment:</p>
<pre data-lang="json"><code>"db:indexes": "node --env-file-if-exists=.env dist/create-indexes.js"</code></pre>
<p>A production start before the release step refuses to run, rather than accept duplicate SKUs without a unique index (the stack trace is shortened):</p>
<pre data-lang="bash"><code>$ npm run build
$ NODE_ENV=production npm run start:prod
...
Error: Missing indexes on products: [{"sku":1},{"createdAt":-1,"_id":-1},{"price":1,"_id":1},{"category":1,"createdAt":-1,"_id":-1},{"category":1,"price":1,"_id":1}]. Run npm run db:indexes.</code></pre>
<p>After the release step, it starts, and logs in JSON:</p>
<pre data-lang="bash"><code>$ npm run db:indexes
Indexes of products: [
  '_id_',
  'sku_1',
  'createdAt_-1__id_-1',
  'price_1__id_1',
  'category_1_createdAt_-1__id_-1',
  'category_1_price_1__id_1'
]
$ NODE_ENV=production npm run start:prod
...
{"level":"log","pid":2641,"timestamp":1795460206229,"message":"Nest application successfully started","context":"NestApplication"}</code></pre>
<h2 id="production-checklist">Production checklist</h2>
<ul>
<li><strong>Set <code>NODE_ENV</code> to <code>production</code></strong>, and run <code>npm run build</code> and <code>npm run db:indexes</code> as a release step, before the new version starts. A new index on a large collection takes a while to build: add it in a release of its own before the release whose queries need it.</li>
<li><strong>Run MongoDB as a replica set</strong>, as any managed MongoDB service does. A single server is a single point of failure, and multi-document transactions, which this API doesn't need, require a replica set. The <code>mongodb+srv://</code> URI of a managed service passes the configuration's check.</li>
<li><strong>Create the application's database user with the <code>readWrite</code> role on its database only</strong>, and put its credentials in your platform's secret store, injected as <code>MONGODB_URI</code> at runtime, not in an image or a committed <code>.env</code> file.</li>
<li><strong>Set <code>CORS_ORIGINS</code> to your web app's origins</strong>, with their scheme and no path, or leave it empty if no browser calls the API.</li>
<li><strong>Point the platform's probes at the health checks</strong>: liveness at <code>/health/live</code>, readiness at <code>/health/ready</code>. If MongoDB is unreachable at startup, <code>@nestjs/mongoose</code> tries nine times, three seconds apart, each attempt waiting <code>serverSelectionTimeoutMS</code>, and the process exits with the error about 70 seconds after it started.</li>
<li><strong>Collect the JSON logs from stdout</strong> with your platform's log driver.</li>
<li><strong>Keep every value that reaches a filter behind a schema</strong>, in every new route, cursor and header: that's what keeps operator injection out.</li>
<li><strong>Give production its own Observe key pair</strong>, from the project's <strong>API Keys</strong> page, as <code>OBSERVE_APP_KEY</code> and <code>OBSERVE_APP_SECRET</code> in the platform's environment: <code>start:prod</code> doesn't load <code>.env</code>. <a href="#/observability/overview">NestJS Observe</a> then records every request with its latency and failure rate per route, and a trace of each one, with the MongoDB queries it ran under the method that ran them, their values removed (see <a href="#/observability/sdk#database-queries-and-outbound-http">Database queries and outbound HTTP</a>). A list query that has lost its index shows up as a slow route before users complain.</li>
</ul>
<h2 id="whats-next">What's next</h2>
<ul>
<li>Let users sign up and sign in with JWT access and refresh tokens, and give each product an owner: <a href="#/tutorials/rest-api-jwt-authentication">Build a REST API with JWT authentication</a> adds sign-in to an API like this one, step by step.</li>
<li>Decide who may edit the catalog: <a href="#/security/authorization">Authorization</a>, as the <a href="#/tutorials/ecommerce-backend#let-staff-manage-the-catalog">e-commerce tutorial</a> does for staff.</li>
<li>Limit how fast clients may call the API: <a href="#/security/rate-limiting">Rate limiting</a>.</li>
<li>Shape responses with a schema instead of <code>toJSON</code>: <a href="#/application/serialization#schema-based-serialization">Schema-based serialization</a>.</li>
<li>More of Mongoose in Nest, from subdocuments to multiple databases: <a href="#/data/mongodb">MongoDB</a>.</li>
</ul>
`
})
