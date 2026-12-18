registerDocument("/graphql/mapped-types", {
  ko: `<blockquote>
<p>코드에 대한 첫 번째 접근법에만 적용됩니다.</p>
</blockquote>
<p>CRUD (Create/Read/Update/Delete)와 같은 기능을 구축함에 따라 기본 유형의 변형을 구성하는 데 종종 유용합니다. Nest는 이 작업을 더 편리하게 만들기 위해 유형의 변환을 수행하는 몇 가지 유틸리티 기능을 제공합니다.</p>
<h2 id="partial">Partial</h2>
<p>입력 유효성 검사 유형 (또한 Data Transfer Objects 또는 DTO라고 함)을 구축 할 때, 동일한 유형에 생성 및 업데이트 변형을 구축하는 데 종종 유용합니다. 예를 들어, 생성 변형은 모든 필드를 요구할 수 있으며 업데이트 변형은 모든 필드가 선택될 수 있습니다.</p>
<p>Nest는 <code>PartialType()</code> 유틸리티 기능을 제공하여 이 작업을 쉽게 만들고 보일러 플레이트를 최소화합니다.</p>
<p><code>PartialType()</code> 함수는 입력 유형의 모든 속성을 선택으로 타입(클래스)를 반환합니다. 예를 들어, suppose는 다음과 같이 생성 유형이 있습니다.</p>
<pre data-lang="typescript"><code>@InputType()
class CreateUserInput {
  @Field()
  email: string;

  @Field()
  password: string;

  @Field()
  firstName: string;
}</code></pre>
<p>기본적으로, 이 필드의 모든 필가져오기니다. 동일한 필드와 유형을 만들기 위해, 그러나 각 선택 사항, use <code>PartialType()</code> pass the class reference (<code>CreateUserInput</code>) as a 인수:</p>
<pre data-lang="typescript"><code>@InputType()
export class UpdateUserInput extends PartialType(CreateUserInput) {}</code></pre>
<blockquote>
<p><code>PartialType()</code> 함수는 <code>@nestjs/graphql</code> 패키지에서 가져온다.</p>
</blockquote>
<p><code>PartialType()</code> 함수는 선택적 두 번째 인수를 갖습니다. 결과 (아이) 클래스에 적용되는 데코레이터를 변경하는 데 사용됩니다. 지정하지 않으면, 아이 클래스는 부모 클래스 (첫 번째 인수에 따라 클래스 참조)와 같은 데코레이터를 효과적으로 사용합니다. 위 예에서 <code>CreateUserInput</code>을 확장합니다. <code>@InputType()</code> 데코레이터로 표기됩니다. <code>UpdateUserInput</code>을 <code>@InputType()</code>으로 장식한 경우, 두 번째 인수로 입력Type을 전달할 필요가 없습니다. 부모와 자녀가 다른 경우 (예를 들어, 부모는 <code>@ObjectType()</code>로 장식되며, 입력타입을 두 번째 인수로 전달합니다.</p>
<pre data-lang="typescript"><code>@InputType()
export class UpdateUserInput extends PartialType(User, InputType) {}</code></pre>
<p><code>decorator</code> 공장 대신 두 번째 인수로 옵션 객체를 전달할 수 있습니다. <code>decorator</code> 속성, <code>omitDefaultValues</code> (<code>true</code>로 설정하여 기본 값이 부모 필드에서 상속) 및 <code>skipNullProperties</code> (기본값에서 <code>true</code>; <code>false</code>로 설정하여 유효성을 <code>undefined</code> 값으로 건너 뛰고 <code>null</code>을 유효성 검증합니다.</p>
<h2 id="pick">선택</h2>
<p><code>PickType()</code> 함수는 입력 유형의 속성을 선택하여 새로운 유형 (class)을 구성합니다. 예를 들어, 우리가 같은 유형으로 시작한다.</p>
<pre data-lang="typescript"><code>@InputType()
class CreateUserInput {
  @Field()
  email: string;

  @Field()
  password: string;

  @Field()
  firstName: string;
}</code></pre>
<p><code>PickType()</code> 유틸리티 기능을 사용하여이 클래스에서 속성 세트를 선택할 수 있습니다.</p>
<pre data-lang="typescript"><code>@InputType()
export class UpdateEmailInput extends PickType(CreateUserInput, [
  'email',
] as const) {}</code></pre>
<blockquote>
<p><code>PickType()</code> 함수는 <code>@nestjs/graphql</code> 패키지에서 가져온다.</p>
</blockquote>
<h2 id="omit">Omit</h2>
<p><code>OmitType()</code> 함수는 입력 유형에서 모든 속성을 선택하여 입력한 다음 특정 키 세트를 제거함으로써 유형을 구성합니다. 예를 들어, 우리가 같은 유형으로 시작된 suppose:</p>
<pre data-lang="typescript"><code>@InputType()
class CreateUserInput {
  @Field()
  email: string;

  @Field()
  password: string;

  @Field()
  firstName: string;
}</code></pre>
<p><code>email</code>을 제외한 모든 속성을 가진 파생된 유형을 생성할 수 있습니다. 여기서, <code>OmitType()</code>의 두 번째 인수는 속성 이름의 배열입니다.</p>
<pre data-lang="typescript"><code>@InputType()
export class UpdateUserInput extends OmitType(CreateUserInput, [
  'email',
] as const) {}</code></pre>
<blockquote>
<p><code>OmitType()</code> 함수는 <code>@nestjs/graphql</code> 패키지에서 가져온다.</p>
</blockquote>
<h2 id="intersection">Intersection</h2>
<p><code>IntersectionType()</code> 함수는 두 가지 유형의 새로운 타입(class)을 결합합니다. 예를 들어, 두 가지 유형과 함께 시작해 다음을 수행합니다.</p>
<pre data-lang="typescript"><code>@InputType()
class CreateUserInput {
  @Field()
  email: string;

  @Field()
  password: string;
}

@ObjectType()
export class AdditionalUserInfo {
  @Field()
  firstName: string;

  @Field()
  lastName: string;
}</code></pre>
<p>모든 유형의 특성을 결합하는 새로운 유형을 생성할 수 있습니다:</p>
<pre data-lang="typescript"><code>@InputType()
export class UpdateUserInput extends IntersectionType(
  CreateUserInput,
  AdditionalUserInfo,
) {}</code></pre>
<blockquote>
<p><code>IntersectionType()</code> 함수는 <code>@nestjs/graphql</code> 패키지에서 가져온다.</p>
</blockquote>
<h2 id="composition">제품정보</h2>
<p>mapping 유틸리티 함수는 composable 입니다. 예를 들어, <code>email</code>를 제외한 <code>CreateUserInput</code> 유형의 모든 속성을 가지고 있는 타입(클래스)를 생성하고, 각각 옵션으로 설정한다.</p>
<pre data-lang="typescript"><code>@InputType()
export class UpdateUserInput extends PartialType(
  OmitType(CreateUserInput, ['email'] as const),
) {}</code></pre>
<h2 id="building-your-own">자신의 건물에</h2>
<p>내장된 매핑 타입은 <code>getFieldsAndDecoratorForType()</code> 함수에 내장되어 있어, 직접 작성할 수 있습니다. <code>@ObjectType()</code>, <code>@InputType()</code>, <code>@InterfaceType()</code> 또는 <code>@ArgsType()</code> (포함되는 입력 필드)와 함께 클래스 데코레이터로 분류 된 클래스의 필드를 반환합니다. 예를 들어, 다음 돕는 필터 입력을 위해 편리한 옵션 목록으로 모든 필드를 회전 :</p>
<pre data-lang="typescript"><code>import { Type } from '@nestjs/common';
import { Field, getFieldsAndDecoratorForType, InputType } from '@nestjs/graphql';

export function FilterType&lt;T&gt;(classRef: Type&lt;T&gt;) {
  const { fields } = getFieldsAndDecoratorForType(classRef);

  @InputType({ isAbstract: true })
  abstract class FilterInput {}

  for (const field of fields) {
    const type = field.typeFn();
    Field(() =&gt; [type], { nullable: true })(FilterInput.prototype, field.name);
  }
  return FilterInput as Type&lt;{ [K in keyof T]?: T[K][] }&gt;;
}

@InputType()
export class RecipeFilter extends FilterType(Recipe) {}</code></pre>
<blockquote>
<p>경고 반환 필드 메타데이터는 schema 빌더와 공유됩니다. 읽기 전용으로 그것을 치료하고, 옵션 사본을 통과하십시오 (예 : <code>{ ...field.options }</code>) <code>@Field()</code>. GraphQL 유형 장식새김 없는 종류는 <code>getFieldsAndDecoratorForType()</code>가 <code>UnableToFindFieldsError</code>를 던졌습니다.</p>
</blockquote>
`,
  en: `<blockquote>
<p><strong>Warning</strong> This chapter applies only to the code first approach.</p>
</blockquote>
<p>As you build out features like CRUD (Create/Read/Update/Delete), it's often useful to construct variants of a base entity type. Nest provides several utility functions that perform type transformations to make this task more convenient.</p>
<h2 id="partial">Partial</h2>
<p>When building input validation types (also called Data Transfer Objects or DTOs), it's often useful to build <strong>create</strong> and <strong>update</strong> variations on the same type. For example, the <strong>create</strong> variant may require all fields, while the <strong>update</strong> variant may make all fields optional.</p>
<p>Nest provides the <code>PartialType()</code> utility function to make this task easier and minimize boilerplate.</p>
<p>The <code>PartialType()</code> function returns a type (class) with all the properties of the input type set to optional. For example, suppose we have a <strong>create</strong> type as follows:</p>
<pre data-lang="typescript"><code>@InputType()
class CreateUserInput {
  @Field()
  email: string;

  @Field()
  password: string;

  @Field()
  firstName: string;
}</code></pre>
<p>By default, all of these fields are required. To create a type with the same fields, but with each one optional, use <code>PartialType()</code> passing the class reference (<code>CreateUserInput</code>) as an argument:</p>
<pre data-lang="typescript"><code>@InputType()
export class UpdateUserInput extends PartialType(CreateUserInput) {}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>PartialType()</code> function is imported from the <code>@nestjs/graphql</code> package.</p>
</blockquote>
<p>The <code>PartialType()</code> function takes an optional second argument: a reference to a decorator factory. Use it to change the decorator applied to the resulting (child) class. If you don't specify it, the child class effectively uses the same decorator as the <strong>parent</strong> class (the class referenced in the first argument). In the example above, we extend <code>CreateUserInput</code>, which is annotated with the <code>@InputType()</code> decorator. Since we want <code>UpdateUserInput</code> to be treated as if it were also decorated with <code>@InputType()</code>, we didn't need to pass <code>InputType</code> as the second argument. If the parent and child types differ (e.g., the parent is decorated with <code>@ObjectType()</code>), pass <code>InputType</code> as the second argument:</p>
<pre data-lang="typescript"><code>@InputType()
export class UpdateUserInput extends PartialType(User, InputType) {}</code></pre>
<p>Instead of a decorator factory, you can pass an options object as the second argument. It accepts the <code>decorator</code> property, <code>omitDefaultValues</code> (set to <code>true</code> to drop the default values inherited from the parent fields), and <code>skipNullProperties</code> (defaults to <code>true</code>; set it to <code>false</code> to skip validation only for <code>undefined</code> values, and still validate <code>null</code>).</p>
<h2 id="pick">Pick</h2>
<p>The <code>PickType()</code> function constructs a new type (class) by picking a set of properties from an input type. For example, suppose we start with a type like:</p>
<pre data-lang="typescript"><code>@InputType()
class CreateUserInput {
  @Field()
  email: string;

  @Field()
  password: string;

  @Field()
  firstName: string;
}</code></pre>
<p>You can pick a set of properties from this class using the <code>PickType()</code> utility function:</p>
<pre data-lang="typescript"><code>@InputType()
export class UpdateEmailInput extends PickType(CreateUserInput, [
  'email',
] as const) {}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>PickType()</code> function is imported from the <code>@nestjs/graphql</code> package.</p>
</blockquote>
<h2 id="omit">Omit</h2>
<p>The <code>OmitType()</code> function constructs a type by picking all properties from an input type and then removing a particular set of keys. For example, suppose we start with a type like:</p>
<pre data-lang="typescript"><code>@InputType()
class CreateUserInput {
  @Field()
  email: string;

  @Field()
  password: string;

  @Field()
  firstName: string;
}</code></pre>
<p>You can generate a derived type that has every property <strong>except</strong> <code>email</code>, as shown below. Here, the second argument to <code>OmitType()</code> is an array of property names.</p>
<pre data-lang="typescript"><code>@InputType()
export class UpdateUserInput extends OmitType(CreateUserInput, [
  'email',
] as const) {}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>OmitType()</code> function is imported from the <code>@nestjs/graphql</code> package.</p>
</blockquote>
<h2 id="intersection">Intersection</h2>
<p>The <code>IntersectionType()</code> function combines two types into one new type (class). For example, suppose we start with two types like:</p>
<pre data-lang="typescript"><code>@InputType()
class CreateUserInput {
  @Field()
  email: string;

  @Field()
  password: string;
}

@ObjectType()
export class AdditionalUserInfo {
  @Field()
  firstName: string;

  @Field()
  lastName: string;
}</code></pre>
<p>You can generate a new type that combines all the properties of both types:</p>
<pre data-lang="typescript"><code>@InputType()
export class UpdateUserInput extends IntersectionType(
  CreateUserInput,
  AdditionalUserInfo,
) {}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>IntersectionType()</code> function is imported from the <code>@nestjs/graphql</code> package.</p>
</blockquote>
<h2 id="composition">Composition</h2>
<p>The type mapping utility functions are composable. For example, the following produces a type (class) that has all the properties of the <code>CreateUserInput</code> type except <code>email</code>, with each of them set to optional:</p>
<pre data-lang="typescript"><code>@InputType()
export class UpdateUserInput extends PartialType(
  OmitType(CreateUserInput, ['email'] as const),
) {}</code></pre>
<h2 id="building-your-own">Building your own</h2>
<p>The built-in mapped types are built on the <code>getFieldsAndDecoratorForType()</code> function, which you can use to write your own. It returns the fields of a class annotated with <code>@ObjectType()</code>, <code>@InputType()</code>, <code>@InterfaceType()</code> or <code>@ArgsType()</code> (inherited fields included), along with the class decorator that matches its kind. For example, the following helper turns every field of a type into an optional list, which is handy for filter inputs:</p>
<pre data-lang="typescript"><code>import { Type } from '@nestjs/common';
import { Field, getFieldsAndDecoratorForType, InputType } from '@nestjs/graphql';

export function FilterType&lt;T&gt;(classRef: Type&lt;T&gt;) {
  const { fields } = getFieldsAndDecoratorForType(classRef);

  @InputType({ isAbstract: true })
  abstract class FilterInput {}

  for (const field of fields) {
    const type = field.typeFn();
    Field(() =&gt; [type], { nullable: true })(FilterInput.prototype, field.name);
  }
  return FilterInput as Type&lt;{ [K in keyof T]?: T[K][] }&gt;;
}

@InputType()
export class RecipeFilter extends FilterType(Recipe) {}</code></pre>
<blockquote>
<p><strong>Warning</strong> The returned field metadata is shared with the schema builder. Treat it as read-only, and pass copies of the options (e.g., <code>{ ...field.options }</code>) to <code>@Field()</code>. A class without a GraphQL type decorator makes <code>getFieldsAndDecoratorForType()</code> throw an <code>UnableToFindFieldsError</code>.</p>
</blockquote>
`
})
