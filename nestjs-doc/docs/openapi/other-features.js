registerDocument("/openapi/other-features", {
  ko: `<p>이 페이지는 유용 할 수 있는 Swagger 모듈의 다른 기능을 다룹니다.</p>
<h2 id="global-prefix">Global prefix</h2>
<p><code>setGlobalPrefix()</code>을 통해 글로벌 접두사를 무시하려면 <code>ignoreGlobalPrefix</code> 옵션을 사용하십시오.</p>
<pre data-lang="typescript"><code>const document = SwaggerModule.createDocument(app, options, {
  ignoreGlobalPrefix: true,
});</code></pre>
<h2 id="global-parameters">글로벌 매개 변수</h2>
<p>모든 경로에 대한 매개 변수를 정의하려면 <code>DocumentBuilder</code>을 사용하십시오.</p>
<pre data-lang="typescript"><code>const config = new DocumentBuilder()
  .addGlobalParameters({
    name: 'tenantId',
    in: 'header',
  })
  // other configurations
  .build();</code></pre>
<h2 id="global-responses">글로벌 응답</h2>
<p>모든 경로에 대한 글로벌 응답을 정의하려면 <code>DocumentBuilder</code>을 사용하십시오. <code>401 Unauthorized</code> 또는 <code>500 Internal Server Error</code>와 같은 오류 코드와 같은 애플리케이션의 모든 엔드 포인트를 통해 일관성있는 응답을 설정하는 데 유용합니다.</p>
<pre data-lang="typescript"><code>const config = new DocumentBuilder()
  .addGlobalResponse({
    status: 500,
    description: 'Internal server error',
  })
  // other configurations
  .build();</code></pre>
<h2 id="multiple-specifications">여러 사양</h2>
<p><code>SwaggerModule</code>은 여러 사양을 지원합니다. 즉, 다른 UI와 다른 문서와 다른 엔드포인트를 사용할 수 있습니다.</p>
<p>여러 사양을 지원하려면, 애플리케이션은 모듈 접근법으로 작성되어야 합니다. <code>createDocument()</code> 메소드는 <code>include</code> 속성을 가진 객체인 <code>extraOptions</code>의 세 번째 인수가 걸립니다. <code>include</code> 속성은 모듈의 배열을 가지고 있습니다.</p>
<p>아래와 같이 여러 사양에 대한 지원 설정:</p>
<pre data-lang="typescript"><code>import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module.js';
import { CatsModule } from './cats/cats.module.js';
import { DogsModule } from './dogs/dogs.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  /**
   * createDocument(application, configurationOptions, extraOptions);
   *
   * createDocument method takes an optional 3rd argument "extraOptions"
   * which is an object with "include" property where you can pass an Array
   * of Modules that you want to include in that Swagger Specification
   * E.g: CatsModule and DogsModule will have two separate Swagger Specifications which
   * will be exposed on two different SwaggerUI with two different endpoints.
   */

  const options = new DocumentBuilder()
    .setTitle('Cats example')
    .setDescription('The cats API description')
    .setVersion('1.0')
    .addTag('cats')
    .build();

  const catDocumentFactory = () =&gt;
    SwaggerModule.createDocument(app, options, {
      include: [CatsModule],
    });
  SwaggerModule.setup('api/cats', app, catDocumentFactory);

  const secondOptions = new DocumentBuilder()
    .setTitle('Dogs example')
    .setDescription('The dogs API description')
    .setVersion('1.0')
    .addTag('dogs')
    .build();

  const dogDocumentFactory = () =&gt;
    SwaggerModule.createDocument(app, secondOptions, {
      include: [DogsModule],
    });
  SwaggerModule.setup('api/dogs', app, dogDocumentFactory);

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p>이제 다음 명령으로 서버를 시작합니다.</p>
<pre data-lang="bash"><code>$ npm run start</code></pre>
<p><code>http://localhost:3000/api/cats</code>로 이동하여 고양이를 위한 Swagger UI를 볼 수 있습니다.</p>
<figure><img alt="Other features" loading="lazy" src="assets/swagger-cats.png"/></figure>
<p>턴에서 <code>http://localhost:3000/api/dogs</code>은 개를위한 Swagger UI를 노출합니다.</p>
<figure><img alt="Other features" loading="lazy" src="assets/swagger-dogs.png"/></figure>
<h2 id="dropdown-in-the-explorer-bar">탐험가 바에 드롭 다운</h2>
<p>탐험가 바의 드롭다운 메뉴에서 여러 사양을 나열하려면 <code>explorer: true</code>을 설정하고 <code>swaggerOptions.urls</code>를 <code>SwaggerCustomOptions</code>로 구성하십시오.</p>
<blockquote>
<p><strong>Hint</strong>는 Swagger 문서의 JSON 형식에 <code>swaggerOptions.urls</code> 점을 확인합니다. JSON 문서의 경로를 지정하려면 <code>jsonDocumentUrl</code> 옵션의 <code>SwaggerCustomOptions</code>을 사용하십시오. 더 많은 옵션을 보려면 설정 옵션을 참조하십시오. <a href="#/openapi/introduction#setup-options">↗ setup options</a></p>
</blockquote>
<p>탐험가 바에서 드롭다운에서 여러 사양을 선택하는 방법은 다음과 같습니다.</p>
<pre data-lang="typescript"><code>import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module.js';
import { CatsModule } from './cats/cats.module.js';
import { DogsModule } from './dogs/dogs.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Main API options
  const options = new DocumentBuilder()
    .setTitle('Multiple Specifications Example')
    .setDescription('Description for multiple specifications')
    .setVersion('1.0')
    .build();

  // Create main API document
  const document = SwaggerModule.createDocument(app, options);

  // Setup main API Swagger UI with dropdown support
  SwaggerModule.setup('api', app, document, {
    explorer: true,
    swaggerOptions: {
      urls: [
        {
          name: '1. API',
          url: 'api/swagger.json',
        },
        {
          name: '2. Cats API',
          url: 'api/cats/swagger.json',
        },
        {
          name: '3. Dogs API',
          url: 'api/dogs/swagger.json',
        },
      ],
    },
    jsonDocumentUrl: '/api/swagger.json',
  });

  // Cats API options
  const catOptions = new DocumentBuilder()
    .setTitle('Cats Example')
    .setDescription('Description for the Cats API')
    .setVersion('1.0')
    .addTag('cats')
    .build();

  // Create Cats API document
  const catDocument = SwaggerModule.createDocument(app, catOptions, {
    include: [CatsModule],
  });

  // Setup Cats API Swagger UI
  SwaggerModule.setup('api/cats', app, catDocument, {
    jsonDocumentUrl: '/api/cats/swagger.json',
  });

  // Dogs API options
  const dogOptions = new DocumentBuilder()
    .setTitle('Dogs Example')
    .setDescription('Description for the Dogs API')
    .setVersion('1.0')
    .addTag('dogs')
    .build();

  // Create Dogs API document
  const dogDocument = SwaggerModule.createDocument(app, dogOptions, {
    include: [DogsModule],
  });

  // Setup Dogs API Swagger UI
  SwaggerModule.setup('api/dogs', app, dogDocument, {
    jsonDocumentUrl: '/api/dogs/swagger.json',
  });

  await app.listen(process.env.PORT ?? 3000);
}

await bootstrap();</code></pre>
<p>이 예제는 고양이와 개에 대한 별도의 사양과 함께 메인 API를 설정, 탐험가 바에서 드롭다운에서 각 접근.</p>
`,
  en: `<p>This page covers other features of the Swagger module that you may find useful.</p>
<h2 id="global-prefix">Global prefix</h2>
<p>To ignore the global prefix set through <code>setGlobalPrefix()</code>, use the <code>ignoreGlobalPrefix</code> option:</p>
<pre data-lang="typescript"><code>const document = SwaggerModule.createDocument(app, options, {
  ignoreGlobalPrefix: true,
});</code></pre>
<h2 id="global-parameters">Global parameters</h2>
<p>To define parameters for all routes, use <code>DocumentBuilder</code>:</p>
<pre data-lang="typescript"><code>const config = new DocumentBuilder()
  .addGlobalParameters({
    name: 'tenantId',
    in: 'header',
  })
  // other configurations
  .build();</code></pre>
<h2 id="global-responses">Global responses</h2>
<p>To define global responses for all routes, use <code>DocumentBuilder</code>. This is useful for setting up consistent responses across all endpoints in your application, such as error codes like <code>401 Unauthorized</code> or <code>500 Internal Server Error</code>.</p>
<pre data-lang="typescript"><code>const config = new DocumentBuilder()
  .addGlobalResponse({
    status: 500,
    description: 'Internal server error',
  })
  // other configurations
  .build();</code></pre>
<h2 id="multiple-specifications">Multiple specifications</h2>
<p>The <code>SwaggerModule</code> supports multiple specifications. In other words, you can serve different documentation, with different UIs, on different endpoints.</p>
<p>To support multiple specifications, your application must be written with a modular approach. The <code>createDocument()</code> method takes a third argument, <code>extraOptions</code>, which is an object with an <code>include</code> property. The <code>include</code> property takes an array of modules.</p>
<p>Set up support for multiple specifications as shown below:</p>
<pre data-lang="typescript"><code>import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module.js';
import { CatsModule } from './cats/cats.module.js';
import { DogsModule } from './dogs/dogs.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  /**
   * createDocument(application, configurationOptions, extraOptions);
   *
   * createDocument method takes an optional 3rd argument "extraOptions"
   * which is an object with "include" property where you can pass an Array
   * of Modules that you want to include in that Swagger Specification
   * E.g: CatsModule and DogsModule will have two separate Swagger Specifications which
   * will be exposed on two different SwaggerUI with two different endpoints.
   */

  const options = new DocumentBuilder()
    .setTitle('Cats example')
    .setDescription('The cats API description')
    .setVersion('1.0')
    .addTag('cats')
    .build();

  const catDocumentFactory = () =&gt;
    SwaggerModule.createDocument(app, options, {
      include: [CatsModule],
    });
  SwaggerModule.setup('api/cats', app, catDocumentFactory);

  const secondOptions = new DocumentBuilder()
    .setTitle('Dogs example')
    .setDescription('The dogs API description')
    .setVersion('1.0')
    .addTag('dogs')
    .build();

  const dogDocumentFactory = () =&gt;
    SwaggerModule.createDocument(app, secondOptions, {
      include: [DogsModule],
    });
  SwaggerModule.setup('api/dogs', app, dogDocumentFactory);

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p>Now start your server with the following command:</p>
<pre data-lang="bash"><code>$ npm run start</code></pre>
<p>Navigate to <code>http://localhost:3000/api/cats</code> to see the Swagger UI for cats:</p>
<figure><img alt="Other features" loading="lazy" src="assets/swagger-cats.png"/></figure>
<p>In turn, <code>http://localhost:3000/api/dogs</code> will expose the Swagger UI for dogs:</p>
<figure><img alt="Other features" loading="lazy" src="assets/swagger-dogs.png"/></figure>
<h2 id="dropdown-in-the-explorer-bar">Dropdown in the explorer bar</h2>
<p>To list multiple specifications in the dropdown menu of the explorer bar, set <code>explorer: true</code> and configure <code>swaggerOptions.urls</code> in your <code>SwaggerCustomOptions</code>.</p>
<blockquote>
<p><strong>Hint</strong> Make sure that <code>swaggerOptions.urls</code> points to the JSON format of your Swagger documents. To specify the JSON document's path, use the <code>jsonDocumentUrl</code> option of <code>SwaggerCustomOptions</code>. For more options, see <a href="#/openapi/introduction#setup-options">setup options</a>.</p>
</blockquote>
<p>Here's how to select multiple specifications from a dropdown in the explorer bar:</p>
<pre data-lang="typescript"><code>import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module.js';
import { CatsModule } from './cats/cats.module.js';
import { DogsModule } from './dogs/dogs.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Main API options
  const options = new DocumentBuilder()
    .setTitle('Multiple Specifications Example')
    .setDescription('Description for multiple specifications')
    .setVersion('1.0')
    .build();

  // Create main API document
  const document = SwaggerModule.createDocument(app, options);

  // Setup main API Swagger UI with dropdown support
  SwaggerModule.setup('api', app, document, {
    explorer: true,
    swaggerOptions: {
      urls: [
        {
          name: '1. API',
          url: 'api/swagger.json',
        },
        {
          name: '2. Cats API',
          url: 'api/cats/swagger.json',
        },
        {
          name: '3. Dogs API',
          url: 'api/dogs/swagger.json',
        },
      ],
    },
    jsonDocumentUrl: '/api/swagger.json',
  });

  // Cats API options
  const catOptions = new DocumentBuilder()
    .setTitle('Cats Example')
    .setDescription('Description for the Cats API')
    .setVersion('1.0')
    .addTag('cats')
    .build();

  // Create Cats API document
  const catDocument = SwaggerModule.createDocument(app, catOptions, {
    include: [CatsModule],
  });

  // Setup Cats API Swagger UI
  SwaggerModule.setup('api/cats', app, catDocument, {
    jsonDocumentUrl: '/api/cats/swagger.json',
  });

  // Dogs API options
  const dogOptions = new DocumentBuilder()
    .setTitle('Dogs Example')
    .setDescription('Description for the Dogs API')
    .setVersion('1.0')
    .addTag('dogs')
    .build();

  // Create Dogs API document
  const dogDocument = SwaggerModule.createDocument(app, dogOptions, {
    include: [DogsModule],
  });

  // Setup Dogs API Swagger UI
  SwaggerModule.setup('api/dogs', app, dogDocument, {
    jsonDocumentUrl: '/api/dogs/swagger.json',
  });

  await app.listen(process.env.PORT ?? 3000);
}

await bootstrap();</code></pre>
<p>This example sets up a main API along with separate specifications for cats and dogs, each accessible from the dropdown in the explorer bar.</p>
`
})
