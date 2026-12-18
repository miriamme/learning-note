registerDocument("/graphql/extensions", {
  ko: `<blockquote>
<p>코드에 대한 첫 번째 접근법에만 적용됩니다.</p>
</blockquote>
<p>확장은 유형 구성에 있는 임의 데이터를 정의할 수 있는 고급, 저수준 특징입니다. 사용자 정의 메타데이터를 특정 필드에 첨부하면 더 정교한, 일반적인 솔루션을 구축 할 수 있습니다. 예를 들어, 확장과 함께 특정 필드에 접근해야 할 역할을 정의 할 수 있습니다. 코드는 콜러가 특정 필드를 검색하는 충분한 권한을 가지고 있는지 결정하는 데 런타임에 이러한 역할을 읽을 수 있습니다.</p>
<h2 id="adding-custom-metadata">사용자 정의 메타 데이터를 추가</h2>
<p>필드에 사용자 정의 메타 데이터를 부착하려면 <code>@nestjs/graphql</code> 패키지에서 내보내기 된 <code>@Extensions()</code> 데코레이터를 사용하십시오.</p>
<pre data-lang="typescript"><code>@Field()
@Extensions({ role: Role.ADMIN })
password: string;</code></pre>
<p>위의 예에서, 우리는 <code>Role.ADMIN</code> 값을 <code>role</code> 메타 데이터 속성에 할당했습니다. <code>Role</code>는 우리 시스템에 사용할 수 있는 모든 사용자 역할 그룹을 엔텀입니다.</p>
<p>필드 외에도 클래스 레벨에서 <code>@Extensions()</code> 데코레이터를 사용할 수 있으며, 메소드 레벨 (예 : 쿼리 핸들러에).</p>
<h2 id="using-custom-metadata">사용자 정의 메타 데이터를 사용하여</h2>
<p>사용자 정의 메타데이터를 사용하는 논리는 필요에 따라 복잡 할 수 있습니다. 예를 들어, 메소드 인발급당 이벤트를 저장하거나 로그 하는 인터셉터를 만들 수 있습니다. 또는 콜러의 권한(A field-level permissions system)에 대한 필드를 검색해야 하는 역할을 일치시키는 필드 중간웨어. <a href="#/graphql/field-middleware">↗ field middleware</a></p>
<p>일러스트 목적으로, <code>checkRoleMiddleware</code>을 정의하여, 대상 필드에 액세스해야 할 역할과 사용자의 역할 (여기서)를 비교할 수 있습니다.</p>
<pre data-lang="typescript"><code>export const checkRoleMiddleware: FieldMiddleware = async (
  ctx: MiddlewareContext,
  next: NextFn,
) =&gt; {
  const info = ctx.info!;
  const { extensions } = info.parentType.getFields()[info.fieldName];

  /**
   * In a real-world application, the "userRole" variable
   * should represent the caller's (user) role (e.g., read from "ctx.context").
   */
  const userRole = Role.USER;
  if (userRole !== extensions.role) {
    // or "return null" to hide the value instead
    throw new ForbiddenException(
      \`User does not have sufficient permissions to access "\${info.fieldName}" field.\`,
    );
  }
  return next();
};</code></pre>
<p>이 곳에서는 <code>password</code> 필드에 대한 중간웨어를 등록하십시오.</p>
<pre data-lang="typescript"><code>@Field({ middleware: [checkRoleMiddleware] })
@Extensions({ role: Role.ADMIN })
password: string;</code></pre>
`,
  en: `<blockquote>
<p><strong>Warning</strong> This chapter applies only to the code first approach.</p>
</blockquote>
<p>Extensions are an <strong>advanced, low-level feature</strong> that lets you define arbitrary data in the types configuration. Attaching custom metadata to certain fields allows you to build more sophisticated, generic solutions. For example, with extensions, you can define the roles required to access particular fields. Your code can read these roles at runtime to determine whether the caller has sufficient permissions to retrieve a specific field.</p>
<h2 id="adding-custom-metadata">Adding custom metadata</h2>
<p>To attach custom metadata to a field, use the <code>@Extensions()</code> decorator exported from the <code>@nestjs/graphql</code> package:</p>
<pre data-lang="typescript"><code>@Field()
@Extensions({ role: Role.ADMIN })
password: string;</code></pre>
<p>In the example above, we assigned the value <code>Role.ADMIN</code> to the <code>role</code> metadata property. <code>Role</code> is a TypeScript enum that groups all the user roles available in our system.</p>
<p>In addition to fields, you can use the <code>@Extensions()</code> decorator at the class level and at the method level (e.g., on a query handler).</p>
<h2 id="using-custom-metadata">Using custom metadata</h2>
<p>The logic that uses the custom metadata can be as complex as needed. For example, you can create an interceptor that stores or logs events per method invocation, or a <a href="#/graphql/field-middleware">field middleware</a> that matches the roles required to retrieve a field against the caller's permissions (a field-level permissions system).</p>
<p>For illustration purposes, let's define a <code>checkRoleMiddleware</code> that compares a user's role (hardcoded here) with the role required to access a target field:</p>
<pre data-lang="typescript"><code>export const checkRoleMiddleware: FieldMiddleware = async (
  ctx: MiddlewareContext,
  next: NextFn,
) =&gt; {
  const info = ctx.info!;
  const { extensions } = info.parentType.getFields()[info.fieldName];

  /**
   * In a real-world application, the "userRole" variable
   * should represent the caller's (user) role (e.g., read from "ctx.context").
   */
  const userRole = Role.USER;
  if (userRole !== extensions.role) {
    // or "return null" to hide the value instead
    throw new ForbiddenException(
      \`User does not have sufficient permissions to access "\${info.fieldName}" field.\`,
    );
  }
  return next();
};</code></pre>
<p>With this in place, register the middleware for the <code>password</code> field:</p>
<pre data-lang="typescript"><code>@Field({ middleware: [checkRoleMiddleware] })
@Extensions({ role: Role.ADMIN })
password: string;</code></pre>
`
})
