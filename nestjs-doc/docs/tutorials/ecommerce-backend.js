registerDocument("/tutorials/ecommerce-backend", {
  ko: `<p>NestJS 및 PostgreSQL을 사용하여 Node.js에서 전자 상거래 백엔드를 빌드하십시오. 제품 카탈로그, 쇼핑 카트 및 재고가없는 체크 아웃.</p>
<p>상점에는 직원 관리, 모든 고객을 위한 카트, 그리고 체크 아웃이 있는 제품 카탈로그가 있습니다. 전자 상거래 백엔드의 대부분은 일반 CRUD입니다. 돈과 주식 변경 손을 어디에 있지 않는 부품, 그래서이 튜토리얼은 그 시간을 소비: integer 센트에 가격, 각 순서로 냉동, 확인 같은 진술에서 가져온 주식, 그리고 고객 더블 클릭 또는 천 고객이 마지막 항목 원하는 경우 안전 체크 아웃.</p>
<p>결국, API는:</p>
<ul>
<li>카탈로그를 검색하고 검색하고, 직원 만 작성하고 제품을 편집합니다. <a href="#/security/authorization">@nestjs/authorization</a>, 누구에게 전화를 할 수없는 모든 경로가 나옵니다.</li>
<li>고객 당 카트를 유지, 오늘 가격에 가격을 가격, 그리고 라인이 지금 구입 할 수 없습니다 표시.</li>
<li>하나의 데이터베이스 거래에서 확인 : 카트를 가져, 주식을 가져, 가격을 기록, 또는 전혀 변경.</li>
<li>고객이 배송하지 않은 주문을 취소 할 수 있도록 재고를 다시 넣어 직원에게 발송하십시오.</li>
<li>Prove, PostgreSQL에 대한 테스트에서, 마지막 단위에 대한 10 고객 경주 정확히 하나의 순서.</li>
</ul>
<p>그것은 JWT 인증과 REST API를 구축하는 API에서 시작, 이는 액세스 및 재생 토큰으로 사용자를 표시, Zod와 함께 요청을 검증, 그리고 드리 즐 즈를 통해 PostgreSQL에 데이터를 유지. 이 튜토리얼은 그 부분을 다시 설명하지 않습니다. <a href="#/tutorials/rest-api-jwt-authentication">↗ Build a REST API with JWT authentication</a></p>
<p>이들은 끝점이며, 각 것을 추가하는 섹션은 다음과 같습니다.</p>
<table>
<thead>
<tr>
<th>Endpoint</th>
<th>(주)제이</th>
</tr>
</thead>
<tbody><tr>
<td><code>POST /auth/sign-up</code>, <code>POST /auth/token</code>, <code>POST /auth/token/refresh</code>, <code>POST /auth/token/revoke</code>, <code>GET /me</code>, <code>GET /health/live</code>, <code>GET /health/ready</code></td>
<td><a href="#/tutorials/ecommerce-backend#start-from-the-jwt-api">JWT API에서 시작합니다.</a></td>
</tr>
<tr>
<td><code>GET /products</code>, <code>GET /products/:id</code>, <code>POST /products</code>, <code>PATCH /products/:id</code></td>
<td><a href="#/tutorials/ecommerce-backend#let-staff-manage-the-catalog">직원은 카탈로그를 관리합니다.</a></td>
</tr>
<tr>
<td><code>GET /cart</code>, <code>PUT /cart/items/:productId</code>, <code>DELETE /cart/items/:productId</code></td>
<td><a href="#/tutorials/ecommerce-backend#keep-a-cart">카트를 유지.</a></td>
</tr>
<tr>
<td><code>POST /orders</code>, <code>GET /orders</code>, <code>GET /orders/:id</code></td>
<td><a href="#/tutorials/ecommerce-backend#check-out-without-overselling">과잉없이 체크 아웃</a></td>
</tr>
<tr>
<td><code>POST /orders/:id/cancel</code>, <code>POST /orders/:id/ship</code></td>
<td><a href="#/tutorials/ecommerce-backend#cancel-and-ship-orders">취소 및 배송 명령</a></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Hint</strong> 완료된 애플리케이션은 GitHub에서 Nestjs/example-ecommerce-backend로, 테스트 및 CI 워크플로우로 사용됩니다. <a href="https://github.com/nestjs/example-ecommerce-backend">↗ nestjs/example-ecommerce-backend</a></p>
</blockquote>
<h2 id="start-from-the-jwt-api">JWT API에서 시작합니다.</h2>
<p>프로젝트 만들기, 이 튜토리얼 사용의 모든 것을 설치. 이 JWT 튜토리얼의 패키지 플러스 <code>@nestjs/authorization</code>입니다. <code>nest new</code>는 <a href="#/observability/sdk">NestJS Observe SDK</a>, <code>@nestjs/observe</code> 및 와이어를 설치합니다. 애플리케이션의 자체 파일이 유지됩니다.</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new shop-api --minimal
$ cd shop-api
$ npm uninstall @nestjs/platform-express @types/express
$ npm i --save @nestjs/platform-node zod @nestjs/config @nestjs/drizzle drizzle-orm@rc pg @nestjs/authentication @nestjs/authorization @nestjs/throttler @nestjs/swagger @nestjs/terminus
$ npm i --save-dev drizzle-kit@rc @types/pg @nestjs/testing vitest vite</code></pre>
<p>그런 다음 완료된 JWT 튜토리얼에서이 파일을 가져와야합니다. <a href="#/tutorials/rest-api-jwt-authentication#sign-users-in-with-jwts">↗ finished JWT tutorial</a></p>
<ul>
<li><code>src/config.ts</code>, <code>src/main.ts</code>, <code>drizzle.config.ts</code> 및 <code>vitest.config.e2e.ts</code></li>
<li><code>src/auth/</code>, <code>src/users/</code> 및 <code>src/health/</code>의 모든 것</li>
<li><code>test/refresh-token.store.e2e-spec.ts</code></li>
</ul>
<p><code>src/notes/</code> 및 JWT 튜토리얼 <code>drizzle/</code> 폴더를 남겨 :이 애플리케이션의 첫 번째 마이그레이션은 다음 섹션에서 자체 스키마에서 온다. <code>JwtAuth</code>의 <code>realm</code>와 <code>main.ts</code>의 OpenAPI 문서의 제목을 이름을 붙인 가게에 메모를 이름을 붙여 넣으십시오. <code>package.json</code>에 테스트 스크립트를 추가:</p>
<pre data-lang="json"><code>"test:e2e": "vitest run --config ./vitest.config.e2e.ts"</code></pre>
<p>마지막으로, 데이터베이스의 URL과 <code>JWT_SECRET</code>을 <code>.env</code>로 추가, JWT 튜토리얼에서, 상점의 자체 데이터베이스와 함께:</p>
<pre data-lang="bash"><code>$ docker run -d --name shop-db -e POSTGRES_PASSWORD=shop -e POSTGRES_DB=shop -p 5432:5432 postgres:17</code></pre>
<p>그것의 URL은 <code>.env</code>에서, 서명 비밀 옆에:</p>
<pre data-lang="bash"><code>DATABASE_URL=postgres://postgres:shop@localhost:5432/shop
# Generate with: openssl rand -base64 32
JWT_SECRET=</code></pre>
<p>고객 및 직원은 같은 서명에서 사용하므로 사용자는 이제 역할을합니다.</p>
<pre data-lang='typescript title="src/users/user.ts"'><code>export type Role = 'customer' | 'staff';

export interface User {
  id: string;
  email: string;
  role: Role;
  createdAt: Date;
}</code></pre>
<p><code>UsersRepository</code>는 다른 열과 그것을 돌려줍니다.</p>
<pre data-lang='typescript title="src/users/users.repository"'><code>// ...
const columns = { id: users.id, email: users.email, role: users.role, createdAt: users.createdAt };</code></pre>
<p>역할은 액세스 토큰에 없습니다. <code>JwtAuth.validate()</code>은 모든 요청에 사용자를로드하므로 직원에게 사용자를 홍보하거나, 그에 대한 효과를 가져다 주거나, 토큰이 만료 될 때이 아니라 다음 요청에 영향을 미칩니다.</p>
<h2 id="design-the-schema">스키마를 디자인합니다.</h2>
<p>전체 스키마, 하나의 파일. 사용자는 재생 토큰은 JWT 튜토리얼의, 역할 추가:</p>
<pre data-lang='typescript title="src/database/schema.ts"'><code>import { sql } from 'drizzle-orm';
import { boolean, check, index, integer, jsonb, pgTable, primaryKey, text, timestamp, uuid } from 'drizzle-orm/pg-core';

const at = (name: string) =&gt; timestamp(name, { withTimezone: true, mode: 'date' });

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  role: text('role', { enum: ['customer', 'staff'] }).notNull().default('customer'),
  createdAt: at('created_at').notNull().defaultNow(),
});

export const products = pgTable(
  'products',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    name: text('name').notNull(),
    description: text('description').notNull(),
    // Money in integer cents: no floating-point rounding.
    price: integer('price').notNull(),
    stock: integer('stock').notNull(),
    active: boolean('active').notNull().default(true),
    createdAt: at('created_at').notNull().defaultNow(),
  },
  (table) =&gt; [
    check('products_price_positive', sql\`\${table.price} &gt; 0\`),
    // The last line of defense against overselling.
    check('products_stock_not_negative', sql\`\${table.stock} &gt;= 0\`),
  ],
);

export const cartItems = pgTable(
  'cart_items',
  {
    userId: uuid('user_id')
      .notNull()
      .references(() =&gt; users.id, { onDelete: 'cascade' }),
    productId: uuid('product_id')
      .notNull()
      .references(() =&gt; products.id, { onDelete: 'cascade' }),
    quantity: integer('quantity').notNull(),
  },
  (table) =&gt; [primaryKey({ columns: [table.userId, table.productId] })],
);

export const orders = pgTable(
  'orders',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: uuid('user_id')
      .notNull()
      .references(() =&gt; users.id),
    status: text('status', { enum: ['placed', 'shipped', 'cancelled'] }).notNull(),
    total: integer('total').notNull(),
    createdAt: at('created_at').notNull().defaultNow(),
  },
  (table) =&gt; [index('orders_user_id_created_at_idx').on(table.userId, table.createdAt)],
);

// What was bought, at the price it was bought at: later price changes don't rewrite past orders.
export const orderItems = pgTable(
  'order_items',
  {
    orderId: uuid('order_id')
      .notNull()
      .references(() =&gt; orders.id, { onDelete: 'cascade' }),
    productId: uuid('product_id')
      .notNull()
      .references(() =&gt; products.id),
    name: text('name').notNull(),
    unitPrice: integer('unit_price').notNull(),
    quantity: integer('quantity').notNull(),
  },
  (table) =&gt; [primaryKey({ columns: [table.orderId, table.productId] })],
);

// What @nestjs/authentication keeps for refresh tokens, stored by their SHA-256.
export const refreshTokens = pgTable(
  'refresh_tokens',
  {
    id: text('id').primaryKey(),
    familyId: text('family_id').notNull(),
    userId: text('user_id').notNull(),
    createdAt: at('created_at').notNull(),
    expiresAt: at('expires_at').notNull(),
    familyExpiresAt: at('family_expires_at').notNull(),
    usedAt: at('used_at'),
    // A family is revoked when any of its tokens is.
    revoked: boolean('revoked').notNull().default(false),
    claims: jsonb('claims').$type&lt;Record&lt;string, unknown&gt;&gt;(),
  },
  (table) =&gt; [
    index('refresh_tokens_family_id_idx').on(table.familyId),
    index('refresh_tokens_user_id_idx').on(table.userId),
    index('refresh_tokens_family_expires_at_idx').on(table.familyExpiresAt),
  ],
);

export type Product = typeof products.$inferSelect;
export type Order = typeof orders.$inferSelect;
export type OrderItem = typeof orderItems.$inferSelect;</code></pre>
<ul>
<li>가격은 정수, 센트입니다. <code>19.99</code>은 부동점 번호로 정확하게 저장 할 수 없으며, 많은 양의 드립트를 갖는 총. <code>1999</code> 할 수 있습니다.</li>
<li>주문 품목은 제품 이름과 가격을 부과합니다. 직원은 가격을 바꾸거나 제품을 이름을 바꾸거나, 과거 주문은 고객이 지불한 것을 지킵니다.</li>
<li>카트는 사용자와 제품에 의해 키가 큰 테이블입니다. 선의 양을 놓는 것은 1개의 upsert이고, 동일한 제품은 두번 나타날 수 없습니다.</li>
<li>제품은 삭제되지 않습니다. 주문 항목은 참조해야 합니다.</li>
<li><code>stock</code>은 0 이하로 갈 수 없습니다. 체크 아웃은 결코 삼지 않지만 미래의 변화가 잘못되면 PostgreSQL은 부정적인 <code>stock</code>을 저장하는 대신 쓰기를 거부합니다.</li>
</ul>
<p>마이그레이션을 생성하고 적용 (<a href="#/data/drizzle#migrations">미그레이션</a> 참조):</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --name=shop
$ npx drizzle-kit migrate</code></pre>
<h2 id="let-staff-manage-the-catalog">직원은 카탈로그를 관리합니다.</h2>
<p><a href="#/security/authorization">@nestjs/authorization</a>은 정책으로 허가를 표현하고, "이 사용자는이 일을하는 방법"에 대답하는 클래스를 표현합니다. <code>AuthenticationModule</code> 이후 모듈을 등록하십시오. 글로벌 가드를 등록하고 인증 세트를 사용자의 요구를 충족시킵니다. 상점의 기능 단위로, 뿌리 단위는:</p>
<pre data-lang='typescript title="src/app.module"'><code>import { Module, StandardSchemaValidationPipe } from '@nestjs/common';
import { APP_GUARD, APP_PIPE } from '@nestjs/core';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthenticationModule } from '@nestjs/authentication';
import { AuthorizationModule } from '@nestjs/authorization';
import { DrizzleModule } from '@nestjs/drizzle';
import { createObserveModule } from '@nestjs/observe';
import { ThrottlerGuard, ThrottlerModule, minutes, normalizeIp } from '@nestjs/throttler';
import { drizzle } from 'drizzle-orm/node-postgres';
import { accountEmail } from './auth/account-email.js';
import { AuthModule } from './auth/auth.module.js';
import { envSchema, type Env } from './config.js';
import { CartModule } from './cart/cart.module.js';
import { HealthModule } from './health/health.module.js';
import { OrdersModule } from './orders/orders.module.js';
import { ProductsModule } from './products/products.module.js';
import { UsersModule } from './users/users.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // First, so it shuts down last and still sends what the other modules did.
    ObserveModule.forRoot({
      // Empty until \`npx @nestjs/observe link\` writes the key pair into .env: the SDK then sends nothing.
      appKey: process.env.OBSERVE_APP_KEY ?? '',
      appSecret: process.env.OBSERVE_APP_SECRET ?? '',
      serviceId: 'shop-api',
    }),
    ConfigModule.forRoot({ isGlobal: true, validationSchema: envSchema }),
    DrizzleModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService&lt;Env, true&gt;) =&gt; ({
        drizzle,
        connection: config.get('DATABASE_URL', { infer: true }),
      }),
    }),
    AuthenticationModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService&lt;Env, true&gt;) =&gt; ({
        accessToken: {
          key: config.get('JWT_SECRET', { infer: true }),
          issuer: 'shop-api',
          audience: 'shop-api',
          ttl: '15m',
        },
        refreshToken: { ttl: '30d', absoluteTtl: '90d' },
      }),
    }),
    // After AuthenticationModule: its guard reads the user that authentication sets.
    AuthorizationModule.forRoot(),
    ThrottlerModule.forRoot([
      // Per IP address, on every route.
      { name: 'default', ttl: minutes(1), limit: 100 },
      // Per email and IP address, wherever the request body names an account.
      {
        name: 'account',
        ttl: minutes(15),
        limit: 5,
        skipIf: (context) =&gt; !accountEmail(context.switchToHttp().getRequest()),
        getTracker: (req) =&gt; \`\${accountEmail(req)}|\${normalizeIp(req.ip)}\`,
      },
    ]),
    UsersModule,
    AuthModule,
    ProductsModule,
    CartModule,
    OrdersModule,
    HealthModule,
  ],
  providers: [
    { provide: APP_PIPE, useClass: StandardSchemaValidationPipe },
    { provide: APP_GUARD, useClass: ThrottlerGuard },
  ],
})
export class AppModule {}</code></pre>
<ul>
<li><code>ObserveModule</code>은 <code>imports</code>에서 먼저, SDK의 빠른 시작으로: 모듈은 역순으로 종료, 그래서 그것은 지속 중지, 다른 사람이 기록 된 것을 보낼 (잠금 해제 참조). <code>main.ts</code>, JWT 튜토리얼에서, <code>ObserveInstrument</code>를 Nest로 전달합니다. <a href="#/observability/sdk#quick-start">↗ SDK's quick start</a> <a href="#/observability/sdk#shutdown">↗ Shutdown</a></li>
<li><strong>키 쌍은 프로젝트를 연결 할 때까지 빈.</strong> SDK가 아무 것도 보내지 않고, 시작에서 이렇게 말합니다. npx @nestjs/observe 링크는 <code>OBSERVE_APP_KEY</code>와 OBSERVE _APP_SECRET를 <code>.env</code>로 작성하고, 시작 스크립트에 <code>--env-file .env</code>를 추가하므로 <code>AppModule</code> 이전에는 가져올 수 있으므로 SDK가 종료될 때 (단말에서 링크 참조)를 읽어보시기 바랍니다. <a href="#/observability/sdk#linking-from-the-terminal">↗ 터미널에서 연결하기</a></li>
</ul>
<p>기본적으로 인증 가드 덴니: 경로는 <code>@Can()</code> 정책 체크, <code>@Can.Anyone()</code>에 전화할 수 있는 선언이 있는 경우만 실행됩니다. 인증이 진행되는 모든 콜러에 대한 @Can.ANYone()로 계산합니다. 선언이 잊어버린 경로는 닫히지 않고, 열지 않고, 모듈은 시작시 이러한 경로에 기록합니다. <code>/auth</code>와 <code>/health</code>의 JWT 튜토리얼의 경로는 이미 <code>@Public()</code>입니다. <code>GET /me</code>는 서명된 사용자에 대한 것입니다:</p>
<pre data-lang='typescript title="src/users/me.controller"'><code>import { Controller, Get } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import { Can } from '@nestjs/authorization';
import type { User } from './user.js';

@Can.Anyone()
@Controller('me')
export class MeController {
  @Get()
  me(@CurrentUser() user: User) {
    return user;
  }
}</code></pre>
<p>카탈로그의 정책에는 하나의 능력이 있습니다 : 제품 관리. 사용자 매개 변수는 <code>null</code>, 게스트를 허용하므로 가드는 모든 경로에 호출 할 수 있습니다.</p>
<pre data-lang='typescript title="src/products/product.policy"'><code>import { Policy } from '@nestjs/authorization';
import type { User } from '../users/user.js';

@Policy()
export class ProductPolicy {
  // \`null\` is a guest.
  manage(user: User | null) {
    return user?.role === 'staff';
  }
}</code></pre>
<p>요청 스키마. 가격은 전체적인 숫자로 유효합니다. <code>19.99</code>는 둥근 질문보다 400입니다.</p>
<pre data-lang='typescript title="src/products/products.schemas"'><code>import { z } from 'zod';

const name = z.string().trim().min(1).max(200);
const description = z.string().max(5_000);
// In cents: 1999 is 19.99.
const price = z.number().int().positive().max(10_000_000);
const stock = z.number().int().min(0);

export const createProductSchema = z.object({ name, description: description.default(''), price, stock });
export type CreateProductDto = z.infer&lt;typeof createProductSchema&gt;;

export const updateProductSchema = z.object({ name, description, price, stock, active: z.boolean() }).partial();
export type UpdateProductDto = z.infer&lt;typeof updateProductSchema&gt;;

export const listProductsQuerySchema = z.object({
  q: z.string().trim().min(1).max(100).optional(),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  offset: z.coerce.number().int().min(0).default(0),
});
export type ListProductsQuery = z.infer&lt;typeof listProductsQuerySchema&gt;;</code></pre>
<p>JWT 튜토리얼에서 업데이트 스키마는 <code>partial()</code>과 함께 스키마를 생성하지 않고 <code>description</code>를 기본으로 유지하고 <code>description</code>를 모든 업데이트에 고정합니다.</p>
<pre data-lang='typescript title="src/products/products.service"'><code>import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, asc, eq, ilike } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { products, type Product } from '../database/schema.js';
import type { CreateProductDto, ListProductsQuery, UpdateProductDto } from './products.schemas.js';

@Injectable()
export class ProductsService {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  findAll({ q, limit, offset }: ListProductsQuery): Promise&lt;Product[]&gt; {
    return this.db
      .select()
      .from(products)
      .where(and(eq(products.active, true), q ? ilike(products.name, \`%\${escapeLike(q)}%\`) : undefined))
      .orderBy(asc(products.name), asc(products.id))
      .limit(limit)
      .offset(offset);
  }

  async findOne(id: string): Promise&lt;Product&gt; {
    const [product] = await this.db
      .select()
      .from(products)
      .where(and(eq(products.id, id), eq(products.active, true)));
    return product ?? notFound();
  }

  async create(dto: CreateProductDto): Promise&lt;Product&gt; {
    const [product] = await this.db.insert(products).values(dto).returning();
    return product;
  }

  async update(id: string, dto: UpdateProductDto): Promise&lt;Product&gt; {
    const [product] = await this.db.update(products).set(dto).where(eq(products.id, id)).returning();
    return product ?? notFound();
  }
}

function notFound(): never {
  throw new NotFoundException('Product not found');
}

/** \`%\` and \`_\` in the search are literal characters, not wildcards. */
const escapeLike = (value: string) =&gt; value.replace(/[\\\\%_]/g, (char) =&gt; \`\\\\\${char}\`);</code></pre>
<p>검색은 Drizzle의 <code>ilike()</code>을 통해 이동, 매개 변수로 패턴을 보내, 그래서 SQL을 주입 할 수 없습니다. <code>%</code> 및 <code>_</code>에 대한 검색은 모든 일치에서 <code>100%</code>에 대한 검색을 유지합니다.</p>
<p>읽는 경로는 <code>@Public()</code>이며, 쓰기 경로는 핸들러가 실행하기 전에 정책을 확인합니다. 손님은 401을 얻고, 서명하고 서명 된 고객 403을 요청하는 것은 도움이되지 않습니다.</p>
<pre data-lang='typescript title="src/products/products.controller"'><code>import { Body, Controller, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { Public } from '@nestjs/authentication';
import { Can } from '@nestjs/authorization';
import { ApiSecurity } from '@nestjs/swagger';
import { z } from 'zod';
import { ProductPolicy } from './product.policy.js';
import {
  createProductSchema,
  listProductsQuerySchema,
  updateProductSchema,
  type CreateProductDto,
  type ListProductsQuery,
  type UpdateProductDto,
} from './products.schemas.js';
import { ProductsService } from './products.service.js';

const productId = { schema: z.uuid() };

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Public()
  @ApiSecurity({})
  @Get()
  findAll(@Query({ schema: listProductsQuerySchema }) query: ListProductsQuery) {
    return this.productsService.findAll(query);
  }

  @Public()
  @ApiSecurity({})
  @Get(':id')
  findOne(@Param('id', productId) id: string) {
    return this.productsService.findOne(id);
  }

  @Can(ProductPolicy, 'manage')
  @Post()
  create(@Body({ schema: createProductSchema }) dto: CreateProductDto) {
    return this.productsService.create(dto);
  }

  @Can(ProductPolicy, 'manage')
  @Patch(':id')
  update(@Param('id', productId) id: string, @Body({ schema: updateProductSchema }) dto: UpdateProductDto) {
    return this.productsService.update(id, dto);
  }
}</code></pre>
<p><code>@Can()</code>은 정책에 대해 유형 검사이므로 misspelled 능력은 컴파일되지 않습니다. 모듈의 프로바이더로 정책을 등록하십시오. 승인 모듈은 다음과 같습니다.</p>
<pre data-lang='typescript title="src/products/products.module"'><code>import { Module } from '@nestjs/common';
import { ProductPolicy } from './product.policy.js';
import { ProductsController } from './products.controller.js';
import { ProductsService } from './products.service.js';

@Module({
  controllers: [ProductsController],
  providers: [ProductsService, ProductPolicy],
})
export class ProductsModule {}</code></pre>
<p>Sign-up은 고객을 만듭니다. 데이터베이스의 첫 번째 직원 구성원을 홍보하십시오 (그때부터, 자신의 관리자 화면은 그것을 할 수 있습니다) :</p>
<pre data-lang="bash"><code>$ docker exec shop-db psql -U postgres -d shop -c "UPDATE users SET role = 'staff' WHERE email = 'sam@example.com'"</code></pre>
<h2 id="keep-a-cart">카트를 유지.</h2>
<p>카트 선은 제품 및 양입니다. 양을 놓는 것은 테이블의 1 차적인 열쇠에 상사, 그래서 반복된 요구는 동일한 손수레를 나타냅니다:</p>
<pre data-lang='typescript title="src/cart/cart.schemas"'><code>import { z } from 'zod';

export const setQuantitySchema = z.object({
  quantity: z.number().int().min(1).max(100),
});
export type SetQuantityDto = z.infer&lt;typeof setQuantitySchema&gt;;</code></pre>
<p>이 서비스는 오늘날의 가격으로 카트를 읽고 그 위시리스트와 함께 라인을 설정합니다.</p>
<pre data-lang='typescript title="src/cart/cart.service"'><code>import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, asc, eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { cartItems, products } from '../database/schema.js';

export interface CartLine {
  productId: string;
  name: string;
  unitPrice: number;
  quantity: number;
  /** Whether checkout can take this line right now. */
  available: boolean;
}

export interface Cart {
  items: CartLine[];
  /** In cents, at today's prices. */
  total: number;
}

@Injectable()
export class CartService {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  async get(userId: string): Promise&lt;Cart&gt; {
    const rows = await this.db
      .select({
        productId: cartItems.productId,
        name: products.name,
        unitPrice: products.price,
        quantity: cartItems.quantity,
        active: products.active,
        stock: products.stock,
      })
      .from(cartItems)
      .innerJoin(products, eq(products.id, cartItems.productId))
      .where(eq(cartItems.userId, userId))
      .orderBy(asc(products.name));
    const items = rows.map(({ active, stock, ...line }) =&gt; ({ ...line, available: active &amp;&amp; stock &gt;= line.quantity }));
    const total = items.reduce((sum, line) =&gt; sum + line.unitPrice * line.quantity, 0);
    return { items, total };
  }

  async setQuantity(userId: string, productId: string, quantity: number): Promise&lt;Cart&gt; {
    const [product] = await this.db
      .select({ id: products.id })
      .from(products)
      .where(and(eq(products.id, productId), eq(products.active, true)));
    if (!product) {
      throw new NotFoundException('Product not found');
    }
    // Stock isn't reserved here: checkout checks it, in the same statement that takes it.
    await this.db
      .insert(cartItems)
      .values({ userId, productId, quantity })
      .onConflictDoUpdate({ target: [cartItems.userId, cartItems.productId], set: { quantity } });
    return this.get(userId);
  }

  async remove(userId: string, productId: string): Promise&lt;Cart&gt; {
    await this.db.delete(cartItems).where(and(eq(cartItems.userId, userId), eq(cartItems.productId, productId)));
    return this.get(userId);
  }
}</code></pre>
<p>장바구니가 비어 있습니다. 고객이 아이템을 버려진 카트가 전체 재고를 보유 할 때 그것을 보존; 카트는 <code>available: false</code>을 보여줍니다 라인에 대한 넣을 수 없습니다 지금, 체크 아웃은 재고가 실제로 촬영하는 곳입니다. 카트는 오늘 가격에 가격이 책정되며, 체크 아웃의 순간에 주문합니다.</p>
<p>모든 서명된 사용자에는 카트가 있으므로 컨트롤러는 <code>@Can.Anyone()</code>을 선언하고 각 쿼리는 토큰에서 사용자에 따라 다를 수 있습니다.</p>
<pre data-lang='typescript title="src/cart/cart.controller"'><code>import { Body, Controller, Delete, Get, Param, Put } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import { Can } from '@nestjs/authorization';
import { z } from 'zod';
import { setQuantitySchema, type SetQuantityDto } from './cart.schemas.js';
import { CartService } from './cart.service.js';

const productId = { schema: z.uuid() };

// Every signed-in customer has a cart, and only sees their own.
@Can.Anyone()
@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get()
  get(@CurrentUser('id') userId: string) {
    return this.cartService.get(userId);
  }

  @Put('items/:productId')
  setQuantity(
    @CurrentUser('id') userId: string,
    @Param('productId', productId) id: string,
    @Body({ schema: setQuantitySchema }) { quantity }: SetQuantityDto,
  ) {
    return this.cartService.setQuantity(userId, id, quantity);
  }

  @Delete('items/:productId')
  remove(@CurrentUser('id') userId: string, @Param('productId', productId) id: string) {
    return this.cartService.remove(userId, id);
  }
}</code></pre>
<p>카트 단위는 관제사와 서비스를 등록합니다:</p>
<pre data-lang='typescript title="src/cart/cart.module"'><code>import { Module } from '@nestjs/common';
import { CartController } from './cart.controller.js';
import { CartService } from './cart.service.js';

@Module({
  controllers: [CartController],
  providers: [CartService],
})
export class CartModule {}</code></pre>
<h2 id="check-out-without-overselling">과잉없이 체크 아웃</h2>
<p>Checkout은 전자 상거래 백엔드가 보통 잘못됩니다. 명백한 버전은 제품을 읽고, <code>stock</code>가 충분히 높다는 것을 검사하고, 새로운 <code>stock</code>를 쓰십시오. 동시에 체크 아웃하는 두 개의 고객은 모두 <code>stock</code>을 1, 모두 체크를 통과하고, 둘 다 마지막 단위의 순서를 얻습니다. 이 튜토리얼의 끝에서 테스트는 PostgreSQL에 대한 10 개의 그런 고객을 실행합니다. 즉, 각 실행의 단일 단위에 대한 여러 주문이 허용됩니다.</p>
<p>아래 체크 아웃은 조건부 성명, 한 거래 내부에 필요한 모든 것을 가지고 있습니다.</p>
<pre data-lang='typescript title="src/orders/orders.service"'><code>import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, asc, desc, eq, gte, sql } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { cartItems, orderItems, orders, products, type Order, type OrderItem } from '../database/schema.js';

export type OrderWithItems = Order &amp; { items: Omit&lt;OrderItem, 'orderId'&gt;[] };

@Injectable()
export class OrdersService {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  /** Turns the user's cart into an order, or throws without changing anything. */
  checkout(userId: string): Promise&lt;OrderWithItems&gt; {
    return this.db.transaction(async (tx) =&gt; {
      // Taking the cart is the first statement. A second checkout of the same
      // cart waits for this transaction, then finds it empty.
      const taken = await tx.delete(cartItems).where(eq(cartItems.userId, userId)).returning();
      if (taken.length === 0) {
        throw new ConflictException('Your cart is empty');
      }
      // Lock products in one order across all checkouts, so two of them never deadlock.
      taken.sort((a, b) =&gt; a.productId.localeCompare(b.productId));

      const items: Omit&lt;OrderItem, 'orderId'&gt;[] = [];
      for (const { productId, quantity } of taken) {
        // Checks and takes the stock in one statement: no read-then-write window.
        const [product] = await tx
          .update(products)
          .set({ stock: sql\`\${products.stock} - \${quantity}\` })
          .where(and(eq(products.id, productId), eq(products.active, true), gte(products.stock, quantity)))
          .returning({ name: products.name, price: products.price });
        if (!product) {
          // Rolls back the whole transaction: the cart and the other products are untouched.
          throw new ConflictException(\`Not enough stock for product \${productId}\`);
        }
        items.push({ productId, name: product.name, unitPrice: product.price, quantity });
      }

      const total = items.reduce((sum, item) =&gt; sum + item.unitPrice * item.quantity, 0);
      const [order] = await tx.insert(orders).values({ userId, status: 'placed', total }).returning();
      await tx.insert(orderItems).values(items.map((item) =&gt; ({ ...item, orderId: order.id })));
      return { ...order, items };
    });
  }

  // findMine(), findOne(), cancel() and ship() follow in the next section.
}</code></pre>
<ul>
<li>주식은 검사하고 <code>WHERE</code> 절이 충분한 주식을 요구한 1 <code>UPDATE</code>에 의해 가지고 갑니다. PostgreSQL은 업데이트하면서 행을 잠그고, 그래서 두 번째 체크 아웃 <code>UPDATE</code>은 첫 번째 거래에 대한 대기, 다음 그것을 왼쪽으로 재고를 볼 수 있습니다. 충분히 없을 때, 문은 줄을 변경하고 아무것도 반환하지 않고, 체크 아웃은 던졌습니다.</li>
<li><strong>모든 것을 다시 롤.</strong> 드리 즐 롤에서 <code>transaction()</code>는 콜백이 던질 때, 그래서 세 번째 제품에 실패하는 체크 아웃은 첫 번째 두 개의 제품 재고와 전체 카트를 남겨 두었다. Nest는 <code>ConflictException</code>를 409로 돌립니다. <a href="#/data/drizzle#drizzle-transactions">↗ Drizzle</a></li>
<li>카트는 <code>DELETE ... RETURNING</code>과 함께 먼저 찍습니다. 즉, 더블 클릭 체크 아웃 안전은 다음과 같습니다. 두 번째 요청의 <code>DELETE</code>는 동일한 행에 첫 번째 거래의 잠금을 기다립니다, 그리고 첫 번째 커밋을 한 번, 그것은 빈 카트를 찾아 409. 한 번의 클릭, 하나의 순서, 관리 할 수 있는 idempotency 키가 없습니다.</li>
<li><strong>제품은 각 체크 아웃에 의해 동일한 순서에서 잠겨 있습니다.</strong> 동일한 두 개의 제품을 가진 두 개의 카트는 반대 주문에서 촬영 한 다음 한 줄을 잡고 다른 사람을위한 대기하고 PostgreSQL은 deadlock로 그들 중 하나를 구출 할 것입니다. 제품 ID 규칙에 의해 분류. <code>cancel()</code>, 다음 섹션에서 주식을 다시 같은 순서로 넣어.</li>
<li>가격은 <code>UPDATE</code>의 <code>RETURNING</code>에서 온다, 그래서 주문은 순간에 가격을 기록하는 것은 주식이 찍어, 더 이른 표시된 가격이 아닌.</li>
<li>모든 쿼리는 <code>tx</code>을 통해 이동합니다. 대신 주입 된 데이터베이스에 쿼리는 트랜잭션 외부 풀의 다른 연결에 실행됩니다.</li>
</ul>
<h2 id="cancel-and-ship-orders">취소 및 배송 명령</h2>
<p>순서는 <code>placed</code>에서 <code>cancelled</code>에, 그것의 고객, 또는 <code>shipped</code>에 의하여, 직원에 의하여 움직입니다. 둘 다 현재 상태에 조건적인 갱신, 그래서 고객이 순간에 취소할 때 직원 일원 배, 그(것)들의 정확히 한 승리, 및 다른 사람은 409를 얻습니다. 취소는 또한 같은 거래에서 주식을 다시 넣어. <code>OrdersService</code>의 나머지 :</p>
<pre data-lang='typescript title="src/orders/orders.service"'><code>  findMine(userId: string): Promise&lt;Order[]&gt; {
    return this.db.select().from(orders).where(eq(orders.userId, userId)).orderBy(desc(orders.createdAt)).limit(100);
  }

  async findOne(userId: string, id: string): Promise&lt;OrderWithItems&gt; {
    const [order] = await this.db
      .select()
      .from(orders)
      .where(and(eq(orders.id, id), eq(orders.userId, userId)));
    if (!order) {
      throw new NotFoundException('Order not found');
    }
    return { ...order, items: await this.items(this.db, order.id) };
  }

  /** The owner cancels an order that hasn't shipped, and its stock goes back. */
  cancel(userId: string, id: string): Promise&lt;Order&gt; {
    return this.db.transaction(async (tx) =&gt; {
      // Conditional: of a cancel and a ship racing for the same order, one wins.
      const [order] = await tx
        .update(orders)
        .set({ status: 'cancelled' })
        .where(and(eq(orders.id, id), eq(orders.userId, userId), eq(orders.status, 'placed')))
        .returning();
      if (!order) {
        return this.refuse(tx, id, userId);
      }
      for (const { productId, quantity } of await this.items(tx, order.id)) {
        await tx
          .update(products)
          .set({ stock: sql\`\${products.stock} + \${quantity}\` })
          .where(eq(products.id, productId));
      }
      return order;
    });
  }

  /** Staff mark a placed order as shipped. */
  async ship(id: string): Promise&lt;Order&gt; {
    const [order] = await this.db
      .update(orders)
      .set({ status: 'shipped' })
      .where(and(eq(orders.id, id), eq(orders.status, 'placed')))
      .returning();
    return order ?? this.refuse(this.db, id);
  }

  private items(db: Pick&lt;NodePgDatabase, 'select'&gt;, orderId: string) {
    return db
      .select({
        productId: orderItems.productId,
        name: orderItems.name,
        unitPrice: orderItems.unitPrice,
        quantity: orderItems.quantity,
      })
      .from(orderItems)
      .where(eq(orderItems.orderId, orderId))
      // The order a checkout locks products in, so a cancel never deadlocks with one.
      .orderBy(asc(orderItems.productId));
  }

  /** Why a conditional update changed nothing: 404 if the order isn't there (or isn't theirs), 409 otherwise. */
  private async refuse(db: Pick&lt;NodePgDatabase, 'select'&gt;, id: string, userId?: string): Promise&lt;never&gt; {
    const [order] = await db
      .select({ status: orders.status })
      .from(orders)
      .where(and(eq(orders.id, id), userId ? eq(orders.userId, userId) : undefined));
    if (!order) {
      throw new NotFoundException('Order not found');
    }
    throw new ConflictException(\`Order is already \${order.status}\`);
  }
}</code></pre>
<p>또 다른 고객의 주문은 존재하지 않는 순서와 같은 404입니다. 배송은 두 번째 정책을 필요로합니다.</p>
<pre data-lang='typescript title="src/orders/order.policy"'><code>import { Policy } from '@nestjs/authorization';
import type { User } from '../users/user.js';

@Policy()
export class OrderPolicy {
  ship(user: User | null) {
    return user?.role === 'staff';
  }
}</code></pre>
<p>컨트롤러는 배 노선에 정책을 확인합니다. 다른 경로는 서명 된 고객을위한 것입니다. 즉, 쿼리는 그들에 따라 달라집니다.</p>
<pre data-lang='typescript title="src/orders/orders.controller"'><code>import { Controller, Get, HttpCode, Param, Post } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import { Can } from '@nestjs/authorization';
import { z } from 'zod';
import { OrderPolicy } from './order.policy.js';
import { OrdersService } from './orders.service.js';

const orderId = { schema: z.uuid() };

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  // Checkout: the cart becomes an order.
  @Can.Anyone()
  @Post()
  checkout(@CurrentUser('id') userId: string) {
    return this.ordersService.checkout(userId);
  }

  @Can.Anyone()
  @Get()
  findMine(@CurrentUser('id') userId: string) {
    return this.ordersService.findMine(userId);
  }

  @Can.Anyone()
  @Get(':id')
  findOne(@CurrentUser('id') userId: string, @Param('id', orderId) id: string) {
    return this.ordersService.findOne(userId, id);
  }

  @Can.Anyone()
  @Post(':id/cancel')
  @HttpCode(200)
  cancel(@CurrentUser('id') userId: string, @Param('id', orderId) id: string) {
    return this.ordersService.cancel(userId, id);
  }

  @Can(OrderPolicy, 'ship')
  @Post(':id/ship')
  @HttpCode(200)
  ship(@Param('id', orderId) id: string) {
    return this.ordersService.ship(id);
  }
}</code></pre>
<p><code>POST /orders</code>은 주문 및 답변 201을 만듭니다. 취소 및 배송은 기존의 것을 변경하므로 200을 응답합니다.</p>
<pre data-lang='typescript title="src/orders/orders.module"'><code>import { Module } from '@nestjs/common';
import { OrderPolicy } from './order.policy.js';
import { OrdersController } from './orders.controller.js';
import { OrdersService } from './orders.service.js';

@Module({
  controllers: [OrdersController],
  providers: [OrdersService, OrderPolicy],
})
export class OrdersModule {}</code></pre>
<h2 id="try-it">그것을 시도한다.</h2>
<p>애플리케이션을 시작:</p>
<pre data-lang="bash"><code>$ npm run start:dev</code></pre>
<p>고객 및 직원 회원 가입, 상기와 같이 직원 구성원을 홍보. 토큰은 프로모션 후 작업을 계속 유지하며, 역할은 각 요청에 대한 읽기 때문에 (이동 및 응답 기관은 여기와 아래 단축됩니다) :</p>
<pre data-lang="bash"><code>$ curl localhost:3000/auth/sign-up --json '{"email":"ada@example.com","password":"correct horse battery"}'
{"accessToken":"eyJhbGciOiJIUzI1NiIs...","refreshToken":"...","expiresIn":900}
$ ADA="Authorization: Bearer eyJhbGciOiJIUzI1NiIs..."
$ SAM="Authorization: Bearer eyJhbGciOiJIUzI1NiIs..."</code></pre>
<p>직원은 제품을 추가합니다:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/products -H "$ADA" --json '{"name":"Mechanical keyboard","price":12900,"stock":5}'
{"message":"Forbidden","statusCode":403}
$ curl localhost:3000/products -H "$SAM" --json '{"name":"Mechanical keyboard","description":"Hot-swappable switches","price":12900,"stock":5}'
{"id":"afffc03b-9142-4761-be96-84e6da07f8d4","name":"Mechanical keyboard","description":"Hot-swappable switches","price":12900,"stock":5,"active":true,"createdAt":"2026-11-19T20:04:12.673Z"}
$ curl localhost:3000/products -H "$SAM" --json '{"name":"Wrist rest","price":19.99,"stock":1}'
{"message":["price: Invalid input: expected int, received number"],"error":"Bad Request","statusCode":400}</code></pre>
<p>카트를 채우고 체크 아웃 ( 손목 휴식과 같은 방법을 추가, 1999 센트) :</p>
<pre data-lang="bash"><code>$ curl -X PUT localhost:3000/cart/items/afffc03b-9142-4761-be96-84e6da07f8d4 -H "$ADA" --json '{"quantity":2}'
{"items":[{"productId":"afffc03b-9142-4761-be96-84e6da07f8d4","name":"Mechanical keyboard","unitPrice":12900,"quantity":2,"available":true}],"total":25800}
$ curl -X POST localhost:3000/orders -H "$ADA"
{"id":"02ebc117-957f-4566-a2bb-e343afb01854","userId":"ed17ba4e-4d43-4aa4-9116-c6eda67ec2a7","status":"placed","total":27799,"createdAt":"2026-11-19T20:04:25.979Z","items":[{"productId":"afffc03b-...","name":"Mechanical keyboard","unitPrice":12900,"quantity":2},{"productId":"dc51c8f1-...","name":"Wrist rest","unitPrice":1999,"quantity":1}]}
$ curl -X POST localhost:3000/orders -H "$ADA"
{"message":"Your cart is empty","error":"Conflict","statusCode":409}</code></pre>
<p>세 개의 키보드가 왼쪽. 4 개의 요청 카트가 체크 아웃 할 수 없으며 선을 유지하십시오.</p>
<pre data-lang="bash"><code>$ curl -X PUT localhost:3000/cart/items/afffc03b-9142-4761-be96-84e6da07f8d4 -H "$ADA" --json '{"quantity":4}'
$ curl -X POST localhost:3000/orders -H "$ADA"
{"message":"Not enough stock for product afffc03b-9142-4761-be96-84e6da07f8d4","error":"Conflict","statusCode":409}
$ curl localhost:3000/cart -H "$ADA"
{"items":[{"productId":"afffc03b-9142-4761-be96-84e6da07f8d4","name":"Mechanical keyboard","unitPrice":12900,"quantity":4,"available":false}],"total":51600}</code></pre>
<p>직원은 가격을 인상합니다. 주문은 가격에 배치되었습니다. 취소하면 재고를 다시 놓고 한 번만 취소 할 수 있습니다.</p>
<pre data-lang="bash"><code>$ curl -X PATCH localhost:3000/products/afffc03b-9142-4761-be96-84e6da07f8d4 -H "$SAM" --json '{"price":14900}'
$ curl localhost:3000/orders/02ebc117-957f-4566-a2bb-e343afb01854 -H "$ADA"
{"id":"02ebc117-...","status":"placed","total":27799,...,"items":[{"productId":"afffc03b-...","name":"Mechanical keyboard","unitPrice":12900,"quantity":2},...]}
$ curl -X POST localhost:3000/orders/02ebc117-957f-4566-a2bb-e343afb01854/cancel -H "$ADA"
{"id":"02ebc117-957f-4566-a2bb-e343afb01854","userId":"ed17ba4e-4d43-4aa4-9116-c6eda67ec2a7","status":"cancelled","total":27799,"createdAt":"2026-11-19T20:04:25.979Z"}
$ curl -X POST localhost:3000/orders/02ebc117-957f-4566-a2bb-e343afb01854/cancel -H "$ADA"
{"message":"Order is already cancelled","error":"Conflict","statusCode":409}</code></pre>
<p>고객은 주문 (403)를 발송할 수 없습니다, 직원은 취소 한 것을 발송할 수 없습니다 (409), 다른 고객은 그것을 위해 404를 얻습니다.</p>
<h2 id="test-it">테스트</h2>
<p>PGlite와 같은 in-process 데이터베이스에 대해 문제가있는 보증은 단일 연결이있어, 요청은 절대로 경주하지 않습니다. 그래서이 테스트는 실제 PostgreSQL 서버에 대해 실행, 연결 풀을 통해, <code>app.inject()</code> 같은 시간에 실행 요청을 전송. 자신의 데이터베이스를 작성, 테스트가 테이블을 압도 이후:</p>
<pre data-lang='typescript title="test/checkout.e2e-spec"'><code>import { fileURLToPath } from 'node:url';
import { PasswordHasher } from '@nestjs/authentication';
import { getDrizzleToken } from '@nestjs/drizzle';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { Test } from '@nestjs/testing';
import { eq, sql } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { Pool } from 'pg';
import { AppModule } from '../src/app.module.js';
import { products, users } from '../src/database/schema.js';
import type { Role } from '../src/users/user.js';

// A real PostgreSQL with a pool, so concurrent checkouts really race.
const url = process.env.TEST_DATABASE_URL;

describe.skipIf(!url)('Shop API (e2e)', () =&gt; {
  const db = drizzle({ client: new Pool({ connectionString: url, max: 20 }) });
  let app: NestNodeApplication;

  beforeAll(async () =&gt; {
    await migrate(db, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
    await db.execute(sql\`TRUNCATE users, products, refresh_tokens CASCADE\`);
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(getDrizzleToken())
      .useValue(db)
      // scrypt at the default cost takes 128 MiB and a few hundred ms per hash.
      .overrideProvider(PasswordHasher)
      .useValue(new PasswordHasher({ logN: 10 }))
      .compile();
    app = moduleRef.createNestApplication&lt;NestNodeApplication&gt;(new NodeAdapter());
    await app.init();
  });

  afterAll(() =&gt; app.close()); // closes the pool too

  let clients = 0;

  /** Signs a user up, and returns the headers that authenticate as them. */
  async function signUp(email: string, role: Role = 'customer') {
    const res = await app.inject({
      method: 'POST',
      url: '/auth/sign-up',
      payload: { email, password: 'correct horse battery' },
      // Each user signs up from an address of their own, as they would in
      // production: sign-up is rate-limited per IP address.
      remoteAddress: \`10.0.0.\${++clients}\`,
    });
    await db.update(users).set({ role }).where(eq(users.email, email));
    return { authorization: \`Bearer \${res.json&lt;{ accessToken: string }&gt;().accessToken}\` };
  }

  async function createProduct(stock: number) {
    const res = await app.inject({
      method: 'POST',
      url: '/products',
      headers: await signUp(\`staff-\${crypto.randomUUID()}@example.com\`, 'staff'),
      payload: { name: 'Limited edition keycaps', price: 9900, stock },
    });
    expect(res.statusCode).toBe(201);
    return res.json&lt;{ id: string }&gt;().id;
  }

  it('lets only staff edit the catalog', async () =&gt; {
    const payload = { name: 'Desk mat', price: 2500, stock: 10 };
    const customer = await signUp('customer@example.com');
    expect((await app.inject({ method: 'POST', url: '/products', payload })).statusCode).toBe(401);
    expect((await app.inject({ method: 'POST', url: '/products', headers: customer, payload })).statusCode).toBe(403);
  });

  it('sells the last unit exactly once', async () =&gt; {
    const productId = await createProduct(1);
    const buyers = await Promise.all(Array.from({ length: 10 }, (_, i) =&gt; signUp(\`buyer\${i}@example.com\`)));
    for (const headers of buyers) {
      await app.inject({ method: 'PUT', url: \`/cart/items/\${productId}\`, headers, payload: { quantity: 1 } });
    }

    const results = await Promise.all(buyers.map((headers) =&gt; app.inject({ method: 'POST', url: '/orders', headers })));

    expect(results.map((res) =&gt; res.statusCode).sort()).toEqual([201, ...Array(9).fill(409)]);
    const [{ stock }] = await db.select({ stock: products.stock }).from(products).where(eq(products.id, productId));
    expect(stock).toBe(0);
  });

  it('places one order when the same cart is checked out twice at once', async () =&gt; {
    const productId = await createProduct(10);
    const headers = await signUp('double-click@example.com');
    await app.inject({ method: 'PUT', url: \`/cart/items/\${productId}\`, headers, payload: { quantity: 2 } });

    const results = await Promise.all([1, 2].map(() =&gt; app.inject({ method: 'POST', url: '/orders', headers })));

    expect(results.map((res) =&gt; res.statusCode).sort()).toEqual([201, 409]);
    const orders = await app.inject({ method: 'GET', url: '/orders', headers });
    expect(orders.json()).toHaveLength(1);
  });

  it('puts the stock back when an order is cancelled', async () =&gt; {
    const productId = await createProduct(3);
    const headers = await signUp('cancel@example.com');
    await app.inject({ method: 'PUT', url: \`/cart/items/\${productId}\`, headers, payload: { quantity: 3 } });
    const order = (await app.inject({ method: 'POST', url: '/orders', headers })).json&lt;{ id: string }&gt;();

    const cancelled = await app.inject({ method: 'POST', url: \`/orders/\${order.id}/cancel\`, headers });
    expect(cancelled.json()).toMatchObject({ status: 'cancelled' });
    const product = await app.inject({ method: 'GET', url: \`/products/\${productId}\` });
    expect(product.json()).toMatchObject({ stock: 3 });
    expect((await app.inject({ method: 'POST', url: \`/orders/\${order.id}/cancel\`, headers })).statusCode).toBe(409);
  });
});</code></pre>
<p>테스트 데이터베이스를 한 번 만들고, 다음 스위트를 실행하십시오.</p>
<pre data-lang="bash"><code>$ docker exec shop-db psql -U postgres -c "CREATE DATABASE shop_test"
$ TEST_DATABASE_URL=postgres://postgres:shop@localhost:5432/shop_test npm run test:e2e

 Test Files  1 passed (1)
      Tests  4 passed (4)</code></pre>
<p><code>checkout()</code>에서 주식 <code>UPDATE</code>을 읽는 것과 함께, 자바 스크립트와 쓰기에 체크, 그리고 "마지막 단위를 정확하게 한 번에 판매" 실패: 10명의 고객의 몇몇은 순서를 얻습니다.</p>
<p>JWT 튜토리얼의 새로 고침 토큰 저장소 테스트는 여기에 변경되지 않습니다. 두 테스트 파일이 동일한 데이터베이스의 테이블을 truncate, 그래서 <code>npm run test:e2e -- --no-file-parallelism</code>과 다른 후 하나를 실행. <a href="#/tutorials/rest-api-jwt-authentication#test-it">↗ refresh-token store test</a></p>
<h2 id="production-checklist">생산 체크리스트</h2>
<p>JWT 튜토리얼의 체크리스트에 모두 적용. 특히 상점에 대한: <a href="#/tutorials/rest-api-jwt-authentication#production-checklist">↗ checklist</a></p>
<ul>
<li><strong>체크 아웃의 연결 풀 크기.</strong> 각 체크 아웃은 거래의 길이에 대한 연결을 보유, 그리고 그것의 행 잠금에 인기있는 제품 큐의 체크 아웃. 거래가 부족하다 : <code>checkout()</code>의 아무 것도 기다리고 있지만 데이터베이스는 그 길을 유지해야 합니다. 거래 전 또는 후에 지불 프로바이더에게, 결코 안쪽으로.</li>
<li><strong>idempotency 열쇠를 가진 지불을 가지고 가십시오.</strong> 체크 아웃은 카트가 첫 번째 후 사라지기 때문에 재시동할 수 있습니다. 지불은 아닙니다: 두 번의 재조합 책임 책임. 프로바이더의 API는 열쇠를 가지고 갑니다; 순서의 ID를 보내십시오. 자신의 지불 엔드 포인트를 재량에 안전하게 만들기 위해, Idempotency 키를 참조하십시오. <a href="#/reliability/idempotency">↗ 멱등성 키</a></li>
<li><strong>고객의 가격을 신뢰하지 마십시오.</strong> 주문 가격은 체크 아웃의 순간에 <code>products</code> 테이블에서 제공됩니다. 가격을 보내거나 총을 무시한 클라이언트는 여기에서 건설에 의해; 당신이 할인을 추가 할 때 그 방법을 유지.</li>
<li>제품을 삭제하지 않고도 비활성화하십시오. 주문 항목은 참조합니다.</li>
<li>프로젝트의 <strong>API Keys</strong> 페이지에서 자체 관찰 키 쌍을 생산하십시오. <code>OBSERVE_APP_KEY</code> 및 <code>OBSERVE_APP_SECRET</code> 플랫폼의 환경 : <code>start:prod</code>는 <code>.env</code>을로드하지 않습니다. 그런 다음 체크 아웃 : 잠금은 오류가없는 느린 체크 아웃으로 인기 상품 쇼에 기다립니다. <a href="#/observability/overview">NestJS Observe</a>는 모든 요청을 추적 할 수 있습니다. 그 범위, SQL 문 포함, 경로 당 p95 대기 시간, 그래서 판매가 고객 불만 전에 눈에 띄는 체크 아웃.</li>
<li>직원은 두 번째 요소로 계정합니다. 직원 토큰은 카탈로그의 가격을 다시 작성할 수 있습니다. 두 가지 요인 인증을 추가하고 <code>@Authenticate()</code> 직원 경로에 필요합니다. <a href="#/security/authentication#add-two-factor-authentication">↗ Add two-factor authentication</a></li>
</ul>
<h2 id="whats-next">다음의 설명입니다.</h2>
<ul>
<li>결제 및 프로바이더의 webhook에서 지불 한 마크 주문 : webhooks로 결제를 허용. <a href="#/tutorials/payments-webhooks">↗ Accept payments with webhooks</a></li>
<li>주문 확인, 외부 요청: <a href="#/application/mail">메일</a> 및 <a href="#/application/queues">큐</a>. 한 번만 주문의 거래를 유지, 거래 아웃 박스를 사용. <a href="#/reliability/outbox">↗ transactional outbox</a></li>
<li>고객이 주문 권한을 보고, 직원의 벌금을 부여합니다. <a href="#/security/authorization">↗ 인가</a></li>
<li>느린 체크 아웃과 잠금은 생산, 요청으로 기다립니다 : <a href="#/observability/overview">Observability</a>.</li>
</ul>
`,
  en: `<p>Build an e-commerce backend in Node.js with NestJS and PostgreSQL: a product catalog, shopping carts, and a checkout that never oversells stock.</p>
<p>The shop has a product catalog that staff manage, a cart for every customer, and a checkout that turns the cart into an order without ever selling more than is in stock. Most of an e-commerce backend is ordinary CRUD. The parts that aren't are where money and stock change hands, so this tutorial spends its time there: prices in integer cents, prices frozen into each order, stock taken in the same statement that checks it, and checkouts that are safe when a customer double-clicks or a thousand customers want the last item.</p>
<p>By the end, the API will:</p>
<ul>
<li>Let anyone browse and search the catalog, and only staff create and edit products, with <a href="#/security/authorization"><code>@nestjs/authorization</code></a>, which denies any route that doesn't declare who may call it.</li>
<li>Keep a cart per customer, priced at today's prices, and show which lines can't be bought right now.</li>
<li>Check out in one database transaction: take the cart, take the stock, record the prices, or change nothing at all.</li>
<li>Let customers cancel orders that haven't shipped, which puts the stock back, and let staff ship them.</li>
<li>Prove, in a test against PostgreSQL, that ten customers racing for the last unit produce exactly one order.</li>
</ul>
<p>It starts from the API of <a href="#/tutorials/rest-api-jwt-authentication">Build a REST API with JWT authentication</a>, which signs users in with access and refresh tokens, validates requests with Zod, and keeps its data in PostgreSQL through Drizzle. This tutorial doesn't explain those parts again.</p>
<p>These are the endpoints, and the section that adds each one:</p>
<table>
<thead>
<tr>
<th>Endpoint</th>
<th>Section</th>
</tr>
</thead>
<tbody><tr>
<td><code>POST /auth/sign-up</code>, <code>POST /auth/token</code>, <code>POST /auth/token/refresh</code>, <code>POST /auth/token/revoke</code>, <code>GET /me</code>, <code>GET /health/live</code>, <code>GET /health/ready</code></td>
<td><a href="#/tutorials/ecommerce-backend#start-from-the-jwt-api">Start from the JWT API</a></td>
</tr>
<tr>
<td><code>GET /products</code>, <code>GET /products/:id</code>, <code>POST /products</code>, <code>PATCH /products/:id</code></td>
<td><a href="#/tutorials/ecommerce-backend#let-staff-manage-the-catalog">Let staff manage the catalog</a></td>
</tr>
<tr>
<td><code>GET /cart</code>, <code>PUT /cart/items/:productId</code>, <code>DELETE /cart/items/:productId</code></td>
<td><a href="#/tutorials/ecommerce-backend#keep-a-cart">Keep a cart</a></td>
</tr>
<tr>
<td><code>POST /orders</code>, <code>GET /orders</code>, <code>GET /orders/:id</code></td>
<td><a href="#/tutorials/ecommerce-backend#check-out-without-overselling">Check out without overselling</a></td>
</tr>
<tr>
<td><code>POST /orders/:id/cancel</code>, <code>POST /orders/:id/ship</code></td>
<td><a href="#/tutorials/ecommerce-backend#cancel-and-ship-orders">Cancel and ship orders</a></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Hint</strong> The finished application is on GitHub as <a href="https://github.com/nestjs/example-ecommerce-backend">nestjs/example-ecommerce-backend</a>, with its tests and a CI workflow.</p>
</blockquote>
<h2 id="start-from-the-jwt-api">Start from the JWT API</h2>
<p>Create the project, and install everything this tutorial uses. These are the JWT tutorial's packages plus <code>@nestjs/authorization</code>. <code>nest new</code> also installs the <a href="#/observability/sdk">NestJS Observe SDK</a>, <code>@nestjs/observe</code>, and wires it in; the application's own files keep it:</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new shop-api --minimal
$ cd shop-api
$ npm uninstall @nestjs/platform-express @types/express
$ npm i --save @nestjs/platform-node zod @nestjs/config @nestjs/drizzle drizzle-orm@rc pg @nestjs/authentication @nestjs/authorization @nestjs/throttler @nestjs/swagger @nestjs/terminus
$ npm i --save-dev drizzle-kit@rc @types/pg @nestjs/testing vitest vite</code></pre>
<p>Then take these files from the <a href="#/tutorials/rest-api-jwt-authentication#sign-users-in-with-jwts">finished JWT tutorial</a>, as they are:</p>
<ul>
<li><code>src/config.ts</code>, <code>src/main.ts</code>, <code>drizzle.config.ts</code> and <code>vitest.config.e2e.ts</code></li>
<li>everything under <code>src/auth/</code>, <code>src/users/</code> and <code>src/health/</code></li>
<li><code>test/refresh-token.store.e2e-spec.ts</code></li>
</ul>
<p>Leave out <code>src/notes/</code> and the JWT tutorial's <code>drizzle/</code> folder: this application's first migration comes from its own schema, in the next section. Rename the notes to the shop where they're named: the <code>realm</code> in <code>JwtAuth</code> and the title of the OpenAPI document in <code>main.ts</code>. Add the test script to <code>package.json</code>:</p>
<pre data-lang="json"><code>"test:e2e": "vitest run --config ./vitest.config.e2e.ts"</code></pre>
<p>Finally, add the database's URL and a <code>JWT_SECRET</code> to <code>.env</code>, as in the JWT tutorial, with a database of the shop's own:</p>
<pre data-lang="bash"><code>$ docker run -d --name shop-db -e POSTGRES_PASSWORD=shop -e POSTGRES_DB=shop -p 5432:5432 postgres:17</code></pre>
<p>Its URL goes in <code>.env</code>, next to the signing secret:</p>
<pre data-lang="bash"><code>DATABASE_URL=postgres://postgres:shop@localhost:5432/shop
# Generate with: openssl rand -base64 32
JWT_SECRET=</code></pre>
<p>Customers and staff use the same sign-in, so a user now has a role:</p>
<pre data-lang='typescript title="src/users/user.ts"'><code>export type Role = 'customer' | 'staff';

export interface User {
  id: string;
  email: string;
  role: Role;
  createdAt: Date;
}</code></pre>
<p><code>UsersRepository</code> returns it with the other columns:</p>
<pre data-lang='typescript title="src/users/users.repository"'><code>// ...
const columns = { id: users.id, email: users.email, role: users.role, createdAt: users.createdAt };</code></pre>
<p>The role isn't in the access token. <code>JwtAuth.validate()</code> loads the user on every request, so promoting a user to staff, or demoting them, takes effect on their next request, not when their token expires.</p>
<h2 id="design-the-schema">Design the schema</h2>
<p>The whole schema, in one file. The users and refresh tokens are the JWT tutorial's, with the role added:</p>
<pre data-lang='typescript title="src/database/schema.ts"'><code>import { sql } from 'drizzle-orm';
import { boolean, check, index, integer, jsonb, pgTable, primaryKey, text, timestamp, uuid } from 'drizzle-orm/pg-core';

const at = (name: string) =&gt; timestamp(name, { withTimezone: true, mode: 'date' });

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  role: text('role', { enum: ['customer', 'staff'] }).notNull().default('customer'),
  createdAt: at('created_at').notNull().defaultNow(),
});

export const products = pgTable(
  'products',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    name: text('name').notNull(),
    description: text('description').notNull(),
    // Money in integer cents: no floating-point rounding.
    price: integer('price').notNull(),
    stock: integer('stock').notNull(),
    active: boolean('active').notNull().default(true),
    createdAt: at('created_at').notNull().defaultNow(),
  },
  (table) =&gt; [
    check('products_price_positive', sql\`\${table.price} &gt; 0\`),
    // The last line of defense against overselling.
    check('products_stock_not_negative', sql\`\${table.stock} &gt;= 0\`),
  ],
);

export const cartItems = pgTable(
  'cart_items',
  {
    userId: uuid('user_id')
      .notNull()
      .references(() =&gt; users.id, { onDelete: 'cascade' }),
    productId: uuid('product_id')
      .notNull()
      .references(() =&gt; products.id, { onDelete: 'cascade' }),
    quantity: integer('quantity').notNull(),
  },
  (table) =&gt; [primaryKey({ columns: [table.userId, table.productId] })],
);

export const orders = pgTable(
  'orders',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: uuid('user_id')
      .notNull()
      .references(() =&gt; users.id),
    status: text('status', { enum: ['placed', 'shipped', 'cancelled'] }).notNull(),
    total: integer('total').notNull(),
    createdAt: at('created_at').notNull().defaultNow(),
  },
  (table) =&gt; [index('orders_user_id_created_at_idx').on(table.userId, table.createdAt)],
);

// What was bought, at the price it was bought at: later price changes don't rewrite past orders.
export const orderItems = pgTable(
  'order_items',
  {
    orderId: uuid('order_id')
      .notNull()
      .references(() =&gt; orders.id, { onDelete: 'cascade' }),
    productId: uuid('product_id')
      .notNull()
      .references(() =&gt; products.id),
    name: text('name').notNull(),
    unitPrice: integer('unit_price').notNull(),
    quantity: integer('quantity').notNull(),
  },
  (table) =&gt; [primaryKey({ columns: [table.orderId, table.productId] })],
);

// What @nestjs/authentication keeps for refresh tokens, stored by their SHA-256.
export const refreshTokens = pgTable(
  'refresh_tokens',
  {
    id: text('id').primaryKey(),
    familyId: text('family_id').notNull(),
    userId: text('user_id').notNull(),
    createdAt: at('created_at').notNull(),
    expiresAt: at('expires_at').notNull(),
    familyExpiresAt: at('family_expires_at').notNull(),
    usedAt: at('used_at'),
    // A family is revoked when any of its tokens is.
    revoked: boolean('revoked').notNull().default(false),
    claims: jsonb('claims').$type&lt;Record&lt;string, unknown&gt;&gt;(),
  },
  (table) =&gt; [
    index('refresh_tokens_family_id_idx').on(table.familyId),
    index('refresh_tokens_user_id_idx').on(table.userId),
    index('refresh_tokens_family_expires_at_idx').on(table.familyExpiresAt),
  ],
);

export type Product = typeof products.$inferSelect;
export type Order = typeof orders.$inferSelect;
export type OrderItem = typeof orderItems.$inferSelect;</code></pre>
<ul>
<li><strong>Prices are integers, in cents.</strong> <code>19.99</code> can't be stored exactly as a floating-point number, and a total of many of them drifts. <code>1999</code> can.</li>
<li><strong>An order item copies the product's name and price.</strong> When staff change a price or rename a product, past orders keep what the customer paid for.</li>
<li><strong>The cart is a table, keyed by user and product.</strong> Setting a line's quantity is one upsert, and the same product can't appear twice.</li>
<li><strong>Products are deactivated, not deleted.</strong> Order items keep referring to them.</li>
<li><strong><code>stock</code> can't go below zero.</strong> The checkout never tries, but if a future change gets it wrong, PostgreSQL refuses the write instead of storing a negative stock.</li>
</ul>
<p>Generate the migration and apply it (see <a href="#/data/drizzle#migrations">Migrations</a>):</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --name=shop
$ npx drizzle-kit migrate</code></pre>
<h2 id="let-staff-manage-the-catalog">Let staff manage the catalog</h2>
<p><a href="#/security/authorization"><code>@nestjs/authorization</code></a> expresses permissions as <strong>policies</strong>, classes whose methods answer "may this user do this?". Register its module right after <code>AuthenticationModule</code>: both register a global guard, and authorization's needs the user that authentication sets. With the shop's feature modules, the root module is:</p>
<pre data-lang='typescript title="src/app.module"'><code>import { Module, StandardSchemaValidationPipe } from '@nestjs/common';
import { APP_GUARD, APP_PIPE } from '@nestjs/core';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthenticationModule } from '@nestjs/authentication';
import { AuthorizationModule } from '@nestjs/authorization';
import { DrizzleModule } from '@nestjs/drizzle';
import { createObserveModule } from '@nestjs/observe';
import { ThrottlerGuard, ThrottlerModule, minutes, normalizeIp } from '@nestjs/throttler';
import { drizzle } from 'drizzle-orm/node-postgres';
import { accountEmail } from './auth/account-email.js';
import { AuthModule } from './auth/auth.module.js';
import { envSchema, type Env } from './config.js';
import { CartModule } from './cart/cart.module.js';
import { HealthModule } from './health/health.module.js';
import { OrdersModule } from './orders/orders.module.js';
import { ProductsModule } from './products/products.module.js';
import { UsersModule } from './users/users.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // First, so it shuts down last and still sends what the other modules did.
    ObserveModule.forRoot({
      // Empty until \`npx @nestjs/observe link\` writes the key pair into .env: the SDK then sends nothing.
      appKey: process.env.OBSERVE_APP_KEY ?? '',
      appSecret: process.env.OBSERVE_APP_SECRET ?? '',
      serviceId: 'shop-api',
    }),
    ConfigModule.forRoot({ isGlobal: true, validationSchema: envSchema }),
    DrizzleModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService&lt;Env, true&gt;) =&gt; ({
        drizzle,
        connection: config.get('DATABASE_URL', { infer: true }),
      }),
    }),
    AuthenticationModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService&lt;Env, true&gt;) =&gt; ({
        accessToken: {
          key: config.get('JWT_SECRET', { infer: true }),
          issuer: 'shop-api',
          audience: 'shop-api',
          ttl: '15m',
        },
        refreshToken: { ttl: '30d', absoluteTtl: '90d' },
      }),
    }),
    // After AuthenticationModule: its guard reads the user that authentication sets.
    AuthorizationModule.forRoot(),
    ThrottlerModule.forRoot([
      // Per IP address, on every route.
      { name: 'default', ttl: minutes(1), limit: 100 },
      // Per email and IP address, wherever the request body names an account.
      {
        name: 'account',
        ttl: minutes(15),
        limit: 5,
        skipIf: (context) =&gt; !accountEmail(context.switchToHttp().getRequest()),
        getTracker: (req) =&gt; \`\${accountEmail(req)}|\${normalizeIp(req.ip)}\`,
      },
    ]),
    UsersModule,
    AuthModule,
    ProductsModule,
    CartModule,
    OrdersModule,
    HealthModule,
  ],
  providers: [
    { provide: APP_PIPE, useClass: StandardSchemaValidationPipe },
    { provide: APP_GUARD, useClass: ThrottlerGuard },
  ],
})
export class AppModule {}</code></pre>
<ul>
<li><strong><code>ObserveModule</code> comes first</strong> in <code>imports</code>, as the <a href="#/observability/sdk#quick-start">SDK's quick start</a> does: modules shut down in reverse order, so it stops last, and sends what the others recorded (see <a href="#/observability/sdk#shutdown">Shutdown</a>). <code>main.ts</code>, from the JWT tutorial, passes <code>ObserveInstrument</code> to Nest.</li>
<li><strong>The key pair is empty until you link the project.</strong> Without one, the SDK sends nothing, and says so at startup. <code>npx @nestjs/observe link</code> writes <code>OBSERVE_APP_KEY</code> and <code>OBSERVE_APP_SECRET</code> into <code>.env</code>, and adds <code>--env-file .env</code> to the <code>start</code> scripts, so they're in the environment before <code>AppModule</code> is imported, when the SDK reads them (see <a href="#/observability/sdk#linking-from-the-terminal">Linking from the terminal</a>).</li>
</ul>
<p>The authorization guard <strong>denies by default</strong>: a route runs only if it declares who may call it, with <code>@Can()</code> for a policy check, <code>@Can.Anyone()</code> for any caller that authentication let through, or <code>@Public()</code>, which counts as <code>@Can.Anyone()</code>. A route whose declaration was forgotten is closed, not open, and the module logs every such route at startup. The routes from the JWT tutorial under <code>/auth</code> and <code>/health</code> are <code>@Public()</code> already. <code>GET /me</code> is for any signed-in user:</p>
<pre data-lang='typescript title="src/users/me.controller"'><code>import { Controller, Get } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import { Can } from '@nestjs/authorization';
import type { User } from './user.js';

@Can.Anyone()
@Controller('me')
export class MeController {
  @Get()
  me(@CurrentUser() user: User) {
    return user;
  }
}</code></pre>
<p>The catalog's policy has one ability: managing products. The user parameter accepts <code>null</code>, a guest, so the guard can call it on any route:</p>
<pre data-lang='typescript title="src/products/product.policy"'><code>import { Policy } from '@nestjs/authorization';
import type { User } from '../users/user.js';

@Policy()
export class ProductPolicy {
  // \`null\` is a guest.
  manage(user: User | null) {
    return user?.role === 'staff';
  }
}</code></pre>
<p>The request schemas. Prices are validated as whole numbers of cents, so <code>19.99</code> is a 400 rather than a rounding question:</p>
<pre data-lang='typescript title="src/products/products.schemas"'><code>import { z } from 'zod';

const name = z.string().trim().min(1).max(200);
const description = z.string().max(5_000);
// In cents: 1999 is 19.99.
const price = z.number().int().positive().max(10_000_000);
const stock = z.number().int().min(0);

export const createProductSchema = z.object({ name, description: description.default(''), price, stock });
export type CreateProductDto = z.infer&lt;typeof createProductSchema&gt;;

export const updateProductSchema = z.object({ name, description, price, stock, active: z.boolean() }).partial();
export type UpdateProductDto = z.infer&lt;typeof updateProductSchema&gt;;

export const listProductsQuerySchema = z.object({
  q: z.string().trim().min(1).max(100).optional(),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  offset: z.coerce.number().int().min(0).default(0),
});
export type ListProductsQuery = z.infer&lt;typeof listProductsQuerySchema&gt;;</code></pre>
<p>As in the JWT tutorial, the update schema isn't derived from the create schema with <code>partial()</code>, which would keep the <code>description</code> default and clear the description on every update.</p>
<pre data-lang='typescript title="src/products/products.service"'><code>import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, asc, eq, ilike } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { products, type Product } from '../database/schema.js';
import type { CreateProductDto, ListProductsQuery, UpdateProductDto } from './products.schemas.js';

@Injectable()
export class ProductsService {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  findAll({ q, limit, offset }: ListProductsQuery): Promise&lt;Product[]&gt; {
    return this.db
      .select()
      .from(products)
      .where(and(eq(products.active, true), q ? ilike(products.name, \`%\${escapeLike(q)}%\`) : undefined))
      .orderBy(asc(products.name), asc(products.id))
      .limit(limit)
      .offset(offset);
  }

  async findOne(id: string): Promise&lt;Product&gt; {
    const [product] = await this.db
      .select()
      .from(products)
      .where(and(eq(products.id, id), eq(products.active, true)));
    return product ?? notFound();
  }

  async create(dto: CreateProductDto): Promise&lt;Product&gt; {
    const [product] = await this.db.insert(products).values(dto).returning();
    return product;
  }

  async update(id: string, dto: UpdateProductDto): Promise&lt;Product&gt; {
    const [product] = await this.db.update(products).set(dto).where(eq(products.id, id)).returning();
    return product ?? notFound();
  }
}

function notFound(): never {
  throw new NotFoundException('Product not found');
}

/** \`%\` and \`_\` in the search are literal characters, not wildcards. */
const escapeLike = (value: string) =&gt; value.replace(/[\\\\%_]/g, (char) =&gt; \`\\\\\${char}\`);</code></pre>
<p>The search goes through Drizzle's <code>ilike()</code>, which sends the pattern as a parameter, so it can't inject SQL. Escaping <code>%</code> and <code>_</code> keeps a search for <code>100%</code> from matching everything.</p>
<p>The read routes are <code>@Public()</code>, and the write routes check the policy before the handler runs. A guest gets a 401, which asks them to sign in, and a signed-in customer a 403, which says signing in won't help:</p>
<pre data-lang='typescript title="src/products/products.controller"'><code>import { Body, Controller, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { Public } from '@nestjs/authentication';
import { Can } from '@nestjs/authorization';
import { ApiSecurity } from '@nestjs/swagger';
import { z } from 'zod';
import { ProductPolicy } from './product.policy.js';
import {
  createProductSchema,
  listProductsQuerySchema,
  updateProductSchema,
  type CreateProductDto,
  type ListProductsQuery,
  type UpdateProductDto,
} from './products.schemas.js';
import { ProductsService } from './products.service.js';

const productId = { schema: z.uuid() };

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Public()
  @ApiSecurity({})
  @Get()
  findAll(@Query({ schema: listProductsQuerySchema }) query: ListProductsQuery) {
    return this.productsService.findAll(query);
  }

  @Public()
  @ApiSecurity({})
  @Get(':id')
  findOne(@Param('id', productId) id: string) {
    return this.productsService.findOne(id);
  }

  @Can(ProductPolicy, 'manage')
  @Post()
  create(@Body({ schema: createProductSchema }) dto: CreateProductDto) {
    return this.productsService.create(dto);
  }

  @Can(ProductPolicy, 'manage')
  @Patch(':id')
  update(@Param('id', productId) id: string, @Body({ schema: updateProductSchema }) dto: UpdateProductDto) {
    return this.productsService.update(id, dto);
  }
}</code></pre>
<p><code>@Can()</code> is type-checked against the policy, so a misspelled ability doesn't compile. Register the policy as a provider of its module; the authorization module finds it there:</p>
<pre data-lang='typescript title="src/products/products.module"'><code>import { Module } from '@nestjs/common';
import { ProductPolicy } from './product.policy.js';
import { ProductsController } from './products.controller.js';
import { ProductsService } from './products.service.js';

@Module({
  controllers: [ProductsController],
  providers: [ProductsService, ProductPolicy],
})
export class ProductsModule {}</code></pre>
<p>Sign-up creates customers. Promote the first staff member in the database (from then on, an admin screen of your own can do it):</p>
<pre data-lang="bash"><code>$ docker exec shop-db psql -U postgres -d shop -c "UPDATE users SET role = 'staff' WHERE email = 'sam@example.com'"</code></pre>
<h2 id="keep-a-cart">Keep a cart</h2>
<p>A cart line is a product and a quantity. Setting a quantity is an upsert on the table's primary key, so a repeated request leaves the same cart:</p>
<pre data-lang='typescript title="src/cart/cart.schemas"'><code>import { z } from 'zod';

export const setQuantitySchema = z.object({
  quantity: z.number().int().min(1).max(100),
});
export type SetQuantityDto = z.infer&lt;typeof setQuantitySchema&gt;;</code></pre>
<p>The service reads the cart at today's prices, and sets a line with that upsert:</p>
<pre data-lang='typescript title="src/cart/cart.service"'><code>import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, asc, eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { cartItems, products } from '../database/schema.js';

export interface CartLine {
  productId: string;
  name: string;
  unitPrice: number;
  quantity: number;
  /** Whether checkout can take this line right now. */
  available: boolean;
}

export interface Cart {
  items: CartLine[];
  /** In cents, at today's prices. */
  total: number;
}

@Injectable()
export class CartService {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  async get(userId: string): Promise&lt;Cart&gt; {
    const rows = await this.db
      .select({
        productId: cartItems.productId,
        name: products.name,
        unitPrice: products.price,
        quantity: cartItems.quantity,
        active: products.active,
        stock: products.stock,
      })
      .from(cartItems)
      .innerJoin(products, eq(products.id, cartItems.productId))
      .where(eq(cartItems.userId, userId))
      .orderBy(asc(products.name));
    const items = rows.map(({ active, stock, ...line }) =&gt; ({ ...line, available: active &amp;&amp; stock &gt;= line.quantity }));
    const total = items.reduce((sum, line) =&gt; sum + line.unitPrice * line.quantity, 0);
    return { items, total };
  }

  async setQuantity(userId: string, productId: string, quantity: number): Promise&lt;Cart&gt; {
    const [product] = await this.db
      .select({ id: products.id })
      .from(products)
      .where(and(eq(products.id, productId), eq(products.active, true)));
    if (!product) {
      throw new NotFoundException('Product not found');
    }
    // Stock isn't reserved here: checkout checks it, in the same statement that takes it.
    await this.db
      .insert(cartItems)
      .values({ userId, productId, quantity })
      .onConflictDoUpdate({ target: [cartItems.userId, cartItems.productId], set: { quantity } });
    return this.get(userId);
  }

  async remove(userId: string, productId: string): Promise&lt;Cart&gt; {
    await this.db.delete(cartItems).where(and(eq(cartItems.userId, userId), eq(cartItems.productId, productId)));
    return this.get(userId);
  }
}</code></pre>
<p>The cart doesn't reserve stock. Reserving it when a customer adds an item would let abandoned carts hold the whole inventory; the cart shows <code>available: false</code> for a line that can't be bought right now, and the checkout is where the stock is actually taken. The cart is priced at today's prices, and the order at the prices of the moment of checkout.</p>
<p>Every signed-in user has a cart, so the controller declares <code>@Can.Anyone()</code>, and each query is scoped to the user from the token:</p>
<pre data-lang='typescript title="src/cart/cart.controller"'><code>import { Body, Controller, Delete, Get, Param, Put } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import { Can } from '@nestjs/authorization';
import { z } from 'zod';
import { setQuantitySchema, type SetQuantityDto } from './cart.schemas.js';
import { CartService } from './cart.service.js';

const productId = { schema: z.uuid() };

// Every signed-in customer has a cart, and only sees their own.
@Can.Anyone()
@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get()
  get(@CurrentUser('id') userId: string) {
    return this.cartService.get(userId);
  }

  @Put('items/:productId')
  setQuantity(
    @CurrentUser('id') userId: string,
    @Param('productId', productId) id: string,
    @Body({ schema: setQuantitySchema }) { quantity }: SetQuantityDto,
  ) {
    return this.cartService.setQuantity(userId, id, quantity);
  }

  @Delete('items/:productId')
  remove(@CurrentUser('id') userId: string, @Param('productId', productId) id: string) {
    return this.cartService.remove(userId, id);
  }
}</code></pre>
<p>The cart module registers the controller and the service:</p>
<pre data-lang='typescript title="src/cart/cart.module"'><code>import { Module } from '@nestjs/common';
import { CartController } from './cart.controller.js';
import { CartService } from './cart.service.js';

@Module({
  controllers: [CartController],
  providers: [CartService],
})
export class CartModule {}</code></pre>
<h2 id="check-out-without-overselling">Check out without overselling</h2>
<p>Checkout is where an e-commerce backend usually goes wrong. The obvious version reads the product, checks that <code>stock</code> is high enough, and writes the new stock. Two customers who check out at the same moment both read a stock of 1, both pass the check, and both get an order for the last unit. A test at the end of this tutorial runs ten such customers against PostgreSQL: that version accepted several orders for the single unit in every run.</p>
<p>The checkout below takes everything it needs with conditional statements, inside one transaction:</p>
<pre data-lang='typescript title="src/orders/orders.service"'><code>import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, asc, desc, eq, gte, sql } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { cartItems, orderItems, orders, products, type Order, type OrderItem } from '../database/schema.js';

export type OrderWithItems = Order &amp; { items: Omit&lt;OrderItem, 'orderId'&gt;[] };

@Injectable()
export class OrdersService {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  /** Turns the user's cart into an order, or throws without changing anything. */
  checkout(userId: string): Promise&lt;OrderWithItems&gt; {
    return this.db.transaction(async (tx) =&gt; {
      // Taking the cart is the first statement. A second checkout of the same
      // cart waits for this transaction, then finds it empty.
      const taken = await tx.delete(cartItems).where(eq(cartItems.userId, userId)).returning();
      if (taken.length === 0) {
        throw new ConflictException('Your cart is empty');
      }
      // Lock products in one order across all checkouts, so two of them never deadlock.
      taken.sort((a, b) =&gt; a.productId.localeCompare(b.productId));

      const items: Omit&lt;OrderItem, 'orderId'&gt;[] = [];
      for (const { productId, quantity } of taken) {
        // Checks and takes the stock in one statement: no read-then-write window.
        const [product] = await tx
          .update(products)
          .set({ stock: sql\`\${products.stock} - \${quantity}\` })
          .where(and(eq(products.id, productId), eq(products.active, true), gte(products.stock, quantity)))
          .returning({ name: products.name, price: products.price });
        if (!product) {
          // Rolls back the whole transaction: the cart and the other products are untouched.
          throw new ConflictException(\`Not enough stock for product \${productId}\`);
        }
        items.push({ productId, name: product.name, unitPrice: product.price, quantity });
      }

      const total = items.reduce((sum, item) =&gt; sum + item.unitPrice * item.quantity, 0);
      const [order] = await tx.insert(orders).values({ userId, status: 'placed', total }).returning();
      await tx.insert(orderItems).values(items.map((item) =&gt; ({ ...item, orderId: order.id })));
      return { ...order, items };
    });
  }

  // findMine(), findOne(), cancel() and ship() follow in the next section.
}</code></pre>
<ul>
<li><strong>The stock is checked and taken by one <code>UPDATE</code></strong>, whose <code>WHERE</code> clause requires enough stock. PostgreSQL locks the row while it updates it, so a second checkout's <code>UPDATE</code> waits for the first transaction, then sees the stock it left. When there isn't enough, the statement changes no row and returns nothing, and the checkout throws.</li>
<li><strong>Throwing rolls everything back.</strong> <code>transaction()</code> from <a href="#/data/drizzle#drizzle-transactions">Drizzle</a> rolls back when its callback throws, so a checkout that fails on its third product leaves the first two products' stock and the whole cart as they were. Nest turns the <code>ConflictException</code> into a 409.</li>
<li><strong>The cart is taken first, with <code>DELETE ... RETURNING</code>.</strong> That's what makes a double-clicked checkout safe: the second request's <code>DELETE</code> waits for the first transaction's lock on the same rows, and once the first commits, it finds the cart empty and answers 409. One click, one order, with no idempotency key to manage.</li>
<li><strong>Products are locked in the same order by every checkout.</strong> Two carts with the same two products, taken in opposite orders, would each hold one row and wait for the other's, and PostgreSQL would abort one of them as a deadlock. Sorting by product id rules that out. <code>cancel()</code>, in the next section, puts the stock back in the same order.</li>
<li><strong>The prices come from the <code>UPDATE</code>'s <code>RETURNING</code></strong>, so the order records the price at the moment the stock was taken, not the price the cart showed earlier.</li>
<li><strong>Every query goes through <code>tx</code>.</strong> A query on the injected database instead would run on another connection of the pool, outside the transaction.</li>
</ul>
<h2 id="cancel-and-ship-orders">Cancel and ship orders</h2>
<p>An order moves from <code>placed</code> to either <code>cancelled</code>, by its customer, or <code>shipped</code>, by staff. Both are conditional updates on the current status, so when a customer cancels at the moment a staff member ships, exactly one of them wins, and the other gets a 409. Cancelling also puts the stock back, in the same transaction. The rest of <code>OrdersService</code>:</p>
<pre data-lang='typescript title="src/orders/orders.service"'><code>  findMine(userId: string): Promise&lt;Order[]&gt; {
    return this.db.select().from(orders).where(eq(orders.userId, userId)).orderBy(desc(orders.createdAt)).limit(100);
  }

  async findOne(userId: string, id: string): Promise&lt;OrderWithItems&gt; {
    const [order] = await this.db
      .select()
      .from(orders)
      .where(and(eq(orders.id, id), eq(orders.userId, userId)));
    if (!order) {
      throw new NotFoundException('Order not found');
    }
    return { ...order, items: await this.items(this.db, order.id) };
  }

  /** The owner cancels an order that hasn't shipped, and its stock goes back. */
  cancel(userId: string, id: string): Promise&lt;Order&gt; {
    return this.db.transaction(async (tx) =&gt; {
      // Conditional: of a cancel and a ship racing for the same order, one wins.
      const [order] = await tx
        .update(orders)
        .set({ status: 'cancelled' })
        .where(and(eq(orders.id, id), eq(orders.userId, userId), eq(orders.status, 'placed')))
        .returning();
      if (!order) {
        return this.refuse(tx, id, userId);
      }
      for (const { productId, quantity } of await this.items(tx, order.id)) {
        await tx
          .update(products)
          .set({ stock: sql\`\${products.stock} + \${quantity}\` })
          .where(eq(products.id, productId));
      }
      return order;
    });
  }

  /** Staff mark a placed order as shipped. */
  async ship(id: string): Promise&lt;Order&gt; {
    const [order] = await this.db
      .update(orders)
      .set({ status: 'shipped' })
      .where(and(eq(orders.id, id), eq(orders.status, 'placed')))
      .returning();
    return order ?? this.refuse(this.db, id);
  }

  private items(db: Pick&lt;NodePgDatabase, 'select'&gt;, orderId: string) {
    return db
      .select({
        productId: orderItems.productId,
        name: orderItems.name,
        unitPrice: orderItems.unitPrice,
        quantity: orderItems.quantity,
      })
      .from(orderItems)
      .where(eq(orderItems.orderId, orderId))
      // The order a checkout locks products in, so a cancel never deadlocks with one.
      .orderBy(asc(orderItems.productId));
  }

  /** Why a conditional update changed nothing: 404 if the order isn't there (or isn't theirs), 409 otherwise. */
  private async refuse(db: Pick&lt;NodePgDatabase, 'select'&gt;, id: string, userId?: string): Promise&lt;never&gt; {
    const [order] = await db
      .select({ status: orders.status })
      .from(orders)
      .where(and(eq(orders.id, id), userId ? eq(orders.userId, userId) : undefined));
    if (!order) {
      throw new NotFoundException('Order not found');
    }
    throw new ConflictException(\`Order is already \${order.status}\`);
  }
}</code></pre>
<p>Another customer's order is a 404, like an order that doesn't exist. Shipping needs a second policy:</p>
<pre data-lang='typescript title="src/orders/order.policy"'><code>import { Policy } from '@nestjs/authorization';
import type { User } from '../users/user.js';

@Policy()
export class OrderPolicy {
  ship(user: User | null) {
    return user?.role === 'staff';
  }
}</code></pre>
<p>The controller checks that policy on the ship route. The other routes are for any signed-in customer, whose queries are scoped to them:</p>
<pre data-lang='typescript title="src/orders/orders.controller"'><code>import { Controller, Get, HttpCode, Param, Post } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import { Can } from '@nestjs/authorization';
import { z } from 'zod';
import { OrderPolicy } from './order.policy.js';
import { OrdersService } from './orders.service.js';

const orderId = { schema: z.uuid() };

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  // Checkout: the cart becomes an order.
  @Can.Anyone()
  @Post()
  checkout(@CurrentUser('id') userId: string) {
    return this.ordersService.checkout(userId);
  }

  @Can.Anyone()
  @Get()
  findMine(@CurrentUser('id') userId: string) {
    return this.ordersService.findMine(userId);
  }

  @Can.Anyone()
  @Get(':id')
  findOne(@CurrentUser('id') userId: string, @Param('id', orderId) id: string) {
    return this.ordersService.findOne(userId, id);
  }

  @Can.Anyone()
  @Post(':id/cancel')
  @HttpCode(200)
  cancel(@CurrentUser('id') userId: string, @Param('id', orderId) id: string) {
    return this.ordersService.cancel(userId, id);
  }

  @Can(OrderPolicy, 'ship')
  @Post(':id/ship')
  @HttpCode(200)
  ship(@Param('id', orderId) id: string) {
    return this.ordersService.ship(id);
  }
}</code></pre>
<p><code>POST /orders</code> creates an order and answers 201. Cancelling and shipping change an existing one, so they answer 200.</p>
<pre data-lang='typescript title="src/orders/orders.module"'><code>import { Module } from '@nestjs/common';
import { OrderPolicy } from './order.policy.js';
import { OrdersController } from './orders.controller.js';
import { OrdersService } from './orders.service.js';

@Module({
  controllers: [OrdersController],
  providers: [OrdersService, OrderPolicy],
})
export class OrdersModule {}</code></pre>
<h2 id="try-it">Try it</h2>
<p>Start the application:</p>
<pre data-lang="bash"><code>$ npm run start:dev</code></pre>
<p>Sign up a customer and a staff member, and promote the staff member as shown above. Their tokens keep working after the promotion, since the role is read on every request (tokens and response bodies are shortened here and below):</p>
<pre data-lang="bash"><code>$ curl localhost:3000/auth/sign-up --json '{"email":"ada@example.com","password":"correct horse battery"}'
{"accessToken":"eyJhbGciOiJIUzI1NiIs...","refreshToken":"...","expiresIn":900}
$ ADA="Authorization: Bearer eyJhbGciOiJIUzI1NiIs..."
$ SAM="Authorization: Bearer eyJhbGciOiJIUzI1NiIs..."</code></pre>
<p>Only staff add products:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/products -H "$ADA" --json '{"name":"Mechanical keyboard","price":12900,"stock":5}'
{"message":"Forbidden","statusCode":403}
$ curl localhost:3000/products -H "$SAM" --json '{"name":"Mechanical keyboard","description":"Hot-swappable switches","price":12900,"stock":5}'
{"id":"afffc03b-9142-4761-be96-84e6da07f8d4","name":"Mechanical keyboard","description":"Hot-swappable switches","price":12900,"stock":5,"active":true,"createdAt":"2026-11-19T20:04:12.673Z"}
$ curl localhost:3000/products -H "$SAM" --json '{"name":"Wrist rest","price":19.99,"stock":1}'
{"message":["price: Invalid input: expected int, received number"],"error":"Bad Request","statusCode":400}</code></pre>
<p>Fill the cart and check out (with a wrist rest added the same way, at 1999 cents):</p>
<pre data-lang="bash"><code>$ curl -X PUT localhost:3000/cart/items/afffc03b-9142-4761-be96-84e6da07f8d4 -H "$ADA" --json '{"quantity":2}'
{"items":[{"productId":"afffc03b-9142-4761-be96-84e6da07f8d4","name":"Mechanical keyboard","unitPrice":12900,"quantity":2,"available":true}],"total":25800}
$ curl -X POST localhost:3000/orders -H "$ADA"
{"id":"02ebc117-957f-4566-a2bb-e343afb01854","userId":"ed17ba4e-4d43-4aa4-9116-c6eda67ec2a7","status":"placed","total":27799,"createdAt":"2026-11-19T20:04:25.979Z","items":[{"productId":"afffc03b-...","name":"Mechanical keyboard","unitPrice":12900,"quantity":2},{"productId":"dc51c8f1-...","name":"Wrist rest","unitPrice":1999,"quantity":1}]}
$ curl -X POST localhost:3000/orders -H "$ADA"
{"message":"Your cart is empty","error":"Conflict","statusCode":409}</code></pre>
<p>Three keyboards are left. A cart that asks for four can't be checked out, and keeps its line:</p>
<pre data-lang="bash"><code>$ curl -X PUT localhost:3000/cart/items/afffc03b-9142-4761-be96-84e6da07f8d4 -H "$ADA" --json '{"quantity":4}'
$ curl -X POST localhost:3000/orders -H "$ADA"
{"message":"Not enough stock for product afffc03b-9142-4761-be96-84e6da07f8d4","error":"Conflict","statusCode":409}
$ curl localhost:3000/cart -H "$ADA"
{"items":[{"productId":"afffc03b-9142-4761-be96-84e6da07f8d4","name":"Mechanical keyboard","unitPrice":12900,"quantity":4,"available":false}],"total":51600}</code></pre>
<p>Staff raise the price. The order keeps the price it was placed at. Cancelling it puts its stock back, and it can be cancelled only once:</p>
<pre data-lang="bash"><code>$ curl -X PATCH localhost:3000/products/afffc03b-9142-4761-be96-84e6da07f8d4 -H "$SAM" --json '{"price":14900}'
$ curl localhost:3000/orders/02ebc117-957f-4566-a2bb-e343afb01854 -H "$ADA"
{"id":"02ebc117-...","status":"placed","total":27799,...,"items":[{"productId":"afffc03b-...","name":"Mechanical keyboard","unitPrice":12900,"quantity":2},...]}
$ curl -X POST localhost:3000/orders/02ebc117-957f-4566-a2bb-e343afb01854/cancel -H "$ADA"
{"id":"02ebc117-957f-4566-a2bb-e343afb01854","userId":"ed17ba4e-4d43-4aa4-9116-c6eda67ec2a7","status":"cancelled","total":27799,"createdAt":"2026-11-19T20:04:25.979Z"}
$ curl -X POST localhost:3000/orders/02ebc117-957f-4566-a2bb-e343afb01854/cancel -H "$ADA"
{"message":"Order is already cancelled","error":"Conflict","statusCode":409}</code></pre>
<p>A customer can't ship an order (403), staff can't ship a cancelled one (409), and another customer gets a 404 for it.</p>
<h2 id="test-it">Test it</h2>
<p>The guarantees that matter here are about concurrency, and an in-process database such as PGlite has a single connection, where requests never truly race. So these tests run against a real PostgreSQL server, through a connection pool, with <code>app.inject()</code> sending requests that run at the same time. Create a database of their own, since the tests truncate the tables:</p>
<pre data-lang='typescript title="test/checkout.e2e-spec"'><code>import { fileURLToPath } from 'node:url';
import { PasswordHasher } from '@nestjs/authentication';
import { getDrizzleToken } from '@nestjs/drizzle';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { Test } from '@nestjs/testing';
import { eq, sql } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { Pool } from 'pg';
import { AppModule } from '../src/app.module.js';
import { products, users } from '../src/database/schema.js';
import type { Role } from '../src/users/user.js';

// A real PostgreSQL with a pool, so concurrent checkouts really race.
const url = process.env.TEST_DATABASE_URL;

describe.skipIf(!url)('Shop API (e2e)', () =&gt; {
  const db = drizzle({ client: new Pool({ connectionString: url, max: 20 }) });
  let app: NestNodeApplication;

  beforeAll(async () =&gt; {
    await migrate(db, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
    await db.execute(sql\`TRUNCATE users, products, refresh_tokens CASCADE\`);
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(getDrizzleToken())
      .useValue(db)
      // scrypt at the default cost takes 128 MiB and a few hundred ms per hash.
      .overrideProvider(PasswordHasher)
      .useValue(new PasswordHasher({ logN: 10 }))
      .compile();
    app = moduleRef.createNestApplication&lt;NestNodeApplication&gt;(new NodeAdapter());
    await app.init();
  });

  afterAll(() =&gt; app.close()); // closes the pool too

  let clients = 0;

  /** Signs a user up, and returns the headers that authenticate as them. */
  async function signUp(email: string, role: Role = 'customer') {
    const res = await app.inject({
      method: 'POST',
      url: '/auth/sign-up',
      payload: { email, password: 'correct horse battery' },
      // Each user signs up from an address of their own, as they would in
      // production: sign-up is rate-limited per IP address.
      remoteAddress: \`10.0.0.\${++clients}\`,
    });
    await db.update(users).set({ role }).where(eq(users.email, email));
    return { authorization: \`Bearer \${res.json&lt;{ accessToken: string }&gt;().accessToken}\` };
  }

  async function createProduct(stock: number) {
    const res = await app.inject({
      method: 'POST',
      url: '/products',
      headers: await signUp(\`staff-\${crypto.randomUUID()}@example.com\`, 'staff'),
      payload: { name: 'Limited edition keycaps', price: 9900, stock },
    });
    expect(res.statusCode).toBe(201);
    return res.json&lt;{ id: string }&gt;().id;
  }

  it('lets only staff edit the catalog', async () =&gt; {
    const payload = { name: 'Desk mat', price: 2500, stock: 10 };
    const customer = await signUp('customer@example.com');
    expect((await app.inject({ method: 'POST', url: '/products', payload })).statusCode).toBe(401);
    expect((await app.inject({ method: 'POST', url: '/products', headers: customer, payload })).statusCode).toBe(403);
  });

  it('sells the last unit exactly once', async () =&gt; {
    const productId = await createProduct(1);
    const buyers = await Promise.all(Array.from({ length: 10 }, (_, i) =&gt; signUp(\`buyer\${i}@example.com\`)));
    for (const headers of buyers) {
      await app.inject({ method: 'PUT', url: \`/cart/items/\${productId}\`, headers, payload: { quantity: 1 } });
    }

    const results = await Promise.all(buyers.map((headers) =&gt; app.inject({ method: 'POST', url: '/orders', headers })));

    expect(results.map((res) =&gt; res.statusCode).sort()).toEqual([201, ...Array(9).fill(409)]);
    const [{ stock }] = await db.select({ stock: products.stock }).from(products).where(eq(products.id, productId));
    expect(stock).toBe(0);
  });

  it('places one order when the same cart is checked out twice at once', async () =&gt; {
    const productId = await createProduct(10);
    const headers = await signUp('double-click@example.com');
    await app.inject({ method: 'PUT', url: \`/cart/items/\${productId}\`, headers, payload: { quantity: 2 } });

    const results = await Promise.all([1, 2].map(() =&gt; app.inject({ method: 'POST', url: '/orders', headers })));

    expect(results.map((res) =&gt; res.statusCode).sort()).toEqual([201, 409]);
    const orders = await app.inject({ method: 'GET', url: '/orders', headers });
    expect(orders.json()).toHaveLength(1);
  });

  it('puts the stock back when an order is cancelled', async () =&gt; {
    const productId = await createProduct(3);
    const headers = await signUp('cancel@example.com');
    await app.inject({ method: 'PUT', url: \`/cart/items/\${productId}\`, headers, payload: { quantity: 3 } });
    const order = (await app.inject({ method: 'POST', url: '/orders', headers })).json&lt;{ id: string }&gt;();

    const cancelled = await app.inject({ method: 'POST', url: \`/orders/\${order.id}/cancel\`, headers });
    expect(cancelled.json()).toMatchObject({ status: 'cancelled' });
    const product = await app.inject({ method: 'GET', url: \`/products/\${productId}\` });
    expect(product.json()).toMatchObject({ stock: 3 });
    expect((await app.inject({ method: 'POST', url: \`/orders/\${order.id}/cancel\`, headers })).statusCode).toBe(409);
  });
});</code></pre>
<p>Create the test database once, then run the suite:</p>
<pre data-lang="bash"><code>$ docker exec shop-db psql -U postgres -c "CREATE DATABASE shop_test"
$ TEST_DATABASE_URL=postgres://postgres:shop@localhost:5432/shop_test npm run test:e2e

 Test Files  1 passed (1)
      Tests  4 passed (4)</code></pre>
<p>Replace the stock <code>UPDATE</code> in <code>checkout()</code> with a read, a check in JavaScript and a write, and "sells the last unit exactly once" fails: several of the ten customers get an order.</p>
<p>The JWT tutorial's <a href="#/tutorials/rest-api-jwt-authentication#test-it">refresh-token store test</a> applies here unchanged. Both test files truncate tables of the same database, so run them one after the other, with <code>npm run test:e2e -- --no-file-parallelism</code>.</p>
<h2 id="production-checklist">Production checklist</h2>
<p>Everything in the JWT tutorial's <a href="#/tutorials/rest-api-jwt-authentication#production-checklist">checklist</a> applies. For the shop in particular:</p>
<ul>
<li><strong>Size the connection pool for checkout.</strong> Each checkout holds a connection for the length of its transaction, and checkouts of a popular product queue on its row lock. Keep transactions short: nothing in <code>checkout()</code> waits on anything but the database, and it should stay that way. Call a payment provider before or after the transaction, never inside it.</li>
<li><strong>Take payment with an idempotency key.</strong> A checkout is safe to retry because the cart is gone after the first one. A payment isn't: a retried charge charges twice. The provider's API takes a key; send the order's id. To make your own payment endpoint safe to retry, see <a href="#/reliability/idempotency">Idempotency keys</a>.</li>
<li><strong>Never trust a price from the client.</strong> The order's prices come from the <code>products</code> table at the moment of checkout. A client that sends a price or a total is ignored by construction here; keep it that way when you add discounts.</li>
<li><strong>Keep deactivating products instead of deleting them.</strong> Order items refer to them.</li>
<li><strong>Give production its own Observe key pair</strong>, from the project's <strong>API Keys</strong> page, as <code>OBSERVE_APP_KEY</code> and <code>OBSERVE_APP_SECRET</code> in the platform's environment: <code>start:prod</code> doesn't load <code>.env</code>. Then watch checkout: lock waits on a popular product show up as slow checkouts, not as errors. <a href="#/observability/overview">NestJS Observe</a> records every request with a trace of its spans, SQL statements included, and p95 latency per route, so a checkout that slows down under a sale is visible before customers complain.</li>
<li><strong>Give staff accounts a second factor.</strong> A staff token can rewrite the catalog's prices. See <a href="#/security/authentication#add-two-factor-authentication">Add two-factor authentication</a>, and require it on staff routes with <code>@Authenticate()</code>.</li>
</ul>
<h2 id="whats-next">What's next</h2>
<ul>
<li>Take payments, and mark orders paid from the provider's webhook: <a href="#/tutorials/payments-webhooks">Accept payments with webhooks</a>.</li>
<li>Send order confirmations, outside the request: <a href="#/application/mail">Mail</a> and <a href="#/application/queues">Queues</a>. To send an event only once the order's transaction has committed, use the <a href="#/reliability/outbox">transactional outbox</a>.</li>
<li>Let customers see per-order permissions, or give staff finer roles: <a href="#/security/authorization">Authorization</a>.</li>
<li>See slow checkouts and lock waits in production, request by request: <a href="#/observability/overview">Observability</a>.</li>
</ul>
`
})
