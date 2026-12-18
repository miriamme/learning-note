registerDocument("/recipes/crud-generator", {
  ko: `<p>프로젝트의 수명에, 새로운 기능을 구축하는 것은 종종 애플리케이션에 새로운 리소스를 추가하는 것을 의미합니다. 각 새로운 자원은 일반적으로 반복 작업의 동일한 세트를 요구합니다.</p>
<h2 id="introduction">소개</h2>
<p>CRUD 엔드포인트를 두 개의 엔티티티, 사용자 및 제품에 노출해야 하는 실제 시나리오를 고려하십시오. 모범 사례에 따라 각 기업의 여러 작업을 수행해야 합니다.</p>
<ul>
<li>모듈 생성 (<code>nest g mo</code>) 을 유지하려면, 를 설정하고 명확한 경계 (그룹 관련 구성 요소)</li>
<li>컨트롤러 생성 (<code>nest g co</code>) CRUD 경로 정의 (또는 GraphQL 애플리케이션에 대한 쿼리 / mutations)</li>
<li>서비스 생성 (<code>nest g s</code>) 구현 및 동정 사업 논리</li>
<li>자원을 나타내는 엔티티티티클/interface 생성</li>
<li>Data Transfer Objects (또는 GraphQL 애플리케이션에 입력)를 생성하여 데이터가 네트워크에 전송되는 방법을 정의합니다.</li>
</ul>
<p>이 반복적인 과정을 가속화하기 위해 <a href="#/cli/overview">Nest CLI</a>는 이 보일러판 부호의 모든 것을 자동적으로 생성하는 발전기 (schematic)를 제공합니다.</p>
<blockquote>
<p>참고 schematic은 <strong>HTTP</strong> 컨트롤러, <strong>Microservice</strong> 컨트롤러, <strong>GraphQL</strong> 해결사 (첫 번째 코드와 스키마 먼저) 및 <strong>WebSocket</strong> Gateway를 생성하는 데 도움이됩니다.</p>
</blockquote>
<h2 id="generating-a-new-resource">새로운 리소스를 생성하는 설명입니다.</h2>
<p>새로운 리소스를 만들기 위해, 프로젝트의 루트 디렉터리에 다음 명령을 실행:</p>
<pre data-lang="shell"><code>$ nest g resource</code></pre>
<p><code>nest g resource</code> 명령은 NestJS 건물 블록 (모듈, 서비스, 컨트롤러 클래스)뿐만 아니라 엔터프라이즈 클래스, DTO 클래스 및 테스트 (<code>.spec</code>) 파일을 생성하지 않습니다.</p>
<p>여기에 생성 된 컨트롤러 파일 (REST API 용) :</p>
<pre data-lang="typescript"><code>@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(+id, updateUserDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.usersService.remove(+id);
  }
}</code></pre>
<p>명령은 또한 모든 CRUD 엔드포인트에 대한 위주를 생성합니다. REST API, GraphQL, 메시지 핸들러 및 마이크로서비스 및 WebSocket 게이트웨이 모두에 대한 경로.</p>
<blockquote>
<p>생성된 서비스 클래스는 어떤 프로젝트의 요구를 충족시키기 위해 발전기를 생성하는 특정 ORM (또는 데이터 소스)에 묶지 않습니다. 기본적으로 모든 메소드는 프로젝트에 특정한 데이터 소스와 함께 팝업할 수 있는 placeholders를 포함합니다.</p>
</blockquote>
<p>마찬가지로 GraphQL 애플리케이션에 대한 해결자를 생성하려면 <code>GraphQL (code first)</code> (또는 <code>GraphQL (schema first)</code>)를 운송 층으로 선택하십시오.</p>
<p>이 경우 Nest는 REST API 컨트롤러 대신 해결자 클래스를 생성합니다.</p>
<pre data-lang="shell"><code>$ nest g resource users

&gt; ? What transport layer do you use? GraphQL (code first)
&gt; ? Would you like to generate CRUD entry points? Yes
&gt; CREATE src/users/users.module.ts (224 bytes)
&gt; CREATE src/users/users.resolver.spec.ts (525 bytes)
&gt; CREATE src/users/users.resolver.ts (1109 bytes)
&gt; CREATE src/users/users.service.spec.ts (453 bytes)
&gt; CREATE src/users/users.service.ts (625 bytes)
&gt; CREATE src/users/dto/create-user.input.ts (195 bytes)
&gt; CREATE src/users/dto/update-user.input.ts (281 bytes)
&gt; CREATE src/users/entities/user.entity.ts (187 bytes)
&gt; UPDATE src/app.module.ts (312 bytes)</code></pre>
<blockquote>
<p>테스트 파일을 생성하기 위해 <strong>Hint</strong>는 <code>--no-spec</code> 플래그를 <code>nest g resource users --no-spec</code>로 전달합니다.</p>
</blockquote>
<blockquote>
<p>옵션에 대한 질문에 답하기 위해 <code>--type</code> (<code>rest</code>, <code>graphql-code-first</code>, <code>graphql-schema-first</code>, <code>microservice</code> 또는 <code>ws</code>) 및 <code>--crud</code> 또는 <code>--no-crud</code>을 통과하고, 예를 들어 <code>nest g resource users --type rest --crud</code>을 통과하십시오. CI의 밑에, 또는 <code>--no-interactive</code>로, CLI는 요구하지 않습니다: 그것은 기본 (<code>--type rest</code>, <code>--crud</code>)를 사용하고 그(것)들을 인쇄합니다.</p>
</blockquote>
<p>아래에서, 명령은 모든 보일러 플레이트 및 쿼리를 생성뿐만 아니라 <code>UsersService</code>, <code>User</code> 엔터티 및 DTO를 사용하여 모든 것을 함께 와이어합니다.</p>
<pre data-lang="typescript"><code>import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { UsersService } from './users.service.js';
import { User } from './entities/user.entity.js';
import { CreateUserInput } from './dto/create-user.input.js';
import { UpdateUserInput } from './dto/update-user.input.js';

@Resolver(() =&gt; User)
export class UsersResolver {
  constructor(private readonly usersService: UsersService) {}

  @Mutation(() =&gt; User)
  createUser(@Args('createUserInput') createUserInput: CreateUserInput) {
    return this.usersService.create(createUserInput);
  }

  @Query(() =&gt; [User], { name: 'users' })
  findAll() {
    return this.usersService.findAll();
  }

  @Query(() =&gt; User, { name: 'user' })
  findOne(@Args('id', { type: () =&gt; Int }) id: number) {
    return this.usersService.findOne(id);
  }

  @Mutation(() =&gt; User)
  updateUser(@Args('updateUserInput') updateUserInput: UpdateUserInput) {
    return this.usersService.update(updateUserInput.id, updateUserInput);
  }

  @Mutation(() =&gt; User)
  removeUser(@Args('id', { type: () =&gt; Int }) id: number) {
    return this.usersService.remove(id);
  }
}</code></pre>
`,
  en: `<p>Over the lifespan of a project, building new features often means adding new resources to the application. Each new resource typically requires the same set of repetitive operations.</p>
<h2 id="introduction">Introduction</h2>
<p>Consider a real-world scenario in which you need to expose CRUD endpoints for two entities, <strong>User</strong> and <strong>Product</strong>. Following best practices, you would have to perform several operations for each entity:</p>
<ul>
<li>Generate a module (<code>nest g mo</code>) to keep code organized and establish clear boundaries (grouping related components)</li>
<li>Generate a controller (<code>nest g co</code>) to define CRUD routes (or queries/mutations for GraphQL applications)</li>
<li>Generate a service (<code>nest g s</code>) to implement and isolate business logic</li>
<li>Generate an entity class/interface to represent the resource data shape</li>
<li>Generate Data Transfer Objects (or inputs for GraphQL applications) to define how the data will be sent over the network</li>
</ul>
<p>To speed up this repetitive process, the <a href="#/cli/overview">Nest CLI</a> provides a generator (schematic) that generates all of this boilerplate code automatically.</p>
<blockquote>
<p><strong>Note</strong> The schematic supports generating <strong>HTTP</strong> controllers, <strong>Microservice</strong> controllers, <strong>GraphQL</strong> resolvers (both code first and schema first), and <strong>WebSocket</strong> Gateways.</p>
</blockquote>
<h2 id="generating-a-new-resource">Generating a new resource</h2>
<p>To create a new resource, run the following command in the root directory of your project:</p>
<pre data-lang="shell"><code>$ nest g resource</code></pre>
<p>The <code>nest g resource</code> command generates not only the NestJS building blocks (module, service, and controller classes), but also an entity class, DTO classes, and the test (<code>.spec</code>) files.</p>
<p>Here's the generated controller file (for a REST API):</p>
<pre data-lang="typescript"><code>@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(+id, updateUserDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.usersService.remove(+id);
  }
}</code></pre>
<p>The command also creates placeholders for all the CRUD endpoints: routes for REST APIs, queries and mutations for GraphQL, and message handlers for both microservices and WebSocket gateways.</p>
<blockquote>
<p><strong>Note</strong> Generated service classes are <strong>not</strong> tied to any specific <strong>ORM (or data source)</strong>, which makes the generator generic enough to meet the needs of any project. By default, all methods contain placeholders that you can populate with the data sources specific to your project.</p>
</blockquote>
<p>Likewise, to generate resolvers for a GraphQL application, select <code>GraphQL (code first)</code> (or <code>GraphQL (schema first)</code>) as your transport layer.</p>
<p>In this case, Nest generates a resolver class instead of a REST API controller:</p>
<pre data-lang="shell"><code>$ nest g resource users

&gt; ? What transport layer do you use? GraphQL (code first)
&gt; ? Would you like to generate CRUD entry points? Yes
&gt; CREATE src/users/users.module.ts (224 bytes)
&gt; CREATE src/users/users.resolver.spec.ts (525 bytes)
&gt; CREATE src/users/users.resolver.ts (1109 bytes)
&gt; CREATE src/users/users.service.spec.ts (453 bytes)
&gt; CREATE src/users/users.service.ts (625 bytes)
&gt; CREATE src/users/dto/create-user.input.ts (195 bytes)
&gt; CREATE src/users/dto/update-user.input.ts (281 bytes)
&gt; CREATE src/users/entities/user.entity.ts (187 bytes)
&gt; UPDATE src/app.module.ts (312 bytes)</code></pre>
<blockquote>
<p><strong>Hint</strong> To skip generating test files, pass the <code>--no-spec</code> flag, as follows: <code>nest g resource users --no-spec</code>.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> To answer the questions with options instead, pass <code>--type</code> (<code>rest</code>, <code>graphql-code-first</code>, <code>graphql-schema-first</code>, <code>microservice</code> or <code>ws</code>) and <code>--crud</code> or <code>--no-crud</code>, for example <code>nest g resource users --type rest --crud</code>. Without a terminal, under CI, or with <code>--no-interactive</code>, the CLI doesn't ask: it uses the defaults (<code>--type rest</code>, <code>--crud</code>) and prints them.</p>
</blockquote>
<p>As shown below, the command not only creates all the boilerplate mutations and queries, but also wires everything together, using the <code>UsersService</code>, the <code>User</code> entity, and the DTOs.</p>
<pre data-lang="typescript"><code>import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { UsersService } from './users.service.js';
import { User } from './entities/user.entity.js';
import { CreateUserInput } from './dto/create-user.input.js';
import { UpdateUserInput } from './dto/update-user.input.js';

@Resolver(() =&gt; User)
export class UsersResolver {
  constructor(private readonly usersService: UsersService) {}

  @Mutation(() =&gt; User)
  createUser(@Args('createUserInput') createUserInput: CreateUserInput) {
    return this.usersService.create(createUserInput);
  }

  @Query(() =&gt; [User], { name: 'users' })
  findAll() {
    return this.usersService.findAll();
  }

  @Query(() =&gt; User, { name: 'user' })
  findOne(@Args('id', { type: () =&gt; Int }) id: number) {
    return this.usersService.findOne(id);
  }

  @Mutation(() =&gt; User)
  updateUser(@Args('updateUserInput') updateUserInput: UpdateUserInput) {
    return this.usersService.update(updateUserInput.id, updateUserInput);
  }

  @Mutation(() =&gt; User)
  removeUser(@Args('id', { type: () =&gt; Int }) id: number) {
    return this.usersService.remove(id);
  }
}</code></pre>
`
})
