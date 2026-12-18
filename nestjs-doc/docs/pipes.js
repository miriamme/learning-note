registerDocument("/pipes", {
  ko: `<p>파이프는 <code>@Injectable()</code> 데코레이터를 붙이고 <code>PipeTransform</code> 인터페이스를 구현한 클래스입니다.</p>
<figure>
<img alt="Pipes" class="illustrative-image" loading="lazy" src="assets/Pipe_1.png"/>
</figure>
<p>파이프는 주로 두 가지 용도로 사용합니다.</p>
<ul>
<li>변환 — 문자열을 정수로 바꾸는 등 입력 데이터를 원하는 형태로 변환합니다.</li>
<li>검증 — 입력 데이터가 유효하면 그대로 전달하고 잘못되었으면 예외를 던집니다.</li>
</ul>
<p>두 경우 모두 파이프는 컨트롤러의 라우트 핸들러에 전달되는 인수를 처리합니다. Nest는 메서드를 호출하기 직전에 파이프를 실행합니다. 파이프가 인수를 받아 변환 또는 검증을 마친 후 처리한 인수로 라우트 핸들러를 호출합니다. <a href="#/controllers#route-parameters">↗ controller route handler</a></p>
<p>별도 설정 없이 사용할 수 있는 내장 파이프가 있으며 직접 만들 수도 있습니다. 이 장에서는 내장 파이프를 핸들러에 연결하는 방법을 살펴보고 사용자 정의 파이프를 처음부터 구현합니다.</p>
<blockquote>
<p><strong>Hint</strong> Pipes는 예외 영역 내에서 실행됩니다. 파이프에 의해 예외가 처리됩니다 예외 층 (세계 <a href="#/exception-filters">예외 필터</a> 및 현재 상황에 적용되는 예외 필터). 파이프가 예외를 던질 때, 라우트 핸들러가 실행되지 않습니다. 이 파이프는 외부 소스에서 애플리케이션을 입력하는 권장된 장소를 만듭니다., 시스템 경계.</p>
</blockquote>
<h2 id="built-in-pipes">내장 파이프</h2>
<p>Nest는 상자에서, 전부 <code>@nestjs/common</code> 포장에서 내보내기된 뒤에 오는 관을 제공합니다:</p>
<ul>
<li><code>ValidationPipe</code></li>
<li><code>StandardSchemaValidationPipe</code></li>
<li><code>ParseIntPipe</code></li>
<li><code>ParseFloatPipe</code></li>
<li><code>ParseBoolPipe</code></li>
<li><code>ParseArrayPipe</code></li>
<li><code>ParseUUIDPipe</code></li>
<li><code>ParseEnumPipe</code></li>
<li><code>DefaultValuePipe</code></li>
<li><code>ParseFilePipe</code></li>
<li><code>ParseDatePipe</code></li>
</ul>
<p><code>ParseIntPipe</code>로 시작합시다. 변환의 예입니다. 이 파이프는 라우트 핸들러 매개 변수가 JavaScript 정수로 변환되거나 변환이 실패하면 예외를 던집니다. 이 장에서, 우리는 <code>ParseIntPipe</code>의 간단한 사용자 정의 구현을 구축 할 것입니다. 아래 기술은 다른 내장 변환 파이프 (<code>ParseBoolPipe</code>, <code>ParseFloatPipe</code>, <code>ParseEnumPipe</code>, <code>ParseArrayPipe</code>, <code>ParseDatePipe</code> 및 <code>ParseUUIDPipe</code>)에 적용되며, 이 장은 <code>Parse*</code> 파이프로 공동으로 나타납니다.</p>
<h2 id="binding-pipes">Binding 파이프</h2>
<p>파이프를 사용하려면 파이프 클래스의 인스턴스를 적절한 컨텍스트로 바인딩합니다. <code>ParseIntPipe</code> 예제에서 특정 라우트 핸들러 방법을 가진 파이프를 연결하고 메소드가 호출되기 전에 실행해야 합니다. 다음 구성은 이것을 수행합니다. 우리는 방법 매개 변수 레벨에서 파이프를 바인딩하는 것과 같습니다.</p>
<pre data-lang="typescript"><code>@Get(':id')
async findOne(@Param('id', ParseIntPipe) id: number) {
  return this.catsService.findOne(id);
}</code></pre>
<p><code>findOne()</code>에 의해 수신 한 매개 변수 중 하나는 숫자 (<code>this.catsService.findOne()</code> 기대) 또는 예외는 라우트 핸들러가 호출되기 전에 던집니다.</p>
<p>예를 들어, 루트를 다음과 같이 suppose합니다.</p>
<pre data-lang="bash"><code>GET localhost:3000/abc</code></pre>
<p>Nest는 다음과 같은 응답을 생산하는 예외를 던졌습니다.</p>
<pre data-lang="json"><code>{
  "statusCode": 400,
  "message": "Validation failed (numeric string is expected)",
  "error": "Bad Request"
}</code></pre>
<p>예외는 <code>findOne()</code> 메소드의 체를 실행에서 방지합니다.</p>
<p>위의 예에서, 우리는 클래스를 통과 (<code>ParseIntPipe</code>), 인스턴스가 아닙니다. 이 프레임워크에 대한 즉각적인 변화를 떠나며 의존성 주입을 가능하게합니다. 가드 및 예외 필터와 마찬가지로, 대신 옵션 통과에 내장 파이프의 행동을 사용자 정의 할 때 유용합니다 인 장소 인스턴스를 통과 할 수 있습니다.</p>
<pre data-lang="typescript"><code>@Get(':id')
async findOne(
  @Param('id', new ParseIntPipe({ errorHttpStatusCode: HttpStatus.NOT_ACCEPTABLE }))
  id: number,
) {
  return this.catsService.findOne(id);
}</code></pre>
<p>다른 변환 파이프 (파스* 파이프 모두)는 동일한 방식으로 경계됩니다. 그들은 경로 매개 변수, 쿼리 문자열 매개 변수 및 요청 신체 값과 함께 작동합니다.</p>
<p>예를 들어, 쿼리 문자열 매개 변수와 함께:</p>
<pre data-lang="typescript"><code>@Get()
async findOne(@Query('id', ParseIntPipe) id: number) {
  return this.catsService.findOne(id);
}</code></pre>
<p>다음 예제는 문자열 매개 변수가 UUID임을 확인하기 위해 <code>ParseUUIDPipe</code>을 사용합니다.</p>
<pre data-lang="typescript"><code>@Get(':uuid')
async findOne(@Param('uuid', new ParseUUIDPipe()) uuid: string) {
  return this.catsService.findOne(uuid);
}</code></pre>
<pre data-lang="javascript"><code>@Get(':uuid')
@Bind(Param('uuid', new ParseUUIDPipe()))
async findOne(uuid) {
  return this.catsService.findOne(uuid);
}</code></pre>
<blockquote>
<p>기본적으로 <strong>Hint</strong>, <code>ParseUUIDPipe</code>는 모든 버전의 UUID를 허용합니다 (버전 1에서 8, Nil, Max UUIDs를 통해). 특정 버전이 필요한 경우, 버전 옵션을 통과하십시오 (<code>'1'</code>, <code>'2'</code>, <code>'3'</code>, <code>'4'</code>, <code>'5'</code>, <code>'6'</code>, <code>'7'</code>, 또는 <code>'8'</code>). NestJS v12.1.2부터 버전 옵션은 숫자(예: <code>7</code>)과 같은 버전을 사용할 수 있으며, 버전이 나올 때 같은 모든 버전을 사용할 수 있습니다. <code>UUIDVersion</code> 타입은 이러한 값을 설명하고 <code>@nestjs/common</code>에서 내보내기됩니다.</p>
</blockquote>
<p>묶는 유효 관은 약간 다르게 작동합니다; 우리는 이 장에서 그것을 나중에 덮습니다.</p>
<blockquote>
<p><strong>Hint</strong>는 검증 파이프의 광범위한 예에 대한 검증 기법을 참조하십시오. <a href="#/application/validation">↗ Validation techniques</a></p>
</blockquote>
<h2 id="custom-pipes">관례 관</h2>
<p>언급했듯이, 당신은 당신의 자신의 관을 건설할 수 있습니다. Nest는 견고한 내장 <code>ParseIntPipe</code> 및 <code>ValidationPipe</code> 구현을 제공하지만, 맞춤 파이프가 어떻게 구성되는지 볼 수 있도록 각 스크래치에서 간단한 버전을 구축 할 수 있습니다.</p>
<p><code>ValidationPipe</code>을 간단히 시작합니다. 처음에는 입력 값이 걸리며 정체 함수와 같은 비결을 반환합니다.</p>
<pre data-lang='typescript title="validation.pipe.ts"'><code>import { PipeTransform, Injectable, ArgumentMetadata } from '@nestjs/common';

@Injectable()
export class ValidationPipe implements PipeTransform {
  transform(value: any, metadata: ArgumentMetadata) {
    return value;
  }
}</code></pre>
<pre data-lang='javascript title="validation.pipe.js"'><code>import { Injectable } from '@nestjs/common';

@Injectable()
export class ValidationPipe {
  transform(value, metadata) {
    return value;
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>PipeTransform&lt;T, R&gt;</code>은 모든 파이프가 구현되어야하는 일반적인 인터페이스입니다. <code>T</code>는 입력 <code>value</code>의 유형을 나타냅니다. <code>R</code>는 <code>transform()</code> 방법의 반환 유형을 나타냅니다.</p>
</blockquote>
<p>모든 파이프는 <code>PipeTransform</code> 인터페이스 계약을 충족하는 <code>transform()</code> 방법을 구현해야 합니다. 이 방법은 두 가지 매개 변수가 있습니다.</p>
<ul>
<li><code>value</code></li>
<li><code>metadata</code></li>
</ul>
<p><code>value</code> 매개변수는 현재 처리되는 메소드 인자입니다 (경로를 handler가 수신하는 경우), <code>metadata</code>는 인수의 <code>metadata</code>입니다. <code>metadata</code> 객체는 다음과 같은 속성을 가지고 있습니다.</p>
<pre data-lang="typescript"><code>export interface ArgumentMetadata {
  type: 'body' | 'query' | 'param' | 'custom';
  metatype?: Type&lt;unknown&gt;;
  data?: string;
  schema?: StandardSchemaV1;
}</code></pre>
<p>이 속성은 처리되는 인수를 설명합니다.</p>
<table>
<tr>
<td>
<code>type</code>
</td>
<td>인수가 신체 (<code>@Body()</code>), 쿼리 (<code>@Query()</code>), 파라m (<code>@Param()</code>) 또는 사용자 정의 매개 변수 (<a href="">사용자 정의 데코레이터</a> 참조)인지 나타냅니다.</td>
</tr>
<tr>
<td>
<code>metatype</code>
</td>
<td>인수의 메타 유형, 예를 들어, <code>String</code>. 값은 <code>undefined</code>입니다. 핸들러 서명 또는 사용 vanilla JavaScript의 유형 선언을 omit 경우.</td>
</tr>
<tr>
<td>
<code>data</code>
</td>
<td>문자열은 데코레이터로 전달, 예를 들어, <code>@Body('string')</code>. 그것은 <code>@Body()</code>에서 데코레이터로 문자열을 전달하지 않는 경우 <code>undefined</code>입니다.</td>
</tr>
<tr>
<td>
<code>schema</code>
</td>
<td><code>@Body({ schema })</code> 또는 <code>@Param('id', { schema })</code>와 같은 매개 변수 데코레이터를 통해 첨부 된 표준 슈마 호환 스키마. 스키마가 붙어 있지 않는 경우 <code>undefined</code>입니다.</td>
</tr>
</table>
<blockquote>
<p>경고 TypeScript 인터페이스는 투과 중에 사라집니다. 메소드 매개변수의 유형이 클래스 대신 인터페이스로 선언되면 <code>metatype</code> 값은 <code>Object</code>입니다.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> <code>StandardSchemaValidationPipe</code>은 <code>schema</code> 필드를 사용하여 표준 Schema 호환 라이브러리와 인수를 검증합니다. <code>schema</code>가 변하지 않고도 Arguments.</p>
</blockquote>
<h2 id="schema-based-validation">Schema 기반 검증</h2>
<blockquote>
<p><strong>Hint</strong> 다음 섹션은 파이프 작업을 수행하는 방법을 보여주는 스크래치에서 검증 파이프를 구축합니다. 생산에 있는 <code>schema</code> 근거한 검증을 위해, 대신에 붙박이 <code>StandardSchemaValidationPipe</code>를 사용하십시오. Zod, Valibot, ArkType 및 기타 표준 Schema 호환 라이브러리와 함께 작동하며 <code>@Body()</code> 및 <code>@Param()</code>와 같은 매개 변수 데코레이터의 스키마 옵션을 통해 첨부 한 스키마를 읽습니다. 자세한 내용은 <a href="#/application/validation#schema-based-validation">Schema 기반 검증</a>을 참조하십시오. <a href="https://standardschema.dev/">↗ Standard Schema</a></p>
</blockquote>
<p>우리의 검증 파이프를 더 유용하게 만들 수 있습니다. <code>create()</code> 방법 <code>CatsController</code>를 고려하십시오. 우리는 POST 바디 오브젝트가 서비스 방법을 실행하기 전에 유효합니다.</p>
<pre data-lang="typescript"><code>@Post()
async create(@Body() createCatDto: CreateCatDto) {
  this.catsService.create(createCatDto);
}</code></pre>
<pre data-lang="javascript"><code>@Post()
async create(@Body() createCatDto) {
  this.catsService.create(createCatDto);
}</code></pre>
<p><code>createCatDto</code> 몸 모수는 유형 <code>CreateCatDto</code>의 입니다:</p>
<pre data-lang='typescript title="create-cat.dto.ts"'><code>export class CreateCatDto {
  name: string;
  age: number;
  breed: string;
}</code></pre>
<p><code>create()</code> 메소드에 대한 모든 요청은 유효 체를 포함해야하므로 <code>createCatDto</code> 객체의 3 구성원을 유효해야 합니다. 우리는 라우트 핸들러 내부에 이것을 할 수 있지만, 단일 책임 원칙 (SRP)을 깰 것입니다.</p>
<p>또 다른 접근법은 검증자 클래스를 만들고 작업을 삭제하는 것입니다. 단점은 우리가 각 방법의 시작 부분에 검증자를 호출하는 것을 기억해야한다는 것입니다.</p>
<p>유효한 미들웨어는 무엇인가요? 이것은 작동 할 수 있지만 애플리케이션에서 모든 상황에 사용할 수 있는 일반적인 미들웨어를 만들 수 없습니다. Middleware는 handler를 포함하여 <strong>실행 컨텍스트</strong>의 인식이며, 그 매개 변수는 호출됩니다.</p>
<p>파이프는 정확히이 사용 사례를 위해 설계되어 있으므로 우리의 검증 파이프를 정제합니다.</p>
<h2 id="object-schema-validation">Object schema 검증</h2>
<p>깨끗한 물체를 검증하는 몇 가지 방법이 있습니다. <a href="https://en.wikipedia.org/wiki/Don%27t_repeat_yourself">DRY</a> 방법. 일반적인 방법은 우리가 여기에 사용하는 schema 기반 검증입니다.</p>
<p><a href="https://zod.dev/">Zod</a> 라이브러리는 읽기 쉬운 API로 스키마를 정의할 수 있습니다. Zod 스키마를 사용하는 검증관을 구축합시다.</p>
<p>필요한 패키지를 설치하여 시작:</p>
<pre data-lang="bash"><code>$ npm install --save zod</code></pre>
<p>아래 클래스는 스키마를 구성 요소로 가져가서 <code>schema.parse()</code>을 호출합니다. 즉, 스키마에 대한 들어오는 인수를 검증합니다.</p>
<p>이전에는 유효성 검사관은 값을 반환하거나 예외를 던집니다. 이 파이프는 schema에 의해 파싱 된 값을 반환하거나 유효성 검사가 실패하면 <code>BadRequestException</code>을 던집니다.</p>
<p>다음 섹션에서는 <code>@UsePipes()</code> 데코레이터를 사용하여 주어진 라우트 핸들러에 적합한 스키마를 공급하는 방법을 보여줍니다. 이것은 우리가 할 것을 설정하는 것인 contexts의 맞은편에 유효한 검증 관을 만듭니다.</p>
<pre data-lang="typescript"><code>import { PipeTransform, ArgumentMetadata, BadRequestException } from '@nestjs/common';
import { ZodType } from 'zod';

export class ZodValidationPipe implements PipeTransform {
  constructor(private schema: ZodType) {}

  transform(value: unknown, metadata: ArgumentMetadata) {
    try {
      const parsedValue = this.schema.parse(value);
      return parsedValue;
    } catch (error) {
      throw new BadRequestException('Validation failed');
    }
  }
}</code></pre>
<pre data-lang="javascript"><code>import { BadRequestException } from '@nestjs/common';

export class ZodValidationPipe {
  constructor(schema) {
    this.schema = schema;
  }

  transform(value, metadata) {
    try {
      const parsedValue = this.schema.parse(value);
      return parsedValue;
    } catch (error) {
      throw new BadRequestException('Validation failed');
    }
  }
}</code></pre>
<h2 id="binding-validation-pipes">Binding validation 파이프</h2>
<p>이어, 우리는 <code>ParseIntPipe</code>과 <code>Parse*</code> 파이프의 나머지와 같은 변형 파이프를 바인딩하는 방법을 보았습니다. 바인딩 검증 파이프는 동일하게 직선입니다.</p>
<p>이 경우, 우리는 방법 수준에 관을 묶고 싶습니다. 우리의 예에서 <code>ZodValidationPipe</code>을 사용하기 위해, 우리는 다음을 필요로합니다:</p>
<ol>
<li><code>ZodValidationPipe</code>의 인스턴스를 만듭니다.</li>
<li>컨텍스트 별 Zod schema를 파이프의 생성기로 전달</li>
<li>파이프를 방법로 묶습니다.</li>
</ol>
<p>다음은 Zod schema의 예입니다.</p>
<pre data-lang="typescript"><code>import { z } from 'zod';

export const createCatSchema = z.object({
  name: z.string(),
  age: z.number(),
  breed: z.string(),
});

export type CreateCatDto = z.infer&lt;typeof createCatSchema&gt;;</code></pre>
<p><code>@UsePipes()</code> 장식새김을 가진 관을 비스듬히십시오:</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@Post()
@UsePipes(new ZodValidationPipe(createCatSchema))
async create(@Body() createCatDto: CreateCatDto) {
  this.catsService.create(createCatDto);
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>@Post()
@Bind(Body())
@UsePipes(new ZodValidationPipe(createCatSchema))
async create(createCatDto) {
  this.catsService.create(createCatDto);
}</code></pre>
<blockquote>
<p><code>@UsePipes()</code> 데코레이터는 <code>@nestjs/common</code> 패키지에서 가져오기됩니다.</p>
</blockquote>
<p><code>ZodValidationPipe</code>을 특정 매개 변수에 바인딩할 수도 있습니다. 내장 파이프와 함께. 다음 예는 <code>id</code> 경로 매개 변수를 <code>ParseIntPipe</code> 및 <code>ZodValidationPipe</code>과 요청 체를 검증합니다.</p>
<pre data-lang="typescript"><code>@Put('/:id')
async update(
  @Param('id', ParseIntPipe) id: number,
  @Body(new ZodValidationPipe(createCatSchema)) body: CreateCatDto
): Promise&lt;void&gt; {
  this.catsService.update(id, body);
}</code></pre>
<blockquote>
<p><code>zod</code> 라이브러리는 <code>strictNullChecks</code> 컴파일러 옵션을 <code>tsconfig.json</code> 파일에서 활성화해야 합니다.</p>
</blockquote>
<h2 id="class-validator">클래스 검증기</h2>
<blockquote>
<p>이 섹션의 기술이 TypeScript를 필요로 하고 앱이 vanilla JavaScript에 기록된 경우 사용할 수 없습니다.</p>
</blockquote>
<p>검증 기법의 대안 구현을 나타냅니다.</p>
<p>Nest는 장식용 검증을 제공하는 <a href="https://github.com/typestack/class-validator">class-validator</a> 라이브러리와 잘 작동합니다. Nest의 파이프 기능으로 잘 장식하는 데 사용되는 검증 쌍은 파이프가 처리 된 인수의 <code>metatype</code>에 액세스했기 때문입니다. 우리가 시작하기 전에, 필요한 패키지를 설치하십시오:</p>
<pre data-lang="bash"><code>$ npm i --save class-validator class-transformer</code></pre>
<p>이 설치되면 <code>CreateCatDto</code> 클래스에 몇 가지 데코레이터를 추가합니다. 이 기술은 중요한 장점을 보여줍니다 : <code>CreateCatDto</code> 클래스는 POST 바디 오브젝트에 대한 진실의 단일 소스를 유지하므로 별도의 유효성 검사 클래스가 필요하지 않습니다.</p>
<pre data-lang='typescript title="create-cat.dto.ts"'><code>import { IsString, IsInt } from 'class-validator';

export class CreateCatDto {
  @IsString()
  name: string;

  @IsInt()
  age: number;

  @IsString()
  breed: string;
}</code></pre>
<blockquote>
<p><strong>Hint</strong>는 class-validator 문서에서 class-validator decorators에 대해 더 읽어봅니다. <a href="https://github.com/typestack/class-validator#usage">↗ class-validator documentation</a></p>
</blockquote>
<p>우리는 이제이 데코레이터를 사용하는 <code>ValidationPipe</code> 클래스를 만들 수 있습니다.</p>
<pre data-lang='typescript title="validation.pipe.ts"'><code>import { PipeTransform, Injectable, ArgumentMetadata, BadRequestException } from '@nestjs/common';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class ValidationPipe implements PipeTransform&lt;any&gt; {
  async transform(value: any, { metatype }: ArgumentMetadata) {
    if (!metatype || !this.toValidate(metatype)) {
      return value;
    }
    const object = plainToInstance(metatype, value);
    const errors = await validate(object);
    if (errors.length &gt; 0) {
      throw new BadRequestException('Validation failed');
    }
    return value;
  }

  private toValidate(metatype: Function): boolean {
    const types: Function[] = [String, Boolean, Number, Array, Object];
    return !types.includes(metatype);
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> 이 관은 의도적으로 기초입니다. 당신은 일반 검증 파이프를 직접 구축 할 필요가 없습니다 : Nest는이 섹션의 끝에 설명 된 상자에서 더 많은 <code>ValidationPipe</code>을 제공합니다.</p>
</blockquote>
<blockquote>
<p>상기 코드는 <a href="https://github.com/typestack/class-transformer">class-transformer</a> 라이브러리를 사용하여 클래스 유효성 라이브러리로 동일한 저자에 의해 만들어져 두 개의 작업을 잘 함께합니다.</p>
</blockquote>
<p>이 코드를 통해 가자. 먼저 <code>transform()</code> 방법은 <code>async</code>로 표시됩니다. Nest가 동시 및 비동기 파이프를 모두 지원하기 때문에 가능합니다. 우리는 일부 클래스 유효성 검사가 <code>async</code> (they return promises)가 될 수 있기 때문에이 방법을 <code>async</code>합니다. <a href="https://github.com/typestack/class-validator#custom-validation-classes">↗ can be async</a></p>
<p>다음, <code>ArgumentMetadata</code> 객체에서 <code>metatype</code> 필드를 추출하는 데 파괴를 사용합니다. 이것은 전체 <code>ArgumentMetadata</code>을 수신하고 <code>metatype</code> 변수를 분리 된 문에 할당하는 것이 짧습니다.</p>
<p>helper method <code>toValidate()</code>는 처리되는 인수가 기본 JavaScript 타입인 경우 유효성을 갖습니다. 기본 유형은 첨부 된 검증 데코레이터가 없으므로 그 사실을 검증하지 않습니다.</p>
<p>다음, 우리는 클래스 트랜스포머 함수 <code>plainToInstance()</code>을 사용하여 일반 JavaScript 인수 객체를 typed 객체로 변환하여 유효성을 적용할 수 있습니다. 이것은 네트워크 요청에 deserialized 할 때 들어오는 POST 몸 때문에 필요한, 어떤 유형 정보가 없습니다 (이것은 급행과 같은 underlying 플랫폼이, 일하는 방법 입니다). 클래스 유효성 검사기가 DTO 이전에 정의 된 검증 데코레이터에 의존하기 때문에, 우리는 평형 객체를 검증하는 것보다 장식 된 클래스의 인스턴스로 들어오는 몸을 변형시킵니다.</p>
<p>마지막으로, 이 검증 파이프이기 때문에, 그것은 값이 변경되지 않거나 예외를 던져.</p>
<p>마지막 단계는 <code>ValidationPipe</code>을 바인딩하는 것입니다. 파이프는 매개 변수로, 방법경로, 컨트롤러경로, 또는 글로벌경로가 될 수 있습니다. 이어, <code>@UsePipes()</code>의 방법 수준에서 Zod 기반 검증 파이프를 경계합니다. 아래 예에서, 우리는 파이프를 handler의 <code>@Body()</code> 데코레이터로 결합하여 POST 본체를 검증합니다.</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@Post()
async create(
  @Body(new ValidationPipe()) createCatDto: CreateCatDto,
) {
  this.catsService.create(createCatDto);
}</code></pre>
<p>Parameter-scoped 파이프는 유효성 논리가 1 매개 변수 만 우려 할 때 유용합니다.</p>
<h2 id="global-scoped-pipes">Global Ranged 파이프</h2>
<p><code>ValidationPipe</code>은 가능한 한 일반적인 것으로 설계되기 때문에 전체 애플리케이션에서 모든 라우트 핸들러에 적용 된 글로벌 스펙트럼 파이프로 가장 유용합니다.</p>
<pre data-lang='typescript title="main.ts"'><code>async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe());
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<blockquote>
<p><a href="#/faq/hybrid-application">하이브리드 애플리케이션</a>에서 <code>useGlobalPipes()</code>은 기본으로 연결된 마이크로서비스를 위한 파이프를 설정하지 않습니다 (이 동작을 변경하려면 하이브리드 애플리케이션을 참조하십시오). 표준(비 하이브리드) 마이크로서비스 애플리케이션에서 <code>useGlobalPipes()</code>은 전 세계 파이프를 탑재합니다.</p>
</blockquote>
<p>어떤 모듈 (<code>useGlobalPipes()</code>과 함께, 위의 예로) 외부에 등록된 글로벌 파이프는 어떤 모듈의 컨텍스트를 외부로 발생하기 때문에 의존성을 주입 할 수 없습니다. 이를 해결하려면 다음 구성을 사용하여 모든 모듈에서 직접 글로벌 파이프를 등록 할 수 있습니다.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { APP_PIPE } from '@nestjs/core';

@Module({
  providers: [
    {
      provide: APP_PIPE,
      useClass: ValidationPipe,
    },
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p>파이프에 대한 의존성 주입을 수행하는 데 이러한 접근 방식을 사용 할 때 파이프는 당신이 그것을 등록하는 모듈에 관계없이 글로벌입니다. 파이프 (<code>ValidationPipe</code> 위의 예에서)가 정의되는 모듈에 등록하십시오. <code>useClass</code>는 <a href="#/fundamentals/custom-providers">사용자 정의 프로바이더</a>를 등록하는 유일한 방법이 아닙니다; 사용자 정의 프로바이더에서 더 많은 것을 배우십시오.</p>
</blockquote>
<h2 id="the-built-in-validationpipe">내장 ValidationPipe</h2>
<p>당신은 일반 검증 파이프를 직접 구축 할 필요가 없습니다 : Nest는 상자에서 <code>ValidationPipe</code>을 제공합니다. 내장 <code>ValidationPipe</code>은 이 장에 내장 된 샘플보다 더 많은 옵션을 제공합니다. 이는 사용자 정의 파이프의 기계성을 설명하는 기본을 유지하고 있습니다. schema 기반 검증을 위해 Nest는 내장 <code>StandardSchemaValidationPipe</code>를 제공합니다. 전체 세부 사항 및 많은 예에 대한 검증 기법을 참조하십시오. <a href="#/application/validation">↗ Validation techniques</a></p>
<h2 id="transformation-use-case">Transformation 사용 사례</h2>
<p>Validation는 주문 관을 위한 유일한 사용 케이스 아닙니다. 이 장의 시작 부분에 언급 된 파이프는 입력 데이터를 원하는 형식으로 변환 할 수 있습니다. <strong>transform</strong>() 메소드에서 반환된 값이 인수의 이전 값을 대체하기 때문에 가능합니다.</p>
<p>이 유용할 때? 클라이언트에서 전달된 데이터는 변경할 수 있습니다(예를 들어, 문자열에서 정수로 변환) 라우트 핸들러가 처리하기 전에. 일부 필수 필드는 누락 될 수 있으며, 기본 값이 적용 할 수 있습니다. Transformation 관은 클라이언트 요청과 라우트 핸들러 사이의 처리 기능을 인터포지셔닝함으로써 이러한 기능을 수행합니다.</p>
<p>여기서 문자열을 정수로 파는 간단한 <code>ParseIntPipe</code>입니다. (위에 표기된 것과 같은 Nest는 <code>ParseIntPipe</code>보다 정교한 내장이 있습니다. 이것은 사용자 정의 변환 파이프의 간단한 예입니다.)</p>
<pre data-lang='typescript title="parse-int.pipe.ts"'><code>import { PipeTransform, Injectable, ArgumentMetadata, BadRequestException } from '@nestjs/common';

@Injectable()
export class ParseIntPipe implements PipeTransform&lt;string, number&gt; {
  transform(value: string, metadata: ArgumentMetadata): number {
    const val = parseInt(value, 10);
    if (isNaN(val)) {
      throw new BadRequestException('Validation failed');
    }
    return val;
  }
}</code></pre>
<pre data-lang='javascript title="parse-int.pipe.js"'><code>import { Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class ParseIntPipe {
  transform(value, metadata) {
    const val = parseInt(value, 10);
    if (isNaN(val)) {
      throw new BadRequestException('Validation failed');
    }
    return val;
  }
}</code></pre>
<p>우리는 그 때 이 관을 선정한 모수에 묶어서 좋습니다:</p>
<pre data-lang="typescript"><code>@Get(':id')
async findOne(@Param('id', new ParseIntPipe()) id) {
  return this.catsService.findOne(id);
}</code></pre>
<pre data-lang="javascript"><code>@Get(':id')
@Bind(Param('id', new ParseIntPipe()))
async findOne(id) {
  return this.catsService.findOne(id);
}</code></pre>
<p>또 다른 유용한 변환은 요청에서 제공하는 ID를 사용하여 데이터베이스의 기존 사용자 엔티티티티를 찾습니다.</p>
<pre data-lang="typescript"><code>@Get(':id')
findOne(@Param('id', UserByIdPipe) userEntity: UserEntity) {
  return userEntity;
}</code></pre>
<pre data-lang="javascript"><code>@Get(':id')
@Bind(Param('id', UserByIdPipe))
findOne(userEntity) {
  return userEntity;
}</code></pre>
<p>우리는 독자에게 이 관의 구현을 떠나. 다른 모든 변환 파이프와 마찬가지로 입력 값 (<code>id</code>)을 수신하고 출력 값 (<code>UserEntity</code> 객체)을 반환합니다. 이 코드 더 설명 및 <a href="https://en.wikipedia.org/wiki/Don%27t_repeat_yourself">DRY</a>를 사용하여 라우트 핸들러에서 보일러 플레이트를 이동하고 재사용 가능한 파이프로 만듭니다.</p>
<h2 id="providing-defaults">기본적으로 섭리</h2>
<p>기본적으로 <code>Parse*</code> 파이프는 <code>null</code> 또는 <code>undefined</code>을 수신할 때 예외를 정의하고 던져 매개 변수의 값을 기대합니다 (<code>optional</code> 옵션을 <code>true</code>로 설정하지 않는 경우). endpoint 핸들을 누락된 쿼리 문자열 매개 변수를 하자, <code>Parse*</code> 파이프가 작동하기 전에 적용된 기본 값을 제공합니다. <code>DefaultValuePipe</code>는이 목적을 제공합니다. <code>@Query()</code> 데코레이터에 <code>DefaultValuePipe</code>를 <code>Parse*</code> 파이프에 다음과 같이 표시하십시오.</p>
<pre data-lang="typescript"><code>@Get()
async findAll(
  @Query('activeOnly', new DefaultValuePipe(false), ParseBoolPipe) activeOnly: boolean,
  @Query('page', new DefaultValuePipe(0), ParseIntPipe) page: number,
) {
  return this.catsService.findAll({ activeOnly, page });
}</code></pre>
`,
  en: `<p>A pipe is a class annotated with the <code>@Injectable()</code> decorator that implements the <code>PipeTransform</code> interface.</p>
<figure>
<img alt="Pipes" class="illustrative-image" loading="lazy" src="assets/Pipe_1.png"/>
</figure>
<p>Pipes have two typical use cases:</p>
<ul>
<li><strong>transformation</strong>: transform input data to the desired form (e.g., from string to integer)</li>
<li><strong>validation</strong>: evaluate input data and, if valid, pass it through unchanged; otherwise, throw an exception</li>
</ul>
<p>In both cases, pipes operate on the arguments being processed by a <a href="#/controllers#route-parameters">controller route handler</a>. Nest interposes a pipe immediately before a method is invoked; the pipe receives the arguments destined for the method and operates on them. Any transformation or validation takes place at that point, after which the route handler is invoked with the (potentially) transformed arguments.</p>
<p>Nest comes with a number of built-in pipes that you can use out of the box, and you can also build your own. This chapter introduces the built-in pipes and shows how to bind them to route handlers. It then walks through several custom pipes to show how to build one from scratch.</p>
<blockquote>
<p><strong>Hint</strong> Pipes run inside the exceptions zone. An exception thrown by a pipe is handled by the exceptions layer (the global exception filter and any <a href="#/exception-filters">exception filters</a> applied to the current context). When a pipe throws an exception, the route handler is not executed. This makes pipes the recommended place to validate data that enters the application from external sources, at the system boundary.</p>
</blockquote>
<h2 id="built-in-pipes">Built-in pipes</h2>
<p>Nest provides the following pipes out of the box, all exported from the <code>@nestjs/common</code> package:</p>
<ul>
<li><code>ValidationPipe</code></li>
<li><code>StandardSchemaValidationPipe</code></li>
<li><code>ParseIntPipe</code></li>
<li><code>ParseFloatPipe</code></li>
<li><code>ParseBoolPipe</code></li>
<li><code>ParseArrayPipe</code></li>
<li><code>ParseUUIDPipe</code></li>
<li><code>ParseEnumPipe</code></li>
<li><code>DefaultValuePipe</code></li>
<li><code>ParseFilePipe</code></li>
<li><code>ParseDatePipe</code></li>
</ul>
<p>Let's start with <code>ParseIntPipe</code>. It is an example of the <strong>transformation</strong> use case: the pipe ensures that a route handler parameter is converted to a JavaScript integer, or throws an exception if the conversion fails. Later in this chapter, we'll build a simple custom implementation of <code>ParseIntPipe</code>. The techniques below also apply to the other built-in transformation pipes (<code>ParseBoolPipe</code>, <code>ParseFloatPipe</code>, <code>ParseEnumPipe</code>, <code>ParseArrayPipe</code>, <code>ParseDatePipe</code>, and <code>ParseUUIDPipe</code>), which this chapter refers to collectively as the <code>Parse*</code> pipes.</p>
<h2 id="binding-pipes">Binding pipes</h2>
<p>To use a pipe, bind an instance of the pipe class to the appropriate context. In the <code>ParseIntPipe</code> example, we want to associate the pipe with a particular route handler method and make sure it runs before the method is called. The following construct does this; we refer to it as binding the pipe at the method parameter level:</p>
<pre data-lang="typescript"><code>@Get(':id')
async findOne(@Param('id', ParseIntPipe) id: number) {
  return this.catsService.findOne(id);
}</code></pre>
<p>This guarantees one of two outcomes: either the parameter received by <code>findOne()</code> is a number (as <code>this.catsService.findOne()</code> expects), or an exception is thrown before the route handler is called.</p>
<p>For example, suppose the route is called as follows:</p>
<pre data-lang="bash"><code>GET localhost:3000/abc</code></pre>
<p>Nest throws an exception, which produces the following response:</p>
<pre data-lang="json"><code>{
  "statusCode": 400,
  "message": "Validation failed (numeric string is expected)",
  "error": "Bad Request"
}</code></pre>
<p>The exception prevents the body of the <code>findOne()</code> method from executing.</p>
<p>In the example above, we pass a class (<code>ParseIntPipe</code>), not an instance. This leaves instantiation to the framework and enables dependency injection. As with guards and exception filters, you can instead pass an in-place instance, which is useful when you want to customize the built-in pipe's behavior by passing options:</p>
<pre data-lang="typescript"><code>@Get(':id')
async findOne(
  @Param('id', new ParseIntPipe({ errorHttpStatusCode: HttpStatus.NOT_ACCEPTABLE }))
  id: number,
) {
  return this.catsService.findOne(id);
}</code></pre>
<p>The other transformation pipes (all of the <strong>Parse*</strong> pipes) are bound the same way. They work with route parameters, query string parameters, and request body values.</p>
<p>For example, with a query string parameter:</p>
<pre data-lang="typescript"><code>@Get()
async findOne(@Query('id', ParseIntPipe) id: number) {
  return this.catsService.findOne(id);
}</code></pre>
<p>The following example uses <code>ParseUUIDPipe</code> to verify that a string parameter is a UUID:</p>
<pre data-lang="typescript"><code>@Get(':uuid')
async findOne(@Param('uuid', new ParseUUIDPipe()) uuid: string) {
  return this.catsService.findOne(uuid);
}</code></pre>
<pre data-lang="javascript"><code>@Get(':uuid')
@Bind(Param('uuid', new ParseUUIDPipe()))
async findOne(uuid) {
  return this.catsService.findOne(uuid);
}</code></pre>
<blockquote>
<p><strong>Hint</strong> By default, <code>ParseUUIDPipe</code> accepts a UUID of any version (versions 1 through 8, Nil, and Max UUIDs). To require a specific version, pass the <code>version</code> option (<code>'1'</code>, <code>'2'</code>, <code>'3'</code>, <code>'4'</code>, <code>'5'</code>, <code>'6'</code>, <code>'7'</code>, or <code>'8'</code>). Starting with NestJS v12.1.2, the <code>version</code> option also accepts these versions as numbers (for example, <code>7</code>), and <code>'all'</code> to accept any version, the same as leaving <code>version</code> out. The <code>UUIDVersion</code> type describes these values and is exported from <code>@nestjs/common</code>.</p>
</blockquote>
<p>Binding validation pipes works slightly differently; we cover it later in this chapter.</p>
<blockquote>
<p><strong>Hint</strong> See <a href="#/application/validation">Validation techniques</a> for extensive examples of validation pipes.</p>
</blockquote>
<h2 id="custom-pipes">Custom pipes</h2>
<p>As mentioned, you can build your own pipes. Although Nest provides robust built-in <code>ParseIntPipe</code> and <code>ValidationPipe</code> implementations, let's build simple versions of each from scratch to see how custom pipes are constructed.</p>
<p>We start with a simple <code>ValidationPipe</code>. Initially, it takes an input value and returns it unchanged, behaving like an identity function.</p>
<pre data-lang='typescript title="validation.pipe.ts"'><code>import { PipeTransform, Injectable, ArgumentMetadata } from '@nestjs/common';

@Injectable()
export class ValidationPipe implements PipeTransform {
  transform(value: any, metadata: ArgumentMetadata) {
    return value;
  }
}</code></pre>
<pre data-lang='javascript title="validation.pipe.js"'><code>import { Injectable } from '@nestjs/common';

@Injectable()
export class ValidationPipe {
  transform(value, metadata) {
    return value;
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>PipeTransform&lt;T, R&gt;</code> is a generic interface that every pipe must implement. <code>T</code> indicates the type of the input <code>value</code>, and <code>R</code> indicates the return type of the <code>transform()</code> method.</p>
</blockquote>
<p>Every pipe must implement the <code>transform()</code> method to fulfill the <code>PipeTransform</code> interface contract. This method has two parameters:</p>
<ul>
<li><code>value</code></li>
<li><code>metadata</code></li>
</ul>
<p>The <code>value</code> parameter is the method argument currently being processed (before the route handler receives it), and <code>metadata</code> is that argument's metadata. The metadata object has the following properties:</p>
<pre data-lang="typescript"><code>export interface ArgumentMetadata {
  type: 'body' | 'query' | 'param' | 'custom';
  metatype?: Type&lt;unknown&gt;;
  data?: string;
  schema?: StandardSchemaV1;
}</code></pre>
<p>These properties describe the argument being processed:</p>
<table>
<tr>
<td>
<code>type</code>
</td>
<td>Indicates whether the argument is a body
      (<code>@Body()</code>), query
      (<code>@Query()</code>), param
      (<code>@Param()</code>), or custom parameter (see
      <a routerlink="/custom-decorators">custom decorators</a>).</td>
</tr>
<tr>
<td>
<code>metatype</code>
</td>
<td>
      The metatype of the argument, for example,
      <code>String</code>. The value is
      <code>undefined</code> if you omit the type declaration in the route handler signature or use vanilla JavaScript.
    </td>
</tr>
<tr>
<td>
<code>data</code>
</td>
<td>The string passed to the decorator, for example,
      <code>@Body('string')</code>. It's
      <code>undefined</code> if you don't pass a string to the decorator, as in <code>@Body()</code>.</td>
</tr>
<tr>
<td>
<code>schema</code>
</td>
<td>
      A Standard Schema compatible schema attached through parameter decorator options such as <code>@Body({ schema })</code> or <code>@Param('id', { schema })</code>. It's <code>undefined</code> if no schema is attached.
    </td>
</tr>
</table>
<blockquote>
<p><strong>Warning</strong> TypeScript interfaces disappear during transpilation. If a method parameter's type is declared as an interface instead of a class, the <code>metatype</code> value is <code>Object</code>.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> The built-in <code>StandardSchemaValidationPipe</code> uses the <code>schema</code> field to validate arguments with any Standard Schema compatible library. Arguments without a schema pass through unchanged.</p>
</blockquote>
<h2 id="schema-based-validation">Schema based validation</h2>
<blockquote>
<p><strong>Hint</strong> The following sections build validation pipes from scratch to show how pipes work. For schema-based validation in production, use the built-in <code>StandardSchemaValidationPipe</code> instead. It works with Zod, Valibot, ArkType, and any other <a href="https://standardschema.dev/">Standard Schema</a> compatible library, and reads the schema you attach through the <code>schema</code> option of parameter decorators such as <code>@Body()</code> and <code>@Param()</code>. See <a href="#/application/validation#schema-based-validation">Schema-based validation</a> for details.</p>
</blockquote>
<p>Let's make our validation pipe more useful. Consider the <code>create()</code> method of the <code>CatsController</code>: we want to ensure that the POST body object is valid before running the service method.</p>
<pre data-lang="typescript"><code>@Post()
async create(@Body() createCatDto: CreateCatDto) {
  this.catsService.create(createCatDto);
}</code></pre>
<pre data-lang="javascript"><code>@Post()
async create(@Body() createCatDto) {
  this.catsService.create(createCatDto);
}</code></pre>
<p>The <code>createCatDto</code> body parameter is of type <code>CreateCatDto</code>:</p>
<pre data-lang='typescript title="create-cat.dto.ts"'><code>export class CreateCatDto {
  name: string;
  age: number;
  breed: string;
}</code></pre>
<p>Every request to the <code>create()</code> method must contain a valid body, so we need to validate the three members of the <code>createCatDto</code> object. We could do this inside the route handler, but that would break the <strong>single responsibility principle</strong> (SRP).</p>
<p>Another approach is to create a <strong>validator class</strong> and delegate the task to it. The disadvantage is that we would have to remember to call the validator at the beginning of each method.</p>
<p>What about validation middleware? This could work, but it's not possible to create <strong>generic middleware</strong> that can be used in every context across the application. Middleware is unaware of the <strong>execution context</strong>, including the handler that will be called and its parameters.</p>
<p>Pipes are designed for exactly this use case, so we will refine our validation pipe.</p>
<h2 id="object-schema-validation">Object schema validation</h2>
<p>There are several ways to validate objects in a clean, <a href="https://en.wikipedia.org/wiki/Don%27t_repeat_yourself">DRY</a> way. One common approach is <strong>schema-based</strong> validation, which we use here.</p>
<p>The <a href="https://zod.dev/">Zod</a> library lets you define schemas with a readable API. Let's build a validation pipe that uses Zod schemas.</p>
<p>Start by installing the required package:</p>
<pre data-lang="bash"><code>$ npm install --save zod</code></pre>
<p>The class below takes a schema as a constructor argument and calls <code>schema.parse()</code>, which validates the incoming argument against that schema.</p>
<p>As noted earlier, a <strong>validation pipe</strong> either returns the value or throws an exception. This pipe returns the value parsed by the schema, or throws a <code>BadRequestException</code> if validation fails.</p>
<p>The next section shows how to supply the appropriate schema for a given route handler using the <code>@UsePipes()</code> decorator. This makes the validation pipe reusable across contexts, which is what we set out to do.</p>
<pre data-lang="typescript"><code>import { PipeTransform, ArgumentMetadata, BadRequestException } from '@nestjs/common';
import { ZodType } from 'zod';

export class ZodValidationPipe implements PipeTransform {
  constructor(private schema: ZodType) {}

  transform(value: unknown, metadata: ArgumentMetadata) {
    try {
      const parsedValue = this.schema.parse(value);
      return parsedValue;
    } catch (error) {
      throw new BadRequestException('Validation failed');
    }
  }
}</code></pre>
<pre data-lang="javascript"><code>import { BadRequestException } from '@nestjs/common';

export class ZodValidationPipe {
  constructor(schema) {
    this.schema = schema;
  }

  transform(value, metadata) {
    try {
      const parsedValue = this.schema.parse(value);
      return parsedValue;
    } catch (error) {
      throw new BadRequestException('Validation failed');
    }
  }
}</code></pre>
<h2 id="binding-validation-pipes">Binding validation pipes</h2>
<p>Earlier, we saw how to bind transformation pipes (such as <code>ParseIntPipe</code> and the rest of the <code>Parse*</code> pipes). Binding validation pipes is equally straightforward.</p>
<p>In this case, we want to bind the pipe at the method level. To use the <code>ZodValidationPipe</code> in our example, we need to:</p>
<ol>
<li>Create an instance of the <code>ZodValidationPipe</code></li>
<li>Pass the context-specific Zod schema to the pipe's constructor</li>
<li>Bind the pipe to the method</li>
</ol>
<p>Here's an example Zod schema:</p>
<pre data-lang="typescript"><code>import { z } from 'zod';

export const createCatSchema = z.object({
  name: z.string(),
  age: z.number(),
  breed: z.string(),
});

export type CreateCatDto = z.infer&lt;typeof createCatSchema&gt;;</code></pre>
<p>Bind the pipe with the <code>@UsePipes()</code> decorator:</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@Post()
@UsePipes(new ZodValidationPipe(createCatSchema))
async create(@Body() createCatDto: CreateCatDto) {
  this.catsService.create(createCatDto);
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>@Post()
@Bind(Body())
@UsePipes(new ZodValidationPipe(createCatSchema))
async create(createCatDto) {
  this.catsService.create(createCatDto);
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>@UsePipes()</code> decorator is imported from the <code>@nestjs/common</code> package.</p>
</blockquote>
<p>You can also bind the <code>ZodValidationPipe</code> to a specific parameter, alongside built-in pipes. The following example validates the <code>id</code> route parameter with <code>ParseIntPipe</code> and the request body with <code>ZodValidationPipe</code>:</p>
<pre data-lang="typescript"><code>@Put('/:id')
async update(
  @Param('id', ParseIntPipe) id: number,
  @Body(new ZodValidationPipe(createCatSchema)) body: CreateCatDto
): Promise&lt;void&gt; {
  this.catsService.update(id, body);
}</code></pre>
<blockquote>
<p><strong>Warning</strong> The <code>zod</code> library requires the <code>strictNullChecks</code> compiler option to be enabled in your <code>tsconfig.json</code> file.</p>
</blockquote>
<h2 id="class-validator">Class validator</h2>
<blockquote>
<p><strong>Warning</strong> The techniques in this section require TypeScript and are not available if your app is written in vanilla JavaScript.</p>
</blockquote>
<p>This section presents an alternative implementation of our validation technique.</p>
<p>Nest works well with the <a href="https://github.com/typestack/class-validator">class-validator</a> library, which provides decorator-based validation. Decorator-based validation pairs well with Nest's <strong>pipe</strong> capabilities, because a pipe has access to the <code>metatype</code> of the processed argument. Before we start, install the required packages:</p>
<pre data-lang="bash"><code>$ npm i --save class-validator class-transformer</code></pre>
<p>Once these are installed, add a few decorators to the <code>CreateCatDto</code> class. This shows a significant advantage of the technique: the <code>CreateCatDto</code> class remains the single source of truth for the POST body object, so you don't need a separate validation class.</p>
<pre data-lang='typescript title="create-cat.dto.ts"'><code>import { IsString, IsInt } from 'class-validator';

export class CreateCatDto {
  @IsString()
  name: string;

  @IsInt()
  age: number;

  @IsString()
  breed: string;
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Read more about class-validator decorators in the <a href="https://github.com/typestack/class-validator#usage">class-validator documentation</a>.</p>
</blockquote>
<p>We can now create a <code>ValidationPipe</code> class that uses these decorators.</p>
<pre data-lang='typescript title="validation.pipe.ts"'><code>import { PipeTransform, Injectable, ArgumentMetadata, BadRequestException } from '@nestjs/common';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class ValidationPipe implements PipeTransform&lt;any&gt; {
  async transform(value: any, { metatype }: ArgumentMetadata) {
    if (!metatype || !this.toValidate(metatype)) {
      return value;
    }
    const object = plainToInstance(metatype, value);
    const errors = await validate(object);
    if (errors.length &gt; 0) {
      throw new BadRequestException('Validation failed');
    }
    return value;
  }

  private toValidate(metatype: Function): boolean {
    const types: Function[] = [String, Boolean, Number, Array, Object];
    return !types.includes(metatype);
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> This pipe is intentionally basic. You don't have to build a generic validation pipe yourself: Nest provides a more capable <code>ValidationPipe</code> out of the box, described at the end of this section.</p>
</blockquote>
<blockquote>
<p><strong>Notice</strong> The code above uses the <a href="https://github.com/typestack/class-transformer">class-transformer</a> library, which is made by the same author as the <strong>class-validator</strong> library, so the two work well together.</p>
</blockquote>
<p>Let's go through this code. First, the <code>transform()</code> method is marked as <code>async</code>. This is possible because Nest supports both synchronous and <strong>asynchronous</strong> pipes. We make this method <code>async</code> because some class-validator validations <a href="https://github.com/typestack/class-validator#custom-validation-classes">can be async</a> (they return promises).</p>
<p>Next, we use destructuring to extract the <code>metatype</code> field from the <code>ArgumentMetadata</code> object. This is shorthand for receiving the full <code>ArgumentMetadata</code> and then assigning the <code>metatype</code> variable in a separate statement.</p>
<p>The helper method <code>toValidate()</code> skips validation when the argument being processed is a native JavaScript type. Native types can't have validation decorators attached, so there's no reason to validate them.</p>
<p>Next, we use the class-transformer function <code>plainToInstance()</code> to transform the plain JavaScript argument object into a typed object so that we can apply validation. This is necessary because the incoming POST body, when deserialized from the network request, does <strong>not have any type information</strong> (this is how the underlying platform, such as Express, works). Because class-validator relies on the validation decorators defined on the DTO earlier, we transform the incoming body into an instance of the decorated class rather than validating a plain object.</p>
<p>Finally, because this is a <strong>validation pipe</strong>, it either returns the value unchanged or throws an exception.</p>
<p>The last step is to bind the <code>ValidationPipe</code>. Pipes can be parameter-scoped, method-scoped, controller-scoped, or global-scoped. Earlier, we bound the Zod-based validation pipe at the method level with <code>@UsePipes()</code>. In the example below, we bind the pipe instance to the route handler's <code>@Body()</code> decorator so that the pipe validates the POST body.</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@Post()
async create(
  @Body(new ValidationPipe()) createCatDto: CreateCatDto,
) {
  this.catsService.create(createCatDto);
}</code></pre>
<p>Parameter-scoped pipes are useful when the validation logic concerns only one parameter.</p>
<h2 id="global-scoped-pipes">Global scoped pipes</h2>
<p>Because the <code>ValidationPipe</code> is designed to be as generic as possible, it is most useful as a <strong>global-scoped</strong> pipe, applied to every route handler across the entire application.</p>
<pre data-lang='typescript title="main.ts"'><code>async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe());
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<blockquote>
<p><strong>Notice</strong> In a hybrid application, <code>useGlobalPipes()</code> doesn't set up pipes for connected microservices by default (see <a href="#/faq/hybrid-application">Hybrid application</a> to change this behavior). In a standard (non-hybrid) microservice application, <code>useGlobalPipes()</code> does mount the pipes globally.</p>
</blockquote>
<p>Global pipes registered outside of any module (with <code>useGlobalPipes()</code>, as in the example above) cannot inject dependencies, because the binding happens outside the context of any module. To solve this, you can register a global pipe <strong>directly from any module</strong> using the following construction:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { APP_PIPE } from '@nestjs/core';

@Module({
  providers: [
    {
      provide: APP_PIPE,
      useClass: ValidationPipe,
    },
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p><strong>Hint</strong> When you use this approach to perform dependency injection for the pipe, the pipe is global regardless of the module in which you register it. Register it in the module where the pipe (<code>ValidationPipe</code> in the example above) is defined. <code>useClass</code> is not the only way to register a custom provider; learn more in <a href="#/fundamentals/custom-providers">Custom providers</a>.</p>
</blockquote>
<h2 id="the-built-in-validationpipe">The built-in ValidationPipe</h2>
<p>You don't have to build a generic validation pipe yourself: Nest provides <code>ValidationPipe</code> out of the box. The built-in <code>ValidationPipe</code> offers more options than the sample built in this chapter, which is kept basic to illustrate the mechanics of a custom pipe. For schema-based validation, Nest also provides the built-in <code>StandardSchemaValidationPipe</code>. See <a href="#/application/validation">Validation techniques</a> for full details and many examples.</p>
<h2 id="transformation-use-case">Transformation use case</h2>
<p>Validation isn't the only use case for custom pipes. As mentioned at the beginning of this chapter, a pipe can also <strong>transform</strong> input data to the desired format. This is possible because the value returned from the <code>transform()</code> method replaces the previous value of the argument.</p>
<p>When is this useful? Sometimes the data passed from the client needs to be changed (for example, converted from a string to an integer) before the route handler can process it. Some required fields may also be missing, and you may want to apply default values. <strong>Transformation pipes</strong> perform these functions by interposing a processing function between the client request and the route handler.</p>
<p>Here's a simple <code>ParseIntPipe</code> that parses a string into an integer. (As noted above, Nest has a more sophisticated built-in <code>ParseIntPipe</code>; this is a simple example of a custom transformation pipe.)</p>
<pre data-lang='typescript title="parse-int.pipe.ts"'><code>import { PipeTransform, Injectable, ArgumentMetadata, BadRequestException } from '@nestjs/common';

@Injectable()
export class ParseIntPipe implements PipeTransform&lt;string, number&gt; {
  transform(value: string, metadata: ArgumentMetadata): number {
    const val = parseInt(value, 10);
    if (isNaN(val)) {
      throw new BadRequestException('Validation failed');
    }
    return val;
  }
}</code></pre>
<pre data-lang='javascript title="parse-int.pipe.js"'><code>import { Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class ParseIntPipe {
  transform(value, metadata) {
    const val = parseInt(value, 10);
    if (isNaN(val)) {
      throw new BadRequestException('Validation failed');
    }
    return val;
  }
}</code></pre>
<p>We can then bind this pipe to the selected parameter:</p>
<pre data-lang="typescript"><code>@Get(':id')
async findOne(@Param('id', new ParseIntPipe()) id) {
  return this.catsService.findOne(id);
}</code></pre>
<pre data-lang="javascript"><code>@Get(':id')
@Bind(Param('id', new ParseIntPipe()))
async findOne(id) {
  return this.catsService.findOne(id);
}</code></pre>
<p>Another useful transformation is to look up an <strong>existing user</strong> entity in the database using an ID supplied in the request:</p>
<pre data-lang="typescript"><code>@Get(':id')
findOne(@Param('id', UserByIdPipe) userEntity: UserEntity) {
  return userEntity;
}</code></pre>
<pre data-lang="javascript"><code>@Get(':id')
@Bind(Param('id', UserByIdPipe))
findOne(userEntity) {
  return userEntity;
}</code></pre>
<p>We leave the implementation of this pipe to the reader. Like all other transformation pipes, it receives an input value (an <code>id</code>) and returns an output value (a <code>UserEntity</code> object). This makes your code more declarative and <a href="https://en.wikipedia.org/wiki/Don%27t_repeat_yourself">DRY</a> by moving boilerplate out of the route handler and into a reusable pipe.</p>
<h2 id="providing-defaults">Providing defaults</h2>
<p>By default, <code>Parse*</code> pipes expect a parameter's value to be defined and throw an exception when they receive <code>null</code> or <code>undefined</code> (unless you set their <code>optional</code> option to <code>true</code>). To let an endpoint handle missing query string parameters, provide a default value that is applied before the <code>Parse*</code> pipes operate on it. The <code>DefaultValuePipe</code> serves this purpose. Instantiate a <code>DefaultValuePipe</code> in the <code>@Query()</code> decorator before the relevant <code>Parse*</code> pipe, as shown below:</p>
<pre data-lang="typescript"><code>@Get()
async findAll(
  @Query('activeOnly', new DefaultValuePipe(false), ParseBoolPipe) activeOnly: boolean,
  @Query('page', new DefaultValuePipe(0), ParseIntPipe) page: number,
) {
  return this.catsService.findAll({ activeOnly, page });
}</code></pre>
`
})
