registerDocument("/recipes/passport", {
  ko: `<p><a href="https://github.com/jaredhanson/passport">Passport</a>은 가장 인기있는 Node.js 인증 라이브러리이며 커뮤니티에서 잘 알려진 많은 생산 애플리케이션에서 사용됩니다. <code>@nestjs/passport</code> 모듈을 사용하여 <strong>Nest</strong> 애플리케이션과 통합 할 수 있습니다. 높은 수준에서 Passport은 일련의 단계를 수행 :</p>
<ul>
<li>사용자를 인증하여 "credentials" (사용자 이름 / 암호, JSON Web Token (<a href="https://jwt.io/">JWT</a>) 또는 ID 토큰과 같은)</li>
<li>인증된 상태 관리 (JWT와 같은 휴대용 토큰을 발급하거나 Express 세션을 생성) <a href="https://github.com/expressjs/session">↗ Express session</a></li>
<li>route Handlers에서 더 많은 사용을위한 <code>Request</code> 객체에 대한 인증된 사용자에 대한 정보를 첨부</li>
</ul>
<p>Passport은 다양한 인증 메커니즘을 구현하는 전략의 풍부한 생태계를 가지고 있습니다. 개념에서 간단한 동안, 선택할 Passport 전략의 세트는 크고 다양합니다. Passport은 표준 패턴으로 이러한 변화 된 단계로 요약하고 <code>@nestjs/passport</code> 모듈은 익숙한 Nest 구조에서이 패턴을 포장합니다. <a href="http://www.passportjs.org/">↗ strategies</a></p>
<p>는, 이 모듈을 사용하여 RESTful API 서버의 완전한 엔드 투 엔드 인증 솔루션을 구현할 수 있습니다. 이 장에서 단계를 따라 완료된 예를 작성하고, Passport 전략을 구현하고 인증 계획을 사용자 정의하는 것과 동일한 개념을 적용할 수 있습니다.</p>
<h2 id="authentication-requirements">Authentication 필요조건</h2>
<p>이 사용 사례를 위해 고객은 사용자 이름과 암호로 인증하여 시작합니다. 인증된 경우, 서버는 클라이언트가 인증을 입증하기 위해 나중에 요청에 승인 헤더에 베어 토큰으로 보낼 수 있는 JWT를 발급합니다. JWT를 포함 하는 요청만 접근할 수 있는 보호된 루트를 만들 것입니다. <a href="https://tools.ietf.org/html/rfc6750">↗ bearer token in an authorization header</a></p>
<p>우리는 첫번째 필요조건으로 시작될 것입니다: 사용자를 정정. JWT를 발행하여 확장합니다. 마지막으로, 우리는 요청시 유효한 JWT에 대한 확인을 보호하는 보호 된 경로가 만들 것입니다.</p>
<p>먼저 필요한 패키지를 설치합니다. Passport은 Passport을 사용하는 전략을 제공합니다. 이 경우 사용 사례를 맞는 사용자 이름/암호 인증 메커니즘을 구현합니다. <a href="https://github.com/jaredhanson/passport-local">↗ passport-local</a></p>
<pre data-lang="bash"><code>$ npm install --save @nestjs/passport passport passport-local
$ npm install --save-dev @types/passport-local</code></pre>
<blockquote>
<p>당신이 선택하는 어떤 Passport 전략든지를 위한 고시, 당신은 항상 <code>@nestjs/passport</code>와 <code>passport</code> 포장을 필요로 합니다. 또한 구축중인 인증 전략을 구현하는 전략 별 패키지 (예, <code>passport-jwt</code> 또는 <code>passport-local</code>)가 필요합니다. 또한 <code>@types/passport-local</code> 위와 같이 전략의 유형 정의를 설치 할 수 있으며, TypeScript 코드를 작성하면서 유형 검사 및 편집 지원을 얻을 수 있습니다.</p>
</blockquote>
<h2 id="implementing-passport-strategies">Passport 전략을 구현하는 설명.</h2>
<p>인증 기능을 구현할 준비가 되었습니다. 우리는 모든 Passport 전략에 사용되는 프로세스의 개요를 시작합니다. 그것은 자체의 미니 프레임워크로 Passport을 생각하는 데 도움이. 인증 프로세스를 몇 가지 기본 단계로 요약하면, 구현 전략을 기반으로 사용자 정의 할 수 있습니다. 사용자 정의 매개 변수 (일반 JSON 객체) 및 사용자 정의 코드가 적절한 시간에 Passport 호출을 콜백 기능의 형태로 제공함으로써 구성하기 때문에 프레임워크와 같습니다. <code>@nestjs/passport</code> 모듈은 Nest-style 패키지에 이 프레임워크를 감싸고 Nest 애플리케이션에 자연스럽게 통합합니다. 우리는 <code>@nestjs/passport</code>을 아래에서 사용하지만 먼저 바닐라 Passport이 어떻게 작동했는지 고려하십시오.</p>
<p>vanilla Passport에서 두 가지를 제공함으로써 전략을 구성합니다.</p>
<ol>
<li>그 전략에 특화된 옵션의 집합. 예를 들어, JWT 전략에서, 토큰을 서명할 수 있는 비밀을 제공할 수 있습니다.</li>
<li>"verify callback"는 사용자가 저장하는 방법을 어떻게 사용하는지 말해주는 곳입니다. (사용자 계정 관리). 여기서, 사용자가 존재 여부를 확인 (그리고/또는 새로운 사용자를 만들), 그리고 그들의 자격 증명이 유효하다. Passport은 유효성 검사가 성공하면, <code>null</code>이 실패한 경우, 이 콜백을 전체 사용자를 반환합니다 (사용자가 발견되지 않았거나, Passport 로컬의 경우, 암호는 일치하지 않습니다).</li>
</ol>
<p><code>@nestjs/passport</code>을 사용하면 <code>PassportStrategy</code> 클래스를 확장하여 Passport 전략을 구성합니다. 당신은 옵션 객체와 <code>super()</code>를 호출하여 전략 옵션 (위 1 위)을 통과합니다. 아래 클래스의 <code>validate()</code> 메소드를 구현하여, 콜백(item 2 위)을 제공합니다.</p>
<p><code>AuthModule</code>을 생성하고 <code>AuthService</code>를 생성하여 시작합니다.</p>
<pre data-lang="bash"><code>$ nest g module auth
$ nest g service auth</code></pre>
<p><code>AuthService</code>은 사용자 작업을 캡슐화하는 <code>UsersService</code>에 의존하므로 모듈과 서비스를 이제까지 생성합니다.</p>
<pre data-lang="bash"><code>$ nest g module users
$ nest g service users</code></pre>
<p>아래 그림과 같이 생성된 파일의 기본 내용을 대체합니다. 이 샘플 앱에서 <code>UsersService</code>은 하드 코딩을 유지하며 사용자의 메모리 목록에서 사용자의 사용자를 파악하고 사용자를 식별하는 <code>findOne()</code> 방법을 노출합니다. 실제 애플리케이션에서, 당신이 당신의 사용자 모델과 지속 레이어를 구축하는 곳 선택의 라이브러리 (예를 들어, TypeORM, Sequelize, Mongoose).</p>
<pre data-lang='typescript title="users/users.service"'><code>import { Injectable } from '@nestjs/common';

// This should be a real class/interface representing a user entity
export type User = any;

@Injectable()
export class UsersService {
  private readonly users = [
    {
      userId: 1,
      username: 'john',
      password: 'changeme',
    },
    {
      userId: 2,
      username: 'maria',
      password: 'guess',
    },
  ];

  async findOne(username: string): Promise&lt;User | undefined&gt; {
    return this.users.find(user =&gt; user.username === username);
  }
}</code></pre>
<pre data-lang='javascript title="users/users.service"'><code>import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  constructor() {
    this.users = [
      {
        userId: 1,
        username: 'john',
        password: 'changeme',
      },
      {
        userId: 2,
        username: 'maria',
        password: 'guess',
      },
    ];
  }

  async findOne(username) {
    return this.users.find(user =&gt; user.username === username);
  }
}</code></pre>
<p><code>UsersModule</code>에서, 필요한 유일한 변화는 <code>UsersService</code>를 <code>@Module()</code> 데코레이터의 <code>exports</code> 배열에 추가하는 것입니다, 그래서 이 단위 (우리는 우리의 <code>AuthService</code>에 곧 사용 할 것입니다) 밖에 볼 수 있습니다.</p>
<pre data-lang='typescript title="users/users.module"'><code>import { Module } from '@nestjs/common';
import { UsersService } from './users.service.js';

@Module({
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}</code></pre>
<pre data-lang='javascript title="users/users.module"'><code>import { Module } from '@nestjs/common';
import { UsersService } from './users.service.js';

@Module({
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}</code></pre>
<p><code>AuthService</code>은 사용자를 검색하고 <code>password</code>를 지정합니다. <code>validateUser()</code> 방식을 사용합니다. 아래 코드에서 객체를 복원하기 전에 사용자 객체의 <code>password</code> 속성을 스트립하는 것을 사용합니다. Passport 현지 전략은 <code>validateUser()</code> 방식에 순간에 호출됩니다.</p>
<pre data-lang='typescript title="auth/auth.service"'><code>import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';

@Injectable()
export class AuthService {
  constructor(private usersService: UsersService) {}

  async validateUser(username: string, pass: string): Promise&lt;any&gt; {
    const user = await this.usersService.findOne(username);
    if (user &amp;&amp; user.password === pass) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }
}</code></pre>
<pre data-lang='javascript title="auth/auth.service"'><code>import { Injectable, Dependencies } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';

@Injectable()
@Dependencies(UsersService)
export class AuthService {
  constructor(usersService) {
    this.usersService = usersService;
  }

  async validateUser(username, pass) {
    const user = await this.usersService.findOne(username);
    if (user &amp;&amp; user.password === pass) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }
}</code></pre>
<blockquote>
<p>실제 애플리케이션에 경고, 일반 텍스트에 암호를 저장하지 마십시오. 대신, 소금 한방향 해시 알고리즘과 같은 라이브러리를 사용합니다. 그 접근으로, 당신은 단지 해시 암호를 저장하고 들어오는 암호의 해시 버전에 저장 해시를 비교합니다, 그래서 사용자 암호는 결코 저장되지 않거나 일반 텍스트에 노출되지 않습니다. 샘플 앱을 간단한 상태로 유지하려면 규칙을 위반하고 일반 텍스트를 사용합니다. <strong>실제 앱에서 이것을 하지 마십시오.</strong> <a href="https://github.com/kelektiv/node.bcrypt.js#readme">↗ bcrypt</a></p>
</blockquote>
<p>이제 <code>AuthModule</code>을 <code>UsersModule</code>로 가져가도록 업데이트합니다.</p>
<pre data-lang='typescript title="auth/auth.module"'><code>import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { UsersModule } from '../users/users.module.js';

@Module({
  imports: [UsersModule],
  providers: [AuthService],
})
export class AuthModule {}</code></pre>
<pre data-lang='javascript title="auth/auth.module"'><code>import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { UsersModule } from '../users/users.module.js';

@Module({
  imports: [UsersModule],
  providers: [AuthService],
})
export class AuthModule {}</code></pre>
<h2 id="implementing-passport-local">Passport을 로컬 구현하는 설명입니다.</h2>
<p>이제 우리는 우리의 Passport 로컬 인증 전략을 구현할 수 있습니다. <code>auth</code> 폴더에 <code>local.strategy.ts</code>라는 파일을 만들고 다음 코드를 추가하십시오.</p>
<pre data-lang='typescript title="auth/local.strategy"'><code>import { Strategy } from 'passport-local';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service.js';

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(private authService: AuthService) {
    super();
  }

  async validate(username: string, password: string): Promise&lt;any&gt; {
    const user = await this.authService.validateUser(username, password);
    if (!user) {
      throw new UnauthorizedException();
    }
    return user;
  }
}</code></pre>
<pre data-lang='javascript title="auth/local.strategy"'><code>import { Strategy } from 'passport-local';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException, Dependencies } from '@nestjs/common';
import { AuthService } from './auth.service.js';

@Injectable()
@Dependencies(AuthService)
export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(authService) {
    super();
    this.authService = authService;
  }

  async validate(username, password) {
    const user = await this.authService.validateUser(username, password);
    if (!user) {
      throw new UnauthorizedException();
    }
    return user;
  }
}</code></pre>
<p>우리는 모든 Passport 전략에 대해 일찍 설명 한 요리법을 따랐습니다. Passport의 사용은 구성 옵션이 필요없는 구성 옵션이 필요하므로, 구성자는 <code>super()</code>을 호출합니다.</p>
<blockquote>
<p><strong>Hint</strong> 당신은 <code>super()</code>에 통화에 옵션 객체를 통과 할 수 있습니다 Passport 전략의 행동을 사용자 정의. 이 예에서 기본으로 Passport 로컬 전략은 <code>username</code> 및 <code>password</code>라는 속성을 요청 몸에 나타냅니다. 다른 속성 이름을 지정하는 옵션 객체를 전달합니다. 예를 들어: <code>super({ usernameField: 'email' })</code>. 더 많은 정보를 위한 Passport 문서 보기. <a href="http://www.passportjs.org/docs/configure/">↗ Passport documentation</a></p>
</blockquote>
<p><code>validate()</code> 메서드도 구현했습니다. 각 전략의 경우, Passport은 검증 함수를 호출합니다 (<code>@nestjs/passport</code>의 <code>validate()</code> 방법과의 단순함) 매개 변수의 전략 별 세트. 지역 전략의 경우, Passport은 <code>validate()</code> 메소드를 다음 서명으로 기대합니다. <code>validate(username: string, password: string): any</code>.</p>
<p>유효한 작업의 대부분은 우리의 <code>AuthService</code> (우리의 <code>UsersService</code>의 도움으로)에서 수행됩니다, 그래서이 방법은 짧은. 모든 Passport 전략에 대한 유효성() 방법은 credentials가 나타내는 방법에 대해 유사한 패턴을 따르는 것입니다. 사용자가 발견되고 자격 증명이 유효하다면, 이 방법은 사용자가 Passport이 요청 객체에 사용자 속성을 생성하는 작업을 완료 할 수 있도록 (예 : 요청 객체에 사용자 속성을 작성), 요청 처리 파이프라인은 계속 될 수 있습니다. 예외를 끄고 예외 레이어를 처리할 수 있습니다. <a href="#/exception-filters">↗ exceptions layer</a></p>
<p>일반적으로 <code>validate()</code> 방법의 유일한 차이점은 사용자가 존재하고 유효하다는 것을 결정하는 방법입니다. 예를 들어, JWT 전략에 따라 요구 사항에 따라 <code>userId</code>가 사용자 데이터베이스에 기록되거나, 수정된 토큰 목록에 나타납니다. 이 패턴의 분류 및 전략 별 검증은 일관성과 확장성입니다.</p>
<p>다음, <code>AuthModule</code>을 구성하여 우리가 정의하는 Passport 기능을 사용합니다. <code>auth.module.ts</code>를 업데이트하여 다음과 같이 보입니다.</p>
<pre data-lang='typescript title="auth/auth.module"'><code>import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { UsersModule } from '../users/users.module.js';
import { PassportModule } from '@nestjs/passport';
import { LocalStrategy } from './local.strategy.js';

@Module({
  imports: [UsersModule, PassportModule],
  providers: [AuthService, LocalStrategy],
})
export class AuthModule {}</code></pre>
<pre data-lang='javascript title="auth/auth.module"'><code>import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { UsersModule } from '../users/users.module.js';
import { PassportModule } from '@nestjs/passport';
import { LocalStrategy } from './local.strategy.js';

@Module({
  imports: [UsersModule, PassportModule],
  providers: [AuthService, LocalStrategy],
})
export class AuthModule {}</code></pre>
<h2 id="built-in-passport-guards">내장 Passport 가드</h2>
<p><a href="#/guards">가드</a> 장은 가드의 기본 함수를 설명합니다. 요청이 handler 의 핸들링을 결정하는 것을 결정합니다. 즉, 우리는 표준 기능을 곧 사용할 것입니다. 그러나 <code>@nestjs/passport</code> 모듈은 처음에 혼란을 일 수 있는 새로운 주름을 도입하므로 지금 논의해 봅시다. 인증 관점에서 앱은 두 가지 주 중 하나에있을 수 있습니다.</p>
<ol>
<li>user/client는 로그인하지 않습니다 (확인되지 않음)</li>
<li>user/client는 로그인됩니다 (통합되는)</li>
</ol>
<p>첫 번째 경우 (사용자가 로그인되지 않습니다), 우리는 두 가지 명백한 기능을 수행해야 합니다 :</p>
<ul>
<li><p>비공식적인 사용자를 제한하는 경로는 접근할 수 있습니다 (즉, 제한적인 경로에 접근할 수 없습니다). 우리는 보호 된 루트에 대한 감시를 배치하여이 기능을 처리하는 데 익숙한 용량에 가드를 사용합니다. 이 가드 체크는 유효한 JWT의 존재를 위해, 그래서 우리는 나중에 건설할 것입니다, 일단 우리가 JWTs를 발행하고 있습니다.</p>
</li>
<li><p>이전에 unauthenticated user 시도가 로그인 할 때 인증 단계 자체를 시작하십시오. 이것은 우리가 유효한 사용자에게 JWT를 발행할 수 있는 단계입니다. 클라이언트는 <code>POST</code> 사용자 이름/암호 식별을 시작으로 인증해야 합니다. 그래서 <code>POST /auth/login</code> 경로가 처리되도록 설정할 수 있습니다. 나머지 질문은 그 경로의 Passport-현지 전략을 호출하는 방법.</p>
</li>
</ul>
<p>대답은 또 다른, 경미하게 다른 유형의 감시입니다. <code>@nestjs/passport</code> 모듈은 Passport 전략을 불러오고 위의 단계를 걷는 내장 가드를 제공합니다 (확인 기능을 실행, <code>user</code> 속성을 생성, 등).</p>
<p>두 번째 경우 (로그인 사용자)는 위의 표준 유형의 감시에 의존하여 보호 된 경로에 액세스 할 수 있습니다.</p>
<h2 id="login-route">로그인 경로</h2>
<p>이 곳에서 전략을 통해 이제 베어본 <code>/auth/login</code> 노선을 구현하고 내장 가드를 적용합니다. Passport을 현지 흐름을 시작으로.</p>
<p><code>app.controller.ts</code> 파일을 열고 다음으로 내용을 대체하십시오.</p>
<pre data-lang='typescript title="app.controller.ts"'><code>import { Controller, Request, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Controller()
export class AppController {
  @UseGuards(AuthGuard('local'))
  @Post('auth/login')
  async login(@Request() req: any) {
    return req.user;
  }
}</code></pre>
<pre data-lang='javascript title="app.controller.js"'><code>import { Controller, Bind, Request, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Controller()
export class AppController {
  @UseGuards(AuthGuard('local'))
  @Post('auth/login')
  @Bind(Request())
  async login(req) {
    return req.user;
  }
}</code></pre>
<p><code>AuthGuard('local')</code>은 <code>'local'</code>라는 이름으로 등록 된 Passport 전략을 호출하는 데 대한 감시를 만듭니다. <code>passport-local</code> 전략을 확장할 때 <code>@nestjs/passport</code>는 <code>passport-local</code> 패키지에서 제공되는 기본 이름 아래 Passport과 <code>LocalStrategy</code>을 등록했습니다. 이름은 앱이 여러 Passport 전략을 가지고 있을 때 invoke에 전략을 제공하는 가드를 말합니다. 우리는 단지 한 전략을 지금까지 가지고, 그러나 우리는 두 번째를 곧 추가 할 것입니다.</p>
<p>경로를 테스트하려면, 우리는 <code>/auth/login</code>이 지금 사용자를 반환 할 것입니다. 이 또한 다른 기능을 보여줍니다 : 가드는 <code>validate()</code> 방법에서 반환 된 값을 가져 와서 <code>req.user</code>로 <code>Request</code> 객체에 할당합니다. 나중에, 우리는 생성하고 JWT를 반환하는 코드와 이것을 대체 할 것입니다.</p>
<p>API 경로이므로, CURL 명령행 도구를 사용하여 테스트 할 수 있습니다. <code>UsersService</code>에서 <code>user</code> 객체의 하드 코딩을 테스트 할 수 있습니다 <a href="https://curl.se/">↗ cURL</a></p>
<pre data-lang="bash"><code>$ # POST to /auth/login
$ curl -X POST http://localhost:3000/auth/login -d '{"username": "john", "password": "changeme"}' -H "Content-Type: application/json"
$ # result -&gt; {"userId":1,"username":"john"}</code></pre>
<p>이 작품 동안, 직접 <code>AuthGuard()</code>에 전략 이름을 전달하는 것은 코베이스의 마법 문자열을 소개합니다. 대신, 우리는 아래의 표시대로 자신의 클래스를 만드는 것이 좋습니다:</p>
<pre data-lang='typescript title="auth/local-auth.guard"'><code>import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class LocalAuthGuard extends AuthGuard('local') {}</code></pre>
<p>이제 <code>/auth/login</code> 라우트 핸들러를 <code>LocalAuthGuard</code> 대신 사용하십시오.</p>
<pre data-lang="typescript"><code>@UseGuards(LocalAuthGuard)
@Post('auth/login')
async login(@Request() req: any) {
  return req.user;
}</code></pre>
<h2 id="logout-route">Logout 경로</h2>
<p>로그아웃하려면 <code>req.logout()</code>을 호출하여 사용자 세션을 삭제할 수 있는 추가 경로가 생성될 수 있습니다. 이 접근법은 세션 기반 인증을 위해 일반이지만 JWTs에 적용되지 않습니다. Passport의 세션 지원 (<code>express-session</code>와 함께 <code>passport.initialize()</code> 및 <code>passport.session()</code> 미들웨어)이 조리법이 설정되지 않는. Passport 0.6 이후, <code>req.logout()</code>은 비동기이며 콜백이 필요하므로 약속에 포장하십시오.</p>
<pre data-lang="typescript"><code>@UseGuards(LocalAuthGuard)
@Post('auth/logout')
async logout(@Request() req: any) {
  await new Promise&lt;void&gt;((resolve, reject) =&gt;
    req.logout((err: any) =&gt; (err ? reject(err) : resolve())),
  );
}</code></pre>
<h2 id="jwt-functionality">JWT 기능 설명.</h2>
<p>우리는 우리의 auth 체계의 JWT 부분에 이동할 준비가 되었습니다. 우리의 필요조건을 검토하고 정제하자:</p>
<ul>
<li>사용자를 허용 사용자 이름 / 암호로 인증, 후속 호출에서 사용 JWT를 반환 API 엔드포인트를 보호. 우리는 이 필요조건을 회의하는 우리의 방법에 잘 입니다. 완료하려면, 우리는 JWT를 문제하는 코드를 작성해야 합니다.</li>
<li>유효한 JWT의 존재에 근거하여 보호되는 API 노선을 곰수 토큰으로 만듭니다.</li>
</ul>
<p>JWT 요구사항을 지원하는 커플 더 많은 패키지를 설치하십시오:</p>
<pre data-lang="bash"><code>$ npm install --save @nestjs/jwt passport-jwt
$ npm install --save-dev @types/passport-jwt</code></pre>
<p><a href="https://github.com/nestjs/jwt">@nestjs/jwt</a> 패키지는 JWT 조작에 도움이되는 유틸리티 패키지입니다. <code>passport-jwt</code> 패키지는 JWT 전략을 구현하는 Passport 패키지이며 <code>@types/passport-jwt</code>는 TypeScript 유형 정의를 제공합니다.</p>
<p><code>POST /auth/login</code> 요청이 처리되는 방법에 대한 자세한 내용을 살펴 보겠습니다. <code>LocalAuthGuard</code>로 경로를 장식했습니다. Passport을 로컬 전략을 불러옵니다. 즉, 다음과 같은 의미를 갖습니다.</p>
<ol>
<li>handler는 사용자가 유효하게 된 경우만 호출됩니다.</li>
<li><code>req</code> 매개 변수는 <code>user</code> 속성을 포함 ( Passport 로컬 인증 흐름 동안 Passport에 의해 채워집니다)</li>
</ol>
<p>마음으로, 우리는 이제 실제 JWT를 생성하고이 경로에서 반환 할 수 있습니다. 우리의 서비스를 청결한 모듈화하기 위하여, 우리는 <code>AuthService</code>에 있는 JWT를 생성할 것입니다. <code>auth</code> 폴더에 <code>auth.service.ts</code> 파일을 열고 <code>JwtService</code>를 주입하고 <code>login()</code> 메소드를 추가합니다.</p>
<pre data-lang='typescript title="auth/auth.service"'><code>import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService
  ) {}

  async validateUser(username: string, pass: string): Promise&lt;any&gt; {
    const user = await this.usersService.findOne(username);
    if (user &amp;&amp; user.password === pass) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  async login(user: any) {
    const payload = { username: user.username, sub: user.userId };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
</code></pre>
<pre data-lang='javascript title="auth/auth.service"'><code>import { Injectable, Dependencies } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
import { JwtService } from '@nestjs/jwt';

@Dependencies(UsersService, JwtService)
@Injectable()
export class AuthService {
  constructor(usersService, jwtService) {
    this.usersService = usersService;
    this.jwtService = jwtService;
  }

  async validateUser(username, pass) {
    const user = await this.usersService.findOne(username);
    if (user &amp;&amp; user.password === pass) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  async login(user) {
    const payload = { username: user.username, sub: user.userId };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}</code></pre>
<p><code>JwtService</code> <code>@nestjs/jwt</code>는 <code>user</code> 객체 속성의 하위 세트에서 JWT를 생성하는 <code>sign()</code> 방법을 공급합니다. 단일 <code>access_token</code> 속성을 가진 간단한 객체로 토큰을 돌려드립니다. 우리는 <code>sub</code>의 <code>userId</code> 값을 보유하는 것을 주장합니다. JWT 표준을 일관성있게합니다.</p>
<p>다음, <code>AuthModule</code>을 업데이트하여 새로운 의존성을 가져와 <code>JwtModule</code>를 구성합니다.</p>
<p>먼저 <code>auth</code> 폴더에서 <code>constants.ts</code>을 만들고 다음 코드를 추가하십시오.</p>
<pre data-lang='typescript title="auth/constants.ts"'><code>export const jwtConstants = {
  secret: 'DO NOT USE THIS VALUE. INSTEAD, CREATE A COMPLEX SECRET AND KEEP IT SAFE OUTSIDE OF THE SOURCE CODE.',
};</code></pre>
<pre data-lang='javascript title="auth/constants"'><code>export const jwtConstants = {
  secret: 'DO NOT USE THIS VALUE. INSTEAD, CREATE A COMPLEX SECRET AND KEEP IT SAFE OUTSIDE OF THE SOURCE CODE.',
};</code></pre>
<p>JWT 서명과 검증 단계 사이에 우리의 키를 공유하기 위해 이것을 사용합니다.</p>
<blockquote>
<p>경고 이 열쇠를 공개적으로 노출하지 마십시오. 우리는 그것을 명확하게하기 위하여 여기에서 행해집니다 부호가 행해지는 것을, 그러나 생산 체계에서 당신은 비밀 vault와 같은 이 열쇠를, 환경 변하기 쉬운, 또는 윤곽 서비스 보호해야 합니다.</p>
</blockquote>
<p>이제 <code>auth</code> 폴더에서 <code>auth.module.ts</code>을 열고 다음과 같이 업데이트하십시오.</p>
<pre data-lang='typescript title="auth/auth.module"'><code>import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { LocalStrategy } from './local.strategy.js';
import { UsersModule } from '../users/users.module.js';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { jwtConstants } from './constants.js';

@Module({
  imports: [
    UsersModule,
    PassportModule,
    JwtModule.register({
      secret: jwtConstants.secret,
      signOptions: { expiresIn: '60s' },
    }),
  ],
  providers: [AuthService, LocalStrategy],
  exports: [AuthService],
})
export class AuthModule {}</code></pre>
<pre data-lang='javascript title="auth/auth.module"'><code>import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { LocalStrategy } from './local.strategy.js';
import { UsersModule } from '../users/users.module.js';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { jwtConstants } from './constants.js';

@Module({
  imports: [
    UsersModule,
    PassportModule,
    JwtModule.register({
      secret: jwtConstants.secret,
      signOptions: { expiresIn: '60s' },
    }),
  ],
  providers: [AuthService, LocalStrategy],
  exports: [AuthService],
})
export class AuthModule {}</code></pre>
<p><code>JwtModule</code>을 <code>register()</code>로 구성하여 구성 객체에 전달합니다. Nest <code>JwtModule</code>에 대한 <a href="https://github.com/nestjs/jwt/blob/master/README.md">@nestjs/jwt README</a>를 참조하고, 사용 가능한 구성 옵션에 대한 세부 정보를 <code>jsonwebtoken</code> 사용 설명서를 참조하십시오. <a href="https://github.com/auth0/node-jsonwebtoken#usage">↗ jsonwebtoken usage documentation</a></p>
<p>이제 JWT를 돌려 <code>/auth/login</code> 경로를 업데이트 할 수 있습니다.</p>
<pre data-lang='typescript title="app.controller.ts"'><code>import { Controller, Request, Post, UseGuards } from '@nestjs/common';
import { LocalAuthGuard } from './auth/local-auth.guard.js';
import { AuthService } from './auth/auth.service.js';

@Controller()
export class AppController {
  constructor(private authService: AuthService) {}

  @UseGuards(LocalAuthGuard)
  @Post('auth/login')
  async login(@Request() req: any) {
    return this.authService.login(req.user);
  }
}</code></pre>
<pre data-lang='javascript title="app.controller.js"'><code>import { Controller, Dependencies, Bind, Request, Post, UseGuards } from '@nestjs/common';
import { LocalAuthGuard } from './auth/local-auth.guard.js';
import { AuthService } from './auth/auth.service.js';

@Dependencies(AuthService)
@Controller()
export class AppController {
  constructor(authService) {
    this.authService = authService;
  }

  @UseGuards(LocalAuthGuard)
  @Post('auth/login')
  @Bind(Request())
  async login(req) {
    return this.authService.login(req.user);
  }
}</code></pre>
<p>cURL을 다시 사용하여 경로 테스트합니다. <code>UsersService</code>에서 하드 코딩 <code>user</code> 객체의 모든 것을 사용할 수 있습니다.</p>
<pre data-lang="bash"><code>$ # POST to /auth/login
$ curl -X POST http://localhost:3000/auth/login -d '{"username": "john", "password": "changeme"}' -H "Content-Type: application/json"
$ # result -&gt; {"access_token":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."}
$ # Note: above JWT truncated</code></pre>
<h2 id="implementing-passport-jwt">Passport JWT를 구현하는 설명.</h2>
<p>우리는 지금 우리의 최종 요구 사항을 해결 할 수 있습니다 : 요청에 유효한 JWT를 필요로하여 엔드 포인트를 보호. Passport은 여기도, JSON Web Tokens를 사용하여 RESTful endpoints를 확보하기위한 Passport jwt 전략. <code>auth</code> 폴더에서 <code>jwt.strategy.ts</code>라는 파일을 생성하고 다음 코드를 추가하십시오. <a href="https://github.com/mikenicholson/passport-jwt">↗ passport-jwt</a></p>
<pre data-lang='typescript title="auth/jwt.strategy"'><code>import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';
import { jwtConstants } from './constants.js';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: jwtConstants.secret,
    });
  }

  async validate(payload: any) {
    return { userId: payload.sub, username: payload.username };
  }
}</code></pre>
<pre data-lang='javascript title="auth/jwt.strategy"'><code>import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';
import { jwtConstants } from './constants.js';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: jwtConstants.secret,
    });
  }

  async validate(payload) {
    return { userId: payload.sub, username: payload.username };
  }
}</code></pre>
<p><code>JwtStrategy</code>을 통해 모든 Passport 전략에 대해 먼저 설명한 동일한 요리법을 따르고 있습니다. 이 전략은 일부 초기화가 필요하므로 <code>super()</code> 통화의 옵션 객체를 전달합니다. 전체 목록의 Passport jwt 전략 옵션 보기. 우리의 경우, 이러한 옵션은: <a href="https://github.com/mikenicholson/passport-jwt#configure-strategy">↗ passport-jwt strategy options</a></p>
<ul>
<li><code>jwtFromRequest</code>: JWT가 <code>Request</code>에서 추출되는 방법을 공급합니다. 우리는 우리의 API 요청의 <code>Authorization</code> 헤더에 베어 토큰을 공급하는 표준 접근 방식을 사용합니다. 다른 옵션에 대한 요청에 JWT 추출 참조. <a href="https://github.com/mikenicholson/passport-jwt#extracting-the-jwt-from-the-request">↗ extracting the JWT from the request</a></li>
<li><code>ignoreExpiration</code>: 명시 적으로, 우리는 JWT가 Passport 모듈에 만료되지 않은 것을 보장하는 기본 <code>false</code> 값을 설정한다. 우리의 루트가 만료 된 JWT를 수신하면 요청은 <code>401 Unauthorized</code> 응답으로 거부됩니다.</li>
<li><code>secretOrKey</code>: 토큰을 서명하기 위한 비대칭 비밀을 공급하는 expedient 선택권을 이용합니다. PEM 인코딩된 공공 키와 같은 다른 옵션은 생산 앱에 더 적합할 수 있습니다 (더 많은 정보를 위해 Passport jwt 전략 옵션 참조). 어떤 경우, 이전주의로, 이 비밀을 공개적으로 노출하지 마십시오. <a href="https://github.com/mikenicholson/passport-jwt#configure-strategy">↗ passport-jwt strategy options</a></li>
</ul>
<p><code>validate()</code> 방법은 일부 토론을받을 수 있습니다. JWT 전략을 위해, Passport은 먼저 JWT의 서명을 정의하고 JSON을 디코딩합니다. 그런 다음 <code>validate()</code> 메소드를 호출하여 단일 매개 변수로 디코딩 JSON을 전달합니다. JWT 서명 작업에 기반하여 이전에 서명하고 유효한 사용자에게 발행 된 유효한 토큰을받을 수 있습니다.</p>
<p>결과적으로, 우리의 <code>validate()</code> 콜백은 트리 바이알입니다: <code>userId</code> 및 사용자의 속성을 포함하는 객체를 반환합니다. <code>validate()</code>에서 반환된 값은 요청 객체의 사용자 속성이 됩니다.</p>
<p>또한 배열을 반환 할 수 있습니다, 첫 번째 값은 <code>user</code> 객체가되고 두 번째 값이 <code>authInfo</code> 객체 (<code>req.authInfo</code>)가됩니다.</p>
<p>이 접근법은 다른 사업 논리를 공정으로 주입하기 위해 방 ('hooks', as it was)을 나타낸다. 예를 들어, 우리는 사용자에 대한 자세한 정보를 추출하는 우리의 검증 () 방법에 데이터베이스를 검색 할 수 있으며, 우리의 요청에서 사용할 수 있는 더 많은 enriched 사용자 객체를 결과로. 이것은 또한 우리가 더 많은 토큰 검증을하기로 결정할 수 있습니다. 예를 들어, <code>userId</code>를 찾고있는 것과 같은 토큰을 복제, 토큰 재발행을 수행 할 수 있습니다. 샘플 코드에서 여기에 구현 된 모델은 빠른 "stateless JWT"모델이며, 각 API 호출은 유효한 JWT의 존재에 따라 즉시 승인되고, 요청자 (its <code>userId</code> 및 사용자 이름)에 대한 작은 비트는 우리의 요청 파이프라인에서 사용할 수 있습니다.</p>
<p><code>AuthModule</code>의 프로바이더로 새로운 <code>JwtStrategy</code>를 추가하십시오:</p>
<pre data-lang='typescript title="auth/auth.module"'><code>import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { LocalStrategy } from './local.strategy.js';
import { JwtStrategy } from './jwt.strategy.js';
import { UsersModule } from '../users/users.module.js';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { jwtConstants } from './constants.js';

@Module({
  imports: [
    UsersModule,
    PassportModule,
    JwtModule.register({
      secret: jwtConstants.secret,
      signOptions: { expiresIn: '60s' },
    }),
  ],
  providers: [AuthService, LocalStrategy, JwtStrategy],
  exports: [AuthService],
})
export class AuthModule {}</code></pre>
<pre data-lang='javascript title="auth/auth.module"'><code>import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { LocalStrategy } from './local.strategy.js';
import { JwtStrategy } from './jwt.strategy.js';
import { UsersModule } from '../users/users.module.js';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { jwtConstants } from './constants.js';

@Module({
  imports: [
    UsersModule,
    PassportModule,
    JwtModule.register({
      secret: jwtConstants.secret,
      signOptions: { expiresIn: '60s' },
    }),
  ],
  providers: [AuthService, LocalStrategy, JwtStrategy],
  exports: [AuthService],
})
export class AuthModule {}</code></pre>
<p>JWT에 서명했을 때 사용되는 동일한 비밀을 가져가면 Passport과 <code>AuthService</code>에서 수행 된 서명 단계가 일반적인 비밀을 사용합니다.</p>
<p>마지막으로, 내장 <code>AuthGuard</code>를 확장하는 <code>JwtAuthGuard</code> 클래스를 정의합니다.</p>
<pre data-lang='typescript title="auth/jwt-auth.guard"'><code>import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}</code></pre>
<h2 id="implement-protected-route-and-jwt-strategy-guards">보호된 경로 및 JWT 전략 감시를 실시</h2>
<p>우리는 이제 보호 된 루트와 관련 된 가드를 구현할 수 있습니다.</p>
<p><code>app.controller.ts</code> 파일을 열고 아래와 같이 업데이트하십시오.</p>
<pre data-lang='typescript title="app.controller.ts"'><code>import { Controller, Get, Request, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from './auth/jwt-auth.guard.js';
import { LocalAuthGuard } from './auth/local-auth.guard.js';
import { AuthService } from './auth/auth.service.js';

@Controller()
export class AppController {
  constructor(private authService: AuthService) {}

  @UseGuards(LocalAuthGuard)
  @Post('auth/login')
  async login(@Request() req: any) {
    return this.authService.login(req.user);
  }

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  getProfile(@Request() req: any) {
    return req.user;
  }
}</code></pre>
<pre data-lang='javascript title="app.controller.js"'><code>import { Controller, Dependencies, Bind, Get, Request, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from './auth/jwt-auth.guard.js';
import { LocalAuthGuard } from './auth/local-auth.guard.js';
import { AuthService } from './auth/auth.service.js';

@Dependencies(AuthService)
@Controller()
export class AppController {
  constructor(authService) {
    this.authService = authService;
  }

  @UseGuards(LocalAuthGuard)
  @Post('auth/login')
  @Bind(Request())
  async login(req) {
    return this.authService.login(req.user);
  }

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  @Bind(Request())
  getProfile(req) {
    return req.user;
  }
}</code></pre>
<p>다시 한번 <code>AuthGuard</code>을 적용하고, 이번에는 Passport <code>jwt</code> 기본 이름, <code>jwt</code>에 등록 된 전략을 호출하는 것입니다. <code>GET /profile</code> 경로가 히트되면, 보안은 사용자 정의 구성 Passport <code>jwt</code> 전략을 호출하고 JWT를 유효하며 <code>user</code> 속성을 <code>Request</code> 객체로 할당합니다.</p>
<p>앱을 실행하고, cURL을 사용하여 경로를 테스트합니다.</p>
<pre data-lang="bash"><code>$ # GET /profile
$ curl http://localhost:3000/profile
$ # result -&gt; {"message":"Unauthorized","statusCode":401}

$ # POST /auth/login
$ curl -X POST http://localhost:3000/auth/login -d '{"username": "john", "password": "changeme"}' -H "Content-Type: application/json"
$ # result -&gt; {"access_token":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2Vybm... }

$ # GET /profile using access_token returned from previous step as bearer code
$ curl http://localhost:3000/profile -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2Vybm..."
$ # result -&gt; {"userId":1,"username":"john"}</code></pre>
<p><code>AuthModule</code>에서, 우리는 60 초 후에 만료되는 JWT를 형성했습니다. 이것은 실제 애플리케이션에 너무 짧은 가능성이 있으며, 토큰 만료의 세부 사항과 새로 고침은이 문서의 범위를 넘어있다. 우리는 JWTs와 Passport - jwt 전략의 중요한 품질을 입증하기 위해 선택 : <code>GET /profile</code> 요청을 보내기 전에 인증 후 60 초를 기다리면 <code>401 Unauthorized</code> 응답을 받게됩니다. Passport은 JWT의 만료 시간을 자동으로 체크하므로 애플리케이션이 필요하지 않습니다.</p>
<p>이 JWT 인증 구현을 완료합니다. JavaScript 클라이언트( Angular, React, 또는 Vue 앱과 같은) 및 기타 클라이언트는 이제 API 서버로 안전하게 인증 및 통신할 수 있습니다.</p>
<h2 id="extending-guards">확장 가드</h2>
<p>대부분의 경우, 제공된 <code>AuthGuard</code> 클래스를 사용하는 것은 충분합니다. 그러나, 당신은 기본 오류 처리 또는 인증 논리를 확장 할 수 있습니다. 이렇게하려면 내장 클래스를 확장하고 하위 클래스의 방법을 배제합니다.</p>
<pre data-lang="typescript"><code>import {
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  canActivate(context: ExecutionContext) {
    // Add your custom authentication logic here
    // for example, call super.logIn(request) to establish a session.
    return super.canActivate(context);
  }

  handleRequest(err: any, user: any, info: any) {
    // You can throw an exception based on either "info" or "err" arguments
    if (err || !user) {
      throw err || new UnauthorizedException();
    }
    return user;
  }
}</code></pre>
<p>기본 오류 처리 및 인증 논리를 확장하는 외에도, 당신은 인증이 전략의 사슬을 통해 이동할 수 있습니다. 성공, 리디렉션, 또는 오류가 사슬을 halts. 인증 실패는 시리즈의 각 전략을 통해 진행되며, 인증은 모든 전략이 실패한 경우에만 실패합니다.</p>
<pre data-lang="typescript"><code>export class JwtAuthGuard extends AuthGuard(['strategy_jwt_1', 'strategy_jwt_2', '...']) { ... }</code></pre>
<h2 id="enable-authentication-globally">전 세계적으로 Enable 인증</h2>
<p>대부분의 엔드포인트가 기본적으로 보호되어야 하는 경우, 글로벌 가드로 인증 가드를 등록할 수 있습니다. 각 컨트롤러에서 <code>@UseGuards()</code> 데코레이터를 사용하는 대신, 당신은 그 다음 공공해야 루트를 플래그. <a href="#/guards#binding-guards">↗ global guard</a></p>
<p>먼저, 다음 건설을 사용하여 글로벌 가드로서 <code>JwtAuthGuard</code>을 등록하십시오 (모든 모듈에서) :</p>
<pre data-lang="typescript"><code>providers: [
  {
    provide: APP_GUARD,
    useClass: JwtAuthGuard,
  },
],</code></pre>
<p>이 곳에서 Nest는 <code>JwtAuthGuard</code>을 모든 엔드포인트에 자동으로 바인딩합니다.</p>
<p>다음, 공공로 경로 선언 메커니즘을 제공합니다. 이를 위해 <code>SetMetadata</code> 데코레이터 공장 기능을 사용하여 사용자 정의 데코레이터를 만듭니다.</p>
<pre data-lang="typescript"><code>import { SetMetadata } from '@nestjs/common';

export const IS_PUBLIC_KEY = 'isPublic';
export const Public = () =&gt; SetMetadata(IS_PUBLIC_KEY, true);</code></pre>
<p>위의 파일 내보내기 두 상수 : <code>IS_PUBLIC_KEY</code>라는 우리의 메타 데이터 키, 그리고 <code>Public</code>라는 새로운 데코레이터 자체, <code>SkipAuth</code>, <code>AllowAnon</code> 이름을 지정하거나 프로젝트에 맞는 것을 할 수 있습니다.</p>
<p>주문 <code>@Public()</code> 데코레이터로, 당신은 다음과 같이 어떤 방법을 꾸미기 위하여 그것을 사용할 수 있습니다:</p>
<pre data-lang="typescript"><code>@Public()
@Get()
findAll() {
  return [];
}</code></pre>
<p>마지막으로 <code>JwtAuthGuard</code>은 <code>"isPublic"</code> 메타데이터가 발견될 때 <code>true</code>를 돌려야 합니다. 이를 위해 <code>Reflector</code> 클래스를 사용하세요. (Guards 장에서 모두 넣어 보세요). <a href="#/guards#putting-it-all-together">↗ putting it all together</a></p>
<pre data-lang="typescript"><code>@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  constructor(private reflector: Reflector) {
    super();
  }

  canActivate(context: ExecutionContext) {
    const isPublic = this.reflector.getAllAndOverride&lt;boolean&gt;(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (isPublic) {
      return true;
    }
    return super.canActivate(context);
  }
}</code></pre>
<h2 id="request-scoped-strategies">Request-scoped 전략</h2>
<p>Passport API는 도서관의 글로벌 인스턴스와 함께 전략을 등록하는 것을 기반으로 합니다. 따라서, 전략은 요청 의존 옵션이 있거나 요청에 따라 역동적으로 즉시 처리 할 수 있도록 설계되지 않습니다 (요구경 프로바이더에 대해 더 자세히 알아 보려면 <a href="#/fundamentals/injection-scopes">주입 범위</a>를 참조하십시오). 요청을 할 전략을 구성하면 Nest는 특정 경로에 묶지 않고, "request-scoped"전략이 주어진 요청을 실행할 수 없다는 것을 결정하는 방법이 없습니다.</p>
<p>그러나, 당신은 역동적으로 전략 내의 request-scoped 프로바이더를 해결할 수 있습니다. 이를 위해, 단위 참고 특징을 사용하십시오. <a href="#/fundamentals/module-ref">↗ module reference</a></p>
<p>먼저 <code>local.strategy.ts</code> 파일을 열고 <code>ModuleRef</code>를 보통의 방법으로 주입하십시오.</p>
<pre data-lang="typescript"><code>constructor(private moduleRef: ModuleRef) {
  super({
    passReqToCallback: true,
  });
}</code></pre>
<blockquote>
<p><code>ModuleRef</code> 클래스는 <code>@nestjs/core</code> 패키지에서 가져온 것입니다.</p>
</blockquote>
<p><code>passReqToCallback</code> 구성 속성을 <code>true</code>로 설정해야 합니다.</p>
<p>다음 단계에서 요청 인스턴스는 새로운 것을 생성하는 대신 현재 컨텍스트 식별자를 얻기 위해 사용됩니다 (현재 서브 트리를 얻기 위해 요청 컨텍스트에 대해 더 자세히 알아 보려면). <a href="#/fundamentals/module-ref#getting-current-sub-tree">↗ getting the current sub-tree</a></p>
<p>이제 <code>LocalStrategy</code> 클래스의 <code>validate()</code> 메소드 내부는 <code>ContextIdFactory</code> 클래스의 <code>getByRequest()</code> 메소드를 사용하여 요청 객체를 기반으로 컨텍스트 ID를 생성하고 <code>resolve()</code> 통화로 전달합니다.</p>
<pre data-lang="typescript"><code>async validate(
  request: Request,
  username: string,
  password: string,
) {
  const contextId = ContextIdFactory.getByRequest(request);
  // "AuthService" is a request-scoped provider
  const authService = await this.moduleRef.resolve(AuthService, contextId);
  ...
}</code></pre>
<p>위의 예에서 <code>resolve()</code> 메소드는 <code>AuthService</code> 프로바이더의 요청면을 비동기적으로 반환합니다 (<code>AuthService</code>가 요청면 프로바이더로 표시되어 있음).</p>
<h2 id="customize-passport">Passport을 사용자 정의합니다.</h2>
<p>가드 통화 Passport을 사용자 정의하려면 <code>PassportModule.register()</code> 방법의 옵션을 통과하십시오. <code>defaultStrategy</code> 및 <code>property</code> 외에도 <code>@nestjs/passport</code>는 자체를 사용하므로 Passport <code>authenticate()</code> 통화로 전달되므로 사용 가능한 옵션은 구현되는 전략에 따라 달라집니다. 예를 들면:</p>
<pre data-lang="typescript"><code>PassportModule.register({ session: true });</code></pre>
<p>구성자에서 <code>super()</code>에 옵션을 지정하여 전략을 구성할 수 있습니다. 예를 들어, 로컬 전략을 위한:</p>
<pre data-lang="typescript"><code>constructor(private authService: AuthService) {
  super({
    usernameField: 'email',
    passwordField: 'password',
  });
}</code></pre>
<p>유효한 재산명을 위한 공식 Passport 웹사이트를 보십시오. <a href="http://www.passportjs.org/docs/oauth/">↗ Passport website</a></p>
<h2 id="named-strategies">Named 전략</h2>
<p>전략을 구현할 때, <code>PassportStrategy()</code> 함수에 두 번째 인수를 전달함으로써 이름을 지정할 수 있습니다. 그렇지 않으면 각 전략은 기본 이름(예: JWT 전략의 <code>'jwt'</code>)을 사용합니다.</p>
<pre data-lang="typescript"><code>export class JwtStrategy extends PassportStrategy(Strategy, 'myjwt')</code></pre>
<p>당신은 <code>@UseGuards(AuthGuard('myjwt'))</code> 같은 데코레이터와 그것을 참조.</p>
<h2 id="graphql">GraphQL</h2>
<p><a href="#/graphql/quick-start">GraphQL</a>을 가진 <code>AuthGuard</code>를 사용하려면, 붙박이 <code>AuthGuard</code> 종류를 확장하고 <code>getRequest()</code> 방법을 과도하게 합니다.</p>
<pre data-lang="typescript"><code>@Injectable()
export class GqlAuthGuard extends AuthGuard('jwt') {
  getRequest(context: ExecutionContext) {
    const ctx = GqlExecutionContext.create(context);
    return ctx.getContext().req;
  }
}</code></pre>
<p>GraphQL 해결사에서 현재 인증된 사용자를 얻으려면 <code>@CurrentUser()</code> 데코레이터를 정의하십시오.</p>
<pre data-lang="typescript"><code>import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';

export const CurrentUser = createParamDecorator(
  (data: unknown, context: ExecutionContext) =&gt; {
    const ctx = GqlExecutionContext.create(context);
    return ctx.getContext().req.user;
  },
);</code></pre>
<p>당신의 결심자에 있는 꾸미기를 이용하기 위하여는, 당신의 질문 또는 묵술의 모수로 포함합니다:</p>
<pre data-lang="typescript"><code>@Query(() =&gt; User)
@UseGuards(GqlAuthGuard)
whoAmI(@CurrentUser() user: User) {
  return this.usersService.findById(user.id);
}</code></pre>
<p>Passport 지역 전략을 위해 GraphQL 컨텍스트의 인수를 요청 신체에 추가해야하므로 Passport은 유효성을 위해 접근 할 수 있습니다. 그렇지 않으면 <code>Unauthorized</code> 오류가 발생합니다.</p>
<pre data-lang="typescript"><code>@Injectable()
export class GqlLocalAuthGuard extends AuthGuard('local') {
  getRequest(context: ExecutionContext) {
    const gqlExecutionContext = GqlExecutionContext.create(context);
    const gqlContext = gqlExecutionContext.getContext();
    const gqlArgs = gqlExecutionContext.getArgs();

    gqlContext.req.body = { ...gqlContext.req.body, ...gqlArgs };
    return gqlContext.req;
  }
}</code></pre>
`,
  en: `<p><a href="https://github.com/jaredhanson/passport">Passport</a> is the most popular Node.js authentication library, well known in the community and used in many production applications. You can integrate it with a <strong>Nest</strong> application using the <code>@nestjs/passport</code> module. At a high level, Passport executes a series of steps to:</p>
<ul>
<li>Authenticate a user by verifying their "credentials" (such as username/password, JSON Web Token (<a href="https://jwt.io/">JWT</a>), or identity token from an Identity Provider)</li>
<li>Manage authenticated state (by issuing a portable token, such as a JWT, or creating an <a href="https://github.com/expressjs/session">Express session</a>)</li>
<li>Attach information about the authenticated user to the <code>Request</code> object for further use in route handlers</li>
</ul>
<p>Passport has a rich ecosystem of <a href="http://www.passportjs.org/">strategies</a> that implement various authentication mechanisms. While simple in concept, the set of Passport strategies to choose from is large and varied. Passport abstracts these varied steps into a standard pattern, and the <code>@nestjs/passport</code> module wraps this pattern in familiar Nest constructs.</p>
<p>In this chapter, we'll implement a complete end-to-end authentication solution for a RESTful API server using these modules. You can follow the steps in this chapter to build the complete example, and apply the same concepts to implement any Passport strategy and customize your authentication scheme.</p>
<h2 id="authentication-requirements">Authentication requirements</h2>
<p>For this use case, clients start by authenticating with a username and password. Once authenticated, the server issues a JWT that the client can send as a <a href="https://tools.ietf.org/html/rfc6750">bearer token in an authorization header</a> on subsequent requests to prove authentication. We'll also create a protected route that is accessible only to requests that contain a valid JWT.</p>
<p>We'll start with the first requirement: authenticating a user. We'll then extend that by issuing a JWT. Finally, we'll create a protected route that checks for a valid JWT on the request.</p>
<p>First, install the required packages. Passport provides a strategy called <a href="https://github.com/jaredhanson/passport-local">passport-local</a> that implements a username/password authentication mechanism, which suits this part of our use case.</p>
<pre data-lang="bash"><code>$ npm install --save @nestjs/passport passport passport-local
$ npm install --save-dev @types/passport-local</code></pre>
<blockquote>
<p><strong>Notice</strong> For <strong>any</strong> Passport strategy you choose, you always need the <code>@nestjs/passport</code> and <code>passport</code> packages. You also need the strategy-specific package (e.g., <code>passport-jwt</code> or <code>passport-local</code>) that implements the authentication strategy you are building. You can also install the type definitions for the strategy, as shown above with <code>@types/passport-local</code>, to get type checking and editor assistance while writing TypeScript code.</p>
</blockquote>
<h2 id="implementing-passport-strategies">Implementing Passport strategies</h2>
<p>We're now ready to implement the authentication feature. We'll start with an overview of the process used for <strong>any</strong> Passport strategy. It's helpful to think of Passport as a mini framework in itself. It abstracts the authentication process into a few basic steps that you customize based on the strategy you're implementing. It's like a framework because you configure it by supplying customization parameters (as plain JSON objects) and custom code in the form of callback functions, which Passport calls at the appropriate time. The <code>@nestjs/passport</code> module wraps this framework in a Nest-style package, so that it integrates naturally into a Nest application. We'll use <code>@nestjs/passport</code> below, but first, let's consider how <strong>vanilla Passport</strong> works.</p>
<p>In vanilla Passport, you configure a strategy by providing two things:</p>
<ol>
<li>A set of options that are specific to that strategy. For example, in a JWT strategy, you might provide a secret to sign tokens.</li>
<li>A "verify callback", which is where you tell Passport how to interact with your user store (where you manage user accounts). Here, you verify whether a user exists (and/or create a new user), and whether their credentials are valid. Passport expects this callback to return a full user if the validation succeeds, or <code>null</code> if it fails (failure means either that the user is not found or, in the case of passport-local, that the password does not match).</li>
</ol>
<p>With <code>@nestjs/passport</code>, you configure a Passport strategy by extending the <code>PassportStrategy</code> class. You pass the strategy options (item 1 above) by calling <code>super()</code> in your subclass's constructor, optionally with an options object. You provide the verify callback (item 2 above) by implementing a <code>validate()</code> method in your subclass.</p>
<p>We'll start by generating an <code>AuthModule</code> and in it, an <code>AuthService</code>:</p>
<pre data-lang="bash"><code>$ nest g module auth
$ nest g service auth</code></pre>
<p>The <code>AuthService</code> will rely on a <code>UsersService</code> that encapsulates user operations, so generate that module and service now as well:</p>
<pre data-lang="bash"><code>$ nest g module users
$ nest g service users</code></pre>
<p>Replace the default contents of these generated files as shown below. In this sample app, <code>UsersService</code> keeps a hard-coded, in-memory list of users and exposes a <code>findOne()</code> method that looks up a user by username. In a real application, this is where you build your user model and persistence layer with your library of choice (e.g., TypeORM, Sequelize, Mongoose).</p>
<pre data-lang='typescript title="users/users.service"'><code>import { Injectable } from '@nestjs/common';

// This should be a real class/interface representing a user entity
export type User = any;

@Injectable()
export class UsersService {
  private readonly users = [
    {
      userId: 1,
      username: 'john',
      password: 'changeme',
    },
    {
      userId: 2,
      username: 'maria',
      password: 'guess',
    },
  ];

  async findOne(username: string): Promise&lt;User | undefined&gt; {
    return this.users.find(user =&gt; user.username === username);
  }
}</code></pre>
<pre data-lang='javascript title="users/users.service"'><code>import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  constructor() {
    this.users = [
      {
        userId: 1,
        username: 'john',
        password: 'changeme',
      },
      {
        userId: 2,
        username: 'maria',
        password: 'guess',
      },
    ];
  }

  async findOne(username) {
    return this.users.find(user =&gt; user.username === username);
  }
}</code></pre>
<p>In the <code>UsersModule</code>, the only change needed is to add the <code>UsersService</code> to the <code>exports</code> array of the <code>@Module()</code> decorator, so that it's visible outside this module (we'll use it in our <code>AuthService</code> shortly).</p>
<pre data-lang='typescript title="users/users.module"'><code>import { Module } from '@nestjs/common';
import { UsersService } from './users.service.js';

@Module({
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}</code></pre>
<pre data-lang='javascript title="users/users.module"'><code>import { Module } from '@nestjs/common';
import { UsersService } from './users.service.js';

@Module({
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}</code></pre>
<p>Our <code>AuthService</code> retrieves a user and verifies the password. We create a <code>validateUser()</code> method for this purpose. In the code below, we use object rest syntax to strip the <code>password</code> property from the user object before returning it. Our Passport local strategy will call the <code>validateUser()</code> method in a moment.</p>
<pre data-lang='typescript title="auth/auth.service"'><code>import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';

@Injectable()
export class AuthService {
  constructor(private usersService: UsersService) {}

  async validateUser(username: string, pass: string): Promise&lt;any&gt; {
    const user = await this.usersService.findOne(username);
    if (user &amp;&amp; user.password === pass) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }
}</code></pre>
<pre data-lang='javascript title="auth/auth.service"'><code>import { Injectable, Dependencies } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';

@Injectable()
@Dependencies(UsersService)
export class AuthService {
  constructor(usersService) {
    this.usersService = usersService;
  }

  async validateUser(username, pass) {
    const user = await this.usersService.findOne(username);
    if (user &amp;&amp; user.password === pass) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }
}</code></pre>
<blockquote>
<p><strong>Warning</strong> In a real application, never store a password in plain text. Instead, use a library like <a href="https://github.com/kelektiv/node.bcrypt.js#readme">bcrypt</a> with a salted one-way hash algorithm. With that approach, you store only hashed passwords and compare the stored hash to a hashed version of the <strong>incoming</strong> password, so user passwords are never stored or exposed in plain text. To keep our sample app simple, we violate that rule and use plain text. <strong>Don't do this in your real app.</strong></p>
</blockquote>
<p>Now, update the <code>AuthModule</code> to import the <code>UsersModule</code>.</p>
<pre data-lang='typescript title="auth/auth.module"'><code>import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { UsersModule } from '../users/users.module.js';

@Module({
  imports: [UsersModule],
  providers: [AuthService],
})
export class AuthModule {}</code></pre>
<pre data-lang='javascript title="auth/auth.module"'><code>import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { UsersModule } from '../users/users.module.js';

@Module({
  imports: [UsersModule],
  providers: [AuthService],
})
export class AuthModule {}</code></pre>
<h2 id="implementing-passport-local">Implementing Passport local</h2>
<p>Now we can implement our Passport <strong>local authentication strategy</strong>. Create a file called <code>local.strategy.ts</code> in the <code>auth</code> folder and add the following code:</p>
<pre data-lang='typescript title="auth/local.strategy"'><code>import { Strategy } from 'passport-local';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service.js';

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(private authService: AuthService) {
    super();
  }

  async validate(username: string, password: string): Promise&lt;any&gt; {
    const user = await this.authService.validateUser(username, password);
    if (!user) {
      throw new UnauthorizedException();
    }
    return user;
  }
}</code></pre>
<pre data-lang='javascript title="auth/local.strategy"'><code>import { Strategy } from 'passport-local';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException, Dependencies } from '@nestjs/common';
import { AuthService } from './auth.service.js';

@Injectable()
@Dependencies(AuthService)
export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(authService) {
    super();
    this.authService = authService;
  }

  async validate(username, password) {
    const user = await this.authService.validateUser(username, password);
    if (!user) {
      throw new UnauthorizedException();
    }
    return user;
  }
}</code></pre>
<p>We've followed the recipe described earlier for all Passport strategies. Our use of passport-local needs no configuration options, so the constructor calls <code>super()</code> without an options object.</p>
<blockquote>
<p><strong>Hint</strong> You can pass an options object in the call to <code>super()</code> to customize the behavior of the Passport strategy. In this example, the passport-local strategy by default expects properties called <code>username</code> and <code>password</code> in the request body. Pass an options object to specify different property names, for example: <code>super({ usernameField: 'email' })</code>. See the <a href="http://www.passportjs.org/docs/configure/">Passport documentation</a> for more information.</p>
</blockquote>
<p>We've also implemented the <code>validate()</code> method. For each strategy, Passport calls the verify function (implemented with the <code>validate()</code> method in <code>@nestjs/passport</code>) with a strategy-specific set of parameters. For the local strategy, Passport expects a <code>validate()</code> method with the following signature: <code>validate(username: string, password: string): any</code>.</p>
<p>Most of the validation work is done in our <code>AuthService</code> (with the help of our <code>UsersService</code>), so this method is short. The <code>validate()</code> method for <strong>any</strong> Passport strategy follows a similar pattern, varying only in how credentials are represented. If a user is found and the credentials are valid, the method returns the user so that Passport can complete its tasks (e.g., creating the <code>user</code> property on the <code>Request</code> object), and the request handling pipeline can continue. If not, it throws an exception and lets our <a href="#/exception-filters">exceptions layer</a> handle it.</p>
<p>Typically, the only significant difference in the <code>validate()</code> method for each strategy is <strong>how</strong> you determine whether a user exists and is valid. For example, in a JWT strategy, depending on requirements, we may check whether the <code>userId</code> carried in the decoded token matches a record in our user database, or appears in a list of revoked tokens. This pattern of subclassing and implementing strategy-specific validation is consistent and extensible.</p>
<p>Next, configure the <code>AuthModule</code> to use the Passport features we just defined. Update <code>auth.module.ts</code> to look like this:</p>
<pre data-lang='typescript title="auth/auth.module"'><code>import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { UsersModule } from '../users/users.module.js';
import { PassportModule } from '@nestjs/passport';
import { LocalStrategy } from './local.strategy.js';

@Module({
  imports: [UsersModule, PassportModule],
  providers: [AuthService, LocalStrategy],
})
export class AuthModule {}</code></pre>
<pre data-lang='javascript title="auth/auth.module"'><code>import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { UsersModule } from '../users/users.module.js';
import { PassportModule } from '@nestjs/passport';
import { LocalStrategy } from './local.strategy.js';

@Module({
  imports: [UsersModule, PassportModule],
  providers: [AuthService, LocalStrategy],
})
export class AuthModule {}</code></pre>
<h2 id="built-in-passport-guards">Built-in Passport Guards</h2>
<p>The <a href="#/guards">Guards</a> chapter describes the primary function of guards: to determine whether a request will be handled by the route handler. That remains true, and we'll use that standard capability soon. However, the <code>@nestjs/passport</code> module also introduces a new wrinkle that may be confusing at first, so let's discuss it now. From an authentication perspective, your app can be in one of two states:</p>
<ol>
<li>the user/client is <strong>not</strong> logged in (is not authenticated)</li>
<li>the user/client <strong>is</strong> logged in (is authenticated)</li>
</ol>
<p>In the first case (user is not logged in), we need to perform two distinct functions:</p>
<ul>
<li><p>Restrict the routes an unauthenticated user can access (i.e., deny access to restricted routes). We'll use guards in their familiar capacity to handle this function, by placing a guard on the protected routes. This guard checks for the presence of a valid JWT, so we'll build it later, once we are issuing JWTs.</p>
</li>
<li><p>Initiate the <strong>authentication step</strong> itself when a previously unauthenticated user attempts to log in. This is the step where we'll <strong>issue</strong> a JWT to a valid user. The client needs to <code>POST</code> username/password credentials to initiate authentication, so we'll set up a <code>POST /auth/login</code> route to handle that. The remaining question is how to invoke the passport-local strategy in that route.</p>
</li>
</ul>
<p>The answer is another, slightly different type of guard. The <code>@nestjs/passport</code> module provides a built-in guard that invokes the Passport strategy and kicks off the steps described above (retrieving credentials, running the verify function, creating the <code>user</code> property, etc.).</p>
<p>The second case (a logged-in user) relies on the standard type of guard discussed above to allow access to protected routes.</p>
<h2 id="login-route">Login route</h2>
<p>With the strategy in place, we can now implement a bare-bones <code>/auth/login</code> route and apply the built-in guard to initiate the passport-local flow.</p>
<p>Open the <code>app.controller.ts</code> file and replace its contents with the following:</p>
<pre data-lang='typescript title="app.controller.ts"'><code>import { Controller, Request, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Controller()
export class AppController {
  @UseGuards(AuthGuard('local'))
  @Post('auth/login')
  async login(@Request() req: any) {
    return req.user;
  }
}</code></pre>
<pre data-lang='javascript title="app.controller.js"'><code>import { Controller, Bind, Request, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Controller()
export class AppController {
  @UseGuards(AuthGuard('local'))
  @Post('auth/login')
  @Bind(Request())
  async login(req) {
    return req.user;
  }
}</code></pre>
<p><code>AuthGuard('local')</code> creates a guard that invokes the Passport strategy registered under the name <code>'local'</code>. When we extended the passport-local strategy, <code>@nestjs/passport</code> registered our <code>LocalStrategy</code> with Passport under that default name, which comes from the <code>passport-local</code> package. The name tells the guard which strategy to invoke when the app has multiple Passport strategies. We only have one strategy so far, but we'll add a second one shortly.</p>
<p>To test the route, we'll have <code>/auth/login</code> return the user for now. This also demonstrates another feature: the guard takes the value returned from the <code>validate()</code> method and assigns it to the <code>Request</code> object as <code>req.user</code>. Later, we'll replace this with code that creates and returns a JWT.</p>
<p>Since these are API routes, we'll test them using the widely available <a href="https://curl.se/">cURL</a> command-line tool. You can test with any of the <code>user</code> objects hard-coded in the <code>UsersService</code>.</p>
<pre data-lang="bash"><code>$ # POST to /auth/login
$ curl -X POST http://localhost:3000/auth/login -d '{"username": "john", "password": "changeme"}' -H "Content-Type: application/json"
$ # result -&gt; {"userId":1,"username":"john"}</code></pre>
<p>While this works, passing the strategy name directly to <code>AuthGuard()</code> introduces magic strings in the codebase. Instead, we recommend creating your own class, as shown below:</p>
<pre data-lang='typescript title="auth/local-auth.guard"'><code>import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class LocalAuthGuard extends AuthGuard('local') {}</code></pre>
<p>Now, update the <code>/auth/login</code> route handler to use the <code>LocalAuthGuard</code> instead:</p>
<pre data-lang="typescript"><code>@UseGuards(LocalAuthGuard)
@Post('auth/login')
async login(@Request() req: any) {
  return req.user;
}</code></pre>
<h2 id="logout-route">Logout route</h2>
<p>To log out, you can create an additional route that invokes <code>req.logout()</code> to clear the user's session. This approach is typical for session-based authentication, but it does not apply to JWTs. It requires Passport's session support (<code>express-session</code> together with the <code>passport.initialize()</code> and <code>passport.session()</code> middleware), which this recipe doesn't set up. Since Passport 0.6, <code>req.logout()</code> is asynchronous and requires a callback, so wrap it in a promise:</p>
<pre data-lang="typescript"><code>@UseGuards(LocalAuthGuard)
@Post('auth/logout')
async logout(@Request() req: any) {
  await new Promise&lt;void&gt;((resolve, reject) =&gt;
    req.logout((err: any) =&gt; (err ? reject(err) : resolve())),
  );
}</code></pre>
<h2 id="jwt-functionality">JWT functionality</h2>
<p>We're ready to move on to the JWT portion of our auth system. Let's review and refine our requirements:</p>
<ul>
<li>Allow users to authenticate with username/password, returning a JWT for use in subsequent calls to protected API endpoints. We're well on our way to meeting this requirement. To complete it, we need to write the code that issues a JWT.</li>
<li>Create API routes that are protected based on the presence of a valid JWT as a bearer token.</li>
</ul>
<p>Install a couple more packages to support the JWT requirements:</p>
<pre data-lang="bash"><code>$ npm install --save @nestjs/jwt passport-jwt
$ npm install --save-dev @types/passport-jwt</code></pre>
<p>The <a href="https://github.com/nestjs/jwt"><code>@nestjs/jwt</code></a> package is a utility package that helps with JWT manipulation. The <code>passport-jwt</code> package is the Passport package that implements the JWT strategy, and <code>@types/passport-jwt</code> provides its TypeScript type definitions.</p>
<p>Let's take a closer look at how a <code>POST /auth/login</code> request is handled. We've decorated the route with the <code>LocalAuthGuard</code>, which invokes the passport-local strategy. This means that:</p>
<ol>
<li>The route handler <strong>will only be invoked if the user has been validated</strong></li>
<li>The <code>req</code> parameter will contain a <code>user</code> property (populated by Passport during the passport-local authentication flow)</li>
</ol>
<p>With this in mind, we can now generate a real JWT and return it from this route. To keep our services cleanly modularized, we'll generate the JWT in the <code>AuthService</code>. Open the <code>auth.service.ts</code> file in the <code>auth</code> folder, inject the <code>JwtService</code>, and add the <code>login()</code> method, as shown:</p>
<pre data-lang='typescript title="auth/auth.service"'><code>import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService
  ) {}

  async validateUser(username: string, pass: string): Promise&lt;any&gt; {
    const user = await this.usersService.findOne(username);
    if (user &amp;&amp; user.password === pass) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  async login(user: any) {
    const payload = { username: user.username, sub: user.userId };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
</code></pre>
<pre data-lang='javascript title="auth/auth.service"'><code>import { Injectable, Dependencies } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
import { JwtService } from '@nestjs/jwt';

@Dependencies(UsersService, JwtService)
@Injectable()
export class AuthService {
  constructor(usersService, jwtService) {
    this.usersService = usersService;
    this.jwtService = jwtService;
  }

  async validateUser(username, pass) {
    const user = await this.usersService.findOne(username);
    if (user &amp;&amp; user.password === pass) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  async login(user) {
    const payload = { username: user.username, sub: user.userId };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}</code></pre>
<p>The <code>JwtService</code> from <code>@nestjs/jwt</code> supplies a <code>sign()</code> method that generates our JWT from a subset of the <code>user</code> object properties. We return the token as a simple object with a single <code>access_token</code> property. We use the <code>sub</code> claim to hold our <code>userId</code> value, to be consistent with JWT standards.</p>
<p>Next, update the <code>AuthModule</code> to import the new dependencies and configure the <code>JwtModule</code>.</p>
<p>First, create <code>constants.ts</code> in the <code>auth</code> folder and add the following code:</p>
<pre data-lang='typescript title="auth/constants.ts"'><code>export const jwtConstants = {
  secret: 'DO NOT USE THIS VALUE. INSTEAD, CREATE A COMPLEX SECRET AND KEEP IT SAFE OUTSIDE OF THE SOURCE CODE.',
};</code></pre>
<pre data-lang='javascript title="auth/constants"'><code>export const jwtConstants = {
  secret: 'DO NOT USE THIS VALUE. INSTEAD, CREATE A COMPLEX SECRET AND KEEP IT SAFE OUTSIDE OF THE SOURCE CODE.',
};</code></pre>
<p>We'll use this to share our key between the JWT signing and verifying steps.</p>
<blockquote>
<p><strong>Warning</strong> <strong>Do not expose this key publicly</strong>. We've done so here to make it clear what the code is doing, but in a production system <strong>you must protect this key</strong> using appropriate measures, such as a secrets vault, an environment variable, or a configuration service.</p>
</blockquote>
<p>Now, open <code>auth.module.ts</code> in the <code>auth</code> folder and update it to look like this:</p>
<pre data-lang='typescript title="auth/auth.module"'><code>import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { LocalStrategy } from './local.strategy.js';
import { UsersModule } from '../users/users.module.js';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { jwtConstants } from './constants.js';

@Module({
  imports: [
    UsersModule,
    PassportModule,
    JwtModule.register({
      secret: jwtConstants.secret,
      signOptions: { expiresIn: '60s' },
    }),
  ],
  providers: [AuthService, LocalStrategy],
  exports: [AuthService],
})
export class AuthModule {}</code></pre>
<pre data-lang='javascript title="auth/auth.module"'><code>import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { LocalStrategy } from './local.strategy.js';
import { UsersModule } from '../users/users.module.js';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { jwtConstants } from './constants.js';

@Module({
  imports: [
    UsersModule,
    PassportModule,
    JwtModule.register({
      secret: jwtConstants.secret,
      signOptions: { expiresIn: '60s' },
    }),
  ],
  providers: [AuthService, LocalStrategy],
  exports: [AuthService],
})
export class AuthModule {}</code></pre>
<p>We configure the <code>JwtModule</code> using <code>register()</code>, passing in a configuration object. See the <a href="https://github.com/nestjs/jwt/blob/master/README.md"><code>@nestjs/jwt</code> README</a> for more on the Nest <code>JwtModule</code>, and the <a href="https://github.com/auth0/node-jsonwebtoken#usage"><code>jsonwebtoken</code> usage documentation</a> for details on the available configuration options.</p>
<p>Now we can update the <code>/auth/login</code> route to return a JWT.</p>
<pre data-lang='typescript title="app.controller.ts"'><code>import { Controller, Request, Post, UseGuards } from '@nestjs/common';
import { LocalAuthGuard } from './auth/local-auth.guard.js';
import { AuthService } from './auth/auth.service.js';

@Controller()
export class AppController {
  constructor(private authService: AuthService) {}

  @UseGuards(LocalAuthGuard)
  @Post('auth/login')
  async login(@Request() req: any) {
    return this.authService.login(req.user);
  }
}</code></pre>
<pre data-lang='javascript title="app.controller.js"'><code>import { Controller, Dependencies, Bind, Request, Post, UseGuards } from '@nestjs/common';
import { LocalAuthGuard } from './auth/local-auth.guard.js';
import { AuthService } from './auth/auth.service.js';

@Dependencies(AuthService)
@Controller()
export class AppController {
  constructor(authService) {
    this.authService = authService;
  }

  @UseGuards(LocalAuthGuard)
  @Post('auth/login')
  @Bind(Request())
  async login(req) {
    return this.authService.login(req.user);
  }
}</code></pre>
<p>Test the routes using cURL again. You can use any of the <code>user</code> objects hard-coded in the <code>UsersService</code>.</p>
<pre data-lang="bash"><code>$ # POST to /auth/login
$ curl -X POST http://localhost:3000/auth/login -d '{"username": "john", "password": "changeme"}' -H "Content-Type: application/json"
$ # result -&gt; {"access_token":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."}
$ # Note: above JWT truncated</code></pre>
<h2 id="implementing-passport-jwt">Implementing Passport JWT</h2>
<p>We can now address our final requirement: protecting endpoints by requiring a valid JWT on the request. Passport helps here too, with the <a href="https://github.com/mikenicholson/passport-jwt">passport-jwt</a> strategy for securing RESTful endpoints with JSON Web Tokens. Start by creating a file called <code>jwt.strategy.ts</code> in the <code>auth</code> folder and add the following code:</p>
<pre data-lang='typescript title="auth/jwt.strategy"'><code>import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';
import { jwtConstants } from './constants.js';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: jwtConstants.secret,
    });
  }

  async validate(payload: any) {
    return { userId: payload.sub, username: payload.username };
  }
}</code></pre>
<pre data-lang='javascript title="auth/jwt.strategy"'><code>import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';
import { jwtConstants } from './constants.js';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: jwtConstants.secret,
    });
  }

  async validate(payload) {
    return { userId: payload.sub, username: payload.username };
  }
}</code></pre>
<p>With our <code>JwtStrategy</code>, we've followed the same recipe described earlier for all Passport strategies. This strategy requires some initialization, so we pass an options object in the <code>super()</code> call. See the <a href="https://github.com/mikenicholson/passport-jwt#configure-strategy">passport-jwt strategy options</a> for the full list. In our case, these options are:</p>
<ul>
<li><code>jwtFromRequest</code>: supplies the method by which the JWT is extracted from the <code>Request</code>. We use the standard approach of supplying a bearer token in the <code>Authorization</code> header of our API requests. See <a href="https://github.com/mikenicholson/passport-jwt#extracting-the-jwt-from-the-request">extracting the JWT from the request</a> for other options.</li>
<li><code>ignoreExpiration</code>: to be explicit, we set the default <code>false</code> value, which delegates the responsibility of ensuring that a JWT has not expired to the Passport module. If our route receives an expired JWT, the request is denied with a <code>401 Unauthorized</code> response.</li>
<li><code>secretOrKey</code>: we use the expedient option of supplying a symmetric secret for signing the token. Other options, such as a PEM-encoded public key, may be more appropriate for production apps (see the <a href="https://github.com/mikenicholson/passport-jwt#configure-strategy">passport-jwt strategy options</a> for more information). In any case, as cautioned earlier, <strong>do not expose this secret publicly</strong>.</li>
</ul>
<p>The <code>validate()</code> method deserves some discussion. For the JWT strategy, Passport first verifies the JWT's signature and decodes the JSON. It then invokes our <code>validate()</code> method, passing the decoded JSON as its single parameter. Based on the way JWT signing works, <strong>we're guaranteed to receive a valid token</strong> that we previously signed and issued to a valid user.</p>
<p>As a result, our <code>validate()</code> callback is trivial: it returns an object containing the <code>userId</code> and <code>username</code> properties. Recall that the value returned from <code>validate()</code> becomes the <code>user</code> property of the <code>Request</code> object.</p>
<p>You can also return an array, where the first value becomes the <code>user</code> object and the second value becomes the <code>authInfo</code> object (<code>req.authInfo</code>).</p>
<p>This approach also leaves room ('hooks', as it were) to inject other business logic into the process. For example, we could do a database lookup in our <code>validate()</code> method to extract more information about the user, resulting in a more enriched <code>user</code> object being available in our <code>Request</code>. This is also the place we may decide to do further token validation, such as looking up the <code>userId</code> in a list of revoked tokens, enabling us to perform token revocation. The model we've implemented here in our sample code is a fast, "stateless JWT" model, where each API call is immediately authorized based on the presence of a valid JWT, and a small bit of information about the requester (its <code>userId</code> and <code>username</code>) is available in our Request pipeline.</p>
<p>Add the new <code>JwtStrategy</code> as a provider in the <code>AuthModule</code>:</p>
<pre data-lang='typescript title="auth/auth.module"'><code>import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { LocalStrategy } from './local.strategy.js';
import { JwtStrategy } from './jwt.strategy.js';
import { UsersModule } from '../users/users.module.js';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { jwtConstants } from './constants.js';

@Module({
  imports: [
    UsersModule,
    PassportModule,
    JwtModule.register({
      secret: jwtConstants.secret,
      signOptions: { expiresIn: '60s' },
    }),
  ],
  providers: [AuthService, LocalStrategy, JwtStrategy],
  exports: [AuthService],
})
export class AuthModule {}</code></pre>
<pre data-lang='javascript title="auth/auth.module"'><code>import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { LocalStrategy } from './local.strategy.js';
import { JwtStrategy } from './jwt.strategy.js';
import { UsersModule } from '../users/users.module.js';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { jwtConstants } from './constants.js';

@Module({
  imports: [
    UsersModule,
    PassportModule,
    JwtModule.register({
      secret: jwtConstants.secret,
      signOptions: { expiresIn: '60s' },
    }),
  ],
  providers: [AuthService, LocalStrategy, JwtStrategy],
  exports: [AuthService],
})
export class AuthModule {}</code></pre>
<p>By importing the same secret used when we signed the JWT, we ensure that the <strong>verify</strong> phase performed by Passport and the <strong>sign</strong> phase performed in our <code>AuthService</code> use a common secret.</p>
<p>Finally, we define the <code>JwtAuthGuard</code> class which extends the built-in <code>AuthGuard</code>:</p>
<pre data-lang='typescript title="auth/jwt-auth.guard"'><code>import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}</code></pre>
<h2 id="implement-protected-route-and-jwt-strategy-guards">Implement protected route and JWT strategy guards</h2>
<p>We can now implement our protected route and its associated guard.</p>
<p>Open the <code>app.controller.ts</code> file and update it as shown below:</p>
<pre data-lang='typescript title="app.controller.ts"'><code>import { Controller, Get, Request, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from './auth/jwt-auth.guard.js';
import { LocalAuthGuard } from './auth/local-auth.guard.js';
import { AuthService } from './auth/auth.service.js';

@Controller()
export class AppController {
  constructor(private authService: AuthService) {}

  @UseGuards(LocalAuthGuard)
  @Post('auth/login')
  async login(@Request() req: any) {
    return this.authService.login(req.user);
  }

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  getProfile(@Request() req: any) {
    return req.user;
  }
}</code></pre>
<pre data-lang='javascript title="app.controller.js"'><code>import { Controller, Dependencies, Bind, Get, Request, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from './auth/jwt-auth.guard.js';
import { LocalAuthGuard } from './auth/local-auth.guard.js';
import { AuthService } from './auth/auth.service.js';

@Dependencies(AuthService)
@Controller()
export class AppController {
  constructor(authService) {
    this.authService = authService;
  }

  @UseGuards(LocalAuthGuard)
  @Post('auth/login')
  @Bind(Request())
  async login(req) {
    return this.authService.login(req.user);
  }

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  @Bind(Request())
  getProfile(req) {
    return req.user;
  }
}</code></pre>
<p>Once again, we're applying an <code>AuthGuard</code>, this time one that invokes the strategy registered under the passport-jwt default name, <code>jwt</code>. When our <code>GET /profile</code> route is hit, the guard invokes our custom-configured passport-jwt strategy, validates the JWT, and assigns the <code>user</code> property to the <code>Request</code> object.</p>
<p>Ensure the app is running, and test the routes using cURL.</p>
<pre data-lang="bash"><code>$ # GET /profile
$ curl http://localhost:3000/profile
$ # result -&gt; {"message":"Unauthorized","statusCode":401}

$ # POST /auth/login
$ curl -X POST http://localhost:3000/auth/login -d '{"username": "john", "password": "changeme"}' -H "Content-Type: application/json"
$ # result -&gt; {"access_token":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2Vybm... }

$ # GET /profile using access_token returned from previous step as bearer code
$ curl http://localhost:3000/profile -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2Vybm..."
$ # result -&gt; {"userId":1,"username":"john"}</code></pre>
<p>In the <code>AuthModule</code>, we configured the JWT to expire after 60 seconds. This is likely too short for a real application, and the details of token expiration and refresh are beyond the scope of this article. We chose it to demonstrate an important quality of JWTs and the passport-jwt strategy: if you wait 60 seconds after authenticating before sending a <code>GET /profile</code> request, you'll receive a <code>401 Unauthorized</code> response. Passport checks the JWT's expiration time automatically, so your application doesn't have to.</p>
<p>This completes our JWT authentication implementation. JavaScript clients (such as Angular, React, or Vue apps) and other clients can now authenticate and communicate securely with our API server.</p>
<h2 id="extending-guards">Extending guards</h2>
<p>In most cases, using a provided <code>AuthGuard</code> class is sufficient. However, you may want to extend the default error handling or authentication logic. To do so, extend the built-in class and override its methods in a subclass.</p>
<pre data-lang="typescript"><code>import {
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  canActivate(context: ExecutionContext) {
    // Add your custom authentication logic here
    // for example, call super.logIn(request) to establish a session.
    return super.canActivate(context);
  }

  handleRequest(err: any, user: any, info: any) {
    // You can throw an exception based on either "info" or "err" arguments
    if (err || !user) {
      throw err || new UnauthorizedException();
    }
    return user;
  }
}</code></pre>
<p>In addition to extending the default error handling and authentication logic, you can have authentication go through a chain of strategies. The first strategy to succeed, redirect, or error halts the chain. Authentication failures proceed through each strategy in series, and authentication fails only if all strategies fail.</p>
<pre data-lang="typescript"><code>export class JwtAuthGuard extends AuthGuard(['strategy_jwt_1', 'strategy_jwt_2', '...']) { ... }</code></pre>
<h2 id="enable-authentication-globally">Enable authentication globally</h2>
<p>If most of your endpoints should be protected by default, you can register the authentication guard as a <a href="#/guards#binding-guards">global guard</a>. Instead of using the <code>@UseGuards()</code> decorator on each controller, you then flag the routes that should be public.</p>
<p>First, register the <code>JwtAuthGuard</code> as a global guard using the following construction (in any module):</p>
<pre data-lang="typescript"><code>providers: [
  {
    provide: APP_GUARD,
    useClass: JwtAuthGuard,
  },
],</code></pre>
<p>With this in place, Nest will automatically bind <code>JwtAuthGuard</code> to all endpoints.</p>
<p>Next, provide a mechanism for declaring routes as public. For this, create a custom decorator using the <code>SetMetadata</code> decorator factory function.</p>
<pre data-lang="typescript"><code>import { SetMetadata } from '@nestjs/common';

export const IS_PUBLIC_KEY = 'isPublic';
export const Public = () =&gt; SetMetadata(IS_PUBLIC_KEY, true);</code></pre>
<p>The file above exports two constants: our metadata key, named <code>IS_PUBLIC_KEY</code>, and the new decorator itself, named <code>Public</code> (you can name it <code>SkipAuth</code>, <code>AllowAnon</code>, or whatever fits your project).</p>
<p>With the custom <code>@Public()</code> decorator in place, you can use it to decorate any method, as follows:</p>
<pre data-lang="typescript"><code>@Public()
@Get()
findAll() {
  return [];
}</code></pre>
<p>Lastly, the <code>JwtAuthGuard</code> needs to return <code>true</code> when the <code>"isPublic"</code> metadata is found. For this, use the <code>Reflector</code> class (see <a href="#/guards#putting-it-all-together">putting it all together</a> in the Guards chapter).</p>
<pre data-lang="typescript"><code>@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  constructor(private reflector: Reflector) {
    super();
  }

  canActivate(context: ExecutionContext) {
    const isPublic = this.reflector.getAllAndOverride&lt;boolean&gt;(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (isPublic) {
      return true;
    }
    return super.canActivate(context);
  }
}</code></pre>
<h2 id="request-scoped-strategies">Request-scoped strategies</h2>
<p>The Passport API is based on registering strategies with the global instance of the library. Therefore, strategies are not designed to have request-dependent options or to be dynamically instantiated per request (see <a href="#/fundamentals/injection-scopes">injection scopes</a> to learn more about request-scoped providers). If you configure your strategy to be request-scoped, Nest never instantiates it, since it's not tied to any specific route, and there is no way to determine which "request-scoped" strategies should run for a given request.</p>
<p>However, you can dynamically resolve request-scoped providers within the strategy. For this, use the <a href="#/fundamentals/module-ref">module reference</a> feature.</p>
<p>First, open the <code>local.strategy.ts</code> file and inject the <code>ModuleRef</code> in the usual way:</p>
<pre data-lang="typescript"><code>constructor(private moduleRef: ModuleRef) {
  super({
    passReqToCallback: true,
  });
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>ModuleRef</code> class is imported from the <code>@nestjs/core</code> package.</p>
</blockquote>
<p>Be sure to set the <code>passReqToCallback</code> configuration property to <code>true</code>, as shown above.</p>
<p>In the next step, the request instance is used to obtain the current context identifier, instead of generating a new one (see <a href="#/fundamentals/module-ref#getting-current-sub-tree">getting the current sub-tree</a> to learn more about the request context).</p>
<p>Now, inside the <code>validate()</code> method of the <code>LocalStrategy</code> class, use the <code>getByRequest()</code> method of the <code>ContextIdFactory</code> class to create a context id based on the request object, and pass this to the <code>resolve()</code> call:</p>
<pre data-lang="typescript"><code>async validate(
  request: Request,
  username: string,
  password: string,
) {
  const contextId = ContextIdFactory.getByRequest(request);
  // "AuthService" is a request-scoped provider
  const authService = await this.moduleRef.resolve(AuthService, contextId);
  ...
}</code></pre>
<p>In the example above, the <code>resolve()</code> method asynchronously returns the request-scoped instance of the <code>AuthService</code> provider (assuming that <code>AuthService</code> is marked as a request-scoped provider).</p>
<h2 id="customize-passport">Customize Passport</h2>
<p>To customize how the guards call Passport, pass options to the <code>PassportModule.register()</code> method. Apart from <code>defaultStrategy</code> and <code>property</code>, which <code>@nestjs/passport</code> uses itself, these options are passed to Passport's <code>authenticate()</code> call, so the available options depend on the strategy being implemented. For example:</p>
<pre data-lang="typescript"><code>PassportModule.register({ session: true });</code></pre>
<p>You can also configure a strategy by passing an options object to <code>super()</code> in its constructor. For example, for the local strategy:</p>
<pre data-lang="typescript"><code>constructor(private authService: AuthService) {
  super({
    usernameField: 'email',
    passwordField: 'password',
  });
}</code></pre>
<p>See the official <a href="http://www.passportjs.org/docs/oauth/">Passport website</a> for the available property names.</p>
<h2 id="named-strategies">Named strategies</h2>
<p>When implementing a strategy, you can name it by passing a second argument to the <code>PassportStrategy()</code> function. Otherwise, each strategy uses its default name (e.g., <code>'jwt'</code> for the JWT strategy):</p>
<pre data-lang="typescript"><code>export class JwtStrategy extends PassportStrategy(Strategy, 'myjwt')</code></pre>
<p>You then refer to it with a decorator like <code>@UseGuards(AuthGuard('myjwt'))</code>.</p>
<h2 id="graphql">GraphQL</h2>
<p>To use an <code>AuthGuard</code> with <a href="#/graphql/quick-start">GraphQL</a>, extend the built-in <code>AuthGuard</code> class and override the <code>getRequest()</code> method.</p>
<pre data-lang="typescript"><code>@Injectable()
export class GqlAuthGuard extends AuthGuard('jwt') {
  getRequest(context: ExecutionContext) {
    const ctx = GqlExecutionContext.create(context);
    return ctx.getContext().req;
  }
}</code></pre>
<p>To get the currently authenticated user in your GraphQL resolver, define a <code>@CurrentUser()</code> decorator:</p>
<pre data-lang="typescript"><code>import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';

export const CurrentUser = createParamDecorator(
  (data: unknown, context: ExecutionContext) =&gt; {
    const ctx = GqlExecutionContext.create(context);
    return ctx.getContext().req.user;
  },
);</code></pre>
<p>To use the decorator in your resolver, include it as a parameter of your query or mutation:</p>
<pre data-lang="typescript"><code>@Query(() =&gt; User)
@UseGuards(GqlAuthGuard)
whoAmI(@CurrentUser() user: User) {
  return this.usersService.findById(user.id);
}</code></pre>
<p>For the passport-local strategy, you also need to add the GraphQL context's arguments to the request body so that Passport can access them for validation. Otherwise, you'll get an <code>Unauthorized</code> error.</p>
<pre data-lang="typescript"><code>@Injectable()
export class GqlLocalAuthGuard extends AuthGuard('local') {
  getRequest(context: ExecutionContext) {
    const gqlExecutionContext = GqlExecutionContext.create(context);
    const gqlContext = gqlExecutionContext.getContext();
    const gqlArgs = gqlExecutionContext.getArgs();

    gqlContext.req.body = { ...gqlContext.req.body, ...gqlArgs };
    return gqlContext.req;
  }
}</code></pre>
`
})
