registerDocument("/security/authorization", {
  ko: `<p><code>@nestjs/authorization</code>은 정책으로 허가를 표현합니다. "이 사용자는 이것을합니까?"라는 방법의 대답을 갖는 클래스. 정책은 일반 프로바이더이므로 서비스 거부 할 수 있으며, 모든 체크는 정책 방법에 대해 입력해야 합니다. Policies는 Prisma, Drizzle 및 Kysely return을 포함한 모든 데이터 모양에서 작동합니다.</p>
<blockquote>
<p><strong>Hint</strong>는 완전한 애플리케이션에 대한 정책을 볼 수 있도록 Node.js에서 전자 상거래 백엔드를 따르고, 직원은 카탈로그를 편집하거나 Node.js에서 프로젝트 관리 API를 구축하고, 권한이 기록되어 있는지 확인합니다. <a href="#/tutorials/ecommerce-backend">↗ Build an e-commerce backend in Node.js</a> <a href="#/tutorials/project-management-api">↗ Build a project-management API in Node.js</a></p>
</blockquote>
<p>이 튜토리얼에서는 고양이 음식 및 공급을위한 온라인 상점의 API에 권한을 추가 할 수 있습니다.</p>
<ul>
<li>고객 및 고객 검색 게시 제품. 직원도 초안을 볼 수 있으며 직원은 카탈로그를 편집합니다.</li>
<li>고객은 자신의 주문을 볼 수 있습니다. 직원은 그들 모두를 볼 수 있습니다.</li>
<li>직원의 환불 주문만 지불하면 한분만 지불하고, 한분당 재정 세트만 지급됩니다. 아무도 배송한 주문의 환불을받습니다.</li>
<li>관리자는 제한없이 카탈로그를 관리합니다.</li>
</ul>
<p>길은 각 종류의 체크가 (편도 또는 서비스에서)에 속한 곳에 볼 수 있으며, denial이 401이고 403이고, 정책 테스트 방법.</p>
<h2 id="prerequisites">사전 준비</h2>
<p>이 튜토리얼은 <a href="#/security/authentication">인증</a> 튜토리얼을 계속합니다. 상점은 <code>@nestjs/authentication</code>과 함께 사용자에게 표시하고이 페이지는 그들이 할 수 있는 것을 결정합니다. 패키지를 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/authorization</code></pre>
<p>아래 파일이 표시된 경우, 아래 파일이 페이지가 다시 표시됩니다. 인증 튜토리얼의 애플리케이션은 모바일 앱에 토큰을 생성하고 모바일 앱의 로그인으로 감소한 후 곰거 토큰의 암호를 제거했습니다. ORM이 반환할 때, 동일한 일반 객체입니다: <a href="#/security/authentication#issue-tokens-to-the-mobile-app">↗ issues tokens to the mobile app</a></p>
<pre data-lang='typescript title="src/users/user.ts"'><code>export type Role = 'customer' | 'staff' | 'admin';

export interface User {
  id: string;
  email: string;
  /** Whether the owner proved the address to us, e.g. by using a magic link. */
  emailVerified: boolean;
  roles: Role[];
}</code></pre>
<p>사용자 테이블에 4 개의 데모 계정 스탠드 : 2 개의 고객 (Alice and Bob), 직원 회원 (Sam) 및 Ada, 직원 및 관리자. 그들의 ids는 고정되어 있으므로 데모 주문 및 테스트는 다음과 같습니다.</p>
<pre data-lang='typescript title="src/users/demo-users.ts"'><code>import type { User } from './user.js';

/**
 * The demo accounts. They all sign in with the password "catnip4all", and the
 * seeded orders refer to their ids.
 */
export const alice: User = {
  id: '1f794c55-472e-42b9-8913-4114964ed6fb',
  email: 'alice@example.com',
  emailVerified: true,
  roles: ['customer'],
};

export const bob: User = {
  id: 'fc27b5c1-62b5-494e-9924-28a66d387fd1',
  email: 'bob@example.com',
  emailVerified: true,
  roles: ['customer'],
};

export const sam: User = {
  id: '208a223b-3503-4255-83e7-22d290e331c3',
  email: 'sam@example.com',
  emailVerified: true,
  roles: ['staff'],
};

export const ada: User = {
  id: 'ae34ca97-f82b-49ab-b332-8808f3b0e240',
  email: 'ada@example.com',
  emailVerified: true,
  roles: ['staff', 'admin'],
};

export const demoUsers = [alice, bob, sam, ada];</code></pre>
<p><code>UsersRepository</code>은 인증 튜토리얼의 두 가지 방법이 페이지의 필요성을 가지고 있습니다. 그것은 시작에 데모 계정을 종자, 그리고 <code>User</code> 객체는 그것을 떠나: 암호 해시 내부에 머물.</p>
<pre data-lang='typescript title="src/users/users.repository"'><code>import { Injectable, type OnModuleInit } from '@nestjs/common';
import { PasswordHasher } from '@nestjs/authentication';
import { demoUsers } from './demo-users.js';
import type { User } from './user.js';

interface UserRow extends User {
  passwordHash: string | null;
}

/**
 * In-memory stand-in for your data layer (Prisma, Drizzle, TypeORM, ...).
 * Only \`User\` objects leave this class: password hashes stay inside.
 */
@Injectable()
export class UsersRepository implements OnModuleInit {
  private readonly rows = new Map&lt;string, UserRow&gt;();

  constructor(private readonly passwordHasher: PasswordHasher) {}

  async onModuleInit() {
    // Seeds the demo accounts, all with the password "catnip4all".
    const passwordHash = await this.passwordHasher.hash('catnip4all');
    for (const user of demoUsers) {
      this.rows.set(user.id, { ...user, passwordHash });
    }
  }

  async findById(id: string): Promise&lt;User | null&gt; {
    const row = this.rows.get(id);
    return row ? toUser(row) : null;
  }

  /** For password sign-in only. */
  async findCredentials(email: string): Promise&lt;{ user: User; passwordHash: string | null } | null&gt; {
    const row = this.findRow(email);
    return row ? { user: toUser(row), passwordHash: row.passwordHash } : null;
  }

  private findRow(email: string) {
    const normalized = normalize(email);
    return [...this.rows.values()].find((row) =&gt; row.email === normalized);
  }
}

const normalize = (email: string) =&gt; email.trim().toLowerCase();
const toUser = ({ id, email, emailVerified, roles }: UserRow): User =&gt; ({ id, email, emailVerified, roles: [...roles] });</code></pre>
<pre data-lang='typescript title="src/users/users.module"'><code>import { Module } from '@nestjs/common';
import { UsersRepository } from './users.repository.js';

@Module({
  providers: [UsersRepository],
  exports: [UsersRepository],
})
export class UsersModule {}</code></pre>
<p>토큰은 모바일 앱에 인증 튜토리얼 문제 중 하나입니다. 짧은 라이브 JWT 액세스 토큰은 루트 모듈이 <code>AuthenticationModule</code>로 전달되는 <code>accessToken</code> 옵션에 의해 한 번 설명되었습니다. 서명 비밀은 인증 튜토리얼 <code>.env</code> 파일에서 <code>JWT_SECRET</code>, 적어도 32 바이트입니다.</p>
<pre data-lang="bash"><code># Generate with: openssl rand -base64 32
JWT_SECRET=</code></pre>
<blockquote>
<p><strong>Hint</strong> 자습서는 <code>process.env</code>을 직접 읽고, 짧은 체류. 애플리케이션에서 검증 스키마 <a href="#/application/configuration">@nestjs/config</a>를 통해 환경을로드하므로 누락 된 비밀은 시작시 애플리케이션을 중지하고 <code>ConfigService</code>에서 읽습니다.</p>
</blockquote>
<p><code>JwtAuth</code>은 <code>accessToken</code> 옵션으로 Bearer 토큰을 검증하고 토큰의 사용자를로드합니다. 그것은 생성자에서 <code>AuthenticationRegistry</code>를 사용하여 자체를 등록하고, 가드가 그것에 대해 배우는 방법을 보여줍니다.</p>
<pre data-lang='typescript title="src/auth/jwt-auth.provider"'><code>import { Injectable } from '@nestjs/common';
import { AuthenticationRegistry, JwtBearerProvider, type JwtClaims } from '@nestjs/authentication';
import type { User } from '../users/user.js';
import { UsersRepository } from '../users/users.repository.js';

@Injectable()
export class JwtAuth extends JwtBearerProvider&lt;User&gt; {
  constructor(
    private readonly usersRepository: UsersRepository,
    registry: AuthenticationRegistry,
  ) {
    // The key, issuer and audience come from the \`accessToken\` options.
    super({ realm: 'store' });
    // Adds this provider to the chain the guard runs for every request.
    registry.registerProvider(this);
  }

  // Called after the signature and claims checked out.
  // Returning null (the user was deleted) rejects the token.
  validate({ sub }: JwtClaims) {
    return sub ? this.usersRepository.findById(sub) : null;
  }
}</code></pre>
<p><code>CredentialsService</code>은 저장한 해시에 대한 암호를 확인하고 패키지의 <code>PasswordHasher</code>와 함께 <code>null</code>를 알 수 없는 이메일과 같은 잘못된 암호를 답합니다.</p>
<pre data-lang='typescript title="src/auth/credentials.service"'><code>import { Injectable } from '@nestjs/common';
import { PasswordHasher } from '@nestjs/authentication';
import type { User } from '../users/user.js';
import { UsersRepository } from '../users/users.repository.js';

@Injectable()
export class CredentialsService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly passwordHasher: PasswordHasher,
  ) {}

  /** The user, or \`null\` when the email or the password is wrong. */
  async verify(email: string, password: string): Promise&lt;User | null&gt; {
    const found = await this.usersRepository.findCredentials(email);
    // With no account (or no password), verify() checks a dummy hash, so the
    // response time does not reveal which emails are registered.
    const valid = await this.passwordHasher.verify(password, found?.passwordHash);
    if (!valid || !found?.passwordHash) {
      return null;
    }
    return found.user;
  }
}</code></pre>
<p><code>TokensController</code>는 토큰의 이메일과 암호를 교환합니다. 요청된 신체는 이미 사용 중인 모든 애플리케이션에 유효합니다. 이 페이지의 모든 DTO는 두 번, 데코레이터와 Zod 스키마 클래스로, 그래서 당신이 가지고있는 스타일을 선택하고 다른 목록을 건너 뛰기:</p>
<pre data-lang='typescript title="src/auth/auth.dto"'><code>import { IsEmail, IsString } from 'class-validator';

export class SignInDto {
  @IsEmail()
  email: string;

  @IsString()
  password: string;
}</code></pre>
<pre data-lang='typescript title="src/auth/auth.schemas"'><code>import { z } from 'zod';

export const signInSchema = z.object({
  email: z.email(),
  password: z.string(),
});
export type SignInDto = z.infer&lt;typeof signInSchema&gt;;</code></pre>
<p><code>TokenService.issue()</code>은 동일한 <code>accessToken</code> 옵션으로 액세스 토큰을 표시하고 새로 고침 토큰으로 반환합니다.</p>
<pre data-lang='typescript title="src/auth/tokens.controller"'><code>import { Body, Controller, HttpCode, Post, UnauthorizedException } from '@nestjs/common';
import { Public, TokenService } from '@nestjs/authentication';
import { SignInDto } from './auth.dto.js';
import { CredentialsService } from './credentials.service.js';

@Public()
@Controller('auth/token')
export class TokensController {
  constructor(
    private readonly credentialsService: CredentialsService,
    private readonly tokenService: TokenService,
  ) {}

  @Post()
  @HttpCode(200)
  async issue(@Body() body: SignInDto) {
    const user = await this.credentialsService.verify(body.email, body.password);
    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }
    return this.tokenService.issue(user.id, {
      method: 'password',
      // \`amr\` goes into this access token and into every refreshed one.
      claims: { amr: ['pwd'] },
    });
  }
}</code></pre>
<p>Zod schema로, 몸 모수는 종류 대신에 그것의 schema를 선언합니다:</p>
<pre data-lang='typescript title="src/auth/tokens.controller"'><code>import { signInSchema, type SignInDto } from './auth.schemas.js';
// ...
@Post()
@HttpCode(200)
async issue(@Body({ schema: signInSchema }) body: SignInDto) {
  // ...
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The DTOs는 유효성 관에 의해서만 시행됩니다: <code>ValidationPipe</code>의 <code>AppModule</code> 또는 <code>useGlobalPipes()</code>를 <code>main.ts</code>의 <code>APP_PIPE</code> 프로바이더로 전 세계적으로 결합하십시오. Zod 스키마와 <code>StandardSchemaValidationPipe</code>를 대신하는 동일한 방법을 결합합니다. 신청은 하나 또는 다른 사람을 사용합니다. <a href="#/application/validation">유효성 검사</a>는 각 옵션이 있습니다.</p>
</blockquote>
<pre data-lang='typescript title="src/auth/auth.module"'><code>import { Module } from '@nestjs/common';
import { UsersModule } from '../users/users.module.js';
import { CredentialsService } from './credentials.service.js';
import { JwtAuth } from './jwt-auth.provider.js';
import { TokensController } from './tokens.controller.js';

@Module({
  imports: [UsersModule],
  controllers: [TokensController],
  providers: [JwtAuth, CredentialsService],
})
export class AuthModule {}</code></pre>
<p>인증은 <code>request.user</code>에 서명 된 <code>User</code>을 넣었으며 <code>@CurrentUser()</code>는 핸들러로 주입합니다. 즉 모든 권한이 필요합니다.</p>
<h2 id="register-the-authorization-module">권한 모듈을 등록합니다.</h2>
<p>루트 모듈에서 <code>AuthenticationModule</code> 옆에 <code>AuthorizationModule</code> 가져 오기. <code>AuthenticationModule</code>는 <code>accessToken</code> 옵션과 인증 튜토리얼에서 등록되어 있습니다. <code>JwtAuth</code>는 <code>AuthModule</code>의 프로바이더입니다.</p>
<pre data-lang='typescript title="src/app.module"'><code>import { Module } from '@nestjs/common';
import { AuthenticationModule } from '@nestjs/authentication';
import { AuthorizationModule } from '@nestjs/authorization';
import { AuthModule } from './auth/auth.module.js';

@Module({
  imports: [
    // Authentication first: its guard sets request.user, which authorization reads.
    AuthenticationModule.forRootAsync({
      useFactory: () =&gt; ({
        accessToken: {
          key: process.env.JWT_SECRET!,
          issuer: 'https://api.example.com',
          audience: 'mobile-app',
          ttl: '15m',
        },
      }),
    }),
    AuthorizationModule.forRoot(),
    AuthModule,
  ],
})
export class AppModule {}</code></pre>
<p><code>forRoot()</code>는 모듈을 전 세계적으로 등록합니다. 그것은 세 가지입니다.</p>
<ul>
<li><code>AuthorizationService</code>을 제공합니다. 여기서 코드를 체크 아웃 할 수 있습니다.</li>
<li>그것은 글로벌 가드로 <code>AuthorizationGuard</code>를 등록합니다. 가드가 <code>@Can()</code> 데코레이터를 실행하면 다음 단계에 추가되고, 기본적으로 denies : 핸들러는 <code>@Can()</code>, <code>@Can.Anyone()</code>, <code>@nestjs/authentication</code>에서 @nestjs()로 계산할 때만 체크를 선언합니다. <code>POST /auth/token</code>은 <code>@Public()</code>이므로 작동을 유지합니다.</li>
<li>서비스 보고서가 401 또는 403로 보고되었음을 알립니다. forbidden 사용자로부터 손님에게 알리고 허가를 노출시키는 것은 설명합니다. <a href="#/security/authorization#tell-guests-from-forbidden-users-and-expose-permissions">↗ Tell guests from forbidden users, and expose permissions</a></li>
</ul>
<p><code>@Can()</code>이 잊어버린 경로는 따라서 닫히지 않고, 열리지 않았습니다. 시작시, 모듈은 모든 핸들러를 제거 할 것입니다. 이 방법을 거부하므로 목록은 마이그레이션이 시작되는 곳입니다. 참고에는 전체 규칙이 있습니다. <a href="#/security/authorization#what-a-route-declares">↗ reference</a></p>
<p>패키지는 글로벌 가드를 등록하고, 가져오기 주문은 모두. Nest는 글로벌 가드를 순서대로 스캔 모듈로 실행하므로 <code>AuthenticationModule</code>은 먼저 진행합니다. 역 순서에서, 허가 감시는 어떤이 <code>request.user</code>를 놓기 전에 실행될 것입니다, 그래서 각 <code>@Can()</code> 체크는 손님을 볼 것입니다, 그리고 서명한 직원 일원은 직원 전용 노선에 401를 얻을 것입니다. <code>AuthorizationModule</code>는 시작 순서 확인: 그것은 감시 운반을 표시하는 감적에 의해 <code>AuthenticationGuard</code>를 인식하고, 그 가드가 두 번째로 올 때, 앱은 시작을 거부, 두 가드와 수정을 두는 오류.</p>
<blockquote>
<p>Passport <code>AuthGuard()</code>의 하위 클래스와 같은 다른 인증 가드를 경고, 같은 마커를 수행, 그래서 체크는 클래스 이름에 의해 만 갈 수 있습니다. 잘못된 순서에서, 그것은 오류를 로그, 앱 시작, 모든 <code>@Can()</code> 체크는 서명 된 사용자를 손님으로 치료합니다. <code>app.useGlobalGuards()</code>: Nest는 <code>APP_GUARD</code>를 가진 이러한 감시를 기록합니다. 이 감시는 모든 <code>APP_GUARD</code> 후에 그 방법을 추가했습니다, 그래서 그들은 항상 허가 감시 후에 오고, 체크는 그(것)들을 볼 수 없습니다.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> 가드는 <code>request.user</code>에서 사용자를 읽고 WebSockets, microservices 및 GraphQL의 해당 장소에서. <code>@nestjs/authentication</code>로, WebSocket 또는 <code>graphql-ws</code> 소켓에, 그것은 각 메시지 또는 가동의 사용자, 소켓이 참조 설명과 같이, 입니다. 인증이 다른 사용자를 저장하면, <code>getUser</code> 함수를 <code>forRoot()</code>로 전달하거나 프로바이더가 필요로 할 때 <code>forRootAsync()</code> 공장에서 반환합니다. <code>@UseGuards()</code>로 인증된 경우, 글로벌 가드보다는, 인증 가드 후 false 및 list <code>AuthorizationGuard</code>를 통과합니다. <a href="#/security/authorization#reference">↗ reference</a></p>
</blockquote>
<h2 id="write-a-policy-for-products">제품에 대한 정책을 작성합니다.</h2>
<p>제품은 일반 객체이므로, slug에 의해 식별하고, 정본 튜토리얼에서 것과 같이 센트로 가격.</p>
<pre data-lang='typescript title="src/products/product.ts"'><code>export interface Product {
  /** A slug, such as \`salmon-kibble-2kg\`. */
  id: string;
  name: string;
  /** In cents. */
  price: number;
  published: boolean;
}

export type ProductInput = Omit&lt;Product, 'id'&gt;;</code></pre>
<p>정책은 <code>@Policy()</code>로 장식 된 클래스입니다. 첫번째 매개변수가 사용자이고 <code>boolean</code> 또는 <code>Promise&lt;boolean&gt;</code>를 반환하는 각 방법은 능력입니다. 리터 <code>true</code>만 허용됩니다. 다른 값의 부인도, 진실한 것.</p>
<pre data-lang='typescript title="src/products/product.policy"'><code>import { Policy } from '@nestjs/authorization';
import type { User } from '../users/user.js';
import type { Product } from './product.js';

const isStaff = (user: User | null) =&gt; !!user?.roles.includes('staff');

@Policy()
export class ProductPolicy {
  // \`null\` is a guest. Everyone sees published products; staff also see drafts.
  view(user: User | null, product: Product) {
    return product.published || isStaff(user);
  }

  viewDrafts(user: User | null) {
    return isStaff(user);
  }

  create(user: User | null) {
    return isStaff(user);
  }

  update(user: User | null) {
    return isStaff(user);
  }
}</code></pre>
<p>사용자 매개 변수의 유형은 결정입니다. <code>User | null</code>은 <code>null</code>로 도착한 손님도 실행할 수 있습니다. <code>null</code>, <code>view</code>, <code>viewDrafts</code>를 이용하시면, 모든 기능을 조회할 수 있습니다.</p>
<p><code>ProductsService</code>은 두 가지 방법으로 정책을 사용합니다. <code>can()</code>는 <code>true</code> 또는 <code>false</code>로 해결합니다. 목록이 초안을 포함했는지 결정합니다. <code>authorize()</code>는 능력이 denies 때 던져, 그래서 <code>findOne()</code>는 그것을 볼 수없는 누군가에게 초안을 반환하지 않습니다.</p>
<pre data-lang='typescript title="src/products/products.service"'><code>import { Injectable, NotFoundException } from '@nestjs/common';
import { AuthorizationService } from '@nestjs/authorization';
import type { User } from '../users/user.js';
import type { Product, ProductInput } from './product.js';
import { ProductPolicy } from './product.policy.js';

@Injectable()
export class ProductsService {
  // Stands in for your products table.
  private readonly products: Product[] = [
    { id: 'salmon-kibble-2kg', name: 'Salmon kibble, 2 kg', price: 2499, published: true },
    { id: 'clumping-litter-10l', name: 'Clumping litter, 10 l', price: 1599, published: true },
    { id: 'heated-cat-bed', name: 'Heated cat bed', price: 5499, published: false },
  ];

  constructor(private readonly authorizationService: AuthorizationService) {}

  async findAll(user: User | null) {
    const withDrafts = await this.authorizationService.can(ProductPolicy, 'viewDrafts', user);
    return withDrafts ? this.products : this.products.filter((product) =&gt; product.published);
  }

  async findOne(user: User | null, id: string) {
    const product = this.find(id);
    await this.authorizationService.authorize(ProductPolicy, 'view', user, product);
    return product;
  }

  create(input: ProductInput) {
    const product = { ...input, id: slug(input.name) };
    this.products.push(product);
    return product;
  }

  update(id: string, changes: Partial&lt;ProductInput&gt;) {
    return Object.assign(this.find(id), changes);
  }

  remove(id: string) {
    this.products.splice(this.products.indexOf(this.find(id)), 1);
  }

  private find(id: string) {
    const product = this.products.find((product) =&gt; product.id === id);
    if (!product) {
      throw new NotFoundException();
    }
    return product;
  }
}

/** \`Sisal scratching post\` → \`sisal-scratching-post\`. */
const slug = (name: string) =&gt; name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');</code></pre>
<p>특정 기록에 따라 생성 및 업데이트 제품은 특정한 기록에 따라 다르지 않습니다. 따라서 그 검사는 경로에 이동합니다. 그 경로의 몸은 DTO, 클래스 또는 Zod 스키마; 업데이트는 새로운 제품의 필드의 어떤 하위 세트를 가지고:</p>
<pre data-lang='typescript title="src/products/products.dto"'><code>import { PartialType } from '@nestjs/mapped-types';
import { IsBoolean, IsPositive, IsString, MinLength } from 'class-validator';

export class CreateProductDto {
  @IsString()
  @MinLength(1)
  name: string;

  @IsPositive()
  price: number;

  @IsBoolean()
  published: boolean;
}

/** Any subset of the fields above. */
export class UpdateProductDto extends PartialType(CreateProductDto) {}</code></pre>
<pre data-lang='typescript title="src/products/products.schemas"'><code>import { z } from 'zod';

export const createProductSchema = z.object({
  name: z.string().min(1),
  price: z.number().positive(),
  published: z.boolean(),
});
export type CreateProductDto = z.infer&lt;typeof createProductSchema&gt;;

/** Any subset of the fields above. */
export const updateProductSchema = createProductSchema.partial();
export type UpdateProductDto = z.infer&lt;typeof updateProductSchema&gt;;</code></pre>
<p><code>@Can(ProductPolicy, 'create')</code>는 핸들러가 실행하기 전에 <code>create(user)</code>를 호출합니다.</p>
<pre data-lang='typescript title="src/products/products.controller"'><code>import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { Authenticate, CurrentUser } from '@nestjs/authentication';
import { Can } from '@nestjs/authorization';
import type { User } from '../users/user.js';
import { ProductPolicy } from './product.policy.js';
import { CreateProductDto, UpdateProductDto } from './products.dto.js';
import { ProductsService } from './products.service.js';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  @Authenticate({ optional: true })
  @Can.Anyone()
  findAll(@CurrentUser() user: User | null) {
    return this.productsService.findAll(user);
  }

  @Get(':id')
  @Authenticate({ optional: true })
  @Can.Anyone()
  findOne(@CurrentUser() user: User | null, @Param('id') id: string) {
    return this.productsService.findOne(user, id);
  }

  @Post()
  @Can(ProductPolicy, 'create')
  create(@Body() input: CreateProductDto) {
    return this.productsService.create(input);
  }

  @Patch(':id')
  @Can(ProductPolicy, 'update')
  update(@Param('id') id: string, @Body() changes: UpdateProductDto) {
    return this.productsService.update(id, changes);
  }
}</code></pre>
<p>Zod 스키마와 함께, 몸 매개 변수는 클래스 대신 스키마를 선언:</p>
<pre data-lang='typescript title="src/products/products.controller"'><code>import { createProductSchema, updateProductSchema, type CreateProductDto, type UpdateProductDto } from './products.schemas.js';
// ...
@Post()
@Can(ProductPolicy, 'create')
create(@Body({ schema: createProductSchema }) input: CreateProductDto) {
  return this.productsService.create(input);
}

@Patch(':id')
@Can(ProductPolicy, 'update')
update(@Param('id') id: string, @Body({ schema: updateProductSchema }) changes: UpdateProductDto) {
  return this.productsService.update(id, changes);
}</code></pre>
<p>경로가 손님이 인증의 결정인지 여부, 정책의. 읽힌 경로는 <code>@Authenticate()</code>을 <code>optional: true</code>로 사용합니다. 유효한 토큰의 요청은 사용자를 얻고 <code>@CurrentUser()</code>가 주입하는 <code>null</code>를 계속하지 않고 요청합니다. 꾸러미가없는 손님은 401을 모든 정책 ran 전에 얻을 것입니다. <code>@Public()</code> 대신, 인증은 완전히 토큰을 무시하므로 Sam은 게스트로 검색하고 초안을 볼 수 없습니다.</p>
<p>읽는 경로는 서비스에 체크, 그래서 그들은 <code>@Can.Anyone()</code> 선언: 누군가가 그들을 호출 할 수 있도록, <code>ProductsService</code> 각 통화자가 볼 것을 결정. 그것 없이, 감시는 그(것)들을 거부할 것입니다.</p>
<p><code>@Can()</code>은 유형 검사됩니다. misspelled 능력은 컴파일되지 않습니다.</p>
<pre data-lang="typescript"><code>@Post()
@Can(ProductPolicy, 'craete')
// error TS2345: Argument of type '"craete"' is not assignable to parameter of type '"create" | "update" | "view" | "viewDrafts"'.
create(@Body() input: CreateProductDto) {}</code></pre>
<p>오류는 경로에서 작동 할 수 있는 능력을 나열합니다. 사용자가 매개 변수가 <code>null</code>을 허용하는 경우, 가드가 사용자인지 알 수 없습니다. <code>view</code>는 그들 중 하나이지만 <code>@Can(ProductPolicy, 'view')</code>는 여전히 컴파일되지 않습니다 (<code>Expected 3 arguments, but got 2</code>) : <code>view</code>는 또한 제품을 가지고 있으며, 가드에는 통과 할 수 없습니다. <code>findOne()</code>에서 기록이 서비스에 속한 경우, 해당 레코드를 확인해야 합니다. URL에서 ID만 필요로 하는 체크는 경로 매개변수 쇼를 확인한 것과 같이, 경로에 체재할 수 있습니다. <a href="#/security/authorization#check-a-route-parameter">↗ Check a route parameter</a></p>
<p>마지막으로, 그것의 기능 단위의 프로바이더로 정책을 등록하십시오:</p>
<pre data-lang='typescript title="src/products/products.module"'><code>import { Module } from '@nestjs/common';
import { ProductPolicy } from './product.policy.js';
import { ProductsController } from './products.controller.js';
import { ProductsService } from './products.service.js';

@Module({
  controllers: [ProductsController],
  providers: [ProductsService, ProductPolicy],
})
export class ProductsModule {}</code></pre>
<p><code>ProductsModule</code>을 <code>imports</code>로 <code>AppModule</code>에 추가합니다. <code>@Policy()</code>는 또한 클래스 주입 가능하고, 권한 모듈은 앱의 모든 정책 프로바이더를 발견, 그것이 등록되어. <code>AuthorizationModule.forRoot()</code>의 <code>policies</code> 옵션에서 <code>policies</code>를 나열합니다.</p>
<blockquote>
<p><strong>Hint</strong> 만약 <code>@Can()</code>포인트가 정책에 등록되지 않은 경우, 앱은 시작을 거부하고 오류가 handler를 지정합니다.</p>
</blockquote>
<h2 id="check-orders-record-by-record">기록에 의해 주문 기록을 확인합니다.</h2>
<p>순서는 인증 튜토리얼의: 그것은 고객에 속한다, <code>userId</code>, 몇 가지 주를 통해 이동:</p>
<pre data-lang='typescript title="src/orders/order.ts"'><code>export interface OrderItem {
  productId: string;
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  /** In cents. */
  total: number;
  status: 'pending' | 'paid' | 'shipped' | 'refunded';
}</code></pre>
<p>Alice가 Bob의 주문 중 하나를 볼 수 있는지 여부는 순서에 따라 달라집니다. 따라서 이러한 능력은 두 번째 인수로 주문을합니다.</p>
<pre data-lang='typescript title="src/orders/order.policy"'><code>import { Policy } from '@nestjs/authorization';
import type { User } from '../users/user.js';
import type { Order } from './order.js';

@Policy()
export class OrderPolicy {
  viewAll(user: User) {
    return user.roles.includes('staff');
  }

  // Customers see their own orders; staff see everyone's.
  view(user: User, order: Order) {
    return order.userId === user.id || user.roles.includes('staff');
  }

  // Staff refund paid orders. Pending, shipped and refunded orders
  // can't be refunded by anyone.
  refund(user: User, order: Order) {
    return user.roles.includes('staff') &amp;&amp; order.status === 'paid';
  }
}</code></pre>
<p>이 능력은 <code>User</code>, <code>User | null</code>가 아닙니다. 모든 주문 경로는 서명된 사용자를 필요로 하고, 서비스 통화만 이렇게 말할 수 있는 능력이 필요합니다. 컴파일러는 콜러가 체크하기 전에 누락된 사용자를 룰 수 있도록 합니다.</p>
<p>4 데모 주문은 데모 계정과 같은 고정 아이와 함께 주문 테이블에 서 있습니다. 앨리스는 유료 및 배송 주문이 있으며, Bob은 연어 키블의 5 개의 가방 중 하나 (124.95, 이는 정책이 서비스를 거부 할 때) 및 구출 한 것을 지불했습니다. <a href="#/security/authorization#inject-a-service-into-a-policy">↗ a policy injects a service</a></p>
<pre data-lang='typescript title="src/orders/demo-orders.ts"'><code>import { alice, bob } from '../users/demo-users.js';
import type { Order } from './order.js';

/** The demo orders: Alice has a paid and a shipped one, Bob a paid and a pending one. */
export const alicePaid: Order = {
  id: 'b69f25e7-db50-4abe-86d3-2ef2bd148009',
  userId: alice.id,
  items: [{ productId: 'salmon-kibble-2kg', quantity: 1 }],
  total: 2499,
  status: 'paid',
};

export const aliceShipped: Order = {
  id: 'd626a0c1-4122-4f83-ab7a-b009c26f35c7',
  userId: alice.id,
  items: [{ productId: 'clumping-litter-10l', quantity: 1 }],
  total: 1599,
  status: 'shipped',
};

export const bobPaid: Order = {
  id: '0ea8343b-879d-4b83-884b-6d5bb02f802f',
  userId: bob.id,
  items: [{ productId: 'salmon-kibble-2kg', quantity: 5 }],
  total: 12495,
  status: 'paid',
};

export const bobPending: Order = {
  id: '7e7023d3-cb2a-48d2-8c4e-20c07e6b8c06',
  userId: bob.id,
  items: [{ productId: 'clumping-litter-10l', quantity: 1 }],
  total: 1599,
  status: 'pending',
};

export const demoOrders = [alicePaid, aliceShipped, bobPaid, bobPending];</code></pre>
<p><code>OrdersService</code>는 순서를 적재하고, 그 후에 그것에 대하여 허가합니다:</p>
<pre data-lang='typescript title="src/orders/orders.service"'><code>import { Injectable, NotFoundException } from '@nestjs/common';
import { AuthorizationService } from '@nestjs/authorization';
import type { User } from '../users/user.js';
import { demoOrders } from './demo-orders.js';
import type { Order } from './order.js';
import { OrderPolicy } from './order.policy.js';

@Injectable()
export class OrdersService {
  // Stands in for your orders table: copies, since a refund changes an order's status.
  private readonly orders: Order[] = demoOrders.map((order) =&gt; ({ ...order }));

  constructor(private readonly authorizationService: AuthorizationService) {}

  async findAll(user: User) {
    // Filter lists in the query; policies check one record at a time.
    return (await this.authorizationService.can(OrderPolicy, 'viewAll', user))
      ? this.orders
      : this.orders.filter((order) =&gt; order.userId === user.id);
  }

  async findOne(user: User, id: string) {
    const order = this.find(id);
    await this.authorizationService.authorize(OrderPolicy, 'view', user, order);
    return order;
  }

  async refund(user: User, id: string) {
    const order = this.find(id);
    await this.authorizationService.authorize(OrderPolicy, 'refund', user, order);
    // Refund the payment through the payment provider here, then record it.
    order.status = 'refunded';
    return order;
  }

  private find(id: string) {
    const order = this.orders.find((order) =&gt; order.id === id);
    if (!order) {
      throw new NotFoundException();
    }
    return order;
  }
}</code></pre>
<p>정책 클래스가 기능의 서명에서 입력 한 후 모든 것 : 기능 이름, 사용자 및 순서. 놓칠 수 있는 능력, 누락된 순서, 또는 <code>Order</code>가 컴파일되지 않는 객체, <code>null</code>가 될 수 있는 사용자는 하지 않습니다:</p>
<pre data-lang="typescript"><code>async show(user: User | null, order: Order) {
  await this.authorizationService.authorize(OrderPolicy, 'view', user, order);
  // error TS2345: Argument of type 'User | null' is not assignable to parameter of type 'User'.
}</code></pre>
<p>목록은 하나씩 주문할 수 없습니다. 그것은 쿼리를 사용할 수 있는 질문을 (이 사용자는 각 주문 참조?) 및 데이터베이스에 필터. 모든 것을 적재한 후에 각 행을 검사하는 것은 너무 많이 흠뻑 취할 것입니다.</p>
<p>컨트롤러에서 아닌 서비스에 체크하면 모든 콜러가 동일한 규칙을 얻습니다. 컨트롤러, GraphQL 결의자 또는 환불 요청을 처리하는 큐어 작업자.</p>
<p>컨트롤러는 서명된 사용자를 따라 전달합니다. 인증 튜토리얼 <code>OrdersService</code> 대신 <code>AuthenticationContext</code>에서 읽어; 여기에 매개 변가져오기니다, 그래서 서비스의 서명은 그의 권한을 확인하는 것은 약, 그리고 큐 worker는 주어진 사용자에 대해 호출 할 수 말한다. 서비스에서 모든 노선 검사, 그래서 각 선언 <code>@Can.Anyone()</code>:</p>
<pre data-lang='typescript title="src/orders/orders.controller"'><code>import { Controller, Get, HttpCode, Param, Post } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import { Can } from '@nestjs/authorization';
import type { User } from '../users/user.js';
import { OrdersService } from './orders.service.js';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  @Can.Anyone()
  findAll(@CurrentUser() user: User) {
    return this.ordersService.findAll(user);
  }

  @Get(':id')
  @Can.Anyone()
  findOne(@CurrentUser() user: User, @Param('id') id: string) {
    return this.ordersService.findOne(user, id);
  }

  @Post(':id/refund')
  @HttpCode(200)
  @Can.Anyone()
  refund(@CurrentUser() user: User, @Param('id') id: string) {
    return this.ordersService.refund(user, id);
  }
}</code></pre>
<pre data-lang='typescript title="src/orders/orders.module"'><code>import { Module } from '@nestjs/common';
import { OrderPolicy } from './order.policy.js';
import { OrdersController } from './orders.controller.js';
import { OrdersService } from './orders.service.js';

@Module({
  controllers: [OrdersController],
  providers: [OrdersService, OrderPolicy],
})
export class OrdersModule {}</code></pre>
<p><code>OrdersModule</code>을 <code>imports</code>의 <code>AppModule</code>에 추가하십시오. Alice는 이제 <code>GET /orders</code>에서 두 개의 주문을 얻고 Bob의 하나를위한 <code>GET /orders/:id</code>에서 403을 얻습니다.</p>
<blockquote>
<p><strong>Hint</strong> A 403은 주문이 존재한다는 것을 확인합니다. 예를 들어, 예를 들어, ids는 순차적이고 추측할 수 있고 <code>can()</code>로 체크하고 <code>NotFoundException</code>를 대신 던집니다.</p>
</blockquote>
<h2 id="check-a-route-parameter">경로 매개 변수를 확인합니다.</h2>
<p>일부 체크에는 인수가 필요하지만 레코드가 없습니다. 직원은 <code>GET /customers/:customerId/orders</code>에서 고객의 주문을보고, 고객은 스스로를 나열 할 수 있습니다. Alice가 혼자 URL에 ID에 따라 호출 할 수 있는지 여부, 그래서 검사하기 전에로드 할 것은 아무것도 없습니다. <code>OrderPolicy</code>에 대한 능력을 추가하십시오.</p>
<pre data-lang='typescript title="src/orders/order.policy"'><code>// Customers list their own orders; staff list anyone's. A guest is denied.
viewOrdersOf(user: User | null, customerId: string) {
  return !!user &amp;&amp; (user.id === customerId || user.roles.includes('staff'));
}</code></pre>
<p><code>OrderPolicy</code>의 다른 능력과는 달리,이 하나는 <code>User | null</code>를 걸립니다, 경로 능력은 손님에 동의해야 합니다. 경로는 <code>@Can()</code>로 확인, 그 세 번째 인수는 호출에서 사용자 후 인수를 읽습니다.</p>
<pre data-lang='typescript title="src/orders/customer-orders.controller"'><code>import { Controller, Get, Param } from '@nestjs/common';
import { Can } from '@nestjs/authorization';
import { OrderPolicy } from './order.policy.js';
import { OrdersService } from './orders.service.js';

@Controller('customers/:customerId/orders')
export class CustomerOrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  @Can(OrderPolicy, 'viewOrdersOf', (context) =&gt; [context.switchToHttp().getRequest().params.customerId])
  findAll(@Param('customerId') customerId: string) {
    return this.ordersService.findByCustomer(customerId);
  }
}</code></pre>
<p><code>OrdersService</code>은 고객이 필터를 얻은 방법을 얻고, 자체 검사없이, 경로가 있기 때문에:</p>
<pre data-lang='typescript title="src/orders/orders.service"'><code>findByCustomer(customerId: string) {
  return this.orders.filter((order) =&gt; order.userId === customerId);
}</code></pre>
<p><code>OrdersModule</code>의 <code>controllers</code>에 컨트롤러를 추가합니다. Alice는 이제 <code>GET /customers/&lt;Alice's id&gt;/orders</code>에서 그녀의 주문을 얻고 밥의 403, Sam은 하나가 얻고 손님은 401을 얻게됩니다.</p>
<p>함수는 능력의 자신의 매개 변수에 의해 입력됩니다. 능력을 사용자보다 더 많은 것을 가지고 있을 때 컴파일하지 않고 잘못된 유형의 반환하지 않습니다.</p>
<pre data-lang="typescript"><code>@Get()
@Can(OrderPolicy, 'viewOrdersOf')
// error TS2554: Expected 3 arguments, but got 2.
findAll() {}

@Get()
@Can(OrderPolicy, 'viewOrdersOf', () =&gt; [42])
// error TS2322: Type 'number' is not assignable to type 'string'.
findAll() {}</code></pre>
<p>그것은 감시에서 실행, 어떤 관의 앞에, 그래서 그것은 수송으로 값을 전달한다: 루트 params는 문자열, 아무것도 아직 유효하지 않습니다. <code>ParseUUIDPipe</code>에서 <code>customerId</code>는 체크 후 실행되며 사용자가 403을 얻지 못하면 400이 아닙니다. 오류가 발생하면 누락된 파라미터의 <code>BadRequestException</code>와 같은 함수가 HTTP 클라이언트에 도달합니다. WebSockets 및 microservices에서 Nest는 <code>HttpException</code>를 어떤 감시에서 보고합니다. 내부 오류로, <code>WsException</code> 또는 <code>RpcException</code>를 그립니다. denial 이벤트는 <code>args</code>에서 함수가 읽는 것을 나타냅니다.</p>
<p>식별자 및 범위, 레코드가 없습니다. 가드에서 주문을 한 번로드하면 검사를 한 번, 핸들러에서 한 번, 핸들링 전에 403 응답은 404에 응답 할 수 있습니다. <code>GET /orders/:id</code>이 아닌 서비스에 대해 확인하는 이유입니다.</p>
<p>자체에 선언 된 기능은 능력의 매개 변수가 설명하는 것보다 배열을 반환하므로 <code>as const</code>로 끝납니다. 이는 루트를 가로 질러 작은 돕기 재사용 할 수 있습니다.</p>
<pre data-lang='typescript title="src/common/param.ts"'><code>import type { ExecutionContext } from '@nestjs/common';

/** Reads one route param for \`@Can()\`. */
export const param = (name: string) =&gt; (context: ExecutionContext) =&gt;
  [context.switchToHttp().getRequest().params[name] as string] as const;</code></pre>
<pre data-lang="typescript"><code>@Can(OrderPolicy, 'viewOrdersOf', param('customerId'))</code></pre>
<p>다른 운송에서, 자신의 컨텍스트에서 인수를 읽으십시오: <code>GqlExecutionContext.create(context).getArgs()</code> GraphQL 작업의 인수, <code>context.switchToWs().getData()</code> WebSocket 메시지, <code>context.switchToRpc().getData()</code> 을 microservice 메시지.</p>
<h2 id="let-admins-through-with-before"><code>before()</code>을 통해 관리자</h2>
<p>관리자는 다른 사람이 할 수 없다는 제품을 삭제하는 것을 포함하여 카탈로그와 아무것도 할 수 있습니다. 관리자가 모든 능력에 체크를 추가하는 것보다 더, 정책 <code>before()</code> 후크를 제공합니다.</p>
<pre data-lang='typescript title="src/products/product.policy"'><code>import { Policy, type PolicyBefore } from '@nestjs/authorization';
import type { User } from '../users/user.js';
import type { Product } from './product.js';

const isStaff = (user: User | null) =&gt; !!user?.roles.includes('staff');

@Policy()
export class ProductPolicy implements PolicyBefore&lt;User&gt; {
  // Admins pass every check below, including abilities added later.
  before(user: User | null) {
    if (user?.roles.includes('admin')) {
      return true;
    }
  }

  // \`null\` is a guest. Everyone sees published products; staff also see drafts.
  view(user: User | null, product: Product) {
    return product.published || isStaff(user);
  }

  viewDrafts(user: User | null) {
    return isStaff(user);
  }

  create(user: User | null) {
    return isStaff(user);
  }

  update(user: User | null) {
    return isStaff(user);
  }

  // Nobody but admins, who get through in before().
  delete(_user: User | null) {
    return false;
  }
}</code></pre>
<p><code>before()</code>은 정책의 모든 능력에 앞서 실행되며 노선 체크 및 서비스 체크와 같은 것과 같습니다. 사용자, 기능 이름, 능력의 인수를받습니다. <code>true</code>를 반환하여, <code>false</code>를 deny, 또는 아무것도 할 수 있는 능력 결정. <code>before()</code>에 도달하므로 사용자 매개 변수는 <code>null</code>을 허용해야 합니다. <code>before(user: User)</code>는 컴파일하지 않습니다, 클래스가 <code>PolicyBefore&lt;User&gt;</code>를 구현하지 않는 여부.</p>
<p><code>ProductsController</code>에 새로운 능력을 사용하는 경로를 추가하고 <code>Delete</code> 및 <code>HttpCode</code>을 <code>@nestjs/common</code>에서 가져 오기 :</p>
<pre data-lang='typescript title="src/products/products.controller"'><code>@Delete(':id')
@HttpCode(204)
@Can(ProductPolicy, 'delete')
remove(@Param('id') id: string) {
  this.productsService.remove(id);
}</code></pre>
<p>Sam은 이제 <code>DELETE /products/clumping-litter-10l</code>에서 403을 얻고, Ada는 204을 얻었다.</p>
<blockquote>
<p>경고 <code>before()</code>은 모든 것을 묶는 규칙을 포함하여 그것의 정책의 각 능력을 건너 뛰습니다. <code>OrderPolicy</code>가 관리자 우회하지 않는 이유입니다 : "몸이 출하 된 주문을 환불하지 않습니다"는 Ada를 너무 들고 있습니다. 정책이 모두 필요로한다면, <code>before()</code>이 수신하는 능력 이름을 확인하고, abilities에 대한 아무것도 반환하지 않아야합니다. <code>PolicyBefore&lt;User, Ability&lt;OrderPolicy&gt;&gt;</code>를 구현하고 <code>Ability&lt;OrderPolicy&gt;</code>로 이름을 입력하므로 misspelled exclusion은 컴파일하지 않습니다.</p>
</blockquote>
<h2 id="inject-a-service-into-a-policy">정책을 적용한다.</h2>
<p>금융 캡 얼마나 많은 각 직원 회원은 자신의 환불 할 수 있습니다: 100.00 기본적으로, 일부 사람들에 대한 더. 제한은 정책 밖에서 살고, 테이블 또는 구성 서비스를 읽을 수있는 서비스:</p>
<pre data-lang='typescript title="src/orders/refund-limits.service"'><code>import { Injectable } from '@nestjs/common';
import { ada } from '../users/demo-users.js';
import type { User } from '../users/user.js';

@Injectable()
export class RefundLimitsService {
  // Per-person limits set by finance, in cents, by user id. Stands in for a table or a config service.
  private readonly limits = new Map&lt;string, number&gt;([[ada.id, 100_000]]);

  async maxRefundFor(user: User): Promise&lt;number&gt; {
    return this.limits.get(user.id) ?? 10_000;
  }
}</code></pre>
<p>정책은 프로바이더이기 때문에, 그것은 그것의 constructor를 통해 서비스를 주입합니다. <code>refund</code> 능력은 <code>async</code>가 됩니다:</p>
<pre data-lang='typescript title="src/orders/order.policy"'><code>import { Policy } from '@nestjs/authorization';
import type { User } from '../users/user.js';
import type { Order } from './order.js';
import { RefundLimitsService } from './refund-limits.service.js';

@Policy()
export class OrderPolicy {
  constructor(private readonly refundLimitsService: RefundLimitsService) {}

  viewAll(user: User) {
    return user.roles.includes('staff');
  }

  // Customers see their own orders; staff see everyone's.
  view(user: User, order: Order) {
    return order.userId === user.id || user.roles.includes('staff');
  }

  // Customers list their own orders; staff list anyone's. A guest is denied.
  viewOrdersOf(user: User | null, customerId: string) {
    return !!user &amp;&amp; (user.id === customerId || user.roles.includes('staff'));
  }

  // Staff refund paid orders up to their limit. Pending, shipped and
  // refunded orders can't be refunded by anyone.
  async refund(user: User, order: Order) {
    if (!user.roles.includes('staff') || order.status !== 'paid') {
      return false;
    }
    return order.total &lt;= (await this.refundLimitsService.maxRefundFor(user));
  }
}</code></pre>
<p><code>authorize()</code>, <code>can()</code> 및 가드 모두 동기화 능력을 기다리고 있습니다. <code>OrdersService</code>는 변경하지 않습니다. 정책 옆에 서비스를 등록하십시오.</p>
<pre data-lang='typescript title="src/orders/orders.module"'><code>import { Module } from '@nestjs/common';
import { CustomerOrdersController } from './customer-orders.controller.js';
import { OrderPolicy } from './order.policy.js';
import { OrdersController } from './orders.controller.js';
import { OrdersService } from './orders.service.js';
import { RefundLimitsService } from './refund-limits.service.js';

@Module({
  controllers: [OrdersController, CustomerOrdersController],
  providers: [OrdersService, OrderPolicy, RefundLimitsService],
})
export class OrdersModule {}</code></pre>
<p><code>OrderPolicy</code>이 <code>OrdersModule</code>에 등록되어 있기 때문에 모듈의 프로바이더를 주입 할 수 있습니다. <code>forRoot()</code>의 <code>policies</code> 옵션에 나열된 정책은 대신 승인 모듈에 살고 있으며, <code>imports</code> 옵션이 의존성에 도달해야 합니다.</p>
<p>밥의 지불 주문은 124.95에 온다. 샘 (한도 100.00) 이제는 403 그가 그것을 환불하려고 시도 할 때, 아다 (한도 1,000.00) 성공.</p>
<blockquote>
<p>경고 정책은 싱글톤이어야 합니다. 요청시경 또는 일시적 정책 또는 요청시경 프로바이더에 따라 한 경우 시작시 던지기. 정책에서 각 요청 상태를 유지하고, 인수로 필요한 기능을 전달하십시오.</p>
</blockquote>
<h2 id="tell-guests-from-forbidden-users-and-expose-permissions">forbidden 사용자로부터 손님에게 알리고, 허가를 노출</h2>
<p>거부 요청은 401 또는 403을 얻고, 누가 묻고있는지에 따라:</p>
<table>
<thead>
<tr>
<th>Caller</th>
<th>노선</th>
<th>상태</th>
<th>오는 것</th>
</tr>
</thead>
<tbody><tr>
<td>게스트</td>
<td><code>POST /products</code> 또는 <code>GET /orders</code>와 같은 기호 (기본값)를 요구합니다</td>
<td><code>WWW-Authenticate: Bearer realm="store"</code>과 401</td>
<td>모든 정책 실행 전에 인증</td>
</tr>
<tr>
<td>게스트</td>
<td>선택적 인증 및 정책 덴 <code>null</code>, 초안 제품</td>
<td>401</td>
<td>인가</td>
</tr>
<tr>
<td>Signed-in 사용자</td>
<td><code>POST /products</code> 또는 Bob의 주문 중 하나에 Alice와 같은 정책 데니</td>
<td>403</td>
<td>인가</td>
</tr>
</tbody></table>
<p>권한은 사용자가 필요한지 결정하지 않습니다. 인증의 작업입니다. 정책이 게스트를 거부 할 때 패키지 답변 401 ("신호하고 다시 시도") 오히려 403 ("never"), 응답을 변경할 수 있기 때문에.</p>
<p><code>authorize()</code> 자체는 <code>AuthorizationError</code>를 던지고 <code>reason</code>는 <code>unauthenticated</code> 또는 <code>forbidden</code>이며 <code>status</code>는 401 또는 403과 일치합니다. 같은 서비스가 큐어 노동자와 WebSocket Gateway에서 실행되기 때문에 HTTP 예외는 아닙니다. 오류가 핸들러를 나타낼 때 <code>AuthorizationModule</code>은 가드가 동일한 신체와 함께 던지는 <code>UnauthorizedException</code> 또는 <code>ForbiddenException</code>로 전환하므로 예외 필터와 클라이언트는 다른 HTTP 오류와 같은 두 가지를 모두 처리합니다. WebSocket Gateways 및 microservice 핸들러에서 <code>WsException</code> 또는 <code>RpcException</code>이 됩니다. 403 몸은 능력을 명명하지 않습니다.</p>
<p><code>can()</code>는 절대로 멸종을 던지지 않습니다. <code>false</code>로 손님과 같은 사용자를 위해 해결합니다. 이는 응답을 형성하기위한 도구입니다. 각 주문 <code>canRefund</code> 플래그를 제공하므로 frontend는 규칙을 duplicating하지 않고 환불 버튼을 보여줍니다.</p>
<pre data-lang='typescript title="src/orders/orders.service"'><code>import { Injectable, NotFoundException } from '@nestjs/common';
import { AuthorizationService } from '@nestjs/authorization';
import type { User } from '../users/user.js';
import { demoOrders } from './demo-orders.js';
import type { Order } from './order.js';
import { OrderPolicy } from './order.policy.js';

export type OrderView = Order &amp; { canRefund: boolean };

@Injectable()
export class OrdersService {
  // Stands in for your orders table: copies, since a refund changes an order's status.
  private readonly orders: Order[] = demoOrders.map((order) =&gt; ({ ...order }));

  constructor(private readonly authorizationService: AuthorizationService) {}

  async findAll(user: User): Promise&lt;OrderView[]&gt; {
    // Filter lists in the query; policies check one record at a time.
    const orders = (await this.authorizationService.can(OrderPolicy, 'viewAll', user))
      ? this.orders
      : this.orders.filter((order) =&gt; order.userId === user.id);
    return Promise.all(orders.map((order) =&gt; this.toView(user, order)));
  }

  async findOne(user: User, id: string): Promise&lt;OrderView&gt; {
    const order = this.find(id);
    await this.authorizationService.authorize(OrderPolicy, 'view', user, order);
    return this.toView(user, order);
  }

  async refund(user: User, id: string): Promise&lt;OrderView&gt; {
    const order = this.find(id);
    await this.authorizationService.authorize(OrderPolicy, 'refund', user, order);
    // Refund the payment through the payment provider here, then record it.
    order.status = 'refunded';
    return this.toView(user, order);
  }

  private async toView(user: User, order: Order): Promise&lt;OrderView&gt; {
    return { ...order, canRefund: await this.authorizationService.can(OrderPolicy, 'refund', user, order) };
  }

  private find(id: string) {
    const order = this.orders.find((order) =&gt; order.id === id);
    if (!order) {
      throw new NotFoundException();
    }
    return order;
  }
}</code></pre>
<p>flag는 <code>POST /orders/:id/refund</code>가 시행하는 동일한 <code>refund</code> 능력에서 제공되므로 버튼과 엔드포인트가 불멸할 수 없습니다. Sam은 Alice의 유료 주문과 <code>false</code>에 <code>canRefund: true</code>를 보며 한계를 뛰어넘습니다. Ada는 모두 <code>true</code>를 볼 수 있습니다.</p>
<h2 id="try-it">그것을 시도한다.</h2>
<p>서명 비밀을 보유하고있는 <code>.env</code> 파일과 애플리케이션을 시작:</p>
<pre data-lang="bash"><code>$ npm run start:dev -- --env-file .env</code></pre>
<p>또 다른 터미널에서 Alice, Sam 및 Ada로 로그인하십시오. <code>--json</code> (curl 7.82 이상)은 JSON 몸으로 <code>POST</code>를 보내고 <code>token</code>  헬퍼는 액세스 <code>token</code>를 추출하기 위해 <a href="https://jqlang.org/">jq</a>를 사용합니다.</p>
<pre data-lang="bash"><code>$ token() { curl -s localhost:3000/auth/token --json "{\\"email\\":\\"$1@example.com\\",\\"password\\":\\"catnip4all\\"}" | jq -r .accessToken; }
$ ALICE=$(token alice) SAM=$(token sam) ADA=$(token ada)</code></pre>
<p>게시된 제품을 볼 수 있습니다. 직원은 다음과 같은 초안을 볼 수 있습니다.</p>
<pre data-lang="bash"><code>$ curl localhost:3000/products
[{"id":"salmon-kibble-2kg","name":"Salmon kibble, 2 kg","price":2499,"published":true},{"id":"clumping-litter-10l","name":"Clumping litter, 10 l","price":1599,"published":true}]

$ curl -s localhost:3000/products -H "Authorization: Bearer $SAM" | jq -c '.[] | {id, published}'
{"id":"salmon-kibble-2kg","published":true}
{"id":"clumping-litter-10l","published":true}
{"id":"heated-cat-bed","published":false}</code></pre>
<p>초안 자체는 손님과 403 고객을 위해 401입니다. 응답 헤더는 여기와 아래 트리밍됩니다.</p>
<pre data-lang="bash"><code>$ curl -i localhost:3000/products/heated-cat-bed
HTTP/1.1 401 Unauthorized
{"message":"Unauthorized","statusCode":401}

$ curl -i localhost:3000/products/heated-cat-bed -H "Authorization: Bearer $ALICE"
HTTP/1.1 403 Forbidden
{"message":"Forbidden","statusCode":403}</code></pre>
<p>직원은 제품을 추가합니다. 인증은 게스트를 중지하고 <code>@Can()</code>은 Alice를 중지합니다.</p>
<pre data-lang="bash"><code>$ curl -i localhost:3000/products --json '{"name":"Sisal scratching post","price":3999,"published":false}'
HTTP/1.1 401 Unauthorized
WWW-Authenticate: Bearer realm="store"
{"message":"Unauthorized","statusCode":401}

$ curl -i localhost:3000/products -H "Authorization: Bearer $ALICE" --json '{"name":"Sisal scratching post","price":3999,"published":false}'
HTTP/1.1 403 Forbidden
{"message":"Forbidden","statusCode":403}

$ curl localhost:3000/products -H "Authorization: Bearer $SAM" --json '{"name":"Sisal scratching post","price":3999,"published":false}'
{"name":"Sisal scratching post","price":3999,"published":false,"id":"sisal-scratching-post"}</code></pre>
<p>Alice는 그녀의 자신의 순서를보고 환불 할 수 없습니다. Sam은 모든 주문을보고 자신의 <code>canRefund</code> 플래그와. 밥의 지불 주문은 앨리스에 제한이 떨어져 있습니다 :</p>
<pre data-lang="bash"><code>$ curl -s localhost:3000/orders -H "Authorization: Bearer $ALICE" | jq -c '.[] | {id, status, canRefund}'
{"id":"b69f25e7-db50-4abe-86d3-2ef2bd148009","status":"paid","canRefund":false}
{"id":"d626a0c1-4122-4f83-ab7a-b009c26f35c7","status":"shipped","canRefund":false}

$ curl -s localhost:3000/orders -H "Authorization: Bearer $SAM" | jq -c '.[] | {id, status, total, canRefund}'
{"id":"b69f25e7-db50-4abe-86d3-2ef2bd148009","status":"paid","total":2499,"canRefund":true}
{"id":"d626a0c1-4122-4f83-ab7a-b009c26f35c7","status":"shipped","total":1599,"canRefund":false}
{"id":"0ea8343b-879d-4b83-884b-6d5bb02f802f","status":"paid","total":12495,"canRefund":false}
{"id":"7e7023d3-cb2a-48d2-8c4e-20c07e6b8c06","status":"pending","total":1599,"canRefund":false}

$ curl -i localhost:3000/orders/0ea8343b-879d-4b83-884b-6d5bb02f802f -H "Authorization: Bearer $ALICE"
HTTP/1.1 403 Forbidden
{"message":"Forbidden","statusCode":403}</code></pre>
<p>Sam은 Alice의 유료 주문은 환불하지만, 그녀의 배송은 하나이며, Bob의 제한이 넘지 않습니다. Ada는 배송 된 주문을 환불 할 수 없지만 Bob의 제한이 있습니다.</p>
<pre data-lang="bash"><code>$ curl -s -X POST localhost:3000/orders/b69f25e7-db50-4abe-86d3-2ef2bd148009/refund -H "Authorization: Bearer $SAM" | jq -c '{id, status, canRefund}'
{"id":"b69f25e7-db50-4abe-86d3-2ef2bd148009","status":"refunded","canRefund":false}

$ curl -i -X POST localhost:3000/orders/d626a0c1-4122-4f83-ab7a-b009c26f35c7/refund -H "Authorization: Bearer $SAM"
HTTP/1.1 403 Forbidden
{"message":"Forbidden","statusCode":403}

$ curl -i -X POST localhost:3000/orders/0ea8343b-879d-4b83-884b-6d5bb02f802f/refund -H "Authorization: Bearer $SAM"
HTTP/1.1 403 Forbidden
{"message":"Forbidden","statusCode":403}

$ curl -i -X POST localhost:3000/orders/d626a0c1-4122-4f83-ab7a-b009c26f35c7/refund -H "Authorization: Bearer $ADA"
HTTP/1.1 403 Forbidden
{"message":"Forbidden","statusCode":403}

$ curl -s -X POST localhost:3000/orders/0ea8343b-879d-4b83-884b-6d5bb02f802f/refund -H "Authorization: Bearer $ADA" | jq -c '{id, status, canRefund}'
{"id":"0ea8343b-879d-4b83-884b-6d5bb02f802f","status":"refunded","canRefund":false}</code></pre>
<p>admin 만 제품을 삭제합니다.</p>
<pre data-lang="bash"><code>$ curl -i -X DELETE localhost:3000/products/clumping-litter-10l -H "Authorization: Bearer $SAM"
HTTP/1.1 403 Forbidden
{"message":"Forbidden","statusCode":403}

$ curl -i -X DELETE localhost:3000/products/clumping-litter-10l -H "Authorization: Bearer $ADA"
HTTP/1.1 204 No Content</code></pre>
<h2 id="testing">테스트</h2>
<p>최종 테스트는 전체 앱을 부츠로, 실제 엔드포인트를 통해 표지판을 하고 HTTP에 대한 규칙을 확인합니다. 인증 튜토리얼에서 scrypt는 목적에 느립니다. 그래서 테스트는 <code>PasswordHasher</code>을 더 싼 것으로 과도하게 덮고 애플리케이션은 <code>JWT_SECRET</code>를 부츠 스트랩에 읽습니다. 그래서 테스트 구성은 하나의 기능을 제공합니다.</p>
<pre data-lang='typescript title="vitest.config.ts"'><code>export default defineConfig({
  // ...
  test: {
    // ...
    env: {
      JWT_SECRET: 'test-only-jwt-secret-of-at-least-32-bytes',
    },
  },
});</code></pre>
<pre data-lang='typescript title="test/orders.e2e-spec"'><code>import type { INestApplication } from '@nestjs/common';
import { PasswordHasher } from '@nestjs/authentication';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module.js';
import { alicePaid, aliceShipped, bobPaid } from '../src/orders/demo-orders.js';

describe('Orders (e2e)', () =&gt; {
  let app: INestApplication;

  const signIn = async (email: string) =&gt; {
    const { body } = await request(app.getHttpServer())
      .post('/auth/token')
      .send({ email, password: 'catnip4all' })
      .expect(200);
    return \`Bearer \${body.accessToken}\`;
  };

  beforeAll(async () =&gt; {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      // scrypt is slow on purpose; the tests don't need it to be.
      .overrideProvider(PasswordHasher)
      .useValue(new PasswordHasher({ logN: 11 }))
      .compile();
    app = moduleRef.createNestApplication();
    await app.listen(0, '127.0.0.1');
  });

  afterAll(() =&gt; app.close());

  it('asks guests to sign in', async () =&gt; {
    await request(app.getHttpServer()).get('/orders').expect(401);
  });

  it('shows customers only their own orders', async () =&gt; {
    const alice = await signIn('alice@example.com');
    const { body } = await request(app.getHttpServer())
      .get('/orders')
      .set('Authorization', alice)
      .expect(200);
    expect(body.map((order: { id: string }) =&gt; order.id)).toEqual([alicePaid.id, aliceShipped.id]);

    await request(app.getHttpServer()).get(\`/orders/\${bobPaid.id}\`).set('Authorization', alice).expect(403);
  });

  it('lets staff refund a paid order once, within their limit', async () =&gt; {
    const sam = await signIn('sam@example.com');
    const refund = (id: string) =&gt;
      request(app.getHttpServer()).post(\`/orders/\${id}/refund\`).set('Authorization', sam);

    await refund(alicePaid.id).expect(200);
    await refund(alicePaid.id).expect(403); // already refunded
    await refund(aliceShipped.id).expect(403); // shipped
    await refund(bobPaid.id).expect(403); // over Sam's limit
  });
});</code></pre>
<p>정책은 일반 클래스이므로 규칙은 Nest없이 단 하나 테스트가 쉽습니다. 정책을 직접 구축하고 의존도를 제어하십시오. 데모 계정과 주문은 고정 장치로 두 배로 나뉩니다.</p>
<pre data-lang='typescript title="src/orders/order.policy.spec"'><code>import { vi } from 'vitest';
import { alice, sam } from '../users/demo-users.js';
import { alicePaid, bobPaid } from './demo-orders.js';
import { OrderPolicy } from './order.policy.js';
import { RefundLimitsService } from './refund-limits.service.js';

describe('OrderPolicy', () =&gt; {
  // No Nest here: a policy is a class, so construct it yourself.
  const refundLimits = new RefundLimitsService();
  const policy = new OrderPolicy(refundLimits);

  it('shows customers only their own orders', () =&gt; {
    expect(policy.view(alice, alicePaid)).toBe(true);
    expect(policy.view(alice, bobPaid)).toBe(false);
    expect(policy.view(sam, bobPaid)).toBe(true);
  });

  it('lets staff refund paid orders up to their limit', async () =&gt; {
    vi.spyOn(refundLimits, 'maxRefundFor').mockResolvedValue(5000);

    expect(await policy.refund(sam, { ...alicePaid, total: 5000 })).toBe(true);
    expect(await policy.refund(sam, { ...alicePaid, total: 5001 })).toBe(false);
    expect(await policy.refund(alice, alicePaid)).toBe(false);
  });

  it('refuses refunds on orders that are not paid', async () =&gt; {
    for (const status of ['pending', 'shipped', 'refunded'] as const) {
      expect(await policy.refund(sam, { ...alicePaid, status })).toBe(false);
    }
  });
});</code></pre>
<p>직접 <code>before()</code>을 건너 뛰는 능력을 호출합니다. 걸이는 다만 또 다른 방법, 그래서 예를 들면 <code>expect(new ProductPolicy().before(ada)).toBe(true)</code>를 위한 동일한 방법을 시험합니다. 후크와 능력을 테스트하려면 <code>AuthorizationService</code>를 통해 이동하고 401/403 매핑을 너무 테스트하려면, HTTP를 통해 이동, 최종 테스트가 수행.</p>
<p>서비스 테스트는 사이에 앉아: HTTP 또는 로그인 없이 실제 정책과 <code>AuthorizationModule</code>. 핸들러 밖에, denial은 <code>AuthorizationError</code>를 유지:</p>
<pre data-lang='typescript title="src/orders/orders.service.spec"'><code>import { Test } from '@nestjs/testing';
import { AuthorizationError, AuthorizationModule } from '@nestjs/authorization';
import { alice, sam } from '../users/demo-users.js';
import { alicePaid, bobPaid } from './demo-orders.js';
import { OrderPolicy } from './order.policy.js';
import { OrdersService } from './orders.service.js';
import { RefundLimitsService } from './refund-limits.service.js';

describe('OrdersService', () =&gt; {
  let orders: OrdersService;

  beforeEach(async () =&gt; {
    // The real policy and module, no HTTP and no sign-in.
    const moduleRef = await Test.createTestingModule({
      imports: [AuthorizationModule.forRoot()],
      providers: [OrdersService, OrderPolicy, RefundLimitsService],
    }).compile();
    orders = moduleRef.get(OrdersService);
  });

  it("keeps Bob's order from Alice", async () =&gt; {
    await expect(orders.findOne(alice, bobPaid.id)).rejects.toThrow(AuthorizationError);
  });

  it('refunds within the limit only', async () =&gt; {
    await expect(orders.refund(sam, bobPaid.id)).rejects.toMatchObject({ reason: 'forbidden', ability: 'refund' });
    expect((await orders.refund(sam, alicePaid.id)).status).toBe('refunded');
  });
});</code></pre>
<p>더 큰 테스트에서 정책을 대체하려면, 예를 들어 <code>.overrideProvider(OrderPolicy).useValue(...)</code> : 모든 체크, 경로 및 서비스에 대한, 과도한에 대해 실행.</p>
<h2 id="production-checklist">생산 체크리스트</h2>
<ul>
<li><strong>인증의 앞을 유지하십시오.</strong> <code>AuthenticationModule</code>로, 잘못된 가져오기 주문은 시작시 앱을 중지합니다. 또 다른 인증 가드를 통해 오류를 로그하므로 <code>@Can()</code> 경로를 입력하여 최종 테스트 서명을 가지고 있습니다. 두 등록은 항상 허가 가드 후 실행되며, 가져오기 주문 : 요청 된 <code>APP_GUARD</code> (시작 체크는 그렇게 말한다) 및 <code>app.useGlobalGuards()</code> (그것은 할 수 없습니다). Singleton <code>APP_GUARD</code>로 인증 등록</li>
<li><code>@Can.Anyone()</code>의 모든 리뷰. 감시는 체크를 선언하고, 시작에서 각 것을 기록하는 핸들러를 부인합니다, 그래서 잊어 버린 <code>@Can()</code>는 노선을 닫습니다. <code>@Can.Anyone()</code>은 모든 인증에 이를 열 수 있습니다. 서비스 승인 또는 경로가 허가가 필요하지 않습니다. URL에서 ID를 체크하면 <code>@Can()</code>의 세 번째 인수와 함께 경로에 갈 수 있습니다. 나중에 핸들러로 편집 할 수 없습니다.</li>
<li><code>inheritAppConfig: true</code>을 가진 마이크로서비스를 연결합니다. 하이브리드 앱에서 Nest는 <code>connectMicroservice()</code>가 그 옵션을 얻을 때만 메시지 핸들러에 앱의 글로벌 가드와 인터셉터를 실행합니다. <code>@Can()</code>는 메시지 핸들러에 대한 구현이 되지 않고 <code>authorize()</code>의 실체는 401 또는 403 대신 내부 오류로 클라이언트에 도달합니다.</li>
<li>기록 검사를 서비스에서 두십시오, 기록을 적재한 후에, 그래서 관제사, 결의자 및 큐 노동자는 그(것)들을 공유합니다.</li>
<li><strong>URL에 의해 캐시 응답을 취소하지 않습니다.</strong> 핸들러가 실행하기 전에 Nest 's <code>CacheInterceptor</code> 응답과 같은 캐시를 사용하므로 <code>OrderPolicy</code>를 요청하지 않고 Bob의 주문에 사용할 수 있습니다. 체크 아래의 캐시, 또는 사용자 당.</li>
<li>질문과 쿼리에 필터 목록은 <code>viewAll</code>처럼 사용할 수 있습니다. 이는 각 행을 로딩하고 각 것을 검사합니다.</li>
<li><strong>다시 체크 상태 때 쓰기.</strong> 권한은 환불 전에 주문을 읽고, 두 개의 동시 요청은 모두 <code>paid</code>을 볼 수 있습니다. 쓰기 조건 (일부 상태는 여전히 <code>paid</code>) 인 경우, 지불 프로바이더에게 불능 열쇠를 보내므로 재부탁은 두 번 환불되지 않습니다.</li>
<li>ID가 순차적으로 있을 때 다른 고객의 주문과 같은 민감한 레코드를 위해 403과 404 사이를 선택하십시오.</li>
<li>정책이 무관합니다. 그들은 모든 요청에 의해 공유 한 싱글 턴입니다.</li>
<li><code>can()</code> 플래그의 비용을보십시오. 각 플래그는 모든 동기화 작업을 포함하여 행 당 한 번의 기능을 실행합니다. 캐시는 환불 제한과 같은 느리게 보이거나 요청 당 한 번로드합니다.</li>
<li>구성에서 비밀을로드합니다. 비밀 관리자 또는 <code>ConfigService</code>에서 JWT 비밀 (최소 32 바이트)를 읽어보기. 코드가 아닌.</li>
<li>자신의 가드와 미들웨어에서 <code>can()</code>을 확인하십시오. 핸들러 전에 실행되므로 <code>AuthorizationError</code>가 401 또는 403로 설정되지 않습니다. 500이됩니다.</li>
<li><strong>감사의 부인.</strong> 응답은 전화가 거부되는 것을 말하지 않습니다. <code>AuthorizationEvents</code>에 가입하여 정책, 능력 및 모든 denial에 대한 사용자 ID를 로그하십시오. 각 이벤트는 사용자와 기록으로 정책을 본다, 그래서 전체 이벤트보다는 필요한 필드를 로그.</li>
</ul>
<h2 id="reference">이름 *</h2>
<h3 id="module-options">모듈 옵션 설명.</h3>
<p><code>AuthorizationModule.forRoot()</code>는 이러한 옵션을 가지고 있습니다. <code>forRootAsync()</code>는 <code>useFactory</code> 옆에 있는 최고 수준의 정책을 가져와, <code>imports</code>, <code>globalGuard</code> 및 <code>isGlobal</code>을 가지고 있으며, 그 공장은 <code>getUser</code>를 반환합니다.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>기본값</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>getUser</code></td>
<td><code>defaultGetUser</code></td>
<td><code>ExecutionContext</code>을 수신하고 현재 사용자를 반환하는 기능, 또는 그것의 약속. 저자화 모듈을 등록 참조. <a href="#/security/authorization#register-the-authorization-module">↗ Register the authorization module</a></td>
</tr>
<tr>
<td><code>policies</code></td>
<td>아무도</td>
<td>권한 모듈 자체에 등록하는 정책. 어떤 모듈의 <code>@Policy()</code> 프로바이더는 나열되지 않고 찾을 수 없습니다.</td>
</tr>
<tr>
<td><code>imports</code></td>
<td>아무도</td>
<td><code>policies</code> 인젝터를 내보내기한 모듈.</td>
</tr>
<tr>
<td><code>globalGuard</code></td>
<td><code>true</code></td>
<td><code>AuthorizationGuard</code>을 글로벌 가드로 등록하십시오. <code>false</code>를 사용하면 인증 가드 후 <code>@UseGuards()</code>로 적용할 수 있습니다.</td>
</tr>
<tr>
<td><code>isGlobal</code></td>
<td><code>true</code></td>
<td>모듈을 세계로 등록합니다.</td>
</tr>
</tbody></table>
<p><code>defaultGetUser</code>은 이 곳에서 사용자를 읽습니다. <code>null</code>, <code>undefined</code> 및 <code>false</code>는 모든 손님이 의미합니다.</p>
<table>
<thead>
<tr>
<th>Context에</th>
<th>소스</th>
</tr>
</thead>
<tbody><tr>
<td>HTTP</td>
<td><code>request.user</code></td>
</tr>
<tr>
<td>GraphQL</td>
<td>이 작업을 위해 기록된 사용자 인증, GraphQL 컨텍스트에 다른 <code>req.user</code></td>
</tr>
<tr>
<td>WebSockets</td>
<td>이 메시지에 기록된 사용자 인증, 다른 <code>client.user</code>, 그 다음 <code>client.data.user</code></td>
</tr>
<tr>
<td>마이크로서비스</td>
<td><code>user</code>는 수송 상황에, 메시지 페이로드가없는</td>
</tr>
</tbody></table>
<p>WebSocket 클라이언트는 연결이 아니라 메시지가 아닌, 그리고 GraphQL 컨텍스트의 <code>req</code>를 통해 소켓의 업그레이드 요청은 소켓 주식에서 모든 작업이 됩니다. 그래서 <code>client.user</code> 및 <code>req.user</code>는 메시지 또는 작동이 마지막으로 정해진 것을 보유합니다. <code>@nestjs/authentication</code>는 클라이언트와 <code>req</code>에 함수를 나타낸다. Symbol.for(nestjs.authentication.userOf'), 즉, exectionContext를 가지고 있는 경우, 그 메시지 또는 작업의 사용자와 응답을 갖는 것은 익명의 하나에 대한 <code>null</code>이거나, 어떤 응답이 없을 때 정의되지 않습니다. <code>defaultGetUser</code>는 먼저 먼저 요청합니다. <code>@Public()</code> 메시지 또는 작업은 <code>@Can()</code>의 게스트이며, 핸디케이가 서명한 소켓에서도 더 이상 카운트가 되지 않는 모든 곳에서 서명이 중단되는 세션이 있습니다. <code>getUser</code> of your own that reads <code>client.user</code> or <code>req.user</code> on these transports sees the socket's last user instead; 다른 인증 패키지는 같은 기능을 묻을 수 있습니다.</p>
<h3 id="what-a-route-declares">어떤 경로 선언</h3>
<p>가드과 그 클래스가 선언하는 것을 결정합니다.</p>
<table>
<thead>
<tr>
<th>공지사항</th>
<th>더 가드</th>
</tr>
</thead>
<tbody><tr>
<td><code>@Can()</code></td>
<td>클래스의 모든 요구 사항을 실행, 그 방법의. 모든 통과해야 합니다.</td>
</tr>
<tr>
<td><code>@Can.Anyone()</code></td>
<td>누구나 인증할 수 있습니다.</td>
</tr>
<tr>
<td><code>@Public()</code>에서 <code>@nestjs/authentication</code> (0.1.0 이상)</td>
<td><code>@Can.Anyone()</code>과 동일.</td>
</tr>
<tr>
<td>아무것도</td>
<td>Denies: 403 사용자, 401 손님. 시작 로그는 핸들러 이름을 지정합니다.</td>
</tr>
</tbody></table>
<p><code>@Can.Anyone()</code> 또는 <code>@Public()</code>는 <code>@Public()</code>로 <code>@Can()</code> 클래스의 <code>@Can()</code>를 들어갑니다. <code>@Can()</code> 는 여전히 적용됩니다. <code>@Public()</code> 는 <code>@Can()</code> 와 <code>@Can()</code> 가 체크를 실시합니다. 클래스에서, 방법의 <code>@Can()</code>을 들어 올리지 마십시오. <code>@Authenticate()</code>가 <code>@Public()</code> 클래스 내에서 인증에 뒤를 둔 방법은 공개되지 않으며, 자체 선언을 필요로 합니다.</p>
<p>Nest가 글로벌 가드가 아니고, 아무것도 거부되지 않습니다. <code>fieldResolverEnhancers</code>이 <code>'guards'</code>를 포함하지 않는 GraphQL 필드 해커에 <code>inheritAppConfig: true</code>없이 연결된 하이브리드 애플리케이션의 메시지 핸들러에. 강화로, 모든 <code>@ResolveField()</code>는 선언을 너무 필요로한다. 클래스 레벨은 그들에 대해 다룹니다.</p>
<h3 id="events">이벤트</h3>
<p><code>AuthorizationEvents</code>은 <code>events$</code> 관측 가능한 모든 덴탈을 노출하고 진단 채널에 게시합니다. <code>can()</code>는 <code>false</code>에 용해하지 않으며 아무 것도 방출하지 않습니다.</p>
<table>
<thead>
<tr>
<th>이벤트 유형</th>
<th>(주)</th>
<th>언제</th>
</tr>
</thead>
<tbody><tr>
<td><code>denied</code></td>
<td><code>nestjs:authorization:denied</code></td>
<td><code>@Can()</code> 또는 <code>authorize()</code>가 호출자를 거부합니다.</td>
</tr>
</tbody></table>
<p><code>AuthorizationDeniedEvent</code> 페이로드는이 필드를 가지고 있습니다.</p>
<ul>
<li><code>type</code>: <code>'denied'</code>.</li>
<li><code>policy</code> 및 <code>ability</code> : <code>policy</code> 클래스 이름과 <code>ability</code>는 <code>OrderPolicy</code> 및 <code>refund</code>과 같은 denied. 두는 <code>null</code> 가드를 거부 할 때 가드를 거부하는 핸들러가 체크를 선언합니다.</li>
<li><code>reason</code>: <code>'unauthenticated'</code>는 손님, <code>'forbidden'</code>를 위한 서명한 사용자를 위해.</li>
<li><code>user</code>: <code>user</code>는 본 방침, <code>null</code>는 손님에게.</li>
<li><code>args</code>: 레코드와 같은 사용자 후에의 인수. <code>@Can()</code>의 경우, 그 세 번째 인수가 읽기 또는 빈을 읽는 것은.</li>
<li><code>handler</code>: <code>handler</code> <code>@Can()</code> 가드, <code>ProductsController.create</code>와 같은. <code>authorize()</code>에 대 한 애정.</li>
</ul>
<h3 id="errors">오류</h3>
<p><code>authorize()</code>는 <code>reason</code>, <code>status</code>, <code>policy</code> 및 <code>ability</code>로 <code>AuthorizationError</code>를 던졌습니다. 수호자의 실명은 체크가 <code>policy</code>와 <code>ability</code> 세트와 같은 오류를 <code>null</code>로 나타낸 핸들러의 실명입니다. 핸들러를 나타낼 때, <code>@Can()</code> 데니가 있을 때, 콜러는 <code>policy</code> 또는 <code>ability</code>를 이름을 붙지 않는 신체의 자신의 오류를 가져옵니다. forbidden 사용자로부터 손님에게 말씀을 보며, 허가를 노출하십시오. <a href="#/security/authorization#tell-guests-from-forbidden-users-and-expose-permissions">↗ Tell guests from forbidden users, and expose permissions</a></p>
<table>
<thead>
<tr>
<th><code>reason</code></th>
<th><code>status</code></th>
<th>HTTP</th>
<th>GraphQL <code>extensions.code</code></th>
<th>WebSockets 및 microservices</th>
</tr>
</thead>
<tbody><tr>
<td><code>unauthenticated</code></td>
<td>401</td>
<td><code>UnauthorizedException</code></td>
<td><code>UNAUTHENTICATED</code></td>
<td><code>WsException</code> 또는 <code>RpcException</code>를 <code>statusCode: 401</code>로</td>
</tr>
<tr>
<td><code>forbidden</code></td>
<td>403</td>
<td><code>ForbiddenException</code></td>
<td><code>FORBIDDEN</code></td>
<td><code>WsException</code> 또는 <code>RpcException</code>를 <code>statusCode: 403</code>로</td>
</tr>
</tbody></table>
<p><code>graphql-ws</code> 이상, 클라이언트는 <code>extensions.code</code>없이 오류의 메시지, <code>Unauthorized</code> 또는 <code>Forbidden</code>를 가져옵니다 : Apollo 드라이버는 그 수송에 실행되지 않는 오류 포맷에 코드를 추가합니다.</p>
<p><code>AuthorizationError</code>는 핸들러를 외부로 던져, 자체 가드 또는 미들웨어와 같은, 매핑되지 않고 500이된다.</p>
`,
  en: `<p><code>@nestjs/authorization</code> expresses permissions as <strong>policies</strong>: classes whose methods answer "may this user do this?". A policy is an ordinary provider, so it can inject services, and every check is type-checked against the policy method it calls. Policies work on any data shape, including the plain objects that Prisma, Drizzle and Kysely return.</p>
<blockquote>
<p><strong>Hint</strong> To see policies in complete applications, follow <a href="#/tutorials/ecommerce-backend">Build an e-commerce backend in Node.js</a>, where only staff edit the catalog, or <a href="#/tutorials/project-management-api">Build a project-management API in Node.js</a>, where permissions are checked record by record.</p>
</blockquote>
<p>In this tutorial, you'll add permissions to the API of an online store for cat food and supplies:</p>
<ul>
<li>Guests and customers browse published products. Staff also see drafts, and only staff edit the catalog.</li>
<li>Customers see only their own orders. Staff see all of them.</li>
<li>Only staff refund orders, only paid ones, and only up to a limit that finance sets per person. Nobody refunds an order that has shipped.</li>
<li>Admins manage the catalog without restrictions.</li>
</ul>
<p>Along the way, you'll see where each kind of check belongs (on the route or in the service), when a denial is a 401 and when it's a 403, and how to test policies.</p>
<h2 id="prerequisites">Prerequisites</h2>
<p>This tutorial continues the <a href="#/security/authentication">Authentication</a> tutorial: the store signs its users in with <code>@nestjs/authentication</code>, and this page decides what they may do. Install the package:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/authorization</code></pre>
<p>If you're starting fresh, the files below are the sign-in code this page relies on: the Authentication tutorial's application once it <a href="#/security/authentication#issue-tokens-to-the-mobile-app">issues tokens to the mobile app</a>, reduced to the mobile app's sign-in, a password for a bearer token. The user is the same plain object, as your ORM would return it:</p>
<pre data-lang='typescript title="src/users/user.ts"'><code>export type Role = 'customer' | 'staff' | 'admin';

export interface User {
  id: string;
  email: string;
  /** Whether the owner proved the address to us, e.g. by using a magic link. */
  emailVerified: boolean;
  roles: Role[];
}</code></pre>
<p>Four demo accounts stand in for the users table: two customers (Alice and Bob), a staff member (Sam), and Ada, who is staff and an admin. Their ids are fixed, so the demo orders and the tests can refer to them:</p>
<pre data-lang='typescript title="src/users/demo-users.ts"'><code>import type { User } from './user.js';

/**
 * The demo accounts. They all sign in with the password "catnip4all", and the
 * seeded orders refer to their ids.
 */
export const alice: User = {
  id: '1f794c55-472e-42b9-8913-4114964ed6fb',
  email: 'alice@example.com',
  emailVerified: true,
  roles: ['customer'],
};

export const bob: User = {
  id: 'fc27b5c1-62b5-494e-9924-28a66d387fd1',
  email: 'bob@example.com',
  emailVerified: true,
  roles: ['customer'],
};

export const sam: User = {
  id: '208a223b-3503-4255-83e7-22d290e331c3',
  email: 'sam@example.com',
  emailVerified: true,
  roles: ['staff'],
};

export const ada: User = {
  id: 'ae34ca97-f82b-49ab-b332-8808f3b0e240',
  email: 'ada@example.com',
  emailVerified: true,
  roles: ['staff', 'admin'],
};

export const demoUsers = [alice, bob, sam, ada];</code></pre>
<p><code>UsersRepository</code> is the Authentication tutorial's, with the two methods this page needs. It seeds the demo accounts at startup, and only <code>User</code> objects leave it: the password hashes stay inside.</p>
<pre data-lang='typescript title="src/users/users.repository"'><code>import { Injectable, type OnModuleInit } from '@nestjs/common';
import { PasswordHasher } from '@nestjs/authentication';
import { demoUsers } from './demo-users.js';
import type { User } from './user.js';

interface UserRow extends User {
  passwordHash: string | null;
}

/**
 * In-memory stand-in for your data layer (Prisma, Drizzle, TypeORM, ...).
 * Only \`User\` objects leave this class: password hashes stay inside.
 */
@Injectable()
export class UsersRepository implements OnModuleInit {
  private readonly rows = new Map&lt;string, UserRow&gt;();

  constructor(private readonly passwordHasher: PasswordHasher) {}

  async onModuleInit() {
    // Seeds the demo accounts, all with the password "catnip4all".
    const passwordHash = await this.passwordHasher.hash('catnip4all');
    for (const user of demoUsers) {
      this.rows.set(user.id, { ...user, passwordHash });
    }
  }

  async findById(id: string): Promise&lt;User | null&gt; {
    const row = this.rows.get(id);
    return row ? toUser(row) : null;
  }

  /** For password sign-in only. */
  async findCredentials(email: string): Promise&lt;{ user: User; passwordHash: string | null } | null&gt; {
    const row = this.findRow(email);
    return row ? { user: toUser(row), passwordHash: row.passwordHash } : null;
  }

  private findRow(email: string) {
    const normalized = normalize(email);
    return [...this.rows.values()].find((row) =&gt; row.email === normalized);
  }
}

const normalize = (email: string) =&gt; email.trim().toLowerCase();
const toUser = ({ id, email, emailVerified, roles }: UserRow): User =&gt; ({ id, email, emailVerified, roles: [...roles] });</code></pre>
<pre data-lang='typescript title="src/users/users.module"'><code>import { Module } from '@nestjs/common';
import { UsersRepository } from './users.repository.js';

@Module({
  providers: [UsersRepository],
  exports: [UsersRepository],
})
export class UsersModule {}</code></pre>
<p>The tokens are the ones the Authentication tutorial issues to its mobile app: short-lived JWT access tokens, described once by the <code>accessToken</code> options that the root module passes to <code>AuthenticationModule</code> below. The signing secret is the <code>JWT_SECRET</code> from the Authentication tutorial's <code>.env</code> file, at least 32 bytes:</p>
<pre data-lang="bash"><code># Generate with: openssl rand -base64 32
JWT_SECRET=</code></pre>
<blockquote>
<p><strong>Hint</strong> The tutorial reads <code>process.env</code> directly, to stay short. In an application, load the environment through <a href="#/application/configuration"><code>@nestjs/config</code></a> with a validation schema, so a missing secret stops the application at startup, and read it from <code>ConfigService</code>.</p>
</blockquote>
<p><code>JwtAuth</code> verifies the bearer token with the <code>accessToken</code> options, and loads the token's user. It registers itself with <code>AuthenticationRegistry</code> from its constructor, which is how the guard learns about it:</p>
<pre data-lang='typescript title="src/auth/jwt-auth.provider"'><code>import { Injectable } from '@nestjs/common';
import { AuthenticationRegistry, JwtBearerProvider, type JwtClaims } from '@nestjs/authentication';
import type { User } from '../users/user.js';
import { UsersRepository } from '../users/users.repository.js';

@Injectable()
export class JwtAuth extends JwtBearerProvider&lt;User&gt; {
  constructor(
    private readonly usersRepository: UsersRepository,
    registry: AuthenticationRegistry,
  ) {
    // The key, issuer and audience come from the \`accessToken\` options.
    super({ realm: 'store' });
    // Adds this provider to the chain the guard runs for every request.
    registry.registerProvider(this);
  }

  // Called after the signature and claims checked out.
  // Returning null (the user was deleted) rejects the token.
  validate({ sub }: JwtClaims) {
    return sub ? this.usersRepository.findById(sub) : null;
  }
}</code></pre>
<p><code>CredentialsService</code> checks a password against the stored hash, with the package's <code>PasswordHasher</code>, and answers <code>null</code> for an unknown email and a wrong password alike, in the same time:</p>
<pre data-lang='typescript title="src/auth/credentials.service"'><code>import { Injectable } from '@nestjs/common';
import { PasswordHasher } from '@nestjs/authentication';
import type { User } from '../users/user.js';
import { UsersRepository } from '../users/users.repository.js';

@Injectable()
export class CredentialsService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly passwordHasher: PasswordHasher,
  ) {}

  /** The user, or \`null\` when the email or the password is wrong. */
  async verify(email: string, password: string): Promise&lt;User | null&gt; {
    const found = await this.usersRepository.findCredentials(email);
    // With no account (or no password), verify() checks a dummy hash, so the
    // response time does not reveal which emails are registered.
    const valid = await this.passwordHasher.verify(password, found?.passwordHash);
    if (!valid || !found?.passwordHash) {
      return null;
    }
    return found.user;
  }
}</code></pre>
<p><code>TokensController</code> exchanges an email and a password for tokens. Its request body is validated with whatever your application already uses. Every DTO on this page comes twice, as a class with decorators and as a Zod schema, so pick the style you have and skip the other listing:</p>
<pre data-lang='typescript title="src/auth/auth.dto"'><code>import { IsEmail, IsString } from 'class-validator';

export class SignInDto {
  @IsEmail()
  email: string;

  @IsString()
  password: string;
}</code></pre>
<pre data-lang='typescript title="src/auth/auth.schemas"'><code>import { z } from 'zod';

export const signInSchema = z.object({
  email: z.email(),
  password: z.string(),
});
export type SignInDto = z.infer&lt;typeof signInSchema&gt;;</code></pre>
<p><code>TokenService.issue()</code> signs an access token with the same <code>accessToken</code> options, and returns it with a refresh token:</p>
<pre data-lang='typescript title="src/auth/tokens.controller"'><code>import { Body, Controller, HttpCode, Post, UnauthorizedException } from '@nestjs/common';
import { Public, TokenService } from '@nestjs/authentication';
import { SignInDto } from './auth.dto.js';
import { CredentialsService } from './credentials.service.js';

@Public()
@Controller('auth/token')
export class TokensController {
  constructor(
    private readonly credentialsService: CredentialsService,
    private readonly tokenService: TokenService,
  ) {}

  @Post()
  @HttpCode(200)
  async issue(@Body() body: SignInDto) {
    const user = await this.credentialsService.verify(body.email, body.password);
    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }
    return this.tokenService.issue(user.id, {
      method: 'password',
      // \`amr\` goes into this access token and into every refreshed one.
      claims: { amr: ['pwd'] },
    });
  }
}</code></pre>
<p>With the Zod schema, the body parameter declares its schema instead of a class:</p>
<pre data-lang='typescript title="src/auth/tokens.controller"'><code>import { signInSchema, type SignInDto } from './auth.schemas.js';
// ...
@Post()
@HttpCode(200)
async issue(@Body({ schema: signInSchema }) body: SignInDto) {
  // ...
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The DTOs are enforced only by a validation pipe: bind <code>ValidationPipe</code> globally, as an <code>APP_PIPE</code> provider of <code>AppModule</code> or with <code>useGlobalPipes()</code> in <code>main.ts</code>. With the Zod schemas, bind <code>StandardSchemaValidationPipe</code> the same way instead. An application uses one or the other. The <a href="#/application/validation">validation</a> page has the options of each.</p>
</blockquote>
<pre data-lang='typescript title="src/auth/auth.module"'><code>import { Module } from '@nestjs/common';
import { UsersModule } from '../users/users.module.js';
import { CredentialsService } from './credentials.service.js';
import { JwtAuth } from './jwt-auth.provider.js';
import { TokensController } from './tokens.controller.js';

@Module({
  imports: [UsersModule],
  controllers: [TokensController],
  providers: [JwtAuth, CredentialsService],
})
export class AuthModule {}</code></pre>
<p>Authentication puts the signed-in <code>User</code> on <code>request.user</code>, and <code>@CurrentUser()</code> injects it into a handler. That's all authorization needs from it.</p>
<h2 id="register-the-authorization-module">Register the authorization module</h2>
<p>Import <code>AuthorizationModule</code> next to <code>AuthenticationModule</code> in the root module. <code>AuthenticationModule</code> is registered as in the Authentication tutorial, with the <code>accessToken</code> options; <code>JwtAuth</code> is a provider of <code>AuthModule</code>:</p>
<pre data-lang='typescript title="src/app.module"'><code>import { Module } from '@nestjs/common';
import { AuthenticationModule } from '@nestjs/authentication';
import { AuthorizationModule } from '@nestjs/authorization';
import { AuthModule } from './auth/auth.module.js';

@Module({
  imports: [
    // Authentication first: its guard sets request.user, which authorization reads.
    AuthenticationModule.forRootAsync({
      useFactory: () =&gt; ({
        accessToken: {
          key: process.env.JWT_SECRET!,
          issuer: 'https://api.example.com',
          audience: 'mobile-app',
          ttl: '15m',
        },
      }),
    }),
    AuthorizationModule.forRoot(),
    AuthModule,
  ],
})
export class AppModule {}</code></pre>
<p><code>forRoot()</code> registers the module globally. It does three things:</p>
<ul>
<li>It provides <code>AuthorizationService</code>, which you inject wherever code checks a permission.</li>
<li>It registers <code>AuthorizationGuard</code> as a global guard. The guard enforces the <code>@Can()</code> decorator you'll add in the next step, and <strong>denies by default</strong>: a handler runs only when it declares a check, with <code>@Can()</code>, with <code>@Can.Anyone()</code>, or with <code>@Public()</code> from <code>@nestjs/authentication</code>, which counts as <code>@Can.Anyone()</code>. <code>POST /auth/token</code> is <code>@Public()</code>, so it keeps working.</li>
<li>It turns a denial that a service reports into a 401 or a 403, as <a href="#/security/authorization#tell-guests-from-forbidden-users-and-expose-permissions">Tell guests from forbidden users, and expose permissions</a> explains.</li>
</ul>
<p>A route whose <code>@Can()</code> was forgotten is therefore closed, not open. At startup, the module logs every handler it will deny this way, so the list is where a migration starts. The <a href="#/security/authorization#what-a-route-declares">reference</a> has the full rules.</p>
<p>Both packages register a global guard, and <strong>the import order matters</strong>. Nest runs global guards in the order it scans modules, so <code>AuthenticationModule</code> has to come first. In the reverse order, the authorization guard would run before anything has set <code>request.user</code>, so every <code>@Can()</code> check would see a guest, and a signed-in staff member would get a 401 on a staff-only route. <code>AuthorizationModule</code> checks the order at startup: it recognizes <code>AuthenticationGuard</code> by a marker the guard carries, and when that guard comes second, the app refuses to start, with an error that names both guards and the fix.</p>
<blockquote>
<p><strong>Warning</strong> Other authentication guards, such as a subclass of Passport's <code>AuthGuard()</code>, carry no such marker, so the check can only go by their class names. In the wrong order, it logs an error, the app starts, and every <code>@Can()</code> check treats signed-in users as guests. Register such a guard with <code>APP_GUARD</code>, not with <code>app.useGlobalGuards()</code>: Nest runs the guards added that way after every <code>APP_GUARD</code>, so they always come after the authorization guard, and the check can't see them.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> The guard reads the user from <code>request.user</code>, and from the equivalent places for WebSockets, microservices and GraphQL. With <code>@nestjs/authentication</code>, on a WebSocket or a <code>graphql-ws</code> socket, it's the user of each message or operation, not the socket's, as the <a href="#/security/authorization#reference">reference</a> explains. If your authentication stores the user elsewhere, pass a <code>getUser</code> function to <code>forRoot()</code>, or return one from a <code>forRootAsync()</code> factory when it needs a provider. If you authenticate with <code>@UseGuards()</code> rather than a global guard, pass <code>globalGuard: false</code> and list <code>AuthorizationGuard</code> after your authentication guard.</p>
</blockquote>
<h2 id="write-a-policy-for-products">Write a policy for products</h2>
<p>Products are plain objects too, identified by a slug and priced in cents, as in the Authentication tutorial:</p>
<pre data-lang='typescript title="src/products/product.ts"'><code>export interface Product {
  /** A slug, such as \`salmon-kibble-2kg\`. */
  id: string;
  name: string;
  /** In cents. */
  price: number;
  published: boolean;
}

export type ProductInput = Omit&lt;Product, 'id'&gt;;</code></pre>
<p>A policy is a class decorated with <code>@Policy()</code>. Each method whose first parameter is the user and which returns <code>boolean</code> or <code>Promise&lt;boolean&gt;</code> is an <strong>ability</strong>. Only a literal <code>true</code> allows. Any other value denies, even a truthy one.</p>
<pre data-lang='typescript title="src/products/product.policy"'><code>import { Policy } from '@nestjs/authorization';
import type { User } from '../users/user.js';
import type { Product } from './product.js';

const isStaff = (user: User | null) =&gt; !!user?.roles.includes('staff');

@Policy()
export class ProductPolicy {
  // \`null\` is a guest. Everyone sees published products; staff also see drafts.
  view(user: User | null, product: Product) {
    return product.published || isStaff(user);
  }

  viewDrafts(user: User | null) {
    return isStaff(user);
  }

  create(user: User | null) {
    return isStaff(user);
  }

  update(user: User | null) {
    return isStaff(user);
  }
}</code></pre>
<p>The type of the user parameter is a decision. <code>User | null</code> means the ability also runs for guests, who arrive as <code>null</code>. Guests can browse the catalog, so every ability here accepts <code>null</code>, and <code>view</code> and <code>viewDrafts</code> give guests a real answer.</p>
<p><code>ProductsService</code> uses the policy in two ways. <code>can()</code> resolves to <code>true</code> or <code>false</code>; here it decides whether the listing includes drafts. <code>authorize()</code> throws when the ability denies, so <code>findOne()</code> never returns a draft to someone who may not see it.</p>
<pre data-lang='typescript title="src/products/products.service"'><code>import { Injectable, NotFoundException } from '@nestjs/common';
import { AuthorizationService } from '@nestjs/authorization';
import type { User } from '../users/user.js';
import type { Product, ProductInput } from './product.js';
import { ProductPolicy } from './product.policy.js';

@Injectable()
export class ProductsService {
  // Stands in for your products table.
  private readonly products: Product[] = [
    { id: 'salmon-kibble-2kg', name: 'Salmon kibble, 2 kg', price: 2499, published: true },
    { id: 'clumping-litter-10l', name: 'Clumping litter, 10 l', price: 1599, published: true },
    { id: 'heated-cat-bed', name: 'Heated cat bed', price: 5499, published: false },
  ];

  constructor(private readonly authorizationService: AuthorizationService) {}

  async findAll(user: User | null) {
    const withDrafts = await this.authorizationService.can(ProductPolicy, 'viewDrafts', user);
    return withDrafts ? this.products : this.products.filter((product) =&gt; product.published);
  }

  async findOne(user: User | null, id: string) {
    const product = this.find(id);
    await this.authorizationService.authorize(ProductPolicy, 'view', user, product);
    return product;
  }

  create(input: ProductInput) {
    const product = { ...input, id: slug(input.name) };
    this.products.push(product);
    return product;
  }

  update(id: string, changes: Partial&lt;ProductInput&gt;) {
    return Object.assign(this.find(id), changes);
  }

  remove(id: string) {
    this.products.splice(this.products.indexOf(this.find(id)), 1);
  }

  private find(id: string) {
    const product = this.products.find((product) =&gt; product.id === id);
    if (!product) {
      throw new NotFoundException();
    }
    return product;
  }
}

/** \`Sisal scratching post\` → \`sisal-scratching-post\`. */
const slug = (name: string) =&gt; name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');</code></pre>
<p>Creating and updating products doesn't depend on a particular record, so those checks go on the route. The bodies of those routes are DTOs, as classes or as Zod schemas; an update takes any subset of a new product's fields:</p>
<pre data-lang='typescript title="src/products/products.dto"'><code>import { PartialType } from '@nestjs/mapped-types';
import { IsBoolean, IsPositive, IsString, MinLength } from 'class-validator';

export class CreateProductDto {
  @IsString()
  @MinLength(1)
  name: string;

  @IsPositive()
  price: number;

  @IsBoolean()
  published: boolean;
}

/** Any subset of the fields above. */
export class UpdateProductDto extends PartialType(CreateProductDto) {}</code></pre>
<pre data-lang='typescript title="src/products/products.schemas"'><code>import { z } from 'zod';

export const createProductSchema = z.object({
  name: z.string().min(1),
  price: z.number().positive(),
  published: z.boolean(),
});
export type CreateProductDto = z.infer&lt;typeof createProductSchema&gt;;

/** Any subset of the fields above. */
export const updateProductSchema = createProductSchema.partial();
export type UpdateProductDto = z.infer&lt;typeof updateProductSchema&gt;;</code></pre>
<p><code>@Can(ProductPolicy, 'create')</code> makes the guard call <code>create(user)</code> before the handler runs:</p>
<pre data-lang='typescript title="src/products/products.controller"'><code>import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { Authenticate, CurrentUser } from '@nestjs/authentication';
import { Can } from '@nestjs/authorization';
import type { User } from '../users/user.js';
import { ProductPolicy } from './product.policy.js';
import { CreateProductDto, UpdateProductDto } from './products.dto.js';
import { ProductsService } from './products.service.js';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  @Authenticate({ optional: true })
  @Can.Anyone()
  findAll(@CurrentUser() user: User | null) {
    return this.productsService.findAll(user);
  }

  @Get(':id')
  @Authenticate({ optional: true })
  @Can.Anyone()
  findOne(@CurrentUser() user: User | null, @Param('id') id: string) {
    return this.productsService.findOne(user, id);
  }

  @Post()
  @Can(ProductPolicy, 'create')
  create(@Body() input: CreateProductDto) {
    return this.productsService.create(input);
  }

  @Patch(':id')
  @Can(ProductPolicy, 'update')
  update(@Param('id') id: string, @Body() changes: UpdateProductDto) {
    return this.productsService.update(id, changes);
  }
}</code></pre>
<p>With the Zod schemas, the body parameters declare their schema instead of a class:</p>
<pre data-lang='typescript title="src/products/products.controller"'><code>import { createProductSchema, updateProductSchema, type CreateProductDto, type UpdateProductDto } from './products.schemas.js';
// ...
@Post()
@Can(ProductPolicy, 'create')
create(@Body({ schema: createProductSchema }) input: CreateProductDto) {
  return this.productsService.create(input);
}

@Patch(':id')
@Can(ProductPolicy, 'update')
update(@Param('id') id: string, @Body({ schema: updateProductSchema }) changes: UpdateProductDto) {
  return this.productsService.update(id, changes);
}</code></pre>
<p>Whether a route admits guests is authentication's decision, not the policy's. The read routes use <code>@Authenticate()</code> with <code>optional: true</code>: a request with a valid token gets its user, and a request without one continues with <code>null</code>, which is what <code>@CurrentUser()</code> then injects. Without the decorator, guests would get a 401 before any policy ran. With <code>@Public()</code> instead, authentication would ignore the token entirely, so Sam would browse as a guest and never see drafts.</p>
<p>The read routes check in the service, so they declare <code>@Can.Anyone()</code>: anyone authentication lets through may call them, and <code>ProductsService</code> decides what each caller sees. Without it, the guard would deny them.</p>
<p><code>@Can()</code> is type-checked. A misspelled ability doesn't compile:</p>
<pre data-lang="typescript"><code>@Post()
@Can(ProductPolicy, 'craete')
// error TS2345: Argument of type '"craete"' is not assignable to parameter of type '"create" | "update" | "view" | "viewDrafts"'.
create(@Body() input: CreateProductDto) {}</code></pre>
<p>The error lists the abilities that work on a route: those whose user parameter accepts <code>null</code>, since the guard can't know whether a route has a user. <code>view</code> is one of them, but <code>@Can(ProductPolicy, 'view')</code> still doesn't compile (<code>Expected 3 arguments, but got 2</code>): <code>view</code> also takes the product, and the guard has none to pass. Checks that need a record belong in the service, as in <code>findOne()</code>. A check that needs only an id from the URL can stay on the route, as <a href="#/security/authorization#check-a-route-parameter">Check a route parameter</a> shows.</p>
<p>Finally, register the policy as a provider of its feature module:</p>
<pre data-lang='typescript title="src/products/products.module"'><code>import { Module } from '@nestjs/common';
import { ProductPolicy } from './product.policy.js';
import { ProductsController } from './products.controller.js';
import { ProductsService } from './products.service.js';

@Module({
  controllers: [ProductsController],
  providers: [ProductsService, ProductPolicy],
})
export class ProductsModule {}</code></pre>
<p>Add <code>ProductsModule</code> to the <code>imports</code> of <code>AppModule</code>. <code>@Policy()</code> also makes the class injectable, and the authorization module discovers every policy provider in the app, wherever it's registered. Alternatively, list policies in the <code>policies</code> option of <code>AuthorizationModule.forRoot()</code>.</p>
<blockquote>
<p><strong>Hint</strong> If a <code>@Can()</code> points at a policy nobody registered, the app refuses to start, and the error names the handler.</p>
</blockquote>
<h2 id="check-orders-record-by-record">Check orders record by record</h2>
<p>An order is the Authentication tutorial's: it belongs to a customer, by <code>userId</code>, and moves through a few states:</p>
<pre data-lang='typescript title="src/orders/order.ts"'><code>export interface OrderItem {
  productId: string;
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  /** In cents. */
  total: number;
  status: 'pending' | 'paid' | 'shipped' | 'refunded';
}</code></pre>
<p>Whether Alice may view one of Bob's orders depends on that order, so these abilities take the order as a second argument:</p>
<pre data-lang='typescript title="src/orders/order.policy"'><code>import { Policy } from '@nestjs/authorization';
import type { User } from '../users/user.js';
import type { Order } from './order.js';

@Policy()
export class OrderPolicy {
  viewAll(user: User) {
    return user.roles.includes('staff');
  }

  // Customers see their own orders; staff see everyone's.
  view(user: User, order: Order) {
    return order.userId === user.id || user.roles.includes('staff');
  }

  // Staff refund paid orders. Pending, shipped and refunded orders
  // can't be refunded by anyone.
  refund(user: User, order: Order) {
    return user.roles.includes('staff') &amp;&amp; order.status === 'paid';
  }
}</code></pre>
<p>These abilities take <code>User</code>, not <code>User | null</code>. Every orders route requires a signed-in user, and an ability that only services call may say so. The compiler then makes callers rule out a missing user before they check.</p>
<p>Four demo orders stand in for the orders table, with fixed ids like the demo accounts: Alice has a paid and a shipped order, Bob a paid one of five bags of salmon kibble (124.95, which matters when <a href="#/security/authorization#inject-a-service-into-a-policy">a policy injects a service</a>) and a pending one:</p>
<pre data-lang='typescript title="src/orders/demo-orders.ts"'><code>import { alice, bob } from '../users/demo-users.js';
import type { Order } from './order.js';

/** The demo orders: Alice has a paid and a shipped one, Bob a paid and a pending one. */
export const alicePaid: Order = {
  id: 'b69f25e7-db50-4abe-86d3-2ef2bd148009',
  userId: alice.id,
  items: [{ productId: 'salmon-kibble-2kg', quantity: 1 }],
  total: 2499,
  status: 'paid',
};

export const aliceShipped: Order = {
  id: 'd626a0c1-4122-4f83-ab7a-b009c26f35c7',
  userId: alice.id,
  items: [{ productId: 'clumping-litter-10l', quantity: 1 }],
  total: 1599,
  status: 'shipped',
};

export const bobPaid: Order = {
  id: '0ea8343b-879d-4b83-884b-6d5bb02f802f',
  userId: bob.id,
  items: [{ productId: 'salmon-kibble-2kg', quantity: 5 }],
  total: 12495,
  status: 'paid',
};

export const bobPending: Order = {
  id: '7e7023d3-cb2a-48d2-8c4e-20c07e6b8c06',
  userId: bob.id,
  items: [{ productId: 'clumping-litter-10l', quantity: 1 }],
  total: 1599,
  status: 'pending',
};

export const demoOrders = [alicePaid, aliceShipped, bobPaid, bobPending];</code></pre>
<p><code>OrdersService</code> loads the order, then authorizes against it:</p>
<pre data-lang='typescript title="src/orders/orders.service"'><code>import { Injectable, NotFoundException } from '@nestjs/common';
import { AuthorizationService } from '@nestjs/authorization';
import type { User } from '../users/user.js';
import { demoOrders } from './demo-orders.js';
import type { Order } from './order.js';
import { OrderPolicy } from './order.policy.js';

@Injectable()
export class OrdersService {
  // Stands in for your orders table: copies, since a refund changes an order's status.
  private readonly orders: Order[] = demoOrders.map((order) =&gt; ({ ...order }));

  constructor(private readonly authorizationService: AuthorizationService) {}

  async findAll(user: User) {
    // Filter lists in the query; policies check one record at a time.
    return (await this.authorizationService.can(OrderPolicy, 'viewAll', user))
      ? this.orders
      : this.orders.filter((order) =&gt; order.userId === user.id);
  }

  async findOne(user: User, id: string) {
    const order = this.find(id);
    await this.authorizationService.authorize(OrderPolicy, 'view', user, order);
    return order;
  }

  async refund(user: User, id: string) {
    const order = this.find(id);
    await this.authorizationService.authorize(OrderPolicy, 'refund', user, order);
    // Refund the payment through the payment provider here, then record it.
    order.status = 'refunded';
    return order;
  }

  private find(id: string) {
    const order = this.orders.find((order) =&gt; order.id === id);
    if (!order) {
      throw new NotFoundException();
    }
    return order;
  }
}</code></pre>
<p>Everything after the policy class is typed from the ability's signature: the ability name, the user and the order. A misspelled ability, a missing order, or an object that isn't an <code>Order</code> doesn't compile, and neither does a user that might be <code>null</code>:</p>
<pre data-lang="typescript"><code>async show(user: User | null, order: Order) {
  await this.authorizationService.authorize(OrderPolicy, 'view', user, order);
  // error TS2345: Argument of type 'User | null' is not assignable to parameter of type 'User'.
}</code></pre>
<p>The listing doesn't check orders one by one. It asks a question the query can use (may this user see every order?) and filters in the database. Checking each row after loading all of them would fetch too much and break pagination.</p>
<p>Checking in the service rather than in the controller means every caller gets the same rules: a controller, a GraphQL resolver, or a queue worker that processes refund requests.</p>
<p>The controller passes the signed-in user along. The Authentication tutorial's <code>OrdersService</code> read it from <code>AuthenticationContext</code> instead; here it's a parameter, so the service's signature says whose permissions a check is about, and a queue worker can call it for a given user. Every route checks in the service, so each declares <code>@Can.Anyone()</code>:</p>
<pre data-lang='typescript title="src/orders/orders.controller"'><code>import { Controller, Get, HttpCode, Param, Post } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import { Can } from '@nestjs/authorization';
import type { User } from '../users/user.js';
import { OrdersService } from './orders.service.js';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  @Can.Anyone()
  findAll(@CurrentUser() user: User) {
    return this.ordersService.findAll(user);
  }

  @Get(':id')
  @Can.Anyone()
  findOne(@CurrentUser() user: User, @Param('id') id: string) {
    return this.ordersService.findOne(user, id);
  }

  @Post(':id/refund')
  @HttpCode(200)
  @Can.Anyone()
  refund(@CurrentUser() user: User, @Param('id') id: string) {
    return this.ordersService.refund(user, id);
  }
}</code></pre>
<pre data-lang='typescript title="src/orders/orders.module"'><code>import { Module } from '@nestjs/common';
import { OrderPolicy } from './order.policy.js';
import { OrdersController } from './orders.controller.js';
import { OrdersService } from './orders.service.js';

@Module({
  controllers: [OrdersController],
  providers: [OrdersService, OrderPolicy],
})
export class OrdersModule {}</code></pre>
<p>Add <code>OrdersModule</code> to the <code>imports</code> of <code>AppModule</code>. Alice now gets her two orders from <code>GET /orders</code>, and a 403 from <code>GET /orders/:id</code> for one of Bob's.</p>
<blockquote>
<p><strong>Hint</strong> A 403 confirms that the order exists. If that matters, for example when ids are sequential and guessable, check with <code>can()</code> and throw a <code>NotFoundException</code> instead.</p>
</blockquote>
<h2 id="check-a-route-parameter">Check a route parameter</h2>
<p>Some checks need an argument but not a record. Staff look up a customer's orders at <code>GET /customers/:customerId/orders</code>, and customers may list their own there too. Whether Alice may call it depends on the id in the URL alone, so there's nothing to load before checking. Add an ability for it to <code>OrderPolicy</code>:</p>
<pre data-lang='typescript title="src/orders/order.policy"'><code>// Customers list their own orders; staff list anyone's. A guest is denied.
viewOrdersOf(user: User | null, customerId: string) {
  return !!user &amp;&amp; (user.id === customerId || user.roles.includes('staff'));
}</code></pre>
<p>Unlike the other abilities of <code>OrderPolicy</code>, this one takes <code>User | null</code>, because a route ability must accept a guest. The route checks it with <code>@Can()</code>, whose third argument reads the arguments after the user from the call:</p>
<pre data-lang='typescript title="src/orders/customer-orders.controller"'><code>import { Controller, Get, Param } from '@nestjs/common';
import { Can } from '@nestjs/authorization';
import { OrderPolicy } from './order.policy.js';
import { OrdersService } from './orders.service.js';

@Controller('customers/:customerId/orders')
export class CustomerOrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  @Can(OrderPolicy, 'viewOrdersOf', (context) =&gt; [context.switchToHttp().getRequest().params.customerId])
  findAll(@Param('customerId') customerId: string) {
    return this.ordersService.findByCustomer(customerId);
  }
}</code></pre>
<p><code>OrdersService</code> gets a method that filters by customer, without a check of its own, since the route has it:</p>
<pre data-lang='typescript title="src/orders/orders.service"'><code>findByCustomer(customerId: string) {
  return this.orders.filter((order) =&gt; order.userId === customerId);
}</code></pre>
<p>Add the controller to the <code>controllers</code> of <code>OrdersModule</code>. Alice now gets her orders from <code>GET /customers/&lt;Alice's id&gt;/orders</code> and a 403 for Bob's, Sam gets either, and a guest gets a 401.</p>
<p>The function is typed by the ability's own parameters. Leaving it out doesn't compile when the ability takes more than the user, and neither does returning the wrong types:</p>
<pre data-lang="typescript"><code>@Get()
@Can(OrderPolicy, 'viewOrdersOf')
// error TS2554: Expected 3 arguments, but got 2.
findAll() {}

@Get()
@Can(OrderPolicy, 'viewOrdersOf', () =&gt; [42])
// error TS2322: Type 'number' is not assignable to type 'string'.
findAll() {}</code></pre>
<p>It runs in the guard, before any pipe, so it gets the values as the transport delivered them: route params are strings, and nothing is validated yet. A <code>ParseUUIDPipe</code> on <code>customerId</code> runs after the check, and an id the user may not see gets a 403, not a 400. An error the function throws, such as a <code>BadRequestException</code> for a missing param, reaches an HTTP client as it is. On WebSockets and microservices, Nest reports an <code>HttpException</code> from any guard, this function included, as an internal error, so throw a <code>WsException</code> or an <code>RpcException</code> there. A denial event carries what the function read in its <code>args</code>.</p>
<p>Pass identifiers and scopes, not records. Loading the order in the guard would load it twice, once for the check and once in the handler, and answer 403 before the handler could answer 404. That's why <code>GET /orders/:id</code> checks in the service instead.</p>
<p>A function declared on its own returns an array rather than the tuple the ability's parameters describe, so end it with <code>as const</code>. That makes a small helper reusable across routes:</p>
<pre data-lang='typescript title="src/common/param.ts"'><code>import type { ExecutionContext } from '@nestjs/common';

/** Reads one route param for \`@Can()\`. */
export const param = (name: string) =&gt; (context: ExecutionContext) =&gt;
  [context.switchToHttp().getRequest().params[name] as string] as const;</code></pre>
<pre data-lang="typescript"><code>@Can(OrderPolicy, 'viewOrdersOf', param('customerId'))</code></pre>
<p>On the other transports, read the arguments from their own context: <code>GqlExecutionContext.create(context).getArgs()</code> for a GraphQL operation's arguments, <code>context.switchToWs().getData()</code> for a WebSocket message, and <code>context.switchToRpc().getData()</code> for a microservice message.</p>
<h2 id="let-admins-through-with-before">Let admins through with <code>before()</code></h2>
<p>Admins may do anything with the catalog, including deleting products, which nobody else may do. Rather than adding an admin check to every ability, give the policy a <code>before()</code> hook:</p>
<pre data-lang='typescript title="src/products/product.policy"'><code>import { Policy, type PolicyBefore } from '@nestjs/authorization';
import type { User } from '../users/user.js';
import type { Product } from './product.js';

const isStaff = (user: User | null) =&gt; !!user?.roles.includes('staff');

@Policy()
export class ProductPolicy implements PolicyBefore&lt;User&gt; {
  // Admins pass every check below, including abilities added later.
  before(user: User | null) {
    if (user?.roles.includes('admin')) {
      return true;
    }
  }

  // \`null\` is a guest. Everyone sees published products; staff also see drafts.
  view(user: User | null, product: Product) {
    return product.published || isStaff(user);
  }

  viewDrafts(user: User | null) {
    return isStaff(user);
  }

  create(user: User | null) {
    return isStaff(user);
  }

  update(user: User | null) {
    return isStaff(user);
  }

  // Nobody but admins, who get through in before().
  delete(_user: User | null) {
    return false;
  }
}</code></pre>
<p><code>before()</code> runs ahead of every ability of its policy, for route checks and service checks alike. It receives the user, the ability name, and the ability's arguments. Return <code>true</code> to allow, <code>false</code> to deny, or nothing to let the ability decide. Guests reach <code>before()</code> too, so its user parameter must accept <code>null</code>. <code>before(user: User)</code> doesn't compile, whether or not the class implements <code>PolicyBefore&lt;User&gt;</code>.</p>
<p>Add the route that uses the new ability to <code>ProductsController</code>, and import <code>Delete</code> and <code>HttpCode</code> from <code>@nestjs/common</code>:</p>
<pre data-lang='typescript title="src/products/products.controller"'><code>@Delete(':id')
@HttpCode(204)
@Can(ProductPolicy, 'delete')
remove(@Param('id') id: string) {
  this.productsService.remove(id);
}</code></pre>
<p>Sam now gets a 403 from <code>DELETE /products/clumping-litter-10l</code>, and Ada gets a 204.</p>
<blockquote>
<p><strong>Warning</strong> <code>before()</code> skips every ability of its policy, including rules that should bind everyone. That's why <code>OrderPolicy</code> gets no admin bypass: "nobody refunds a shipped order" has to hold for Ada too. If a policy needs both, check the ability name that <code>before()</code> receives, and return nothing for the abilities it must not skip. Implement <code>PolicyBefore&lt;User, Ability&lt;OrderPolicy&gt;&gt;</code> and type the name as <code>Ability&lt;OrderPolicy&gt;</code>, so a misspelled exclusion doesn't compile.</p>
</blockquote>
<h2 id="inject-a-service-into-a-policy">Inject a service into a policy</h2>
<p>Finance caps how much each staff member may refund on their own: 100.00 by default, more for some people. The limits live outside the policy, in a service that would read a table or a config service:</p>
<pre data-lang='typescript title="src/orders/refund-limits.service"'><code>import { Injectable } from '@nestjs/common';
import { ada } from '../users/demo-users.js';
import type { User } from '../users/user.js';

@Injectable()
export class RefundLimitsService {
  // Per-person limits set by finance, in cents, by user id. Stands in for a table or a config service.
  private readonly limits = new Map&lt;string, number&gt;([[ada.id, 100_000]]);

  async maxRefundFor(user: User): Promise&lt;number&gt; {
    return this.limits.get(user.id) ?? 10_000;
  }
}</code></pre>
<p>Because a policy is a provider, it injects the service through its constructor. The <code>refund</code> ability becomes <code>async</code>:</p>
<pre data-lang='typescript title="src/orders/order.policy"'><code>import { Policy } from '@nestjs/authorization';
import type { User } from '../users/user.js';
import type { Order } from './order.js';
import { RefundLimitsService } from './refund-limits.service.js';

@Policy()
export class OrderPolicy {
  constructor(private readonly refundLimitsService: RefundLimitsService) {}

  viewAll(user: User) {
    return user.roles.includes('staff');
  }

  // Customers see their own orders; staff see everyone's.
  view(user: User, order: Order) {
    return order.userId === user.id || user.roles.includes('staff');
  }

  // Customers list their own orders; staff list anyone's. A guest is denied.
  viewOrdersOf(user: User | null, customerId: string) {
    return !!user &amp;&amp; (user.id === customerId || user.roles.includes('staff'));
  }

  // Staff refund paid orders up to their limit. Pending, shipped and
  // refunded orders can't be refunded by anyone.
  async refund(user: User, order: Order) {
    if (!user.roles.includes('staff') || order.status !== 'paid') {
      return false;
    }
    return order.total &lt;= (await this.refundLimitsService.maxRefundFor(user));
  }
}</code></pre>
<p><code>authorize()</code>, <code>can()</code> and the guard all await async abilities, so <code>OrdersService</code> doesn't change. Register the service next to the policy:</p>
<pre data-lang='typescript title="src/orders/orders.module"'><code>import { Module } from '@nestjs/common';
import { CustomerOrdersController } from './customer-orders.controller.js';
import { OrderPolicy } from './order.policy.js';
import { OrdersController } from './orders.controller.js';
import { OrdersService } from './orders.service.js';
import { RefundLimitsService } from './refund-limits.service.js';

@Module({
  controllers: [OrdersController, CustomerOrdersController],
  providers: [OrdersService, OrderPolicy, RefundLimitsService],
})
export class OrdersModule {}</code></pre>
<p>Since <code>OrderPolicy</code> is registered in <code>OrdersModule</code>, it can inject that module's providers. A policy listed in the <code>policies</code> option of <code>forRoot()</code> lives in the authorization module instead, and needs the <code>imports</code> option to reach its dependencies.</p>
<p>Bob's paid order comes to 124.95. Sam (limit 100.00) now gets a 403 when he tries to refund it, and Ada (limit 1,000.00) succeeds.</p>
<blockquote>
<p><strong>Warning</strong> Policies must be singletons. A request-scoped or transient policy, or one that depends on a request-scoped provider, throws at startup. Keep per-request state out of policies, and pass what an ability needs as arguments.</p>
</blockquote>
<h2 id="tell-guests-from-forbidden-users-and-expose-permissions">Tell guests from forbidden users, and expose permissions</h2>
<p>A denied request gets a 401 or a 403, depending on who is asking and where:</p>
<table>
<thead>
<tr>
<th>Caller</th>
<th>Route</th>
<th>Status</th>
<th>Comes from</th>
</tr>
</thead>
<tbody><tr>
<td>Guest</td>
<td>Requires sign-in (the default), such as <code>POST /products</code> or <code>GET /orders</code></td>
<td>401, with <code>WWW-Authenticate: Bearer realm="store"</code></td>
<td>Authentication, before any policy runs</td>
</tr>
<tr>
<td>Guest</td>
<td>Optional authentication, and the policy denies <code>null</code>, such as a draft product</td>
<td>401</td>
<td>Authorization</td>
</tr>
<tr>
<td>Signed-in user</td>
<td>The policy denies, such as Alice on <code>POST /products</code> or on one of Bob's orders</td>
<td>403</td>
<td>Authorization</td>
</tr>
</tbody></table>
<p>Authorization never decides whether a route needs a user; that's authentication's job. When a policy denies a guest, the package answers 401 ("sign in and try again") rather than 403 ("never"), because signing in might change the answer.</p>
<p><code>authorize()</code> itself throws an <code>AuthorizationError</code>, whose <code>reason</code> is <code>unauthenticated</code> or <code>forbidden</code>, and whose <code>status</code> is the matching 401 or 403. It isn't an HTTP exception, because the same service also runs in queue workers and WebSocket gateways. When the error leaves a handler, <code>AuthorizationModule</code> turns it into the <code>UnauthorizedException</code> or <code>ForbiddenException</code> that the guard throws, with the same bodies, so exception filters and clients handle both like any other HTTP error. In WebSocket gateways and microservice handlers, it becomes a <code>WsException</code> or an <code>RpcException</code>. The 403 body doesn't name the ability.</p>
<p><code>can()</code> never throws on a denial. It resolves to <code>false</code> for guests and forbidden users alike, which makes it the tool for shaping responses. Give each order a <code>canRefund</code> flag, so the frontend shows the refund button without duplicating the rules:</p>
<pre data-lang='typescript title="src/orders/orders.service"'><code>import { Injectable, NotFoundException } from '@nestjs/common';
import { AuthorizationService } from '@nestjs/authorization';
import type { User } from '../users/user.js';
import { demoOrders } from './demo-orders.js';
import type { Order } from './order.js';
import { OrderPolicy } from './order.policy.js';

export type OrderView = Order &amp; { canRefund: boolean };

@Injectable()
export class OrdersService {
  // Stands in for your orders table: copies, since a refund changes an order's status.
  private readonly orders: Order[] = demoOrders.map((order) =&gt; ({ ...order }));

  constructor(private readonly authorizationService: AuthorizationService) {}

  async findAll(user: User): Promise&lt;OrderView[]&gt; {
    // Filter lists in the query; policies check one record at a time.
    const orders = (await this.authorizationService.can(OrderPolicy, 'viewAll', user))
      ? this.orders
      : this.orders.filter((order) =&gt; order.userId === user.id);
    return Promise.all(orders.map((order) =&gt; this.toView(user, order)));
  }

  async findOne(user: User, id: string): Promise&lt;OrderView&gt; {
    const order = this.find(id);
    await this.authorizationService.authorize(OrderPolicy, 'view', user, order);
    return this.toView(user, order);
  }

  async refund(user: User, id: string): Promise&lt;OrderView&gt; {
    const order = this.find(id);
    await this.authorizationService.authorize(OrderPolicy, 'refund', user, order);
    // Refund the payment through the payment provider here, then record it.
    order.status = 'refunded';
    return this.toView(user, order);
  }

  private async toView(user: User, order: Order): Promise&lt;OrderView&gt; {
    return { ...order, canRefund: await this.authorizationService.can(OrderPolicy, 'refund', user, order) };
  }

  private find(id: string) {
    const order = this.orders.find((order) =&gt; order.id === id);
    if (!order) {
      throw new NotFoundException();
    }
    return order;
  }
}</code></pre>
<p>The flag comes from the same <code>refund</code> ability that <code>POST /orders/:id/refund</code> enforces, so the button and the endpoint can't disagree. Sam sees <code>canRefund: true</code> on Alice's paid order and <code>false</code> on Bob's, which is over his limit. Ada sees <code>true</code> on both.</p>
<h2 id="try-it">Try it</h2>
<p>Start the application with the <code>.env</code> file that holds the signing secret:</p>
<pre data-lang="bash"><code>$ npm run start:dev -- --env-file .env</code></pre>
<p>In another terminal, sign in as Alice, Sam and Ada. <code>--json</code> (curl 7.82 or later) sends a <code>POST</code> with a JSON body, and the <code>token</code> helper uses <a href="https://jqlang.org/">jq</a> to extract the access token:</p>
<pre data-lang="bash"><code>$ token() { curl -s localhost:3000/auth/token --json "{\\"email\\":\\"$1@example.com\\",\\"password\\":\\"catnip4all\\"}" | jq -r .accessToken; }
$ ALICE=$(token alice) SAM=$(token sam) ADA=$(token ada)</code></pre>
<p>Guests see published products. Staff see the draft too:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/products
[{"id":"salmon-kibble-2kg","name":"Salmon kibble, 2 kg","price":2499,"published":true},{"id":"clumping-litter-10l","name":"Clumping litter, 10 l","price":1599,"published":true}]

$ curl -s localhost:3000/products -H "Authorization: Bearer $SAM" | jq -c '.[] | {id, published}'
{"id":"salmon-kibble-2kg","published":true}
{"id":"clumping-litter-10l","published":true}
{"id":"heated-cat-bed","published":false}</code></pre>
<p>The draft itself is a 401 for a guest and a 403 for a customer. Response headers are trimmed here and below:</p>
<pre data-lang="bash"><code>$ curl -i localhost:3000/products/heated-cat-bed
HTTP/1.1 401 Unauthorized
{"message":"Unauthorized","statusCode":401}

$ curl -i localhost:3000/products/heated-cat-bed -H "Authorization: Bearer $ALICE"
HTTP/1.1 403 Forbidden
{"message":"Forbidden","statusCode":403}</code></pre>
<p>Only staff add products. Authentication stops the guest, and <code>@Can()</code> stops Alice:</p>
<pre data-lang="bash"><code>$ curl -i localhost:3000/products --json '{"name":"Sisal scratching post","price":3999,"published":false}'
HTTP/1.1 401 Unauthorized
WWW-Authenticate: Bearer realm="store"
{"message":"Unauthorized","statusCode":401}

$ curl -i localhost:3000/products -H "Authorization: Bearer $ALICE" --json '{"name":"Sisal scratching post","price":3999,"published":false}'
HTTP/1.1 403 Forbidden
{"message":"Forbidden","statusCode":403}

$ curl localhost:3000/products -H "Authorization: Bearer $SAM" --json '{"name":"Sisal scratching post","price":3999,"published":false}'
{"name":"Sisal scratching post","price":3999,"published":false,"id":"sisal-scratching-post"}</code></pre>
<p>Alice sees her own orders and can refund neither. Sam sees every order, with his own <code>canRefund</code> flags. Bob's paid order is off limits to Alice:</p>
<pre data-lang="bash"><code>$ curl -s localhost:3000/orders -H "Authorization: Bearer $ALICE" | jq -c '.[] | {id, status, canRefund}'
{"id":"b69f25e7-db50-4abe-86d3-2ef2bd148009","status":"paid","canRefund":false}
{"id":"d626a0c1-4122-4f83-ab7a-b009c26f35c7","status":"shipped","canRefund":false}

$ curl -s localhost:3000/orders -H "Authorization: Bearer $SAM" | jq -c '.[] | {id, status, total, canRefund}'
{"id":"b69f25e7-db50-4abe-86d3-2ef2bd148009","status":"paid","total":2499,"canRefund":true}
{"id":"d626a0c1-4122-4f83-ab7a-b009c26f35c7","status":"shipped","total":1599,"canRefund":false}
{"id":"0ea8343b-879d-4b83-884b-6d5bb02f802f","status":"paid","total":12495,"canRefund":false}
{"id":"7e7023d3-cb2a-48d2-8c4e-20c07e6b8c06","status":"pending","total":1599,"canRefund":false}

$ curl -i localhost:3000/orders/0ea8343b-879d-4b83-884b-6d5bb02f802f -H "Authorization: Bearer $ALICE"
HTTP/1.1 403 Forbidden
{"message":"Forbidden","statusCode":403}</code></pre>
<p>Sam refunds Alice's paid order, but not her shipped one, and not Bob's, which is over his limit. Ada can't refund the shipped order either, but Bob's is within her limit:</p>
<pre data-lang="bash"><code>$ curl -s -X POST localhost:3000/orders/b69f25e7-db50-4abe-86d3-2ef2bd148009/refund -H "Authorization: Bearer $SAM" | jq -c '{id, status, canRefund}'
{"id":"b69f25e7-db50-4abe-86d3-2ef2bd148009","status":"refunded","canRefund":false}

$ curl -i -X POST localhost:3000/orders/d626a0c1-4122-4f83-ab7a-b009c26f35c7/refund -H "Authorization: Bearer $SAM"
HTTP/1.1 403 Forbidden
{"message":"Forbidden","statusCode":403}

$ curl -i -X POST localhost:3000/orders/0ea8343b-879d-4b83-884b-6d5bb02f802f/refund -H "Authorization: Bearer $SAM"
HTTP/1.1 403 Forbidden
{"message":"Forbidden","statusCode":403}

$ curl -i -X POST localhost:3000/orders/d626a0c1-4122-4f83-ab7a-b009c26f35c7/refund -H "Authorization: Bearer $ADA"
HTTP/1.1 403 Forbidden
{"message":"Forbidden","statusCode":403}

$ curl -s -X POST localhost:3000/orders/0ea8343b-879d-4b83-884b-6d5bb02f802f/refund -H "Authorization: Bearer $ADA" | jq -c '{id, status, canRefund}'
{"id":"0ea8343b-879d-4b83-884b-6d5bb02f802f","status":"refunded","canRefund":false}</code></pre>
<p>Only an admin deletes a product:</p>
<pre data-lang="bash"><code>$ curl -i -X DELETE localhost:3000/products/clumping-litter-10l -H "Authorization: Bearer $SAM"
HTTP/1.1 403 Forbidden
{"message":"Forbidden","statusCode":403}

$ curl -i -X DELETE localhost:3000/products/clumping-litter-10l -H "Authorization: Bearer $ADA"
HTTP/1.1 204 No Content</code></pre>
<h2 id="testing">Testing</h2>
<p>An end-to-end test boots the whole app, signs in through the real endpoint, and checks the rules over HTTP. As in the Authentication tutorial, scrypt is slow on purpose, so the test overrides <code>PasswordHasher</code> with a cheaper one, and the application reads <code>JWT_SECRET</code> at bootstrap, so the test configuration provides one:</p>
<pre data-lang='typescript title="vitest.config.ts"'><code>export default defineConfig({
  // ...
  test: {
    // ...
    env: {
      JWT_SECRET: 'test-only-jwt-secret-of-at-least-32-bytes',
    },
  },
});</code></pre>
<pre data-lang='typescript title="test/orders.e2e-spec"'><code>import type { INestApplication } from '@nestjs/common';
import { PasswordHasher } from '@nestjs/authentication';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module.js';
import { alicePaid, aliceShipped, bobPaid } from '../src/orders/demo-orders.js';

describe('Orders (e2e)', () =&gt; {
  let app: INestApplication;

  const signIn = async (email: string) =&gt; {
    const { body } = await request(app.getHttpServer())
      .post('/auth/token')
      .send({ email, password: 'catnip4all' })
      .expect(200);
    return \`Bearer \${body.accessToken}\`;
  };

  beforeAll(async () =&gt; {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      // scrypt is slow on purpose; the tests don't need it to be.
      .overrideProvider(PasswordHasher)
      .useValue(new PasswordHasher({ logN: 11 }))
      .compile();
    app = moduleRef.createNestApplication();
    await app.listen(0, '127.0.0.1');
  });

  afterAll(() =&gt; app.close());

  it('asks guests to sign in', async () =&gt; {
    await request(app.getHttpServer()).get('/orders').expect(401);
  });

  it('shows customers only their own orders', async () =&gt; {
    const alice = await signIn('alice@example.com');
    const { body } = await request(app.getHttpServer())
      .get('/orders')
      .set('Authorization', alice)
      .expect(200);
    expect(body.map((order: { id: string }) =&gt; order.id)).toEqual([alicePaid.id, aliceShipped.id]);

    await request(app.getHttpServer()).get(\`/orders/\${bobPaid.id}\`).set('Authorization', alice).expect(403);
  });

  it('lets staff refund a paid order once, within their limit', async () =&gt; {
    const sam = await signIn('sam@example.com');
    const refund = (id: string) =&gt;
      request(app.getHttpServer()).post(\`/orders/\${id}/refund\`).set('Authorization', sam);

    await refund(alicePaid.id).expect(200);
    await refund(alicePaid.id).expect(403); // already refunded
    await refund(aliceShipped.id).expect(403); // shipped
    await refund(bobPaid.id).expect(403); // over Sam's limit
  });
});</code></pre>
<p>A policy is a plain class, so its rules are easy to unit-test without Nest. Construct the policy yourself and control its dependencies; the demo accounts and orders double as fixtures:</p>
<pre data-lang='typescript title="src/orders/order.policy.spec"'><code>import { vi } from 'vitest';
import { alice, sam } from '../users/demo-users.js';
import { alicePaid, bobPaid } from './demo-orders.js';
import { OrderPolicy } from './order.policy.js';
import { RefundLimitsService } from './refund-limits.service.js';

describe('OrderPolicy', () =&gt; {
  // No Nest here: a policy is a class, so construct it yourself.
  const refundLimits = new RefundLimitsService();
  const policy = new OrderPolicy(refundLimits);

  it('shows customers only their own orders', () =&gt; {
    expect(policy.view(alice, alicePaid)).toBe(true);
    expect(policy.view(alice, bobPaid)).toBe(false);
    expect(policy.view(sam, bobPaid)).toBe(true);
  });

  it('lets staff refund paid orders up to their limit', async () =&gt; {
    vi.spyOn(refundLimits, 'maxRefundFor').mockResolvedValue(5000);

    expect(await policy.refund(sam, { ...alicePaid, total: 5000 })).toBe(true);
    expect(await policy.refund(sam, { ...alicePaid, total: 5001 })).toBe(false);
    expect(await policy.refund(alice, alicePaid)).toBe(false);
  });

  it('refuses refunds on orders that are not paid', async () =&gt; {
    for (const status of ['pending', 'shipped', 'refunded'] as const) {
      expect(await policy.refund(sam, { ...alicePaid, status })).toBe(false);
    }
  });
});</code></pre>
<p>Calling an ability directly skips <code>before()</code>. The hook is just another method, so test it the same way, for example <code>expect(new ProductPolicy().before(ada)).toBe(true)</code>. To test the hook and the ability together, go through <code>AuthorizationService</code>, and to test the 401/403 mapping too, go through HTTP, as the end-to-end test does.</p>
<p>A service test sits in between: the real policy and <code>AuthorizationModule</code>, without HTTP or signing in. Outside a handler, a denial stays an <code>AuthorizationError</code>:</p>
<pre data-lang='typescript title="src/orders/orders.service.spec"'><code>import { Test } from '@nestjs/testing';
import { AuthorizationError, AuthorizationModule } from '@nestjs/authorization';
import { alice, sam } from '../users/demo-users.js';
import { alicePaid, bobPaid } from './demo-orders.js';
import { OrderPolicy } from './order.policy.js';
import { OrdersService } from './orders.service.js';
import { RefundLimitsService } from './refund-limits.service.js';

describe('OrdersService', () =&gt; {
  let orders: OrdersService;

  beforeEach(async () =&gt; {
    // The real policy and module, no HTTP and no sign-in.
    const moduleRef = await Test.createTestingModule({
      imports: [AuthorizationModule.forRoot()],
      providers: [OrdersService, OrderPolicy, RefundLimitsService],
    }).compile();
    orders = moduleRef.get(OrdersService);
  });

  it("keeps Bob's order from Alice", async () =&gt; {
    await expect(orders.findOne(alice, bobPaid.id)).rejects.toThrow(AuthorizationError);
  });

  it('refunds within the limit only', async () =&gt; {
    await expect(orders.refund(sam, bobPaid.id)).rejects.toMatchObject({ reason: 'forbidden', ability: 'refund' });
    expect((await orders.refund(sam, alicePaid.id)).status).toBe('refunded');
  });
});</code></pre>
<p>To replace a policy in a bigger test, override it like any provider, for example <code>.overrideProvider(OrderPolicy).useValue(...)</code>: every check, on routes and in services, runs against the override.</p>
<h2 id="production-checklist">Production checklist</h2>
<ul>
<li><strong>Keep authentication ahead of authorization.</strong> With <code>AuthenticationModule</code>, the wrong import order stops the app at startup. With another authentication guard, it only logs an error, so have an end-to-end test sign in and call a <code>@Can()</code> route. Two registrations always run after the authorization guard, whatever the import order: a request-scoped <code>APP_GUARD</code> (the startup check says so) and <code>app.useGlobalGuards()</code> (it can't). Register authentication as a singleton <code>APP_GUARD</code>.</li>
<li><strong>Review every <code>@Can.Anyone()</code>.</strong> The guard denies a handler that declares no check, and logs each one at startup, so a forgotten <code>@Can()</code> closes a route. <code>@Can.Anyone()</code> opens it to everyone authentication lets through: check that its service authorizes, or that the route needs no permission. A check on an id in the URL can go on the route, with <code>@Can()</code>'s third argument, where a later edit to the handler can't drop it.</li>
<li><strong>Connect microservices with <code>inheritAppConfig: true</code>.</strong> In a hybrid app, Nest runs the app's global guards and interceptors on message handlers only when <code>connectMicroservice()</code> gets that option. Without it, <code>@Can()</code> on a message handler isn't enforced, and a denial from <code>authorize()</code> reaches the client as an internal error instead of a 401 or 403.</li>
<li><strong>Put record checks in services</strong>, after loading the record, so that controllers, resolvers and queue workers share them.</li>
<li><strong>Don't cache responses by URL on routes that check records.</strong> A cache such as Nest's <code>CacheInterceptor</code> answers before the handler runs, so it would serve Bob's order to Alice without asking <code>OrderPolicy</code>. Cache below the check, or per user.</li>
<li><strong>Filter lists in the query</strong> with a question the query can use, like <code>viewAll</code>, rather than loading every row and checking each one.</li>
<li><strong>Re-check state when you write.</strong> Authorization reads the order before the refund, and two concurrent requests can both see <code>paid</code>. Make the write conditional (update the status only where it's still <code>paid</code>), and send the payment provider an idempotency key, so a retry never refunds twice.</li>
<li><strong>Choose between 403 and 404</strong> for records whose existence is sensitive, such as other customers' orders when IDs are sequential.</li>
<li><strong>Keep policies stateless.</strong> They're singletons shared by all requests.</li>
<li><strong>Watch the cost of <code>can()</code> flags.</strong> Each flag runs the ability once per row, including any async work. Cache slow lookups like refund limits, or load them once per request.</li>
<li><strong>Load secrets from configuration.</strong> Read the JWT secret (at least 32 bytes) from a secret manager or <code>ConfigService</code>, not from code.</li>
<li><strong>Check with <code>can()</code> in your own guards and middleware.</strong> They run before any handler, so an <code>AuthorizationError</code> thrown there isn't turned into a 401 or a 403. It becomes a 500.</li>
<li><strong>Audit denials.</strong> Responses don't say which check refused a caller. Subscribe to <code>AuthorizationEvents</code> to log the policy, the ability and the user's ID for every denial. Each event carries the user and the record as the policy saw them, so log the fields you need rather than the whole event.</li>
</ul>
<h2 id="reference">Reference</h2>
<h3 id="module-options">Module options</h3>
<p><code>AuthorizationModule.forRoot()</code> takes these options. <code>forRootAsync()</code> takes <code>policies</code>, <code>imports</code>, <code>globalGuard</code> and <code>isGlobal</code> at the top level, next to <code>useFactory</code>, and its factory returns <code>getUser</code>.</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>getUser</code></td>
<td><code>defaultGetUser</code></td>
<td>A function that receives the <code>ExecutionContext</code> and returns the current user, or a promise of it. See <a href="#/security/authorization#register-the-authorization-module">Register the authorization module</a>.</td>
</tr>
<tr>
<td><code>policies</code></td>
<td>none</td>
<td>Policies to register in the authorization module itself. A <code>@Policy()</code> provider of any module is found without being listed.</td>
</tr>
<tr>
<td><code>imports</code></td>
<td>none</td>
<td>Modules whose exported providers the <code>policies</code> inject.</td>
</tr>
<tr>
<td><code>globalGuard</code></td>
<td><code>true</code></td>
<td>Register <code>AuthorizationGuard</code> as a global guard. With <code>false</code>, apply it with <code>@UseGuards()</code> after your authentication guard.</td>
</tr>
<tr>
<td><code>isGlobal</code></td>
<td><code>true</code></td>
<td>Register the module globally.</td>
</tr>
</tbody></table>
<p><code>defaultGetUser</code> reads the user from these places. <code>null</code>, <code>undefined</code> and <code>false</code> all mean a guest.</p>
<table>
<thead>
<tr>
<th>Context</th>
<th>Source</th>
</tr>
</thead>
<tbody><tr>
<td>HTTP</td>
<td><code>request.user</code></td>
</tr>
<tr>
<td>GraphQL</td>
<td>the user authentication recorded for this operation, else <code>req.user</code> on the GraphQL context</td>
</tr>
<tr>
<td>WebSockets</td>
<td>the user authentication recorded for this message, else <code>client.user</code>, then <code>client.data.user</code></td>
</tr>
<tr>
<td>Microservices</td>
<td><code>user</code> on the transport context, never the message payload</td>
</tr>
</tbody></table>
<p>A WebSocket client is the connection, not the message, and over <code>graphql-ws</code> the <code>req</code> on the GraphQL context is the socket's upgrade request, which every operation on the socket shares. So <code>client.user</code> and <code>req.user</code> hold whichever message or operation authenticated last. <code>@nestjs/authentication</code> also leaves a function on the client and on <code>req</code>, under <code>Symbol.for('nestjs.authentication.userOf')</code>, which takes the <code>ExecutionContext</code> and answers with the user of that message or operation: <code>null</code> for an anonymous one, as every <code>@Public()</code> one is, or <code>undefined</code> when it has no answer. <code>defaultGetUser</code> asks it first. A <code>@Public()</code> message or operation is therefore a guest for <code>@Can()</code>, even on a socket whose handshake signed in, and a session that a sign-out everywhere revoked no longer counts. A <code>getUser</code> of your own that reads <code>client.user</code> or <code>req.user</code> on these transports sees the socket's last user instead; other authentication packages can leave the same function to be asked.</p>
<h3 id="what-a-route-declares">What a route declares</h3>
<p>The guard decides by what the handler and its class declare:</p>
<table>
<thead>
<tr>
<th>Declaration</th>
<th>The guard</th>
</tr>
</thead>
<tbody><tr>
<td><code>@Can()</code></td>
<td>Runs every requirement of the class, then of the method. All must pass.</td>
</tr>
<tr>
<td><code>@Can.Anyone()</code></td>
<td>Lets through anyone authentication lets through.</td>
</tr>
<tr>
<td><code>@Public()</code> from <code>@nestjs/authentication</code> (0.1.0 or later)</td>
<td>The same as <code>@Can.Anyone()</code>.</td>
</tr>
<tr>
<td>Nothing</td>
<td>Denies: 403 for a user, 401 for a guest. The startup log names the handler.</td>
</tr>
</tbody></table>
<p>On a method, <code>@Can.Anyone()</code> or <code>@Public()</code> lifts the class's <code>@Can()</code>, as <code>@Public()</code> lifts the class's authentication. A <code>@Can()</code> on the method itself still applies, so a <code>@Public()</code> method with a <code>@Can()</code> runs the check for a guest. On a class, neither lifts a method's <code>@Can()</code>. A method that <code>@Authenticate()</code> puts back under authentication inside a <code>@Public()</code> class isn't public, and needs a declaration of its own.</p>
<p>Where Nest runs no global guard, nothing is denied: on GraphQL field resolvers unless <code>fieldResolverEnhancers</code> includes <code>'guards'</code>, and on the message handlers of a hybrid app connected without <code>inheritAppConfig: true</code>. With the enhancer, every <code>@ResolveField()</code> needs a declaration too. A class-level one covers them.</p>
<h3 id="events">Events</h3>
<p><code>AuthorizationEvents</code> exposes every denial on its <code>events$</code> observable, and publishes it on a diagnostics channel. <code>can()</code> resolving to <code>false</code> isn't a denial and emits nothing.</p>
<table>
<thead>
<tr>
<th>Event type</th>
<th>Channel</th>
<th>When</th>
</tr>
</thead>
<tbody><tr>
<td><code>denied</code></td>
<td><code>nestjs:authorization:denied</code></td>
<td><code>@Can()</code> or <code>authorize()</code> refused a caller</td>
</tr>
</tbody></table>
<p>The <code>AuthorizationDeniedEvent</code> payload has these fields:</p>
<ul>
<li><code>type</code>: <code>'denied'</code>.</li>
<li><code>policy</code> and <code>ability</code>: the policy class name and the ability that denied, such as <code>OrderPolicy</code> and <code>refund</code>. Both are <code>null</code> when the guard denied a handler that declares no check.</li>
<li><code>reason</code>: <code>'unauthenticated'</code> for a guest, <code>'forbidden'</code> for a signed-in user.</li>
<li><code>user</code>: the user the policy saw, <code>null</code> for a guest.</li>
<li><code>args</code>: the ability's arguments after the user, such as the record. For <code>@Can()</code>, what its third argument read, or empty without one.</li>
<li><code>handler</code>: the handler <code>@Can()</code> guarded, such as <code>ProductsController.create</code>. Absent for <code>authorize()</code>.</li>
</ul>
<h3 id="errors">Errors</h3>
<p><code>authorize()</code> throws an <code>AuthorizationError</code> with <code>reason</code>, <code>status</code>, <code>policy</code> and <code>ability</code>. The guard's denial of a handler that declares no check carries the same error, with <code>policy</code> and <code>ability</code> set to <code>null</code>. When it leaves a handler, or when <code>@Can()</code> denies, the caller gets the transport's own error, whose body never names the policy or the ability. See <a href="#/security/authorization#tell-guests-from-forbidden-users-and-expose-permissions">Tell guests from forbidden users, and expose permissions</a>.</p>
<table>
<thead>
<tr>
<th><code>reason</code></th>
<th><code>status</code></th>
<th>HTTP</th>
<th>GraphQL <code>extensions.code</code></th>
<th>WebSockets and microservices</th>
</tr>
</thead>
<tbody><tr>
<td><code>unauthenticated</code></td>
<td>401</td>
<td><code>UnauthorizedException</code></td>
<td><code>UNAUTHENTICATED</code></td>
<td><code>WsException</code> or <code>RpcException</code> with <code>statusCode: 401</code></td>
</tr>
<tr>
<td><code>forbidden</code></td>
<td>403</td>
<td><code>ForbiddenException</code></td>
<td><code>FORBIDDEN</code></td>
<td><code>WsException</code> or <code>RpcException</code> with <code>statusCode: 403</code></td>
</tr>
</tbody></table>
<p>Over <code>graphql-ws</code>, the client gets the error's message, <code>Unauthorized</code> or <code>Forbidden</code>, without <code>extensions.code</code>: the Apollo driver adds the codes in its error formatting, which doesn't run on that transport.</p>
<p>An <code>AuthorizationError</code> thrown outside a handler, such as in your own guard or middleware, isn't mapped and becomes a 500.</p>
`
})
