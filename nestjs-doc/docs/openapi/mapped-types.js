registerDocument("/openapi/mapped-types", {
  ko: `<p><strong>CRUD</strong> (Create/Read/Update/Delete)와 같은 기능을 구축함에 따라 기본 유형의 변형을 구성하는 데 종종 유용합니다. Nest는 이 작업을 더 편리하게 만들기 위해 유형의 변환을 수행하는 몇 가지 유틸리티 기능을 제공합니다.</p>
<h2 id="partial">Partial</h2>
<p>입력 유효성 검사 유형 (또한 DTO라고 함)을 구축 할 때, 그것은 종종 같은 유형에 생성 및 업데이트 변형을 구축하는 데 유용합니다. 예를 들어, 생성 변형은 모든 필드를 요구할 수 있으며 업데이트 변형은 모든 필드가 선택될 수 있습니다.</p>
<p>Nest는 <code>PartialType()</code> 유틸리티 기능을 제공하여 이 작업을 쉽게 만들고 보일러 플레이트를 최소화합니다.</p>
<p><code>PartialType()</code> 함수는 입력 유형의 모든 속성을 가진 유형 (class)를 선택으로 반환합니다. 예를 들어, 다음과 같이 생성 유형이 있습니다.</p>
<pre data-lang="typescript"><code>import { ApiProperty } from '@nestjs/swagger';

export class CreateCatDto {
  @ApiProperty()
  name: string;

  @ApiProperty()
  age: number;

  @ApiProperty()
  breed: string;
}</code></pre>
<p>기본적으로, 이 필드의 모든 필가져오기니다. 동일한 필드와 유형을 만들기 위해, 그러나 각 선택 사항, 사용 <code>PartialType()</code> 클래스 참조 (<code>CreateCatDto</code>) 인수로:</p>
<pre data-lang="typescript"><code>export class UpdateCatDto extends PartialType(CreateCatDto) {}</code></pre>
<blockquote>
<p><code>PartialType()</code> 함수는 <code>@nestjs/swagger</code> 패키지에서 가져온다.</p>
</blockquote>
<h2 id="pick">선택</h2>
<p><code>PickType()</code> 함수는 입력 유형의 속성을 선택하여 새로운 유형 (class)을 구성합니다. 예를 들어, 다음과 같은 유형으로 시작하십시오.</p>
<pre data-lang="typescript"><code>import { ApiProperty } from '@nestjs/swagger';

export class CreateCatDto {
  @ApiProperty()
  name: string;

  @ApiProperty()
  age: number;

  @ApiProperty()
  breed: string;
}</code></pre>
<p><code>PickType()</code> 유틸리티 기능을 사용하여이 클래스에서 속성 세트를 선택할 수 있습니다.</p>
<pre data-lang="typescript"><code>export class UpdateCatAgeDto extends PickType(CreateCatDto, ['age'] as const) {}</code></pre>
<blockquote>
<p><code>PickType()</code> 함수는 <code>@nestjs/swagger</code> 패키지에서 가져온다.</p>
</blockquote>
<h2 id="omit">Omit</h2>
<p><code>OmitType()</code> 함수는 입력 유형에서 모든 속성을 선택하여 입력한 다음 특정 키 세트를 제거함으로써 유형을 구성합니다. 예를 들어, 같은 유형으로 시작된 suppose:</p>
<pre data-lang="typescript"><code>import { ApiProperty } from '@nestjs/swagger';

export class CreateCatDto {
  @ApiProperty()
  name: string;

  @ApiProperty()
  age: number;

  @ApiProperty()
  breed: string;
}</code></pre>
<p><code>name</code>을 제외한 모든 속성을 가진 파생된 유형을 생성할 수 있습니다. 이 구성에서는, <code>OmitType()</code>의 두 번째 인수는 속성 이름의 배열입니다.</p>
<pre data-lang="typescript"><code>export class UpdateCatDto extends OmitType(CreateCatDto, ['name'] as const) {}</code></pre>
<blockquote>
<p><code>OmitType()</code> 함수는 <code>@nestjs/swagger</code> 패키지에서 가져온다.</p>
</blockquote>
<h2 id="intersection">Intersection</h2>
<p><code>IntersectionType()</code> 함수는 두 가지 이상의 타입과 하나의 새로운 타입(class)을 결합합니다. 예를 들어, 두 가지 유형과 함께 시작해 보세요.</p>
<pre data-lang="typescript"><code>import { ApiProperty } from '@nestjs/swagger';

export class CreateCatDto {
  @ApiProperty()
  name: string;

  @ApiProperty()
  breed: string;
}

export class AdditionalCatInfo {
  @ApiProperty()
  color: string;
}</code></pre>
<p>모든 유형의 특성을 결합하는 새로운 유형을 생성할 수 있습니다:</p>
<pre data-lang="typescript"><code>export class UpdateCatDto extends IntersectionType(
  CreateCatDto,
  AdditionalCatInfo,
) {}</code></pre>
<blockquote>
<p><code>IntersectionType()</code> 함수는 <code>@nestjs/swagger</code> 패키지에서 가져온다.</p>
</blockquote>
<h2 id="composition">제품정보</h2>
<p>mapping 유틸리티 함수는 composable 입니다. 예를 들어, 다음에는 <code>CreateCatDto</code> 유형의 모든 속성을 가지고있는 유형 (클래스)를 <code>name</code>, 그 속성과 옵션으로 설정 :</p>
<pre data-lang="typescript"><code>export class UpdateCatDto extends PartialType(
  OmitType(CreateCatDto, ['name'] as const),
) {}</code></pre>
`,
  en: `<p>As you build out features like <strong>CRUD</strong> (Create/Read/Update/Delete), it's often useful to construct variants of a base entity type. Nest provides several utility functions that perform type transformations to make this task more convenient.</p>
<h2 id="partial">Partial</h2>
<p>When building input validation types (also called DTOs), it's often useful to build <strong>create</strong> and <strong>update</strong> variations on the same type. For example, the <strong>create</strong> variant may require all fields, while the <strong>update</strong> variant may make all fields optional.</p>
<p>Nest provides the <code>PartialType()</code> utility function to make this task easier and minimize boilerplate.</p>
<p>The <code>PartialType()</code> function returns a type (class) with all the properties of the input type set to optional. For example, suppose you have a <strong>create</strong> type as follows:</p>
<pre data-lang="typescript"><code>import { ApiProperty } from '@nestjs/swagger';

export class CreateCatDto {
  @ApiProperty()
  name: string;

  @ApiProperty()
  age: number;

  @ApiProperty()
  breed: string;
}</code></pre>
<p>By default, all of these fields are required. To create a type with the same fields, but with each one optional, use <code>PartialType()</code> and pass the class reference (<code>CreateCatDto</code>) as an argument:</p>
<pre data-lang="typescript"><code>export class UpdateCatDto extends PartialType(CreateCatDto) {}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>PartialType()</code> function is imported from the <code>@nestjs/swagger</code> package.</p>
</blockquote>
<h2 id="pick">Pick</h2>
<p>The <code>PickType()</code> function constructs a new type (class) by picking a set of properties from an input type. For example, suppose you start with a type like:</p>
<pre data-lang="typescript"><code>import { ApiProperty } from '@nestjs/swagger';

export class CreateCatDto {
  @ApiProperty()
  name: string;

  @ApiProperty()
  age: number;

  @ApiProperty()
  breed: string;
}</code></pre>
<p>You can pick a set of properties from this class using the <code>PickType()</code> utility function:</p>
<pre data-lang="typescript"><code>export class UpdateCatAgeDto extends PickType(CreateCatDto, ['age'] as const) {}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>PickType()</code> function is imported from the <code>@nestjs/swagger</code> package.</p>
</blockquote>
<h2 id="omit">Omit</h2>
<p>The <code>OmitType()</code> function constructs a type by picking all properties from an input type and then removing a particular set of keys. For example, suppose you start with a type like:</p>
<pre data-lang="typescript"><code>import { ApiProperty } from '@nestjs/swagger';

export class CreateCatDto {
  @ApiProperty()
  name: string;

  @ApiProperty()
  age: number;

  @ApiProperty()
  breed: string;
}</code></pre>
<p>You can generate a derived type that has every property <strong>except</strong> <code>name</code>, as shown below. In this construct, the second argument to <code>OmitType()</code> is an array of property names.</p>
<pre data-lang="typescript"><code>export class UpdateCatDto extends OmitType(CreateCatDto, ['name'] as const) {}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>OmitType()</code> function is imported from the <code>@nestjs/swagger</code> package.</p>
</blockquote>
<h2 id="intersection">Intersection</h2>
<p>The <code>IntersectionType()</code> function combines two or more types into one new type (class). For example, suppose you start with two types like:</p>
<pre data-lang="typescript"><code>import { ApiProperty } from '@nestjs/swagger';

export class CreateCatDto {
  @ApiProperty()
  name: string;

  @ApiProperty()
  breed: string;
}

export class AdditionalCatInfo {
  @ApiProperty()
  color: string;
}</code></pre>
<p>You can generate a new type that combines all properties of both types:</p>
<pre data-lang="typescript"><code>export class UpdateCatDto extends IntersectionType(
  CreateCatDto,
  AdditionalCatInfo,
) {}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>IntersectionType()</code> function is imported from the <code>@nestjs/swagger</code> package.</p>
</blockquote>
<h2 id="composition">Composition</h2>
<p>The type mapping utility functions are composable. For example, the following produces a type (class) that has all of the properties of the <code>CreateCatDto</code> type except for <code>name</code>, with those properties set to optional:</p>
<pre data-lang="typescript"><code>export class UpdateCatDto extends PartialType(
  OmitType(CreateCatDto, ['name'] as const),
) {}</code></pre>
`
})
