registerDocument("/graphql/sharing-models", {
  ko: `<blockquote>
<p>코드에 대한 첫 번째 접근법에만 적용됩니다.</p>
</blockquote>
<p>프로젝트의 백엔드를 위한 TypeScript를 사용하는 가장 큰 장점 중 하나는 일반적인 TypeScript 패키지를 통해 TypeScript 기반 frontend 애플리케이션에서 동일한 모델을 재사용하는 능력입니다.</p>
<p>그러나, 코드로 만든 모델은 GraphQL 관련 데코레이터와 크게 표기됩니다. 그 데코레이터는 프론트엔드에 불허하고 그 성능을 떨어뜨립니다.</p>
<h2 id="using-the-model-shim">모델 shim을 사용하여</h2>
<p>이 문제를 해결하기 위해 Nest는 inert 코드로 원래의 데코레이터를 대체하는 "shim"을 제공합니다. <code>@nestjs/graphql</code> 패키지는 <code>browser</code> 내보내기 조건을 통해 shim를 노출하므로 <code>browser</code> 빌드에 대한 조건을 해결하는 번들러 (예 : <code>web</code> 타겟이있는 웹팩) 자동으로 선택합니다.</p>
<p>묶음이 <code>browser</code> 상태를 해결하지 않으면 <code>@nestjs/graphql</code> 패키지와 shim 사이의 별명을 구성하십시오. 예를 들어, webpack과 함께:</p>
<pre data-lang="typescript"><code>resolve: { // see: https://webpack.js.org/configuration/resolve/
  alias: {
      "@nestjs/graphql": path.resolve(__dirname, "../node_modules/@nestjs/graphql/dist/extra/graphql-model-shim")
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <a href="#/data/typeorm">TypeORM</a> 패키지는 유사한 모델의 shim을 제공합니다. <a href="https://github.com/typeorm/typeorm/blob/master/packages/typeorm/extra/typeorm-model-shim.js">↗ model shim</a></p>
</blockquote>
`,
  en: `<blockquote>
<p><strong>Warning</strong> This chapter applies only to the code first approach.</p>
</blockquote>
<p>One of the biggest advantages of using TypeScript for the backend of your project is the ability to reuse the same models in a TypeScript-based frontend application through a common TypeScript package.</p>
<p>However, models created with the code first approach are heavily annotated with GraphQL-related decorators. Those decorators are irrelevant in the frontend and hurt its performance.</p>
<h2 id="using-the-model-shim">Using the model shim</h2>
<p>To solve this issue, Nest provides a "shim" that replaces the original decorators with inert code. The <code>@nestjs/graphql</code> package exposes the shim through the <code>browser</code> export condition, so bundlers that resolve that condition for browser builds (e.g., webpack with a <code>web</code> target) pick it up automatically.</p>
<p>If your bundler doesn't resolve the <code>browser</code> condition, configure an alias between the <code>@nestjs/graphql</code> package and the shim. For example, with webpack:</p>
<pre data-lang="typescript"><code>resolve: { // see: https://webpack.js.org/configuration/resolve/
  alias: {
      "@nestjs/graphql": path.resolve(__dirname, "../node_modules/@nestjs/graphql/dist/extra/graphql-model-shim")
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <a href="#/data/typeorm">TypeORM</a> package provides a similar <a href="https://github.com/typeorm/typeorm/blob/master/packages/typeorm/extra/typeorm-model-shim.js">model shim</a>.</p>
</blockquote>
`
})
