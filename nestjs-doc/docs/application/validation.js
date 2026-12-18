registerDocument("/application/validation", {
  ko: `<p>웹 애플리케이션의 모든 조각을 검증하는 것은 행동하기 전에 수신됩니다. Nest는 수신 요청을 자동으로 검증하는 여러 파이프를 제공합니다.</p>
<ul>
<li><code>ValidationPipe</code> 등급의 등급을 매겨 클래스를 검증합니다. <a href="https://github.com/typestack/class-validator">↗ class-validator</a></li>
<li><code>StandardSchemaValidationPipe</code>는 <a href="https://zod.dev/">Zod</a>, <a href="https://valibot.dev/">Valibot</a>, <a href="https://arktype.io/">ArkType</a> 또는 다른 표준 Schema 호환 라이브러리와 함께 쓰여진 스키마를 검증합니다. <a href="https://standardschema.dev/">↗ Standard Schema</a></li>
<li><code>ParseIntPipe</code>, <code>ParseBoolPipe</code>, <code>ParseArrayPipe</code> 및 <code>ParseUUIDPipe</code> 검증 및 개별 값을 변환합니다.</li>
</ul>
<h2 id="overview">개요</h2>
<p><a href="#/pipes">파이프</a> 챕터는 파이프 작업과 매개 변수, 라우트 핸들러, 컨트롤러, 또는 전체 애플리케이션에 바인딩하는 방법을 설명합니다. 이 장은 그것을 구축하고 두 검증 파이프의 실제 사용을 다룹니다.</p>
<p>관은 유효성 규칙이 살아있는 곳에 다릅니다:</p>
<ul>
<li><code>ValidationPipe</code>과 규칙은 DTO 클래스에 데코레이터이며, 클래스는 매개 변수의 TypeScript 타입입니다. 이 접근법은 맵핑 유형의 유틸리티와 Swagger CLI 플러그인과 통합됩니다. <a href="#/application/validation#mapped-types">↗ mapped types</a></li>
<li><code>StandardSchemaValidationPipe</code>과 규칙은 스키마 객체이며, 파라미터의 TypeScript 타입은 스키마에서 불립니다. Schemas는 도서관의 방법과 함께 작곡하고 클래스 또는 반사 메타데이터가 포함되어 있습니다.</li>
</ul>
<p>둘 다 관은 동시에 등록될 수 있습니다. <code>ValidationPipe</code>은 클래스로 입력된 매개 변수만 유효하며, <code>StandardSchemaValidationPipe</code>는 스키마를 선언하는 매개 변수만 유효하므로 기존 애플리케이션에 스키마를 통합 할 수 있습니다.</p>
<h2 id="using-the-built-in-validationpipe">내장 ValidationPipe를 사용하여</h2>
<p>그것을 사용하기 시작하려면 먼저 필수 종속을 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm i --save class-validator class-transformer</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>ValidationPipe</code>는 <code>@nestjs/common</code> 패키지에서 내보내기됩니다.</p>
</blockquote>
<p>이 파이프는 <a href="https://github.com/typestack/class-validator">class-validator</a> 및 <a href="https://github.com/typestack/class-transformer">class-transformer</a> 라이브러리를 사용하므로 많은 옵션을 지원합니다. 파이프의 생성기에 구성 객체에서 전달하십시오. 파이프의 자체 옵션은 다음과 같습니다.</p>
<pre data-lang="typescript"><code>export interface ValidationPipeOptions extends ValidatorOptions {
  transform?: boolean;
  disableErrorMessages?: boolean;
  exceptionFactory?: (errors: ValidationError[]) =&gt; any;
  errorFormat?: 'list' | 'grouped';
  maxErrorMessagesLength?: number;
}</code></pre>
<p>이 외에도 모든 <code>class-validator</code> 옵션 (<code>ValidatorOptions</code> 인터페이스에서 입력)을 사용할 수 있습니다.</p>
<table>
<tr>
<th>옵션</th>
<th>타입</th>
<th>설명</th>
</tr>
<tr>
<td><code>enableDebugMessages</code></td>
<td><code>boolean</code></td>
<td>true로 설정하면, validator는 뭔가가 맞지 않을 때 콘솔에 추가 경고 메시지를 출력합니다.</td>
</tr>
<tr>
<td><code>skipUndefinedProperties</code></td>
<td><code>boolean</code></td>
<td>진정한 검증자가 검증된 객체에 정의되지 않은 모든 속성의 유효성을 건너뛰는 경우.</td>
</tr>
<tr>
<td><code>skipNullProperties</code></td>
<td><code>boolean</code></td>
<td>true로 설정하면 validator는 유효 객체에 null인 모든 속성의 유효성을 건너뛰게 됩니다.</td>
</tr>
<tr>
<td><code>skipMissingProperties</code></td>
<td><code>boolean</code></td>
<td>true로 설정하면 validator는 null이거나 유효성표에 정의되지 않은 모든 속성의 유효성을 건너뛰게 됩니다.</td>
</tr>
<tr>
<td><code>whitelist</code></td>
<td><code>boolean</code></td>
<td>true로 설정하면, validator는 유효성 검사를 사용하지 않는 모든 속성의 유효성 검사를 할 수 있습니다.</td>
</tr>
<tr>
<td><code>forbidNonWhitelisted</code></td>
<td><code>boolean</code></td>
<td>진정한 설정하면, 대신 스트립의 비가소 속성 검증자는 예외를 던질 것입니다.</td>
</tr>
<tr>
<td><code>forbidUnknownValues</code></td>
<td><code>boolean</code></td>
<td>true로 설정하면 알 수없는 객체를 즉시 유효하게 시도하십시오.</td>
</tr>
<tr>
<td><code>disableErrorMessages</code></td>
<td><code>boolean</code></td>
<td>true로 설정하면 유효 오류가 클라이언트로 반환되지 않습니다.</td>
</tr>
<tr>
<td><code>errorHttpStatusCode</code></td>
<td><code>number</code></td>
<td>이 설정은 예외 유형이 오류의 경우에서 사용될 수 있는지 지정할 수 있습니다. 기본적으로 <code>BadRequestException</code>을 던집니다.</td>
</tr>
<tr>
<td><code>exceptionFactory</code></td>
<td><code>Function</code></td>
<td>유효성 검사 오류의 배열을 가져와 예외 객체를 반환합니다.</td>
</tr>
<tr>
<td><code>groups</code></td>
<td><code>string[]</code></td>
<td>객체의 유효성 검사에 사용되어야하는 그룹.</td>
</tr>
<tr>
<td><code>always</code></td>
<td><code>boolean</code></td>
<td>데코레이터의 <code>always</code> 옵션에 대한 기본 설정. 기본값은 데코레이터 옵션에서 overridden 될 수 있습니다.</td>
</tr>
<tr>
<td><code>strictGroups</code></td>
<td><code>boolean</code></td>
<td><code>groups</code>이 부여되지 않거나 빈 경우 적어도 하나의 그룹으로 데코레이터를 무시하십시오.</td>
</tr>
<tr>
<td><code>dismissDefaultMessages</code></td>
<td><code>boolean</code></td>
<td>true로 설정하면 유효성은 기본 메시지가 사용하지 않습니다. 오류 메시지는 항상 명시적으로 설정되지 않으면 <code>undefined</code>이됩니다.</td>
</tr>
<tr>
<td><code>validationError.target</code></td>
<td><code>boolean</code></td>
<td>대상이 <code>ValidationError</code>에 노출되면 표시한다. <code>ValidationPipe</code>는 기본적으로 <code>false</code>로 설정하므로 <code>error.target</code>을 읽는 예외 공장은 <code>true</code>로 설정되지 않는 한 정의를 가져옵니다.</td>
</tr>
<tr>
<td><code>validationError.value</code></td>
<td><code>boolean</code></td>
<td>유효 값이 <code>ValidationError</code>에 노출되면 표시한다.</td>
</tr>
<tr>
<td><code>stopAtFirstError</code></td>
<td><code>boolean</code></td>
<td>진정한 설정할 때 주어진 속성의 유효성은 첫 번째 오류를 발생 한 후 중지됩니다. false로 기본값.</td>
</tr>
<tr>
<td><code>errorFormat</code></td>
<td><code>'list' | 'grouped'</code></td>
<td>유효성 오류 메시지의 형식을 지정합니다. <code>'list'</code> (default)는 오류 메시지 문자열의 배열을 반환합니다. <code>'grouped'</code>는 속성 경로와 키와 배열의 비정규 오류 메시지의 값, 사전 예약 부모 경로 접두사없이 사용자 정의 유효성 메시지를 보존합니다.</td>
</tr>
<tr>
<td><code>maxErrorMessagesLength</code></td>
<td><code>number</code></td>
<td>내장 예외 공장의 오류 응답에 메시지의 문자에서 최대 총 길이. 오류가 남긴 후, 마지막 메시지는 이렇게 말합니다. <code>Infinity</code>로 설정하여 한계를 들어갑니다. <code>NaN</code>는 <code>Number()</code>가 설정되지 않는 환경 변수를 만들고, 기본값을 가져옵니다. <code>1000000</code>에 기본값.</td>
</tr>
</table>
<blockquote>
<p><strong>Notice</strong> <code>class-validator</code> 패키지에 대한 자세한 정보를 찾아주세요. <a href="https://github.com/typestack/class-validator">↗ repository</a></p>
</blockquote>
<h2 id="auto-validation">Auto-validation</h2>
<p>애플리케이션 레벨에서 <code>ValidationPipe</code>을 바인딩하여 시작하므로 모든 엔드포인트는 잘못된 데이터를 수신하는 데 보호됩니다.</p>
<pre data-lang="typescript"><code>async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe());
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p>파이프를 테스트하려면 기본 엔드포인트를 만듭니다.</p>
<pre data-lang="typescript"><code>@Post()
create(@Body() createUserDto: CreateUserDto) {
  return 'This action adds a new user';
}</code></pre>
<blockquote>
<p><strong>Hint</strong> TypeScript는 일반 또는 인터페이스를 위한 메타데이터를 방출하지 않습니다. <code>ValidationPipe</code>은 DTO를 선언하지 않습니다. DTOs의 콘크리트 클래스를 사용하십시오.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> Don't import DTOs with a type-only import, type-only imports are erased at runtime. <code>import { CreateUserDto }</code> 대신 <code>import type { CreateUserDto }</code>를 작성한다.</p>
</blockquote>
<p>다음, <code>class-validator</code> 패키지에 의해 제공 데코레이터 <code>CreateUserDto</code>에 유효 규칙을 추가 (전체 목록 참조). <code>CreateUserDto</code>을 사용하는 모든 경로는 이러한 규칙을 적용합니다. <a href="https://github.com/typestack/class-validator#validation-decorators">↗ full list</a></p>
<pre data-lang="typescript"><code>import { IsEmail, IsNotEmpty } from 'class-validator';

export class CreateUserDto {
  @IsEmail()
  email: string;

  @IsNotEmpty()
  password: string;
}</code></pre>
<p>이 규칙을 가진, 몸이 잘못된 <code>email</code> 재산이 뒤에 오는 몸과 <code>400 Bad Request</code> 응답을 받는다 요청:</p>
<pre data-lang="json"><code>{
  "statusCode": 400,
  "error": "Bad Request",
  "message": ["email must be an email"]
}</code></pre>
<p><code>ValidationPipe</code>은 요청의 다른 부분을 검증합니다. 예를 들어 <code>:id</code> 경로 매개 변수의 숫자 값만 허용하려면 다음 구성을 사용하십시오.</p>
<pre data-lang="typescript"><code>@Get(':id')
findOne(@Param() params: FindOneParams) {
  return 'This action returns a user';
}</code></pre>
<p>DTO와 마찬가지로 <code>FindOneParams</code>은 <code>class-validator</code>의 유효성 규칙을 정의하는 클래스입니다.</p>
<pre data-lang="typescript"><code>import { IsNumberString } from 'class-validator';

export class FindOneParams {
  @IsNumberString()
  id: string;
}</code></pre>
<blockquote>
<p>경고 <code>@IsOptional()</code>는 값이 <code>null</code>일 때, 정의되지 않은 속성의 다른 검증자를 건너 뛰습니다. <code>{"title": null}</code> 패스 유효성 검사 및 <code>null</code>은 데이터베이스에 도달 할 수 있습니다. 왼쪽된 속성을 위해, @ValidateIf((_, value) =&gt; value != <code>undefined</code>)를 <code>@IsOptional()</code>의 위치에, 속성의 다른 validators와 함께 사용할 수 없습니다.</p>
</blockquote>
<h2 id="disable-detailed-errors">상세한 오류를 비활성화합니다.</h2>
<p>오류 메시지는 요청으로 잘못되었지만 일부 프로덕션 환경은 노출되지 않습니다. 자세한 오류를 비활성화하려면 <code>ValidationPipe</code>에 옵션 객체를 전달하십시오.</p>
<pre data-lang="typescript"><code>app.useGlobalPipes(
  new ValidationPipe({
    disableErrorMessages: true,
  }),
);</code></pre>
<p>결과적으로 응답 몸은 더 이상 상세한 오류 메시지가 포함되어 있지 않습니다.</p>
<h2 id="stripping-properties">Stripping 속성</h2>
<p><code>ValidationPipe</code>은 라우트 핸들러가받지 않도록 속성을 필터링 할 수 있습니다. <strong>whitelist</strong> 허용 속성을 사용할 때 <code>whitelist</code>에 포함되지 않은 모든 속성은 결과 객체에서 벗겨집니다. 예를 들어 핸들러가 <code>email</code>와 <code>password</code>를 기대하지만, 요청은 <code>age</code> 속성을 포함하지만 <code>age</code>는 결과 DTO에서 제거됩니다. 이 동작을 활성화하려면 <code>whitelist</code>를 <code>true</code>로 설정하십시오.</p>
<pre data-lang="typescript"><code>app.useGlobalPipes(
  new ValidationPipe({
    whitelist: true,
  }),
);</code></pre>
<p>이 옵션으로, 유효 등급의 데코레이터없이 속성이 제거됩니다.</p>
<p>또는 오류 응답으로 비가설 속성을 포함 하는 요청을 거부할 수 있습니다. 이렇게하려면 <code>forbidNonWhitelisted</code>을 <code>true</code>로 <code>whitelist</code>로 설정하십시오.</p>
<h2 id="transform-payload-objects">Transform payload 객체</h2>
<p>Payloads는 일반 JavaScript 객체로 네트워크에 도착합니다. <code>ValidationPipe</code>은 DTO 클래스의 인스턴스로 <code>transform</code>를 할 수 있습니다. 자동 전환을 가능하게하려면 <code>transform</code>를 <code>true</code>로 설정하십시오. 이 메소드 레벨에서 수행 할 수 있습니다.</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@Post()
@UsePipes(new ValidationPipe({ transform: true }))
async create(@Body() createCatDto: CreateCatDto) {
  this.catsService.create(createCatDto);
}</code></pre>
<p>글로벌 관에 대한 옵션을 설정하려면:</p>
<pre data-lang="typescript"><code>app.useGlobalPipes(
  new ValidationPipe({
    transform: true,
  }),
);</code></pre>
<p>자동 변환을 활성화한 상태에서 <code>ValidationPipe</code>은 원시적 유형으로 변환합니다. 다음 예에서 <code>findOne()</code> 방법은 <code>id</code> 경로 매개 변수를 인수로 가져갑니다.</p>
<pre data-lang="typescript"><code>@Get(':id')
findOne(@Param('id') id: number) {
  console.log(typeof id === 'number'); // true
  return 'This action returns a user';
}</code></pre>
<p>Path 매개변수와 쿼리 매개 변수는 항상 문자열로 도착합니다. 메소드 서명이 <code>id</code>을 <code>number</code>로 선언했기 때문에 <code>ValidationPipe</code>는 문자열 식별자를 <code>number</code>로 변환합니다.</p>
<h2 id="explicit-conversion">Explicit 변환</h2>
<p>이전 섹션은 <code>ValidationPipe</code>이 선언 된 유형에 따라 쿼리 및 경로 매개 변수를 변환하는 방법을 보여준다. 즉 변환은 자동 변환을 활성화해야 합니다.</p>
<p>자동 변환이 비활성화되어 <code>ParseIntPipe</code> 또는 <code>ParseBoolPipe</code>과 별도로 값을 변환 할 수 있습니다. 경로 및 쿼리 매개 변수가 이미 문자열이기 때문에 <code>ParseStringPipe</code>가 없습니다.</p>
<pre data-lang="typescript"><code>@Get(':id')
findOne(
  @Param('id', ParseIntPipe) id: number,
  @Query('sort', ParseBoolPipe) sort: boolean,
) {
  console.log(typeof id === 'number'); // true
  console.log(typeof sort === 'boolean'); // true
  return 'This action returns a user';
}</code></pre>
<blockquote>
<p><code>ParseIntPipe</code> 및 <code>ParseBoolPipe</code>는 <code>@nestjs/common</code> 패키지에서 내보내기됩니다.</p>
</blockquote>
<h2 id="mapped-types">매핑된 타입</h2>
<p><strong>CRUD</strong> (Create/Read/Update/Delete)와 같은 특징은 수시로 기본적인 유형의 몇몇 변종을 필요로 합니다. Nest는 이 유형 변환을 실행하는 실용 기능을 제공합니다.</p>
<blockquote>
<p><code>@nestjs/swagger</code> 패키지를 사용한다면, 맵핑 유형에 대한 자세한 정보를 보려면이 장을 참조하십시오. 마찬가지로 <code>@nestjs/graphql</code> 패키지를 사용한다면이 장을 참조하십시오. 모두는 형식 메타데이터에 의존하므로, 이러한 유틸리티의 자체 버전을 내보내기합니다. <code>@nestjs/swagger</code> 또는 <code>@nestjs/graphql</code> 대신 <code>@nestjs/mapped-types</code>에서 가져 오기는 비문되지 않은 부작용을 일으킬 수 있습니다. <a href="#/openapi/mapped-types">↗ this chapter</a> <a href="#/graphql/mapped-types">↗ this chapter</a></p>
</blockquote>
<p>입력 유효성 유형 (DTOs)는 종종 동일한 유형의 생성 및 업데이트 변형에 온다 : 생성 변형은 모든 필드를 필요로하며 업데이트 변형은 선택적이다. 맵핑 유형 유틸리티는 속성 선언 또는 검증 데코레이터를 반복하지 않고 이러한 변형을 파생합니다. 다음 생성 유형 고려:</p>
<pre data-lang="typescript"><code>export class CreateCatDto {
  name: string;
  age: number;
  breed: string;
}</code></pre>
<blockquote>
<p>힌트 <code>PartialType()</code>, <code>PickType()</code>, <code>OmitType()</code>, <code>IntersectionType()</code>는 <code>@nestjs/mapped-types</code> 패키지에서 가져오기됩니다.</p>
</blockquote>
<p><code>PartialType()</code> 함수는 입력 유형의 모든 속성을 가진 유형 (class)를 선택으로 반환합니다:</p>
<pre data-lang="typescript"><code>export class UpdateCatDto extends PartialType(CreateCatDto) {}</code></pre>
<blockquote>
<p><code>@IsOptional()</code>과 같은 <strong>Hint</strong>, <code>PartialType()</code>는 <code>null</code> 및 <code>undefined</code>의 유효성을 자랑합니다. <code>null</code>를 유효하게하고 <code>undefined</code>만 건너뛰기 위해서는 <code>{ skipNullProperties: false }</code>를 두 번째 인수로 전달합니다.</p>
</blockquote>
<p><code>PickType()</code> 함수는 입력 유형의 속성의 하위 세트에서 유형을 구성합니다:</p>
<pre data-lang="typescript"><code>export class UpdateCatAgeDto extends PickType(CreateCatDto, ['age'] as const) {}</code></pre>
<p><code>OmitType()</code> 함수는 나열된 한자를 제외하고 입력 유형의 모든 속성을 구성합니다. 두 번째 인수는 속성 이름의 배열입니다.</p>
<pre data-lang="typescript"><code>export class UpdateCatDto extends OmitType(CreateCatDto, ['name'] as const) {}</code></pre>
<p><code>IntersectionType()</code> 함수는 두 가지 유형의 속성을 하나의 새로운 타입(class)으로 결합합니다. 예를 들어, 추가 유형이 주어지는 경우:</p>
<pre data-lang="typescript"><code>export class AdditionalCatInfo {
  color: string;
}</code></pre>
<p>다음 유형은 두 가지의 특성을 포함합니다.</p>
<pre data-lang="typescript"><code>export class UpdateCatDto extends IntersectionType(
  CreateCatDto,
  AdditionalCatInfo,
) {}</code></pre>
<p>맵핑 유틸리티 함수는 구성이 가능합니다. 예를 들어, <code>name</code>를 제외한 <code>CreateCatDto</code>의 속성을 모두 가지고 있습니다.</p>
<pre data-lang="typescript"><code>export class UpdateCatDto extends PartialType(
  OmitType(CreateCatDto, ['name'] as const),
) {}</code></pre>
<h2 id="parsing-and-validating-arrays">Parsing 및 검증 배열</h2>
<p>TypeScript는 배열과 같은 일반적인 유형에 대한 메타데이터를 방출하지 않습니다. <code>ValidationPipe</code>은 배열 매개 변수의 요소를 유효하게 할 수 없습니다. 다음 코드에서 <code>createUserDtos</code>의 요소는 유효하지 않습니다.</p>
<pre data-lang="typescript"><code>@Post()
createBulk(@Body() createUserDtos: CreateUserDto[]) {
  return 'This action adds new users';
}</code></pre>
<p>배열을 검증하려면, 배열을 감싸는 속성과 함께 전용 클래스를 만들거나 <code>ParseArrayPipe</code>을 사용합니다.</p>
<pre data-lang="typescript"><code>@Post()
createBulk(
  @Body(new ParseArrayPipe({ items: CreateUserDto }))
  createUserDtos: CreateUserDto[],
) {
  return 'This action adds new users';
}</code></pre>
<p><code>ParseArrayPipe</code>은 쿼리 매개 변수를 파싱하는 데도 유용합니다. 쿼리 문자열에서 전달된 식별자에 기반한 <code>findByIds()</code> 메소드를 고려하십시오.</p>
<pre data-lang="typescript"><code>@Get()
findByIds(
  @Query('ids', new ParseArrayPipe({ items: Number, separator: ',' }))
  ids: number[],
) {
  return 'This action returns users by ids';
}</code></pre>
<p>이 건설은 다음과 같은 요청의 쿼리 매개 변수를 구출 :</p>
<pre data-lang="bash"><code>GET /?ids=1,2,3</code></pre>
<p>기본적으로 <code>ParseArrayPipe</code>은 첫 번째 잘못된 아이템에서 배열을 거부합니다. <code>stopAtFirstError</code> 옵션은 <code>false</code>로 설정되어 모든 항목을 검증하고 모든 잘못된 것들의 오류를보고 <code>[2] email must be an email</code>과 같은 아이템의 인덱스로 각 접두사. <code>maxErrorMessagesLength</code> 옵션은 <code>ValidationPipe</code>과 같은 <code>ParseArrayPipe</code>이 걸리는 다음 모든 항목의 메시지에 적용됩니다. 일단 도달하면 다음 잘못된 항목이 유효성을 종료하고, 유효하지 않은 후 항목은 유효하지 않으며, 마지막 메시지는 오류가 남았습니다. 사용자 정의 <code>exceptionFactory</code>로,이 제한은 적용되지 않습니다.</p>
<h2 id="schema-based-validation">Schema 기반 검증</h2>
<p><code>StandardSchemaValidationPipe</code>은 장식된 클래스 대신 스키마에 대한 값을 검증합니다. <a href="https://zod.dev/">Zod</a>, <a href="https://valibot.dev/">Valibot</a> 및 <a href="https://arktype.io/">ArkType</a>을 포함하는 <a href="https://standardschema.dev/">Standard Schema</a> 사양을 구현하는 모든 스키마를 허용합니다. schema는 payload에 대한 진실의 단일 소스입니다 : 그것은 runtime에 값을 검증하고, 그것의 인페드 유형은 핸들러 매개 변수의 TypeScript 유형입니다. 이 섹션의 예는 Zod를 사용합니다.</p>
<pre data-lang="bash"><code>$ npm i --save zod</code></pre>
<p>스코마를 정의하고 DTO 유형을 infer:</p>
<pre data-lang='typescript title="create-user.dto.ts"'><code>import { z } from 'zod';

export const createUserSchema = z.object({
  email: z.email(),
  password: z.string().min(8),
  displayName: z.string().max(50).optional(),
});

export type CreateUserDto = z.infer&lt;typeof createUserSchema&gt;;</code></pre>
<p>다음, 애플리케이션 수준에 파이프를 바인딩 :</p>
<pre data-lang='typescript title="main.ts"'><code>import { StandardSchemaValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new StandardSchemaValidationPipe());
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p>그런 다음 <code>schema</code>을 매개 변수의 <code>schema</code> 옵션으로 매개 변수에 첨부하십시오.</p>
<pre data-lang='typescript title="users.controller.ts"'><code>@Post()
create(@Body({ schema: createUserSchema }) createUserDto: CreateUserDto) {
  return this.usersService.create(createUserDto);
}</code></pre>
<p>관은 schema를 선언하고 변경하지 않고 다른 값을 통과하는 매개 변수 만 유효하므로 전 세계적으로 안전합니다. 요청 시 몸이 스키마와 일치하지 않는 경우, 애플리케이션은 <code>400 Bad Request</code>과 응답합니다. 각 메시지는 잘못된 속성의 경로로 접두됩니다.</p>
<pre data-lang="json"><code>{
  "statusCode": 400,
  "error": "Bad Request",
  "message": [
    "email: Invalid email address",
    "password: Too small: expected string to have &gt;=8 characters"
  ]
}</code></pre>
<p><code>schema</code> 옵션은 <code>@Body()</code>, <code>@Query()</code> 및 <code>@Param()</code>에 의해 지원되며 <a href="#/websockets/gateways">게이트웨이</a> <code>@MessageBody()</code> 및 <a href="#/microservices/basics">마이크로서비스</a> <code>@Payload()</code>에 의해 제공됩니다. 전체 객체를 유효성 검사하기 위한 유일한 인수로 전달하거나, 속성 이름을 지나면 단일 값을 유효성 검사합니다.</p>
<pre data-lang="typescript"><code>@Post('invitations')
invite(@Body('email', { schema: z.email() }) email: string) {
  return this.usersService.invite(email);
}</code></pre>
<h2 id="coercion-and-transformation">Coercion 및 변환</h2>
<p>경로 매개 변수 및 쿼리 매개 변수는 항상 문자열로 도착합니다. <code>z.coerce.number()</code>과 같은 스키마를 컴파일하고 유효성 검사 전에 변환하십시오.</p>
<pre data-lang="typescript"><code>@Get(':id')
findOne(@Param('id', { schema: z.coerce.number().int().positive() }) id: number) {
  return this.usersService.findOne(id);
}</code></pre>
<p>Schemas는 또한 기본값 및 변환을 적용할 수 있습니다. 다음 schema는 질화한 명부의 조회 끈을 설명합니다:</p>
<pre data-lang='typescript title="list-users-query.dto.ts"'><code>import { z } from 'zod';

export const listUsersQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  search: z.string().trim().optional(),
});

export type ListUsersQuery = z.infer&lt;typeof listUsersQuerySchema&gt;;</code></pre>
<pre data-lang="typescript"><code>@Get()
findAll(@Query({ schema: listUsersQuerySchema }) query: ListUsersQuery) {
  return this.usersService.findAll(query);
}</code></pre>
<p>요청 <code>GET /users?page=2&amp;search=%20kamil%20</code>의 경우 핸들러는 <code>page</code>의 숫자 <code>2</code>, <code>limit</code>의 기본 <code>20</code>, <code>search</code>을 트리메드 문자열 <code>'kamil'</code>로 수신합니다.</p>
<p>기본적으로 파이프는 handler에 schema의 출력을 전달하므로 coercion, defaults 및 <code>transform</code>s가 효과를 가져다줍니다. 값을 검증하기 위해서, <code>transform</code>을 <code>false</code>로 설정하여 원래 입력을 전달합니다. 그 경우, schema의 입력 유형 (Zd의 <code>z.input&lt;typeof schema&gt;</code>) 매개 변수를 입력합니다.</p>
<h2 id="unknown-properties">알려진 속성</h2>
<p>schema가 속성을 치료하는 방법 그것은 선언하지 않습니다  schema 자체에 의해 결정되지, 관에 의해. Zod에서:</p>
<ul>
<li><code>z.object()</code> 스트립 알 수없는 속성, <code>whitelist</code> 옵션과 같은 <code>ValidationPipe</code>.</li>
<li><code>z.strictObject()</code>은 <code>forbidNonWhitelisted</code> 옵션과 같이 그(것)들을 거부합니다. 오류 메시지는 <code>Unrecognized key: "age"</code>입니다.</li>
<li><code>z.looseObject()</code>은 그들을 유지.</li>
</ul>
<h2 id="deriving-schemas">Deriving 스키마</h2>
<p>지도형 유틸리티는 기존의 DTO 클래스에서 새로운 DTO 클래스를 확장합니다. 스키마와 라이브러리의 자체 방법은 다음과 같은 목적을 제공합니다. <a href="#/application/validation#mapped-types">↗ mapped types</a></p>
<pre data-lang='typescript title="update-user.dto.ts"'><code>import { z } from 'zod';
import { createUserSchema } from './create-user.dto.js';

// All properties optional, like PartialType()
export const updateUserSchema = createUserSchema.partial();

// Only the listed properties, like PickType()
export const changeEmailSchema = createUserSchema.pick({ email: true });

// Every property except the listed ones, like OmitType()
export const publicProfileSchema = createUserSchema.omit({ password: true });

// Additional properties, like IntersectionType()
export const createAdminSchema = createUserSchema.extend({
  role: z.enum(['admin', 'editor']),
});

export type UpdateUserDto = z.infer&lt;typeof updateUserSchema&gt;;</code></pre>
<p>배열은 특별한 취급이 없습니다. <code>z.array()</code>의 아이템 스키마를 포장하고 각 요소는 유효하게됩니다.</p>
<pre data-lang="typescript"><code>@Post('bulk')
createBulk(
  @Body({ schema: z.array(createUserSchema) }) createUserDtos: CreateUserDto[],
) {
  return this.usersService.createMany(createUserDtos);
}</code></pre>
<p>잘못된 요소의 메시지는 인덱스, 예를 들어, <code>1.email: Invalid email address</code>로 접힙니다.</p>
<h2 id="validating-custom-decorators">사용자 정의 데코레이터를 검증</h2>
<p><a href="#/custom-decorators">createParamDecorator()</a>로 만든 매개 변수 데코레이터는 <code>schema</code> 옵션을 너무 받아들입니다. 예를 들어, 다음 데코레이터는 요청 헤더에서 열렬한 식별자를 추출합니다.</p>
<pre data-lang='typescript title="tenant-id.decorator.ts"'><code>import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const TenantId = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) =&gt;
    ctx.switchToHttp().getRequest().headers['x-tenant-id'],
);</code></pre>
<pre data-lang="typescript"><code>@Get()
findAll(@TenantId({ schema: z.uuid() }) tenantId: string) {
  return this.projectsService.findAll(tenantId);
}</code></pre>
<p>파이프는 <code>validateCustomDecorators</code> 옵션을 활성화하지 않는 사용자 정의 데코레이터를 건너 뛰습니다 :</p>
<pre data-lang="typescript"><code>app.useGlobalPipes(
  new StandardSchemaValidationPipe({
    validateCustomDecorators: true,
  }),
);</code></pre>
<h2 id="schema-validation-options">Schema 검증 옵션</h2>
<p><code>StandardSchemaValidationPipe</code> 생성기는 다음과 같은 옵션을 허용합니다.</p>
<table>
<tr>
<th>옵션</th>
<th>타입</th>
<th>설명</th>
</tr>
<tr>
<td><code>transform</code></td>
<td><code>boolean</code></td>
<td><code>true</code>이면 핸들러가 schema에 의해 생성 된 값을받습니다. <code>false</code>가면 성공적인 유효성 검사 후 원본 입력을받습니다. 기본값 : <code>true</code>.</td>
</tr>
<tr>
<td><code>validateCustomDecorators</code></td>
<td><code>boolean</code></td>
<td><code>true</code>이 <code>createParamDecorator()</code>로 만든 사용자 정의 데코레이터의 매개 변수는 검증뿐만 아니라. 기본값 : <code>false</code>.</td>
</tr>
<tr>
<td><code>validateOptions</code></td>
<td><code>Record&lt;string, unknown&gt;</code></td>
<td>schema의 <code>~standard.validate()</code> 방법에 전달되는 옵션은, 라이브러리에 대한 지원.</td>
</tr>
<tr>
<td><code>errorHttpStatusCode</code></td>
<td><code>number</code></td>
<td>유효성 검사가 실패할 때 예외의 HTTP 상태 코드. 기본값: <code>400</code>.</td>
</tr>
<tr>
<td><code>exceptionFactory</code></td>
<td><code>Function</code></td>
<td>검증 문제의 배열을 수신하고 예외를 반환합니다.</td>
</tr>
<tr>
<td><code>maxErrorMessagesLength</code></td>
<td><code>number</code></td>
<td>내장 예외 공장의 오류 응답에 문자의 최대 총 길이, 각 메시지와 함께 제공되는 경로 계산. 과거의 문제는 그만두고 마지막 메시지는 이렇게 말합니다. 사용자 정의 <code>exceptionFactory</code>은 모든 문제를받습니다. <code>Infinity</code>로 설정하여 한계를 들어갑니다. <code>NaN</code>와 같은 숫자가 아닌 값은, <code>Number()</code>가 설정되지 않는 환경 변수를 만든다는 값은 기본값을 가져옵니다. 기본: <code>1000000</code>.</td>
</tr>
</table>
<p><code>exceptionFactory</code>을 사용하여 오류 응답의 모양을 변경합니다. 각 문제는 <code>message</code> 및 Nest 값의 경우 <code>path</code>는 <code>key</code> 속성을 가진 속성 키 또는 객체 중 하나입니다.</p>
<pre data-lang="typescript"><code>app.useGlobalPipes(
  new StandardSchemaValidationPipe({
    exceptionFactory: (issues) =&gt;
      new UnprocessableEntityException({
        message: 'Validation failed',
        errors: issues.map((issue) =&gt; ({
          path: issue.path
            ?.map((segment) =&gt; (typeof segment === 'object' ? segment.key : segment))
            .join('.'),
          message: issue.message,
        })),
      }),
  }),
);</code></pre>
<p>이 공장으로, 잘못된 요청은 <code>422 Unprocessable Entity</code> 응답을 생성합니다.</p>
<pre data-lang="json"><code>{
  "message": "Validation failed",
  "errors": [
    { "path": "email", "message": "Invalid email address" },
    { "path": "password", "message": "Too small: expected string to have &gt;=8 characters" }
  ]
}</code></pre>
<h2 id="other-schema-libraries">다른 schema 라이브러리</h2>
<p>관에 있는 아무것도 Zod에 특정합니다. 동일한 <code>schema</code> 선택권은 Valibot <code>schema</code>를 받아들입니다:</p>
<pre data-lang="typescript"><code>import * as v from 'valibot';

export const createUserSchema = v.object({
  email: v.pipe(v.string(), v.email()),
  password: v.pipe(v.string(), v.minLength(8)),
});

export type CreateUserDto = v.InferOutput&lt;typeof createUserSchema&gt;;</code></pre>
<p>또는 ArkType 스키마:</p>
<pre data-lang="typescript"><code>import { type } from 'arktype';

export const createUserSchema = type({
  email: 'string.email',
  password: 'string &gt;= 8',
});

export type CreateUserDto = typeof createUserSchema.infer;</code></pre>
<p>오류 메시지는 라이브러리에서 와서, 그래서 그들의 단어는 라이브러리 사이에 다릅니다.</p>
<blockquote>
<p><strong>Hint</strong> 같은 스키마는 OpenAPI 문서에서 API를 설명할 수 있습니다. OpenAPI 장에서 표준 스키마 (Zod, Valibot)를 참조하십시오. <a href="#/openapi/introduction#standard-schema-zod-valibot">↗ Standard Schema (Zod, Valibot)</a></p>
</blockquote>
<p>작업 예제는 여기에 있습니다. <a href="https://github.com/nestjs/nest/tree/master/sample/35-zod-validation">↗ here</a></p>
<h2 id="websockets-and-microservices">WebSockets 및 Microservices</h2>
<p>는 HTTP 애플리케이션(예: Express 또는 Fastify)을 사용하여 예를 보여줍니다. <code>ValidationPipe</code>과 <code>StandardSchemaValidationPipe</code> 모두는 WebSockets 및 microservices와 동일하게 작동하며, 수송에 상관없이 작동합니다. 기본적으로, 모두 유효성 검사가 실패할 때 HTTP 예외를 던집니다. 전송 이해가 길에 오류를 보고하려면 <code>WsException</code> 또는 <code>RpcException</code>를 <code>exceptionFactory</code> 옵션에서 반환하십시오.</p>
<pre data-lang="typescript"><code>new StandardSchemaValidationPipe({
  exceptionFactory: (issues) =&gt;
    new WsException(issues.map((issue) =&gt; issue.message)),
});</code></pre>
<h2 id="learn-more">더 알아보기.</h2>
<p>사용자 정의 검증자, 오류 메시지 및 클래스 유효성 검사기에 대한 자세한 내용을 읽어보십시오. schema 라이브러리의 경우 <a href="https://zod.dev/">Zod</a>, <a href="https://valibot.dev/">Valibot</a> 및 <a href="https://arktype.io/">ArkType</a> 문서와 Standard Schema 호환 라이브러리 목록을 참조하십시오. <a href="https://github.com/typestack/class-validator">↗ class-validator</a> <a href="https://standardschema.dev/schema#what-schema-libraries-implement-the-spec">↗ Standard Schema compatible libraries</a></p>
`,
  en: `<p>Validate every piece of data a web application receives before acting on it. Nest provides several pipes that validate incoming requests automatically:</p>
<ul>
<li><code>ValidationPipe</code> validates classes decorated with <a href="https://github.com/typestack/class-validator">class-validator</a> rules.</li>
<li><code>StandardSchemaValidationPipe</code> validates schemas written with <a href="https://zod.dev/">Zod</a>, <a href="https://valibot.dev/">Valibot</a>, <a href="https://arktype.io/">ArkType</a>, or any other <a href="https://standardschema.dev/">Standard Schema</a> compatible library.</li>
<li><code>ParseIntPipe</code>, <code>ParseBoolPipe</code>, <code>ParseArrayPipe</code>, and <code>ParseUUIDPipe</code> validate and convert individual values.</li>
</ul>
<h2 id="overview">Overview</h2>
<p>The <a href="#/pipes">Pipes</a> chapter explains how pipes work and how to bind them to parameters, route handlers, controllers, or the whole application. This chapter builds on it and covers real-world use of the two validation pipes.</p>
<p>The pipes differ in where the validation rules live:</p>
<ul>
<li>With <code>ValidationPipe</code>, rules are decorators on a <strong>DTO class</strong>, and the class is also the parameter's TypeScript type. This approach integrates with the <a href="#/application/validation#mapped-types">mapped types</a> utilities and with the Swagger CLI plugin.</li>
<li>With <code>StandardSchemaValidationPipe</code>, rules are a <strong>schema object</strong>, and the parameter's TypeScript type is inferred from the schema. Schemas compose with the methods of their library, and no class or reflection metadata is involved.</li>
</ul>
<p>Both pipes can be registered at the same time. <code>ValidationPipe</code> only validates parameters typed with a class, and <code>StandardSchemaValidationPipe</code> only validates parameters that declare a schema, so you can adopt schemas incrementally in an existing application.</p>
<h2 id="using-the-built-in-validationpipe">Using the built-in ValidationPipe</h2>
<p>To begin using it, first install the required dependencies.</p>
<pre data-lang="bash"><code>$ npm i --save class-validator class-transformer</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>ValidationPipe</code> is exported from the <code>@nestjs/common</code> package.</p>
</blockquote>
<p>Because this pipe uses the <a href="https://github.com/typestack/class-validator"><code>class-validator</code></a> and <a href="https://github.com/typestack/class-transformer"><code>class-transformer</code></a> libraries, it supports many options. Pass them in a configuration object to the pipe's constructor. The pipe's own options are:</p>
<pre data-lang="typescript"><code>export interface ValidationPipeOptions extends ValidatorOptions {
  transform?: boolean;
  disableErrorMessages?: boolean;
  exceptionFactory?: (errors: ValidationError[]) =&gt; any;
  errorFormat?: 'list' | 'grouped';
  maxErrorMessagesLength?: number;
}</code></pre>
<p>In addition to these, all <code>class-validator</code> options (inherited from the <code>ValidatorOptions</code> interface) are available:</p>
<table>
<tr>
<th>Option</th>
<th>Type</th>
<th>Description</th>
</tr>
<tr>
<td><code>enableDebugMessages</code></td>
<td><code>boolean</code></td>
<td>If set to true, validator will print extra warning messages to the console when something is not right.</td>
</tr>
<tr>
<td><code>skipUndefinedProperties</code></td>
<td><code>boolean</code></td>
<td>If set to true then validator will skip validation of all properties that are undefined in the validating object.</td>
</tr>
<tr>
<td><code>skipNullProperties</code></td>
<td><code>boolean</code></td>
<td>If set to true then validator will skip validation of all properties that are null in the validating object.</td>
</tr>
<tr>
<td><code>skipMissingProperties</code></td>
<td><code>boolean</code></td>
<td>If set to true then validator will skip validation of all properties that are null or undefined in the validating object.</td>
</tr>
<tr>
<td><code>whitelist</code></td>
<td><code>boolean</code></td>
<td>If set to true, validator will strip validated (returned) object of any properties that do not use any validation decorators.</td>
</tr>
<tr>
<td><code>forbidNonWhitelisted</code></td>
<td><code>boolean</code></td>
<td>If set to true, instead of stripping non-whitelisted properties validator will throw an exception.</td>
</tr>
<tr>
<td><code>forbidUnknownValues</code></td>
<td><code>boolean</code></td>
<td>If set to true, attempts to validate unknown objects fail immediately.</td>
</tr>
<tr>
<td><code>disableErrorMessages</code></td>
<td><code>boolean</code></td>
<td>If set to true, validation errors will not be returned to the client.</td>
</tr>
<tr>
<td><code>errorHttpStatusCode</code></td>
<td><code>number</code></td>
<td>This setting allows you to specify which exception type will be used in case of an error. By default it throws <code>BadRequestException</code>.</td>
</tr>
<tr>
<td><code>exceptionFactory</code></td>
<td><code>Function</code></td>
<td>Takes an array of the validation errors and returns an exception object to be thrown.</td>
</tr>
<tr>
<td><code>groups</code></td>
<td><code>string[]</code></td>
<td>Groups to be used during validation of the object.</td>
</tr>
<tr>
<td><code>always</code></td>
<td><code>boolean</code></td>
<td>Set default for <code>always</code> option of decorators. Default can be overridden in decorator options.</td>
</tr>
<tr>
<td><code>strictGroups</code></td>
<td><code>boolean</code></td>
<td>If <code>groups</code> is not given or is empty, ignore decorators with at least one group.</td>
</tr>
<tr>
<td><code>dismissDefaultMessages</code></td>
<td><code>boolean</code></td>
<td>If set to true, the validation will not use default messages. Error message always will be <code>undefined</code>        if
      its not explicitly set.</td>
</tr>
<tr>
<td><code>validationError.target</code></td>
<td><code>boolean</code></td>
<td>Indicates if target should be exposed in <code>ValidationError</code>. <code>ValidationPipe</code> sets it to <code>false</code> by default, so an <code>exceptionFactory</code> that reads <code>error.target</code> gets <code>undefined</code> unless this is set to <code>true</code>.</td>
</tr>
<tr>
<td><code>validationError.value</code></td>
<td><code>boolean</code></td>
<td>Indicates if validated value should be exposed in <code>ValidationError</code>.</td>
</tr>
<tr>
<td><code>stopAtFirstError</code></td>
<td><code>boolean</code></td>
<td>When set to true, validation of the given property will stop after encountering the first error. Defaults to false.</td>
</tr>
<tr>
<td><code>errorFormat</code></td>
<td><code>'list' | 'grouped'</code></td>
<td>Specifies the format of validation error messages. <code>'list'</code> (default) returns an array of error message strings. <code>'grouped'</code> returns an object with property paths as keys and arrays of unmodified error messages as values, preserving custom validation messages without prepending parent path prefixes.</td>
</tr>
<tr>
<td><code>maxErrorMessagesLength</code></td>
<td><code>number</code></td>
<td>Maximum total length, in characters, of the messages in an error response of the built-in exception factory. The errors past it are left out, and a last message says so. Set to <code>Infinity</code> to lift the limit. A value that isn't a number, such as the <code>NaN</code> that <code>Number()</code> makes of an unset environment variable, gets the default. Defaults to <code>1000000</code>.</td>
</tr>
</table>
<blockquote>
<p><strong>Notice</strong> Find more information about the <code>class-validator</code> package in its <a href="https://github.com/typestack/class-validator">repository</a>.</p>
</blockquote>
<h2 id="auto-validation">Auto-validation</h2>
<p>Start by binding <code>ValidationPipe</code> at the application level, so that every endpoint is protected from receiving invalid data.</p>
<pre data-lang="typescript"><code>async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe());
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p>To test the pipe, create a basic endpoint:</p>
<pre data-lang="typescript"><code>@Post()
create(@Body() createUserDto: CreateUserDto) {
  return 'This action adds a new user';
}</code></pre>
<blockquote>
<p><strong>Hint</strong> TypeScript does not emit metadata for <strong>generics or interfaces</strong>, so <code>ValidationPipe</code> cannot validate DTOs declared with them. Use concrete classes for your DTOs.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> Don't import DTOs with a type-only import, because type-only imports are erased at runtime. Write <code>import { CreateUserDto }</code> instead of <code>import type { CreateUserDto }</code>.</p>
</blockquote>
<p>Next, add validation rules to the <code>CreateUserDto</code> with the decorators provided by the <code>class-validator</code> package (see the <a href="https://github.com/typestack/class-validator#validation-decorators">full list</a>). Every route that uses <code>CreateUserDto</code> then enforces these rules.</p>
<pre data-lang="typescript"><code>import { IsEmail, IsNotEmpty } from 'class-validator';

export class CreateUserDto {
  @IsEmail()
  email: string;

  @IsNotEmpty()
  password: string;
}</code></pre>
<p>With these rules in place, a request whose body contains an invalid <code>email</code> property receives a <code>400 Bad Request</code> response with the following body:</p>
<pre data-lang="json"><code>{
  "statusCode": 400,
  "error": "Bad Request",
  "message": ["email must be an email"]
}</code></pre>
<p><code>ValidationPipe</code> validates other parts of the request as well. For example, to accept only numeric values for the <code>:id</code> path parameter, use the following construct:</p>
<pre data-lang="typescript"><code>@Get(':id')
findOne(@Param() params: FindOneParams) {
  return 'This action returns a user';
}</code></pre>
<p>Like a DTO, <code>FindOneParams</code> is a class that defines validation rules with <code>class-validator</code>:</p>
<pre data-lang="typescript"><code>import { IsNumberString } from 'class-validator';

export class FindOneParams {
  @IsNumberString()
  id: string;
}</code></pre>
<blockquote>
<p><strong>Warning</strong> <code>@IsOptional()</code> skips a property's other validators when its value is <code>null</code>, not only when it's <code>undefined</code>. A body such as <code>{"title": null}</code> passes validation, and the <code>null</code> can reach your database. For a property that may be left out but must not be <code>null</code>, use <code>@ValidateIf((_, value) =&gt; value !== undefined)</code> in place of <code>@IsOptional()</code>, together with the property's other validators.</p>
</blockquote>
<h2 id="disable-detailed-errors">Disable detailed errors</h2>
<p>Error messages explain what was wrong with a request, but some production environments prefer not to expose them. To disable detailed errors, pass an options object to the <code>ValidationPipe</code>:</p>
<pre data-lang="typescript"><code>app.useGlobalPipes(
  new ValidationPipe({
    disableErrorMessages: true,
  }),
);</code></pre>
<p>As a result, the response body no longer contains detailed error messages.</p>
<h2 id="stripping-properties">Stripping properties</h2>
<p><code>ValidationPipe</code> can also filter out properties that the route handler should not receive. When you <strong>whitelist</strong> the acceptable properties, any property not included in the whitelist is stripped from the resulting object. For example, if the handler expects <code>email</code> and <code>password</code>, but a request also includes an <code>age</code> property, <code>age</code> is removed from the resulting DTO. To enable this behavior, set <code>whitelist</code> to <code>true</code>.</p>
<pre data-lang="typescript"><code>app.useGlobalPipes(
  new ValidationPipe({
    whitelist: true,
  }),
);</code></pre>
<p>With this option enabled, properties without any decorator in the validation class are removed.</p>
<p>Alternatively, you can reject requests that contain non-whitelisted properties with an error response. To do so, set <code>forbidNonWhitelisted</code> to <code>true</code> in addition to <code>whitelist</code>.</p>
<h2 id="transform-payload-objects">Transform payload objects</h2>
<p>Payloads arrive over the network as plain JavaScript objects. <code>ValidationPipe</code> can transform them into instances of their DTO classes. To enable auto-transformation, set <code>transform</code> to <code>true</code>. You can do this at the method level:</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@Post()
@UsePipes(new ValidationPipe({ transform: true }))
async create(@Body() createCatDto: CreateCatDto) {
  this.catsService.create(createCatDto);
}</code></pre>
<p>To enable this behavior globally, set the option on a global pipe:</p>
<pre data-lang="typescript"><code>app.useGlobalPipes(
  new ValidationPipe({
    transform: true,
  }),
);</code></pre>
<p>With auto-transformation enabled, <code>ValidationPipe</code> also converts primitive types. In the following example, the <code>findOne()</code> method takes the <code>id</code> path parameter as an argument:</p>
<pre data-lang="typescript"><code>@Get(':id')
findOne(@Param('id') id: number) {
  console.log(typeof id === 'number'); // true
  return 'This action returns a user';
}</code></pre>
<p>Path parameters and query parameters always arrive as strings. Because the method signature declares <code>id</code> as a <code>number</code>, <code>ValidationPipe</code> converts the string identifier to a number.</p>
<h2 id="explicit-conversion">Explicit conversion</h2>
<p>The previous section showed how <code>ValidationPipe</code> implicitly converts query and path parameters based on their declared types. That conversion requires auto-transformation to be enabled.</p>
<p>With auto-transformation disabled, you can convert values explicitly with <code>ParseIntPipe</code> or <code>ParseBoolPipe</code>. There is no <code>ParseStringPipe</code>, because path and query parameters are already strings.</p>
<pre data-lang="typescript"><code>@Get(':id')
findOne(
  @Param('id', ParseIntPipe) id: number,
  @Query('sort', ParseBoolPipe) sort: boolean,
) {
  console.log(typeof id === 'number'); // true
  console.log(typeof sort === 'boolean'); // true
  return 'This action returns a user';
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>ParseIntPipe</code> and <code>ParseBoolPipe</code> are exported from the <code>@nestjs/common</code> package.</p>
</blockquote>
<h2 id="mapped-types">Mapped types</h2>
<p>Features such as <strong>CRUD</strong> (Create/Read/Update/Delete) often need several variants of a base type. Nest provides utility functions that perform these type transformations.</p>
<blockquote>
<p><strong>Warning</strong> If your application uses the <code>@nestjs/swagger</code> package, see <a href="#/openapi/mapped-types">this chapter</a> for more information about mapped types. Likewise, if you use the <code>@nestjs/graphql</code> package, see <a href="#/graphql/mapped-types">this chapter</a>. Both packages rely heavily on type metadata, so they export their own versions of these utilities. Importing them from <code>@nestjs/mapped-types</code> instead of <code>@nestjs/swagger</code> or <code>@nestjs/graphql</code> can cause undocumented side effects.</p>
</blockquote>
<p>Input validation types (DTOs) often come in <strong>create</strong> and <strong>update</strong> variants of the same type: the <strong>create</strong> variant requires all fields, while the <strong>update</strong> variant makes them optional. The mapped types utilities derive such variants without repeating the property declarations or their validation decorators. Consider the following <strong>create</strong> type:</p>
<pre data-lang="typescript"><code>export class CreateCatDto {
  name: string;
  age: number;
  breed: string;
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>PartialType()</code>, <code>PickType()</code>, <code>OmitType()</code>, and <code>IntersectionType()</code> are imported from the <code>@nestjs/mapped-types</code> package.</p>
</blockquote>
<p>The <code>PartialType()</code> function returns a type (class) with all the properties of the input type set to optional:</p>
<pre data-lang="typescript"><code>export class UpdateCatDto extends PartialType(CreateCatDto) {}</code></pre>
<blockquote>
<p><strong>Hint</strong> Like <code>@IsOptional()</code>, <code>PartialType()</code> skips validation for <code>null</code> as well as <code>undefined</code>. To validate <code>null</code> and skip only <code>undefined</code>, pass <code>{ skipNullProperties: false }</code> as the second argument.</p>
</blockquote>
<p>The <code>PickType()</code> function constructs a type from a subset of the input type's properties:</p>
<pre data-lang="typescript"><code>export class UpdateCatAgeDto extends PickType(CreateCatDto, ['age'] as const) {}</code></pre>
<p>The <code>OmitType()</code> function constructs a type with every property of the input type <strong>except</strong> the listed ones. The second argument is an array of property names:</p>
<pre data-lang="typescript"><code>export class UpdateCatDto extends OmitType(CreateCatDto, ['name'] as const) {}</code></pre>
<p>The <code>IntersectionType()</code> function combines the properties of two types into one new type (class). For example, given an additional type:</p>
<pre data-lang="typescript"><code>export class AdditionalCatInfo {
  color: string;
}</code></pre>
<p>The following type contains the properties of both:</p>
<pre data-lang="typescript"><code>export class UpdateCatDto extends IntersectionType(
  CreateCatDto,
  AdditionalCatInfo,
) {}</code></pre>
<p>The type mapping utility functions are composable. For example, the following type has all of the properties of <code>CreateCatDto</code> except <code>name</code>, all set to optional:</p>
<pre data-lang="typescript"><code>export class UpdateCatDto extends PartialType(
  OmitType(CreateCatDto, ['name'] as const),
) {}</code></pre>
<h2 id="parsing-and-validating-arrays">Parsing and validating arrays</h2>
<p>TypeScript does not emit metadata for generic types such as arrays, so <code>ValidationPipe</code> cannot validate the elements of an array parameter. In the following code, the elements of <code>createUserDtos</code> are not validated:</p>
<pre data-lang="typescript"><code>@Post()
createBulk(@Body() createUserDtos: CreateUserDto[]) {
  return 'This action adds new users';
}</code></pre>
<p>To validate the array, create a dedicated class with a property that wraps the array, or use the <code>ParseArrayPipe</code>:</p>
<pre data-lang="typescript"><code>@Post()
createBulk(
  @Body(new ParseArrayPipe({ items: CreateUserDto }))
  createUserDtos: CreateUserDto[],
) {
  return 'This action adds new users';
}</code></pre>
<p><code>ParseArrayPipe</code> is also useful for parsing query parameters. Consider a <code>findByIds()</code> method that returns users based on identifiers passed in the query string:</p>
<pre data-lang="typescript"><code>@Get()
findByIds(
  @Query('ids', new ParseArrayPipe({ items: Number, separator: ',' }))
  ids: number[],
) {
  return 'This action returns users by ids';
}</code></pre>
<p>This construction parses and validates the query parameters of a request such as the following:</p>
<pre data-lang="bash"><code>GET /?ids=1,2,3</code></pre>
<p>By default, <code>ParseArrayPipe</code> rejects the array at its first invalid item. With the <code>stopAtFirstError</code> option set to <code>false</code>, it validates every item and reports the errors of all the invalid ones, each prefixed with the index of its item, such as <code>[2] email must be an email</code>. The <code>maxErrorMessagesLength</code> option, which <code>ParseArrayPipe</code> takes like <code>ValidationPipe</code>, then applies to the messages of all the items together: once they reach it, the next invalid item ends the validation, the items after it aren't validated, and a last message says that errors were left out. With a custom <code>exceptionFactory</code>, this limit doesn't apply.</p>
<h2 id="schema-based-validation">Schema-based validation</h2>
<p>The <code>StandardSchemaValidationPipe</code> validates values against schemas instead of decorated classes. It accepts any schema that implements the <a href="https://standardschema.dev/">Standard Schema</a> specification, which includes <a href="https://zod.dev/">Zod</a>, <a href="https://valibot.dev/">Valibot</a>, and <a href="https://arktype.io/">ArkType</a>. The schema is the single source of truth for a payload: it validates the value at runtime, and its inferred type is the handler parameter's TypeScript type. The examples in this section use Zod.</p>
<pre data-lang="bash"><code>$ npm i --save zod</code></pre>
<p>Define a schema and infer the DTO type from it:</p>
<pre data-lang='typescript title="create-user.dto.ts"'><code>import { z } from 'zod';

export const createUserSchema = z.object({
  email: z.email(),
  password: z.string().min(8),
  displayName: z.string().max(50).optional(),
});

export type CreateUserDto = z.infer&lt;typeof createUserSchema&gt;;</code></pre>
<p>Next, bind the pipe at the application level:</p>
<pre data-lang='typescript title="main.ts"'><code>import { StandardSchemaValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new StandardSchemaValidationPipe());
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p>Then attach the schema to a parameter with the <code>schema</code> option of the parameter decorator:</p>
<pre data-lang='typescript title="users.controller.ts"'><code>@Post()
create(@Body({ schema: createUserSchema }) createUserDto: CreateUserDto) {
  return this.usersService.create(createUserDto);
}</code></pre>
<p>The pipe validates only the parameters that declare a schema and passes every other value through unchanged, so binding it globally is safe. If the request body doesn't match the schema, the application responds with <code>400 Bad Request</code>. Each message is prefixed with the path of the invalid property:</p>
<pre data-lang="json"><code>{
  "statusCode": 400,
  "error": "Bad Request",
  "message": [
    "email: Invalid email address",
    "password: Too small: expected string to have &gt;=8 characters"
  ]
}</code></pre>
<p>The <code>schema</code> option is supported by <code>@Body()</code>, <code>@Query()</code>, and <code>@Param()</code>, as well as by <code>@MessageBody()</code> in <a href="#/websockets/gateways">gateways</a> and <code>@Payload()</code> in <a href="#/microservices/basics">microservices</a>. Pass it as the only argument to validate the whole object, or after a property name to validate a single value:</p>
<pre data-lang="typescript"><code>@Post('invitations')
invite(@Body('email', { schema: z.email() }) email: string) {
  return this.usersService.invite(email);
}</code></pre>
<h2 id="coercion-and-transformation">Coercion and transformation</h2>
<p>Path parameters and query parameters always arrive as strings. Coercing schemas, such as <code>z.coerce.number()</code>, convert them before validating:</p>
<pre data-lang="typescript"><code>@Get(':id')
findOne(@Param('id', { schema: z.coerce.number().int().positive() }) id: number) {
  return this.usersService.findOne(id);
}</code></pre>
<p>Schemas can also apply defaults and transformations. The following schema describes the query string of a paginated list:</p>
<pre data-lang='typescript title="list-users-query.dto.ts"'><code>import { z } from 'zod';

export const listUsersQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  search: z.string().trim().optional(),
});

export type ListUsersQuery = z.infer&lt;typeof listUsersQuerySchema&gt;;</code></pre>
<pre data-lang="typescript"><code>@Get()
findAll(@Query({ schema: listUsersQuerySchema }) query: ListUsersQuery) {
  return this.usersService.findAll(query);
}</code></pre>
<p>For the request <code>GET /users?page=2&amp;search=%20kamil%20</code>, the handler receives <code>page</code> as the number <code>2</code>, <code>limit</code> as the default <code>20</code>, and <code>search</code> as the trimmed string <code>'kamil'</code>.</p>
<p>By default, the pipe passes the schema's <strong>output</strong> to the handler, so coercion, defaults, and transformations take effect. To validate the value but pass the original input through unchanged, set <code>transform</code> to <code>false</code>. In that case, type the parameter with the schema's input type (<code>z.input&lt;typeof schema&gt;</code> in Zod).</p>
<h2 id="unknown-properties">Unknown properties</h2>
<p>How a schema treats properties it doesn't declare is decided by the schema itself, not by the pipe. In Zod:</p>
<ul>
<li><code>z.object()</code> strips unknown properties, like the <code>whitelist</code> option of <code>ValidationPipe</code>.</li>
<li><code>z.strictObject()</code> rejects them, like the <code>forbidNonWhitelisted</code> option. The error message is <code>Unrecognized key: "age"</code>.</li>
<li><code>z.looseObject()</code> keeps them.</li>
</ul>
<h2 id="deriving-schemas">Deriving schemas</h2>
<p>The <a href="#/application/validation#mapped-types">mapped types</a> utilities derive new DTO classes from existing ones. With schemas, the library's own methods serve the same purpose:</p>
<pre data-lang='typescript title="update-user.dto.ts"'><code>import { z } from 'zod';
import { createUserSchema } from './create-user.dto.js';

// All properties optional, like PartialType()
export const updateUserSchema = createUserSchema.partial();

// Only the listed properties, like PickType()
export const changeEmailSchema = createUserSchema.pick({ email: true });

// Every property except the listed ones, like OmitType()
export const publicProfileSchema = createUserSchema.omit({ password: true });

// Additional properties, like IntersectionType()
export const createAdminSchema = createUserSchema.extend({
  role: z.enum(['admin', 'editor']),
});

export type UpdateUserDto = z.infer&lt;typeof updateUserSchema&gt;;</code></pre>
<p>Arrays need no special handling either. Wrap the item schema in <code>z.array()</code>, and every element is validated:</p>
<pre data-lang="typescript"><code>@Post('bulk')
createBulk(
  @Body({ schema: z.array(createUserSchema) }) createUserDtos: CreateUserDto[],
) {
  return this.usersService.createMany(createUserDtos);
}</code></pre>
<p>A message for an invalid element is prefixed with its index, e.g., <code>1.email: Invalid email address</code>.</p>
<h2 id="validating-custom-decorators">Validating custom decorators</h2>
<p>Parameter decorators created with <a href="#/custom-decorators"><code>createParamDecorator()</code></a> accept the <code>schema</code> option too. For example, the following decorator extracts a tenant identifier from a request header:</p>
<pre data-lang='typescript title="tenant-id.decorator.ts"'><code>import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const TenantId = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) =&gt;
    ctx.switchToHttp().getRequest().headers['x-tenant-id'],
);</code></pre>
<pre data-lang="typescript"><code>@Get()
findAll(@TenantId({ schema: z.uuid() }) tenantId: string) {
  return this.projectsService.findAll(tenantId);
}</code></pre>
<p>The pipe skips custom decorators unless you enable the <code>validateCustomDecorators</code> option:</p>
<pre data-lang="typescript"><code>app.useGlobalPipes(
  new StandardSchemaValidationPipe({
    validateCustomDecorators: true,
  }),
);</code></pre>
<h2 id="schema-validation-options">Schema validation options</h2>
<p>The <code>StandardSchemaValidationPipe</code> constructor accepts the following options:</p>
<table>
<tr>
<th>Option</th>
<th>Type</th>
<th>Description</th>
</tr>
<tr>
<td><code>transform</code></td>
<td><code>boolean</code></td>
<td>If <code>true</code>, the handler receives the value produced by the schema. If <code>false</code>, it receives the original input after successful validation. Default: <code>true</code>.</td>
</tr>
<tr>
<td><code>validateCustomDecorators</code></td>
<td><code>boolean</code></td>
<td>If <code>true</code>, parameters of custom decorators created with <code>createParamDecorator()</code> are validated as well. Default: <code>false</code>.</td>
</tr>
<tr>
<td><code>validateOptions</code></td>
<td><code>Record&lt;string, unknown&gt;</code></td>
<td>Options forwarded to the schema's <code>~standard.validate()</code> method, for libraries that support them.</td>
</tr>
<tr>
<td><code>errorHttpStatusCode</code></td>
<td><code>number</code></td>
<td>The HTTP status code of the exception thrown when validation fails. Default: <code>400</code>.</td>
</tr>
<tr>
<td><code>exceptionFactory</code></td>
<td><code>Function</code></td>
<td>Receives the array of validation issues and returns the exception to throw.</td>
</tr>
<tr>
<td><code>maxErrorMessagesLength</code></td>
<td><code>number</code></td>
<td>Maximum total length, in characters, of the messages in an error response of the built-in exception factory, counting the path that comes with each message. The issues past it are left out, and a last message says so. A custom <code>exceptionFactory</code> receives every issue. Set to <code>Infinity</code> to lift the limit. A value that isn't a number, such as the <code>NaN</code> that <code>Number()</code> makes of an unset environment variable, gets the default. Default: <code>1000000</code>.</td>
</tr>
</table>
<p>Use <code>exceptionFactory</code> to change the shape of the error response. Each issue has a <code>message</code> and, for nested values, a <code>path</code> whose segments are either property keys or objects with a <code>key</code> property:</p>
<pre data-lang="typescript"><code>app.useGlobalPipes(
  new StandardSchemaValidationPipe({
    exceptionFactory: (issues) =&gt;
      new UnprocessableEntityException({
        message: 'Validation failed',
        errors: issues.map((issue) =&gt; ({
          path: issue.path
            ?.map((segment) =&gt; (typeof segment === 'object' ? segment.key : segment))
            .join('.'),
          message: issue.message,
        })),
      }),
  }),
);</code></pre>
<p>With this factory, an invalid request produces a <code>422 Unprocessable Entity</code> response:</p>
<pre data-lang="json"><code>{
  "message": "Validation failed",
  "errors": [
    { "path": "email", "message": "Invalid email address" },
    { "path": "password", "message": "Too small: expected string to have &gt;=8 characters" }
  ]
}</code></pre>
<h2 id="other-schema-libraries">Other schema libraries</h2>
<p>Nothing in the pipe is specific to Zod. The same <code>schema</code> option accepts a Valibot schema:</p>
<pre data-lang="typescript"><code>import * as v from 'valibot';

export const createUserSchema = v.object({
  email: v.pipe(v.string(), v.email()),
  password: v.pipe(v.string(), v.minLength(8)),
});

export type CreateUserDto = v.InferOutput&lt;typeof createUserSchema&gt;;</code></pre>
<p>Or an ArkType schema:</p>
<pre data-lang="typescript"><code>import { type } from 'arktype';

export const createUserSchema = type({
  email: 'string.email',
  password: 'string &gt;= 8',
});

export type CreateUserDto = typeof createUserSchema.infer;</code></pre>
<p>Error messages come from the library, so their wording differs between libraries.</p>
<blockquote>
<p><strong>Hint</strong> The same schemas can describe your API in the OpenAPI document. See <a href="#/openapi/introduction#standard-schema-zod-valibot">Standard Schema (Zod, Valibot)</a> in the OpenAPI chapter.</p>
</blockquote>
<p>A working example is available <a href="https://github.com/nestjs/nest/tree/master/sample/35-zod-validation">here</a>.</p>
<h2 id="websockets-and-microservices">WebSockets and Microservices</h2>
<p>While this chapter shows examples using HTTP applications (e.g., Express or Fastify), both <code>ValidationPipe</code> and <code>StandardSchemaValidationPipe</code> work the same for WebSockets and microservices, regardless of the transport. By default, both throw an HTTP exception when validation fails. To report errors in a way the transport understands, return a <code>WsException</code> or an <code>RpcException</code> from the <code>exceptionFactory</code> option:</p>
<pre data-lang="typescript"><code>new StandardSchemaValidationPipe({
  exceptionFactory: (issues) =&gt;
    new WsException(issues.map((issue) =&gt; issue.message)),
});</code></pre>
<h2 id="learn-more">Learn more</h2>
<p>Read more about custom validators, error messages, and available decorators in the <a href="https://github.com/typestack/class-validator">class-validator</a> repository. For schema libraries, see the <a href="https://zod.dev/">Zod</a>, <a href="https://valibot.dev/">Valibot</a>, and <a href="https://arktype.io/">ArkType</a> documentation, and the list of <a href="https://standardschema.dev/schema#what-schema-libraries-implement-the-spec">Standard Schema compatible libraries</a>.</p>
`
})
