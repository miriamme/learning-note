registerDocument("/application/configuration", {
  ko: `<p>애플리케이션은 종종 다른 환경에서 실행되며 각 환경은 자체 구성 설정을 필요로합니다. 예를 들어, 로컬 환경은 일반적으로 로컬 데이터베이스 인스턴스에서만 유효하며 프로덕션 환경은 자격 증명을 분리하는 데이터베이스 자격 증명을 사용합니다. 환경간의 설정 변수가 변경되어, 가장 잘 연습은 환경의 구성 변수를 저장하는 것입니다. <a href="https://12factor.net/config">↗ store configuration variables</a></p>
<p>외부 정의된 환경 변수는 Node.js 내부에서 <code>process.env</code> 글로벌을 통해 볼 수 있습니다. 각 환경에서 환경 변수를 별도로 설정하여 여러 환경을 처리할 수 있습니다. 이 빠른 것은 개발 및 테스트 환경에서도, 특히, 이러한 값이 쉽게 모거나 변경할 필요가 있습니다.</p>
<p>Node.js 애플리케이션에서 키 값 쌍을 보유하는 <code>.env</code> 파일로 각 환경을 표현하는 것이 일반적입니다. 다른 환경에서 앱을 실행하면 올바른 <code>.env</code> 파일에서 스왑의 문제입니다.</p>
<p>Nest의이 기술을 적용하는 좋은 방법은 <code>ConfigModule</code>을 만드는 것입니다. <code>ConfigService</code>를 노출시키는 <code>.env</code> 파일을로드합니다. 모듈을 직접 쓸 수 있지만 편의를 위해 Nest는 <code>@nestjs/config</code> 패키지를 제공합니다. 이 장은 그 패키지를 다룹니다.</p>
<h2 id="installation">설치</h2>
<p>시작하려면 필수 의존도를 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/config</code></pre>
<blockquote>
<p>내부적으로 <a href="https://github.com/motdotla/dotenv">dotenv</a>를 사용하여 <code>@nestjs/config</code> 패키지를 힌트.</p>
</blockquote>
<blockquote>
<p><strong>Note</strong> <code>@nestjs/config</code>은 TypeScript 4.1 이상을 요구합니다.</p>
</blockquote>
<h2 id="getting-started">시작하기</h2>
<p>설치가 완료되면 <code>ConfigModule</code>을 가져옵니다. 일반적으로, 당신은 루트 <code>AppModule</code>로 가져와 <code>.forRoot()</code> 정적 방법을 사용하여 행동을 제어합니다. 이 단계에서 환경 변수 키/값 쌍은 파삭하고 해결됩니다. 나중에, 다른 기능 모듈의 <code>ConfigModule</code>의 <code>ConfigService</code> 클래스에 액세스 할 수 있는 몇 가지 옵션을 볼 수 있습니다.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [ConfigModule.forRoot()],
})
export class AppModule {}</code></pre>
<p>이 코드로드는 기본 위치에서 <code>.env</code> 파일을 파합니다 (폴더는 일반적으로 프로젝트 루트에서 시작되는), <code>process.env</code>에 할당 된 환경 변수와 <code>.env</code> 파일에서 키 / 값 쌍을 병합하고 <code>ConfigService</code>을 통해 액세스 할 수 있는 개인 구조에서 결과를 저장합니다. <code>forRoot()</code> 방법은 <code>ConfigService</code> 프로바이더를 등록하여 이 패시브 및 합병 구성 변수를 읽는 <code>get()</code> 방법을 제공합니다. <code>@nestjs/config</code>가 <a href="https://github.com/motdotla/dotenv">dotenv</a>에 의존하므로 환경 변수 이름에서 분쟁 해결을 위한 패키지 규칙을 사용합니다. 키가 실행 환경 (예 :, <code>export DATABASE_USER=test</code> 같은 쉘 내보내기을 통해 설정)과 <code>.env</code> 파일에서 실행 환경 변수가 우선적으로 걸립니다. <code>.env</code> 파일에서 대신 <code>override</code> 옵션을 <code>true</code>로 설정하십시오.</p>
<p>샘플 <code>.env</code> 파일이 다음과 같습니다 :</p>
<pre data-lang="json"><code>DATABASE_USER=test
DATABASE_PASSWORD=test</code></pre>
<p><code>ConfigModule</code> 이전에 사용할 수 있는 환경 변수가로드되고 Nest 애플리케이션은 부팅 (예를 들어, <code>NestFactory#createMicroservice()</code> 방법에 마이크로서비스 구성을 통과), Nest CLI의 <code>--env-file</code> 옵션을 사용합니다. <code>.env</code> 파일로 경로를 지정하여 애플리케이션이 시작되기 전에 로드합니다. CLI는 Node.js <code>--env-file</code> 플래그에 파일을 전달합니다. 자세한 내용은 Node.js 문서를 참조하십시오. <a href="https://nodejs.org/dist/v20.18.1/docs/api/cli.html#--env-fileconfig">↗ Node.js documentation</a></p>
<pre data-lang="bash"><code>$ nest start --env-file .env</code></pre>
<h2 id="custom-env-file-path">Custom env 파일 경로</h2>
<p>기본적으로 패키지는 현재 작업 디렉터리의 <code>.env</code> 파일에 대해 보입니다 (일반적으로 애플리케이션의 루트 디렉터리). <code>.env</code> 파일에 대한 또 다른 경로를 지정하려면, <code>forRoot()</code>에 전달하는 옵션 객체의 <code>envFilePath</code> 속성을 다음과 같이 설정하십시오:</p>
<pre data-lang="typescript"><code>ConfigModule.forRoot({
  envFilePath: '.development.env',
});</code></pre>
<p><code>.env</code> 파일에 대한 여러 경로도 지정할 수 있습니다.</p>
<pre data-lang="typescript"><code>ConfigModule.forRoot({
  envFilePath: ['.env.development.local', '.env.development'],
});</code></pre>
<p>변수가 여러 파일에서 발견되면, 첫 번째는 우선이 걸립니다.</p>
<h2 id="disable-env-variables-loading">Disable env 변수 로딩</h2>
<p><code>.env</code> 파일을로드하고 실행 환경 (예 : <code>export DATABASE_USER=test</code>)과 같은 쉘 내보내기을 통해 설정된 런타임 환경에서 환경 변수에 액세스 할 필요가 없으며 <code>true</code> 옵션 객체의 <code>ignoreEnvFile</code> 속성을 설정 :</p>
<pre data-lang="typescript"><code>ConfigModule.forRoot({
  ignoreEnvFile: true,
});</code></pre>
<h2 id="native-env-support">Native <code>.env</code> 지원</h2>
<p>Node.js는 <code>--env-file</code> flag ( Nest start --env 파일 옵션은 위에서 언급한) 또는 <code>process.loadEnvFile()</code> 메소드와 함께 <code>.env</code> 파일을로드할 수 있습니다. Node.js 파일을로드하고 다른 모든 것을 위해 <code>ConfigModule</code>을 사용하여 유지하려면, 위의 것처럼 <code>true</code>EnvFile을 설정하므로 모듈은 <code>process.env</code>만 읽습니다.</p>
<pre data-lang="bash"><code>$ node --env-file=.env dist/main.js</code></pre>
<p>변수가 <code>process.env</code>에서 이미 <code>forRoot()</code>가 실행될 때, 검증, <code>ConfigService#get()</code>, <code>registerAs()</code> 공장이 평소처럼 작동합니다. <code>ConfigModule</code>는 <code>validatePredefined</code>이 <code>true</code>의 기본값을 유지하면서 사전 정의된 것처럼 이러한 변수를 치료합니다. 이미 실행 환경에서 설정되는 변수는 항상 파일 (<code>override</code> 옵션의 해당) 이상 승리, 몇 <code>--env-file</code> 플래그와 함께, 마지막 파일 <code>envFilePath</code>의 반대 인 선행을 취합니다.</p>
<p><code>process.loadEnvFile()</code>는 <code>AppModule</code>이 가져올 전에 실행해야 하며 <code>forRoot()</code>는 <code>app.module</code> 파일이 평가되는 동안 <code>process.env</code>를 읽습니다. <code>main.ts</code>의 몸에 전화는 너무 늦게 온다, 그래서 별도의 파일에 넣어하고 먼저 파일을 가져 오기 :</p>
<pre data-lang='typescript title="main.ts"'><code>import './load-env.js'; // contains only process.loadEnvFile()
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';</code></pre>
<p>또는, <code>ConfigModule</code> 파일을로드 할 책임 (<code>envFilePath</code>, <code>override</code>, etc로) 및 <code>parser</code> 옵션으로 <code>parser</code> 만 교체하십시오. 파서는 각 파일의 내용을 버퍼로 수신하고 키/값 쌍을 반환합니다 (기본은 <code>dotenv.parse</code>입니다). <code>util.parseEnv()</code>는 문자열만 허용하므로, 버퍼를 먼저 변환합니다.</p>
<pre data-lang="typescript"><code>import { parseEnv } from 'node:util';

ConfigModule.forRoot({
  parser: (buf) =&gt; parseEnv(buf.toString()),
});</code></pre>
<blockquote>
<p>경고 이 API 뒤에 Node.js <code>parser</code>는 dotenv와 완전히 호환되지 않습니다. 예를 들어, UTF-8 BOM은 첫 번째 키 이름에서 끝나고 인용 된 값 내부의 인용은 값 (<code>'it's here'</code>이 <code>it</code>)이며, 공백이 다음 줄을 삼는 값이 잃어버린 변가져오기니다. Node.js 20.x와 22.x 미성년자 릴리스에서 동작이 변경되었습니다. Node.js는 변수를 확장하지 않으며 <code>parseEnv()</code>는 이름에 의해 정렬 된 키를 반환하므로 <code>parser</code> 옵션과 <a href="#/application/configuration#expandable-variables">expandVariables</a>를 결합하지 마십시오. 그 변수가 설정되지 않은 경우 나중에 해결하는 변수에 대한 참조.</p>
</blockquote>
<h2 id="use-module-globally">전 세계적으로 사용 모듈</h2>
<p>다른 모듈에서 <code>ConfigModule</code>을 사용하려면 (다른 Nest 모듈과 같이) 가져올 필요가 있습니다. 대안으로, 아래 보이는 것처럼, 옵션 객체의 <code>isGlobal</code> 속성을 설정하여 글로벌 모듈로 선언합니다. 그 경우, 일단 <code>ConfigModule</code>는 루트 모듈 (예: <code>AppModule</code>)에 로드되어 다른 모듈에서 가져올 필요가 없습니다. <a href="#/modules#global-modules">↗ global module</a></p>
<pre data-lang="typescript"><code>ConfigModule.forRoot({
  isGlobal: true,
});</code></pre>
<h2 id="custom-configuration-files">사용자 정의 구성 파일 설명.</h2>
<p>더 복잡한 프로젝트를 위해 배열된 구성 객체를 돌려주는 사용자 정의 구성 파일을 사용할 수 있습니다. 이 함수(e.g., database-related settings)에 의해 그룹 관련 설정 설정 설정과 개별 파일에 저장하므로 독립적으로 관리할 수 있습니다.</p>
<p>사용자 정의 구성 파일은 구성 객체를 반환하는 공장 기능을 내보내기합니다. 구성 객체는 arbitrarily 배열된 일반 JavaScript 객체가 될 수 있습니다. 공장 내부, <code>process.env</code> 객체는 완전히 해결 된 환경 변수 키 / 값 쌍 (<code>.env</code> 파일 및 외부 정의 변수가 해결되고 시작된 것과 같이 병합). 반환 설정 객체를 제어하기 때문에 적절한 유형에 값을 던져야 할 논리를 추가 할 수 있으므로 기본 값 설정 등. 예를 들면: <a href="#/application/configuration#getting-started">↗ 시작하기</a></p>
<pre data-lang='typescript title="config/configuration.ts"'><code>export default () =&gt; ({
  port: parseInt(process.env.PORT ?? '', 10) || 3000,
  database: {
    host: process.env.DATABASE_HOST,
    port: parseInt(process.env.DATABASE_PORT ?? '', 10) || 5432
  }
});</code></pre>
<p>이 파일을로드 옵션 객체의 로드 속성을 사용하여 <code>ConfigModule.forRoot()</code> 메소드에 전달합니다.</p>
<pre data-lang="typescript"><code>import configuration from './config/configuration.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      load: [configuration],
    }),
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p><code>load</code> 속성에 할당된 값은 배열이므로 <code>load</code> 다중 구성 파일 (예 : <code>load: [databaseConfig, authConfig]</code>)을 할 수 있습니다.</p>
</blockquote>
<p>사용자 정의 구성 파일은 YAML과 같은 다른 형식에서 구성을로드 할 수 있습니다. 여기에 YAML 형식의 구성의 예입니다.</p>
<pre data-lang="yaml"><code>http:
  host: 'localhost'
  port: 8080

db:
  postgres:
    url: 'localhost'
    port: 5432
    database: 'yaml-db'

  sqlite:
    database: 'sqlite.db'</code></pre>
<p>YAML 파일을 읽고 파는 것은 <code>js-yaml</code> 패키지를 사용할 수 있습니다.</p>
<pre data-lang="bash"><code>$ npm i js-yaml</code></pre>
<p>패키지가 설치되면 <code>load()</code> 함수를 사용하여 위의 YAML 파일을 읽습니다.</p>
<pre data-lang='typescript title="config/configuration.ts"'><code>import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { load } from 'js-yaml';

const YAML_CONFIG_FILENAME = 'config.yaml';

export default () =&gt; {
  return load(
    readFileSync(join(import.meta.dirname, YAML_CONFIG_FILENAME), 'utf8'),
  ) as Record&lt;string, any&gt;;
};</code></pre>
<blockquote>
<p>Nest CLI는 빌드 과정에서 <code>dist</code> 폴더에 "assets"(non-TS file)을 자동으로 복사하지 않습니다. YAML 파일이 복사되었는지 확인하려면 <code>nest-cli.json</code> 파일에 <code>compilerOptions#assets</code> 객체에 지정하십시오. 예를 들어 <code>config</code> 폴더가 <code>src</code> 폴더와 동일한 수준에 있다면 <code>compilerOptions#assets</code> 값을 <code>"assets": [{"include": "../config/*.yaml", "outDir": "./dist/config"}]</code>로 추가하십시오. 자세한 내용은 <a href="#/cli/monorepo#assets">Assets</a> 참조.</p>
</blockquote>
<p>구성 파일은 자동으로 유효하지 않습니다. <code>ConfigModule</code>의 <code>validationSchema</code> 옵션을 사용하더라도 (환경 변수에만 적용됩니다). 검증을 필요로하거나 변환을 적용하려는 경우, 공장 기능에서 처리, 구성 객체에 전체 제어가.</p>
<p>예를 들어 포트가 특정 범위 내에서 있는지 확인하려면 공장 기능에 대한 유효성 단계를 추가하십시오.</p>
<pre data-lang='typescript title="config/configuration.ts"'><code>export default () =&gt; {
  const config = load(
    readFileSync(join(import.meta.dirname, YAML_CONFIG_FILENAME), 'utf8'),
  ) as Record&lt;string, any&gt;;

  if (config.http.port &lt; 1024 || config.http.port &gt; 49151) {
    throw new Error('HTTP port must be between 1024 and 49151');
  }

  return config;
};</code></pre>
<p>이제 포트가 지정된 범위 밖에 있는 경우, 애플리케이션은 시작 중 오류를 발생시킵니다.</p>
<h2 id="using-the-configservice"><code>ConfigService</code>을 사용하여</h2>
<p>구성 값에 액세스하려면 먼저 <code>ConfigService</code>을 주입합니다. 어떤 프로바이더와 마찬가지로, 당신은 그것의 포함 단위를 가져오기해야, <code>ConfigModule</code>, 그것을 사용하는 단위로 (당신은 <code>ConfigModule.forRoot()</code>에 <code>true</code>에 통과된 선택권 목표의 <code>isGlobal</code> 재산을 놓지 않는). 아래 그림과 같이 기능 모듈로 가져 오기 :</p>
<pre data-lang='typescript title="feature.module.ts"'><code>@Module({
  imports: [ConfigModule],
  // ...
})</code></pre>
<p>그런 다음 생성자를 통해 주입하십시오.</p>
<pre data-lang="typescript"><code>constructor(private configService: ConfigService) {}</code></pre>
<blockquote>
<p><code>@nestjs/config</code> 패키지에서 <strong>Hint</strong> Import <code>ConfigService</code>.</p>
</blockquote>
<p>그런 다음 클래스에서 사용:</p>
<pre data-lang="typescript"><code>// get an environment variable
const dbUser = this.configService.get&lt;string&gt;('DATABASE_USER');

// get a custom configuration value
const dbHost = this.configService.get&lt;string&gt;('database.host');</code></pre>
<p>위와 같이, <code>configService.get()</code> 메소드를 사용하여 변수 이름을 전달하여 간단한 환경 변수를 얻을 수 있습니다. TypeScript 타입 hint(e.g., <code>get&lt;string&gt;(...)</code>)로 타입 인수를 전달할 수 있습니다. <code>get()</code> 방법은 두 번째 예에서 보이는 것과 같이 배열된 사용자 정의 구성 객체 (Custom Configuration file)를 가로 질러 줄 수 있습니다. <a href="#/application/configuration#custom-configuration-files">↗ custom configuration file</a></p>
<p>당신은 또한 유형 hint로 인터페이스를 사용하여 전체 배열 된 사용자 정의 구성 객체를 얻을 수 있습니다:</p>
<pre data-lang="typescript"><code>interface DatabaseConfig {
  host: string;
  port: number;
}

const dbConfig = this.configService.get&lt;DatabaseConfig&gt;('database');

// you can now use \`dbConfig.port\` and \`dbConfig.host\`
const port = dbConfig.port;</code></pre>
<p><code>get()</code> 방법은 기본 값을 정의하는 옵션 두 번째 인수를 가지고, 키가 존재하지 않는 경우 반환:</p>
<pre data-lang="typescript"><code>// use "localhost" when "database.host" is not defined
const dbHost = this.configService.get&lt;string&gt;('database.host', 'localhost');</code></pre>
<p>값이 필요하면 <code>getOrThrow()</code> 메소드를 대신 사용합니다. <code>get()</code>와 동일한 인수를 받아 들여지지만, 해결된 값이 <code>undefined</code>이고, <code>undefined</code>를 제외한 반환 유형이 오류를 발생시킵니다.</p>
<pre data-lang="typescript"><code>// throws if "DATABASE_USER" is not defined
const dbUser = this.configService.getOrThrow&lt;string&gt;('DATABASE_USER');</code></pre>
<p><code>ConfigService</code>에는 두 개의 옵션이 있습니다 (유형 인자). 첫 번째는 존재하지 않는 구성 속성에 액세스하는 데 도움이:</p>
<pre data-lang="typescript"><code>interface EnvironmentVariables {
  PORT: number;
  TIMEOUT: string;
}

// somewhere in the code
constructor(private configService: ConfigService&lt;EnvironmentVariables&gt;) {
  const port = this.configService.get('PORT', { infer: true });

  // TypeScript Error: this is invalid as the URL property is not defined in EnvironmentVariables
  const url = this.configService.get('URL', { infer: true });
}</code></pre>
<p><code>infer</code> 속성을 <code>true</code>로 설정하면 <code>ConfigService#get</code> 메소드는 인터페이스에서 속성 유형을 인퍼합니다. 예를 들어, <code>port</code>는 <code>number</code>로 입력되며 <code>PORT</code>는 <code>EnvironmentVariables</code> 인터페이스에서 <code>number</code> 유형이 있습니다. (<code>strictNullChecks</code> 컴파일러 옵션이 활성화된 상태에서, 타입은 <code>number | undefined</code>입니다).</p>
<p><code>infer</code> 기능으로, 당신은 또한 <code>infer</code> 배열된 주문 구성 객체의 속성의 유형, 도트 표기를 사용할 때:</p>
<pre data-lang="typescript"><code>constructor(private configService: ConfigService&lt;{ database: { host: string } }&gt;) {
  const dbHost = this.configService.get('database.host', { infer: true })!;
  // typeof dbHost === "string"                                          |
  //                                                                     +--&gt; non-null assertion operator
}</code></pre>
<p>두 번째 일반은 첫 번째 일에 의존합니다. <code>strictNullChecks</code>이 활성화 될 때 <code>ConfigService</code> 메소드가 반환 될 수 <code>undefined</code> 유형의 assertion로 작동합니다. 예를 들어:</p>
<pre data-lang="typescript"><code>// ...
constructor(private configService: ConfigService&lt;{ PORT: number }, true&gt;) {
  //                                                               ^^^^
  const port = this.configService.get('PORT', { infer: true });
  //    ^^^ The type of port is 'number', so you don't need TS type assertions
}</code></pre>
<blockquote>
<p><code>ConfigService#get</code> 메소드를 만들기 위해 <code>process.env</code> 변수를 무시하고 사용자 정의 구성 파일 (과 유효한 환경 변수에서, 유효성을 사용하는 경우) <code>true</code> 옵션 객체에 <code>skipProcessEnv</code> 옵션을 <code>ConfigModule.forRoot()</code>로 전달합니다.</p>
</blockquote>
<h2 id="configuration-namespaces">구성 네임스페이스</h2>
<p><code>ConfigModule</code>은 사용자 정의 구성 파일에 표시된 것과 같이 여러 사용자 정의 구성 파일을 정의하고로드 할 수 있습니다. 해당 섹션에서 표시된 것과 같이 배열된 구성 객체와 복잡한 구성 계층을 관리할 수 있습니다. 또는, 다음과 같이 <code>registerAs()</code> 함수를 가진 "namespaced" 구성 객체를 반환할 수 있습니다. <a href="#/application/configuration#custom-configuration-files">↗ Custom configuration files</a></p>
<pre data-lang='typescript title="config/database.config"'><code>export default registerAs('database', () =&gt; ({
  host: process.env.DATABASE_HOST,
  port: process.env.DATABASE_PORT || 5432
}));</code></pre>
<p><code>registerAs()</code> 공장 기능 내부의 사용자 지정 구성 파일과 마찬가지로 <code>process.env</code> 객체는 <code>.env</code> 파일과 외부 정의 된 변수가 해결되고 시작된 것과 결합 된 완전히 해결 된 환경 변수 키 / 값 쌍을 포함합니다. <a href="#/application/configuration#getting-started">↗ 시작하기</a></p>
<blockquote>
<p><code>registerAs()</code> 함수는 <code>@nestjs/config</code> 패키지에서 내보내기됩니다.</p>
</blockquote>
<p><code>forRoot()</code> 방법의 옵션 객체의 <code>load</code> 속성과 함께 네임스페이스 구성을로드하십시오. <code>load</code> 사용자 정의 구성 파일 :</p>
<pre data-lang="typescript"><code>import databaseConfig from './config/database.config.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      load: [databaseConfig],
    }),
  ],
})
export class AppModule {}</code></pre>
<p><code>database</code> 네임스페이스에서 <code>host</code> 값을 얻으려면, 도트 표기를 사용합니다. 속성 이름의 접두사로 <code>'database'</code>를 사용합니다. namespace의 이름과 동일합니다 (<code>registerAs()</code> 함수의 첫 번째 인수로 적립):</p>
<pre data-lang="typescript"><code>const dbHost = this.configService.get&lt;string&gt;('database.host');</code></pre>
<p>또는 <code>database</code> 네임스페이스를 직접 주입할 수 있습니다. 즉, 강력한 타이핑을 제공합니다.</p>
<pre data-lang="typescript"><code>constructor(
  @Inject(databaseConfig.KEY)
  private dbConfig: ConfigType&lt;typeof databaseConfig&gt;,
) {}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>ConfigType</code> 유형은 <code>@nestjs/config</code> 포장에서 내보내기됩니다.</p>
</blockquote>
<h2 id="namespaced-configurations-in-modules">모듈의 Namespaced 구성</h2>
<p>Application의 다른 모듈의 구성 객체로 namespaced 구성을 사용하려면 구성 객체의 <code>.asProvider()</code> 메소드를 사용하십시오. 이 방법은 구성하려는 모듈의 <code>forRootAsync()</code> 방법 (또는 해당)에 전달할 수 있는 프로바이더 정의로 namespaced 구성을 변환합니다.</p>
<pre data-lang="typescript"><code>import databaseConfig from './config/database.config.js';

@Module({
  imports: [
    TypeOrmModule.forRootAsync(databaseConfig.asProvider()),
  ],
})</code></pre>
<p><code>.asProvider()</code> 방법의 작동을 이해하려면, 반환 값에 살펴:</p>
<pre data-lang="typescript"><code>// Return value of the .asProvider() method
{
  imports: [ConfigModule.forFeature(databaseConfig)],
  useFactory: (configuration: ConfigType&lt;typeof databaseConfig&gt;) =&gt; configuration,
  inject: [databaseConfig.KEY]
}</code></pre>
<p>이 구조는 당신이 당신의 신청을 조직하고 모듈을 지키는 반복적인 보일 것이다 보일러판 부호를 쓰기 없이 다른 단위로 namespaced 윤곽을 폐쇄할 수 있습니다.</p>
<h2 id="cache-environment-variables">Cache 환경 변수</h2>
<p><code>process.env</code> 접근은 느리게 될 수 있습니다. <code>process.env</code>에 저장 된 가변의 <code>ConfigService#get</code> 방법의 성능을 향상시키기 위해 <code>ConfigModule.forRoot()</code>로 전달되는 옵션 객체의 <code>cache</code> 속성을 설정 :</p>
<pre data-lang="typescript"><code>ConfigModule.forRoot({
  cache: true,
});</code></pre>
<h2 id="partial-registration">Partial 등록</h2>
<p>지금까지, 우리는 <code>forRoot()</code> 메소드를 가진 루트 모듈 (예 : <code>AppModule</code>)에 있는 구성 파일을 처리했습니다. 더 복잡한 프로젝트 구조에서 여러 다른 디렉터리에 위치한 기능별 구성 파일이있을 수 있습니다. root 모듈에서 이러한 모든 파일을로드하는 것보다, 각 기능 모듈과 관련된 구성 파일 만 참조하는 부분 등록이라고 <code>@nestjs/config</code> 패키지의 기능을 사용할 수 있습니다. <code>forFeature()</code> static 메소드를 사용하여 부분 등록을 수행 할 수 있습니다. 다음과 같습니다.</p>
<pre data-lang="typescript"><code>import databaseConfig from './config/database.config.js';

@Module({
  imports: [ConfigModule.forFeature(databaseConfig)],
})
export class DatabaseModule {}</code></pre>
<blockquote>
<p>일부 상황에서는 구성자보다 <code>onModuleInit()</code> 후크의 부분 등록을 통해로드 할 수 있습니다. <code>forFeature()</code> 메소드가 모듈 초기화 중에 실행되고 모듈 초기화의 순서는 indeterminate입니다. 구성자에 다른 모듈로 이 방법을 로드하면 구성이 초기화되지 않을 수 있는 모듈이 의존합니다. <code>onModuleInit()</code> 방법은 모든 모듈이 초기화 된 후만 실행되므로이 기술은 안전합니다.</p>
</blockquote>
<h2 id="schema-validation">Schema 검증</h2>
<p>신청 시작시 예외를 갖는 표준 연습입니다. 필요한 환경 변수가 제공되지 않았거나 특정 유효성 규칙을 충족하지 않는 경우. <code>@nestjs/config</code> 패키지는이 작업을 수행하는 두 가지 방법을 지원합니다.</p>
<ul>
<li><code>validationSchema</code> 옵션을 통해 통과 한 표준 Schema 호환 스키마. 사양을 구현하는 모든 라이브러리는 <a href="https://zod.dev/">Zod</a>, <a href="https://valibot.dev/">Valibot</a> 및 <a href="https://arktype.io/">ArkType</a>과 같은. <a href="https://standardschema.dev/">↗ Standard Schema</a></li>
<li>환경 변수를 입력으로 하는 사용자 정의 <code>validate()</code> 기능.</li>
</ul>
<p>선택의 유효성 라이브러리를 설치하십시오. 이 예제는 Zod를 사용합니다.</p>
<pre data-lang="bash"><code>$ npm install --save zod</code></pre>
<p>이제 유효성 검사를 정의하고 <code>forRoot()</code>로 전달되는 옵션 객체의 <code>validationSchema</code> 속성을 통과하여 다음과 같이 전달하십시오.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { z } from 'zod';

@Module({
  imports: [
    ConfigModule.forRoot({
      validationSchema: z.object({
        NODE_ENV: z
          .enum(['development', 'production', 'test', 'provision'])
          .default('development'),
        PORT: z.coerce.number().default(3000),
      }),
    }),
  ],
})
export class AppModule {}</code></pre>
<p>이 스키마는 <code>NODE_ENV</code> 및 <code>PORT</code>의 기본 값으로 설정되어 환경 (<code>.env</code> 파일 또는 프로세스 환경)에서 이러한 변수를 제공하지 않는 경우 사용됩니다. 대신 변수를 필요로하려면 기본값없이 그대로 둡니다. 유효성 검사는, 그 결과, 부트 스트랩의 예외를 갖는다.</p>
<p>환경 변수는 항상 문자열로 도착합니다. <code>PORT</code>이 <code>z.coerce.number()</code>를 사용합니다. <code>ConfigService</code>는 schema에 의해 반환된 값을 제공합니다, 그래서 coercions 및 변환은 schema에서 선언된 구성에 적용해 당신의 애플리케이션을 읽습니다. schema가 <code>ConfigService</code>을 통해 제공되지 않는 변수는,</p>
<p>기본적으로, 알 수없는 환경 변수 (<code>process.env</code> 항상 <code>PATH</code> 및 <code>HOME</code>와 같은 많은 관련 항목은 유효성 예외를 유발하지 않으며, 모든 실패 변수는 첫 번째보다 오히려보고되지 않습니다. 각 유효성 오류는 <code>PATH: message</code>로 포맷되며 오류는 새로운 라인에 의해 결합됩니다.</p>
<p><code>validationOptions</code> 키를 통해 라이브러리 별 옵션을 전달할 수 있습니다. 옵션이 표준 Schema 사양에 대해 입력했기 때문에 <code>libraryOptions</code> 아래에 라이브러리 별 설정이 이동합니다.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { z } from 'zod';

@Module({
  imports: [
    ConfigModule.forRoot({
      validationSchema: z.object({
        NODE_ENV: z
          .enum(['development', 'production', 'test', 'provision'])
          .default('development'),
        PORT: z.coerce.number().default(3000),
      }),
      validationOptions: {
        libraryOptions: {
          // options specific to your validation library
        },
      },
    }),
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p><strong>Hint</strong> Joi는 여전히 지원되지만 Joi v18 이상이 필요하며 Standard Schema 사양을 구현합니다. <code>Joi.object({ ... &amp;#125;)</code>을 <code>validationSchema</code>로 이전하여 <code>allowUnknown</code>과 <code>abortEarly</code>과 같은 Joi 설정을 <code>validationOptions.libraryOptions</code>로 붙여 넣으십시오. Joi schemas의 경우 <code>@nestjs/config</code>는 <code>allowUnknown: true</code>과 <code>abortEarly: false</code>의 역사적인 기본을 유지하고, 그 위에 전달되는 옵션을 병합합니다. 새로운 프로젝트를 위해 Zod와 같은 현대 표준 Schema 라이브러리를 추천합니다.</p>
</blockquote>
<blockquote>
<p>사전 정의된 환경 변수의 유효성을 비활성화하려면 <code>validatePredefined</code> 속성을 <code>forRoot()</code>로 전달된 옵션 객체에서 <code>false</code>로 설정하십시오. Predefined 환경 변수는 모듈이 가져오기되기 전에 설정된 프로세스 변수(<code>process.env</code> 변수)입니다. 예를 들어, <code>PORT=3000 node main.js</code>로 애플리케이션을 시작하면 <code>PORT</code>는 사전 정의 된 환경 변가져오기니다.</p>
</blockquote>
<h2 id="custom-validate-function">사용자 정의 유효성 기능</h2>
<p>또는 비동기 <code>validate</code> 함수를 지정할 수 있습니다. 환경 변수 (<code>.env</code> 파일 및 프로세스에서)를 포함하는 객체를 가지고 있으며 유효 환경 변수를 포함하는 객체를 반환하므로 필요한 경우 변환하거나 수정할 수 있습니다. 함수가 오류를 발생하면, 애플리케이션은 bootstrap이 아닙니다.</p>
<p>이 예제는 <code>class-transformer</code> 및 <code>class-validator</code> 패키지를 사용합니다. 먼저 정의하십시오.</p>
<ul>
<li>유효성 제약을 가진 클래스</li>
<li><code>plainToInstance</code> 및 <code>validateSync</code> 기능의 사용을 만드는 유효성 기능.</li>
</ul>
<pre data-lang='typescript title="env.validation.ts"'><code>import { plainToInstance } from 'class-transformer';
import { IsEnum, IsNumber, Max, Min, validateSync } from 'class-validator';

enum Environment {
  Development = "development",
  Production = "production",
  Test = "test",
  Provision = "provision",
}

class EnvironmentVariables {
  @IsEnum(Environment)
  NODE_ENV: Environment;

  @IsNumber()
  @Min(0)
  @Max(65535)
  PORT: number;
}

export function validate(config: Record&lt;string, unknown&gt;) {
  const validatedConfig = plainToInstance(
    EnvironmentVariables,
    config,
    { enableImplicitConversion: true },
  );
  const errors = validateSync(validatedConfig, { skipMissingProperties: false });

  if (errors.length &gt; 0) {
    throw new Error(errors.toString());
  }
  return validatedConfig;
}</code></pre>
<p>이 곳에서 <code>validate</code> 함수를 <code>ConfigModule</code>의 구성 옵션으로 전달합니다.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { validate } from './env.validation.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      validate,
    }),
  ],
})
export class AppModule {}</code></pre>
<h2 id="custom-getter-functions">Custom getter 함수</h2>
<p><code>ConfigService</code>은 키로 구성 값을 검색하는 일반적인 <code>get()</code> 방법을 정의합니다. 더 자연스러운 코딩 스타일에 대한 getter 기능을 추가 할 수 있습니다.</p>
<pre data-lang='typescript title="api-config.service.ts"'><code>@Injectable()
export class ApiConfigService {
  constructor(private configService: ConfigService) {}

  get isAuthEnabled(): boolean {
    return this.configService.get('AUTH_ENABLED') === 'true';
  }
}</code></pre>
<pre data-lang='javascript title="api-config.service.js"'><code>@Dependencies(ConfigService)
@Injectable()
export class ApiConfigService {
  constructor(configService) {
    this.configService = configService;
  }

  get isAuthEnabled() {
    return this.configService.get('AUTH_ENABLED') === 'true';
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> 이 예제는 <code>AUTH_ENABLED</code>이 문자열임을 가정합니다. 유효한 스키마가 불린으로 변환하면 <code>get()</code>는 변환 된 값을 반환하므로 <code>this.configService.get&lt;boolean&gt;('AUTH_ENABLED')</code>를 <code>'true'</code>로 비교하는 대신 직접 반환합니다.</p>
</blockquote>
<p>이제 다음과 같이 getter 함수를 사용할 수 있습니다.</p>
<pre data-lang='typescript title="app.service.ts"'><code>@Injectable()
export class AppService {
  constructor(apiConfigService: ApiConfigService) {
    if (apiConfigService.isAuthEnabled) {
      // Authentication is enabled
    }
  }
}</code></pre>
<pre data-lang='javascript title="app.service.js"'><code>@Dependencies(ApiConfigService)
@Injectable()
export class AppService {
  constructor(apiConfigService) {
    if (apiConfigService.isAuthEnabled) {
      // Authentication is enabled
    }
  }
}</code></pre>
<h2 id="environment-variables-loaded-hook">환경 변수가 로드 된 후크</h2>
<p>모듈 구성이 <code>.env</code> 파일에서 로드된 환경 변수에 따라 <code>ConfigModule.envVariablesLoaded</code> Hook을 사용하여 <code>process.env</code> 객체를 읽기 전에 파일을 로드한 것을 보장합니다.</p>
<pre data-lang="typescript"><code>export async function getStorageModule() {
  await ConfigModule.envVariablesLoaded;
  return process.env.STORAGE === 'S3' ? S3StorageModule : DefaultStorageModule;
}</code></pre>
<p>이 건설은 모든 구성 변수가 <code>ConfigModule.envVariablesLoaded</code>가 해결 한 번로드된다는 것을 보장합니다.</p>
<h2 id="conditional-module-configuration">Conditional 단위 윤곽</h2>
<p><code>@nestjs/config</code> 패키지는 <code>ConditionalModule</code> 패키지를 사용하여 모듈을 조절할 수 있습니다.</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    ConfigModule.forRoot(),
    ConditionalModule.registerWhen(FooModule, 'USE_FOO'),
  ],
})
export class AppModule {}</code></pre>
<p>이 모듈은 <code>USE_FOO</code> 환경 변수가 <code>false</code> (case-insensitive)로 설정된 경우 <code>FooModule</code>을 로드합니다. 변수가 정의되지 않는 경우 <code>FooModule</code>은 로드됩니다. 사용자 정의 상태를 전달할 수 있습니다. <code>process.env</code> 참조를 수신하고 불린을 반환하는 함수:</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    ConfigModule.forRoot(),
    ConditionalModule.registerWhen(
      FooBarModule,
      (env: NodeJS.ProcessEnv) =&gt; !!env['foo'] &amp;&amp; !!env['bar'],
    ),
  ],
})
export class AppModule {}</code></pre>
<p><code>ConditionalModule</code>을 사용할 때 <code>ConfigModule</code>가 애플리케이션에로드되므로 <code>ConfigModule.envVariablesLoaded</code> 후크가 해결됩니다. 후크가 5 초 이내에 해결되지 않는 경우 (또는 <code>timeout</code>, 밀리 초 내에 <code>timeout</code> 속성을 <code>registerWhen()</code> 방법의 세 번째 <code>options</code> 인수로 설정) <code>ConditionalModule</code>은 오류를 발생시키고 애플리케이션을 시작 Nest 낙관.</p>
<h2 id="expandable-variables">확장 가능한 변수</h2>
<p><code>@nestjs/config</code> 패키지는 환경 변수 확장을 지원합니다. 이 기법을 사용하면 배열 된 환경 변수를 만들 수 있습니다. 어느 변수가 다른 정의 안에 참조됩니다. 예를 들면:</p>
<pre data-lang="json"><code>APP_URL=mywebsite.com
SUPPORT_EMAIL=support@\${APP_URL}</code></pre>
<p>이 건설으로, 변수 <code>SUPPORT_EMAIL</code>은 <code>'support@mywebsite.com'</code>에 해결합니다. <code>\${...}</code> 구문 트리거는 <code>SUPPORT_EMAIL</code>의 정의 내부의 변수 <code>APP_URL</code>의 값을 해결합니다.</p>
<blockquote>
<p>이 기능을 위해 <strong>Hint</strong>, 내부적으로 <code>@nestjs/config</code> 패키지는 <a href="https://github.com/motdotla/dotenv-expand">dotenv-expand</a>를 사용합니다.</p>
</blockquote>
<p><code>ConfigModule.forRoot()</code>로 전달되는 옵션 객체의 <code>expandVariables</code> 속성과 환경 변수 확장을 가능하게 합니다. <code>true</code> 대신 <code>dotenv-expand</code> 옵션으로 객체를 전달할 수 있습니다.</p>
<pre data-lang='typescript title="app.module.ts"'><code>@Module({
  imports: [
    ConfigModule.forRoot({
      // ...
      expandVariables: true,
    }),
  ],
})
export class AppModule {}</code></pre>
<h2 id="using-in-the-maints"><code>main.ts</code>에서 사용</h2>
<p>설정은 서비스에 저장되지만, <code>main.ts</code> 파일에서 여전히 사용할 수 있지만 예를 들어, 애플리케이션 포트 또는 CORS 호스트와 같은 변수를 읽을 수 있습니다.</p>
<p>액세스하려면 서비스 클래스 <code>app.get()</code> 메소드를 사용하십시오.</p>
<pre data-lang="typescript"><code>const configService = app.get(ConfigService);</code></pre>
<p><code>get()</code> 메소드를 구성 키로 호출하여 평소처럼 사용할 수 있습니다.</p>
<pre data-lang="typescript"><code>const port = configService.get('PORT');</code></pre>
`,
  en: `<p>Applications often run in different <strong>environments</strong>, and each environment needs its own configuration settings. For example, the local environment typically relies on database credentials that are valid only for the local database instance, while the production environment uses a separate set of credentials. Since configuration variables change between environments, best practice is to <a href="https://12factor.net/config">store configuration variables</a> in the environment.</p>
<p>Externally defined environment variables are visible inside Node.js through the <code>process.env</code> global. You could handle multiple environments by setting the environment variables separately in each one. This quickly gets unwieldy, especially in development and testing environments, where these values need to be easy to mock or change.</p>
<p>In Node.js applications, it's common to represent each environment with a <code>.env</code> file that holds key-value pairs. Running an app in a different environment is then a matter of swapping in the correct <code>.env</code> file.</p>
<p>A good way to apply this technique in Nest is to create a <code>ConfigModule</code> that exposes a <code>ConfigService</code>, which loads the appropriate <code>.env</code> file. You can write such a module yourself, but for convenience, Nest provides the <code>@nestjs/config</code> package. This chapter covers that package.</p>
<h2 id="installation">Installation</h2>
<p>To get started, install the required dependency:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/config</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>@nestjs/config</code> package internally uses <a href="https://github.com/motdotla/dotenv">dotenv</a>.</p>
</blockquote>
<blockquote>
<p><strong>Note</strong> <code>@nestjs/config</code> requires TypeScript 4.1 or later.</p>
</blockquote>
<h2 id="getting-started">Getting started</h2>
<p>Once the installation is complete, import the <code>ConfigModule</code>. Typically, you import it into the root <code>AppModule</code> and control its behavior with the <code>.forRoot()</code> static method. During this step, environment variable key/value pairs are parsed and resolved. Later, you'll see several options for accessing the <code>ConfigService</code> class of the <code>ConfigModule</code> in other feature modules.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [ConfigModule.forRoot()],
})
export class AppModule {}</code></pre>
<p>This code loads and parses a <code>.env</code> file from the default location (the directory the process is started from, typically the project root), merges the key/value pairs from the <code>.env</code> file with the environment variables assigned to <code>process.env</code>, and stores the result in a private structure that you can access through the <code>ConfigService</code>. The <code>forRoot()</code> method registers the <code>ConfigService</code> provider, which provides a <code>get()</code> method for reading these parsed and merged configuration variables. Since <code>@nestjs/config</code> relies on <a href="https://github.com/motdotla/dotenv">dotenv</a>, it uses that package's rules for resolving conflicts in environment variable names. When a key exists both in the runtime environment (e.g., set through a shell export like <code>export DATABASE_USER=test</code>) and in a <code>.env</code> file, the runtime environment variable takes precedence. To let values from the <code>.env</code> file win instead, set the <code>override</code> option to <code>true</code>.</p>
<p>A sample <code>.env</code> file looks like this:</p>
<pre data-lang="json"><code>DATABASE_USER=test
DATABASE_PASSWORD=test</code></pre>
<p>If you need some environment variables to be available before the <code>ConfigModule</code> is loaded and the Nest application is bootstrapped (for example, to pass the microservice configuration to the <code>NestFactory#createMicroservice()</code> method), use the <code>--env-file</code> option of the Nest CLI. It specifies the path to a <code>.env</code> file to load before the application starts. The CLI passes the file to the Node.js <code>--env-file</code> flag; see the <a href="https://nodejs.org/dist/v20.18.1/docs/api/cli.html#--env-fileconfig">Node.js documentation</a> for details.</p>
<pre data-lang="bash"><code>$ nest start --env-file .env</code></pre>
<h2 id="custom-env-file-path">Custom env file path</h2>
<p>By default, the package looks for a <code>.env</code> file in the current working directory (typically the root directory of the application). To specify another path for the <code>.env</code> file, set the <code>envFilePath</code> property of the optional options object you pass to <code>forRoot()</code>, as follows:</p>
<pre data-lang="typescript"><code>ConfigModule.forRoot({
  envFilePath: '.development.env',
});</code></pre>
<p>You can also specify multiple paths for <code>.env</code> files:</p>
<pre data-lang="typescript"><code>ConfigModule.forRoot({
  envFilePath: ['.env.development.local', '.env.development'],
});</code></pre>
<p>If a variable is found in multiple files, the first one takes precedence.</p>
<h2 id="disable-env-variables-loading">Disable env variables loading</h2>
<p>If you don't want to load the <code>.env</code> file and only want to access environment variables from the runtime environment (e.g., set through shell exports like <code>export DATABASE_USER=test</code>), set the <code>ignoreEnvFile</code> property of the options object to <code>true</code>:</p>
<pre data-lang="typescript"><code>ConfigModule.forRoot({
  ignoreEnvFile: true,
});</code></pre>
<h2 id="native-env-support">Native <code>.env</code> support</h2>
<p>Node.js can load a <code>.env</code> file by itself, with the <code>--env-file</code> flag (the <code>nest start --env-file</code> option shown above relies on it) or with the <code>process.loadEnvFile()</code> method. To let Node.js load the file and keep using <code>ConfigModule</code> for everything else, set <code>ignoreEnvFile</code> to <code>true</code> as shown above, so that the module reads only <code>process.env</code>:</p>
<pre data-lang="bash"><code>$ node --env-file=.env dist/main.js</code></pre>
<p>Since the variables are already in <code>process.env</code> when <code>forRoot()</code> runs, validation, <code>ConfigService#get()</code>, and <code>registerAs()</code> factories work as usual. <code>ConfigModule</code> treats these variables as predefined, though, so they're validated only while <code>validatePredefined</code> keeps its default value of <code>true</code>. A variable that is already set in the runtime environment always wins over the file (there's no equivalent of the <code>override</code> option), and with several <code>--env-file</code> flags, the last file takes precedence, which is the opposite of <code>envFilePath</code>.</p>
<p><code>process.loadEnvFile()</code> must run before <code>AppModule</code> is imported, because <code>forRoot()</code> reads <code>process.env</code> while the <code>app.module</code> file is being evaluated. A call in the body of <code>main.ts</code> comes too late, so put it in a separate file and import that file first:</p>
<pre data-lang='typescript title="main.ts"'><code>import './load-env.js'; // contains only process.loadEnvFile()
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';</code></pre>
<p>Alternatively, keep <code>ConfigModule</code> in charge of loading the files (<code>envFilePath</code>, <code>override</code>, and so on) and replace only the parser through the <code>parser</code> option. The parser receives the contents of each file as a <code>Buffer</code> and returns the key/value pairs (the default is <code>dotenv.parse</code>). Since <code>util.parseEnv()</code> accepts only a string, convert the buffer first:</p>
<pre data-lang="typescript"><code>import { parseEnv } from 'node:util';

ConfigModule.forRoot({
  parser: (buf) =&gt; parseEnv(buf.toString()),
});</code></pre>
<blockquote>
<p><strong>Warning</strong> The Node.js parser behind these APIs isn't fully compatible with dotenv. For example, a UTF-8 BOM ends up in the first key name, a quote inside a quoted value ends the value (<code>'it's here'</code> becomes <code>it</code>), and a value made only of spaces swallows the next line, so the variable defined there is lost. Its behavior has also changed across Node.js 20.x and 22.x minor releases. Node.js doesn't expand variables, and <code>parseEnv()</code> returns the keys sorted by name, so don't combine the <code>parser</code> option with <a href="#/application/configuration#expandable-variables"><code>expandVariables</code></a>: a reference to a variable whose name sorts later resolves as if that variable weren't set.</p>
</blockquote>
<h2 id="use-module-globally">Use module globally</h2>
<p>To use <code>ConfigModule</code> in other modules, you need to import it (as with any Nest module). Alternatively, declare it as a <a href="#/modules#global-modules">global module</a> by setting the <code>isGlobal</code> property of the options object to <code>true</code>, as shown below. In that case, once <code>ConfigModule</code> is loaded in the root module (e.g., <code>AppModule</code>), you don't need to import it in other modules.</p>
<pre data-lang="typescript"><code>ConfigModule.forRoot({
  isGlobal: true,
});</code></pre>
<h2 id="custom-configuration-files">Custom configuration files</h2>
<p>For more complex projects, you can use custom configuration files that return nested configuration objects. This lets you group related configuration settings by function (e.g., database-related settings) and store them in individual files, so you can manage them independently.</p>
<p>A custom configuration file exports a factory function that returns a configuration object. The configuration object can be any arbitrarily nested plain JavaScript object. Inside the factory, the <code>process.env</code> object contains the fully resolved environment variable key/value pairs (with the <code>.env</code> file and externally defined variables resolved and merged as described in <a href="#/application/configuration#getting-started">Getting started</a>). Since you control the returned configuration object, you can add any logic you need to cast values to the appropriate type, set default values, and so on. For example:</p>
<pre data-lang='typescript title="config/configuration.ts"'><code>export default () =&gt; ({
  port: parseInt(process.env.PORT ?? '', 10) || 3000,
  database: {
    host: process.env.DATABASE_HOST,
    port: parseInt(process.env.DATABASE_PORT ?? '', 10) || 5432
  }
});</code></pre>
<p>Load this file with the <code>load</code> property of the options object you pass to the <code>ConfigModule.forRoot()</code> method:</p>
<pre data-lang="typescript"><code>import configuration from './config/configuration.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      load: [configuration],
    }),
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p><strong>Hint</strong> The value assigned to the <code>load</code> property is an array, so you can load multiple configuration files (e.g., <code>load: [databaseConfig, authConfig]</code>).</p>
</blockquote>
<p>Custom configuration files also let you load configuration from other formats, such as YAML. Here is an example of a configuration in YAML format:</p>
<pre data-lang="yaml"><code>http:
  host: 'localhost'
  port: 8080

db:
  postgres:
    url: 'localhost'
    port: 5432
    database: 'yaml-db'

  sqlite:
    database: 'sqlite.db'</code></pre>
<p>To read and parse YAML files, you can use the <code>js-yaml</code> package:</p>
<pre data-lang="bash"><code>$ npm i js-yaml</code></pre>
<p>Once the package is installed, use its <code>load()</code> function to read the YAML file created above:</p>
<pre data-lang='typescript title="config/configuration.ts"'><code>import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { load } from 'js-yaml';

const YAML_CONFIG_FILENAME = 'config.yaml';

export default () =&gt; {
  return load(
    readFileSync(join(import.meta.dirname, YAML_CONFIG_FILENAME), 'utf8'),
  ) as Record&lt;string, any&gt;;
};</code></pre>
<blockquote>
<p><strong>Note</strong> The Nest CLI doesn't automatically copy your "assets" (non-TS files) to the <code>dist</code> folder during the build process. To make sure that your YAML files are copied, specify them in the <code>compilerOptions#assets</code> object in the <code>nest-cli.json</code> file. As an example, if the <code>config</code> folder is at the same level as the <code>src</code> folder, add <code>compilerOptions#assets</code> with the value <code>"assets": [{"include": "../config/*.yaml", "outDir": "./dist/config"}]</code>. See <a href="#/cli/monorepo#assets">Assets</a> for details.</p>
</blockquote>
<p>Configuration files aren't validated automatically, even if you use the <code>validationSchema</code> option of the <code>ConfigModule</code> (it only applies to environment variables). If you need validation or want to apply transformations, handle them in the factory function, where you have full control over the configuration object.</p>
<p>For example, to ensure that the port is within a certain range, add a validation step to the factory function:</p>
<pre data-lang='typescript title="config/configuration.ts"'><code>export default () =&gt; {
  const config = load(
    readFileSync(join(import.meta.dirname, YAML_CONFIG_FILENAME), 'utf8'),
  ) as Record&lt;string, any&gt;;

  if (config.http.port &lt; 1024 || config.http.port &gt; 49151) {
    throw new Error('HTTP port must be between 1024 and 49151');
  }

  return config;
};</code></pre>
<p>Now, if the port is outside the specified range, the application throws an error during startup.</p>
<h2 id="using-the-configservice">Using the <code>ConfigService</code></h2>
<p>To access configuration values, first inject <code>ConfigService</code>. As with any provider, you need to import its containing module, the <code>ConfigModule</code>, into the module that uses it (unless you set the <code>isGlobal</code> property of the options object passed to <code>ConfigModule.forRoot()</code> to <code>true</code>). Import it into a feature module as shown below:</p>
<pre data-lang='typescript title="feature.module.ts"'><code>@Module({
  imports: [ConfigModule],
  // ...
})</code></pre>
<p>Then inject it through the constructor:</p>
<pre data-lang="typescript"><code>constructor(private configService: ConfigService) {}</code></pre>
<blockquote>
<p><strong>Hint</strong> Import <code>ConfigService</code> from the <code>@nestjs/config</code> package.</p>
</blockquote>
<p>Then use it in your class:</p>
<pre data-lang="typescript"><code>// get an environment variable
const dbUser = this.configService.get&lt;string&gt;('DATABASE_USER');

// get a custom configuration value
const dbHost = this.configService.get&lt;string&gt;('database.host');</code></pre>
<p>As shown above, use the <code>configService.get()</code> method to get a simple environment variable by passing the variable name. You can pass a type argument as a TypeScript type hint (e.g., <code>get&lt;string&gt;(...)</code>). The <code>get()</code> method can also traverse a nested custom configuration object (created with a <a href="#/application/configuration#custom-configuration-files">custom configuration file</a>), as shown in the second example.</p>
<p>You can also get the whole nested custom configuration object using an interface as the type hint:</p>
<pre data-lang="typescript"><code>interface DatabaseConfig {
  host: string;
  port: number;
}

const dbConfig = this.configService.get&lt;DatabaseConfig&gt;('database');

// you can now use \`dbConfig.port\` and \`dbConfig.host\`
const port = dbConfig.port;</code></pre>
<p>The <code>get()</code> method also takes an optional second argument that defines a default value, returned when the key doesn't exist:</p>
<pre data-lang="typescript"><code>// use "localhost" when "database.host" is not defined
const dbHost = this.configService.get&lt;string&gt;('database.host', 'localhost');</code></pre>
<p>If a value is required, use the <code>getOrThrow()</code> method instead. It accepts the same arguments as <code>get()</code>, but throws an error if the resolved value is <code>undefined</code>, and its return type excludes <code>undefined</code>:</p>
<pre data-lang="typescript"><code>// throws if "DATABASE_USER" is not defined
const dbUser = this.configService.getOrThrow&lt;string&gt;('DATABASE_USER');</code></pre>
<p><code>ConfigService</code> has two optional generics (type arguments). The first one helps prevent accessing a configuration property that doesn't exist:</p>
<pre data-lang="typescript"><code>interface EnvironmentVariables {
  PORT: number;
  TIMEOUT: string;
}

// somewhere in the code
constructor(private configService: ConfigService&lt;EnvironmentVariables&gt;) {
  const port = this.configService.get('PORT', { infer: true });

  // TypeScript Error: this is invalid as the URL property is not defined in EnvironmentVariables
  const url = this.configService.get('URL', { infer: true });
}</code></pre>
<p>With the <code>infer</code> property set to <code>true</code>, the <code>ConfigService#get</code> method infers the property type from the interface. For example, <code>port</code> is typed as <code>number</code>, since <code>PORT</code> has a <code>number</code> type in the <code>EnvironmentVariables</code> interface (with the <code>strictNullChecks</code> compiler option enabled, the type is <code>number | undefined</code>).</p>
<p>With the <code>infer</code> feature, you can also infer the type of a nested custom configuration object's property, even when using dot notation:</p>
<pre data-lang="typescript"><code>constructor(private configService: ConfigService&lt;{ database: { host: string } }&gt;) {
  const dbHost = this.configService.get('database.host', { infer: true })!;
  // typeof dbHost === "string"                                          |
  //                                                                     +--&gt; non-null assertion operator
}</code></pre>
<p>The second generic relies on the first one. It acts as a type assertion that removes the <code>undefined</code> type that the <code>ConfigService</code> methods can return when <code>strictNullChecks</code> is enabled. For instance:</p>
<pre data-lang="typescript"><code>// ...
constructor(private configService: ConfigService&lt;{ PORT: number }, true&gt;) {
  //                                                               ^^^^
  const port = this.configService.get('PORT', { infer: true });
  //    ^^^ The type of port is 'number', so you don't need TS type assertions
}</code></pre>
<blockquote>
<p><strong>Hint</strong> To make the <code>ConfigService#get</code> method ignore <code>process.env</code> variables and retrieve values only from custom configuration files (and from validated environment variables, if you use validation), set the <code>skipProcessEnv</code> option to <code>true</code> in the options object passed to <code>ConfigModule.forRoot()</code>.</p>
</blockquote>
<h2 id="configuration-namespaces">Configuration namespaces</h2>
<p>The <code>ConfigModule</code> lets you define and load multiple custom configuration files, as shown in <a href="#/application/configuration#custom-configuration-files">Custom configuration files</a> above. You can manage complex configuration hierarchies with nested configuration objects, as shown in that section. Alternatively, you can return a "namespaced" configuration object with the <code>registerAs()</code> function, as follows:</p>
<pre data-lang='typescript title="config/database.config"'><code>export default registerAs('database', () =&gt; ({
  host: process.env.DATABASE_HOST,
  port: process.env.DATABASE_PORT || 5432
}));</code></pre>
<p>As with custom configuration files, inside your <code>registerAs()</code> factory function, the <code>process.env</code> object contains the fully resolved environment variable key/value pairs (with the <code>.env</code> file and externally defined variables resolved and merged as described in <a href="#/application/configuration#getting-started">Getting started</a>).</p>
<blockquote>
<p><strong>Hint</strong> The <code>registerAs()</code> function is exported from the <code>@nestjs/config</code> package.</p>
</blockquote>
<p>Load a namespaced configuration with the <code>load</code> property of the <code>forRoot()</code> method's options object, in the same way you load a custom configuration file:</p>
<pre data-lang="typescript"><code>import databaseConfig from './config/database.config.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      load: [databaseConfig],
    }),
  ],
})
export class AppModule {}</code></pre>
<p>To get the <code>host</code> value from the <code>database</code> namespace, use dot notation. Use <code>'database'</code> as the prefix of the property name. It corresponds to the name of the namespace (passed as the first argument to the <code>registerAs()</code> function):</p>
<pre data-lang="typescript"><code>const dbHost = this.configService.get&lt;string&gt;('database.host');</code></pre>
<p>Alternatively, you can inject the <code>database</code> namespace directly, which gives you strong typing:</p>
<pre data-lang="typescript"><code>constructor(
  @Inject(databaseConfig.KEY)
  private dbConfig: ConfigType&lt;typeof databaseConfig&gt;,
) {}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>ConfigType</code> type is exported from the <code>@nestjs/config</code> package.</p>
</blockquote>
<h2 id="namespaced-configurations-in-modules">Namespaced configurations in modules</h2>
<p>To use a namespaced configuration as the configuration object of another module in your application, use the <code>.asProvider()</code> method of the configuration object. This method converts your namespaced configuration into a provider definition that you can pass to the <code>forRootAsync()</code> method (or equivalent) of the module you want to configure:</p>
<pre data-lang="typescript"><code>import databaseConfig from './config/database.config.js';

@Module({
  imports: [
    TypeOrmModule.forRootAsync(databaseConfig.asProvider()),
  ],
})</code></pre>
<p>To understand how the <code>.asProvider()</code> method works, look at its return value:</p>
<pre data-lang="typescript"><code>// Return value of the .asProvider() method
{
  imports: [ConfigModule.forFeature(databaseConfig)],
  useFactory: (configuration: ConfigType&lt;typeof databaseConfig&gt;) =&gt; configuration,
  inject: [databaseConfig.KEY]
}</code></pre>
<p>This structure lets you plug namespaced configurations into other modules without writing repetitive boilerplate code, which keeps your application organized and modular.</p>
<h2 id="cache-environment-variables">Cache environment variables</h2>
<p>Accessing <code>process.env</code> can be slow. To improve the performance of the <code>ConfigService#get</code> method for variables stored in <code>process.env</code>, set the <code>cache</code> property of the options object passed to <code>ConfigModule.forRoot()</code>:</p>
<pre data-lang="typescript"><code>ConfigModule.forRoot({
  cache: true,
});</code></pre>
<h2 id="partial-registration">Partial registration</h2>
<p>So far, we've processed configuration files in the root module (e.g., <code>AppModule</code>) with the <code>forRoot()</code> method. In a more complex project structure, you may have feature-specific configuration files located in several different directories. Rather than loading all these files in the root module, you can use a feature of the <code>@nestjs/config</code> package called <strong>partial registration</strong>, which references only the configuration files associated with each feature module. Use the <code>forFeature()</code> static method within a feature module to perform partial registration, as follows:</p>
<pre data-lang="typescript"><code>import databaseConfig from './config/database.config.js';

@Module({
  imports: [ConfigModule.forFeature(databaseConfig)],
})
export class DatabaseModule {}</code></pre>
<blockquote>
<p><strong>Warning</strong> In some circumstances, you may need to access properties loaded through partial registration in the <code>onModuleInit()</code> hook rather than in a constructor. This is because the <code>forFeature()</code> method runs during module initialization, and the order of module initialization is indeterminate. If you access values loaded this way by another module in a constructor, the module that the configuration depends on may not have initialized yet. The <code>onModuleInit()</code> method runs only after all the modules it depends on have been initialized, so this technique is safe.</p>
</blockquote>
<h2 id="schema-validation">Schema validation</h2>
<p>It's standard practice to throw an exception during application startup if required environment variables haven't been provided or don't meet certain validation rules. The <code>@nestjs/config</code> package supports two ways to do this:</p>
<ul>
<li>A <a href="https://standardschema.dev/">Standard Schema</a>-compatible schema passed through the <code>validationSchema</code> option. Any library that implements the specification works, such as <a href="https://zod.dev/">Zod</a>, <a href="https://valibot.dev/">Valibot</a>, and <a href="https://arktype.io/">ArkType</a>.</li>
<li>A custom <code>validate()</code> function that takes the environment variables as input.</li>
</ul>
<p>Install the validation library of your choice. This example uses Zod:</p>
<pre data-lang="bash"><code>$ npm install --save zod</code></pre>
<p>Now define a validation schema and pass it through the <code>validationSchema</code> property of the options object passed to <code>forRoot()</code>, as shown below:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { z } from 'zod';

@Module({
  imports: [
    ConfigModule.forRoot({
      validationSchema: z.object({
        NODE_ENV: z
          .enum(['development', 'production', 'test', 'provision'])
          .default('development'),
        PORT: z.coerce.number().default(3000),
      }),
    }),
  ],
})
export class AppModule {}</code></pre>
<p>This schema sets default values for <code>NODE_ENV</code> and <code>PORT</code>, which are used if you don't provide these variables in the environment (<code>.env</code> file or process environment). To require a variable instead, leave it without a default. The validation step then throws an exception during bootstrap if the variable is missing.</p>
<p>Environment variables always arrive as strings, which is why <code>PORT</code> uses <code>z.coerce.number()</code>. <code>ConfigService</code> serves the values returned by the schema, so coercions and transformations declared in the schema apply to the configuration your application reads. Variables that the schema doesn't declare remain available through <code>ConfigService</code> as well.</p>
<p>By default, unknown environment variables (the many unrelated entries that <code>process.env</code> always carries, such as <code>PATH</code> and <code>HOME</code>) don't trigger a validation exception, and every failing variable is reported rather than only the first. Each validation error is formatted as <code>PATH: message</code>, and the errors are joined by newlines.</p>
<p>You can forward library-specific options through the <code>validationOptions</code> key. Because the option is typed against the Standard Schema specification, library-specific settings go under <code>libraryOptions</code>:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { z } from 'zod';

@Module({
  imports: [
    ConfigModule.forRoot({
      validationSchema: z.object({
        NODE_ENV: z
          .enum(['development', 'production', 'test', 'provision'])
          .default('development'),
        PORT: z.coerce.number().default(3000),
      }),
      validationOptions: {
        libraryOptions: {
          // options specific to your validation library
        },
      },
    }),
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p><strong>Hint</strong> Joi is still supported, but it requires <strong>Joi v18 or later</strong>, which implements the Standard Schema specification. Pass <code>Joi.object({ ... &amp;#125;)</code> to <code>validationSchema</code> as before, and put Joi settings such as <code>allowUnknown</code> and <code>abortEarly</code> under <code>validationOptions.libraryOptions</code>. For Joi schemas, <code>@nestjs/config</code> keeps its historical defaults of <code>allowUnknown: true</code> and <code>abortEarly: false</code>, and merges the options you pass on top of them. For new projects, we recommend a modern Standard Schema library such as Zod instead.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> To disable validation of predefined environment variables, set the <code>validatePredefined</code> property to <code>false</code> in the options object passed to <code>forRoot()</code>. Predefined environment variables are process variables (<code>process.env</code> variables) that were set before the module was imported. For example, if you start your application with <code>PORT=3000 node main.js</code>, then <code>PORT</code> is a predefined environment variable.</p>
</blockquote>
<h2 id="custom-validate-function">Custom validate function</h2>
<p>Alternatively, you can specify a <strong>synchronous</strong> <code>validate</code> function. It takes an object containing the environment variables (from the <code>.env</code> file and the process) and returns an object containing the validated environment variables, so you can convert or modify them if needed. If the function throws an error, the application doesn't bootstrap.</p>
<p>This example uses the <code>class-transformer</code> and <code>class-validator</code> packages. First, define:</p>
<ul>
<li>a class with validation constraints,</li>
<li>a validate function that makes use of the <code>plainToInstance</code> and <code>validateSync</code> functions.</li>
</ul>
<pre data-lang='typescript title="env.validation.ts"'><code>import { plainToInstance } from 'class-transformer';
import { IsEnum, IsNumber, Max, Min, validateSync } from 'class-validator';

enum Environment {
  Development = "development",
  Production = "production",
  Test = "test",
  Provision = "provision",
}

class EnvironmentVariables {
  @IsEnum(Environment)
  NODE_ENV: Environment;

  @IsNumber()
  @Min(0)
  @Max(65535)
  PORT: number;
}

export function validate(config: Record&lt;string, unknown&gt;) {
  const validatedConfig = plainToInstance(
    EnvironmentVariables,
    config,
    { enableImplicitConversion: true },
  );
  const errors = validateSync(validatedConfig, { skipMissingProperties: false });

  if (errors.length &gt; 0) {
    throw new Error(errors.toString());
  }
  return validatedConfig;
}</code></pre>
<p>With this in place, pass the <code>validate</code> function as a configuration option of the <code>ConfigModule</code>:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { validate } from './env.validation.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      validate,
    }),
  ],
})
export class AppModule {}</code></pre>
<h2 id="custom-getter-functions">Custom getter functions</h2>
<p><code>ConfigService</code> defines a generic <code>get()</code> method that retrieves a configuration value by key. You can also add getter functions for a more natural coding style:</p>
<pre data-lang='typescript title="api-config.service.ts"'><code>@Injectable()
export class ApiConfigService {
  constructor(private configService: ConfigService) {}

  get isAuthEnabled(): boolean {
    return this.configService.get('AUTH_ENABLED') === 'true';
  }
}</code></pre>
<pre data-lang='javascript title="api-config.service.js"'><code>@Dependencies(ConfigService)
@Injectable()
export class ApiConfigService {
  constructor(configService) {
    this.configService = configService;
  }

  get isAuthEnabled() {
    return this.configService.get('AUTH_ENABLED') === 'true';
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> This example assumes that <code>AUTH_ENABLED</code> is a string. If your validation schema converts it to a boolean, <code>get()</code> returns the converted value, so return <code>this.configService.get&lt;boolean&gt;('AUTH_ENABLED')</code> directly instead of comparing it with <code>'true'</code>.</p>
</blockquote>
<p>Now you can use the getter function as follows:</p>
<pre data-lang='typescript title="app.service.ts"'><code>@Injectable()
export class AppService {
  constructor(apiConfigService: ApiConfigService) {
    if (apiConfigService.isAuthEnabled) {
      // Authentication is enabled
    }
  }
}</code></pre>
<pre data-lang='javascript title="app.service.js"'><code>@Dependencies(ApiConfigService)
@Injectable()
export class AppService {
  constructor(apiConfigService) {
    if (apiConfigService.isAuthEnabled) {
      // Authentication is enabled
    }
  }
}</code></pre>
<h2 id="environment-variables-loaded-hook">Environment variables loaded hook</h2>
<p>If a module configuration depends on environment variables loaded from the <code>.env</code> file, use the <code>ConfigModule.envVariablesLoaded</code> hook to ensure that the file has been loaded before you read the <code>process.env</code> object:</p>
<pre data-lang="typescript"><code>export async function getStorageModule() {
  await ConfigModule.envVariablesLoaded;
  return process.env.STORAGE === 'S3' ? S3StorageModule : DefaultStorageModule;
}</code></pre>
<p>This construction guarantees that all configuration variables are loaded once the <code>ConfigModule.envVariablesLoaded</code> promise resolves.</p>
<h2 id="conditional-module-configuration">Conditional module configuration</h2>
<p>Sometimes you may want to load a module conditionally and specify the condition in an environment variable. The <code>@nestjs/config</code> package provides a <code>ConditionalModule</code> for this purpose.</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    ConfigModule.forRoot(),
    ConditionalModule.registerWhen(FooModule, 'USE_FOO'),
  ],
})
export class AppModule {}</code></pre>
<p>This module loads the <code>FooModule</code> unless the <code>USE_FOO</code> environment variable is set to <code>false</code> (case-insensitive). If the variable isn't defined, <code>FooModule</code> is loaded. You can also pass a custom condition: a function that receives the <code>process.env</code> reference and returns a boolean:</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    ConfigModule.forRoot(),
    ConditionalModule.registerWhen(
      FooBarModule,
      (env: NodeJS.ProcessEnv) =&gt; !!env['foo'] &amp;&amp; !!env['bar'],
    ),
  ],
})
export class AppModule {}</code></pre>
<p>When you use the <code>ConditionalModule</code>, make sure the <code>ConfigModule</code> is also loaded in the application, so that the <code>ConfigModule.envVariablesLoaded</code> hook resolves. If the hook doesn't resolve within 5 seconds (or within the timeout, in milliseconds, set through the <code>timeout</code> property of the third <code>options</code> argument of the <code>registerWhen()</code> method), the <code>ConditionalModule</code> throws an error and Nest aborts starting the application.</p>
<h2 id="expandable-variables">Expandable variables</h2>
<p>The <code>@nestjs/config</code> package supports environment variable expansion. With this technique, you can create nested environment variables, where one variable is referenced within the definition of another. For example:</p>
<pre data-lang="json"><code>APP_URL=mywebsite.com
SUPPORT_EMAIL=support@\${APP_URL}</code></pre>
<p>With this construction, the variable <code>SUPPORT_EMAIL</code> resolves to <code>'support@mywebsite.com'</code>. The <code>\${...}</code> syntax triggers resolving the value of the variable <code>APP_URL</code> inside the definition of <code>SUPPORT_EMAIL</code>.</p>
<blockquote>
<p><strong>Hint</strong> For this feature, the <code>@nestjs/config</code> package internally uses <a href="https://github.com/motdotla/dotenv-expand">dotenv-expand</a>.</p>
</blockquote>
<p>Enable environment variable expansion with the <code>expandVariables</code> property of the options object passed to <code>ConfigModule.forRoot()</code>, as shown below. Instead of <code>true</code>, you can also pass an object with options for <code>dotenv-expand</code>.</p>
<pre data-lang='typescript title="app.module.ts"'><code>@Module({
  imports: [
    ConfigModule.forRoot({
      // ...
      expandVariables: true,
    }),
  ],
})
export class AppModule {}</code></pre>
<h2 id="using-in-the-maints">Using in the <code>main.ts</code></h2>
<p>Although the configuration is stored in a service, you can still use it in the <code>main.ts</code> file, for example, to read variables such as the application port or the CORS host.</p>
<p>To access it, use the <code>app.get()</code> method with the service class:</p>
<pre data-lang="typescript"><code>const configService = app.get(ConfigService);</code></pre>
<p>You can then use it as usual, by calling the <code>get()</code> method with the configuration key:</p>
<pre data-lang="typescript"><code>const port = configService.get('PORT');</code></pre>
`
})
