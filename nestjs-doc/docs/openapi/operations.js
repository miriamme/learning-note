registerDocument("/openapi/operations", {
  ko: `<p>OpenAPI 용어에서, 경로는 <code>/users</code> 또는 <code>/reports/summary</code>와 같은 API 노출에 종료 (출처)입니다. Operations는 <code>GET</code>, <code>POST</code>, <code>DELETE</code>와 같은 이러한 경로 조작에 사용되는 HTTP 방법입니다.</p>
<h2 id="tags">태그</h2>
<p>특정 태그에 컨트롤러를 부착하려면 <code>@ApiTags(...tags)</code> 데코레이터를 사용하십시오.</p>
<pre data-lang="typescript"><code>@ApiTags('cats')
@Controller('cats')
export class CatsController {}</code></pre>
<p>OpenAPI 3.2 태그가 계층화 될 수 있도록 태그를 확장하고 그들이 제시하는 방법에 대한 힌트와 주석. 이 관계를 선언하려면 <code>DocumentBuilder</code>과 함께 태그를 지정하고 <code>parent</code> 및 <code>kind</code> 옵션을 <code>addTag()</code>로 전달하십시오.</p>
<pre data-lang="typescript"><code>const config = new DocumentBuilder()
  .setOpenAPIVersion('3.2.0')
  .addTag('Animals', 'Everything about animals', undefined, { kind: 'nav' })
  .addTag('Cats', 'Cat operations', undefined, { parent: 'Animals' })
  .addTag('Dogs', 'Dog operations', undefined, { parent: 'Animals' })
  .build();</code></pre>
<p><code>parent</code> 옵션은 이름에 의해 다른 태그를 참조합니다. <code>kind</code> 옵션은 태그가 사용되어야하는 방법, 일반적으로 <code>nav</code>, <code>badge</code> 또는 <code>audience</code>에 힌트가없는 무료 형식, 기계 읽기 쉬운 문자열입니다. 동일한 옵션 객체는 <code>summary</code>, 또 다른 OpenAPI 3.2 태그 객체 필드를 허용한다.</p>
<blockquote>
<p><code>parent</code> 및 <code>kind</code> 필드는 OpenAPI 3.2 태그 객체에 속합니다. <code>setOpenAPIVersion('3.2.0')</code>를 호출해야 합니다. 그렇지 않으면 생성 된 문서는 여전히 <code>openapi: 3.0.0</code>를 선언하고 엄격한 검증자는이 필드를 거부합니다. Hierarchy 필드는 <code>DocumentBuilder.addTag()</code>를 통해 정의 할 수 있습니다. <code>@ApiTags()</code> 데코레이터는 그들을 무시하고 경고를 기록합니다.</p>
</blockquote>
<h2 id="headers">기타 제품</h2>
<p>요청의 일부로 예상되는 사용자 정의 헤더를 정의하려면 <code>@ApiHeader()</code>을 사용하십시오.</p>
<pre data-lang="typescript"><code>@ApiHeader({
  name: 'X-MyHeader',
  description: 'Custom header',
})
@Controller('cats')
export class CatsController {}</code></pre>
<h2 id="responses">관련 기사</h2>
<p>사용자 지정 HTTP 응답을 정의하려면 <code>@ApiResponse()</code> 데코레이터를 사용하십시오.</p>
<pre data-lang="typescript"><code>@Post()
@ApiResponse({ status: 201, description: 'The record has been successfully created.'})
@ApiResponse({ status: 403, description: 'Forbidden.'})
async create(@Body() createCatDto: CreateCatDto) {
  this.catsService.create(createCatDto);
}</code></pre>
<p>Nest는 <code>@ApiResponse()</code>의 상단에 내장 된 짧은 API 응답 데코레이터를 설정하며, 각 일반적인 상태 코드에 대해 하나씩 제공합니다. 그들은 다음과 같습니다.</p>
<ul>
<li><code>@ApiOkResponse()</code></li>
<li><code>@ApiCreatedResponse()</code></li>
<li><code>@ApiAcceptedResponse()</code></li>
<li><code>@ApiNoContentResponse()</code></li>
<li><code>@ApiMovedPermanentlyResponse()</code></li>
<li><code>@ApiFoundResponse()</code></li>
<li><code>@ApiBadRequestResponse()</code></li>
<li><code>@ApiUnauthorizedResponse()</code></li>
<li><code>@ApiNotFoundResponse()</code></li>
<li><code>@ApiForbiddenResponse()</code></li>
<li><code>@ApiMethodNotAllowedResponse()</code></li>
<li><code>@ApiNotAcceptableResponse()</code></li>
<li><code>@ApiRequestTimeoutResponse()</code></li>
<li><code>@ApiConflictResponse()</code></li>
<li><code>@ApiPreconditionFailedResponse()</code></li>
<li><code>@ApiTooManyRequestsResponse()</code></li>
<li><code>@ApiGoneResponse()</code></li>
<li><code>@ApiPayloadTooLargeResponse()</code></li>
<li><code>@ApiUnsupportedMediaTypeResponse()</code></li>
<li><code>@ApiUnprocessableEntityResponse()</code></li>
<li><code>@ApiInternalServerErrorResponse()</code></li>
<li><code>@ApiNotImplementedResponse()</code></li>
<li><code>@ApiBadGatewayResponse()</code></li>
<li><code>@ApiServiceUnavailableResponse()</code></li>
<li><code>@ApiGatewayTimeoutResponse()</code></li>
<li><code>@ApiDefaultResponse()</code></li>
</ul>
<pre data-lang="typescript"><code>@Post()
@ApiCreatedResponse({ description: 'The record has been successfully created.'})
@ApiForbiddenResponse({ description: 'Forbidden.'})
async create(@Body() createCatDto: CreateCatDto) {
  this.catsService.create(createCatDto);
}</code></pre>
<p>요청을 위한 반환 모델을 지정하려면 클래스를 만들고 <code>@ApiProperty()</code> 데코레이터와 함께 모든 속성을 할당합니다.</p>
<pre data-lang="typescript"><code>export class Cat {
  @ApiProperty()
  id: number;

  @ApiProperty()
  name: string;

  @ApiProperty()
  age: number;

  @ApiProperty()
  breed: string;
}</code></pre>
<p><code>Cat</code> 모델을 <code>type</code> 응답 데코레이터의 속성으로 사용할 수 있습니다.</p>
<pre data-lang="typescript"><code>@ApiTags('cats')
@Controller('cats')
export class CatsController {
  @Post()
  @ApiCreatedResponse({
    description: 'The record has been successfully created.',
    type: Cat,
  })
  async create(@Body() createCatDto: CreateCatDto): Promise&lt;Cat&gt; {
    return this.catsService.create(createCatDto);
  }
}</code></pre>
<p>브라우저를 열고 생성 된 <code>Cat</code> 모델을 확인:</p>
<figure><img alt="Operations" loading="lazy" src="assets/swagger-response-type.png"/></figure>
<p>각 엔드포인트 또는 컨트롤러에 대한 응답을 정의하는 대신 <code>DocumentBuilder</code> 클래스를 사용하여 모든 엔드포인트에 대한 글로벌 응답을 정의 할 수 있습니다. 이 애플리케이션에 모든 엔드포인트가 반환될 수 있음에 대한 유용하다 (예 : <code>401 Unauthorized</code> 또는 <code>500 Internal Server Error</code>와 같은 오류).</p>
<pre data-lang="typescript"><code>const config = new DocumentBuilder()
  .addGlobalResponse({
    status: 500,
    description: 'Internal server error',
  })
  // other configurations
  .build();</code></pre>
<h2 id="file-upload">파일 업로드</h2>
<p>특정 방법으로 파일 업로드하려면 <code>@ApiBody()</code> 데코레이터를 <code>@ApiConsumes()</code>와 함께 사용하십시오. 파일 업로드 기술을 사용하여 전체 예입니다. <a href="#/http/file-upload">↗ file upload</a></p>
<pre data-lang="typescript"><code>@UseInterceptors(FileInterceptor('file'))
@ApiConsumes('multipart/form-data')
@ApiBody({
  description: 'List of cats',
  type: FileUploadDto,
})
uploadFile(@UploadedFile() file: Express.Multer.File) {}</code></pre>
<p><code>FileUploadDto</code>은 다음과 같이 정의됩니다.</p>
<pre data-lang="typescript"><code>class FileUploadDto {
  @ApiProperty({ type: 'string', format: 'binary' })
  file: any;
}</code></pre>
<p>여러 파일 업로드를 처리하려면, <code>FilesUploadDto</code>을 다음과 같이 정의하십시오.</p>
<pre data-lang="typescript"><code>class FilesUploadDto {
  @ApiProperty({ type: 'array', items: { type: 'string', format: 'binary' } })
  files: any[];
}</code></pre>
<h2 id="extensions">확장 기능</h2>
<p>작업에 확장을 추가하려면 <code>@ApiExtension()</code> 데코레이터를 사용하십시오. 확장 이름은 <code>x-</code> (다른 방향으로 데코레이터는 오류를 던집니다)로 접해야 합니다.</p>
<pre data-lang="typescript"><code>@ApiExtension('x-foo', { hello: 'world' })</code></pre>
<h2 id="advanced-generic-apiresponse">고급 활용 — 제네릭 <code>ApiResponse</code></h2>
<p>익지않는 정의로, 당신은 Swagger UI를 위한 일반적인 schema를 정의할 수 있습니다. 당신이 뒤에 오는 DTO가 있는 것과 같이 가지고 있는 모멘스: <a href="#/openapi/types-and-parameters#raw-definitions">↗ raw definitions</a></p>
<pre data-lang="ts"><code>export class PaginatedDto&lt;TData&gt; {
  @ApiProperty()
  total: number;

  @ApiProperty()
  limit: number;

  @ApiProperty()
  offset: number;

  results: TData[];
}</code></pre>
<p>우리는 나중에의 원시 정의를 제공 할 수 있기 때문에 <code>results</code>을 꾸며 건너 뛰고 있습니다. 이제는 <code>CatDto</code>를 다음과 같이 다른 DTO를 정의합니다.</p>
<pre data-lang="ts"><code>export class CatDto {
  @ApiProperty()
  name: string;

  @ApiProperty()
  age: number;

  @ApiProperty()
  breed: string;
}</code></pre>
<p>이 곳에서 <code>PaginatedDto&lt;CatDto&gt;</code> 응답을 정의 할 수 있습니다.</p>
<pre data-lang="ts"><code>@ApiOkResponse({
  schema: {
    allOf: [
      { $ref: getSchemaPath(PaginatedDto) },
      {
        properties: {
          results: {
            type: 'array',
            items: { $ref: getSchemaPath(CatDto) },
          },
        },
      },
    ],
  },
})
async findAll(): Promise&lt;PaginatedDto&lt;CatDto&gt;&gt; {}</code></pre>
<p>이 예에서 응답은 <code>PaginatedDto</code> (<code>allOf</code>)를 <code>results</code> 속성으로 <code>Array&lt;CatDto&gt;</code> 결합합니다.</p>
<ul>
<li><code>getSchemaPath()</code>은 OpenAPI 문서 내에서 주어진 모델의 OpenAPI 스키마 경로를 반환합니다.</li>
<li><code>allOf</code>은 다양한 상속 관련 사용 사례를 다루는 OAS 3 키워드입니다.</li>
</ul>
<p>마지막으로, 컨트롤러 참조 <code>PaginatedDto</code> 직접, <code>SwaggerModule</code>는 해당 모델 정의를 아직 생성 할 수 없습니다. 이 경우 추가 모델로 추가해야 합니다. 예를 들어, 컨트롤러 레벨에서 <code>@ApiExtraModels()</code> 데코레이터를 사용합니다. <a href="#/openapi/types-and-parameters#extra-models">↗ extra model</a></p>
<pre data-lang="ts"><code>@Controller('cats')
@ApiExtraModels(PaginatedDto)
export class CatsController {}</code></pre>
<p>Swagger를 실행하면, 이 endpoint에 대한 생성 된 <code>swagger.json</code>은 다음과 같은 응답을 정의합니다.</p>
<pre data-lang="json"><code>"responses": {
  "200": {
    "description": "",
    "content": {
      "application/json": {
        "schema": {
          "allOf": [
            {
              "$ref": "#/components/schemas/PaginatedDto"
            },
            {
              "properties": {
                "results": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/CatDto"
                  }
                }
              }
            }
          ]
        }
      }
    }
  }
}</code></pre>
<p>재사용할 수 있도록 <code>PaginatedDto</code>의 맞춤 데코레이터를 만듭니다.</p>
<pre data-lang="ts"><code>export const ApiPaginatedResponse = &lt;TModel extends Type&lt;any&gt;&gt;(
  model: TModel,
) =&gt; {
  return applyDecorators(
    ApiExtraModels(PaginatedDto, model),
    ApiOkResponse({
      schema: {
        allOf: [
          { $ref: getSchemaPath(PaginatedDto) },
          {
            properties: {
              results: {
                type: 'array',
                items: { $ref: getSchemaPath(model) },
              },
            },
          },
        ],
      },
    }),
  );
};</code></pre>
<blockquote>
<p><code>Type&lt;any&gt;</code> 인터페이스를 힌트하고 <code>applyDecorators()</code> 함수는 <code>@nestjs/common</code> 패키지에서 가져온 것입니다.</p>
</blockquote>
<p><code>SwaggerModule</code>이 모델에 대한 정의를 생성하기 위해, 데코레이터는 <code>ApiExtraModels()</code>와 여분의 모델로 등록, 우리가 컨트롤러에서 <code>PaginatedDto</code> 이전에했다 것처럼.</p>
<p>이 곳에서는 사용자 정의 <code>@ApiPaginatedResponse()</code> 데코레이터를 사용하여 최종점에 사용할 수 있습니다.</p>
<pre data-lang="ts"><code>@ApiPaginatedResponse(CatDto)
async findAll(): Promise&lt;PaginatedDto&lt;CatDto&gt;&gt; {}</code></pre>
<p>클라이언트 생성 도구의 경우, 이 접근법은 <code>PaginatedDto&lt;TModel&gt;</code>이 클라이언트에 대해 생성되어야하는 방법을 주위로 만듭니다. 다음 스니펫은 <code>GET /</code> 엔드포인트의 클라이언트 발전기 결과의 예입니다.</p>
<pre data-lang="typescript"><code>// Angular
findAll(): Observable&lt;{ total: number, limit: number, offset: number, results: CatDto[] }&gt;</code></pre>
<p>반환 유형은 여기에 주변입니다. 이 문제를 해결하려면 <code>title</code> 속성을 <code>ApiPaginatedResponse</code>에서 <code>schema</code>에 추가하십시오.</p>
<pre data-lang="typescript"><code>export const ApiPaginatedResponse = &lt;TModel extends Type&lt;any&gt;&gt;(
  model: TModel,
) =&gt; {
  return applyDecorators(
    ApiOkResponse({
      schema: {
        title: \`PaginatedResponseOf\${model.name}\`,
        allOf: [
          // ...
        ],
      },
    }),
  );
};</code></pre>
<p>클라이언트 발전기의 결과는 이제가된다:</p>
<pre data-lang="ts"><code>// Angular
findAll(): Observable&lt;PaginatedResponseOfCatDto&gt;</code></pre>
`,
  en: `<p>In OpenAPI terms, paths are the endpoints (resources) that your API exposes, such as <code>/users</code> or <code>/reports/summary</code>. Operations are the HTTP methods used to manipulate these paths, such as <code>GET</code>, <code>POST</code>, or <code>DELETE</code>.</p>
<h2 id="tags">Tags</h2>
<p>To attach a controller to a specific tag, use the <code>@ApiTags(...tags)</code> decorator:</p>
<pre data-lang="typescript"><code>@ApiTags('cats')
@Controller('cats')
export class CatsController {}</code></pre>
<p>OpenAPI 3.2 extends the Tag Object so that tags can be organized into a hierarchy and annotated with a hint about how they should be presented. To declare these relationships, define the tags up front with <code>DocumentBuilder</code> and pass the <code>parent</code> and <code>kind</code> options to <code>addTag()</code>:</p>
<pre data-lang="typescript"><code>const config = new DocumentBuilder()
  .setOpenAPIVersion('3.2.0')
  .addTag('Animals', 'Everything about animals', undefined, { kind: 'nav' })
  .addTag('Cats', 'Cat operations', undefined, { parent: 'Animals' })
  .addTag('Dogs', 'Dog operations', undefined, { parent: 'Animals' })
  .build();</code></pre>
<p>The <code>parent</code> option references another tag by name. The <code>kind</code> option is a free-form, machine-readable string that hints at how the tag should be used, commonly <code>nav</code>, <code>badge</code>, or <code>audience</code>. The same options object also accepts a <code>summary</code>, another OpenAPI 3.2 Tag Object field.</p>
<blockquote>
<p><strong>Warning</strong> The <code>parent</code> and <code>kind</code> fields belong to the OpenAPI 3.2 Tag Object. You must call <code>setOpenAPIVersion('3.2.0')</code>. Otherwise, the generated document still declares <code>openapi: 3.0.0</code>, and strict validators reject these fields. Hierarchy fields can only be defined through <code>DocumentBuilder.addTag()</code>. The <code>@ApiTags()</code> decorator ignores them and logs a warning.</p>
</blockquote>
<h2 id="headers">Headers</h2>
<p>To define custom headers that are expected as part of the request, use <code>@ApiHeader()</code>:</p>
<pre data-lang="typescript"><code>@ApiHeader({
  name: 'X-MyHeader',
  description: 'Custom header',
})
@Controller('cats')
export class CatsController {}</code></pre>
<h2 id="responses">Responses</h2>
<p>To define a custom HTTP response, use the <code>@ApiResponse()</code> decorator:</p>
<pre data-lang="typescript"><code>@Post()
@ApiResponse({ status: 201, description: 'The record has been successfully created.'})
@ApiResponse({ status: 403, description: 'Forbidden.'})
async create(@Body() createCatDto: CreateCatDto) {
  this.catsService.create(createCatDto);
}</code></pre>
<p>Nest provides a set of shorthand <strong>API response</strong> decorators built on top of <code>@ApiResponse()</code>, one for each common status code. They include:</p>
<ul>
<li><code>@ApiOkResponse()</code></li>
<li><code>@ApiCreatedResponse()</code></li>
<li><code>@ApiAcceptedResponse()</code></li>
<li><code>@ApiNoContentResponse()</code></li>
<li><code>@ApiMovedPermanentlyResponse()</code></li>
<li><code>@ApiFoundResponse()</code></li>
<li><code>@ApiBadRequestResponse()</code></li>
<li><code>@ApiUnauthorizedResponse()</code></li>
<li><code>@ApiNotFoundResponse()</code></li>
<li><code>@ApiForbiddenResponse()</code></li>
<li><code>@ApiMethodNotAllowedResponse()</code></li>
<li><code>@ApiNotAcceptableResponse()</code></li>
<li><code>@ApiRequestTimeoutResponse()</code></li>
<li><code>@ApiConflictResponse()</code></li>
<li><code>@ApiPreconditionFailedResponse()</code></li>
<li><code>@ApiTooManyRequestsResponse()</code></li>
<li><code>@ApiGoneResponse()</code></li>
<li><code>@ApiPayloadTooLargeResponse()</code></li>
<li><code>@ApiUnsupportedMediaTypeResponse()</code></li>
<li><code>@ApiUnprocessableEntityResponse()</code></li>
<li><code>@ApiInternalServerErrorResponse()</code></li>
<li><code>@ApiNotImplementedResponse()</code></li>
<li><code>@ApiBadGatewayResponse()</code></li>
<li><code>@ApiServiceUnavailableResponse()</code></li>
<li><code>@ApiGatewayTimeoutResponse()</code></li>
<li><code>@ApiDefaultResponse()</code></li>
</ul>
<pre data-lang="typescript"><code>@Post()
@ApiCreatedResponse({ description: 'The record has been successfully created.'})
@ApiForbiddenResponse({ description: 'Forbidden.'})
async create(@Body() createCatDto: CreateCatDto) {
  this.catsService.create(createCatDto);
}</code></pre>
<p>To specify a return model for a request, create a class and annotate all of its properties with the <code>@ApiProperty()</code> decorator:</p>
<pre data-lang="typescript"><code>export class Cat {
  @ApiProperty()
  id: number;

  @ApiProperty()
  name: string;

  @ApiProperty()
  age: number;

  @ApiProperty()
  breed: string;
}</code></pre>
<p>You can then use the <code>Cat</code> model with the <code>type</code> property of the response decorator:</p>
<pre data-lang="typescript"><code>@ApiTags('cats')
@Controller('cats')
export class CatsController {
  @Post()
  @ApiCreatedResponse({
    description: 'The record has been successfully created.',
    type: Cat,
  })
  async create(@Body() createCatDto: CreateCatDto): Promise&lt;Cat&gt; {
    return this.catsService.create(createCatDto);
  }
}</code></pre>
<p>Open the browser and verify the generated <code>Cat</code> model:</p>
<figure><img alt="Operations" loading="lazy" src="assets/swagger-response-type.png"/></figure>
<p>Instead of defining responses for each endpoint or controller individually, you can define a global response for all endpoints using the <code>DocumentBuilder</code> class. This is useful for responses that every endpoint in your application can return (e.g., errors like <code>401 Unauthorized</code> or <code>500 Internal Server Error</code>).</p>
<pre data-lang="typescript"><code>const config = new DocumentBuilder()
  .addGlobalResponse({
    status: 500,
    description: 'Internal server error',
  })
  // other configurations
  .build();</code></pre>
<h2 id="file-upload">File upload</h2>
<p>To document file upload for a specific method, use the <code>@ApiBody()</code> decorator together with <code>@ApiConsumes()</code>. Here's a full example using the <a href="#/http/file-upload">file upload</a> technique:</p>
<pre data-lang="typescript"><code>@UseInterceptors(FileInterceptor('file'))
@ApiConsumes('multipart/form-data')
@ApiBody({
  description: 'List of cats',
  type: FileUploadDto,
})
uploadFile(@UploadedFile() file: Express.Multer.File) {}</code></pre>
<p>Where <code>FileUploadDto</code> is defined as follows:</p>
<pre data-lang="typescript"><code>class FileUploadDto {
  @ApiProperty({ type: 'string', format: 'binary' })
  file: any;
}</code></pre>
<p>To handle multiple file uploads, define <code>FilesUploadDto</code> as follows:</p>
<pre data-lang="typescript"><code>class FilesUploadDto {
  @ApiProperty({ type: 'array', items: { type: 'string', format: 'binary' } })
  files: any[];
}</code></pre>
<h2 id="extensions">Extensions</h2>
<p>To add an extension to an operation, use the <code>@ApiExtension()</code> decorator. The extension name must be prefixed with <code>x-</code> (otherwise, the decorator throws an error).</p>
<pre data-lang="typescript"><code>@ApiExtension('x-foo', { hello: 'world' })</code></pre>
<h2 id="advanced-generic-apiresponse">Advanced: Generic <code>ApiResponse</code></h2>
<p>With <a href="#/openapi/types-and-parameters#raw-definitions">raw definitions</a>, you can define a generic schema for Swagger UI. Assume you have the following DTO:</p>
<pre data-lang="ts"><code>export class PaginatedDto&lt;TData&gt; {
  @ApiProperty()
  total: number;

  @ApiProperty()
  limit: number;

  @ApiProperty()
  offset: number;

  results: TData[];
}</code></pre>
<p>We skip decorating <code>results</code>, because we'll provide a raw definition for it later. Now, define another DTO, for example <code>CatDto</code>, as follows:</p>
<pre data-lang="ts"><code>export class CatDto {
  @ApiProperty()
  name: string;

  @ApiProperty()
  age: number;

  @ApiProperty()
  breed: string;
}</code></pre>
<p>With this in place, you can define a <code>PaginatedDto&lt;CatDto&gt;</code> response:</p>
<pre data-lang="ts"><code>@ApiOkResponse({
  schema: {
    allOf: [
      { $ref: getSchemaPath(PaginatedDto) },
      {
        properties: {
          results: {
            type: 'array',
            items: { $ref: getSchemaPath(CatDto) },
          },
        },
      },
    ],
  },
})
async findAll(): Promise&lt;PaginatedDto&lt;CatDto&gt;&gt; {}</code></pre>
<p>In this example, the response combines <code>PaginatedDto</code> (through <code>allOf</code>) with a <code>results</code> property of type <code>Array&lt;CatDto&gt;</code>.</p>
<ul>
<li><code>getSchemaPath()</code> returns the OpenAPI schema path of a given model within the OpenAPI document.</li>
<li><code>allOf</code> is an OAS 3 keyword that covers various inheritance-related use cases.</li>
</ul>
<p>Lastly, because no controller references <code>PaginatedDto</code> directly, the <code>SwaggerModule</code> can't generate a corresponding model definition yet. In this case, you must add it as an <a href="#/openapi/types-and-parameters#extra-models">extra model</a>. For example, use the <code>@ApiExtraModels()</code> decorator at the controller level:</p>
<pre data-lang="ts"><code>@Controller('cats')
@ApiExtraModels(PaginatedDto)
export class CatsController {}</code></pre>
<p>If you run Swagger now, the generated <code>swagger.json</code> for this endpoint defines the following response:</p>
<pre data-lang="json"><code>"responses": {
  "200": {
    "description": "",
    "content": {
      "application/json": {
        "schema": {
          "allOf": [
            {
              "$ref": "#/components/schemas/PaginatedDto"
            },
            {
              "properties": {
                "results": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/CatDto"
                  }
                }
              }
            }
          ]
        }
      }
    }
  }
}</code></pre>
<p>To make it reusable, create a custom decorator for <code>PaginatedDto</code>:</p>
<pre data-lang="ts"><code>export const ApiPaginatedResponse = &lt;TModel extends Type&lt;any&gt;&gt;(
  model: TModel,
) =&gt; {
  return applyDecorators(
    ApiExtraModels(PaginatedDto, model),
    ApiOkResponse({
      schema: {
        allOf: [
          { $ref: getSchemaPath(PaginatedDto) },
          {
            properties: {
              results: {
                type: 'array',
                items: { $ref: getSchemaPath(model) },
              },
            },
          },
        ],
      },
    }),
  );
};</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>Type&lt;any&gt;</code> interface and the <code>applyDecorators()</code> function are imported from the <code>@nestjs/common</code> package.</p>
</blockquote>
<p>To ensure that the <code>SwaggerModule</code> generates a definition for the model, the decorator registers it as an extra model with <code>ApiExtraModels()</code>, just as we did earlier for <code>PaginatedDto</code> in the controller.</p>
<p>With this in place, you can use the custom <code>@ApiPaginatedResponse()</code> decorator on your endpoint:</p>
<pre data-lang="ts"><code>@ApiPaginatedResponse(CatDto)
async findAll(): Promise&lt;PaginatedDto&lt;CatDto&gt;&gt; {}</code></pre>
<p>For client generation tools, this approach makes it ambiguous how <code>PaginatedDto&lt;TModel&gt;</code> should be generated for the client. The following snippet is an example of a client generator result for the <code>GET /</code> endpoint above:</p>
<pre data-lang="typescript"><code>// Angular
findAll(): Observable&lt;{ total: number, limit: number, offset: number, results: CatDto[] }&gt;</code></pre>
<p>The <strong>return type</strong> here is ambiguous. To work around this issue, add a <code>title</code> property to the <code>schema</code> in <code>ApiPaginatedResponse</code>:</p>
<pre data-lang="typescript"><code>export const ApiPaginatedResponse = &lt;TModel extends Type&lt;any&gt;&gt;(
  model: TModel,
) =&gt; {
  return applyDecorators(
    ApiOkResponse({
      schema: {
        title: \`PaginatedResponseOf\${model.name}\`,
        allOf: [
          // ...
        ],
      },
    }),
  );
};</code></pre>
<p>The client generator's result now becomes:</p>
<pre data-lang="ts"><code>// Angular
findAll(): Observable&lt;PaginatedResponseOfCatDto&gt;</code></pre>
`
})
