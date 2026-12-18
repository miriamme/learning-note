registerDocument("/recipes/nest-commander", {
  ko: `<p>독립 애플리케이션 장에서 확장, Nest 컴파일러 패키지는 전형적인 Nest 응용과 유사한 구조와 명령행 애플리케이션을 작성할 수 있습니다. <a href="#/standalone-applications">↗ standalone applications</a> <a href="https://nest-commander.jaymcdoniel.dev">↗ nest-commander</a></p>
<blockquote>
<p><strong>Note</strong> <code>nest-commander</code>은 제 3 자 패키지이며 NestJS 핵심 팀에 의해 관리되지 않습니다. <code>nest-commander</code> 저장소에 라이브러리가있는 모든 문제를 신고하십시오. <a href="https://github.com/jmcdo29/nest-commander/issues/new/choose">↗ nest-commander repository</a></p>
</blockquote>
<h2 id="installation">설치</h2>
<p>첫째로, 포장을 설치하십시오:</p>
<pre data-lang="bash"><code>$ npm i nest-commander</code></pre>
<h2 id="a-command-file">명령 파일</h2>
<p><code>nest-commander</code>는 커맨드 라인 애플리케이션을 <a href="https://www.typescriptlang.org/docs/handbook/decorators.html">데코레이터</a>로 작성합니다. 클래스의 <code>@Command()</code> 데코레이터 및 <code>@Option()</code> 데코레이터는 이러한 클래스의 방법을 위해. 모든 명령 클래스는 <code>CommandRunner</code> 요약 클래스를 확장하고 <code>@Command()</code> 데코레이터로 장식해야 합니다.</p>
<p>Nest는 <code>@Injectable()</code>로 모든 명령을 다루므로 의존성 주입은 평소처럼 작동합니다. <code>CommandRunner</code> 요약 클래스는 모든 명령이 <code>Promise&lt;void&gt;</code>을 반환하는 <code>run()</code> 방법이 있고 매개 변수 <code>string[], Record&lt;string, any&gt;</code>를 취합니다. <code>run()</code> 방법은 명령의 논리가 시작되는 곳입니다. 첫 번째 인수는 옵션 플래그와 일치하지 않은 모든 매개 변수의 배열입니다., 경우에 여러 매개 변수와 함께 작동해야 합니다. 두 번째 인수에서 옵션 객체는 <code>@Option()</code> 데코레이터에 주어진 <code>name</code> 속성과 해당 옵션 핸들러의 반환 값과 일치합니다. 더 나은 유형 안전을 위해, 당신은 또한 당신의 선택권을 위한 공용영역을 창조할 수 있습니다.</p>
<h2 id="running-the-command">명령을 실행하는 설명.</h2>
<p>NestJS 애플리케이션에서 <code>NestFactory</code>을 사용하여 서버를 만들고 <code>listen()</code>로 실행합니다. 마찬가지로 <code>nest-commander</code> 패키지는 명령행 애플리케이션을 실행하는 API를 노출시킵니다. <code>CommandFactory</code>를 가져 와서 정적 <code>run()</code> 메소드를 호출하고 애플리케이션의 루트 모듈에서 패스하십시오.</p>
<pre data-lang="ts"><code>import { CommandFactory } from 'nest-commander';
import { AppModule } from './app.module.js';

async function bootstrap() {
  await CommandFactory.run(AppModule);
}

await bootstrap();</code></pre>
<p>기본적으로 Nest의 logger는 <code>CommandFactory</code>을 사용할 때 비활성화됩니다. 이를 활성화하려면, <code>run()</code> 메소드에 두 번째 인수로 logger를 전달합니다. 당신은 보관하려는 로그 레벨의 custom NestJS logger 또는 배열을 제공 할 수 있습니다. 예를 들어 Nest의 오류 로그만 인쇄하려면 <code>['error']</code>를 통과합니다.</p>
<pre data-lang="ts"><code>import { CommandFactory } from 'nest-commander';
import { AppModule } from './app.module.js';
import { LogService } from './log.service.js';

async function bootstrap() {
  await CommandFactory.run(AppModule, new LogService());

  // or, if you only want to print Nest's warnings and errors
  await CommandFactory.run(AppModule, ['warn', 'error']);
}

await bootstrap();</code></pre>
<p>후드 아래 <code>CommandFactory</code>은 <code>NestFactory</code>를 호출하여 명령이 완료되면 <code>app.close()</code>를 호출하므로 메모리 누출에 대해 걱정할 필요가 없습니다. 오류 처리 추가하려면 <code>run()</code> 블록에 <code>try/catch</code> 통화를 감싸거나 <code>.catch()</code> 통화를 <code>bootstrap()</code> 통화로 체인하십시오.</p>
<h2 id="testing">테스트</h2>
<p><code>nest-commander</code>은 NestJS 생태계의 나머지와 함께 적합 한 테스트 유틸리티를 제공합니다. <code>CommandFactory</code>를 사용하여 테스트 모드에서 명령을 구축하려면 <code>nest-commander-testing</code> 패키지에서 <code>CommandTestFactory</code>을 사용하고 모듈 메타데이터에서 <code>@nestjs/testing</code> 작품에서 <code>Test.createTestingModule()</code>가 어떻게 작동하는지 확인하십시오. 실제로, 그것은 후드의 <code>@nestjs/testing</code>를 사용합니다. <code>compile()</code>을 호출하기 전에 여전히 <code>overrideProvider()</code> 통화를 체인으로 변경할 수 있습니다.</p>
<h2 id="putting-it-all-together">모두 함께 넣는 것</h2>
<p>다음 클래스는 하위 command <code>basic</code>을 가지고 갈 수 있는 CLI 명령을 정의하거나 직접 호출합니다. <code>-n</code>, <code>-s</code>, <code>-b</code> 플래그(긴 형태와 함께)를 지원하며, 각 옵션에 대한 맞춤 파서가 있습니다. <code>--help</code> 플래그는 커스터마이저로 커스터마이징됩니다.</p>
<pre data-lang="ts"><code>import { Command, CommandRunner, Option } from 'nest-commander';
import { LogService } from './log.service.js';

interface BasicCommandOptions {
  string?: string;
  boolean?: boolean;
  number?: number;
}

@Command({ name: 'basic', description: 'A parameter parse' })
export class BasicCommand extends CommandRunner {
  constructor(private readonly logService: LogService) {
    super();
  }

  async run(
    passedParam: string[],
    options?: BasicCommandOptions,
  ): Promise&lt;void&gt; {
    if (options?.boolean !== undefined &amp;&amp; options?.boolean !== null) {
      this.runWithBoolean(passedParam, options.boolean);
    } else if (options?.number) {
      this.runWithNumber(passedParam, options.number);
    } else if (options?.string) {
      this.runWithString(passedParam, options.string);
    } else {
      this.runWithNone(passedParam);
    }
  }

  @Option({
    flags: '-n, --number [number]',
    description: 'A basic number parser',
  })
  parseNumber(val: string): number {
    return Number(val);
  }

  @Option({
    flags: '-s, --string [string]',
    description: 'A string return',
  })
  parseString(val: string): string {
    return val;
  }

  @Option({
    flags: '-b, --boolean [boolean]',
    description: 'A boolean parser',
  })
  parseBoolean(val: string): boolean {
    return JSON.parse(val);
  }

  runWithString(param: string[], option: string): void {
    this.logService.log({ param, string: option });
  }

  runWithNumber(param: string[], option: number): void {
    this.logService.log({ param, number: option });
  }

  runWithBoolean(param: string[], option: boolean): void {
    this.logService.log({ param, boolean: option });
  }

  runWithNone(param: string[]): void {
    this.logService.log({ param });
  }
}</code></pre>
<p>명령 클래스가 모듈에 추가되도록:</p>
<pre data-lang="ts"><code>@Module({
  providers: [LogService, BasicCommand],
})
export class AppModule {}</code></pre>
<p>그런 다음 CLI를 실행하려면 <code>main.ts</code> 파일에 다음을 추가하십시오.</p>
<pre data-lang="ts"><code>async function bootstrap() {
  await CommandFactory.run(AppModule);
}

await bootstrap();</code></pre>
<p>이제 명령어를 가지고 있습니다.</p>
<h2 id="more-information">더 많은 정보</h2>
<p>더 많은 정보를 위한 Nest-commander docs 사이트, 예제, API 문서 방문. <a href="https://nest-commander.jaymcdoniel.dev">↗ nest-commander docs site</a></p>
`,
  en: `<p>Expanding on the <a href="#/standalone-applications">standalone applications</a> chapter, the <a href="https://nest-commander.jaymcdoniel.dev">nest-commander</a> package lets you write command-line applications with a structure similar to a typical Nest application.</p>
<blockquote>
<p><strong>Note</strong> <code>nest-commander</code> is a third-party package and is not managed by the NestJS core team. Please report any issues with the library in the <a href="https://github.com/jmcdo29/nest-commander/issues/new/choose">nest-commander repository</a>.</p>
</blockquote>
<h2 id="installation">Installation</h2>
<p>First, install the package:</p>
<pre data-lang="bash"><code>$ npm i nest-commander</code></pre>
<h2 id="a-command-file">A Command file</h2>
<p><code>nest-commander</code> lets you write command-line applications with <a href="https://www.typescriptlang.org/docs/handbook/decorators.html">decorators</a>: the <code>@Command()</code> decorator for classes and the <code>@Option()</code> decorator for methods of those classes. Every command class should extend the <code>CommandRunner</code> abstract class and be decorated with the <code>@Command()</code> decorator.</p>
<p>Nest treats every command as an <code>@Injectable()</code>, so dependency injection works as usual. The <code>CommandRunner</code> abstract class ensures that every command has a <code>run()</code> method that returns a <code>Promise&lt;void&gt;</code> and takes the parameters <code>string[], Record&lt;string, any&gt;</code>. The <code>run()</code> method is where your command's logic starts. Its first argument is an array of all parameters that didn't match an option flag, in case you need to work with multiple parameters. In the second argument, the options object, the property names match the <code>name</code> property given to the <code>@Option()</code> decorators, and their values are the return values of the corresponding option handlers. For better type safety, you can also create an interface for your options.</p>
<h2 id="running-the-command">Running the Command</h2>
<p>In a NestJS application, you use the <code>NestFactory</code> to create a server and run it with <code>listen()</code>. Similarly, the <code>nest-commander</code> package exposes an API to run your command-line application: import the <code>CommandFactory</code>, call its static <code>run()</code> method, and pass in the root module of your application:</p>
<pre data-lang="ts"><code>import { CommandFactory } from 'nest-commander';
import { AppModule } from './app.module.js';

async function bootstrap() {
  await CommandFactory.run(AppModule);
}

await bootstrap();</code></pre>
<p>By default, Nest's logger is disabled when using the <code>CommandFactory</code>. To enable it, pass a logger as the second argument to the <code>run()</code> method. You can provide either a custom NestJS logger or an array of the log levels you want to keep. For example, pass <code>['error']</code> to print only Nest's error logs.</p>
<pre data-lang="ts"><code>import { CommandFactory } from 'nest-commander';
import { AppModule } from './app.module.js';
import { LogService } from './log.service.js';

async function bootstrap() {
  await CommandFactory.run(AppModule, new LogService());

  // or, if you only want to print Nest's warnings and errors
  await CommandFactory.run(AppModule, ['warn', 'error']);
}

await bootstrap();</code></pre>
<p>Under the hood, <code>CommandFactory</code> calls <code>NestFactory</code> for you and calls <code>app.close()</code> when the command finishes, so you don't need to worry about memory leaks. To add error handling, wrap the <code>run()</code> call in a <code>try/catch</code> block, or chain a <code>.catch()</code> call to the <code>bootstrap()</code> call.</p>
<h2 id="testing">Testing</h2>
<p><code>nest-commander</code> provides testing utilities that fit in with the rest of the NestJS ecosystem. Instead of using the <code>CommandFactory</code> to build the command in test mode, use the <code>CommandTestFactory</code> from the <code>nest-commander-testing</code> package and pass in your module metadata, similarly to how <code>Test.createTestingModule()</code> from <code>@nestjs/testing</code> works. In fact, it uses <code>@nestjs/testing</code> under the hood. You can still chain <code>overrideProvider()</code> calls before calling <code>compile()</code> to swap out providers in the test.</p>
<h2 id="putting-it-all-together">Putting it all together</h2>
<p>The following class defines a CLI command that can take the subcommand <code>basic</code> or be called directly. It supports the <code>-n</code>, <code>-s</code>, and <code>-b</code> flags (along with their long forms), with a custom parser for each option. The <code>--help</code> flag is also supported, as is customary with commander.</p>
<pre data-lang="ts"><code>import { Command, CommandRunner, Option } from 'nest-commander';
import { LogService } from './log.service.js';

interface BasicCommandOptions {
  string?: string;
  boolean?: boolean;
  number?: number;
}

@Command({ name: 'basic', description: 'A parameter parse' })
export class BasicCommand extends CommandRunner {
  constructor(private readonly logService: LogService) {
    super();
  }

  async run(
    passedParam: string[],
    options?: BasicCommandOptions,
  ): Promise&lt;void&gt; {
    if (options?.boolean !== undefined &amp;&amp; options?.boolean !== null) {
      this.runWithBoolean(passedParam, options.boolean);
    } else if (options?.number) {
      this.runWithNumber(passedParam, options.number);
    } else if (options?.string) {
      this.runWithString(passedParam, options.string);
    } else {
      this.runWithNone(passedParam);
    }
  }

  @Option({
    flags: '-n, --number [number]',
    description: 'A basic number parser',
  })
  parseNumber(val: string): number {
    return Number(val);
  }

  @Option({
    flags: '-s, --string [string]',
    description: 'A string return',
  })
  parseString(val: string): string {
    return val;
  }

  @Option({
    flags: '-b, --boolean [boolean]',
    description: 'A boolean parser',
  })
  parseBoolean(val: string): boolean {
    return JSON.parse(val);
  }

  runWithString(param: string[], option: string): void {
    this.logService.log({ param, string: option });
  }

  runWithNumber(param: string[], option: number): void {
    this.logService.log({ param, number: option });
  }

  runWithBoolean(param: string[], option: boolean): void {
    this.logService.log({ param, boolean: option });
  }

  runWithNone(param: string[]): void {
    this.logService.log({ param });
  }
}</code></pre>
<p>Make sure the command class is added to a module:</p>
<pre data-lang="ts"><code>@Module({
  providers: [LogService, BasicCommand],
})
export class AppModule {}</code></pre>
<p>Then, to run the CLI, add the following to your <code>main.ts</code> file:</p>
<pre data-lang="ts"><code>async function bootstrap() {
  await CommandFactory.run(AppModule);
}

await bootstrap();</code></pre>
<p>You now have a command-line application.</p>
<h2 id="more-information">More Information</h2>
<p>Visit the <a href="https://nest-commander.jaymcdoniel.dev">nest-commander docs site</a> for more information, examples, and API documentation.</p>
`
})
