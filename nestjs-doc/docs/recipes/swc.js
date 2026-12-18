registerDocument("/recipes/swc", {
  ko: `<p><a href="https://swc.rs/">SWC</a> (Speedy Web Compiler)는 컴파일 및 번들링 모두에 사용할 수 있는 확장 가능한 Rust 기반 플랫폼입니다. Nest CLI를 사용하여 개발 프로세스를 크게 가속화하는 스트레이트 포워드 방법입니다.</p>
<blockquote>
<p><strong>Hint</strong> SWC는 기본 TypeScript 컴파일러보다 약 20배 더 빠릅니다.</p>
</blockquote>
<h2 id="installation">설치</h2>
<p>시작하려면 먼저 몇 가지 패키지를 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm i --save-dev @swc/cli @swc/core</code></pre>
<h2 id="getting-started">시작하기</h2>
<p>설치가 완료되면 Nest CLI와 <code>swc</code> 빌더를 사용할 수 있습니다.</p>
<pre data-lang="bash"><code>$ nest start -b swc
# OR nest start --builder swc</code></pre>
<blockquote>
<p>저장소가 모노레포인 경우, <a href="#/recipes/swc#monorepo">Monorepo</a> 섹션을 참조하세요.</p>
</blockquote>
<p><code>-b</code> 플래그를 전달하는 대신 <code>compilerOptions.builder</code> 속성을 <code>nest-cli.json</code> 파일에서 <code>"swc"</code>로 설정할 수 있습니다.</p>
<pre data-lang="json"><code>{
  "compilerOptions": {
    "builder": "swc"
  }
}</code></pre>
<p>Builder의 행동을 사용자 정의하려면 두 속성, <code>type</code> (<code>"swc"</code>) 및 <code>options</code>를 포함하는 객체를 다음과 같이 전달하십시오.</p>
<pre data-lang="json"><code>{
  "compilerOptions": {
    "builder": {
      "type": "swc",
      "options": {
        "swcrcPath": "infrastructure/.swcrc",
      }
    }
  }
}</code></pre>
<p>예를 들어, SWC 컴파일 <code>.jsx</code> 및 <code>.tsx</code> 파일을 만들기 위해 다음 구성을 사용합니다.</p>
<pre data-lang="json"><code>{
  "compilerOptions": {
    "builder": {
      "type": "swc",
      "options": { "extensions": [".ts", ".tsx", ".js", ".jsx"] }
    },
  }
}</code></pre>
<p>watch 모드에서 애플리케이션을 실행하려면 다음 명령을 사용하십시오.</p>
<pre data-lang="bash"><code>$ nest start -b swc -w
# OR nest start --builder swc --watch</code></pre>
<h2 id="type-checking">유형 검사</h2>
<p>기본적으로 TypeScript 컴파일러와 달리 SWC는 어떤 유형의 검사를 수행하지 않습니다. 입력을 켜려면 <code>--type-check</code> 플래그를 사용하십시오.</p>
<pre data-lang="bash"><code>$ nest start -b swc --type-check</code></pre>
<p>이 명령은 Nest CLI를 구현하여 <code>noEmit</code> 모드와 SWC에 <code>tsc</code>을 실행합니다. 이는 유형이 비동기적으로 검사합니다. <code>--type-check</code> 플래그를 전달하는 대신 <code>compilerOptions.typeCheck</code> 속성을 <code>nest-cli.json</code> 파일에서 <code>true</code>로 설정할 수 있습니다.</p>
<pre data-lang="json"><code>{
  "compilerOptions": {
    "builder": "swc",
    "typeCheck": true
  }
}</code></pre>
<h2 id="cli-plugins-swc">CLI 플러그인 (SWC)</h2>
<p><code>--type-check</code> 플래그는 NestJS CLI 플러그인을 자동으로 실행하고 직렬화된 메타데이터 파일을 생성하여, 이 애플리케이션은 실행시에 로드할 수 있습니다.</p>
<h2 id="swc-configuration">SWC 구성</h2>
<p>SWC 빌더는 NestJS 애플리케이션의 요구 사항을 일치하기 위해 사전 구성됩니다. 그러나, 루트 디렉터리에 <code>.swcrc</code> 파일을 만들고 필요에 따라 옵션을 조정하여 구성을 사용자 정의 할 수 있습니다.</p>
<pre data-lang="json"><code>{
  "$schema": "https://swc.rs/schema.json",
  "sourceMaps": true,
  "jsc": {
    "parser": {
      "syntax": "typescript",
      "decorators": true,
      "dynamicImport": true
    },
    "baseUrl": "./"
  },
  "minify": false
}</code></pre>
<blockquote>
<p><strong>Hint</strong> SWC 빌더는 TypeScript 컴파일러와 동일한 <code>module</code> 형식을 방출합니다. <code>package.json</code> 파일이 <code>"type": "module"</code> (새로운 프로젝트의 기본) 및 CommonJS를 설정할 때 ES 모듈을 설정합니다. <code>.swcrc</code>에서 <code>module</code> 설정이 무시됩니다.</p>
</blockquote>
<h2 id="monorepo">Monorepo</h2>
<blockquote>
<p>NestJS v12의 <strong>Hint</strong> As, monorepos는 이미 SWC (Rspack의 내장 <code>swc-loader</code>)와 코드를 컴파일하는 Rspack 빌더를 사용합니다. 다음 설정은 deprecated webpack 빌더를 사용하는 경우에만 적용됩니다.</p>
</blockquote>
<p>저장소가 모노레포인 경우, <code>swc</code> 빌더를 사용한다면 <code>webpack</code>를 <code>swc-loader</code>로 구성해야 합니다.</p>
<p>첫째로, 필요한 포장을 설치하십시오:</p>
<pre data-lang="bash"><code>$ npm i --save-dev swc-loader</code></pre>
<p>설치가 완료되면, 다음 내용으로 애플리케이션의 루트 디렉터리에 <code>webpack.config.js</code> 파일을 만듭니다.</p>
<pre data-lang="js"><code>const swcDefaultConfig = require('@nestjs/cli/lib/compiler/defaults/swc-defaults').swcDefaultsFactory().swcOptions;

module.exports = {
  module: {
    rules: [
      {
        test: /\\.ts$/,
        exclude: /node_modules/,
        use: {
          loader: 'swc-loader',
          options: swcDefaultConfig,
        },
      },
    ],
  },
};</code></pre>
<h2 id="monorepo-and-cli-plugins">Monorepo와 CLI 플러그인</h2>
<p>CLI 플러그인을 사용한다면 <code>swc-loader</code>은 자동으로 로드하지 않습니다. 대신 수동으로 로드하는 별도의 파일을 만들 수 있습니다. 이렇게하려면 다음 내용과 <code>main.ts</code> 파일 옆에 <code>generate-metadata.ts</code> 파일을 만듭니다.</p>
<pre data-lang="ts"><code>import { PluginMetadataGenerator } from '@nestjs/cli/lib/compiler/plugins/plugin-metadata-generator.js';
import { ReadonlyVisitor } from '@nestjs/swagger/plugin';

const generator = new PluginMetadataGenerator();
generator.generate({
  visitors: [new ReadonlyVisitor({ introspectComments: true, pathToSource: import.meta.dirname })],
  outputDir: import.meta.dirname,
  watch: true,
  tsconfigPath: 'apps/&lt;name&gt;/tsconfig.app.json',
});</code></pre>
<blockquote>
<p><strong>Hint</strong> 이 예제는 <code>@nestjs/swagger</code> 플러그인을 사용하지만, 선택의 플러그인을 사용할 수 있습니다.</p>
</blockquote>
<p><code>generate()</code> 방법은 다음과 같은 옵션을 허용합니다.</p>
<table>
<thead>
<tr>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><code>watch</code></td>
<td>변경을 위한 프로젝트를 볼 수 있는지 여부.</td>
</tr>
<tr>
<td><code>tsconfigPath</code></td>
<td><code>tsconfig.json</code> 파일 경로. 현재 작업 디렉터리와 관계 (<code>process.cwd()</code>).</td>
</tr>
<tr>
<td><code>outputDir</code></td>
<td>metadata 파일이 저장되는 디렉터리에 경로.</td>
</tr>
<tr>
<td><code>visitors</code></td>
<td>metadata를 생성하는 데 사용되는 방문자의 배열.</td>
</tr>
<tr>
<td><code>filename</code></td>
<td>메타데이터 파일의 이름. <code>metadata.ts</code>에 기본값.</td>
</tr>
<tr>
<td><code>printDiagnostics</code></td>
<td>콘솔에 진단을 인쇄하는 것. <code>true</code>에 기본값.</td>
</tr>
</tbody></table>
<p>마지막으로, 다음 명령을 가진 별도의 터미널 창에서 <code>generate-metadata</code> 스크립트를 실행:</p>
<pre data-lang="bash"><code>$ npx ts-node src/generate-metadata.ts
# OR npx ts-node apps/{YOUR_APP}/src/generate-metadata.ts</code></pre>
<h2 id="common-pitfalls">Common pitfalls</h2>
<p>TypeORM, MikroORM 또는 다른 ORM을 애플리케이션에 사용한다면, 원형 가져오기 문제로 실행할 수 있습니다. SWC는 원형 가져오기을 잘 처리하지 않습니다, 그래서 다음의 작업에 사용:</p>
<pre data-lang="typescript"><code>@Entity()
export class User {
  @OneToOne(() =&gt; Profile, (profile) =&gt; profile.user)
  profile: Relation&lt;Profile&gt;; // &lt;--- see "Relation&lt;&gt;" type here instead of just "Profile"
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>Relation</code> 유형은 <code>typeorm</code> 포장에서 내보내기됩니다.</p>
</blockquote>
<p>이 속성의 유형은 transpiled 코드의 속성 메타 데이터에 저장되어 원형 의존성 문제를 피합니다.</p>
<p>ORM이 유사한 운동을 제공하지 않는 경우, 래퍼 유형을 스스로 정의 할 수 있습니다.</p>
<pre data-lang="typescript"><code>/**
 * Wrapper type used to circumvent ESM modules circular dependency issue
 * caused by reflection metadata saving the type of the property.
 */
export type WrapperType&lt;T&gt; = T; // WrapperType === Relation</code></pre>
<p>프로젝트의 모든 원형 의존성 주입을 위해, 당신은 또한 위에 설명된 주문 포장 유형을 사용해야 합니다: <a href="#/fundamentals/circular-dependency">↗ circular dependency injections</a></p>
<pre data-lang="typescript"><code>@Injectable()
export class UsersService {
  constructor(
    @Inject(forwardRef(() =&gt; ProfileService))
    private readonly profileService: WrapperType&lt;ProfileService&gt;,
  ) {}
}</code></pre>
<h2 id="jest--swc">Jest + SWC</h2>
<p>Jest (CommonJS 프로젝트의 기본 테스트 런너)를 사용하여 SWC를 사용하려면 다음 패키지를 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm i --save-dev jest @swc/core @swc/jest</code></pre>
<p>설치가 완료되면 <code>package.json</code> 또는 <code>jest.config.js</code> 파일을 업데이트하십시오. (설정에 따라 다름) 다음 내용으로:</p>
<pre data-lang="json"><code>{
  "jest": {
    "transform": {
      "^.+\\\\.(t|j)s?$": ["@swc/jest"]
    }
  }
}</code></pre>
<p>또한 <code>legacyDecorator</code> 및 <code>decoratorMetadata</code> <code>transform</code> 속성을 <code>.swcrc</code> 파일에 추가하십시오.</p>
<pre data-lang="json"><code>{
  "$schema": "https://swc.rs/schema.json",
  "sourceMaps": true,
  "jsc": {
    "parser": {
      "syntax": "typescript",
      "decorators": true,
      "dynamicImport": true
    },
    "transform": {
      "legacyDecorator": true,
      "decoratorMetadata": true
    },
    "baseUrl": "./"
  },
  "minify": false
}</code></pre>
<p>프로젝트에서 NestJS CLI 플러그인을 사용한다면 <code>PluginMetadataGenerator</code>을 수동으로 실행해야 합니다. <a href="#/recipes/swc#monorepo-and-cli-plugins">Monorepo와 CLI 플러그인</a> 섹션을 참조하여 더 많은 것을 알아보세요.</p>
<h2 id="vitest">Vitest</h2>
<p><a href="https://vitest.dev/">Vitest</a>는 Vite와 함께 일하기 위하여 디자인된 빠른, 경량 시험 주자입니다. ES 모듈을 사용하는 새로운 NestJS 프로젝트 (기본값)는 이미 Vitest로 설정됩니다. 이 섹션은 SWC로 테스트 파일을 구축하는 Vitest를 구성하는 방법을 보여줍니다.</p>
<h2 id="installation-1">설치</h2>
<p>시작하려면 먼저 필요한 패키지를 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm i --save-dev vitest unplugin-swc @swc/core @vitest/coverage-v8</code></pre>
<h2 id="configuration">설정</h2>
<p>다음 내용으로 애플리케이션의 루트 디렉터리에 <code>vitest.config.ts</code> 파일을 만듭니다.</p>
<pre data-lang="ts"><code>import { resolve } from 'node:path';
import swc from 'unplugin-swc';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    root: './',
  },
  plugins: [
    // This is required to build the test files with SWC
    swc.vite({
      // Explicitly set the module type to avoid inheriting this value from a \`.swcrc\` config file
      module: { type: 'es6' },
    }),
  ],
  resolve: {
    alias: {
      // Ensure Vitest correctly resolves TypeScript path aliases
      'src': resolve(import.meta.dirname, './src'),
    },
  },
});</code></pre>
<p>이 구성 파일은 Vitest 환경, 루트 디렉터리 및 SWC 플러그인을 설정합니다. e2e 테스트 (예: <code>vitest.config.e2e.ts</code>)에 대한 별도의 구성 파일을 만들 수도 있습니다. 테스트 파일에 대한 glob 패턴을 지정하는 추가 <code>include</code> 필드와 함께:</p>
<pre data-lang="ts"><code>import swc from 'unplugin-swc';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['**/*.e2e-spec.ts'],
    globals: true,
    root: './',
  },
  plugins: [swc.vite()],
});</code></pre>
<p>또한, <code>alias</code> 옵션을 설정하여 테스트에서 TypeScript 경로를 지원할 수 있습니다.</p>
<pre data-lang="ts"><code>import swc from 'unplugin-swc';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['**/*.e2e-spec.ts'],
    globals: true,
    alias: {
      '@src': './src',
      '@test': './test',
    },
    root: './',
  },
  resolve: {
    alias: {
      '@src': './src',
      '@test': './test',
    },
  },
  plugins: [swc.vite()],
});</code></pre>
<h2 id="path-aliases">Path aliases</h2>
<p>테스트 중에 종래의 종래의 의존성 오류를 해결할 수 있는 <code>src/</code>와 같은 TypeScript 경로 별명을 자동 수정하지 않습니다. 이 문제를 해결하려면, 다음의 <code>resolve.alias</code> 구성을 <code>vitest.config.ts</code> 파일에 추가하십시오.</p>
<pre data-lang="ts"><code>import { resolve } from 'node:path';

export default defineConfig({
  resolve: {
    alias: {
      'src': resolve(import.meta.dirname, './src'),
    },
  },
});</code></pre>
<p>이 Vitest가 모듈 가져오기을 해결하고 오류를 방지하는 것은 절대로 멈춰야 합니다.</p>
<h2 id="update-imports-in-e2e-tests">E2E 테스트에서 업데이트 가져오기</h2>
<p><code>import * as request from 'supertest'</code>을 <code>import request from 'supertest'</code>로 사용하는 E2E 테스트 가져 오기를 변경하십시오. <code>supertest</code>는 함수를 내보내는 CommonJS 모듈이며, Vitest의 ES 모듈 설정에서 namespace import는 호출이 되지 않아 기본값이 필요합니다.</p>
<p>마지막으로, <code>package.json</code> 파일에서 테스트 스크립트를 업데이트:</p>
<pre data-lang="json"><code>{
  "scripts": {
    "test": "vitest run",
    "test:watch": "vitest",
    "test:cov": "vitest run --coverage",
    "test:debug": "vitest --inspect-brk --no-file-parallelism",
    "test:e2e": "vitest run --config ./vitest.config.e2e.ts"
  }
}</code></pre>
<p>이 스크립트는 테스트 실행, 변경을 위한 시계, 코드 적용 보고서 생성, 그리고 디버깅 세션을 시작합니다. <code>test:e2e</code> 스크립트는 E2E 테스트를 전용 구성 파일로 실행합니다.</p>
<blockquote>
<p><strong>Hint</strong> A 작업 예제는 Nest가 되는 저장소에서 사용할 수 있습니다. <a href="https://github.com/TrilonIO/nest-vitest">↗ nest-vitest repository</a></p>
</blockquote>
`,
  en: `<p><a href="https://swc.rs/">SWC</a> (Speedy Web Compiler) is an extensible Rust-based platform that can be used for both compilation and bundling. Using SWC with the Nest CLI is a straightforward way to significantly speed up your development process.</p>
<blockquote>
<p><strong>Hint</strong> SWC is approximately <strong>20 times faster</strong> than the default TypeScript compiler.</p>
</blockquote>
<h2 id="installation">Installation</h2>
<p>To get started, first install a few packages:</p>
<pre data-lang="bash"><code>$ npm i --save-dev @swc/cli @swc/core</code></pre>
<h2 id="getting-started">Getting started</h2>
<p>Once the installation is complete, you can use the <code>swc</code> builder with the Nest CLI, as follows:</p>
<pre data-lang="bash"><code>$ nest start -b swc
# OR nest start --builder swc</code></pre>
<blockquote>
<p><strong>Hint</strong> If your repository is a monorepo, see the <a href="#/recipes/swc#monorepo">Monorepo</a> section.</p>
</blockquote>
<p>Instead of passing the <code>-b</code> flag, you can set the <code>compilerOptions.builder</code> property to <code>"swc"</code> in your <code>nest-cli.json</code> file:</p>
<pre data-lang="json"><code>{
  "compilerOptions": {
    "builder": "swc"
  }
}</code></pre>
<p>To customize the builder's behavior, pass an object containing two attributes, <code>type</code> (<code>"swc"</code>) and <code>options</code>, as follows:</p>
<pre data-lang="json"><code>{
  "compilerOptions": {
    "builder": {
      "type": "swc",
      "options": {
        "swcrcPath": "infrastructure/.swcrc",
      }
    }
  }
}</code></pre>
<p>For example, to make SWC compile <code>.jsx</code> and <code>.tsx</code> files, use the following configuration:</p>
<pre data-lang="json"><code>{
  "compilerOptions": {
    "builder": {
      "type": "swc",
      "options": { "extensions": [".ts", ".tsx", ".js", ".jsx"] }
    },
  }
}</code></pre>
<p>To run the application in watch mode, use the following command:</p>
<pre data-lang="bash"><code>$ nest start -b swc -w
# OR nest start --builder swc --watch</code></pre>
<h2 id="type-checking">Type checking</h2>
<p>Unlike the default TypeScript compiler, SWC doesn't perform any type checking itself. To turn type checking on, use the <code>--type-check</code> flag:</p>
<pre data-lang="bash"><code>$ nest start -b swc --type-check</code></pre>
<p>This command instructs the Nest CLI to run <code>tsc</code> in <code>noEmit</code> mode alongside SWC, which performs type checking asynchronously. Instead of passing the <code>--type-check</code> flag, you can also set the <code>compilerOptions.typeCheck</code> property to <code>true</code> in your <code>nest-cli.json</code> file:</p>
<pre data-lang="json"><code>{
  "compilerOptions": {
    "builder": "swc",
    "typeCheck": true
  }
}</code></pre>
<h2 id="cli-plugins-swc">CLI Plugins (SWC)</h2>
<p>The <code>--type-check</code> flag automatically executes <strong>NestJS CLI plugins</strong> and produces a serialized metadata file, which the application can then load at runtime.</p>
<h2 id="swc-configuration">SWC configuration</h2>
<p>The SWC builder is preconfigured to match the requirements of NestJS applications. However, you can customize the configuration by creating a <code>.swcrc</code> file in the root directory and adjusting the options as needed:</p>
<pre data-lang="json"><code>{
  "$schema": "https://swc.rs/schema.json",
  "sourceMaps": true,
  "jsc": {
    "parser": {
      "syntax": "typescript",
      "decorators": true,
      "dynamicImport": true
    },
    "baseUrl": "./"
  },
  "minify": false
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The SWC builder emits the same module format as the TypeScript compiler would: ES modules when your <code>package.json</code> file sets <code>"type": "module"</code> (the default for new projects), and CommonJS otherwise. A <code>module</code> setting in <code>.swcrc</code> overrides this.</p>
</blockquote>
<h2 id="monorepo">Monorepo</h2>
<blockquote>
<p><strong>Hint</strong> As of NestJS v12, monorepos use the Rspack builder by default, which already compiles your code with SWC (through Rspack's built-in <code>swc-loader</code>). The following setup applies only if you use the deprecated webpack builder.</p>
</blockquote>
<p>If your repository is a monorepo, then instead of using the <code>swc</code> builder, you have to configure <code>webpack</code> to use <code>swc-loader</code>.</p>
<p>First, install the required package:</p>
<pre data-lang="bash"><code>$ npm i --save-dev swc-loader</code></pre>
<p>Once the installation is complete, create a <code>webpack.config.js</code> file in the root directory of your application with the following content:</p>
<pre data-lang="js"><code>const swcDefaultConfig = require('@nestjs/cli/lib/compiler/defaults/swc-defaults').swcDefaultsFactory().swcOptions;

module.exports = {
  module: {
    rules: [
      {
        test: /\\.ts$/,
        exclude: /node_modules/,
        use: {
          loader: 'swc-loader',
          options: swcDefaultConfig,
        },
      },
    ],
  },
};</code></pre>
<h2 id="monorepo-and-cli-plugins">Monorepo and CLI plugins</h2>
<p>If you use CLI plugins, <code>swc-loader</code> doesn't load them automatically. Instead, you have to create a separate file that loads them manually. To do so, create a <code>generate-metadata.ts</code> file next to the <code>main.ts</code> file with the following content:</p>
<pre data-lang="ts"><code>import { PluginMetadataGenerator } from '@nestjs/cli/lib/compiler/plugins/plugin-metadata-generator.js';
import { ReadonlyVisitor } from '@nestjs/swagger/plugin';

const generator = new PluginMetadataGenerator();
generator.generate({
  visitors: [new ReadonlyVisitor({ introspectComments: true, pathToSource: import.meta.dirname })],
  outputDir: import.meta.dirname,
  watch: true,
  tsconfigPath: 'apps/&lt;name&gt;/tsconfig.app.json',
});</code></pre>
<blockquote>
<p><strong>Hint</strong> This example uses the <code>@nestjs/swagger</code> plugin, but you can use any plugin of your choice.</p>
</blockquote>
<p>The <code>generate()</code> method accepts the following options:</p>
<table>
<thead>
<tr>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><code>watch</code></td>
<td>Whether to watch the project for changes.</td>
</tr>
<tr>
<td><code>tsconfigPath</code></td>
<td>Path to the <code>tsconfig.json</code> file. Relative to the current working directory (<code>process.cwd()</code>).</td>
</tr>
<tr>
<td><code>outputDir</code></td>
<td>Path to the directory where the metadata file is saved.</td>
</tr>
<tr>
<td><code>visitors</code></td>
<td>An array of visitors used to generate metadata.</td>
</tr>
<tr>
<td><code>filename</code></td>
<td>The name of the metadata file. Defaults to <code>metadata.ts</code>.</td>
</tr>
<tr>
<td><code>printDiagnostics</code></td>
<td>Whether to print diagnostics to the console. Defaults to <code>true</code>.</td>
</tr>
</tbody></table>
<p>Finally, run the <code>generate-metadata</code> script in a separate terminal window with the following command:</p>
<pre data-lang="bash"><code>$ npx ts-node src/generate-metadata.ts
# OR npx ts-node apps/{YOUR_APP}/src/generate-metadata.ts</code></pre>
<h2 id="common-pitfalls">Common pitfalls</h2>
<p>If you use TypeORM, MikroORM, or any other ORM in your application, you may run into circular import issues. SWC doesn't handle <strong>circular imports</strong> well, so use the following workaround:</p>
<pre data-lang="typescript"><code>@Entity()
export class User {
  @OneToOne(() =&gt; Profile, (profile) =&gt; profile.user)
  profile: Relation&lt;Profile&gt;; // &lt;--- see "Relation&lt;&gt;" type here instead of just "Profile"
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>Relation</code> type is exported from the <code>typeorm</code> package.</p>
</blockquote>
<p>This prevents the property's type from being saved in the property metadata of the transpiled code, which avoids circular dependency issues.</p>
<p>If your ORM does not provide a similar workaround, you can define the wrapper type yourself:</p>
<pre data-lang="typescript"><code>/**
 * Wrapper type used to circumvent ESM modules circular dependency issue
 * caused by reflection metadata saving the type of the property.
 */
export type WrapperType&lt;T&gt; = T; // WrapperType === Relation</code></pre>
<p>For all <a href="#/fundamentals/circular-dependency">circular dependency injections</a> in your project, you also need to use the custom wrapper type described above:</p>
<pre data-lang="typescript"><code>@Injectable()
export class UsersService {
  constructor(
    @Inject(forwardRef(() =&gt; ProfileService))
    private readonly profileService: WrapperType&lt;ProfileService&gt;,
  ) {}
}</code></pre>
<h2 id="jest--swc">Jest + SWC</h2>
<p>To use SWC with Jest (the default test runner for CommonJS projects), install the following packages:</p>
<pre data-lang="bash"><code>$ npm i --save-dev jest @swc/core @swc/jest</code></pre>
<p>Once the installation is complete, update your <code>package.json</code> or <code>jest.config.js</code> file (depending on your configuration) with the following content:</p>
<pre data-lang="json"><code>{
  "jest": {
    "transform": {
      "^.+\\\\.(t|j)s?$": ["@swc/jest"]
    }
  }
}</code></pre>
<p>Additionally, add the <code>legacyDecorator</code> and <code>decoratorMetadata</code> <code>transform</code> properties to your <code>.swcrc</code> file:</p>
<pre data-lang="json"><code>{
  "$schema": "https://swc.rs/schema.json",
  "sourceMaps": true,
  "jsc": {
    "parser": {
      "syntax": "typescript",
      "decorators": true,
      "dynamicImport": true
    },
    "transform": {
      "legacyDecorator": true,
      "decoratorMetadata": true
    },
    "baseUrl": "./"
  },
  "minify": false
}</code></pre>
<p>If you use NestJS CLI plugins in your project, you have to run <code>PluginMetadataGenerator</code> manually. See the <a href="#/recipes/swc#monorepo-and-cli-plugins">Monorepo and CLI plugins</a> section to learn more.</p>
<h2 id="vitest">Vitest</h2>
<p><a href="https://vitest.dev/">Vitest</a> is a fast, lightweight test runner designed to work with Vite. New NestJS projects that use ES modules (the default) are already set up with Vitest. This section shows how to configure Vitest to build your test files with SWC.</p>
<h2 id="installation-1">Installation</h2>
<p>To get started, first install the required packages:</p>
<pre data-lang="bash"><code>$ npm i --save-dev vitest unplugin-swc @swc/core @vitest/coverage-v8</code></pre>
<h2 id="configuration">Configuration</h2>
<p>Create a <code>vitest.config.ts</code> file in the root directory of your application with the following content:</p>
<pre data-lang="ts"><code>import { resolve } from 'node:path';
import swc from 'unplugin-swc';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    root: './',
  },
  plugins: [
    // This is required to build the test files with SWC
    swc.vite({
      // Explicitly set the module type to avoid inheriting this value from a \`.swcrc\` config file
      module: { type: 'es6' },
    }),
  ],
  resolve: {
    alias: {
      // Ensure Vitest correctly resolves TypeScript path aliases
      'src': resolve(import.meta.dirname, './src'),
    },
  },
});</code></pre>
<p>This configuration file sets up the Vitest environment, root directory, and SWC plugin. You should also create a separate configuration file for e2e tests (e.g., <code>vitest.config.e2e.ts</code>), with an additional <code>include</code> field that specifies the glob pattern for the test files:</p>
<pre data-lang="ts"><code>import swc from 'unplugin-swc';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['**/*.e2e-spec.ts'],
    globals: true,
    root: './',
  },
  plugins: [swc.vite()],
});</code></pre>
<p>Additionally, you can set the <code>alias</code> options to support TypeScript paths in your tests:</p>
<pre data-lang="ts"><code>import swc from 'unplugin-swc';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['**/*.e2e-spec.ts'],
    globals: true,
    alias: {
      '@src': './src',
      '@test': './test',
    },
    root: './',
  },
  resolve: {
    alias: {
      '@src': './src',
      '@test': './test',
    },
  },
  plugins: [swc.vite()],
});</code></pre>
<h2 id="path-aliases">Path aliases</h2>
<p>Vitest doesn't automatically resolve TypeScript path aliases such as <code>src/</code>, which can lead to dependency resolution errors during testing. To fix this, add the following <code>resolve.alias</code> configuration to your <code>vitest.config.ts</code> file:</p>
<pre data-lang="ts"><code>import { resolve } from 'node:path';

export default defineConfig({
  resolve: {
    alias: {
      'src': resolve(import.meta.dirname, './src'),
    },
  },
});</code></pre>
<p>This ensures that Vitest correctly resolves module imports, preventing errors related to missing dependencies.</p>
<h2 id="update-imports-in-e2e-tests">Update imports in E2E tests</h2>
<p>Change any E2E test imports that use <code>import * as request from 'supertest'</code> to <code>import request from 'supertest'</code>. <code>supertest</code> is a CommonJS module that exports a function, and in an ES module setup like Vitest's, a namespace import isn't callable, so you need the default import.</p>
<p>Lastly, update the test scripts in your <code>package.json</code> file:</p>
<pre data-lang="json"><code>{
  "scripts": {
    "test": "vitest run",
    "test:watch": "vitest",
    "test:cov": "vitest run --coverage",
    "test:debug": "vitest --inspect-brk --no-file-parallelism",
    "test:e2e": "vitest run --config ./vitest.config.e2e.ts"
  }
}</code></pre>
<p>These scripts run the tests, watch for changes, generate code coverage reports, and start a debugging session. The <code>test:e2e</code> script runs the E2E tests with the dedicated configuration file.</p>
<blockquote>
<p><strong>Hint</strong> A working example is available in the <a href="https://github.com/TrilonIO/nest-vitest">nest-vitest repository</a>.</p>
</blockquote>
`
})
