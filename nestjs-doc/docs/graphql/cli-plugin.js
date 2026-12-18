registerDocument("/graphql/cli-plugin", {
  ko: `<blockquote>
<p>코드에 대한 첫 번째 접근법에만 적용됩니다.</p>
</blockquote>
<p>TypeScript의 메타데이터 반사 시스템은 불가능한 여러 가지 제한을 가지고 있습니다. 예를 들어, 클래스가 구성되거나 주어진 속성이 선택되거나 필요한지 결정합니다. 그러나 이러한 제약 중 일부는 컴파일 시간에 주소 할 수 있습니다. Nest는 TypeScript 컴파일 프로세스를 향상시켜 보일러 플레이트 코드를 줄일 수 있는 플러그인을 제공합니다.</p>
<blockquote>
<p><strong>Hint</strong> 이 플러그인은 선택입니다. 선호하는 경우, 모든 장식품을 수동으로 선언하거나 필요한 특정 장식품만 할 수 있습니다.</p>
</blockquote>
<h2 id="overview">개요</h2>
<p>GraphQL 플러그인은 다음과 같이 자동으로 수행됩니다.</p>
<ul>
<li><code>@HideField</code>가 사용되지 않는 <code>@Field</code>과 함께 입력 객체, 객체 유형 및 args 클래스의 모든 속성을 주석으로 처리하십시오.</li>
<li>질문표에 따라 <code>nullable</code> 속성을 설정 (예, <code>name?: string</code> 세트 <code>nullable: true</code>)</li>
<li><code>type</code>에 따라 <code>type</code> 속성을 설정 (라이즈도 지원됩니다)</li>
<li><code>introspectComments</code>이 <code>true</code>로 설정된 경우, 속성에 대한 설명을 생성합니다.</li>
</ul>
<p>파일명은 플러그인에 의해 분석되어야 합니다. <code>['.input.ts', '.args.ts', '.entity.ts', '.model.ts']</code> (예: <code>author.entity.ts</code>). 다른 스프릭스를 사용한다면, <code>typeFileNameSuffix</code> 옵션과 플러그인의 동작을 조정합니다 (아래 참조).</p>
<p>우리가 지금까지 덮은 것을 통해, 당신은 당신의 유형이 GraphQL에서 선언되어야 하는 포장을 말하는 많은 코드를 복제해야 합니다. 예를 들어, <code>Author</code> 클래스를 다음과 같이 정의할 수 있습니다.</p>
<pre data-lang='typescript title="authors/models/author.model"'><code>@ObjectType()
export class Author {
  @Field(type =&gt; ID)
  id: number;

  @Field({ nullable: true })
  firstName?: string;

  @Field({ nullable: true })
  lastName?: string;

  @Field(type =&gt; [Post])
  posts: Post[];
}</code></pre>
<p>이 중형 프로젝트의 중요한 문제가 아니지만, 동서가 되고 한 번 유지하게 되며, 큰 수업이 있습니다.</p>
<p>GraphQL 플러그인을 활성화하면 위의 클래스 정의는 다음과 같이 선언 할 수 있습니다.</p>
<pre data-lang='typescript title="authors/models/author.model"'><code>@ObjectType()
export class Author {
  @Field(type =&gt; ID)
  id: number;
  firstName?: string;
  lastName?: string;
  posts: Post[];
}</code></pre>
<p>플러그인은 <strong>Abstract Syntax Tree</strong>를 기반으로 한 비행에 적합한 데코레이터를 추가하므로 코드 전체에 <code>@Field</code> 데코레이터를 흩어지 않아도됩니다.</p>
<blockquote>
<p>플러그인을 자동으로 생성하는 모든 누락된 GraphQL 속성. 당신이 그들을 무시해야 하는 경우, <code>@Field()</code>과 명시적으로 설정.</p>
</blockquote>
<h2 id="comments-introspection">댓글 introspection</h2>
<p>CLI 플러그인은 덧붙여서, 링크를 기반으로 한 필드에 대한 설명을 생성합니다.</p>
<p>예를 들어, <code>roles</code> 속성을 고려하십시오.</p>
<pre data-lang="typescript"><code>/**
 * A list of user's roles
 */
@Field(() =&gt; [String], {
  description: \`A list of user's roles\`
})
roles: string[];</code></pre>
<p>여기에 설명을 복제해야 합니다. <code>introspectComments</code> 활성화를 통해 CLI 플러그인은 이러한 의견을 추출하고 자동적으로 속성에 대한 설명을 제공합니다. 위 필드는 다음과 같이 선언 될 수 있습니다.</p>
<pre data-lang="typescript"><code>/**
 * A list of user's roles
 */
roles: string[];</code></pre>
<h2 id="using-the-cli-plugin">CLI 플러그인을 사용하여</h2>
<p>플러그인을 활성화하려면, <code>nest-cli.json</code>을 엽니다 ( <a href="#/cli/overview">Nest CLI</a>를 사용하는 경우) 다음 <code>plugins</code> 구성을 추가하십시오.</p>
<pre data-lang="javascript"><code>{
  "collection": "@nestjs/schematics",
  "sourceRoot": "src",
  "compilerOptions": {
    "plugins": ["@nestjs/graphql"]
  }
}</code></pre>
<p><code>options</code> 속성을 사용하여 플러그인의 동작을 사용자 정의합니다.</p>
<pre data-lang="javascript"><code>{
  "collection": "@nestjs/schematics",
  "sourceRoot": "src",
  "compilerOptions": {
    "plugins": [
      {
        "name": "@nestjs/graphql",
        "options": {
          "typeFileNameSuffix": [".input.ts", ".args.ts"],
          "introspectComments": true
        }
      }
    ]
  }
}</code></pre>
<p><code>options</code> 속성은 다음 <code>options</code>을받습니다.</p>
<pre data-lang="typescript"><code>export interface PluginOptions {
  typeFileNameSuffix?: string | string[];
  introspectComments?: boolean;
  esmCompatible?: boolean;
  debug?: boolean;
}</code></pre>
<table>
<tr>
<th>옵션</th>
<th>기본값</th>
<th>설명</th>
</tr>
<tr>
<td><code>typeFileNameSuffix</code></td>
<td><code>['.input.ts', '.args.ts', '.entity.ts', '.model.ts']</code></td>
<td>GraphQL 유형이 포함된 파일의 스핑</td>
</tr>
<tr>
<td><code>introspectComments</code></td>
<td><code>false</code></td>
<td><code>true</code>로 설정하면 플러그인은 코멘트를 기반으로 속성에 대한 설명을 생성합니다.</td>
</tr>
<tr>
<td><code>esmCompatible</code></td>
<td>각 파일의 모듈 형식에서 Inferred</td>
<td><code>true</code>로 설정하면 플러그인은 ESM 호환 코드 (<code>require()</code> 통화 및 출력 확장자는 상대 가져오기에 부합)를 방출합니다.</td>
</tr>
<tr>
<td><code>debug</code></td>
<td><code>false</code></td>
<td><code>true</code>로 설정하면 플러그인 로그 진단 메시지 (예 :, 그것이 내보내기되지 않는 유형이 발견 될 때)</td>
</tr>
</table>
<p>CLI를 사용하지 않고 사용자 정의 <code>webpack</code> 구성이 아닌 경우 <code>ts-loader</code>과 함께이 플러그인을 사용할 수 있습니다.</p>
<pre data-lang="javascript"><code>getCustomTransformers: (program) =&gt; ({
  before: [require('@nestjs/graphql/plugin').before({}, program)]
}),</code></pre>
<h2 id="swc-builder">SWC 빌더</h2>
<p>SWC 빌더와 CLI 플러그인을 사용하여 표준(비-monorepo) 설정은 SWC 유형 검사에 설명된 것과 같이, 활성화해야 합니다. <a href="#/recipes/swc#type-checking">↗ SWC type checking</a></p>
<pre data-lang="bash"><code>$ nest start -b swc --type-check</code></pre>
<p>monorepo 설정에 대한, monorepo 및 CLI 플러그인의 지시를 따르십시오. <a href="#/recipes/swc#monorepo-and-cli-plugins">↗ monorepo and CLI plugins</a></p>
<pre data-lang="bash"><code>$ npx ts-node src/generate-metadata.ts
# OR npx ts-node apps/{YOUR_APP}/src/generate-metadata.ts</code></pre>
<p>그런 다음 <code>GraphQLModule</code> 구성의 직렬화된 메타데이터 파일을 아래 그림과 같이 로드합니다.</p>
<pre data-lang="typescript"><code>import metadata from './metadata.js'; // &lt;-- file auto-generated by the "PluginMetadataGenerator"

GraphQLModule.forRoot&lt;...&gt;({
  ..., // other options
  metadata,
}),</code></pre>
<h2 id="integration-with-ts-jest-e2e-tests"><code>ts-jest</code> (e2e 테스트)와 통합</h2>
<p>이 플러그인을 활성화한 e2e 테스트를 실행할 때, schema를 컴파일하는 문제로 실행할 수 있습니다. 예를 들어, 가장 자주 발생하는 오류 중 하나는 다음과 같습니다.</p>
<pre data-lang="json"><code>Object type &lt;name&gt; must define one or more fields.</code></pre>
<p><code>jest</code> 구성이 <code>@nestjs/graphql/plugin</code> 플러그인을 어디에서 가져올 수 없기 때문에 발생합니다.</p>
<p>이 문제를 해결하려면 e2e 테스트 디렉터리에 다음 파일을 만듭니다.</p>
<pre data-lang="javascript"><code>const transformer = require('@nestjs/graphql/plugin');

module.exports.name = 'nestjs-graphql-transformer';
// you should change the version number anytime you change the configuration below - otherwise, jest will not detect changes
module.exports.version = 1;

module.exports.factory = (cs) =&gt; {
  return transformer.before(
    {
      // @nestjs/graphql/plugin options (can be empty)
    },
    cs.program, // "cs.tsCompiler.program" for older versions of Jest (&lt;= v27)
  );
};</code></pre>
<p>이 곳에서 <code>jest</code> 구성 파일에 AST 변압기를 가져 오기. 기본적으로 (시작 애플리케이션에서), e2e <code>test</code> 구성 파일은 <code>test</code> 폴더에 위치하며 <code>jest-e2e.json</code>라는 이름입니다.</p>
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
<p><code>jest@^29</code> 이상을 사용한다면, 이전 접근법이 우선적으로 제거된 것과 같이, 대신 스니펫을 사용하십시오.</p>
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
`,
  en: `<blockquote>
<p><strong>Warning</strong> This chapter applies only to the code first approach.</p>
</blockquote>
<p>TypeScript's metadata reflection system has several limitations that make it impossible to, for instance, determine which properties a class consists of, or whether a given property is optional or required. However, some of these constraints can be addressed at compile time. Nest provides a plugin that enhances the TypeScript compilation process to reduce the amount of boilerplate code required.</p>
<blockquote>
<p><strong>Hint</strong> This plugin is <strong>opt-in</strong>. If you prefer, you can declare all decorators manually, or only specific decorators where you need them.</p>
</blockquote>
<h2 id="overview">Overview</h2>
<p>The GraphQL plugin automatically does the following:</p>
<ul>
<li>annotate all properties of input object, object type, and args classes with <code>@Field</code>, unless <code>@HideField</code> is used</li>
<li>set the <code>nullable</code> property depending on the question mark (e.g., <code>name?: string</code> sets <code>nullable: true</code>)</li>
<li>set the <code>type</code> property depending on the type (arrays are supported as well)</li>
<li>generate descriptions for properties based on comments (if <code>introspectComments</code> is set to <code>true</code>)</li>
</ul>
<p>Your filenames <strong>must have</strong> one of the following suffixes to be analyzed by the plugin: <code>['.input.ts', '.args.ts', '.entity.ts', '.model.ts']</code> (e.g., <code>author.entity.ts</code>). If you use a different suffix, adjust the plugin's behavior with the <code>typeFileNameSuffix</code> option (see below).</p>
<p>With what we've covered so far, you have to duplicate a lot of code to tell the package how your type should be declared in GraphQL. For example, you could define an <code>Author</code> class as follows:</p>
<pre data-lang='typescript title="authors/models/author.model"'><code>@ObjectType()
export class Author {
  @Field(type =&gt; ID)
  id: number;

  @Field({ nullable: true })
  firstName?: string;

  @Field({ nullable: true })
  lastName?: string;

  @Field(type =&gt; [Post])
  posts: Post[];
}</code></pre>
<p>While this isn't a significant issue in medium-sized projects, it becomes verbose and hard to maintain once you have a large set of classes.</p>
<p>With the GraphQL plugin enabled, the class definition above can be declared as follows:</p>
<pre data-lang='typescript title="authors/models/author.model"'><code>@ObjectType()
export class Author {
  @Field(type =&gt; ID)
  id: number;
  firstName?: string;
  lastName?: string;
  posts: Post[];
}</code></pre>
<p>The plugin adds the appropriate decorators on the fly based on the <strong>Abstract Syntax Tree</strong>, so you don't have to scatter <code>@Field</code> decorators throughout the code.</p>
<blockquote>
<p><strong>Hint</strong> The plugin automatically generates any missing GraphQL properties. If you need to override them, set them explicitly with <code>@Field()</code>.</p>
</blockquote>
<h2 id="comments-introspection">Comments introspection</h2>
<p>With the comments introspection feature enabled, the CLI plugin generates descriptions for fields based on comments.</p>
<p>For example, consider a <code>roles</code> property:</p>
<pre data-lang="typescript"><code>/**
 * A list of user's roles
 */
@Field(() =&gt; [String], {
  description: \`A list of user's roles\`
})
roles: string[];</code></pre>
<p>Here, you must duplicate the description. With <code>introspectComments</code> enabled, the CLI plugin extracts these comments and automatically provides descriptions for properties. The field above can then be declared as follows:</p>
<pre data-lang="typescript"><code>/**
 * A list of user's roles
 */
roles: string[];</code></pre>
<h2 id="using-the-cli-plugin">Using the CLI plugin</h2>
<p>To enable the plugin, open <code>nest-cli.json</code> (if you use the <a href="#/cli/overview">Nest CLI</a>) and add the following <code>plugins</code> configuration:</p>
<pre data-lang="javascript"><code>{
  "collection": "@nestjs/schematics",
  "sourceRoot": "src",
  "compilerOptions": {
    "plugins": ["@nestjs/graphql"]
  }
}</code></pre>
<p>Use the <code>options</code> property to customize the behavior of the plugin:</p>
<pre data-lang="javascript"><code>{
  "collection": "@nestjs/schematics",
  "sourceRoot": "src",
  "compilerOptions": {
    "plugins": [
      {
        "name": "@nestjs/graphql",
        "options": {
          "typeFileNameSuffix": [".input.ts", ".args.ts"],
          "introspectComments": true
        }
      }
    ]
  }
}</code></pre>
<p>The <code>options</code> property accepts the following options:</p>
<pre data-lang="typescript"><code>export interface PluginOptions {
  typeFileNameSuffix?: string | string[];
  introspectComments?: boolean;
  esmCompatible?: boolean;
  debug?: boolean;
}</code></pre>
<table>
<tr>
<th>Option</th>
<th>Default</th>
<th>Description</th>
</tr>
<tr>
<td><code>typeFileNameSuffix</code></td>
<td><code>['.input.ts', '.args.ts', '.entity.ts', '.model.ts']</code></td>
<td>Suffixes of the files that contain GraphQL types</td>
</tr>
<tr>
<td><code>introspectComments</code></td>
<td><code>false</code></td>
<td>If set to <code>true</code>, the plugin generates descriptions for properties based on comments</td>
</tr>
<tr>
<td><code>esmCompatible</code></td>
<td>Inferred from each file's module format</td>
<td>If set to <code>true</code>, the plugin emits ESM-compatible code (no <code>require()</code> calls, and output extensions appended to relative imports).</td>
</tr>
<tr>
<td><code>debug</code></td>
<td><code>false</code></td>
<td>If set to <code>true</code>, the plugin logs diagnostic messages (e.g., when it finds a type that isn't exported)</td>
</tr>
</table>
<p>If you don't use the CLI and have a custom <code>webpack</code> configuration instead, you can use this plugin in combination with <code>ts-loader</code>:</p>
<pre data-lang="javascript"><code>getCustomTransformers: (program) =&gt; ({
  before: [require('@nestjs/graphql/plugin').before({}, program)]
}),</code></pre>
<h2 id="swc-builder">SWC builder</h2>
<p>For standard (non-monorepo) setups, using CLI plugins with the SWC builder requires type checking to be enabled, as described in <a href="#/recipes/swc#type-checking">SWC type checking</a>.</p>
<pre data-lang="bash"><code>$ nest start -b swc --type-check</code></pre>
<p>For monorepo setups, follow the instructions in <a href="#/recipes/swc#monorepo-and-cli-plugins">monorepo and CLI plugins</a>.</p>
<pre data-lang="bash"><code>$ npx ts-node src/generate-metadata.ts
# OR npx ts-node apps/{YOUR_APP}/src/generate-metadata.ts</code></pre>
<p>Then, load the serialized metadata file in the <code>GraphQLModule</code> configuration, as shown below:</p>
<pre data-lang="typescript"><code>import metadata from './metadata.js'; // &lt;-- file auto-generated by the "PluginMetadataGenerator"

GraphQLModule.forRoot&lt;...&gt;({
  ..., // other options
  metadata,
}),</code></pre>
<h2 id="integration-with-ts-jest-e2e-tests">Integration with <code>ts-jest</code> (e2e tests)</h2>
<p>When you run e2e tests with this plugin enabled, you may run into issues compiling the schema. For example, one of the most common errors is:</p>
<pre data-lang="json"><code>Object type &lt;name&gt; must define one or more fields.</code></pre>
<p>This happens because the <code>jest</code> configuration doesn't import the <code>@nestjs/graphql/plugin</code> plugin anywhere.</p>
<p>To fix this, create the following file in your e2e tests directory:</p>
<pre data-lang="javascript"><code>const transformer = require('@nestjs/graphql/plugin');

module.exports.name = 'nestjs-graphql-transformer';
// you should change the version number anytime you change the configuration below - otherwise, jest will not detect changes
module.exports.version = 1;

module.exports.factory = (cs) =&gt; {
  return transformer.before(
    {
      // @nestjs/graphql/plugin options (can be empty)
    },
    cs.program, // "cs.tsCompiler.program" for older versions of Jest (&lt;= v27)
  );
};</code></pre>
<p>With this in place, import the AST transformer in your <code>jest</code> configuration file. By default (in the starter application), the e2e test configuration file is located in the <code>test</code> folder and is named <code>jest-e2e.json</code>.</p>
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
<p>If you use <code>jest@^29</code> or later, use the snippet below instead, as the previous approach is deprecated.</p>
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
`
})
