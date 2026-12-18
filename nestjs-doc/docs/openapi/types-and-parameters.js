registerDocument("/openapi/types-and-parameters", {
  ko: `<p><code>SwaggerModule</code>은 모든 <code>@Body()</code>, <code>@Query()</code>, <code>@Param()</code> 및 <code>@Headers()</code> 데코레이터를 검색하여 API 문서를 생성합니다. 또한 대응 모델 정의를 만들 반사를 사용합니다. 다음 코드를 고려:</p>
<pre data-lang="typescript"><code>@Post()
async create(@Body() createCatDto: CreateCatDto) {
  this.catsService.create(createCatDto);
}</code></pre>
<blockquote>
<p>몸 정의를 명시적으로 설정하려면 <code>@ApiBody()</code> 데코레이터를 사용하십시오 (<code>@nestjs/swagger</code> 패키지에서 가져온).</p>
</blockquote>
<p><code>CreateCatDto</code>을 기반으로 Swagger UI는 다음과 같은 모델 정의를 보여줍니다.</p>
<figure><img alt="Types and Parameters" loading="lazy" src="assets/swagger-dto.png"/></figure>
<p>정의는 비어 있지만, 클래스는 몇 가지 속성을 선언합니다. <code>SwaggerModule</code>에 보이는 클래스 속성을 만들기 위해 <code>@ApiProperty()</code> 데코레이터와 그들을 할당하거나 CLI 플러그인을 사용하여, 이는 자동으로: <a href="#/openapi/cli-plugin">↗ CLI plugin</a></p>
<pre data-lang="typescript"><code>import { ApiProperty } from '@nestjs/swagger';

export class CreateCatDto {
  @ApiProperty()
  name: string;

  @ApiProperty()
  age: number;

  @ApiProperty()
  breed: string;
}</code></pre>
<blockquote>
<p>각 속성을 수동으로 할당 대신에, Swagger 플러그인을 사용하여 고려, 당신은이 주석을 추가. <a href="#/openapi/cli-plugin">↗ Swagger plugin</a></p>
</blockquote>
<p>브라우저를 열고 생성 된 <code>CreateCatDto</code> 모델을 확인:</p>
<figure><img alt="Types and Parameters" loading="lazy" src="assets/swagger-dto2.png"/></figure>
<p><code>@ApiProperty()</code> 데코레이터는 다양한 Schema 객체 특성을 설정할 수 있습니다. <a href="https://swagger.io/specification/#schemaObject">↗ Schema Object</a></p>
<pre data-lang="typescript"><code>@ApiProperty({
  description: 'The age of a cat',
  minimum: 1,
  default: 1,
})
age: number;</code></pre>
<blockquote>
<p><code>{{"@ApiProperty({ required: false })"}}</code>을 명시적으로 입력 대신 <strong>Hint</strong>, 당신은 <code>@ApiPropertyOptional()</code> 짧은 데코레이터를 사용할 수 있습니다.</p>
</blockquote>
<p>명시적으로 속성의 <code>type</code>를 설정하려면 <code>type</code> 키를 사용하십시오.</p>
<pre data-lang="typescript"><code>@ApiProperty({
  type: Number,
})
age: number;</code></pre>
<h2 id="arrays">배열</h2>
<p>속성이 배열되면 아래에서 볼 수 있는 배열 유형이 수동으로 표시되어야 합니다.</p>
<pre data-lang="typescript"><code>@ApiProperty({ type: [String] })
names: string[];</code></pre>
<blockquote>
<p>Swagger 플러그인을 사용하여 <strong>Hint</strong> 고려, 이는 배열을 자동으로 감지. <a href="#/openapi/cli-plugin">↗ Swagger plugin</a></p>
</blockquote>
<p>배열의 첫 번째 요소로 유형을 전달 (위와 같이) 또는 <code>isArray</code> 속성을 <code>true</code>로 설정합니다.</p>
<h2 id="circular-dependencies">원형 의존성</h2>
<p>클래스 사이의 원형 의존도가있을 때, 유형 정보를 가진 <code>SwaggerModule</code>을 제공하는 게으른 함수를 사용합니다.</p>
<pre data-lang="typescript"><code>@ApiProperty({ type: () =&gt; Node })
node: Node;</code></pre>
<blockquote>
<p>Swagger 플러그인을 사용하여 <strong>Hint</strong> 고려, 이는 원형 의존성을 자동으로 감지. <a href="#/openapi/cli-plugin">↗ Swagger plugin</a></p>
</blockquote>
<h2 id="generics-and-interfaces">일반 및 인터페이스</h2>
<p>TypeScript는 일반 또는 인터페이스에 대한 메타 데이터를 저장하지 않습니다. DTO에서 사용할 때 <code>SwaggerModule</code>은 실행 시간에 올바르게 모델 정의를 생성 할 수 없습니다. 예를 들어 Swagger 모듈은 다음과 같은 코드를 정확하게 검사 할 수 없습니다.</p>
<pre data-lang="typescript"><code>createBulk(@Body() usersDto: CreateUserDto[])</code></pre>
<p>이 제한을 극복하기 위해, 명시된 유형을 설정:</p>
<pre data-lang="typescript"><code>@ApiBody({ type: [CreateUserDto] })
createBulk(@Body() usersDto: CreateUserDto[])</code></pre>
<h2 id="enums">Enums</h2>
<p><code>enum</code>을 식별하려면 <code>@ApiProperty()</code>의 <code>enum</code> 속성을 값의 배열에 설정하십시오.</p>
<pre data-lang="typescript"><code>@ApiProperty({ enum: ['Admin', 'Moderator', 'User']})
role: UserRole;</code></pre>
<p>또는, 실제 TypeScript enum을 다음과 같이 정의한다:</p>
<pre data-lang="typescript"><code>export enum UserRole {
  Admin = 'Admin',
  Moderator = 'Moderator',
  User = 'User',
}</code></pre>
<p><code>@Query()</code> 매개 변수 데코레이터와 직접 enum을 사용할 수 있습니다. <code>@ApiQuery()</code> 데코레이터와 함께 :</p>
<pre data-lang="typescript"><code>@ApiQuery({ name: 'role', enum: UserRole })
async filterByRole(@Query('role') role: UserRole = UserRole.User) {}</code></pre>
<figure><img alt="Types and Parameters" loading="lazy" src="assets/enum_query.gif"/></figure>
<p><code>isArray</code> 세트에서 <code>true</code>로 <code>enum</code> 값은 멀티 선택에서 선택할 수 있습니다.</p>
<figure><img alt="Types and Parameters" loading="lazy" src="assets/enum_query_array.gif"/></figure>
<h2 id="enums-schema">Enums schema</h2>
<p>기본적으로 <a href="https://swagger.io/docs/specification/data-models/enums/">enum</a> 속성은 <code>parameter</code>에 <code>enum</code> 정의를 추가합니다.</p>
<pre data-lang="yaml"><code>- breed:
    type: 'string'
    enum:
      - Persian
      - Tabby
      - Siamese</code></pre>
<p>이 명세는 대부분의 케이스를 위해 작동합니다. 그러나 입력으로 지정을 하고 클라이언트 측 코드를 생성하는 도구가 사용되면 생성된 코드는 중복 <code>enums</code>을 포함할 수 있습니다. 다음 코드 스니펫을 고려:</p>
<pre data-lang="typescript"><code>// generated client-side code
export class CatDetail {
  breed: CatDetailEnum;
}

export class CatInformation {
  breed: CatInformationEnum;
}

export enum CatDetailEnum {
  Persian = 'Persian',
  Tabby = 'Tabby',
  Siamese = 'Siamese',
}

export enum CatInformationEnum {
  Persian = 'Persian',
  Tabby = 'Tabby',
  Siamese = 'Siamese',
}</code></pre>
<blockquote>
<p>위에 힌트는 <a href="https://github.com/RicoSuter/NSwag">NSwag</a>라는 도구를 사용하여 생성됩니다.</p>
</blockquote>
<p>결과는 두 개의 동일한 <code>enums</code>을 포함합니다. 이 문제를 해결하려면 데코레이터 <code>enum</code> 속성과 함께 <code>enumName</code>를 통과하십시오.</p>
<pre data-lang="typescript"><code>export class CatDetail {
  @ApiProperty({ enum: CatBreed, enumName: 'CatBreed' })
  breed: CatBreed;
}</code></pre>
<p><code>enumName</code> 속성은 <code>@nestjs/swagger</code> 턴 <code>CatBreed</code> 자신의 <code>schema</code>, 이는 <code>CatBreed</code> 텀 재사용 할 수 있습니다. 사양은 다음과 같습니다.</p>
<pre data-lang="yaml"><code>CatDetail:
  type: 'object'
  properties:
    ...
    - breed:
        schema:
          $ref: '#/components/schemas/CatBreed'
CatBreed:
  type: string
  enum:
    - Persian
    - Tabby
    - Siamese</code></pre>
<blockquote>
<p><code>@ApiQuery()</code> 및 <code>@ApiParam()</code> 데코레이터는 <code>enumName</code>를 <code>enum</code>와 함께 받아들입니다.</p>
</blockquote>
<h2 id="property-value-examples">속성 값 예제</h2>
<p>속성에 대한 단일 <code>example</code>을 설정하려면 <code>example</code> 키를 사용합니다.</p>
<pre data-lang="typescript"><code>@ApiProperty({
  example: 'persian',
})
breed: string;</code></pre>
<p>여러 <code>examples</code>을 제공하려면 <code>examples</code> 키를 사용하며 객체를 다음과 같이 구성합니다.</p>
<pre data-lang="typescript"><code>@ApiProperty({
  examples: {
    Persian: { value: 'persian' },
    Tabby: { value: 'tabby' },
    Siamese: { value: 'siamese' },
    'Scottish Fold': { value: 'scottish_fold' },
  },
})
breed: string;</code></pre>
<h2 id="raw-definitions">Raw 정의</h2>
<p>특정 경우에, deeply 배열 또는 모조와 같은, 당신은 수동으로 당신의 유형을 정의할 필요가 있을지도 모릅니다:</p>
<pre data-lang="typescript"><code>@ApiProperty({
  type: 'array',
  items: {
    type: 'array',
    items: {
      type: 'number',
    },
  },
})
coords: number[][];</code></pre>
<p>또한 raw object schemas를 지정할 수 있습니다.</p>
<pre data-lang="typescript"><code>@ApiProperty({
  type: 'object',
  properties: {
    name: {
      type: 'string',
      example: 'Error'
    },
    status: {
      type: 'number',
      example: 400
    }
  },
  required: ['name', 'status']
})
rawDefinition: Record&lt;string, any&gt;;</code></pre>
<p>수동으로 컨트롤러 클래스의 입력/출력 내용을 정의하려면 <code>schema</code> 속성을 사용합니다.</p>
<pre data-lang="typescript"><code>@ApiBody({
  schema: {
    type: 'array',
    items: {
      type: 'array',
      items: {
        type: 'number',
      },
    },
  },
})
async create(@Body() coords: number[][]) {}</code></pre>
<h2 id="extra-models">추가 모델</h2>
<p>컨트롤러가 직접 참조하지 않는 추가 모델을 정의하려면 Swagger 모듈은 <code>@ApiExtraModels()</code> 데코레이터를 사용하여 검사해야 합니다.</p>
<pre data-lang="typescript"><code>@ApiExtraModels(ExtraModel)
export class CreateCatDto {}</code></pre>
<blockquote>
<p><strong>Hint</strong> 당신은 특정 모델 클래스에 대해 <code>@ApiExtraModels()</code>을 한 번 사용해야 합니다.</p>
</blockquote>
<p>또는 <code>extraModels</code> 속성을 <code>SwaggerModule.createDocument()</code> 메소드에 옵션 객체를 전달합니다.</p>
<pre data-lang="typescript"><code>const documentFactory = () =&gt;
  SwaggerModule.createDocument(app, options, {
    extraModels: [ExtraModel],
  });</code></pre>
<p>참고 (<code>$ref</code>)를 모델에 얻으려면 <code>getSchemaPath(ExtraModel)</code> 함수를 사용하십시오.</p>
<pre data-lang="typescript"><code>'application/vnd.api+json': {
   schema: { $ref: getSchemaPath(ExtraModel) },
},</code></pre>
<h2 id="oneof-anyof-allof">oneOf, anyOf, allOf</h2>
<p>스키마를 결합하려면 <code>oneOf</code>, <code>anyOf</code> 또는 <code>allOf</code> 키워드를 사용하십시오 (<code>oneOf</code>, <code>anyOf</code>, <code>allOf</code>, Swagger 문서에 포함되지 않음) : <a href="https://swagger.io/docs/specification/data-models/oneof-anyof-allof-not/">↗ oneOf, anyOf, allOf, not</a></p>
<pre data-lang="typescript"><code>@ApiProperty({
  oneOf: [
    { $ref: getSchemaPath(Cat) },
    { $ref: getSchemaPath(Dog) },
  ],
})
pet: Cat | Dog;</code></pre>
<p>polymorphic array (i.e., 여러 스키마를 겪는 배열)을 정의하려면, 손으로 입력을 정의하기 위해 원시 정의 (위 참조)를 사용합니다.</p>
<pre data-lang="typescript"><code>type Pet = Cat | Dog;

@ApiProperty({
  type: 'array',
  items: {
    oneOf: [
      { $ref: getSchemaPath(Cat) },
      { $ref: getSchemaPath(Dog) },
    ],
  },
})
pets: Pet[];</code></pre>
<blockquote>
<p><code>getSchemaPath()</code> 함수는 <code>@nestjs/swagger</code>에서 가져온다.</p>
</blockquote>
<p><code>Cat</code>과 <code>Dog</code> 모두 <code>@ApiExtraModels()</code> 데코레이터 (클래스 레벨에서)와 여분 모델로 정의해야 합니다.</p>
<h2 id="schema-name-and-description">Schema 이름과 설명</h2>
<p>생성 된 스키마의 이름은 원래 모델 클래스의 이름을 기반으로 (예를 들어, <code>CreateCatDto</code> 모델은 <code>CreateCatDto</code> 스키마를 생성합니다). schema 이름을 변경하려면 <code>@ApiSchema()</code> 데코레이터를 사용하십시오.</p>
<pre data-lang="typescript"><code>@ApiSchema({ name: 'CreateCatRequest' })
class CreateCatDto {}</code></pre>
<p>위의 모델은 <code>CreateCatRequest</code> 스키마로 번역됩니다.</p>
<p>기본적으로 생성 된 스키마는 <code>description</code>이 없습니다. 하나를 추가하려면 <code>description</code> 속성을 사용하십시오.</p>
<pre data-lang="typescript"><code>@ApiSchema({ description: 'Description of the CreateCatDto schema' })
class CreateCatDto {}</code></pre>
<p>설명은 스키마에 포함 된 것입니다 :</p>
<pre data-lang="yaml"><code>schemas:
  CreateCatDto:
    type: object
    description: Description of the CreateCatDto schema</code></pre>
<p><code>@ApiSchema()</code>은 스키마에 전체 (<code>@nestjs/swagger</code> 12.1.3 이상)에 적용하는 키워드를 가지고 있습니다 : <code>title</code>, <code>deprecated</code>, <code>example</code>, <code>examples</code>, <code>externalDocs</code>, <code>xml</code>, <code>discriminator</code>, <code>readOnly</code>, <code>writeOnly</code>, <code>nullable</code>, <code>additionalProperties</code>, <code>patternProperties</code>, <code>minProperties</code> 및 <code>maxProperties</code>. 그들은 생성 된 스키마로 복사됩니다. <code>example</code>의 경우, <code>deprecated</code>로 모델을 표시하고, 그 것을 선언 한 것 이상의 속성을 허용하지 말하려면 :</p>
<pre data-lang="typescript"><code>@ApiSchema({ deprecated: true, additionalProperties: false })
class LegacyCatDto {
  @ApiProperty()
  name: string;
}</code></pre>
<p>생성 된 스키마는 다음 키워드를 모두 수행합니다.</p>
<pre data-lang="yaml"><code>schemas:
  LegacyCatDto:
    type: object
    properties:
      name:
        type: string
    deprecated: true
    additionalProperties: false
    required:
      - name</code></pre>
`,
  en: `<p>The <code>SwaggerModule</code> searches for all <code>@Body()</code>, <code>@Query()</code>, <code>@Param()</code>, and <code>@Headers()</code> decorators in route handlers to generate the API document. It also uses reflection to create the corresponding model definitions. Consider the following code:</p>
<pre data-lang="typescript"><code>@Post()
async create(@Body() createCatDto: CreateCatDto) {
  this.catsService.create(createCatDto);
}</code></pre>
<blockquote>
<p><strong>Hint</strong> To set the body definition explicitly, use the <code>@ApiBody()</code> decorator (imported from the <code>@nestjs/swagger</code> package).</p>
</blockquote>
<p>Based on the <code>CreateCatDto</code>, Swagger UI shows the following model definition:</p>
<figure><img alt="Types and Parameters" loading="lazy" src="assets/swagger-dto.png"/></figure>
<p>The definition is empty, even though the class declares a few properties. To make the class properties visible to the <code>SwaggerModule</code>, either annotate them with the <code>@ApiProperty()</code> decorator or use the <a href="#/openapi/cli-plugin">CLI plugin</a>, which does this automatically:</p>
<pre data-lang="typescript"><code>import { ApiProperty } from '@nestjs/swagger';

export class CreateCatDto {
  @ApiProperty()
  name: string;

  @ApiProperty()
  age: number;

  @ApiProperty()
  breed: string;
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Instead of manually annotating each property, consider using the <a href="#/openapi/cli-plugin">Swagger plugin</a>, which adds these annotations for you.</p>
</blockquote>
<p>Open the browser and verify the generated <code>CreateCatDto</code> model:</p>
<figure><img alt="Types and Parameters" loading="lazy" src="assets/swagger-dto2.png"/></figure>
<p>The <code>@ApiProperty()</code> decorator also lets you set various <a href="https://swagger.io/specification/#schemaObject">Schema Object</a> properties:</p>
<pre data-lang="typescript"><code>@ApiProperty({
  description: 'The age of a cat',
  minimum: 1,
  default: 1,
})
age: number;</code></pre>
<blockquote>
<p><strong>Hint</strong> Instead of explicitly typing <code>{{"@ApiProperty({ required: false })"}}</code>, you can use the <code>@ApiPropertyOptional()</code> shorthand decorator.</p>
</blockquote>
<p>To set the type of the property explicitly, use the <code>type</code> key:</p>
<pre data-lang="typescript"><code>@ApiProperty({
  type: Number,
})
age: number;</code></pre>
<h2 id="arrays">Arrays</h2>
<p>When the property is an array, you must indicate the array type manually, as shown below:</p>
<pre data-lang="typescript"><code>@ApiProperty({ type: [String] })
names: string[];</code></pre>
<blockquote>
<p><strong>Hint</strong> Consider using the <a href="#/openapi/cli-plugin">Swagger plugin</a>, which detects arrays automatically.</p>
</blockquote>
<p>Either pass the type as the first element of an array (as shown above) or set the <code>isArray</code> property to <code>true</code>.</p>
<h2 id="circular-dependencies">Circular dependencies</h2>
<p>When you have circular dependencies between classes, use a lazy function to provide the <code>SwaggerModule</code> with type information:</p>
<pre data-lang="typescript"><code>@ApiProperty({ type: () =&gt; Node })
node: Node;</code></pre>
<blockquote>
<p><strong>Hint</strong> Consider using the <a href="#/openapi/cli-plugin">Swagger plugin</a>, which detects circular dependencies automatically.</p>
</blockquote>
<h2 id="generics-and-interfaces">Generics and interfaces</h2>
<p>TypeScript doesn't store metadata about generics or interfaces, so when you use them in your DTOs, the <code>SwaggerModule</code> may not be able to generate model definitions correctly at runtime. For instance, the Swagger module can't correctly inspect the following code:</p>
<pre data-lang="typescript"><code>createBulk(@Body() usersDto: CreateUserDto[])</code></pre>
<p>To overcome this limitation, set the type explicitly:</p>
<pre data-lang="typescript"><code>@ApiBody({ type: [CreateUserDto] })
createBulk(@Body() usersDto: CreateUserDto[])</code></pre>
<h2 id="enums">Enums</h2>
<p>To identify an <code>enum</code>, set the <code>enum</code> property of <code>@ApiProperty()</code> to an array of values:</p>
<pre data-lang="typescript"><code>@ApiProperty({ enum: ['Admin', 'Moderator', 'User']})
role: UserRole;</code></pre>
<p>Alternatively, define an actual TypeScript enum as follows:</p>
<pre data-lang="typescript"><code>export enum UserRole {
  Admin = 'Admin',
  Moderator = 'Moderator',
  User = 'User',
}</code></pre>
<p>You can then use the enum directly with the <code>@Query()</code> parameter decorator, in combination with the <code>@ApiQuery()</code> decorator:</p>
<pre data-lang="typescript"><code>@ApiQuery({ name: 'role', enum: UserRole })
async filterByRole(@Query('role') role: UserRole = UserRole.User) {}</code></pre>
<figure><img alt="Types and Parameters" loading="lazy" src="assets/enum_query.gif"/></figure>
<p>With <code>isArray</code> set to <code>true</code>, the <code>enum</code> values can be selected in a <strong>multi-select</strong>:</p>
<figure><img alt="Types and Parameters" loading="lazy" src="assets/enum_query_array.gif"/></figure>
<h2 id="enums-schema">Enums schema</h2>
<p>By default, the <code>enum</code> property adds a raw <a href="https://swagger.io/docs/specification/data-models/enums/">enum</a> definition to the <code>parameter</code>:</p>
<pre data-lang="yaml"><code>- breed:
    type: 'string'
    enum:
      - Persian
      - Tabby
      - Siamese</code></pre>
<p>This specification works for most cases. However, if you use a tool that takes the specification as <strong>input</strong> and generates <strong>client-side</strong> code, the generated code may contain duplicated <code>enums</code>. Consider the following code snippet:</p>
<pre data-lang="typescript"><code>// generated client-side code
export class CatDetail {
  breed: CatDetailEnum;
}

export class CatInformation {
  breed: CatInformationEnum;
}

export enum CatDetailEnum {
  Persian = 'Persian',
  Tabby = 'Tabby',
  Siamese = 'Siamese',
}

export enum CatInformationEnum {
  Persian = 'Persian',
  Tabby = 'Tabby',
  Siamese = 'Siamese',
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The above snippet is generated using a tool called <a href="https://github.com/RicoSuter/NSwag">NSwag</a>.</p>
</blockquote>
<p>The result contains two identical <code>enums</code>. To address this issue, pass an <code>enumName</code> along with the <code>enum</code> property in your decorator:</p>
<pre data-lang="typescript"><code>export class CatDetail {
  @ApiProperty({ enum: CatBreed, enumName: 'CatBreed' })
  breed: CatBreed;
}</code></pre>
<p>The <code>enumName</code> property makes <code>@nestjs/swagger</code> turn <code>CatBreed</code> into its own <code>schema</code>, which makes the <code>CatBreed</code> enum reusable. The specification looks like the following:</p>
<pre data-lang="yaml"><code>CatDetail:
  type: 'object'
  properties:
    ...
    - breed:
        schema:
          $ref: '#/components/schemas/CatBreed'
CatBreed:
  type: string
  enum:
    - Persian
    - Tabby
    - Siamese</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>@ApiQuery()</code> and <code>@ApiParam()</code> decorators also accept <code>enumName</code> alongside <code>enum</code>.</p>
</blockquote>
<h2 id="property-value-examples">Property value examples</h2>
<p>To set a single example for a property, use the <code>example</code> key:</p>
<pre data-lang="typescript"><code>@ApiProperty({
  example: 'persian',
})
breed: string;</code></pre>
<p>To provide multiple examples, use the <code>examples</code> key and pass an object structured like this:</p>
<pre data-lang="typescript"><code>@ApiProperty({
  examples: {
    Persian: { value: 'persian' },
    Tabby: { value: 'tabby' },
    Siamese: { value: 'siamese' },
    'Scottish Fold': { value: 'scottish_fold' },
  },
})
breed: string;</code></pre>
<h2 id="raw-definitions">Raw definitions</h2>
<p>In certain cases, such as deeply nested arrays or matrices, you may need to define your type manually:</p>
<pre data-lang="typescript"><code>@ApiProperty({
  type: 'array',
  items: {
    type: 'array',
    items: {
      type: 'number',
    },
  },
})
coords: number[][];</code></pre>
<p>You can also specify raw object schemas:</p>
<pre data-lang="typescript"><code>@ApiProperty({
  type: 'object',
  properties: {
    name: {
      type: 'string',
      example: 'Error'
    },
    status: {
      type: 'number',
      example: 400
    }
  },
  required: ['name', 'status']
})
rawDefinition: Record&lt;string, any&gt;;</code></pre>
<p>To manually define input/output content in controller classes, use the <code>schema</code> property:</p>
<pre data-lang="typescript"><code>@ApiBody({
  schema: {
    type: 'array',
    items: {
      type: 'array',
      items: {
        type: 'number',
      },
    },
  },
})
async create(@Body() coords: number[][]) {}</code></pre>
<h2 id="extra-models">Extra models</h2>
<p>To define additional models that your controllers don't reference directly but the Swagger module should inspect, use the <code>@ApiExtraModels()</code> decorator:</p>
<pre data-lang="typescript"><code>@ApiExtraModels(ExtraModel)
export class CreateCatDto {}</code></pre>
<blockquote>
<p><strong>Hint</strong> You only need to use <code>@ApiExtraModels()</code> once for a specific model class.</p>
</blockquote>
<p>Alternatively, pass an options object with the <code>extraModels</code> property to the <code>SwaggerModule.createDocument()</code> method:</p>
<pre data-lang="typescript"><code>const documentFactory = () =&gt;
  SwaggerModule.createDocument(app, options, {
    extraModels: [ExtraModel],
  });</code></pre>
<p>To get a reference (<code>$ref</code>) to your model, use the <code>getSchemaPath(ExtraModel)</code> function:</p>
<pre data-lang="typescript"><code>'application/vnd.api+json': {
   schema: { $ref: getSchemaPath(ExtraModel) },
},</code></pre>
<h2 id="oneof-anyof-allof">oneOf, anyOf, allOf</h2>
<p>To combine schemas, use the <code>oneOf</code>, <code>anyOf</code>, or <code>allOf</code> keywords (see <a href="https://swagger.io/docs/specification/data-models/oneof-anyof-allof-not/">oneOf, anyOf, allOf, not</a> in the Swagger documentation):</p>
<pre data-lang="typescript"><code>@ApiProperty({
  oneOf: [
    { $ref: getSchemaPath(Cat) },
    { $ref: getSchemaPath(Dog) },
  ],
})
pet: Cat | Dog;</code></pre>
<p>To define a polymorphic array (i.e., an array whose members span multiple schemas), use a raw definition (see above) to define your type by hand:</p>
<pre data-lang="typescript"><code>type Pet = Cat | Dog;

@ApiProperty({
  type: 'array',
  items: {
    oneOf: [
      { $ref: getSchemaPath(Cat) },
      { $ref: getSchemaPath(Dog) },
    ],
  },
})
pets: Pet[];</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>getSchemaPath()</code> function is imported from <code>@nestjs/swagger</code>.</p>
</blockquote>
<p>Both <code>Cat</code> and <code>Dog</code> must be defined as extra models with the <code>@ApiExtraModels()</code> decorator (at the class level).</p>
<h2 id="schema-name-and-description">Schema name and description</h2>
<p>The name of the generated schema is based on the name of the original model class (for example, the <code>CreateCatDto</code> model generates a <code>CreateCatDto</code> schema). To change the schema name, use the <code>@ApiSchema()</code> decorator:</p>
<pre data-lang="typescript"><code>@ApiSchema({ name: 'CreateCatRequest' })
class CreateCatDto {}</code></pre>
<p>The model above is translated into the <code>CreateCatRequest</code> schema.</p>
<p>By default, the generated schema has no description. To add one, use the <code>description</code> attribute:</p>
<pre data-lang="typescript"><code>@ApiSchema({ description: 'Description of the CreateCatDto schema' })
class CreateCatDto {}</code></pre>
<p>The description is then included in the schema:</p>
<pre data-lang="yaml"><code>schemas:
  CreateCatDto:
    type: object
    description: Description of the CreateCatDto schema</code></pre>
<p><code>@ApiSchema()</code> also takes the keywords that apply to a schema as a whole (in <code>@nestjs/swagger</code> 12.1.3 and later): <code>title</code>, <code>deprecated</code>, <code>example</code>, <code>examples</code>, <code>externalDocs</code>, <code>xml</code>, <code>discriminator</code>, <code>readOnly</code>, <code>writeOnly</code>, <code>nullable</code>, <code>additionalProperties</code>, <code>patternProperties</code>, <code>minProperties</code> and <code>maxProperties</code>. They are copied into the generated schema as they are. For example, to mark a model as deprecated, and to say that it accepts no properties beyond the ones it declares:</p>
<pre data-lang="typescript"><code>@ApiSchema({ deprecated: true, additionalProperties: false })
class LegacyCatDto {
  @ApiProperty()
  name: string;
}</code></pre>
<p>The generated schema then carries both keywords:</p>
<pre data-lang="yaml"><code>schemas:
  LegacyCatDto:
    type: object
    properties:
      name:
        type: string
    deprecated: true
    additionalProperties: false
    required:
      - name</code></pre>
`
})
