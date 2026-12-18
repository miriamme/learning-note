registerDocument("/tutorials/google-login", {
  ko: `<p>NestJS를 사용하여 TypeScript에서 Node.js API로 로그인하십시오. Google ID 토큰을 확인하고 안전하게 연결하고 API를 자체 JWTs를 발행하십시오.</p>
<p>비밀번호로 JWT 인증 표시 사용자와 REST API를 구축하는 노트 API. 이 튜토리얼은 Google의 로그인 라이브러리에서 ID 토큰을 얻는 웹 또는 모바일 앱이 추가되며 API는 동일한 액세스와 토큰을 암호 서명으로 업데이트하고 답변을 검증합니다. Verifying 이다 a 쉬운 부분. 단단한 부분은 Google sign-in가 속한 것을 결정합니다. <a href="#/tutorials/rest-api-jwt-authentication">↗ Build a REST API with JWT authentication</a></p>
<p>결국, API는:</p>
<ul>
<li><a href="#/security/authentication">@nestjs/authentication</a>에서 <code>JwtVerifier</code>을 가진 Google ID 토큰을 검증하십시오. Google의 게시 된 키, 발행인, 청중 및 만료에 대한 서명.</li>
<li>계정을 생성한 첫 번째 로그인 계정으로, Google의 ID로 다시 발견한 후, 이메일에 의해 절대로.</li>
<li>Google과 함께 로그인하는 암호 계정을 절대로 핸디드하고, 그 소유자가 대신 Google을 연결하도록하십시오.</li>
<li>계정으로 로그인할 수 있는 마지막 방법을 차단하지 마십시오.</li>
<li>Prove, PostgreSQL과 Google의 스탠드 인에 대한, 그 10 동시 첫 번째 서명 인은 하나의 계정을 만듭니다.</li>
</ul>
<p>이 튜토리얼은 다음과 같습니다.</p>
<table>
<thead>
<tr>
<th>Endpoint</th>
<th>(주)제이</th>
</tr>
</thead>
<tbody><tr>
<td><code>POST /auth/google</code></td>
<td><a href="#/tutorials/google-login#sign-in-with-a-google-id-token">Google ID 토큰으로 로그인합니다.</a></td>
</tr>
<tr>
<td><code>GET /me/identities</code>, <code>POST /me/identities/google</code>, <code>DELETE /me/identities/google</code></td>
<td><a href="#/tutorials/google-login#connect-google-to-an-existing-account">기존 계정에 Google을 연결합니다.</a></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Hint</strong> 완료된 애플리케이션은 GitHub에서 Nestjs/example-google-login로, 테스트 및 CI 워크플로우로 사용됩니다. <a href="https://github.com/nestjs/example-google-login">↗ nestjs/example-google-login</a></p>
</blockquote>
<h2 id="start-from-the-notes-api">노트 API에서 시작합니다.</h2>
<p>이 튜토리얼은 JWT 튜토리얼의 완성 된 애플리케이션을 계속합니다. 포함 된 노트 : 그들은 사용자에게 로그인하는 것입니다. 당신이 그것을 구축하면, 그 프로젝트와 데이터베이스에서 작업 유지. 그렇지 않으면 JWT 튜토리얼 패키지와 프로젝트를 만듭니다.</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new notes-api --minimal
$ cd notes-api
$ npm uninstall @nestjs/platform-express @types/express
$ npm i --save @nestjs/platform-node zod @nestjs/config @nestjs/drizzle drizzle-orm@rc pg @nestjs/authentication @nestjs/throttler @nestjs/swagger @nestjs/terminus
$ npm i --save-dev drizzle-kit@rc @types/pg @nestjs/testing vitest vite @electric-sql/pglite</code></pre>
<p>그런 다음 완료 JWT 튜토리얼에서 다음 다음과 같이: <a href="#/tutorials/rest-api-jwt-authentication">↗ finished JWT tutorial</a></p>
<ul>
<li><code>src/</code> (<code>src/notes/</code> 포함) 및 <code>test/</code>의 모든 것</li>
<li><code>drizzle/</code> 폴더는 두 개의 마이그레이션, <code>drizzle.config.ts</code> 및 <code>vitest.config.e2e.ts</code></li>
<li><code>package.json</code>의 <code>test:e2e</code> 스크립트, <code>.env</code>는 <code>DATABASE_URL</code>과 <code>JWT_SECRET</code>로, JWT 튜토리얼의 PostgreSQL 컨테이너에 대한</li>
</ul>
<p>마이그레이션을 유지: 이 튜토리얼은 같은 데이터베이스에 세 번째를 추가합니다. 새로운 데이터베이스에서 먼저 적용하십시오. <code>drizzle-kit</code>이 <code>snapshot.json</code> "최신 버전의 것은 아닙니다"라고 대답하면 이전 버전의 이전 릴리스 후보가 생성되었습니다. <code>drizzle-kit up</code>는 그들을 업그레이드합니다.</p>
<pre data-lang="bash"><code>$ npx drizzle-kit up
$ npx drizzle-kit migrate</code></pre>
<h2 id="how-google-sign-in-works-for-an-api">API에 대한 Google 로그인이 작동하는 방법</h2>
<p>Google의 라이브러리는 클라이언트에서 사용자를 서명합니다. 웹, Android, Google Sign-In의 <a href="https://developer.android.com/identity/sign-in/credential-manager-siwg">Credential Manager</a>에서 <a href="https://developers.google.com/identity/gsi/web/guides/overview">Google Identity Services</a>. 그들은 ID 토큰을 손으로 : Google 계정 (<code>sub</code>), Google이 확인한지 여부 (<code>email_verified</code>), OAuth 클라이언트가 발급 한지 (<code>aud</code>). 클라이언트는 API에 한 번 보내, 그 후에 API의 토큰을 사용합니다. API는 Google의 공개 키 만 fetches이며 클라이언트 비밀이 필요하지 않습니다.</p>
<blockquote>
<p><strong>Hint</strong> A server-rendered web app that keep user in the session cookie is better serve by the authentication sheet's <a href="#/security/authentication#add-sign-in-with-google">redirect flow</a>, 브라우저가 Google과 다시 간다. 이 Bearer-token API가 사용되지 않는 이유 인 세션을 통해 항상 표지판.</p>
</blockquote>
<h2 id="set-up-a-google-oauth-client">Google OAuth 클라이언트를 설정</h2>
<p>ID 토큰은 Google Cloud 콘솔에서 OAuth 클라이언트에게 발급됩니다. <a href="https://console.cloud.google.com/">↗ Google Cloud console</a></p>
<ol>
<li><strong>Google Auth Platform</strong>에서 <strong>Branding</strong> 페이지에 기입하십시오. 앱의 이름, 지원 이메일, 홈 페이지 및 개인 정보 보호 정책.</li>
<li>클라이언트 페이지에, 유형 웹 애플리케이션의 클라이언트를 만듭니다.</li>
<li>공인된 JavaScript 소스에서, <code>https://app.example.com</code>과 같은 버튼이 표시되는 웹 앱의 기원을 추가합니다. 로컬 개발의 경우, 웹 앱의 포트와 <code>http://localhost</code> 및 <code>http://localhost:5173</code>를 모두 추가합니다. JavaScript에서 다시 호출하면 URI를 리디렉션하지 않아도됩니다.</li>
<li><code>.apps.googleusercontent.com</code>에서 끝나는 클라이언트 ID를 복사합니다. API는 비밀이 필요하지 않습니다.</li>
</ol>
<p>모바일 앱은 Google의 각 플랫폼의 가이드와 같은 프로젝트에서 고객을 얻고 있습니다. Android의 Credential Manager는 웹 클라이언트 ID (<code>setServerClientId()</code>)에 대한 토큰을 요청하므로 웹 클라이언트를 잠재 고객으로 명명합니다. 다른 클라이언트 ID를 나열하면 앱의 토큰은 웹에 다음으로 발행됩니다.</p>
<blockquote>
<p>이 튜토리얼은 실제 Google Sign-in없이 작성 및 테스트되었습니다. 아래 모든 ID 토큰은 Google의 주장과 Google의 스탠드 인에 의해 서명되었습니다. 콘솔 단계는 글을 쓰는 시점에서 Google의 문서를 따릅니다. 또한 Google의 실제 키 세트에 대해 ran, 이는 스탠드 인의 토큰을 거부. <a href="#/tutorials/google-login#test-it">↗ tests</a></p>
</blockquote>
<p>클라이언트 ID는 <code>.env</code>, comma-separated에서 갑니다:</p>
<pre data-lang="bash"><code># Every OAuth client whose ID tokens the API accepts: the web client, then any mobile ones.
GOOGLE_CLIENT_IDS=1234567890-web.apps.googleusercontent.com</code></pre>
<p>구성 스키마는 적어도 하나가 필요하므로 누락 된 ID는 시작시 애플리케이션을 중지합니다. Google의 키의 URL은 기본적으로 테스트 변경 만 있습니다.</p>
<pre data-lang='typescript title="src/config.ts"'><code>// ...
export const envSchema = z.object({
  // ...
  // The OAuth client IDs whose Google ID tokens the API accepts, comma-separated.
  GOOGLE_CLIENT_IDS: z
    .string()
    .transform((value) =&gt; value.split(',').map((id) =&gt; id.trim()).filter(Boolean))
    .pipe(z.array(z.string()).min(1)),
  // Google's signing keys. The tests serve their own.
  GOOGLE_JWKS_URL: z.url().default('https://www.googleapis.com/oauth2/v3/certs'),
});
// ...</code></pre>
<h2 id="store-identities-not-emails">상점 식별, 이메일이 아닌</h2>
<p>Google은 <code>sub</code> 청구에 의해 계정을 식별합니다. 계정의 이메일은 변경할 수 있으며, 주소는 다른 Google 계정으로 속할 수 있습니다. Google 계정과 사용자 사이의 링크는 프로바이더와 계정의 ID에 의해 키가 되기 때문에 자신의 행입니다. Google에서 만든 사용자는 암호가 없습니다.</p>
<pre data-lang='typescript title="src/database/schema.ts"'><code>import { boolean, index, jsonb, pgTable, primaryKey, text, timestamp, unique, uuid } from 'drizzle-orm/pg-core';

const at = (name: string) =&gt; timestamp(name, { withTimezone: true, mode: 'date' });

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: text('email').notNull().unique(),
  // Null for an account created by signing in with Google.
  passwordHash: text('password_hash'),
  createdAt: at('created_at').notNull().defaultNow(),
});

// The accounts at other providers that sign a user in, found by the provider's id for them.
export const identities = pgTable(
  'identities',
  {
    provider: text('provider').notNull(),
    // Google's \`sub\`: stable for the life of the Google account, unlike its email.
    subject: text('subject').notNull(),
    userId: uuid('user_id')
      .notNull()
      .references(() =&gt; users.id, { onDelete: 'cascade' }),
    // The address the provider reported, for display only.
    email: text('email'),
    createdAt: at('created_at').notNull().defaultNow(),
  },
  (table) =&gt; [
    // One user per provider account: two first sign-ins can't create two users.
    primaryKey({ columns: [table.provider, table.subject] }),
    // One account per provider for each user.
    unique('identities_user_id_provider_key').on(table.userId, table.provider),
  ],
);

// ...
export type Note = typeof notes.$inferSelect;
export type Identity = typeof identities.$inferSelect;</code></pre>
<p>기본 키는 PostgreSQL을 의미하지는 않습니다. 두 사용자의 Google 계정 로그인, 코드가 모두. 유일한 제약은 대부분의 Google 계정에서 각 사용자를 제공합니다. <code>DELETE /me/identities/google</code> 이름은 하나의 링크입니다. <code>identities</code>의 이메일은 계정이 연결되는 사용자 만 보여줍니다. 그것은 그것에 의해 아무 것도 보이지 않습니다.</p>
<p>마이그레이션을 생성하고 적용하십시오. <code>password_hash</code>을 무효화하고 테이블을 만듭니다. 기존 사용자는 암호를 유지하십시오.</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --name=identities
$ npx drizzle-kit migrate</code></pre>
<p>사용자는 재포장은 정체성으로 사용자를 찾아서 한 트랜잭션에서 자신의 정체성을 가진 Google 사용자를 만듭니다.</p>
<pre data-lang='typescript title="src/users/users.repository"'><code>import { and, eq } from 'drizzle-orm';
import { identities, users } from '../database/schema.js';
// ...

  /** For password sign-in only. \`passwordHash\` is null for an account created with Google. */
  async findCredentials(email: string): Promise&lt;{ user: User; passwordHash: string | null } | null&gt; {
    // ...
  }

  /** The user that a provider's account signs in. */
  async findByIdentity(provider: string, subject: string): Promise&lt;User | null&gt; {
    const [user] = await this.db
      .select(columns)
      .from(identities)
      .innerJoin(users, eq(users.id, identities.userId))
      .where(and(eq(identities.provider, provider), eq(identities.subject, subject)));
    return user ?? null;
  }

  /** A new user without a password, linked to a provider's account, or \`null\` when the email is taken. */
  createWithIdentity(email: string, provider: string, subject: string): Promise&lt;User | null&gt; {
    return this.db.transaction(async (tx) =&gt; {
      // A concurrent insert of the same email makes this wait for its transaction,
      // and then insert nothing if that one committed.
      const [user] = await tx
        .insert(users)
        .values({ email: normalize(email) })
        .onConflictDoNothing({ target: users.email })
        .returning(columns);
      if (!user) {
        return null;
      }
      await tx.insert(identities).values({ provider, subject, userId: user.id, email });
      return user;
    });
  }</code></pre>
<p><code>ON CONFLICT DO NOTHING</code>은 행을 반환하고 콜러가 의미하는 것을 결정합니다. 독특한 위반은 대신 거래를 구할 것이며 500을 응답합니다.</p>
<p>비밀번호 없이는 로그인하지 않아야 합니다. <code>PasswordHasher.verify()</code> 이미 누락 된 해시를 처리 : 그것은 알 수없는 이메일에 관해서 <code>false</code>의 더미 하나와 답변을 확인합니다. <code>CredentialsService.verify()</code>는 체크 TypeScript만 지금 요청합니다.</p>
<pre data-lang='typescript title="src/auth/credentials.service"'><code>  async verify(email: string, password: string): Promise&lt;User | null&gt; {
    const found = await this.usersRepository.findCredentials(email);
    // With no account, verify() checks a dummy hash, so the response
    // time doesn't reveal which emails are registered.
    // The same goes for an account created with Google, which has no password.
    const valid = await this.passwordHasher.verify(password, found?.passwordHash);
    if (!valid || !found?.passwordHash) {
      return null;
    }
    // ...
  }</code></pre>
<p>Google 계정으로 암호 서명은 같은 401, 같은 시간에, 주소 아무도 등록에 대한 하나.</p>
<h2 id="verify-a-google-id-token">Google ID 토큰을 검증합니다.</h2>
<p>Google은 JSON Web Key Set (JWKS)로 서명 키를 게시합니다. <code>JwksClient</code> fetches와 캐시, 토큰이 키 이름을 지정할 때 refetches (Google은 키가 회전). <code>JwtVerifier</code>는 발행인, 청중, 만료와 함께 서명을 확인합니다. 다른 발행자의 토큰에 대한 verifier <code>JwtBearerProvider</code> 사용 (<a href="#/security/authentication#issue-tokens-to-the-mobile-app">모바일 앱에 Issue 토큰</a> 참조) :</p>
<pre data-lang='typescript title="src/auth/google-id-token.verifier"'><code>import { Injectable, Logger, ServiceUnavailableException, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwksClient, JwtError, JwtVerifier } from '@nestjs/authentication';
import type { Env } from '../config.js';

/** What the API takes from a verified Google ID token. */
export interface GoogleAccount {
  /** Google's id for the account: stable, never reused. */
  subject: string;
  email?: string;
  /** Whether Google verified that the account owns \`email\`. */
  emailVerified: boolean;
}

// Google documents both values of \`iss\` for its ID tokens.
const GOOGLE_ISSUERS = ['https://accounts.google.com', 'accounts.google.com'];

@Injectable()
export class GoogleIdTokenVerifier {
  private readonly logger = new Logger(GoogleIdTokenVerifier.name);
  private readonly verifier: JwtVerifier;

  constructor(config: ConfigService&lt;Env, true&gt;) {
    this.verifier = new JwtVerifier({
      jwks: new JwksClient(config.get('GOOGLE_JWKS_URL', { infer: true })),
      // A token must name one of them.
      issuer: GOOGLE_ISSUERS,
      // Tokens issued to any other client of Google's are refused.
      audience: config.get('GOOGLE_CLIENT_IDS', { infer: true }),
      required: ['exp', 'sub'],
      // Google's clock and this server's are never quite the same.
      clockTolerance: '30s',
    });
  }

  async verify(idToken: string): Promise&lt;GoogleAccount&gt; {
    try {
      const claims = await this.verifier.verify(idToken);
      return {
        subject: claims.sub!,
        email: typeof claims.email === 'string' ? claims.email : undefined,
        emailVerified: claims.email_verified === true,
      };
    } catch (error) {
      if (error instanceof JwtError) {
        throw new UnauthorizedException(\`Invalid Google ID token: \${error.message}\`);
      }
      // Google's keys couldn't be fetched: not the client's fault, and worth retrying.
      this.logger.error('Google ID token verification failed', error);
      throw new ServiceUnavailableException('Google sign-in is unavailable');
    }
  }
}</code></pre>
<ul>
<li><code>audience</code>는 클라이언트 ID입니다. Google은 동일한 키로 모든 애플리케이션의 ID 토큰을 표시합니다. 확인없이, 토큰의 사용자의 브라우저는 여기에 다른 사이트를 표시 할 것입니다, 왜 <code>JwtVerifier</code> <code>jwks</code>를 거부 <code>audience</code>.</li>
<li><strong>Google의 발행인 모두.</strong> Google 문서 <code>https://accounts.google.com</code> 및 <code>accounts.google.com</code> ID 토큰 <code>iss</code>로. <code>issuer</code> 옵션은 값의 목록이 허용됩니다 (<code>@nestjs/authentication</code> 0.1.8 이상), 다른 <code>issuer</code>가 거부되는 토큰.</li>
<li>나쁜 토큰은 401, 503 아웃시입니다. <code>JwtError</code>은 토큰이 실패한 이유를 말합니다. Google의 키가 태워질 수 없을 때 클라이언트는 나중에 다시 시도해야하며 사용자를 서명하지 않습니다.</li>
</ul>
<blockquote>
<p><strong>Hint</strong> An ID 토큰은 약 1 시간 동안 유효하며, 누구든지 그 이후로 교환 할 수 있습니다. Google의 라이브러리는 토큰의 <code>nonce</code>을 (웹 <code>initialize()</code> 통화의 <code>nonce</code> 옵션, 안드로이드 <code>setNonce()</code>)에 넣어. 서명에서 임의 <code>nonce</code>을 문제하고 각 번 재생을 중지하는 API; <code>verify()</code>는 모든 청구를 반환, 그래서 체크 <code>claims.nonce</code>의 비교입니다. 그것은 자신의 끝점과 테이블을 필요로, 그래서이 튜토리얼은 그것을 나타.</p>
</blockquote>
<h2 id="sign-in-with-a-google-id-token">Google ID 토큰으로 로그인합니다.</h2>
<p>검증된 토큰은 3개의 케이스 중 하나에 이르는 것입니다: Google 계정은 이미 사용자와 연결되어 있지 않으며, 주소는 무료입니다, 또는 계정에 속하지 않는 주소는 다음과 같습니다.</p>
<pre data-lang='typescript title="src/auth/google-sign-in.service"'><code>import { ConflictException, ForbiddenException, Injectable } from '@nestjs/common';
import type { User } from '../users/user.js';
import { UsersRepository } from '../users/users.repository.js';
import type { GoogleAccount } from './google-id-token.verifier.js';

@Injectable()
export class GoogleSignInService {
  constructor(private readonly usersRepository: UsersRepository) {}

  /** The user a Google account signs in, created on its first sign-in. */
  async signIn(google: GoogleAccount): Promise&lt;User&gt; {
    const linked = await this.usersRepository.findByIdentity('google', google.subject);
    if (linked) {
      return linked;
    }
    // A first sign-in. The email becomes the account's, so it must be one Google verified.
    if (!google.email || !google.emailVerified) {
      throw new ForbiddenException('Google has not verified the email address of this account');
    }
    const created = await this.usersRepository.createWithIdentity(google.email, 'google', google.subject);
    if (created) {
      return created;
    }
    // The email is taken. A concurrent first sign-in with this Google account may have
    // just taken it, and then that user is this one.
    const raced = await this.usersRepository.findByIdentity('google', google.subject);
    if (raced) {
      return raced;
    }
    // Someone signed up with this email and a password. Linking now would let them in too.
    throw new ConflictException({
      message: 'An account with this email exists: sign in with its password, then connect Google',
      error: 'Conflict',
      statusCode: 409,
      errorCode: 'link_required',
    });
  }
}</code></pre>
<p>Google 계정의 로그인을 통해 이메일이 알려줍니다. 첫 번째 서명에서 사용자를 확인한 주소로만 만듭니다. 언버드 된 것은 다른 사람일 수 있으므로 403을 얻게됩니다.</p>
<h3 id="prevent-account-pre-hijacking">계정 사전 해적 방지</h3>
<p>이 웹 사이트는 애플 리케이션에 전념. 우리는 정품 앱과 게임을 제공 할 목적으로이 사이트를 만들었습니다. 4AppsApk 최고의 안드로이드 애플 리케이션을위한 무료 APK 파일 다운로드 서비스, 계략. 누군가가 <code>ada@gmail.com</code>과 암호로 표시하고 선택의. Ada가 Google과 함께 나중에 표지판을 할 때, 그 계정에서 토지를두고, 그 메모를 유지하고, 공격자는 여전히 암호가있을 것입니다. 이것은 계정 사전 도박입니다.</p>
<p>서명에서 <code>errorCode</code> 세트와 409을 <code>link_required</code>로 가져옵니다. 클라이언트는 암호로 서명 할 수 있는 사용자를 요청하고 Google을 연결합니다. 답변은 주소가 계정이 있음을 밝혀, 누군가 Google이 확인한 것만. 소유자가 암호를 설정하지 않으면 다른 사람이하고 암호 재설정은 계정이 다시됩니다. 이메일 주소를 지정하는 API는 인증 챕터로 확인된 양쪽 주소를 연결하는 계정으로 연결할 수 있습니다. <a href="#/security/authentication#reset-forgotten-passwords">↗ password reset</a> <a href="#/security/authentication#verify-email-addresses">↗ verifies email addresses</a></p>
<h3 id="two-first-sign-ins-at-once">한 번에 두 개의 첫 번째 서명</h3>
<p>더블 클릭은 두 개의 첫 로그인을 한 Google 계정으로 보냅니다. 둘 다 정체성을 찾아내고 동일한 이메일으로 사용자를 삽입하십시오; PostgreSQL는 첫번째 거래를 위한 두번째 삽입을, 그 후에 아무것도 삽입합니다. 두 번째 요청은 ID를 다시 읽고 사용자가 만든 첫 번째 사람에게 표시합니다. 그 읽기없이, 그것은 409에 응답 할 것입니다, 낯선 사람이 주소를 소유 한 것처럼.</p>
<h3 id="the-route">경로에</h3>
<p>요청 몸은 <code>credential</code>로 ID 토큰을 운반하고 Google 웹 라이브러리는 다음과 같습니다.</p>
<pre data-lang='typescript title="src/auth/auth.schemas"'><code>// ...
// What Google's sign-in libraries hand the client: a signed JWT, a little over 1 KB.
const credential = z.string().min(1).max(4096);

export const googleSignInSchema = z.object({ credential });
export type GoogleSignInDto = z.infer&lt;typeof googleSignInSchema&gt;;

export const connectGoogleSchema = z.object({ credential, password: z.string().max(128) });
export type ConnectGoogleDto = z.infer&lt;typeof connectGoogleSchema&gt;;</code></pre>
<p>컨트롤러는 토큰을 검증하고, 사용자를 찾아 <code>TokenService</code>과 같은 이슈 토큰을 <code>POST /auth/token</code>는 다음과 같이 제공합니다.</p>
<pre data-lang='typescript title="src/auth/google-auth.controller"'><code>import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { Public, TokenService } from '@nestjs/authentication';
import { ApiSecurity } from '@nestjs/swagger';
import { Throttle, minutes } from '@nestjs/throttler';
import { googleSignInSchema, type GoogleSignInDto } from './auth.schemas.js';
import { GoogleIdTokenVerifier } from './google-id-token.verifier.js';
import { GoogleSignInService } from './google-sign-in.service.js';

@Public()
@ApiSecurity({})
@Controller('auth/google')
export class GoogleAuthController {
  constructor(
    private readonly googleIdTokenVerifier: GoogleIdTokenVerifier,
    private readonly googleSignInService: GoogleSignInService,
    private readonly tokenService: TokenService,
  ) {}

  // The same tokens as POST /auth/token, for a Google ID token.
  @Throttle({ default: { limit: 30, ttl: minutes(15) } })
  @Post()
  @HttpCode(200)
  async signIn(@Body({ schema: googleSignInSchema }) body: GoogleSignInDto) {
    const google = await this.googleIdTokenVerifier.verify(body.credential);
    const user = await this.googleSignInService.signIn(google);
    return this.tokenService.issue(user.id, { method: 'oidc:google' });
  }
}</code></pre>
<p>토큰은 API의 자체이므로, 메모 경로와 <code>POST /auth/token/refresh</code>는 사용자가 서명한 방법을 걱정하지 않습니다. 경로는 <code>account</code> 제한이 요청 몸에 이메일 당 카운트 때문에 자체 속도 제한이 있으며이 몸은 아무도 없습니다. ID 토큰은 <code>credential</code>이므로 <code>credential</code>를 <code>main.ts</code>의 로그거 <code>redact</code> 목록에 추가하십시오.</p>
<pre data-lang='typescript title="src/main.ts"'><code>// ...
  logger: new ConsoleLogger({
    // ...
    redact: ['password', 'authorization', 'accessToken', 'refreshToken', 'credential'],
  }),
// ...</code></pre>
<p>모듈 등록은 다음 섹션에서 따릅니다.</p>
<h2 id="connect-google-to-an-existing-account">기존 계정에 Google을 연결합니다.</h2>
<p>로그인 사용자는 계정 페이지에서 Google을 연결합니다. 웹 앱은 동일한 버튼을 보여 주며 ID 토큰을 <code>POST /me/identities/google</code>로 보냅니다. 액세스 토큰이 계정과 ID 토큰을 증명하기 때문에 이메일 일치가 필요하지 않습니다. 비밀번호는: 연결은 마지막 방법을 추가하고, 15 분 동안 액세스 토큰은 thief의 Google 계정을 추가하는 것이 충분하지 않아야합니다. 저장소 목록, 링크 및 링크 :</p>
<pre data-lang='typescript title="src/users/identities.repository"'><code>import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, asc, eq, exists, isNotNull } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { identities, users, type Identity } from '../database/schema.js';

export type ConnectedAccount = Pick&lt;Identity, 'provider' | 'email' | 'createdAt'&gt;;

const columns = { provider: identities.provider, email: identities.email, createdAt: identities.createdAt };

/** The provider accounts connected to a user. */
@Injectable()
export class IdentitiesRepository {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  list(userId: string): Promise&lt;ConnectedAccount[]&gt; {
    return this.db.select(columns).from(identities).where(eq(identities.userId, userId)).orderBy(asc(identities.provider));
  }

  /** Whose the provider account is: the user it is linked to, or \`undefined\`. */
  async ownerOf(provider: string, subject: string): Promise&lt;string | undefined&gt; {
    const [row] = await this.db
      .select({ userId: identities.userId })
      .from(identities)
      .where(and(eq(identities.provider, provider), eq(identities.subject, subject)));
    return row?.userId;
  }

  /** Whether the link was made: not when the provider account, or the user's account at the provider, is linked already. */
  async link(userId: string, provider: string, subject: string, email?: string): Promise&lt;boolean&gt; {
    // The constraints decide, so of two concurrent links of one account, one succeeds.
    const linked = await this.db
      .insert(identities)
      .values({ userId, provider, subject, email })
      .onConflictDoNothing()
      .returning({ provider: identities.provider });
    return linked.length &gt; 0;
  }

  /** Whether the link was removed. Never the user's last way to sign in: a user without a password keeps it. */
  async unlink(userId: string, provider: string): Promise&lt;boolean&gt; {
    const hasPassword = this.db
      .select({ id: users.id })
      .from(users)
      .where(and(eq(users.id, userId), isNotNull(users.passwordHash)));
    // One statement: the check and the delete can't be separated by another request.
    const removed = await this.db
      .delete(identities)
      .where(and(eq(identities.userId, userId), eq(identities.provider, provider), exists(hasPassword)))
      .returning({ provider: identities.provider });
    return removed.length &gt; 0;
  }
}</code></pre>
<p><code>UsersModule</code>는 그것을 제공하고, <code>UsersRepository</code>로 그것을 내보내기합니다:</p>
<pre data-lang='typescript title="src/users/users.module"'><code>import { Module } from '@nestjs/common';
import { IdentitiesRepository } from './identities.repository.js';
import { MeController } from './me.controller.js';
import { UsersRepository } from './users.repository.js';

@Module({
  controllers: [MeController],
  providers: [UsersRepository, IdentitiesRepository],
  exports: [UsersRepository, IdentitiesRepository],
})
export class UsersModule {}</code></pre>
<p>서비스 체크 암호, 그리고 답변으로 변경된 문장을 회전:</p>
<pre data-lang='typescript title="src/auth/identities.service"'><code>import { ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import type { User } from '../users/user.js';
import { IdentitiesRepository } from '../users/identities.repository.js';
import { CredentialsService } from './credentials.service.js';
import type { GoogleAccount } from './google-id-token.verifier.js';

@Injectable()
export class IdentitiesService {
  constructor(
    private readonly identitiesRepository: IdentitiesRepository,
    private readonly credentialsService: CredentialsService,
  ) {}

  /** Links a Google account to a signed-in user who confirmed their password. */
  async connectGoogle(user: User, password: string, google: GoogleAccount): Promise&lt;void&gt; {
    if (!(await this.credentialsService.verify(user.email, password))) {
      throw new ForbiddenException('Wrong password');
    }
    if (await this.identitiesRepository.link(user.id, 'google', google.subject, google.email)) {
      return;
    }
    // Not linked: the Google account is this user's already (a retry), someone else's,
    // or this user has another one.
    const owner = await this.identitiesRepository.ownerOf('google', google.subject);
    if (owner !== user.id) {
      throw new ConflictException(
        owner ? 'This Google account is connected to another account' : 'Disconnect your other Google account first',
      );
    }
  }

  async disconnectGoogle(userId: string): Promise&lt;void&gt; {
    if (await this.identitiesRepository.unlink(userId, 'google')) {
      return;
    }
    const accounts = await this.identitiesRepository.list(userId);
    if (!accounts.some(({ provider }) =&gt; provider === 'google')) {
      throw new NotFoundException('Google is not connected');
    }
    throw new ConflictException('Google is the only way to sign in to this account');
  }
}</code></pre>
<ul>
<li><strong>삽입 결정.</strong> 두 사용자는 동시에 동일한 Google 계정을 연결하면 먼저 읽는 체크를 통과 할 것입니다. 1 차적인 키는 한 번 삽입을 허용합니다. 거절된 삽입 후에 읽힌 것은 응답을 선택합니다.</li>
<li>잘못된 암호는 403입니다. 401 클라이언트에게 액세스 토큰이 나쁜 것을 말해 사용자를 서명합니다.</li>
<li><strong>숙박에 가입하는 마지막 방법.</strong> 비밀번호 없이 사용자에서 Google을 차단하면 메모를 차단할 수 있습니다. 조건은 <code>DELETE</code>의 일부이므로 아무것도 사이에 변경할 수 없습니다. 그런 사용자는 409을 얻습니다.</li>
</ul>
<p>컨트롤러는 <code>GET /me</code>과 같은 글로벌 인증 가드 뒤에 있습니다.</p>
<pre data-lang='typescript title="src/auth/identities.controller"'><code>import { Body, Controller, Delete, Get, HttpCode, Post } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import { Throttle, minutes } from '@nestjs/throttler';
import type { User } from '../users/user.js';
import { IdentitiesRepository } from '../users/identities.repository.js';
import { connectGoogleSchema, type ConnectGoogleDto } from './auth.schemas.js';
import { GoogleIdTokenVerifier } from './google-id-token.verifier.js';
import { IdentitiesService } from './identities.service.js';

@Controller('me/identities')
export class IdentitiesController {
  constructor(
    private readonly identitiesRepository: IdentitiesRepository,
    private readonly googleIdTokenVerifier: GoogleIdTokenVerifier,
    private readonly identitiesService: IdentitiesService,
  ) {}

  @Get()
  list(@CurrentUser('id') userId: string) {
    return this.identitiesRepository.list(userId);
  }

  // It checks a password, so it's limited like sign-in.
  @Throttle({ default: { limit: 5, ttl: minutes(15) } })
  @Post('google')
  @HttpCode(204)
  async connect(@CurrentUser() user: User, @Body({ schema: connectGoogleSchema }) body: ConnectGoogleDto) {
    const google = await this.googleIdTokenVerifier.verify(body.credential);
    await this.identitiesService.connectGoogle(user, body.password, google);
  }

  @Delete('google')
  @HttpCode(204)
  disconnect(@CurrentUser('id') userId: string) {
    return this.identitiesService.disconnectGoogle(userId);
  }
}</code></pre>
<p><code>AuthModule</code>의 컨트롤러와 새로운 프로바이더 모두 등록:</p>
<pre data-lang='typescript title="src/auth/auth.module"'><code>import { Module } from '@nestjs/common';
import { UsersModule } from '../users/users.module.js';
import { AuthController } from './auth.controller.js';
import { CredentialsService } from './credentials.service.js';
import { DrizzleRefreshTokenStore } from './drizzle-refresh-token.store.js';
import { GoogleAuthController } from './google-auth.controller.js';
import { GoogleIdTokenVerifier } from './google-id-token.verifier.js';
import { GoogleSignInService } from './google-sign-in.service.js';
import { IdentitiesController } from './identities.controller.js';
import { IdentitiesService } from './identities.service.js';
import { JwtAuth } from './jwt-auth.provider.js';

@Module({
  imports: [UsersModule],
  controllers: [AuthController, GoogleAuthController, IdentitiesController],
  providers: [
    JwtAuth,
    CredentialsService,
    DrizzleRefreshTokenStore,
    GoogleIdTokenVerifier,
    GoogleSignInService,
    IdentitiesService,
  ],
})
export class AuthModule {}</code></pre>
<h2 id="add-the-sign-in-with-google-button">Google 버튼으로 로그인을 추가합니다.</h2>
<p>웹에서 Google Identity Services는 버튼이 렌더링되며, 사용자를 로그인하고 ID 토큰으로 함수를 호출합니다. 웹 앱의 최소 페이지는 API로 포스트합니다.</p>
<pre data-lang='html title="web/index.html"'><code>&lt;!doctype html&gt;
&lt;html lang="en"&gt;
  &lt;head&gt;
    &lt;meta charset="utf-8" /&gt;
    &lt;title&gt;Notes: sign in&lt;/title&gt;
    &lt;script src="https://accounts.google.com/gsi/client" async&gt;&lt;/script&gt;
  &lt;/head&gt;
  &lt;body&gt;
    &lt;div id="google-button"&gt;&lt;/div&gt;
    &lt;p id="status"&gt;&lt;/p&gt;
    &lt;script&gt;
      const API_URL = 'http://localhost:3000';
      const GOOGLE_CLIENT_ID = 'YOUR_WEB_CLIENT_ID.apps.googleusercontent.com';
      const status = document.getElementById('status');

      // Google calls this with the ID token, as \`credential\`, once the user picks an account.
      async function signIn({ credential }) {
        const res = await fetch(\`\${API_URL}/auth/google\`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ credential }),
        });
        const body = await res.json();
        if (!res.ok) {
          // 409 with errorCode "link_required": show the password form, then connect Google.
          status.textContent = body.message;
          return;
        }
        // Keep the tokens in memory, and send the access token as a bearer token.
        const me = await fetch(\`\${API_URL}/me\`, { headers: { authorization: \`Bearer \${body.accessToken}\` } });
        status.textContent = \`Signed in as \${(await me.json()).email}\`;
      }

      window.onload = () =&gt; {
        google.accounts.id.initialize({ client_id: GOOGLE_CLIENT_ID, callback: signIn });
        google.accounts.id.renderButton(document.getElementById('google-button'), { theme: 'outline', size: 'large' });
      };
    &lt;/script&gt;
  &lt;/body&gt;
&lt;/html&gt;</code></pre>
<p>페이지는 웹 앱에 속하며, 자체 소스: API의 <a href="#/tutorials/rest-api-jwt-authentication#set-security-headers-and-cors">보안 헤더</a>는 API의 자체 스크립트만 허용하고, Google의 스크립트와 팝업은 없습니다. Google 클라이언트 목록의 근원에, 어떤 정적 파일 서버와 더불어 구부리십시오:</p>
<pre data-lang="bash"><code>$ python3 -m http.server 5173 -d web</code></pre>
<p>API는 <code>CORS_ORIGINS</code>에서만 브라우저 요청을 수락하므로 <code>.env</code>에 그 기원을 추가하십시오.</p>
<pre data-lang="bash"><code>CORS_ORIGINS=http://localhost:5173</code></pre>
<h2 id="try-it">그것을 시도한다.</h2>
<p>애플리케이션을 시작:</p>
<pre data-lang="bash"><code>$ npm run start</code></pre>
<p>이 세션의 ID 토큰은 테스트가 수행하는 작은 스크립트에 의해 축소되었습니다. <code>GOOGLE_JWKS_URL</code>이 점등 한 로컬 포트에서 키 세트를 제공했으며 Google의 주장과 토큰을 서명했습니다. 그 중 일부는 목적에 틀렸다. 실제 클라이언트로, 버튼의 콜백에 <code>credential</code>를 로그. 첫 번째 서명에서 API의 토큰과 계정과 답변을 생성합니다 (이와 아래 단축) :</p>
<pre data-lang="bash"><code>$ ADA_ID_TOKEN=eyJhbGciOiJSUzI1NiIs...
$ curl localhost:3000/auth/google --json "{\\"credential\\":\\"$ADA_ID_TOKEN\\"}"
{"accessToken":"eyJhbGciOiJIUzI1NiIs...","refreshToken":"0-dGAu7qrLSPwU-J...","expiresIn":900}</code></pre>
<p>액세스 토큰은 암호 서명인과 같은 작동합니다. 계정에는 암호가 없으며 Google은 그것을 차단할 수 없습니다.</p>
<pre data-lang="bash"><code>$ ADA="Authorization: Bearer eyJhbGciOiJIUzI1NiIs..."
$ curl localhost:3000/notes -H "$ADA" --json '{"title":"Signed in with Google"}'
{"id":"b17693fc-a303-4e64-9367-76fa453ad921","ownerId":"8fe2d2a6-8f15-4398-8356-e6360603446d","title":"Signed in with Google","body":"","createdAt":"2026-11-23T18:50:09.352Z","updatedAt":"2026-11-23T18:50:09.352Z"}
$ curl localhost:3000/me/identities -H "$ADA"
[{"provider":"google","email":"ada@gmail.com","createdAt":"2026-11-23T18:50:09.289Z"}]
$ curl localhost:3000/auth/token --json '{"email":"ada@gmail.com","password":"correct horse battery"}'
{"message":"Invalid email or password","error":"Unauthorized","statusCode":401}
$ curl -X DELETE localhost:3000/me/identities/google -H "$ADA"
{"message":"Google is the only way to sign in to this account","error":"Conflict","statusCode":409}</code></pre>
<p>Bob은 비밀번호로 서명했습니다. 그의 첫 번째 Google Sign-in, 같은 주소와 함께, 그의 계정에 연결되지 않습니다. 암호로 서명 한 후, 그는 Google을 연결하고 그 다음에서 그에 서명합니다.</p>
<pre data-lang="bash"><code>$ BOB_ID_TOKEN=eyJhbGciOiJSUzI1NiIs...
$ curl -i localhost:3000/auth/google --json "{\\"credential\\":\\"$BOB_ID_TOKEN\\"}"
HTTP/1.1 409 Conflict
{"message":"An account with this email exists: sign in with its password, then connect Google","error":"Conflict","statusCode":409,"errorCode":"link_required"}
$ BOB="Authorization: Bearer eyJhbGciOiJIUzI1NiIs..."
$ curl localhost:3000/me/identities/google -H "$BOB" --json "{\\"credential\\":\\"$BOB_ID_TOKEN\\",\\"password\\":\\"wrong\\"}"
{"message":"Wrong password","error":"Forbidden","statusCode":403}
$ curl -i localhost:3000/me/identities/google -H "$BOB" --json "{\\"credential\\":\\"$BOB_ID_TOKEN\\",\\"password\\":\\"correct horse battery\\"}"
HTTP/1.1 204 No Content
$ curl localhost:3000/auth/google --json "{\\"credential\\":\\"$BOB_ID_TOKEN\\"}"
{"accessToken":"eyJhbGciOiJIUzI1NiIs...","refreshToken":"i0yexhWtKTqHsjxJ...","expiresIn":900}</code></pre>
<p>다른 클라이언트에게 발행 된 토큰은 위조 된 것, Google 주소와 하나가 확인되지 않았습니다.</p>
<pre data-lang="bash"><code>$ curl localhost:3000/auth/google --json "{\\"credential\\":\\"$OTHER_CLIENTS_ID_TOKEN\\"}"
{"message":"Invalid Google ID token: unexpected audience","error":"Unauthorized","statusCode":401}
$ curl localhost:3000/auth/google --json "{\\"credential\\":\\"$FORGED_ID_TOKEN\\"}"
{"message":"Invalid Google ID token: invalid signature","error":"Unauthorized","statusCode":401}
$ curl localhost:3000/auth/google --json "{\\"credential\\":\\"$UNVERIFIED_EMAIL_ID_TOKEN\\"}"
{"message":"Google has not verified the email address of this account","error":"Forbidden","statusCode":403}</code></pre>
<p>기본적으로 <code>GOOGLE_JWKS_URL</code>, Google의 실제 키 세트로 재시작하면 API는 대기중인 토큰을 거부합니다. 즉, 키 Google이 존재하지 않는 이름을 붙입니다.</p>
<pre data-lang="bash"><code>$ curl localhost:3000/auth/google --json "{\\"credential\\":\\"$ADA_ID_TOKEN\\"}"
{"message":"Invalid Google ID token: no matching key","error":"Unauthorized","statusCode":401}</code></pre>
<p>흠뻑 빠질 수없는 키 세트로, 아무것도 듣지 않는 포트에 <code>GOOGLE_JWKS_URL</code>이, 대답은 503입니다 :</p>
<pre data-lang="bash"><code>$ curl localhost:3000/auth/google --json "{\\"credential\\":\\"$ADA_ID_TOKEN\\"}"
{"message":"Google sign-in is unavailable","error":"Service Unavailable","statusCode":503}</code></pre>
<p>API는 같은 시간에 이유를 기록합니다.</p>
<pre data-lang="bash"><code>ERROR [GoogleIdTokenVerifier] Google ID token verification failed
ERROR [GoogleIdTokenVerifier] Error: JWKS http://127.0.0.1:3359/certs is unavailable: fetch failed</code></pre>
<h2 id="test-it">테스트</h2>
<p>테스트는 Google의 경우 스탠드: 그들은 RSA 키 쌍을 생성, 로컬 HTTP 서버에서 JWKS로 대중 반을 봉사, Google의 발행인과 ID 토큰을 서명하고 <code>@nestjs/authentication</code>에서 <code>JwtSigner</code>을 사용하여 주장. 이 애플리케이션은 그 키 세트에 대한 실제 베터를 실행; <code>JwksClient</code>는 루프백 주소에서만 일반 <code>http</code>을 허용한다. PGlite 테스트가 너무 필요하면 테스트 환경에 설정 추가 :</p>
<pre data-lang='typescript title="vitest.config.e2e.ts"'><code>// ...
    env: {
      DATABASE_URL: 'postgres://unused-in-tests',
      JWT_SECRET: 'test-only-jwt-secret-of-at-least-32-bytes',
      GOOGLE_CLIENT_IDS: 'web-client.apps.googleusercontent.com,mobile-client.apps.googleusercontent.com',
      // The key set test/google-login.e2e-spec.ts serves.
      GOOGLE_JWKS_URL: 'http://127.0.0.1:3351/certs',
    },
// ...</code></pre>
<p>레이스는 실제 PostgreSQL 서버와 풀을 필요로, 전자 상거래 튜토리얼에서: <a href="#/tutorials/ecommerce-backend#test-it">↗ e-commerce tutorial</a></p>
<pre data-lang='typescript title="test/google-login.e2e-spec"'><code>import { generateKeyPairSync, type KeyObject } from 'node:crypto';
import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';
import { JwtSigner, PasswordHasher } from '@nestjs/authentication';
import { getDrizzleToken } from '@nestjs/drizzle';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { Test } from '@nestjs/testing';
import { eq, sql } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { Pool } from 'pg';
import { AppModule } from '../src/app.module.js';
import { identities, users } from '../src/database/schema.js';

// A real PostgreSQL with a pool, so concurrent sign-ins really race.
const url = process.env.TEST_DATABASE_URL;

// Stands in for Google: a key pair, and its public half served as a JWKS.
const google = generateKeyPairSync('rsa', { modulusLength: 2048 });
const KID = 'test-key';

/** An ID token shaped like Google's, signed with the test key unless \`key\` says otherwise. */
function idToken(
  claims: { sub: string; email?: string; email_verified?: boolean },
  { key = google.privateKey as KeyObject, issuer = 'https://accounts.google.com', audience = 'web-client.apps.googleusercontent.com', now = Date.now } = {},
) {
  return new JwtSigner({ key, kid: KID, issuer, audience, ttl: '1h', now }).sign({ email_verified: true, ...claims });
}

describe.skipIf(!url)('Google login (e2e)', () =&gt; {
  const pool = new Pool({ connectionString: url, max: 20 });
  const db = drizzle({ client: pool });
  const jwks = createServer((_req, res) =&gt; {
    const jwk = google.publicKey.export({ format: 'jwk' });
    res.setHeader('content-type', 'application/json');
    res.end(JSON.stringify({ keys: [{ ...jwk, kid: KID, alg: 'RS256', use: 'sig' }] }));
  });
  let app: NestNodeApplication;

  beforeAll(async () =&gt; {
    await new Promise&lt;void&gt;((resolve) =&gt; jwks.listen(3351, '127.0.0.1', resolve));
    await migrate(db, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
    await db.execute(sql\`TRUNCATE users, identities, refresh_tokens CASCADE\`);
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

  afterAll(async () =&gt; {
    await app.close(); // closes the pool too
    jwks.close();
  });

  let clients = 0;
  // Each request from an address of its own: sign-in and sign-up are rate-limited per IP address.
  const from = () =&gt; \`10.0.0.\${++clients}\`;

  const signInWithGoogle = (credential: string) =&gt;
    app.inject({ method: 'POST', url: '/auth/google', payload: { credential }, remoteAddress: from() });

  /** The user that a sign-in's access token belongs to. */
  async function me(signIn: { json&lt;T&gt;(): T }) {
    const { accessToken } = signIn.json&lt;{ accessToken: string }&gt;();
    const res = await app.inject({ method: 'GET', url: '/me', headers: { authorization: \`Bearer \${accessToken}\` } });
    return res.json&lt;{ id: string; email: string }&gt;();
  }

  it('signs a new Google user up, then back in', async () =&gt; {
    const first = await signInWithGoogle(idToken({ sub: 'google-ada', email: 'Ada@gmail.com' }));
    expect(first.statusCode).toBe(200);
    const ada = await me(first);
    expect(ada.email).toBe('ada@gmail.com');

    // The other documented issuer, and another of the API's client IDs, work too.
    const again = await signInWithGoogle(
      idToken({ sub: 'google-ada' }, { issuer: 'accounts.google.com', audience: 'mobile-client.apps.googleusercontent.com' }),
    );
    expect(await me(again)).toEqual(ada);
  });

  it('refuses ID tokens that are not for this API', async () =&gt; {
    const tokens = {
      'unexpected audience': idToken({ sub: 'google-eve' }, { audience: 'someone-elses.apps.googleusercontent.com' }),
      'unexpected issuer': idToken({ sub: 'google-eve' }, { issuer: 'https://accounts.example.com' }),
      'token expired': idToken({ sub: 'google-eve' }, { now: () =&gt; Date.now() - 2 * 60 * 60 * 1000 }),
      'invalid signature': idToken({ sub: 'google-eve' }, { key: generateKeyPairSync('rsa', { modulusLength: 2048 }).privateKey }),
    };
    for (const [reason, token] of Object.entries(tokens)) {
      const res = await signInWithGoogle(token);
      expect(res.json()).toMatchObject({ statusCode: 401, message: \`Invalid Google ID token: \${reason}\` });
    }
    const unverified = idToken({ sub: 'google-eve', email: 'mallory@example.com', email_verified: false });
    expect((await signInWithGoogle(unverified)).statusCode).toBe(403);
  });

  /** Signs up with a password, and returns the headers that authenticate as the new user. */
  async function signUp(email: string) {
    const res = await app.inject({
      method: 'POST',
      url: '/auth/sign-up',
      payload: { email, password: 'correct horse battery' },
      remoteAddress: from(),
    });
    return { authorization: \`Bearer \${res.json&lt;{ accessToken: string }&gt;().accessToken}\` };
  }

  it('never links a Google account to a password account by email', async () =&gt; {
    const headers = await signUp('bob@gmail.com');
    const credential = idToken({ sub: 'google-bob', email: 'bob@gmail.com' });

    const refused = await signInWithGoogle(credential);
    expect(refused.json()).toMatchObject({ statusCode: 409, errorCode: 'link_required' });

    const connect = (as: Record&lt;string, string&gt;, token: string, password = 'correct horse battery') =&gt;
      app.inject({ method: 'POST', url: '/me/identities/google', headers: as, payload: { credential: token, password }, remoteAddress: from() });
    expect((await connect(headers, credential, 'a wrong guess')).statusCode).toBe(403);
    expect((await connect(headers, credential)).statusCode).toBe(204);
    expect((await connect(headers, credential)).statusCode).toBe(204); // a retry
    expect((await me(await signInWithGoogle(credential))).email).toBe('bob@gmail.com');

    // Bob's Google account is his, and he has one already.
    const taken = await connect(await signUp('dan@gmail.com'), credential);
    expect(taken.json().message).toBe('This Google account is connected to another account');
    const second = await connect(headers, idToken({ sub: 'google-bob-2' }));
    expect(second.json().message).toBe('Disconnect your other Google account first');

    // Bob has a password, so Google can go, once. Ada has nothing else.
    const disconnect = (as: Record&lt;string, string&gt;) =&gt; app.inject({ method: 'DELETE', url: '/me/identities/google', headers: as });
    expect((await disconnect(headers)).statusCode).toBe(204);
    expect((await disconnect(headers)).statusCode).toBe(404);
    const ada = await signInWithGoogle(idToken({ sub: 'google-ada' }));
    const asAda = { authorization: \`Bearer \${ada.json&lt;{ accessToken: string }&gt;().accessToken}\` };
    expect((await disconnect(asAda)).statusCode).toBe(409);
  });

  it('refuses a password sign-in to an account created with Google', async () =&gt; {
    const signIn = (email: string) =&gt;
      app.inject({ method: 'POST', url: '/auth/token', payload: { email, password: 'any password at all' }, remoteAddress: from() });
    const created = await signIn('ada@gmail.com');
    expect(created.statusCode).toBe(401);
    expect(created.json()).toEqual((await signIn('nobody@gmail.com')).json());
  });

  it('creates one user when the same Google account signs in twice at once', async () =&gt; {
    const credential = idToken({ sub: 'google-carol', email: 'carol@gmail.com' });
    // Opens the pool's connections first, or the first request finishes while the others wait for theirs.
    await Promise.all(Array.from({ length: 10 }, () =&gt; pool.query('SELECT 1')));

    const results = await Promise.all(Array.from({ length: 10 }, () =&gt; signInWithGoogle(credential)));

    expect(results.map((res) =&gt; res.statusCode)).toEqual(Array(10).fill(200));
    const ids = new Set((await Promise.all(results.map(me))).map(({ id }) =&gt; id));
    expect(ids.size).toBe(1);
    expect(await db.$count(users, eq(users.email, 'carol@gmail.com'))).toBe(1);
    expect(await db.$count(identities, eq(identities.subject, 'google-carol'))).toBe(1);
  });
});</code></pre>
<p>레이스 테스트는 처음에 풀의 연결을 엽니다. 그 외에, 첫 번째 요청은 하나의 개방 연결과 다른 사람 전에 마무리가 연결되었으므로 아무런 레이스가 없습니다. <code>signIn()</code>에서 두 번째로 제거 된 테스트. 그것으로, 모든 10 발견 아니 정체성, 그리고 제거 그 읽는 것은 그 중 9 대답 409.</p>
<p>테스트 데이터베이스를 한 번 작성한 다음 다른 후 테스트 파일을 실행하고, 두 개가 동일한 데이터베이스의 truncate 테이블을 truncate :</p>
<pre data-lang="bash"><code>$ docker exec notes-db psql -U postgres -c "CREATE DATABASE notes_test"
$ TEST_DATABASE_URL=postgres://postgres:notes@localhost:5432/notes_test npm run test:e2e -- --no-file-parallelism

 Test Files  3 passed (3)
      Tests  13 passed (13)</code></pre>
<h2 id="production-checklist">생산 체크리스트</h2>
<p>JWT 튜토리얼의 체크리스트에 모두 적용됩니다. Google Sign-in의 경우: <a href="#/tutorials/rest-api-jwt-authentication#production-checklist">↗ checklist</a></p>
<ul>
<li><code>GOOGLE_CLIENT_IDS</code>의 자체 생산 클라이언트 ID 및 Google 클라이언트 및 <code>CORS_ORIGINS</code>에서 <code>https://</code>와 함께 생산 원산지 만 나열하십시오.</li>
<li>HTTPS에 API 도달 <code>www.googleapis.com</code>하자. 키는 10 분 동안 캐시되고, 마지막 하나는 새로 고침이 실패 할 때 서빙을 유지; 전혀 전혀, 경로 답변 503.</li>
<li>시작 전에 암호 재설정을 추가, 그래서 주소의 소유자 다른 다른 사람과 서명 계정 백업을 취할 수, 그리고 구글 사용자는 암호를 추가 할 수 있습니다. 비밀번호 재설정을 참조하십시오. <a href="#/security/authentication#reset-forgotten-passwords">↗ Reset forgotten passwords</a></li>
<li>프로젝트의 <strong>API Keys</strong> 페이지에서 자체 관찰 키 쌍을 생산하십시오. <code>OBSERVE_APP_KEY</code> 및 <code>OBSERVE_APP_SECRET</code> 플랫폼의 환경 : <code>start:prod</code>는 <code>.env</code>을로드하지 않습니다. 그런 다음 경로의 실패를 볼 수 있습니다. 클라이언트 ID 토큰에 대한 Google을 요청하는 모바일 릴리스는 <code>POST /auth/google</code>의 401s로 표시되지 않으며 <a href="#/observability/overview">NestJS Observe</a>는 실패율과 경로 당 요청을 기록하므로 상승이 눈에 보입니다.</li>
</ul>
<h2 id="whats-next">다음의 설명입니다.</h2>
<ul>
<li>비례를 가진 ID 토큰을 다시 재생할 때, Google ID 토큰을 설명합니다. <a href="#/tutorials/google-login#verify-a-google-id-token">↗ Verify a Google ID token</a></li>
<li>Google Workspace 계정만 해보자: 토큰은 <code>hd</code>로 도메인을 수행하며, <code>verify()</code>는 다른 청구로 반환합니다.</li>
<li>Google에서 서버 렌더링 웹 앱을 서명하고 세션 쿠키를 통해: "Google과 로그인"을 추가하십시오. <a href="#/security/authentication#add-sign-in-with-google">↗ Add "Sign in with Google"</a></li>
<li>이메일 주소로 로그인: 이메일 주소를 확인. <a href="#/security/authentication#verify-email-addresses">↗ Verify email addresses</a></li>
<li>표시 및 생산 실패를 참조하십시오 : <a href="#/observability/overview">Observability</a>.</li>
</ul>
`,
  en: `<p>Add Sign in with Google to a Node.js API in TypeScript with NestJS: verify Google ID tokens, link accounts safely, and issue the API's own JWTs.</p>
<p>The notes API of <a href="#/tutorials/rest-api-jwt-authentication">Build a REST API with JWT authentication</a> signs users in with a password. This tutorial adds Google: the web or mobile app gets an <strong>ID token</strong> from Google's sign-in library, and the API verifies it and answers with the same access and refresh tokens as a password sign-in. Verifying is the easy part. The hard part is deciding which account a Google sign-in belongs to.</p>
<p>By the end, the API will:</p>
<ul>
<li>Verify Google ID tokens with <code>JwtVerifier</code> from <a href="#/security/authentication"><code>@nestjs/authentication</code></a>: the signature against Google's published keys, the issuer, the audience and the expiry.</li>
<li>Create an account on a first sign-in, found again by Google's id for the account, never by its email.</li>
<li>Never hand a password account to whoever signs in with Google with its address, and let its owner connect Google instead.</li>
<li>Never disconnect the last way to sign in to an account.</li>
<li>Prove, against PostgreSQL and a stand-in for Google, that ten concurrent first sign-ins create one account.</li>
</ul>
<p>These are the endpoints this tutorial adds:</p>
<table>
<thead>
<tr>
<th>Endpoint</th>
<th>Section</th>
</tr>
</thead>
<tbody><tr>
<td><code>POST /auth/google</code></td>
<td><a href="#/tutorials/google-login#sign-in-with-a-google-id-token">Sign in with a Google ID token</a></td>
</tr>
<tr>
<td><code>GET /me/identities</code>, <code>POST /me/identities/google</code>, <code>DELETE /me/identities/google</code></td>
<td><a href="#/tutorials/google-login#connect-google-to-an-existing-account">Connect Google to an existing account</a></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Hint</strong> The finished application is on GitHub as <a href="https://github.com/nestjs/example-google-login">nestjs/example-google-login</a>, with its tests and a CI workflow.</p>
</blockquote>
<h2 id="start-from-the-notes-api">Start from the notes API</h2>
<p>This tutorial continues the JWT tutorial's finished application, notes included: they're what users sign in to. If you built it, keep working in that project and its database. Otherwise, create the project with the JWT tutorial's packages:</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new notes-api --minimal
$ cd notes-api
$ npm uninstall @nestjs/platform-express @types/express
$ npm i --save @nestjs/platform-node zod @nestjs/config @nestjs/drizzle drizzle-orm@rc pg @nestjs/authentication @nestjs/throttler @nestjs/swagger @nestjs/terminus
$ npm i --save-dev drizzle-kit@rc @types/pg @nestjs/testing vitest vite @electric-sql/pglite</code></pre>
<p>Then take these from the <a href="#/tutorials/rest-api-jwt-authentication">finished JWT tutorial</a>, as they are:</p>
<ul>
<li>all of <code>src/</code> (<code>src/notes/</code> included) and all of <code>test/</code></li>
<li>the <code>drizzle/</code> folder with its two migrations, <code>drizzle.config.ts</code> and <code>vitest.config.e2e.ts</code></li>
<li>the <code>test:e2e</code> script in <code>package.json</code>, and <code>.env</code> with its <code>DATABASE_URL</code> and <code>JWT_SECRET</code>, for the JWT tutorial's PostgreSQL container</li>
</ul>
<p>Keep the migrations: this tutorial adds a third one to the same database. On a new database, apply them first. If <code>drizzle-kit</code> answers that a <code>snapshot.json</code> "is not of the latest version", the migrations were generated by an older release candidate of it: <code>drizzle-kit up</code> upgrades them.</p>
<pre data-lang="bash"><code>$ npx drizzle-kit up
$ npx drizzle-kit migrate</code></pre>
<h2 id="how-google-sign-in-works-for-an-api">How Google sign-in works for an API</h2>
<p>Google's libraries sign the user in on the client: <a href="https://developers.google.com/identity/gsi/web/guides/overview">Google Identity Services</a> on the web, <a href="https://developer.android.com/identity/sign-in/credential-manager-siwg">Credential Manager</a> on Android, Google Sign-In on iOS. They hand it an ID token: a JWT signed by Google that names the Google account (<code>sub</code>), its email, whether Google verified it (<code>email_verified</code>), and the OAuth client it was issued to (<code>aud</code>). The client sends it to the API once, then uses the API's tokens. The API only fetches Google's public keys, and needs no client secret.</p>
<blockquote>
<p><strong>Hint</strong> A server-rendered web app that keeps users in a session cookie is better served by the authentication chapter's <a href="#/security/authentication#add-sign-in-with-google">redirect flow</a>, where the browser goes to Google and back. It always signs in through a session, which is why this bearer-token API doesn't use it.</p>
</blockquote>
<h2 id="set-up-a-google-oauth-client">Set up a Google OAuth client</h2>
<p>The ID tokens are issued to an OAuth client of yours, in the <a href="https://console.cloud.google.com/">Google Cloud console</a>:</p>
<ol>
<li>In <strong>Google Auth Platform</strong>, fill in the <strong>Branding</strong> page: the app's name, a support email, your home page and privacy policy.</li>
<li>On the <strong>Clients</strong> page, create a client of type <strong>Web application</strong>.</li>
<li>Under <strong>Authorized JavaScript origins</strong>, add the origins of the web app that shows the button, such as <code>https://app.example.com</code>. For local development, add both <code>http://localhost</code> and <code>http://localhost:5173</code>, with your web app's port. The button calls back in JavaScript, so it needs no redirect URI.</li>
<li>Copy the client ID, which ends in <code>.apps.googleusercontent.com</code>. The API doesn't need the secret.</li>
</ol>
<p>Mobile apps get clients of their own in the same project, as Google's guide for each platform describes. Android's Credential Manager requests tokens for the <strong>web</strong> client ID (<code>setServerClientId()</code>), so they name the web client as their audience. List any other client ID your apps' tokens are issued to next to the web one.</p>
<blockquote>
<p><strong>Warning</strong> This tutorial was written and tested without a real Google sign-in. Every ID token below was signed by a stand-in for Google, with Google's claims, as in the <a href="#/tutorials/google-login#test-it">tests</a>. The console steps follow Google's documentation at the time of writing. The verifier also ran against Google's real key set, which refused the stand-in's tokens.</p>
</blockquote>
<p>The client IDs go in <code>.env</code>, comma-separated:</p>
<pre data-lang="bash"><code># Every OAuth client whose ID tokens the API accepts: the web client, then any mobile ones.
GOOGLE_CLIENT_IDS=1234567890-web.apps.googleusercontent.com</code></pre>
<p>The configuration schema requires at least one, so a missing ID stops the application at startup. The URL of Google's keys has a default, which only the tests change:</p>
<pre data-lang='typescript title="src/config.ts"'><code>// ...
export const envSchema = z.object({
  // ...
  // The OAuth client IDs whose Google ID tokens the API accepts, comma-separated.
  GOOGLE_CLIENT_IDS: z
    .string()
    .transform((value) =&gt; value.split(',').map((id) =&gt; id.trim()).filter(Boolean))
    .pipe(z.array(z.string()).min(1)),
  // Google's signing keys. The tests serve their own.
  GOOGLE_JWKS_URL: z.url().default('https://www.googleapis.com/oauth2/v3/certs'),
});
// ...</code></pre>
<h2 id="store-identities-not-emails">Store identities, not emails</h2>
<p>Google identifies an account by its <code>sub</code> claim, which it never reuses. An account's email can change, and an address can later belong to another Google account. So the link between a Google account and a user is a row of its own, keyed by the provider and its id for the account. A user created by Google has no password:</p>
<pre data-lang='typescript title="src/database/schema.ts"'><code>import { boolean, index, jsonb, pgTable, primaryKey, text, timestamp, unique, uuid } from 'drizzle-orm/pg-core';

const at = (name: string) =&gt; timestamp(name, { withTimezone: true, mode: 'date' });

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: text('email').notNull().unique(),
  // Null for an account created by signing in with Google.
  passwordHash: text('password_hash'),
  createdAt: at('created_at').notNull().defaultNow(),
});

// The accounts at other providers that sign a user in, found by the provider's id for them.
export const identities = pgTable(
  'identities',
  {
    provider: text('provider').notNull(),
    // Google's \`sub\`: stable for the life of the Google account, unlike its email.
    subject: text('subject').notNull(),
    userId: uuid('user_id')
      .notNull()
      .references(() =&gt; users.id, { onDelete: 'cascade' }),
    // The address the provider reported, for display only.
    email: text('email'),
    createdAt: at('created_at').notNull().defaultNow(),
  },
  (table) =&gt; [
    // One user per provider account: two first sign-ins can't create two users.
    primaryKey({ columns: [table.provider, table.subject] }),
    // One account per provider for each user.
    unique('identities_user_id_provider_key').on(table.userId, table.provider),
  ],
);

// ...
export type Note = typeof notes.$inferSelect;
export type Identity = typeof identities.$inferSelect;</code></pre>
<p>The primary key means PostgreSQL never lets one Google account sign in two users, whatever the code does. The unique constraint gives each user at most one Google account, so <code>DELETE /me/identities/google</code> names one link. The email in <code>identities</code> only shows the user which account is connected; nothing is looked up by it.</p>
<p>Generate the migration, and apply it. It makes <code>password_hash</code> nullable and creates the table; existing users keep their passwords:</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --name=identities
$ npx drizzle-kit migrate</code></pre>
<p>The users repository finds a user by an identity, and creates a Google user with their identity in one transaction:</p>
<pre data-lang='typescript title="src/users/users.repository"'><code>import { and, eq } from 'drizzle-orm';
import { identities, users } from '../database/schema.js';
// ...

  /** For password sign-in only. \`passwordHash\` is null for an account created with Google. */
  async findCredentials(email: string): Promise&lt;{ user: User; passwordHash: string | null } | null&gt; {
    // ...
  }

  /** The user that a provider's account signs in. */
  async findByIdentity(provider: string, subject: string): Promise&lt;User | null&gt; {
    const [user] = await this.db
      .select(columns)
      .from(identities)
      .innerJoin(users, eq(users.id, identities.userId))
      .where(and(eq(identities.provider, provider), eq(identities.subject, subject)));
    return user ?? null;
  }

  /** A new user without a password, linked to a provider's account, or \`null\` when the email is taken. */
  createWithIdentity(email: string, provider: string, subject: string): Promise&lt;User | null&gt; {
    return this.db.transaction(async (tx) =&gt; {
      // A concurrent insert of the same email makes this wait for its transaction,
      // and then insert nothing if that one committed.
      const [user] = await tx
        .insert(users)
        .values({ email: normalize(email) })
        .onConflictDoNothing({ target: users.email })
        .returning(columns);
      if (!user) {
        return null;
      }
      await tx.insert(identities).values({ provider, subject, userId: user.id, email });
      return user;
    });
  }</code></pre>
<p>On a taken email, <code>ON CONFLICT DO NOTHING</code> returns no row and the caller decides what it means. A unique violation would abort the transaction instead, and answer 500.</p>
<p>A user without a password must never sign in with one. <code>PasswordHasher.verify()</code> already handles a missing hash: it checks a dummy one and answers <code>false</code>, as for an unknown email. <code>CredentialsService.verify()</code> only needs the check TypeScript now asks for:</p>
<pre data-lang='typescript title="src/auth/credentials.service"'><code>  async verify(email: string, password: string): Promise&lt;User | null&gt; {
    const found = await this.usersRepository.findCredentials(email);
    // With no account, verify() checks a dummy hash, so the response
    // time doesn't reveal which emails are registered.
    // The same goes for an account created with Google, which has no password.
    const valid = await this.passwordHasher.verify(password, found?.passwordHash);
    if (!valid || !found?.passwordHash) {
      return null;
    }
    // ...
  }</code></pre>
<p>A password sign-in to a Google account gets the same 401, in the same time, as one for an address nobody registered.</p>
<h2 id="verify-a-google-id-token">Verify a Google ID token</h2>
<p>Google publishes its signing keys as a JSON Web Key Set (JWKS). <code>JwksClient</code> fetches and caches it, and refetches it when a token names a key it doesn't know (Google rotates its keys). <code>JwtVerifier</code> checks the signature against it, along with the issuer, audience and expiry. It's the verifier <code>JwtBearerProvider</code> uses for another issuer's tokens (see <a href="#/security/authentication#issue-tokens-to-the-mobile-app">Issue tokens to the mobile app</a>):</p>
<pre data-lang='typescript title="src/auth/google-id-token.verifier"'><code>import { Injectable, Logger, ServiceUnavailableException, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwksClient, JwtError, JwtVerifier } from '@nestjs/authentication';
import type { Env } from '../config.js';

/** What the API takes from a verified Google ID token. */
export interface GoogleAccount {
  /** Google's id for the account: stable, never reused. */
  subject: string;
  email?: string;
  /** Whether Google verified that the account owns \`email\`. */
  emailVerified: boolean;
}

// Google documents both values of \`iss\` for its ID tokens.
const GOOGLE_ISSUERS = ['https://accounts.google.com', 'accounts.google.com'];

@Injectable()
export class GoogleIdTokenVerifier {
  private readonly logger = new Logger(GoogleIdTokenVerifier.name);
  private readonly verifier: JwtVerifier;

  constructor(config: ConfigService&lt;Env, true&gt;) {
    this.verifier = new JwtVerifier({
      jwks: new JwksClient(config.get('GOOGLE_JWKS_URL', { infer: true })),
      // A token must name one of them.
      issuer: GOOGLE_ISSUERS,
      // Tokens issued to any other client of Google's are refused.
      audience: config.get('GOOGLE_CLIENT_IDS', { infer: true }),
      required: ['exp', 'sub'],
      // Google's clock and this server's are never quite the same.
      clockTolerance: '30s',
    });
  }

  async verify(idToken: string): Promise&lt;GoogleAccount&gt; {
    try {
      const claims = await this.verifier.verify(idToken);
      return {
        subject: claims.sub!,
        email: typeof claims.email === 'string' ? claims.email : undefined,
        emailVerified: claims.email_verified === true,
      };
    } catch (error) {
      if (error instanceof JwtError) {
        throw new UnauthorizedException(\`Invalid Google ID token: \${error.message}\`);
      }
      // Google's keys couldn't be fetched: not the client's fault, and worth retrying.
      this.logger.error('Google ID token verification failed', error);
      throw new ServiceUnavailableException('Google sign-in is unavailable');
    }
  }
}</code></pre>
<ul>
<li><strong>The audience is your client IDs.</strong> Google signs every application's ID tokens with the same keys. Without the check, a token a user's browser gave another site would sign them in here, which is why <code>JwtVerifier</code> refuses a <code>jwks</code> without an <code>audience</code>.</li>
<li><strong>Both of Google's issuers.</strong> Google documents both <code>https://accounts.google.com</code> and <code>accounts.google.com</code> as an ID token's <code>iss</code>. The <code>issuer</code> option takes a list of the values it accepts (in <code>@nestjs/authentication</code> 0.1.8 and later), and a token naming any other issuer is refused.</li>
<li><strong>A bad token is a 401, an outage a 503.</strong> A <code>JwtError</code> says why a token failed. When Google's keys can't be fetched, the client should retry later, not sign the user out.</li>
</ul>
<blockquote>
<p><strong>Hint</strong> An ID token is valid for about an hour, and whoever copies one can exchange it here until then. Google's libraries put a <code>nonce</code> of yours in the token (the <code>nonce</code> option of the web <code>initialize()</code> call, <code>setNonce()</code> on Android). An API that issues a random nonce per sign-in and accepts each once stops replays; <code>verify()</code> returns every claim, so the check is a comparison of <code>claims.nonce</code>. It needs an endpoint and a table of its own, so this tutorial leaves it out.</p>
</blockquote>
<h2 id="sign-in-with-a-google-id-token">Sign in with a Google ID token</h2>
<p>A verified token leads to one of three cases: the Google account is linked to a user already, it isn't and its address is free, or it isn't and the address belongs to an account:</p>
<pre data-lang='typescript title="src/auth/google-sign-in.service"'><code>import { ConflictException, ForbiddenException, Injectable } from '@nestjs/common';
import type { User } from '../users/user.js';
import { UsersRepository } from '../users/users.repository.js';
import type { GoogleAccount } from './google-id-token.verifier.js';

@Injectable()
export class GoogleSignInService {
  constructor(private readonly usersRepository: UsersRepository) {}

  /** The user a Google account signs in, created on its first sign-in. */
  async signIn(google: GoogleAccount): Promise&lt;User&gt; {
    const linked = await this.usersRepository.findByIdentity('google', google.subject);
    if (linked) {
      return linked;
    }
    // A first sign-in. The email becomes the account's, so it must be one Google verified.
    if (!google.email || !google.emailVerified) {
      throw new ForbiddenException('Google has not verified the email address of this account');
    }
    const created = await this.usersRepository.createWithIdentity(google.email, 'google', google.subject);
    if (created) {
      return created;
    }
    // The email is taken. A concurrent first sign-in with this Google account may have
    // just taken it, and then that user is this one.
    const raced = await this.usersRepository.findByIdentity('google', google.subject);
    if (raced) {
      return raced;
    }
    // Someone signed up with this email and a password. Linking now would let them in too.
    throw new ConflictException({
      message: 'An account with this email exists: sign in with its password, then connect Google',
      error: 'Conflict',
      statusCode: 409,
      errorCode: 'link_required',
    });
  }
}</code></pre>
<p>A returning Google account signs in to its user whatever its email says now. A first sign-in creates a user only with an address Google verified; an unverified one could be someone else's, so it gets a 403.</p>
<h3 id="prevent-account-pre-hijacking">Prevent account pre-hijacking</h3>
<p>Linking by address hands accounts to attackers here, because the JWT tutorial never checks that users own the address they sign up with. Someone signs up first with <code>ada@gmail.com</code> and a password of their choosing. When Ada later signs in with Google, she'd land in that account, keep her notes in it, and the attacker would still have the password. This is account pre-hijacking.</p>
<p>So that sign-in gets a 409 with <code>errorCode</code> set to <code>link_required</code>: the client asks the user to sign in with their password, then connect Google. The answer reveals that the address has an account, but only to someone Google verified it for. If the owner never set that password, someone else did, and a <a href="#/security/authentication#reset-forgotten-passwords">password reset</a> gives them the account back. An API that <a href="#/security/authentication#verify-email-addresses">verifies email addresses</a> can link accounts whose address both sides verified, as the authentication chapter does.</p>
<h3 id="two-first-sign-ins-at-once">Two first sign-ins at once</h3>
<p>A double-click sends two first sign-ins for one Google account. Both find no identity and insert a user with the same email; PostgreSQL makes the second insert wait for the first transaction, then insert nothing. The second request reads the identity again and signs in to the user the first one created. Without that read, it would answer 409, as if a stranger owned the address.</p>
<h3 id="the-route">The route</h3>
<p>The request body carries the ID token as <code>credential</code>, the name Google's web library uses:</p>
<pre data-lang='typescript title="src/auth/auth.schemas"'><code>// ...
// What Google's sign-in libraries hand the client: a signed JWT, a little over 1 KB.
const credential = z.string().min(1).max(4096);

export const googleSignInSchema = z.object({ credential });
export type GoogleSignInDto = z.infer&lt;typeof googleSignInSchema&gt;;

export const connectGoogleSchema = z.object({ credential, password: z.string().max(128) });
export type ConnectGoogleDto = z.infer&lt;typeof connectGoogleSchema&gt;;</code></pre>
<p>The controller verifies the token, finds the user, and issues tokens with <code>TokenService</code>, as <code>POST /auth/token</code> does:</p>
<pre data-lang='typescript title="src/auth/google-auth.controller"'><code>import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { Public, TokenService } from '@nestjs/authentication';
import { ApiSecurity } from '@nestjs/swagger';
import { Throttle, minutes } from '@nestjs/throttler';
import { googleSignInSchema, type GoogleSignInDto } from './auth.schemas.js';
import { GoogleIdTokenVerifier } from './google-id-token.verifier.js';
import { GoogleSignInService } from './google-sign-in.service.js';

@Public()
@ApiSecurity({})
@Controller('auth/google')
export class GoogleAuthController {
  constructor(
    private readonly googleIdTokenVerifier: GoogleIdTokenVerifier,
    private readonly googleSignInService: GoogleSignInService,
    private readonly tokenService: TokenService,
  ) {}

  // The same tokens as POST /auth/token, for a Google ID token.
  @Throttle({ default: { limit: 30, ttl: minutes(15) } })
  @Post()
  @HttpCode(200)
  async signIn(@Body({ schema: googleSignInSchema }) body: GoogleSignInDto) {
    const google = await this.googleIdTokenVerifier.verify(body.credential);
    const user = await this.googleSignInService.signIn(google);
    return this.tokenService.issue(user.id, { method: 'oidc:google' });
  }
}</code></pre>
<p>The tokens are the API's own, so the notes routes and <code>POST /auth/token/refresh</code> don't care how the user signed in. The route has its own rate limit, because the <code>account</code> limit counts per email in the request body, and this body has none. An ID token is a credential, so add <code>credential</code> to the logger's <code>redact</code> list in <code>main.ts</code>:</p>
<pre data-lang='typescript title="src/main.ts"'><code>// ...
  logger: new ConsoleLogger({
    // ...
    redact: ['password', 'authorization', 'accessToken', 'refreshToken', 'credential'],
  }),
// ...</code></pre>
<p>The module registrations follow in the next section.</p>
<h2 id="connect-google-to-an-existing-account">Connect Google to an existing account</h2>
<p>A signed-in user connects Google from their account page: the web app shows the same button, and sends the ID token to <code>POST /me/identities/google</code>. No email match is needed, since the access token proves the account and the ID token the Google account. The password is: connecting adds a lasting way in, and an access token stolen for its 15 minutes must not be enough to add the thief's Google account. The repository lists, links and unlinks:</p>
<pre data-lang='typescript title="src/users/identities.repository"'><code>import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, asc, eq, exists, isNotNull } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { identities, users, type Identity } from '../database/schema.js';

export type ConnectedAccount = Pick&lt;Identity, 'provider' | 'email' | 'createdAt'&gt;;

const columns = { provider: identities.provider, email: identities.email, createdAt: identities.createdAt };

/** The provider accounts connected to a user. */
@Injectable()
export class IdentitiesRepository {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  list(userId: string): Promise&lt;ConnectedAccount[]&gt; {
    return this.db.select(columns).from(identities).where(eq(identities.userId, userId)).orderBy(asc(identities.provider));
  }

  /** Whose the provider account is: the user it is linked to, or \`undefined\`. */
  async ownerOf(provider: string, subject: string): Promise&lt;string | undefined&gt; {
    const [row] = await this.db
      .select({ userId: identities.userId })
      .from(identities)
      .where(and(eq(identities.provider, provider), eq(identities.subject, subject)));
    return row?.userId;
  }

  /** Whether the link was made: not when the provider account, or the user's account at the provider, is linked already. */
  async link(userId: string, provider: string, subject: string, email?: string): Promise&lt;boolean&gt; {
    // The constraints decide, so of two concurrent links of one account, one succeeds.
    const linked = await this.db
      .insert(identities)
      .values({ userId, provider, subject, email })
      .onConflictDoNothing()
      .returning({ provider: identities.provider });
    return linked.length &gt; 0;
  }

  /** Whether the link was removed. Never the user's last way to sign in: a user without a password keeps it. */
  async unlink(userId: string, provider: string): Promise&lt;boolean&gt; {
    const hasPassword = this.db
      .select({ id: users.id })
      .from(users)
      .where(and(eq(users.id, userId), isNotNull(users.passwordHash)));
    // One statement: the check and the delete can't be separated by another request.
    const removed = await this.db
      .delete(identities)
      .where(and(eq(identities.userId, userId), eq(identities.provider, provider), exists(hasPassword)))
      .returning({ provider: identities.provider });
    return removed.length &gt; 0;
  }
}</code></pre>
<p><code>UsersModule</code> provides it, and exports it with <code>UsersRepository</code>:</p>
<pre data-lang='typescript title="src/users/users.module"'><code>import { Module } from '@nestjs/common';
import { IdentitiesRepository } from './identities.repository.js';
import { MeController } from './me.controller.js';
import { UsersRepository } from './users.repository.js';

@Module({
  controllers: [MeController],
  providers: [UsersRepository, IdentitiesRepository],
  exports: [UsersRepository, IdentitiesRepository],
})
export class UsersModule {}</code></pre>
<p>The service checks the password, and turns what the statements changed into answers:</p>
<pre data-lang='typescript title="src/auth/identities.service"'><code>import { ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import type { User } from '../users/user.js';
import { IdentitiesRepository } from '../users/identities.repository.js';
import { CredentialsService } from './credentials.service.js';
import type { GoogleAccount } from './google-id-token.verifier.js';

@Injectable()
export class IdentitiesService {
  constructor(
    private readonly identitiesRepository: IdentitiesRepository,
    private readonly credentialsService: CredentialsService,
  ) {}

  /** Links a Google account to a signed-in user who confirmed their password. */
  async connectGoogle(user: User, password: string, google: GoogleAccount): Promise&lt;void&gt; {
    if (!(await this.credentialsService.verify(user.email, password))) {
      throw new ForbiddenException('Wrong password');
    }
    if (await this.identitiesRepository.link(user.id, 'google', google.subject, google.email)) {
      return;
    }
    // Not linked: the Google account is this user's already (a retry), someone else's,
    // or this user has another one.
    const owner = await this.identitiesRepository.ownerOf('google', google.subject);
    if (owner !== user.id) {
      throw new ConflictException(
        owner ? 'This Google account is connected to another account' : 'Disconnect your other Google account first',
      );
    }
  }

  async disconnectGoogle(userId: string): Promise&lt;void&gt; {
    if (await this.identitiesRepository.unlink(userId, 'google')) {
      return;
    }
    const accounts = await this.identitiesRepository.list(userId);
    if (!accounts.some(({ provider }) =&gt; provider === 'google')) {
      throw new NotFoundException('Google is not connected');
    }
    throw new ConflictException('Google is the only way to sign in to this account');
  }
}</code></pre>
<ul>
<li><strong>The insert decides.</strong> Two users connecting the same Google account at once would both pass a check that reads first; the primary key lets one insert through. The read after a refused insert only picks the answer.</li>
<li><strong>A wrong password is a 403.</strong> A 401 would tell the client its access token is bad, and to sign the user out.</li>
<li><strong>The last way to sign in stays.</strong> Disconnecting Google from a user with no password would lock them out of their notes. The condition is part of the <code>DELETE</code>, so nothing can change in between, and such a user gets a 409.</li>
</ul>
<p>The controller is behind the global authentication guard, like <code>GET /me</code>:</p>
<pre data-lang='typescript title="src/auth/identities.controller"'><code>import { Body, Controller, Delete, Get, HttpCode, Post } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import { Throttle, minutes } from '@nestjs/throttler';
import type { User } from '../users/user.js';
import { IdentitiesRepository } from '../users/identities.repository.js';
import { connectGoogleSchema, type ConnectGoogleDto } from './auth.schemas.js';
import { GoogleIdTokenVerifier } from './google-id-token.verifier.js';
import { IdentitiesService } from './identities.service.js';

@Controller('me/identities')
export class IdentitiesController {
  constructor(
    private readonly identitiesRepository: IdentitiesRepository,
    private readonly googleIdTokenVerifier: GoogleIdTokenVerifier,
    private readonly identitiesService: IdentitiesService,
  ) {}

  @Get()
  list(@CurrentUser('id') userId: string) {
    return this.identitiesRepository.list(userId);
  }

  // It checks a password, so it's limited like sign-in.
  @Throttle({ default: { limit: 5, ttl: minutes(15) } })
  @Post('google')
  @HttpCode(204)
  async connect(@CurrentUser() user: User, @Body({ schema: connectGoogleSchema }) body: ConnectGoogleDto) {
    const google = await this.googleIdTokenVerifier.verify(body.credential);
    await this.identitiesService.connectGoogle(user, body.password, google);
  }

  @Delete('google')
  @HttpCode(204)
  disconnect(@CurrentUser('id') userId: string) {
    return this.identitiesService.disconnectGoogle(userId);
  }
}</code></pre>
<p>Register both controllers and the new providers in <code>AuthModule</code>:</p>
<pre data-lang='typescript title="src/auth/auth.module"'><code>import { Module } from '@nestjs/common';
import { UsersModule } from '../users/users.module.js';
import { AuthController } from './auth.controller.js';
import { CredentialsService } from './credentials.service.js';
import { DrizzleRefreshTokenStore } from './drizzle-refresh-token.store.js';
import { GoogleAuthController } from './google-auth.controller.js';
import { GoogleIdTokenVerifier } from './google-id-token.verifier.js';
import { GoogleSignInService } from './google-sign-in.service.js';
import { IdentitiesController } from './identities.controller.js';
import { IdentitiesService } from './identities.service.js';
import { JwtAuth } from './jwt-auth.provider.js';

@Module({
  imports: [UsersModule],
  controllers: [AuthController, GoogleAuthController, IdentitiesController],
  providers: [
    JwtAuth,
    CredentialsService,
    DrizzleRefreshTokenStore,
    GoogleIdTokenVerifier,
    GoogleSignInService,
    IdentitiesService,
  ],
})
export class AuthModule {}</code></pre>
<h2 id="add-the-sign-in-with-google-button">Add the Sign in with Google button</h2>
<p>On the web, Google Identity Services renders the button, signs the user in, and calls your function with the ID token. A minimal page of the web app posts it to the API:</p>
<pre data-lang='html title="web/index.html"'><code>&lt;!doctype html&gt;
&lt;html lang="en"&gt;
  &lt;head&gt;
    &lt;meta charset="utf-8" /&gt;
    &lt;title&gt;Notes: sign in&lt;/title&gt;
    &lt;script src="https://accounts.google.com/gsi/client" async&gt;&lt;/script&gt;
  &lt;/head&gt;
  &lt;body&gt;
    &lt;div id="google-button"&gt;&lt;/div&gt;
    &lt;p id="status"&gt;&lt;/p&gt;
    &lt;script&gt;
      const API_URL = 'http://localhost:3000';
      const GOOGLE_CLIENT_ID = 'YOUR_WEB_CLIENT_ID.apps.googleusercontent.com';
      const status = document.getElementById('status');

      // Google calls this with the ID token, as \`credential\`, once the user picks an account.
      async function signIn({ credential }) {
        const res = await fetch(\`\${API_URL}/auth/google\`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ credential }),
        });
        const body = await res.json();
        if (!res.ok) {
          // 409 with errorCode "link_required": show the password form, then connect Google.
          status.textContent = body.message;
          return;
        }
        // Keep the tokens in memory, and send the access token as a bearer token.
        const me = await fetch(\`\${API_URL}/me\`, { headers: { authorization: \`Bearer \${body.accessToken}\` } });
        status.textContent = \`Signed in as \${(await me.json()).email}\`;
      }

      window.onload = () =&gt; {
        google.accounts.id.initialize({ client_id: GOOGLE_CLIENT_ID, callback: signIn });
        google.accounts.id.renderButton(document.getElementById('google-button'), { theme: 'outline', size: 'large' });
      };
    &lt;/script&gt;
  &lt;/body&gt;
&lt;/html&gt;</code></pre>
<p>The page belongs to the web app, on its own origin: the API's <a href="#/tutorials/rest-api-jwt-authentication#set-security-headers-and-cors">security headers</a> allow only the API's own scripts, and Google's script and popup are neither. Serve it on an origin the Google client lists, with any static file server:</p>
<pre data-lang="bash"><code>$ python3 -m http.server 5173 -d web</code></pre>
<p>The API accepts browser requests only from <code>CORS_ORIGINS</code>, so add that origin to <code>.env</code>:</p>
<pre data-lang="bash"><code>CORS_ORIGINS=http://localhost:5173</code></pre>
<h2 id="try-it">Try it</h2>
<p>Start the application:</p>
<pre data-lang="bash"><code>$ npm run start</code></pre>
<p>The ID tokens in this session were minted by a small script that does what the tests do: it served its key set on a local port, which <code>GOOGLE_JWKS_URL</code> pointed at, and signed tokens with Google's claims, some of them wrong on purpose. With a real client, log <code>credential</code> in the button's callback. A first sign-in creates the account and answers with the API's tokens (shortened here and below):</p>
<pre data-lang="bash"><code>$ ADA_ID_TOKEN=eyJhbGciOiJSUzI1NiIs...
$ curl localhost:3000/auth/google --json "{\\"credential\\":\\"$ADA_ID_TOKEN\\"}"
{"accessToken":"eyJhbGciOiJIUzI1NiIs...","refreshToken":"0-dGAu7qrLSPwU-J...","expiresIn":900}</code></pre>
<p>The access token works like a password sign-in's. The account has no password, and Google can't be disconnected from it:</p>
<pre data-lang="bash"><code>$ ADA="Authorization: Bearer eyJhbGciOiJIUzI1NiIs..."
$ curl localhost:3000/notes -H "$ADA" --json '{"title":"Signed in with Google"}'
{"id":"b17693fc-a303-4e64-9367-76fa453ad921","ownerId":"8fe2d2a6-8f15-4398-8356-e6360603446d","title":"Signed in with Google","body":"","createdAt":"2026-11-23T18:50:09.352Z","updatedAt":"2026-11-23T18:50:09.352Z"}
$ curl localhost:3000/me/identities -H "$ADA"
[{"provider":"google","email":"ada@gmail.com","createdAt":"2026-11-23T18:50:09.289Z"}]
$ curl localhost:3000/auth/token --json '{"email":"ada@gmail.com","password":"correct horse battery"}'
{"message":"Invalid email or password","error":"Unauthorized","statusCode":401}
$ curl -X DELETE localhost:3000/me/identities/google -H "$ADA"
{"message":"Google is the only way to sign in to this account","error":"Conflict","statusCode":409}</code></pre>
<p>Bob signed up with a password. His first Google sign-in, with the same address, isn't linked to his account. Once signed in with his password, he connects Google, and from then on it signs him in:</p>
<pre data-lang="bash"><code>$ BOB_ID_TOKEN=eyJhbGciOiJSUzI1NiIs...
$ curl -i localhost:3000/auth/google --json "{\\"credential\\":\\"$BOB_ID_TOKEN\\"}"
HTTP/1.1 409 Conflict
{"message":"An account with this email exists: sign in with its password, then connect Google","error":"Conflict","statusCode":409,"errorCode":"link_required"}
$ BOB="Authorization: Bearer eyJhbGciOiJIUzI1NiIs..."
$ curl localhost:3000/me/identities/google -H "$BOB" --json "{\\"credential\\":\\"$BOB_ID_TOKEN\\",\\"password\\":\\"wrong\\"}"
{"message":"Wrong password","error":"Forbidden","statusCode":403}
$ curl -i localhost:3000/me/identities/google -H "$BOB" --json "{\\"credential\\":\\"$BOB_ID_TOKEN\\",\\"password\\":\\"correct horse battery\\"}"
HTTP/1.1 204 No Content
$ curl localhost:3000/auth/google --json "{\\"credential\\":\\"$BOB_ID_TOKEN\\"}"
{"accessToken":"eyJhbGciOiJIUzI1NiIs...","refreshToken":"i0yexhWtKTqHsjxJ...","expiresIn":900}</code></pre>
<p>A token issued to another client, a forged one, and one with an address Google didn't verify:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/auth/google --json "{\\"credential\\":\\"$OTHER_CLIENTS_ID_TOKEN\\"}"
{"message":"Invalid Google ID token: unexpected audience","error":"Unauthorized","statusCode":401}
$ curl localhost:3000/auth/google --json "{\\"credential\\":\\"$FORGED_ID_TOKEN\\"}"
{"message":"Invalid Google ID token: invalid signature","error":"Unauthorized","statusCode":401}
$ curl localhost:3000/auth/google --json "{\\"credential\\":\\"$UNVERIFIED_EMAIL_ID_TOKEN\\"}"
{"message":"Google has not verified the email address of this account","error":"Forbidden","statusCode":403}</code></pre>
<p>Restarted with the default <code>GOOGLE_JWKS_URL</code>, Google's real key set, the API refuses the stand-in's token, which names a key Google doesn't have:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/auth/google --json "{\\"credential\\":\\"$ADA_ID_TOKEN\\"}"
{"message":"Invalid Google ID token: no matching key","error":"Unauthorized","statusCode":401}</code></pre>
<p>With a key set that can't be fetched, here a <code>GOOGLE_JWKS_URL</code> on a port where nothing listens, the answer is a 503:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/auth/google --json "{\\"credential\\":\\"$ADA_ID_TOKEN\\"}"
{"message":"Google sign-in is unavailable","error":"Service Unavailable","statusCode":503}</code></pre>
<p>The API logs the reason at the same time:</p>
<pre data-lang="bash"><code>ERROR [GoogleIdTokenVerifier] Google ID token verification failed
ERROR [GoogleIdTokenVerifier] Error: JWKS http://127.0.0.1:3359/certs is unavailable: fetch failed</code></pre>
<h2 id="test-it">Test it</h2>
<p>The tests stand in for Google: they generate an RSA key pair, serve its public half as a JWKS from a local HTTP server, and sign ID tokens with Google's issuer and claims using <code>JwtSigner</code> from <code>@nestjs/authentication</code>. The application runs its real verifier against that key set; <code>JwksClient</code> accepts plain <code>http</code> only on loopback addresses. Add the settings to the test environment, which the PGlite tests need too:</p>
<pre data-lang='typescript title="vitest.config.e2e.ts"'><code>// ...
    env: {
      DATABASE_URL: 'postgres://unused-in-tests',
      JWT_SECRET: 'test-only-jwt-secret-of-at-least-32-bytes',
      GOOGLE_CLIENT_IDS: 'web-client.apps.googleusercontent.com,mobile-client.apps.googleusercontent.com',
      // The key set test/google-login.e2e-spec.ts serves.
      GOOGLE_JWKS_URL: 'http://127.0.0.1:3351/certs',
    },
// ...</code></pre>
<p>The race needs a real PostgreSQL server and a pool, as in the <a href="#/tutorials/ecommerce-backend#test-it">e-commerce tutorial</a>:</p>
<pre data-lang='typescript title="test/google-login.e2e-spec"'><code>import { generateKeyPairSync, type KeyObject } from 'node:crypto';
import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';
import { JwtSigner, PasswordHasher } from '@nestjs/authentication';
import { getDrizzleToken } from '@nestjs/drizzle';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { Test } from '@nestjs/testing';
import { eq, sql } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { Pool } from 'pg';
import { AppModule } from '../src/app.module.js';
import { identities, users } from '../src/database/schema.js';

// A real PostgreSQL with a pool, so concurrent sign-ins really race.
const url = process.env.TEST_DATABASE_URL;

// Stands in for Google: a key pair, and its public half served as a JWKS.
const google = generateKeyPairSync('rsa', { modulusLength: 2048 });
const KID = 'test-key';

/** An ID token shaped like Google's, signed with the test key unless \`key\` says otherwise. */
function idToken(
  claims: { sub: string; email?: string; email_verified?: boolean },
  { key = google.privateKey as KeyObject, issuer = 'https://accounts.google.com', audience = 'web-client.apps.googleusercontent.com', now = Date.now } = {},
) {
  return new JwtSigner({ key, kid: KID, issuer, audience, ttl: '1h', now }).sign({ email_verified: true, ...claims });
}

describe.skipIf(!url)('Google login (e2e)', () =&gt; {
  const pool = new Pool({ connectionString: url, max: 20 });
  const db = drizzle({ client: pool });
  const jwks = createServer((_req, res) =&gt; {
    const jwk = google.publicKey.export({ format: 'jwk' });
    res.setHeader('content-type', 'application/json');
    res.end(JSON.stringify({ keys: [{ ...jwk, kid: KID, alg: 'RS256', use: 'sig' }] }));
  });
  let app: NestNodeApplication;

  beforeAll(async () =&gt; {
    await new Promise&lt;void&gt;((resolve) =&gt; jwks.listen(3351, '127.0.0.1', resolve));
    await migrate(db, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
    await db.execute(sql\`TRUNCATE users, identities, refresh_tokens CASCADE\`);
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

  afterAll(async () =&gt; {
    await app.close(); // closes the pool too
    jwks.close();
  });

  let clients = 0;
  // Each request from an address of its own: sign-in and sign-up are rate-limited per IP address.
  const from = () =&gt; \`10.0.0.\${++clients}\`;

  const signInWithGoogle = (credential: string) =&gt;
    app.inject({ method: 'POST', url: '/auth/google', payload: { credential }, remoteAddress: from() });

  /** The user that a sign-in's access token belongs to. */
  async function me(signIn: { json&lt;T&gt;(): T }) {
    const { accessToken } = signIn.json&lt;{ accessToken: string }&gt;();
    const res = await app.inject({ method: 'GET', url: '/me', headers: { authorization: \`Bearer \${accessToken}\` } });
    return res.json&lt;{ id: string; email: string }&gt;();
  }

  it('signs a new Google user up, then back in', async () =&gt; {
    const first = await signInWithGoogle(idToken({ sub: 'google-ada', email: 'Ada@gmail.com' }));
    expect(first.statusCode).toBe(200);
    const ada = await me(first);
    expect(ada.email).toBe('ada@gmail.com');

    // The other documented issuer, and another of the API's client IDs, work too.
    const again = await signInWithGoogle(
      idToken({ sub: 'google-ada' }, { issuer: 'accounts.google.com', audience: 'mobile-client.apps.googleusercontent.com' }),
    );
    expect(await me(again)).toEqual(ada);
  });

  it('refuses ID tokens that are not for this API', async () =&gt; {
    const tokens = {
      'unexpected audience': idToken({ sub: 'google-eve' }, { audience: 'someone-elses.apps.googleusercontent.com' }),
      'unexpected issuer': idToken({ sub: 'google-eve' }, { issuer: 'https://accounts.example.com' }),
      'token expired': idToken({ sub: 'google-eve' }, { now: () =&gt; Date.now() - 2 * 60 * 60 * 1000 }),
      'invalid signature': idToken({ sub: 'google-eve' }, { key: generateKeyPairSync('rsa', { modulusLength: 2048 }).privateKey }),
    };
    for (const [reason, token] of Object.entries(tokens)) {
      const res = await signInWithGoogle(token);
      expect(res.json()).toMatchObject({ statusCode: 401, message: \`Invalid Google ID token: \${reason}\` });
    }
    const unverified = idToken({ sub: 'google-eve', email: 'mallory@example.com', email_verified: false });
    expect((await signInWithGoogle(unverified)).statusCode).toBe(403);
  });

  /** Signs up with a password, and returns the headers that authenticate as the new user. */
  async function signUp(email: string) {
    const res = await app.inject({
      method: 'POST',
      url: '/auth/sign-up',
      payload: { email, password: 'correct horse battery' },
      remoteAddress: from(),
    });
    return { authorization: \`Bearer \${res.json&lt;{ accessToken: string }&gt;().accessToken}\` };
  }

  it('never links a Google account to a password account by email', async () =&gt; {
    const headers = await signUp('bob@gmail.com');
    const credential = idToken({ sub: 'google-bob', email: 'bob@gmail.com' });

    const refused = await signInWithGoogle(credential);
    expect(refused.json()).toMatchObject({ statusCode: 409, errorCode: 'link_required' });

    const connect = (as: Record&lt;string, string&gt;, token: string, password = 'correct horse battery') =&gt;
      app.inject({ method: 'POST', url: '/me/identities/google', headers: as, payload: { credential: token, password }, remoteAddress: from() });
    expect((await connect(headers, credential, 'a wrong guess')).statusCode).toBe(403);
    expect((await connect(headers, credential)).statusCode).toBe(204);
    expect((await connect(headers, credential)).statusCode).toBe(204); // a retry
    expect((await me(await signInWithGoogle(credential))).email).toBe('bob@gmail.com');

    // Bob's Google account is his, and he has one already.
    const taken = await connect(await signUp('dan@gmail.com'), credential);
    expect(taken.json().message).toBe('This Google account is connected to another account');
    const second = await connect(headers, idToken({ sub: 'google-bob-2' }));
    expect(second.json().message).toBe('Disconnect your other Google account first');

    // Bob has a password, so Google can go, once. Ada has nothing else.
    const disconnect = (as: Record&lt;string, string&gt;) =&gt; app.inject({ method: 'DELETE', url: '/me/identities/google', headers: as });
    expect((await disconnect(headers)).statusCode).toBe(204);
    expect((await disconnect(headers)).statusCode).toBe(404);
    const ada = await signInWithGoogle(idToken({ sub: 'google-ada' }));
    const asAda = { authorization: \`Bearer \${ada.json&lt;{ accessToken: string }&gt;().accessToken}\` };
    expect((await disconnect(asAda)).statusCode).toBe(409);
  });

  it('refuses a password sign-in to an account created with Google', async () =&gt; {
    const signIn = (email: string) =&gt;
      app.inject({ method: 'POST', url: '/auth/token', payload: { email, password: 'any password at all' }, remoteAddress: from() });
    const created = await signIn('ada@gmail.com');
    expect(created.statusCode).toBe(401);
    expect(created.json()).toEqual((await signIn('nobody@gmail.com')).json());
  });

  it('creates one user when the same Google account signs in twice at once', async () =&gt; {
    const credential = idToken({ sub: 'google-carol', email: 'carol@gmail.com' });
    // Opens the pool's connections first, or the first request finishes while the others wait for theirs.
    await Promise.all(Array.from({ length: 10 }, () =&gt; pool.query('SELECT 1')));

    const results = await Promise.all(Array.from({ length: 10 }, () =&gt; signInWithGoogle(credential)));

    expect(results.map((res) =&gt; res.statusCode)).toEqual(Array(10).fill(200));
    const ids = new Set((await Promise.all(results.map(me))).map(({ id }) =&gt; id));
    expect(ids.size).toBe(1);
    expect(await db.$count(users, eq(users.email, 'carol@gmail.com'))).toBe(1);
    expect(await db.$count(identities, eq(identities.subject, 'google-carol'))).toBe(1);
  });
});</code></pre>
<p>The race test opens the pool's connections first on purpose. Without that, the first request takes the one open connection and finishes before the others have connected, so nothing races: the test passed with the second read removed from <code>signIn()</code>. With it, all ten find no identity, and removing that read makes nine of them answer 409.</p>
<p>Create a test database once, then run the test files one after the other, since two of them truncate tables of the same database:</p>
<pre data-lang="bash"><code>$ docker exec notes-db psql -U postgres -c "CREATE DATABASE notes_test"
$ TEST_DATABASE_URL=postgres://postgres:notes@localhost:5432/notes_test npm run test:e2e -- --no-file-parallelism

 Test Files  3 passed (3)
      Tests  13 passed (13)</code></pre>
<h2 id="production-checklist">Production checklist</h2>
<p>Everything in the JWT tutorial's <a href="#/tutorials/rest-api-jwt-authentication#production-checklist">checklist</a> applies. For Google sign-in:</p>
<ul>
<li><strong>List only your own production client IDs</strong> in <code>GOOGLE_CLIENT_IDS</code>, and your production origins, with <code>https://</code>, in the Google client and in <code>CORS_ORIGINS</code>.</li>
<li><strong>Let the API reach <code>www.googleapis.com</code> over HTTPS.</strong> Keys are cached for 10 minutes, and the last ones fetched keep serving when a refresh fails; with none at all, the route answers 503.</li>
<li><strong>Add password resets before launch</strong>, so the owner of an address someone else signed up with can take the account back, and a Google user can add a password. See <a href="#/security/authentication#reset-forgotten-passwords">Reset forgotten passwords</a>.</li>
<li><strong>Give production its own Observe key pair</strong>, from the project's <strong>API Keys</strong> page, as <code>OBSERVE_APP_KEY</code> and <code>OBSERVE_APP_SECRET</code> in the platform's environment: <code>start:prod</code> doesn't load <code>.env</code>. Then watch the route's failures: a mobile release that asks Google for tokens for a client ID the API doesn't list shows up as 401s on <code>POST /auth/google</code>, and <a href="#/observability/overview">NestJS Observe</a> records requests per route with their failure rate, so the rise is visible.</li>
</ul>
<h2 id="whats-next">What's next</h2>
<ul>
<li>Stop replayed ID tokens with a nonce, as the hint in <a href="#/tutorials/google-login#verify-a-google-id-token">Verify a Google ID token</a> describes.</li>
<li>Let in only your company's Google Workspace accounts: their tokens carry the domain as <code>hd</code>, which <code>verify()</code> returns with the other claims.</li>
<li>Sign a server-rendered web app in with Google, through a session cookie: <a href="#/security/authentication#add-sign-in-with-google">Add "Sign in with Google"</a>.</li>
<li>Verify email addresses at sign-up: <a href="#/security/authentication#verify-email-addresses">Verify email addresses</a>.</li>
<li>See sign-ins and their failures in production: <a href="#/observability/overview">Observability</a>.</li>
</ul>
`
})
