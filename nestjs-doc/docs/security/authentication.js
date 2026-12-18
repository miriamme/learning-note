registerDocument("/security/authentication", {
  ko: `<p><code>@nestjs/authentication</code> 표지판 사용자에 대한 그들이 누구인지 애플리케이션의 나머지를 알려줍니다. 글로벌 가드를 등록하면 현재 사용자를 읽을 수 있는 데코레이터와 주입 가능한 컨텍스트를 제공하고, 각 기호에 따라 흐름 요구 사항을 발송합니다. 서버 측 세션, 암호 해시, 이메일 검증 및 암호 재설정 링크, TOTP 2단계 인증, 마법 링크, OpenID Connect, 액세스 및 재생 토큰 및 API 키. Node.js의 모든 내장된 모든 것을 기반으로 하며, 문서 인터페이스에 대해 작성한 저장소를 통해 데이터베이스의 상태를 유지하며, 패키지의 테스트를 통해 확인을 합니다. 애플리케이션은 어떤 것을 알고 있습니다. 사용자를로드하는 방법, 이는 공공, 그리고 당신의 기호의 끝점.</p>
<blockquote>
<p>토큰 서명인에 내장된 완전한 API를 위해, 빈 프로젝트에서 생산에 이르기까지, Node.js에서 JWT 인증으로 REST API를 빌드하십시오. <a href="#/tutorials/rest-api-jwt-authentication">↗ Build a REST API with JWT authentication in Node.js</a></p>
</blockquote>
<p>이 튜토리얼에서는, 당신은 고양이 음식과 공급을위한 온라인 상점의 API에 서명 할 것입니다. 결국, 그것은 :</p>
<ul>
<li>Google과 함께 암호를 입력하거나 이메일을 보내 링크로 로그인하고 세션 쿠키와 함께 웹 앱을 유지합니다.</li>
<li>고객의 이메일 주소를 확인하고 잊어버림 비밀번호 재설정을 하세요.</li>
<li>모바일 앱을 짧게 살린 Bearer 토큰을 제공하고 토큰을 새로 고침합니다.</li>
<li>인증자 앱을 통해 2단계 인증을 제공하고, 계정의 이메일 주소를 변경해야 합니다.</li>
<li>고객이 서명한 곳을 보고, 어디에나 서명하십시오.</li>
<li>암호를 추측할 수 있는 방법을 제한하십시오.</li>
<li>PostgreSQL의 세션, 토큰 및 종료 링크를 유지하십시오. Drizzle (또는 TypeORM)을 통해.</li>
<li>파트너의 시스템 및 고객의 스크립트가 고객의 생성 및 재시작을 키로 API를 호출합니다.</li>
</ul>
<p>이것은 당신이 빌드 할 끝점이며, 각 하나를 추가하는 섹션입니다:</p>
<table>
<thead>
<tr>
<th>Endpoint</th>
<th>(주)제이</th>
</tr>
</thead>
<tbody><tr>
<td><code>POST /auth/sign-up</code>, <code>POST /auth/sign-in</code></td>
<td><a href="#/security/authentication#add-sign-up-and-sign-in">Sign-up 및 Sign-in을 추가합니다.</a></td>
</tr>
<tr>
<td><code>POST /auth/email/verify</code>, <code>POST /auth/email/verification</code></td>
<td><a href="#/security/authentication#verify-email-addresses">Verify 이메일 주소</a></td>
</tr>
<tr>
<td><code>POST /auth/password/forgot</code>, <code>POST /auth/password/reset</code></td>
<td><a href="#/security/authentication#reset-forgotten-passwords">재설정 잊어버린 암호</a></td>
</tr>
<tr>
<td><code>GET /me</code>, <code>GET /orders</code>, <code>POST /orders</code></td>
<td><a href="#/security/authentication#read-the-current-user">현재 사용자를 읽습니다.</a></td>
</tr>
<tr>
<td><code>POST /auth/token</code>, <code>POST /auth/token/refresh</code></td>
<td><a href="#/security/authentication#issue-tokens-to-the-mobile-app">모바일 앱에 Issue 토큰</a></td>
</tr>
<tr>
<td><code>POST /auth/mfa/enroll</code>, <code>POST /auth/mfa/replace</code>, <code>POST /auth/mfa/confirm</code>, <code>POST /auth/mfa/verify</code>, <code>PATCH /me/email</code></td>
<td><a href="#/security/authentication#add-two-factor-authentication">두 개의 요인 인증을 추가합니다.</a></td>
</tr>
<tr>
<td><code>GET /auth/oidc/google/login</code>, <code>GET /auth/oidc/google/callback</code></td>
<td><a href="#/security/authentication#add-sign-in-with-google">"Google과 함께 로그인"</a></td>
</tr>
<tr>
<td><code>POST /auth/passkeys/registration/options</code>, <code>POST /auth/passkeys/registration</code>, <code>POST /auth/passkeys/authentication/options</code>, <code>POST /auth/passkeys/authentication</code>, <code>GET /auth/passkeys</code>, <code>DELETE /auth/passkeys/:id</code></td>
<td><a href="#/security/authentication#add-passkey-sign-in">Passkey Sign-in을 추가합니다.</a></td>
</tr>
<tr>
<td><code>POST /auth/magic-link</code>, <code>POST /auth/magic-link/consume</code></td>
<td><a href="#/security/authentication#add-magic-link-sign-in">마법 링크 기호를 추가합니다.</a></td>
</tr>
<tr>
<td><code>POST /auth/magic-link/code</code>, <code>POST /auth/token/code</code></td>
<td><a href="#/security/authentication#add-a-sign-in-code-to-the-magic-link-email">로그인 코드를 마술 링크 이메일에 추가</a></td>
</tr>
<tr>
<td><code>POST /auth/magic-link/hand-off</code>, <code>POST /auth/token/handoff</code></td>
<td><a href="#/security/authentication#hand-a-magic-link-to-the-mobile-app">모바일 앱에 마법의 링크</a></td>
</tr>
<tr>
<td><code>GET /auth/sessions</code>, <code>DELETE /auth/sessions/:id</code>, <code>POST /auth/sign-out</code>, <code>POST /auth/sign-out-everywhere</code>, <code>POST /auth/token/revoke</code></td>
<td><a href="#/security/authentication#let-customers-manage-their-sessions">고객이 세션을 관리 할 수 있도록</a></td>
</tr>
<tr>
<td><code>POST /auth/api-keys</code>, <code>GET /auth/api-keys</code>, <code>DELETE /auth/api-keys/:id</code></td>
<td><a href="#/security/authentication#issue-api-keys-to-partners">파트너에게 이슈 API 키</a></td>
</tr>
</tbody></table>
<h2 id="installation">설치</h2>
<p>패키지 설치:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/authentication</code></pre>
<p>요청된 신체는 이미 애플리케이션에 사용할 수 있습니다. 이 페이지의 모든 DTO는 두 번, 데코레이터와 Zod 스키마 클래스로, 그래서 당신이 가지고있는 스타일을 선택하고 다른 목록을 건너.</p>
<p>튜토리얼은 <code>UsersRepository</code> 클래스 뒤에 메모리에서 사용자를 유지. Prisma, Drizzle, TypeORM, 또는 애플리케이션 사용과 함께 방법 몸을 대체하십시오. 코드의 나머지는 일반 <code>User</code> 객체를 볼 수 있습니다. 인증 상태 (제목, 토큰, 인증자, 보류 링크)는 데이터베이스에 있는 세션 및 토큰을 유지하고 있는 PostgreSQL로 이동합니다. <a href="#/security/authentication#keep-sessions-and-tokens-in-your-database">↗ Keep sessions and tokens in your database</a></p>
<p>이메일 검증을 시작으로, 애플리케이션은 환경 변수에서 설정과 비밀을 읽습니다. 개발 중에 <code>.env</code> 파일에서 유지하고 애플리케이션을 시작합니다.</p>
<pre data-lang="bash"><code>$ npm run start:dev -- --env-file .env</code></pre>
<h2 id="register-the-authentication-module">인증 모듈을 등록합니다.</h2>
<p>패키지는 사용자 테이블을 읽지 않았습니다. 사용자의 코드를 ID로 요청하고 코드를 결정하면 사용자가 무엇인지 결정합니다. 매장의 사용자입니다. <code>emailVerified</code>는 고객이 주소를 소유 한지 여부를 기록합니다. 이메일 검증은 그것을 설정하고 주문, Google Sign-in 및 마술 링크가 그것에 따라 달라집니다.</p>
<pre data-lang='typescript title="src/users/user.ts"'><code>export type Role = 'customer' | 'staff' | 'admin';

export interface User {
  id: string;
  email: string;
  /** Whether the owner proved the address to us, e.g. by using a magic link. */
  emailVerified: boolean;
  roles: Role[];
}</code></pre>
<p>저장소는 암호 해시를 자체로 유지. 모든 반환은 <code>User</code>없이, 그래서 사용자가 경로에서 반환하거나 해시를 누출하지 않고 로그에 기록 할 수 있습니다:</p>
<pre data-lang='typescript title="src/users/users.repository"'><code>import { randomUUID } from 'node:crypto';
import { Injectable } from '@nestjs/common';
import type { User } from './user.js';

interface UserRow extends User {
  passwordHash: string | null;
}

/**
 * In-memory stand-in for your data layer (Prisma, Drizzle, TypeORM, ...).
 * Only \`User\` objects leave this class: password hashes stay inside.
 */
@Injectable()
export class UsersRepository {
  private readonly rows = new Map&lt;string, UserRow&gt;();

  async create(
    email: string,
    { passwordHash = null, emailVerified = false }: { passwordHash?: string | null; emailVerified?: boolean } = {},
  ): Promise&lt;User&gt; {
    const row: UserRow = { id: randomUUID(), email: normalize(email), emailVerified, roles: ['customer'], passwordHash };
    this.rows.set(row.id, row);
    return toUser(row);
  }

  async findById(id: string): Promise&lt;User | null&gt; {
    const row = this.rows.get(id);
    return row ? toUser(row) : null;
  }

  async findByEmail(email: string): Promise&lt;User | null&gt; {
    const row = this.findRow(email);
    return row ? toUser(row) : null;
  }

  /** For password sign-in only. */
  async findCredentials(email: string): Promise&lt;{ user: User; passwordHash: string | null } | null&gt; {
    const row = this.findRow(email);
    return row ? { user: toUser(row), passwordHash: row.passwordHash } : null;
  }

  async updatePasswordHash(id: string, passwordHash: string): Promise&lt;void&gt; {
    const row = this.rows.get(id);
    if (row) {
      row.passwordHash = passwordHash;
    }
  }

  async updateEmail(id: string, email: string): Promise&lt;User | null&gt; {
    const row = this.rows.get(id);
    if (!row) {
      return null;
    }
    row.email = normalize(email);
    row.emailVerified = false; // nobody has proven the new address yet
    return toUser(row);
  }

  private findRow(email: string) {
    const normalized = normalize(email);
    return [...this.rows.values()].find((row) =&gt; row.email === normalized);
  }
}

// As the package passes addresses to handlers: an accent typed as two code points matches the stored one.
const normalize = (email: string) =&gt; email.trim().normalize('NFC').toLowerCase();
const toUser = ({ id, email, emailVerified, roles }: UserRow): User =&gt; ({ id, email, emailVerified, roles: [...roles] });</code></pre>
<pre data-lang='typescript title="src/users/users.module"'><code>import { Module } from '@nestjs/common';
import { UsersRepository } from './users.repository.js';

@Module({
  providers: [UsersRepository],
  exports: [UsersRepository],
})
export class UsersModule {}</code></pre>
<p>다음에는 자격있는 프로바이더가 있습니다. 프로바이더는 들어오는 요청에서 보이고 요청이 입증되거나 <code>null</code>이 요청이 이해할 수 없는 자격 증명을 나타낸다. <code>SessionCookieProvider</code> 세션 쿠키를 읽고 세션을로드하고 <code>validate()</code> 메소드에 전달하여 사용자를로드합니다.</p>
<pre data-lang='typescript title="src/auth/session-auth.provider"'><code>import { Injectable } from '@nestjs/common';
import { AuthenticationRegistry, SessionCookieProvider, type SessionRecord } from '@nestjs/authentication';
import type { User } from '../users/user.js';
import { UsersRepository } from '../users/users.repository.js';

@Injectable()
export class SessionAuth extends SessionCookieProvider&lt;User&gt; {
  constructor(
    private readonly usersRepository: UsersRepository,
    registry: AuthenticationRegistry,
  ) {
    super();
    // Adds this provider to the chain the guard runs for every request.
    registry.registerProvider(this);
  }

  // Called for every request with a live session cookie.
  // Returning null (the user was deleted) ends the session.
  validate(session: SessionRecord) {
    return this.usersRepository.findById(session.userId);
  }
}</code></pre>
<p>프로바이더는 일반 <code>@Injectable()</code> 클래스이므로 필요한 모든 것을 주입하고, 그들은 스스로 등록합니다. 생성자 손 <code>this</code> <code>AuthenticationRegistry</code>, 가드의 패키지 목록, 가드 상담. 기본 클래스는 <code>SessionService</code>를 통해 속성 주입을받습니다. 왜 생성자 목록 만 <code>UsersRepository</code> 및 레지스트리를 나타냅니다. <code>validate()</code>가 모든 인증된 요청에 실행되기 때문에 삭제된 사용자는 세션이 만료될 때 즉시 접근을 잃습니다. 사용자는 세션과 동일한 데이터베이스에서 살고있는 경우, 저장소는 동일한 쿼리에서 사용자를 읽을 수 있으며 <code>validate()</code>로 <code>session.extra</code>로 손가져오기 할 수 있으므로 요청은 두 대신 1 개의 읽음을 비용; <a href="#/security/authentication#keep-sessions-and-tokens-in-your-database">데이터베이스에서 세션 및 토큰을 유지</a>하십시오.</p>
<p>자신의 모듈에서 제공. <code>AuthModule</code>은 <code>src/auth</code> 아래 모든 것을 보유 할 것이다 :</p>
<pre data-lang='typescript title="src/auth/auth.module"'><code>import { Module } from '@nestjs/common';
import { UsersModule } from '../users/users.module.js';
import { SessionAuth } from './session-auth.provider.js';

@Module({
  imports: [UsersModule],
  providers: [SessionAuth],
})
export class AuthModule {}</code></pre>
<p>이제 <code>AuthModule</code> 옆에 루트 모듈에서 <code>AuthenticationModule</code>을 등록하십시오.</p>
<pre data-lang='typescript title="src/app.module"'><code>import { Module } from '@nestjs/common';
import { AuthenticationModule } from '@nestjs/authentication';
import { AuthModule } from './auth/auth.module.js';
import { UsersModule } from './users/users.module.js';

@Module({
  imports: [
    AuthenticationModule.forRoot({
      session: {
        absoluteTtl: '14d', // signed out after 14 days, however active
        idleTtl: '3d', // or after 3 days without a request
      },
    }),
    UsersModule,
    AuthModule,
  ],
})
export class AppModule {}</code></pre>
<p><code>forRoot()</code>은 값만 가지고 있습니다: 일생, 비밀, 클라이언트 에이즈, 페이지에 이메일 링크. 수업은 옵션에 없습니다. 커리큘러, 나중에 섹션을 추가하는 핸들러 및 데이터베이스 저장소는 자체 모듈의 프로바이더이며, 각 구성자에서 자체를 등록하므로 모든 주입제와 모듈의 옵션이 일반 데이터를 유지합니다. 수명은 밀리 초, 또는 <code>'15m'</code> 및 <code>'14d'</code>와 같은 문자열, 최대 100 년입니다. <code>@nestjs/jwt</code>는 초를 대신 계산하므로 분당의 수치 수명은 시작시 경고를 기록합니다. <code>3600</code>는 3.6 초입니다. 여기에서는 시간이 아닙니다. <a href="#/security/authentication#keep-sessions-and-tokens-in-your-database">↗ database store</a></p>
<p>시작시, 모든 프로바이더의 생성자가 실행되면, 레지스트리 잠금 및 체인을 로그는 시도 :</p>
<pre data-lang="bash"><code>LOG [AuthenticationModule] AuthenticationRegistry: providers SessionAuth</code></pre>
<p>모듈은 또한 글로벌 가드를 등록합니다. 이제부터, 모든 경로는 서명된 사용자와 <code>401 Unauthorized</code>을 다른 사람에게 응답해야 합니다. 이미 애플리케이션에는 상태 검사 또는 제품 카탈로그와 같은 개방해야 할 경로가 있습니다. 다음 섹션이 소개되는 <code>@Public()</code>로 표시하십시오.</p>
<blockquote>
<p><strong>Hint</strong> Sessions는 프로바이더가 저장을 등록할 때까지 메모리에 저장되며 <code>NODE_ENV</code> 세트에서 <code>production</code> 모듈은 그 방법을 시작하도록 거부합니다. 나중에 섹션은 데이터베이스에 이동합니다. <a href="#/security/authentication#keep-sessions-and-tokens-in-your-database">↗ later section</a></p>
</blockquote>
<h2 id="add-sign-up-and-sign-in">Sign-up 및 Sign-in을 추가합니다.</h2>
<p>요청 시체를 먼저 유효하게 합니다. 로그인은 최소 암호 길이를 적용합니다. 로그인은 하지 않습니다. 이전 규칙의 밑에 암호 세트가 여전히 작동한다는 것을:</p>
<pre data-lang='typescript title="src/auth/auth.dto"'><code>import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';

export class SignUpDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(12)
  @MaxLength(128)
  password: string;
}

export class SignInDto {
  @IsEmail()
  email: string;

  @IsString()
  password: string;
}</code></pre>
<p>Zod schemas와 같은 규칙은, 그 inferred 유형은 클래스를 대체합니다. Nest 12.1는 Zod, Valibot 또는 ArkType에서 표준 Schema 객체를 검증합니다. <code>StandardSchemaValidationPipe</code>을 통해 : <a href="https://standardschema.dev/">↗ Standard Schema</a></p>
<pre data-lang='typescript title="src/auth/auth.schemas"'><code>import { z } from 'zod';

export const signUpSchema = z.object({
  email: z.email(),
  password: z.string().min(12).max(128),
});
export type SignUpDto = z.infer&lt;typeof signUpSchema&gt;;

export const signInSchema = z.object({
  email: z.email(),
  password: z.string(),
});
export type SignInDto = z.infer&lt;typeof signInSchema&gt;;</code></pre>
<p><code>PasswordHasher</code>은 scrypt (<code>crypto.scrypt</code>, libuv threadpool에, 그래서 OWASP의 권장 매개 변수를 사용하여 이벤트 루프를 차단하지 않습니다), 기본으로 OWASP의 추천 매개 변수를 사용하여. 서비스 랩은 두 가지를 포장 컨트롤러의 필요 :</p>
<pre data-lang='typescript title="src/auth/credentials.service"'><code>import { ConflictException, Injectable } from '@nestjs/common';
import { PasswordHasher } from '@nestjs/authentication';
import type { User } from '../users/user.js';
import { UsersRepository } from '../users/users.repository.js';

@Injectable()
export class CredentialsService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly passwordHasher: PasswordHasher,
  ) {}

  async register(email: string, password: string): Promise&lt;User&gt; {
    if (await this.usersRepository.findByEmail(email)) {
      throw new ConflictException('Email already registered');
    }
    // The address is unverified: anyone can type any email into a sign-up form.
    return this.usersRepository.create(email, { passwordHash: await this.passwordHasher.hash(password) });
  }

  /** The user, or \`null\` when the email or the password is wrong. */
  async verify(email: string, password: string): Promise&lt;User | null&gt; {
    const found = await this.usersRepository.findCredentials(email);
    // With no account (or no password), verify() checks a dummy hash, so the
    // response time does not reveal which emails are registered.
    const valid = await this.passwordHasher.verify(password, found?.passwordHash);
    if (!valid || !found?.passwordHash) {
      return null;
    }
    // The cost settings changed since this hash was stored: upgrade it now,
    // while we have the plaintext.
    if (this.passwordHasher.needsRehash(found.passwordHash)) {
      await this.usersRepository.updatePasswordHash(found.user.id, await this.passwordHasher.hash(password));
    }
    return found.user;
  }
}</code></pre>
<ul>
<li><code>verify()</code> 저장 된 해시가없는 것은 거짓 해시에 대한 암호를 확인합니다. 알 수없는 이메일과 잘못된 암호는 동시에 가지고 동일한 대답을 생성하므로 이메일이 계정이있는 것을 밝혀줍니다.</li>
<li>암호는 <code>node:crypto</code>에서 암호화로 해시됩니다. 매개 변수 OWASP는 (N = 2^17, <code>r</code> = 8, p = 1 : 해시 당 메모리의 128 MiB), 리uv 실 풀에 권장합니다. 그것은 메모리 하드 기능, 이는 bc<code>r</code>ypt가 아니다, 그리고 그것은 네이티브 의존성 필요. 모든 해시는 매개 변수를 기록합니다 (<code>$scrypt$ln=17,r=8,p=1$...</code>). <code>password</code> 옵션으로 비용을 올릴 때 <code>needsRehash()</code>는 사용자 기호가 있지만 사용자 기호가 업그레이드 할 수 있는 hashes를 저장하는 것을 알려줍니다. 그 때, <code>verify()</code>는 이전의 체크를 위로, 새로운 매개 변수의 작업에 더 싼 해시, 그래서 여전히 알 수없는 이메일으로 걸립니다. 비용을 낮추는 것은 숨겨지지지 않을 수 있습니다: costlie<code>r</code> 모수로 한 해는 향상될 때까지 검사하는 더 길게 가지고 갑니다. 비용은 1 GiB의 메모리 천장과 16 번의 기본 작업은 해시 당, 그래서 <code>r</code> 8, <code>logN</code>은 20에 중지합니다. 시작에 실패한 매개 변수와 저장 된 해시가 결코 검증되지 않습니다.</li>
<li><code>register()</code>은 주소가 비난을 남깁니다. 로그인 양식으로 이메일을 태핑하면 자신에게 증명하지 않습니다.</li>
</ul>
<p>컨트롤러는 확인된 암호를 세션으로 전환합니다.</p>
<pre data-lang='typescript title="src/auth/auth.controller"'><code>import { Body, Controller, HttpCode, Post, UnauthorizedException } from '@nestjs/common';
import { Public, SignInService } from '@nestjs/authentication';
import { SignInDto, SignUpDto } from './auth.dto.js';
import { CredentialsService } from './credentials.service.js';

@Public()
@Controller('auth')
export class AuthController {
  constructor(
    private readonly credentialsService: CredentialsService,
    private readonly signInService: SignInService,
  ) {}

  @Post('sign-up')
  async signUp(@Body() body: SignUpDto) {
    const user = await this.credentialsService.register(body.email, body.password);
    await this.signInService.signIn(user.id, { method: 'password' });
    return user;
  }

  @Post('sign-in')
  @HttpCode(200)
  async signIn(@Body() body: SignInDto) {
    const user = await this.credentialsService.verify(body.email, body.password);
    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }
    const { session } = await this.signInService.signIn(user.id, { method: 'password' });
    return { mfaRequired: session.mfa === 'pending' };
  }
}</code></pre>
<p><code>@Public()</code> 클래스에서 클래스는 경로 모두에 대한 인증을 건너 뛰고 있습니다. <code>SignInService.signIn()</code>는 첫 번째 요소가 세션이되는 한 곳입니다. 이 단계는 암호 후 호출하고 Google과 마술 링크 단계도 계속 진행합니다. 세션을 생성하고 응답 자체에 세션 쿠키를 설정, Express 및 Fastify와 같은, 그래서 컨트롤러는 <code>@Req()</code> 또는 <code>@Res()</code>를 필요로:</p>
<ul>
<li>쿠키, <code>__Host-sid</code>, 무작위 256 비트 토큰을 보유하고 <code>HttpOnly</code>, <code>Secure</code> 및 <code>SameSite=Lax</code>입니다. <code>__Host-</code> 접두사는 이 호스트에서만 허용하는 브라우저를 말합니다. 따라서 다른 하위 도메인의 페이지는 자체 세션 쿠키를 심을 수 없습니다. 토큰의 SHA-256 해시만 저장되므로 누출된 세션 저장소는 쿠키로 재생할 수 없습니다.</li>
<li>이 브라우저는 세션을 삭제하기 전에, 이는 세션 수정에 대한 방어.</li>
<li>다른 웹 사이트 페이지에서 게재된 403과 함께 거부합니다. 그렇지 않으면 페이지가 공격자의 선택 (로그인 CSRF)의 계정에 고객의 브라우저에 서명 할 수 있습니다.</li>
<li><code>method</code>은 감사 트레일에 기록되어 세션을 관리하는 섹션이 언급합니다. <a href="#/security/authentication#let-customers-manage-their-sessions">↗ managing sessions</a></li>
<li><code>mfaRequired</code>는 <code>false</code>를 두 번째 인자를 추가 할 때까지 유지한다. <a href="#/security/authentication#add-two-factor-authentication">↗ add a second factor</a></li>
</ul>
<p>Zod 스키마와 함께, 몸 매개 변수는 클래스 대신 스키마를 선언:</p>
<pre data-lang='typescript title="src/auth/auth.controller"'><code>import { signInSchema, signUpSchema, type SignInDto, type SignUpDto } from './auth.schemas.js';
// ...
@Post('sign-up')
async signUp(@Body({ schema: signUpSchema }) body: SignUpDto) {
  // ...
}

@Post('sign-in')
@HttpCode(200)
async signIn(@Body({ schema: signInSchema }) body: SignInDto) {
  // ...
}</code></pre>
<p><code>AuthModule</code>의 컨트롤러 등록:</p>
<pre data-lang='typescript title="src/auth/auth.module"'><code>import { Module } from '@nestjs/common';
import { UsersModule } from '../users/users.module.js';
import { AuthController } from './auth.controller.js';
import { CredentialsService } from './credentials.service.js';
import { SessionAuth } from './session-auth.provider.js';

@Module({
  imports: [UsersModule],
  controllers: [AuthController],
  providers: [SessionAuth, CredentialsService],
})
export class AuthModule {}</code></pre>
<blockquote>
<p><strong>Hint</strong> The DTOs는 유효성 관에 의해서만 시행됩니다: <code>ValidationPipe</code>의 <code>AppModule</code> 또는 <code>useGlobalPipes()</code>를 <code>main.ts</code>의 <code>APP_PIPE</code> 프로바이더로 전 세계적으로 결합하십시오. Zod 스키마와 함께 <code>StandardSchemaValidationPipe</code>를 대신하는 동일한 방법을 바인딩합니다. 애플리케이션은 하나 또는 다른 사람을 사용합니다. <a href="#/application/validation">유효성 검사</a>는 각 옵션이 있습니다.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> Chrome, Firefox 및 컬은 안전한 근원으로 <code>http://localhost</code>를 대우하고 <code>Secure</code>와 <code>__Host-</code> 과자를 그것의에서 받아들입니다, 그래서 당신은 발달 도중 HTTPS를 필요로 하지 않습니다. LAN 주소와 같은 일반 HTTP를 통해 다른 호스트에 <code>cookie.secure</code>를 <code>false</code>에 <code>session</code> 옵션에 설정; 쿠키는 <code>sid</code>이라는 이름입니다.</p>
</blockquote>
<p>세션 쿠키는 크로스 사이트 요청 위조에 대해 보호됩니다. <code>SameSite=Lax</code> 외에도, 모듈은 <code>POST</code>, <code>PUT</code>, <code>PATCH</code> 및 <code>DELETE</code> 요청에 대한 쿠키를 무시하고 WebSocket Handhakes에, 다른 기원에서 온, <code>Sec-Fetch-Site</code>, <code>Origin</code> 및 <code>Host</code> 헤더에 의해 판단, 그래서 그 요청은 익명입니다. 컬과 모바일 앱과 같은 <code>Sec-Fetch-Site</code> 또는 <code>Origin</code>을 보낼 수 없는 클라이언트는 비정상적입니다. 웹 앱이 API보다 다른 기원에 실행되면 <code>session.trustedOrigins</code>에서 목록.</p>
<p>Nest 12.1 이상에서는 <code>app.enableCsrfProtection()</code>을 <code>main.ts</code>로 호출합니다. <code>session</code>이 아닌 공공기관을 포함하여 403개의 노선에 대한 동일한 결정이 되지만 보호할 수 있습니다. <code>session</code> 옵션과 동일한 <code>trustedOrigins</code>를 전달합니다.</p>
<h2 id="verify-email-addresses">Verify 이메일 주소</h2>
<p>누구나 로그인 양식에 어떤 주소를 입력할 수 있습니다. 고객이 주소를 증명할 때까지, 링크가 전송된 상태에서, 상점은 비난으로 취급합니다: 영수증이 거기 갈 것이라고 주문하지 않을 것입니다, 그리고 그 계정으로 Google 계정 또는 마술 연결을 할 수 없습니다, 나중에 섹션 쇼. 패키지는 생성하고 링크를 확인합니다. 애플리케이션은, 당신의 선택의 메일 라이브러리와 함께 보냅니다; 저장은 <code>@nestjs/mail</code>을 사용합니다:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/mail</code></pre>
<p>이 단계에서는, 애플리케이션은 환경 변수에서 설정을 읽습니다. <code>.env</code>에 애플리케이션의 공개 URL을 추가합니다. 웹 앱의 페이지에 이메일 지점의 링크가 있습니다.</p>
<pre data-lang="bash"><code>APP_URL=http://localhost:3000</code></pre>
<blockquote>
<p><strong>Hint</strong> 자습서는 <code>process.env</code>을 직접 읽고, 짧은 체류. 애플리케이션에서, 유효성 검사 스코마를 <a href="#/application/configuration">@nestjs/config</a>를 통해 환경을로드, 그래서 누락 또는 변형 변수는 처음 요청보다 시작으로 애플리케이션을 중지, <code>ConfigService</code>의 값을 읽습니다.</p>
</blockquote>
<p><code>AppModule</code>에서 <code>MailModule</code> 등록. 이제 두 모듈은 환경 변수를 읽습니다. 그래서 <code>AuthenticationModule</code> 스위치는 <code>forRootAsync()</code>에 있습니다. 이 공장은 파일이 가져올 때, 파일이 가져올 때 <code>forRoot()</code>의 인수가 평가됩니다. 모든 값은 리터럴이었습니다. <code>@nestjs/config</code>로, 인젝터를 추가: [ConfigService] 그리고 대신 주입된 서비스에서 값을 읽습니다. 개발에서 <code>LogMailTransport</code>는 애플리케이션의 로그에 각 이메일을 인쇄하므로 링크를 따를 수 있습니다. <code>SMTP_URL</code>을 설정하여 실제 이메일을 보내주십시오. <code>FileTemplateEngine</code>은 <code>src/mail/templates</code>의 HTML 파일에서 이메일의 본문을 렌더링합니다.</p>
<pre data-lang='typescript title="src/app.module"'><code>import { FileTemplateEngine, LogMailTransport, MailModule, SmtpTransport } from '@nestjs/mail';
// ...
import { join } from 'node:path';
// ...

@Module({
  imports: [
    MailModule.forRootAsync({
      useFactory: () =&gt; ({
        // Your provider in production. In development, each email (links
        // included) is printed to the log.
        transport: process.env.SMTP_URL ? new SmtpTransport({ url: process.env.SMTP_URL }) : new LogMailTransport(),
        // The emails' HTML: the templates in mail/templates, next to this file
        templates: new FileTemplateEngine({ dir: join(import.meta.dirname, 'mail/templates') }),
        from: 'Accounts &lt;accounts@example.com&gt;',
      }),
    }),
    AuthenticationModule.forRootAsync({
      // ...</code></pre>
<p>TypeScript 컴파일러는 HTML 파일을 <code>dist</code>로 복사하지 않습니다. <code>nest-cli.json</code>의 자산에 템플릿을 추가하면 <a href="#/application/mail#register-the-mail-module">Mail</a> 튜토리얼이 표시됩니다. 템플릿 문법도 다룹니다.</p>
<p>인증 이메일은 템플릿입니다. 링크는 두 배 붕대 사이 이동, 이는 그것을 탈출:</p>
<pre data-lang='html title="src/mail/templates/verify-email.html"'><code>&lt;p&gt;Confirm the email address of your store account:&lt;/p&gt;
&lt;p&gt;&lt;a href="{{ url }}"&gt;Confirm my address&lt;/a&gt;&lt;/p&gt;
&lt;p&gt;If you didn't create an account, ignore this email.&lt;/p&gt;</code></pre>
<p>메일 클래스는 템플릿에서 이메일 렌더링, 그 컨텍스트로 링크, <code>EmailVerificationHandler</code>는 패키지를 연결: <code>send()</code>는 링크를 전달, <code>markVerified()</code>는 사용자 테이블에 확인 된 주소를 기록. 자격 프로바이더처럼, 핸들러는 그 기능을 사용하여 자체를 등록합니다.</p>
<pre data-lang='typescript title="src/auth/email-verification.mailer"'><code>import { Injectable } from '@nestjs/common';
import { AuthenticationRegistry, EmailVerificationHandler, type EmailVerificationLink } from '@nestjs/authentication';
import { Mailer, type Mailable } from '@nestjs/mail';
import { UsersRepository } from '../users/users.repository.js';

@Injectable()
export class VerifyEmailMail implements Mailable&lt;EmailVerificationLink&gt; {
  render({ url }: EmailVerificationLink) {
    return {
      subject: 'Confirm your email address',
      template: 'verify-email',
      context: { url },
    };
  }
}

@Injectable()
export class EmailVerificationMailer extends EmailVerificationHandler {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly mailer: Mailer,
    registry: AuthenticationRegistry,
  ) {
    super();
    registry.registerHandler('emailVerification', this);
  }

  async send(link: EmailVerificationLink) {
    await this.mailer.send(VerifyEmailMail, { to: link.email, data: link });
  }

  // Runs when the link is used. It verifies nothing if the address changed since.
  markVerified(userId: string, email: string) {
    return this.usersRepository.markEmailVerified(userId, email);
  }
}</code></pre>
<p><code>markVerified()</code>는 링크가 전송된 주소만 표시됩니다. 고객이 주소를 변경한 경우, 링크는 아무것도 알 수 없습니다. 저장소는 SQL에서 하나의 조건 업데이트 (<code>UPDATE users SET email_verified = true WHERE id = $1 AND email = $2</code>) 인 주소 일치 동안 행을 업데이트합니다.</p>
<pre data-lang='typescript title="src/users/users.repository"'><code>/** Only if \`email\` is still the user's address: a link sent to an old one verifies nothing. */
async markEmailVerified(id: string, email: string): Promise&lt;boolean&gt; {
  const row = this.rows.get(id);
  if (!row || row.email !== normalize(email)) {
    return false;
  }
  row.emailVerified = true;
  return true;
}</code></pre>
<p>이 기능은 두 개의 반쪽을 가지고 있습니다. 핸들러와 옵션. <code>AuthModule</code>의 핸들러를 제공, 페이지의 링크를 엽니다. 다른 사람이 시작하지 않고 한 반 동안 실패, 메시지가 누락 된 것의 이름을 낸다:</p>
<pre data-lang='typescript title="src/auth/auth.module"'><code>providers: [
  SessionAuth,
  CredentialsService,
  EmailVerificationMailer,
],</code></pre>
<pre data-lang='typescript title="src/app.module"'><code>AuthenticationModule.forRootAsync({
  useFactory: () =&gt; ({
    session: {
      // ...
    },
    emailVerification: { url: \`\${process.env.APP_URL}/verify-email\` },
  }),
}),</code></pre>
<p>고객 표시가 올 때 링크를 보내십시오:</p>
<pre data-lang='typescript title="src/auth/auth.controller"'><code>import { EmailVerificationService, Public, SignInService } from '@nestjs/authentication';
// ...
constructor(
  private readonly credentialsService: CredentialsService,
  private readonly signInService: SignInService,
  private readonly emailVerificationService: EmailVerificationService,
) {}

@Post('sign-up')
async signUp(@Body() body: SignUpDto) {
  const user = await this.credentialsService.register(body.email, body.password);
  await this.signInService.signIn(user.id, { method: 'password' });
  // The link in this email proves the customer owns the address.
  await this.emailVerificationService.send(user);
  return user;
}</code></pre>
<p>그런 다음 endpoints를 추가합니다. 링크는 URL에서 API로 토큰을 POSTs하는 웹 앱의 페이지를 엽니다. 이메일 스캐너 및 링크 미리보기는 GET 요청으로 이메일을 통해 링크를 따라 연결되며 고객 클릭 전에 사용 할 수 있습니다.</p>
<pre data-lang='typescript title="src/auth/email-verification.controller"'><code>import { BadRequestException, Body, ConflictException, Controller, HttpCode, Post } from '@nestjs/common';
import { CurrentUser, EmailVerificationService, Public } from '@nestjs/authentication';
import type { User } from '../users/user.js';

@Controller('auth/email')
export class EmailVerificationController {
  constructor(private readonly emailVerificationService: EmailVerificationService) {}

  // Called by the page the link opens, which POSTs the token from its URL.
  @Public()
  @Post('verify')
  @HttpCode(200)
  async verify(@Body('token') token: string) {
    const verified = await this.emailVerificationService.verify(token);
    if (!verified) {
      throw new BadRequestException('Invalid or expired link');
    }
    return { email: verified.email, emailVerified: true };
  }

  // "Send the link again", to the signed-in customer's current address.
  @Post('verification')
  @HttpCode(202)
  async resend(@CurrentUser() user: User) {
    if (user.emailVerified) {
      throw new ConflictException('Email address already verified');
    }
    await this.emailVerificationService.send(user);
  }
}</code></pre>
<ul>
<li><code>EmailVerificationService.send()</code>은 고객의 ID와 주소를 가진 무작위 256 비트 토큰의 SHA-256 해시를 저장하고 핸들러에 대한 링크를 전달합니다. 토큰 자체는 이메일에서만 존재합니다.</li>
<li>링크는 24 시간 (<code>emailVerification.ttl</code>)에 대해 한 번 작동하며 주소 만 전송되었습니다. <code>verify()</code>는 알 수없는 경우 <code>null</code>를 반환, 사용되거나 만료 된 토큰, 이후 변경 된 주소에 대한, 경로 답변 400.</li>
<li><code>resend</code>은 <code>@Public()</code>가 아닙니다. 서명 된 고객은 새로운 링크를 요청할 수 있으며 자체 주소에만 해당합니다. 따라서 경로는 다른 계정에 대해 아무것도 밝혀줍니다.</li>
</ul>
<p>컨트롤러를 등록:</p>
<pre data-lang='typescript title="src/auth/auth.module"'><code>controllers: [
  AuthController,
  EmailVerificationController,
],</code></pre>
<p>패키지는 노선에 확인된 주소를 필요로 할 수 있습니다. <code>@Authenticate()</code> with <code>verifiedEmail: true</code>는 403로 확인되지 않은 서명 된 고객에 대한 답변을 제공합니다. 현재 사용자를 읽는 것은 주문에 그것을 사용합니다. <a href="#/security/authentication#read-the-current-user">↗ Read the current user</a></p>
<blockquote>
<p><strong>Hint</strong> <code>LogMailTransport</code>은 <code>debug</code> 레벨에서 각 이<a href="#/application/mail">메일</a>의 텍스트를 기록하므로 로그가 발송되는지 사용하지 마십시오. 프로덕션에서, <code>SMTP_URL</code>를 놓거나, <code>ResendTransport</code>와 같은 다른 수송을 통과하십시오. Mail 튜토리얼은 옵션이 있습니다.</p>
</blockquote>
<h2 id="reset-forgotten-passwords">재설정 잊어버린 암호</h2>
<p>비밀번호 분실 고객 링크에 대한 요청, 페이지에 새로운 암호를 선택 그것은 열다. 링크를 보내는 이메일은 다른 템플릿입니다:</p>
<pre data-lang='html title="src/mail/templates/password-reset.html"'><code>&lt;p&gt;Someone asked to reset the password of your store account.&lt;/p&gt;
&lt;p&gt;&lt;a href="{{ url }}"&gt;Choose a new password&lt;/a&gt;&lt;/p&gt;
&lt;p&gt;The link works once, for an hour. If it wasn't you, ignore this email: your password stays as it is.&lt;/p&gt;</code></pre>
<p>패키지는 토큰을 소유합니다. <code>PasswordResetHandler</code>은 계정을 찾아 이메일을 보내며 새로운 암호의 해시를 저장합니다.</p>
<pre data-lang='typescript title="src/auth/password-reset.mailer"'><code>import { Injectable } from '@nestjs/common';
import { AuthenticationRegistry, PasswordResetHandler, type PasswordResetLink } from '@nestjs/authentication';
import { Mailer, type Mailable } from '@nestjs/mail';
import { UsersRepository } from '../users/users.repository.js';

@Injectable()
export class PasswordResetMail implements Mailable&lt;PasswordResetLink&gt; {
  render({ url }: PasswordResetLink) {
    return {
      subject: 'Reset your password',
      template: 'password-reset',
      context: { url },
    };
  }
}

@Injectable()
export class PasswordResetMailer extends PasswordResetHandler {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly mailer: Mailer,
    registry: AuthenticationRegistry,
  ) {
    super();
    registry.registerHandler('passwordReset', this);
  }

  // The link goes to the address the account has stored, and works only while
  // the account keeps that address and this hash: any change invalidates it.
  async findUser(email: string) {
    const found = await this.usersRepository.findCredentials(email);
    return found &amp;&amp; { id: found.user.id, email: found.user.email, passwordHash: found.passwordHash };
  }

  async send(link: PasswordResetLink) {
    await this.mailer.send(PasswordResetMail, { to: link.email, data: link });
  }

  updatePassword(userId: string, passwordHash: string) {
    return this.usersRepository.updatePasswordHash(userId, passwordHash);
  }
}</code></pre>
<p><code>findUser()</code>는 계정의 ID, 저장 주소 및 저장된 암호 해시, 암호없이 계정 <code>null</code>를 반환합니다. 링크는 저장 주소로 이동, 양식에 입력 한 적이 없다: MySQL의 기본 충돌으로 악센트 또는 점 무시, 그렇지 않으면 보이지 않는 주소를 입력 한 고객의 링크 한 번 메일. 링크는 주소와 해시가 변하지 않는 동안만 작동하므로 암호 변경, 어떤 경로로, 그것을 전에 전송 된 링크가 유효하지 않습니다. 주소 또는 해시 아웃을 떠나는 것은 오류입니다. 패키지가 링크 전송 대신 로그입니다.</p>
<p>애플리케이션 해시 암호가 <code>PasswordHasher</code>보다 다른 무언가를 가진 경우, argon2 또는 bcrypt와 같은, 핸들러 <code>hashPassword()</code> 방법을 제공합니다. <code>reset()</code>는 해시를 저장하여 암호화 대신 반환합니다. 그래서 새로운 암호는 서명 체크인 체크 형식에 있습니다.</p>
<pre data-lang='typescript title="src/auth/password-reset.mailer"'><code>import * as argon2 from 'argon2';
// ...
hashPassword(password: string) {
  return argon2.hash(password);
}</code></pre>
<p>그것은 그것을 입력 한 고객으로 암호를받습니다. 한 번 <code>reset()</code>이 허용했습니다. 빈 및 대부분의 4 KiB에서. bcrypt's 72 바이트와 같은 해커의 엄격한 한계는 <code>reset()</code>를 호출하기 전에 검사하는 것이 좋습니다. <code>hashPassword()</code>가 던지면 암호와 서명 인은 그대로 유지되고 링크가 다시 작동합니다.</p>
<p>이메일 검증 옆에 암호 재설정, <code>AuthModule</code>의 핸들러 및 옵션의 페이지:</p>
<pre data-lang='typescript title="src/auth/auth.module"'><code>providers: [
  SessionAuth,
  CredentialsService,
  EmailVerificationMailer,
  PasswordResetMailer,
],</code></pre>
<pre data-lang='typescript title="src/app.module"'><code>AuthenticationModule.forRootAsync({
  useFactory: () =&gt; ({
    // ...
    emailVerification: { url: \`\${process.env.APP_URL}/verify-email\` },
    passwordReset: { url: \`\${process.env.APP_URL}/reset-password\` },
  }),
}),</code></pre>
<p>하나의 엔드포인트는 주소, 다른 토큰과 새로운 암호를 가지고, 이는 가입 규칙을 따르는:</p>
<pre data-lang='typescript title="src/auth/auth.dto"'><code>// ...

export class EmailDto {
  @IsEmail()
  email: string;
}

/** The token from the reset link, and the new password, under the sign-up rules. */
export class ResetPasswordDto {
  @IsString()
  token: string;

  @IsString()
  @MinLength(12)
  @MaxLength(128)
  password: string;
}</code></pre>
<pre data-lang='typescript title="src/auth/auth.schemas"'><code>export const emailSchema = z.object({
  email: z.email(),
});
export type EmailDto = z.infer&lt;typeof emailSchema&gt;;

/** The token from the reset link, and the new password, under the sign-up rules. */
export const resetPasswordSchema = z.object({
  token: z.string(),
  password: z.string().min(12).max(128),
});
export type ResetPasswordDto = z.infer&lt;typeof resetPasswordSchema&gt;;</code></pre>
<pre data-lang='typescript title="src/auth/password-reset.controller"'><code>import { BadRequestException, Body, Controller, HttpCode, Post } from '@nestjs/common';
import { PasswordResetService, Public } from '@nestjs/authentication';
import { EmailDto, ResetPasswordDto } from './auth.dto.js';

@Public()
@Controller('auth/password')
export class PasswordResetController {
  constructor(private readonly passwordResetService: PasswordResetService) {}

  // The same answer, as fast, whether or not the address has an account:
  // request() returns before it looks the address up.
  @Post('forgot')
  @HttpCode(202)
  forgot(@Body() body: EmailDto) {
    this.passwordResetService.request(body.email);
  }

  // Called by the page the link opens, with the token from its URL and the new password.
  @Post('reset')
  @HttpCode(200)
  async reset(@Body() body: ResetPasswordDto) {
    const result = await this.passwordResetService.reset(body.token, body.password, { signIn: true });
    if (!result) {
      throw new BadRequestException('Invalid or expired link');
    }
    return { mfaRequired: result.signedIn?.session.mfa === 'pending' };
  }
}</code></pre>
<ul>
<li><code>request()</code>는 주소를 위로 봅니다. 계정을 찾기, 토큰을 저장하고 응답 후 이메일이 발생, 그래서 주소에 대한 요청은 동일한 202, 동시에, 고객의: 경로는 누구에게나 계정을 가지고 갈 수 없습니다. <code>forgot</code>가 <code>await</code>가 아닌 이유입니다. 응답 후 실패, 그 아래로 메일 서버와 같은, 로그입니다.</li>
<li>링크는 한 번, 시간 (<code>passwordReset.ttl</code>), 그리고 여전히 계정이 여전히 링크가 전송되었을 때 주소와 암호를 가지고있는 동안.</li>
<li><code>reset()</code>은 새로운 암호의 해시를 저장하고, 고객의 다른 리셋 링크를 유효하게하고, 계정의 모든 세션을 종료하고, 애플리케이션이 그 문제를 한 번마다 토큰을 새로 고침하므로 기존 암호가 어디에 나와 있는지 알 수 있습니다. <a href="#/security/authentication#issue-api-keys-to-partners">API 키</a>는 자신의 테이블에 살고 있으며 유효 기간을 유지: 너무 잘라, <code>password-reset</code> 이벤트에 그들을 해제. 비어 있는 암호 또는 4 KiB 이상은 <code>null</code>를 링크를 지출하지 않고, 그래서 고객은 다시 시도 할 수 있습니다. <code>signIn: true</code>로 <code>SignInService</code>를 통해이 브라우저에서 고객을 표시하므로, 두 개의 요인 인증을 가진 고객은 코드를 입력해야 합니다. <a href="#/security/authentication#issue-tokens-to-the-mobile-app">↗ issues them</a> <a href="#/security/authentication#add-two-factor-authentication">↗ two-factor authentication</a></li>
<li>링크는 주소를 너무 증명하므로 <code>reset()</code>은 <code>markVerified()</code>를 통해 확인되었습니다. 즉, 다른 사람이 고객의 주소로 가입 한 계정을 구출합니다. 재설정은 낯선 암호를 대체하고 그들을 표시합니다.</li>
</ul>
<p>Zod 스키마와 함께:</p>
<pre data-lang='typescript title="src/auth/password-reset.controller"'><code>import { emailSchema, resetPasswordSchema, type EmailDto, type ResetPasswordDto } from './auth.schemas.js';
// ...
@Post('forgot')
@HttpCode(202)
forgot(@Body({ schema: emailSchema }) body: EmailDto) {
  this.passwordResetService.request(body.email);
}

@Post('reset')
@HttpCode(200)
async reset(@Body({ schema: resetPasswordSchema }) body: ResetPasswordDto) {
  // ...
}</code></pre>
<p>컨트롤러를 등록:</p>
<pre data-lang='typescript title="src/auth/auth.module"'><code>controllers: [
  AuthController,
  EmailVerificationController,
  PasswordResetController,
],</code></pre>
<h2 id="read-the-current-user">현재 사용자를 읽습니다.</h2>
<p><code>@CurrentUser()</code>는 <code>validate()</code>가 로드된 사용자를 주입합니다.</p>
<pre data-lang='typescript title="src/users/me.controller"'><code>import { Controller, Get } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import type { User } from './user.js';

@Controller('me')
export class MeController {
  @Get()
  me(@CurrentUser() user: User) {
    return user;
  }
}</code></pre>
<p><code>@CurrentUser('id')</code>은 단일 속성을 주입합니다. <code>@CurrentSession()</code>는 프로바이더가 세션을 고려하는 것을 주입합니다. 여기에 저장된 세션 기록.</p>
<blockquote>
<p>선택 힌트: 당신의 사용자 유형 한 번 포장을 말하고, 그것의 유형은 따릅니다. <code>user: User</code> ( 튜토리얼은 <code>src/auth/auth-types.ts</code>에서 유지) <code>@nestjs/authentication</code>의 <code>AuthenticationTypes</code> 인터페이스를 <code>declare module</code> 블록에 배치합니다. <code>@CurrentUser('key')</code>에서 <code>User</code>의 키만 허용하고 그 속성을 반환하는 유형이며 <code>AuthenticationContext.user</code>과 <code>.session</code>도 입력됩니다. <code>sessionExtra</code> 키 타입 <code>SessionRecord.extra</code>, 세션 저장소는 각 세션과 함께 읽는 것 (키 없이 <code>SessionExtra</code>, <code>unknown</code>로 내보내기). 그것은 매개 변수 자체를 입력하지 않습니다 : 매개 변수 데코레이터는 주석을 넘지 않아 <code>user: User</code>는 매개 변수에 머물지 않습니다. 그리고 전체 애플리케이션에 대한 하나의 사용자 유형이므로 두 가지 종류의 주요 애플리케이션은 주석을 대신 유지합니다. 동일한 인터페이스는 토큰을 새로 고침하는 애플리케이션에 대한 <code>refreshTokens: false</code>가 걸립니다. <a href="#/security/authentication#issue-tokens-to-the-mobile-app">↗ turns refresh tokens off</a></p>
</blockquote>
<pre data-lang='typescript title="src/users/users.module"'><code>@Module({
  controllers: [MeController],
  providers: [UsersRepository],
  exports: [UsersRepository],
})
export class UsersModule {}</code></pre>
<p>Controllers는 사용자를 필요로 하는 유일한 코드가 아닙니다. 주문은 그(것)들을 두는 고객에 속하고, <code>OrdersService</code>는 <code>AuthenticationContext</code>에서 고객이 그(것)들의 것을 읽습니다, 그래서 관제사는 사용자를 아래로 통과하지 않습니다:</p>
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
<pre data-lang='typescript title="src/orders/orders.service"'><code>import { randomUUID } from 'node:crypto';
import { BadRequestException, Injectable } from '@nestjs/common';
import { AuthenticationContext } from '@nestjs/authentication';
import type { Order, OrderItem } from './order.js';

// Stand-in for the products table: product id → price in cents.
const PRICES = new Map([
  ['salmon-kibble-2kg', 2499],
  ['clumping-litter-10l', 1599],
]);

@Injectable()
export class OrdersService {
  private readonly orders: Order[] = [];

  constructor(private readonly authenticationContext: AuthenticationContext) {}

  findMine(): Order[] {
    const { id } = this.authenticationContext.requireUser();
    return this.orders.filter((order) =&gt; order.userId === id);
  }

  place(items: OrderItem[]): Order {
    const { id: userId } = this.authenticationContext.requireUser();
    const total = items.reduce((sum, item) =&gt; sum + this.price(item.productId) * item.quantity, 0);
    const order: Order = { id: randomUUID(), userId, items, total, status: 'pending' };
    this.orders.push(order);
    return order;
  }

  private price(productId: string): number {
    const price = PRICES.get(productId);
    if (price === undefined) {
      throw new BadRequestException(\`Unknown product \${productId}\`);
    }
    return price;
  }
}</code></pre>
<pre data-lang='typescript title="src/orders/orders.controller"'><code>import { Body, Controller, Get, Post } from '@nestjs/common';
import { Authenticate } from '@nestjs/authentication';
import type { OrderItem } from './order.js';
import { OrdersService } from './orders.service.js';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  findMine() {
    return this.ordersService.findMine();
  }

  // Receipts and shipping updates go to the customer's email address,
  // so it must be one they proved.
  @Authenticate({ verifiedEmail: true })
  @Post()
  place(@Body('items') items: OrderItem[]) {
    return this.ordersService.place(items);
  }
}</code></pre>
<p><code>@Authenticate()</code> 와 validEmail: true 는 고객만 확인된 주소로 주문합니다. 다른 사람은 오류가 <code>email_unverified</code> 인 403을 얻고, 웹 앱을 알려서 검증 링크를 열거나 다시 보내도록 요청합니다. 403보다 오히려 401 : 다시 가입하지 않을 것입니다. <code>GET /orders</code>는 그런 필요조건이 없습니다. 기본적으로 가드가 <code>emailVerified</code>를 사용자로부터 로드; 사용자 유형이 다르게 저장하면 <code>EmailVerificationHandler</code>는 <code>isVerified(user)</code>를 override 할 수 있습니다. <a href="#/security/authentication#verify-email-addresses">↗ verification link</a></p>
<pre data-lang='typescript title="src/orders/orders.module"'><code>import { Module } from '@nestjs/common';
import { OrdersController } from './orders.controller.js';
import { OrdersService } from './orders.service.js';

@Module({
  controllers: [OrdersController],
  providers: [OrdersService],
})
export class OrdersModule {}</code></pre>
<p><code>OrdersModule</code>을 <code>imports</code>로 <code>AppModule</code>에 추가하십시오.</p>
<pre data-lang='typescript title="src/app.module"'><code>UsersModule,
AuthModule,
OrdersModule,</code></pre>
<p><code>AuthenticationContext</code>은 싱글톤입니다. 모듈이 각 핸들러 주위에 열거되어있는 <code>AsyncLocalStorage</code>의 현재 요청의 사용자를 읽습니다. 따라서 핸들러 통화나 대기 중에는 여러 요청이 동시에 실행됩니다. <code>requireUser()</code>는 사용자를 반환하거나 <code>AuthenticationError</code>를 던집니다. 모듈은 401을 어떤 수송에 응답합니다. 요청 밖에, 큐 소비자 또는 cron 작업에서, <code>AuthenticationContext</code> 빈, 그것의 <code>run()</code> 방법은 주어진 사용자로 기능을 실행. 그것은 또한 중간에 빈, 가드 및 예외 필터, 핸들러 밖에 실행.</p>
<h2 id="issue-tokens-to-the-mobile-app">모바일 앱에 Issue 토큰</h2>
<p>매장의 모바일 앱은 쿠키보다는 곰기 토큰을 인증합니다. <code>Authorization</code> 헤더의 짧은 라이브 JWT 액세스 토큰을 보내고, 오랫동안 재생된 토큰으로 갱신합니다.</p>
<p><code>.env</code>에 서명 비밀을 추가합니다. 적어도 32 바이트이어야합니다. 이없이 애플리케이션은 시작을 거부, 옵션을 이름을 변경: <code>accessToken.key</code>가 필요합니다.</p>
<pre data-lang="bash"><code># Generate with: openssl rand -base64 32
JWT_SECRET=</code></pre>
<p>두 가지 문제와 액세스 토큰을 검증하므로 <code>accessToken</code> 옵션과 함께 한 번 설명하십시오. 키는 그(것)들을 표시하고, 발행인, 청중 및 일생은 각 토큰으로 들어가고 각 요청에 검사됩니다:</p>
<pre data-lang='typescript title="src/app.module"'><code>AuthenticationModule.forRootAsync({
  useFactory: () =&gt; ({
    session: {
      // ...
    },
    accessToken: {
      key: process.env.JWT_SECRET!,
      issuer: 'https://api.example.com',
      audience: 'mobile-app',
      ttl: '15m',
    },
  }),
}),</code></pre>
<p>키로 비밀을 갖는 토큰은 HS256과 서명됩니다. 두 번째 자격 프로바이더는 그들을 검증합니다. <code>JwtBearerProvider</code>은 <code>Authorization</code> 헤더를 읽고 <code>accessToken</code> 키와 <code>exp</code>, <code>iss</code> 및 <code>aud</code>에 대한 서명을 확인하고 <code>validate()</code>에 확인 된 주장을 전달합니다.</p>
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
    // Second in the chain, after SessionAuth (order 0).
    registry.registerProvider(this, { order: 1 });
  }

  // Called after the signature and claims checked out.
  // Returning null (the user was deleted) rejects the token.
  validate({ sub }: JwtClaims) {
    return sub ? this.usersRepository.findById(sub) : null;
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>HS</code>256은 모두 문제와 토큰을 검증하는 API를 공유합니다. 다른 서비스가 너무 확인되면 AccessToken 키가 <code>ES256</code> 개인 키 : <code>JwtAuth</code>는 공개 절반으로 검증되므로 할 수 있습니다. 대신 다른 발행자에서 토큰을 받아, 슈퍼 () 그 <code>jwks</code> URL을 전달하려면 https (localhost에서만 http 만) 또는 공개 키가 있어야하며, 발행인 및 청중과는 모두 요구됩니다. ID 프로바이더가 동일한 키로 모든 클라이언트의 토큰을 표시하기 때문에 모두 필요합니다. 해당 토큰은 해당 토큰을 사용하거나, 해당 토큰을 구매하거나, 해당 토큰의 유효성 검사를 통해 토큰을 수령할 수 있습니다. ClockTolerance를 추가하십시오: 다른 발행인의 시계를 위한 <code>'30s'</code>, 그리고 <code>maxAge: '1h'</code>는 토큰을 더 오래 전에 발행했습니다. <code>jwks</code>는 기본적으로 <code>RS256</code> 및 <code>ES256</code>을 허용합니다. 다른 알고리즘과의 발행인이 서명하면 <code>['PS256']</code>와 같은 알고리즘에 표시됩니다. <code>HS</code> 알고리즘은 <code>jwks</code>로 거부됩니다. 여러 프로바이더간에 한 키 세트를 공유하려면 URL 대신 <code>JwksClient</code>를 <code>jwks</code>로 전달하십시오. <code>cacheTtl</code> (default <code>'10m'</code>), <code>cooldown</code> (default <code>'30s'</code>) 및 <code>timeout</code> (default <code>'5s'</code>)가 필요합니다. Keys는 PEM 텍스트 또는 <code>KeyObject</code>입니다. Node:crypto에서 <code>createPublicKey()</code>를 가진 JWK를 가져오고, JWK를 키로 전달하고, <code>'jwk'</code>를 형식으로 가져갑니다. 비어 있는 키 또는 <code>jwks</code>는 unset 환경 변수와 같은, <code>accessToken</code> 옵션으로 다시 떨어지는 대신 시작에 실패합니다. 토큰을 할당하는 서비스는 <code>accessToken</code>을 완전히 떠나고 슈퍼 ()를 부여하는 것을 의미합니다. 공유 키 또는 발행인과 청중과 <code>jwks</code>.</p>
</blockquote>
<p><code>AuthModule</code>에서 제공:</p>
<pre data-lang='typescript title="src/auth/auth.module"'><code>providers: [
  SessionAuth,
  JwtAuth,
  CredentialsService,
],</code></pre>
<p>각 요청의 경우, 가드는 <code>order</code>을 종료하고, 사용자가 이길을 반환하는 첫 번째 것을 요청합니다. <code>SessionAuth</code>는 기본 <code>order</code>, <code>0</code> 및 <code>JwtAuth</code>에 등록되어 <code>1</code>에 대해 요청하므로 세션 쿠키가 <code>SessionAuth</code>에 의해 서명되며, 쿠키가 없거나 <code>SessionAuth</code>에서 <code>null</code>을 얻고 <code>JwtAuth</code>에 의해 처리됩니다. <code>order</code>은 <code>order</code>에 왼쪽보다는 등록에 주어지며, 이는 Nest가 제공업체를 구성합니다. 즉, 프로바이더가 다른 모듈이나 가져오기으로 이동할 때 모듈 그래프를 따르고 변경합니다. 같은 <code>order</code>에 대해 묻는 두 가지 프로바이더는 시작에 실패, 모두 이름을 따. <code>missing_credentials</code>과 <code>errorCode</code>을 가진 4<code>0</code><code>1</code>를 얻지 못하는 요청; <code>WWW-Authenticate</code> 헤더는 프로바이더가 받아들인 것을 목록으로 만듭니다: <code>Bearer realm="store"</code>. 검증이 실패한 토큰은 RFC 675<code>0</code>이 설명한 4<code>0</code><code>1</code>을 얻게 됩니다. 예를 들어 <code>error="invalid_token", error_description="token expired"</code>. 모바일 앱을 새로 고침합니다.</p>
<p>이제 토큰을 발행하는 엔드포인트:</p>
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

  // An unknown, expired or reused refresh token gets a 401.
  @Post('refresh')
  @HttpCode(200)
  refresh(@Body('refreshToken') refreshToken: string) {
    return this.tokenService.refresh(refreshToken);
  }
}</code></pre>
<p><code>TokenService.issue()</code>는 <code>accessToken</code> 옵션과의 액세스 토큰을 서명하고 새로 고침 토큰을 시작하고, 만료된 기능으로, 액세스 토큰의 수명을 초단위로 반환합니다. 토큰을 새로 고침하고, 해시로 저장합니다. 각 작품은 한 번: 새로 고침()는 새로운 액세스 토큰과 함께 그 후속을 반환합니다. 한 명의 서명이 가족을 형성합니다. 토큰이 다시 제공되면, 두 당사자가 그것을 잡고, 도둑과 앱, 그래서 서비스는 전체 가족을 회귀하고 두 사람이 다시 로그인해야 합니다. 알 수없는 새로 고침 토큰, 만료되거나 재사용 된 던지기 새로 고침 토큰Error, <code>AuthenticationError</code>, 모듈이 401과의 답변을 제공하므로 자체의 오류 처리가 필요하지 않습니다.</p>
<p><code>amr</code>은 사용자가 서명한 방법을 기록하고, 2단계 인증이 이를 준수합니다. <code>issue()</code>는 새로워진 가족과 <code>claims</code>를 저장하고 <code>refresh()</code>는 모든 액세스 토큰으로 채굴되므로, 새로워진 토큰은 동일한 서명을 설명합니다. <code>claims</code>의 역할과 같은 변화 할 수 있는 사실을 유지하십시오. 가족 생활만큼의 토큰에 머물 것입니다. <code>validate()</code>는 현재 사용자를 대신하여 모든 요청에로드합니다. <a href="#/security/authentication#add-two-factor-authentication">↗ two-factor authentication</a></p>
<p><code>claims</code>는 작업 공간과 같은 사용자보다 세션을 설명합니다. 멀티텐트 앱이 작동됩니다. 1개를 바꾸기 위하여, <code>refresh()</code>를 <code>claims</code> 기능 통과하십시오. 그것은 가족 <code>claims</code> 및 사용자의 ID의 사본을 수신하고 새로운 액세스 토큰에 대한 <code>claims</code>를 반환하고 나중에 가족의 새로 고침합니다. 그것은 동기화 될 수 있으며, 변경을 거부 할 수 있습니다., 이는 새로 고침 토큰을 잃을 수 있습니다.</p>
<pre data-lang="typescript"><code>@Post('workspace')
@HttpCode(200)
switchWorkspace(@Body() { refreshToken, workspaceId }: SwitchWorkspaceDto) {
  return this.tokenService.refresh(refreshToken, {
    claims: async (claims, userId) =&gt; {
      if (!(await this.workspacesService.isMember(userId, workspaceId))) {
        throw new ForbiddenException();
      }
      return { ...claims, workspace: workspaceId };
    },
  });
}</code></pre>
<p>서비스는 <code>amr</code>, <code>auth_time</code> 및 등록 된 JWT 주장 (<code>sub</code>, <code>iss</code>, <code>exp</code> 및 나머지) 기능을 반환하는 것을 무시합니다. <code>amr</code> 및 <code>auth_time</code>는 서명 인에서 값을 유지하고 서비스에는 다른 사람이 새로 고침으로 설정하므로 스위치는 사용자를 변경하거나 두 번째 요소를 추가 할 수 없습니다. 같은 토큰의 두 개가 새로워지면 스위치와 새로 고침으로 동시에 전송됩니다. 따라서 클라이언트는 다른 시작 전에 완료하기 위해 한 번 기다려야합니다.</p>
<p>짧은 라이브 액세스 토큰을 표시하고 클라이언트가 다시 로그인 할 수 있는 서비스는 토큰을 새로 만들 수 있습니다. <code>refreshToken</code> 세트 <code>false</code>, <code>issue()</code>는 <code>accessToken</code> 및 <code>expiresIn</code>를 혼자 돌려주고, 아무것도 저장하지 않고, 애플리케이션은 <code>RefreshTokenStore</code>이 필요하지 않습니다. 토큰 엔드포인트의 응답은 새로 고침 토큰이 없습니다. 액세스 토큰이 만료되면 클라이언트 로그인이 다시 표시됩니다. <code>refresh()</code> 및 <code>revoke()</code> 던지기, 새로 고침 토큰은 비활성화되고 <code>revokeAll()</code>는 아무것도하지 않습니다. 두 번째 요소와 <code>amr</code>은 이전으로 작업 주장. <code>AuthenticationTypes</code>에 <code>refreshTokens: false</code>을 너무 결정하므로 <code>issue()</code>는 <code>TokenPair</code>보다 <code>AccessTokenResult</code>를 반환하는 것을 입력합니다.</p>
<pre data-lang='typescript title="src/app.module"'><code>AuthenticationModule.forRootAsync({
  useFactory: () =&gt; ({
    accessToken: {
      key: process.env.JWT_SECRET!,
      // ...
    },
    refreshToken: false,
  }),
}),</code></pre>
<pre data-lang='typescript title="src/auth/auth-types.ts"'><code>declare module '@nestjs/authentication' {
  interface AuthenticationTypes {
    // ...
    refreshTokens: false;
  }
}</code></pre>
<p>옵션은 실행하는 것입니다; 선언은 컴파일러에게만 알려줍니다. 선언없이 옵션을 설정하는 애플리케이션은 실행 시간에 새로 고침 토큰을 제거하지 않고 문자열로 입력하고 <code>refresh()</code>은 그것을 던집니다. <code>refreshToken</code>는 <code>accessToken</code>가 아무것도 변경하지 않고 <code>false</code>로 설정하고, 시작시 경고를 기록합니다.</p>
<p>컨트롤러를 등록:</p>
<pre data-lang='typescript title="src/auth/auth.module"'><code>controllers: [
  AuthController,
  EmailVerificationController,
  PasswordResetController,
  TokensController,
],</code></pre>
<h2 id="add-two-factor-authentication">두 개의 요인 인증을 추가합니다.</h2>
<p>고객은 정통 앱(time-based one-time passwords, 또는 TOTP)으로 계정을 보호할 수 있습니다. <code>mfa</code>을 <code>AppModule</code>로 구성하십시오.</p>
<pre data-lang='typescript title="src/app.module"'><code>AuthenticationModule.forRootAsync({
  useFactory: () =&gt; ({
    // ...
    mfa: {
      issuer: 'example.com',
      encryption: { keys: [process.env.TOTP_ENCRYPTION_KEY!] },
    },
  }),
}),</code></pre>
<p>서버는 암호와 달리 코드 확인을 위해 TOTP 비밀을 다시 읽을 수 있습니다, 그것은 해시 할 수 없습니다. <code>MfaService</code>는 저장에 도달하기 전에 AES-256-GCM을 가진 각 비밀을 암호화하고, 사용자에 바인딩하고 코드를 확인하는 데만 암호를 해독합니다. 데이터베이스의 사본을 보유하지만 키가 아니라 코드를 생성 할 수 없습니다. 키가 필요합니다. <code>encryption</code>가 시작되지 않고 <code>mfa</code> 구성. (<code>encryption: false</code>는 테스트 목적으로 일반 텍스트를 저장합니다.) 128 비트 미만의 비밀 단축은 결코 검증되지 않습니다. <code>enroll()</code>는 160이지만 다른 시스템에서 가져오기 된 비밀은 단축 될 수 있으며, 사용자 등록이 다시 표시됩니다.</p>
<p><code>.env</code>에 키 추가. 문자열 키는 적어도 32 임의 데이터의 문자가 있어야합니다.</p>
<pre data-lang="bash"><code># Generate with: openssl rand -base64 32
TOTP_ENCRYPTION_KEY=</code></pre>
<blockquote>
<p>열쇠를 자전하기 위하여, <code>keys</code>에서 새로운 것을 첫째로 끼워넣고 그 후에 오래된 것을 지킵니다. 첫번째 키는 암호화, 모든 목록의 키 해독, 그리고 비밀은 사용으로 새로운 열쇠로 재 암호화됩니다. 아무것도 사용하지 않는 한 오래된 키를 제거하십시오. Keys는 이름이 필요하지 않습니다. 각 암호화 된 비밀은 키에서 파생 된 ID를 기록합니다.</p>
</blockquote>
<p><code>mfa</code>이 설정되지 않는 한 두 가지 인증이 꺼집니다. 저장을 읽지 않고 <code>MfaService.isEnrolled()</code> 대답 <code>false</code>, 그래서 서명 인 코드를 요청하지 않고 다른 <code>MfaService</code> 방법은 저장하기 전에 <code>MFA is not configured</code>를 던집니다. 옵션에서 <code>mfa</code> 제거는 이미 인증자를 등록 한 사람들을 포함하여 모든 고객을 위해 2단계 인증을 끄십시오.</p>
<p>MFA 엔드포인트는 인증자가 등록하고 확인하며, 서명을 완료합니다.</p>
<pre data-lang='typescript title="src/auth/mfa.controller"'><code>import { Body, Controller, HttpCode, Post, UnauthorizedException } from '@nestjs/common';
import { Authenticate, CurrentUser, MfaService, Public, SignInService } from '@nestjs/authentication';
import type { User } from '../users/user.js';

@Controller('auth/mfa')
export class MfaController {
  constructor(
    private readonly mfaService: MfaService,
    private readonly signInService: SignInService,
  ) {}

  // Returns the otpauth:// URI for the web app to show as a QR code,
  // and the secret for people who type it in instead.
  @Post('enroll')
  enroll(@CurrentUser() user: User) {
    return this.mfaService.enroll(user.id, user.email);
  }

  // A new phone. The current authenticator keeps working until /confirm
  // receives a code from the new one.
  @Authenticate({ mfa: true })
  @Post('replace')
  replace(@CurrentUser() user: User) {
    return this.mfaService.enroll(user.id, user.email, { replace: true });
  }

  // The first code proves the authenticator works, and that this browser has
  // it: the session passes the second factor from here on, under a new cookie.
  // Recovery codes are shown once.
  @Post('confirm')
  @HttpCode(200)
  async confirm(@CurrentUser('id') userId: string, @Body('code') code: string) {
    if (!(await this.signInService.confirmMfa(userId, code))) {
      throw new UnauthorizedException('Invalid code');
    }
    return { recoveryCodes: await this.mfaService.generateRecoveryCodes(userId) };
  }

  // Second step of signing in. A pending session counts as signed in
  // nowhere, so the route is public: completeMfa() reads the session cookie.
  @Public()
  @Post('verify')
  @HttpCode(200)
  async verify(@Body('code') code: string | undefined, @Body('recoveryCode') recoveryCode: string | undefined) {
    const issued = await this.signInService.completeMfa({ code, recoveryCode });
    if (!issued) {
      throw new UnauthorizedException('Invalid code');
    }
    return { mfa: issued.session.mfa };
  }
}</code></pre>
<ul>
<li><code>enroll()</code>은 새로운, 확실한 비밀을 저장하고, 웹 앱이 QR 코드로 보여준 <code>otpauth://</code> URI로 반환합니다. 인증자가 확인되면 <code>enroll()</code>은 <code>MfaAlreadyEnrolledError</code>를 덮어 씁니다. 모듈은 409, <code>Authenticator already enrolled</code>로 답변합니다. 새로운 것을 확인하기까지 2단계 인증을 전환할 것입니다.</li>
<li><code>replace</code>은 새로운 전화를 취급합니다. <code>enroll()</code> <code>replace: true</code> 단계는 두 번째 비밀을 가지고 있으며, 현재 정통자는 <code>confirm()</code>가 새 이름으로 코드를 수신 할 때까지 작업을 유지합니다. <code>@Authenticate()</code> <code>mfa: true</code> 는 경로가 검증된 두 번째 인자를 필요로하므로, 도난당한 암호는 다른 사람의 인증자가 교환할 수 없습니다.</li>
<li><code>SignInService.confirmMfa()</code>는 유효 코드를 생성 한 정통을 활성화하므로 잘못 된 비밀은 누구에게도 잠금을 해제 할 수 없습니다. 이 브라우저는 인증자가 증명되므로 세션이 검증된 새로운 쿠키 아래에서 확인됩니다. 고객은 다시 로그인하지 않고 두 번째 요소가 즉시 필요한 루트를 사용할 수 있습니다. 세션이 없는 Bearer 토큰으로 보내진 확인은 정통자를 활성화합니다. 10개의 복구 코드는 경로 반환은 이 한 번만 보여지고 느린 해시가 고객의 ID로 소금에 절인, 그래서 데이터베이스의 사본은 그들을 밝혀지지 않습니다.</li>
<li>인증자가 확인되면 <code>SignInService.signIn()</code>은 해당 사용자의 종료 세션을 만듭니다. Pending session은 어디에서나 서명하지 않습니다. 401 및 <code>"errorCode": "mfa_required"</code>로 사용자의 답변을 필요로하는 경로는 코드에 요청하는 웹 앱을 알려줍니다. <code>verify</code>가 <code>@Public()</code>인 이유입니다. <code>completeMfa()</code>는 이 브라우저의 쿠키에서 세션을 읽었으며 코드 또는 복구 코드를 확인하고 <code>mfa: 'verified'</code>과 새로운 ID로 세션을 회전하고 새로운 쿠키를 설정합니다. 종료 세션은 10 분 후에 만료됩니다 (mfa.<strong>pending</strong>Ttl), <code>session.absoluteTtl</code>의 14 일 후에: 공개 쿠키는 절반 자격입니다. 코드를 검증하는 세션을 전체 수명을 제공합니다.</li>
<li><code>completeMfa()</code> 세션 쿠키에서만 작동합니다. 곰기 토큰과 쿠키가 401을 얻지 못하는 요청.</li>
<li>코드는 현재 30 초 중 하나이며, 각 코드는 한 번 작동합니다. 15 분에 5 개의 잘못된 코드가 지나면 계정은 각 코드를 거부, 오른쪽 한 번 포함, 창이 패스까지. 각 시도는 검사되기 전에 계산됩니다, 그래서 평행한에 있는 추측을 반항하지 않습니다.</li>
</ul>
<p>검증된 두 번째 요소는 단계 업 인증이라고 하는 개별 경로에 필요한 수 있습니다. 저장은 이메일 주소를 변경해야하며, 계정이 복구되는 방법입니다. 새 주소는 <code>EmailDto</code>에 도착합니다. 재설정 암호. <code>@Authenticate()</code>로 경로 추가: <a href="#/security/authentication#reset-forgotten-passwords">↗ Reset forgotten passwords</a></p>
<pre data-lang='typescript title="src/users/me.controller"'><code>import { Body, ConflictException, Controller, Get, Patch } from '@nestjs/common';
import { Authenticate, CurrentUser, EmailVerificationService } from '@nestjs/authentication';
import { EmailDto } from '../auth/auth.dto.js';
import type { User } from './user.js';
import { UsersRepository } from './users.repository.js';

@Controller('me')
export class MeController {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly emailVerificationService: EmailVerificationService,
  ) {}

  @Get()
  me(@CurrentUser() user: User) {
    return user;
  }

  // The email address is how an account is recovered: changing it needs a
  // session (or token) that passed the second factor.
  @Authenticate({ mfa: true })
  @Patch('email')
  async changeEmail(@CurrentUser('id') userId: string, @Body() body: EmailDto) {
    if (await this.usersRepository.findByEmail(body.email)) {
      throw new ConflictException('Email already registered');
    }
    const user = await this.usersRepository.updateEmail(userId, body.email);
    if (user) {
      // The new address is unverified until the customer uses this link.
      await this.emailVerificationService.send(user);
    }
    return user;
  }
}</code></pre>
<p>Zod 스키마와 함께:</p>
<pre data-lang='typescript title="src/users/me.controller"'><code>import { emailSchema, type EmailDto } from '../auth/auth.schemas.js';
// ...
@Authenticate({ mfa: true })
@Patch('email')
async changeEmail(@CurrentUser('id') userId: string, @Body({ schema: emailSchema }) body: EmailDto) {
  // ...
}</code></pre>
<p>모든 경로는 이미 서명된 사용자를 요구합니다; <code>@Authenticate()</code>는 방법을 조정합니다. <code>mfa: true</code>로, 쿠키 세션은 한번 확인됩니다. 인증자가 인증자가 인증할 수 없는 고객은 먼저 등록해야 합니다.</p>
<p>새로운 주소는 비난되지 않습니다, 그래서 루트는 확인 링크를 보내, 고객은 그것을 사용할 때까지 주문을 배치 할 수 없습니다. 이전 주소가 정지 작업에 전송되는 링크 : 그들은 그들이 보내진 주소 만 확인합니다.</p>
<p>모바일 앱은 두 번째 요소의 주위에 방법이되지 않아야하며 <code>signIn()</code>과 같은 <code>TokenService.issue()</code>는 코드없이 확인 된 인증자가 토큰을 고객에게 제공하지 않습니다. 그것은 <code>"errorCode": "mfa_required"</code>와 401을 응답, 이는 앱을 말한다 하나에 대한 요청. 앱은 다시 암호를 보내, 코드와. 본문에 코드를 추가:</p>
<pre data-lang='typescript title="src/auth/auth.dto"'><code>import { IsEmail, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

// ...

/** The mobile app's sign-in: a password, and a code once the customer has an authenticator. */
export class TokenRequestDto extends SignInDto {
  @IsOptional()
  @IsString()
  code?: string;

  @IsOptional()
  @IsString()
  recoveryCode?: string;
}</code></pre>
<pre data-lang='typescript title="src/auth/auth.schemas"'><code>/** The mobile app's sign-in: a password, and a code once the customer has an authenticator. */
export const tokenRequestSchema = signInSchema.extend({
  code: z.string().optional(),
  recoveryCode: z.string().optional(),
});
export type TokenRequestDto = z.infer&lt;typeof tokenRequestSchema&gt;;</code></pre>
<p>그리고 <code>secondFactor</code>로 전달하십시오:</p>
<pre data-lang='typescript title="src/auth/tokens.controller"'><code>@Post()
@HttpCode(200)
async issue(@Body() body: TokenRequestDto) {
  const user = await this.credentialsService.verify(body.email, body.password);
  if (!user) {
    throw new UnauthorizedException('Invalid email or password');
  }
  return this.tokenService.issue(user.id, {
    method: 'password',
    // \`amr\` goes into this access token and into every refreshed one.
    claims: { amr: ['pwd'] },
    // Checked only for customers with an authenticator.
    secondFactor: { code: body.code, recoveryCode: body.recoveryCode },
  });
}</code></pre>
<pre data-lang='typescript title="src/auth/tokens.controller"'><code>import { tokenRequestSchema, type TokenRequestDto } from './auth.schemas.js';
// ...
@Post()
@HttpCode(200)
async issue(@Body({ schema: tokenRequestSchema }) body: TokenRequestDto) {
  // ...
}</code></pre>
<p>코드가 실패한 시도로 계산되지 않고 요청을 받지 않도록 앱은 필요한지 알아낼 수 있습니다. 확인된 코드는 <code>amr</code> 주장에 <code>mfa</code>를 추가합니다. <code>JwtBearerProvider</code>는 확인된대로 <code>mfa</code>, <code>otp</code> 또는 <code>hwk</code>를 포함하는 토큰을 취급하므로 <code>mfa</code>를 전달합니다. 새로 고침 토큰은 가족을 시작으로 서명 된 것과 동일한 <code>amr</code>를 수행하므로, 새로 고침 토큰이 만료되거나 변경 될 때까지 코드가 확인 된 모바일 앱이 유지됩니다. 문제는 자신의 주장에서 세 가지 값을 사용하지 않습니다. 로그에 경고와 함께, 코드를 확인 한 후에는 <code>mfa</code>를 추가하므로 애플리케이션은 실수로 확인 된 토큰을 축소 할 수 없습니다.</p>
<p>컨트롤러를 등록:</p>
<pre data-lang='typescript title="src/auth/auth.module"'><code>controllers: [
  // ...
  TokensController,
  MfaController,
],</code></pre>
<h3 id="turn-off-two-factor-authentication">두 개의 요인 인증을 끄는 설명입니다.</h3>
<p><code>MfaService.disable()</code>은 고객의 정통 및 복구 코드를 제거하고 <code>mfa-disabled</code>를 방출합니다. <code>SessionService</code> 및 <code>TokenService</code>가 생성자로 주입 한 <code>MfaController</code>에 대한 경로를 추가하십시오.</p>
<pre data-lang='typescript title="src/auth/mfa.controller"'><code>// Takes a verified session and a fresh code: a session left signed in on a
// shared computer isn't enough.
@Authenticate({ mfa: true })
@Post('disable')
@HttpCode(204)
async disable(
  @CurrentUser('id') userId: string,
  @CurrentSession() current: SessionRecord,
  @Body('code') code: string,
) {
  if (!(await this.mfaService.verifyTotp(userId, code))) {
    throw new UnauthorizedException('Invalid code');
  }
  await this.mfaService.disable(userId);
  // The other sessions and refresh tokens passed the second factor, and still would.
  await this.sessionService.revokeAll(userId, { except: current.id });
  await this.tokenService.revokeAll(userId);
}</code></pre>
<ul>
<li><code>@Authenticate()</code> <code>mfa: true</code>는 최소입니다. 그 외에는 도난당한 암호는 두 번째 요소가 꺼질 수 있습니다. API 키가 절대로 전달되지 않습니다. 이제는 고객이 키보드에 표시되지 않습니다. 그러나: 세션은 전체적인 일생 동안 확인된 체재. 그래서 루트는 코드뿐만 아니라 요청합니다. <code>verifyTotp()</code>는 잘못된 코드에 대한 <code>false</code>를 해결하고, 서명과 같은 차단을 계산하고, 각 코드는 한 번 작동합니다.</li>
<li><code>disable()</code>는 정통과 함께 모든 복구 코드를 삭제하고 <code>replace</code>에 의해 교체를 해제하지 않았다. 다시 시작 찰상에서 시작, 복구 코드의 새로운 배치.</li>
<li><code>disable()</code>은 세션과 토큰을 혼자 나눕니다. 고객의 다른 검증 세션은 <code>mfa: true</code> 노선을 통과하고, <code>amr</code>가 모든 새로 고침에 <code>mfa</code>를 유지한다는 것을 새로 고침하는 가족이 될 것입니다. 경로는이 브라우저의 세션을 유지. 액세스 토큰은 이미 만료 될 때까지 유효합니다. 곰기 토큰과 함께 보내는 요청은 세션 ID가 없습니다. 모든 세션 끝과 <code>TokenService.revokeAll()</code> 표지판은 클라이언트가 너무 나옵니다.</li>
<li>세션은 여전히 두 번째 요소가 완료 할 수 없습니다, 거기에서 정통자가 코드를 확인하기 위해 왼쪽. <code>revokeAll()</code> 다른 사람과 그것을 종료.</li>
<li>등록이 확정되지 않은 고객에 대해 확인한 세션이 없으므로, 이 루트는 그 것을 거부합니다. <code>isEnrolled()</code>가 <code>false</code>인 경우 <code>disable()</code>을 호출하거나 <code>enroll()</code>를 다시 호출합니다.</li>
</ul>
<h2 id="add-sign-in-with-google">"Google과 함께 로그인"</h2>
<blockquote>
<p><strong>Hint</strong> 이 섹션은 세션 쿠키와 함께 브라우저를 나타냅니다. 웹 또는 모바일 앱이 Google의 자체 서명 인 라이브러리에서 ID 토큰을 얻는 API를 사용하면 자체 JWT에 대한 API 교환이 Google 로그인을 Node.js API에 추가합니다. <a href="#/tutorials/google-login">↗ Add Google login to a Node.js API</a></p>
</blockquote>
<p>Google Cloud 콘솔에서 OAuth 클라이언트 ID를 입력 웹 애플리케이션 만들고이 공인 리디렉션 URI를 추가하십시오 (그리고 생산 하나, 배포시) :</p>
<pre data-lang="bash"><code>http://localhost:3000/auth/oidc/google/callback</code></pre>
<p><code>APP_URL</code> 옆에 <code>.env</code>에 클라이언트의 자격 부여를 추가하십시오.</p>
<pre data-lang="bash"><code>GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=</code></pre>
<p>Google과 함께 첫 번째 사람의 징후, 애플리케이션은 Google 계정이 속한 로컬 계정이 결정하는 것이 있습니다. 링크를 저장하십시오 (프로바이더, 주제) 쌍, 주제는 Google의 안정 ID 계정. 이메일 변경; 주제는 하지 않습니다. 저장소에 식별 테이블을 추가:</p>
<pre data-lang='typescript title="src/users/users.repository"'><code>@Injectable()
export class UsersRepository {
  private readonly rows = new Map&lt;string, UserRow&gt;();
  /** \`provider:subject\` → user id, e.g. \`google:1098...\` */
  private readonly identities = new Map&lt;string, string&gt;();

  // ...

  async findByIdentity(provider: string, subject: string): Promise&lt;User | null&gt; {
    const id = this.identities.get(\`\${provider}:\${subject}\`);
    return id ? this.findById(id) : null;
  }

  async linkIdentity(id: string, provider: string, subject: string): Promise&lt;User | null&gt; {
    this.identities.set(\`\${provider}:\${subject}\`, id);
    return this.findById(id);
  }</code></pre>
<p>패키지는 <code>OidcAccountResolver</code>을 그 결정에 대해 물었다 :</p>
<pre data-lang='typescript title="src/auth/account-linker.ts"'><code>import { ConflictException, ForbiddenException, Injectable } from '@nestjs/common';
import {
  AuthenticationRegistry,
  OidcAccountResolver,
  type OAuthTokens,
  type OidcProfile,
  type OidcResolveContext,
} from '@nestjs/authentication';
import { UsersRepository } from '../users/users.repository.js';

@Injectable()
export class AccountLinker extends OidcAccountResolver {
  constructor(
    private readonly usersRepository: UsersRepository,
    registry: AuthenticationRegistry,
  ) {
    super();
    registry.registerHandler('oidc', this);
  }

  async resolveUser(profile: OidcProfile, _tokens: OAuthTokens, { linkTo }: OidcResolveContext) {
    const linked = await this.usersRepository.findByIdentity(profile.provider, profile.subject);

    // "Connect Google" from the account page: link to the signed-in customer.
    if (linkTo) {
      if (linked &amp;&amp; linked.id !== linkTo.id) {
        throw new ConflictException('This Google account belongs to another customer');
      }
      return this.usersRepository.linkIdentity(linkTo.id, profile.provider, profile.subject);
    }

    // A returning Google account: sign in the user it is linked to.
    if (linked) {
      return linked;
    }

    // First visit. Trust only an address Google verified, or anyone could
    // claim any account.
    if (!profile.email || !profile.emailVerified) {
      return null; // 403
    }
    const existing = await this.usersRepository.findByEmail(profile.email);
    if (!existing) {
      const user = await this.usersRepository.create(profile.email, { emailVerified: true });
      return this.usersRepository.linkIdentity(user.id, profile.provider, profile.subject);
    }
    // Link by email only if the account's owner proved the address to us too.
    // Otherwise whoever signed up with it, with a password of their choosing,
    // would share the account with the customer.
    if (!existing.emailVerified) {
      throw new ForbiddenException('Sign in with your password, then connect Google from your account');
    }
    return this.usersRepository.linkIdentity(existing.id, profile.provider, profile.subject);
  }
}</code></pre>
<p>이메일에 의해 연결은 두 측면을 확인 주소:</p>
<ul>
<li>Google은 확인해야 합니다 (<code>profile.emailVerified</code>). 그렇지 않으면, 누군가는 고객의 주소로 Google 계정을 만들 수 있으며 상점에서 계정을 얻게 될 수 있습니다. <code>null</code>를 돌려 403로 서명을 거부합니다.</li>
<li>상점 계정은 너무 확인해야 합니다 (<code>existing.emailVerified</code>). 그렇지 않으면 누군가가 고객의 주소와 선택의 암호로 먼저 가입하고 Google과 함께 고객 표지판을 한 번에 액세스 할 수 있습니다. 이것은 계정 pre-hijacking 호출됩니다. 비밀번호로 생성된 계정은 소유자가 검증 링크를 열 때까지 비공개되며, 비밀번호 재설정을 합니다. 그 후, 그것은 403 그 고객에 서명 그들의 암호와 연결 하 고 그들의 계정에서 Google. <a href="#/security/authentication#verify-email-addresses">↗ verification link</a> <a href="#/security/authentication#reset-forgotten-passwords">↗ resets the password</a></li>
</ul>
<p>Google을 계정에 연결하면 고객은 이메일로 이메일을 보내지 않아도 됩니다. 패키지는 링크 흐름을 호출합니다. 웹 앱의 "Connect Google" 버튼 포인트는 <code>GET /auth/oidc/google/login?link=true</code>. 패키지는 완전히 서명 된 세션을 위해 시작되며 다른 사이트 페이지에서 403 :이 브라우저에서 Google 계정이 서명 한 링크 첨부 파일이됩니다. 콜백에서는 동일한 세션이 여전히 생길 수 있다는 것을 확인한 다음 <code>resolveUser()</code>를 <code>linkTo</code>로 호출하면 서명된 사용자입니다. 해결자는 Google 계정으로 다른 고객에 속하지 않는 한,. 세션은 그대로 유지되며, 브라우저는 <code>redirectTo</code>로 리디렉션됩니다.</p>
<p>OpenID가 <code>google()</code> 프리셋과 URL Google과 연결하면 브라우저를 다시 보냅니다. <code>:provider</code>는 프로바이더의 이름에 대해 서서, 그래서 하나의 콜백 루트는 추가하는 모든 프로바이더를 제공합니다:</p>
<pre data-lang='typescript title="src/app.module"'><code>AuthenticationModule.forRootAsync({
  useFactory: () =&gt; ({
    // ...
    oidc: {
      // The callback route of OidcController, registered with Google.
      callbackUrl: \`\${process.env.APP_URL}/auth/oidc/:provider/callback\`,
      providers: {
        google: google({
          clientId: process.env.GOOGLE_CLIENT_ID!,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        }),
      },
    },
  }),
}),</code></pre>
<p>경로는 당신의, 그래서 그들은 당신의 접두사, 버전 및 throttling의 밑에 다른 노선과 앉습니다. <code>OidcService.start()</code>는 Google과 <code>finish()</code>로 리디렉션을 구축하여 콜백을 처리합니다. 컨트롤러는 두 가지를 노출시킵니다.</p>
<pre data-lang='typescript title="src/auth/oidc.controller"'><code>import { Controller, Get, Param, Query, Redirect } from '@nestjs/common';
import { OidcService, Public } from '@nestjs/authentication';

@Public()
@Controller('auth/oidc')
export class OidcController {
  constructor(private readonly oidcService: OidcService) {}

  // "Sign in with Google" links here. With ?link=true, "Connect Google"
  // links the Google account to the signed-in customer instead.
  @Get(':provider/login')
  @Redirect()
  login(@Param('provider') provider: string, @Query('redirectTo') redirectTo?: string, @Query('link') link?: string) {
    return this.oidcService.start(provider, { redirectTo, link: link === 'true' });
  }

  // Where Google sends the browser back.
  @Get(':provider/callback')
  @Redirect()
  callback(@Param('provider') provider: string, @Query() query: Record&lt;string, string&gt;) {
    return this.oidcService.finish(provider, query);
  }
}</code></pre>
<ul>
<li>/auth/oidc/google/login?redirectTo=/orders는 브라우저를 Google로 리디렉션합니다. 웹 앱의 "Google" 버튼으로 로그인하면 일반 링크가 있습니다. 시작()는 PKCE, <code>state</code> 및 <code>nonce</code>와 함께 권한 코드 흐름을 사용합니다. 로그인 거래는 상태에 따라 서버 측에 저장되며 브라우저는 SHA-256 해시가 주체인 반면, <code>__Host-oidc_tx</code>라는 <code>HttpOnly</code> 쿠키에서 10분 동안 SHA-256 hash가 인지하는 비밀을 얻습니다.</li>
<li><code>GET /auth/oidc/google/callback</code>은 Google이 브라우저를 다시 보냅니다. <code>finish()</code>는 쿼리의 <code>state</code>가 브라우저의 쿠키에 비밀의 해시임을 확인합니다 (그래서 이 브라우저에서 시작되지 않은 로그인을 완료 할 수 없습니다, 로그 또는 브라우저의 역사에서 읽은 콜백 URL과 함께), 코드를 교환, Google의 출판 된 키에 대한 ID 토큰의 서명을 검증, 그것의 발행인, 청중, 만료 및 비례를 확인합니다. Google이 도달 할 수없는 경우, 또는 https가 아닌 엔드 포인트와 답변은 502, 401이 아닙니다. <code>resolveUser()</code>를 호출하면 <code>SignInService</code>를 통해 사용자를 서명합니다 (그래서 인증자는 종료 세션을 가져옵니다), <code>redirectTo</code>로 리다이렉트를 반환하거나 <code>/</code>로 반환합니다. <code>redirectTo</code>로만 상대 경로가 허용되므로 로그인이 열리게 될 수 없습니다.</li>
<li>둘 다 Nest의 HTTP 어댑터를 통해 요청을 읽고 쿠키를 설정하고 <code>@Redirect()</code>이 기대하는지 반환하므로 컨트롤러는 <code>@Req()</code> 또는 <code>@Res()</code>없이 Express 및 Fastify alike에서 작동합니다.</li>
</ul>
<p>컨트롤러와 <code>AuthModule</code>의 결의자 등록:</p>
<pre data-lang='typescript title="src/auth/auth.module"'><code>controllers: [
  // ...
  MfaController,
  OidcController,
],
providers: [
  // ...
  PasswordResetMailer,
  AccountLinker,
],</code></pre>
<p><code>github()</code> 프리셋은 동일한 방법을 사용합니다. <code>microsoft()</code>는 <code>clientId</code> 및 <code>clientSecret</code> 옆에 <code>tenant</code> 옵션으로 디렉터리의 <code>tenant</code> id를 걸립니다. Microsoft Entra 관리자 센터의 개요 페이지에서 GUID는 <code>process.env.ENTRA_TENANT_ID</code>과 같은 GUID를 사용합니다. 도메인 또는 멀티 <code>tenant</code> <code>common</code>, <code>organizations</code> 및 <code>consumers</code>, 시작시 실패 : 그 동안 Microsoft는 한 요청한 것보다 다른 발행자를 게시하고 모든 서명이 실패합니다. <code>providers</code>의 <code>google</code> 옆에 추가하고, <code>google</code>의 자리에 이름을 가진 콜백 URL을 등록하십시오.</p>
<p>이 애플리케이션은 여러 도메인에서 제공, 고객 당 한 도메인과 같은, 단일 콜백 URL을 이름을 지정할 수 없습니다: 로그인은 한 도메인에 시작해야 그 도메인에 다시 온다. 대신 <code>callbackUrl</code>로 요청의 기능을 전달합니다. <code>start()</code>는 로그인에 호출하고 <code>finish()</code>는 콜백에 다시 호출하므로 둘 다 동일한 URL을 반환해야 합니다. 헤더를 신뢰하는 것보다 도메인의 자신의 목록을 가진 호스트를 비교하고 각 프로바이더와 함께 모든 URL을 등록하십시오.</p>
<pre data-lang='typescript title="src/app.module"'><code>oidc: {
  callbackUrl: ({ headers }) =&gt; {
    const host = CUSTOMER_DOMAINS.find((domain) =&gt; domain === headers.host);
    if (!host) {
      throw new NotFoundException();
    }
    return \`https://\${host}/auth/oidc/:provider/callback\`;
  },
  providers: {
    // ...
  },
},</code></pre>
<p>함수는 <code>async</code>이 될 수 있으며 데이터베이스에서 도메인을 볼 수 있습니다. 어떤 것은 로그인의 답변입니다, 도메인의 404 위와 같은 애플리케이션은 제공되지 않습니다, 절대로 절대로 기능 이름을 가진 오류로 로그인을 실패하는 URL. <code>__Host-oidc_tx</code> 쿠키는 설정된 도메인에 속하므로, 시작된 도메인에 로그인 마감이 됩니다. 콜백에 다른 URL을 반환하면 프로바이더는 코드를 거부하고 콜백은 401을 얻을 것이다. 호스트를 다시 작성하는 프록시 뒤에, 대신 헤더를 읽는다. <code>X-Forwarded-Host</code>와 같은 프록시에서만 신뢰한다.</p>
<p>일부 애플리케이션은 실행 시간에 <code>providers</code>을 학습. 기업에 판매하는 애플리케이션은 각 고객에게 자신의 OIDC 클라이언트를 제공 할 수 있습니다, 또는 그들에게 자신의 정체 프로바이더를 가져, 관리자 페이지에서 설정하고 데이터베이스에 저장. 대신 <code>providers</code>로 프로바이더의 이름을 전달합니다. <code>start()</code>는 로그인에 호출하고 <code>finish()</code>는 콜백에 다시 호출합니다. 프로바이더의 구성 또는 <code>undefined</code>를 반환하지 않는 이름을 위해, 이는 404를 얻는다:</p>
<pre data-lang='typescript title="src/app.module"'><code>AuthenticationModule.forRootAsync({
  imports: [TenantsModule],
  inject: [TenantsRepository],
  useFactory: (tenantsRepository: TenantsRepository) =&gt; ({
    // ...
    oidc: {
      callbackUrl: \`\${process.env.APP_URL}/auth/oidc/:provider/callback\`,
      // GET /auth/oidc/acme/login signs in through Acme's own client.
      providers: async (name) =&gt; {
        const tenant = await tenantsRepository.findByKey(name);
        return tenant ? { issuer: tenant.issuer, clientId: tenant.clientId, clientSecret: tenant.clientSecret } : undefined;
      },
    },
  }),
}),</code></pre>
<p>구성은 로그인에 저장하기보다 콜백에 다시 볼 수 있으므로 데이터베이스에 회전하는 비밀은 다음 호출에서 사용되며, 로그인이 이미 길 아래에 있습니다. 각 구성 함수는 반환을 얻을 수 있는 체크 객체 양식은 시작에 가져옵니다: 클라이언트없이 하나Id, 또는 토큰 종료점이 <code>'none'</code>인 경우 <code>clientSecret</code>없이, 함수를 이름을 붙인 오류와 로그인을 실패합니다. 함수는 모든 로그인 및 콜백에서 실행되므로, 느리면 룩업을 캐시합니다. 패키지 캐시는 각 프로바이더의 발견 문서와 키 발행자에 의해, 그래서 같은 프로바이더를 통해 서명하는 고객 그들 공유.</p>
<p>Identities는 (프로바이더, 주제)에 의해 연결되고, 프로바이더는 이름, 그래서 각 이름은 1개의 프로바이더의 1개의 클라이언트를 위해 서 있어야 합니다. <code>okta</code>와 같은 1개의 이름을 사용하, 그 위에 <code>acme</code> 같이, 이름에 있는 고객을, 각 고객의 프로바이더를 위해 두명의 고객 프로바이더는 동일한 주제를 주어서 좋습니다. 고객이 자신의 정체 프로바이더를 가져갈 때, 두 가지 더 많은 것들이 변경됩니다.</p>
<ul>
<li><strong>모든 주소에 대한 그들의 프로바이더 vouches는 그것을 좋아합니다.</strong> 다른 고객의 주소를 포함하여 확인된대로 어떤 주소를 표시할 수 있습니다. 위의 해결사 확인된 이메일에 의해 계정. 고객 관리 프로바이더, 그 고객 자신의 계정, 또는 전혀 이메일에 의해 링크.</li>
<li><strong>Issuer는 사용자 입력입니다.</strong> 패키지는 발견 문서, 키 및 URL에서 토큰 구성 이름, 그리고 아무것도 자신의 네트워크에서 이러한 요청을 유지. 고객에 대한 문의는 매장 전에 지원되는 프로바이더에 대해 입력합니다.</li>
</ul>
<h2 id="add-passkey-sign-in">Passkey Sign-in을 추가합니다.</h2>
<p>passkey는 디바이스의 지문, 얼굴, PIN, 비밀번호가 기억하거나 피싱하지 않는 경우 고객에 서명합니다. 브라우저는 사이트에 패스키를 사용합니다. 패키지는 Node.js 내장에 WebAuthn을 구현합니다. <code>PasskeyService</code>은 브라우저가 필요한 옵션을 만들고 브라우저가 반환되는 것을 확인합니다. 루트는 두 개의 두 개의 다음을 통과합니다.</p>
<p>사이트로 적정 패스키는 다음과 같습니다.</p>
<pre data-lang='typescript title="src/app.module"'><code>AuthenticationModule.forRootAsync({
  useFactory: () =&gt; ({
    // ...
    passkey: {
      // The site's domain: passkeys work on it and on its subdomains.
      rpId: 'example.com',
      // The name the device shows when it asks for the fingerprint.
      rpName: 'Cat Store',
      // The pages that may register passkeys and sign in with them.
      origins: [process.env.APP_URL!],
    },
  }),
}),</code></pre>
<p>고객이 서명하고 나중에 서명 한 동안 패스키를 추가합니다. 두 개 각각은 노선 쌍을 가지고 있습니다. 신선한 도전과 하나의 반환 옵션, 그리고 하나의 서명 장치가 무엇인지 수신합니다.</p>
<pre data-lang='typescript title="src/auth/passkey.controller"'><code>import { Body, Controller, Delete, Get, HttpCode, Param, Post, UnauthorizedException } from '@nestjs/common';
import {
  CurrentUser,
  PasskeyService,
  Public,
  type PasskeyAuthenticationResponse,
  type PasskeyRegistrationResponse,
} from '@nestjs/authentication';
import type { User } from '../users/user.js';

@Controller('auth/passkeys')
export class PasskeyController {
  constructor(private readonly passkeyService: PasskeyService) {}

  // A signed-in customer adds a passkey to their account.
  @Post('registration/options')
  @HttpCode(200)
  registrationOptions(@CurrentUser() user: User) {
    return this.passkeyService.registrationOptions({ id: user.id, name: user.email });
  }

  // A registration the service refuses throws PasskeyError, which the module answers with a 401.
  @Post('registration')
  async register(@CurrentUser() user: User, @Body() body: PasskeyRegistrationResponse) {
    const passkey = await this.passkeyService.verifyRegistration(user.id, body);
    return { id: passkey.id, createdAt: passkey.createdAt };
  }

  @Get()
  async list(@CurrentUser() user: User) {
    const passkeys = await this.passkeyService.listPasskeys(user.id);
    return passkeys.map(({ id, createdAt, lastUsedAt }) =&gt; ({ id, createdAt, lastUsedAt }));
  }

  @Delete(':id')
  @HttpCode(204)
  async remove(@CurrentUser() user: User, @Param('id') id: string) {
    await this.passkeyService.removePasskey(user.id, id);
  }

  // Anyone can ask to sign in: the browser offers the passkeys it holds for the site.
  @Public()
  @Post('authentication/options')
  @HttpCode(200)
  authenticationOptions() {
    return this.passkeyService.authenticationOptions();
  }

  @Public()
  @Post('authentication')
  @HttpCode(200)
  async authenticate(@Body() body: PasskeyAuthenticationResponse) {
    const result = await this.passkeyService.authenticate(body);
    if (!result) {
      throw new UnauthorizedException('Passkey refused');
    }
    return { mfaRequired: result.session.mfa === 'pending' };
  }
}</code></pre>
<p>컨트롤러를 등록:</p>
<pre data-lang='typescript title="src/auth/auth.module"'><code>controllers: [
  // ...
  OidcController,
  PasskeyController,
],</code></pre>
<p>옵션과 JSON으로의 답변 여행, 모양 브라우저에서 읽고 쓰기. 웹 앱은 라이브러리가 필요하지 않습니다.</p>
<pre data-lang='typescript title="passkeys.ts"'><code>const post = (path: string, body?: unknown) =&gt;
  fetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body ?? {}),
  }).then((res) =&gt; res.json());

// "Add a passkey", for a signed-in customer.
export async function addPasskey() {
  const options = await post('/auth/passkeys/registration/options');
  const credential = await navigator.credentials.create({
    publicKey: PublicKeyCredential.parseCreationOptionsFromJSON(options),
  });
  return post('/auth/passkeys/registration', (credential as PublicKeyCredential).toJSON());
}

// "Sign in with a passkey".
export async function signInWithPasskey() {
  const options = await post('/auth/passkeys/authentication/options');
  const assertion = await navigator.credentials.get({
    publicKey: PublicKeyCredential.parseRequestOptionsFromJSON(options),
  });
  return post('/auth/passkeys/authentication', (assertion as PublicKeyCredential).toJSON());
}</code></pre>
<ul>
<li>등록은 발견 가능한 자격 증명 장치를 요청하므로 나중에 로그인하면 이메일 주소가 먼저 필요하지 않습니다. <code>registrationOptions()</code>은 고객의 기존의 패스키를 제외함에 따라 이미 1개의 타이틀을 가지고 있는 장치가 두 번째를 추가하는 대신 이렇게 말합니다. verify<strong>Registration</strong>()는 도전, 기원 및 사이트를 확인하고 ES256, RS256 및 EdDSA 키를 받아 사용자가 통과 한 패스키를 저장하고, 사용자가 옵션을 만들 수 있어야합니다. 그것은 아무 attestation도 요구하지 않습니다: 상점은 장치의 만드는 것에 관하여 아무것도 배울합니다.</li>
<li><code>SignInService</code>를 통해 로그인하면, 다른 모든 첫번째 인자가 서명 이벤트의 방법으로 <code>passkey</code>와 함께 합니다. 인증자 앱을 통해 여전히 종료 세션을 얻게 됩니다: <code>passkey</code>는 2단계 인증을 건너뛰지 않습니다. <a href="#/security/authentication#add-two-factor-authentication">↗ two-factor authentication</a></li>
<li>각 도전은 한 번 작동, 5 분 동안 (<code>timeout</code> 옵션). 서비스는 다른 것을 확인하기 전에 한 단계에 상점에서 그것을 걸립니다, 그래서 두 번 보내진 동일한 대답은 두 번째 시간을 거부합니다.</li>
<li>이 장치는 지문, 얼굴 또는 PIN과 함께 고객을 확인해야 합니다. <code>userVerification</code> 기본은 <code>'required'</code>로, 그리고 거부하지 않고 응답합니다. <code>'preferred'</code>로, 누군가가 현재 허용된다는 것을 확인한 장치, 그리고 패스키 혼자는 그것을 사용하는 더 이상 증명합니다.</li>
<li><strong>로그인은 브라우저에서만 작동하며, 옵션에 대해 물어볼 수 있습니다.</strong> <code>authenticationOptions()</code>은 거래 쿠키, <code>__Host-passkey_tx</code>를 설정하고, 서명인이 403로 다른 사이트 페이지에서 게시된 요청을 거부합니다. 쿠키가 없으면 <code>authenticate()</code>는 도전이 사용되기 전에 답변을 거부합니다. <code>bindToBrowser: false</code>에는 쿠키가 없습니다. HTTP 이외의 통화자에 대해서는 없습니다.</li>
<li><strong>모든 refusal에 대한 하나의 대답.</strong> 인증()는 알 수없는 패스키, 잘못된 서명, 사용 또는 만료 된 도전 및 나머지, 그리고 패스키 거부 이벤트는 그 이유에서, 이었다는 것을 말한다.</li>
<li>디바이스 사이의 Passkeys는 0의 서명 카운터를 보고, 0의 수용 카운터가 허용됩니다. 정통자가 모든 서명으로 들어가야 하는 카운터 또는 답변은 가능한 복사로 거부됩니다.</li>
</ul>
<p>패스키로 로그인하면 로그인 코드를 건너뛰기 때문에 계정이 여전히 로그인할 수 있는지 확인해야 합니다. 닫히거나 중단된 계정을 거부하려면 <code>PasskeyHandler</code>을 등록하십시오. 그것은 선택적이며 <code>authenticate()</code>는 사용자가 표시하기 전에 묻습니다.</p>
<pre data-lang='typescript title="src/auth/passkey-accounts.ts"'><code>import { Injectable } from '@nestjs/common';
import { AuthenticationRegistry, PasskeyHandler } from '@nestjs/authentication';
import { UsersRepository } from '../users/users.repository.js';

@Injectable()
export class PasskeyAccounts extends PasskeyHandler {
  constructor(
    private readonly usersRepository: UsersRepository,
    registry: AuthenticationRegistry,
  ) {
    super();
    registry.registerHandler('passkey', this);
  }

  // Return null to refuse: an account that was closed since the passkey was added.
  resolveUser(userId: string) {
    return this.usersRepository.findById(userId);
  }
}</code></pre>
<p><code>AuthModule</code>의 프로바이더에 추가하십시오. refusal는 <code>refused</code>를 가진 <code>passkey-refused</code> 사건입니다 그것의 이유로.</p>
<p>passkey는 서명된 고객이 세션을 시작하지 않고, 키보드에서 하나라고 할 수 있습니다. 고객의 ID를 두 통화로 전달하십시오. <code>authenticationOptions({ userId })</code>은 패스키 만 제공되며 <code>verifyAuthentication()</code>는 다른 사람의 패스키를 거부합니다.</p>
<pre data-lang="typescript"><code>@Post('confirm')
@HttpCode(200)
async confirm(@CurrentUser() user: User, @Body() body: PasskeyAuthenticationResponse) {
  const proof = await this.passkeyService.verifyAuthentication(body, { userId: user.id });
  if (!proof) {
    throw new UnauthorizedException('Passkey refused');
  }
  // proof.userVerified says whether the device checked the customer, not only that someone was there.
}</code></pre>
<p>Passkeys와 그들의 도전은 당신이이 페이지에 다른 모든 것을 같은 상점을 줄 때까지 기억에 남습니다. <code>passkeys</code> 컨트랙트에 의해 유지되며, <code>passkey</code>의 필요성을 구성하는 애플리케이션만 유지됩니다. 데이터베이스에서 세션과 토큰을 유지하면 두 개의 테이블을 스키마에 추가하십시오. <a href="#/security/authentication#keep-sessions-and-tokens-in-your-database">↗ keep sessions and tokens in your database</a></p>
<pre data-lang='typescript title="src/database/schema.ts"'><code>import { bigint } from 'drizzle-orm/pg-core';
// ...
export const passkeys = pgTable(
  'passkeys',
  {
    // The credential id the device chose: unique across users.
    id: text('id').primaryKey(),
    userId: text('user_id').notNull(),
    // Random, and the same for all of a user's passkeys.
    userHandle: text('user_handle').notNull(),
    publicKey: text('public_key').notNull(),
    algorithm: text('algorithm', { enum: ['ES256', 'RS256', 'EdDSA'] }).notNull(),
    // An unsigned 32-bit counter doesn't fit an \`integer\`.
    counter: bigint('counter', { mode: 'number' }).notNull(),
    transports: text('transports').array(),
    createdAt: at('created_at').notNull(),
    lastUsedAt: at('last_used_at'),
  },
  (table) =&gt; [index('passkeys_user_id_idx').on(table.userId)],
);

export const passkeyChallenges = pgTable(
  'passkey_challenges',
  {
    id: text('id').primaryKey(),
    type: text('type', { enum: ['registration', 'authentication'] }).notNull(),
    userId: text('user_id'),
    userHandle: text('user_handle'),
    createdAt: at('created_at').notNull(),
    expiresAt: at('expires_at').notNull(),
  },
  (table) =&gt; [index('passkey_challenges_expires_at_idx').on(table.expiresAt)],
);</code></pre>
<p>그런 다음 <code>PasskeyStore</code>을 저장에서 구현하고 다른 계약 옆에 <code>passkeys</code>로 등록하십시오.</p>
<pre data-lang='typescript title="src/auth/drizzle-authentication.store"'><code>import { and, eq, lt } from 'drizzle-orm';
import { type PasskeyChallengeRecord, type PasskeyRecord, type PasskeyStore } from '@nestjs/authentication';
import { passkeyChallenges, passkeys } from '../database/schema.js';
// ...
export class DrizzleAuthenticationStore
  implements SessionStore, RefreshTokenStore, MfaStore, MagicLinkStore, OidcStateStore, EmailTokenStore, PasskeyStore
{
  constructor(/* ... */) {
    storage.registerSource({
      // ...
      passkeys: this,
    });
  }

  async savePasskeyChallenge(record: PasskeyChallengeRecord): Promise&lt;void&gt; {
    await this.db.insert(passkeyChallenges).values(record);
    await this.trim(passkeyChallenges, record.createdAt);
  }

  async consumePasskeyChallenge(id: string): Promise&lt;PasskeyChallengeRecord | undefined&gt; {
    // DELETE ... RETURNING: of two answers to the same challenge, one gets the row.
    const [row] = await this.db.delete(passkeyChallenges).where(eq(passkeyChallenges.id, id)).returning();
    return row &amp;&amp; withoutNulls(row);
  }

  async savePasskey(record: PasskeyRecord): Promise&lt;void&gt; {
    // The primary key rejects a credential id that is taken.
    await this.db.insert(passkeys).values(record);
  }

  async getPasskey(id: string): Promise&lt;PasskeyRecord | undefined&gt; {
    const [row] = await this.db.select().from(passkeys).where(eq(passkeys.id, id));
    return row &amp;&amp; (withoutNulls(row) as PasskeyRecord);
  }

  async listUserPasskeys(userId: string): Promise&lt;PasskeyRecord[]&gt; {
    const rows = await this.db.select().from(passkeys).where(eq(passkeys.userId, userId)).orderBy(passkeys.createdAt);
    return rows.map((row) =&gt; withoutNulls(row) as PasskeyRecord);
  }

  async touchPasskey(id: string, counter: number, usedAt: Date): Promise&lt;boolean&gt; {
    // One conditional write: the counter must go up, or both be 0 (a synced passkey).
    const written = await this.db
      .update(passkeys)
      .set({ counter, lastUsedAt: usedAt })
      .where(and(eq(passkeys.id, id), counter === 0 ? eq(passkeys.counter, 0) : lt(passkeys.counter, counter)))
      .returning({ id: passkeys.id });
    return written.length &gt; 0;
  }

  async deletePasskey(id: string, userId: string): Promise&lt;boolean&gt; {
    const deleted = await this.db
      .delete(passkeys)
      .where(and(eq(passkeys.id, id), eq(passkeys.userId, userId)))
      .returning({ id: passkeys.id });
    return deleted.length &gt; 0;
  }
}</code></pre>
<p><code>typeof passkeyChallenges</code>을 테이블 <code>trim()</code>에 추가하면, 아무도 대답하지 않는 것은 만료 된 링크처럼 떨어졌습니다. 두 가지 방법은 재생되고있는 패스키를 유지하고 각각은 단일 문입니다 : <code>consumePasskeyChallenge()</code> 손은 한 번 도전하고 <code>touchPasskey()</code>는 카운터를 작성하여 카운터 6 및 5와 두 개의 답변을 두 개로 작성하여 첫 번째 도착을 잃습니다. TypeORM과 함께, 첫 번째는 <code>consumeMagicLink()</code>과 같은 <code>DELETE ... RETURNING</code>이며, <code>where</code>의 동일한 조건을 가진 <code>update()</code> 두 번째는 영향을받은 행을 계산합니다.</p>
<p>계약 스위트는 패스키 계약을 체크합니다. 즉, 패스키 전에 기록 된 상점은 여전히 패스워드를 확인합니다. 빈점()에서 패스키로 저장을 반환하고, 두 개의 테이블을 truncates에 추가하고, 계약 이름을 지정합니다.</p>
<pre data-lang='typescript title="test/drizzle-authentication.store.e2e-spec"'><code>for (const c of authenticationStoreContract(() =&gt; emptyStore(db), { contracts: ['passkeys'], concurrent: true, maxPending: 3 })) {
  it(c.name, c.run);
}</code></pre>
<h2 id="add-magic-link-sign-in">마법 링크 기호를 추가합니다.</h2>
<p>마법의 링크는 암호없이 자신의 inbox에서 고객을 서명합니다. 패키지는 생성하고 링크를 확인합니다. 전달하면 <code>MagicLinkHandler</code>을 통해 당신에게 달려 있습니다. 저장 이메일은 인증 링크와 같은, 템플릿과 자신의 메일 클래스:</p>
<pre data-lang='html title="src/mail/templates/magic-link.html"'><code>&lt;p&gt;&lt;a href="{{ url }}"&gt;Sign in to the store&lt;/a&gt;&lt;/p&gt;
&lt;p&gt;The link works once, for 15 minutes. If you didn't ask for it, ignore this email.&lt;/p&gt;</code></pre>
<pre data-lang='typescript title="src/auth/magic-link.mailer"'><code>import { ForbiddenException, Injectable } from '@nestjs/common';
import { AuthenticationRegistry, MagicLinkHandler, type MagicLink } from '@nestjs/authentication';
import { Mailer, type Mailable } from '@nestjs/mail';
import { UsersRepository } from '../users/users.repository.js';

@Injectable()
export class MagicLinkMail implements Mailable&lt;MagicLink&gt; {
  render({ url }: MagicLink) {
    return {
      subject: 'Your sign-in link',
      template: 'magic-link',
      context: { url },
    };
  }
}

@Injectable()
export class MagicLinkMailer extends MagicLinkHandler {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly mailer: Mailer,
    registry: AuthenticationRegistry,
  ) {
    super();
    registry.registerHandler('magicLink', this);
  }

  async send(link: MagicLink) {
    await this.mailer.send(MagicLinkMail, { to: link.email, data: link });
  }

  // Runs when the link is used, which proves the address. The account returned
  // carries its stored \`email\`, and signs in only if the link went to that address.
  async resolveUser(email: string) {
    const user = await this.usersRepository.findByEmail(email);
    if (!user) {
      // Passwordless sign-up. Return null instead to refuse unknown addresses.
      return this.usersRepository.create(email, { emailVerified: true });
    }
    // A password account whose address nobody confirmed: whoever chose that
    // password may not own the address. Resetting the password proves both.
    if (!user.emailVerified) {
      throw new ForbiddenException('Sign in with your password, or reset it');
    }
    return user;
  }
}</code></pre>
<p>마법의 링크: 핸들러 <code>AuthModule</code>, URL 옵션에 링크 포인트:</p>
<pre data-lang='typescript title="src/auth/auth.module"'><code>providers: [
  // ...
  AccountLinker,
  MagicLinkMailer,
],</code></pre>
<pre data-lang='typescript title="src/app.module"'><code>AuthenticationModule.forRootAsync({
  useFactory: () =&gt; ({
    // ...
    magicLink: { url: \`\${process.env.APP_URL}/sign-in/magic\` },
  }),
}),</code></pre>
<p><code>MagicLinkService.create()</code>은 무작위 256 비트 <code>token</code>, 15 분 동안 유효하며 한 번 사용 가능하며 핸들러에 대한 링크를 전달합니다. <code>token</code>의 SHA-256 해시를 저장하는 것은 이 브라우저의 거래 쿠키 보유 (아래 참조), 그래서 로그에서 읽는 링크, 또는 전달, 아무것도 찾을 수 없습니다, 위조 된 쿠키. <code>bindToBrowser: false</code>로 <code>token</code>의 해시를 혼자 저장합니다. <code>token</code>는 <code>token</code> 쿼리 매개 변수로 URL에 추가되며, 코드를 다른 것을 볼 수 없습니다.</p>
<p>웹 앱의 페이지에 링크를 포인트, API에 아닙니다. 페이지는 URL과 POSTs에서 토큰을 다시 읽습니다. 이메일 스캐너 및 링크 미리보기는 GET 요청과 이메일에 대한 링크를 따라 고객이 클릭하기 전에 토큰을 사용합니다. 이 페이지는 API와 동일한 사이트에 있어야 합니다. 링크가 토큰으로 다시 보내지는 쿠키를 설정하도록 요청합니다.</p>
<pre data-lang='typescript title="src/auth/magic-link.controller"'><code>import { Body, Controller, HttpCode, Post, UnauthorizedException } from '@nestjs/common';
import { MagicLinkService, Public } from '@nestjs/authentication';
import { EmailDto } from './auth.dto.js';

@Public()
@Controller('auth/magic-link')
export class MagicLinkController {
  constructor(private readonly magicLinkService: MagicLinkService) {}

  @Post()
  @HttpCode(202)
  async request(@Body() body: EmailDto, @Body('redirectTo') redirectTo?: string) {
    await this.magicLinkService.create(body.email, { redirectTo });
  }

  // Called by the page the link opens, which POSTs the token from its URL.
  @Post('consume')
  @HttpCode(200)
  async consume(@Body('token') token: string) {
    // A link opened in another browser throws MagicLinkError, which the module
    // answers: a 401 telling the customer to open it where they asked for it.
    const result = await this.magicLinkService.consume(token);
    if (!result) {
      throw new UnauthorizedException('Invalid or expired link');
    }
    return { redirectTo: result.redirectTo ?? '/', mfaRequired: result.session.mfa === 'pending' };
  }
}</code></pre>
<ul>
<li>주소가 계정이 없는 경우, 요청 경로는 202번이며, 해당 주소는 한 번만 사용됩니다. 다른 사이트 페이지에서 게시된 요청은 서명이 403을 얻고 있습니다. 그 페이지는 이 브라우저의 트랜잭션 쿠키를 작성자의 주소로 설정할 수 있고, 고객이 (로그인 CSRF)를 열 수 있습니다.</li>
<li><code>consume()</code>는 토큰을 태우고 <code>resolveUser()</code>를 호출하고 <code>SignInService</code>를 통해 사용자가 서명합니다. 이는 쿠키를 설정하므로 두 개의 요인 인증을 여전히 적용합니다. <code>resolveUser()</code>는 저장 <code>email</code>로 계정을 반환하고 링크는 링크가 전송되었는지 만, 링크를 포함, 트리메드, 하부드 및 유니코드 NFC에 전송 된 경우 계정이 표시됩니다. MySQL의 기본 콜레이션으로 악센트 또는 점 무시하는 것은 다른 고객의 계정으로 한 mailbox를 핸즈할 수 없습니다. <code>consume()</code> 대신 <code>null</code>를 반환합니다.</li>
<li>링크는 그것을 요청한 브라우저에서만 작동합니다. 생성 () 트랜잭션 쿠키를 설정, <code>__Host-magic_link_tx</code>, 소모 ()는 토큰을 사용하지 않고, 아무것도 찾기 전에: 그것은 <code>MagicLinkError</code>를 던지고, 모듈은 401 오류가 <code>not_this_browser</code>이고 그 메시지는 고객이 브라우저에서 최신 링크를 열지 말거나, 여기에 새 것을 요청하도록 요청했습니다. 그렇지 않으면 누구나 자신의 주소를 위해 링크를 요청할 수 있으며, 고객이 그것을 열 수 있도록 얻게 될 것입니다. 공격자의 계정 (로그인 CSRF)에 고객의 브라우저에 서명 할 수 있습니다. 거부된 링크는 요청한 브라우저에서 유효하며, 해당 토큰에 대한 답은 토큰에 대해 아무것도 밝혀지지 않습니다. 쿠키는 마지막으로 5 링크가 요청된 브라우저를 유지하므로 "Resend"를 클릭하고 첫 번째 이메일이 여전히 서명됩니다. 그 5보다 오래된 링크는 동일한 401을 얻습니다. 그래서 노트북에 대한 링크를 요청하고 전화의 이메일이 노트북에 열거하거나 전화에 새로운 링크를 요청하는 것은 그 다음 거기 작동; 전화 세트에 자신의 작업을 링크를 자체적으로 하자 : <code>magicLink</code> 옵션에 거짓. 알려진, 사용 및 만료 된 링크, 핸들러 거부를 해결, 컨트롤러의 하나의 일반적인 대답을 얻을: 소모() 그들 모두를 위해 <code>null</code>을 반환, 그리고 마술 링크-재동 이벤트는 말한다.</li>
<li>링크를 사용하여 주소가 증명되므로 링크가 확인된 계정이 확인됩니다. 비밀번호로 만든 계정은 다른 반면 주소는 비공개되지 않습니다. 링크는 이제 주소를 소유하는 것을 증명합니다. 암호를 선택하지 않기 때문에 핸들러는 403으로 대신 소유자에게 사전 권유 된 계정을 잡기보다는 거부합니다. 소유자가 검증 링크를 사용하거나 암호를 재설정하면, 그 계정의 마법 링크가 너무 작동합니다. <a href="#/security/authentication#verify-email-addresses">↗ verification link</a> <a href="#/security/authentication#reset-forgotten-passwords">↗ reset the password</a></li>
<li><code>redirectTo</code>은 <code>/orders</code>와 같은 상대적인 경로인 경우에만 왕복을 살아남습니다.</li>
</ul>
<p>Zod 스키마와 함께:</p>
<pre data-lang='typescript title="src/auth/magic-link.controller"'><code>import { emailSchema, type EmailDto } from './auth.schemas.js';
// ...
@Post()
@HttpCode(202)
async request(@Body({ schema: emailSchema }) body: EmailDto, @Body('redirectTo') redirectTo?: string) {
  // ...
}</code></pre>
<p>컨트롤러를 등록:</p>
<pre data-lang='typescript title="src/auth/auth.module"'><code>controllers: [
  // ...
  OidcController,
  MagicLinkController,
],</code></pre>
<h2 id="add-a-sign-in-code-to-the-magic-link-email">로그인 코드를 마술 링크 이메일에 추가</h2>
<p>링크는 고객이 그것을 요청할 수 있는 고객을 돕습니다. 그들이 나머지를 커버하는 화면에 입력 짧은 <code>code</code> : 노트북, 모바일 앱 및 링크를 열려면 링크가없는 API에 서명에서 시작 전화에 메일을 읽으십시오. <code>code</code> 세트로 각 마법 링크 이메일은 모두 나릅니다.</p>
<pre data-lang='typescript title="src/app.module"'><code>AuthenticationModule.forRootAsync({
  useFactory: () =&gt; ({
    // ...
    magicLink: { url: \`\${process.env.APP_URL}/sign-in/magic\`, code: true },
  }),
}),</code></pre>
<p>핸들러의 <code>send()</code> 이제는 링크와 코드를 가져옵니다. 템플릿을 자신의 템플릿을 제공, 그리고 코드를 있는지에 의해 템플릿을 선택: 이미 세 개의 코드를 기다리고있는 주소는 혼자 링크 (아래 참조).</p>
<pre data-lang='html title="src/mail/templates/magic-link-code.html"'><code>&lt;p&gt;Your sign-in code is &lt;strong&gt;{{ code }}&lt;/strong&gt;.&lt;/p&gt;
&lt;p&gt;Or &lt;a href="{{ url }}"&gt;sign in with this link&lt;/a&gt;.&lt;/p&gt;
&lt;p&gt;Both work once, for 15 minutes. If you didn't ask for them, ignore this email.&lt;/p&gt;</code></pre>
<pre data-lang='typescript title="src/auth/magic-link.mailer"'><code>@Injectable()
export class MagicLinkMail implements Mailable&lt;MagicLink&gt; {
  render({ url, code }: MagicLink) {
    return {
      subject: code ? \`\${code} is your sign-in code\` : 'Your sign-in link',
      template: code ? 'magic-link-code' : 'magic-link',
      context: { url, code },
    };
  }
}</code></pre>
<p>웹 앱은 이메일에 요청한 후 코드 필드를 보여 주며 고객이 요청한 주소와 함께 고객의 유형이 무엇인지 메시지합니다.</p>
<pre data-lang='typescript title="src/auth/auth.dto"'><code>export class SignInCodeDto {
  @IsEmail()
  email: string;

  @IsString()
  code: string;
}</code></pre>
<pre data-lang='typescript title="src/auth/auth.schemas"'><code>export const signInCodeSchema = z.object({ email: z.email(), code: z.string() });
export type SignInCodeDto = z.infer&lt;typeof signInCodeSchema&gt;;</code></pre>
<pre data-lang='typescript title="src/auth/magic-link.controller"'><code>// The code from the email, typed in the browser that asked for it.
@Post('code')
@HttpCode(200)
async code(@Body() body: SignInCodeDto) {
  const result = await this.magicLinkService.consumeCode(body.email, body.code);
  if (!result) {
    throw new UnauthorizedException('Invalid or expired code');
  }
  return { redirectTo: result.redirectTo ?? '/', mfaRequired: result.session.mfa === 'pending' };
}</code></pre>
<p><code>consumeCode()</code> 답변은 <code>consume()</code>가: <code>SignInService</code>를 통해 세션, 그래서 두 요인 인증은 여전히 적용, 또는 <code>null</code>, 왜 <code>magic-link-refused</code> 이벤트와 함께. 차이는 짧은 코드에서 온다:</p>
<ul>
<li><strong>한 번에 한 번에 이메일 표지판.</strong> 코드와 링크는 서로 지출: 어느것이 먼저 사용, 다른 중지 작업, 그리고 코드와 같은 순간 기호에 도착 링크.</li>
<li>코드는 5 가지 추측, 오른쪽 또는 잘못, 각 하나 전에 계산, 그래서 평행한 추측은 5 가지 체크와 더 이상 얻을 수 없습니다. 코드가 <code>locked</code>로 거부 된 후, 같은 이메일에 링크가 여전히 작동합니다. 고객 유형이 무시되는지, 코드가 계산되지 않는 무언가에 공간과 하이픈.</li>
<li><strong>주소는 가장 세 가지 코드 대기 중.</strong> 각 새로운 <code>code</code>는 5 개의 더 많은 추측이므로 지난 3, <code>create()</code>은 <code>code</code>가 만료되거나 표시 될 때까지 링크를 혼자 보냅니다. 그것의 추측을 사용 하는 <code>code</code>는 만료 될 때까지 그것의 장소를 유지. 기본적으로 15개의 추측은 1개의 주소를 위한 15분 당 6자리 <code>code</code>에 1개의 맵을 붙입니다. <code>code</code>는 객체, <code>{ length, maxAttempts, maxPerEmail }</code>를 가지고 있으며, 3개의 숫자를 변경합니다.</li>
<li>코드는 링크와 같이 요청한 브라우저에서만 작동합니다. 소문 코드()는 동일한 트랜잭션 쿠키를 읽고, 이 모듈이 <code>not_this_browser</code>와 함께 응답하는 <code>MagicLinkError</code>를 던지지지 않고도 마찬가지입니다. 즉, 고객의 어깨를 읽거나, 읽고 대화 한 코드를 중지합니다. 그것은 추측하지 않습니다 : 누군가 다른 사람의 주소에 대한 코드를 요청하고 자신의 브라우저에서 추측 할 수 있습니다. 위의 두 제한이 무엇인지.</li>
<li><strong>throttler는 자신의 한계를 추가합니다.</strong> 레이트 제한 기호 - 장소에서, 요청 경로는 1 IP 주소에서 하나의 주소에 대한 15 분 당 3 요청을 가지고, 그리고 코드가 <code>account</code> 한계에 떨어지는 경로, 모든 경로와 같은 자신의 신체 이름이 <code>email</code> : 15 분 당 5 요청. 그 중 한 클라이언트가 아래로 느리게합니다. 패키지의 두 제한은 IP 주소가 무엇이든 파악합니다. 많은 IP 주소에서 누군가는 여전히 3 대기 코드에서 고객의 주소를 유지하고, 고객의 <code>email</code>는 혼자 링크를 운반합니다. <a href="#/security/authentication#rate-limit-sign-in">↗ Rate-limit sign-in</a></li>
</ul>
<p>모바일 앱에는 쿠키 세션이 없습니다. 대신 토큰을 교환하고 동일한 요청에 두 번째 요소를 보냅니다.</p>
<pre data-lang='typescript title="src/auth/auth.dto"'><code>export class CodeTokenRequestDto extends SignInCodeDto {
  @IsOptional()
  @IsString()
  totp?: string;

  @IsOptional()
  @IsString()
  recoveryCode?: string;
}</code></pre>
<pre data-lang='typescript title="src/auth/auth.schemas"'><code>export const codeTokenRequestSchema = signInCodeSchema.extend({
  totp: z.string().optional(),
  recoveryCode: z.string().optional(),
});
export type CodeTokenRequestDto = z.infer&lt;typeof codeTokenRequestSchema&gt;;</code></pre>
<pre data-lang='typescript title="src/auth/tokens.controller"'><code>import { MagicLinkService, TokenService } from '@nestjs/authentication';
// ...
constructor(
  // ...
  private readonly magicLinkService: MagicLinkService,
) {}

// The mobile app: the code from the email, and the customer's second factor if they have one.
@Post('code')
@HttpCode(200)
async code(@Body() body: CodeTokenRequestDto) {
  const tokens = await this.magicLinkService.exchangeCode(body.email, body.code, {
    secondFactor: { code: body.totp, recoveryCode: body.recoveryCode },
  });
  if (!tokens) {
    throw new UnauthorizedException('Invalid or expired code');
  }
  return tokens;
}</code></pre>
<ul>
<li><code>exchangeCode()</code>은 <code>sign-in</code> 이벤트의 <code>method</code>로 첫 번째 요소와 <code>email-code</code>로 이메일 코드가있는 <code>TokenService.issue()</code>입니다. <code>totp</code>없이 요청을 실행하는 인증자와 고객에 대한 <code>mfa_required</code>과 같은 401 암호 경로로, 애플리케이션은 인증자에서 코드를 요청하고 다시 요청을 보냅니다. <a href="#/security/authentication#add-two-factor-authentication">↗ password route</a></li>
<li>토큰이 발행될 때만 이메일이 보류되므로, 해당 두 번째 요청을 위해 여전히 좋은 것입니다. 각 요청은 다섯 가지 추측 중 하나로 계산되지만, 두 번째 요소 만 부족한 것을 포함.</li>
<li>앱은 이메일에 요청할 때 설정된 요청 경로가 다시 트랜잭션 쿠키를 보냅니다. 쿠키를 유지하는 HTTP 클라이언트는 자체에 이것을; <code>Set-Cookie</code> 값을 <code>Cookie</code> 헤더로 보내지 않는 한. 클라이언트가 다른 장치에 링크를 열 수 있도록 <code>bindToBrowser: false</code>를 설정할 수 없는 애플리케이션입니다.</li>
</ul>
<p>저장을 할 때까지 메모리에서 라이브 코드를, <code>magicLinkCodes</code> 계약에 의해 유지, 뿐만 아니라 <code>code</code> 필요 애플리케이션. 데이터베이스에서 세션과 토큰을 유지하면 테이블을 추가하십시오. <a href="#/security/authentication#keep-sessions-and-tokens-in-your-database">↗ keep sessions and tokens in your database</a></p>
<pre data-lang='typescript title="src/database/schema.ts"'><code>// The codes emailed with magic links: found by \`key\`, capped per \`email\`.
export const magicLinkCodes = pgTable(
  'magic_link_codes',
  {
    id: text('id').primaryKey(),
    key: text('key').notNull(),
    hash: text('hash').notNull(),
    linkId: text('link_id').notNull(),
    email: text('email').notNull(),
    attempts: integer('attempts').notNull(),
    createdAt: at('created_at').notNull(),
    expiresAt: at('expires_at').notNull(),
  },
  (table) =&gt; [
    index('magic_link_codes_key_idx').on(table.key),
    index('magic_link_codes_email_idx').on(table.email),
    index('magic_link_codes_expires_at_idx').on(table.expiresAt),
  ],
);</code></pre>
<p>그런 다음 <code>MagicLinkCodeStore</code>을 저장에서 구현하고 다른 계약 옆에 <code>magicLinkCodes</code>로 등록하십시오.</p>
<pre data-lang='typescript title="src/auth/drizzle-authentication.store"'><code>import { type MagicLinkCodeRecord, type MagicLinkCodeStore } from '@nestjs/authentication';
import { magicLinkCodes } from '../database/schema.js';
// ...
async saveMagicLinkCode(record: MagicLinkCodeRecord, maxPerEmail: number): Promise&lt;boolean&gt; {
  // Insert, then count, each committed on its own (no transaction): every code counts itself
  // and all those saved before it, so parallel requests can't all slip under the cap.
  await this.db.insert(magicLinkCodes).values(record);
  await this.trim(magicLinkCodes, record.createdAt);
  const [{ count }] = await this.db
    .select({ count: sql&lt;number&gt;\`count(*)::int\` })
    .from(magicLinkCodes)
    .where(eq(magicLinkCodes.email, record.email));
  if (count &lt;= maxPerEmail) return true;
  await this.db.delete(magicLinkCodes).where(eq(magicLinkCodes.id, record.id));
  return false;
}

attemptMagicLinkCodes(key: string): Promise&lt;MagicLinkCodeRecord[]&gt; {
  // UPDATE ... RETURNING: each of several parallel guesses gets its own count.
  return this.db
    .update(magicLinkCodes)
    .set({ attempts: sql\`\${magicLinkCodes.attempts} + 1\` })
    .where(eq(magicLinkCodes.key, key))
    .returning();
}

async deleteMagicLinkCode(id: string): Promise&lt;void&gt; {
  await this.db.delete(magicLinkCodes).where(eq(magicLinkCodes.id, id));
}</code></pre>
<p>table <code>trim()</code>에 <code>typeof magicLinkCodes</code>를 추가합니다. 첫 번째 두 가지 방법은 추측되는 짧은 코드를 유지하는 것입니다. <code>saveMagicLinkCode()</code>는 레코드MfaFailure()가 수행되고, tryMagicLink Code()는 코드를 반환하는 문에서 추측을 추가합니다. 쓰기에 따라 읽지 마십시오. TypeORM을 사용하면, 먼저 삽입(), <code>countBy()</code> 및 <code>delete()</code>, 각각 자체에, 그리고 두번째로, 설정({{'{' }} 시도: () =&gt; 'attempts + 1' }) 및 반환('*')을 가진 쿼리 빌더에서 업데이트()를 호출합니다.</p>
<p>상점은 브라우저의 거래 쿠키에서 비밀로 만든 각 코드의 해시를 유지하므로 테이블은 체크 할 수 있는 6 자리가 없습니다. <code>bindToBrowser: false</code>에는 그런 비밀이 없으며 테이블을 읽을 때마다 만료되기 전에 코드를 수행 할 수 있습니다.</p>
<p>계약 스위트는 <code>magicLinkCodes</code> 계약 만 체크하면 목록이 될 수 있습니다. <code>emptyStore()</code>에서 <code>magicLinkCodes</code>으로 저장을 반환하고 테이블을 truncates로 추가하고 계약 이름을 지정하십시오.</p>
<pre data-lang='typescript title="test/drizzle-authentication.store.e2e-spec"'><code>for (const c of authenticationStoreContract(() =&gt; emptyStore(db), { contracts: ['magicLinkCodes'], concurrent: true, maxPending: 3 })) {
  it(c.name, c.run);
}</code></pre>
<h2 id="hand-a-magic-link-to-the-mobile-app">모바일 앱에 마법의 링크</h2>
<p>브라우저의 이메일 토지에 대한 링크를 탭하는 모바일 앱의 고객, 앱에없는, 브라우저의 세션 쿠키는 앱에 사용할 수 없습니다. 앱으로 로그인을 하시면, OAuth (RFC 8252)의 기본 앱 사인을 PKCE로 가져가세요.</p>
<ol>
<li>앱은 임의 <code>code_verifier</code>을 만들고, 유지하고, 콜백 URL과 링크에 대한 요청과 verifier의 SHA-256 해시, 도전.</li>
<li>링크는 웹 페이지를 이전으로 엽니다. 링크가 운반되는 페이지의 게시물과 브라우저를 보내는 곳의 API 답변: 앱의 콜백 URL, 한 번의 코드.</li>
<li>앱은 코드, 그 verifier 및 토큰의 고객 두 번째 요소를 교환합니다.</li>
</ol>
<p>클라이언트의 콜백 URL을 사용. 그것은 <code>accessToken</code>을 필요로, 구성 된 모바일 앱에 토큰을 발급: <a href="#/security/authentication#issue-tokens-to-the-mobile-app">↗ Issue tokens to the mobile app</a></p>
<pre data-lang='typescript title="src/app.module"'><code>AuthenticationModule.forRootAsync({
  useFactory: () =&gt; ({
    // ...
    handoff: {
      // An https link the app has claimed (a universal link, an app link).
      redirectUris: ['https://app.example.com/signed-in'],
    },
  }),
}),</code></pre>
<p>요청 경로는 전송된 앱에 전달되며, 두 번째 경로는 페이지를 제공합니다.</p>
<pre data-lang='typescript title="src/auth/magic-link.controller"'><code>import { MagicLinkService, Public, type HandoffRequest } from '@nestjs/authentication';
// ...
@Post()
@HttpCode(202)
async request(
  @Body() body: EmailDto,
  @Body('redirectTo') redirectTo?: string,
  // From the mobile app: { redirectUri, codeChallenge, state }.
  @Body('handoff') handoff?: HandoffRequest,
) {
  await this.magicLinkService.create(body.email, { redirectTo, handoff });
}

// Called by the page that a link made for the app opens, with what the link's URL carries.
@Post('hand-off')
@HttpCode(200)
async handOff(@Body('token') token: string, @Body('handoff') handoff: HandoffRequest) {
  const result = await this.magicLinkService.handOff(token, handoff);
  if (!result) {
    throw new UnauthorizedException('Invalid or expired link');
  }
  return { redirectTo: result.redirectUri };
}</code></pre>
<p>앱에 대한 링크는 <code>token</code>보다 세 가지 쿼리 매개 변수가 있습니다 : <code>redirect_uri</code>, <code>code_challenge</code> 및, 앱이 하나 전송되면 <code>state</code>. 페이지는 두 종류의 링크가 그들에 의해 출발하고, 그로 그로 그(것)들을 다시 게시합니다:</p>
<pre data-lang='typescript title="magic.ts"'><code>const params = new URLSearchParams(location.search);
const token = params.get('token');
const redirectUri = params.get('redirect_uri');

if (redirectUri) {
  // A link the mobile app asked for: hand the sign-in back to it.
  const handoff = {
    redirectUri,
    codeChallenge: params.get('code_challenge'),
    state: params.get('state') ?? undefined,
  };
  const { redirectTo } = await post('/auth/magic-link/hand-off', { token, handoff });
  location.href = redirectTo;
} else {
  const { redirectTo } = await post('/auth/magic-link/consume', { token });
  location.href = redirectTo;
}</code></pre>
<p>앱은 <code>?code=...&amp;state=...</code>로 열리고 코드를 교환합니다.</p>
<pre data-lang='typescript title="src/auth/auth.dto"'><code>export class HandoffTokenRequestDto {
  @IsString()
  code: string;

  @IsString()
  codeVerifier: string;

  @IsOptional()
  @IsString()
  totp?: string;

  @IsOptional()
  @IsString()
  recoveryCode?: string;
}</code></pre>
<pre data-lang='typescript title="src/auth/auth.schemas"'><code>export const handoffTokenRequestSchema = z.object({
  code: z.string(),
  codeVerifier: z.string(),
  totp: z.string().optional(),
  recoveryCode: z.string().optional(),
});
export type HandoffTokenRequestDto = z.infer&lt;typeof handoffTokenRequestSchema&gt;;</code></pre>
<pre data-lang='typescript title="src/auth/tokens.controller"'><code>import { HandoffService, TokenService } from '@nestjs/authentication';
// ...
constructor(
  // ...
  private readonly handoffService: HandoffService,
) {}

// The mobile app: the code it was opened with, the verifier it kept, and the second factor.
@Post('handoff')
@HttpCode(200)
async handoff(@Body() body: HandoffTokenRequestDto) {
  const tokens = await this.handoffService.exchange(body.code, body.codeVerifier, {
    secondFactor: { code: body.totp, recoveryCode: body.recoveryCode },
  });
  if (!tokens) {
    throw new UnauthorizedException('Invalid or expired code');
  }
  return tokens;
}</code></pre>
<p>앱의 측면에, verifier는 base64url에 32 임의 바이트이며, 도전은 base64url SHA-256 해시의 텍스트입니다. API는 다른 종류의 도전이 없습니다.</p>
<pre data-lang="typescript"><code>const base64url = (bytes: ArrayBuffer | Uint8Array) =&gt;
  btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\\+/g, '-').replace(/\\//g, '_').replace(/=+$/, '');

const codeVerifier = base64url(crypto.getRandomValues(new Uint8Array(32)));
const codeChallenge = base64url(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(codeVerifier)));

await post('/auth/magic-link', {
  email,
  handoff: { redirectUri: 'https://app.example.com/signed-in', codeChallenge, state },
});</code></pre>
<ul>
<li><strong>콜백 URL은 정확히 나열되어야 합니다.</strong> <code>handoff.redirectUris</code> 중 하나가 아닌 <code>redirectUri</code>은 문자의 문자, 400을 얻을 때 애플리케이션 요청과 다시 페이지 게시물, 링크가보고되기 전에. 접두사나 와일드카드가 없고, 포트 수를 갖지 않아, 명령줄 도구는 고정된 것을 듣습니다.</li>
<li><strong>앱에 대한 링크는 쿠키 세션이 될 수 없으며 다른 방법 라운드가 될 수 있습니다.</strong> 콜백 URL, 도전 및 상태와 함께 토큰에 저장되므로 <code>handOff()</code>은 앱이 묻어있는 값과 <code>consume()</code>를 찾을 수 없습니다. 페이지는 다른 곳에서 코드를 보낼 수 없으며 두 가지 중 잘못된 것을 호출하지 않습니다.</li>
<li><strong>이 링크는 브라우저에서 열립니다.</strong> 거래 쿠키가 없습니다. 메일은 고객이 그것을 읽는 곳을 열고 앱의 정선자는 요청한 앱에 서명을 관리하는 것입니다.</li>
<li><strong>코드는 verifier없이 아무것도 가치가있다.</strong> <code>exchange()</code>은 정자를 해고 서명을 시작으로 도전합니다. 다른 정류기와 함께 제시된 코드는 사라지므로, 누구든지 그것을 위해 만들어진 앱이 아니고, 한 번에 한 번에 코드가 토큰을 선물했습니다.</li>
<li><strong>두 번째 요소는 동일한 요청에 따라 이동합니다.</strong> 정통자가있는 고객을 위해 <code>totp</code>없이 교환은 <code>mfa_required</code>로 401을 얻고 동일한 코드는 다시 한 번 작동합니다. 코드는 5 분 (<code>handoff.ttl</code>), 그것을 입력하는 긴 지속됩니다.</li>
<li><strong>아무도 교환 할 때까지 서명됩니다.</strong> <code>handOff()</code>은 세션을 생성하고 쿠키를 설정하지 않습니다. <code>sign-in</code> 이벤트는 <code>magic-link</code>과 <code>exchange()</code>에서 <code>method</code>로 제공되며, 거부된 교환은 <code>unknown</code>, <code>expired</code> 또는 <code>verifier</code>로 <code>handoff-refused</code> 이벤트입니다.</li>
</ul>
<p>PKCE는 앱이 자체를 시작한다는 서명을 보호합니다. 링크에 대해 다른 사람이 요청할 때 도움이되지 않습니다. 고객의 주소에 대한 링크를 요청하면, 고객이 링크가 열리면 콜백 URL은 코드를 수신하는 것을 결정합니다. <code>redirectUris</code>의 중요 사항이 무엇인지. 앱이 앱에 도달하는 <code>https:</code> 링크는 앱에만 적용됩니다. <code>com.example.app:/signed-in</code>와 같은 자신만의 계획은 장치에서 앱에 등록할 수 있으며, 명령줄 도구의 <code>http://127.0.0.1:8123/callback</code>와 같은 루프백 주소는 어느 프로세스가 거기들을 듣고 응답합니다. 둘 다 받아들여집니다; 다른 곳에 보통 <code>http:</code>, 파편 및 <code>javascript:</code>와 같은 계획은 시작에 실패합니다.</p>
<p><a href="#/security/authentication#add-a-sign-in-code-to-the-magic-link-email">magicLink.code</a> 설정뿐만 아니라 동일한 이메일은 코드를 운반하고, 오히려 앱에 입력하는 고객은 대신: 링크와 코드를 여전히 서로 지출.</p>
<p><code>HandoffService</code>은 마법의 링크에 묶지 않습니다. <code>start(userId, handoff)</code>는 시스템 브라우저의 페이지에 입력된 비밀번호와 같은 첫번째 인자를 확인한 사용자의 코드를 만들고, 콜백 URL을 반환하여 브라우저를 보내도록 합니다. <code>check(handoff)</code>는 시작하기 전에 고객이 전송한 것을 검증합니다.</p>
<p>Handoff 코드는 저장을 할 때까지 메모리에서 라이브, <code>handoffs</code> 계약에 의해 유지, 뿐만 아니라 <code>handoff</code> 필요 구성 애플리케이션. 데이터베이스에서 세션과 토큰을 유지하면 테이블을 추가하십시오. <a href="#/security/authentication#keep-sessions-and-tokens-in-your-database">↗ keep sessions and tokens in your database</a></p>
<pre data-lang='typescript title="src/database/schema.ts"'><code>// Sign-ins being handed to a token client, by the SHA-256 of the code.
export const handoffs = pgTable(
  'handoffs',
  {
    id: text('id').primaryKey(),
    userId: text('user_id').notNull(),
    codeChallenge: text('code_challenge').notNull(),
    method: text('method'),
    createdAt: at('created_at').notNull(),
    expiresAt: at('expires_at').notNull(),
  },
  (table) =&gt; [index('handoffs_expires_at_idx').on(table.expiresAt)],
);</code></pre>
<p>그런 다음 <code>HandoffStore</code>을 저장에서 구현하고 다른 계약 옆에 <code>handoffs</code>로 등록하십시오.</p>
<pre data-lang='typescript title="src/auth/drizzle-authentication.store"'><code>import { type HandoffRecord, type HandoffStore } from '@nestjs/authentication';
import { handoffs } from '../database/schema.js';
// ...
async saveHandoff(record: HandoffRecord): Promise&lt;void&gt; {
  await this.db.insert(handoffs).values(record);
  await this.trim(handoffs, record.createdAt);
}

// Reads without taking: an exchange that lacks its second factor leaves the code for the next request.
async getHandoff(id: string): Promise&lt;HandoffRecord | undefined&gt; {
  const [row] = await this.db.select().from(handoffs).where(eq(handoffs.id, id));
  return row &amp;&amp; withoutNulls(row);
}

async consumeHandoff(id: string): Promise&lt;HandoffRecord | undefined&gt; {
  // DELETE ... RETURNING: of two requests with the same code, one gets the row.
  const [row] = await this.db.delete(handoffs).where(eq(handoffs.id, id)).returning();
  return row &amp;&amp; withoutNulls(row);
}</code></pre>
<p><code>typeof handoffs</code>을 테이블 <code>trim()</code>에 추가하십시오. TypeORM과 함께, 세는 <code>insert()</code>, <code>findOneBy()</code> 및 <code>DELETE ... RETURNING</code>와 <code>consumeMagicLink()</code>입니다. 계약 스위트는 <code>magicLinkCodes</code>과 같은 목록이 될 때 <code>handoffs</code> 계약 만 확인합니다 : <code>emptyStore()</code>에서 <code>handoffs</code>로 저장을 반환하고, 테이블을 truncates로 추가하고 계약 이름을 추가합니다.</p>
<h2 id="let-customers-manage-their-sessions">고객이 세션을 관리 할 수 있도록</h2>
<p>세션은 서버에서 라이브하므로 고객이 서명하고 그 세션의 끝을 볼 수 있습니다. 그 세션을 알리기 위해, 각 브라우저를 기록합니다. <code>session.metadata</code>은 고객이 로그인할 때마다 Google과 함께 암호, 그리고 마법의 링크와 함께, 그리고 그 반환은 새로운 세션으로 저장됩니다:</p>
<pre data-lang='typescript title="src/app.module"'><code>AuthenticationModule.forRootAsync({
  useFactory: () =&gt; ({
    session: {
      absoluteTtl: '14d', // signed out after 14 days, however active
      idleTtl: '3d', // or after 3 days without a request
      // Stored with every new session, whichever way the customer signed in.
      metadata: (request) =&gt; ({ userAgent: request.headers['user-agent'] }),
    },
    // ...
  }),
}),</code></pre>
<p>그런 다음 세션을 나열하고 종료하십시오.</p>
<pre data-lang='typescript title="src/auth/sessions.controller"'><code>import { Controller, Delete, Get, HttpCode, NotFoundException, Param, Post, UnauthorizedException } from '@nestjs/common';
import {
  CurrentSession,
  CurrentUser,
  Public,
  SessionService,
  SignInService,
  type SessionRecord,
} from '@nestjs/authentication';

@Controller('auth')
export class SessionsController {
  constructor(
    private readonly sessionService: SessionService,
    private readonly signInService: SignInService,
  ) {}

  @Get('sessions')
  async list(@CurrentUser('id') userId: string, @CurrentSession() current: SessionRecord) {
    const sessions = await this.sessionService.list(userId);
    return sessions.map(({ id, createdAt, lastActiveAt, metadata }) =&gt; ({
      id,
      createdAt,
      lastActiveAt,
      userAgent: metadata?.userAgent ?? null,
      current: id === current.id,
    }));
  }

  // revoke() only ends a session of this user: another customer's id is a 404.
  @Delete('sessions/:id')
  @HttpCode(204)
  async revoke(@CurrentUser('id') userId: string, @Param('id') id: string) {
    if (!(await this.sessionService.revoke(id, { userId }))) {
      throw new NotFoundException();
    }
  }

  // Public, so that a session still waiting for its second factor can sign
  // out too. signOut() ends the session in this browser's cookie.
  @Public()
  @Post('sign-out')
  @HttpCode(204)
  async signOut() {
    if (!(await this.signInService.signOut())) {
      throw new UnauthorizedException(); // no session cookie, e.g. a bearer token
    }
  }

  @Post('sign-out-everywhere')
  @HttpCode(204)
  async signOutEverywhere(@CurrentUser('id') userId: string) {
    await this.signInService.signOutEverywhere(userId);
  }
}</code></pre>
<ul>
<li>세션 에이즈는 쿠키 토큰의 SHA-256 해시입니다. 쿠키가 하나에서 파생되지 않기 때문에, 그 소유자에게 그들이 안전하다고 표시하십시오. <code>revoke()</code>은 사용자뿐만 아니라 ID를 취하며, 그에 속한 세션 만 종료되므로 URL에서 ID는 다른 고객의 세션을 종료할 수 없습니다.</li>
<li><code>sign-out</code>는 <code>@Public()</code>, <code>verify</code>와 같은 두 가지 요인 인증, 그래서 두 번째 요소를 완료하지 않는 고객은 여전히 서명 할 수 있습니다. <code>signOut()</code>는 이 브라우저의 쿠키에 세션을 종료하고 쿠키를 삭제합니다. 세션이 없으면 <code>false</code>를 반환하고, 경로 답변 401 : 곰 꾼 토큰은 여기에 아무것도 표시하지 않습니다. <a href="#/security/authentication#add-two-factor-authentication">↗ two-factor authentication</a></li>
<li><code>signOutEverywhere()</code>은 모든 세션을 종료하고 애플리케이션이 그 문제를 발생했을 때, 모든 사용자의 토큰을 새로 고침하고,이 브라우저의 쿠키를 삭제합니다. 이미 발행된 토큰은 만료될 때까지 유효합니다. 이는 15분만 지속되는 이유입니다.</li>
</ul>
<p>모바일 앱은 새로 고침 토큰을 수정하여 하나의 장치에서 표지판을 나타냅니다. <code>TokensController</code> 경로 추가. <code>TokenService.revoke()</code>는 토큰의 가족을 종료합니다. 토큰, 사전 알림 및 그 성공자 :</p>
<pre data-lang='typescript title="src/auth/tokens.controller"'><code>// Signs the mobile app out on this device. Unknown tokens get the same
// answer, as in RFC 7009.
@Post('revoke')
@HttpCode(204)
async revoke(@Body('refreshToken') refreshToken: string) {
  await this.tokenService.revoke(refreshToken);
}</code></pre>
<p>컨트롤러를 등록하십시오. 이 튜토리얼의 모든 자격 프로바이더와 핸들러와 함께 완료된 모듈입니다.</p>
<pre data-lang='typescript title="src/auth/auth.module"'><code>import { Module } from '@nestjs/common';
import { UsersModule } from '../users/users.module.js';
import { AccountLinker } from './account-linker.js';
import { AuthController } from './auth.controller.js';
import { CredentialsService } from './credentials.service.js';
import { EmailVerificationController } from './email-verification.controller.js';
import { EmailVerificationMailer } from './email-verification.mailer.js';
import { JwtAuth } from './jwt-auth.provider.js';
import { MagicLinkController } from './magic-link.controller.js';
import { MagicLinkMailer } from './magic-link.mailer.js';
import { MfaController } from './mfa.controller.js';
import { OidcController } from './oidc.controller.js';
import { PasswordResetController } from './password-reset.controller.js';
import { PasswordResetMailer } from './password-reset.mailer.js';
import { SessionAuth } from './session-auth.provider.js';
import { SessionsController } from './sessions.controller.js';
import { TokensController } from './tokens.controller.js';

@Module({
  imports: [UsersModule],
  controllers: [
    AuthController,
    EmailVerificationController,
    PasswordResetController,
    TokensController,
    MfaController,
    OidcController,
    MagicLinkController,
    SessionsController,
  ],
  providers: [
    SessionAuth,
    JwtAuth,
    CredentialsService,
    EmailVerificationMailer,
    PasswordResetMailer,
    AccountLinker,
    MagicLinkMailer,
  ],
})
export class AuthModule {}</code></pre>
<p>특정한 변경 사항이 있을 때, 예를 들어, 비밀번호 변경 후 또는 고객이 직원이 되는 경우: <code>SignInService.rotateSession()</code>는 이 브라우저의 세션을 새로운 ID로 제공하고, 새로운 쿠키를 설정한다. 브라우저가 세션이 없거나 그 의미가 없는 경우, <code>null</code>을 해결하고, 비밀번호 재설정 또는 그 반대 요청을 먼저 회전시킬 수 없습니다.</p>
<h2 id="rate-limit-sign-in">Rate-limit sign-in</h2>
<p><code>@nestjs/authentication</code>은 제한이 없습니다. <code>@nestjs/throttler</code>의 작업이며 별도의 패키지가 있습니다.</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/throttler</code></pre>
<p>IP 주소 당 한도는 간판에 너무 조악합니다. 동일한 네트워크 주소 뒤에 고객은 그것을 공유합니다, 그래서 1개의 <code>account</code>에 추측에서 1개의 클라이언트를 멈출 만큼 낮을 수 없습니다. 두 개의 throttler 정의를 사용합니다. 각 요청은 둘 다에 대해 계산합니다. <code>default</code>은 IP 주소 당 계산, 모든 경로. <code>account</code>는 이메일과 IP 주소 당 계산, 요청 신체는 <code>account</code>를 명명: <a href="#/security/rate-limiting#multiple-throttler-definitions">↗ throttler definitions</a></p>
<pre data-lang='typescript title="src/auth/account-email.ts"'><code>/** The address the request body names, trimmed, lowercased and in Unicode NFC, or \`''\`. */
export function accountEmail(req: { body?: { email?: unknown } }): string {
  const email = req.body?.email;
  return typeof email === 'string' ? email.trim().normalize('NFC').toLowerCase() : '';
}</code></pre>
<p><code>ThrottlerModule</code>을 정의와 <code>ThrottlerGuard</code>를 글로벌 가드로 등록하십시오.</p>
<pre data-lang='typescript title="src/app.module"'><code>import { APP_GUARD, APP_PIPE } from '@nestjs/core';
import { ThrottlerGuard, ThrottlerModule, minutes, normalizeIp } from '@nestjs/throttler';
import { accountEmail } from './auth/account-email.js';
// ...

@Module({
  imports: [
    ThrottlerModule.forRoot([
      // Per IP address, on every route: 100 requests a minute.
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
    // ...
  ],
  providers: [
    { provide: APP_PIPE, useValue: new ValidationPipe({ whitelist: true }) },
    { provide: APP_GUARD, useClass: ThrottlerGuard },
  ],
})
export class AppModule {}</code></pre>
<p>가드가 유효성 검사 전에 실행되므로 <code>accountEmail()</code>는 <code>email</code>가 문자열입니다. <code>normalizeIp()</code> 그룹 IPv6 주소는 <code>/64</code> 접두사에 의해, 스로틀러의 자신의 추적기 역할을하므로 클라이언트는 하위넷의 모든 주소에 대한 새로운 카운터를 얻을 수 없습니다.</p>
<p>감시는 루트 단위에 등록되어 있으므로 인증 감시 전에 실행됩니다. Global guards는 모듈 순서에서 실행되며, 루트 모듈은 먼저 온다. 즉, 401로 거부되는 한도에 대한 추측 된 곰기 토큰은 제한에 대해 계산합니다.</p>
<p>마지막으로, 암호를 확인하거나 이메일을 보내 경로에 제한을 조입니다. 각 <code>@Throttle()</code> 경로 당 카운트, 그리고 두 제한을 설정: IP 주소 당, 계정 당:</p>
<pre data-lang='typescript title="src/auth/auth.controller"'><code>@Throttle({
  default: { limit: 30, ttl: minutes(15) },
  account: { limit: 5, ttl: minutes(15) },
})
@Post('sign-in')
// ...

@SkipThrottle({ account: true })
@Throttle({ default: { limit: 10, ttl: hours(1) } })
@Post('sign-up')</code></pre>
<pre data-lang='typescript title="src/auth/tokens.controller"'><code>@Throttle({
  default: { limit: 30, ttl: minutes(15) },
  account: { limit: 5, ttl: minutes(15) },
})
@Post()</code></pre>
<pre data-lang='typescript title="src/auth/magic-link.controller"'><code>@Throttle({
  default: { limit: 10, ttl: minutes(15) },
  account: { limit: 3, ttl: minutes(15) },
})
@Post()</code></pre>
<pre data-lang='typescript title="src/auth/password-reset.controller"'><code>import { accountEmail } from './account-email.js';
// ...

@Throttle({
  default: { limit: 10, ttl: minutes(15) },
  // Per address, from any IP address.
  account: { limit: 3, ttl: minutes(15), getTracker: accountEmail },
})
@Post('forgot')</code></pre>
<p><code>Throttle</code>, <code>SkipThrottle</code>, <code>minutes</code> 및 <code>hours</code>는 <code>@nestjs/throttler</code>에서 가져오기됩니다. IP 주소 당 제한은 사무실과 이동 통신사가 한 주소 뒤에 많은 고객을 뒀기 때문에 판단 통화입니다. <code>account</code> 제한은 요청 신체가 <code>email</code>을 가지고있는 모든 경로에 적용되며, 경로가 자체를 설정하지 않는 한 15 <code>minutes</code> 당 5 요청에서 <code>@SkipThrottle({ account: true })</code>은 경로를 나타냅니다.</p>
<ul>
<li><code>forgot</code>는 IP 주소가 있는 주소 당 조사, 그래서 아무도 1개의 IP 주소 또는 많은에서 리셋 연결,로 고객의 inbox를 채울 수 없습니다. 그 한계를 이용하는 누군가는 고객의 자신의 요구를 연기합니다: 그들이 일으키는 연결은 고객에 갔다, 그들 중 그들 중 어떤 일.</li>
<li>마법 링크 요청은 이메일을 유지하고 IP 주소는 함께. 링크는 그것을 요청한 브라우저에서만 작동합니다. 따라서 주소 당 한도는 누구나 자신의 브라우저에서 고객의 링크를 사용 하 고 로그인에서 고객을 유지.</li>
<li>로그인은 새 주소로 매번 이름을 입력하므로 <code>account</code> 제한을 건너 IP 주소 당 제한이 작동합니다. 다른 고객은 암호가 서명 업 규칙을 몇 번 거부 할 수 없습니다.</li>
</ul>
<p>두 개의 요소 코드는 자신의 스로틀이 필요하지 않습니다 : 패키지는 5 개의 실패 후 계정의 코드를 잠금, 어떤 IP 주소, 경로 또는 운송. Neither는 <code>POST /auth/password/reset</code> : 추측 된 토큰은 한 번의 조회수를 요하고 2^256이 있습니다.</p>
<blockquote>
<p>로드밸런서 또는 역 프록시 뒤에 <strong>Hint</strong>, 모든 요청은 프록시에서 온 것 같다. throttler의 <a href="#/security/rate-limiting#proxies">Proxies</a> 섹션에 설명 된대로 <code>trust proxy</code>을 사용하므로 추적기는 클라이언트 주소를 볼 수 있습니다.</p>
</blockquote>
<h2 id="keep-sessions-and-tokens-in-your-database">데이터베이스에서 세션 및 토큰을 유지</h2>
<p>모든 패키지 매장은 지금까지 기억에 남았습니다. 세션, 새로 고침 토큰, 인증 및 복구 코드, 그리고 보류 링크 및 로그인. 다시 시작에 손실되고 API의 두 번째 인스턴스는 그것을 볼 수 없습니다. 패키지는 데이터베이스 자체에 대해 이야기하지 않습니다. 그것은 6 개의 인터페이스, <code>SessionStore</code>, <code>RefreshTokenStore</code>, <code>MfaStore</code>, <code>MagicLinkStore</code>, <code>OidcStateStore</code> 및 <code>EmailTokenStore</code>로 저장하는 것을 설명하고, 애플리케이션은 이미 데이터베이스 액세스로 구현 한 다음 구현을 등록합니다.</p>
<p>이 단계는 두 번 구현하는 것을 보여줍니다, 두 ORMs 가족 튜토리얼 사용: 처음에 드리 즐, 자습서의 경로, 그리고 그 다음, "With TypeORM" 단계의 끝에, ORM은 TypeORM 애플리케이션에 대한 동일한 저장소. 두 가지 중 하나를 가져 가라.</p>
<p>저장소는 PostgreSQL을 사용하여 Drizzle을 통해 <a href="#/data/drizzle">@nestjs/drizzle</a>, 이 단계는 이미 애플리케이션을 가정합니다. <code>DrizzleModule</code>는 데이터베이스의 URL에서 <code>pg</code> 풀을 열고 Drizzle 데이터베이스를 제공하고, 애플리케이션이 종료되면 풀을 닫습니다. 패키지가 여전히 비행에 완료 한 후 (예를 들어, 다시 연결). <code>.env</code>에 URL을 추가하고 <code>AppModule</code>에 모듈을 등록하십시오.</p>
<pre data-lang="bash"><code>DATABASE_URL=postgres://localhost:5432/store</code></pre>
<pre data-lang='typescript title="src/app.module"'><code>import { DrizzleModule } from '@nestjs/drizzle';
import { drizzle } from 'drizzle-orm/node-postgres';
// ...
@Module({
  imports: [
    // The Drizzle database, on a pg pool the module closes when the application shuts down.
    DrizzleModule.forRootAsync({
      useFactory: () =&gt; ({ drizzle, connection: process.env.DATABASE_URL! }),
    }),
    // ...
  ],
})
export class AppModule {}</code></pre>
<p>테이블을 시작하십시오. 그들은 애플리케이션의 스키마에 일반 드리 즐 테이블, 다음으로 :</p>
<pre data-lang='typescript title="src/database/schema.ts"'><code>// The store's Drizzle tables. drizzle-kit generates the migrations from this file.
import { boolean, index, integer, jsonb, pgTable, primaryKey, text, timestamp } from 'drizzle-orm/pg-core';

const at = (name: string) =&gt; timestamp(name, { withTimezone: true, mode: 'date' });

// Authentication state: what DrizzleAuthenticationStore (src/auth) keeps for @nestjs/authentication.
// Tokens, links and sessions are stored by their SHA-256; TOTP secrets arrive encrypted.

export const sessions = pgTable(
  'sessions',
  {
    id: text('id').primaryKey(),
    userId: text('user_id').notNull(),
    createdAt: at('created_at').notNull(),
    expiresAt: at('expires_at').notNull(),
    lastActiveAt: at('last_active_at').notNull(),
    mfa: text('mfa', { enum: ['pending', 'verified'] }),
    metadata: jsonb('metadata').$type&lt;Record&lt;string, unknown&gt;&gt;(),
  },
  (table) =&gt; [
    index('sessions_user_id_idx').on(table.userId),
    index('sessions_expires_at_idx').on(table.expiresAt),
  ],
);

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
    // A family is revoked when any of its tokens is: that covers a successor saved after the revocation.
    revoked: boolean('revoked').notNull().default(false),
    claims: jsonb('claims').$type&lt;Record&lt;string, unknown&gt;&gt;(),
  },
  (table) =&gt; [
    index('refresh_tokens_family_id_idx').on(table.familyId),
    index('refresh_tokens_user_id_idx').on(table.userId),
    index('refresh_tokens_family_expires_at_idx').on(table.familyExpiresAt),
  ],
);

export const mfaAuthenticators = pgTable('mfa_authenticators', {
  userId: text('user_id').primaryKey(),
  secret: text('secret').notNull(),
  confirmed: boolean('confirmed').notNull(),
  pendingSecret: text('pending_secret'),
  lastUsedStep: integer('last_used_step'),
});

export const mfaRecoveryCodes = pgTable(
  'mfa_recovery_codes',
  {
    userId: text('user_id').notNull(),
    codeHash: text('code_hash').notNull(),
  },
  (table) =&gt; [primaryKey({ columns: [table.userId, table.codeHash] })],
);

export const mfaFailures = pgTable(
  'mfa_failures',
  {
    id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
    userId: text('user_id').notNull(),
    failedAt: at('failed_at').notNull(),
  },
  (table) =&gt; [
    index('mfa_failures_user_id_failed_at_idx').on(table.userId, table.failedAt),
    index('mfa_failures_failed_at_idx').on(table.failedAt),
  ],
);

export const magicLinks = pgTable(
  'magic_links',
  {
    id: text('id').primaryKey(),
    email: text('email').notNull(),
    createdAt: at('created_at').notNull(),
    expiresAt: at('expires_at').notNull(),
    redirectTo: text('redirect_to'),
  },
  (table) =&gt; [index('magic_links_expires_at_idx').on(table.expiresAt)],
);

export const oidcLogins = pgTable(
  'oidc_logins',
  {
    state: text('state').primaryKey(),
    provider: text('provider').notNull(),
    codeVerifier: text('code_verifier').notNull(),
    nonce: text('nonce'),
    redirectTo: text('redirect_to'),
    // Set for "connect your Google account" from a signed-in session.
    linkUserId: text('link_user_id'),
    linkSessionId: text('link_session_id'),
    createdAt: at('created_at').notNull(),
    expiresAt: at('expires_at').notNull(),
  },
  (table) =&gt; [index('oidc_logins_expires_at_idx').on(table.expiresAt)],
);

export const emailTokens = pgTable(
  'email_tokens',
  {
    id: text('id').primaryKey(),
    purpose: text('purpose', { enum: ['password-reset', 'email-verification'] }).notNull(),
    userId: text('user_id').notNull(),
    email: text('email').notNull(),
    fingerprint: text('fingerprint'),
    createdAt: at('created_at').notNull(),
    expiresAt: at('expires_at').notNull(),
  },
  (table) =&gt; [
    index('email_tokens_user_id_purpose_idx').on(table.userId, table.purpose),
    index('email_tokens_expires_at_idx').on(table.expiresAt),
  ],
);</code></pre>
<ul>
<li>세션, 토큰 및 링크는 쿠키 및 이메일의 값의 SHA-256 해시로 저장되며 TOTP 비밀은 키 (두 요인 인증을 참조하십시오)로 암호화되며 복구 코드는 암호화로 해시됩니다. 이 테이블에 아무것도 재생할 수 있습니다. <a href="#/security/authentication#add-two-factor-authentication">↗ two-factor authentication</a></li>
<li><code>revoked</code>은 각 리프레시 토큰에 오히려 가족의 테이블보다: <code>revoked</code>의 가족은 토큰의 어떤 경우. 재발송 후 토큰을 저장하고, 새로 고침하여 레이스를 잃었습니다.</li>
</ul>
<p>schema에서 마이그레이션을 생성하고, 적용:</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --name=authentication
No config path provided, using default 'drizzle.config.ts'
Reading config file '/store/drizzle.config.ts'
8 tables
email_tokens 7 columns 2 indexes 0 fks
magic_links 5 columns 1 indexes 0 fks
mfa_authenticators 5 columns 0 indexes 0 fks
mfa_failures 3 columns 2 indexes 0 fks
mfa_recovery_codes 2 columns 0 indexes 0 fks
oidc_logins 9 columns 1 indexes 0 fks
refresh_tokens 9 columns 3 indexes 0 fks
sessions 7 columns 2 indexes 0 fks

[✓] Your SQL migration file ➜ drizzle/0000_authentication.sql 🚀
$ npx drizzle-kit migrate
No config path provided, using default 'drizzle.config.ts'
Reading config file '/store/drizzle.config.ts'
Using 'pg' driver for database querying
[✓] migrations applied successfully!</code></pre>
<p>지금 가게. 그것은 다른 어떤 프로바이더입니다: 그것은 Drizzle 데이타베이스를 주입하고, Drizzle의 쿼리 빌더와 6개의 인터페이스를 구현하고, 그것의 constructor에서 포장의 <code>AuthenticationStorage</code>로 자체를 등록합니다:</p>
<pre data-lang='typescript title="src/auth/drizzle-authentication.store"'><code>import { Injectable } from '@nestjs/common';
import {
  AuthenticationStorage,
  type EmailTokenPurpose,
  type EmailTokenRecord,
  type EmailTokenStore,
  type MagicLinkRecord,
  type MagicLinkStore,
  type MfaStore,
  type OidcStateStore,
  type OidcTransaction,
  type RefreshTokenRecord,
  type RefreshTokenStore,
  type SessionRecord,
  type SessionStore,
  type TotpRecord,
} from '@nestjs/authentication';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, desc, eq, gt, inArray, isNull, lt, lte, or, sql, type SQL } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import {
  emailTokens,
  magicLinks,
  mfaAuthenticators,
  mfaFailures,
  mfaRecoveryCodes,
  oidcLogins,
  refreshTokens,
  sessions,
} from '../database/schema.js';

/**
 * Keeps sessions, refresh tokens, authenticators and pending links in
 * PostgreSQL, through Drizzle. Every method that decides whether something
 * works once is a single conditional statement, so the guarantees hold with
 * any number of API instances.
 */
@Injectable()
export class DrizzleAuthenticationStore
  implements SessionStore, RefreshTokenStore, MfaStore, MagicLinkStore, OidcStateStore, EmailTokenStore
{
  /** Pending links and logins kept per table: anyone can create them. */
  protected readonly maxPending: number = 100_000;

  constructor(
    @InjectDrizzle() private readonly db: NodePgDatabase,
    storage: AuthenticationStorage,
  ) {
    storage.registerSource({
      sessions: this,
      refreshTokens: this,
      mfa: this,
      magicLinks: this,
      oidcStates: this,
      emailTokens: this,
    });
  }

  // Sessions

  async getSession(id: string): Promise&lt;SessionRecord | undefined&gt; {
    const [row] = await this.db.select().from(sessions).where(eq(sessions.id, id));
    return row &amp;&amp; withoutNulls(row);
  }

  async createSession(record: SessionRecord): Promise&lt;void&gt; {
    await this.db.insert(sessions).values(record);
    await this.db.delete(sessions).where(lte(sessions.expiresAt, record.createdAt));
  }

  async touchSession(id: string, lastActiveAt: Date): Promise&lt;void&gt; {
    // Conditional: a session deleted by a sign-out stays deleted.
    await this.db
      .update(sessions)
      .set({ lastActiveAt })
      .where(and(eq(sessions.id, id), lt(sessions.lastActiveAt, lastActiveAt)));
  }

  // Whether this call deleted it: of two rotations of a session, or a rotation and a sign-out, one wins.
  async deleteSession(id: string): Promise&lt;boolean&gt; {
    const deleted = await this.db.delete(sessions).where(eq(sessions.id, id)).returning({ id: sessions.id });
    return deleted.length &gt; 0;
  }

  async listUserSessions(userId: string): Promise&lt;SessionRecord[]&gt; {
    const rows = await this.db.select().from(sessions).where(eq(sessions.userId, userId));
    return rows.map(withoutNulls);
  }

  async deleteUserSessions(userId: string): Promise&lt;void&gt; {
    await this.db.delete(sessions).where(eq(sessions.userId, userId));
  }

  // Refresh tokens

  async getRefreshToken(id: string): Promise&lt;RefreshTokenRecord | undefined&gt; {
    const [row] = await this.db.select().from(refreshTokens).where(eq(refreshTokens.id, id));
    if (!row) {
      return undefined;
    }
    const { revoked: _, ...token } = row;
    return withoutNulls(token);
  }

  async saveRefreshToken(record: RefreshTokenRecord): Promise&lt;void&gt; {
    await this.db.insert(refreshTokens).values(record);
    // Locked in id order, like the revocations: otherwise revoking an expired family, which
    // this deletes, can deadlock with it.
    const expired = this.db
      .select({ id: refreshTokens.id })
      .from(refreshTokens)
      .where(lte(refreshTokens.familyExpiresAt, record.createdAt))
      .orderBy(refreshTokens.id)
      .for('update');
    await this.db.delete(refreshTokens).where(inArray(refreshTokens.id, expired));
  }

  async markRefreshTokenUsed(id: string, at: Date): Promise&lt;boolean&gt; {
    // Conditional: of two refreshes with the same token, one updates the row.
    const updated = await this.db
      .update(refreshTokens)
      .set({ usedAt: at })
      .where(and(eq(refreshTokens.id, id), isNull(refreshTokens.usedAt)))
      .returning({ id: refreshTokens.id });
    return updated.length === 1;
  }

  async revokeRefreshTokenFamily(familyId: string): Promise&lt;void&gt; {
    await this.revokeRefreshTokens(eq(refreshTokens.familyId, familyId));
  }

  async isRefreshTokenFamilyRevoked(familyId: string): Promise&lt;boolean&gt; {
    const revoked = await this.db
      .select({ id: refreshTokens.id })
      .from(refreshTokens)
      .where(and(eq(refreshTokens.familyId, familyId), eq(refreshTokens.revoked, true)))
      .limit(1);
    return revoked.length &gt; 0;
  }

  async revokeUserRefreshTokens(userId: string): Promise&lt;void&gt; {
    await this.revokeRefreshTokens(eq(refreshTokens.userId, userId));
  }

  /**
   * Locks the rows in id order before updating them. Parallel refreshes of a reused token each
   * revoke the family, and two multi-row UPDATEs that lock the same rows in different orders
   * deadlock: the loser would answer with a 500 instead of a 401.
   */
  private async revokeRefreshTokens(rows: SQL): Promise&lt;void&gt; {
    const locked = this.db.select({ id: refreshTokens.id }).from(refreshTokens).where(rows).orderBy(refreshTokens.id).for('update');
    await this.db.update(refreshTokens).set({ revoked: true }).where(inArray(refreshTokens.id, locked));
  }

  // Authenticators, recovery codes and failed attempts

  async getTotp(userId: string): Promise&lt;TotpRecord | undefined&gt; {
    const [row] = await this.db.select().from(mfaAuthenticators).where(eq(mfaAuthenticators.userId, userId));
    if (!row) {
      return undefined;
    }
    const { userId: _, ...totp } = row;
    return withoutNulls(totp);
  }

  async saveTotp(userId: string, record: TotpRecord | null): Promise&lt;void&gt; {
    if (!record) {
      await this.db.delete(mfaAuthenticators).where(eq(mfaAuthenticators.userId, userId));
      return;
    }
    const values = { secret: record.secret, confirmed: record.confirmed, pendingSecret: record.pendingSecret ?? null };
    await this.db
      .insert(mfaAuthenticators)
      .values({ userId, ...values, lastUsedStep: record.lastUsedStep })
      .onConflictDoUpdate({
        target: mfaAuthenticators.userId,
        // Never lower the claimed step: the record may have been read before a claim.
        set: { ...values, lastUsedStep: sql\`greatest(\${mfaAuthenticators.lastUsedStep}, excluded.last_used_step)\` },
      });
  }

  async claimTotpStep(userId: string, step: number): Promise&lt;boolean&gt; {
    // Conditional: a code's time step is accepted once.
    const claimed = await this.db
      .update(mfaAuthenticators)
      .set({ lastUsedStep: step })
      .where(
        and(
          eq(mfaAuthenticators.userId, userId),
          or(isNull(mfaAuthenticators.lastUsedStep), lt(mfaAuthenticators.lastUsedStep, step)),
        ),
      )
      .returning({ userId: mfaAuthenticators.userId });
    return claimed.length === 1;
  }

  async saveRecoveryCodes(userId: string, hashes: string[]): Promise&lt;void&gt; {
    await this.db.transaction(async (tx) =&gt; {
      await tx.delete(mfaRecoveryCodes).where(eq(mfaRecoveryCodes.userId, userId));
      if (hashes.length &gt; 0) {
        await tx.insert(mfaRecoveryCodes).values([...new Set(hashes)].map((codeHash) =&gt; ({ userId, codeHash })));
      }
    });
  }

  async consumeRecoveryCode(userId: string, hash: string): Promise&lt;boolean&gt; {
    // Conditional: of two requests with the same code, one deletes the row.
    const consumed = await this.db
      .delete(mfaRecoveryCodes)
      .where(and(eq(mfaRecoveryCodes.userId, userId), eq(mfaRecoveryCodes.codeHash, hash)))
      .returning({ userId: mfaRecoveryCodes.userId });
    return consumed.length === 1;
  }

  countRecoveryCodes(userId: string): Promise&lt;number&gt; {
    return this.db.$count(mfaRecoveryCodes, eq(mfaRecoveryCodes.userId, userId));
  }

  async recordMfaFailure(userId: string, windowMs: number, now: number): Promise&lt;number&gt; {
    // Insert, then count, each committed on its own (no transaction): every attempt
    // counts itself and all those recorded before it.
    await this.db.insert(mfaFailures).values({ userId, failedAt: new Date(now) });
    const failures = await this.countMfaFailures(userId, windowMs, now);
    await this.db.delete(mfaFailures).where(lte(mfaFailures.failedAt, new Date(now - windowMs)));
    return failures;
  }

  countMfaFailures(userId: string, windowMs: number, now: number): Promise&lt;number&gt; {
    return this.db.$count(
      mfaFailures,
      and(eq(mfaFailures.userId, userId), gt(mfaFailures.failedAt, new Date(now - windowMs))),
    );
  }

  async clearMfaFailures(userId: string): Promise&lt;void&gt; {
    await this.db.delete(mfaFailures).where(eq(mfaFailures.userId, userId));
  }

  // Magic links

  async saveMagicLink(record: MagicLinkRecord): Promise&lt;void&gt; {
    await this.db.insert(magicLinks).values(record);
    await this.trim(magicLinks, record.createdAt);
  }

  async consumeMagicLink(id: string): Promise&lt;MagicLinkRecord | undefined&gt; {
    // DELETE … RETURNING: of two requests with the same link, one gets the row.
    const [row] = await this.db.delete(magicLinks).where(eq(magicLinks.id, id)).returning();
    return row &amp;&amp; withoutNulls(row);
  }

  // Sign-ins with Google in progress

  async saveOidcState({ link, ...login }: OidcTransaction): Promise&lt;void&gt; {
    await this.db.insert(oidcLogins).values({ ...login, linkUserId: link?.userId, linkSessionId: link?.sessionId });
    await this.trim(oidcLogins, login.createdAt);
  }

  async consumeOidcState(state: string): Promise&lt;OidcTransaction | undefined&gt; {
    const [row] = await this.db.delete(oidcLogins).where(eq(oidcLogins.state, state)).returning();
    if (!row) {
      return undefined;
    }
    const { linkUserId, linkSessionId, ...login } = withoutNulls(row);
    return linkUserId &amp;&amp; linkSessionId ? { ...login, link: { userId: linkUserId, sessionId: linkSessionId } } : login;
  }

  // Password reset and email verification links

  async saveEmailToken(record: EmailTokenRecord): Promise&lt;void&gt; {
    await this.db.insert(emailTokens).values(record);
    await this.trim(emailTokens, record.createdAt);
  }

  async consumeEmailToken(id: string, purpose: EmailTokenPurpose): Promise&lt;EmailTokenRecord | undefined&gt; {
    const [row] = await this.db
      .delete(emailTokens)
      .where(and(eq(emailTokens.id, id), eq(emailTokens.purpose, purpose)))
      .returning();
    return row &amp;&amp; withoutNulls(row);
  }

  async deleteUserEmailTokens(userId: string, purpose: EmailTokenPurpose): Promise&lt;void&gt; {
    await this.db.delete(emailTokens).where(and(eq(emailTokens.userId, userId), eq(emailTokens.purpose, purpose)));
  }

  /** Deletes what expired, and past \`maxPending\`, what expires first. */
  private async trim(table: typeof magicLinks | typeof oidcLogins | typeof emailTokens, now: Date) {
    await this.db.delete(table).where(lte(table.expiresAt, now));
    const [cutoff] = await this.db
      .select({ expiresAt: table.expiresAt })
      .from(table)
      .orderBy(desc(table.expiresAt))
      .limit(1)
      .offset(this.maxPending);
    if (cutoff) {
      await this.db.delete(table).where(lte(table.expiresAt, cutoff.expiresAt));
    }
  }
}

/** A row without its NULL columns: the package's records leave optional fields out. */
type WithoutNulls&lt;T&gt; = { [K in keyof T as null extends T[K] ? never : K]: T[K] } &amp; {
  [K in keyof T as null extends T[K] ? K : never]?: Exclude&lt;T[K], null&gt;;
};

function withoutNulls&lt;T extends object&gt;(row: T): WithoutNulls&lt;T&gt; {
  return Object.fromEntries(Object.entries(row).filter(([, value]) =&gt; value !== null)) as WithoutNulls&lt;T&gt;;
}</code></pre>
<p><code>AuthModule</code>의 프로바이더에 추가, 자격 프로바이더와 핸들러와 같은. 생성기 등록은 모두 걸립니다: Nest는 처음 요청하기 전에 시작에서 프로바이더를 만듭니다.</p>
<pre data-lang='typescript title="src/auth/auth.module"'><code>import { DrizzleAuthenticationStore } from './drizzle-authentication.store.js';
// ...
providers: [
  // ...
  MagicLinkMailer,
  DrizzleAuthenticationStore,
],</code></pre>
<p>시작, 프로바이더의 사슬과 핸들러 후에, 단위는 국가 생활의 각 종류가 있는 기록합니다:</p>
<pre data-lang="bash"><code>LOG [AuthenticationModule] AuthenticationRegistry: providers SessionAuth, JwtAuth; handlers EmailVerificationMailer (emailVerification), PasswordResetMailer (passwordReset), MagicLinkMailer (magicLink), AccountLinker (oidc)
LOG [AuthenticationModule] AuthenticationStorage: DrizzleAuthenticationStore</code></pre>
<ul>
<li><strong>1개의 프로바이더 또는 몇몇.</strong> <code>registerSource()</code>은 이름에 의해 인터페이스를 취하므로, 한 클래스는 여기에서 모든 6, 또는 여러 클래스를 분할 할 수 있습니다. <code>sessions</code>을 등록하는 <code>RedisSessionStore</code>, 그리고 다른 5 등록이 클래스. 같은 이름의 두 번째 저장소는 시작시에 실패, 두 클래스를 naming.</li>
<li><strong>어떤 방법 하나 문이 있어야.</strong> 어떤 일이 한 번만 작동한다는 것을 결정하면 단일 조건부 문이 읽지 않아 서면으로 이어질 수 없습니다. <code>touchSession()</code> 업데이트는 여전히 존재하는 세션 만, 그래서 서명 아웃을 경주하는 요청은 세션을 다시 가져올 수 없습니다. <code>deleteSession()</code>는 행을 삭제 여부를 결정합니다. 따라서 한 세션의 두 개의 회전 또는 회전 및 기호 아웃, 정확히 하나의 승리. <code>markRefreshTokenUsed()</code>, <code>claimTotpStep()</code> 및 <code>consumeRecoveryCode()</code>는 줄을 변경하고, 세 <code>consume</code> 방법은 <code>DELETE … RETURNING</code>입니다. <code>saveTotp()</code>은 <code>greatest()</code>로 더 큰 시간을 유지, 한 자리는 상점은 손으로 SQL을 작성합니다. <code>recordMfaFailure()</code>는 먼저 삽입하고 두 번째를 계산하므로, 트랜잭션 밖에서 평행한 추측의 파열은 모든 낮은 수를 볼 수 없습니다. 상점 인터페이스의 각 방법은 규칙을 제공하고, 그 doc의 의견에서, 그것을 방지합니다.</li>
<li><strong>기록 활동은 제일 노력입니다.</strong> <code>touchSession()</code>이 실패하면 (잠금 시간, 읽기 전용 복제), 요청 및 서명 아웃은 여전히 성공합니다. 세션이 유지되지 않습니다, <code>lastActiveAt</code>는 이동하지 않으며, 세션은 이전 마감일에서 idle을 진행합니다. 나중에 요청 레코드 활동이 없다면. 모든 실패는 <code>session-touch-failed</code> 이벤트를 방출; 로그는 실패가 시작될 때 경고를 얻고, 아무것도 그들은 계속하고, 다음 성공적인 접촉에 그들의 조사를 가진 1개의 선.</li>
<li><strong>테이블은 경계를 갖는다.</strong> 누구나 마술 링크 또는 재설정 링크에 대해 요청할 수 있으므로 각 저장 삭제가 만료되고, 테이블에서 100,000의 종료 행을 과거에, 어떤 만료 첫 번째. 새로운 가정으로 가는 새로운 세션과 새로 고침 가족이 기록됩니다.</li>
<li>비밀번호 재설정 및 이메일 확인은 변경되지 않습니다. 그들의 링크는 <code>email_tokens</code>의 행이며, 메일러는 <code>@nestjs/mail</code>를 통해 보내집니다.</li>
<li><strong>생산은 기억을 거부합니다.</strong> <code>NODE_ENV</code> 세트에서 <code>production</code>로 설정된 모듈은 구성된 기능 사용이 등록되지 않은 저장 중에 시작되지 않고, 구현할 인터페이스를 이름을 지정하지 않습니다. 각 기능은 저장에만 필요합니다. <code>mfa</code>에서만 <code>MfaStore</code>, <code>RefreshTokenStore</code>만 <code>accessToken</code>만 사용하며, 토큰을 새로 고침하는 것은 됩니다. <a href="#/security/authentication#the-store-contract">상점 계약</a>은 그(것)들을 목록으로 만듭니다. 구성된 기능의 아무도가 대신 첫 번째 읽기에 실패하지 않는 저장. 모듈 옵션의 <code>allowInMemoryStorage: true</code>은 메모리 어쨌든 실행되지만, 모든 재시작 또는 배포판을 모두 꺼내 잊고, 등록 된 인증자 및 인스턴스는 어떤 것을 공유하지 않습니다.</li>
</ul>
<p><code>users</code>이 동일한 데이터베이스에 살고 있다면 <code>getSession()</code>은 동일한 쿼리에서 각 세션 <code>user</code>을 읽을 수 있으며 <code>SessionAuth</code>의 <code>validate()</code>가 수신하는 <code>extra</code>로 전달합니다. 대신 두 개의 요청당 한 번 읽습니다. <code>user</code> (<code>users</code> 및 <code>toUser()</code> 스탠드 자신의 테이블과 암호 해시를 떠나는 매핑에 <code>sessionExtra</code> 키와 함께 입력하십시오) :</p>
<pre data-lang='typescript title="src/auth/auth-types.ts"'><code>import type { User } from '../users/user.js';

declare module '@nestjs/authentication' {
  interface AuthenticationTypes {
    user: User;
    sessionExtra: { user: User };
  }
}</code></pre>
<pre data-lang='typescript title="src/auth/drizzle-authentication.store"'><code>async getSession(id: string): Promise&lt;SessionRecord | undefined&gt; {
  // Joined fresh on every read. A session whose user is gone reads as unknown.
  const [row] = await this.db
    .select({ session: sessions, user: users })
    .from(sessions)
    .innerJoin(users, eq(users.id, sessions.userId))
    .where(eq(sessions.id, id));
  return row &amp;&amp; { ...withoutNulls(row.session), extra: { user: toUser(row.user) } };
}</code></pre>
<pre data-lang='typescript title="src/auth/session-auth.provider"'><code>validate(session: SessionRecord) {
  return session.extra?.user ?? null;
}</code></pre>
<p><code>extra</code>은 저장되지 않습니다 : <code>createSession()</code>는 결코 그것을받지 않으며, 회전은 그것을 밖으로 나타날, <code>listUserSessions()</code>는 그것을 놓지 않아야합니다. 노출되지 않습니다 : <code>@CurrentSession()</code>, <code>request.session</code> 및 <code>AuthenticationContext.session</code>는 핸들러가 사용자 <code>validate()</code> 반환에 어떤 것이든 세션을 수행. 로그인을 하지 않고 세션 행에 사용자를 복사하지 마십시오: 복사가 사용자의 변경이 있을 때 stale 간다.</p>
<p>패키지는 테스트로 규칙을 발송합니다. <code>authenticationStoreContract()</code> <code>@nestjs/authentication/testing</code>는 테스트 러너와 함께 작동하는 테스트 케이스를 반환하고 <code>concurrent: true</code>는 레이스를 추가합니다. 한 개의 코드 또는 링크의 병렬 사용, 실패 코드의 파열, 요청을 경주하는 서명 아웃, 한 세션의 병렬 삭제 및 기호 아웃 또는 다른 교체 경주 회전을 경주하는 회전. PGlite에서 실행하고, 전화가 정말 경주, PostgreSQL에서:</p>
<pre data-lang='typescript title="test/drizzle-authentication.store.e2e-spec"'><code>import { fileURLToPath } from 'node:url';
import { PGlite } from '@electric-sql/pglite';
import { AuthenticationStorage } from '@nestjs/authentication';
import { authenticationStoreContract } from '@nestjs/authentication/testing';
import { sql } from 'drizzle-orm';
import { drizzle as nodePostgres, type NodePgDatabase } from 'drizzle-orm/node-postgres';
import { migrate as migrateNodePostgres } from 'drizzle-orm/node-postgres/migrator';
import { drizzle as pglite } from 'drizzle-orm/pglite';
import { migrate as migratePglite } from 'drizzle-orm/pglite/migrator';
import { Pool } from 'pg';
import { DrizzleAuthenticationStore } from '../src/auth/drizzle-authentication.store.js';
import { startPostgres } from './support/postgres.js';

type Database = NodePgDatabase;

const migrationsFolder = fileURLToPath(new URL('../drizzle', import.meta.url));

/** The store with a cap of 3 pending entries per table, so the suite can check it. */
class CappedStore extends DrizzleAuthenticationStore {
  protected override readonly maxPending = 3;
}

/** The store on empty tables, registered nowhere: the suite builds its own registry. */
async function emptyStore(db: Database) {
  await db.execute(
    sql\`TRUNCATE sessions, refresh_tokens, mfa_authenticators, mfa_recovery_codes, mfa_failures, magic_links, oidc_logins, email_tokens\`,
  );
  const store = new CappedStore(db, new AuthenticationStorage());
  return { sessions: store, refreshTokens: store, mfa: store, magicLinks: store, oidcStates: store, emailTokens: store };
}

describe('DrizzleAuthenticationStore on PGlite', () =&gt; {
  const client = new PGlite();
  const db = pglite({ client }) as unknown as Database;
  beforeAll(() =&gt; migratePglite(pglite({ client }), { migrationsFolder }));
  afterAll(() =&gt; client.close());

  for (const c of authenticationStoreContract(() =&gt; emptyStore(db), { concurrent: true, maxPending: 3 })) {
    it(c.name, c.run);
  }
});

// PostgreSQL on a pool of connections: the concurrency cases race for real.
const { postgres, reason } = await startPostgres();

describe.skipIf(!postgres)(\`DrizzleAuthenticationStore on PostgreSQL\${reason ? \` (skipped: \${reason})\` : ''}\`, () =&gt; {
  let pool: Pool;
  let db: Database;
  beforeAll(async () =&gt; {
    pool = new Pool({ connectionString: await postgres!.createDatabase('authentication_tutorial_store'), max: 10 });
    db = nodePostgres({ client: pool });
    await migrateNodePostgres(db, { migrationsFolder });
  });
  afterAll(async () =&gt; {
    await pool?.end();
    postgres!.stop();
  });

  for (const c of authenticationStoreContract(() =&gt; emptyStore(db), { concurrent: true, maxPending: 3 })) {
    it(c.name, c.run);
  }
});</code></pre>
<p><code>CappedStore</code>은 <code>maxPending: 3</code>가 검사할 수 있도록 축열 행에 캡을 낮춥니다. <code>startPostgres()</code>는 PostgreSQL 서버에서 throwaway 데이터베이스를 생성하는 테스트 돕기이며, PostgreSQL 케이스를 하나없이 건너 뛰기 때문입니다. 행을 읽는 상점은 그 후에 그 뒤를 다른 시험을 통과하고 이 실패합니다.</p>
<p><strong>TypeORM으로</strong> ORM이 TypeORM인 경우 동일한 저장 공간. Drizzle은 튜토리얼의 경로에 머물 : 위의 하나 대신이 상점을 가져 가라, 그 옆에. 테이블은 엔티티티티이며, 각 열은 TypeORM CLI를 주므로, 이는 데코레이터 메타데이터가없는 부하를 갖는 것과 같은 스키마를 애플리케이션으로 볼 수 있습니다.</p>
<pre data-lang='typescript title="src/typeorm/authentication.entities"'><code>import type { EmailTokenPurpose, MfaState } from '@nestjs/authentication';
import { Column, Entity, Index, PrimaryColumn, PrimaryGeneratedColumn } from 'typeorm';

// The authentication tables, read and written by TypeOrmAuthenticationStore: the same
// tables as the Drizzle schema in src/database/schema.ts. Every column states its type, so
// the entities load the same with or without emitted decorator metadata (the TypeORM CLI
// runs them through tsx, which emits none). Tokens, links and sessions are stored by their
// SHA-256; TOTP secrets arrive encrypted.

/** What a \`jsonb\` column holds: a column typed \`unknown\` doesn't fit TypeORM's insert types. */
export type Json = object | string | number | boolean | null;

@Entity('sessions')
@Index('sessions_user_id_idx', ['userId'])
@Index('sessions_expires_at_idx', ['expiresAt'])
export class SessionEntity {
  @PrimaryColumn({ type: 'text' })
  id: string;

  @Column({ type: 'text', name: 'user_id' })
  userId: string;

  @Column({ type: 'timestamptz', name: 'created_at' })
  createdAt: Date;

  @Column({ type: 'timestamptz', name: 'expires_at' })
  expiresAt: Date;

  @Column({ type: 'timestamptz', name: 'last_active_at' })
  lastActiveAt: Date;

  @Column({ type: 'text', nullable: true })
  mfa: MfaState | null;

  @Column({ type: 'jsonb', nullable: true })
  metadata: Record&lt;string, Json&gt; | null;
}

@Entity('refresh_tokens')
@Index('refresh_tokens_family_id_idx', ['familyId'])
@Index('refresh_tokens_user_id_idx', ['userId'])
@Index('refresh_tokens_family_expires_at_idx', ['familyExpiresAt'])
export class RefreshTokenEntity {
  @PrimaryColumn({ type: 'text' })
  id: string;

  @Column({ type: 'text', name: 'family_id' })
  familyId: string;

  @Column({ type: 'text', name: 'user_id' })
  userId: string;

  @Column({ type: 'timestamptz', name: 'created_at' })
  createdAt: Date;

  @Column({ type: 'timestamptz', name: 'expires_at' })
  expiresAt: Date;

  @Column({ type: 'timestamptz', name: 'family_expires_at' })
  familyExpiresAt: Date;

  @Column({ type: 'timestamptz', name: 'used_at', nullable: true })
  usedAt: Date | null;

  // A family is revoked when any of its tokens is: that covers a successor saved after the revocation.
  @Column({ type: 'boolean', default: false })
  revoked: boolean;

  @Column({ type: 'jsonb', nullable: true })
  claims: Record&lt;string, Json&gt; | null;
}

@Entity('mfa_authenticators')
export class MfaAuthenticatorEntity {
  @PrimaryColumn({ type: 'text', name: 'user_id' })
  userId: string;

  @Column({ type: 'text' })
  secret: string;

  @Column({ type: 'boolean' })
  confirmed: boolean;

  @Column({ type: 'text', name: 'pending_secret', nullable: true })
  pendingSecret: string | null;

  @Column({ type: 'integer', name: 'last_used_step', nullable: true })
  lastUsedStep: number | null;
}

@Entity('mfa_recovery_codes')
export class MfaRecoveryCodeEntity {
  @PrimaryColumn({ type: 'text', name: 'user_id' })
  userId: string;

  @PrimaryColumn({ type: 'text', name: 'code_hash' })
  codeHash: string;
}

@Entity('mfa_failures')
@Index('mfa_failures_user_id_failed_at_idx', ['userId', 'failedAt'])
@Index('mfa_failures_failed_at_idx', ['failedAt'])
export class MfaFailureEntity {
  @PrimaryGeneratedColumn('identity', { type: 'integer', generatedIdentity: 'ALWAYS' })
  id: number;

  @Column({ type: 'text', name: 'user_id' })
  userId: string;

  @Column({ type: 'timestamptz', name: 'failed_at' })
  failedAt: Date;
}

@Entity('magic_links')
@Index('magic_links_expires_at_idx', ['expiresAt'])
export class MagicLinkEntity {
  @PrimaryColumn({ type: 'text' })
  id: string;

  @Column({ type: 'text' })
  email: string;

  @Column({ type: 'timestamptz', name: 'created_at' })
  createdAt: Date;

  @Column({ type: 'timestamptz', name: 'expires_at' })
  expiresAt: Date;

  @Column({ type: 'text', name: 'redirect_to', nullable: true })
  redirectTo: string | null;
}

@Entity('oidc_logins')
@Index('oidc_logins_expires_at_idx', ['expiresAt'])
export class OidcLoginEntity {
  @PrimaryColumn({ type: 'text' })
  state: string;

  @Column({ type: 'text' })
  provider: string;

  @Column({ type: 'text', name: 'code_verifier' })
  codeVerifier: string;

  @Column({ type: 'text', nullable: true })
  nonce: string | null;

  @Column({ type: 'text', name: 'redirect_to', nullable: true })
  redirectTo: string | null;

  // Set for "connect your Google account" from a signed-in session.
  @Column({ type: 'text', name: 'link_user_id', nullable: true })
  linkUserId: string | null;

  @Column({ type: 'text', name: 'link_session_id', nullable: true })
  linkSessionId: string | null;

  @Column({ type: 'timestamptz', name: 'created_at' })
  createdAt: Date;

  @Column({ type: 'timestamptz', name: 'expires_at' })
  expiresAt: Date;
}

@Entity('email_tokens')
@Index('email_tokens_user_id_purpose_idx', ['userId', 'purpose'])
@Index('email_tokens_expires_at_idx', ['expiresAt'])
export class EmailTokenEntity {
  @PrimaryColumn({ type: 'text' })
  id: string;

  @Column({ type: 'text' })
  purpose: EmailTokenPurpose;

  @Column({ type: 'text', name: 'user_id' })
  userId: string;

  @Column({ type: 'text' })
  email: string;

  @Column({ type: 'text', nullable: true })
  fingerprint: string | null;

  @Column({ type: 'timestamptz', name: 'created_at' })
  createdAt: Date;

  @Column({ type: 'timestamptz', name: 'expires_at' })
  expiresAt: Date;
}</code></pre>
<p>TypeORM CLI 및 <code>TypeOrmModule</code>은 데이터 소스 파일에서 옵션의 한 세트를 공유합니다.</p>
<pre data-lang='typescript title="src/typeorm/data-source.ts"'><code>import { DataSource, type DataSourceOptions } from 'typeorm';
import {
  EmailTokenEntity,
  MagicLinkEntity,
  MfaAuthenticatorEntity,
  MfaFailureEntity,
  MfaRecoveryCodeEntity,
  OidcLoginEntity,
  RefreshTokenEntity,
  SessionEntity,
} from './authentication.entities.js';
import { Authentication1790235914534 } from './migrations/1790235914534-Authentication.js';

/** What the application's TypeOrmModule and the TypeORM CLI share. */
export const dataSourceOptions = {
  type: 'postgres',
  url: process.env.DATABASE_URL,
  entities: [
    SessionEntity,
    RefreshTokenEntity,
    MfaAuthenticatorEntity,
    MfaRecoveryCodeEntity,
    MfaFailureEntity,
    MagicLinkEntity,
    OidcLoginEntity,
    EmailTokenEntity,
  ],
  migrations: [Authentication1790235914534],
} satisfies DataSourceOptions;

// The TypeORM CLI's data source: \`migration:generate\` compares the entities with this database.
export default new DataSource(dataSourceOptions);</code></pre>
<p>entities에서 마이그레이션을 생성하고 이전 마이그레이션 애플리케이션과 데이터베이스에 대해 적용하고 적용하고, 그 엔티티티 및 데이터베이스가 동의하는 것을 확인합니다. CLI는 데이터 소스 파일에 대한 TypeScript 로더를 필요로 합니다. 이 사용 <code>tsx</code>:</p>
<pre data-lang="bash"><code>$ npx tsx ./node_modules/typeorm/cli.js migration:generate src/typeorm/migrations/Authentication -d src/typeorm/data-source.ts --pretty
Migration /store/src/typeorm/migrations/1790235914534-Authentication.ts has been generated successfully.
$ npx tsx ./node_modules/typeorm/cli.js migration:run -d src/typeorm/data-source.ts
$ npx tsx ./node_modules/typeorm/cli.js migration:generate src/typeorm/migrations/Check -d src/typeorm/data-source.ts --check
No changes in database schema were found</code></pre>
<p>마이그레이션, <code>1790235914534-Authentication.ts</code>, <code>CREATE TABLE</code> 및 <code>CREATE INDEX</code>는 위 8 테이블의 문이며, <code>migrations</code>는 데이터 소스 목록에 있습니다. 이제 상점은 같은 규칙과 같은 Drizzle 하나와 같이:</p>
<pre data-lang='typescript title="src/typeorm/typeorm-authentication.store"'><code>import { Injectable } from '@nestjs/common';
import {
  AuthenticationStorage,
  type EmailTokenPurpose,
  type EmailTokenRecord,
  type EmailTokenStore,
  type MagicLinkRecord,
  type MagicLinkStore,
  type MfaStore,
  type OidcStateStore,
  type OidcTransaction,
  type RefreshTokenRecord,
  type RefreshTokenStore,
  type SessionRecord,
  type SessionStore,
  type TotpRecord,
} from '@nestjs/authentication';
import {
  DataSource,
  IsNull,
  LessThan,
  LessThanOrEqual,
  MoreThan,
  Or,
  type EntityTarget,
  type FindOptionsWhere,
  type ObjectLiteral,
} from 'typeorm';
import {
  EmailTokenEntity,
  MagicLinkEntity,
  MfaAuthenticatorEntity,
  MfaFailureEntity,
  MfaRecoveryCodeEntity,
  OidcLoginEntity,
  RefreshTokenEntity,
  SessionEntity,
  type Json,
} from './authentication.entities.js';

/**
 * Keeps sessions, refresh tokens, authenticators and pending links in
 * PostgreSQL, through TypeORM: the Drizzle store above, on the same
 * tables. Every method that decides whether something works once is a
 * single conditional statement, so the guarantees hold with any number of
 * API instances.
 */
@Injectable()
export class TypeOrmAuthenticationStore
  implements SessionStore, RefreshTokenStore, MfaStore, MagicLinkStore, OidcStateStore, EmailTokenStore
{
  /** Pending links and logins kept per table: anyone can create them. */
  protected readonly maxPending: number = 100_000;

  constructor(
    private readonly dataSource: DataSource,
    storage: AuthenticationStorage,
  ) {
    storage.registerSource({
      sessions: this,
      refreshTokens: this,
      mfa: this,
      magicLinks: this,
      oidcStates: this,
      emailTokens: this,
    });
  }

  private get manager() {
    return this.dataSource.manager;
  }

  // Sessions

  async getSession(id: string): Promise&lt;SessionRecord | undefined&gt; {
    const row = await this.manager.findOneBy(SessionEntity, { id });
    return row ? withoutNulls(row) : undefined;
  }

  async createSession(record: SessionRecord): Promise&lt;void&gt; {
    // JSON-safe: the package stores what \`session.metadata\` returned, as JSON.
    const metadata = (record.metadata ?? null) as Record&lt;string, Json&gt; | null;
    await this.manager.insert(SessionEntity, { ...record, mfa: record.mfa ?? null, metadata });
    await this.manager.delete(SessionEntity, { expiresAt: LessThanOrEqual(record.createdAt) });
  }

  async touchSession(id: string, lastActiveAt: Date): Promise&lt;void&gt; {
    // Conditional: a session deleted by a sign-out stays deleted.
    await this.manager.update(SessionEntity, { id, lastActiveAt: LessThan(lastActiveAt) }, { lastActiveAt });
  }

  // Whether this call deleted it: of two rotations of a session, or a rotation and a sign-out, one wins.
  async deleteSession(id: string): Promise&lt;boolean&gt; {
    const { affected } = await this.manager.delete(SessionEntity, { id });
    return (affected ?? 0) &gt; 0;
  }

  async listUserSessions(userId: string): Promise&lt;SessionRecord[]&gt; {
    const rows = await this.manager.findBy(SessionEntity, { userId });
    return rows.map(withoutNulls);
  }

  async deleteUserSessions(userId: string): Promise&lt;void&gt; {
    await this.manager.delete(SessionEntity, { userId });
  }

  // Refresh tokens

  async getRefreshToken(id: string): Promise&lt;RefreshTokenRecord | undefined&gt; {
    const row = await this.manager.findOneBy(RefreshTokenEntity, { id });
    if (!row) {
      return undefined;
    }
    const { revoked: _, ...token } = row;
    return withoutNulls(token);
  }

  async saveRefreshToken(record: RefreshTokenRecord): Promise&lt;void&gt; {
    const claims = (record.claims ?? null) as Record&lt;string, Json&gt; | null;
    await this.manager.insert(RefreshTokenEntity, { ...record, usedAt: record.usedAt ?? null, claims });
    // Locked in id order, like the revocations: otherwise revoking an expired family, which
    // this deletes, can deadlock with it.
    const expired = this.manager
      .createQueryBuilder(RefreshTokenEntity, 'expired')
      .select('expired.id')
      .where('expired.familyExpiresAt &lt;= :at', { at: record.createdAt })
      .orderBy('expired.id')
      .setLock('pessimistic_write');
    await this.manager
      .createQueryBuilder()
      .delete()
      .from(RefreshTokenEntity)
      .where(\`id IN (\${expired.getQuery()})\`, expired.getParameters())
      .execute();
  }

  async markRefreshTokenUsed(id: string, at: Date): Promise&lt;boolean&gt; {
    // Conditional: of two refreshes with the same token, one updates the row.
    const { affected } = await this.manager.update(RefreshTokenEntity, { id, usedAt: IsNull() }, { usedAt: at });
    return affected === 1;
  }

  async revokeRefreshTokenFamily(familyId: string): Promise&lt;void&gt; {
    await this.revokeRefreshTokens('familyId', familyId);
  }

  isRefreshTokenFamilyRevoked(familyId: string): Promise&lt;boolean&gt; {
    return this.manager.existsBy(RefreshTokenEntity, { familyId, revoked: true });
  }

  async revokeUserRefreshTokens(userId: string): Promise&lt;void&gt; {
    await this.revokeRefreshTokens('userId', userId);
  }

  /**
   * Locks the rows in id order before updating them. Parallel refreshes of a reused token each
   * revoke the family, and two multi-row UPDATEs that lock the same rows in different orders
   * deadlock: the loser would answer with a 500 instead of a 401.
   */
  private async revokeRefreshTokens(column: 'familyId' | 'userId', value: string): Promise&lt;void&gt; {
    const locked = this.manager
      .createQueryBuilder(RefreshTokenEntity, 'locked')
      .select('locked.id')
      .where(\`locked.\${column} = :value\`, { value })
      .orderBy('locked.id')
      .setLock('pessimistic_write');
    await this.manager
      .createQueryBuilder()
      .update(RefreshTokenEntity)
      .set({ revoked: true })
      .where(\`id IN (\${locked.getQuery()})\`, locked.getParameters())
      .execute();
  }

  // Authenticators, recovery codes and failed attempts

  async getTotp(userId: string): Promise&lt;TotpRecord | undefined&gt; {
    const row = await this.manager.findOneBy(MfaAuthenticatorEntity, { userId });
    if (!row) {
      return undefined;
    }
    const { userId: _, ...totp } = row;
    return withoutNulls(totp);
  }

  async saveTotp(userId: string, record: TotpRecord | null): Promise&lt;void&gt; {
    if (!record) {
      await this.manager.delete(MfaAuthenticatorEntity, { userId });
      return;
    }
    // An upsert that never lowers the claimed step: the record may have been read before a
    // claim. GREATEST() over the conflicting row is beyond the upsert API, so this one is SQL.
    await this.manager.query(
      \`INSERT INTO mfa_authenticators (user_id, secret, confirmed, pending_secret, last_used_step)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (user_id) DO UPDATE SET
         secret = EXCLUDED.secret,
         confirmed = EXCLUDED.confirmed,
         pending_secret = EXCLUDED.pending_secret,
         last_used_step = GREATEST(mfa_authenticators.last_used_step, EXCLUDED.last_used_step)\`,
      [userId, record.secret, record.confirmed, record.pendingSecret ?? null, record.lastUsedStep ?? null],
    );
  }

  async claimTotpStep(userId: string, step: number): Promise&lt;boolean&gt; {
    // Conditional: a code's time step is accepted once.
    const { affected } = await this.manager.update(
      MfaAuthenticatorEntity,
      { userId, lastUsedStep: Or(IsNull(), LessThan(step)) },
      { lastUsedStep: step },
    );
    return affected === 1;
  }

  async saveRecoveryCodes(userId: string, hashes: string[]): Promise&lt;void&gt; {
    await this.dataSource.transaction(async (manager) =&gt; {
      await manager.delete(MfaRecoveryCodeEntity, { userId });
      if (hashes.length &gt; 0) {
        await manager.insert(MfaRecoveryCodeEntity, [...new Set(hashes)].map((codeHash) =&gt; ({ userId, codeHash })));
      }
    });
  }

  async consumeRecoveryCode(userId: string, hash: string): Promise&lt;boolean&gt; {
    // Conditional: of two requests with the same code, one deletes the row.
    const { affected } = await this.manager.delete(MfaRecoveryCodeEntity, { userId, codeHash: hash });
    return affected === 1;
  }

  countRecoveryCodes(userId: string): Promise&lt;number&gt; {
    return this.manager.countBy(MfaRecoveryCodeEntity, { userId });
  }

  async recordMfaFailure(userId: string, windowMs: number, now: number): Promise&lt;number&gt; {
    // Insert, then count, each committed on its own (no transaction): every attempt
    // counts itself and all those recorded before it.
    await this.manager.insert(MfaFailureEntity, { userId, failedAt: new Date(now) });
    const failures = await this.countMfaFailures(userId, windowMs, now);
    await this.manager.delete(MfaFailureEntity, { failedAt: LessThanOrEqual(new Date(now - windowMs)) });
    return failures;
  }

  countMfaFailures(userId: string, windowMs: number, now: number): Promise&lt;number&gt; {
    return this.manager.countBy(MfaFailureEntity, { userId, failedAt: MoreThan(new Date(now - windowMs)) });
  }

  async clearMfaFailures(userId: string): Promise&lt;void&gt; {
    await this.manager.delete(MfaFailureEntity, { userId });
  }

  // Magic links

  async saveMagicLink(record: MagicLinkRecord): Promise&lt;void&gt; {
    await this.manager.insert(MagicLinkEntity, { ...record, redirectTo: record.redirectTo ?? null });
    await this.trim(MagicLinkEntity, record.createdAt);
  }

  async consumeMagicLink(id: string): Promise&lt;MagicLinkRecord | undefined&gt; {
    // DELETE … RETURNING: of two requests with the same link, one gets the row.
    const [row] = await this.deleteReturning(MagicLinkEntity, { id });
    return row &amp;&amp; withoutNulls(row);
  }

  // Sign-ins with Google in progress

  async saveOidcState({ link, ...login }: OidcTransaction): Promise&lt;void&gt; {
    await this.manager.insert(OidcLoginEntity, {
      ...login,
      nonce: login.nonce ?? null,
      redirectTo: login.redirectTo ?? null,
      linkUserId: link?.userId ?? null,
      linkSessionId: link?.sessionId ?? null,
    });
    await this.trim(OidcLoginEntity, login.createdAt);
  }

  async consumeOidcState(state: string): Promise&lt;OidcTransaction | undefined&gt; {
    const [row] = await this.deleteReturning(OidcLoginEntity, { state });
    if (!row) {
      return undefined;
    }
    const { linkUserId, linkSessionId, ...login } = withoutNulls(row);
    return linkUserId &amp;&amp; linkSessionId ? { ...login, link: { userId: linkUserId, sessionId: linkSessionId } } : login;
  }

  // Password reset and email verification links

  async saveEmailToken(record: EmailTokenRecord): Promise&lt;void&gt; {
    await this.manager.insert(EmailTokenEntity, { ...record, fingerprint: record.fingerprint ?? null });
    await this.trim(EmailTokenEntity, record.createdAt);
  }

  async consumeEmailToken(id: string, purpose: EmailTokenPurpose): Promise&lt;EmailTokenRecord | undefined&gt; {
    const [row] = await this.deleteReturning(EmailTokenEntity, { id, purpose });
    return row &amp;&amp; withoutNulls(row);
  }

  async deleteUserEmailTokens(userId: string, purpose: EmailTokenPurpose): Promise&lt;void&gt; {
    await this.manager.delete(EmailTokenEntity, { userId, purpose });
  }

  /** \`DELETE … RETURNING *\`, as rows of the entity: the query builder returns raw column names. */
  private async deleteReturning&lt;T extends ObjectLiteral&gt;(entity: EntityTarget&lt;T&gt;, where: FindOptionsWhere&lt;T&gt;): Promise&lt;T[]&gt; {
    const { raw } = await this.manager.createQueryBuilder().delete().from(entity).where(where).returning('*').execute();
    const columns = this.dataSource.getMetadata(entity).columns;
    return (raw as Record&lt;string, unknown&gt;[]).map(
      (row) =&gt; Object.fromEntries(columns.map((column) =&gt; [column.propertyName, row[column.databaseName]])) as T,
    );
  }

  /** Deletes what expired, and past \`maxPending\`, what expires first. */
  private async trim&lt;T extends { expiresAt: Date }&gt;(entity: EntityTarget&lt;T&gt;, now: Date) {
    await this.manager.delete(entity, { expiresAt: LessThanOrEqual(now) } as FindOptionsWhere&lt;T&gt;);
    const [cutoff] = await this.manager.find(entity, {
      select: { expiresAt: true } as never,
      order: { expiresAt: 'DESC' } as never,
      skip: this.maxPending,
      take: 1,
    });
    if (cutoff) {
      await this.manager.delete(entity, { expiresAt: LessThanOrEqual(cutoff.expiresAt) } as FindOptionsWhere&lt;T&gt;);
    }
  }
}

/** A row without its NULL columns: the package's records leave optional fields out. */
type WithoutNulls&lt;T&gt; = { [K in keyof T as null extends T[K] ? never : K]: T[K] } &amp; {
  [K in keyof T as null extends T[K] ? K : never]?: Exclude&lt;T[K], null&gt;;
};

function withoutNulls&lt;T extends object&gt;(row: T): WithoutNulls&lt;T&gt; {
  return Object.fromEntries(Object.entries(row).filter(([, value]) =&gt; value !== null)) as WithoutNulls&lt;T&gt;;
}</code></pre>
<ul>
<li>조건 업데이트 및 삭제는 <code>update()</code> 및 <code>delete()</code>의 표준에 조건을 넣어, <code>LessThan()</code>, <code>IsNull()</code> 및 <code>Or()</code>, <code>affected</code>을 읽습니다. <code>save()</code>: 그냥 삭제 된 서명 아웃 세션을 다시 작성할 것입니다.</li>
<li><strong>saveTotp()</strong>은 <code>GREATEST()</code>를 충돌 행에 더 큰 시간 단계를 유지, 이는 upsert API는 표현할 수 없습니다, 그래서 SQL로 작성된 하나의 문, <code>manager.query()</code>를 통해.</li>
<li><code>consume</code> 방법은 <code>returning('*')</code>로 삭제 쿼리 빌더입니다. 그것은 데이터베이스의 열 이름 아래 원시 행을 반환, 그래서 <code>deleteReturning()</code>는 엔티티티티티 메타 데이터를 통해 엔티티티  특성을 다시 맵.</li>
<li><strong>recordMfaFailure()</strong>은 <code>dataSource.manager</code>에 두 개의 문이며 각각 자체에 투입되며 <code>saveRecoveryCodes()</code>는 <code>dataSource.transaction()</code> 내부의 하나의 방법입니다.</li>
<li>Drizzle 저장소의 장소에 그것을 사용: <code>TypeOrmModule.forRoot(dataSourceOptions)</code> 대신 <code>AppModule</code> <code>DrizzleModule</code>, <code>TypeOrmAuthenticationStore</code> 대신 <code>DrizzleAuthenticationStore</code> 대신 <code>AuthModule</code>의 프로바이더. 그것은 <code>TypeOrmModule</code> 제공 <code>DataSource</code>을 주입합니다.</li>
</ul>
<p>계약 스위트는 변경되지 않습니다. TypeORM은 <code>pg</code>을 통해 연결되므로 스위트는 PostgreSQL 서버를 필요로 하며, 1개가 없는 건너뛰기 때문에 됩니다. 두 가지 케이스는 엔티티티티와 마이그레이션이 동의한다는 것을 확인합니다 (<code>migration:generate --check</code> 체크), 그리고 그 저장은 모듈에서 제공 될 때 모든 6 계약에 등록합니다.</p>
<pre data-lang='typescript title="test/typeorm-authentication.store.e2e-spec"'><code>/**
 * TypeOrmAuthenticationStore against the package's contract suite
 * (\`@nestjs/authentication/testing\`), on PostgreSQL (the server in
 * SQL_TEST_PG_URL, else a throwaway local cluster; see test/support/postgres.ts),
 * with the migration the TypeORM CLI generated. A pool, so the concurrency
 * cases race for real. Skipped, with the reason, without a server.
 */
import { Logger } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { AuthenticationModule, AuthenticationStorage } from '@nestjs/authentication';
import { authenticationStoreContract } from '@nestjs/authentication/testing';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { dataSourceOptions } from '../src/typeorm/data-source.js';
import { TypeOrmAuthenticationStore } from '../src/typeorm/typeorm-authentication.store.js';
import { startPostgres } from './support/postgres.js';

/** The store with a cap of 3 pending entries per table, so the suite can check it. */
class CappedStore extends TypeOrmAuthenticationStore {
  protected override readonly maxPending = 3;
}

const { postgres, reason } = await startPostgres();

describe.skipIf(!postgres)(\`TypeOrmAuthenticationStore on PostgreSQL\${reason ? \` (skipped: \${reason})\` : ''}\`, () =&gt; {
  let dataSource: DataSource;
  let url: string;

  beforeAll(async () =&gt; {
    url = await postgres!.createDatabase('authentication_tutorial_typeorm_store');
    dataSource = await new DataSource({ ...dataSourceOptions, url, poolSize: 10 }).initialize();
    await dataSource.runMigrations();
  });
  afterAll(async () =&gt; {
    await dataSource?.destroy();
    postgres!.stop();
  });

  /** The store on empty tables, registered nowhere: the suite builds its own registry. */
  async function emptyStore() {
    await dataSource.query(
      'TRUNCATE sessions, refresh_tokens, mfa_authenticators, mfa_recovery_codes, mfa_failures, magic_links, oidc_logins, email_tokens',
    );
    const store = new CappedStore(dataSource, new AuthenticationStorage());
    return { sessions: store, refreshTokens: store, mfa: store, magicLinks: store, oidcStates: store, emailTokens: store };
  }

  for (const c of authenticationStoreContract(emptyStore, { concurrent: true, maxPending: 3 })) {
    it(c.name, c.run);
  }

  it('has a migration that matches the entities (what \`migration:generate --check\` checks)', async () =&gt; {
    const { upQueries } = await dataSource.driver.createSchemaBuilder().log();
    expect(upQueries.map((query) =&gt; query.query)).toEqual([]);
  });

  it('registers itself for every contract when provided in a module', async () =&gt; {
    const log = vi.spyOn(Logger.prototype, 'log');
    const app = await Test.createTestingModule({
      imports: [TypeOrmModule.forRoot({ ...dataSourceOptions, url }), AuthenticationModule.forRoot()],
      providers: [TypeOrmAuthenticationStore],
    }).compile();
    await app.init();
    const storage = app.get(AuthenticationStorage);
    const store = app.get(TypeOrmAuthenticationStore);
    expect([storage.sessions, storage.refreshTokens, storage.mfa, storage.magicLinks, storage.oidcStates, storage.emailTokens]).toEqual(
      Array(6).fill(store),
    );
    expect(log).toHaveBeenCalledWith('AuthenticationStorage: TypeOrmAuthenticationStore');
    log.mockRestore();
    await app.close();
  });
});</code></pre>
<blockquote>
<p>Prisma를 사용 하 여? 튜토리얼 후, 각 계약이 보장해야하는지 목록과 Prisma가 원자 방법을 표현하는 방법. 같은 경우의 상점을 테스트합니다. <a href="#/security/authentication#the-store-contract">↗ The store contract</a></p>
</blockquote>
<h2 id="issue-api-keys-to-partners">파트너에게 이슈 API 키</h2>
<p>고양이 대피소와 애완 동물 상점은 자신의 재고 시스템에서 대량으로 재입고, 스크립트로 일부 고객 주문. 스크립트는 로그인 양식을 작성할 수 없으며, 모든 사용과 변경되는 새로 고침 토큰은 야간 작업에 적합합니다. API 키를 대신하십시오. 긴 수명이 긴 비밀은 웹 앱에서 생성하고 더 이상 필요하지 않을 때 revokes를 만듭니다. 스크립트는 곰기 토큰으로 키를 보내고, 그것을 만든 고객 역할을합니다.</p>
<p>패키지는 키를 확인하고 데이터베이스가 유지됩니다. 스키마에 테이블을 추가하십시오.</p>
<pre data-lang='typescript title="src/database/schema.ts"'><code>// API keys (src/auth/api-key-auth.provider.ts): the SHA-256 of each key, never the key.
export const apiKeys = pgTable(
  'api_keys',
  {
    id: text('id').primaryKey(),
    userId: text('user_id').notNull(),
    hash: text('hash').notNull(),
    createdAt: at('created_at').notNull(),
    expiresAt: at('expires_at').notNull(),
  },
  (table) =&gt; [index('api_keys_user_id_idx').on(table.userId)],
);</code></pre>
<p>그 마이그레이션을 생성하고 그것을 적용 (출력은 트리밍):</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --name=api_keys
...
9 tables
api_keys 5 columns 1 indexes 0 fks
...
[✓] Your SQL migration file ➜ drizzle/0001_api_keys.sql 🚀
$ npx drizzle-kit migrate
...
[✓] migrations applied successfully!</code></pre>
<p>제 3의 자격 프로바이더는 <code>ApiKeyProvider</code>을 확장하고, 하나의 일을합니다. 그것은 그것의 ID에 의해 열쇠를 찾을 수 있습니다.</p>
<pre data-lang='typescript title="src/auth/api-key-auth.provider"'><code>import { Injectable } from '@nestjs/common';
import { ApiKeyProvider, AuthenticationRegistry } from '@nestjs/authentication';
import { InjectDrizzle } from '@nestjs/drizzle';
import { eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { apiKeys } from '../database/schema.js';
import type { User } from '../users/user.js';
import { UsersRepository } from '../users/users.repository.js';

@Injectable()
export class ApiKeyAuth extends ApiKeyProvider&lt;User&gt; {
  constructor(
    @InjectDrizzle() private readonly db: NodePgDatabase,
    private readonly usersRepository: UsersRepository,
    registry: AuthenticationRegistry,
  ) {
    // Keys look like cat_&lt;id&gt;_&lt;secret&gt;. The prefix tells secret scanners what they found.
    super({ prefix: 'cat', realm: 'store' });
    // Third in the chain, after SessionAuth and JwtAuth.
    registry.registerProvider(this, { order: 2 });
  }

  // Called with the id part of a key; the provider then checks the hash and the expiry.
  // Returning null (no such key, or its owner was deleted) rejects the key.
  async findKey(id: string) {
    const [key] = await this.db.select().from(apiKeys).where(eq(apiKeys.id, id));
    const user = key &amp;&amp; (await this.usersRepository.findById(key.userId));
    return user ? { hash: key.hash, user, expiresAt: key.expiresAt } : null;
  }
}</code></pre>
<p>키는 <code>cat_&lt;id&gt;_&lt;secret&gt;</code>을 읽습니다 : 접두사, 16의 육각 문자의 공중 ID, 256의 임의 비트의 비밀. <code>findKey()</code>는 id를 봅니다, 프로바이더는 나머지를 합니다. 저장된 <code>hash</code>를 가진 전체 키의 SHA-256을, 일정한 시간에 비교하고 존재하지 않는 ID를 위한 동일한 일을 가진, 그리고 <code>expiresAt</code>에서 열쇠를 거부합니다. 암호의 암호화와 같은 느린 <code>hash</code>는 여기에 아무것도 추가 할 것입니다, 아무도가 256 임의 비트를 추측하지 않고, 그것은 모든 요청을 느리게 할 것입니다. 잘못된, 만료 또는 수정 키는 <code>error="invalid_token"</code>와 401을 가져옵니다, 나쁜 액세스 토큰처럼.</p>
<p><code>JwtAuth</code>는 동일한 <code>Authorization</code> 헤더를 읽습니다. JWT는 항상 두 개의 점과 열쇠가 포함되지 않습니다, 그래서 <code>JwtAuth</code>는 <code>ApiKeyAuth</code>에 열쇠를 남겨 두는, 두 가지가 먼저 실행합니다. 자격 증명 없이 여전히 하나의 도전, <code>Bearer realm="store"</code>, 두 프로바이더 모두 같은 영역 사용.</p>
<p>이제는 생성, 목록 및 재시작 키가 끝났습니다.</p>
<pre data-lang='typescript title="src/auth/api-keys.controller"'><code>import { Controller, Delete, Get, HttpCode, NotFoundException, Param, Post } from '@nestjs/common';
import { Authenticate, CurrentUser } from '@nestjs/authentication';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { apiKeys } from '../database/schema.js';
import { ApiKeyAuth } from './api-key-auth.provider.js';
import { SessionAuth } from './session-auth.provider.js';

const ONE_YEAR = 365 * 24 * 60 * 60 * 1000;

// Managed from the web app, signed in with a session: a key can't create or revoke keys.
@Authenticate({ providers: [SessionAuth] })
@Controller('auth/api-keys')
export class ApiKeysController {
  constructor(
    @InjectDrizzle() private readonly db: NodePgDatabase,
    private readonly apiKeyAuth: ApiKeyAuth,
  ) {}

  // The only response that contains the key: the table keeps its hash.
  @Post()
  async create(@CurrentUser('id') userId: string) {
    const { key, id, hash } = this.apiKeyAuth.generate();
    const createdAt = new Date();
    const expiresAt = new Date(createdAt.getTime() + ONE_YEAR);
    await this.db.insert(apiKeys).values({ id, userId, hash, createdAt, expiresAt });
    return { id, key, createdAt, expiresAt };
  }

  @Get()
  list(@CurrentUser('id') userId: string) {
    return this.db
      .select({ id: apiKeys.id, createdAt: apiKeys.createdAt, expiresAt: apiKeys.expiresAt })
      .from(apiKeys)
      .where(eq(apiKeys.userId, userId));
  }

  // Revoked from the next request on. Another customer's key is a 404.
  @Delete(':id')
  @HttpCode(204)
  async revoke(@CurrentUser('id') userId: string, @Param('id') id: string) {
    const revoked = await this.db
      .delete(apiKeys)
      .where(and(eq(apiKeys.id, id), eq(apiKeys.userId, userId)))
      .returning();
    if (revoked.length === 0) {
      throw new NotFoundException();
    }
  }
}</code></pre>
<ul>
<li><code>generate()</code>는 열쇠, 그것의 ID 및 그것의 해시를 돌려보냅니다. 테이블은 ID와 해시를 저장합니다. 그래서 <code>create</code>는 누군가가 열쇠를 볼 수있는 유일한 시간입니다. 열쇠를 잃는 고객은 그것을 잃고 다른 사람을 만듭니다.</li>
<li>컨트롤러는 <code>SessionAuth</code>을 혼자 받아 들일 수 있으므로 키는 웹 앱에서 관리됩니다. <code>providers</code> 아래, 다른 프로바이더의 자격은 아무도로 계산: 누출 된 키는 더 많은 키를 만들 수 없습니다, 또는 소유자의 재발.</li>
<li>키는 1 년 후에 만료되므로 잊어버린 키는 영원히 작동하지 않습니다. 다음 요청에 따라 키의 행을 삭제합니다.</li>
</ul>
<p><code>AuthModule</code>에서 모두 등록:</p>
<pre data-lang='typescript title="src/auth/auth.module"'><code>import { ApiKeyAuth } from './api-key-auth.provider.js';
import { ApiKeysController } from './api-keys.controller.js';
// ...
controllers: [
  // ...
  SessionsController,
  ApiKeysController,
],
providers: [
  // ...
  DrizzleAuthenticationStore,
  ApiKeyAuth,
],</code></pre>
<p>주요 징후는 모든 경로에 소유자가 프로바이더를 지명하지 않는, <code>POST /orders</code> 포함. 두 번째 요소로 계산하지 않습니다 : <code>PATCH /me/email</code>는 <code>mfa_required</code>와 함께 답변하며 코드가 전달되지 않는 세션을 답합니다. 키로 가는 길을 유지하거나, 그들로부터 멀리 떨어진 곳에는, 프로바이더는 <code>@Authenticate()</code>에서 노선을 받아들입니다. 핸들러에서 <code>@CurrentSession()</code>는 <code>method</code>을 <code>api-key</code>로 설정한 키 <code>keyId</code>를 보유하므로 감사 로그는 주문한 키가 말할 수 있습니다. 읽을 수 있는 키, 또는 주문만, <a href="#/security/authorization">@nestjs/authorization</a>가 무엇인지에 대한 허가의 질문입니다.</p>
<p>TypeORM. 테이블은 상점의 엔티티티 옆에있는 엔티티티티입니다.</p>
<pre data-lang='typescript title="src/typeorm/api-key.entity"'><code>import { Column, Entity, Index, PrimaryColumn } from 'typeorm';

// The api_keys table of src/database/schema.ts, for an application on TypeORM.
@Entity('api_keys')
@Index('api_keys_user_id_idx', ['userId'])
export class ApiKeyEntity {
  @PrimaryColumn({ type: 'text' })
  id: string;

  @Column({ type: 'text', name: 'user_id' })
  userId: string;

  @Column({ type: 'text' })
  hash: string;

  @Column({ type: 'timestamptz', name: 'created_at' })
  createdAt: Date;

  @Column({ type: 'timestamptz', name: 'expires_at' })
  expiresAt: Date;
}</code></pre>
<p><code>entities</code>의 데이터 소스에서 목록, 그리고 그 마이그레이션, <code>migrations</code>의 저장소 테이블에 대 한 생성. <code>findKey()</code>는 <code>findOneBy()</code>와 함께 엔티티티의 저장소를 통해 행을 읽고 컨트롤러는 <code>insert()</code> 및 <code>delete()</code>로 작성합니다.</p>
<h2 id="try-it">그것을 시도한다.</h2>
<p>마이그레이션을 적용하고 이전 섹션에서 <code>.env</code> 파일로 애플리케이션을 시작합니다. <a href="#/security/authentication#keep-sessions-and-tokens-in-your-database">↗ migrations</a></p>
<pre data-lang="bash"><code>$ npm run start:dev -- --env-file .env</code></pre>
<p>다른 맨끝에서, 서명하십시오. <code>-c</code> 플래그는 세션 쿠키를 파일로 저장하고 <code>-b</code>는 나중에 요청을 보냅니다. <code>--json</code> (curl 7.82 이상)는 JSON 몸으로 <code>POST</code>를 보냅니다. 응답 헤더는 여기와 아래 트리밍된다:</p>
<pre data-lang="bash"><code>$ curl -i localhost:3000/auth/sign-up -c ada.txt --json '{"email":"ada@example.com","password":"correct horse battery"}'
HTTP/1.1 201 Created
Set-Cookie: __Host-sid=q0L7c...; Max-Age=1209600; Path=/; HttpOnly; Secure; SameSite=Lax
{"id":"7b5d3c2e-...","email":"ada@example.com","emailVerified":false,"roles":["customer"]}</code></pre>
<p>세션과 종료 검증 링크는 PostgreSQL에서 행입니다. 세션의 ID는 쿠키의 SHA-256 해시이며, 링크의 토큰은 모두 저장되지 않습니다.</p>
<pre data-lang="bash"><code>$ psql "$DATABASE_URL" -c "SELECT user_id, mfa, metadata FROM sessions" -c "SELECT purpose, email FROM email_tokens"
               user_id                | mfa |          metadata
--------------------------------------+-----+-----------------------------
 7b5d3c2e-...                         |     | {"userAgent": "curl/8.7.1"}
(1 row)

      purpose       |      email
--------------------+-----------------
 email-verification | ada@example.com
(1 row)</code></pre>
<p>인증 이메일은 애플리케이션의 로그 (<code>LogMailTransport</code>는 각 이메일의 텍스트를 인쇄)에 나타납니다.</p>
<pre data-lang="bash"><code>LOG [LogMailTransport] "Confirm your email address" to ada@example.com
DEBUG [LogMailTransport] Confirm the email address of your store account:

Confirm my address (http://localhost:3000/verify-email?token=Vb3x...)

If you didn't create an account, ignore this email.</code></pre>
<p>쿠키 표지판 Ada는 아니지만, 그녀의 주소는 확인되지 않습니다. 그래서 그녀는 아직 주문을하지 못합니다. 토큰을 확인 페이지로 다시 보내면, 주문이 진행됩니다. 쿠키 없이, API 답변 401:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/me -b ada.txt
{"id":"7b5d3c2e-...","email":"ada@example.com","emailVerified":false,"roles":["customer"]}

$ curl localhost:3000/orders -b ada.txt --json '{"items":[{"productId":"salmon-kibble-2kg","quantity":1}]}'
{"message":"Email address not verified","error":"email_unverified","statusCode":403,"errorCode":"email_unverified"}

$ curl localhost:3000/auth/email/verify --json '{"token":"Vb3x..."}'
{"email":"ada@example.com","emailVerified":true}

$ curl localhost:3000/orders -b ada.txt --json '{"items":[{"productId":"salmon-kibble-2kg","quantity":1}]}'
{"id":"f3a1...","userId":"7b5d3c2e-...","items":[{"productId":"salmon-kibble-2kg","quantity":1}],"total":2499,"status":"pending"}

$ curl -i localhost:3000/orders
HTTP/1.1 401 Unauthorized
WWW-Authenticate: Bearer realm="store"
{"message":"Unauthorized","statusCode":401,"errorCode":"missing_credentials"}</code></pre>
<p>모바일 앱으로 로그인하고 액세스 토큰을 사용합니다. 아래의 명령은 <a href="https://jqlang.org/">jq</a>를 사용하여 토큰을 추출합니다.</p>
<pre data-lang="bash"><code>$ TOKENS=$(curl -s localhost:3000/auth/token --json '{"email":"ada@example.com","password":"correct horse battery"}')
$ echo $TOKENS
{"accessToken":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...","refreshToken":"Qm4x...","expiresIn":900}
$ ACCESS=$(echo $TOKENS | jq -r .accessToken) REFRESH=$(echo $TOKENS | jq -r .refreshToken)

$ curl localhost:3000/orders -H "Authorization: Bearer $ACCESS"
[{"id":"f3a1...","userId":"7b5d3c2e-...","items":[{"productId":"salmon-kibble-2kg","quantity":1}],"total":2499,"status":"pending"}]</code></pre>
<p>새로 고침 토큰은 한 번 작동합니다. 동일한 토큰의 두 번째 시도는 도난으로 처리되며 전체 가족을 재개합니다.</p>
<pre data-lang="bash"><code>$ curl localhost:3000/auth/token/refresh --json "{\\"refreshToken\\":\\"$REFRESH\\"}"
{"accessToken":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...","refreshToken":"n8Vb...","expiresIn":900}

$ curl localhost:3000/auth/token/refresh --json "{\\"refreshToken\\":\\"$REFRESH\\"}"
{"message":"Refresh token reused","error":"Unauthorized","statusCode":401}</code></pre>
<p>2단계 인증으로 진행 인증자 앱에 비밀을 추가하고, 코드를 확인하여 보여줍니다. 이 브라우저는 인증자가 증명되므로 세션은 새로운 쿠키(<code>-c</code> 저장)에서 확인됩니다.</p>
<pre data-lang="bash"><code>$ curl -X POST localhost:3000/auth/mfa/enroll -b ada.txt
{"secret":"MZXW6YTBOI3DGNJS...","uri":"otpauth://totp/example.com:ada%40example.com?secret=MZXW6YTBOI3DGNJS...&amp;issuer=example.com&amp;algorithm=SHA1&amp;digits=6&amp;period=30"}

$ curl -i localhost:3000/auth/mfa/confirm -b ada.txt -c ada.txt --json '{"code":"492039"}'
HTTP/1.1 200 OK
Set-Cookie: __Host-sid=Kp4w...; Max-Age=1209571; Path=/; HttpOnly; Secure; SameSite=Lax
{"recoveryCodes":["7KQ2M-XR4PB","HT9WC-3MDNA","..."]}</code></pre>
<blockquote>
<p><a href="https://www.nongnu.org/oath-toolkit/">oath-toolkit</a>가 설치 된 <strong>Hint</strong>, <code>oathtool --totp -b</code>은 비밀이 터미널의 현재 코드를 인쇄합니다.</p>
</blockquote>
<p>다시 로그인. 새로운 세션은 두 번째 인자를 통과 할 때까지 종료되며, 확인은 쿠키를 대체합니다.</p>
<pre data-lang="bash"><code>$ curl localhost:3000/auth/sign-in -b ada.txt -c ada.txt --json '{"email":"ada@example.com","password":"correct horse battery"}'
{"mfaRequired":true}

$ curl localhost:3000/me -b ada.txt
{"message":"Second factor required","error":"mfa_required","statusCode":401,"errorCode":"mfa_required"}

$ curl localhost:3000/auth/mfa/verify -b ada.txt -c ada.txt --json '{"code":"815224"}'
{"mfa":"verified"}

$ curl -X PATCH localhost:3000/me/email -b ada.txt --json '{"email":"ada.lovelace@example.com"}'
{"id":"7b5d3c2e-...","email":"ada.lovelace@example.com","emailVerified":false,"roles":["customer"]}</code></pre>
<p>새로운 주소는 비공개이며, 검증 이메일은 다음과 같습니다.</p>
<pre data-lang="bash"><code>LOG [LogMailTransport] "Confirm your email address" to ada.lovelace@example.com</code></pre>
<p>모바일 앱은 코드를 위해 요청됩니다.</p>
<pre data-lang="bash"><code>$ curl localhost:3000/auth/token --json '{"email":"ada.lovelace@example.com","password":"correct horse battery"}'
{"message":"Second factor required","error":"mfa_required","statusCode":401,"errorCode":"mfa_required"}</code></pre>
<p>Google Sign-in을 시작합니다. 컬은 리디렉션을 보여줍니다. 브라우저에서 동일한 URL을 열고 <code>/orders</code>에 착륙합니다.</p>
<pre data-lang="bash"><code>$ curl -i 'localhost:3000/auth/oidc/google/login?redirectTo=/orders'
HTTP/1.1 302 Found
Set-Cookie: __Host-oidc_tx=Zq8...; Max-Age=600; Path=/; HttpOnly; Secure; SameSite=Lax
Location: https://accounts.google.com/o/oauth2/v2/auth?response_type=code&amp;client_id=...&amp;redirect_uri=http%3A%2F%2Flocalhost%3A3000%2Fauth%2Foidc%2Fgoogle%2Fcallback&amp;scope=openid+email+profile&amp;state=pW4c...&amp;code_challenge=...&amp;code_challenge_method=S256&amp;nonce=...</code></pre>
<p>새로운 고객을위한 마법의 링크를 요청, 그레이스. 링크는 그것을 요청한 브라우저에서만 작동하므로 쿠키를 응답 세트로 유지합니다. 이메일은 애플리케이션의 로그에 나타납니다 :</p>
<pre data-lang="bash"><code>$ curl -i localhost:3000/auth/magic-link -c grace.txt --json '{"email":"grace@example.com"}'
HTTP/1.1 202 Accepted
Set-Cookie: __Host-magic_link_tx=Vn3p...; Max-Age=900; Path=/; HttpOnly; Secure; SameSite=Lax</code></pre>
<pre data-lang="bash"><code>LOG [LogMailTransport] "Your sign-in link" to grace@example.com
DEBUG [LogMailTransport] Sign in to the store (http://localhost:3000/sign-in/magic?token=Hq2x...)

The link works once, for 15 minutes. If you didn't ask for it, ignore this email.</code></pre>
<p>토큰을 페이지로 전송하면 그 쿠키와 함께합니다. Grace는 확인된 주소와 세션을 통해 계정을 얻습니다.</p>
<pre data-lang="bash"><code>$ curl localhost:3000/auth/magic-link/consume -b grace.txt -c grace.txt --json '{"token":"Hq2x..."}'
{"redirectTo":"/","mfaRequired":false}

$ curl localhost:3000/me -b grace.txt
{"id":"c41e9a07-...","email":"grace@example.com","emailVerified":true,"roles":["customer"]}</code></pre>
<p>그레이스는 고양이 대피소를 실행, 그의 재고 시스템의 주문 쓰레기. 세션에서 키 만들기, 그리고 키로 주문. 열쇠는 열쇠를 창조할 수 없습니다, 한 번은 그것을, 그것을 회귀합니다 작동:</p>
<pre data-lang="bash"><code>$ API_KEY=$(curl -s -X POST localhost:3000/auth/api-keys -b grace.txt)
$ echo $API_KEY
{"id":"d2cb7a64f3279c6b","key":"cat_d2cb7a64f3279c6b_QiBr...","createdAt":"2026-09-22T10:02:41.067Z","expiresAt":"2027-09-22T10:02:41.067Z"}
$ KEY=$(echo $API_KEY | jq -r .key) KEY_ID=$(echo $API_KEY | jq -r .id)

$ curl localhost:3000/orders -H "Authorization: Bearer $KEY" --json '{"items":[{"productId":"clumping-litter-10l","quantity":20}]}'
{"id":"db8a...","userId":"c41e9a07-...","items":[{"productId":"clumping-litter-10l","quantity":20}],"total":31980,"status":"pending"}

$ curl -X POST localhost:3000/auth/api-keys -H "Authorization: Bearer $KEY"
{"message":"Unauthorized","statusCode":401,"errorCode":"missing_credentials"}

$ curl -i -X DELETE localhost:3000/auth/api-keys/$KEY_ID -b grace.txt
HTTP/1.1 204 No Content

$ curl -i localhost:3000/orders -H "Authorization: Bearer $KEY"
HTTP/1.1 401 Unauthorized
WWW-Authenticate: Bearer realm="store", error="invalid_token", error_description="invalid api key"
{"message":"invalid api key","error":"Unauthorized","statusCode":401}</code></pre>
<p>Ada의 세션을 나열하고, 그곳에서 그녀를 서명합니다. 그녀의 오래된 쿠키는 작동 중지 :</p>
<pre data-lang="bash"><code>$ curl localhost:3000/auth/sessions -b ada.txt
[{"id":"eT0r...","createdAt":"2026-09-22T10:02:11.042Z","lastActiveAt":"2026-09-22T10:03:30.518Z","userAgent":"curl/8.7.1","current":true}]

$ curl -i -X POST localhost:3000/auth/sign-out-everywhere -b ada.txt
HTTP/1.1 204 No Content
Set-Cookie: __Host-sid=; Max-Age=0; Path=/; HttpOnly; Secure; SameSite=Lax

$ curl localhost:3000/me -b ada.txt
{"message":"Unauthorized","statusCode":401,"errorCode":"missing_credentials"}</code></pre>
<p>Ada는 암호를 잊어. 그녀의 주소에 대한 재설정 링크에 대해 묻고 주소 번호가 등록되지 않습니다. 둘 다 동일한 빈 202를 얻을, Ada는 이메일이 가져옵니다.</p>
<pre data-lang="bash"><code>$ curl -i localhost:3000/auth/password/forgot --json '{"email":"ada.lovelace@example.com"}'
HTTP/1.1 202 Accepted

$ curl -i localhost:3000/auth/password/forgot --json '{"email":"nobody@example.com"}'
HTTP/1.1 202 Accepted</code></pre>
<pre data-lang="bash"><code>LOG [LogMailTransport] "Reset your password" to ada.lovelace@example.com
DEBUG [LogMailTransport] Someone asked to reset the password of your store account.

Choose a new password (http://localhost:3000/reset-password?token=Rt7k...)

The link works once, for an hour. If it wasn't you, ignore this email: your password stays as it is.</code></pre>
<p>새 암호를 토큰으로 선택하면 재설정 페이지로 이동합니다. Ada는 다시 서명하고, 두 번째 인자를 보류 (공기 세션은 10 분, <code>mfa.pendingTtl</code>, 따라서 <code>Max-Age</code>), 오래된 암호는 더 이상 작동하지 않습니다 :</p>
<pre data-lang="bash"><code>$ curl -i localhost:3000/auth/password/reset -c ada.txt --json '{"token":"Rt7k...","password":"a brand new passphrase"}'
HTTP/1.1 200 OK
Set-Cookie: __Host-sid=Yb2d...; Max-Age=600; Path=/; HttpOnly; Secure; SameSite=Lax
{"mfaRequired":true}

$ curl localhost:3000/auth/sign-in --json '{"email":"ada.lovelace@example.com","password":"correct horse battery"}'
{"message":"Invalid email or password","error":"Unauthorized","statusCode":401}</code></pre>
<p>마지막으로, 그레이스의 암호를 추측합니다. 15 분 이내에 여섯 번째 시도는 암호가 검사되기 전에 거부됩니다.</p>
<pre data-lang="bash"><code>$ for i in 1 2 3 4 5 6; do curl -s -o /dev/null -w '%{http_code} ' localhost:3000/auth/sign-in --json '{"email":"grace@example.com","password":"password123"}'; done
401 401 401 401 401 429</code></pre>
<h2 id="graphql-and-websockets">GraphQL 및 WebSockets</h2>
<p>글로벌 가드, <code>@Public()</code>, <code>@CurrentUser()</code> 및 <code>AuthenticationContext</code> 작업은 GraphQL 해결사 및 WebSocket 게이트웨이에서도 작동합니다. 가드는 쿠키와 헤더를 사용해서 그 역할을 합니다.</p>
<p>GraphQL에서, GraphQL <code>context</code>에 <code>req</code>입니다. 따라서 <code>context</code> 옵션은 각 요청에 대해 <code>context</code>를 구축하는 기능이 있어야 합니다. 객체로 주어진 <code>context</code>는 모든 요청을 위한 한 객체가 될 것이며 앱은 시작시에 실패합니다. Nest는 글로벌 가드와 interceptors를 루트 해결자에 실행합니다. 필드 결실을 너무 감시하고 <code>AuthenticationContext</code>를 부여하려면 <code>fieldResolverEnhancers: ['guards', 'interceptors']</code>를 추가하십시오.</p>
<pre data-lang='typescript title="src/app.module"'><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  autoSchemaFile: true,
  subscriptions: { 'graphql-ws': true },
  // Over graphql-ws there is no request per operation: the upgrade request stands in for it.
  context: ({ req, res, extra }) =&gt; ({ req: req ?? extra?.request, res }),
  fieldResolverEnhancers: ['guards', 'interceptors'],
}),</code></pre>
<p><code>graphql-ws</code> 이상, 모든 소켓 공유에 대한 모든 작업은 업그레이드 요청 및 사용자가 쿠키로 다시 인증해야하는 각 작업, 그래서 여기서 기호 아웃은 다음 하나를 중지합니다. <code>@CurrentUser()</code>는 각 작업을 자체 사용자, <code>null</code>를 <code>@Public()</code>에 제공합니다. <code>req.user</code>, 모듈은 요청을 읽는 코드를 설정, 마지막으로 정통 작업이 유지 : 대신 <code>@CurrentUser()</code>를 읽으십시오.</p>
<p>Nest는 게이트웨이 <code>handleConnection()</code>에 가드가 없어서 <code>WsAuthenticator</code>로 손손을 정복합니다.</p>
<pre data-lang='typescript title="src/orders/orders.gateway"'><code>import type { IncomingMessage } from 'node:http';
import { WebSocketGateway, type OnGatewayConnection } from '@nestjs/websockets';
import { WsAuthenticator } from '@nestjs/authentication';
import type { WebSocket } from 'ws';

@WebSocketGateway()
export class OrdersGateway implements OnGatewayConnection {
  constructor(private readonly wsAuthenticator: WsAuthenticator) {}

  async handleConnection(client: WebSocket, request: IncomingMessage) {
    await this.wsAuthenticator.authenticateConnection(client, request);
  }
}</code></pre>
<p>코드 1008 또는 socket.io의 단선(); 게스트를 유지하기 위해, 필요한 옵션이 <code>false</code>인 세 번째 인수를 전달하는 연결이 닫습니다. socket.io로, it reads handshake의 헤더를 읽습니다. 그래서 요청 인수가 갈 수 있습니다. 다른 사이트 페이지의 손잡이는 익명, 십자가-origin 쓰기로. 보안은 다시 모든 메시지를 정복하므로 수정 세션은 중간 연결 작업을 중지합니다. <code>@CurrentUser()</code>는 메시지 당이며, <code>@Public()</code>에 <code>null</code>입니다. <code>client.user</code>는 인증된 마지막 메시지의 사용자를 보유하고 있으며, 한 번 메시지가 자격 증명을 거부합니다. <a href="#/security/authentication#add-sign-up-and-sign-in">↗ cross-origin write</a></p>
<p><a href="#/security/authorization">@nestjs/authorization</a>는 각 메시지의 사용자에 대하여 <code>@Can()</code>를 검사하고, 각 가동은 소켓의 아닙니다.</p>
<h2 id="testing">테스트</h2>
<p>종료 테스트는 실제 <code>AppModule</code>을 부팅, 세 가지 변경. 데이터베이스는 <a href="https://pglite.dev">PGlite</a>, PostgreSQL은 WebAssembly에 컴파일되어 실제 마이그레이션이 적용되므로 테스트는 서버가 필요하지 않습니다. 메일은 <code>InMemoryMailTransport</code>로 이동하여 테스트에 대한 각 이메일을 읽습니다. 그리고 scrypt는 목적에 느리고, 기본 비용에 해시 당 몇 백 밀리 초와 128 MiB의 메모리, 그래서 테스트는 <code>PasswordHasher</code>을 저렴 한 하나. 이 애플리케이션은 또한 부트 스트랩에서 설정을 읽습니다. 그래서 테스트는 테스트 값이 필요합니다.</p>
<pre data-lang='typescript title="vitest.config.e2e.ts"'><code>export default defineConfig({
  // ...
  test: {
    // ...
    env: {
      APP_URL: 'http://localhost:3000',
      JWT_SECRET: 'test-only-jwt-secret-of-at-least-32-bytes',
      TOTP_ENCRYPTION_KEY: 'test-only-totp-key-of-at-least-32-chars',
      GOOGLE_CLIENT_ID: 'store.apps.googleusercontent.com',
      GOOGLE_CLIENT_SECRET: 'test-only-google-secret',
    },
  },
});</code></pre>
<pre data-lang='typescript title="test/auth.e2e-spec"'><code>import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { PGlite } from '@electric-sql/pglite';
import { PasswordHasher } from '@nestjs/authentication';
import { getDrizzleToken } from '@nestjs/drizzle';
import { InMemoryMailTransport, MailTransport } from '@nestjs/mail';
import { drizzle } from 'drizzle-orm/pglite';
import { migrate } from 'drizzle-orm/pglite/migrator';
import { fileURLToPath } from 'node:url';
import request from 'supertest';
import { AppModule } from '../src/app.module.js';
import { VerifyEmailMail } from '../src/auth/email-verification.mailer.js';
import { PasswordResetMail } from '../src/auth/password-reset.mailer.js';

describe('Authentication (e2e)', () =&gt; {
  const pglite = new PGlite(); // PostgreSQL in-process: no server to start
  const mailbox = new InMemoryMailTransport();
  let app: INestApplication;
  const ada = { email: 'ada@example.com', password: 'correct horse battery' };

  beforeAll(async () =&gt; {
    const db = drizzle({ client: pglite });
    // The app's migrations, the authentication tables included.
    await migrate(db, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(getDrizzleToken()) // the database DrizzleModule provides
      .useValue(db)
      .overrideProvider(MailTransport)
      .useValue(mailbox)
      .overrideProvider(PasswordHasher)
      .useValue(new PasswordHasher({ logN: 10 }))
      .compile();
    app = moduleRef.createNestApplication();
    await app.listen(0, '127.0.0.1');
  });

  afterAll(async () =&gt; {
    await app.close();
    await pglite.close();
  });

  it('signs up, verifies the address, then reads the profile with the session cookie', async () =&gt; {
    const res = await request(app.getHttpServer()).post('/auth/sign-up').send(ada).expect(201);
    const cookie = res.headers['set-cookie'][0].split(';')[0];

    const mail = mailbox.assertSent({ to: ada.email, mail: VerifyEmailMail });
    const token = mail.link('/verify-email').searchParams.get('token');
    await request(app.getHttpServer()).post('/auth/email/verify').send({ token }).expect(200);

    await request(app.getHttpServer())
      .get('/me')
      .set('Cookie', cookie)
      .expect(200, { id: res.body.id, email: ada.email, emailVerified: true, roles: ['customer'] });
  });

  it('issues bearer tokens to the mobile app', async () =&gt; {
    const res = await request(app.getHttpServer()).post('/auth/token').send(ada).expect(200);

    await request(app.getHttpServer())
      .get('/orders')
      .set('Authorization', \`Bearer \${res.body.accessToken}\`)
      .expect(200, []);
  });

  it('resets a forgotten password', async () =&gt; {
    await request(app.getHttpServer()).post('/auth/password/forgot').send({ email: ada.email }).expect(202);
    // The email goes out after the response, which doesn't wait for it.
    const mail = await vi.waitFor(() =&gt; mailbox.assertSent({ to: ada.email, mail: PasswordResetMail }));
    const token = mail.link('/reset-password').searchParams.get('token');

    await request(app.getHttpServer())
      .post('/auth/password/reset')
      .send({ token, password: 'a brand new passphrase' })
      .expect(200);
    await request(app.getHttpServer()).post('/auth/sign-in').send(ada).expect(401);
  });

  it('rejects anonymous requests and wrong passwords', async () =&gt; {
    await request(app.getHttpServer()).get('/orders').expect(401);
    await request(app.getHttpServer())
      .post('/auth/sign-in')
      .send({ ...ada, password: 'not the password' })
      .expect(401);
  });
});</code></pre>
<ul>
<li><code>mailbox.assertSent()</code>은 메일 클래스의 주소, 최신 이메일을 찾아 <code>link()</code>는 <code>URL</code>로 경로가 포함된 첫 번째 링크가 반환됩니다. 검증, 리셋 및 마법의 링크에 대한 전체 흐름입니다: 링크를 보내, 그것을 따르십시오.</li>
<li>리셋 이메일은 응답 후 전송됩니다 (<a href="#/security/authentication#reset-forgotten-passwords">Reset forgotten passwords</a> 참조), 그래서 테스트는 <code>vi.waitFor()</code>로 기다립니다. 다른 이메일은 경로 답변 전에 전송됩니다.</li>
<li><code>DrizzleAuthenticationStore</code>은 PostgreSQL에서 PGlite에서 실행됩니다. PGlite는 단일 연결이있어 두 가지 요청이 결코 진정으로 경주하지 않습니다. 상점의 계약 테스트는 PostgreSQL에서 실행됩니다. <a href="#/security/authentication#keep-sessions-and-tokens-in-your-database">↗ contract tests</a></li>
</ul>
<p><code>SessionService.create()</code>은 서명인 경로를 통해 진행하지 않고 테스트 사용자를 서명하기 위해 세션 쿠키를 반환하고 <code>TokenService.issue()</code>는 버퍼 토큰 (통계없이 사용자 용)을 반환합니다. <code>AuthenticationContext</code>를 HTTP없이 읽는 코드를 테스트하려면 사용자로 실행하십시오. <code>run()</code>는 인증 결과를 (사용자 및 선택적으로 세션) 및 실행하는 함수를 사용합니다.</p>
<h2 id="production-checklist">생산 체크리스트</h2>
<ul>
<li>모든 모듈에 대한 저장소를 등록 유지, 으로 유지 세션 및 토큰 데이터베이스에, 그리고 당신의 마이그레이션을 통해 테이블을 적용. 애플리케이션의 모든 인스턴스는 그들을 사용하므로 재시작은 아무도 없습니다. 모듈은 구성된 기능 사용이 등록되지 않는 저장을 시작하지만 <code>NODE_ENV</code>이 <code>production</code>일 때만 설정하거나 메모리에서 실행하는 것을 잊지 않는 배포는 아무것도하지만 시작 로그 라인이 이렇게 말하도록합니다. PostgreSQL에서 <code>concurrent: true</code>로 저장소에 대한 패키지의 계약 테스트를 실행: 그들은 읽고 그 다음 하나의 조건 문이 필요한 곳에 저장을 실패. <a href="#/security/authentication#keep-sessions-and-tokens-in-your-database">↗ Keep sessions and tokens in your database</a></li>
<li><strong>사용자 데이터베이스를 공유하는 모든 애플리케이션에 동일한 기능을 구성합니다.</strong> 각 하나는 서명에서 두 번째 요소에 대해 묻고 어디에나 토큰을 새로 고침했는지 여부를 나타내는 자체 옵션에서 결정합니다. <code>mfa</code>을 구성하는 사용자를 표시하는 어떤 애플리케이션, 그들 중 하나가 있어야, 또는 암호로 하나에 하나 개의 표지를 통해 등록 한 고객 혼자. 마찬가지로 <code>accessToken</code>를 구성, 새로 고침 토큰, 모든 곳에서 서명 아웃 또는 암호 재설정이 다른 사람의 토큰 클라이언트를 서명해야.</li>
<li>실제 프로바이더를 통해 이메일을 보내. <code>SMTP_URL</code>을 설정하거나 다른 운송을 통과. <code>LogMailTransport</code>는 로그를 읽는 사람이 고객이 로그인 할 수 있는지, 로그에 모든 링크를 작성합니다.</li>
<li>세션 쿠키가 <code>Secure</code>이기 때문에 HTTPS를 통해 애플리케이션을 세울 수 있습니다. 웹 앱이 API보다 다른 기원에 실행되면 <code>session.trustedOrigins</code>에서 목록 또는 그 서명 및 마술 링크 요청이 거부되며 <code>POST</code> 요청 및 WebSocket 연결은 익명입니다. <code>Host</code>를 다시 씁니다 프록시 뒤에, 공공의 기원을 나열합니다. <code>cookie.secure</code>를 켜십시오 : 브라우저가 떨어지기 때문에 시작하지 않고 <code>SameSite=None</code> 쿠키가 실패합니다.</li>
<li>Nest 12.1 이상 <code>app.enableCsrfProtection()</code>을 호출하면 동일한 <code>trustedOrigins</code>로 표시됩니다. 이 교차로가 세션 쿠키를 사용하는 모든 경로에 쓰기를 거부합니다.</li>
<li>비밀 관리자에 비밀 유지: JWT 비밀, TOTP 암호화 키, 구글 클라이언트 비밀 및 SMTP 자격. TOTP 키를 2단계 인증에 추가하여 입력합니다. <a href="#/security/authentication#add-two-factor-authentication">↗ Add two-factor authentication</a></li>
<li>검증 및 리셋 페이지를 POST 토큰으로 만들고 <code>APP_URL</code>에서 제공합니다. 이메일 스캐너는 GET 요청과 링크를 따르십시오. 로드에 토큰을 사용하는 페이지는 그(것)들을 지출할 것입니다.</li>
<li><code>forgot</code>을 유지하십시오. <code>forgot</code> 루트가 작동하고 <code>await</code> <code>request()</code>가 아닌 같은 방법을 대답하십시오. 로그인은 여전히 계정이있는 주소에 409 답변; 그 문제에 상관없이, 같은 방법으로 가입하고, 대신 소유자를 이메일을 보내. <a href="#/security/authentication#reset-forgotten-passwords">↗ forgot route</a></li>
<li>Google과 URI를 리디렉션하고 <code>APP_URL</code>을 애플리케이션의 대중적인 기원으로 설정합니다.</li>
<li><strong>scrypt에 대한 서버 크기.</strong> 기본 비용의 각 해시에는 128 MiB가 필요합니다. libuv Threadpool (<code>UV_THREADPOOL_SIZE</code>)를 설정하지 않는 4개의 스레드. 로그인 파열은 서로 뒤에 큐; throttler 그들을 경계.</li>
<li>Redis와 같은 throttler에 대한 공유 저장소를 사용합니다. 각 프로세스의 메모리에 기본 저장 카운트이므로, 모든 인스턴스는 자체와 재시작 또는 카운트를 재설정합니다. 프록시 뒤에 <code>trust proxy</code> 활성화. 많은 IP 주소를 통해 스프레드를 추측하는 암호를 위해, 추적기는 전자 메일을 혼자하는 세 번째 스로틀러 정의를 추가합니다. 고객 잘못 유형이 하루 종일 어느 때보다도 제한을 주며, 서명 및 토큰 발행 이외의 노선에 건너뛰기: 주소를 알고 있는 사람이 그것을 사용할 수 있고, 암호로 서명하여 재설정할 때까지 고객을 유지하십시오.</li>
<li><code>SignInService.rotateSession()</code>과의 권한 변경에 대한 세션을 회전합니다. 로그인한 경우 비밀번호 변경이 완료된 후, 또는 고객이 두단계 인증을 켜거나, 다른 세션을 종료하고 토큰을 새로 고침할 때: <code>SessionService.revokeAll()</code>는 현재 세션을 <code>except</code>, <code>TokenService.revokeAll()</code>로 바꾸는 것입니다. 아직 오래된 암호를 알고있는 것은 여전히 로그인 될 수 있습니다. 비밀번호 재설정은 당신을 위해 이것을 합니다. <a href="#/security/authentication#reset-forgotten-passwords">↗ password reset</a></li>
<li><strong>API 키를 비밀으로 처리하십시오.</strong> 테이블은 자신의 해체만 유지하고, 키는 한 번 표시되어, 생성 된 경우: 누출 된 데이터베이스는 아무도 키를 제공하지 않습니다, 손실 된 키는 다시 보류되고 대체됩니다. 키는 1 년 후에 만료되므로 이전의 작업을하면서 다음을 만들 수 있도록 소유자를 상기시킵니다. <code>cat_</code> 패턴을 비밀 스캐너 (GitHub 비밀 스캔은 사용자 정의 패턴을 가지고) 저장소에 최선을 다하고, 그들을 수정. 키가 방출되지 않은 이벤트와 함께 요청: <code>keyId</code>를 <code>@CurrentSession()</code>에서 로그 키가 무슨 것을 알 필요가. 암호 재설정 또는 로그인 아웃은 누구나 키가 나타날 수 있습니다. 그들은 키를 차단해야 할 경우 그 이벤트에 다시 불러.</li>
<li><strong>감사의 흔적을 유지하십시오.</strong> <code>AuthenticationEvents</code>은 모든 서명 및 서명 아웃, 두 번째 요인 변경, 재사용 된 새로 고침 토큰, 암호 재설정 및 이메일 확인, <code>events$</code> 스트림 및 <code>node:diagnostics_channel</code>에. 보안 팀이 검색 할 수 있는 위치를 저장하십시오. <code>locked: true</code>와 반복 <code>mfa-failed</code> 이벤트에 대한 경고 ( 암호가 추측 코드), 그리고 하나의 소스에서 <code>userId</code>없이 많은 <code>password-reset-requested</code> 이벤트에 (체계는 계정에 대 한 probing), 및 <code>session-touch-failed</code> 이벤트에, 세션 저장소를 거부 쓰기 의미.</li>
<li><code>@nestjs/authorization</code>를 추가하면 <code>AuthorizationModule</code>의 <code>AuthenticationModule</code>를 가져옵니다. Global guards는 가져오기 주문에서 실행되며 인증 세트를 사용자를 필요로 합니다. 다른 순서는 시작에 실패합니다. <code>@nestjs/authorization</code>는 체크를 선언하지 않고 <code>@Public()</code>를 계산합니다. 공개 경로는 <code>@Can.Anyone()</code>가 필요하지 않습니다.</li>
</ul>
<h2 id="the-store-contract">상점 계약</h2>
<p>튜토리얼은 Drizzle을 가진 인증 저장소를 썼습니다. 이 섹션은 6 개의 계약이 다른 ORM과 하나 작성을 위해 어떤 상점을 묻지 않습니다. 상점 인터페이스의 각 방법은 규칙이 방지하고 패키지의 계약 테스트 체크를 통해 doc의 코멘트에 규칙을 제공합니다. <a href="#/security/authentication#keep-sessions-and-tokens-in-your-database">↗ wrote the authentication store with Drizzle</a></p>
<p><strong>Registration.</strong> 저장은 계약 이름에 의해 주입 가능한 <code>AuthenticationStorage</code>에 <code>registerSource()</code>를 가진 그것의 constructor에 자체를 등록하는 정규적인 단일턴 프로바이더입니다: <code>sessions</code>, <code>refreshTokens</code>, <code>mfa</code>, <code>magicLinks</code>, <code>oidcStates</code> 및 <code>emailTokens</code>. 방법 이름은 계약에 걸쳐 결코 반복하지 않습니다, 그래서 하나의 클래스는 모든 6을 구현할 수 있습니다, 또는 여러 클래스는 그들을 분할 할 수 있습니다. 등록은 한 번에 각 상점의 모양을 체크, <code>replace: true</code>를 통과하지 않는 한 이름을 두 번째 저장소를 거부, <code>AuthenticationModule</code> 초기화 될 때 잠금, 각 종류의 국가 생활에 기록. 저장소가 없는 계약은 in-memory default를 사용하며, 모든 것을 재시작하고 인스턴스 사이에 공유하지 않습니다.</p>
<p>옵트인 <code>contracts</code>. 구성하지 않는 한 기능은 자체의 계약을 가져오고, 섹션에 설명. 레지스트리, 생산 경비 및 아래의 규칙은 6과 같은 적용되며 계약 스위트는 <code>contracts</code>의 이름이 있을 때만 확인합니다.</p>
<p>생산 경비. <code>NODE_ENV=production</code>로, 시작은 구성 된 기능 사용이 저장이 없더라도 실패, 각 누락 인터페이스를 명명:</p>
<table>
<thead>
<tr>
<th>제품 설명</th>
<th>계약서</th>
</tr>
</thead>
<tbody><tr>
<td><code>SessionCookieProvider</code></td>
<td><code>sessions</code></td>
</tr>
<tr>
<td><code>accessToken</code>을 설명하고, 새로 고침 토큰</td>
<td><code>refreshTokens</code></td>
</tr>
<tr>
<td><code>accessToken</code>, <code>refreshToken</code> 세트와 <code>false</code></td>
<td>아무도</td>
</tr>
<tr>
<td><code>mfa</code></td>
<td><code>mfa</code></td>
</tr>
<tr>
<td><code>magicLink</code></td>
<td><code>magicLinks</code></td>
</tr>
<tr>
<td><code>magicLink</code>을 <code>code</code>로</td>
<td><code>magicLinkCodes</code>도</td>
</tr>
<tr>
<td><code>handoff</code></td>
<td><code>handoffs</code></td>
</tr>
<tr>
<td><code>oidc</code></td>
<td><code>sessions</code>, <code>oidcStates</code></td>
</tr>
<tr>
<td><code>passkey</code></td>
<td><code>sessions</code>, <code>passkeys</code></td>
</tr>
<tr>
<td><code>passwordReset</code></td>
<td><code>sessions</code>, <code>emailTokens</code></td>
</tr>
<tr>
<td><code>emailVerification</code></td>
<td><code>emailTokens</code></td>
</tr>
</tbody></table>
<p><code>sessions</code> 저장소를 필요로 하는 브라우저를 표시 하는 마법 링크, 세션 프로바이더의 행이 이미 요청; 토큰에 대 한 코드를 교환 하는 애플리케이션 아무도. 2단계 인증은 <code>mfa</code>가 없는 경우: <code>mfa</code> 컨트랙트를 읽지 마십시오. 새로 고침 토큰은 <code>accessToken</code>에서만 존재하므로 <code>refreshToken</code> 세트가 <code>false</code>로 나뉘어 암호 끝 <code>sessions</code>을 혼자 재설정합니다. 구성된 기능의 아무도가 메모리에서 실행 대신 첫 번째 읽기에 실패한다는 계약. 모듈 옵션의 <code>allowInMemoryStorage: true</code>은 어쨌든 인 메모리 저장을 허용하지만, 모든 재시작 또는 배포 표시 모든 사람을 알아서 등록 된 인증자를 잊어, 인스턴스는 어떤 것을 공유하지 않습니다. <a href="#/security/authentication#add-a-sign-in-code-to-the-magic-link-email">↗ exchanges codes for tokens</a></p>
<p><strong>원자가 있어야 하는 방법.</strong> 한 번만 작동한다는 것을 결정하는 것은 한 가지 조건부 문입니다. 쓰기에 따라 읽지 마십시오. 다른 방법은 일반 읽기, 삽입 및 삭제입니다. 새로 만들기 재발행, <code>saveRefreshToken()</code>에서 만료 된 가족의 청소, 먼저 ID 순서에 자신의 행을 잠그십시오 : 다른 주문 deadlock에서 동일한 행을 잠그는 두 개의 문. 아무도 거래가 걸립니다 : 인증 상태는 자체에 작성되며 비즈니스 거래의 일부가 아닙니다.</p>
<table>
<thead>
<tr>
<th>계약 설명.</th>
<th>메서드</th>
<th>반드시</th>
<th>왜</th>
</tr>
</thead>
<tbody><tr>
<td><code>SessionStore</code></td>
<td><code>touchSession()</code></td>
<td>기존의 행의 조건 <code>UPDATE</code>, <code>lastActiveAt</code> 이동 만</td>
<td>로그인 후 세션을 다시 작성하면 다시 가져올 것입니다.</td>
</tr>
<tr>
<td><code>SessionStore</code></td>
<td><code>deleteSession()</code></td>
<td>행을 삭제하는지 여부를 해결하는 <code>DELETE</code>, 행 수에서</td>
<td>한 세션의 두 개의 회전, 또는 회전 및 서명 아웃, 만 하나의 승리 할 수 있다</td>
</tr>
<tr>
<td><code>RefreshTokenStore</code></td>
<td><code>markRefreshTokenUsed()</code></td>
<td><code>UPDATE ... WHERE used_at IS NULL</code>, 카운트 행</td>
<td>한 번에 30 초와 주인 상쾌한 것은 모두 승리하지 않아야 합니다.</td>
</tr>
<tr>
<td><code>MfaStore</code></td>
<td><code>saveTotp()</code></td>
<td>더 큰 <code>lastUsedStep</code>을 유지하는 upsert</td>
<td>기록 저장은 청구된 단계를 다시 열지 않아야 합니다</td>
</tr>
<tr>
<td><code>MfaStore</code></td>
<td><code>claimTotpStep()</code>, <code>consumeRecoveryCode()</code></td>
<td><code>UPDATE</code>, <code>DELETE</code>, 카운트 행</td>
<td>재생 된 코드를 실패해야</td>
</tr>
<tr>
<td><code>MfaStore</code></td>
<td><code>recordMfaFailure()</code></td>
<td>삽입, 그 다음 카운트, 각각은 자신의 것에 전념</td>
<td>평행한 추측의 파열은 모든 것을 낮은 조사를 볼 수 없습니다</td>
</tr>
<tr>
<td><code>MfaStore</code></td>
<td><code>saveRecoveryCodes()</code></td>
<td>하나의 트랜잭션을 설명합니다: 삭제, 다음 삽입.</td>
<td>독자가 절반을 배치 할 수 없다는 것</td>
</tr>
<tr>
<td><code>MagicLinkCodeStore</code></td>
<td><code>saveMagicLinkCode()</code></td>
<td>삽입, 그 다음 카운트, 각각은 자신의 것에 전념</td>
<td>평행한 요구는 주소 당 부호의 모자의 밑에 모든 미끄러짐이 안됩니다</td>
</tr>
<tr>
<td><code>MagicLinkCodeStore</code></td>
<td><code>attemptMagicLinkCodes()</code></td>
<td><code>UPDATE ... SET attempts = attempts + 1 ... RETURNING</code></td>
<td>평행한 추측의 파열은 각각 그들의 자신의 조사를 얻어야 합니다</td>
</tr>
<tr>
<td><code>HandoffStore</code></td>
<td><code>consumeHandoff()</code></td>
<td><code>DELETE ... RETURNING</code></td>
<td>1개의 handoff 부호는 토큰을 두번 발행하지 않아야 합니다</td>
</tr>
<tr>
<td><code>MagicLinkStore</code>, <code>OidcStateStore</code>, <code>EmailTokenStore</code></td>
<td><code>consumeMagicLink()</code>, <code>consumeOidcState()</code>, <code>consumeEmailToken()</code></td>
<td><code>DELETE ... RETURNING</code></td>
<td>두 개의 브라우저에 로그인하거나 두 개의 암호를 설정하지 않아야 합니다.</td>
</tr>
<tr>
<td><code>PasskeyStore</code></td>
<td><code>consumePasskeyChallenge()</code></td>
<td><code>DELETE ... RETURNING</code></td>
<td>도전에 대한 하나의 대답은 두 번에 로그인하지 않아야합니다.</td>
</tr>
<tr>
<td><code>PasskeyStore</code></td>
<td><code>touchPasskey()</code></td>
<td>상태 <code>UPDATE</code>는 카운터를 이동 (또는 0에서 0을 유지), 행을 계산</td>
<td>카운터 6 및 5와 두 개의 답변 중, 낮은 하나는 잃을 필요, 또는 6 재생 될 수</td>
</tr>
</tbody></table>
<p>토큰이 토큰이 언제든 재발견되는지 재발견한 토큰의 가족은 재발견이 너무 멈춰서 저장된 후 성공자입니다. 그리고 공개 항목 (magic link, OIDC logins, email token)은 경계를 유지: 각 저장은 만료된 것을 삭제하고, 캡을 과거에, 어떤 만료 첫번째.</p>
<p><code>touchSession()</code>은 최고의 노력입니다: 실패할 때, 요청은 세션에 읽고, <code>session-touch-failed</code> 이벤트 보고서를 보여줍니다. <code>getSession()</code>는 <code>extra</code>을 <code>SessionCookieProvider.validate()</code>에 대해 일반적으로 사용자를 읽는 것과 동일한 쿼리에 설정할 수 있습니다. <code>createSession()</code>는 그것을받지 않고 <code>listUserSessions()</code>은 설정하지 않습니다.</p>
<p>Prisma. 튜토리얼은 Drizzle과 TypeORM과 같은 테이블에 저장합니다. Prisma 저장소는 다음과 같은 규칙을 따릅니다.</p>
<ul>
<li>조건 업데이트 및 삭제 (<code>touchSession()</code>, <code>deleteSession()</code>, <code>markRefreshTokenUsed()</code>, <code>claimTotpStep()</code>, <code>consumeRecoveryCode()</code>) <code>updateMany()</code> 또는 <code>deleteMany()</code> <code>where</code>의 상태와 <code>count</code> : <code>deleteSession()</code> <code>count &gt; 0</code>을 해결합니다. <code>upsert()</code> for <code>touchSession()</code>: 삭제된 세션을 다시 작성할 수 있습니다.</li>
<li>새로 만들기 재직 (<code>revokeRefreshTokenFamily()</code>, <code>revokeUserRefreshTokens()</code>) 및 <code>saveRefreshToken()</code>의 청소는 id 순서에 있는 그들의 행을 첫째로 잠급니다. <code>updateMany()</code>와 <code>deleteMany()</code>는, 그래서 그들은 <code>$executeRaw</code>와 더불어 익지않는 SQL, 입니다: <code>... WHERE id IN (SELECT id ... ORDER BY id FOR UPDATE)</code>.</li>
<li><strong>saveTotp()</strong>은 <code>GREATEST(..., excluded.last_used_step)</code>가 upsert에 필요합니다. Prisma의 upsert API는 충돌 행에서 표현을 취하지 않습니다. 그래서 <code>$executeRaw</code>과 함께 raw SQL입니다.</li>
<li><code>consume</code> 방법은 <code>where</code> (id 및 <code>consumeEmailToken()</code>, 목적)의 모든 조건과 <code>delete()</code>입니다. <code>P2025</code>를 일치하지 않을 때 <code>undefined</code>를 던지는 것을 의미합니다.</li>
<li><strong>recordMfaFailure()</strong>는 두 개의 문으로 그들의 자신의: 창조(), 그 후 <code>count()</code>. prisma.$transaction ([create, count])는 계산 후 커밋 한 트랜잭션에서 두 개의 실행합니다.</li>
<li><strong>saveRecoveryCodes()</strong>은 거래가 필요한 한 가지 방법입니다. <code>$transaction()</code>, 그 배열 형태가 여기에 맞는다.</li>
</ul>
<p><code>@nestjs/authentication/testing</code>의 스위트와 튜토리얼이 수행됩니다. <code>authenticationStoreContract()</code>는 어떤 시험 주자든지를 위한 케이스를, 당신의 공장 반환을 위한 반환합니다. <code>concurrent: true</code>는 경주를 추가합니다. 평행한 1개의 토큰, 1개의 부호 또는 연결의 평행한 사용, 실패한 부호의 파열, 1개의 회의의 신청, 평행한 삭제를 경주하는 표시 밖으로 및 교체 경주하는 반대 또는 다른 교체를 경주하는 표시하. 연결 풀과 PostgreSQL에 대해 실행, 그 읽는 저장 및 그 다음 쓰기 실패. <code>maxPending</code>는 <strong>테스트</strong>에 구성 된 작은 캡과 함께 폐 항목을 캡을 확인합니다. 이 스위트는 <code>extra</code>를 무시하면 <code>getSession()</code>가 반환되는 것을 비교할 때, 그래서 사용자가 패스를 가입하는 상점.</p>
<h2 id="reference">이름 *</h2>
<h3 id="module-options">모듈 옵션 설명.</h3>
<p><code>AuthenticationModule.forRoot()</code>은 이러한 옵션을 가지고 <code>forRootAsync()</code> 공장은 <code>isGlobal</code> 및 <code>globalGuard</code>를 제외하고, 최고 수준의 유지. 평생은 밀리 초, 또는 <code>'30s'</code>, <code>'15m'</code> 및 <code>'14d'</code>과 같은 문자열, 최대 100 년; 더 긴 한 시작에 실패. 시계를 가지고 있는 각 그룹은 <code>now</code>, 기능 반환 epoch milliseconds, 시험을 위해 가지고 갑니다.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>기본값</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>isGlobal</code></td>
<td><code>true</code></td>
<td>모듈을 세계로 등록합니다.</td>
</tr>
<tr>
<td><code>globalGuard</code></td>
<td><code>true</code></td>
<td><code>AuthenticationGuard</code>을 글로벌 가드로 등록하십시오. <code>false</code>로 경로가 <code>@UseGuards(AuthenticationGuard)</code>를 사용할 때까지 열립니다.</td>
</tr>
<tr>
<td><code>allowInMemoryStorage</code></td>
<td><code>false</code></td>
<td><code>NODE_ENV=production</code>을 시작하면 기능 사용량이 저장되지 않습니다. <a href="#/security/authentication#keep-sessions-and-tokens-in-your-database">데이터베이스에서 세션 및 토큰을 유지</a>하십시오.</td>
</tr>
<tr>
<td><code>session.cookieName</code></td>
<td><code>__Host-sid</code></td>
<td><code>cookie</code> 세션; <code>sid</code> <code>cookie</code>가 <code>__Host-</code> 접두사에서 규칙을 실행할 때.</td>
</tr>
<tr>
<td><code>session.absoluteTtl</code></td>
<td><code>'7d'</code></td>
<td>세션의 최대 수명이지만, 활성화되어 있습니다.</td>
</tr>
<tr>
<td><code>session.idleTtl</code></td>
<td><code>'1d'</code></td>
<td>활동에 의해 확장 된 요원 타임 아웃. <code>0</code> 꺼짐.</td>
</tr>
<tr>
<td><code>session.touchInterval</code></td>
<td><code>'1m'</code></td>
<td>대부분의 상점에 종종 활동이 기록됩니다. <code>idleTtl</code>보다 짧은, 즉, <code>0</code> : 더 긴 한 시작에 실패, 활성 사용자는 idle로 서명 할 것부터.</td>
</tr>
<tr>
<td><code>session.cookie</code></td>
<td><code>secure: true</code>, <code>sameSite: 'lax'</code>, <code>path: '/'</code></td>
<td>쿠키 속성: <code>secure</code>, <code>sameSite</code>, <code>path</code>, <code>domain</code>. <code>HttpOnly</code>는 항상 설정됩니다.</td>
</tr>
<tr>
<td><code>session.trustedOrigins</code></td>
<td>아무도</td>
<td>글쓰기 및 서명을 위해 세션 쿠키를 사용할 수 있는 다른 기원.</td>
</tr>
<tr>
<td><code>session.metadata</code></td>
<td>아무도</td>
<td>각 세션에 저장되는 표시인 요청의 기능. 세션을 관리할 수 있습니다. <a href="#/security/authentication#let-customers-manage-their-sessions">↗ Let customers manage their sessions</a></td>
</tr>
<tr>
<td><code>password.logN</code></td>
<td><code>17</code></td>
<td>sc<code>r</code>y<code>p</code>t 비용 N의 Base-2 loga<code>r</code>ithm, <code>1</code>0에서 22까지의 정수. <code>r</code> (기본 <code>8</code>, <code>32</code>까지), <code>p</code> (<code>1</code>, <code>16</code>까지), <code>keyLength</code> (<code>32</code>) 및 <code>saltLength</code> (<code>16</code>, <code>16</code>에서 다른 매개 변수를 설정. 해시는 대부분의 <code>1</code> GiB 메모리 (<code>1</code>2<code>8</code>·N·<code>r</code> 바이트) 및 <code>16</code> 배의 기본 작업 (N· <code>r</code>·<code>p</code>)에 걸릴 수 있으므로 <code>8</code>, <code>logN</code> 정지 20에서 <code>r</code>.</td>
</tr>
<tr>
<td><code>accessToken.key</code></td>
<td>*필수</td>
<td>최소 32 바이트의 HS256 비밀, 또는 RS256, ES256 또는 EdDSA의 개인 키, PEM 텍스트 또는 <code>KeyObject</code>. JWK 또는 DER 키가 시작에 실패합니다. <code>createPrivateKey()</code>로 가져 오기. <a href="#/security/authentication#issue-tokens-to-the-mobile-app">모바일 앱에 Issue 토큰</a>을 참조하십시오.</td>
</tr>
<tr>
<td><code>accessToken.alg</code></td>
<td>열쇠에서</td>
<td>서명 알고리즘: 비밀을 위한 HS256, 개인 키의 소유.</td>
</tr>
<tr>
<td><code>accessToken.issuer</code>, <code>audience</code></td>
<td>아무도</td>
<td><code>iss</code> 및 <code>aud</code>는 모든 토큰에 기록 및 검사합니다.</td>
</tr>
<tr>
<td><code>accessToken.ttl</code></td>
<td><code>'15m'</code></td>
<td>액세스 토큰 수명.</td>
</tr>
<tr>
<td><code>accessToken.kid</code>, <code>type</code></td>
<td>아무도, <code>JWT</code></td>
<td><code>kid</code> 및 <code>typ</code> 헤더.</td>
</tr>
<tr>
<td><code>refreshToken</code></td>
<td><code>accessToken</code>과</td>
<td><code>false</code>은 토큰을 혼자서 접근하는 데 도움이되며, 새로 고침된 토큰과 <code>RefreshTokenStore</code>는 없습니다. 모바일 앱에 이슈 토큰을 참조하십시오. <a href="#/security/authentication#issue-tokens-to-the-mobile-app">↗ Issue tokens to the mobile app</a></td>
</tr>
<tr>
<td><code>refreshToken.ttl</code></td>
<td><code>'30d'</code></td>
<td>한 개의 새로 고침 토큰의 수명.</td>
</tr>
<tr>
<td><code>refreshToken.absoluteTtl</code></td>
<td><code>'90d'</code></td>
<td>새로워진 가족의 최대 수명은 종종 회전합니다.</td>
</tr>
<tr>
<td><code>mfa.encryption</code></td>
<td>*필수</td>
<td><code>keys</code>, AES-256-GCM <code>keys</code>, 최신의 목록, <code>migratePlaintext</code> (기본 <code>false</code>); 또는 <code>false</code>는 일반 텍스트의 비밀을 저장합니다. 두 팩 인증 추가. <a href="#/security/authentication#add-two-factor-authentication">↗ Add two-factor authentication</a></td>
</tr>
<tr>
<td><code>mfa.issuer</code></td>
<td>아무도</td>
<td>name 인증기 앱쇼.</td>
</tr>
<tr>
<td><code>mfa.window</code></td>
<td><code>1</code></td>
<td>현재 한쪽에 30초의 단계로 0에서 10까지의 정수를 받아 들여다보았습니다.</td>
</tr>
<tr>
<td><code>mfa.maxAttempts</code></td>
<td><code>5</code></td>
<td>모든 코드가 거부되기 전에 <code>lockoutWindow</code> 당 허용되는 실패 코드, 적어도 1의 정수.</td>
</tr>
<tr>
<td><code>mfa.lockoutWindow</code></td>
<td><code>'15m'</code></td>
<td>창이 실패한 코드가 계산됩니다.</td>
</tr>
<tr>
<td><code>mfa.recoveryCodes</code></td>
<td><code>10</code></td>
<td>일괄 처리 코드, 적어도 1의 정수.</td>
</tr>
<tr>
<td><code>mfa.pendingTtl</code></td>
<td><code>'10m'</code></td>
<td>세션이 두 번째 요인을 기다릴 수 있는 방법.</td>
</tr>
<tr>
<td><code>emailVerification.url</code></td>
<td>*필수</td>
<td>페이지 검증 링크가 열립니다. <code>ttl</code> 기본값은 <code>'24h'</code>입니다. 이메일 주소를 확인해주세요. <a href="#/security/authentication#verify-email-addresses">↗ Verify email addresses</a></td>
</tr>
<tr>
<td><code>passwordReset.url</code></td>
<td>*필수</td>
<td>페이지 재설정 링크가 열립니다. <code>ttl</code> 기본값은 <code>'1h'</code>입니다. 재설정 암호를 잊어 버렸습니다. <a href="#/security/authentication#reset-forgotten-passwords">↗ Reset forgotten passwords</a></td>
</tr>
<tr>
<td><code>magicLink.url</code></td>
<td>*필수</td>
<td>페이지 마법 링크가 열립니다. <code>ttl</code> 기본 <code>'15m'</code>. 마법 링크 기호를 추가하십시오. <a href="#/security/authentication#add-magic-link-sign-in">↗ Add magic-link sign-in</a></td>
</tr>
<tr>
<td><code>magicLink.bindToBrowser</code></td>
<td><code>true</code></td>
<td>요청한 브라우저에서만 링크를 수락하십시오.</td>
</tr>
<tr>
<td><code>magicLink.cookie</code></td>
<td><code>secure: true</code></td>
<td><code>__Host-magic_link_tx</code> 거래 쿠키의 특성.</td>
</tr>
<tr>
<td><code>magicLink.code</code></td>
<td>꺼져</td>
<td><code>true</code> 이메일은 각 링크로 코드입니다. <code>length</code> (<code>6</code>, <code>6</code>에서 10 자리), <code>maxAttempts</code> (<code>5</code>는 코드 당 추측) 및 <code>maxPerEmail</code> (<code>3</code> 코드는 주소 당 기다리고 있습니다)를 설정합니다. <a href="#/security/authentication#add-a-sign-in-code-to-the-magic-link-email">로그인 코드를 마술 링크 이메일에 추가</a>하십시오.</td>
</tr>
<tr>
<td><code>handoff.redirectUris</code></td>
<td>*필수</td>
<td>콜백 URL은 로그인이 되었을 수 있으며, 정확히 일치할 수 있습니다. <code>https:</code>, <code>http:</code>는 루프백 주소 또는 앱의 계획입니다. <code>accessToken</code>이 필요합니다. <a href="#/security/authentication#hand-a-magic-link-to-the-mobile-app">모바일 앱에 마법의 링크</a>를 참조하십시오.</td>
</tr>
<tr>
<td><code>handoff.ttl</code></td>
<td><code>'5m'</code></td>
<td>손전등 코드의 일생.</td>
</tr>
<tr>
<td><code>oidc.callbackUrl</code></td>
<td>*필수</td>
<td><code>:provider</code>과 함께 공개 콜백 URL, 프로바이더의 이름의 자리, 또는 그것을 반환하는 요청의 기능. <a href="#/security/authentication#add-sign-in-with-google">"Google과 함께 로그인"</a>을 추가하십시오.</td>
</tr>
<tr>
<td><code>oidc.providers</code></td>
<td>*필수</td>
<td><code>google()</code>, <code>github()</code> 및 <code>microsoft()</code>와 같은 이름의 프로바이더 구성도 디렉터리의 <code>tenant</code> ID를 가지고 있거나, 이름을 반환하는 함수를 사용합니다. "Google과 로그인하십시오"를 참조하십시오. <a href="#/security/authentication#add-sign-in-with-google">↗ Add "Sign in with Google"</a></td>
</tr>
<tr>
<td><code>oidc.redirectAfterLogin</code></td>
<td><code>/</code></td>
<td>로그인이 <code>redirectTo</code>이 없었다면 땅에.</td>
</tr>
<tr>
<td><code>oidc.transactionTtl</code></td>
<td><code>'10m'</code></td>
<td>로그인이 리디렉션과 콜백 사이에 걸릴 수 있는 방법.</td>
</tr>
<tr>
<td><code>oidc.cookie</code></td>
<td><code>secure: true</code></td>
<td><code>__Host-oidc_tx</code> 거래 쿠키의 특성.</td>
</tr>
<tr>
<td><code>oidc.discoveryTtl</code>, <code>clockTolerance</code></td>
<td><code>'1h'</code>, <code>'30s'</code></td>
<td>얼마나 발견 문서가 신뢰할 수 있고 ID 토큰 시간 청구를 위한 리웨이.</td>
</tr>
<tr>
<td><code>passkey.rpId</code>, <code>rpName</code></td>
<td>*필수</td>
<td>이 사이트의 도메인은 passkeys가 경계되고, name device show 를 참고하십시오. passkey sign-in 을 추가하십시오. <a href="#/security/authentication#add-passkey-sign-in">↗ Add passkey sign-in</a></td>
</tr>
<tr>
<td><code>passkey.origins</code></td>
<td>*필수</td>
<td>페이지가 패스키를 등록하고 그와 함께 서명 할 수 있는 기원.</td>
</tr>
<tr>
<td><code>passkey.timeout</code></td>
<td><code>'5m'</code></td>
<td>어떻게 도전이 지속되고, 브라우저의 타임 아웃.</td>
</tr>
<tr>
<td><code>passkey.userVerification</code></td>
<td><code>'required'</code></td>
<td>기기가 고객(제품, 얼굴, PIN)을 확인해야 합니다. <code>'preferred'</code>은 또한 사용자가 제시한 기기를 허용합니다.</td>
</tr>
<tr>
<td><code>passkey.bindToBrowser</code></td>
<td><code>true</code></td>
<td>로그인을 하시면, 해당 옵션에 대해 요청한 브라우저에서만 이용하실 수 있습니다.</td>
</tr>
<tr>
<td><code>passkey.cookie</code></td>
<td><code>secure: true</code></td>
<td><code>__Host-passkey_tx</code> 거래 쿠키의 특성.</td>
</tr>
</tbody></table>
<p><code>emailVerification</code>, <code>passwordReset</code>, <code>magicLink</code> 및 <code>oidc</code> 기능은 동일한 이름의 등록 핸들러가 필요합니다. 다른 사람이 시작하지 않고 하나. <code>NaN</code>는 <code>Number()</code>이 설정되지 않는 환경 변수의 환경 변수를 구성하는 범위를 벗어날 수 있도록 상기의 값이 있습니다.</p>
<h3 id="route-options">노선 옵션 설명.</h3>
<p><code>@Authenticate()</code>은 클래스 또는 방법의 이러한 옵션을 가지고:</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>optional</code></td>
<td>익명의 통화를 통해, <code>null</code> 사용자로서. 나쁜 신조는 여전히 401을 얻을.</td>
</tr>
<tr>
<td><code>mfa</code></td>
<td>검증된 두 번째 인자를 요구합니다: 검증된 세션 또는 <code>amr</code>가 <code>mfa</code>, <code>otp</code> 또는 <code>hwk</code>를 포함한 JWT. API 키가 만족하지 않습니다. 두 요인 인증을 추가하십시오. <a href="#/security/authentication#add-two-factor-authentication">↗ Add two-factor authentication</a></td>
</tr>
<tr>
<td><code>verifiedEmail</code></td>
<td>확인된 이메일 주소를 필요하거나, <code>email_unverified</code>로 403에 응답하십시오. 현재 사용자를 읽으십시오. <a href="#/security/authentication#read-the-current-user">↗ Read the current user</a></td>
</tr>
<tr>
<td><code>providers</code></td>
<td>이 프로바이더 클래스 또는 그 하위 클래스 만, 경로에 정통 할 수 있습니다.</td>
</tr>
</tbody></table>
<h3 id="api-keys">API 키</h3>
<p><code>ApiKeyProvider</code>은 <code>super()</code>의 이러한 옵션을 가지고 있습니다. <a href="#/security/authentication#issue-api-keys-to-partners">파트너에게 이슈 API 키</a> 참조.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>기본값</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>prefix</code></td>
<td>*필수</td>
<td><code>cat_&lt;id&gt;_&lt;secret&gt;</code>: 1에서 16의 더 낮은 케이스 문자와 숫자로 시작된 모든 키를 시작합니다.</td>
</tr>
<tr>
<td><code>realm</code></td>
<td><code>api</code></td>
<td><code>WWW-Authenticate</code> 도전에 현실.</td>
</tr>
</tbody></table>
<p>하위 클래스는 <code>findKey(id)</code>를 구현합니다. <code>key</code>의 저장 해시, 그 사용자 및 그 만료일, 또는 <code>null</code>은 존재하지 않는 키에 대한, revoked, 또는 그 소유자가 사라졌습니다. 생성 ()는 키로 새로운 키를 반환, 한 번 표시, <code>id</code>와 해시 저장. 키로 만든 요청을 위해 세션은 키의 <code>keyId</code> 및 만료됩니다. <code>api-key</code>로 설정된 메서드와 함께.</p>
<h3 id="events">이벤트</h3>
<p><code>AuthenticationEvents</code>는 이벤트 $ 관측 가능한 이벤트에 각 이벤트를 게시하고, Nestjs:authentication:&lt;type&gt; 다이렉트 채널을 Nestjs:austentication:sign-in과 같은.</p>
<table>
<thead>
<tr>
<th>타입</th>
<th>Payload</th>
<th>언제</th>
</tr>
</thead>
<tbody><tr>
<td><code>sign-in</code></td>
<td><code>userId</code>, <code>sessionId</code> 또는 <code>tokenFamilyId</code>, <code>method</code>, <code>mfa</code>, <code>metadata</code></td>
<td><code>SignInService.signIn()</code> 또는 <code>TokenService.issue()</code>가 사용자를 서명합니다.</td>
</tr>
<tr>
<td><code>sign-out</code></td>
<td><code>userId</code>, <code>sessionId</code>, <code>tokenFamilyId</code> 또는 <code>everywhere</code></td>
<td>세션, 새로워진 가족, 또는 그 전부는 종료</td>
</tr>
<tr>
<td><code>mfa-verified</code></td>
<td><code>userId</code>, <code>method</code> (<code>totp</code> 또는 <code>recovery-code</code>)</td>
<td>코드가 허용되었습니다.</td>
</tr>
<tr>
<td><code>mfa-failed</code></td>
<td><code>userId</code>, <code>method</code>, <code>failures</code>, <code>locked</code></td>
<td>비밀번호는 비밀번호입니다.</td>
</tr>
<tr>
<td><code>mfa-enabled</code></td>
<td><code>userId</code>, <code>replaced</code></td>
<td>인증자가 확인되었습니다.</td>
</tr>
<tr>
<td><code>mfa-disabled</code></td>
<td><code>userId</code></td>
<td>인증 및 복구 코드가 제거되었습니다.</td>
</tr>
<tr>
<td><code>recovery-codes-generated</code></td>
<td><code>userId</code>, <code>count</code></td>
<td>복구 코드의 새로운 배치는 이전을 대체</td>
</tr>
<tr>
<td><code>refresh-token-reused</code></td>
<td><code>userId</code>, <code>tokenFamilyId</code></td>
<td>지출된 토큰은 다시 와서 가족이 부활되었습니다.</td>
</tr>
<tr>
<td><code>password-reset-requested</code></td>
<td><code>email</code>, <code>userId</code> (알 수없는 주소에 대한 일관성)</td>
<td>재설정 링크에 대해 누군가가 물었다.</td>
</tr>
<tr>
<td><code>password-reset</code></td>
<td><code>userId</code></td>
<td>새 암호를 재설정 링크 설정</td>
</tr>
<tr>
<td><code>email-verified</code></td>
<td><code>userId</code>, <code>email</code></td>
<td>검증 링크를 사용했습니다.</td>
</tr>
<tr>
<td><code>magic-link-refused</code></td>
<td><code>reason</code> (<code>not-this-browser</code>, <code>unknown</code>, <code>expired</code>, <code>refused</code> 및 <code>code</code> 또한 <code>code</code> 또는 <code>locked</code>), <code>email</code> 용</td>
<td>마법의 링크, 또는 코드를 보내, 아무도 서명</td>
</tr>
<tr>
<td><code>handoff-refused</code></td>
<td><code>reason</code> (<code>unknown</code>, <code>expired</code> 또는 <code>verifier</code>), <code>userId</code></td>
<td>토큰을 발행하지 않은 Handoff 코드</td>
</tr>
<tr>
<td><code>session-touch-failed</code></td>
<td><code>userId</code>, <code>sessionId</code>, <code>error</code></td>
<td><code>SessionStore.touchSession()</code> 실패; 요청이 켜지고, 세션의 요령 마감은 이동하지 않았다</td>
</tr>
<tr>
<td><code>passkey-refused</code></td>
<td><code>reason</code> (<code>browser</code>, <code>challenge</code>, <code>origin</code>, <code>signature</code>, <code>counter</code>, <code>refused</code> 및 기타)</td>
<td>passkey는 아무도에 서명하거나 아무것도 증명</td>
</tr>
</tbody></table>
<h3 id="errors">오류</h3>
<p><code>AuthenticationError</code>은 패키지의 오류의 기본 클래스입니다. 그것은 <code>status</code>를, 그리고 선택적으로 <code>code</code>, <code>details</code> 및 <code>challenge</code> (<code>WWW-Authenticate</code> 우두머리) 운반합니다. 핸들러에서 떼어낸 것 또는 그 호출이, Nest의 자신의 HTTP 예외, GraphQL <code>UNAUTHENTICATED</code>, <code>WsException</code> 또는 <code>RpcException</code>가 됩니다. <code>code</code>는 Nest의 <code>errorCode</code>입니다. HTTP와 GraphQL을 초과하면 예외로 설정되므로 예외 필터는 <code>exception.errorCode</code>을 읽고 Nest는 몸에 넣어 또는 GraphQL의 <code>extensions.originalError</code>. ws 및 rpc 탑재는 동일한 <code>errorCode</code> 열쇠를 나릅니다. 메시지와 refusal은 항상 <code>error</code>로 <code>code</code>를 보냅니다. <code>details</code>, 일반 객체는 <code>details</code>로 전송됩니다. <code>error</code> (<code>cause</code>, 스택)의 다른 것은 클라이언트에 도달합니다. 예를 들어 <code>new AuthenticationError('Too many attempts', options)</code>와 <code>too_many_attempts</code> <code>code</code> 및 <code>retryAfter: 30</code> <code>details</code> 답변 :</p>
<pre data-lang="json"><code>{"message":"Too many attempts","error":"too_many_attempts","statusCode":401,"errorCode":"too_many_attempts","details":{"retryAfter":30}}</code></pre>
<table>
<thead>
<tr>
<th>오류</th>
<th>상태</th>
<th><code>errorCode</code></th>
<th><code>error</code></th>
<th>언제</th>
</tr>
</thead>
<tbody><tr>
<td><code>AuthenticationError</code></td>
<td>401</td>
<td><code>code</code>, 어떤 경우</td>
<td><code>code</code>; 다른 <code>Unauthorized</code> 메시지, 아니 없이</td>
<td>사용자없이 나쁜 신, 또는 <code>requireUser()</code> (메시지, 코드 없음)</td>
</tr>
<tr>
<td><code>JwtError</code></td>
<td>401</td>
<td>아무도</td>
<td><code>Unauthorized</code></td>
<td>토큰은 잘못, 잘못된 서명, 만료, 또는 다른 발행인 또는 청중</td>
</tr>
<tr>
<td><code>RefreshTokenError</code></td>
<td>401</td>
<td>아무도</td>
<td><code>Unauthorized</code></td>
<td>새로 고침 토큰은 유효하지 않고 만료되거나 재사용됩니다. <code>reason</code>은 말한다.</td>
</tr>
<tr>
<td><code>MagicLinkError</code></td>
<td>401</td>
<td><code>not_this_browser</code></td>
<td><code>not_this_browser</code></td>
<td>마법의 링크가 열리고, 또는 그 코드 입력, 그 이외의 브라우저보다 요청, 또는 그 브라우저가 다섯 새로운 사람을 요청 한 후</td>
</tr>
<tr>
<td><code>MfaAlreadyEnrolledError</code></td>
<td>409</td>
<td>아무도</td>
<td><code>Conflict</code></td>
<td>대신에 등록(): 확인된 인증자에 대한 사용자를 위해 true</td>
</tr>
<tr>
<td><code>PasskeyError</code></td>
<td>401</td>
<td><code>passkey_refused</code></td>
<td><code>passkey_refused</code></td>
<td><code>verifyRegistration()</code>이 새로운 패스키를 거부; <code>reason</code>는 왜 말한다.</td>
</tr>
</tbody></table>
<p>프로바이더가 어떤 자격 증명을 인식하지 않을 때, 감시는 <code>missing_credentials</code>, <code>error</code>를 가진 401를 대답하고:</p>
<pre data-lang="json"><code>{"message":"Unauthorized","statusCode":401,"errorCode":"missing_credentials"}</code></pre>
<p>그것은 자격 증명 없이 요청을 커버, stale 또는 알 수없는 세션 쿠키 (무엇으로 계산, 그래서 선택 경로는 작동 유지), 및 경로의 프로바이더가 허용되지 않는 자격 증명. 가드 및 <code>TokenService.issue()</code>는 <code>mfa_required</code>와 401에 응답하여 두 번째 인자가 누락되고, 403은 <code>email_unverified</code>에 이메일 경로, 각 <code>errorCode</code>와 오류로. OIDC 경로는 400에 대한 나쁜 또는 위조 콜백, 401 프로바이더의 답변이 인증 또는 링크 흐름이 서명되지 않은 세션이 없습니다, 403 경우 해결자는 계정 또는 링크 흐름이 다른 사이트에서 시작될 때, 404 프로바이더가 도달 할 수 없거나 잘못 구성 될 때, 프로바이더가 HTTPS 또는 키 설정이로드 될 수 없습니다. <code>SignInService.signIn()</code> 및 <code>MagicLinkService.create()</code>는 다른 기원에서 게시된 요청에 403 응답합니다.</p>
`,
  en: `<p><code>@nestjs/authentication</code> signs users in and tells the rest of your application who they are. It registers a global guard, gives you decorators and an injectable context to read the current user, and ships the parts every sign-in flow needs: server-side sessions, password hashing, email verification and password reset links, TOTP two-factor authentication, magic links, OpenID Connect, access and refresh tokens, and API keys. All of them are built on Node.js built-ins, and they keep their state in your database through a store you write against documented interfaces, with the package's tests to check it. You write what only your application knows: how to load a user, which routes are public, and the endpoints of your sign-in flows.</p>
<blockquote>
<p><strong>Hint</strong> For a complete API built on token sign-in, from an empty project to production, follow <a href="#/tutorials/rest-api-jwt-authentication">Build a REST API with JWT authentication in Node.js</a>.</p>
</blockquote>
<p>In this tutorial, you'll add sign-in to the API of an online store for cat food and supplies. By the end, it will:</p>
<ul>
<li>Sign customers in with a password, with Google, or with a link sent by email, and keep the web app signed in with a session cookie.</li>
<li>Confirm customers' email addresses, and let them reset a forgotten password.</li>
<li>Give the mobile app short-lived bearer tokens and rotating refresh tokens.</li>
<li>Offer two-factor authentication with an authenticator app, and require it to change an account's email address.</li>
<li>Let customers see where they are signed in, and sign out everywhere.</li>
<li>Limit how fast anyone can guess passwords.</li>
<li>Keep its sessions, tokens and pending links in PostgreSQL, through Drizzle (or TypeORM).</li>
<li>Let partners' systems and customers' scripts call the API with keys that customers create and revoke.</li>
</ul>
<p>These are the endpoints you'll build, and the section that adds each one:</p>
<table>
<thead>
<tr>
<th>Endpoint</th>
<th>Section</th>
</tr>
</thead>
<tbody><tr>
<td><code>POST /auth/sign-up</code>, <code>POST /auth/sign-in</code></td>
<td><a href="#/security/authentication#add-sign-up-and-sign-in">Add sign-up and sign-in</a></td>
</tr>
<tr>
<td><code>POST /auth/email/verify</code>, <code>POST /auth/email/verification</code></td>
<td><a href="#/security/authentication#verify-email-addresses">Verify email addresses</a></td>
</tr>
<tr>
<td><code>POST /auth/password/forgot</code>, <code>POST /auth/password/reset</code></td>
<td><a href="#/security/authentication#reset-forgotten-passwords">Reset forgotten passwords</a></td>
</tr>
<tr>
<td><code>GET /me</code>, <code>GET /orders</code>, <code>POST /orders</code></td>
<td><a href="#/security/authentication#read-the-current-user">Read the current user</a></td>
</tr>
<tr>
<td><code>POST /auth/token</code>, <code>POST /auth/token/refresh</code></td>
<td><a href="#/security/authentication#issue-tokens-to-the-mobile-app">Issue tokens to the mobile app</a></td>
</tr>
<tr>
<td><code>POST /auth/mfa/enroll</code>, <code>POST /auth/mfa/replace</code>, <code>POST /auth/mfa/confirm</code>, <code>POST /auth/mfa/verify</code>, <code>PATCH /me/email</code></td>
<td><a href="#/security/authentication#add-two-factor-authentication">Add two-factor authentication</a></td>
</tr>
<tr>
<td><code>GET /auth/oidc/google/login</code>, <code>GET /auth/oidc/google/callback</code></td>
<td><a href="#/security/authentication#add-sign-in-with-google">Add "Sign in with Google"</a></td>
</tr>
<tr>
<td><code>POST /auth/passkeys/registration/options</code>, <code>POST /auth/passkeys/registration</code>, <code>POST /auth/passkeys/authentication/options</code>, <code>POST /auth/passkeys/authentication</code>, <code>GET /auth/passkeys</code>, <code>DELETE /auth/passkeys/:id</code></td>
<td><a href="#/security/authentication#add-passkey-sign-in">Add passkey sign-in</a></td>
</tr>
<tr>
<td><code>POST /auth/magic-link</code>, <code>POST /auth/magic-link/consume</code></td>
<td><a href="#/security/authentication#add-magic-link-sign-in">Add magic-link sign-in</a></td>
</tr>
<tr>
<td><code>POST /auth/magic-link/code</code>, <code>POST /auth/token/code</code></td>
<td><a href="#/security/authentication#add-a-sign-in-code-to-the-magic-link-email">Add a sign-in code to the magic-link email</a></td>
</tr>
<tr>
<td><code>POST /auth/magic-link/hand-off</code>, <code>POST /auth/token/handoff</code></td>
<td><a href="#/security/authentication#hand-a-magic-link-to-the-mobile-app">Hand a magic link to the mobile app</a></td>
</tr>
<tr>
<td><code>GET /auth/sessions</code>, <code>DELETE /auth/sessions/:id</code>, <code>POST /auth/sign-out</code>, <code>POST /auth/sign-out-everywhere</code>, <code>POST /auth/token/revoke</code></td>
<td><a href="#/security/authentication#let-customers-manage-their-sessions">Let customers manage their sessions</a></td>
</tr>
<tr>
<td><code>POST /auth/api-keys</code>, <code>GET /auth/api-keys</code>, <code>DELETE /auth/api-keys/:id</code></td>
<td><a href="#/security/authentication#issue-api-keys-to-partners">Issue API keys to partners</a></td>
</tr>
</tbody></table>
<h2 id="installation">Installation</h2>
<p>Install the package:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/authentication</code></pre>
<p>Request bodies are validated with whatever your application already uses. Every DTO on this page comes twice, as a class with decorators and as a Zod schema, so pick the style you have and skip the other listing.</p>
<p>The tutorial keeps users in memory, behind a <code>UsersRepository</code> class. Replace its method bodies with Prisma, Drizzle, TypeORM, or whatever your application uses; the rest of the code only sees plain <code>User</code> objects. The authentication state (sessions, tokens, authenticators, pending links) moves to PostgreSQL in <a href="#/security/authentication#keep-sessions-and-tokens-in-your-database">Keep sessions and tokens in your database</a>.</p>
<p>Starting with email verification, the application reads settings and secrets from environment variables. Keep them in a <code>.env</code> file during development, and start the application with it:</p>
<pre data-lang="bash"><code>$ npm run start:dev -- --env-file .env</code></pre>
<h2 id="register-the-authentication-module">Register the authentication module</h2>
<p>The package never reads your users table. It asks your code for a user by id, and your code decides what a user is. Here's the store's user. <code>emailVerified</code> records whether the customer proved they own the address; email verification sets it, and placing orders, Google sign-in and magic links depend on it:</p>
<pre data-lang='typescript title="src/users/user.ts"'><code>export type Role = 'customer' | 'staff' | 'admin';

export interface User {
  id: string;
  email: string;
  /** Whether the owner proved the address to us, e.g. by using a magic link. */
  emailVerified: boolean;
  roles: Role[];
}</code></pre>
<p>The repository keeps password hashes to itself. Everything it returns is a <code>User</code> without one, so a user can be returned from a route or written to a log without leaking the hash:</p>
<pre data-lang='typescript title="src/users/users.repository"'><code>import { randomUUID } from 'node:crypto';
import { Injectable } from '@nestjs/common';
import type { User } from './user.js';

interface UserRow extends User {
  passwordHash: string | null;
}

/**
 * In-memory stand-in for your data layer (Prisma, Drizzle, TypeORM, ...).
 * Only \`User\` objects leave this class: password hashes stay inside.
 */
@Injectable()
export class UsersRepository {
  private readonly rows = new Map&lt;string, UserRow&gt;();

  async create(
    email: string,
    { passwordHash = null, emailVerified = false }: { passwordHash?: string | null; emailVerified?: boolean } = {},
  ): Promise&lt;User&gt; {
    const row: UserRow = { id: randomUUID(), email: normalize(email), emailVerified, roles: ['customer'], passwordHash };
    this.rows.set(row.id, row);
    return toUser(row);
  }

  async findById(id: string): Promise&lt;User | null&gt; {
    const row = this.rows.get(id);
    return row ? toUser(row) : null;
  }

  async findByEmail(email: string): Promise&lt;User | null&gt; {
    const row = this.findRow(email);
    return row ? toUser(row) : null;
  }

  /** For password sign-in only. */
  async findCredentials(email: string): Promise&lt;{ user: User; passwordHash: string | null } | null&gt; {
    const row = this.findRow(email);
    return row ? { user: toUser(row), passwordHash: row.passwordHash } : null;
  }

  async updatePasswordHash(id: string, passwordHash: string): Promise&lt;void&gt; {
    const row = this.rows.get(id);
    if (row) {
      row.passwordHash = passwordHash;
    }
  }

  async updateEmail(id: string, email: string): Promise&lt;User | null&gt; {
    const row = this.rows.get(id);
    if (!row) {
      return null;
    }
    row.email = normalize(email);
    row.emailVerified = false; // nobody has proven the new address yet
    return toUser(row);
  }

  private findRow(email: string) {
    const normalized = normalize(email);
    return [...this.rows.values()].find((row) =&gt; row.email === normalized);
  }
}

// As the package passes addresses to handlers: an accent typed as two code points matches the stored one.
const normalize = (email: string) =&gt; email.trim().normalize('NFC').toLowerCase();
const toUser = ({ id, email, emailVerified, roles }: UserRow): User =&gt; ({ id, email, emailVerified, roles: [...roles] });</code></pre>
<pre data-lang='typescript title="src/users/users.module"'><code>import { Module } from '@nestjs/common';
import { UsersRepository } from './users.repository.js';

@Module({
  providers: [UsersRepository],
  exports: [UsersRepository],
})
export class UsersModule {}</code></pre>
<p>Next comes a <strong>credential provider</strong>. A provider looks at an incoming request and returns the user the request proves, or <code>null</code> when the request carries no credentials it understands. <code>SessionCookieProvider</code> reads the session cookie, loads the session, and passes it to your <code>validate()</code> method, which loads the user:</p>
<pre data-lang='typescript title="src/auth/session-auth.provider"'><code>import { Injectable } from '@nestjs/common';
import { AuthenticationRegistry, SessionCookieProvider, type SessionRecord } from '@nestjs/authentication';
import type { User } from '../users/user.js';
import { UsersRepository } from '../users/users.repository.js';

@Injectable()
export class SessionAuth extends SessionCookieProvider&lt;User&gt; {
  constructor(
    private readonly usersRepository: UsersRepository,
    registry: AuthenticationRegistry,
  ) {
    super();
    // Adds this provider to the chain the guard runs for every request.
    registry.registerProvider(this);
  }

  // Called for every request with a live session cookie.
  // Returning null (the user was deleted) ends the session.
  validate(session: SessionRecord) {
    return this.usersRepository.findById(session.userId);
  }
}</code></pre>
<p>Providers are ordinary <code>@Injectable()</code> classes, so they inject whatever they need, and they register themselves: the constructor hands <code>this</code> to <code>AuthenticationRegistry</code>, the package's list of providers, which the guard consults. The base class receives <code>SessionService</code> through property injection, which is why the constructor lists only <code>UsersRepository</code> and the registry. Because <code>validate()</code> runs on every authenticated request, a deleted user loses access right away, not when the session expires. When the users live in the same database as the sessions, the store can read the user in the same query and hand it to <code>validate()</code> as <code>session.extra</code>, so a request costs one read instead of two; <a href="#/security/authentication#keep-sessions-and-tokens-in-your-database">Keep sessions and tokens in your database</a> shows how.</p>
<p>Provide it in a module of your own. <code>AuthModule</code> will hold everything this tutorial adds under <code>src/auth</code>:</p>
<pre data-lang='typescript title="src/auth/auth.module"'><code>import { Module } from '@nestjs/common';
import { UsersModule } from '../users/users.module.js';
import { SessionAuth } from './session-auth.provider.js';

@Module({
  imports: [UsersModule],
  providers: [SessionAuth],
})
export class AuthModule {}</code></pre>
<p>Now register <code>AuthenticationModule</code> in the root module, next to <code>AuthModule</code>:</p>
<pre data-lang='typescript title="src/app.module"'><code>import { Module } from '@nestjs/common';
import { AuthenticationModule } from '@nestjs/authentication';
import { AuthModule } from './auth/auth.module.js';
import { UsersModule } from './users/users.module.js';

@Module({
  imports: [
    AuthenticationModule.forRoot({
      session: {
        absoluteTtl: '14d', // signed out after 14 days, however active
        idleTtl: '3d', // or after 3 days without a request
      },
    }),
    UsersModule,
    AuthModule,
  ],
})
export class AppModule {}</code></pre>
<p><code>forRoot()</code> takes values only: lifetimes, secrets, client ids, the pages your emails link to. No class goes in the options. The credential providers, the handlers that later sections add and the <a href="#/security/authentication#keep-sessions-and-tokens-in-your-database">database store</a> are providers of your own modules, and each registers itself from its constructor, so it lives next to whatever it injects, and the module's options stay plain data. Lifetimes are milliseconds, or strings such as <code>'15m'</code> and <code>'14d'</code>, up to 100 years. <code>@nestjs/jwt</code> counts seconds instead, so a numeric lifetime under a minute logs a warning at startup: <code>3600</code> is 3.6 seconds here, not an hour.</p>
<p>At startup, once every provider's constructor has run, the registry locks and logs the chain it will try:</p>
<pre data-lang="bash"><code>LOG [AuthenticationModule] AuthenticationRegistry: providers SessionAuth</code></pre>
<p>The module also registers a global guard. From now on, <strong>every route requires a signed-in user</strong> and answers <code>401 Unauthorized</code> to anyone else. If your application already has routes that must stay open, such as a health check or the product catalog, mark them with <code>@Public()</code>, which the next section introduces.</p>
<blockquote>
<p><strong>Hint</strong> Sessions are stored in memory until a provider registers a store, and with <code>NODE_ENV</code> set to <code>production</code> the module refuses to start that way. A <a href="#/security/authentication#keep-sessions-and-tokens-in-your-database">later section</a> moves them to your database.</p>
</blockquote>
<h2 id="add-sign-up-and-sign-in">Add sign-up and sign-in</h2>
<p>Validate the request bodies first. Sign-up enforces a minimum password length; sign-in doesn't, so that a password set under an older rule still works:</p>
<pre data-lang='typescript title="src/auth/auth.dto"'><code>import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';

export class SignUpDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(12)
  @MaxLength(128)
  password: string;
}

export class SignInDto {
  @IsEmail()
  email: string;

  @IsString()
  password: string;
}</code></pre>
<p>The same rules as Zod schemas, whose inferred types replace the classes. Nest 12.1 validates any <a href="https://standardschema.dev/">Standard Schema</a> object, from Zod, Valibot or ArkType, through <code>StandardSchemaValidationPipe</code>:</p>
<pre data-lang='typescript title="src/auth/auth.schemas"'><code>import { z } from 'zod';

export const signUpSchema = z.object({
  email: z.email(),
  password: z.string().min(12).max(128),
});
export type SignUpDto = z.infer&lt;typeof signUpSchema&gt;;

export const signInSchema = z.object({
  email: z.email(),
  password: z.string(),
});
export type SignInDto = z.infer&lt;typeof signInSchema&gt;;</code></pre>
<p><code>PasswordHasher</code> hashes passwords with scrypt (<code>crypto.scrypt</code>, on the libuv threadpool, so it doesn't block the event loop), using OWASP's recommended parameters by default. A service wraps the two things the controller needs:</p>
<pre data-lang='typescript title="src/auth/credentials.service"'><code>import { ConflictException, Injectable } from '@nestjs/common';
import { PasswordHasher } from '@nestjs/authentication';
import type { User } from '../users/user.js';
import { UsersRepository } from '../users/users.repository.js';

@Injectable()
export class CredentialsService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly passwordHasher: PasswordHasher,
  ) {}

  async register(email: string, password: string): Promise&lt;User&gt; {
    if (await this.usersRepository.findByEmail(email)) {
      throw new ConflictException('Email already registered');
    }
    // The address is unverified: anyone can type any email into a sign-up form.
    return this.usersRepository.create(email, { passwordHash: await this.passwordHasher.hash(password) });
  }

  /** The user, or \`null\` when the email or the password is wrong. */
  async verify(email: string, password: string): Promise&lt;User | null&gt; {
    const found = await this.usersRepository.findCredentials(email);
    // With no account (or no password), verify() checks a dummy hash, so the
    // response time does not reveal which emails are registered.
    const valid = await this.passwordHasher.verify(password, found?.passwordHash);
    if (!valid || !found?.passwordHash) {
      return null;
    }
    // The cost settings changed since this hash was stored: upgrade it now,
    // while we have the plaintext.
    if (this.passwordHasher.needsRehash(found.passwordHash)) {
      await this.usersRepository.updatePasswordHash(found.user.id, await this.passwordHasher.hash(password));
    }
    return found.user;
  }
}</code></pre>
<ul>
<li><code>verify()</code> with no stored hash checks the password against a dummy hash. An unknown email and a wrong password take the same time and produce the same answer, so neither reveals which emails have accounts.</li>
<li>Passwords are hashed with scrypt from <code>node:crypto</code>, at the parameters OWASP recommends (N=2^17, r=8, p=1: about 128 MiB of memory per hash), on the libuv thread pool. That's a memory-hard function, which bcrypt isn't, and it needs no native dependency. Every hash records the parameters it was made with (<code>$scrypt$ln=17,r=8,p=1$...</code>). When you raise the cost with the <code>password</code> option, <code>needsRehash()</code> tells you which stored hashes to upgrade, and the only moment you can do that is while the user signs in. Until then, <code>verify()</code> tops up the check of an older, cheaper hash to the work of the new parameters, so it still takes as long as an unknown email. Lowering the cost can't be hidden that way: a hash made with the costlier parameters takes longer to check until it's upgraded. The cost has a ceiling of 1 GiB of memory and 16 times the default work per hash, so with <code>r</code> at 8, <code>logN</code> stops at 20. Parameters beyond it fail at startup, and a stored hash made with them never verifies.</li>
<li><code>register()</code> leaves the address unverified. Typing an email into a sign-up form doesn't prove you own it.</li>
</ul>
<p>The controller turns a verified password into a session:</p>
<pre data-lang='typescript title="src/auth/auth.controller"'><code>import { Body, Controller, HttpCode, Post, UnauthorizedException } from '@nestjs/common';
import { Public, SignInService } from '@nestjs/authentication';
import { SignInDto, SignUpDto } from './auth.dto.js';
import { CredentialsService } from './credentials.service.js';

@Public()
@Controller('auth')
export class AuthController {
  constructor(
    private readonly credentialsService: CredentialsService,
    private readonly signInService: SignInService,
  ) {}

  @Post('sign-up')
  async signUp(@Body() body: SignUpDto) {
    const user = await this.credentialsService.register(body.email, body.password);
    await this.signInService.signIn(user.id, { method: 'password' });
    return user;
  }

  @Post('sign-in')
  @HttpCode(200)
  async signIn(@Body() body: SignInDto) {
    const user = await this.credentialsService.verify(body.email, body.password);
    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }
    const { session } = await this.signInService.signIn(user.id, { method: 'password' });
    return { mfaRequired: session.mfa === 'pending' };
  }
}</code></pre>
<p><code>@Public()</code> on the class skips authentication for both routes. <code>SignInService.signIn()</code> is the one place where a first factor becomes a session: this step calls it after a password, and the Google and magic-link steps go through it too. It creates the session and sets the session cookie on the response itself, on Express and Fastify alike, so the controller needs neither <code>@Req()</code> nor <code>@Res()</code>:</p>
<ul>
<li>The cookie, <code>__Host-sid</code>, holds a random 256-bit token and is <code>HttpOnly</code>, <code>Secure</code> and <code>SameSite=Lax</code>. The <code>__Host-</code> prefix tells browsers to accept it only from this host, so a page on another subdomain can't plant a session cookie of its own. Only the token's SHA-256 hash is stored, so a leaked session store can't be replayed as cookies.</li>
<li>It deletes the session this browser had before, which defends against session fixation.</li>
<li>It refuses, with a 403, a sign-in posted from another website's page. Otherwise that page could sign the customer's browser in to an account of the attacker's choosing (login CSRF).</li>
<li><code>method</code> is recorded in the audit trail, which the section on <a href="#/security/authentication#let-customers-manage-their-sessions">managing sessions</a> mentions.</li>
<li><code>mfaRequired</code> stays <code>false</code> until you <a href="#/security/authentication#add-two-factor-authentication">add a second factor</a>.</li>
</ul>
<p>With the Zod schemas, the body parameters declare their schema instead of a class:</p>
<pre data-lang='typescript title="src/auth/auth.controller"'><code>import { signInSchema, signUpSchema, type SignInDto, type SignUpDto } from './auth.schemas.js';
// ...
@Post('sign-up')
async signUp(@Body({ schema: signUpSchema }) body: SignUpDto) {
  // ...
}

@Post('sign-in')
@HttpCode(200)
async signIn(@Body({ schema: signInSchema }) body: SignInDto) {
  // ...
}</code></pre>
<p>Register the controller in <code>AuthModule</code>:</p>
<pre data-lang='typescript title="src/auth/auth.module"'><code>import { Module } from '@nestjs/common';
import { UsersModule } from '../users/users.module.js';
import { AuthController } from './auth.controller.js';
import { CredentialsService } from './credentials.service.js';
import { SessionAuth } from './session-auth.provider.js';

@Module({
  imports: [UsersModule],
  controllers: [AuthController],
  providers: [SessionAuth, CredentialsService],
})
export class AuthModule {}</code></pre>
<blockquote>
<p><strong>Hint</strong> The DTOs are enforced only by a validation pipe: bind <code>ValidationPipe</code> globally, as an <code>APP_PIPE</code> provider of <code>AppModule</code> or with <code>useGlobalPipes()</code> in <code>main.ts</code>. With the Zod schemas, bind <code>StandardSchemaValidationPipe</code> the same way instead: an application uses one or the other. The <a href="#/application/validation">validation</a> page has the options of each.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> Chrome, Firefox and curl treat <code>http://localhost</code> as a secure origin and accept <code>Secure</code> and <code>__Host-</code> cookies from it, so you don't need HTTPS during development. On another host over plain HTTP, such as a LAN address, set <code>cookie.secure</code> to <code>false</code> in the <code>session</code> options there; the cookie is then named <code>sid</code>.</p>
</blockquote>
<p>The session cookie is also protected against cross-site request forgery. Besides <code>SameSite=Lax</code>, the module ignores the cookie on <code>POST</code>, <code>PUT</code>, <code>PATCH</code> and <code>DELETE</code> requests, and on WebSocket handshakes, that come from another origin, judged by the <code>Sec-Fetch-Site</code>, <code>Origin</code> and <code>Host</code> headers, so those requests are anonymous. Clients that send neither <code>Sec-Fetch-Site</code> nor <code>Origin</code>, such as curl and your mobile app, are unaffected. If your web app runs on another origin than the API, list it in <code>session.trustedOrigins</code>.</p>
<p>On Nest 12.1 or later, also call <code>app.enableCsrfProtection()</code> in <code>main.ts</code>. It makes the same decision for every route, with a 403, including the public ones that have no session to protect yet. Pass it the same <code>trustedOrigins</code> as the <code>session</code> options.</p>
<h2 id="verify-email-addresses">Verify email addresses</h2>
<p>Anyone can type any address into the sign-up form. Until the customer proves the address is theirs, by opening a link sent to it, the store treats it as unverified: it won't take orders whose receipts would go there, and it won't let a Google account or a magic link into that account, as later sections show. The package creates and checks the links. Your application sends them, with the mail library of your choice; the store uses <code>@nestjs/mail</code>:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/mail</code></pre>
<p>From this step on, the application reads settings from environment variables. Add the application's public URL to <code>.env</code>. The links in the emails point to pages of the web app there:</p>
<pre data-lang="bash"><code>APP_URL=http://localhost:3000</code></pre>
<blockquote>
<p><strong>Hint</strong> The tutorial reads <code>process.env</code> directly, to stay short. In an application, load the environment through <a href="#/application/configuration"><code>@nestjs/config</code></a> with a validation schema, so a missing or malformed variable stops the application at startup rather than at the first request, and read the values from <code>ConfigService</code>.</p>
</blockquote>
<p>Register <code>MailModule</code> in <code>AppModule</code>. Both modules now read environment variables, so <code>AuthenticationModule</code> switches to <code>forRootAsync()</code>: its factory runs at bootstrap, whereas the argument of <code>forRoot()</code> is evaluated when the file is imported, which was fine while every value was a literal. With <code>@nestjs/config</code>, add <code>inject: [ConfigService]</code> and read the values from the injected service instead. In development, <code>LogMailTransport</code> prints each email to the application's log, so you can follow the links; set <code>SMTP_URL</code> to send real email. <code>FileTemplateEngine</code> renders the bodies of the emails from HTML files in <code>src/mail/templates</code>, one per email:</p>
<pre data-lang='typescript title="src/app.module"'><code>import { FileTemplateEngine, LogMailTransport, MailModule, SmtpTransport } from '@nestjs/mail';
// ...
import { join } from 'node:path';
// ...

@Module({
  imports: [
    MailModule.forRootAsync({
      useFactory: () =&gt; ({
        // Your provider in production. In development, each email (links
        // included) is printed to the log.
        transport: process.env.SMTP_URL ? new SmtpTransport({ url: process.env.SMTP_URL }) : new LogMailTransport(),
        // The emails' HTML: the templates in mail/templates, next to this file
        templates: new FileTemplateEngine({ dir: join(import.meta.dirname, 'mail/templates') }),
        from: 'Accounts &lt;accounts@example.com&gt;',
      }),
    }),
    AuthenticationModule.forRootAsync({
      // ...</code></pre>
<p>The TypeScript compiler doesn't copy HTML files to <code>dist</code>: add the templates to the assets in <code>nest-cli.json</code>, as the <a href="#/application/mail#register-the-mail-module">Mail</a> tutorial shows; it covers the template syntax too.</p>
<p>The verification email is a template. The link goes between double braces, which escape it:</p>
<pre data-lang='html title="src/mail/templates/verify-email.html"'><code>&lt;p&gt;Confirm the email address of your store account:&lt;/p&gt;
&lt;p&gt;&lt;a href="{{ url }}"&gt;Confirm my address&lt;/a&gt;&lt;/p&gt;
&lt;p&gt;If you didn't create an account, ignore this email.&lt;/p&gt;</code></pre>
<p>A mail class renders the email from the template, with the link as its context, and an <code>EmailVerificationHandler</code> connects the package to it: <code>send()</code> delivers a link, and <code>markVerified()</code> records a verified address in your users table. Like a credential provider, a handler registers itself, under the name of the feature it serves:</p>
<pre data-lang='typescript title="src/auth/email-verification.mailer"'><code>import { Injectable } from '@nestjs/common';
import { AuthenticationRegistry, EmailVerificationHandler, type EmailVerificationLink } from '@nestjs/authentication';
import { Mailer, type Mailable } from '@nestjs/mail';
import { UsersRepository } from '../users/users.repository.js';

@Injectable()
export class VerifyEmailMail implements Mailable&lt;EmailVerificationLink&gt; {
  render({ url }: EmailVerificationLink) {
    return {
      subject: 'Confirm your email address',
      template: 'verify-email',
      context: { url },
    };
  }
}

@Injectable()
export class EmailVerificationMailer extends EmailVerificationHandler {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly mailer: Mailer,
    registry: AuthenticationRegistry,
  ) {
    super();
    registry.registerHandler('emailVerification', this);
  }

  async send(link: EmailVerificationLink) {
    await this.mailer.send(VerifyEmailMail, { to: link.email, data: link });
  }

  // Runs when the link is used. It verifies nothing if the address changed since.
  markVerified(userId: string, email: string) {
    return this.usersRepository.markEmailVerified(userId, email);
  }
}</code></pre>
<p><code>markVerified()</code> marks only the address the link was sent to. If the customer has changed their address since, the link verifies nothing. The repository updates the row only while the address matches, which in SQL is one conditional update (<code>UPDATE users SET email_verified = true WHERE id = $1 AND email = $2</code>):</p>
<pre data-lang='typescript title="src/users/users.repository"'><code>/** Only if \`email\` is still the user's address: a link sent to an old one verifies nothing. */
async markEmailVerified(id: string, email: string): Promise&lt;boolean&gt; {
  const row = this.rows.get(id);
  if (!row || row.email !== normalize(email)) {
    return false;
  }
  row.emailVerified = true;
  return true;
}</code></pre>
<p>A feature has two halves: its handler, and its option. Provide the handler in <code>AuthModule</code>, and configure the page the links open. One half without the other fails at startup, with a message naming the missing one:</p>
<pre data-lang='typescript title="src/auth/auth.module"'><code>providers: [
  SessionAuth,
  CredentialsService,
  EmailVerificationMailer,
],</code></pre>
<pre data-lang='typescript title="src/app.module"'><code>AuthenticationModule.forRootAsync({
  useFactory: () =&gt; ({
    session: {
      // ...
    },
    emailVerification: { url: \`\${process.env.APP_URL}/verify-email\` },
  }),
}),</code></pre>
<p>Send the link when a customer signs up:</p>
<pre data-lang='typescript title="src/auth/auth.controller"'><code>import { EmailVerificationService, Public, SignInService } from '@nestjs/authentication';
// ...
constructor(
  private readonly credentialsService: CredentialsService,
  private readonly signInService: SignInService,
  private readonly emailVerificationService: EmailVerificationService,
) {}

@Post('sign-up')
async signUp(@Body() body: SignUpDto) {
  const user = await this.credentialsService.register(body.email, body.password);
  await this.signInService.signIn(user.id, { method: 'password' });
  // The link in this email proves the customer owns the address.
  await this.emailVerificationService.send(user);
  return user;
}</code></pre>
<p>Then add the endpoints. The link opens a page of the web app, which POSTs the token from its URL back to the API: email scanners and link previews follow links in emails with GET requests, and would use it up before the customer clicks.</p>
<pre data-lang='typescript title="src/auth/email-verification.controller"'><code>import { BadRequestException, Body, ConflictException, Controller, HttpCode, Post } from '@nestjs/common';
import { CurrentUser, EmailVerificationService, Public } from '@nestjs/authentication';
import type { User } from '../users/user.js';

@Controller('auth/email')
export class EmailVerificationController {
  constructor(private readonly emailVerificationService: EmailVerificationService) {}

  // Called by the page the link opens, which POSTs the token from its URL.
  @Public()
  @Post('verify')
  @HttpCode(200)
  async verify(@Body('token') token: string) {
    const verified = await this.emailVerificationService.verify(token);
    if (!verified) {
      throw new BadRequestException('Invalid or expired link');
    }
    return { email: verified.email, emailVerified: true };
  }

  // "Send the link again", to the signed-in customer's current address.
  @Post('verification')
  @HttpCode(202)
  async resend(@CurrentUser() user: User) {
    if (user.emailVerified) {
      throw new ConflictException('Email address already verified');
    }
    await this.emailVerificationService.send(user);
  }
}</code></pre>
<ul>
<li><code>EmailVerificationService.send()</code> stores the SHA-256 hash of a random 256-bit token, with the customer's id and the address, and passes the link to your handler. The token itself only exists in the email.</li>
<li>A link works once, for 24 hours (<code>emailVerification.ttl</code>), and only for the address it was sent to. <code>verify()</code> returns <code>null</code> for an unknown, used or expired token, and for an address that has changed since, and the route answers 400.</li>
<li><code>resend</code> isn't <code>@Public()</code>: only a signed-in customer can ask for a new link, and only to their own address, so the route reveals nothing about other accounts.</li>
</ul>
<p>Register the controller:</p>
<pre data-lang='typescript title="src/auth/auth.module"'><code>controllers: [
  AuthController,
  EmailVerificationController,
],</code></pre>
<p>The package can also require a verified address on a route: <code>@Authenticate()</code> with <code>verifiedEmail: true</code> answers a signed-in customer whose address isn't verified with a 403. <a href="#/security/authentication#read-the-current-user">Read the current user</a> uses it for placing orders.</p>
<blockquote>
<p><strong>Hint</strong> <code>LogMailTransport</code> logs the text of each email at the <code>debug</code> level, links included, so never use it where logs are shipped. In production, set <code>SMTP_URL</code>, or pass another transport, such as <code>ResendTransport</code>. The <a href="#/application/mail">Mail</a> tutorial covers the options.</p>
</blockquote>
<h2 id="reset-forgotten-passwords">Reset forgotten passwords</h2>
<p>A customer who forgot their password asks for a link, and chooses a new password on the page it opens. The email that sends the link is another template:</p>
<pre data-lang='html title="src/mail/templates/password-reset.html"'><code>&lt;p&gt;Someone asked to reset the password of your store account.&lt;/p&gt;
&lt;p&gt;&lt;a href="{{ url }}"&gt;Choose a new password&lt;/a&gt;&lt;/p&gt;
&lt;p&gt;The link works once, for an hour. If it wasn't you, ignore this email: your password stays as it is.&lt;/p&gt;</code></pre>
<p>The package owns the tokens; a <code>PasswordResetHandler</code> finds accounts, sends the email, and stores the new password's hash:</p>
<pre data-lang='typescript title="src/auth/password-reset.mailer"'><code>import { Injectable } from '@nestjs/common';
import { AuthenticationRegistry, PasswordResetHandler, type PasswordResetLink } from '@nestjs/authentication';
import { Mailer, type Mailable } from '@nestjs/mail';
import { UsersRepository } from '../users/users.repository.js';

@Injectable()
export class PasswordResetMail implements Mailable&lt;PasswordResetLink&gt; {
  render({ url }: PasswordResetLink) {
    return {
      subject: 'Reset your password',
      template: 'password-reset',
      context: { url },
    };
  }
}

@Injectable()
export class PasswordResetMailer extends PasswordResetHandler {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly mailer: Mailer,
    registry: AuthenticationRegistry,
  ) {
    super();
    registry.registerHandler('passwordReset', this);
  }

  // The link goes to the address the account has stored, and works only while
  // the account keeps that address and this hash: any change invalidates it.
  async findUser(email: string) {
    const found = await this.usersRepository.findCredentials(email);
    return found &amp;&amp; { id: found.user.id, email: found.user.email, passwordHash: found.passwordHash };
  }

  async send(link: PasswordResetLink) {
    await this.mailer.send(PasswordResetMail, { to: link.email, data: link });
  }

  updatePassword(userId: string, passwordHash: string) {
    return this.usersRepository.updatePasswordHash(userId, passwordHash);
  }
}</code></pre>
<p><code>findUser()</code> returns the account's id, its stored address and its stored password hash, <code>null</code> for an account without a password. The link goes to that stored address, never to the one typed into the form: a lookup that ignores accents or dots, as MySQL's default collation does, would otherwise mail one customer's link to whoever typed a lookalike address. A link works only while the address and the hash are unchanged, so a password change, by any route, invalidates the links sent before it. Leaving the address or the hash out is an error, which the package logs instead of sending the link.</p>
<p>If your application hashes passwords with something other than <code>PasswordHasher</code>, such as argon2 or bcrypt, give the handler a <code>hashPassword()</code> method. <code>reset()</code> then stores the hash it returns instead of a scrypt one, so the new password is in the format your sign-in checks:</p>
<pre data-lang='typescript title="src/auth/password-reset.mailer"'><code>import * as argon2 from 'argon2';
// ...
hashPassword(password: string) {
  return argon2.hash(password);
}</code></pre>
<p>It receives the password as the customer typed it, once <code>reset()</code> has accepted it: not empty and at most 4 KiB. A stricter limit of your hasher, such as bcrypt's 72 bytes, is yours to check before you call <code>reset()</code>. When <code>hashPassword()</code> throws, the password and the sign-ins stay as they were, and the link works again.</p>
<p>Enable password reset next to email verification, the handler in <code>AuthModule</code> and the page in the options:</p>
<pre data-lang='typescript title="src/auth/auth.module"'><code>providers: [
  SessionAuth,
  CredentialsService,
  EmailVerificationMailer,
  PasswordResetMailer,
],</code></pre>
<pre data-lang='typescript title="src/app.module"'><code>AuthenticationModule.forRootAsync({
  useFactory: () =&gt; ({
    // ...
    emailVerification: { url: \`\${process.env.APP_URL}/verify-email\` },
    passwordReset: { url: \`\${process.env.APP_URL}/reset-password\` },
  }),
}),</code></pre>
<p>One endpoint takes the address, the other the token and the new password, which follows the sign-up rules:</p>
<pre data-lang='typescript title="src/auth/auth.dto"'><code>// ...

export class EmailDto {
  @IsEmail()
  email: string;
}

/** The token from the reset link, and the new password, under the sign-up rules. */
export class ResetPasswordDto {
  @IsString()
  token: string;

  @IsString()
  @MinLength(12)
  @MaxLength(128)
  password: string;
}</code></pre>
<pre data-lang='typescript title="src/auth/auth.schemas"'><code>export const emailSchema = z.object({
  email: z.email(),
});
export type EmailDto = z.infer&lt;typeof emailSchema&gt;;

/** The token from the reset link, and the new password, under the sign-up rules. */
export const resetPasswordSchema = z.object({
  token: z.string(),
  password: z.string().min(12).max(128),
});
export type ResetPasswordDto = z.infer&lt;typeof resetPasswordSchema&gt;;</code></pre>
<pre data-lang='typescript title="src/auth/password-reset.controller"'><code>import { BadRequestException, Body, Controller, HttpCode, Post } from '@nestjs/common';
import { PasswordResetService, Public } from '@nestjs/authentication';
import { EmailDto, ResetPasswordDto } from './auth.dto.js';

@Public()
@Controller('auth/password')
export class PasswordResetController {
  constructor(private readonly passwordResetService: PasswordResetService) {}

  // The same answer, as fast, whether or not the address has an account:
  // request() returns before it looks the address up.
  @Post('forgot')
  @HttpCode(202)
  forgot(@Body() body: EmailDto) {
    this.passwordResetService.request(body.email);
  }

  // Called by the page the link opens, with the token from its URL and the new password.
  @Post('reset')
  @HttpCode(200)
  async reset(@Body() body: ResetPasswordDto) {
    const result = await this.passwordResetService.reset(body.token, body.password, { signIn: true });
    if (!result) {
      throw new BadRequestException('Invalid or expired link');
    }
    return { mfaRequired: result.signedIn?.session.mfa === 'pending' };
  }
}</code></pre>
<ul>
<li><code>request()</code> returns before it looks the address up. Finding the account, storing the token and sending the email happen after the response, so a request for an address nobody registered gets the same 202, in the same time, as a customer's: the route can't tell anyone who has an account. That's why <code>forgot</code> doesn't <code>await</code> anything. A failure after the response, such as a mail server that is down, is logged.</li>
<li>A link works once, for an hour (<code>passwordReset.ttl</code>), and only while the account still has the address and the password it had when the link was sent.</li>
<li><code>reset()</code> stores the new password's hash, invalidates the customer's other reset links, and ends every session of the account, and every refresh token once the application <a href="#/security/authentication#issue-tokens-to-the-mobile-app">issues them</a>, so whoever knew the old password is signed out everywhere. <a href="#/security/authentication#issue-api-keys-to-partners">API keys</a> live in your own table and stay valid: to cut them off too, revoke them on the <code>password-reset</code> event. A password that is empty or over 4 KiB gets <code>null</code> without spending the link, so the customer can try again. With <code>signIn: true</code>, it then signs the customer in on this browser through <code>SignInService</code>, so a customer with <a href="#/security/authentication#add-two-factor-authentication">two-factor authentication</a> still has to enter a code.</li>
<li>The link proves the address too, so <code>reset()</code> marks it verified, through your <code>markVerified()</code>. That also rescues an account that someone else signed up for with the customer's address: the reset replaces the stranger's password and signs them out.</li>
</ul>
<p>With the Zod schemas:</p>
<pre data-lang='typescript title="src/auth/password-reset.controller"'><code>import { emailSchema, resetPasswordSchema, type EmailDto, type ResetPasswordDto } from './auth.schemas.js';
// ...
@Post('forgot')
@HttpCode(202)
forgot(@Body({ schema: emailSchema }) body: EmailDto) {
  this.passwordResetService.request(body.email);
}

@Post('reset')
@HttpCode(200)
async reset(@Body({ schema: resetPasswordSchema }) body: ResetPasswordDto) {
  // ...
}</code></pre>
<p>Register the controller:</p>
<pre data-lang='typescript title="src/auth/auth.module"'><code>controllers: [
  AuthController,
  EmailVerificationController,
  PasswordResetController,
],</code></pre>
<h2 id="read-the-current-user">Read the current user</h2>
<p><code>@CurrentUser()</code> injects the user that <code>validate()</code> loaded:</p>
<pre data-lang='typescript title="src/users/me.controller"'><code>import { Controller, Get } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import type { User } from './user.js';

@Controller('me')
export class MeController {
  @Get()
  me(@CurrentUser() user: User) {
    return user;
  }
}</code></pre>
<p><code>@CurrentUser('id')</code> injects a single property. <code>@CurrentSession()</code> injects what the provider considers the session: here, the stored session record.</p>
<blockquote>
<p><strong>Hint</strong> Optional: tell the package your user type once, and its types follow. Augment the <code>AuthenticationTypes</code> interface of <code>@nestjs/authentication</code> in a <code>declare module</code> block, with <code>user: User</code> (the tutorial keeps it in <code>src/auth/auth-types.ts</code>). From then on <code>@CurrentUser('key')</code> accepts only keys of <code>User</code> and is typed to return that property, and <code>AuthenticationContext.user</code> and <code>.session</code> are typed too. A <code>sessionExtra</code> key types <code>SessionRecord.extra</code>, what a session store reads along with each session (exported as <code>SessionExtra</code>, <code>unknown</code> without the key). It doesn't type the parameter itself: a parameter decorator has no say over the annotation, so <code>user: User</code> stays on the parameter. And it is one user type for the whole application, so an application with two kinds of principal keeps the annotations instead. The same interface takes <code>refreshTokens: false</code> for an application that <a href="#/security/authentication#issue-tokens-to-the-mobile-app">turns refresh tokens off</a>.</p>
</blockquote>
<pre data-lang='typescript title="src/users/users.module"'><code>@Module({
  controllers: [MeController],
  providers: [UsersRepository],
  exports: [UsersRepository],
})
export class UsersModule {}</code></pre>
<p>Controllers aren't the only code that needs the user. Orders belong to the customer who placed them, and <code>OrdersService</code> reads that customer from <code>AuthenticationContext</code>, so the controller doesn't pass the user down:</p>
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
<pre data-lang='typescript title="src/orders/orders.service"'><code>import { randomUUID } from 'node:crypto';
import { BadRequestException, Injectable } from '@nestjs/common';
import { AuthenticationContext } from '@nestjs/authentication';
import type { Order, OrderItem } from './order.js';

// Stand-in for the products table: product id → price in cents.
const PRICES = new Map([
  ['salmon-kibble-2kg', 2499],
  ['clumping-litter-10l', 1599],
]);

@Injectable()
export class OrdersService {
  private readonly orders: Order[] = [];

  constructor(private readonly authenticationContext: AuthenticationContext) {}

  findMine(): Order[] {
    const { id } = this.authenticationContext.requireUser();
    return this.orders.filter((order) =&gt; order.userId === id);
  }

  place(items: OrderItem[]): Order {
    const { id: userId } = this.authenticationContext.requireUser();
    const total = items.reduce((sum, item) =&gt; sum + this.price(item.productId) * item.quantity, 0);
    const order: Order = { id: randomUUID(), userId, items, total, status: 'pending' };
    this.orders.push(order);
    return order;
  }

  private price(productId: string): number {
    const price = PRICES.get(productId);
    if (price === undefined) {
      throw new BadRequestException(\`Unknown product \${productId}\`);
    }
    return price;
  }
}</code></pre>
<pre data-lang='typescript title="src/orders/orders.controller"'><code>import { Body, Controller, Get, Post } from '@nestjs/common';
import { Authenticate } from '@nestjs/authentication';
import type { OrderItem } from './order.js';
import { OrdersService } from './orders.service.js';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  findMine() {
    return this.ordersService.findMine();
  }

  // Receipts and shipping updates go to the customer's email address,
  // so it must be one they proved.
  @Authenticate({ verifiedEmail: true })
  @Post()
  place(@Body('items') items: OrderItem[]) {
    return this.ordersService.place(items);
  }
}</code></pre>
<p><code>@Authenticate()</code> with <code>verifiedEmail: true</code> lets only customers with a verified address place orders. Anyone else signed in gets a 403 whose <code>error</code> is <code>email_unverified</code>, which tells the web app to ask the customer to open the <a href="#/security/authentication#verify-email-addresses">verification link</a>, or to send it again. It's a 403 rather than a 401: signing in again wouldn't help. <code>GET /orders</code> has no such requirement. By default the guard reads <code>emailVerified</code> from the user that <code>validate()</code> loaded; your <code>EmailVerificationHandler</code> can override <code>isVerified(user)</code> if your user type stores it differently.</p>
<pre data-lang='typescript title="src/orders/orders.module"'><code>import { Module } from '@nestjs/common';
import { OrdersController } from './orders.controller.js';
import { OrdersService } from './orders.service.js';

@Module({
  controllers: [OrdersController],
  providers: [OrdersService],
})
export class OrdersModule {}</code></pre>
<p>Add <code>OrdersModule</code> to the <code>imports</code> of <code>AppModule</code>:</p>
<pre data-lang='typescript title="src/app.module"'><code>UsersModule,
AuthModule,
OrdersModule,</code></pre>
<p><code>AuthenticationContext</code> is a singleton. It reads the current request's user from an <code>AsyncLocalStorage</code> that the module opens around each handler, so it's correct in anything the handler calls or awaits, however many requests run at the same time. <code>requireUser()</code> returns the user, or throws an <code>AuthenticationError</code>, which the module answers with a 401 on any transport. Outside a request, in a queue consumer or a cron job, <code>AuthenticationContext</code> is empty, and its <code>run()</code> method runs a function as a given user. It's also empty in middleware, guards and exception filters, which run outside the handler.</p>
<h2 id="issue-tokens-to-the-mobile-app">Issue tokens to the mobile app</h2>
<p>The store's mobile app authenticates with bearer tokens rather than cookies. It sends a short-lived JWT access token in the <code>Authorization</code> header, and renews it with a long-lived refresh token.</p>
<p>Add a signing secret to <code>.env</code>. It must be at least 32 bytes. Without it, the application refuses to start, naming the option: <code>accessToken.key</code> is required.</p>
<pre data-lang="bash"><code># Generate with: openssl rand -base64 32
JWT_SECRET=</code></pre>
<p>The application both issues and verifies the access tokens, so describe them once, with the <code>accessToken</code> options. The key signs them, and the issuer, audience and lifetime go into every token and are checked on every request:</p>
<pre data-lang='typescript title="src/app.module"'><code>AuthenticationModule.forRootAsync({
  useFactory: () =&gt; ({
    session: {
      // ...
    },
    accessToken: {
      key: process.env.JWT_SECRET!,
      issuer: 'https://api.example.com',
      audience: 'mobile-app',
      ttl: '15m',
    },
  }),
}),</code></pre>
<p>With a secret as the key, tokens are signed with HS256. The second credential provider verifies them. <code>JwtBearerProvider</code> reads the <code>Authorization</code> header, checks the signature against the <code>accessToken</code> key, and <code>exp</code>, <code>iss</code> and <code>aud</code>, and passes the verified claims to your <code>validate()</code>:</p>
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
    // Second in the chain, after SessionAuth (order 0).
    registry.registerProvider(this, { order: 1 });
  }

  // Called after the signature and claims checked out.
  // Returning null (the user was deleted) rejects the token.
  validate({ sub }: JwtClaims) {
    return sub ? this.usersRepository.findById(sub) : null;
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> HS256 with a shared secret suits an API that both issues and verifies its tokens. If other services verify them too, make the <code>accessToken</code> key an ES256 private key: <code>JwtAuth</code> then verifies with its public half, and so can they. To accept tokens from another issuer instead, pass <code>super()</code> its <code>jwks</code> URL, which must be https (plain http only on localhost), or its public <code>key</code>, with <code>issuer</code> and <code>audience</code>: both are required, because an identity provider signs every client's tokens with the same keys. For tokens without an audience, pass <code>audience: false</code> and check the claim that names your client in <code>validate()</code>. Add <code>clockTolerance: '30s'</code> for another issuer's clock, and <code>maxAge: '1h'</code> to reject tokens issued longer ago. A <code>jwks</code> accepts <code>RS256</code> and <code>ES256</code> by default: if your issuer signs with another algorithm, list it in <code>algorithms</code>, such as <code>['PS256']</code>. <code>HS</code> algorithms are refused with a <code>jwks</code>. To share one key set between several providers, pass a <code>JwksClient</code> as <code>jwks</code> instead of a URL; it takes <code>cacheTtl</code> (default <code>'10m'</code>), <code>cooldown</code> (default <code>'30s'</code>) and <code>timeout</code> (default <code>'5s'</code>). Keys are PEM text or a <code>KeyObject</code>; import a JWK with <code>createPublicKey()</code> from <code>node:crypto</code>, passing the JWK as <code>key</code> and <code>'jwk'</code> as <code>format</code>. An empty <code>key</code> or <code>jwks</code>, such as an unset environment variable, fails at startup instead of falling back to the <code>accessToken</code> options. A service that only verifies tokens can leave <code>accessToken</code> out entirely and give <code>super()</code> what it verifies with: the shared <code>key</code>, or the <code>jwks</code> with <code>issuer</code> and <code>audience</code>.</p>
</blockquote>
<p>Provide it in <code>AuthModule</code>:</p>
<pre data-lang='typescript title="src/auth/auth.module"'><code>providers: [
  SessionAuth,
  JwtAuth,
  CredentialsService,
],</code></pre>
<p>For each request, the guard asks the providers in ascending <code>order</code>, and the first one that returns a user wins. <code>SessionAuth</code> registered with the default order, <code>0</code>, and <code>JwtAuth</code> asked for <code>1</code>, so a request with a session cookie is signed in by <code>SessionAuth</code>, and a request with a bearer token, which has no cookie, gets <code>null</code> from <code>SessionAuth</code> and is handled by <code>JwtAuth</code>. The order is given at registration rather than left to the order in which Nest constructs the providers: that one follows the module graph, and changes when a provider moves to another module or an import is added. Two providers asking for the same order fail at startup, naming both. A request with neither gets a 401 with <code>missing_credentials</code> as its <code>errorCode</code>; its <code>WWW-Authenticate</code> header lists what the providers accept: <code>Bearer realm="store"</code>. A token that fails verification gets a 401 that says why, as RFC 6750 describes, for example <code>error="invalid_token", error_description="token expired"</code>. That tells the mobile app to refresh.</p>
<p>Now the endpoints that issue tokens:</p>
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

  // An unknown, expired or reused refresh token gets a 401.
  @Post('refresh')
  @HttpCode(200)
  refresh(@Body('refreshToken') refreshToken: string) {
    return this.tokenService.refresh(refreshToken);
  }
}</code></pre>
<p><code>TokenService.issue()</code> signs an access token with the <code>accessToken</code> options, starts a refresh token, and returns both, with <code>expiresIn</code>, the access token's lifetime in seconds. Refresh tokens are opaque, and stored as hashes. Each one works once: <code>refresh()</code> spends it and returns its successor, with a new access token. The successors of one sign-in form a family. If a spent token comes back, two parties hold it, a thief and the app, so the service revokes the whole family and both have to sign in again. A refresh token that is unknown, expired or reused throws <code>RefreshTokenError</code>, an <code>AuthenticationError</code>, which the module answers with a 401, so <code>refresh</code> needs no error handling of its own.</p>
<p>The <code>amr</code> claim records how the user signed in, and <a href="#/security/authentication#add-two-factor-authentication">two-factor authentication</a> relies on it. <code>issue()</code> stores the <code>claims</code> with the refresh-token family, and <code>refresh()</code> puts them into every access token it mints, so refreshed tokens describe the same sign-in. Keep facts that can change, such as roles, out of <code>claims</code>: they would stay in the tokens for as long as the family lives. <code>validate()</code> loads the current user on every request instead.</p>
<p>Some claims describe the session rather than the user, such as the workspace a multi-tenant app is working in. To change one, pass <code>refresh()</code> a <code>claims</code> function. It receives a copy of the family's claims and the user's ID, and returns the claims for the new access token and for every later refresh of the family. It can be async, and it can throw to refuse the change, which leaves the refresh token unspent:</p>
<pre data-lang="typescript"><code>@Post('workspace')
@HttpCode(200)
switchWorkspace(@Body() { refreshToken, workspaceId }: SwitchWorkspaceDto) {
  return this.tokenService.refresh(refreshToken, {
    claims: async (claims, userId) =&gt; {
      if (!(await this.workspacesService.isMember(userId, workspaceId))) {
        throw new ForbiddenException();
      }
      return { ...claims, workspace: workspaceId };
    },
  });
}</code></pre>
<p>The service ignores <code>amr</code>, <code>auth_time</code> and the registered JWT claims (<code>sub</code>, <code>iss</code>, <code>exp</code> and the rest) in what the function returns: <code>amr</code> and <code>auth_time</code> keep their values from the sign-in, and the service sets the others as on any refresh, so a switch can't change the user or add a second factor. Like two refreshes of the same token, a switch and a refresh sent at the same time count as a reuse, so the client should wait for one to finish before it starts the other.</p>
<p>A service that signs short-lived access tokens and has its clients sign in again can turn refresh tokens off. With <code>refreshToken</code> set to <code>false</code>, <code>issue()</code> returns <code>accessToken</code> and <code>expiresIn</code> alone, and stores nothing, so the application needs no <code>RefreshTokenStore</code>. The token endpoint's response has no refresh token: clients sign in again when the access token expires. <code>refresh()</code> and <code>revoke()</code> throw, saying refresh tokens are disabled, and <code>revokeAll()</code> does nothing. The second factor and the <code>amr</code> claim work as before. Declare <code>refreshTokens: false</code> on <code>AuthenticationTypes</code> too, so <code>issue()</code> is typed to return an <code>AccessTokenResult</code> rather than a <code>TokenPair</code>:</p>
<pre data-lang='typescript title="src/app.module"'><code>AuthenticationModule.forRootAsync({
  useFactory: () =&gt; ({
    accessToken: {
      key: process.env.JWT_SECRET!,
      // ...
    },
    refreshToken: false,
  }),
}),</code></pre>
<pre data-lang='typescript title="src/auth/auth-types.ts"'><code>declare module '@nestjs/authentication' {
  interface AuthenticationTypes {
    // ...
    refreshTokens: false;
  }
}</code></pre>
<p>The option is what runs; the declaration only tells the compiler. An application that sets the option without the declaration gets no refresh token at run time, typed as a string, and <code>refresh()</code> throws on it. <code>refreshToken</code> set to <code>false</code> without <code>accessToken</code> changes nothing, and logs a warning at startup.</p>
<p>Register the controller:</p>
<pre data-lang='typescript title="src/auth/auth.module"'><code>controllers: [
  AuthController,
  EmailVerificationController,
  PasswordResetController,
  TokensController,
],</code></pre>
<h2 id="add-two-factor-authentication">Add two-factor authentication</h2>
<p>Customers can protect their accounts with an authenticator app (time-based one-time passwords, or TOTP). Configure <code>mfa</code> in <code>AppModule</code>:</p>
<pre data-lang='typescript title="src/app.module"'><code>AuthenticationModule.forRootAsync({
  useFactory: () =&gt; ({
    // ...
    mfa: {
      issuer: 'example.com',
      encryption: { keys: [process.env.TOTP_ENCRYPTION_KEY!] },
    },
  }),
}),</code></pre>
<p>The server has to read a TOTP secret back to check codes, so, unlike a password, it can't be hashed. <code>MfaService</code> encrypts each secret with AES-256-GCM before it reaches storage, bound to its user, and decrypts it only to verify a code. Anyone holding a copy of your database, but not the key, can't generate codes. The key is required: configuring <code>mfa</code> without <code>encryption</code> throws at startup. (<code>encryption: false</code> stores plaintext on purpose, for tests.) A secret shorter than 128 bits never verifies: <code>enroll()</code> makes 160, but secrets imported from another system may be shorter, and their users enroll again.</p>
<p>Add the key to <code>.env</code>. A string key must be at least 32 characters of random data:</p>
<pre data-lang="bash"><code># Generate with: openssl rand -base64 32
TOTP_ENCRYPTION_KEY=</code></pre>
<blockquote>
<p><strong>Hint</strong> To rotate the key, put a new one first in <code>keys</code> and keep the old one after it. The first key encrypts, every listed key decrypts, and secrets are re-encrypted with the new key as they're used. Remove the old key once nothing uses it. Keys need no names: each encrypted secret records an id derived from its key.</p>
</blockquote>
<p>Two-factor authentication is off unless <code>mfa</code> is configured. Without it, <code>MfaService.isEnrolled()</code> answers <code>false</code> without reading the store, so sign-ins never ask for a code, and every other <code>MfaService</code> method throws <code>MFA is not configured</code> before touching storage. Removing <code>mfa</code> from the options turns two-factor authentication off for every customer, including those who already enrolled an authenticator.</p>
<p>The MFA endpoints enroll an authenticator, confirm it, and complete a sign-in:</p>
<pre data-lang='typescript title="src/auth/mfa.controller"'><code>import { Body, Controller, HttpCode, Post, UnauthorizedException } from '@nestjs/common';
import { Authenticate, CurrentUser, MfaService, Public, SignInService } from '@nestjs/authentication';
import type { User } from '../users/user.js';

@Controller('auth/mfa')
export class MfaController {
  constructor(
    private readonly mfaService: MfaService,
    private readonly signInService: SignInService,
  ) {}

  // Returns the otpauth:// URI for the web app to show as a QR code,
  // and the secret for people who type it in instead.
  @Post('enroll')
  enroll(@CurrentUser() user: User) {
    return this.mfaService.enroll(user.id, user.email);
  }

  // A new phone. The current authenticator keeps working until /confirm
  // receives a code from the new one.
  @Authenticate({ mfa: true })
  @Post('replace')
  replace(@CurrentUser() user: User) {
    return this.mfaService.enroll(user.id, user.email, { replace: true });
  }

  // The first code proves the authenticator works, and that this browser has
  // it: the session passes the second factor from here on, under a new cookie.
  // Recovery codes are shown once.
  @Post('confirm')
  @HttpCode(200)
  async confirm(@CurrentUser('id') userId: string, @Body('code') code: string) {
    if (!(await this.signInService.confirmMfa(userId, code))) {
      throw new UnauthorizedException('Invalid code');
    }
    return { recoveryCodes: await this.mfaService.generateRecoveryCodes(userId) };
  }

  // Second step of signing in. A pending session counts as signed in
  // nowhere, so the route is public: completeMfa() reads the session cookie.
  @Public()
  @Post('verify')
  @HttpCode(200)
  async verify(@Body('code') code: string | undefined, @Body('recoveryCode') recoveryCode: string | undefined) {
    const issued = await this.signInService.completeMfa({ code, recoveryCode });
    if (!issued) {
      throw new UnauthorizedException('Invalid code');
    }
    return { mfa: issued.session.mfa };
  }
}</code></pre>
<ul>
<li><code>enroll()</code> stores a new, unconfirmed secret, and returns it with an <code>otpauth://</code> URI that the web app shows as a QR code. Once an authenticator is confirmed, <code>enroll()</code> refuses to overwrite it and throws <code>MfaAlreadyEnrolledError</code>, which the module answers with a 409, <code>Authenticator already enrolled</code>. Overwriting it would switch two-factor authentication off until the new one was confirmed.</li>
<li><code>replace</code> handles a new phone. <code>enroll()</code> with <code>replace: true</code> stages a second secret, and the current authenticator keeps working until <code>confirm()</code> receives a code from the new one. <code>@Authenticate()</code> with <code>mfa: true</code> makes the route require a verified second factor, so a stolen password alone can't swap in someone else's authenticator.</li>
<li><code>SignInService.confirmMfa()</code> activates the authenticator once it produces a valid code, so a mistyped secret can't lock anyone out. That code also proves this browser has the authenticator, so the session becomes verified, under a new cookie: the customer can use the routes that require a second factor right away, without signing in again. A confirmation sent with a bearer token, which has no session, only activates the authenticator. The ten recovery codes the route returns are shown only this once, and stored under a slow hash salted with the customer's id, so a copy of the database doesn't reveal them.</li>
<li>Once an authenticator is confirmed, <code>SignInService.signIn()</code> creates <strong>pending</strong> sessions for that user. A pending session isn't signed in anywhere: routes that need a user answer with a 401 and <code>"errorCode": "mfa_required"</code>, which tells the web app to ask for a code. That's why <code>verify</code> is <code>@Public()</code>. <code>completeMfa()</code> reads the session from this browser's cookie, checks a code or a recovery code, and rotates the session to a new id with <code>mfa: 'verified'</code>, setting the new cookie. A pending session expires after 10 minutes (<code>mfa.pendingTtl</code>), not after the 14 days of <code>session.absoluteTtl</code>: a pending cookie is half a credential. Verifying the code gives the session its full lifetime.</li>
<li><code>completeMfa()</code> only acts on the session cookie. A request with a bearer token and no cookie gets a 401.</li>
<li>Codes are accepted 30 seconds either side of now, and each code works once. After 5 wrong codes in 15 minutes, the account refuses every code, right ones included, until the window passes. Each attempt is counted before it's checked, so sending guesses in parallel doesn't get around the limit.</li>
</ul>
<p>A verified second factor can also be required for individual routes, which is called step-up authentication. The store requires it to change the email address, since that's how an account is recovered. The new address arrives in the <code>EmailDto</code> of <a href="#/security/authentication#reset-forgotten-passwords">Reset forgotten passwords</a>. Add the route, with <code>@Authenticate()</code>:</p>
<pre data-lang='typescript title="src/users/me.controller"'><code>import { Body, ConflictException, Controller, Get, Patch } from '@nestjs/common';
import { Authenticate, CurrentUser, EmailVerificationService } from '@nestjs/authentication';
import { EmailDto } from '../auth/auth.dto.js';
import type { User } from './user.js';
import { UsersRepository } from './users.repository.js';

@Controller('me')
export class MeController {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly emailVerificationService: EmailVerificationService,
  ) {}

  @Get()
  me(@CurrentUser() user: User) {
    return user;
  }

  // The email address is how an account is recovered: changing it needs a
  // session (or token) that passed the second factor.
  @Authenticate({ mfa: true })
  @Patch('email')
  async changeEmail(@CurrentUser('id') userId: string, @Body() body: EmailDto) {
    if (await this.usersRepository.findByEmail(body.email)) {
      throw new ConflictException('Email already registered');
    }
    const user = await this.usersRepository.updateEmail(userId, body.email);
    if (user) {
      // The new address is unverified until the customer uses this link.
      await this.emailVerificationService.send(user);
    }
    return user;
  }
}</code></pre>
<p>With the Zod schema:</p>
<pre data-lang='typescript title="src/users/me.controller"'><code>import { emailSchema, type EmailDto } from '../auth/auth.schemas.js';
// ...
@Authenticate({ mfa: true })
@Patch('email')
async changeEmail(@CurrentUser('id') userId: string, @Body({ schema: emailSchema }) body: EmailDto) {
  // ...
}</code></pre>
<p>Every route already requires a signed-in user; <code>@Authenticate()</code> adjusts how. With <code>mfa: true</code>, a cookie session passes once it's verified. A customer who hasn't enrolled an authenticator can't pass it, so the web app asks them to enroll first.</p>
<p>The new address is unverified, so the route sends a verification link to it, and the customer can't place orders until they use it. The links sent to the old address stop working: they verify only the address they were sent to.</p>
<p>The mobile app must not become a way around the second factor, and it can't be: like <code>signIn()</code>, <code>TokenService.issue()</code> gives a customer with a confirmed authenticator no tokens without a code. It answers 401 with <code>"errorCode": "mfa_required"</code>, which tells the app to ask for one. The app then sends the password again, with the code. Add the code to the body:</p>
<pre data-lang='typescript title="src/auth/auth.dto"'><code>import { IsEmail, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

// ...

/** The mobile app's sign-in: a password, and a code once the customer has an authenticator. */
export class TokenRequestDto extends SignInDto {
  @IsOptional()
  @IsString()
  code?: string;

  @IsOptional()
  @IsString()
  recoveryCode?: string;
}</code></pre>
<pre data-lang='typescript title="src/auth/auth.schemas"'><code>/** The mobile app's sign-in: a password, and a code once the customer has an authenticator. */
export const tokenRequestSchema = signInSchema.extend({
  code: z.string().optional(),
  recoveryCode: z.string().optional(),
});
export type TokenRequestDto = z.infer&lt;typeof tokenRequestSchema&gt;;</code></pre>
<p>And pass it on as the <code>secondFactor</code>:</p>
<pre data-lang='typescript title="src/auth/tokens.controller"'><code>@Post()
@HttpCode(200)
async issue(@Body() body: TokenRequestDto) {
  const user = await this.credentialsService.verify(body.email, body.password);
  if (!user) {
    throw new UnauthorizedException('Invalid email or password');
  }
  return this.tokenService.issue(user.id, {
    method: 'password',
    // \`amr\` goes into this access token and into every refreshed one.
    claims: { amr: ['pwd'] },
    // Checked only for customers with an authenticator.
    secondFactor: { code: body.code, recoveryCode: body.recoveryCode },
  });
}</code></pre>
<pre data-lang='typescript title="src/auth/tokens.controller"'><code>import { tokenRequestSchema, type TokenRequestDto } from './auth.schemas.js';
// ...
@Post()
@HttpCode(200)
async issue(@Body({ schema: tokenRequestSchema }) body: TokenRequestDto) {
  // ...
}</code></pre>
<p>A request without a code isn't counted as a failed attempt, so the app can find out whether it needs one. A verified code adds <code>mfa</code> to the <code>amr</code> claim. <code>JwtBearerProvider</code> treats a token whose <code>amr</code> contains <code>mfa</code>, <code>otp</code> or <code>hwk</code> as verified, so it passes <code>mfa: true</code> routes. Refreshed tokens carry the same <code>amr</code> as the sign-in that started their family, so a mobile app that signed in with a code stays verified until its refresh tokens expire or are revoked. <code>issue()</code> never takes those three values from your own <code>claims</code>: it drops them, with a warning in the log, and adds <code>mfa</code> only once it has verified a code, so an application can't mint a verified token by accident.</p>
<p>Register the controller:</p>
<pre data-lang='typescript title="src/auth/auth.module"'><code>controllers: [
  // ...
  TokensController,
  MfaController,
],</code></pre>
<h3 id="turn-off-two-factor-authentication">Turn off two-factor authentication</h3>
<p><code>MfaService.disable()</code> removes the customer's authenticator and their recovery codes, and emits <code>mfa-disabled</code>. Add a route to <code>MfaController</code>, with <code>SessionService</code> and <code>TokenService</code> injected into its constructor:</p>
<pre data-lang='typescript title="src/auth/mfa.controller"'><code>// Takes a verified session and a fresh code: a session left signed in on a
// shared computer isn't enough.
@Authenticate({ mfa: true })
@Post('disable')
@HttpCode(204)
async disable(
  @CurrentUser('id') userId: string,
  @CurrentSession() current: SessionRecord,
  @Body('code') code: string,
) {
  if (!(await this.mfaService.verifyTotp(userId, code))) {
    throw new UnauthorizedException('Invalid code');
  }
  await this.mfaService.disable(userId);
  // The other sessions and refresh tokens passed the second factor, and still would.
  await this.sessionService.revokeAll(userId, { except: current.id });
  await this.tokenService.revokeAll(userId);
}</code></pre>
<ul>
<li><code>@Authenticate()</code> with <code>mfa: true</code> is the minimum: without it, a stolen password alone could turn the second factor off. An API key never passes it. It doesn't prove the customer is at the keyboard now, though: a session stays verified for its whole lifetime. So the route asks for a code as well. <code>verifyTotp()</code> resolves <code>false</code> for a wrong code, counts toward the same lockout as signing in, and each code works once.</li>
<li><code>disable()</code> deletes every recovery code along with the authenticator, and drops a replacement staged by <code>replace</code> that was never confirmed. Enrolling again starts from scratch, with a new batch of recovery codes.</li>
<li><code>disable()</code> leaves sessions and tokens alone. The customer's other verified sessions would keep passing <code>mfa: true</code> routes, and so would their refresh-token families, whose <code>amr</code> keeps <code>mfa</code> on every refresh. The route ends them, keeping this browser's session. Access tokens already issued stay valid until they expire. Sent with a bearer token, the request has no session id to keep: every session ends, and <code>TokenService.revokeAll()</code> signs that client out too.</li>
<li>A session still waiting for its second factor can't complete it, since there's no authenticator left to check a code against. <code>revokeAll()</code> ends it with the others.</li>
<li>A customer whose enrollment was never confirmed has no verified session, so this route refuses them. To cancel such an enrollment, call <code>disable()</code> from a route without it while <code>isEnrolled()</code> is <code>false</code>, or call <code>enroll()</code> again.</li>
</ul>
<h2 id="add-sign-in-with-google">Add "Sign in with Google"</h2>
<blockquote>
<p><strong>Hint</strong> This section signs a browser in with a session cookie. For an API with bearer tokens, where the web or mobile app gets an ID token from Google's own sign-in library and the API exchanges it for its own JWTs, follow <a href="#/tutorials/google-login">Add Google login to a Node.js API</a>.</p>
</blockquote>
<p>In the Google Cloud console, create an OAuth client ID of type <strong>Web application</strong>, and add this authorized redirect URI (and the production one, when you deploy):</p>
<pre data-lang="bash"><code>http://localhost:3000/auth/oidc/google/callback</code></pre>
<p>Add the client's credentials to <code>.env</code>, next to <code>APP_URL</code>:</p>
<pre data-lang="bash"><code>GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=</code></pre>
<p>The first time someone signs in with Google, your application has to decide which local account that Google account belongs to. Store the link as a (provider, subject) pair, where the subject is Google's stable id for the account. Emails change; subjects don't. Add an identities table to the repository:</p>
<pre data-lang='typescript title="src/users/users.repository"'><code>@Injectable()
export class UsersRepository {
  private readonly rows = new Map&lt;string, UserRow&gt;();
  /** \`provider:subject\` → user id, e.g. \`google:1098...\` */
  private readonly identities = new Map&lt;string, string&gt;();

  // ...

  async findByIdentity(provider: string, subject: string): Promise&lt;User | null&gt; {
    const id = this.identities.get(\`\${provider}:\${subject}\`);
    return id ? this.findById(id) : null;
  }

  async linkIdentity(id: string, provider: string, subject: string): Promise&lt;User | null&gt; {
    this.identities.set(\`\${provider}:\${subject}\`, id);
    return this.findById(id);
  }</code></pre>
<p>The package asks an <code>OidcAccountResolver</code> for that decision:</p>
<pre data-lang='typescript title="src/auth/account-linker.ts"'><code>import { ConflictException, ForbiddenException, Injectable } from '@nestjs/common';
import {
  AuthenticationRegistry,
  OidcAccountResolver,
  type OAuthTokens,
  type OidcProfile,
  type OidcResolveContext,
} from '@nestjs/authentication';
import { UsersRepository } from '../users/users.repository.js';

@Injectable()
export class AccountLinker extends OidcAccountResolver {
  constructor(
    private readonly usersRepository: UsersRepository,
    registry: AuthenticationRegistry,
  ) {
    super();
    registry.registerHandler('oidc', this);
  }

  async resolveUser(profile: OidcProfile, _tokens: OAuthTokens, { linkTo }: OidcResolveContext) {
    const linked = await this.usersRepository.findByIdentity(profile.provider, profile.subject);

    // "Connect Google" from the account page: link to the signed-in customer.
    if (linkTo) {
      if (linked &amp;&amp; linked.id !== linkTo.id) {
        throw new ConflictException('This Google account belongs to another customer');
      }
      return this.usersRepository.linkIdentity(linkTo.id, profile.provider, profile.subject);
    }

    // A returning Google account: sign in the user it is linked to.
    if (linked) {
      return linked;
    }

    // First visit. Trust only an address Google verified, or anyone could
    // claim any account.
    if (!profile.email || !profile.emailVerified) {
      return null; // 403
    }
    const existing = await this.usersRepository.findByEmail(profile.email);
    if (!existing) {
      const user = await this.usersRepository.create(profile.email, { emailVerified: true });
      return this.usersRepository.linkIdentity(user.id, profile.provider, profile.subject);
    }
    // Link by email only if the account's owner proved the address to us too.
    // Otherwise whoever signed up with it, with a password of their choosing,
    // would share the account with the customer.
    if (!existing.emailVerified) {
      throw new ForbiddenException('Sign in with your password, then connect Google from your account');
    }
    return this.usersRepository.linkIdentity(existing.id, profile.provider, profile.subject);
  }
}</code></pre>
<p>Linking by email needs both sides to have verified the address:</p>
<ul>
<li><strong>Google must have verified it</strong> (<code>profile.emailVerified</code>). Otherwise, anyone could create a Google account with a customer's address and take over their account at the store. Returning <code>null</code> refuses the sign-in with a 403.</li>
<li><strong>The store account must have verified it too</strong> (<code>existing.emailVerified</code>). Otherwise, someone could sign up first with a customer's address and a password of their choosing, and keep access once the customer signs in with Google. This is called account pre-hijacking. An account created with a password is unverified until its owner opens the <a href="#/security/authentication#verify-email-addresses">verification link</a>, or <a href="#/security/authentication#reset-forgotten-passwords">resets the password</a>. Until then, it gets a 403 that asks the customer to sign in with their password and connect Google from their account.</li>
</ul>
<p>Connecting Google to an account the customer is signed in to needs no email match at all. The package calls it a link flow: the web app's "Connect Google" button points to <code>GET /auth/oidc/google/login?link=true</code>. The package only starts it for a fully signed-in session, and not from another site's page, which gets a 403: a link attaches whatever Google account is signed in on this browser. On the callback it checks that the same session is still live, then calls <code>resolveUser()</code> with <code>linkTo</code>, the signed-in user. The resolver links the Google account to them, unless it already belongs to another customer. The session stays as it is, and the browser is redirected to <code>redirectTo</code>.</p>
<p>Enable OpenID Connect with the <code>google()</code> preset and the URL Google sends the browser back to. <code>:provider</code> stands for the provider's name, so one callback route serves every provider you add:</p>
<pre data-lang='typescript title="src/app.module"'><code>AuthenticationModule.forRootAsync({
  useFactory: () =&gt; ({
    // ...
    oidc: {
      // The callback route of OidcController, registered with Google.
      callbackUrl: \`\${process.env.APP_URL}/auth/oidc/:provider/callback\`,
      providers: {
        google: google({
          clientId: process.env.GOOGLE_CLIENT_ID!,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        }),
      },
    },
  }),
}),</code></pre>
<p>The routes are yours, so they sit with your other routes, under your prefixes, versions and throttling. <code>OidcService.start()</code> builds the redirect to Google and <code>finish()</code> handles the callback; a controller exposes the two:</p>
<pre data-lang='typescript title="src/auth/oidc.controller"'><code>import { Controller, Get, Param, Query, Redirect } from '@nestjs/common';
import { OidcService, Public } from '@nestjs/authentication';

@Public()
@Controller('auth/oidc')
export class OidcController {
  constructor(private readonly oidcService: OidcService) {}

  // "Sign in with Google" links here. With ?link=true, "Connect Google"
  // links the Google account to the signed-in customer instead.
  @Get(':provider/login')
  @Redirect()
  login(@Param('provider') provider: string, @Query('redirectTo') redirectTo?: string, @Query('link') link?: string) {
    return this.oidcService.start(provider, { redirectTo, link: link === 'true' });
  }

  // Where Google sends the browser back.
  @Get(':provider/callback')
  @Redirect()
  callback(@Param('provider') provider: string, @Query() query: Record&lt;string, string&gt;) {
    return this.oidcService.finish(provider, query);
  }
}</code></pre>
<ul>
<li><code>GET /auth/oidc/google/login?redirectTo=/orders</code> redirects the browser to Google. The web app's "Sign in with Google" button is a plain link to it. <code>start()</code> uses the authorization code flow with PKCE, a <code>state</code> and a <code>nonce</code>. The login transaction is stored server-side under <code>state</code>, and the browser gets a secret whose SHA-256 hash is the <code>state</code>, in an <code>HttpOnly</code> cookie named <code>__Host-oidc_tx</code>, for 10 minutes.</li>
<li><code>GET /auth/oidc/google/callback</code> is where Google sends the browser back. <code>finish()</code> checks that the <code>state</code> in the query is the hash of the secret in the browser's cookie (so nobody can finish a login they didn't start in this browser, even with a callback URL read from a log or a browser's history), exchanges the code, verifies the ID token's signature against Google's published keys, and checks its issuer, audience, expiry and nonce. If Google can't be reached, or answers with an endpoint that isn't https, the answer is a 502, not a 401. It then calls <code>resolveUser()</code>, signs the user in through <code>SignInService</code> (so a customer with an authenticator gets a pending session), and returns the redirect to <code>redirectTo</code>, or to <code>/</code>. Only relative paths are accepted as <code>redirectTo</code>, so the login can't be turned into an open redirect.</li>
<li>Both read the request and set their cookies through Nest's HTTP adapter, and return what <code>@Redirect()</code> expects, so the controller works on Express and Fastify alike, without <code>@Req()</code> or <code>@Res()</code>.</li>
</ul>
<p>Register the controller and the resolver in <code>AuthModule</code>:</p>
<pre data-lang='typescript title="src/auth/auth.module"'><code>controllers: [
  // ...
  MfaController,
  OidcController,
],
providers: [
  // ...
  PasswordResetMailer,
  AccountLinker,
],</code></pre>
<p>The <code>github()</code> preset works the same way. <code>microsoft()</code> also takes your directory's tenant id as its <code>tenant</code> option, next to <code>clientId</code> and <code>clientSecret</code>: a GUID from the Overview page of the Microsoft Entra admin center, such as <code>process.env.ENTRA_TENANT_ID</code>. A domain, or the multi-tenant <code>common</code>, <code>organizations</code> and <code>consumers</code>, fails at startup: for those, Microsoft publishes another issuer than the one asked for, and every sign-in would fail. Add them next to <code>google</code> in <code>providers</code>, and register the callback URL with each of them, with its name in place of <code>google</code>.</p>
<p>An application served under several domains, such as one domain per customer, can't name a single callback URL: a login started on one domain must come back to that domain. Pass a function of the request as <code>callbackUrl</code> instead. <code>start()</code> calls it on the login, and <code>finish()</code> calls it again on the callback, so it must return the same URL for both. Compare the host with your own list of domains rather than trusting the header, and register every URL it can return with each provider:</p>
<pre data-lang='typescript title="src/app.module"'><code>oidc: {
  callbackUrl: ({ headers }) =&gt; {
    const host = CUSTOMER_DOMAINS.find((domain) =&gt; domain === headers.host);
    if (!host) {
      throw new NotFoundException();
    }
    return \`https://\${host}/auth/oidc/:provider/callback\`;
  },
  providers: {
    // ...
  },
},</code></pre>
<p>The function can also be <code>async</code>, to look the domains up in your database. Whatever it throws is the login's answer, like the 404 above for a domain the application doesn't serve, and a URL that isn't absolute fails the login with an error that names the function. The <code>__Host-oidc_tx</code> cookie belongs to the domain that set it, so a login finishes on the domain where it started. If the function ever returned another URL on the callback, the provider would refuse the code, and the callback would get a 401. Behind a proxy that rewrites the host, read the header it forwards instead, such as <code>X-Forwarded-Host</code>, and only from a proxy you trust.</p>
<p>Some applications only learn their providers at runtime. An application that sells to businesses may give each customer its own OIDC client, or let them bring their own identity provider, set up from an admin page and stored in your database. Pass a function of the provider's name as <code>providers</code> instead. <code>start()</code> calls it on the login, and <code>finish()</code> calls it again on the callback. Return the provider's configuration, or <code>undefined</code> for a name you don't serve, which gets a 404:</p>
<pre data-lang='typescript title="src/app.module"'><code>AuthenticationModule.forRootAsync({
  imports: [TenantsModule],
  inject: [TenantsRepository],
  useFactory: (tenantsRepository: TenantsRepository) =&gt; ({
    // ...
    oidc: {
      callbackUrl: \`\${process.env.APP_URL}/auth/oidc/:provider/callback\`,
      // GET /auth/oidc/acme/login signs in through Acme's own client.
      providers: async (name) =&gt; {
        const tenant = await tenantsRepository.findByKey(name);
        return tenant ? { issuer: tenant.issuer, clientId: tenant.clientId, clientSecret: tenant.clientSecret } : undefined;
      },
    },
  }),
}),</code></pre>
<p>The configuration is looked up again on the callback rather than stored with the login, so a secret you rotate in your database is used from the next call on, by a login already under way too. Each configuration the function returns gets the checks the object form gets at startup: one without a <code>clientId</code>, or without a <code>clientSecret</code> unless its <code>tokenEndpointAuthMethod</code> is <code>'none'</code>, fails the login with an error that names the function. The function runs on every login and callback, so cache the lookup if it's slow. The package caches each provider's discovery document and keys by issuer, so customers who sign in through the same provider share them.</p>
<p>Identities are linked by (provider, subject), and the provider is the name, so each name must stand for one client of one provider. Put the customer in the name, like <code>acme</code> above, rather than using one name, such as <code>okta</code>, for every customer's provider: two customers' providers can give out the same subject. When customers bring their own identity provider, two more things change:</p>
<ul>
<li><strong>Their provider vouches for whatever address it likes.</strong> It can mark any address as verified, including the address of another customer's user. The resolver above links accounts by verified email. With providers your customers control, link by email only to that customer's own accounts, or not at all.</li>
<li><strong>The issuer is user input.</strong> The package fetches the discovery document, the keys and the tokens from the URLs the configuration names, and nothing keeps those requests off your own network. Check an issuer a customer enters against the providers you support before you store it.</li>
</ul>
<h2 id="add-passkey-sign-in">Add passkey sign-in</h2>
<p>A passkey signs a customer in with their device's fingerprint, face or PIN, with no password to remember or to phish: the browser only uses a passkey on the site it was made for. The package implements WebAuthn on Node.js built-ins. <code>PasskeyService</code> makes the options the browser needs and checks what the browser returns; your routes pass the two along.</p>
<p>Enable passkeys with the site they belong to:</p>
<pre data-lang='typescript title="src/app.module"'><code>AuthenticationModule.forRootAsync({
  useFactory: () =&gt; ({
    // ...
    passkey: {
      // The site's domain: passkeys work on it and on its subdomains.
      rpId: 'example.com',
      // The name the device shows when it asks for the fingerprint.
      rpName: 'Cat Store',
      // The pages that may register passkeys and sign in with them.
      origins: [process.env.APP_URL!],
    },
  }),
}),</code></pre>
<p>A customer adds a passkey while signed in, and signs in with it later. Each of the two takes a pair of routes: one returns options with a fresh challenge, and one receives what the device signed.</p>
<pre data-lang='typescript title="src/auth/passkey.controller"'><code>import { Body, Controller, Delete, Get, HttpCode, Param, Post, UnauthorizedException } from '@nestjs/common';
import {
  CurrentUser,
  PasskeyService,
  Public,
  type PasskeyAuthenticationResponse,
  type PasskeyRegistrationResponse,
} from '@nestjs/authentication';
import type { User } from '../users/user.js';

@Controller('auth/passkeys')
export class PasskeyController {
  constructor(private readonly passkeyService: PasskeyService) {}

  // A signed-in customer adds a passkey to their account.
  @Post('registration/options')
  @HttpCode(200)
  registrationOptions(@CurrentUser() user: User) {
    return this.passkeyService.registrationOptions({ id: user.id, name: user.email });
  }

  // A registration the service refuses throws PasskeyError, which the module answers with a 401.
  @Post('registration')
  async register(@CurrentUser() user: User, @Body() body: PasskeyRegistrationResponse) {
    const passkey = await this.passkeyService.verifyRegistration(user.id, body);
    return { id: passkey.id, createdAt: passkey.createdAt };
  }

  @Get()
  async list(@CurrentUser() user: User) {
    const passkeys = await this.passkeyService.listPasskeys(user.id);
    return passkeys.map(({ id, createdAt, lastUsedAt }) =&gt; ({ id, createdAt, lastUsedAt }));
  }

  @Delete(':id')
  @HttpCode(204)
  async remove(@CurrentUser() user: User, @Param('id') id: string) {
    await this.passkeyService.removePasskey(user.id, id);
  }

  // Anyone can ask to sign in: the browser offers the passkeys it holds for the site.
  @Public()
  @Post('authentication/options')
  @HttpCode(200)
  authenticationOptions() {
    return this.passkeyService.authenticationOptions();
  }

  @Public()
  @Post('authentication')
  @HttpCode(200)
  async authenticate(@Body() body: PasskeyAuthenticationResponse) {
    const result = await this.passkeyService.authenticate(body);
    if (!result) {
      throw new UnauthorizedException('Passkey refused');
    }
    return { mfaRequired: result.session.mfa === 'pending' };
  }
}</code></pre>
<p>Register the controller:</p>
<pre data-lang='typescript title="src/auth/auth.module"'><code>controllers: [
  // ...
  OidcController,
  PasskeyController,
],</code></pre>
<p>The options and the answers travel as JSON, in the shape browsers read and write themselves. The web app needs no library:</p>
<pre data-lang='typescript title="passkeys.ts"'><code>const post = (path: string, body?: unknown) =&gt;
  fetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body ?? {}),
  }).then((res) =&gt; res.json());

// "Add a passkey", for a signed-in customer.
export async function addPasskey() {
  const options = await post('/auth/passkeys/registration/options');
  const credential = await navigator.credentials.create({
    publicKey: PublicKeyCredential.parseCreationOptionsFromJSON(options),
  });
  return post('/auth/passkeys/registration', (credential as PublicKeyCredential).toJSON());
}

// "Sign in with a passkey".
export async function signInWithPasskey() {
  const options = await post('/auth/passkeys/authentication/options');
  const assertion = await navigator.credentials.get({
    publicKey: PublicKeyCredential.parseRequestOptionsFromJSON(options),
  });
  return post('/auth/passkeys/authentication', (assertion as PublicKeyCredential).toJSON());
}</code></pre>
<ul>
<li><strong>Registration</strong> asks the device for a discoverable credential, so signing in later needs no email address first. <code>registrationOptions()</code> lists the customer's existing passkeys as excluded, so a device that already holds one says so instead of adding a second. <code>verifyRegistration()</code> checks the challenge, the origin and the site, accepts ES256, RS256 and EdDSA keys, and saves the passkey for the user you pass, which must be the user the options were made for. It asks for no attestation: the store learns nothing about the make of the device.</li>
<li><strong>Signing in</strong> goes through <code>SignInService</code>, as every other first factor does, with <code>passkey</code> as the <code>method</code> of the <code>sign-in</code> event. A customer with an authenticator app still gets a pending session: a passkey doesn't skip <a href="#/security/authentication#add-two-factor-authentication">two-factor authentication</a>.</li>
<li><strong>Each challenge works once</strong>, for 5 minutes (the <code>timeout</code> option). The service takes it from the store in one step before it checks anything else, so the same answer sent twice is refused the second time.</li>
<li><strong>The device must verify the customer</strong>, with a fingerprint, a face or a PIN: <code>userVerification</code> defaults to <code>'required'</code>, and an answer without it is refused. With <code>'preferred'</code>, a device that only checked that someone was present is accepted too, and the passkey alone no longer proves who used it.</li>
<li><strong>A sign-in works only in the browser that asked for its options.</strong> <code>authenticationOptions()</code> sets a transaction cookie, <code>__Host-passkey_tx</code>, and refuses a request posted from another site's page with a 403, as a sign-in does. Without the cookie, <code>authenticate()</code> refuses the answer before the challenge is used. With <code>bindToBrowser: false</code> there is no cookie, for a caller outside HTTP.</li>
<li><strong>One answer for every refusal.</strong> <code>authenticate()</code> returns <code>null</code> for an unknown passkey, a wrong signature, a used or expired challenge and the rest, and only the <code>passkey-refused</code> event says which it was, in its <code>reason</code>.</li>
<li><strong>Passkeys synced between devices report a signature counter of 0</strong>, and a counter that stays 0 is accepted. A counter that an authenticator does keep must go up with every sign-in, or the answer is refused as a possible copy.</li>
</ul>
<p>Signing in with a passkey skips your own sign-in code, so nothing has checked whether the account may still sign in. To refuse a closed or suspended account, register a <code>PasskeyHandler</code>. It is optional, and <code>authenticate()</code> asks it before it signs the user in:</p>
<pre data-lang='typescript title="src/auth/passkey-accounts.ts"'><code>import { Injectable } from '@nestjs/common';
import { AuthenticationRegistry, PasskeyHandler } from '@nestjs/authentication';
import { UsersRepository } from '../users/users.repository.js';

@Injectable()
export class PasskeyAccounts extends PasskeyHandler {
  constructor(
    private readonly usersRepository: UsersRepository,
    registry: AuthenticationRegistry,
  ) {
    super();
    registry.registerHandler('passkey', this);
  }

  // Return null to refuse: an account that was closed since the passkey was added.
  resolveUser(userId: string) {
    return this.usersRepository.findById(userId);
  }
}</code></pre>
<p>Add it to the providers of <code>AuthModule</code>. A refusal is a <code>passkey-refused</code> event with <code>refused</code> as its reason.</p>
<p>A passkey can also confirm that the signed-in customer is the one at the keyboard, before something sensitive, without starting a session. Pass the customer's id to both calls: <code>authenticationOptions({ userId })</code> offers only their passkeys, and <code>verifyAuthentication()</code> refuses a passkey of anyone else:</p>
<pre data-lang="typescript"><code>@Post('confirm')
@HttpCode(200)
async confirm(@CurrentUser() user: User, @Body() body: PasskeyAuthenticationResponse) {
  const proof = await this.passkeyService.verifyAuthentication(body, { userId: user.id });
  if (!proof) {
    throw new UnauthorizedException('Passkey refused');
  }
  // proof.userVerified says whether the device checked the customer, not only that someone was there.
}</code></pre>
<p>Passkeys and their challenges live in memory until you give them a store, like everything else on this page. They are kept by the <code>passkeys</code> contract, which only applications that configure <code>passkey</code> need. Once you <a href="#/security/authentication#keep-sessions-and-tokens-in-your-database">keep sessions and tokens in your database</a>, add two tables to its schema:</p>
<pre data-lang='typescript title="src/database/schema.ts"'><code>import { bigint } from 'drizzle-orm/pg-core';
// ...
export const passkeys = pgTable(
  'passkeys',
  {
    // The credential id the device chose: unique across users.
    id: text('id').primaryKey(),
    userId: text('user_id').notNull(),
    // Random, and the same for all of a user's passkeys.
    userHandle: text('user_handle').notNull(),
    publicKey: text('public_key').notNull(),
    algorithm: text('algorithm', { enum: ['ES256', 'RS256', 'EdDSA'] }).notNull(),
    // An unsigned 32-bit counter doesn't fit an \`integer\`.
    counter: bigint('counter', { mode: 'number' }).notNull(),
    transports: text('transports').array(),
    createdAt: at('created_at').notNull(),
    lastUsedAt: at('last_used_at'),
  },
  (table) =&gt; [index('passkeys_user_id_idx').on(table.userId)],
);

export const passkeyChallenges = pgTable(
  'passkey_challenges',
  {
    id: text('id').primaryKey(),
    type: text('type', { enum: ['registration', 'authentication'] }).notNull(),
    userId: text('user_id'),
    userHandle: text('user_handle'),
    createdAt: at('created_at').notNull(),
    expiresAt: at('expires_at').notNull(),
  },
  (table) =&gt; [index('passkey_challenges_expires_at_idx').on(table.expiresAt)],
);</code></pre>
<p>Then implement <code>PasskeyStore</code> in the store, and register it as <code>passkeys</code> next to the other contracts:</p>
<pre data-lang='typescript title="src/auth/drizzle-authentication.store"'><code>import { and, eq, lt } from 'drizzle-orm';
import { type PasskeyChallengeRecord, type PasskeyRecord, type PasskeyStore } from '@nestjs/authentication';
import { passkeyChallenges, passkeys } from '../database/schema.js';
// ...
export class DrizzleAuthenticationStore
  implements SessionStore, RefreshTokenStore, MfaStore, MagicLinkStore, OidcStateStore, EmailTokenStore, PasskeyStore
{
  constructor(/* ... */) {
    storage.registerSource({
      // ...
      passkeys: this,
    });
  }

  async savePasskeyChallenge(record: PasskeyChallengeRecord): Promise&lt;void&gt; {
    await this.db.insert(passkeyChallenges).values(record);
    await this.trim(passkeyChallenges, record.createdAt);
  }

  async consumePasskeyChallenge(id: string): Promise&lt;PasskeyChallengeRecord | undefined&gt; {
    // DELETE ... RETURNING: of two answers to the same challenge, one gets the row.
    const [row] = await this.db.delete(passkeyChallenges).where(eq(passkeyChallenges.id, id)).returning();
    return row &amp;&amp; withoutNulls(row);
  }

  async savePasskey(record: PasskeyRecord): Promise&lt;void&gt; {
    // The primary key rejects a credential id that is taken.
    await this.db.insert(passkeys).values(record);
  }

  async getPasskey(id: string): Promise&lt;PasskeyRecord | undefined&gt; {
    const [row] = await this.db.select().from(passkeys).where(eq(passkeys.id, id));
    return row &amp;&amp; (withoutNulls(row) as PasskeyRecord);
  }

  async listUserPasskeys(userId: string): Promise&lt;PasskeyRecord[]&gt; {
    const rows = await this.db.select().from(passkeys).where(eq(passkeys.userId, userId)).orderBy(passkeys.createdAt);
    return rows.map((row) =&gt; withoutNulls(row) as PasskeyRecord);
  }

  async touchPasskey(id: string, counter: number, usedAt: Date): Promise&lt;boolean&gt; {
    // One conditional write: the counter must go up, or both be 0 (a synced passkey).
    const written = await this.db
      .update(passkeys)
      .set({ counter, lastUsedAt: usedAt })
      .where(and(eq(passkeys.id, id), counter === 0 ? eq(passkeys.counter, 0) : lt(passkeys.counter, counter)))
      .returning({ id: passkeys.id });
    return written.length &gt; 0;
  }

  async deletePasskey(id: string, userId: string): Promise&lt;boolean&gt; {
    const deleted = await this.db
      .delete(passkeys)
      .where(and(eq(passkeys.id, id), eq(passkeys.userId, userId)))
      .returning({ id: passkeys.id });
    return deleted.length &gt; 0;
  }
}</code></pre>
<p>Add <code>typeof passkeyChallenges</code> to the tables <code>trim()</code> accepts, so challenges nobody answered are dropped like expired links. Two of the methods are what keep a passkey from being replayed, and each is a single statement: <code>consumePasskeyChallenge()</code> hands a challenge out once, and <code>touchPasskey()</code> writes a counter only when it goes up, so of two answers with counters 6 and 5, the lower one loses whichever arrives first. With TypeORM, the first is a <code>DELETE ... RETURNING</code> like <code>consumeMagicLink()</code>, and the second an <code>update()</code> with the same condition in its <code>where</code>, counting the affected rows.</p>
<p>The contract suite checks the <code>passkeys</code> contract only when you list it, so a store written before passkeys still passes. Return the store as <code>passkeys</code> from <code>emptyStore()</code>, add the two tables to what it truncates, and name the contract:</p>
<pre data-lang='typescript title="test/drizzle-authentication.store.e2e-spec"'><code>for (const c of authenticationStoreContract(() =&gt; emptyStore(db), { contracts: ['passkeys'], concurrent: true, maxPending: 3 })) {
  it(c.name, c.run);
}</code></pre>
<h2 id="add-magic-link-sign-in">Add magic-link sign-in</h2>
<p>A magic link signs a customer in from their inbox, without a password. The package creates and checks the links; delivering them is up to you, through a <code>MagicLinkHandler</code>. The store emails them like the verification links, with a template and a mail class of their own:</p>
<pre data-lang='html title="src/mail/templates/magic-link.html"'><code>&lt;p&gt;&lt;a href="{{ url }}"&gt;Sign in to the store&lt;/a&gt;&lt;/p&gt;
&lt;p&gt;The link works once, for 15 minutes. If you didn't ask for it, ignore this email.&lt;/p&gt;</code></pre>
<pre data-lang='typescript title="src/auth/magic-link.mailer"'><code>import { ForbiddenException, Injectable } from '@nestjs/common';
import { AuthenticationRegistry, MagicLinkHandler, type MagicLink } from '@nestjs/authentication';
import { Mailer, type Mailable } from '@nestjs/mail';
import { UsersRepository } from '../users/users.repository.js';

@Injectable()
export class MagicLinkMail implements Mailable&lt;MagicLink&gt; {
  render({ url }: MagicLink) {
    return {
      subject: 'Your sign-in link',
      template: 'magic-link',
      context: { url },
    };
  }
}

@Injectable()
export class MagicLinkMailer extends MagicLinkHandler {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly mailer: Mailer,
    registry: AuthenticationRegistry,
  ) {
    super();
    registry.registerHandler('magicLink', this);
  }

  async send(link: MagicLink) {
    await this.mailer.send(MagicLinkMail, { to: link.email, data: link });
  }

  // Runs when the link is used, which proves the address. The account returned
  // carries its stored \`email\`, and signs in only if the link went to that address.
  async resolveUser(email: string) {
    const user = await this.usersRepository.findByEmail(email);
    if (!user) {
      // Passwordless sign-up. Return null instead to refuse unknown addresses.
      return this.usersRepository.create(email, { emailVerified: true });
    }
    // A password account whose address nobody confirmed: whoever chose that
    // password may not own the address. Resetting the password proves both.
    if (!user.emailVerified) {
      throw new ForbiddenException('Sign in with your password, or reset it');
    }
    return user;
  }
}</code></pre>
<p>Enable magic links: the handler in <code>AuthModule</code>, and the URL the links point to in the options:</p>
<pre data-lang='typescript title="src/auth/auth.module"'><code>providers: [
  // ...
  AccountLinker,
  MagicLinkMailer,
],</code></pre>
<pre data-lang='typescript title="src/app.module"'><code>AuthenticationModule.forRootAsync({
  useFactory: () =&gt; ({
    // ...
    magicLink: { url: \`\${process.env.APP_URL}/sign-in/magic\` },
  }),
}),</code></pre>
<p><code>MagicLinkService.create()</code> makes a random 256-bit token, valid for 15 minutes and usable once, and passes the link to your handler. It stores the SHA-256 hash of the token combined with a secret that only this browser's transaction cookie holds (see below), so a link read from a log, or forwarded, finds nothing, even with a forged cookie. With <code>bindToBrowser: false</code>, it stores the hash of the token alone. The token is added to the URL as a <code>token</code> query parameter, and your code never sees it otherwise.</p>
<p>Point the link at a page of your web app, not at the API. The page reads the token from its URL and POSTs it back. Email scanners and link previews follow links in emails with GET requests, and would use up the token before the customer clicks. The page must be on the same site as the API: requesting a link sets a cookie that the browser sends back with the token.</p>
<pre data-lang='typescript title="src/auth/magic-link.controller"'><code>import { Body, Controller, HttpCode, Post, UnauthorizedException } from '@nestjs/common';
import { MagicLinkService, Public } from '@nestjs/authentication';
import { EmailDto } from './auth.dto.js';

@Public()
@Controller('auth/magic-link')
export class MagicLinkController {
  constructor(private readonly magicLinkService: MagicLinkService) {}

  @Post()
  @HttpCode(202)
  async request(@Body() body: EmailDto, @Body('redirectTo') redirectTo?: string) {
    await this.magicLinkService.create(body.email, { redirectTo });
  }

  // Called by the page the link opens, which POSTs the token from its URL.
  @Post('consume')
  @HttpCode(200)
  async consume(@Body('token') token: string) {
    // A link opened in another browser throws MagicLinkError, which the module
    // answers: a 401 telling the customer to open it where they asked for it.
    const result = await this.magicLinkService.consume(token);
    if (!result) {
      throw new UnauthorizedException('Invalid or expired link');
    }
    return { redirectTo: result.redirectTo ?? '/', mfaRequired: result.session.mfa === 'pending' };
  }
}</code></pre>
<ul>
<li>The request route answers 202 whether or not the address has an account, and the account is only created once the link is used. A request posted from another site's page gets a 403, as a sign-in does: that page could otherwise set this browser's transaction cookie for a link to its author's address, then get the customer to open it (login CSRF).</li>
<li><code>consume()</code> burns the token, calls <code>resolveUser()</code>, and signs the user in through <code>SignInService</code>, which sets the cookie, so two-factor authentication still applies. <code>resolveUser()</code> returns the account with its stored <code>email</code>, and the link signs the account in only if that is the address the link was sent to, compared trimmed, lowercased and in Unicode NFC. A lookup that ignores accents or dots, as MySQL's default collation does, can't hand one mailbox another customer's account: <code>consume()</code> returns <code>null</code> instead.</li>
<li>A link works only in the browser that asked for it. <code>create()</code> sets a transaction cookie, <code>__Host-magic_link_tx</code>, and <code>consume()</code> refuses the token without it, before looking anything up: it throws a <code>MagicLinkError</code>, and the module answers it with a 401 whose <code>error</code> is <code>not_this_browser</code> and whose message tells the customer to open the latest link in the browser they requested it from, or to request a new one here. Otherwise anyone could request a link for their own address and get a customer to open it, which would sign the customer's browser in to the attacker's account (login CSRF). The refused link stays valid in the browser that requested it, and the answer reveals nothing about the token, since a made-up one gets it too. The cookie keeps the last five links the browser requested, so a customer who clicks "Resend" and then opens the first email is still signed in; a link older than those five gets the same 401. So a customer who asks for a link on the laptop and opens the email on the phone is told to open it on the laptop, or to ask for a new link on the phone, which then works there; an application that would rather let the link itself work on the phone sets <code>bindToBrowser: false</code> in the <code>magicLink</code> options. Unknown, used and expired links, and addresses the handler refuses, get the controller's one generic answer: <code>consume()</code> returns <code>null</code> for all of them, and only the <code>magic-link-refused</code> event says which it was.</li>
<li>Using the link proves the address, so accounts created by a link are verified. An account created with a password is different while its address is unverified: the link proves who owns the address now, not who chose the password, so the handler refuses it with a 403 rather than handing a pre-hijacked account to its owner. Once the owner has used the <a href="#/security/authentication#verify-email-addresses">verification link</a>, or <a href="#/security/authentication#reset-forgotten-passwords">reset the password</a>, magic links work for that account too.</li>
<li><code>redirectTo</code> survives the round trip only if it's a relative path, such as <code>/orders</code>.</li>
</ul>
<p>With the Zod schema:</p>
<pre data-lang='typescript title="src/auth/magic-link.controller"'><code>import { emailSchema, type EmailDto } from './auth.schemas.js';
// ...
@Post()
@HttpCode(202)
async request(@Body({ schema: emailSchema }) body: EmailDto, @Body('redirectTo') redirectTo?: string) {
  // ...
}</code></pre>
<p>Register the controller:</p>
<pre data-lang='typescript title="src/auth/auth.module"'><code>controllers: [
  // ...
  OidcController,
  MagicLinkController,
],</code></pre>
<h2 id="add-a-sign-in-code-to-the-magic-link-email">Add a sign-in code to the magic-link email</h2>
<p>A link only helps a customer who can open it where they asked for it. A short code that they type on the screen where they started covers the rest: mail read on the phone for a sign-in begun on the laptop, the mobile app, and an API that has no page for a link to open. With <code>code</code> set, each magic-link email carries both:</p>
<pre data-lang='typescript title="src/app.module"'><code>AuthenticationModule.forRootAsync({
  useFactory: () =&gt; ({
    // ...
    magicLink: { url: \`\${process.env.APP_URL}/sign-in/magic\`, code: true },
  }),
}),</code></pre>
<p>The handler's <code>send()</code> now gets the code with the link. Give it a template of its own, and choose the template by whether there is a code: an address that already has three codes waiting gets the link alone (see below).</p>
<pre data-lang='html title="src/mail/templates/magic-link-code.html"'><code>&lt;p&gt;Your sign-in code is &lt;strong&gt;{{ code }}&lt;/strong&gt;.&lt;/p&gt;
&lt;p&gt;Or &lt;a href="{{ url }}"&gt;sign in with this link&lt;/a&gt;.&lt;/p&gt;
&lt;p&gt;Both work once, for 15 minutes. If you didn't ask for them, ignore this email.&lt;/p&gt;</code></pre>
<pre data-lang='typescript title="src/auth/magic-link.mailer"'><code>@Injectable()
export class MagicLinkMail implements Mailable&lt;MagicLink&gt; {
  render({ url, code }: MagicLink) {
    return {
      subject: code ? \`\${code} is your sign-in code\` : 'Your sign-in link',
      template: code ? 'magic-link-code' : 'magic-link',
      context: { url, code },
    };
  }
}</code></pre>
<p>The web app shows a field for the code after it asked for the email, and posts what the customer types, with the address they asked with:</p>
<pre data-lang='typescript title="src/auth/auth.dto"'><code>export class SignInCodeDto {
  @IsEmail()
  email: string;

  @IsString()
  code: string;
}</code></pre>
<pre data-lang='typescript title="src/auth/auth.schemas"'><code>export const signInCodeSchema = z.object({ email: z.email(), code: z.string() });
export type SignInCodeDto = z.infer&lt;typeof signInCodeSchema&gt;;</code></pre>
<pre data-lang='typescript title="src/auth/magic-link.controller"'><code>// The code from the email, typed in the browser that asked for it.
@Post('code')
@HttpCode(200)
async code(@Body() body: SignInCodeDto) {
  const result = await this.magicLinkService.consumeCode(body.email, body.code);
  if (!result) {
    throw new UnauthorizedException('Invalid or expired code');
  }
  return { redirectTo: result.redirectTo ?? '/', mfaRequired: result.session.mfa === 'pending' };
}</code></pre>
<p><code>consumeCode()</code> answers as <code>consume()</code> does: a session through <code>SignInService</code>, so two-factor authentication still applies, or <code>null</code>, with a <code>magic-link-refused</code> event that says why. The differences come from a code being short:</p>
<ul>
<li><strong>One email signs in once.</strong> The code and the link spend each other: whichever is used first, the other stops working, and a code and a link that arrive at the same moment sign in once.</li>
<li><strong>A code takes five guesses</strong>, right or wrong, counted before each one is checked, so a burst of parallel guesses gets five checks and no more. After that the code is refused as <code>locked</code>, while the link in the same email still works. Spaces and hyphens in what the customer types are ignored, and something that couldn't be a code isn't counted.</li>
<li><strong>An address has at most three codes waiting.</strong> Each new code is five more guesses, so past three, <code>create()</code> sends the link alone until a code expires or signs in. A code that used up its guesses keeps its place until it expires. With the defaults, that is 15 guesses at a six-digit code per 15 minutes for one address. <code>code</code> also takes an object, <code>{ length, maxAttempts, maxPerEmail }</code>, to change the three numbers.</li>
<li><strong>A code works only in the browser that asked for it</strong>, like its link: <code>consumeCode()</code> reads the same transaction cookie, and without it throws the <code>MagicLinkError</code> that the module answers with <code>not_this_browser</code>. That stops a code someone read over the customer's shoulder or talked them into reading out. It doesn't stop guessing: anyone can ask for a code for someone else's address and guess from their own browser, which is what the two limits above are for.</li>
<li><strong>The throttler adds limits of its own.</strong> With <a href="#/security/authentication#rate-limit-sign-in">Rate-limit sign-in</a> in place, the request route takes 3 requests per 15 minutes for one address from one IP address, and the routes that check a code fall under the <code>account</code> limit, like every route whose body names an <code>email</code>: 5 requests per 15 minutes. Those slow one client down. The package's two limits hold whatever the IP address. From many IP addresses, someone can still keep a customer's address at three waiting codes, and the customer's email then carries the link alone.</li>
</ul>
<p>The mobile app has no cookie session to put the customer in. It exchanges the code for tokens instead, and sends the second factor in the same request:</p>
<pre data-lang='typescript title="src/auth/auth.dto"'><code>export class CodeTokenRequestDto extends SignInCodeDto {
  @IsOptional()
  @IsString()
  totp?: string;

  @IsOptional()
  @IsString()
  recoveryCode?: string;
}</code></pre>
<pre data-lang='typescript title="src/auth/auth.schemas"'><code>export const codeTokenRequestSchema = signInCodeSchema.extend({
  totp: z.string().optional(),
  recoveryCode: z.string().optional(),
});
export type CodeTokenRequestDto = z.infer&lt;typeof codeTokenRequestSchema&gt;;</code></pre>
<pre data-lang='typescript title="src/auth/tokens.controller"'><code>import { MagicLinkService, TokenService } from '@nestjs/authentication';
// ...
constructor(
  // ...
  private readonly magicLinkService: MagicLinkService,
) {}

// The mobile app: the code from the email, and the customer's second factor if they have one.
@Post('code')
@HttpCode(200)
async code(@Body() body: CodeTokenRequestDto) {
  const tokens = await this.magicLinkService.exchangeCode(body.email, body.code, {
    secondFactor: { code: body.totp, recoveryCode: body.recoveryCode },
  });
  if (!tokens) {
    throw new UnauthorizedException('Invalid or expired code');
  }
  return tokens;
}</code></pre>
<ul>
<li><code>exchangeCode()</code> is <code>TokenService.issue()</code> with the emailed code as the first factor, and <code>email-code</code> as the <code>method</code> of the <code>sign-in</code> event. For a customer with an authenticator, a request without <code>totp</code> gets the same 401 with <code>mfa_required</code> as the <a href="#/security/authentication#add-two-factor-authentication">password route</a>, and the app asks for the code from the authenticator and sends the request again.</li>
<li><strong>The emailed code is spent only when tokens are issued</strong>, so it is still good for that second request. Each request counts as one of its five guesses, though, including the one that only lacked the second factor.</li>
<li><strong>The app sends the transaction cookie back</strong>, which the request route set when the app asked for the email. An HTTP client that keeps cookies does this on its own; one that doesn't can send the <code>Set-Cookie</code> value it received as its <code>Cookie</code> header. An application whose clients can't do either sets <code>bindToBrowser: false</code>, which also lets links open on another device.</li>
</ul>
<p>Codes live in memory until they have a store, kept by the <code>magicLinkCodes</code> contract, which only applications that set <code>code</code> need. Once you <a href="#/security/authentication#keep-sessions-and-tokens-in-your-database">keep sessions and tokens in your database</a>, add a table:</p>
<pre data-lang='typescript title="src/database/schema.ts"'><code>// The codes emailed with magic links: found by \`key\`, capped per \`email\`.
export const magicLinkCodes = pgTable(
  'magic_link_codes',
  {
    id: text('id').primaryKey(),
    key: text('key').notNull(),
    hash: text('hash').notNull(),
    linkId: text('link_id').notNull(),
    email: text('email').notNull(),
    attempts: integer('attempts').notNull(),
    createdAt: at('created_at').notNull(),
    expiresAt: at('expires_at').notNull(),
  },
  (table) =&gt; [
    index('magic_link_codes_key_idx').on(table.key),
    index('magic_link_codes_email_idx').on(table.email),
    index('magic_link_codes_expires_at_idx').on(table.expiresAt),
  ],
);</code></pre>
<p>Then implement <code>MagicLinkCodeStore</code> in the store, and register it as <code>magicLinkCodes</code> next to the other contracts:</p>
<pre data-lang='typescript title="src/auth/drizzle-authentication.store"'><code>import { type MagicLinkCodeRecord, type MagicLinkCodeStore } from '@nestjs/authentication';
import { magicLinkCodes } from '../database/schema.js';
// ...
async saveMagicLinkCode(record: MagicLinkCodeRecord, maxPerEmail: number): Promise&lt;boolean&gt; {
  // Insert, then count, each committed on its own (no transaction): every code counts itself
  // and all those saved before it, so parallel requests can't all slip under the cap.
  await this.db.insert(magicLinkCodes).values(record);
  await this.trim(magicLinkCodes, record.createdAt);
  const [{ count }] = await this.db
    .select({ count: sql&lt;number&gt;\`count(*)::int\` })
    .from(magicLinkCodes)
    .where(eq(magicLinkCodes.email, record.email));
  if (count &lt;= maxPerEmail) return true;
  await this.db.delete(magicLinkCodes).where(eq(magicLinkCodes.id, record.id));
  return false;
}

attemptMagicLinkCodes(key: string): Promise&lt;MagicLinkCodeRecord[]&gt; {
  // UPDATE ... RETURNING: each of several parallel guesses gets its own count.
  return this.db
    .update(magicLinkCodes)
    .set({ attempts: sql\`\${magicLinkCodes.attempts} + 1\` })
    .where(eq(magicLinkCodes.key, key))
    .returning();
}

async deleteMagicLinkCode(id: string): Promise&lt;void&gt; {
  await this.db.delete(magicLinkCodes).where(eq(magicLinkCodes.id, id));
}</code></pre>
<p>Add <code>typeof magicLinkCodes</code> to the tables <code>trim()</code> accepts. The first two methods are what keep a short code from being guessed. <code>saveMagicLinkCode()</code> inserts before it counts, as <code>recordMfaFailure()</code> does, and <code>attemptMagicLinkCodes()</code> adds the guess in the statement that returns the code, never a read followed by a write. With TypeORM, the first is an <code>insert()</code>, a <code>countBy()</code> and a <code>delete()</code>, each on its own, and the second an <code>update()</code> in the query builder with <code>set({ attempts: () =&gt; 'attempts + 1' })</code> and <code>returning('*')</code>.</p>
<p>The store keeps a hash of each code, made with the secret from the browser's transaction cookie, so the table alone gives nobody six digits to check. With <code>bindToBrowser: false</code> there is no such secret, and whoever reads the table could work a code out before it expires.</p>
<p>The contract suite checks the <code>magicLinkCodes</code> contract only when you list it. Return the store as <code>magicLinkCodes</code> from <code>emptyStore()</code>, add the table to what it truncates, and name the contract:</p>
<pre data-lang='typescript title="test/drizzle-authentication.store.e2e-spec"'><code>for (const c of authenticationStoreContract(() =&gt; emptyStore(db), { contracts: ['magicLinkCodes'], concurrent: true, maxPending: 3 })) {
  it(c.name, c.run);
}</code></pre>
<h2 id="hand-a-magic-link-to-the-mobile-app">Hand a magic link to the mobile app</h2>
<p>A customer of the mobile app who taps the link in the email lands in a browser, not in the app, and the browser's session cookie is no use to the app. A handoff takes the sign-in back to the app, the way native apps sign in with OAuth (RFC 8252), with PKCE:</p>
<ol>
<li>The app makes a random <code>code_verifier</code>, keeps it, and asks for the link with its callback URL and the verifier's SHA-256 hash, the challenge.</li>
<li>The link opens the web page as before. The page posts what the link carries, and the API answers with where to send the browser: the app's callback URL, with a one-time code.</li>
<li>The app exchanges the code, its verifier and the customer's second factor for tokens.</li>
</ol>
<p>Enable it with the callback URLs of your clients. It needs <code>accessToken</code>, which <a href="#/security/authentication#issue-tokens-to-the-mobile-app">Issue tokens to the mobile app</a> configured:</p>
<pre data-lang='typescript title="src/app.module"'><code>AuthenticationModule.forRootAsync({
  useFactory: () =&gt; ({
    // ...
    handoff: {
      // An https link the app has claimed (a universal link, an app link).
      redirectUris: ['https://app.example.com/signed-in'],
    },
  }),
}),</code></pre>
<p>The request route passes on what the app sent, and a second route serves the page:</p>
<pre data-lang='typescript title="src/auth/magic-link.controller"'><code>import { MagicLinkService, Public, type HandoffRequest } from '@nestjs/authentication';
// ...
@Post()
@HttpCode(202)
async request(
  @Body() body: EmailDto,
  @Body('redirectTo') redirectTo?: string,
  // From the mobile app: { redirectUri, codeChallenge, state }.
  @Body('handoff') handoff?: HandoffRequest,
) {
  await this.magicLinkService.create(body.email, { redirectTo, handoff });
}

// Called by the page that a link made for the app opens, with what the link's URL carries.
@Post('hand-off')
@HttpCode(200)
async handOff(@Body('token') token: string, @Body('handoff') handoff: HandoffRequest) {
  const result = await this.magicLinkService.handOff(token, handoff);
  if (!result) {
    throw new UnauthorizedException('Invalid or expired link');
  }
  return { redirectTo: result.redirectUri };
}</code></pre>
<p>A link made for the app has three more query parameters than <code>token</code>: <code>redirect_uri</code>, <code>code_challenge</code> and, if the app sent one, <code>state</code>. The page tells the two kinds of link apart by them, and posts them back as it found them:</p>
<pre data-lang='typescript title="magic.ts"'><code>const params = new URLSearchParams(location.search);
const token = params.get('token');
const redirectUri = params.get('redirect_uri');

if (redirectUri) {
  // A link the mobile app asked for: hand the sign-in back to it.
  const handoff = {
    redirectUri,
    codeChallenge: params.get('code_challenge'),
    state: params.get('state') ?? undefined,
  };
  const { redirectTo } = await post('/auth/magic-link/hand-off', { token, handoff });
  location.href = redirectTo;
} else {
  const { redirectTo } = await post('/auth/magic-link/consume', { token });
  location.href = redirectTo;
}</code></pre>
<p>The app is opened with <code>?code=...&amp;state=...</code>, and exchanges the code:</p>
<pre data-lang='typescript title="src/auth/auth.dto"'><code>export class HandoffTokenRequestDto {
  @IsString()
  code: string;

  @IsString()
  codeVerifier: string;

  @IsOptional()
  @IsString()
  totp?: string;

  @IsOptional()
  @IsString()
  recoveryCode?: string;
}</code></pre>
<pre data-lang='typescript title="src/auth/auth.schemas"'><code>export const handoffTokenRequestSchema = z.object({
  code: z.string(),
  codeVerifier: z.string(),
  totp: z.string().optional(),
  recoveryCode: z.string().optional(),
});
export type HandoffTokenRequestDto = z.infer&lt;typeof handoffTokenRequestSchema&gt;;</code></pre>
<pre data-lang='typescript title="src/auth/tokens.controller"'><code>import { HandoffService, TokenService } from '@nestjs/authentication';
// ...
constructor(
  // ...
  private readonly handoffService: HandoffService,
) {}

// The mobile app: the code it was opened with, the verifier it kept, and the second factor.
@Post('handoff')
@HttpCode(200)
async handoff(@Body() body: HandoffTokenRequestDto) {
  const tokens = await this.handoffService.exchange(body.code, body.codeVerifier, {
    secondFactor: { code: body.totp, recoveryCode: body.recoveryCode },
  });
  if (!tokens) {
    throw new UnauthorizedException('Invalid or expired code');
  }
  return tokens;
}</code></pre>
<p>On the app's side, the verifier is 32 random bytes in base64url, and the challenge is the base64url SHA-256 hash of that text. The API takes no other kind of challenge:</p>
<pre data-lang="typescript"><code>const base64url = (bytes: ArrayBuffer | Uint8Array) =&gt;
  btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\\+/g, '-').replace(/\\//g, '_').replace(/=+$/, '');

const codeVerifier = base64url(crypto.getRandomValues(new Uint8Array(32)));
const codeChallenge = base64url(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(codeVerifier)));

await post('/auth/magic-link', {
  email,
  handoff: { redirectUri: 'https://app.example.com/signed-in', codeChallenge, state },
});</code></pre>
<ul>
<li><strong>The callback URL must be listed, exactly.</strong> A <code>redirectUri</code> that isn't one of <code>handoff.redirectUris</code>, character for character, gets a 400 when the app asks and again when the page posts, before the link is looked at. There are no prefixes or wildcards, and the port counts, so a command-line tool listens on a fixed one.</li>
<li><strong>A link made for the app can't become a cookie session, and the other way round.</strong> It is stored under its token together with the callback URL, the challenge and the state, so <code>handOff()</code> finds it only with the values the app asked with, and <code>consume()</code> never finds it. A page can't send the code anywhere else, and calling the wrong one of the two uses nothing up.</li>
<li><strong>Such a link opens in any browser.</strong> It sets no transaction cookie: the mail is opened wherever the customer reads it, and the app's verifier is what ties the sign-in to the app that asked.</li>
<li><strong>The code is worth nothing without the verifier.</strong> <code>exchange()</code> hashes the verifier and compares it with the challenge the sign-in started with. A code presented with another verifier is gone, since whoever sent it isn't the app it was made for, and a code presented several times at once issues tokens once.</li>
<li><strong>The second factor goes in the same request.</strong> For a customer with an authenticator, an exchange without <code>totp</code> gets the 401 with <code>mfa_required</code>, and the same code works again with one. A code lasts 5 minutes (<code>handoff.ttl</code>), long enough to type it.</li>
<li><strong>Nobody is signed in until the exchange.</strong> <code>handOff()</code> creates no session and sets no cookie. The <code>sign-in</code> event comes from <code>exchange()</code>, with <code>magic-link</code> as its <code>method</code>, and a refused exchange is a <code>handoff-refused</code> event with <code>unknown</code>, <code>expired</code> or <code>verifier</code> as its reason.</li>
</ul>
<p>PKCE protects a sign-in that the app started itself. It doesn't help when someone else asked for the link: whoever requests a link to a customer's address holds the verifier, and if the customer opens that link, the callback URL alone decides who receives the code. So what you list in <code>redirectUris</code> matters. An <code>https:</code> link that your app has claimed reaches only your app. A scheme of your own, such as <code>com.example.app:/signed-in</code>, can be registered by any app on the device, and a loopback address, such as <code>http://127.0.0.1:8123/callback</code> for a command-line tool, is answered by whichever process listens there. Both are accepted; plain <code>http:</code> anywhere else, a fragment, and schemes such as <code>javascript:</code> fail at startup.</p>
<p>With <a href="#/security/authentication#add-a-sign-in-code-to-the-magic-link-email"><code>magicLink.code</code></a> set as well, the same email carries a code, and a customer who would rather type it into the app does that instead: the link and the code still spend each other.</p>
<p><code>HandoffService</code> isn't tied to magic links. <code>start(userId, handoff)</code> makes the code for a user whose first factor you checked yourself, such as a password entered on a page in the system browser, and returns the callback URL to send the browser to. <code>check(handoff)</code> validates what a client sent before you begin.</p>
<p>Handoff codes live in memory until they have a store, kept by the <code>handoffs</code> contract, which only applications that configure <code>handoff</code> need. Once you <a href="#/security/authentication#keep-sessions-and-tokens-in-your-database">keep sessions and tokens in your database</a>, add a table:</p>
<pre data-lang='typescript title="src/database/schema.ts"'><code>// Sign-ins being handed to a token client, by the SHA-256 of the code.
export const handoffs = pgTable(
  'handoffs',
  {
    id: text('id').primaryKey(),
    userId: text('user_id').notNull(),
    codeChallenge: text('code_challenge').notNull(),
    method: text('method'),
    createdAt: at('created_at').notNull(),
    expiresAt: at('expires_at').notNull(),
  },
  (table) =&gt; [index('handoffs_expires_at_idx').on(table.expiresAt)],
);</code></pre>
<p>Then implement <code>HandoffStore</code> in the store, and register it as <code>handoffs</code> next to the other contracts:</p>
<pre data-lang='typescript title="src/auth/drizzle-authentication.store"'><code>import { type HandoffRecord, type HandoffStore } from '@nestjs/authentication';
import { handoffs } from '../database/schema.js';
// ...
async saveHandoff(record: HandoffRecord): Promise&lt;void&gt; {
  await this.db.insert(handoffs).values(record);
  await this.trim(handoffs, record.createdAt);
}

// Reads without taking: an exchange that lacks its second factor leaves the code for the next request.
async getHandoff(id: string): Promise&lt;HandoffRecord | undefined&gt; {
  const [row] = await this.db.select().from(handoffs).where(eq(handoffs.id, id));
  return row &amp;&amp; withoutNulls(row);
}

async consumeHandoff(id: string): Promise&lt;HandoffRecord | undefined&gt; {
  // DELETE ... RETURNING: of two requests with the same code, one gets the row.
  const [row] = await this.db.delete(handoffs).where(eq(handoffs.id, id)).returning();
  return row &amp;&amp; withoutNulls(row);
}</code></pre>
<p>Add <code>typeof handoffs</code> to the tables <code>trim()</code> accepts. With TypeORM, the three are an <code>insert()</code>, a <code>findOneBy()</code> and the same <code>DELETE ... RETURNING</code> as <code>consumeMagicLink()</code>. The contract suite checks the <code>handoffs</code> contract only when you list it, like <code>magicLinkCodes</code>: return the store as <code>handoffs</code> from <code>emptyStore()</code>, add the table to what it truncates, and name the contract.</p>
<h2 id="let-customers-manage-their-sessions">Let customers manage their sessions</h2>
<p>Sessions live on the server, so customers can see where they're signed in and end any of those sessions. To tell those sessions apart, record the browser each one belongs to. <code>session.metadata</code> runs whenever a customer signs in, with a password, with Google or with a magic link, and what it returns is stored with the new session:</p>
<pre data-lang='typescript title="src/app.module"'><code>AuthenticationModule.forRootAsync({
  useFactory: () =&gt; ({
    session: {
      absoluteTtl: '14d', // signed out after 14 days, however active
      idleTtl: '3d', // or after 3 days without a request
      // Stored with every new session, whichever way the customer signed in.
      metadata: (request) =&gt; ({ userAgent: request.headers['user-agent'] }),
    },
    // ...
  }),
}),</code></pre>
<p>Then list the sessions, and end them:</p>
<pre data-lang='typescript title="src/auth/sessions.controller"'><code>import { Controller, Delete, Get, HttpCode, NotFoundException, Param, Post, UnauthorizedException } from '@nestjs/common';
import {
  CurrentSession,
  CurrentUser,
  Public,
  SessionService,
  SignInService,
  type SessionRecord,
} from '@nestjs/authentication';

@Controller('auth')
export class SessionsController {
  constructor(
    private readonly sessionService: SessionService,
    private readonly signInService: SignInService,
  ) {}

  @Get('sessions')
  async list(@CurrentUser('id') userId: string, @CurrentSession() current: SessionRecord) {
    const sessions = await this.sessionService.list(userId);
    return sessions.map(({ id, createdAt, lastActiveAt, metadata }) =&gt; ({
      id,
      createdAt,
      lastActiveAt,
      userAgent: metadata?.userAgent ?? null,
      current: id === current.id,
    }));
  }

  // revoke() only ends a session of this user: another customer's id is a 404.
  @Delete('sessions/:id')
  @HttpCode(204)
  async revoke(@CurrentUser('id') userId: string, @Param('id') id: string) {
    if (!(await this.sessionService.revoke(id, { userId }))) {
      throw new NotFoundException();
    }
  }

  // Public, so that a session still waiting for its second factor can sign
  // out too. signOut() ends the session in this browser's cookie.
  @Public()
  @Post('sign-out')
  @HttpCode(204)
  async signOut() {
    if (!(await this.signInService.signOut())) {
      throw new UnauthorizedException(); // no session cookie, e.g. a bearer token
    }
  }

  @Post('sign-out-everywhere')
  @HttpCode(204)
  async signOutEverywhere(@CurrentUser('id') userId: string) {
    await this.signInService.signOutEverywhere(userId);
  }
}</code></pre>
<ul>
<li>Session ids are SHA-256 hashes of the cookie tokens. Showing them to their owner is safe, since a cookie can't be derived from one. <code>revoke()</code> takes the user as well as the id, and only ends a session that belongs to them, so an id from the URL can't end another customer's session.</li>
<li><code>sign-out</code> is <code>@Public()</code>, like <code>verify</code> in <a href="#/security/authentication#add-two-factor-authentication">two-factor authentication</a>, so a customer who never finishes the second factor can still sign out. <code>signOut()</code> ends the session in this browser's cookie and clears the cookie. It returns <code>false</code> when there was no session, and the route answers 401: a bearer token here signs nothing out.</li>
<li><code>signOutEverywhere()</code> ends every session and, when the application issues them, every refresh token of the user, and clears this browser's cookie. Access tokens that were already issued stay valid until they expire, which is why they only last 15 minutes.</li>
</ul>
<p>The mobile app signs out of one device by revoking its refresh token. Add a route to <code>TokensController</code>. <code>TokenService.revoke()</code> ends the token's family: the token, its predecessors and its successors:</p>
<pre data-lang='typescript title="src/auth/tokens.controller"'><code>// Signs the mobile app out on this device. Unknown tokens get the same
// answer, as in RFC 7009.
@Post('revoke')
@HttpCode(204)
async revoke(@Body('refreshToken') refreshToken: string) {
  await this.tokenService.revoke(refreshToken);
}</code></pre>
<p>Register the controller. This is the finished module, with every credential provider and handler of the tutorial:</p>
<pre data-lang='typescript title="src/auth/auth.module"'><code>import { Module } from '@nestjs/common';
import { UsersModule } from '../users/users.module.js';
import { AccountLinker } from './account-linker.js';
import { AuthController } from './auth.controller.js';
import { CredentialsService } from './credentials.service.js';
import { EmailVerificationController } from './email-verification.controller.js';
import { EmailVerificationMailer } from './email-verification.mailer.js';
import { JwtAuth } from './jwt-auth.provider.js';
import { MagicLinkController } from './magic-link.controller.js';
import { MagicLinkMailer } from './magic-link.mailer.js';
import { MfaController } from './mfa.controller.js';
import { OidcController } from './oidc.controller.js';
import { PasswordResetController } from './password-reset.controller.js';
import { PasswordResetMailer } from './password-reset.mailer.js';
import { SessionAuth } from './session-auth.provider.js';
import { SessionsController } from './sessions.controller.js';
import { TokensController } from './tokens.controller.js';

@Module({
  imports: [UsersModule],
  controllers: [
    AuthController,
    EmailVerificationController,
    PasswordResetController,
    TokensController,
    MfaController,
    OidcController,
    MagicLinkController,
    SessionsController,
  ],
  providers: [
    SessionAuth,
    JwtAuth,
    CredentialsService,
    EmailVerificationMailer,
    PasswordResetMailer,
    AccountLinker,
    MagicLinkMailer,
  ],
})
export class AuthModule {}</code></pre>
<p>Rotate the session whenever privileges change, for example after a password change or when a customer becomes staff: <code>SignInService.rotateSession()</code> gives this browser's session a new id, and sets the new cookie; <code>completeMfa()</code> already does this. It resolves <code>null</code>, and sets no cookie, when the browser has no session or lost it meanwhile: a sign-out everywhere, a password reset, or another request that rotated it first.</p>
<h2 id="rate-limit-sign-in">Rate-limit sign-in</h2>
<p><code>@nestjs/authentication</code> doesn't limit request rates. That's the job of <code>@nestjs/throttler</code>, a separate package:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/throttler</code></pre>
<p>A limit per IP address alone is too coarse for sign-in. Customers behind the same network address share it, so it can't be low enough to stop one client from guessing at one account. Use two <a href="#/security/rate-limiting#multiple-throttler-definitions">throttler definitions</a>; each request counts against both. <code>default</code> counts per IP address, on every route. <code>account</code> counts per email and IP address, wherever the request body names an account:</p>
<pre data-lang='typescript title="src/auth/account-email.ts"'><code>/** The address the request body names, trimmed, lowercased and in Unicode NFC, or \`''\`. */
export function accountEmail(req: { body?: { email?: unknown } }): string {
  const email = req.body?.email;
  return typeof email === 'string' ? email.trim().normalize('NFC').toLowerCase() : '';
}</code></pre>
<p>Register <code>ThrottlerModule</code> with both definitions, and <code>ThrottlerGuard</code> as a global guard:</p>
<pre data-lang='typescript title="src/app.module"'><code>import { APP_GUARD, APP_PIPE } from '@nestjs/core';
import { ThrottlerGuard, ThrottlerModule, minutes, normalizeIp } from '@nestjs/throttler';
import { accountEmail } from './auth/account-email.js';
// ...

@Module({
  imports: [
    ThrottlerModule.forRoot([
      // Per IP address, on every route: 100 requests a minute.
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
    // ...
  ],
  providers: [
    { provide: APP_PIPE, useValue: new ValidationPipe({ whitelist: true }) },
    { provide: APP_GUARD, useClass: ThrottlerGuard },
  ],
})
export class AppModule {}</code></pre>
<p>The guard runs before validation, so <code>accountEmail()</code> checks that <code>email</code> is a string. <code>normalizeIp()</code> groups IPv6 addresses by their <code>/64</code> prefix, as the throttler's own tracker does, so a client can't get a new counter for every address in its subnet.</p>
<p>The guard is registered in the root module, so it runs before the authentication guard. Global guards run in module order, and the root module comes first. That means guessed bearer tokens count against the limit too, rather than only being rejected with a 401.</p>
<p>Finally, tighten the limits on the routes that check a password or send an email. Each <code>@Throttle()</code> counts per route, and sets both limits: per IP address, and per account:</p>
<pre data-lang='typescript title="src/auth/auth.controller"'><code>@Throttle({
  default: { limit: 30, ttl: minutes(15) },
  account: { limit: 5, ttl: minutes(15) },
})
@Post('sign-in')
// ...

@SkipThrottle({ account: true })
@Throttle({ default: { limit: 10, ttl: hours(1) } })
@Post('sign-up')</code></pre>
<pre data-lang='typescript title="src/auth/tokens.controller"'><code>@Throttle({
  default: { limit: 30, ttl: minutes(15) },
  account: { limit: 5, ttl: minutes(15) },
})
@Post()</code></pre>
<pre data-lang='typescript title="src/auth/magic-link.controller"'><code>@Throttle({
  default: { limit: 10, ttl: minutes(15) },
  account: { limit: 3, ttl: minutes(15) },
})
@Post()</code></pre>
<pre data-lang='typescript title="src/auth/password-reset.controller"'><code>import { accountEmail } from './account-email.js';
// ...

@Throttle({
  default: { limit: 10, ttl: minutes(15) },
  // Per address, from any IP address.
  account: { limit: 3, ttl: minutes(15), getTracker: accountEmail },
})
@Post('forgot')</code></pre>
<p><code>Throttle</code>, <code>SkipThrottle</code>, <code>minutes</code> and <code>hours</code> are imported from <code>@nestjs/throttler</code>. The limits per IP address are a judgement call, since offices and mobile carriers put many customers behind one address. The <code>account</code> limit applies to every route whose request body has an <code>email</code>, at 5 requests per 15 minutes unless the route sets its own; <code>@SkipThrottle({ account: true })</code> leaves a route out.</p>
<ul>
<li><code>forgot</code> counts per address, whatever the IP address, so nobody can fill a customer's inbox with reset links, from one IP address or many. Someone who uses up that limit only delays the customer's own request: the links they caused went to the customer, and any of them works.</li>
<li>The magic-link request keeps the email and IP address together. A link works only in the browser that asked for it, so a limit per address alone would let anyone use up a customer's links from their own browser, and keep the customer from signing in.</li>
<li>Sign-up names a new address each time, so it skips the <code>account</code> limit and the limit per IP address does the work. Otherwise a customer whose password fails the sign-up rules a few times would be refused.</li>
</ul>
<p>The two-factor codes don't need a throttle of their own: the package locks an account's codes after 5 failures, from any IP address, route or transport. Neither does <code>POST /auth/password/reset</code>: a guessed token costs one lookup, and there are 2^256 of them.</p>
<blockquote>
<p><strong>Hint</strong> Behind a load balancer or reverse proxy, every request seems to come from the proxy. Enable <code>trust proxy</code>, as described in the throttler's <a href="#/security/rate-limiting#proxies">Proxies</a> section, so the tracker sees client addresses.</p>
</blockquote>
<h2 id="keep-sessions-and-tokens-in-your-database">Keep sessions and tokens in your database</h2>
<p>Everything the package stores has lived in memory so far: sessions, refresh tokens, authenticators and recovery codes, and pending links and logins. It's lost on restart, and a second instance of the API wouldn't see it. The package doesn't talk to your database itself. It describes what it stores as six interfaces, <code>SessionStore</code>, <code>RefreshTokenStore</code>, <code>MfaStore</code>, <code>MagicLinkStore</code>, <code>OidcStateStore</code> and <code>EmailTokenStore</code>, and your application implements them with the database access it already has, then registers the implementation.</p>
<p>This step shows that implementation twice, for the two ORMs the family's tutorials use: first with Drizzle, which is the tutorial's path, and then, under "With TypeORM" at the end of the step, the same store for an application whose ORM is TypeORM. Take one of the two.</p>
<p>The store uses PostgreSQL with Drizzle, through <a href="#/data/drizzle"><code>@nestjs/drizzle</code></a>, which this step assumes your application already has. <code>DrizzleModule</code> opens a <code>pg</code> pool from the database's URL and provides the Drizzle database, and it closes the pool when the application shuts down, after the package has finished the work it still had in flight (a reset link on its way out, for instance). Add the URL to <code>.env</code>, and register the module in <code>AppModule</code>:</p>
<pre data-lang="bash"><code>DATABASE_URL=postgres://localhost:5432/store</code></pre>
<pre data-lang='typescript title="src/app.module"'><code>import { DrizzleModule } from '@nestjs/drizzle';
import { drizzle } from 'drizzle-orm/node-postgres';
// ...
@Module({
  imports: [
    // The Drizzle database, on a pg pool the module closes when the application shuts down.
    DrizzleModule.forRootAsync({
      useFactory: () =&gt; ({ drizzle, connection: process.env.DATABASE_URL! }),
    }),
    // ...
  ],
})
export class AppModule {}</code></pre>
<p>Start with the tables. They're ordinary Drizzle tables in the application's schema, next to your own:</p>
<pre data-lang='typescript title="src/database/schema.ts"'><code>// The store's Drizzle tables. drizzle-kit generates the migrations from this file.
import { boolean, index, integer, jsonb, pgTable, primaryKey, text, timestamp } from 'drizzle-orm/pg-core';

const at = (name: string) =&gt; timestamp(name, { withTimezone: true, mode: 'date' });

// Authentication state: what DrizzleAuthenticationStore (src/auth) keeps for @nestjs/authentication.
// Tokens, links and sessions are stored by their SHA-256; TOTP secrets arrive encrypted.

export const sessions = pgTable(
  'sessions',
  {
    id: text('id').primaryKey(),
    userId: text('user_id').notNull(),
    createdAt: at('created_at').notNull(),
    expiresAt: at('expires_at').notNull(),
    lastActiveAt: at('last_active_at').notNull(),
    mfa: text('mfa', { enum: ['pending', 'verified'] }),
    metadata: jsonb('metadata').$type&lt;Record&lt;string, unknown&gt;&gt;(),
  },
  (table) =&gt; [
    index('sessions_user_id_idx').on(table.userId),
    index('sessions_expires_at_idx').on(table.expiresAt),
  ],
);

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
    // A family is revoked when any of its tokens is: that covers a successor saved after the revocation.
    revoked: boolean('revoked').notNull().default(false),
    claims: jsonb('claims').$type&lt;Record&lt;string, unknown&gt;&gt;(),
  },
  (table) =&gt; [
    index('refresh_tokens_family_id_idx').on(table.familyId),
    index('refresh_tokens_user_id_idx').on(table.userId),
    index('refresh_tokens_family_expires_at_idx').on(table.familyExpiresAt),
  ],
);

export const mfaAuthenticators = pgTable('mfa_authenticators', {
  userId: text('user_id').primaryKey(),
  secret: text('secret').notNull(),
  confirmed: boolean('confirmed').notNull(),
  pendingSecret: text('pending_secret'),
  lastUsedStep: integer('last_used_step'),
});

export const mfaRecoveryCodes = pgTable(
  'mfa_recovery_codes',
  {
    userId: text('user_id').notNull(),
    codeHash: text('code_hash').notNull(),
  },
  (table) =&gt; [primaryKey({ columns: [table.userId, table.codeHash] })],
);

export const mfaFailures = pgTable(
  'mfa_failures',
  {
    id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
    userId: text('user_id').notNull(),
    failedAt: at('failed_at').notNull(),
  },
  (table) =&gt; [
    index('mfa_failures_user_id_failed_at_idx').on(table.userId, table.failedAt),
    index('mfa_failures_failed_at_idx').on(table.failedAt),
  ],
);

export const magicLinks = pgTable(
  'magic_links',
  {
    id: text('id').primaryKey(),
    email: text('email').notNull(),
    createdAt: at('created_at').notNull(),
    expiresAt: at('expires_at').notNull(),
    redirectTo: text('redirect_to'),
  },
  (table) =&gt; [index('magic_links_expires_at_idx').on(table.expiresAt)],
);

export const oidcLogins = pgTable(
  'oidc_logins',
  {
    state: text('state').primaryKey(),
    provider: text('provider').notNull(),
    codeVerifier: text('code_verifier').notNull(),
    nonce: text('nonce'),
    redirectTo: text('redirect_to'),
    // Set for "connect your Google account" from a signed-in session.
    linkUserId: text('link_user_id'),
    linkSessionId: text('link_session_id'),
    createdAt: at('created_at').notNull(),
    expiresAt: at('expires_at').notNull(),
  },
  (table) =&gt; [index('oidc_logins_expires_at_idx').on(table.expiresAt)],
);

export const emailTokens = pgTable(
  'email_tokens',
  {
    id: text('id').primaryKey(),
    purpose: text('purpose', { enum: ['password-reset', 'email-verification'] }).notNull(),
    userId: text('user_id').notNull(),
    email: text('email').notNull(),
    fingerprint: text('fingerprint'),
    createdAt: at('created_at').notNull(),
    expiresAt: at('expires_at').notNull(),
  },
  (table) =&gt; [
    index('email_tokens_user_id_purpose_idx').on(table.userId, table.purpose),
    index('email_tokens_expires_at_idx').on(table.expiresAt),
  ],
);</code></pre>
<ul>
<li>Sessions, tokens and links are stored as SHA-256 hashes of the values in the cookies and emails, TOTP secrets arrive encrypted with your key (see <a href="#/security/authentication#add-two-factor-authentication">two-factor authentication</a>), and recovery codes arrive hashed with scrypt. Nothing in these tables can be replayed.</li>
<li><code>revoked</code> is on each refresh token rather than in a table of families: a family counts as revoked when any of its tokens is. That covers a token saved after the revocation, by a refresh that lost a race.</li>
</ul>
<p>Generate the migration from the schema, and apply it:</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --name=authentication
No config path provided, using default 'drizzle.config.ts'
Reading config file '/store/drizzle.config.ts'
8 tables
email_tokens 7 columns 2 indexes 0 fks
magic_links 5 columns 1 indexes 0 fks
mfa_authenticators 5 columns 0 indexes 0 fks
mfa_failures 3 columns 2 indexes 0 fks
mfa_recovery_codes 2 columns 0 indexes 0 fks
oidc_logins 9 columns 1 indexes 0 fks
refresh_tokens 9 columns 3 indexes 0 fks
sessions 7 columns 2 indexes 0 fks

[✓] Your SQL migration file ➜ drizzle/0000_authentication.sql 🚀
$ npx drizzle-kit migrate
No config path provided, using default 'drizzle.config.ts'
Reading config file '/store/drizzle.config.ts'
Using 'pg' driver for database querying
[✓] migrations applied successfully!</code></pre>
<p>Now the store. It's a provider like any other: it injects the Drizzle database, implements the six interfaces with Drizzle's query builder, and registers itself with the package's <code>AuthenticationStorage</code> from its constructor:</p>
<pre data-lang='typescript title="src/auth/drizzle-authentication.store"'><code>import { Injectable } from '@nestjs/common';
import {
  AuthenticationStorage,
  type EmailTokenPurpose,
  type EmailTokenRecord,
  type EmailTokenStore,
  type MagicLinkRecord,
  type MagicLinkStore,
  type MfaStore,
  type OidcStateStore,
  type OidcTransaction,
  type RefreshTokenRecord,
  type RefreshTokenStore,
  type SessionRecord,
  type SessionStore,
  type TotpRecord,
} from '@nestjs/authentication';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, desc, eq, gt, inArray, isNull, lt, lte, or, sql, type SQL } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import {
  emailTokens,
  magicLinks,
  mfaAuthenticators,
  mfaFailures,
  mfaRecoveryCodes,
  oidcLogins,
  refreshTokens,
  sessions,
} from '../database/schema.js';

/**
 * Keeps sessions, refresh tokens, authenticators and pending links in
 * PostgreSQL, through Drizzle. Every method that decides whether something
 * works once is a single conditional statement, so the guarantees hold with
 * any number of API instances.
 */
@Injectable()
export class DrizzleAuthenticationStore
  implements SessionStore, RefreshTokenStore, MfaStore, MagicLinkStore, OidcStateStore, EmailTokenStore
{
  /** Pending links and logins kept per table: anyone can create them. */
  protected readonly maxPending: number = 100_000;

  constructor(
    @InjectDrizzle() private readonly db: NodePgDatabase,
    storage: AuthenticationStorage,
  ) {
    storage.registerSource({
      sessions: this,
      refreshTokens: this,
      mfa: this,
      magicLinks: this,
      oidcStates: this,
      emailTokens: this,
    });
  }

  // Sessions

  async getSession(id: string): Promise&lt;SessionRecord | undefined&gt; {
    const [row] = await this.db.select().from(sessions).where(eq(sessions.id, id));
    return row &amp;&amp; withoutNulls(row);
  }

  async createSession(record: SessionRecord): Promise&lt;void&gt; {
    await this.db.insert(sessions).values(record);
    await this.db.delete(sessions).where(lte(sessions.expiresAt, record.createdAt));
  }

  async touchSession(id: string, lastActiveAt: Date): Promise&lt;void&gt; {
    // Conditional: a session deleted by a sign-out stays deleted.
    await this.db
      .update(sessions)
      .set({ lastActiveAt })
      .where(and(eq(sessions.id, id), lt(sessions.lastActiveAt, lastActiveAt)));
  }

  // Whether this call deleted it: of two rotations of a session, or a rotation and a sign-out, one wins.
  async deleteSession(id: string): Promise&lt;boolean&gt; {
    const deleted = await this.db.delete(sessions).where(eq(sessions.id, id)).returning({ id: sessions.id });
    return deleted.length &gt; 0;
  }

  async listUserSessions(userId: string): Promise&lt;SessionRecord[]&gt; {
    const rows = await this.db.select().from(sessions).where(eq(sessions.userId, userId));
    return rows.map(withoutNulls);
  }

  async deleteUserSessions(userId: string): Promise&lt;void&gt; {
    await this.db.delete(sessions).where(eq(sessions.userId, userId));
  }

  // Refresh tokens

  async getRefreshToken(id: string): Promise&lt;RefreshTokenRecord | undefined&gt; {
    const [row] = await this.db.select().from(refreshTokens).where(eq(refreshTokens.id, id));
    if (!row) {
      return undefined;
    }
    const { revoked: _, ...token } = row;
    return withoutNulls(token);
  }

  async saveRefreshToken(record: RefreshTokenRecord): Promise&lt;void&gt; {
    await this.db.insert(refreshTokens).values(record);
    // Locked in id order, like the revocations: otherwise revoking an expired family, which
    // this deletes, can deadlock with it.
    const expired = this.db
      .select({ id: refreshTokens.id })
      .from(refreshTokens)
      .where(lte(refreshTokens.familyExpiresAt, record.createdAt))
      .orderBy(refreshTokens.id)
      .for('update');
    await this.db.delete(refreshTokens).where(inArray(refreshTokens.id, expired));
  }

  async markRefreshTokenUsed(id: string, at: Date): Promise&lt;boolean&gt; {
    // Conditional: of two refreshes with the same token, one updates the row.
    const updated = await this.db
      .update(refreshTokens)
      .set({ usedAt: at })
      .where(and(eq(refreshTokens.id, id), isNull(refreshTokens.usedAt)))
      .returning({ id: refreshTokens.id });
    return updated.length === 1;
  }

  async revokeRefreshTokenFamily(familyId: string): Promise&lt;void&gt; {
    await this.revokeRefreshTokens(eq(refreshTokens.familyId, familyId));
  }

  async isRefreshTokenFamilyRevoked(familyId: string): Promise&lt;boolean&gt; {
    const revoked = await this.db
      .select({ id: refreshTokens.id })
      .from(refreshTokens)
      .where(and(eq(refreshTokens.familyId, familyId), eq(refreshTokens.revoked, true)))
      .limit(1);
    return revoked.length &gt; 0;
  }

  async revokeUserRefreshTokens(userId: string): Promise&lt;void&gt; {
    await this.revokeRefreshTokens(eq(refreshTokens.userId, userId));
  }

  /**
   * Locks the rows in id order before updating them. Parallel refreshes of a reused token each
   * revoke the family, and two multi-row UPDATEs that lock the same rows in different orders
   * deadlock: the loser would answer with a 500 instead of a 401.
   */
  private async revokeRefreshTokens(rows: SQL): Promise&lt;void&gt; {
    const locked = this.db.select({ id: refreshTokens.id }).from(refreshTokens).where(rows).orderBy(refreshTokens.id).for('update');
    await this.db.update(refreshTokens).set({ revoked: true }).where(inArray(refreshTokens.id, locked));
  }

  // Authenticators, recovery codes and failed attempts

  async getTotp(userId: string): Promise&lt;TotpRecord | undefined&gt; {
    const [row] = await this.db.select().from(mfaAuthenticators).where(eq(mfaAuthenticators.userId, userId));
    if (!row) {
      return undefined;
    }
    const { userId: _, ...totp } = row;
    return withoutNulls(totp);
  }

  async saveTotp(userId: string, record: TotpRecord | null): Promise&lt;void&gt; {
    if (!record) {
      await this.db.delete(mfaAuthenticators).where(eq(mfaAuthenticators.userId, userId));
      return;
    }
    const values = { secret: record.secret, confirmed: record.confirmed, pendingSecret: record.pendingSecret ?? null };
    await this.db
      .insert(mfaAuthenticators)
      .values({ userId, ...values, lastUsedStep: record.lastUsedStep })
      .onConflictDoUpdate({
        target: mfaAuthenticators.userId,
        // Never lower the claimed step: the record may have been read before a claim.
        set: { ...values, lastUsedStep: sql\`greatest(\${mfaAuthenticators.lastUsedStep}, excluded.last_used_step)\` },
      });
  }

  async claimTotpStep(userId: string, step: number): Promise&lt;boolean&gt; {
    // Conditional: a code's time step is accepted once.
    const claimed = await this.db
      .update(mfaAuthenticators)
      .set({ lastUsedStep: step })
      .where(
        and(
          eq(mfaAuthenticators.userId, userId),
          or(isNull(mfaAuthenticators.lastUsedStep), lt(mfaAuthenticators.lastUsedStep, step)),
        ),
      )
      .returning({ userId: mfaAuthenticators.userId });
    return claimed.length === 1;
  }

  async saveRecoveryCodes(userId: string, hashes: string[]): Promise&lt;void&gt; {
    await this.db.transaction(async (tx) =&gt; {
      await tx.delete(mfaRecoveryCodes).where(eq(mfaRecoveryCodes.userId, userId));
      if (hashes.length &gt; 0) {
        await tx.insert(mfaRecoveryCodes).values([...new Set(hashes)].map((codeHash) =&gt; ({ userId, codeHash })));
      }
    });
  }

  async consumeRecoveryCode(userId: string, hash: string): Promise&lt;boolean&gt; {
    // Conditional: of two requests with the same code, one deletes the row.
    const consumed = await this.db
      .delete(mfaRecoveryCodes)
      .where(and(eq(mfaRecoveryCodes.userId, userId), eq(mfaRecoveryCodes.codeHash, hash)))
      .returning({ userId: mfaRecoveryCodes.userId });
    return consumed.length === 1;
  }

  countRecoveryCodes(userId: string): Promise&lt;number&gt; {
    return this.db.$count(mfaRecoveryCodes, eq(mfaRecoveryCodes.userId, userId));
  }

  async recordMfaFailure(userId: string, windowMs: number, now: number): Promise&lt;number&gt; {
    // Insert, then count, each committed on its own (no transaction): every attempt
    // counts itself and all those recorded before it.
    await this.db.insert(mfaFailures).values({ userId, failedAt: new Date(now) });
    const failures = await this.countMfaFailures(userId, windowMs, now);
    await this.db.delete(mfaFailures).where(lte(mfaFailures.failedAt, new Date(now - windowMs)));
    return failures;
  }

  countMfaFailures(userId: string, windowMs: number, now: number): Promise&lt;number&gt; {
    return this.db.$count(
      mfaFailures,
      and(eq(mfaFailures.userId, userId), gt(mfaFailures.failedAt, new Date(now - windowMs))),
    );
  }

  async clearMfaFailures(userId: string): Promise&lt;void&gt; {
    await this.db.delete(mfaFailures).where(eq(mfaFailures.userId, userId));
  }

  // Magic links

  async saveMagicLink(record: MagicLinkRecord): Promise&lt;void&gt; {
    await this.db.insert(magicLinks).values(record);
    await this.trim(magicLinks, record.createdAt);
  }

  async consumeMagicLink(id: string): Promise&lt;MagicLinkRecord | undefined&gt; {
    // DELETE … RETURNING: of two requests with the same link, one gets the row.
    const [row] = await this.db.delete(magicLinks).where(eq(magicLinks.id, id)).returning();
    return row &amp;&amp; withoutNulls(row);
  }

  // Sign-ins with Google in progress

  async saveOidcState({ link, ...login }: OidcTransaction): Promise&lt;void&gt; {
    await this.db.insert(oidcLogins).values({ ...login, linkUserId: link?.userId, linkSessionId: link?.sessionId });
    await this.trim(oidcLogins, login.createdAt);
  }

  async consumeOidcState(state: string): Promise&lt;OidcTransaction | undefined&gt; {
    const [row] = await this.db.delete(oidcLogins).where(eq(oidcLogins.state, state)).returning();
    if (!row) {
      return undefined;
    }
    const { linkUserId, linkSessionId, ...login } = withoutNulls(row);
    return linkUserId &amp;&amp; linkSessionId ? { ...login, link: { userId: linkUserId, sessionId: linkSessionId } } : login;
  }

  // Password reset and email verification links

  async saveEmailToken(record: EmailTokenRecord): Promise&lt;void&gt; {
    await this.db.insert(emailTokens).values(record);
    await this.trim(emailTokens, record.createdAt);
  }

  async consumeEmailToken(id: string, purpose: EmailTokenPurpose): Promise&lt;EmailTokenRecord | undefined&gt; {
    const [row] = await this.db
      .delete(emailTokens)
      .where(and(eq(emailTokens.id, id), eq(emailTokens.purpose, purpose)))
      .returning();
    return row &amp;&amp; withoutNulls(row);
  }

  async deleteUserEmailTokens(userId: string, purpose: EmailTokenPurpose): Promise&lt;void&gt; {
    await this.db.delete(emailTokens).where(and(eq(emailTokens.userId, userId), eq(emailTokens.purpose, purpose)));
  }

  /** Deletes what expired, and past \`maxPending\`, what expires first. */
  private async trim(table: typeof magicLinks | typeof oidcLogins | typeof emailTokens, now: Date) {
    await this.db.delete(table).where(lte(table.expiresAt, now));
    const [cutoff] = await this.db
      .select({ expiresAt: table.expiresAt })
      .from(table)
      .orderBy(desc(table.expiresAt))
      .limit(1)
      .offset(this.maxPending);
    if (cutoff) {
      await this.db.delete(table).where(lte(table.expiresAt, cutoff.expiresAt));
    }
  }
}

/** A row without its NULL columns: the package's records leave optional fields out. */
type WithoutNulls&lt;T&gt; = { [K in keyof T as null extends T[K] ? never : K]: T[K] } &amp; {
  [K in keyof T as null extends T[K] ? K : never]?: Exclude&lt;T[K], null&gt;;
};

function withoutNulls&lt;T extends object&gt;(row: T): WithoutNulls&lt;T&gt; {
  return Object.fromEntries(Object.entries(row).filter(([, value]) =&gt; value !== null)) as WithoutNulls&lt;T&gt;;
}</code></pre>
<p>Add it to the providers of <code>AuthModule</code>, like the credential providers and the handlers. Registering in the constructor is all it takes: Nest creates the provider at startup, before the first request.</p>
<pre data-lang='typescript title="src/auth/auth.module"'><code>import { DrizzleAuthenticationStore } from './drizzle-authentication.store.js';
// ...
providers: [
  // ...
  MagicLinkMailer,
  DrizzleAuthenticationStore,
],</code></pre>
<p>At startup, after the chain of providers and the handlers, the module logs where each kind of state lives:</p>
<pre data-lang="bash"><code>LOG [AuthenticationModule] AuthenticationRegistry: providers SessionAuth, JwtAuth; handlers EmailVerificationMailer (emailVerification), PasswordResetMailer (passwordReset), MagicLinkMailer (magicLink), AccountLinker (oidc)
LOG [AuthenticationModule] AuthenticationStorage: DrizzleAuthenticationStore</code></pre>
<ul>
<li><strong>One provider or several.</strong> <code>registerSource()</code> takes the interfaces by name, so one class can implement all six, as here, or several classes can split them: a <code>RedisSessionStore</code> that registers <code>sessions</code>, and this class registering the other five. A second store for the same name fails at startup, naming both classes.</li>
<li><strong>Some methods must be one statement.</strong> Whatever decides that something works only once is a single conditional statement, never a read followed by a write. <code>touchSession()</code> updates only a session that still exists, so a request racing a sign-out can't bring the session back. <code>deleteSession()</code> resolves whether it deleted the row, so of two rotations of one session, or a rotation and a sign-out, exactly one wins. <code>markRefreshTokenUsed()</code>, <code>claimTotpStep()</code> and <code>consumeRecoveryCode()</code> count the rows they changed, and the three <code>consume</code> methods are a <code>DELETE … RETURNING</code>. <code>saveTotp()</code> keeps the larger time step with <code>greatest()</code>, the one place the store writes SQL by hand. <code>recordMfaFailure()</code> inserts first and counts second, outside a transaction, so a burst of parallel guesses can't all see a low count. Each method of the store interfaces gives its rule, and the race it prevents, in its doc comment.</li>
<li><strong>Recording activity is best-effort.</strong> If <code>touchSession()</code> fails (a lock timeout, a read-only replica), the request and sign-outs still succeed. The session is kept, <code>lastActiveAt</code> doesn't move, and the session goes idle at its previous deadline unless a later request records activity. Every failure emits a <code>session-touch-failed</code> event; the log gets one warning when failures start, nothing while they continue, and one line with their count on the next successful touch.</li>
<li><strong>The tables stay bounded.</strong> Anyone can ask for a magic link or a reset link, so each save deletes what has expired and, past 100,000 pending rows in a table, what expires first. Expired sessions and refresh-token families go as new ones are written.</li>
<li><strong>Password reset and email verification keep working unchanged.</strong> Their links are rows in <code>email_tokens</code> now, and their mailers still send them through <code>@nestjs/mail</code>.</li>
<li><strong>Production refuses memory.</strong> With <code>NODE_ENV</code> set to <code>production</code>, the module won't start while a store that a configured feature uses isn't registered, and names the interfaces to implement. Each feature needs only the stores it uses: <code>MfaStore</code> only with <code>mfa</code>, and <code>RefreshTokenStore</code> only with <code>accessToken</code> while refresh tokens are on. <a href="#/security/authentication#the-store-contract">The store contract</a> lists them. A store that none of your configured features uses fails at its first read instead. <code>allowInMemoryStorage: true</code> in the module options runs in memory anyway, but then every restart or deploy signs everyone out and forgets enrolled authenticators, and instances don't share any of it.</li>
</ul>
<p>If your users live in the same database, <code>getSession()</code> can read each session's user in the same query and pass it on as <code>extra</code>, which <code>SessionAuth</code>'s <code>validate()</code> receives: one read per request instead of two. Type it with a <code>sessionExtra</code> key next to <code>user</code> (<code>users</code> and <code>toUser()</code> stand for your own table and the mapping that leaves out the password hash):</p>
<pre data-lang='typescript title="src/auth/auth-types.ts"'><code>import type { User } from '../users/user.js';

declare module '@nestjs/authentication' {
  interface AuthenticationTypes {
    user: User;
    sessionExtra: { user: User };
  }
}</code></pre>
<pre data-lang='typescript title="src/auth/drizzle-authentication.store"'><code>async getSession(id: string): Promise&lt;SessionRecord | undefined&gt; {
  // Joined fresh on every read. A session whose user is gone reads as unknown.
  const [row] = await this.db
    .select({ session: sessions, user: users })
    .from(sessions)
    .innerJoin(users, eq(users.id, sessions.userId))
    .where(eq(sessions.id, id));
  return row &amp;&amp; { ...withoutNulls(row.session), extra: { user: toUser(row.user) } };
}</code></pre>
<pre data-lang='typescript title="src/auth/session-auth.provider"'><code>validate(session: SessionRecord) {
  return session.extra?.user ?? null;
}</code></pre>
<p><code>extra</code> is never stored: <code>createSession()</code> never receives it, a rotation leaves it out, and <code>listUserSessions()</code> shouldn't set it. Nor is it exposed: <code>@CurrentSession()</code>, <code>request.session</code> and <code>AuthenticationContext.session</code> carry the session without it, so whatever the handlers need goes in the user <code>validate()</code> returns. Don't copy the user onto the session row instead of joining it: the copy goes stale when the user changes.</p>
<p>The package ships its rules as tests. <code>authenticationStoreContract()</code> from <code>@nestjs/authentication/testing</code> returns test cases that work with any test runner, and <code>concurrent: true</code> adds the races: parallel refreshes of one token, parallel uses of one code or link, bursts of failed codes, a sign-out racing a request, parallel deletes of one session, and a rotation racing a sign-out or another rotation. Run them on PGlite and, where the calls really race, on PostgreSQL:</p>
<pre data-lang='typescript title="test/drizzle-authentication.store.e2e-spec"'><code>import { fileURLToPath } from 'node:url';
import { PGlite } from '@electric-sql/pglite';
import { AuthenticationStorage } from '@nestjs/authentication';
import { authenticationStoreContract } from '@nestjs/authentication/testing';
import { sql } from 'drizzle-orm';
import { drizzle as nodePostgres, type NodePgDatabase } from 'drizzle-orm/node-postgres';
import { migrate as migrateNodePostgres } from 'drizzle-orm/node-postgres/migrator';
import { drizzle as pglite } from 'drizzle-orm/pglite';
import { migrate as migratePglite } from 'drizzle-orm/pglite/migrator';
import { Pool } from 'pg';
import { DrizzleAuthenticationStore } from '../src/auth/drizzle-authentication.store.js';
import { startPostgres } from './support/postgres.js';

type Database = NodePgDatabase;

const migrationsFolder = fileURLToPath(new URL('../drizzle', import.meta.url));

/** The store with a cap of 3 pending entries per table, so the suite can check it. */
class CappedStore extends DrizzleAuthenticationStore {
  protected override readonly maxPending = 3;
}

/** The store on empty tables, registered nowhere: the suite builds its own registry. */
async function emptyStore(db: Database) {
  await db.execute(
    sql\`TRUNCATE sessions, refresh_tokens, mfa_authenticators, mfa_recovery_codes, mfa_failures, magic_links, oidc_logins, email_tokens\`,
  );
  const store = new CappedStore(db, new AuthenticationStorage());
  return { sessions: store, refreshTokens: store, mfa: store, magicLinks: store, oidcStates: store, emailTokens: store };
}

describe('DrizzleAuthenticationStore on PGlite', () =&gt; {
  const client = new PGlite();
  const db = pglite({ client }) as unknown as Database;
  beforeAll(() =&gt; migratePglite(pglite({ client }), { migrationsFolder }));
  afterAll(() =&gt; client.close());

  for (const c of authenticationStoreContract(() =&gt; emptyStore(db), { concurrent: true, maxPending: 3 })) {
    it(c.name, c.run);
  }
});

// PostgreSQL on a pool of connections: the concurrency cases race for real.
const { postgres, reason } = await startPostgres();

describe.skipIf(!postgres)(\`DrizzleAuthenticationStore on PostgreSQL\${reason ? \` (skipped: \${reason})\` : ''}\`, () =&gt; {
  let pool: Pool;
  let db: Database;
  beforeAll(async () =&gt; {
    pool = new Pool({ connectionString: await postgres!.createDatabase('authentication_tutorial_store'), max: 10 });
    db = nodePostgres({ client: pool });
    await migrateNodePostgres(db, { migrationsFolder });
  });
  afterAll(async () =&gt; {
    await pool?.end();
    postgres!.stop();
  });

  for (const c of authenticationStoreContract(() =&gt; emptyStore(db), { concurrent: true, maxPending: 3 })) {
    it(c.name, c.run);
  }
});</code></pre>
<p><code>CappedStore</code> lowers the cap on pending rows so that <code>maxPending: 3</code> can check it. <code>startPostgres()</code> is a test helper that creates a throwaway database on a PostgreSQL server, or skips the PostgreSQL cases without one. A store that reads a row and then writes it back passes the other tests and fails these.</p>
<p><strong>With TypeORM.</strong> The same store for an application whose ORM is TypeORM, on the same eight tables. Drizzle stays the tutorial's path: take this store instead of the one above, not next to it. The tables are entities, and every column states its type, so that the TypeORM CLI, which loads them without decorator metadata, sees the same schema as the application:</p>
<pre data-lang='typescript title="src/typeorm/authentication.entities"'><code>import type { EmailTokenPurpose, MfaState } from '@nestjs/authentication';
import { Column, Entity, Index, PrimaryColumn, PrimaryGeneratedColumn } from 'typeorm';

// The authentication tables, read and written by TypeOrmAuthenticationStore: the same
// tables as the Drizzle schema in src/database/schema.ts. Every column states its type, so
// the entities load the same with or without emitted decorator metadata (the TypeORM CLI
// runs them through tsx, which emits none). Tokens, links and sessions are stored by their
// SHA-256; TOTP secrets arrive encrypted.

/** What a \`jsonb\` column holds: a column typed \`unknown\` doesn't fit TypeORM's insert types. */
export type Json = object | string | number | boolean | null;

@Entity('sessions')
@Index('sessions_user_id_idx', ['userId'])
@Index('sessions_expires_at_idx', ['expiresAt'])
export class SessionEntity {
  @PrimaryColumn({ type: 'text' })
  id: string;

  @Column({ type: 'text', name: 'user_id' })
  userId: string;

  @Column({ type: 'timestamptz', name: 'created_at' })
  createdAt: Date;

  @Column({ type: 'timestamptz', name: 'expires_at' })
  expiresAt: Date;

  @Column({ type: 'timestamptz', name: 'last_active_at' })
  lastActiveAt: Date;

  @Column({ type: 'text', nullable: true })
  mfa: MfaState | null;

  @Column({ type: 'jsonb', nullable: true })
  metadata: Record&lt;string, Json&gt; | null;
}

@Entity('refresh_tokens')
@Index('refresh_tokens_family_id_idx', ['familyId'])
@Index('refresh_tokens_user_id_idx', ['userId'])
@Index('refresh_tokens_family_expires_at_idx', ['familyExpiresAt'])
export class RefreshTokenEntity {
  @PrimaryColumn({ type: 'text' })
  id: string;

  @Column({ type: 'text', name: 'family_id' })
  familyId: string;

  @Column({ type: 'text', name: 'user_id' })
  userId: string;

  @Column({ type: 'timestamptz', name: 'created_at' })
  createdAt: Date;

  @Column({ type: 'timestamptz', name: 'expires_at' })
  expiresAt: Date;

  @Column({ type: 'timestamptz', name: 'family_expires_at' })
  familyExpiresAt: Date;

  @Column({ type: 'timestamptz', name: 'used_at', nullable: true })
  usedAt: Date | null;

  // A family is revoked when any of its tokens is: that covers a successor saved after the revocation.
  @Column({ type: 'boolean', default: false })
  revoked: boolean;

  @Column({ type: 'jsonb', nullable: true })
  claims: Record&lt;string, Json&gt; | null;
}

@Entity('mfa_authenticators')
export class MfaAuthenticatorEntity {
  @PrimaryColumn({ type: 'text', name: 'user_id' })
  userId: string;

  @Column({ type: 'text' })
  secret: string;

  @Column({ type: 'boolean' })
  confirmed: boolean;

  @Column({ type: 'text', name: 'pending_secret', nullable: true })
  pendingSecret: string | null;

  @Column({ type: 'integer', name: 'last_used_step', nullable: true })
  lastUsedStep: number | null;
}

@Entity('mfa_recovery_codes')
export class MfaRecoveryCodeEntity {
  @PrimaryColumn({ type: 'text', name: 'user_id' })
  userId: string;

  @PrimaryColumn({ type: 'text', name: 'code_hash' })
  codeHash: string;
}

@Entity('mfa_failures')
@Index('mfa_failures_user_id_failed_at_idx', ['userId', 'failedAt'])
@Index('mfa_failures_failed_at_idx', ['failedAt'])
export class MfaFailureEntity {
  @PrimaryGeneratedColumn('identity', { type: 'integer', generatedIdentity: 'ALWAYS' })
  id: number;

  @Column({ type: 'text', name: 'user_id' })
  userId: string;

  @Column({ type: 'timestamptz', name: 'failed_at' })
  failedAt: Date;
}

@Entity('magic_links')
@Index('magic_links_expires_at_idx', ['expiresAt'])
export class MagicLinkEntity {
  @PrimaryColumn({ type: 'text' })
  id: string;

  @Column({ type: 'text' })
  email: string;

  @Column({ type: 'timestamptz', name: 'created_at' })
  createdAt: Date;

  @Column({ type: 'timestamptz', name: 'expires_at' })
  expiresAt: Date;

  @Column({ type: 'text', name: 'redirect_to', nullable: true })
  redirectTo: string | null;
}

@Entity('oidc_logins')
@Index('oidc_logins_expires_at_idx', ['expiresAt'])
export class OidcLoginEntity {
  @PrimaryColumn({ type: 'text' })
  state: string;

  @Column({ type: 'text' })
  provider: string;

  @Column({ type: 'text', name: 'code_verifier' })
  codeVerifier: string;

  @Column({ type: 'text', nullable: true })
  nonce: string | null;

  @Column({ type: 'text', name: 'redirect_to', nullable: true })
  redirectTo: string | null;

  // Set for "connect your Google account" from a signed-in session.
  @Column({ type: 'text', name: 'link_user_id', nullable: true })
  linkUserId: string | null;

  @Column({ type: 'text', name: 'link_session_id', nullable: true })
  linkSessionId: string | null;

  @Column({ type: 'timestamptz', name: 'created_at' })
  createdAt: Date;

  @Column({ type: 'timestamptz', name: 'expires_at' })
  expiresAt: Date;
}

@Entity('email_tokens')
@Index('email_tokens_user_id_purpose_idx', ['userId', 'purpose'])
@Index('email_tokens_expires_at_idx', ['expiresAt'])
export class EmailTokenEntity {
  @PrimaryColumn({ type: 'text' })
  id: string;

  @Column({ type: 'text' })
  purpose: EmailTokenPurpose;

  @Column({ type: 'text', name: 'user_id' })
  userId: string;

  @Column({ type: 'text' })
  email: string;

  @Column({ type: 'text', nullable: true })
  fingerprint: string | null;

  @Column({ type: 'timestamptz', name: 'created_at' })
  createdAt: Date;

  @Column({ type: 'timestamptz', name: 'expires_at' })
  expiresAt: Date;
}</code></pre>
<p>The TypeORM CLI and <code>TypeOrmModule</code> share one set of options, in a data source file:</p>
<pre data-lang='typescript title="src/typeorm/data-source.ts"'><code>import { DataSource, type DataSourceOptions } from 'typeorm';
import {
  EmailTokenEntity,
  MagicLinkEntity,
  MfaAuthenticatorEntity,
  MfaFailureEntity,
  MfaRecoveryCodeEntity,
  OidcLoginEntity,
  RefreshTokenEntity,
  SessionEntity,
} from './authentication.entities.js';
import { Authentication1790235914534 } from './migrations/1790235914534-Authentication.js';

/** What the application's TypeOrmModule and the TypeORM CLI share. */
export const dataSourceOptions = {
  type: 'postgres',
  url: process.env.DATABASE_URL,
  entities: [
    SessionEntity,
    RefreshTokenEntity,
    MfaAuthenticatorEntity,
    MfaRecoveryCodeEntity,
    MfaFailureEntity,
    MagicLinkEntity,
    OidcLoginEntity,
    EmailTokenEntity,
  ],
  migrations: [Authentication1790235914534],
} satisfies DataSourceOptions;

// The TypeORM CLI's data source: \`migration:generate\` compares the entities with this database.
export default new DataSource(dataSourceOptions);</code></pre>
<p>Generate the migration from the entities, against a database with your previous migrations applied, apply it, and check that the entities and the database agree. The CLI needs a TypeScript loader for the data source file; this uses <code>tsx</code>:</p>
<pre data-lang="bash"><code>$ npx tsx ./node_modules/typeorm/cli.js migration:generate src/typeorm/migrations/Authentication -d src/typeorm/data-source.ts --pretty
Migration /store/src/typeorm/migrations/1790235914534-Authentication.ts has been generated successfully.
$ npx tsx ./node_modules/typeorm/cli.js migration:run -d src/typeorm/data-source.ts
$ npx tsx ./node_modules/typeorm/cli.js migration:generate src/typeorm/migrations/Check -d src/typeorm/data-source.ts --check
No changes in database schema were found</code></pre>
<p>The migration it wrote, <code>1790235914534-Authentication.ts</code>, is the <code>CREATE TABLE</code> and <code>CREATE INDEX</code> statements of the eight tables above, and <code>migrations</code> in the data source lists it. Now the store, under the same rules as the Drizzle one:</p>
<pre data-lang='typescript title="src/typeorm/typeorm-authentication.store"'><code>import { Injectable } from '@nestjs/common';
import {
  AuthenticationStorage,
  type EmailTokenPurpose,
  type EmailTokenRecord,
  type EmailTokenStore,
  type MagicLinkRecord,
  type MagicLinkStore,
  type MfaStore,
  type OidcStateStore,
  type OidcTransaction,
  type RefreshTokenRecord,
  type RefreshTokenStore,
  type SessionRecord,
  type SessionStore,
  type TotpRecord,
} from '@nestjs/authentication';
import {
  DataSource,
  IsNull,
  LessThan,
  LessThanOrEqual,
  MoreThan,
  Or,
  type EntityTarget,
  type FindOptionsWhere,
  type ObjectLiteral,
} from 'typeorm';
import {
  EmailTokenEntity,
  MagicLinkEntity,
  MfaAuthenticatorEntity,
  MfaFailureEntity,
  MfaRecoveryCodeEntity,
  OidcLoginEntity,
  RefreshTokenEntity,
  SessionEntity,
  type Json,
} from './authentication.entities.js';

/**
 * Keeps sessions, refresh tokens, authenticators and pending links in
 * PostgreSQL, through TypeORM: the Drizzle store above, on the same
 * tables. Every method that decides whether something works once is a
 * single conditional statement, so the guarantees hold with any number of
 * API instances.
 */
@Injectable()
export class TypeOrmAuthenticationStore
  implements SessionStore, RefreshTokenStore, MfaStore, MagicLinkStore, OidcStateStore, EmailTokenStore
{
  /** Pending links and logins kept per table: anyone can create them. */
  protected readonly maxPending: number = 100_000;

  constructor(
    private readonly dataSource: DataSource,
    storage: AuthenticationStorage,
  ) {
    storage.registerSource({
      sessions: this,
      refreshTokens: this,
      mfa: this,
      magicLinks: this,
      oidcStates: this,
      emailTokens: this,
    });
  }

  private get manager() {
    return this.dataSource.manager;
  }

  // Sessions

  async getSession(id: string): Promise&lt;SessionRecord | undefined&gt; {
    const row = await this.manager.findOneBy(SessionEntity, { id });
    return row ? withoutNulls(row) : undefined;
  }

  async createSession(record: SessionRecord): Promise&lt;void&gt; {
    // JSON-safe: the package stores what \`session.metadata\` returned, as JSON.
    const metadata = (record.metadata ?? null) as Record&lt;string, Json&gt; | null;
    await this.manager.insert(SessionEntity, { ...record, mfa: record.mfa ?? null, metadata });
    await this.manager.delete(SessionEntity, { expiresAt: LessThanOrEqual(record.createdAt) });
  }

  async touchSession(id: string, lastActiveAt: Date): Promise&lt;void&gt; {
    // Conditional: a session deleted by a sign-out stays deleted.
    await this.manager.update(SessionEntity, { id, lastActiveAt: LessThan(lastActiveAt) }, { lastActiveAt });
  }

  // Whether this call deleted it: of two rotations of a session, or a rotation and a sign-out, one wins.
  async deleteSession(id: string): Promise&lt;boolean&gt; {
    const { affected } = await this.manager.delete(SessionEntity, { id });
    return (affected ?? 0) &gt; 0;
  }

  async listUserSessions(userId: string): Promise&lt;SessionRecord[]&gt; {
    const rows = await this.manager.findBy(SessionEntity, { userId });
    return rows.map(withoutNulls);
  }

  async deleteUserSessions(userId: string): Promise&lt;void&gt; {
    await this.manager.delete(SessionEntity, { userId });
  }

  // Refresh tokens

  async getRefreshToken(id: string): Promise&lt;RefreshTokenRecord | undefined&gt; {
    const row = await this.manager.findOneBy(RefreshTokenEntity, { id });
    if (!row) {
      return undefined;
    }
    const { revoked: _, ...token } = row;
    return withoutNulls(token);
  }

  async saveRefreshToken(record: RefreshTokenRecord): Promise&lt;void&gt; {
    const claims = (record.claims ?? null) as Record&lt;string, Json&gt; | null;
    await this.manager.insert(RefreshTokenEntity, { ...record, usedAt: record.usedAt ?? null, claims });
    // Locked in id order, like the revocations: otherwise revoking an expired family, which
    // this deletes, can deadlock with it.
    const expired = this.manager
      .createQueryBuilder(RefreshTokenEntity, 'expired')
      .select('expired.id')
      .where('expired.familyExpiresAt &lt;= :at', { at: record.createdAt })
      .orderBy('expired.id')
      .setLock('pessimistic_write');
    await this.manager
      .createQueryBuilder()
      .delete()
      .from(RefreshTokenEntity)
      .where(\`id IN (\${expired.getQuery()})\`, expired.getParameters())
      .execute();
  }

  async markRefreshTokenUsed(id: string, at: Date): Promise&lt;boolean&gt; {
    // Conditional: of two refreshes with the same token, one updates the row.
    const { affected } = await this.manager.update(RefreshTokenEntity, { id, usedAt: IsNull() }, { usedAt: at });
    return affected === 1;
  }

  async revokeRefreshTokenFamily(familyId: string): Promise&lt;void&gt; {
    await this.revokeRefreshTokens('familyId', familyId);
  }

  isRefreshTokenFamilyRevoked(familyId: string): Promise&lt;boolean&gt; {
    return this.manager.existsBy(RefreshTokenEntity, { familyId, revoked: true });
  }

  async revokeUserRefreshTokens(userId: string): Promise&lt;void&gt; {
    await this.revokeRefreshTokens('userId', userId);
  }

  /**
   * Locks the rows in id order before updating them. Parallel refreshes of a reused token each
   * revoke the family, and two multi-row UPDATEs that lock the same rows in different orders
   * deadlock: the loser would answer with a 500 instead of a 401.
   */
  private async revokeRefreshTokens(column: 'familyId' | 'userId', value: string): Promise&lt;void&gt; {
    const locked = this.manager
      .createQueryBuilder(RefreshTokenEntity, 'locked')
      .select('locked.id')
      .where(\`locked.\${column} = :value\`, { value })
      .orderBy('locked.id')
      .setLock('pessimistic_write');
    await this.manager
      .createQueryBuilder()
      .update(RefreshTokenEntity)
      .set({ revoked: true })
      .where(\`id IN (\${locked.getQuery()})\`, locked.getParameters())
      .execute();
  }

  // Authenticators, recovery codes and failed attempts

  async getTotp(userId: string): Promise&lt;TotpRecord | undefined&gt; {
    const row = await this.manager.findOneBy(MfaAuthenticatorEntity, { userId });
    if (!row) {
      return undefined;
    }
    const { userId: _, ...totp } = row;
    return withoutNulls(totp);
  }

  async saveTotp(userId: string, record: TotpRecord | null): Promise&lt;void&gt; {
    if (!record) {
      await this.manager.delete(MfaAuthenticatorEntity, { userId });
      return;
    }
    // An upsert that never lowers the claimed step: the record may have been read before a
    // claim. GREATEST() over the conflicting row is beyond the upsert API, so this one is SQL.
    await this.manager.query(
      \`INSERT INTO mfa_authenticators (user_id, secret, confirmed, pending_secret, last_used_step)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (user_id) DO UPDATE SET
         secret = EXCLUDED.secret,
         confirmed = EXCLUDED.confirmed,
         pending_secret = EXCLUDED.pending_secret,
         last_used_step = GREATEST(mfa_authenticators.last_used_step, EXCLUDED.last_used_step)\`,
      [userId, record.secret, record.confirmed, record.pendingSecret ?? null, record.lastUsedStep ?? null],
    );
  }

  async claimTotpStep(userId: string, step: number): Promise&lt;boolean&gt; {
    // Conditional: a code's time step is accepted once.
    const { affected } = await this.manager.update(
      MfaAuthenticatorEntity,
      { userId, lastUsedStep: Or(IsNull(), LessThan(step)) },
      { lastUsedStep: step },
    );
    return affected === 1;
  }

  async saveRecoveryCodes(userId: string, hashes: string[]): Promise&lt;void&gt; {
    await this.dataSource.transaction(async (manager) =&gt; {
      await manager.delete(MfaRecoveryCodeEntity, { userId });
      if (hashes.length &gt; 0) {
        await manager.insert(MfaRecoveryCodeEntity, [...new Set(hashes)].map((codeHash) =&gt; ({ userId, codeHash })));
      }
    });
  }

  async consumeRecoveryCode(userId: string, hash: string): Promise&lt;boolean&gt; {
    // Conditional: of two requests with the same code, one deletes the row.
    const { affected } = await this.manager.delete(MfaRecoveryCodeEntity, { userId, codeHash: hash });
    return affected === 1;
  }

  countRecoveryCodes(userId: string): Promise&lt;number&gt; {
    return this.manager.countBy(MfaRecoveryCodeEntity, { userId });
  }

  async recordMfaFailure(userId: string, windowMs: number, now: number): Promise&lt;number&gt; {
    // Insert, then count, each committed on its own (no transaction): every attempt
    // counts itself and all those recorded before it.
    await this.manager.insert(MfaFailureEntity, { userId, failedAt: new Date(now) });
    const failures = await this.countMfaFailures(userId, windowMs, now);
    await this.manager.delete(MfaFailureEntity, { failedAt: LessThanOrEqual(new Date(now - windowMs)) });
    return failures;
  }

  countMfaFailures(userId: string, windowMs: number, now: number): Promise&lt;number&gt; {
    return this.manager.countBy(MfaFailureEntity, { userId, failedAt: MoreThan(new Date(now - windowMs)) });
  }

  async clearMfaFailures(userId: string): Promise&lt;void&gt; {
    await this.manager.delete(MfaFailureEntity, { userId });
  }

  // Magic links

  async saveMagicLink(record: MagicLinkRecord): Promise&lt;void&gt; {
    await this.manager.insert(MagicLinkEntity, { ...record, redirectTo: record.redirectTo ?? null });
    await this.trim(MagicLinkEntity, record.createdAt);
  }

  async consumeMagicLink(id: string): Promise&lt;MagicLinkRecord | undefined&gt; {
    // DELETE … RETURNING: of two requests with the same link, one gets the row.
    const [row] = await this.deleteReturning(MagicLinkEntity, { id });
    return row &amp;&amp; withoutNulls(row);
  }

  // Sign-ins with Google in progress

  async saveOidcState({ link, ...login }: OidcTransaction): Promise&lt;void&gt; {
    await this.manager.insert(OidcLoginEntity, {
      ...login,
      nonce: login.nonce ?? null,
      redirectTo: login.redirectTo ?? null,
      linkUserId: link?.userId ?? null,
      linkSessionId: link?.sessionId ?? null,
    });
    await this.trim(OidcLoginEntity, login.createdAt);
  }

  async consumeOidcState(state: string): Promise&lt;OidcTransaction | undefined&gt; {
    const [row] = await this.deleteReturning(OidcLoginEntity, { state });
    if (!row) {
      return undefined;
    }
    const { linkUserId, linkSessionId, ...login } = withoutNulls(row);
    return linkUserId &amp;&amp; linkSessionId ? { ...login, link: { userId: linkUserId, sessionId: linkSessionId } } : login;
  }

  // Password reset and email verification links

  async saveEmailToken(record: EmailTokenRecord): Promise&lt;void&gt; {
    await this.manager.insert(EmailTokenEntity, { ...record, fingerprint: record.fingerprint ?? null });
    await this.trim(EmailTokenEntity, record.createdAt);
  }

  async consumeEmailToken(id: string, purpose: EmailTokenPurpose): Promise&lt;EmailTokenRecord | undefined&gt; {
    const [row] = await this.deleteReturning(EmailTokenEntity, { id, purpose });
    return row &amp;&amp; withoutNulls(row);
  }

  async deleteUserEmailTokens(userId: string, purpose: EmailTokenPurpose): Promise&lt;void&gt; {
    await this.manager.delete(EmailTokenEntity, { userId, purpose });
  }

  /** \`DELETE … RETURNING *\`, as rows of the entity: the query builder returns raw column names. */
  private async deleteReturning&lt;T extends ObjectLiteral&gt;(entity: EntityTarget&lt;T&gt;, where: FindOptionsWhere&lt;T&gt;): Promise&lt;T[]&gt; {
    const { raw } = await this.manager.createQueryBuilder().delete().from(entity).where(where).returning('*').execute();
    const columns = this.dataSource.getMetadata(entity).columns;
    return (raw as Record&lt;string, unknown&gt;[]).map(
      (row) =&gt; Object.fromEntries(columns.map((column) =&gt; [column.propertyName, row[column.databaseName]])) as T,
    );
  }

  /** Deletes what expired, and past \`maxPending\`, what expires first. */
  private async trim&lt;T extends { expiresAt: Date }&gt;(entity: EntityTarget&lt;T&gt;, now: Date) {
    await this.manager.delete(entity, { expiresAt: LessThanOrEqual(now) } as FindOptionsWhere&lt;T&gt;);
    const [cutoff] = await this.manager.find(entity, {
      select: { expiresAt: true } as never,
      order: { expiresAt: 'DESC' } as never,
      skip: this.maxPending,
      take: 1,
    });
    if (cutoff) {
      await this.manager.delete(entity, { expiresAt: LessThanOrEqual(cutoff.expiresAt) } as FindOptionsWhere&lt;T&gt;);
    }
  }
}

/** A row without its NULL columns: the package's records leave optional fields out. */
type WithoutNulls&lt;T&gt; = { [K in keyof T as null extends T[K] ? never : K]: T[K] } &amp; {
  [K in keyof T as null extends T[K] ? K : never]?: Exclude&lt;T[K], null&gt;;
};

function withoutNulls&lt;T extends object&gt;(row: T): WithoutNulls&lt;T&gt; {
  return Object.fromEntries(Object.entries(row).filter(([, value]) =&gt; value !== null)) as WithoutNulls&lt;T&gt;;
}</code></pre>
<ul>
<li><strong>Conditional updates and deletes</strong> put the condition in the criteria of <code>update()</code> and <code>delete()</code>, with <code>LessThan()</code>, <code>IsNull()</code> and <code>Or()</code>, and read <code>affected</code>. Never <code>save()</code>: it would write back a session that a sign-out just deleted.</li>
<li><strong><code>saveTotp()</code></strong> keeps the larger time step with <code>GREATEST()</code> over the conflicting row, which the upsert API can't express, so it is the one statement written as SQL, through <code>manager.query()</code>.</li>
<li><strong>The <code>consume</code> methods</strong> are the delete query builder with <code>returning('*')</code>. It returns raw rows under the database's column names, so <code>deleteReturning()</code> maps them back to entity properties through the entity metadata.</li>
<li><strong><code>recordMfaFailure()</code></strong> is two statements on <code>dataSource.manager</code>, each committed on its own, and <code>saveRecoveryCodes()</code> is the one method inside <code>dataSource.transaction()</code>.</li>
<li><strong>Use it</strong> in place of the Drizzle store: <code>TypeOrmModule.forRoot(dataSourceOptions)</code> in <code>AppModule</code> instead of <code>DrizzleModule</code>, and <code>TypeOrmAuthenticationStore</code> in the providers of <code>AuthModule</code> instead of <code>DrizzleAuthenticationStore</code>. It injects the <code>DataSource</code> that <code>TypeOrmModule</code> provides.</li>
</ul>
<p>The contract suite runs on it unchanged. TypeORM connects through <code>pg</code>, so the suite needs a PostgreSQL server and is skipped without one. Two more cases check that the entities and the migration agree (what <code>migration:generate --check</code> checks), and that the store registers for all six contracts when provided in a module:</p>
<pre data-lang='typescript title="test/typeorm-authentication.store.e2e-spec"'><code>/**
 * TypeOrmAuthenticationStore against the package's contract suite
 * (\`@nestjs/authentication/testing\`), on PostgreSQL (the server in
 * SQL_TEST_PG_URL, else a throwaway local cluster; see test/support/postgres.ts),
 * with the migration the TypeORM CLI generated. A pool, so the concurrency
 * cases race for real. Skipped, with the reason, without a server.
 */
import { Logger } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { AuthenticationModule, AuthenticationStorage } from '@nestjs/authentication';
import { authenticationStoreContract } from '@nestjs/authentication/testing';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { dataSourceOptions } from '../src/typeorm/data-source.js';
import { TypeOrmAuthenticationStore } from '../src/typeorm/typeorm-authentication.store.js';
import { startPostgres } from './support/postgres.js';

/** The store with a cap of 3 pending entries per table, so the suite can check it. */
class CappedStore extends TypeOrmAuthenticationStore {
  protected override readonly maxPending = 3;
}

const { postgres, reason } = await startPostgres();

describe.skipIf(!postgres)(\`TypeOrmAuthenticationStore on PostgreSQL\${reason ? \` (skipped: \${reason})\` : ''}\`, () =&gt; {
  let dataSource: DataSource;
  let url: string;

  beforeAll(async () =&gt; {
    url = await postgres!.createDatabase('authentication_tutorial_typeorm_store');
    dataSource = await new DataSource({ ...dataSourceOptions, url, poolSize: 10 }).initialize();
    await dataSource.runMigrations();
  });
  afterAll(async () =&gt; {
    await dataSource?.destroy();
    postgres!.stop();
  });

  /** The store on empty tables, registered nowhere: the suite builds its own registry. */
  async function emptyStore() {
    await dataSource.query(
      'TRUNCATE sessions, refresh_tokens, mfa_authenticators, mfa_recovery_codes, mfa_failures, magic_links, oidc_logins, email_tokens',
    );
    const store = new CappedStore(dataSource, new AuthenticationStorage());
    return { sessions: store, refreshTokens: store, mfa: store, magicLinks: store, oidcStates: store, emailTokens: store };
  }

  for (const c of authenticationStoreContract(emptyStore, { concurrent: true, maxPending: 3 })) {
    it(c.name, c.run);
  }

  it('has a migration that matches the entities (what \`migration:generate --check\` checks)', async () =&gt; {
    const { upQueries } = await dataSource.driver.createSchemaBuilder().log();
    expect(upQueries.map((query) =&gt; query.query)).toEqual([]);
  });

  it('registers itself for every contract when provided in a module', async () =&gt; {
    const log = vi.spyOn(Logger.prototype, 'log');
    const app = await Test.createTestingModule({
      imports: [TypeOrmModule.forRoot({ ...dataSourceOptions, url }), AuthenticationModule.forRoot()],
      providers: [TypeOrmAuthenticationStore],
    }).compile();
    await app.init();
    const storage = app.get(AuthenticationStorage);
    const store = app.get(TypeOrmAuthenticationStore);
    expect([storage.sessions, storage.refreshTokens, storage.mfa, storage.magicLinks, storage.oidcStates, storage.emailTokens]).toEqual(
      Array(6).fill(store),
    );
    expect(log).toHaveBeenCalledWith('AuthenticationStorage: TypeOrmAuthenticationStore');
    log.mockRestore();
    await app.close();
  });
});</code></pre>
<blockquote>
<p><strong>Hint</strong> Using Prisma? <a href="#/security/authentication#the-store-contract">The store contract</a>, after the tutorial, lists what each contract must guarantee and how Prisma expresses the atomic methods. Test your store against the same cases.</p>
</blockquote>
<h2 id="issue-api-keys-to-partners">Issue API keys to partners</h2>
<p>Cat shelters and pet shops restock in bulk from their own inventory systems, and some customers reorder with a script. A script can't fill in a sign-in form, and a refresh token that changes with every use is a poor fit for a nightly job. Give them API keys instead: long-lived secrets that a customer creates in the web app and revokes when they're no longer needed. The script sends its key as a bearer token, and acts as the customer who created it.</p>
<p>The package checks the keys, and your database keeps them. Add a table to the schema:</p>
<pre data-lang='typescript title="src/database/schema.ts"'><code>// API keys (src/auth/api-key-auth.provider.ts): the SHA-256 of each key, never the key.
export const apiKeys = pgTable(
  'api_keys',
  {
    id: text('id').primaryKey(),
    userId: text('user_id').notNull(),
    hash: text('hash').notNull(),
    createdAt: at('created_at').notNull(),
    expiresAt: at('expires_at').notNull(),
  },
  (table) =&gt; [index('api_keys_user_id_idx').on(table.userId)],
);</code></pre>
<p>Generate its migration, and apply it (the output is trimmed):</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --name=api_keys
...
9 tables
api_keys 5 columns 1 indexes 0 fks
...
[✓] Your SQL migration file ➜ drizzle/0001_api_keys.sql 🚀
$ npx drizzle-kit migrate
...
[✓] migrations applied successfully!</code></pre>
<p>The third credential provider extends <code>ApiKeyProvider</code>, and does one thing: it finds a key by its id.</p>
<pre data-lang='typescript title="src/auth/api-key-auth.provider"'><code>import { Injectable } from '@nestjs/common';
import { ApiKeyProvider, AuthenticationRegistry } from '@nestjs/authentication';
import { InjectDrizzle } from '@nestjs/drizzle';
import { eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { apiKeys } from '../database/schema.js';
import type { User } from '../users/user.js';
import { UsersRepository } from '../users/users.repository.js';

@Injectable()
export class ApiKeyAuth extends ApiKeyProvider&lt;User&gt; {
  constructor(
    @InjectDrizzle() private readonly db: NodePgDatabase,
    private readonly usersRepository: UsersRepository,
    registry: AuthenticationRegistry,
  ) {
    // Keys look like cat_&lt;id&gt;_&lt;secret&gt;. The prefix tells secret scanners what they found.
    super({ prefix: 'cat', realm: 'store' });
    // Third in the chain, after SessionAuth and JwtAuth.
    registry.registerProvider(this, { order: 2 });
  }

  // Called with the id part of a key; the provider then checks the hash and the expiry.
  // Returning null (no such key, or its owner was deleted) rejects the key.
  async findKey(id: string) {
    const [key] = await this.db.select().from(apiKeys).where(eq(apiKeys.id, id));
    const user = key &amp;&amp; (await this.usersRepository.findById(key.userId));
    return user ? { hash: key.hash, user, expiresAt: key.expiresAt } : null;
  }
}</code></pre>
<p>A key reads <code>cat_&lt;id&gt;_&lt;secret&gt;</code>: the prefix, a public id of 16 hex characters, and a secret of 256 random bits. <code>findKey()</code> looks up the id, and the provider does the rest. It compares the SHA-256 of the whole key with the stored <code>hash</code>, in constant time and with the same work for an id that doesn't exist, and refuses the key from <code>expiresAt</code> on. A slow hash such as the passwords' scrypt would add nothing here, since nobody guesses 256 random bits, and it would slow down every request. A wrong, expired or revoked key gets a 401 with <code>error="invalid_token"</code>, like a bad access token.</p>
<p><code>JwtAuth</code> reads the same <code>Authorization</code> header. A JWT always contains two dots and a key contains none, so <code>JwtAuth</code> leaves keys to <code>ApiKeyAuth</code>, whichever of the two runs first. A request without credentials still gets a single challenge, <code>Bearer realm="store"</code>, since both providers use the same realm.</p>
<p>Now the endpoints that create, list and revoke keys:</p>
<pre data-lang='typescript title="src/auth/api-keys.controller"'><code>import { Controller, Delete, Get, HttpCode, NotFoundException, Param, Post } from '@nestjs/common';
import { Authenticate, CurrentUser } from '@nestjs/authentication';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { apiKeys } from '../database/schema.js';
import { ApiKeyAuth } from './api-key-auth.provider.js';
import { SessionAuth } from './session-auth.provider.js';

const ONE_YEAR = 365 * 24 * 60 * 60 * 1000;

// Managed from the web app, signed in with a session: a key can't create or revoke keys.
@Authenticate({ providers: [SessionAuth] })
@Controller('auth/api-keys')
export class ApiKeysController {
  constructor(
    @InjectDrizzle() private readonly db: NodePgDatabase,
    private readonly apiKeyAuth: ApiKeyAuth,
  ) {}

  // The only response that contains the key: the table keeps its hash.
  @Post()
  async create(@CurrentUser('id') userId: string) {
    const { key, id, hash } = this.apiKeyAuth.generate();
    const createdAt = new Date();
    const expiresAt = new Date(createdAt.getTime() + ONE_YEAR);
    await this.db.insert(apiKeys).values({ id, userId, hash, createdAt, expiresAt });
    return { id, key, createdAt, expiresAt };
  }

  @Get()
  list(@CurrentUser('id') userId: string) {
    return this.db
      .select({ id: apiKeys.id, createdAt: apiKeys.createdAt, expiresAt: apiKeys.expiresAt })
      .from(apiKeys)
      .where(eq(apiKeys.userId, userId));
  }

  // Revoked from the next request on. Another customer's key is a 404.
  @Delete(':id')
  @HttpCode(204)
  async revoke(@CurrentUser('id') userId: string, @Param('id') id: string) {
    const revoked = await this.db
      .delete(apiKeys)
      .where(and(eq(apiKeys.id, id), eq(apiKeys.userId, userId)))
      .returning();
    if (revoked.length === 0) {
      throw new NotFoundException();
    }
  }
}</code></pre>
<ul>
<li><code>generate()</code> returns the key, its id and its hash. The table stores the id and the hash, so <code>create</code> is the only time anyone sees the key. A customer who loses a key revokes it and creates another.</li>
<li>The controller accepts <code>SessionAuth</code> alone, so keys are managed from the web app. Under <code>providers</code>, the credentials of any other provider count as none: a leaked key can't create more keys, or revoke its owner's.</li>
<li>Keys expire after a year, so a forgotten key doesn't work forever. Deleting a key's row revokes it from the next request on.</li>
</ul>
<p>Register both in <code>AuthModule</code>:</p>
<pre data-lang='typescript title="src/auth/auth.module"'><code>import { ApiKeyAuth } from './api-key-auth.provider.js';
import { ApiKeysController } from './api-keys.controller.js';
// ...
controllers: [
  // ...
  SessionsController,
  ApiKeysController,
],
providers: [
  // ...
  DrizzleAuthenticationStore,
  ApiKeyAuth,
],</code></pre>
<p>A key signs its owner in on every route that doesn't name its providers, <code>POST /orders</code> included. It never counts as a second factor: <code>PATCH /me/email</code> answers it with <code>mfa_required</code>, as it answers a session that hasn't passed the code. To keep a route to keys, or away from them, list the providers the route accepts in <code>@Authenticate()</code>. In a handler, <code>@CurrentSession()</code> holds the key's <code>keyId</code>, with <code>method</code> set to <code>api-key</code>, so an audit log can say which key placed an order. Keys that may only read, or only order, are a question of permissions, which is what <a href="#/security/authorization"><code>@nestjs/authorization</code></a> is for.</p>
<p><strong>With TypeORM.</strong> The table is an entity, next to the store's entities:</p>
<pre data-lang='typescript title="src/typeorm/api-key.entity"'><code>import { Column, Entity, Index, PrimaryColumn } from 'typeorm';

// The api_keys table of src/database/schema.ts, for an application on TypeORM.
@Entity('api_keys')
@Index('api_keys_user_id_idx', ['userId'])
export class ApiKeyEntity {
  @PrimaryColumn({ type: 'text' })
  id: string;

  @Column({ type: 'text', name: 'user_id' })
  userId: string;

  @Column({ type: 'text' })
  hash: string;

  @Column({ type: 'timestamptz', name: 'created_at' })
  createdAt: Date;

  @Column({ type: 'timestamptz', name: 'expires_at' })
  expiresAt: Date;
}</code></pre>
<p>List it in the data source's <code>entities</code>, and its migration, generated as for the store's tables, in <code>migrations</code>. <code>findKey()</code> reads the row through the entity's repository, with <code>findOneBy()</code>, and the controller writes it with <code>insert()</code> and <code>delete()</code>.</p>
<h2 id="try-it">Try it</h2>
<p>Apply the <a href="#/security/authentication#keep-sessions-and-tokens-in-your-database">migrations</a>, and start the application with the <code>.env</code> file from the previous sections:</p>
<pre data-lang="bash"><code>$ npm run start:dev -- --env-file .env</code></pre>
<p>In another terminal, sign up. The <code>-c</code> flag saves the session cookie to a file, and <code>-b</code> sends it with later requests. <code>--json</code> (curl 7.82 or later) sends a <code>POST</code> with a JSON body. Response headers are trimmed here and below:</p>
<pre data-lang="bash"><code>$ curl -i localhost:3000/auth/sign-up -c ada.txt --json '{"email":"ada@example.com","password":"correct horse battery"}'
HTTP/1.1 201 Created
Set-Cookie: __Host-sid=q0L7c...; Max-Age=1209600; Path=/; HttpOnly; Secure; SameSite=Lax
{"id":"7b5d3c2e-...","email":"ada@example.com","emailVerified":false,"roles":["customer"]}</code></pre>
<p>The session and the pending verification link are rows in PostgreSQL now. The session's id is the SHA-256 hash of the cookie, and the link's token isn't stored at all:</p>
<pre data-lang="bash"><code>$ psql "$DATABASE_URL" -c "SELECT user_id, mfa, metadata FROM sessions" -c "SELECT purpose, email FROM email_tokens"
               user_id                | mfa |          metadata
--------------------------------------+-----+-----------------------------
 7b5d3c2e-...                         |     | {"userAgent": "curl/8.7.1"}
(1 row)

      purpose       |      email
--------------------+-----------------
 email-verification | ada@example.com
(1 row)</code></pre>
<p>The verification email appears in the application's log (<code>LogMailTransport</code> prints the text of each email):</p>
<pre data-lang="bash"><code>LOG [LogMailTransport] "Confirm your email address" to ada@example.com
DEBUG [LogMailTransport] Confirm the email address of your store account:

Confirm my address (http://localhost:3000/verify-email?token=Vb3x...)

If you didn't create an account, ignore this email.</code></pre>
<p>The cookie signs Ada in, but her address isn't verified, so she can't place an order yet. Send the token back as the verification page would, and the order goes through. Without the cookie, the API answers 401:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/me -b ada.txt
{"id":"7b5d3c2e-...","email":"ada@example.com","emailVerified":false,"roles":["customer"]}

$ curl localhost:3000/orders -b ada.txt --json '{"items":[{"productId":"salmon-kibble-2kg","quantity":1}]}'
{"message":"Email address not verified","error":"email_unverified","statusCode":403,"errorCode":"email_unverified"}

$ curl localhost:3000/auth/email/verify --json '{"token":"Vb3x..."}'
{"email":"ada@example.com","emailVerified":true}

$ curl localhost:3000/orders -b ada.txt --json '{"items":[{"productId":"salmon-kibble-2kg","quantity":1}]}'
{"id":"f3a1...","userId":"7b5d3c2e-...","items":[{"productId":"salmon-kibble-2kg","quantity":1}],"total":2499,"status":"pending"}

$ curl -i localhost:3000/orders
HTTP/1.1 401 Unauthorized
WWW-Authenticate: Bearer realm="store"
{"message":"Unauthorized","statusCode":401,"errorCode":"missing_credentials"}</code></pre>
<p>Sign in as the mobile app, and use the access token. The commands below use <a href="https://jqlang.org/">jq</a> to extract the tokens:</p>
<pre data-lang="bash"><code>$ TOKENS=$(curl -s localhost:3000/auth/token --json '{"email":"ada@example.com","password":"correct horse battery"}')
$ echo $TOKENS
{"accessToken":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...","refreshToken":"Qm4x...","expiresIn":900}
$ ACCESS=$(echo $TOKENS | jq -r .accessToken) REFRESH=$(echo $TOKENS | jq -r .refreshToken)

$ curl localhost:3000/orders -H "Authorization: Bearer $ACCESS"
[{"id":"f3a1...","userId":"7b5d3c2e-...","items":[{"productId":"salmon-kibble-2kg","quantity":1}],"total":2499,"status":"pending"}]</code></pre>
<p>A refresh token works once. The second attempt with the same token is treated as theft, and revokes the whole family:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/auth/token/refresh --json "{\\"refreshToken\\":\\"$REFRESH\\"}"
{"accessToken":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...","refreshToken":"n8Vb...","expiresIn":900}

$ curl localhost:3000/auth/token/refresh --json "{\\"refreshToken\\":\\"$REFRESH\\"}"
{"message":"Refresh token reused","error":"Unauthorized","statusCode":401}</code></pre>
<p>Turn on two-factor authentication. Add the secret to an authenticator app, and confirm with the code it shows. The code proves this browser has the authenticator, so the session is verified from here on, under a new cookie (<code>-c</code> saves it):</p>
<pre data-lang="bash"><code>$ curl -X POST localhost:3000/auth/mfa/enroll -b ada.txt
{"secret":"MZXW6YTBOI3DGNJS...","uri":"otpauth://totp/example.com:ada%40example.com?secret=MZXW6YTBOI3DGNJS...&amp;issuer=example.com&amp;algorithm=SHA1&amp;digits=6&amp;period=30"}

$ curl -i localhost:3000/auth/mfa/confirm -b ada.txt -c ada.txt --json '{"code":"492039"}'
HTTP/1.1 200 OK
Set-Cookie: __Host-sid=Kp4w...; Max-Age=1209571; Path=/; HttpOnly; Secure; SameSite=Lax
{"recoveryCodes":["7KQ2M-XR4PB","HT9WC-3MDNA","..."]}</code></pre>
<blockquote>
<p><strong>Hint</strong> With <a href="https://www.nongnu.org/oath-toolkit/">oath-toolkit</a> installed, <code>oathtool --totp -b</code> followed by the secret prints the current code in the terminal.</p>
</blockquote>
<p>Sign in again. The new session is pending until it passes the second factor, and verifying replaces the cookie:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/auth/sign-in -b ada.txt -c ada.txt --json '{"email":"ada@example.com","password":"correct horse battery"}'
{"mfaRequired":true}

$ curl localhost:3000/me -b ada.txt
{"message":"Second factor required","error":"mfa_required","statusCode":401,"errorCode":"mfa_required"}

$ curl localhost:3000/auth/mfa/verify -b ada.txt -c ada.txt --json '{"code":"815224"}'
{"mfa":"verified"}

$ curl -X PATCH localhost:3000/me/email -b ada.txt --json '{"email":"ada.lovelace@example.com"}'
{"id":"7b5d3c2e-...","email":"ada.lovelace@example.com","emailVerified":false,"roles":["customer"]}</code></pre>
<p>The new address is unverified, and a verification email goes to it:</p>
<pre data-lang="bash"><code>LOG [LogMailTransport] "Confirm your email address" to ada.lovelace@example.com</code></pre>
<p>The mobile app is asked for a code too:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/auth/token --json '{"email":"ada.lovelace@example.com","password":"correct horse battery"}'
{"message":"Second factor required","error":"mfa_required","statusCode":401,"errorCode":"mfa_required"}</code></pre>
<p>Start a Google sign-in. curl shows the redirect; open the same URL in a browser to complete it, and you land on <code>/orders</code>, signed in:</p>
<pre data-lang="bash"><code>$ curl -i 'localhost:3000/auth/oidc/google/login?redirectTo=/orders'
HTTP/1.1 302 Found
Set-Cookie: __Host-oidc_tx=Zq8...; Max-Age=600; Path=/; HttpOnly; Secure; SameSite=Lax
Location: https://accounts.google.com/o/oauth2/v2/auth?response_type=code&amp;client_id=...&amp;redirect_uri=http%3A%2F%2Flocalhost%3A3000%2Fauth%2Foidc%2Fgoogle%2Fcallback&amp;scope=openid+email+profile&amp;state=pW4c...&amp;code_challenge=...&amp;code_challenge_method=S256&amp;nonce=...</code></pre>
<p>Ask for a magic link for a new customer, Grace. The link works only in the browser that asked for it, so keep the cookie the response sets. The email appears in the application's log:</p>
<pre data-lang="bash"><code>$ curl -i localhost:3000/auth/magic-link -c grace.txt --json '{"email":"grace@example.com"}'
HTTP/1.1 202 Accepted
Set-Cookie: __Host-magic_link_tx=Vn3p...; Max-Age=900; Path=/; HttpOnly; Secure; SameSite=Lax</code></pre>
<pre data-lang="bash"><code>LOG [LogMailTransport] "Your sign-in link" to grace@example.com
DEBUG [LogMailTransport] Sign in to the store (http://localhost:3000/sign-in/magic?token=Hq2x...)

The link works once, for 15 minutes. If you didn't ask for it, ignore this email.</code></pre>
<p>Send the token back as the page would, with that cookie. Grace gets an account, with a verified address, and a session:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/auth/magic-link/consume -b grace.txt -c grace.txt --json '{"token":"Hq2x..."}'
{"redirectTo":"/","mfaRequired":false}

$ curl localhost:3000/me -b grace.txt
{"id":"c41e9a07-...","email":"grace@example.com","emailVerified":true,"roles":["customer"]}</code></pre>
<p>Grace runs a cat shelter, whose inventory system reorders litter. Create a key for it from her session, and place an order with the key. The key can't create keys, and once Grace revokes it, it stops working:</p>
<pre data-lang="bash"><code>$ API_KEY=$(curl -s -X POST localhost:3000/auth/api-keys -b grace.txt)
$ echo $API_KEY
{"id":"d2cb7a64f3279c6b","key":"cat_d2cb7a64f3279c6b_QiBr...","createdAt":"2026-09-22T10:02:41.067Z","expiresAt":"2027-09-22T10:02:41.067Z"}
$ KEY=$(echo $API_KEY | jq -r .key) KEY_ID=$(echo $API_KEY | jq -r .id)

$ curl localhost:3000/orders -H "Authorization: Bearer $KEY" --json '{"items":[{"productId":"clumping-litter-10l","quantity":20}]}'
{"id":"db8a...","userId":"c41e9a07-...","items":[{"productId":"clumping-litter-10l","quantity":20}],"total":31980,"status":"pending"}

$ curl -X POST localhost:3000/auth/api-keys -H "Authorization: Bearer $KEY"
{"message":"Unauthorized","statusCode":401,"errorCode":"missing_credentials"}

$ curl -i -X DELETE localhost:3000/auth/api-keys/$KEY_ID -b grace.txt
HTTP/1.1 204 No Content

$ curl -i localhost:3000/orders -H "Authorization: Bearer $KEY"
HTTP/1.1 401 Unauthorized
WWW-Authenticate: Bearer realm="store", error="invalid_token", error_description="invalid api key"
{"message":"invalid api key","error":"Unauthorized","statusCode":401}</code></pre>
<p>List Ada's sessions, then sign her out everywhere. Her old cookie stops working:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/auth/sessions -b ada.txt
[{"id":"eT0r...","createdAt":"2026-09-22T10:02:11.042Z","lastActiveAt":"2026-09-22T10:03:30.518Z","userAgent":"curl/8.7.1","current":true}]

$ curl -i -X POST localhost:3000/auth/sign-out-everywhere -b ada.txt
HTTP/1.1 204 No Content
Set-Cookie: __Host-sid=; Max-Age=0; Path=/; HttpOnly; Secure; SameSite=Lax

$ curl localhost:3000/me -b ada.txt
{"message":"Unauthorized","statusCode":401,"errorCode":"missing_credentials"}</code></pre>
<p>Ada forgot her password. Ask for a reset link for her address, and for an address nobody registered: both get the same empty 202, and only Ada gets an email:</p>
<pre data-lang="bash"><code>$ curl -i localhost:3000/auth/password/forgot --json '{"email":"ada.lovelace@example.com"}'
HTTP/1.1 202 Accepted

$ curl -i localhost:3000/auth/password/forgot --json '{"email":"nobody@example.com"}'
HTTP/1.1 202 Accepted</code></pre>
<pre data-lang="bash"><code>LOG [LogMailTransport] "Reset your password" to ada.lovelace@example.com
DEBUG [LogMailTransport] Someone asked to reset the password of your store account.

Choose a new password (http://localhost:3000/reset-password?token=Rt7k...)

The link works once, for an hour. If it wasn't you, ignore this email: your password stays as it is.</code></pre>
<p>Choose a new password with the token, as the reset page would. Ada is signed in again, pending her second factor (a pending session lives ten minutes, <code>mfa.pendingTtl</code>, hence the <code>Max-Age</code>), and the old password no longer works:</p>
<pre data-lang="bash"><code>$ curl -i localhost:3000/auth/password/reset -c ada.txt --json '{"token":"Rt7k...","password":"a brand new passphrase"}'
HTTP/1.1 200 OK
Set-Cookie: __Host-sid=Yb2d...; Max-Age=600; Path=/; HttpOnly; Secure; SameSite=Lax
{"mfaRequired":true}

$ curl localhost:3000/auth/sign-in --json '{"email":"ada.lovelace@example.com","password":"correct horse battery"}'
{"message":"Invalid email or password","error":"Unauthorized","statusCode":401}</code></pre>
<p>Finally, guess Grace's password. The sixth attempt within 15 minutes is refused before the password is checked:</p>
<pre data-lang="bash"><code>$ for i in 1 2 3 4 5 6; do curl -s -o /dev/null -w '%{http_code} ' localhost:3000/auth/sign-in --json '{"email":"grace@example.com","password":"password123"}'; done
401 401 401 401 401 429</code></pre>
<h2 id="graphql-and-websockets">GraphQL and WebSockets</h2>
<p>The global guard, <code>@Public()</code>, <code>@CurrentUser()</code> and <code>AuthenticationContext</code> work in GraphQL resolvers and WebSocket gateways too. The guard reads the cookie and the headers from the request that carries them.</p>
<p>In GraphQL, that's the <code>req</code> on the GraphQL context, so the <code>context</code> option must be a function that builds a context for each request. A <code>context</code> given as an object would be one object for every request, and the app fails at startup. Nest runs global guards and interceptors on root resolvers only: to guard field resolvers too, and to give them <code>AuthenticationContext</code>, add <code>fieldResolverEnhancers: ['guards', 'interceptors']</code>.</p>
<pre data-lang='typescript title="src/app.module"'><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  autoSchemaFile: true,
  subscriptions: { 'graphql-ws': true },
  // Over graphql-ws there is no request per operation: the upgrade request stands in for it.
  context: ({ req, res, extra }) =&gt; ({ req: req ?? extra?.request, res }),
  fieldResolverEnhancers: ['guards', 'interceptors'],
}),</code></pre>
<p>Over <code>graphql-ws</code>, every operation on a socket shares that upgrade request, and each operation that needs a user authenticates again with its cookie, so a sign-out everywhere stops the next one. <code>@CurrentUser()</code> gives each operation its own user, and <code>null</code> to a <code>@Public()</code> one. <code>req.user</code>, which the module also sets for code that reads the request, holds whichever operation authenticated last: read <code>@CurrentUser()</code> instead.</p>
<p>Nest runs no guards on a gateway's <code>handleConnection()</code>, so authenticate the handshake with <code>WsAuthenticator</code>:</p>
<pre data-lang='typescript title="src/orders/orders.gateway"'><code>import type { IncomingMessage } from 'node:http';
import { WebSocketGateway, type OnGatewayConnection } from '@nestjs/websockets';
import { WsAuthenticator } from '@nestjs/authentication';
import type { WebSocket } from 'ws';

@WebSocketGateway()
export class OrdersGateway implements OnGatewayConnection {
  constructor(private readonly wsAuthenticator: WsAuthenticator) {}

  async handleConnection(client: WebSocket, request: IncomingMessage) {
    await this.wsAuthenticator.authenticateConnection(client, request);
  }
}</code></pre>
<p>It closes a connection that nobody signed in on, with code 1008, or socket.io's <code>disconnect()</code>; to keep guests, pass <code>authenticateConnection()</code> a third argument whose <code>required</code> option is <code>false</code>. With socket.io, it reads the handshake's headers, so the <code>request</code> argument can go. A handshake from another site's page is anonymous, as a <a href="#/security/authentication#add-sign-up-and-sign-in">cross-origin write</a> is. The guard then authenticates every message again, so a revoked session stops working mid-connection. <code>@CurrentUser()</code> is per message, <code>null</code> on a <code>@Public()</code> one. <code>client.user</code> holds the user of the last message that authenticated, and is cleared once a message is refused for its credentials.</p>
<p><a href="#/security/authorization"><code>@nestjs/authorization</code></a> checks <code>@Can()</code> against the user of each message and each operation, not the socket's.</p>
<h2 id="testing">Testing</h2>
<p>End-to-end tests boot the real <code>AppModule</code>, with three things changed. The database is <a href="https://pglite.dev">PGlite</a>, PostgreSQL compiled to WebAssembly, with your real migrations applied, so the tests need no server. Mail goes to an <code>InMemoryMailTransport</code>, which keeps each email for the test to read. And scrypt is slow on purpose, a few hundred milliseconds and 128 MiB of memory per hash at the default cost, so the test overrides <code>PasswordHasher</code> with a cheaper one. The application also reads its settings at bootstrap, so the tests need test values for them:</p>
<pre data-lang='typescript title="vitest.config.e2e.ts"'><code>export default defineConfig({
  // ...
  test: {
    // ...
    env: {
      APP_URL: 'http://localhost:3000',
      JWT_SECRET: 'test-only-jwt-secret-of-at-least-32-bytes',
      TOTP_ENCRYPTION_KEY: 'test-only-totp-key-of-at-least-32-chars',
      GOOGLE_CLIENT_ID: 'store.apps.googleusercontent.com',
      GOOGLE_CLIENT_SECRET: 'test-only-google-secret',
    },
  },
});</code></pre>
<pre data-lang='typescript title="test/auth.e2e-spec"'><code>import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { PGlite } from '@electric-sql/pglite';
import { PasswordHasher } from '@nestjs/authentication';
import { getDrizzleToken } from '@nestjs/drizzle';
import { InMemoryMailTransport, MailTransport } from '@nestjs/mail';
import { drizzle } from 'drizzle-orm/pglite';
import { migrate } from 'drizzle-orm/pglite/migrator';
import { fileURLToPath } from 'node:url';
import request from 'supertest';
import { AppModule } from '../src/app.module.js';
import { VerifyEmailMail } from '../src/auth/email-verification.mailer.js';
import { PasswordResetMail } from '../src/auth/password-reset.mailer.js';

describe('Authentication (e2e)', () =&gt; {
  const pglite = new PGlite(); // PostgreSQL in-process: no server to start
  const mailbox = new InMemoryMailTransport();
  let app: INestApplication;
  const ada = { email: 'ada@example.com', password: 'correct horse battery' };

  beforeAll(async () =&gt; {
    const db = drizzle({ client: pglite });
    // The app's migrations, the authentication tables included.
    await migrate(db, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(getDrizzleToken()) // the database DrizzleModule provides
      .useValue(db)
      .overrideProvider(MailTransport)
      .useValue(mailbox)
      .overrideProvider(PasswordHasher)
      .useValue(new PasswordHasher({ logN: 10 }))
      .compile();
    app = moduleRef.createNestApplication();
    await app.listen(0, '127.0.0.1');
  });

  afterAll(async () =&gt; {
    await app.close();
    await pglite.close();
  });

  it('signs up, verifies the address, then reads the profile with the session cookie', async () =&gt; {
    const res = await request(app.getHttpServer()).post('/auth/sign-up').send(ada).expect(201);
    const cookie = res.headers['set-cookie'][0].split(';')[0];

    const mail = mailbox.assertSent({ to: ada.email, mail: VerifyEmailMail });
    const token = mail.link('/verify-email').searchParams.get('token');
    await request(app.getHttpServer()).post('/auth/email/verify').send({ token }).expect(200);

    await request(app.getHttpServer())
      .get('/me')
      .set('Cookie', cookie)
      .expect(200, { id: res.body.id, email: ada.email, emailVerified: true, roles: ['customer'] });
  });

  it('issues bearer tokens to the mobile app', async () =&gt; {
    const res = await request(app.getHttpServer()).post('/auth/token').send(ada).expect(200);

    await request(app.getHttpServer())
      .get('/orders')
      .set('Authorization', \`Bearer \${res.body.accessToken}\`)
      .expect(200, []);
  });

  it('resets a forgotten password', async () =&gt; {
    await request(app.getHttpServer()).post('/auth/password/forgot').send({ email: ada.email }).expect(202);
    // The email goes out after the response, which doesn't wait for it.
    const mail = await vi.waitFor(() =&gt; mailbox.assertSent({ to: ada.email, mail: PasswordResetMail }));
    const token = mail.link('/reset-password').searchParams.get('token');

    await request(app.getHttpServer())
      .post('/auth/password/reset')
      .send({ token, password: 'a brand new passphrase' })
      .expect(200);
    await request(app.getHttpServer()).post('/auth/sign-in').send(ada).expect(401);
  });

  it('rejects anonymous requests and wrong passwords', async () =&gt; {
    await request(app.getHttpServer()).get('/orders').expect(401);
    await request(app.getHttpServer())
      .post('/auth/sign-in')
      .send({ ...ada, password: 'not the password' })
      .expect(401);
  });
});</code></pre>
<ul>
<li><code>mailbox.assertSent()</code> finds the latest email to an address, of a mail class, and <code>link()</code> returns its first link containing the path, as a <code>URL</code>. That's the whole flow for verification, reset and magic links: send, find the link, follow it.</li>
<li>The reset email is sent after the response (see <a href="#/security/authentication#reset-forgotten-passwords">Reset forgotten passwords</a>), so the test waits for it with <code>vi.waitFor()</code>. The other emails are sent before the route answers.</li>
<li><code>DrizzleAuthenticationStore</code> runs on PGlite as it does on PostgreSQL. PGlite has a single connection, so two requests never truly race there; the store's <a href="#/security/authentication#keep-sessions-and-tokens-in-your-database">contract tests</a> run on PostgreSQL too, where they do.</li>
</ul>
<p>To sign a test user in without going through a sign-in route, <code>SessionService.create()</code> returns a session cookie, and <code>TokenService.issue()</code> a bearer token (for a user without an authenticator). To test code that reads <code>AuthenticationContext</code> without HTTP, run it as a user: <code>run()</code> takes an authentication result (the user, and optionally the session) and a function to run.</p>
<h2 id="production-checklist">Production checklist</h2>
<ul>
<li><strong>Register a store for everything the module keeps</strong>, as in <a href="#/security/authentication#keep-sessions-and-tokens-in-your-database">Keep sessions and tokens in your database</a>, and apply its tables through your migrations. Every instance of the application uses them, so a restart signs nobody out. The module refuses to start while a store that a configured feature uses isn't registered, but only when <code>NODE_ENV</code> is <code>production</code>: set it, or a deployment that forgets it runs in memory with nothing but a startup log line to say so. Run the package's contract tests against your store with <code>concurrent: true</code> on PostgreSQL: they fail a store that reads and then writes where one conditional statement is needed.</li>
<li><strong>Configure the same features in every application that shares the user database.</strong> Each one decides from its own options whether a sign-in asks for a second factor and whether signing out everywhere ends refresh tokens. If any application that signs users in configures <code>mfa</code>, every one of them must, or a customer who enrolled through one signs in to another with a password alone. Likewise configure <code>accessToken</code>, with refresh tokens on, in each of them if a sign-out everywhere or a password reset in one should also sign out the token clients of the others.</li>
<li><strong>Send email through a real provider.</strong> Set <code>SMTP_URL</code>, or pass another transport. <code>LogMailTransport</code> writes every link to the log, where anyone who reads the logs could sign in as the customer.</li>
<li><strong>Serve the application over HTTPS</strong>, since the session cookie is <code>Secure</code>. If the web app runs on another origin than the API, list it in <code>session.trustedOrigins</code>, or its sign-ins and magic-link requests are refused, and its <code>POST</code> requests and WebSocket connections are anonymous. Behind a proxy that rewrites <code>Host</code>, list the public origin there too. Leave <code>cookie.secure</code> on: a <code>SameSite=None</code> cookie without it fails at startup, since browsers would drop it.</li>
<li><strong>Call <code>app.enableCsrfProtection()</code> on Nest 12.1 or later</strong>, with the same <code>trustedOrigins</code>. It refuses cross-origin writes to every route, not only those that use the session cookie.</li>
<li><strong>Keep secrets in a secret manager</strong>: the JWT secret, the TOTP encryption keys, the Google client secret and the SMTP credentials. Rotate the TOTP keys as described in <a href="#/security/authentication#add-two-factor-authentication">Add two-factor authentication</a>.</li>
<li><strong>Build the verification and reset pages to POST the token</strong>, and serve them from <code>APP_URL</code>. Email scanners follow the links with GET requests; a page that used the token on load would let them spend it.</li>
<li><strong>Keep <code>forgot</code> from revealing anything.</strong> Answer it the same way whatever happens, as the <a href="#/security/authentication#reset-forgotten-passwords"><code>forgot</code> route</a> does, and don't <code>await</code> <code>request()</code>. Sign-up still answers 409 for an address that has an account; if that matters to you, answer sign-up the same way too, and email the owner instead.</li>
<li><strong>Register the production redirect URI</strong> with Google, and set <code>APP_URL</code> to the public origin of the application.</li>
<li><strong>Size the servers for scrypt.</strong> Each hash at the default cost takes 128 MiB, on the libuv threadpool (four threads unless you set <code>UV_THREADPOOL_SIZE</code>). Sign-in bursts queue behind each other; the throttler bounds them.</li>
<li><strong>Use shared storage for the throttler</strong>, such as Redis. Its default storage counts in each process's memory, so every instance counts on its own and a restart or deploy resets the counts. Enable <code>trust proxy</code> behind a proxy. For password guessing spread across many IP addresses, add a third throttler definition whose tracker is the email alone. Give it a limit well above what a customer mistypes in a day, and skip it on routes other than sign-in and token issuing: anyone who knows the address can use it up, and keep the customer from signing in with a password until it resets.</li>
<li><strong>Rotate sessions on privilege changes</strong> with <code>SignInService.rotateSession()</code>. After a password change made while signed in, or when a customer turns two-factor authentication on or off, also end their other sessions and refresh tokens: <code>SessionService.revokeAll()</code> with the current session as <code>except</code>, and <code>TokenService.revokeAll()</code>. Whoever knew the old password may still be signed in. A <a href="#/security/authentication#reset-forgotten-passwords">password reset</a> does this for you.</li>
<li><strong>Handle API keys as secrets.</strong> The table keeps only their hashes, and a key is shown once, when it's created: a leaked database gives nobody a key, and a lost key is revoked and replaced, never shown again. Keys expire after a year, so remind their owners to create the next one while the old one still works. Add the <code>cat_</code> pattern to your secret scanner (GitHub secret scanning takes custom patterns) to find keys committed to repositories, and revoke them. Requests made with a key emit no events: log the <code>keyId</code> from <code>@CurrentSession()</code> where you need to know which key did what. A password reset or a sign-out everywhere leaves keys alone: revoke them on those events if they should cut keys off too.</li>
<li><strong>Keep an audit trail.</strong> <code>AuthenticationEvents</code> publishes every sign-in and sign-out, second-factor change, reused refresh token, password reset and email verification, on its <code>events$</code> stream and on <code>node:diagnostics_channel</code>. Store them where your security team can search them. Alert on repeated <code>mfa-failed</code> events with <code>locked: true</code> (someone who has the password is guessing codes), and on many <code>password-reset-requested</code> events without a <code>userId</code> from one source (someone is probing for accounts), and on <code>session-touch-failed</code> events, which mean the session store is refusing writes.</li>
<li><strong>Import <code>AuthenticationModule</code> before <code>AuthorizationModule</code></strong> if you add <code>@nestjs/authorization</code>. Global guards run in import order, and authorization needs the user that authentication sets. The other order fails at startup. <code>@nestjs/authorization</code> denies a handler that declares no check, and counts <code>@Public()</code> as one: a public route needs no <code>@Can.Anyone()</code>.</li>
</ul>
<h2 id="the-store-contract">The store contract</h2>
<p>The tutorial <a href="#/security/authentication#keep-sessions-and-tokens-in-your-database">wrote the authentication store with Drizzle</a>. This section sums up what the six contracts ask of any store, for writing one with another ORM. Each method of the store interfaces gives its rule in its doc comment, with the race the rule prevents, and the package's contract tests check them.</p>
<p><strong>Registration.</strong> A store is an ordinary singleton provider that registers itself in its constructor with <code>registerSource()</code> on the injectable <code>AuthenticationStorage</code>, by contract name: <code>sessions</code>, <code>refreshTokens</code>, <code>mfa</code>, <code>magicLinks</code>, <code>oidcStates</code> and <code>emailTokens</code>. Method names never repeat across the contracts, so one class can implement all six, or several classes can split them. The registry checks each store's shape at once, refuses a second store for a name unless it passes <code>replace: true</code>, and locks when <code>AuthenticationModule</code> initializes, logging where each kind of state lives. A contract with no store uses its in-memory default, which loses everything on restart and isn't shared between instances.</p>
<p><strong>Opt-in contracts.</strong> A feature that is off unless you configure it brings a contract of its own, described in its section. The registry, the production guard and the rules below apply to it like the six, and the contract suite checks it only when its name is in <code>contracts</code>.</p>
<p><strong>Production guard.</strong> With <code>NODE_ENV=production</code>, startup fails while a contract that a configured feature uses has no store, naming each missing interface:</p>
<table>
<thead>
<tr>
<th>Configured</th>
<th>Contracts</th>
</tr>
</thead>
<tbody><tr>
<td>a <code>SessionCookieProvider</code></td>
<td><code>sessions</code></td>
</tr>
<tr>
<td><code>accessToken</code>, with refresh tokens on</td>
<td><code>refreshTokens</code></td>
</tr>
<tr>
<td><code>accessToken</code>, with <code>refreshToken</code> set to <code>false</code></td>
<td>none</td>
</tr>
<tr>
<td><code>mfa</code></td>
<td><code>mfa</code></td>
</tr>
<tr>
<td><code>magicLink</code></td>
<td><code>magicLinks</code></td>
</tr>
<tr>
<td><code>magicLink</code> with <code>code</code></td>
<td>also <code>magicLinkCodes</code></td>
</tr>
<tr>
<td><code>handoff</code></td>
<td><code>handoffs</code></td>
</tr>
<tr>
<td><code>oidc</code></td>
<td><code>sessions</code>, <code>oidcStates</code></td>
</tr>
<tr>
<td><code>passkey</code></td>
<td><code>sessions</code>, <code>passkeys</code></td>
</tr>
<tr>
<td><code>passwordReset</code></td>
<td><code>sessions</code>, <code>emailTokens</code></td>
</tr>
<tr>
<td><code>emailVerification</code></td>
<td><code>emailTokens</code></td>
</tr>
</tbody></table>
<p>A magic link that signs a browser in needs the <code>sessions</code> store too, which the session provider's row already asks for; an application that only <a href="#/security/authentication#add-a-sign-in-code-to-the-magic-link-email">exchanges codes for tokens</a> registers none. Two-factor authentication is off without <code>mfa</code>: sign-ins don't read the <code>mfa</code> contract. Refresh tokens exist only with <code>accessToken</code>, so without it, or with <code>refreshToken</code> set to <code>false</code>, signing out everywhere and resetting a password end sessions alone. A contract that none of your configured features uses fails at its first read instead of running in memory. <code>allowInMemoryStorage: true</code> in the module options accepts the in-memory stores anyway, but then every restart or deploy signs everyone out and forgets enrolled authenticators, and instances don't share any of it.</p>
<p><strong>The methods that must be atomic.</strong> Whatever decides that something works only once is one conditional statement, never a read followed by a write. The other methods are plain reads, inserts and deletes. The refresh-token revocations, and the sweep of expired families in <code>saveRefreshToken()</code>, lock their rows in id order first: two statements that lock the same rows in different orders deadlock. None takes your transaction: authentication state is written on its own, never as part of a business transaction.</p>
<table>
<thead>
<tr>
<th>Contract</th>
<th>Method</th>
<th>Must be</th>
<th>Why</th>
</tr>
</thead>
<tbody><tr>
<td><code>SessionStore</code></td>
<td><code>touchSession()</code></td>
<td>a conditional <code>UPDATE</code> of an existing row, moving <code>lastActiveAt</code> forward only</td>
<td>a request writing the session back after a sign-out would bring it back</td>
</tr>
<tr>
<td><code>SessionStore</code></td>
<td><code>deleteSession()</code></td>
<td>a <code>DELETE</code> that resolves whether it deleted the row, from its row count</td>
<td>of two rotations of one session, or a rotation and a sign-out, only one may win</td>
</tr>
<tr>
<td><code>RefreshTokenStore</code></td>
<td><code>markRefreshTokenUsed()</code></td>
<td>an <code>UPDATE ... WHERE used_at IS NULL</code>, counting rows</td>
<td>a thief and the owner refreshing at once must not both win</td>
</tr>
<tr>
<td><code>MfaStore</code></td>
<td><code>saveTotp()</code></td>
<td>an upsert that keeps the larger <code>lastUsedStep</code></td>
<td>saving the record must not reopen a step just claimed</td>
</tr>
<tr>
<td><code>MfaStore</code></td>
<td><code>claimTotpStep()</code>, <code>consumeRecoveryCode()</code></td>
<td>a conditional <code>UPDATE</code>, a <code>DELETE</code>, counting rows</td>
<td>a replayed code must fail</td>
</tr>
<tr>
<td><code>MfaStore</code></td>
<td><code>recordMfaFailure()</code></td>
<td>an insert, then a count, each committed on its own</td>
<td>a burst of parallel guesses must not all see a low count</td>
</tr>
<tr>
<td><code>MfaStore</code></td>
<td><code>saveRecoveryCodes()</code></td>
<td>one transaction: delete, then insert</td>
<td>a reader must never see half a batch</td>
</tr>
<tr>
<td><code>MagicLinkCodeStore</code></td>
<td><code>saveMagicLinkCode()</code></td>
<td>an insert, then a count, each committed on its own</td>
<td>parallel requests must not all slip under the cap of codes per address</td>
</tr>
<tr>
<td><code>MagicLinkCodeStore</code></td>
<td><code>attemptMagicLinkCodes()</code></td>
<td>an <code>UPDATE ... SET attempts = attempts + 1 ... RETURNING</code></td>
<td>a burst of parallel guesses must each get their own count</td>
</tr>
<tr>
<td><code>HandoffStore</code></td>
<td><code>consumeHandoff()</code></td>
<td>a <code>DELETE ... RETURNING</code></td>
<td>one handoff code must not issue tokens twice</td>
</tr>
<tr>
<td><code>MagicLinkStore</code>, <code>OidcStateStore</code>, <code>EmailTokenStore</code></td>
<td><code>consumeMagicLink()</code>, <code>consumeOidcState()</code>, <code>consumeEmailToken()</code></td>
<td>a <code>DELETE ... RETURNING</code></td>
<td>one link must not sign in two browsers, or set two passwords</td>
</tr>
<tr>
<td><code>PasskeyStore</code></td>
<td><code>consumePasskeyChallenge()</code></td>
<td>a <code>DELETE ... RETURNING</code></td>
<td>one answer to a challenge must not sign in twice</td>
</tr>
<tr>
<td><code>PasskeyStore</code></td>
<td><code>touchPasskey()</code></td>
<td>a conditional <code>UPDATE</code> that only moves the counter up (or keeps a 0 at 0), counting rows</td>
<td>of two answers with counters 6 and 5, the lower one must lose, or 6 could be replayed</td>
</tr>
</tbody></table>
<p>A family of refresh tokens counts as revoked when any of its tokens is, so a successor saved after the revocation is revoked too. And the pending entries (magic links, OIDC logins, email tokens) stay bounded: each save deletes what has expired and, past a cap, what expires first.</p>
<p><code>touchSession()</code> is best-effort: when it fails, the request goes on with the session as read, and a <code>session-touch-failed</code> event reports it. <code>getSession()</code> may set <code>extra</code> to what the same query read with the session, typically its user, for <code>SessionCookieProvider.validate()</code>. <code>createSession()</code> never receives it, and <code>listUserSessions()</code> doesn't set it.</p>
<p><strong>With Prisma.</strong> The tutorial has the store with Drizzle and with TypeORM, on the same tables. A Prisma store follows the same rules:</p>
<ul>
<li><strong>Conditional updates and deletes</strong> (<code>touchSession()</code>, <code>deleteSession()</code>, <code>markRefreshTokenUsed()</code>, <code>claimTotpStep()</code>, <code>consumeRecoveryCode()</code>) are <code>updateMany()</code> or <code>deleteMany()</code> with the condition in <code>where</code>, and their <code>count</code>: <code>deleteSession()</code> resolves <code>count &gt; 0</code>. Never <code>upsert()</code> for <code>touchSession()</code>: it can write back a session that was just deleted.</li>
<li><strong>The refresh-token revocations</strong> (<code>revokeRefreshTokenFamily()</code>, <code>revokeUserRefreshTokens()</code>) and the sweep in <code>saveRefreshToken()</code> lock their rows in id order first. <code>updateMany()</code> and <code>deleteMany()</code> can't, so they are raw SQL, with <code>$executeRaw</code>: <code>... WHERE id IN (SELECT id ... ORDER BY id FOR UPDATE)</code>.</li>
<li><strong><code>saveTotp()</code></strong> needs <code>GREATEST(..., excluded.last_used_step)</code> in its upsert. Prisma's upsert API doesn't take an expression from the conflicting row, so it is raw SQL, with <code>$executeRaw</code>.</li>
<li><strong>The <code>consume</code> methods</strong> are <code>delete()</code> with every condition in <code>where</code> (the id and, for <code>consumeEmailToken()</code>, the purpose), which throws <code>P2025</code> when nothing matched: turn that into <code>undefined</code>.</li>
<li><strong><code>recordMfaFailure()</code></strong> is two statements on their own: a <code>create()</code>, then a <code>count()</code>. Not <code>prisma.$transaction([create, count])</code>, which runs the two in one transaction that commits after the count.</li>
<li><strong><code>saveRecoveryCodes()</code></strong> is the one method that needs a transaction: <code>$transaction()</code>, whose array form fits here.</li>
</ul>
<p><strong>Test it</strong> with the suite from <code>@nestjs/authentication/testing</code>, as the tutorial does. <code>authenticationStoreContract()</code> returns cases for any test runner, for the contracts your factory returns. <code>concurrent: true</code> adds the races: parallel refreshes of one token, parallel uses of one code or link, bursts of failed codes, a sign-out racing a request, parallel deletes of one session, and a rotation racing a sign-out or another rotation. Run it against PostgreSQL with a connection pool, where a store that reads and then writes fails them. <code>maxPending</code> checks the cap on pending entries, with a small cap configured for the test. The suite ignores <code>extra</code> when it compares what <code>getSession()</code> returns, so a store that joins the user passes.</p>
<h2 id="reference">Reference</h2>
<h3 id="module-options">Module options</h3>
<p><code>AuthenticationModule.forRoot()</code> takes these options, and the <code>forRootAsync()</code> factory returns them, except <code>isGlobal</code> and <code>globalGuard</code>, which stay at the top level. Lifetimes are milliseconds, or strings such as <code>'30s'</code>, <code>'15m'</code> and <code>'14d'</code>, up to 100 years; a longer one fails at startup. Every group that has a clock also takes <code>now</code>, a function returning epoch milliseconds, for tests.</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>isGlobal</code></td>
<td><code>true</code></td>
<td>Register the module globally.</td>
</tr>
<tr>
<td><code>globalGuard</code></td>
<td><code>true</code></td>
<td>Register <code>AuthenticationGuard</code> as a global guard. With <code>false</code>, routes stay open until they use <code>@UseGuards(AuthenticationGuard)</code>.</td>
</tr>
<tr>
<td><code>allowInMemoryStorage</code></td>
<td><code>false</code></td>
<td>Start with <code>NODE_ENV=production</code> while a contract a feature uses has no store. See <a href="#/security/authentication#keep-sessions-and-tokens-in-your-database">Keep sessions and tokens in your database</a>.</td>
</tr>
<tr>
<td><code>session.cookieName</code></td>
<td><code>__Host-sid</code></td>
<td>The session cookie; <code>sid</code> when <code>cookie</code> rules out the <code>__Host-</code> prefix.</td>
</tr>
<tr>
<td><code>session.absoluteTtl</code></td>
<td><code>'7d'</code></td>
<td>A session's maximum lifetime, however active it is.</td>
</tr>
<tr>
<td><code>session.idleTtl</code></td>
<td><code>'1d'</code></td>
<td>Idle timeout, extended by activity. <code>0</code> turns it off.</td>
</tr>
<tr>
<td><code>session.touchInterval</code></td>
<td><code>'1m'</code></td>
<td>How often activity is written to the store at most. Shorter than <code>idleTtl</code>, unless that is <code>0</code>: a longer one fails at startup, since active users would be signed out as idle.</td>
</tr>
<tr>
<td><code>session.cookie</code></td>
<td><code>secure: true</code>, <code>sameSite: 'lax'</code>, <code>path: '/'</code></td>
<td>Cookie attributes: <code>secure</code>, <code>sameSite</code>, <code>path</code>, <code>domain</code>. <code>HttpOnly</code> is always set.</td>
</tr>
<tr>
<td><code>session.trustedOrigins</code></td>
<td>none</td>
<td>Other origins whose pages may use the session cookie for writes and sign in.</td>
</tr>
<tr>
<td><code>session.metadata</code></td>
<td>none</td>
<td>A function of the sign-in request whose result is stored with each new session. See <a href="#/security/authentication#let-customers-manage-their-sessions">Let customers manage their sessions</a>.</td>
</tr>
<tr>
<td><code>password.logN</code></td>
<td><code>17</code></td>
<td>Base-2 logarithm of the scrypt cost N, an integer from 10 to 22. <code>r</code> (default <code>8</code>, up to 32), <code>p</code> (<code>1</code>, up to 16), <code>keyLength</code> (<code>32</code>) and <code>saltLength</code> (<code>16</code>, both from 16 to 64) set the other parameters. A hash may take at most 1 GiB of memory (128·N·r bytes) and 16 times the default work (N·r·p), so with <code>r</code> at 8, <code>logN</code> stops at 20.</td>
</tr>
<tr>
<td><code>accessToken.key</code></td>
<td>required</td>
<td>HS256 secret of at least 32 bytes, or a private key for RS256, ES256 or EdDSA, as PEM text or a <code>KeyObject</code>. A JWK or a DER key fails at startup: import it with <code>createPrivateKey()</code>. See <a href="#/security/authentication#issue-tokens-to-the-mobile-app">Issue tokens to the mobile app</a>.</td>
</tr>
<tr>
<td><code>accessToken.alg</code></td>
<td>from the key</td>
<td>Signing algorithm: HS256 for a secret, the key's own for a private key.</td>
</tr>
<tr>
<td><code>accessToken.issuer</code>, <code>audience</code></td>
<td>none</td>
<td>The <code>iss</code> and <code>aud</code> claims, written into and checked on every token.</td>
</tr>
<tr>
<td><code>accessToken.ttl</code></td>
<td><code>'15m'</code></td>
<td>Access token lifetime.</td>
</tr>
<tr>
<td><code>accessToken.kid</code>, <code>type</code></td>
<td>none, <code>JWT</code></td>
<td>The <code>kid</code> and <code>typ</code> headers.</td>
</tr>
<tr>
<td><code>refreshToken</code></td>
<td>on with <code>accessToken</code></td>
<td><code>false</code> issues access tokens alone, with no refresh tokens and no <code>RefreshTokenStore</code>. See <a href="#/security/authentication#issue-tokens-to-the-mobile-app">Issue tokens to the mobile app</a>.</td>
</tr>
<tr>
<td><code>refreshToken.ttl</code></td>
<td><code>'30d'</code></td>
<td>Lifetime of one refresh token.</td>
</tr>
<tr>
<td><code>refreshToken.absoluteTtl</code></td>
<td><code>'90d'</code></td>
<td>Maximum lifetime of a refresh-token family, however often it rotates.</td>
</tr>
<tr>
<td><code>mfa.encryption</code></td>
<td>required</td>
<td><code>keys</code>, a list of AES-256-GCM keys, newest first, plus <code>migratePlaintext</code> (default <code>false</code>); or <code>false</code> to store secrets in plaintext. See <a href="#/security/authentication#add-two-factor-authentication">Add two-factor authentication</a>.</td>
</tr>
<tr>
<td><code>mfa.issuer</code></td>
<td>none</td>
<td>The name authenticator apps show.</td>
</tr>
<tr>
<td><code>mfa.window</code></td>
<td><code>1</code></td>
<td>Accepted 30-second steps on either side of now, an integer from 0 to 10.</td>
</tr>
<tr>
<td><code>mfa.maxAttempts</code></td>
<td><code>5</code></td>
<td>Failed codes allowed per <code>lockoutWindow</code> before every code is refused, an integer of at least 1.</td>
</tr>
<tr>
<td><code>mfa.lockoutWindow</code></td>
<td><code>'15m'</code></td>
<td>The window failed codes are counted in.</td>
</tr>
<tr>
<td><code>mfa.recoveryCodes</code></td>
<td><code>10</code></td>
<td>Recovery codes per batch, an integer of at least 1.</td>
</tr>
<tr>
<td><code>mfa.pendingTtl</code></td>
<td><code>'10m'</code></td>
<td>How long a session may wait for its second factor.</td>
</tr>
<tr>
<td><code>emailVerification.url</code></td>
<td>required</td>
<td>The page verification links open. <code>ttl</code> defaults to <code>'24h'</code>. See <a href="#/security/authentication#verify-email-addresses">Verify email addresses</a>.</td>
</tr>
<tr>
<td><code>passwordReset.url</code></td>
<td>required</td>
<td>The page reset links open. <code>ttl</code> defaults to <code>'1h'</code>. See <a href="#/security/authentication#reset-forgotten-passwords">Reset forgotten passwords</a>.</td>
</tr>
<tr>
<td><code>magicLink.url</code></td>
<td>required</td>
<td>The page magic links open. <code>ttl</code> defaults to <code>'15m'</code>. See <a href="#/security/authentication#add-magic-link-sign-in">Add magic-link sign-in</a>.</td>
</tr>
<tr>
<td><code>magicLink.bindToBrowser</code></td>
<td><code>true</code></td>
<td>Accept a link only in the browser that requested it.</td>
</tr>
<tr>
<td><code>magicLink.cookie</code></td>
<td><code>secure: true</code></td>
<td>Attributes of the <code>__Host-magic_link_tx</code> transaction cookie.</td>
</tr>
<tr>
<td><code>magicLink.code</code></td>
<td>off</td>
<td><code>true</code> emails a code with each link. An object sets <code>length</code> (<code>6</code>, from 6 to 10 digits), <code>maxAttempts</code> (<code>5</code> guesses per code) and <code>maxPerEmail</code> (<code>3</code> codes waiting per address). See <a href="#/security/authentication#add-a-sign-in-code-to-the-magic-link-email">Add a sign-in code to the magic-link email</a>.</td>
</tr>
<tr>
<td><code>handoff.redirectUris</code></td>
<td>required</td>
<td>The callback URLs a sign-in may be handed to, matched exactly: <code>https:</code>, <code>http:</code> on a loopback address, or a scheme of your app. Needs <code>accessToken</code>. See <a href="#/security/authentication#hand-a-magic-link-to-the-mobile-app">Hand a magic link to the mobile app</a>.</td>
</tr>
<tr>
<td><code>handoff.ttl</code></td>
<td><code>'5m'</code></td>
<td>Lifetime of a handoff code.</td>
</tr>
<tr>
<td><code>oidc.callbackUrl</code></td>
<td>required</td>
<td>The public callback URL, with <code>:provider</code> in place of the provider's name, or a function of the request that returns it. See <a href="#/security/authentication#add-sign-in-with-google">Add "Sign in with Google"</a>.</td>
</tr>
<tr>
<td><code>oidc.providers</code></td>
<td>required</td>
<td>Provider configurations by name, such as <code>google()</code>, <code>github()</code> and <code>microsoft()</code>, which also takes the directory's <code>tenant</code> id, or a function of the name that returns one. See <a href="#/security/authentication#add-sign-in-with-google">Add "Sign in with Google"</a>.</td>
</tr>
<tr>
<td><code>oidc.redirectAfterLogin</code></td>
<td><code>/</code></td>
<td>Where to land when the login had no <code>redirectTo</code>.</td>
</tr>
<tr>
<td><code>oidc.transactionTtl</code></td>
<td><code>'10m'</code></td>
<td>How long a login may take between the redirect and the callback.</td>
</tr>
<tr>
<td><code>oidc.cookie</code></td>
<td><code>secure: true</code></td>
<td>Attributes of the <code>__Host-oidc_tx</code> transaction cookie.</td>
</tr>
<tr>
<td><code>oidc.discoveryTtl</code>, <code>clockTolerance</code></td>
<td><code>'1h'</code>, <code>'30s'</code></td>
<td>How long a discovery document is trusted, and the leeway for ID token time claims.</td>
</tr>
<tr>
<td><code>passkey.rpId</code>, <code>rpName</code></td>
<td>required</td>
<td>The site's domain, which passkeys are bound to, and the name devices show. See <a href="#/security/authentication#add-passkey-sign-in">Add passkey sign-in</a>.</td>
</tr>
<tr>
<td><code>passkey.origins</code></td>
<td>required</td>
<td>The origins whose pages may register passkeys and sign in with them.</td>
</tr>
<tr>
<td><code>passkey.timeout</code></td>
<td><code>'5m'</code></td>
<td>How long a challenge lasts, and the browser's timeout.</td>
</tr>
<tr>
<td><code>passkey.userVerification</code></td>
<td><code>'required'</code></td>
<td>Whether the device must verify the customer (fingerprint, face, PIN). <code>'preferred'</code> also accepts a device that only checked that someone was present.</td>
</tr>
<tr>
<td><code>passkey.bindToBrowser</code></td>
<td><code>true</code></td>
<td>Accept a sign-in only in the browser that asked for its options.</td>
</tr>
<tr>
<td><code>passkey.cookie</code></td>
<td><code>secure: true</code></td>
<td>Attributes of the <code>__Host-passkey_tx</code> transaction cookie.</td>
</tr>
</tbody></table>
<p>The <code>emailVerification</code>, <code>passwordReset</code>, <code>magicLink</code> and <code>oidc</code> features also need a registered handler of the same name; one without the other fails at startup. So does a value outside the ranges above, including the <code>NaN</code> that <code>Number()</code> makes of an environment variable that isn't set.</p>
<h3 id="route-options">Route options</h3>
<p><code>@Authenticate()</code> takes these options, on a class or a method:</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>optional</code></td>
<td>Let anonymous callers through, with <code>null</code> as the user. Bad credentials still get a 401.</td>
</tr>
<tr>
<td><code>mfa</code></td>
<td>Require a verified second factor: a verified session, or a JWT whose <code>amr</code> contains <code>mfa</code>, <code>otp</code> or <code>hwk</code>. API keys never satisfy it. See <a href="#/security/authentication#add-two-factor-authentication">Add two-factor authentication</a>.</td>
</tr>
<tr>
<td><code>verifiedEmail</code></td>
<td>Require a verified email address, or answer 403 with <code>email_unverified</code>. See <a href="#/security/authentication#read-the-current-user">Read the current user</a>.</td>
</tr>
<tr>
<td><code>providers</code></td>
<td>Only these provider classes, or their subclasses, may authenticate the route.</td>
</tr>
</tbody></table>
<h3 id="api-keys">API keys</h3>
<p><code>ApiKeyProvider</code> takes these options in <code>super()</code>. See <a href="#/security/authentication#issue-api-keys-to-partners">Issue API keys to partners</a>.</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>prefix</code></td>
<td>required</td>
<td>Starts every key, as in <code>cat_&lt;id&gt;_&lt;secret&gt;</code>: 1 to 16 lowercase letters and digits, starting with a letter.</td>
</tr>
<tr>
<td><code>realm</code></td>
<td><code>api</code></td>
<td>The realm in the <code>WWW-Authenticate</code> challenge.</td>
</tr>
</tbody></table>
<p>Your subclass implements <code>findKey(id)</code>, which returns the key's stored <code>hash</code>, its <code>user</code> and its <code>expiresAt</code>, or <code>null</code> for a key that doesn't exist, was revoked, or whose owner is gone. <code>generate()</code> returns a new key as <code>key</code>, shown once, with the <code>id</code> and <code>hash</code> to store. For a request made with a key, the session is the key's <code>keyId</code> and <code>expiresAt</code>, with <code>method</code> set to <code>api-key</code>.</p>
<h3 id="events">Events</h3>
<p><code>AuthenticationEvents</code> publishes each event on its <code>events$</code> observable, and on the <code>nestjs:authentication:&lt;type&gt;</code> diagnostics channel, such as <code>nestjs:authentication:sign-in</code>.</p>
<table>
<thead>
<tr>
<th>Type</th>
<th>Payload</th>
<th>When</th>
</tr>
</thead>
<tbody><tr>
<td><code>sign-in</code></td>
<td><code>userId</code>, <code>sessionId</code> or <code>tokenFamilyId</code>, <code>method</code>, <code>mfa</code>, <code>metadata</code></td>
<td><code>SignInService.signIn()</code> or <code>TokenService.issue()</code> signed a user in</td>
</tr>
<tr>
<td><code>sign-out</code></td>
<td><code>userId</code>, <code>sessionId</code>, <code>tokenFamilyId</code> or <code>everywhere</code></td>
<td>A session, a refresh-token family, or all of them ended</td>
</tr>
<tr>
<td><code>mfa-verified</code></td>
<td><code>userId</code>, <code>method</code> (<code>totp</code> or <code>recovery-code</code>)</td>
<td>A code was accepted</td>
</tr>
<tr>
<td><code>mfa-failed</code></td>
<td><code>userId</code>, <code>method</code>, <code>failures</code>, <code>locked</code></td>
<td>A code was refused, including during a lockout</td>
</tr>
<tr>
<td><code>mfa-enabled</code></td>
<td><code>userId</code>, <code>replaced</code></td>
<td>An authenticator was confirmed</td>
</tr>
<tr>
<td><code>mfa-disabled</code></td>
<td><code>userId</code></td>
<td>The authenticator and recovery codes were removed</td>
</tr>
<tr>
<td><code>recovery-codes-generated</code></td>
<td><code>userId</code>, <code>count</code></td>
<td>A new batch of recovery codes replaced the old one</td>
</tr>
<tr>
<td><code>refresh-token-reused</code></td>
<td><code>userId</code>, <code>tokenFamilyId</code></td>
<td>A spent refresh token came back, and its family was revoked</td>
</tr>
<tr>
<td><code>password-reset-requested</code></td>
<td><code>email</code>, <code>userId</code> (absent for an unknown address)</td>
<td>Someone asked for a reset link</td>
</tr>
<tr>
<td><code>password-reset</code></td>
<td><code>userId</code></td>
<td>A reset link set a new password</td>
</tr>
<tr>
<td><code>email-verified</code></td>
<td><code>userId</code>, <code>email</code></td>
<td>A verification link was used</td>
</tr>
<tr>
<td><code>magic-link-refused</code></td>
<td><code>reason</code> (<code>not-this-browser</code>, <code>unknown</code>, <code>expired</code>, <code>refused</code>, and for a code also <code>code</code> or <code>locked</code>), <code>email</code></td>
<td>A magic link, or the code sent with it, signed nobody in</td>
</tr>
<tr>
<td><code>handoff-refused</code></td>
<td><code>reason</code> (<code>unknown</code>, <code>expired</code> or <code>verifier</code>), <code>userId</code></td>
<td>A handoff code issued no tokens</td>
</tr>
<tr>
<td><code>session-touch-failed</code></td>
<td><code>userId</code>, <code>sessionId</code>, <code>error</code></td>
<td><code>SessionStore.touchSession()</code> failed; the request went on, and the session's idle deadline didn't move</td>
</tr>
<tr>
<td><code>passkey-refused</code></td>
<td><code>reason</code> (<code>browser</code>, <code>challenge</code>, <code>origin</code>, <code>signature</code>, <code>counter</code>, <code>refused</code> and others)</td>
<td>A passkey signed nobody in, or proved nothing</td>
</tr>
</tbody></table>
<h3 id="errors">Errors</h3>
<p><code>AuthenticationError</code> is the base class of the package's errors. It carries <code>status</code>, and optionally <code>code</code>, <code>details</code> and <code>challenge</code> (the <code>WWW-Authenticate</code> header). Thrown from a handler or anything it calls, it becomes Nest's own HTTP exception, GraphQL <code>UNAUTHENTICATED</code>, a <code>WsException</code> or an <code>RpcException</code>. Its <code>code</code> is Nest's <code>errorCode</code>. Over HTTP and GraphQL it is set on the exception, so an exception filter reads <code>exception.errorCode</code>, and Nest puts it in the body, or in <code>extensions.originalError</code> for GraphQL. The ws and rpc payloads carry the same <code>errorCode</code> key. A refusal with a message also sends the code as <code>error</code>, as it always has. <code>details</code>, a plain object, is sent as <code>details</code>, as is; nothing else of the error (<code>cause</code>, the stack) reaches the client. For example, <code>new AuthenticationError('Too many attempts', options)</code> with <code>too_many_attempts</code> as the <code>code</code> and <code>retryAfter: 30</code> in <code>details</code> answers:</p>
<pre data-lang="json"><code>{"message":"Too many attempts","error":"too_many_attempts","statusCode":401,"errorCode":"too_many_attempts","details":{"retryAfter":30}}</code></pre>
<table>
<thead>
<tr>
<th>Error</th>
<th>Status</th>
<th><code>errorCode</code></th>
<th><code>error</code></th>
<th>When</th>
</tr>
</thead>
<tbody><tr>
<td><code>AuthenticationError</code></td>
<td>401</td>
<td>its <code>code</code>, if any</td>
<td>its <code>code</code>; else <code>Unauthorized</code> with a message, none without</td>
<td>Bad credentials, or <code>requireUser()</code> without a user (no message, no code)</td>
</tr>
<tr>
<td><code>JwtError</code></td>
<td>401</td>
<td>none</td>
<td><code>Unauthorized</code></td>
<td>A token is malformed, badly signed, expired, or for another issuer or audience</td>
</tr>
<tr>
<td><code>RefreshTokenError</code></td>
<td>401</td>
<td>none</td>
<td><code>Unauthorized</code></td>
<td>A refresh token is invalid, expired or reused; <code>reason</code> says which</td>
</tr>
<tr>
<td><code>MagicLinkError</code></td>
<td>401</td>
<td><code>not_this_browser</code></td>
<td><code>not_this_browser</code></td>
<td>A magic link was opened, or its code entered, in another browser than the one that requested it, or after that browser requested five newer ones</td>
</tr>
<tr>
<td><code>MfaAlreadyEnrolledError</code></td>
<td>409</td>
<td>none</td>
<td><code>Conflict</code></td>
<td><code>enroll()</code> without <code>replace: true</code> for a user with a confirmed authenticator</td>
</tr>
<tr>
<td><code>PasskeyError</code></td>
<td>401</td>
<td><code>passkey_refused</code></td>
<td><code>passkey_refused</code></td>
<td><code>verifyRegistration()</code> refused a new passkey; <code>reason</code> says why</td>
</tr>
</tbody></table>
<p>When no provider recognises any credentials, the guard answers 401 with <code>missing_credentials</code>, and no <code>error</code>:</p>
<pre data-lang="json"><code>{"message":"Unauthorized","statusCode":401,"errorCode":"missing_credentials"}</code></pre>
<p>That covers a request without credentials, a stale or unknown session cookie (which counts as none, so optional routes keep working), and credentials that a route's <code>providers</code> doesn't accept. The guard and <code>TokenService.issue()</code> also answer 401 with <code>mfa_required</code> while a second factor is missing, and 403 with <code>email_unverified</code> on <code>verifiedEmail</code> routes, each as both <code>errorCode</code> and <code>error</code>. The OIDC routes answer 400 for a bad or forged callback, 401 when the provider's answer fails verification or a link flow has no signed-in session, 403 when the resolver refuses the account or a link flow is started from another site, 404 for a provider name that isn't configured, and 502 when the provider can't be reached or is misconfigured, such as an endpoint that isn't https or a key set that can't be loaded. <code>SignInService.signIn()</code> and <code>MagicLinkService.create()</code> answer 403 to a request posted from another origin.</p>
`
})
