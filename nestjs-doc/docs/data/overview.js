registerDocument("/data/overview", {
  ko: `<p>Nest는 데이터베이스가 있습니다. SQL 또는 NoSQL 데이터베이스와 통합할 수 있습니다. 가장 기본적인 수준에서 Nest를 데이터베이스에 연결하면 해당 데이터베이스에 적합한 Node.js 드라이버를로드하고 <a href="https://expressjs.com/en/guide/database-integration.html">Express</a> 또는 Fastify로 설정하고 프로바이더를 통해 애플리케이션의 나머지에 사용할 수 있는 클라이언트를 만듭니다. <a href="#/providers">↗ provider</a></p>
<p>대부분의 애플리케이션은 ORM 또는 쿼리 빌더와 함께 요약의 높은 수준에서 작동합니다. 이 범주의 장은 다음과 같은 통합을 포함합니다.</p>
<ul>
<li><strong>TypeORM</strong> (<code>@nestjs/typeorm</code>): 데코레이터 기반 엔티티티와 저장소 패턴을 가진 ORM. 그것은 대부분의 SQL 데이터베이스뿐만 아니라 MongoDB를 지원합니다.</li>
<li><strong>Drizzle</strong> (<code>@nestjs/drizzle</code>) : 경량, TypeScript-first ORM. 일반 함수와 테이블을 선언하고 SQL-like 쿼리 빌더와 쿼리를 작성하고 스키마에서 모든 결과 유형의 드리블을 드리는 것을 선언합니다.</li>
<li><strong>MongoDB</strong> (<code>@nestjs/mongoose</code>) : <a href="https://mongoosejs.com/">Mongoose</a> 스키마 및 모델 MongoDB.</li>
<li><strong>Prisma</strong> : schema 파일에서 유형 안전한 클라이언트를 생성하는 ORM. 그것은 Nest 특정 패키지가 없습니다 : 프로바이더를 통해 생성 된 클라이언트를 노출.</li>
<li><strong>MikroORM</strong> (<code>@mikro-orm/nestjs</code>, MikroORm 팀에 의해 유지) : 데이터 매퍼, 작업 단위 및 식별 맵 패턴을 기반으로 ORM.</li>
<li><strong>Sequelize</strong> (<code>@nestjs/sequelize</code>) : SQL 데이터베이스에 대한 약속 기반 ORM. <code>sequelize-typescript</code> 패키지를 사용하면, 당신은 decorators와 모델을 선언합니다.</li>
</ul>
<p>Nest 팀은 <code>@nestjs/typeorm</code>, <code>@nestjs/drizzle</code>, <code>@nestjs/mongoose</code> 및 <code>@nestjs/sequelize</code> 패키지를 유지합니다. 이 중성적 또는 모델 주입, 테스트 가능 및 비동기 구성과 같은 Nest 별 기능을 추가합니다.</p>
<p>다른 라이브러리를 직접 사용할 수 있습니다. 예를 들어, Knex.js의 Nest 모듈을 구축하는 방법을 참조하십시오. 쿼리 결과를 캐시하려면 <a href="#/data/caching">Caching</a>을 참조하십시오. <a href="https://dev.to/nestjs/build-a-nestjs-module-for-knex-js-or-other-resource-based-libraries-in-5-minutes-12an">↗ build a Nest module for Knex.js</a></p>
`,
  en: `<p>Nest is database-agnostic, so you can integrate it with any SQL or NoSQL database. At the most basic level, connecting Nest to a database means loading the appropriate Node.js driver for that database, just as you would with <a href="https://expressjs.com/en/guide/database-integration.html">Express</a> or Fastify, and making the client available to the rest of the application through a <a href="#/providers">provider</a>.</p>
<p>Most applications work at a higher level of abstraction, with an ORM or a query builder. The chapters in this category cover the following integrations:</p>
<ul>
<li><strong><a href="#/data/typeorm">TypeORM</a></strong> (<code>@nestjs/typeorm</code>): an ORM with decorator-based entities and the repository pattern. It supports most SQL databases, as well as MongoDB.</li>
<li><strong><a href="#/data/drizzle">Drizzle</a></strong> (<code>@nestjs/drizzle</code>): a lightweight, TypeScript-first ORM. You declare tables with plain functions and write queries with a SQL-like query builder, and Drizzle infers every result type from the schema.</li>
<li><strong><a href="#/data/mongodb">MongoDB</a></strong> (<code>@nestjs/mongoose</code>): <a href="https://mongoosejs.com/">Mongoose</a> schemas and models for MongoDB.</li>
<li><strong><a href="#/data/prisma">Prisma</a></strong>: an ORM that generates a type-safe client from a schema file. It has no Nest-specific package: you expose the generated client through a provider.</li>
<li><strong><a href="#/data/mikroorm">MikroORM</a></strong> (<code>@mikro-orm/nestjs</code>, maintained by the MikroORM team): an ORM based on the Data Mapper, Unit of Work, and Identity Map patterns.</li>
<li><strong><a href="#/data/sequelize">Sequelize</a></strong> (<code>@nestjs/sequelize</code>): a promise-based ORM for SQL databases. With the <code>sequelize-typescript</code> package, you declare models with decorators.</li>
</ul>
<p>The Nest team maintains the <code>@nestjs/typeorm</code>, <code>@nestjs/drizzle</code>, <code>@nestjs/mongoose</code>, and <code>@nestjs/sequelize</code> packages. They add Nest-specific features, such as repository or model injection, testability, and asynchronous configuration.</p>
<p>You can also use any other library directly. For example, see how to <a href="https://dev.to/nestjs/build-a-nestjs-module-for-knex-js-or-other-resource-based-libraries-in-5-minutes-12an">build a Nest module for Knex.js</a>. To cache query results, see <a href="#/data/caching">Caching</a>.</p>
`
})
