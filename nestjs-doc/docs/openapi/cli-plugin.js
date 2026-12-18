registerDocument("/openapi/cli-plugin", {
  ko: `<p><a href="https://www.typescriptlang.org/docs/handbook/decorators.html">TypeScript</a>의 메타데이터 반사 시스템은 여러 가지 제한이 있습니다. 예를 들어, 클래스가 구성되거나 주어진 속성이 선택되거나 필요한지 결정할 수 없습니다. 그러나 이러한 제약 중 일부는 컴파일 시간에 주소 할 수 있습니다. Nest는 TypeScript 컴파일 프로세스를 향상시켜 보일러 플레이트 코드를 줄일 수 있는 플러그인을 제공합니다.</p>
<blockquote>
<p><strong>Hint</strong> 이 플러그인은 선택입니다. 선호하는 경우, 모든 장식품을 수동으로 선언하거나 필요한 특정 장식품만 할 수 있습니다.</p>
</blockquote>
<h2 id="overview">개요</h2>
<p>Swagger 플러그인은 자동으로:</p>
<ul>
<li><code>@ApiHideProperty()</code>가 사용되지 않는 <code>@ApiProperty()</code>과 모든 DTO 속성을 매듭</li>
<li>질문표에 따라 <code>required</code> 속성을 설정합니다 (예: <code>name?: string</code> 세트 <code>required: false</code>)</li>
<li><code>type</code>에 따라 <code>type</code> 또는 <code>enum</code> 속성을 설정합니다 (라이즈도 지원됩니다)</li>
<li>지정된 <code>default</code> 값을 기준으로 <code>default</code> 속성을 설정합니다.</li>
<li><code>class-validator</code> 데코레이터에 따라 여러 유효성 규칙을 설정합니다 (<code>classValidatorShim</code>가 <code>true</code>로 설정하면)</li>
<li>적절한 상태와 <code>type</code> (response model)를 가진 각 endpoint에 응답 데코레이터를 추가하십시오.</li>
<li>속성에 대한 설명을 생성하고 코멘트를 기반으로 엔드 포인트 (<code>introspectComments</code>이 <code>true</code>로 설정하면)</li>
<li>속성에 대한 예값을 생성합니다. (<code>introspectComments</code>이 <code>true</code>로 설정하면)</li>
</ul>
<p>DTO 파일을 분석하기 위해, 그 파일 이름은 다음의 스프록스 중 하나가 있어야합니다 : <code>['.dto.ts', '.entity.ts']</code> (예 : <code>create-user.dto.ts</code>).</p>
<p>다른 스프릭스를 사용한다면, <code>dtoFileNameSuffix</code> 옵션과 플러그인의 동작을 조정합니다 (아래 참조).</p>
<p>플러그인 없이 Swagger UI와 대화형 경험을 제공하듯이, 모델/성분이 사양에 선언되어야 하는 패키지를 알려줄 많은 코드를 배포하는 것을 의미합니다. 예를 들어, 다음과 같이 간단한 <code>CreateUserDto</code> 클래스를 정의 할 수 있습니다.</p>
<pre data-lang="typescript"><code>export class CreateUserDto {
  @ApiProperty()
  email: string;

  @ApiProperty()
  password: string;

  @ApiProperty({ enum: RoleEnum, default: [], isArray: true })
  roles: RoleEnum[] = [];

  @ApiProperty({ required: false, default: true })
  isEnabled?: boolean = true;
}</code></pre>
<p>중간 크기의 프로젝트에서 중요한 문제가 아니라면, 이것은 동서가되고 수업의 큰 세트가 있으면 유지됩니다.</p>
<p>Swagger 플러그인을 사용하면 모든 데코레이터없이 클래스를 선언 할 수 있습니다. <a href="#/openapi/cli-plugin#using-the-cli-plugin">↗ Swagger plugin enabled</a></p>
<pre data-lang="typescript"><code>export class CreateUserDto {
  email: string;
  password: string;
  roles: RoleEnum[] = [];
  isEnabled?: boolean = true;
}</code></pre>
<blockquote>
<p>Swagger 플러그인은 생성된 Swagger UI 문서에서 API를 설명하는 TypeScript 유형과 <code>class-validator</code> 데코레이터에서 <code>@ApiProperty()</code> 주석을 파생합니다. 실행 유효성 검사, 그러나, 여전히 <code>class-validator</code> 데코레이터에 의해 처리됩니다, 그래서 당신은 <code>IsEmail()</code>, <code>IsNumber()</code>, 등과 같은 검증자를 사용하여 유지해야 합니다.</p>
</blockquote>
<p>다른 말에서는 문서에 대한 자동 주석에 의존하고 여전히 실행 시간 검증을 원하면 <code>class-validator</code> 데코레이터 필요합니다.</p>
<blockquote>
<p><strong>Hint</strong> 당신이 DTO에서지도 형 유틸리티 (<code>PartialType</code>)와 같은, <code>@nestjs/swagger</code> 대신 <code>@nestjs/mapped-types</code>에서 가져 오기 그래서 플러그인은 스키마를 선택합니다. <a href="#/openapi/mapped-types">↗ mapped type utilities</a></p>
</blockquote>
<p>플러그인은 <strong>Abstract Syntax Tree</strong>를 기반으로 비행에 적합한 데코레이터를 추가하므로 코드 전체에 <code>@ApiProperty()</code> 데코레이터를 흩어지 않아도됩니다.</p>
<blockquote>
<p>플러그인은 누락된 Swagger 속성을 생성합니다. 한 번에, <code>@ApiProperty()</code>을 통해 명시적으로 설정하십시오.</p>
</blockquote>
<h2 id="comments-introspection">댓글 introspection</h2>
<p>CLI 플러그인이 활성화된 의견 소개 기능으로, CLI 플러그인은 의견에 근거한 속성에 대한 설명과 예제 값을 생성합니다.</p>
<p>예를 들어, <code>roles</code> 속성을 고려하십시오.</p>
<pre data-lang="typescript"><code>/**
 * A list of user's roles
 * @example ['admin']
 */
@ApiProperty({
  description: \`A list of user's roles\`,
  example: ['admin'],
})
roles: RoleEnum[] = [];</code></pre>
<p>설명과 예값을 모두 복제해야 합니다. <code>introspectComments</code> 활성화로 CLI 플러그인은 이러한 의견을 추출하고 속성을 자동으로 위해 설명 (및 예, 정의된 경우)을 제공합니다. 위 속성은 다음과 같이 선언 될 수 있습니다.</p>
<pre data-lang="typescript"><code>/**
 * A list of user's roles
 * @example ['admin']
 */
roles: RoleEnum[] = [];</code></pre>
<p><code>dtoKeyOfComment</code> 및 <code>controllerKeyOfComment</code> 플러그인 옵션은 플러그인이 <code>ApiProperty</code> 및 <code>ApiOperation</code> 데코레이터에 대한 주석 값을 할당하는 방법을 사용자 정의합니다. 아래 예제를 참조하십시오.</p>
<pre data-lang="typescript"><code>export class SomeController {
  /**
   * Create some resource
   */
  @Post()
  create() {}
}</code></pre>
<p>다음은 다음과 같습니다.</p>
<pre data-lang="typescript"><code>@ApiOperation({ summary: "Create some resource" })</code></pre>
<blockquote>
<p>모델에 대한 <strong>Hint</strong>, 동일한 논리는 적용되지만 <code>ApiProperty</code> 데코레이터와는.</p>
</blockquote>
<p>컨트롤러의 경우 요약뿐만 아니라 설명 (remarks), 태그 (<code>@deprecated</code>), 그리고 응답 예제와 같은 항목은 다음과 같습니다.</p>
<pre data-lang="ts"><code>/**
 * Create a new cat
 *
 * @remarks This operation allows you to create a new cat.
 *
 * @deprecated
 * @throws {500} Something went wrong.
 * @throws {400} Bad Request.
 */
@Post()
async create(): Promise&lt;Cat&gt; {}</code></pre>
<p><code>@nestjs/swagger</code> v12의 플러그인 (<code>introspectComments</code> 활성화) <code>@param</code> 태그를 선택뿐만 아니라, 그래서 경로 매개 변수 설명 같은 문서의 코멘트에서 올 수 있습니다:</p>
<pre data-lang="ts"><code>/**
 * List cats
 *
 * @param breed Filter results by breed
 * @param limit Maximum number of results to return
 */
@Get()
findAll(@Query('breed') breed?: string, @Query('limit') limit?: number) {}</code></pre>
<p>플러그인은 <code>description</code>을 <code>@ApiQuery()</code>에 추가하면 이미 옵션 <code>@Query()</code> 매개 변수를 생성하고, <code>@ApiQuery({ name, description &amp;#125;)</code>를 문서화 된 쿼리 매개 변수에 생성하고 <code>@ApiParam({ name, description &amp;#125;)</code>를 생성합니다. <code>@Param()</code> 매개 변수.</p>
<p>설명은 <code>@param</code> 문서가 무엇인지, 변수 이름에 의해 일치합니다. <code>@Query('order_by') orderBy: string</code>는 <code>@param orderBy ...</code>가 아닌 <code>@param order_by ...</code>로 문서화됩니다. Explicit <code>@ApiQuery()</code> / <code>@ApiParam()</code> 데코레이터는 항상 선행을 취하고 결코 과잉하지 않습니다.</p>
<h2 id="using-the-cli-plugin">CLI 플러그인을 사용하여</h2>
<p>플러그인을 활성화하려면, <code>nest-cli.json</code> (Narthe CLI를 사용하는 경우)을 열고 다음 <code>plugins</code> 구성을 추가하십시오. <a href="#/cli/overview">↗ Nest CLI</a></p>
<pre data-lang="javascript"><code>{
  "collection": "@nestjs/schematics",
  "sourceRoot": "src",
  "compilerOptions": {
    "plugins": ["@nestjs/swagger"]
  }
}</code></pre>
<p><code>options</code> 속성을 사용하여 플러그인의 동작을 사용자 정의합니다.</p>
<pre data-lang="javascript"><code>{
  "collection": "@nestjs/schematics",
  "sourceRoot": "src",
  "compilerOptions": {
    "plugins": [
      {
        "name": "@nestjs/swagger",
        "options": {
          "classValidatorShim": false,
          "introspectComments": true,
          "skipAutoHttpCode": true
        }
      }
    ]
  }
}</code></pre>
<p><code>options</code> 속성은 다음 <code>options</code> (다른 사람)을 허용합니다.</p>
<pre data-lang="typescript"><code>export interface PluginOptions {
  dtoFileNameSuffix?: string | string[];
  controllerFileNameSuffix?: string | string[];
  classValidatorShim?: boolean;
  classTransformerShim?: boolean | 'exclusive';
  dtoKeyOfComment?: string;
  controllerKeyOfComment?: string;
  introspectComments?: boolean;
  skipAutoHttpCode?: boolean;
  skipDefaultValues?: boolean;
  autoFillEnumName?: boolean;
  esmCompatible?: boolean;
}</code></pre>
<table>
<tr>
<th>옵션</th>
<th>기본값</th>
<th>설명</th>
</tr>
<tr>
<td><code>dtoFileNameSuffix</code></td>
<td><code>['.dto.ts', '.entity.ts']</code></td>
<td>DTO (Data Transfer Object) 파일 스핑</td>
</tr>
<tr>
<td><code>controllerFileNameSuffix</code></td>
<td><code>['.controller.ts']</code></td>
<td>컨트롤러 파일 스핑</td>
</tr>
<tr>
<td><code>classValidatorShim</code></td>
<td><code>true</code></td>
<td><code>true</code>로 설정하면 플러그인은 <code>class-validator</code> 유효성 검사기 (예 : <code>@Max(10)</code>는 <code>max: 10</code>를 스키마 정의에 추가합니다)</td>
</tr>
<tr>
<td><code>classTransformerShim</code></td>
<td><code>false</code></td>
<td><code>true</code>로 설정하면 플러그인은 <code>class-transformer</code>의 <code>@Exclude()</code>로 장식 된 속성을 건너 뛰고 있습니다. <code>'exclusive'</code>로 설정하면 <code>@Expose()</code> 또는 <code>@ApiProperty()</code>로 장식 된 문서 만 속성 만 사용됩니다.</td>
</tr>
<tr>
<td><code>dtoKeyOfComment</code></td>
<td><code>'description'</code></td>
<td><code>ApiProperty</code>에 댓글 텍스트를 설정하는 속성 키.</td>
</tr>
<tr>
<td><code>controllerKeyOfComment</code></td>
<td><code>'summary'</code></td>
<td><code>ApiOperation</code>에 댓글 텍스트를 설정하는 속성 키.</td>
</tr>
<tr>
<td><code>introspectComments</code></td>
<td><code>false</code></td>
<td><code>true</code>로 설정하면 플러그인은 의견에 근거한 속성에 대한 설명과 예값을 생성합니다.</td>
</tr>
<tr>
<td><code>skipAutoHttpCode</code></td>
<td><code>false</code></td>
<td>컨트롤러에서 <code>@HttpCode()</code>의 자동 추가를 해제</td>
</tr>
<tr>
<td><code>skipDefaultValues</code></td>
<td><code>false</code></td>
<td><code>true</code>로 설정하면 플러그인은 속성 초기화기에서 <code>default</code> 속성을 설정하지 않습니다.</td>
</tr>
<tr>
<td><code>autoFillEnumName</code></td>
<td><code>false</code></td>
<td><code>true</code>로 설정하면 플러그인은 <code>enumName</code>를 enum 속성의 이름에 설정하면 선언하지 않는 한 enum 유형의 이름을 설정한다.</td>
</tr>
<tr>
<td><code>esmCompatible</code></td>
<td>파일 당 감지</td>
<td>ESM (<code>{ "type": "module" }</code>)와 호환되는 생성 된 코드를 만드십시오. omitted 경우, 플러그인은 컴파일러 옵션과 <code>package.json</code>에서 ESM으로 방출되는지 여부를 감지합니다.</td>
</tr>
</table>
<p><code>/dist</code> 폴더를 삭제하고 플러그인 옵션을 업데이트 할 때마다 애플리케이션을 다시 구축하십시오.</p>
<p>CLI를 사용하지 않으면 사용자 정의 <code>webpack</code> 구성이 아닌 <code>ts-loader</code>과 함께이 플러그인을 사용할 수 있습니다.</p>
<pre data-lang="javascript"><code>getCustomTransformers: (program: any) =&gt; ({
  before: [require('@nestjs/swagger/plugin').before({}, program)]
}),</code></pre>
<h2 id="swc-builder">SWC 빌더</h2>
<p>SWC 빌더와 CLI 플러그인을 사용하여 표준 (비-monorepo) 설정은 SWC 레시피에 설명 된대로 활성화 될 수 있도록 유형 검사를 요구합니다. <a href="#/recipes/swc#type-checking">↗ SWC recipe</a></p>
<pre data-lang="bash"><code>$ nest start -b swc --type-check</code></pre>
<p>monorepo 설정에 대한, monorepo 및 CLI 플러그인 지침을 따르십시오 <code>generate-metadata.ts</code> 파일을 만들고, 다음 실행하십시오. <a href="#/recipes/swc#monorepo-and-cli-plugins">↗ monorepo and CLI plugins</a></p>
<pre data-lang="bash"><code>$ npx ts-node src/generate-metadata.ts
# OR npx ts-node apps/{YOUR_APP}/src/generate-metadata.ts</code></pre>
<p>그런 다음 <code>SwaggerModule#loadPluginMetadata()</code> 메소드를 가진 serialized metadata 파일을로드하십시오.</p>
<pre data-lang="typescript"><code>import metadata from './metadata.js'; // &lt;-- file auto-generated by the "PluginMetadataGenerator"

await SwaggerModule.loadPluginMetadata(metadata); // &lt;-- here
const document = SwaggerModule.createDocument(app, config);</code></pre>
<h2 id="integration-with-ts-jest-e2e-tests"><code>ts-jest</code> (e2e 테스트)와 통합</h2>
<p>e2e 테스트를 실행하려면 <code>ts-jest</code>은 플라이의 소스 코드 파일을 컴파일하고 메모리에서. 이것은 Nest CLI 컴파일러를 사용하지 않으며 플러그인을 적용하지 않거나 AST 변환을 수행하지 않습니다.</p>
<p>플러그인을 활성화하려면 다음 파일을 e2e 테스트 디렉터리에 생성합니다.</p>
<pre data-lang="javascript"><code>const transformer = require('@nestjs/swagger/plugin');

module.exports.name = 'nestjs-swagger-transformer';
// you should change the version number anytime you change the configuration below - otherwise, jest will not detect changes
module.exports.version = 1;

module.exports.factory = (cs) =&gt; {
  return transformer.before(
    {
      // @nestjs/swagger/plugin options (can be empty)
    },
    cs.program, // "cs.tsCompiler.program" for older versions of Jest (&lt;= v27)
  );
};</code></pre>
<p>이 곳에서 <code>jest</code> 구성 파일에 AST 변압기를 가져 오기. 기본적으로 (시작 애플리케이션에서), e2e <code>test</code> 구성 파일은 <code>test</code> 폴더에 위치하며 <code>jest-e2e.json</code>라는 이름입니다.</p>
<p><code>jest@&lt;29</code>을 사용한다면 아래 스니펫을 사용하십시오.</p>
<pre data-lang="json"><code>{
  ... // other configuration
  "globals": {
    "ts-jest": {
      "astTransformers": {
        "before": ["&lt;path to the file created above&gt;"]
      }
    }
  }
}</code></pre>
<p><code>jest@^29</code>을 사용한다면, 이전 접근법이 거부되기 때문에, 대신 스니펫을 사용하십시오.</p>
<pre data-lang="json"><code>{
  ... // other configuration
  "transform": {
    "^.+\\\\.(t|j)s$": [
      "ts-jest",
      {
        "astTransformers": {
          "before": ["&lt;path to the file created above&gt;"]
        }
      }
    ]
  }
}</code></pre>
<h2 id="troubleshooting-jest-e2e-tests"><code>jest</code> (e2e 테스트) 문제 해결 설명.</h2>
<p><code>jest</code>이 구성 변경을 선택하지 않는 경우, Jest는 빌드 결과를 캐시 할 수 있습니다. 새로운 구성을 적용하려면 NestJS 프로젝트 폴더의 다음 명령을 실행하여 Jest의 캐시 디렉터리를 삭제하십시오.</p>
<pre data-lang="bash"><code>$ npx jest --clearCache</code></pre>
<p>자동 캐시 정리가 실패하면 다음과 같은 명령으로 캐시 폴더를 수동으로 제거하십시오.</p>
<pre data-lang="bash"><code># Find jest cache directory (usually /tmp/jest_rs)
# by running the following command in your NestJS project root
$ npx jest --showConfig | grep cache
# ex result:
#   "cache": true,
#   "cacheDirectory": "/tmp/jest_rs"

# Remove or empty the Jest cache directory
$ rm -rf  &lt;cacheDirectory value&gt;
# ex:
# rm -rf /tmp/jest_rs</code></pre>
`,
  en: `<p><a href="https://www.typescriptlang.org/docs/handbook/decorators.html">TypeScript</a>'s metadata reflection system has several limitations. For instance, it can't determine which properties a class consists of, or whether a given property is optional or required. However, some of these constraints can be addressed at compile time. Nest provides a plugin that enhances the TypeScript compilation process to reduce the amount of boilerplate code required.</p>
<blockquote>
<p><strong>Hint</strong> This plugin is <strong>opt-in</strong>. If you prefer, you can declare all decorators manually, or only specific decorators where you need them.</p>
</blockquote>
<h2 id="overview">Overview</h2>
<p>The Swagger plugin automatically:</p>
<ul>
<li>annotates all DTO properties with <code>@ApiProperty()</code>, unless <code>@ApiHideProperty()</code> is used</li>
<li>sets the <code>required</code> property depending on the question mark (e.g., <code>name?: string</code> sets <code>required: false</code>)</li>
<li>sets the <code>type</code> or <code>enum</code> property depending on the type (arrays are supported as well)</li>
<li>sets the <code>default</code> property based on the assigned default value</li>
<li>sets several validation rules based on <code>class-validator</code> decorators (if <code>classValidatorShim</code> is set to <code>true</code>)</li>
<li>adds a response decorator to every endpoint with a proper status and <code>type</code> (response model)</li>
<li>generates descriptions for properties and endpoints based on comments (if <code>introspectComments</code> is set to <code>true</code>)</li>
<li>generates example values for properties based on comments (if <code>introspectComments</code> is set to <code>true</code>)</li>
</ul>
<p>For the plugin to analyze a DTO file, its filename <strong>must have</strong> one of the following suffixes: <code>['.dto.ts', '.entity.ts']</code> (e.g., <code>create-user.dto.ts</code>).</p>
<p>If you use a different suffix, adjust the plugin's behavior with the <code>dtoFileNameSuffix</code> option (see below).</p>
<p>Without the plugin, providing an interactive experience with the Swagger UI means duplicating a lot of code to tell the package how your models/components should be declared in the specification. For example, you could define a simple <code>CreateUserDto</code> class as follows:</p>
<pre data-lang="typescript"><code>export class CreateUserDto {
  @ApiProperty()
  email: string;

  @ApiProperty()
  password: string;

  @ApiProperty({ enum: RoleEnum, default: [], isArray: true })
  roles: RoleEnum[] = [];

  @ApiProperty({ required: false, default: true })
  isEnabled?: boolean = true;
}</code></pre>
<p>While not a significant issue in medium-sized projects, this becomes verbose and hard to maintain once you have a large set of classes.</p>
<p>With the <a href="#/openapi/cli-plugin#using-the-cli-plugin">Swagger plugin enabled</a>, you can declare the class above without any decorators:</p>
<pre data-lang="typescript"><code>export class CreateUserDto {
  email: string;
  password: string;
  roles: RoleEnum[] = [];
  isEnabled?: boolean = true;
}</code></pre>
<blockquote>
<p><strong>Note</strong> The Swagger plugin derives the <code>@ApiProperty()</code> annotations from the TypeScript types and <code>class-validator</code> decorators, which describe your API in the generated Swagger UI documentation. Runtime validation, however, is still handled by the <code>class-validator</code> decorators, so you must keep using validators like <code>IsEmail()</code>, <code>IsNumber()</code>, etc.</p>
</blockquote>
<p>In other words, if you rely on automatic annotations for the documentation and still want runtime validation, you still need the <code>class-validator</code> decorators.</p>
<blockquote>
<p><strong>Hint</strong> When you use <a href="#/openapi/mapped-types">mapped type utilities</a> (like <code>PartialType</code>) in DTOs, import them from <code>@nestjs/swagger</code> instead of <code>@nestjs/mapped-types</code> so that the plugin picks up the schema.</p>
</blockquote>
<p>The plugin adds the appropriate decorators on the fly, based on the <strong>Abstract Syntax Tree</strong>, so you don't have to scatter <code>@ApiProperty()</code> decorators throughout the code.</p>
<blockquote>
<p><strong>Hint</strong> The plugin generates any missing Swagger properties. To override one, set it explicitly via <code>@ApiProperty()</code>.</p>
</blockquote>
<h2 id="comments-introspection">Comments introspection</h2>
<p>With the comments introspection feature enabled, the CLI plugin generates descriptions and example values for properties based on comments.</p>
<p>For example, consider a <code>roles</code> property:</p>
<pre data-lang="typescript"><code>/**
 * A list of user's roles
 * @example ['admin']
 */
@ApiProperty({
  description: \`A list of user's roles\`,
  example: ['admin'],
})
roles: RoleEnum[] = [];</code></pre>
<p>You must duplicate both the description and the example values. With <code>introspectComments</code> enabled, the CLI plugin extracts these comments and provides descriptions (and examples, if defined) for properties automatically. The property above can then be declared as follows:</p>
<pre data-lang="typescript"><code>/**
 * A list of user's roles
 * @example ['admin']
 */
roles: RoleEnum[] = [];</code></pre>
<p>The <code>dtoKeyOfComment</code> and <code>controllerKeyOfComment</code> plugin options customize how the plugin assigns comment values to the <code>ApiProperty</code> and <code>ApiOperation</code> decorators, respectively. See the example below:</p>
<pre data-lang="typescript"><code>export class SomeController {
  /**
   * Create some resource
   */
  @Post()
  create() {}
}</code></pre>
<p>This is equivalent to the following:</p>
<pre data-lang="typescript"><code>@ApiOperation({ summary: "Create some resource" })</code></pre>
<blockquote>
<p><strong>Hint</strong> For models, the same logic applies, but with the <code>ApiProperty</code> decorator instead.</p>
</blockquote>
<p>For controllers, you can provide not only a summary but also a description (remarks), tags (such as <code>@deprecated</code>), and response examples, like this:</p>
<pre data-lang="ts"><code>/**
 * Create a new cat
 *
 * @remarks This operation allows you to create a new cat.
 *
 * @deprecated
 * @throws {500} Something went wrong.
 * @throws {400} Bad Request.
 */
@Post()
async create(): Promise&lt;Cat&gt; {}</code></pre>
<p>As of <code>@nestjs/swagger</code> v12, the plugin (with <code>introspectComments</code> enabled) picks up <code>@param</code> tags as well, so route parameter descriptions can come from the same doc comment:</p>
<pre data-lang="ts"><code>/**
 * List cats
 *
 * @param breed Filter results by breed
 * @param limit Maximum number of results to return
 */
@Get()
findAll(@Query('breed') breed?: string, @Query('limit') limit?: number) {}</code></pre>
<p>The plugin adds a <code>description</code> to the <code>@ApiQuery()</code> it already generates for optional <code>@Query()</code> parameters, generates <code>@ApiQuery({ name, description &amp;#125;)</code> for documented required query parameters, and generates <code>@ApiParam({ name, description &amp;#125;)</code> for documented <code>@Param()</code> parameters.</p>
<p>Descriptions are matched by the <strong>variable name</strong>, which is what <code>@param</code> documents. So <code>@Query('order_by') orderBy: string</code> is documented as <code>@param orderBy ...</code>, not <code>@param order_by ...</code>. Explicit <code>@ApiQuery()</code> / <code>@ApiParam()</code> decorators always take precedence and are never overwritten.</p>
<h2 id="using-the-cli-plugin">Using the CLI plugin</h2>
<p>To enable the plugin, open <code>nest-cli.json</code> (if you use <a href="#/cli/overview">Nest CLI</a>) and add the following <code>plugins</code> configuration:</p>
<pre data-lang="javascript"><code>{
  "collection": "@nestjs/schematics",
  "sourceRoot": "src",
  "compilerOptions": {
    "plugins": ["@nestjs/swagger"]
  }
}</code></pre>
<p>Use the <code>options</code> property to customize the behavior of the plugin:</p>
<pre data-lang="javascript"><code>{
  "collection": "@nestjs/schematics",
  "sourceRoot": "src",
  "compilerOptions": {
    "plugins": [
      {
        "name": "@nestjs/swagger",
        "options": {
          "classValidatorShim": false,
          "introspectComments": true,
          "skipAutoHttpCode": true
        }
      }
    ]
  }
}</code></pre>
<p>The <code>options</code> property accepts the following options (among others):</p>
<pre data-lang="typescript"><code>export interface PluginOptions {
  dtoFileNameSuffix?: string | string[];
  controllerFileNameSuffix?: string | string[];
  classValidatorShim?: boolean;
  classTransformerShim?: boolean | 'exclusive';
  dtoKeyOfComment?: string;
  controllerKeyOfComment?: string;
  introspectComments?: boolean;
  skipAutoHttpCode?: boolean;
  skipDefaultValues?: boolean;
  autoFillEnumName?: boolean;
  esmCompatible?: boolean;
}</code></pre>
<table>
<tr>
<th>Option</th>
<th>Default</th>
<th>Description</th>
</tr>
<tr>
<td><code>dtoFileNameSuffix</code></td>
<td><code>['.dto.ts', '.entity.ts']</code></td>
<td>DTO (Data Transfer Object) files suffix</td>
</tr>
<tr>
<td><code>controllerFileNameSuffix</code></td>
<td><code>['.controller.ts']</code></td>
<td>Controller files suffix</td>
</tr>
<tr>
<td><code>classValidatorShim</code></td>
<td><code>true</code></td>
<td>If set to <code>true</code>, the plugin reuses <code>class-validator</code> validation decorators (e.g., <code>@Max(10)</code> adds <code>max: 10</code> to the schema definition)</td>
</tr>
<tr>
<td><code>classTransformerShim</code></td>
<td><code>false</code></td>
<td>If set to <code>true</code>, the plugin skips properties decorated with <code>class-transformer</code>'s <code>@Exclude()</code>. If set to <code>'exclusive'</code>, it documents only properties decorated with <code>@Expose()</code> or <code>@ApiProperty()</code></td>
</tr>
<tr>
<td><code>dtoKeyOfComment</code></td>
<td><code>'description'</code></td>
<td>The property key to set the comment text to on <code>ApiProperty</code>.</td>
</tr>
<tr>
<td><code>controllerKeyOfComment</code></td>
<td><code>'summary'</code></td>
<td>The property key to set the comment text to on <code>ApiOperation</code>.</td>
</tr>
<tr>
<td><code>introspectComments</code></td>
<td><code>false</code></td>
<td>If set to <code>true</code>, the plugin generates descriptions and example values for properties based on comments</td>
</tr>
<tr>
<td><code>skipAutoHttpCode</code></td>
<td><code>false</code></td>
<td>Disables the automatic addition of <code>@HttpCode()</code> in controllers</td>
</tr>
<tr>
<td><code>skipDefaultValues</code></td>
<td><code>false</code></td>
<td>If set to <code>true</code>, the plugin doesn't set the <code>default</code> property from property initializers</td>
</tr>
<tr>
<td><code>autoFillEnumName</code></td>
<td><code>false</code></td>
<td>If set to <code>true</code>, the plugin sets <code>enumName</code> to the name of the enum type for enum properties that don't declare one</td>
</tr>
<tr>
<td><code>esmCompatible</code></td>
<td>Detected per file</td>
<td>Makes the generated code compatible with ESM (<code>{ "type": "module" }</code>). When omitted, the plugin detects whether each file is emitted as ESM from your compiler options and <code>package.json</code></td>
</tr>
</table>
<p>Delete the <code>/dist</code> folder and rebuild your application whenever you update plugin options.</p>
<p>If you don't use the CLI but have a custom <code>webpack</code> configuration instead, you can use this plugin in combination with <code>ts-loader</code>:</p>
<pre data-lang="javascript"><code>getCustomTransformers: (program: any) =&gt; ({
  before: [require('@nestjs/swagger/plugin').before({}, program)]
}),</code></pre>
<h2 id="swc-builder">SWC builder</h2>
<p>For standard (non-monorepo) setups, using CLI plugins with the SWC builder requires type checking to be enabled, as described in the <a href="#/recipes/swc#type-checking">SWC recipe</a>.</p>
<pre data-lang="bash"><code>$ nest start -b swc --type-check</code></pre>
<p>For monorepo setups, follow the <a href="#/recipes/swc#monorepo-and-cli-plugins">monorepo and CLI plugins</a> instructions to create a <code>generate-metadata.ts</code> file, and then run it:</p>
<pre data-lang="bash"><code>$ npx ts-node src/generate-metadata.ts
# OR npx ts-node apps/{YOUR_APP}/src/generate-metadata.ts</code></pre>
<p>Then load the serialized metadata file with the <code>SwaggerModule#loadPluginMetadata()</code> method, as shown below:</p>
<pre data-lang="typescript"><code>import metadata from './metadata.js'; // &lt;-- file auto-generated by the "PluginMetadataGenerator"

await SwaggerModule.loadPluginMetadata(metadata); // &lt;-- here
const document = SwaggerModule.createDocument(app, config);</code></pre>
<h2 id="integration-with-ts-jest-e2e-tests">Integration with <code>ts-jest</code> (e2e tests)</h2>
<p>To run e2e tests, <code>ts-jest</code> compiles your source code files on the fly, in memory. This means it doesn't use the Nest CLI compiler, and it doesn't apply any plugins or perform AST transformations.</p>
<p>To enable the plugin, create the following file in your e2e tests directory:</p>
<pre data-lang="javascript"><code>const transformer = require('@nestjs/swagger/plugin');

module.exports.name = 'nestjs-swagger-transformer';
// you should change the version number anytime you change the configuration below - otherwise, jest will not detect changes
module.exports.version = 1;

module.exports.factory = (cs) =&gt; {
  return transformer.before(
    {
      // @nestjs/swagger/plugin options (can be empty)
    },
    cs.program, // "cs.tsCompiler.program" for older versions of Jest (&lt;= v27)
  );
};</code></pre>
<p>With this in place, import the AST transformer in your <code>jest</code> configuration file. By default (in the starter application), the e2e test configuration file is located in the <code>test</code> folder and is named <code>jest-e2e.json</code>.</p>
<p>If you use <code>jest@&lt;29</code>, use the snippet below:</p>
<pre data-lang="json"><code>{
  ... // other configuration
  "globals": {
    "ts-jest": {
      "astTransformers": {
        "before": ["&lt;path to the file created above&gt;"]
      }
    }
  }
}</code></pre>
<p>If you use <code>jest@^29</code>, use the snippet below instead, because the previous approach is deprecated:</p>
<pre data-lang="json"><code>{
  ... // other configuration
  "transform": {
    "^.+\\\\.(t|j)s$": [
      "ts-jest",
      {
        "astTransformers": {
          "before": ["&lt;path to the file created above&gt;"]
        }
      }
    ]
  }
}</code></pre>
<h2 id="troubleshooting-jest-e2e-tests">Troubleshooting <code>jest</code> (e2e tests)</h2>
<p>If <code>jest</code> doesn't seem to pick up your configuration changes, Jest may have <strong>cached</strong> the build result. To apply the new configuration, clear Jest's cache directory by running the following command in your NestJS project folder:</p>
<pre data-lang="bash"><code>$ npx jest --clearCache</code></pre>
<p>If the automatic cache clearance fails, remove the cache folder manually with the following commands:</p>
<pre data-lang="bash"><code># Find jest cache directory (usually /tmp/jest_rs)
# by running the following command in your NestJS project root
$ npx jest --showConfig | grep cache
# ex result:
#   "cache": true,
#   "cacheDirectory": "/tmp/jest_rs"

# Remove or empty the Jest cache directory
$ rm -rf  &lt;cacheDirectory value&gt;
# ex:
# rm -rf /tmp/jest_rs</code></pre>
`
})
