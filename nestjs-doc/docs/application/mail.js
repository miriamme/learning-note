registerDocument("/application/mail", {
  ko: `<p><code>@nestjs/mail</code>은 Nest 애플리케이션에서 이메일을 보냅니다. 메일 클래스는 SMTP 또는 이메일 API를 통해 전송 된 탈출 된 HTML 템플릿에서 렌더링되었으며 테스트에서 다시 읽습니다.</p>
<blockquote>
<p><strong>Hint</strong>는 전체 애플리케이션에서 큐에서 이메일을 보내려면, retries 및 중복 전송없이, 이메일을 보내 및 Node.js에서 배경 작업을 실행하십시오. <a href="#/tutorials/background-jobs">↗ Send emails and run background jobs in Node.js</a></p>
</blockquote>
<p>고객이 고양이 식품 및 공급을위한 온라인 상점에서 주문을 할 때, 그들은 분 내에 확인 이메일을 기대합니다 : 항목, 총, 주문에 대한 링크 및 청구서 PDF. SMTP 라이브러리에 더 많은 전화를 걸고 있음을 보내:</p>
<ul>
<li>HTML은 안전해야 합니다. 제품 이름 또는 고객 이름은 마크 업에서 끝납니다. <code>&lt;script&gt;</code> 또는 stray <code>&amp;</code> 같은 이름은 레이아웃을 깰 또는 악화합니다.</li>
<li><strong>메일은 실패를 살아야한다.</strong> 메일 서버 그레이리스트, 속도 제한 및 이동. 요청 중 실패는 이미 약속된 순서가 실패하거나 이메일을 잃는 것을 보냅니다.</li>
<li>테스트는 전송 된 것을 볼 수 있습니다. "고객은 주문 링크로 확인을받습니다"는 렌더링 된 메일과 링크가 필요하며, 조폐 된 방법 호출이 아닙니다.</li>
</ul>
<p><code>@nestjs/mail</code>은 이러한 것을 다룹니다. 메일 클래스는 유형 데이터에서 주제와 신체를 렌더링하는 주입 가능한 프로바이더이므로 저장소 또는 PDF 렌더링기와 같은 다른 프로바이더를 주입 할 수 있습니다. 몸은 HTML 템플릿 파일에서 제공되며, 모든 값이 삽입되거나 핸들바 또는 다른 모든 엔진에 연결되는 작은 내장 엔진에 의해 렌더링됩니다. 전송은 결과 전달합니다. SMTP, <code>node:net</code> 및 <code>node:tls</code>에 작성된, 그리고 Resend, Postmark, SendGrid 및 Amazon SES는 HTTP API를 통해. 테스트는 in-memory에 대한 수송을 교환하고 수신 한 메일을 읽습니다. 패키지에는 Nest를 넘어 의존도가 없습니다.</p>
<p>이 튜토리얼에서, 당신은 저장의 주문 API에 주문 확인 이메일을 추가 할 수 있습니다 :</p>
<ul>
<li>개발은 <code>.eml</code> 파일에 대한 모든 메일을 전송 대신 작성합니다.</li>
<li>확인은 HTML 템플릿을 렌더링하는 메일 클래스이며, 모든 메일 공유가, 송장 첨부 및 로고 인라인으로 레이아웃에서.</li>
<li>미리보기 경로는 그것을 보내지 않고 브라우저에서 메일을 보여줍니다.</li>
<li>메일은 주문 커밋 후, 아웃 박스를 통해, retries와 죽은 문자.</li>
<li>생산은 SMTP 또는 Resend를 통해, 환경 변수에 의해 선택.</li>
</ul>
<h2 id="installation">설치</h2>
<p>시작하려면 필수 의존도를 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/mail</code></pre>
<h2 id="register-the-mail-module">메일 모듈을 등록합니다.</h2>
<p><code>MailModule</code>을 <code>DrizzleModule</code> 옆에 루트 모듈에서 등록하십시오. 메일 튜토리얼은 고객 및 주문에 대한 데이터베이스를 필요로하며, 아웃 박스의 테이블을 위해, 메일이 주문 후 전송되는 것을 통해. 개발에서 <code>FileMailTransport</code>는 <code>var/mail</code>의 파일에 각각 메일을 보냅니다. 대신 <code>FileTemplateEngine</code>는 <code>mail/templates</code>의 HTML 파일에서 메일 바디를 렌더링합니다. 이 모듈은 다음과 같은 섹션에서 imports를 내장한다. <a href="#/application/mail#send-after-the-order-commits">↗ sent after the order commits</a></p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { DrizzleModule } from '@nestjs/drizzle';
import { FileMailTransport, FileTemplateEngine, MailModule } from '@nestjs/mail';
import { drizzle } from 'drizzle-orm/node-postgres';
import { join } from 'node:path';
import * as schema from './database/schema.js';
import { NotificationsModule } from './notifications/notifications.module.js';
import { OrdersModule } from './orders/orders.module.js';

@Module({
  imports: [
    DrizzleModule.forRootAsync({
      // A pg pool on DATABASE_URL: the customers and orders, and the outbox's tables
      useFactory: () =&gt; ({ drizzle, connection: process.env.DATABASE_URL!, schema }),
    }),
    MailModule.forRoot({
      // Development: every mail becomes an .eml file in var/mail instead of leaving the machine
      transport: new FileMailTransport({ directory: 'var/mail' }),
      // Mail bodies are HTML files in mail/templates, wrapped in mail/templates/layout.html
      templates: new FileTemplateEngine({
        dir: join(import.meta.dirname, 'mail/templates'),
        layout: 'layout',
        // Development reads the files for every mail, so edits show up without a restart
        cache: process.env.NODE_ENV === 'production',
      }),
      from: 'Orders &lt;orders@example.com&gt;',
    }),
    OrdersModule,
    NotificationsModule,
  ],
})
export class AppModule {}</code></pre>
<ul>
<li><code>transport</code>: 우편물이 어떻게 애플리케이션을 나타낸다. <code>transport</code>은 <code>MailTransport</code> 클래스를 확장하여, 이는 또한 주입 토큰이므로 <code>overrideProvider(MailTransport)</code>로 교체합니다. <code>FileMailTransport</code>는 개발을위한 것입니다 : 어떤 메일 클라이언트에서 <code>.eml</code> 파일을 열려면 정확히 무엇을 보내야 할지 확인하십시오. 로컬 디스크에 쓰여지 않고 아무도에 도달하므로 SMTP 또는 Resend로 애플리케이션 스위치를 생산합니다. <a href="#/application/mail#send-in-production">↗ in production</a></li>
<li><code>templates</code>: 템플릿을 이름을 지정하는 메일을 렌더링합니다. <code>FileTemplateEngine</code>는 <code>dir</code>에서 <code>.html</code> 파일을 읽고 <code>layout</code> 템플릿, <code>mail/templates/layout.html</code>의 모든 메일을 감싸고 있습니다. <code>dir</code>는 작업 디렉터리에 대해 해결됩니다. <code>import.meta.dirname</code>에서 내장 된 컴파일 된 <code>app.module.js</code> 옆에 포인트가 시작되는 경우. 컴파일된 <code>templates</code>은 캐시되어 있습니다. <code>cache</code>를 끄는 상태에서, 여기에서 밖에 생산으로, 각 우편물은 파일을 다시 읽습니다, 그래서 편집한 템플렛은 재시작 없이 다음 우편에서 보여줍니다.</li>
<li><code>from</code>: 기본 보낸 사람. 메시지는 그것을 과도하게 할 수 있습니다.</li>
</ul>
<p>TypeScript 컴파일러는 HTML 파일을 <code>dist</code>로 복사하지 않습니다. <code>nest-cli.json</code>의 자산에 템플릿을 추가하므로 컴파일된 <code>app.module.js</code> 옆에 <code>dist/mail/templates</code>에 착륙합니다. <a href="#/cli/monorepo#assets">↗ assets</a></p>
<pre data-lang="json"><code>{
  "compilerOptions": {
    "assets": ["mail/templates/**/*"],
    "watchAssets": true
  }
}</code></pre>
<p><code>watchAssets</code>로 <code>nest start --watch</code>는 저장할 때마다 <code>dist</code>에 템플릿을 복사합니다.</p>
<blockquote>
<p><strong>Hint</strong> 자습서는 <code>process.env</code>을 직접 읽고, 짧은 체류. 애플리케이션에서 검증 스키마 <a href="#/application/configuration">@nestjs/config</a>를 통해 환경을로드하므로 누락 된 <code>DATABASE_URL</code> 또는 <code>SMTP_URL</code>는 시작시 애플리케이션을 중지하고 공장에서 <code>ConfigService</code>의 값을 읽습니다.</p>
</blockquote>
<p><code>MailModule</code>은 글로벌이며 <code>Mailer</code>를 제공합니다. 이는 메일을 보내고 <code>MailEvents</code>를 보내는 것을보고 실패한 것을 보여줍니다. <code>transport</code> 또는 잘못된 <code>from</code>가 시작된 애플리케이션을 중지하고 옵션 이름을 붙여 넣는 메시지가 있습니다.</p>
<h2 id="write-the-order-confirmation-mail">주문 확인 메일을 작성합니다.</h2>
<p>메일의 몸은 HTML 템플릿입니다. 값은 더블 브레이스 사이에서 이동하며 <code>#each</code>과 같은 블록은 목록의 모든 항목에 대한 템플릿의 일부를 반복합니다.</p>
<pre data-lang='html title="mail/templates/order-confirmation.html"'><code>&lt;p&gt;Hi {{ customer.name }},&lt;/p&gt;
&lt;p&gt;thank you for your order! We are packing it now.&lt;/p&gt;
&lt;table&gt;
  &lt;tr&gt;&lt;th&gt;Product&lt;/th&gt;&lt;th&gt;Qty&lt;/th&gt;&lt;th&gt;Price&lt;/th&gt;&lt;/tr&gt;
  {{#each items}}
  &lt;tr&gt;
    &lt;td&gt;{{ name }}&lt;/td&gt;
    &lt;td&gt;{{ quantity }}&lt;/td&gt;
    &lt;td&gt;{{ price }}&lt;/td&gt;
  &lt;/tr&gt;
  {{/each}}
&lt;/table&gt;
&lt;p&gt;&lt;strong&gt;Total: {{ total }}&lt;/strong&gt;&lt;/p&gt;
&lt;p&gt;&lt;a href="{{ orderUrl }}"&gt;View your order&lt;/a&gt;&lt;/p&gt;</code></pre>
<p>모든 메일은 레이아웃에 감싸입니다. <code>body</code> 주위에 트리플 괄호가있는 렌더링 된 메일을 배치하고 <code>mail/templates/partials/signature.html</code>에서 살아가는 부분 인 서명을 포함합니다.</p>
<pre data-lang='html title="mail/templates/layout.html"'><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;body&gt;
{{{ body }}}
{{&gt; signature}}
&lt;/body&gt;
&lt;/html&gt;</code></pre>
<pre data-lang='html title="mail/templates/partials/signature.html"'><code>&lt;p&gt;The customer care team&lt;/p&gt;</code></pre>
<p>메일 클래스는 <code>Mailable&lt;TData&gt;</code>을 구현합니다. <code>render()</code> 방법은 데이터를 가져 와서 주제를 반환, 템플릿의 이름과 그 컨텍스트, 템플릿은 읽기를 값을 :</p>
<pre data-lang='typescript title="notifications/order-confirmation.mail"'><code>import { Injectable } from '@nestjs/common';
import type { Mailable } from '@nestjs/mail';
import type { Customer } from '../customers/customers.repository.js';
import type { Order } from '../orders/order.js';

export interface OrderConfirmation {
  order: Order;
  customer: Customer;
}

const SHOP_URL = process.env.SHOP_URL ?? 'https://shop.example.com';

@Injectable()
export class OrderConfirmationMail implements Mailable&lt;OrderConfirmation&gt; {
  render({ order, customer }: OrderConfirmation) {
    const price = (cents: number) =&gt; \`$\${(cents / 100).toFixed(2)}\`;
    return {
      subject: \`Your order #\${order.number}\`,
      // mail/templates/order-confirmation.html, wrapped in the layout
      template: 'order-confirmation',
      // The values the template shows, ready to insert: prices formatted, the link built
      context: {
        customer,
        items: order.items.map((item) =&gt; ({
          name: item.name,
          quantity: item.quantity,
          price: price(item.price * item.quantity),
        })),
        total: price(order.total),
        orderUrl: \`\${SHOP_URL}/orders/\${order.id}\`,
      },
    };
  }
}</code></pre>
<p>템플릿은 논리가 없습니다. 값, <code>#if</code>, <code>#unless</code> 및 <code>#each</code> 블록, 부분 및 의견이 있지만, 도움과 표현이 없습니다. 가격이나 건물을 포맷하는 것과 같은 코드가 필요한 것은 유형과 테스트를 수행하는 TypeScript에서 메일 클래스에서 발생합니다. 구문은 Handlebars ( <a href="#/application/mail#template-syntax">Template syntax</a> 참조)의 하위 세트이므로 템플릿은 다른 엔진으로 이동합니다. <a href="#/application/mail#use-another-template-engine">↗ another engine</a></p>
<p>두 배 끈은 가치를 탈출합니다. <code>Feather wand toy &lt;limited edition&gt;</code>라는 제품은 <code>Feather wand toy &amp;lt;limited edition&amp;gt;</code>가되고 고객의 이름은 마크 업을 주입 할 수 없습니다. 두 가지 규칙은 잘못되기 어렵습니다.</p>
<ul>
<li>에스크로링은 요소 내용과 인용 속성 값을 보호하므로 두 배의 값 만 갈 수 있습니다. 다른 태그 안에 값은 컴파일 오류가 있습니다. <code>href=</code>은 값에 의해 직접, 또는 속성 사이의 값에 따라. Escaping은 두 곳을 보호할 수 없습니다 (따라서, 값의 공간은 새로운 속성을 시작할 것입니다). 위 링크로, 인용 속성 값.</li>
<li>Triple braces는 HTML을 위해 값을 삽입합니다. 이 튜토리얼에서는 레이아웃 <code>body</code>만 필요 합니다.</li>
</ul>
<p>누락된 값은 핸들바에서 아무것도 렌더링합니다. <code>#each</code> 내부, <code>this</code>는 아이템이며 <code>@index</code>, <code>@first</code> 및 <code>@last</code>는 위치를 설명하고, 항목이 템플릿의 상황에 따라 보이지 않는 이름을 가지지 않습니다. 따라서 행은 목록 밖에서 값을 표시 할 수 있습니다. 컴파일하지 않는 템플릿은 파일과 위치를 이름을 붙인 영구 <code>MailTemplateError</code>로 메일을 실패:</p>
<pre data-lang="text"><code>order-confirmation.html:5:3: {{#each items}} is never closed (expected {{/each}})</code></pre>
<p>텍스트 템플릿이 없습니다. mailer는 HTML: 단락, 테이블 행 및 <code>View your order (https://shop.example.com/orders/…)</code>로 링크에서 일반 텍스트 부분을 파생합니다. HTML, 스팸 필터를 표시하지 않는 메일 클라이언트, 그 부분을 읽으십시오. 스스로 작성하려면 HTML 옆에 <code>order-confirmation.txt</code>를 추가하십시오. 엔진은 텍스트 부분으로 렌더링되며, 동일한 문법과는 달리, escaping없이.</p>
<p>다른 모든 주입 가능한 것과 같이 프로바이더로 분류를 등록하십시오:</p>
<pre data-lang='typescript title="notifications/notifications.module"'><code>import { Module } from '@nestjs/common';
import { OrderConfirmationMail } from './order-confirmation.mail.js';

@Module({
  providers: [OrderConfirmationMail],
})
export class NotificationsModule {}</code></pre>
<p>그런 다음 주문이 배치 될 때 보내주세요. <code>mailer.send()</code>은 메일 클래스와 수신자, <code>data</code>의 유형은 클래스 <code>render()</code>에서 온다 :</p>
<pre data-lang='typescript title="orders/orders.service"'><code>async placeOrder({ customerId, items }: PlaceOrderDto): Promise&lt;Order&gt; {
  const customer = await this.customersRepository.findById(customerId);
  if (!customer) {
    throw new BadRequestException(\`Unknown customer "\${customerId}"\`);
  }
  if (!items?.length) {
    throw new BadRequestException('An order needs at least one item');
  }

  const order = await this.db.transaction((tx) =&gt; this.insertOrder(tx, customerId, items));

  // After the commit: never inside the transaction, which would stay open, holding its
  // connection and locks, for as long as the mail server takes to answer
  await this.mailer.send(OrderConfirmationMail, {
    to: { name: customer.name, address: customer.email },
    data: { order, customer },
  });
  return order;
}</code></pre>
<p>수신자는 <code>name</code>과 <code>address</code>의 객체이므로 comma 또는 인용이있는 <code>name</code>은 하나의 디스플레이 <code>name</code>을 유지합니다. 문자열은 <code>'Ada Lovelace &lt;ada@example.com&gt;'</code>에서,하지만 문자열은 정확히 하나의 <code>address</code>를 보유해야 합니다 : comma-separated 목록은 던져, 그래서 <code>name</code> 사용자가 수에 의해 입력 수 없습니다. 수의 목록은 배열입니다.</p>
<p>주문 및 파일은 <code>var/mail</code>에 나타납니다. 이 작품은,하지만 그것은 요청에서 메일을 보내, 후 커밋. 주문 커밋 후, 충분히 좋지 않은 이유를 설명하고 그것을 수정합니다. <a href="#/application/mail#send-after-the-order-commits">↗ Send after the order commits</a></p>
<p><strong>메일은 인라인으로 작성했습니다.</strong> TypeScript에 쓰기가 충분히 작은 메일은 템플릿 파일이 필요하지 않습니다. 렌더링 ()는 템플릿과 컨텍스트의 장소에 HTML을 반환하며 HTML 태그 템플릿을 내장했습니다.</p>
<pre data-lang='typescript title="notifications/order-confirmation.mail"'><code>return {
  subject: \`Your order #\${order.number}\`,
  html: html\`
    &lt;p&gt;Hi \${customer.name},&lt;/p&gt;
    &lt;p&gt;thank you for your order! We are packing it now.&lt;/p&gt;
    &lt;table&gt;
      \${order.items.map(
        (item) =&gt; html\`
          &lt;tr&gt;
            &lt;td&gt;\${item.name}&lt;/td&gt;
            &lt;td&gt;\${item.quantity}&lt;/td&gt;
            &lt;td&gt;\${price(item.price * item.quantity)}&lt;/td&gt;
          &lt;/tr&gt;\`,
      )}
    &lt;/table&gt;
    // ...
};</code></pre>
<p><code>html</code>은 템플릿과 같은 규칙에 의해, 모든 값을 인터포레이트합니다. 태그 내부의 값은 인용 된 속성 값이어야하거나 던지기해야 합니다. <code>html</code> 템플릿과 배열을 배열하여 테이블 행과 같은, 삽입되어, <code>unsafeHtml()</code> 삽입 HTML을 직접 제작; 이름은 경고입니다. <code>mailer.send()</code>는 <code>html</code>을 너무 걸립니다. 메일 클래스없이 보내진 메시지.</p>
<h2 id="attach-the-invoice-and-preview-the-mail">송장에 첨부하고 메일을 미리</h2>
<p>송장은 PDF이며, 작은 프로바이더가 렌더링됩니다. 내장 글꼴로 PDF를 작성하여, 종속의 예제를 자유롭게 유지하십시오. 실제 애플리케이션은 PDF 라이브러리 또는 렌더링 서비스를 여기에 사용합니다. 메일은 바이트만 필요합니다.</p>
<pre data-lang='typescript title="notifications/invoice-pdf.ts"'><code>@Injectable()
export class InvoicePdf {
  render(order: Order, customer: Customer): Buffer {
    const money = (cents: number) =&gt; \`$\${(cents / 100).toFixed(2)}\`;
    const lines = [
      \`Invoice \${order.number}\`,
      \`Date: \${order.placedAt.slice(0, 10)}\`,
      \`Bill to: \${customer.name}\`,
      '',
      ...order.items.map((item) =&gt; \`\${item.quantity} x \${item.name}  \${money(item.price * item.quantity)}\`),
      '',
      \`Total: \${money(order.total)}\`,
    ];
    // ...
  }
}</code></pre>
<p><code>render()</code>는 템플릿과 함께 첨부 파일을 반환합니다. 송장은 일반 첨부 파일입니다. 로고는 인라인 이미지입니다: <code>cid</code>는 <code>cid:logo@example.com</code>로 참조하는 HTML의 일부가 만듭니다. 로고는 각 우편물, 그래서 참고는 배치에서 갑니다:</p>
<pre data-lang='html title="mail/templates/layout.html"'><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;body&gt;
&lt;p&gt;&lt;img src="cid:logo@example.com" alt="Logo" width="120" height="32"&gt;&lt;/p&gt;
{{{ body }}}
{{&gt; signature}}
&lt;/body&gt;
&lt;/html&gt;</code></pre>
<p>메일 클래스는 로고와 송장에 첨부합니다.</p>
<pre data-lang='typescript title="notifications/order-confirmation.mail"'><code>const LOGO = join(import.meta.dirname, 'assets/logo.png');

@Injectable()
export class OrderConfirmationMail implements Mailable&lt;OrderConfirmation&gt; {
  constructor(private readonly invoicePdf: InvoicePdf) {}

  render({ order, customer }: OrderConfirmation) {
    // ...
    return {
      subject: \`Your order #\${order.number}\`,
      // mail/templates/order-confirmation.html, wrapped in the layout
      template: 'order-confirmation',
      // ...
      attachments: [
        // Inline: the layout's &lt;img&gt; references it by its cid
        { cid: 'logo@example.com', path: LOGO },
        { filename: \`invoice-\${order.number}.pdf\`, content: this.invoicePdf.render(order, customer) },
      ],
    };
  }
}</code></pre>
<p>이 레이아웃에 렌더링 된 모든 메일은 로고를 동일한 방식으로 첨부하거나 헤더는 깨진 이미지를 보여줍니다. 템플릿은 링크, <code>&lt;p&gt;Your invoice is attached.&lt;/p&gt;</code> 후 하나의 더 많은 라인을 가져옵니다.</p>
<p>첨부 파일의 내용은 <code>Buffer</code>, 문자열, 또는 스트림이며, 우편이 전송될 때 로컬 <code>path</code>에서 읽습니다. 콘텐츠 유형은 파일 이름에서 제공되며, 비 ASCII 파일 이름은 각 메일 클라이언트가 그것을 보여줍니다. mailer는 다음과 같은 부분의 우편 클라이언트 기대를 충족합니다. 로고는 HTML 옆에 앉아 있으므로 텍스트 버전을 보여주는 클라이언트는 첨부 파일로 나열하지 않습니다.</p>
<blockquote>
<p>경고 절대 사용자 입력에서 첨부 <code>path</code>을 구축하지 마십시오. <code>path</code>이 첨부 된 파일, 그것이 무엇인지. URL은 거부되지 않습니다, fetched.</p>
</blockquote>
<p>템플릿에서 작업하는 동안, 당신은 모든 변경에 대한 주문을 배치 할 필요가 없습니다. <code>mailer.render()</code>은 전송하지 않고 메일 클래스를 렌더링합니다. 개발 전용 노선은 브라우저에서 결과를 보여줍니다. 템플릿 캐시를 끄고 다음의 새로 고침에 편집 된 템플릿을 보여줍니다.</p>
<pre data-lang='typescript title="notifications/mail-preview.controller"'><code>import { Controller, Get, Header } from '@nestjs/common';
import { Mailer } from '@nestjs/mail';
import { OrderConfirmationMail, type OrderConfirmation } from './order-confirmation.mail.js';

const SAMPLE: OrderConfirmation = {
  customer: {
    id: 'sample',
    name: 'Ada Lovelace',
    email: 'ada@example.com',
    // ...
  },
  order: {
    id: '00000000-0000-4000-8000-000000000000',
    number: 1001,
    customerId: 'sample',
    items: [
      { productId: 'salmon-kibble-2kg', name: 'Salmon kibble, 2 kg', quantity: 2, price: 2499 },
      { productId: 'feather-wand', name: 'Feather wand toy', quantity: 1, price: 799 },
    ],
    total: 5797,
    placedAt: '2026-09-22T10:00:00.000Z',
  },
};

@Controller('dev/mail')
export class MailPreviewController {
  constructor(private readonly mailer: Mailer) {}

  /** Renders the mail with sample data, without sending it: GET /dev/mail/order-confirmation */
  @Get('order-confirmation')
  @Header('content-type', 'text/html; charset=utf-8')
  async orderConfirmation() {
    const message = await this.mailer.render(OrderConfirmationMail, { data: SAMPLE });

    // Browsers don't resolve cid: references; inline the images as data: URLs instead
    let body = message.html ?? '';
    for (const { cid, contentType, content } of message.attachments) {
      if (cid) {
        body = body.replaceAll(\`cid:\${cid}\`, \`data:\${contentType};base64,\${content.toString('base64')}\`);
      }
    }
    return body;
  }
}</code></pre>
<p><code>render()</code>은 완성된 <code>MailMessage</code>를 반환합니다: 주제, HTML 및 파생된 텍스트, 첨부 파일, 그리고 <code>toMime()</code>는 원료 메시지. Recipients는 여기에서 선택적입니다. <code>render()</code>은 또한 <code>template</code>과 <code>context</code>과 같은 메시지가 전송됩니다. 메일 클래스없이 <code>template</code>를 미리 볼 수 있습니다. 관제사를 외부 생산만 등록하십시오:</p>
<pre data-lang='typescript title="notifications/notifications.module"'><code>@Module({
  // The preview route renders mail with sample data; production doesn't need it
  controllers: process.env.NODE_ENV === 'production' ? [] : [MailPreviewController],
  providers: [OrderConfirmationMail, InvoicePdf],
})
export class NotificationsModule {}</code></pre>
<h2 id="send-after-the-order-commits">순서가 커밋 후 보내집니다.</h2>
<p>주문 확인 메일을 작성하면 요청에서 메일을 보내 주문이 커집니다. 세 가지가 잘못되었습니다. <a href="#/application/mail#write-the-order-confirmation-mail">↗ Write the order confirmation mail</a></p>
<ul>
<li>커밋과 메일 간의 충돌은 잃습니다. 잘못된 순간의 프로세스를 다시 시작하면 확인없이 지불 된 순서를 나타낸다.</li>
<li>메일 서버 아웃리지는 이미 성공한 요청을 실패했습니다. 주문은 저장되지만 고객은 500을보고 다시 주문할 수 있습니다.</li>
<li>메일 서버의 고객 대기. SMTP 교환은 수백 밀리 초를 소요하며 느린 서버는 요청의 시간을 가지고 있습니다.</li>
</ul>
<p>이 아웃 박스 튜토리얼에서 이중 글쓰기 문제이며, 아웃 박스 (<code>@nestjs/outbox</code>, 설치 및 설정)이 수정합니다. 주문과 <code>order.placed</code> 메시지는 하나의 거래에 커밋하고, 릴레이는 메일을 보내는 핸들러에 메시지를 보냅니다. 전송이 실패하면, 릴레이는 백오프로 그것을 retries, 그것은 죽은 letter 테이블에 성공하지 않는 메시지를 이동. outbox는 <code>@nestjs/outbox/postgres</code>의 저장소를 통해 주문 옆에 애플리케이션의 PostgreSQL 데이터베이스에서 메시지를 유지, <a href="#/data/drizzle">@nestjs/drizzle</a> 등록 데이터베이스에 <code>PostgresOutboxStore</code>. 저장은 테이블을 생성, 자신의 스키마에서, 애플리케이션이 시작될 때; 아웃 박스 튜토리얼에서 데이터베이스에 메시지를 유지, 생산에 자신의 마이그레이션을 적용하는 방법. <a href="#/reliability/outbox">↗ outbox tutorial</a> <a href="#/reliability/outbox#keep-messages-in-your-database">↗ Keep messages in your database</a></p>
<p>두 번 주문 거래를 보여줍니다 : 튜토리얼의 경로 인 Drizzle과 함께 먼저, 섹션의 끝에 "TypeORM"과 같은 트랜잭션을 사용하여 ORM은 TypeORM입니다. 두 가지 중 하나를 가져 가라.</p>
<p><code>OutboxModule</code> 등록, 루트 모듈의 프로바이더로 저장: 상점이 자체를 등록하는 Drizzle 데이터베이스와 <code>OutboxStorage</code> 레지스트리를 주입하는 공장. 그것 없이, outbox는 메모리에 있는 그것의 메시지를 지키고, 재시작에 잃습니다:</p>
<pre data-lang='typescript title="app.module.ts"'><code>@Module({
  imports: [
    // ...
    OutboxModule.forRootAsync({
      useFactory: () =&gt; ({
        relay: { enabled: process.env.OUTBOX_RELAY !== 'off' },
        // A mail server that is down for a while doesn't lose the confirmation
        retry: { attempts: 10, backoff: { delay: '10s', maxDelay: '10m' } },
      }),
    }),
    // ...
  ],
  providers: [
    {
      // Messages and inbox records in your database, in a schema of their own (nest_outbox)
      provide: PostgresOutboxStore,
      inject: [getDrizzleToken(), OutboxStorage],
      useFactory: (db: Database, outboxStorage: OutboxStorage) =&gt;
        new PostgresOutboxStore({ executor: fromDrizzle(db) }, outboxStorage),
    },
  ],
})
export class AppModule {}</code></pre>
<p><code>OrdersService</code>은 우편을 전송 대신 메시지가 추가되므로 Drizzle의 <code>tx</code>와 함께 메시지가 커밋하거나 롤을 주문으로 바꾸십시오.</p>
<pre data-lang='typescript title="orders/orders.service"'><code>async placeOrder({ customerId, items }: PlaceOrderDto): Promise&lt;Order&gt; {
  if (!(await this.customersRepository.findById(customerId))) {
    throw new BadRequestException(\`Unknown customer "\${customerId}"\`);
  }
  if (!items?.length) {
    throw new BadRequestException('An order needs at least one item');
  }

  const order = await this.db.transaction(async (tx) =&gt; {
    const order = await this.insertOrder(tx, customerId, items);
    // Same transaction: the confirmation mail is queued only if the order commits
    await this.outbox.add(tx, { topic: 'order.placed', payload: order });
    return order;
  });

  this.outbox.notify(); // send now instead of at the next poll
  return order;
}</code></pre>
<p>핸들러는 메일을 보냅니다:</p>
<pre data-lang='typescript title="notifications/order-mails.handler"'><code>import { Injectable } from '@nestjs/common';
import { MailError, Mailer } from '@nestjs/mail';
import { NonRetryableMessageError, OnOutboxMessage, type OutboxHandlerContext } from '@nestjs/outbox';
import { CustomersRepository } from '../customers/customers.repository.js';
import type { Order } from '../orders/order.js';
import { OrderConfirmationMail } from './order-confirmation.mail.js';

@Injectable()
export class OrderMailsHandler {
  constructor(
    private readonly mailer: Mailer,
    private readonly customersRepository: CustomersRepository,
  ) {}

  // Runs after the order committed. The inbox skips messages this consumer already handled.
  @OnOutboxMessage('order.placed', { consumer: 'order-confirmation-mail' })
  async sendConfirmation(order: Order, { message, signal }: OutboxHandlerContext) {
    const customer = await this.customersRepository.findById(order.customerId);
    if (!customer) {
      throw new NonRetryableMessageError(\`Customer \${order.customerId} not found\`);
    }

    try {
      await this.mailer.send(OrderConfirmationMail, {
        to: { name: customer.name, address: customer.email },
        data: { order, customer },
        // Over SMTP, a redelivery of this message keeps its Message-ID; Resend gets the
        // key as its Idempotency-Key and refuses the duplicate
        idempotencyKey: message.id,
        signal,
        // The outbox retries with its own backoff, and dead-letters what never succeeds
        retry: false,
      });
    } catch (error) {
      // A refused address or sender won't be accepted later: dead-letter it now
      if (error instanceof MailError &amp;&amp; error.permanent) {
        throw new NonRetryableMessageError(error.message, { cause: error });
      }
      throw error;
    }
  }
}</code></pre>
<p>저장소에 <code>CustomersModule</code>를 가져 오는 <code>NotificationsModule</code>의 핸들러를 등록하십시오.</p>
<pre data-lang='typescript title="notifications/notifications.module"'><code>@Module({
  imports: [CustomersModule],
  // The preview route renders mail with sample data; production doesn't need it
  controllers: process.env.NODE_ENV === 'production' ? [] : [MailPreviewController],
  providers: [OrderConfirmationMail, InvoicePdf, OrderMailsHandler],
})
export class NotificationsModule {}</code></pre>
<p><code>send()</code> 통화의 각 옵션은 다음과 같습니다.</p>
<ul>
<li><code>idempotencyKey</code>. outbox는 적어도 한 번 전달합니다: 전송 후 충돌 릴레이, 녹음하기 전에, 다시 보냅니다. 키는 그 배달을 통해 메일을 식별합니다. <code>Message-ID</code> 헤더는 SMTP를 통해 파생되므로 Gmail 및 기타 수신기가 떨어지는 것과 동일한 ID를 운반합니다. <code>ResendTransport</code>는 Resend의 <code>Idempotency-Key</code>로 키를 보내고, 24 시간 동안 복제를 거부합니다. Postmark, SendGrid 및 SES는 자신의 <code>Message-ID</code>를 할당하고 idempotency 열쇠가 없습니다. 따라서 redelivery가 두 번 고객을 도달 할 수 있습니다.</li>
<li><code>signal</code>. 릴레이는 핸들러가 <code>publishTimeout</code>를 능가할 때 발생합니다. 우송자는 SMTP 교환 또는 HTTP 요청을 중지합니다.</li>
<li><code>retry: false</code>. mailer retries transient 실패 3 배 기본적으로, 백오프. 여기 outbox 이미 retries, 몇 초 대신 분 이상, 그래서 mailer는 배달 당 하나의 시도를한다. 두 층 모두에 의문은 곱합니다.</li>
</ul>
<p>패키지가 <code>MailError</code>을 확장하고 <code>permanent</code> 플래그는 동일한 메시지를 다시 전송할 수 있는지 말한다. A 4xx SMTP 대답 (회색, 전체 사서함), HTTP 프로바이더에서 429, 타임 아웃 또는 떨어졌다 연결은 일시적이다 : 핸들러가 그것을 재화, 아웃 박스의 재화. <code>550 5.1.1 User unknown</code>와 같은 5xx 대답은 <code>permanent</code>입니다 : 핸들러는 <code>NonRetryableMessageError</code>를 던지고, 아웃 박스는 10 번 더 많은 시간을 시도하는 대신 한 번에 메시지를 치릅니다.</p>
<p>SMTP가 여러 명의 수신자 중 하나를 거부 할 때, 트랜잭션은 메시지가 전송되기 전에 재설정되므로 오류는 항상 아무도 수신하지 않으며, 아웃 박스의 재부는 두 번 전달할 수 없습니다. 한 예외: 메시지가 전송된 후 연결 방울, 서버 답변 전에. mailer는 서버가 그것을 유지했는지 여부를 알 수 없으며 일시적 오류를보고 재부서는 동일한 <code>Message-ID</code>과 함께 다시 보냅니다.</p>
<p><strong>TypeORM으로</strong> ORM은 TypeORM인 애플리케이션에 대한 동일한 주문 거래. Drizzle은 튜토리얼의 경로에 머물 : 위의 Drizzle 코드 대신이 코드를 가져 가라. 아웃박스는 같은 저장소를 통해 메시지를 유지, TypeORM의 데이터 소스, 아웃박스 튜토리얼의 유지 메시지 데이터베이스 쇼. 예를 들어, <code>src/typeorm</code>의 버전이 유지되어 튜토리얼의 Drizzle 코드 옆에, 고객과, 제품 및 주문이 엔티티티로 유지됩니다. <a href="#/reliability/outbox#keep-messages-in-your-database">↗ Keep messages in your database</a></p>
<p><code>TypeOrmModule</code>은 TypeORM CLI 주식을 옵션으로, 루트 모듈의 <code>DrizzleModule</code>의 장소를 취하고, 저장소의 공장은 <code>DataSource</code>를 주입하여 <code>fromTypeOrm()</code>을 통해:</p>
<pre data-lang='typescript title="typeorm/app.module"'><code>@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      // The entities and migrations the CLI uses; migrations run on deploy (\`migration:run\`)
      useFactory: () =&gt; ({ ...dataSourceOptions, url: process.env.DATABASE_URL }),
    }),
    // ...
    OutboxModule.forRootAsync({
      useFactory: () =&gt; ({
        relay: { enabled: process.env.OUTBOX_RELAY !== 'off' },
        // A mail server that is down for a while doesn't lose the confirmation
        retry: { attempts: 10, backoff: { delay: '10s', maxDelay: '10m' } },
      }),
    }),
    // ...
  ],
  providers: [
    {
      // Messages and inbox records in your database, in a schema of their own (nest_outbox)
      provide: PostgresOutboxStore,
      inject: [DataSource, OutboxStorage],
      useFactory: (dataSource: DataSource, outboxStorage: OutboxStorage) =&gt;
        new PostgresOutboxStore({ executor: fromTypeOrm(dataSource) }, outboxStorage),
    },
  ],
})
export class AppModule {}</code></pre>
<p><code>OrdersService</code>은 데이터 소스와 거래를 열고 <code>outbox.add()</code>에 트랜잭션의 엔티티티 관리자를 전달합니다. 아웃 박스의 유형 매개 변수는 TypeORM의 <code>EntityManager</code>입니다.</p>
<pre data-lang='typescript title="typeorm/orders.service"'><code>@Injectable()
export class OrdersService {
  constructor(
    private readonly dataSource: DataSource,
    private readonly customersRepository: CustomersRepository,
    private readonly outbox: Outbox&lt;EntityManager&gt;,
  ) {}

  async placeOrder({ customerId, items }: PlaceOrderDto): Promise&lt;Order&gt; {
    // ... check the customer and the items, as in the Drizzle version

    const order = await this.dataSource.transaction(async (manager) =&gt; {
      const order = await this.insertOrder(manager, customerId, items);
      // The transaction's EntityManager: the confirmation mail is queued only if the order commits
      await this.outbox.add(manager, { topic: 'order.placed', payload: order });
      return order;
    });

    this.outbox.notify(); // send now instead of at the next poll
    return order;
  }

  private async insertOrder(manager: EntityManager, customerId: string, items: PlaceOrderDto['items']): Promise&lt;Order&gt; {
    const found = await manager.findBy(ProductEntity, { id: In(items.map((item) =&gt; item.productId)) });
    // ... price the lines and total them, as in the Drizzle version
    // The database numbers the order from its sequence: 1001, 1002, ...
    const { generatedMaps } = await manager.insert(OrderEntity, { id, customerId, items: lines, total, placedAt });
    const { number } = generatedMaps[0] as Pick&lt;OrderEntity, 'number'&gt;;
    return { id, number, customerId, items: lines, total, placedAt: placedAt.toISOString() };
  }
}</code></pre>
<p><code>OrderEntity</code>은 <code>number</code>를 정체성 열 (<code>generated: 'identity'</code>)로 선언하므로 <code>manager.insert()</code>는 <code>generatedMaps</code>에서 할당 된 데이터베이스를 <code>number</code>를 반환합니다. 엔티티티티는 순서가 시작될 때, 예를 들어 씨 마이그레이션은 1001, 고객 및 제품에 따라 다시 시작합니다. 핸들러와 <code>NotificationsModule</code>는 그대로 유지; <code>CustomersRepository</code>은 애플리케이션의 나머지와 같은 TypeORM 고객과 고객을 읽습니다.</p>
<h2 id="send-in-production">생산에 전송</h2>
<p>개발은 파일을 작성, 컨테이너가 교체 될 때 잃는 로컬 디스크에; 생산은 실제 운송을 필요로한다. 환경에서 그것을 선택, 그래서 같은 빌드는 어디에나 실행:</p>
<pre data-lang='typescript title="mail-transport.ts"'><code>import { FileMailTransport, ResendTransport, SmtpTransport, type MailTransport } from '@nestjs/mail';
import { readFileSync } from 'node:fs';

/**
 * The transport for this environment: \`file\` in development (the default), \`smtp\` or
 * \`resend\` in production. Missing settings fail at startup, naming the variable.
 */
export function mailTransport(env: NodeJS.ProcessEnv = process.env): MailTransport {
  switch (env.MAIL_TRANSPORT ?? 'file') {
    case 'file':
      return new FileMailTransport({ directory: env.MAIL_DIRECTORY ?? 'var/mail' });
    case 'smtp':
      return new SmtpTransport({
        url: required(env, 'SMTP_URL'), // smtp://user:password@smtp.example.com:587
        pool: true,
        // A private CA, e.g. for a relay inside the company network
        ...(env.SMTP_CA_FILE &amp;&amp; { tls: { ca: readFileSync(env.SMTP_CA_FILE) } }),
      });
    case 'resend':
      return new ResendTransport({ apiKey: required(env, 'RESEND_API_KEY') });
    default:
      throw new Error(\`MAIL_TRANSPORT must be "file", "smtp" or "resend" (got "\${env.MAIL_TRANSPORT}")\`);
  }
}

function required(env: NodeJS.ProcessEnv, name: string): string {
  const value = env[name];
  if (!value) {
    throw new Error(\`\${name} is required when MAIL_TRANSPORT is "\${env.MAIL_TRANSPORT}"\`);
  }
  return value;
}</code></pre>
<p><code>forRootAsync()</code>의 수송을 구축하십시오. 공장은 시작에서 실행되므로 <code>MAIL_TRANSPORT</code>의 태풍이나 누락 된 <code>SMTP_URL</code>는 애플리케이션을 처음 메일을 실패하는 경우 중지합니다.</p>
<pre data-lang='typescript title="app.module.ts"'><code>MailModule.forRootAsync({
  // Runs at startup: a bad MAIL_TRANSPORT or a missing SMTP_URL stops the app there
  useFactory: () =&gt; ({
    transport: mailTransport(),
    templates: new FileTemplateEngine({
      dir: join(import.meta.dirname, 'mail/templates'),
      layout: 'layout',
      cache: process.env.NODE_ENV === 'production',
    }),
    from: process.env.MAIL_FROM ?? 'Orders &lt;orders@example.com&gt;',
  }),
}),</code></pre>
<p><strong>SMTP.</strong> <code>SmtpTransport</code>는 SMTP 자체를 <code>node:net</code> 및 <code>node:tls</code>에 말합니다.</p>
<ul>
<li><strong>Encryption.</strong> 포트 587에서 STARTTLS로 업그레이드하고 STARTTLS를 제공하지 않는 서버는 일반 텍스트로 전송되지 않는 대신 STARTTLS를 제공하지 않습니다. <code>startTls: 'opportunistic'</code>, localhost에 대한 기본, 서버가 제공 할 때만 업그레이드, <code>'never'</code>는 신뢰할 수 있는 네트워크에 릴레이에 대해 일반 텍스트에 머물. 포트 465 (<code>smtps://</code>)에서 TLS를 먼저 바이트로 사용합니다. 인증서는 호스트 이름에 대해 확인; <code>tls.ca</code> 개인 CA를 추가합니다. Credentials는 로컬 호스트를 제외하고는 암호화되지 않는 연결을 통해 전송되지 않습니다.</li>
<li><strong>Authentication.</strong> 그것은 AUTH PLAIN 또는 LOGIN를 사용합니다, 서버가 제공 중, 그리고 <code>authMethod</code> 힘 하나. Gmail 및 Microsoft 365의 경우 XOAUTH2의 오우스토큰으로 OAuth 액세스 토큰을 전달합니다. OAuth 액세스 토큰은 일반적으로 시간 후 만료되므로 <code>accessToken</code>은 한 번의 반환 기능을 할 수 있습니다. 또는 한 가지 약속 : 모든 새로운 연결에 대해 호출되며 신선한 토큰을 태칭 할 수 있습니다. 이름은 <code>EHLO</code>에서 자체를 소개하는 이름입니다. 기본값은 완전히 자격이 된 경우 기계의 호스트 이름입니다. 다른 IP 주소.</li>
<li><strong>Pooling.</strong> <code>pool: true</code>는 5개의 연결이 열리고, TCP 대신에, 그리고 우편 당 TLS 핸즈를 재사용합니다. 객체는 제한을 설정합니다: <code>maxConnections</code> (기본 5; 더 무료 연결을 위해 대기), <code>maxMessages</code> (기본 100, 연결이 대체된 후) <code>idleTimeout</code> (기본 <code>'30s'</code>, 즉, 유휴 연결이 닫히는). 모든 연결은 <code>QUIT</code>이 애플리케이션이 종료 될 때 말한다.</li>
<li>답글. 4xx 대답은 일시적인 <code>MailSmtpError</code>, 5xx 대답 영구적인 것 이다. 둘 다 대답 <code>code</code>를, 강화한 <code>code</code> (<code>5.1.1</code>와 같은) 및 서버의 원본 나르십시오.</li>
</ul>
<p>SMTP 서버가 아닌 경우 DKIM과 메일을 서명하려면 도메인 (<code>domainName</code>), selector (<code>keySelector</code>) 및 개인 키 (<code>privateKey</code>, PEM 또는 <code>KeyObject</code>)로 <code>dkim</code>을 추가하십시오. <code>rsa-sha256</code>, <code>ed25519-sha256</code> (RFC 8463)와 Ed25519 키와 RSA 키 표지판; 모든 수신기는 Ed25519 서명을 아직 검증하지 않고, 하나의 키와 운송 표지판, 그래서 RSA는 당신이 당신의 수신자의 서버가 할지 않는 한 안전한 선택입니다. 서명은, 대답하에, 에, Cc, 주제, 날짜, 메시지 ID 및 MIME 헤더, 플러스 메시지의 사용자 정의 헤더를 커버합니다; <code>dkim.headers</code>는 그 목록을 대체합니다. 항상 서명하고, 메시지에서 발생하면 한 번 더 이상 나열되므로 서명이 끊어지면서 두 번째로 추가되었습니다. HTTP 프로바이더가 확인 된 도메인과 서명합니다.</p>
<p><strong>HTTP 프로바이더.</strong> <code>ResendTransport</code>, <code>PostmarkTransport</code>, <code>SendGridTransport</code> 및 <code>SesTransport</code>는 <code>fetch</code>를 가진 프로바이더의 API를 호출하고 SDK가 필요하지 않습니다. <code>fetch</code> 옵션은 글로벌 하나를 대체, <code>to</code>은 프록시 또는 <code>to</code>을 통해 이동 테스트에서 API를 stub. <code>SesTransport</code>는 AWS 서명 버전 4을 사용하여 요청을 표시하고 AWS SDK의 자격 프로바이더를 <code>credentials</code>와 같은 받아들입니다. 4의, 단지 Resend는 idempotency 열쇠를 지원합니다. <code>to</code> 수신자 부담이 최소 1명 이상이어야 합니다. <code>cc</code> 또는 <code>bcc</code>가 요청하기 전에 <code>MailMessageError</code>로 실패합니다.</p>
<p><strong>국제화 된 주소.</strong> 비 ASCII 문자 (<code>zoë@kočka.example</code>)가 ASCII 양식 (IDNA, <code>xn--...</code>)로 변환되어 모든 전송에 대해 서버가 지원하지 않습니다. <code>@</code> 이전에는 비 ASCII 로컬 부품이 변환되지 않습니다. SMTP를 통해 서버의 SMTPUTF8 확장이 필요합니다. <code>SmtpTransport</code>는 서버가 제공될 때 SMTPUTF8를 사용하고, 그렇지 않으면 아무 것도 보내기 전에 영원한 <code>MailConnectionError</code>로 실패합니다: <code>The SMTP server ... doesn't support SMTPUTF8, which an address with non-ASCII characters needs</code>. HTTP 프로바이더는 주소가 얻고, 그들이 프로바이더까지 수용 할 것인지 여부.</p>
<p><code>app.enableShutdownHooks()</code>을 <code>main.ts</code>에서 사용하므로 배포가 릴레이가 전송되는 메일을 완료하고 SMTP 풀을 나중에 닫습니다.</p>
<h2 id="send-it-in-the-customers-language">고객의 언어에서 전송합니다.</h2>
<p>상점은 영어와 폴란드어로 판매됩니다. 고객은 가입 할 때 언어를 선택하고 <code>customers</code> 테이블은 <code>locale</code> 열에 저장합니다. <code>en</code> 또는 <code>pl</code>. mailer는 각의 <code>locale</code>를 템플릿 엔진에 보냅니다. 템플릿을 선택하면됩니다.</p>
<p>템플릿을 번역: <code>order-confirmation.pl.html</code>을 영어에 추가하세요.</p>
<pre data-lang='html title="mail/templates/order-confirmation.pl.html"'><code>&lt;p&gt;Cześć {{ customer.name }},&lt;/p&gt;
&lt;p&gt;dziękujemy za zamówienie! Właśnie je pakujemy.&lt;/p&gt;
&lt;table&gt;
  &lt;tr&gt;&lt;th&gt;Produkt&lt;/th&gt;&lt;th&gt;Ilość&lt;/th&gt;&lt;th&gt;Cena&lt;/th&gt;&lt;/tr&gt;
  {{#each items}}
  &lt;tr&gt;
    &lt;td&gt;{{ name }}&lt;/td&gt;
    &lt;td&gt;{{ quantity }}&lt;/td&gt;
    &lt;td&gt;{{ price }}&lt;/td&gt;
  &lt;/tr&gt;
  {{/each}}
&lt;/table&gt;
&lt;p&gt;&lt;strong&gt;Razem: {{ total }}&lt;/strong&gt;&lt;/p&gt;
&lt;p&gt;&lt;a href="{{ orderUrl }}"&gt;Zobacz zamówienie&lt;/a&gt;&lt;/p&gt;
&lt;p&gt;Fakturę znajdziesz w załączniku.&lt;/p&gt;</code></pre>
<p>Locale <code>pl</code>의 <code>FileTemplateEngine</code>는 <code>order-confirmation.pl.html</code>를 렌더링하고 다른 로컬 또는 아무도 <code>order-confirmation.html</code>를 위해. 지역 Locale는 먼저, 그 언어: <code>pt-BR</code>의 엔진은 <code>order-confirmation.pt-BR.html</code>, 그 다음 <code>order-confirmation.pt.html</code>을 찾습니다. 부분과 레이아웃은 같은 방법을 살펴 보았으므로 레이아웃은 공유되어 폴란드어 서명은 다음과 같습니다.</p>
<pre data-lang='html title="mail/templates/partials/signature.pl.html"'><code>&lt;p&gt;Zespół obsługi klienta&lt;/p&gt;</code></pre>
<p>메일의 복사는 prose이므로 한 번에 파일이 번역됩니다. 번역자는 전체 메일을보고 폴란드어 문장을 작성합니다. 메일 클래스가 여전히 Locale에 따라 달라집니다. 주제, 송장의 파일 이름 및 가격. 그들은 <code>@nestjs/i18n</code>에서 온다, 국제화 장은 깊이에 덮습니다. 메일 카탈로그를 추가, 언어 당 하나: <a href="#/application/i18n">↗ internationalization chapter</a></p>
<pre data-lang='json title="i18n/en/mail.json"'><code>{
  "orderConfirmation": {
    "subject": "Your order #{number}",
    "invoiceFile": "invoice-{number}.pdf"
  }
}</code></pre>
<pre data-lang='json title="i18n/pl/mail.json"'><code>{
  "orderConfirmation": {
    "subject": "Twoje zamówienie #{number}",
    "invoiceFile": "faktura-{number}.pdf"
  }
}</code></pre>
<p>카탈로그의 모양을 등록, 그래서 키는 컴파일 시간에 체크, 그리고 <code>I18nModule</code> 다음 <code>MailModule</code> 등록:</p>
<pre data-lang='typescript title="i18n/translations.ts"'><code>import type mail from './en/mail.json';

export interface Translations {
  mail: typeof mail;
}

declare module '@nestjs/i18n' {
  interface I18nTypes {
    translations: Translations;
  }
}</code></pre>
<pre data-lang='typescript title="app.module.ts"'><code>@Module({
  imports: [
    // ...
    I18nModule.forRoot({
      defaultLocale: 'en',
      supportedLocales: ['en', 'pl'],
      loader: new JsonI18nLoader({ path: join(import.meta.dirname, 'i18n') }),
    }),
    MailModule.forRootAsync({
      // ...
    }),
    // ...
  ],
})
export class AppModule {}</code></pre>
<p><code>nest-cli.json</code>의 자산에 대한 카탈로그를 추가하십시오. (<code>i18n/**/*.json</code>), 국제화 장으로.</p>
<p>메일 클래스는 프로바이더이므로 <code>I18nService</code> 다음 <code>to</code> 인보이스 렌더링기를 주입합니다. <code>render()</code>는 두 번째 인수를 가져옵니다, 렌더링 컨텍스트, 그의 <code>locale</code>는 <code>to</code> <code>send()</code>를 통과 한 것입니다, 그리고 하나의 사서함 손 <code>to</code> 템플릿 엔진. <code>to</code>는 패리스 된 수신자를 보유하고 있으며 미리보기가없는 빈다.</p>
<pre data-lang='typescript title="notifications/order-confirmation.mail"'><code>type Key = keyof Translations['mail']['orderConfirmation'];

const SHOP_URL = process.env.SHOP_URL ?? 'https://shop.example.com';
const LOGO = join(import.meta.dirname, 'assets/logo.png');

@Injectable()
export class OrderConfirmationMail implements Mailable&lt;OrderConfirmation&gt; {
  constructor(
    private readonly i18nService: I18nService,
    private readonly invoicePdf: InvoicePdf,
  ) {}

  render({ order, customer }: OrderConfirmation, { locale }: MailRenderContext) {
    // Mail is sent outside the customer's request, so the locale is always passed explicitly
    const t = (key: Key, args?: Record&lt;string, unknown&gt;) =&gt;
      this.i18nService.t(\`mail.orderConfirmation.\${key}\`, { locale, args });
    const price = (cents: number) =&gt;
      this.i18nService.formatNumber(cents / 100, { locale, style: 'currency', currency: 'USD' });
    return {
      subject: t('subject', { number: order.number }),
      // order-confirmation.pl.html for Polish, else order-confirmation.html
      template: 'order-confirmation',
      // ...
      attachments: [
        // Inline: the layout's &lt;img&gt; references it by its cid
        { cid: 'logo@example.com', path: LOGO },
        { filename: t('invoiceFile', { number: order.number }), content: this.invoicePdf.render(order, customer) },
      ],
    };
  }
}</code></pre>
<p>context는 변경되지 않습니다. 동일한 값은 템플릿을 채울 수 있습니다. <code>Key</code>은 <code>keyof Translations['mail']['orderConfirmation']</code>이므로 misspelled 키는 컴파일 오류입니다. 가격은 현지인을 위해 포맷됩니다 : <code>$25.98</code> 영어, 폴란드어 <code>25,98 USD</code>. 송장의 파일 이름은 카탈로그에서 나온다: <code>invoice-1001.pdf</code> 또는 <code>faktura-1001.pdf</code>.</p>
<blockquote>
<p>경고는 명시적으로 Locale를 통과합니다. <code>I18nService</code>은 현재 요청의 로컬로 돌아갑니다. 메일은 종종 수신자의 요청을 외부로 보내집니다. 여기서는 아웃 박스 핸들러 또는 관리자와 같은 다른 사람에 의해 만들어진 요청에서. 그 요청의 locale는 잘못 된 것 이다.</p>
</blockquote>
<p>outbox 핸들러는 전송할 때 고객의 locale를 전달합니다.</p>
<pre data-lang='typescript title="notifications/order-mails.handler"'><code>await this.mailer.send(OrderConfirmationMail, {
  to: { name: customer.name, address: customer.email },
  data: { order, customer },
  locale: customer.locale,
  // ...
});</code></pre>
<p>폴란드어 주제 또는 수신자는 ASCII로 메일 헤더에 갈 수 없습니다. mailer는 <code>=?UTF-8?Q?Twoje_zam=C3=B3wienie_=231001?=</code>과 같은 RFC 2047 인코딩된 단어로 비 ASCII 헤더 텍스트를 인코딩하고, 인용 가능한 신체를 사용하여 모든 서버는 메시지가 변경되지 않고 메일 클라이언트가 <code>Twoje zamówienie #1001</code>를 보여줍니다.</p>
<p>미리보기는 쿼리 문자열에서 언어를 취하므로 두 버전은 브라우저에서 확인할 수 있습니다.</p>
<pre data-lang='typescript title="notifications/mail-preview.controller"'><code>/** Renders the mail with sample data, without sending it: GET /dev/mail/order-confirmation?locale=pl */
@Get('order-confirmation')
@Header('content-type', 'text/html; charset=utf-8')
async orderConfirmation(@Query('locale') locale = 'en') {
  const message = await this.mailer.render(OrderConfirmationMail, { data: SAMPLE, locale });
  // ...
}</code></pre>
<h2 id="use-another-template-engine">다른 템플릿 엔진을 사용합니다.</h2>
<p><code>FileTemplateEngine</code>은 <code>MailTemplateEngine</code>, One 메소드를 가진 요약 클래스를 구현합니다. <code>render()</code>는 템플릿의 이름을 가지고 있으며 컨텍스트와 로컬에 HTML을 돌려 줄 수 있습니다. <code>html</code> 및 <code>text</code>를 가진 객체 또는 하나의 약속. Handlebars, EJS 또는 다른 것들로 렌더링 할 수 있습니다. 핸들 바 템플릿에 대한 엔진 <code>.hbs</code> 파일:</p>
<pre data-lang='typescript title="mail/handlebars-template.engine"'><code>import { MailTemplateEngine, MailTemplateError, type MailTemplateRenderOptions } from '@nestjs/mail';
import Handlebars from 'handlebars';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

const TEMPLATES = join(import.meta.dirname, 'templates');

/** Renders order-confirmation.pl.hbs, else order-confirmation.hbs, with Handlebars. */
export class HandlebarsTemplateEngine extends MailTemplateEngine {
  private readonly templates = new Map&lt;string, ReturnType&lt;typeof Handlebars.compile&gt; | undefined&gt;();

  async render(name: string, context: object, { locale }: MailTemplateRenderOptions) {
    // Only a language code goes into a file name, never whatever the locale holds
    const localized = locale &amp;&amp; /^[a-z]{2}$/.test(locale) ? [\`\${name}.\${locale}.hbs\`] : [];
    for (const file of [...localized, \`\${name}.hbs\`]) {
      const template = await this.load(file);
      if (template) {
        return template(context);
      }
    }
    throw new MailTemplateError(\`No template "\${name}" in \${TEMPLATES}\`, { template: name });
  }

  private async load(file: string) {
    if (!this.templates.has(file)) {
      const source = await readFile(join(TEMPLATES, file), 'utf8').catch(() =&gt; undefined);
      // compat: plain paths fall back to outer contexts, as in FileTemplateEngine
      this.templates.set(file, source === undefined ? undefined : Handlebars.compile(source, { compat: true }));
    }
    return this.templates.get(file);
  }
}</code></pre>
<p><code>FileTemplateEngine</code>의 장소에 <code>templates</code>로 전달하십시오: 예를 들어, 또는 클래스는, 즉석의 경우, 그래서 구성 또는 다른 프로바이더를 주입 할 수 있습니다. 수송과 마찬가지로, 클래스는 <code>forRootAsync()</code>의 최고 수준에서 이동, <code>useFactory</code> 옆에, 그리고 공장은 인스턴스를 반환합니다.</p>
<p>mailer는 엔진이 반환되는 HTML을 보내므로, escaping은 엔진의 작업입니다. 핸들은 <code>FileTemplateEngine</code>이 수행 한 두 배 거친 값을 탈출합니다. <code>compat: true</code>는 <code>#each</code> 내부의 이름을 외부 컨텍스트로 돌아갑니다. 그래서이 튜토리얼의 템플릿은 핸들바 아래에 있습니다. Handlebars는 <code>partials/</code> 폴더와 레이아웃에 대해 알지 못합니다. <code>Handlebars.registerPartial()</code> 부분 등록 및 메일 주변 레이아웃을 직접 렌더링합니다. <a href="https://mjml.io">MJML</a>의 경우, HTML을 반환하기 전에 <code>mjml2html()</code>로 렌더링 된 MJML을 변환합니다. 누락되거나 깨진 템플릿에 대한 Throw <code>MailTemplateError</code> : 영구적이므로 아웃 박스가 삭제 대신 메일을 삭제합니다.</p>
<h2 id="write-your-own-transport">자신의 수송을 썼습니다.</h2>
<p>프로바이더를 위해 포장은 수송을 발송하지 않습니다, <code>MailTransport</code>를 늘이십시오. <code>send()</code>는 완성 된 메시지를 얻고 프로바이더가 그것을 받아 들여 낼 때 해결합니다. <code>messages.mime</code> 엔드포인트가 MIME로 메시지를 전달하는 Mailgun의 수송은 <code>SesTransport</code>가 SES로 전송합니다.</p>
<pre data-lang='typescript title="mail/mailgun.transport"'><code>import {
  MailProviderError,
  MailTransport,
  type MailMessage,
  type MailTransportResult,
  type MailTransportSendOptions,
} from '@nestjs/mail';

export interface MailgunTransportOptions {
  domain: string;
  apiKey: string;
  /** \`https://api.eu.mailgun.net\` for a domain in the EU region. */
  baseUrl?: string;
}

/** Sends the finished MIME message through Mailgun's \`messages.mime\` endpoint. */
export class MailgunTransport extends MailTransport {
  readonly #apiKey: string;
  private readonly url: string;

  constructor({ domain, apiKey, baseUrl = 'https://api.mailgun.net' }: MailgunTransportOptions) {
    super();
    this.#apiKey = apiKey;
    this.url = \`\${baseUrl}/v3/\${encodeURIComponent(domain)}/messages.mime\`;
  }

  async send(message: MailMessage, { signal }: MailTransportSendOptions): Promise&lt;MailTransportResult&gt; {
    const form = new FormData();
    // The envelope names every recipient; the MIME message leaves Bcc out
    form.append('to', message.envelope.to.join(','));
    form.append('message', new Blob([new Uint8Array(message.toMime())]), 'message.eml');

    // An abort rejects with signal.reason; a network error is transient, so the mailer retries it
    const response = await fetch(this.url, {
      method: 'POST',
      headers: { authorization: \`Basic \${Buffer.from(\`api:\${this.#apiKey}\`).toString('base64')}\` },
      body: form,
      signal: AbortSignal.any([signal, AbortSignal.timeout(30_000)]),
    });

    if (!response.ok) {
      const retryAfter = Number(response.headers.get('retry-after'));
      // Permanent for 4xx except 408, 409 and 429: those and 5xx are retried
      throw new MailProviderError({
        provider: 'mailgun',
        status: response.status,
        detail: await response.text(),
        ...(retryAfter &gt; 0 &amp;&amp; { retryAfterMs: retryAfter * 1_000 }),
      });
    }

    const { id } = (await response.json()) as { id?: string };
    return { accepted: message.envelope.to, providerMessageId: id };
  }
}</code></pre>
<p><code>transport</code>로 인스턴스를 전달합니다. 내장 수송으로 <code>send(message, options)</code>가 가져옵니다.</p>
<ul>
<li><code>message</code>. <code>MailMessage</code>, 유효 및 냉동 : <code>from</code>, <code>to</code>, <code>cc</code>, <code>bcc</code>, <code>replyTo</code>, <code>subject</code>, <code>html</code>, <code>text</code>, <code>attachments</code>, <code>headers</code> 및 <code>messageId</code>. <code>envelope</code>는 모든 수신자와 함께 SMTP <code>envelope</code>를 보유하고 있으며 B<code>cc</code>가 포함되어 있으며 <code>toMime()</code>는 B<code>cc</code> 헤더없이 MIME로 <code>message</code>을 돌려줍니다. 모든 시도에 동일한 객체입니다.</li>
<li><code>signal</code>. 콜러가 전송을 취소할 때, 아웃 박스 릴레이와 같은 호출자는 그 시간 동안 살아남을 때. 요청을 중지하고 <code>signal.reason</code>로 거부; 사서함은 구금하지 않습니다.</li>
<li><code>idempotencyKey</code>. 칭거의 열쇠는, 각 시도 및 각 redelivery에 동일하. <code>ResendTransport</code>와 같이 요구, deduplicates 프로바이더에게 그것을 보내십시오; <code>Message-ID</code>는 이미 그것에서 파생됩니다.</li>
<li><code>attempt</code>. 1 첫 번째 <code>attempt</code>, 2 첫 번째 재시.</li>
</ul>
<p><code>accepted</code>에 대한 해결, 봉투는 프로바이더가 (왼쪽으로), <code>providerMessageId</code> 및 <code>response</code>를 수신, 사서의 <code>send()</code>가 차례로 해결하는 것을 수신.</p>
<p>어떤 던지는 사서함이 있는지 결정한다. <code>permanent</code>가 다시 동일한 메시지를 전송하는지 <code>MailError</code>을 던져 다시 성공할 수 있는지 말한다: <code>MailProviderError</code> HTTP API의 refusal, 이는 <code>permanent</code> 4xx <code>status</code> 다른 408, 409 그리고 429 당신이 <code>permanent</code>를 전달하지 않는 한, <code>MailConnectionError</code> 및 <code>MailTimeoutError</code> 실패 또는 느린 요청. <code>permanent: true</code> 또는 4xx <code>status</code>이 없는 다른 오류가 발생하면 <code>fetch</code>의 네트워크 오류가 재발생됩니다. <code>retryAfterMs</code> 오류는 메일러가 <code>maxDelay</code>까지 다음 시도 전에 적어도 그 긴 대기합니다.</p>
<p>연결 또는 클라이언트가 <code>close()</code>을 실행하는 수송은, 비행에 있는 보내 후에 신청 폐쇄에 달리는, 끝냈습니다.</p>
<h2 id="try-it">그것을 시도한다.</h2>
<p>또한 두 개의 고객과 4 개의 제품을 추가하는 마이그레이션을 적용:</p>
<pre data-lang="bash"><code>$ export DATABASE_URL=postgres://localhost:5432/store
$ npx drizzle-kit migrate</code></pre>
<p>기본으로 애플리케이션을 시작: 파일 전송, 및 릴레이 실행. Ada에 대한 주문 배치:</p>
<pre data-lang="bash"><code>$ curl -X POST localhost:3000/orders \\
    -H 'Content-Type: application/json' \\
    -d '{"customerId":"ada","items":[{"productId":"salmon-kibble-2kg","quantity":2},{"productId":"feather-wand","quantity":1}]}'
{"id":"fd2bfc1c-db5c-455c-8876-bf7331a1029c","number":1001,"customerId":"ada","items":[{"productId":"salmon-kibble-2kg","name":"Salmon kibble, 2 kg","quantity":2,"price":2499},{"productId":"feather-wand","name":"Feather wand toy","quantity":1,"price":799}],"total":5797,"placedAt":"2026-09-25T10:59:00.173Z"}</code></pre>
<p>응답은 어떤 메일이 전송되기 전에 다시 온다. 순간, 릴레이의 핸들러는 메일을 렌더링하고 파일 전송은 그것을 작성:</p>
<pre data-lang="bash"><code>[Nest] 37252  - 09/25/2026, 12:59:00 PM     LOG [FileMailTransport] "Your order #1001" to ada@example.com written to var/mail/2026-09-25T10-59-00-199Z--LtIZd5B_AiZek3-x8nOt88YfUYjgkZi-42ff80.eml</code></pre>
<p>이 파일은 SMTP로 정확하게 메시지가 전송됩니다. 그 헤더와 텍스트 부분 :</p>
<pre data-lang="bash"><code>$ head -33 var/mail/*.eml
From: Orders &lt;orders@example.com&gt;
To: Ada Lovelace &lt;ada@example.com&gt;
Subject: Your order #1001
Date: Fri, 25 Sep 2026 10:59:00 +0000
Message-ID: &lt;-LtIZd5B_AiZek3-x8nOt88YfUYjgkZi@example.com&gt;
MIME-Version: 1.0
Content-Type: multipart/mixed; boundary="=_bTCd1MQ5LoxTNFNN0nLRwu8d"

--=_bTCd1MQ5LoxTNFNN0nLRwu8d
Content-Type: multipart/alternative; boundary="=_9HVDyVBGuLsAaijTpu4Y2_XU"

--=_9HVDyVBGuLsAaijTpu4Y2_XU
Content-Type: text/plain; charset=utf-8
Content-Transfer-Encoding: quoted-printable

Hi Ada Lovelace,

thank you for your order! We are packing it now.

Product Qty Price
Salmon kibble, 2 kg 2 $49.98
Feather wand toy 1 $7.99

Total: $57.97

View your order (https://shop.example.com/orders/fd2bfc1c-db5c-455c-8876-bf=
7331a1029c)

Your invoice is attached.

The customer care team
--=_9HVDyVBGuLsAaijTpu4Y2_XU
Content-Type: multipart/related; boundary="=_u7PgKDXrb-x3mIz35ZArIBAa"</code></pre>
<p>몇 가지 통지:</p>
<ul>
<li><code>Message-ID</code>은 아웃 박스 메시지의 ID에서 파생되며 무작위는 아닙니다. redelivery는 동일한 것을 수행 할 것입니다.</li>
<li>텍스트 부분은 HTML에서 파생되었습니다. 링크가 작성되었습니다.</li>
<li>몸은 모든 우편 서버에 충분한 모든 라인을 유지하는 인용 인쇄 가능입니다. 링크의 첫 번째 라인의 끝에 <code>=</code>은 다음으로 가입합니다.</li>
</ul>
<p>HTML, 로고 및 송장은 다음과 같습니다.</p>
<pre data-lang="bash"><code>$ grep -E '^Content-(Type|Disposition|ID):' var/mail/*.eml | tail -5
Content-Type: image/png; name="logo.png"
Content-Disposition: inline; filename="logo.png"
Content-ID: &lt;logo@example.com&gt;
Content-Type: application/pdf; name="invoice-1001.pdf"
Content-Disposition: attachment; filename="invoice-1001.pdf"</code></pre>
<p>메일 클라이언트에서 파일을 열고 렌더링 된 메일을 볼 수 있습니다. 템플릿에서 작업하려면 브라우저에서 미리보기를 엽니다. 응답은 메일의 HTML, 레이아웃의 템플릿, <code>data:</code> URL로 줄인 로고 (이러한):</p>
<pre data-lang="bash"><code>$ curl localhost:3000/dev/mail/order-confirmation</code></pre>
<pre data-lang="html"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;body&gt;
&lt;p&gt;&lt;img src="data:image/png;base64,…" alt="Logo" width="120" height="32"&gt;&lt;/p&gt;
&lt;p&gt;Hi Ada Lovelace,&lt;/p&gt;
&lt;p&gt;thank you for your order! We are packing it now.&lt;/p&gt;
&lt;table&gt;
  &lt;tr&gt;&lt;th&gt;Product&lt;/th&gt;&lt;th&gt;Qty&lt;/th&gt;&lt;th&gt;Price&lt;/th&gt;&lt;/tr&gt;
  &lt;tr&gt;
    &lt;td&gt;Salmon kibble, 2 kg&lt;/td&gt;
    &lt;td&gt;2&lt;/td&gt;
    &lt;td&gt;$49.98&lt;/td&gt;
  &lt;/tr&gt;
  &lt;tr&gt;
    &lt;td&gt;Feather wand toy&lt;/td&gt;
    &lt;td&gt;1&lt;/td&gt;
    &lt;td&gt;$7.99&lt;/td&gt;
  &lt;/tr&gt;
&lt;/table&gt;
&lt;p&gt;&lt;strong&gt;Total: $57.97&lt;/strong&gt;&lt;/p&gt;
&lt;p&gt;&lt;a href="https://shop.example.com/orders/00000000-0000-4000-8000-000000000000"&gt;View your order&lt;/a&gt;&lt;/p&gt;
&lt;p&gt;Your invoice is attached.&lt;/p&gt;

&lt;p&gt;The customer care team&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
<p>다음, 존재하지 않는 제품을 주문:</p>
<pre data-lang="bash"><code>$ curl -X POST localhost:3000/orders \\
    -H 'Content-Type: application/json' \\
    -d '{"customerId":"ada","items":[{"productId":"salmon-kibble-2kg","quantity":1},{"productId":"catnip-mouse","quantity":1}]}'
{"message":"Unknown product \\"catnip-mouse\\"","error":"Bad Request","statusCode":400}</code></pre>
<p>거래는 뒤로, <code>order.placed</code> 메시지가 있으며, 메일이 작성되지 않습니다.</p>
<p>마지막으로, 작업에 고객의 언어를 참조하십시오. 가입시 폴란드어를 선택 Zofia의 순서를 배치하십시오: <a href="#/application/mail#send-it-in-the-customers-language">↗ the customer's language</a></p>
<pre data-lang="bash"><code>$ curl -X POST localhost:3000/orders \\
    -H 'Content-Type: application/json' \\
    -d '{"customerId":"zofia","items":[{"productId":"feather-wand","quantity":1}]}'
{"id":"7fa5ce1f-9ef3-49b0-8de9-a2d98056c299","number":1002,"customerId":"zofia","items":[{"productId":"feather-wand","name":"Feather wand toy","quantity":1,"price":799}],"total":799,"placedAt":"2026-09-25T10:59:00.424Z"}</code></pre>
<pre data-lang="bash"><code>[Nest] 37252  - 09/25/2026, 12:59:00 PM     LOG [FileMailTransport] "Twoje zamówienie #1002" to zofia@example.com written to var/mail/2026-09-25T10-59-00-453Z-GnMdyKUxVa0FRBJ6wZ2k5snIWsdQmwC2-697a51.eml</code></pre>
<p>몸은 <code>order-confirmation.pl.html</code>에서 온다. 폴란드어 주제와 Zofia의 이름은 인코딩 된 단어로 파일을 도달, 그녀의 송장은 <code>faktura-1002.pdf</code>입니다 :</p>
<pre data-lang="bash"><code>$ head -3 var/mail/2026-09-25T10-59-00-453Z-GnMdyKUxVa0FRBJ6wZ2k5snIWsdQmwC2-697a51.eml
From: Orders &lt;orders@example.com&gt;
To: =?UTF-8?Q?Zofia_W=C3=B3jcik?= &lt;zofia@example.com&gt;
Subject: =?UTF-8?Q?Twoje_zam=C3=B3wienie_=231002?=</code></pre>
<h2 id="testing">테스트</h2>
<p><code>InMemoryMailTransport</code>로 수송을 대체하십시오. 그것은 모든 우편물을 수신하고, 그것을 읽는 도움가 있습니다:</p>
<pre data-lang='typescript title="test/order-confirmation.e2e-spec"'><code>import { PGlite } from '@electric-sql/pglite';
import { getDrizzleToken } from '@nestjs/drizzle';
import { InMemoryMailTransport, MailSmtpError, MailTransport } from '@nestjs/mail';
import { OutboxDeadLetters, OutboxRelay } from '@nestjs/outbox';
import { Test, type TestingModule } from '@nestjs/testing';
import { drizzle } from 'drizzle-orm/pglite';
import { migrate } from 'drizzle-orm/pglite/migrator';
import { fileURLToPath } from 'node:url';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { AppModule } from '../src/app.module.js';
import { OrderConfirmationMail } from '../src/notifications/order-confirmation.mail.js';
import { OrdersService } from '../src/orders/orders.service.js';

describe('Order confirmation mail', () =&gt; {
  const client = new PGlite(); // PostgreSQL in-process
  const mailbox = new InMemoryMailTransport();
  let moduleRef: TestingModule;
  let orders: OrdersService;
  let relay: OutboxRelay;

  beforeAll(async () =&gt; {
    const db = drizzle({ client });
    // Your migrations: the tables, and the seeded customers and products. The outbox's store
    // creates its own schema in init().
    await migrate(db, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
    process.env.OUTBOX_RELAY = 'off'; // no poll loop: the test drives the relay
    moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(getDrizzleToken())
      .useValue(db) // the outbox's store runs on it too
      .overrideProvider(MailTransport)
      .useValue(mailbox)
      .compile();
    await moduleRef.init();
    orders = moduleRef.get(OrdersService);
    relay = moduleRef.get(OutboxRelay);
  });

  afterAll(async () =&gt; {
    await moduleRef.close();
    await client.close();
  });

  beforeEach(() =&gt; mailbox.clear());

  it('confirms the order with the invoice and a link to it', async () =&gt; {
    const order = await orders.placeOrder({ customerId: 'ada', items: [{ productId: 'salmon-kibble-2kg', quantity: 1 }] });
    mailbox.assertNotSent(); // nothing until the relay publishes the committed order

    await relay.runOnce();

    const mail = mailbox.assertSent({ to: 'ada@example.com', mail: OrderConfirmationMail });
    expect(mail.subject).toBe(\`Your order #\${order.number}\`);
    expect(mail.attachment(\`invoice-\${order.number}.pdf\`).contentType).toBe('application/pdf');
    expect(mail.link('/orders/').pathname).toBe(\`/orders/\${order.id}\`);
  });

  it('dead-letters a confirmation the mail server refuses', async () =&gt; {
    mailbox.failNext(new MailSmtpError('RCPT TO', { code: 550, text: 'User unknown' }));
    await orders.placeOrder({ customerId: 'ada', items: [{ productId: 'salmon-kibble-2kg', quantity: 1 }] });

    await relay.runOnce();

    mailbox.assertNotSent();
    const [deadLetter] = await moduleRef.get(OutboxDeadLetters).list();
    expect(deadLetter).toMatchObject({ topic: 'order.placed', reason: 'rejected' });
  });
});</code></pre>
<ul>
<li><strong>모든 것만 네트워크는 진짜입니다.</strong> 메일 클래스는 카탈로그 및 송장 프로바이더, 아웃 박스 및 그 인박스 실행과 함께 템플릿을 렌더링하고 메시지는 완전히 내장되어 있으며 헤더 및 첨부 파일이 포함되어 있습니다. 배송은 대체됩니다.</li>
<li><strong>데이터베이스는 PostgreSQL, in-process입니다.</strong> PGlite (<code>@electric-sql/pglite</code>, dev 의존성)는 실제 마이그레이션을 실행하고, 테스트는 데이터베이스 <code>DrizzleModule</code> 등록 (그 토큰은 <code>getDrizzleToken()</code>)에서 제공되므로 저장소와 아웃 박스 저장소를 사용합니다. 시작할 서버가 없고 각 테스트 파일이 신선한 데이터베이스를 가져옵니다.</li>
<li><strong>assertSent()</strong>은 가장 최근의 메일을 수신, 수신자 (<code>to</code> 일치 <code>to</code>, cc 및 bcc), <code>subject</code>, 메일 클래스 또는 <code>template</code>, 또는 사전 서면. 아무것도 일치 할 때, 그것은 무슨이 전송 된 목록 오류를 던졌습니다. <code>assertNotSent()</code>, <code>filter()</code>, <code>find()</code> 및 <code>mails</code>는 나머지를 덮습니다. 돕는 일반 오류를 던지고, 그들은 어떤 테스트 런너와 함께 작동합니다.</li>
<li><strong>link()</strong> 문자열을 포함하거나 정규식과 일치한 메일의 첫 번째 링크가 반환됩니다. 비밀번호 재설정 또는 마법 링크의 경우, 전체 테스트는 메일을 보내, 다음 <code>mail.link('/reset-password').searchParams.get('token')</code> 을 호출하고 링크를 따르십시오. 항목은 디코딩, 그래서 <code>&amp;amp;</code> 그 쿼리 문자열에 쓰기는 다시.</li>
<li><strong>failNext()</strong>은 다음을 보내 던졌습니다. 여기에 영구 SMTP 오류가 발생하여 오류 경로를 테스트합니다.</li>
<li><strong>raw</strong>은 MIME로 메시지이며 <code>mailer.render()</code>는 템플릿의 단위 테스트를 위해 메일 클래스 또는 템플릿을 렌더링합니다.</li>
</ul>
<h2 id="production-checklist">생산 체크리스트</h2>
<ul>
<li>전송 도메인에 SPF, DKIM 및 DMARC 구성. HTTP 프로바이더는 DKIM과 서명 한 도메인이 확인됩니다. SMTP와 함께 <code>dkim</code> 옵션 또는 릴레이로 서명하십시오.</li>
<li>STARTTLS가 필요한 경우, 인증 확인을 계속하십시오. 개인 CA와 릴레이를 위해, <code>tls.ca</code>을 돌려보내지 않고 인증합니다.</li>
<li>환경이나 비밀 매장에서 압도적인 지우기. 개인 필드에 운송을 잡고 오류 메시지가 포함되지 않습니다.</li>
<li>커밋 후 거래 메일을 보내, 아웃 박스를 통해 핸들러의 <code>retry: false</code>과 아웃 박스의 재량 정책은 얼마나 긴 프로바이더가 될 수 있는지에 따라 치수를 잽니다.</li>
<li><code>idempotencyKey</code>을 통과하여 두 번 실행할 수 있는 핸들러에서 보낸 모든 메일에 대해.</li>
<li>영구 우편 오류를 죽은 문자로 돌려, 죽은 자락 사건에 경고. 거부 된 주소는 일반적으로 서명 업 또는 더 이상 존재하지 않는 메일 박스에 태풍을 의미.</li>
<li><code>MailEvents</code>, 또는 <code>nestjs:mail:sent</code> 및 <code>nestjs:mail:failed</code> 진단 채널을 시청, 배달 실패 및 느린 전송.</li>
<li><code>SmtpTransport</code> 또는 HTTP 프로바이더의 운송을 생산합니다. <code>FileMailTransport</code>는 로컬 디스크에 쓰여져서 컨테이너가 재시작하거나 교체될 때 잃어버린다. <code>LogMailTransport</code>는 개발 중이며 <code>InMemoryMailTransport</code>는 테스트에 사용됩니다. <code>NODE_ENV=production</code>로 실행할 때 시작된 모듈의 경고.</li>
<li><code>PostgresOutboxStore</code> 또는 다른 등록 상점을 통해 애플리케이션의 데이터베이스의 메시지가 유지되므로 주문과 함께 정해진 메일 커밋을 유지하고 재시작을 살아남습니다. 저장하지 않고, outbox는 <code>NODE_ENV=production</code>로 시작을 거부, 그래서 그 마이그레이션이 적용되지 않는 동안 저장을한다 : 배치에 적용, 아웃 박스 튜토리얼 쇼로. <a href="#/reliability/outbox#keep-messages-in-your-database">↗ the outbox tutorial</a></li>
<li>CLI의 자산으로 <code>dist</code>에 템플릿을 발송하고, 기본인 <code>cache: false</code>는 모든 메일에 대한 파일을 다시 보여줍니다.</li>
<li>개발 전용 루트를 등록하지 마십시오, 같은 미리보기, 생산.</li>
<li><code>app.enableShutdownHooks()</code>을 사용하므로, 배포는 항공편의 메일을 기다립니다. SMTP 연결.</li>
</ul>
<h2 id="reference">이름 *</h2>
<h3 id="module-options">모듈 옵션 설명.</h3>
<p><code>MailModule.forRoot()</code>은 이러한 옵션을 가지고 <code>forRootAsync()</code> 공장은 그들을 돌려줍니다. <code>useClass</code> 또는 <code>useExisting</code>로 <code>useFactory</code>의 자리에, 클래스는 <code>MailOptionsFactory</code>을 구현, <code>createMailOptions()</code>은 그들을 반환. <code>transport</code>, <code>templates</code>, <code>imports</code> 및 <code>isGlobal</code>은 <code>useFactory</code>, <code>useClass</code> 또는 <code>useExisting</code> 옆에 <code>forRootAsync()</code> 앉습니다. 해결된 옵션은 <code>MAIL_MODULE_OPTIONS</code> 토큰에 따라 제공됩니다.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>타입</th>
<th>기본값</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>transport</code></td>
<td><code>MailTransport</code> 인스턴스 또는 클래스</td>
<td>none (필수)</td>
<td>메일이 애플리케이션을 나타낸 방법. 클래스는 Nest에 의해 즉석, 그래서 구성을 주입 할 수 있습니다. 생산에 보내기를 참조하십시오. <a href="#/application/mail#send-in-production">↗ Send in production</a></td>
</tr>
<tr>
<td><code>templates</code></td>
<td><code>MailTemplateEngine</code> 인스턴스 또는 클래스</td>
<td>아무도</td>
<td><code>template</code>: <code>FileTemplateEngine</code>, 또는 당신의 자신의 이름을 가진 우편을 렌더링합니다. 클래스는 Nest에 의해 즉석됩니다. 하나없이, <code>template</code>와 메일은 <code>MailTemplateError</code> 실패. <a href="#/application/mail#use-another-template-engine">↗ your own</a></td>
</tr>
<tr>
<td><code>from</code></td>
<td>이름 *</td>
<td>아무도</td>
<td>기본 보낸 사람. 보낸 사람없이 메시지는 <code>MailMessageError</code>로 실패합니다.</td>
</tr>
<tr>
<td><code>replyTo</code></td>
<td>주소 또는 배열</td>
<td>아무도</td>
<td>기본 응답-에.</td>
</tr>
<tr>
<td><code>headers</code></td>
<td><code>Record&lt;string, string&gt;</code></td>
<td>아무도</td>
<td>모든 메시지에 추가. 메시지의 자신의 헤더 승리.</td>
</tr>
<tr>
<td><code>retry</code></td>
<td>번호, <code>false</code> 또는 재시동 옵션</td>
<td>3 시도</td>
<td>전송 당 절에서 <code>1s</code> 도버링에서 <code>30s</code>, 전체 지터에 백 오프. <code>false</code>는 하나의 시도를한다. 명령 후 전송을 참조하십시오. <a href="#/application/mail#send-after-the-order-commits">↗ Send after the order commits</a></td>
</tr>
<tr>
<td><code>imports</code></td>
<td>모듈 모듈</td>
<td>아무도</td>
<td>수송 또는 템플릿 엔진 클래스 인젝터를 내보내기하는 모듈.</td>
</tr>
<tr>
<td><code>isGlobal</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td><code>Mailer</code>, <code>MailEvents</code>, <code>MailTransport</code> 및 <code>MailTemplateEngine</code>를 전세계에 등록하십시오.</td>
</tr>
</tbody></table>
<p>재량 옵션은 <code>attempts</code> (총, 포함 첫 번째), <code>backoff</code> (<code>delay</code>, <code>factor</code>, <code>maxDelay</code> 및 <code>jitter</code>, 또는 시도의 기능) 및 <code>retryIf</code> (이동 오류가 재량 인 좁은 수 있음)입니다. <code>Retry-After</code> 헤더의 HTTP 프로바이더가 대답할 때 일반적으로 429 또는 503로 오류가 <code>retryAfterMs</code>로 유지되며, 다음 시도 전에 사서가 <code>maxDelay</code> (<code>30s</code> <code>backoff</code> 기능)까지 적어도 기다릴 수 있습니다. <code>signal</code>은 여전히 대기를 종료합니다. SMTP는 <code>Retry-After</code>이 없고 <code>retry: false</code>가 깔린 아웃 박스 핸들러가 아웃 박스 <code>backoff</code>를 기다립니다.</p>
<h3 id="template-engine">템플릿 엔진</h3>
<p><code>FileTemplateEngine</code>는 걸립니다:</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>타입</th>
<th>기본값</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>dir</code></td>
<td><code>string</code></td>
<td>none (필수)</td>
<td>템플릿의 디렉터리는 <code>partials/</code> 폴더에 부분과 함께합니다. 상대 경로는 작업 디렉터리에 대해 해결됩니다.</td>
</tr>
<tr>
<td><code>layout</code></td>
<td><code>string</code></td>
<td>아무도</td>
<td>모든 메일의 HTML을 감싸는 템플릿은 <code>body</code> 주위에 트리플 괄호로 배치됩니다. <code>.txt</code> 버전이 있다면, 한 번에 텍스트를 감싸고 있습니다.</td>
</tr>
<tr>
<td><code>cache</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>컴파일된 템플릿을 유지하고, 어떤 파일이 존재합니다. <code>false</code>은 모든 메일에 대한 파일을 읽었으며, 개발에서 편집을 볼 수 있습니다.</td>
</tr>
</tbody></table>
<p><code>template: 'order-confirmation'</code> 로컬 <code>pt-BR</code>는 <code>order-confirmation.pt-BR.html</code>, <code>order-confirmation.pt.html</code> 및 <code>order-confirmation.html</code>의 존재하는 첫 번째 파일을 렌더링하고 <code>.txt</code>과 같은 이름의 첫 번째 텍스트 부분으로, 어떤 경우. 템플릿 이름은 <code>/</code>로 분리 된 폴더에서 문자, 숫자, <code>-</code> 및 <code>_</code>입니다. 다른 이름, 그리고 로컬는 언어 태그가 아닌, <code>MailTemplateError</code> 실패, 그래서 <code>dir</code> 외부에 파일을 도달할 수 없습니다.</p>
<h3 id="template-syntax">템플릿 문법</h3>
<p>구문은 핸들바의 하위 세트입니다.</p>
<table>
<tr>
<th>Syntax</th>
<th>렌더링</th>
</tr>
<tr>
<td><code>{{ customer.name }}</code></td>
<td>값, HTML-escaped. 경로는 점을 사용, <code>items.0</code>은 배열의 첫 번째 항목입니다. 누락 된 값은 아무것도 렌더링합니다. <code>.txt</code> 템플릿에서, 값은 다음과 같습니다.</td>
</tr>
<tr>
<td><code>{{{ body }}}</code></td>
<td>HTML을 위해, HTML을 위해 스스로 제작했습니다. <code>html</code> 태그가 내장 된 HTML은 두 배 끈 사이에서도 삽입됩니다.</td>
</tr>
<tr>
<td><code>{{#if paid}} … {{else}} … {{/if}}</code></td>
<td>값이 진실 때 첫 번째 부분은 <code>else</code> <code>else</code> 부분이며 선택 사항입니다. <code>false</code>, <code>0</code>, 빈 문자열, 빈 목록 및 누락 된 값은 falsy입니다. <code>{{else if pending}}</code> 체인 다른 조건.</td>
</tr>
<tr>
<td><code>{{#unless paid}} … {{/unless}}</code></td>
<td><code>#if</code>의 반대, 옵션 <code>else</code> 부분.</td>
</tr>
<tr>
<td><code>{{#each items}} … {{else}} … {{/each}}</code></td>
<td>목록의 모든 항목에 대해 한 첫 번째 부분 또는 객체의 모든 값; 빈 또는 누락 된 목록의 <code>else</code> 부분.</td>
</tr>
<tr>
<td><code>this, @index, @first, @last, @key</code></td>
<td><code>#each</code> 내부: 아이템, 그 위치는 0, 그것이 첫 번째 또는 마지막인지, 그리고 객체의 키인지 여부. 항목이 외부 컨텍스트에서 보이지 않는 이름을 지정하지 않는다.</td>
</tr>
<tr>
<td><code>../number, @root.shop</code></td>
<td>현재 <code>#each</code> 밖에서 컨텍스트, 템플릿의 컨텍스트.</td>
</tr>
<tr>
<td><code>{{&gt; signature}}</code></td>
<td>부분 <code>partials/signature.html</code> (<code>.txt</code> 텍스트 템플릿), 메일의 로컬에, 포함되는 상황에 따라.</td>
</tr>
<tr>
<td><code>{{! note }}, {{!-- note --}}</code></td>
<td>댓글, 출력에서 왼쪽. 두 번째 양식은 두 배 끈을 포함 할 수 있다.</td>
</tr>
<tr>
<td><code>\\{{</code></td>
<td>리터 더블 브레이징.</td>
</tr>
</table>
<p>도움과 표현이 없습니다. 값은 context의 자체 속성에서 읽으며, 프로토 타입에서 절대로, 함수는 호출되지 않습니다. 두 배 끈 사이 다른 것, 결코 닫히지 않는 구획, 그리고 꼬리표 안쪽에 두 배 거친 가치 그러나 인용한 속성 가치는 파일, 선 및 란이 있는 <code>MailTemplateError</code>에 실패합니다.</p>
<h3 id="send-options">Send 옵션</h3>
<p><code>mailer.send(MailClass, options)</code> 및 <code>mailer.send(message)</code> 가져 오기 :</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>to</code>, <code>cc</code>, <code>bcc</code></td>
<td><code>address</code> 또는 배열. <code>address</code>는 <code>name</code>과 <code>address</code>를 가진 문자열을 정확히 붙들거나 <code>address</code>와 객체입니다. <code>bcc</code>는 SMTP 봉투에만 적용됩니다.</td>
</tr>
<tr>
<td><code>data</code></td>
<td>메일 클래스의 데이터, <code>render()</code>에서 입력.</td>
</tr>
<tr>
<td><code>locale</code></td>
<td>렌더링 컨텍스트에서 <code>render()</code>로 전달되며 템플릿 엔진에 들어가면 템플릿을 선택하여 지정합니다. 고객의 언어에 전송하십시오. <a href="#/application/mail#send-it-in-the-customers-language">↗ Send it in the customer's language</a></td>
</tr>
<tr>
<td><code>from</code>, <code>replyTo</code></td>
<td>모듈의 기본값을 무시합니다.</td>
</tr>
<tr>
<td><code>subject</code>, <code>html</code>, <code>text</code></td>
<td>콘텐츠, 메시지에 대한 인라인. <code>text</code>는 <code>html</code>에서 파생됩니다.</td>
</tr>
<tr>
<td><code>template</code>, <code>context</code></td>
<td>템플릿은 몸이 렌더링되고, <code>html</code>과 <code>text</code>의 자리에서 값을 읽습니다. 메일 클래스 <code>render()</code>는 동일한 방법을 반환합니다.</td>
</tr>
<tr>
<td><code>attachments</code></td>
<td>각에는 <code>filename</code>, <code>content</code> (<code>Buffer</code>, 문자열 또는 스트림) 또는 로컬 <code>path</code> 및 옵션 <code>contentType</code> 및 <code>cid</code>가 있습니다. <a href="#/application/mail#attach-the-invoice-and-preview-the-mail">송장에 첨부하고 메일을 미리</a> 볼 수 있습니다.</td>
</tr>
<tr>
<td><code>headers</code></td>
<td><code>List-Unsubscribe</code>와 같은 주문 우두머리.</td>
</tr>
<tr>
<td><code>retry</code></td>
<td>이 전송을 위한 단위의 <code>retry</code>를 삭제합니다.</td>
</tr>
<tr>
<td><code>signal</code></td>
<td><code>AbortSignal</code>는 전송을 중지하고 시도 사이에 기다릴 수.</td>
</tr>
<tr>
<td><code>idempotencyKey</code></td>
<td>redeliveries의 메일을 식별합니다. <code>Message-ID</code>은에서 파생됩니다.</td>
</tr>
</tbody></table>
<p><code>mailer.render(MailClass, options)</code> 및 mailer.reend(message)는 배달 옵션없이 동일하며, 템플릿과 로컬 레코드를 기록하는 <code>MailMessage</code>로 해결합니다. <code>send()</code>는 <code>messageId</code>, ProviderMessageId( 프로바이더가 하나있을 경우), 허용 (가져오기자 수신자), 응답 (마지막 SMTP 대답) 및 시도로 해결합니다.</p>
<h3 id="transports">전송 방식</h3>
<table>
<thead>
<tr>
<th>(주)태국</th>
<th>옵션</th>
<th>Idempotency 키</th>
</tr>
</thead>
<tbody><tr>
<td><code>SmtpTransport</code></td>
<td><code>url</code> 또는 <code>host</code>, <code>port</code>, <code>secure</code>, <code>startTls</code> (<code>required</code>, <code>opportunistic</code> 또는 <code>never</code>; <code>required</code> 기본, <code>opportunistic</code> 로컬 호스트), <code>auth</code> (<code>user</code> <code>pass</code> 또는 <code>accessToken</code>), <code>authMethod</code> (<code>PLAIN</code>, <code>LOGIN</code> 또는 <code>XOAUTH2</code>), <code>name</code>, <code>tls</code>, <code>pool</code>, <code>timeouts</code>, <code>dkim</code> (<code>domainName</code>, <code>keySelector</code>, <code>privateKey</code>, <code>headers</code>)</td>
<td><code>Message-ID</code> 만 파생 된 설명.</td>
</tr>
<tr>
<td><code>ResendTransport</code></td>
<td><code>apiKey</code>, <code>baseUrl</code>, <code>timeout</code>, <code>fetch</code></td>
<td><code>Idempotency-Key</code>, 24 시간</td>
</tr>
<tr>
<td><code>PostmarkTransport</code></td>
<td><code>serverToken</code>, <code>messageStream</code> (기본값 <code>outbound</code>), <code>baseUrl</code>, <code>timeout</code>, <code>fetch</code></td>
<td>아무도</td>
</tr>
<tr>
<td><code>SendGridTransport</code></td>
<td><code>apiKey</code>, <code>baseUrl</code>, <code>timeout</code>, <code>fetch</code></td>
<td>아무도</td>
</tr>
<tr>
<td><code>SesTransport</code></td>
<td><code>region</code>, <code>credentials</code>, <code>configurationSetName</code>, <code>endpoint</code>, <code>timeout</code>, <code>fetch</code></td>
<td>아무도</td>
</tr>
<tr>
<td><code>FileMailTransport</code></td>
<td><code>directory</code>, <code>log</code></td>
<td>개발 단지</td>
</tr>
<tr>
<td><code>LogMailTransport</code></td>
<td><code>body</code>, <code>logger</code></td>
<td>개발 단지</td>
</tr>
<tr>
<td><code>InMemoryMailTransport</code></td>
<td>아무도</td>
<td><a href="#/application/mail#testing">테스트</a> 만 설명합니다. 테스트.</td>
</tr>
</tbody></table>
<p><code>InMemoryMailTransport.mails</code>는 모든 메일을 수신, 가장 오래된 첫 번째, 필터(), 찾기() 및 <code>assertSent()</code>로 반환합니다. <code>SentMail</code>은 메시지의 메시지가 있습니다.Id, <code>from</code>, <code>to</code>, <code>cc</code>, <code>bcc</code>, <code>subject</code>, <code>html</code>, <code>text</code>, <code>attachments</code>, <code>headers</code>, <code>mail</code> ( <code>mail</code> class), Template 및 <code>locale</code>, plus <code>sentAt</code> (송금 수신), <code>raw</code> (MIME 소스), link (HTML에서, 그 다음 텍스트 부분이 있습니다), <code>link()</code>, 첨부 파일() 및 <code>message</code>, <code>MailMessage</code> 자체. <code>clear()</code>. 모두 잊지 마세요.</p>
<p><code>pool: true</code>로 <code>SmtpTransport</code>는 최대 5개의 연결을 유지하며 연결당 최대 100개의 메시지를 보내고 30초 후 연결을 닫습니다. <code>maxConnections</code>, <code>maxMessages</code> 및 <code>idleTimeout</code>를 <code>pool</code>로 사용하는 객체는 그 제한을 변경합니다. 기본 타임아웃은 <code>30s</code>을 연결하고, <code>30s</code>은 인사를 위해, <code>1m</code>은 명령과 <code>5m</code>를 데이터에 연결합니다. HTTP 프로바이더는 요청에 따라 <code>30s</code> 이후 시간을 초과합니다.</p>
<h3 id="events">이벤트</h3>
<p><code>MailEvents.events$</code>은 전송 당 하나의 이벤트를 방출, 그 후의. 각 이벤트는 <code>node:diagnostics_channel</code> 채널에 게시됩니다.</p>
<table>
<thead>
<tr>
<th>이벤트 유형</th>
<th>(주)</th>
<th>언제</th>
<th>Payload</th>
</tr>
</thead>
<tbody><tr>
<td><code>sent</code></td>
<td><code>nestjs:mail:sent</code></td>
<td>교통은 메시지를 받아 들였다.</td>
<td><code>messageId</code>, <code>mail</code>, <code>recipients</code>, <code>subject</code>, <code>transport</code>, <code>attempts</code>, <code>durationMs</code>, <code>providerMessageId</code></td>
</tr>
<tr>
<td><code>failed</code></td>
<td><code>nestjs:mail:failed</code></td>
<td>전송은 그 retries 후에 실패, 또는 첫 번째 시도 전에 <code>signal</code> 낙태 (<code>attempts</code>는 0).</td>
<td><code>providerMessageId</code>, <code>error</code> 및 <code>permanent</code>없이 동일한 필드</td>
</tr>
</tbody></table>
<p>유효성 검사가 실패한 메시지는 어떤 이벤트 전에 던졌습니다.</p>
<h3 id="errors">오류</h3>
<p>모든 오류는 <code>MailError</code>을 확장합니다. <code>permanent</code> (이동 메시지를 다시 전송할 수 없습니다) 및 <code>code</code> (SMTP 대답 <code>code</code> 또는 프로바이더의 HTTP 상태). mailer retries는 <code>permanent</code>가 아닌 오류만 발생합니다. 주문 후 전송을 참조하십시오. <a href="#/application/mail#send-after-the-order-commits">↗ Send after the order commits</a></p>
<table>
<thead>
<tr>
<th>오류</th>
<th>언제</th>
<th>영구적 설명.</th>
</tr>
</thead>
<tbody><tr>
<td><code>MailMessageError</code></td>
<td>메시지는 잘못되지 않습니다, 전에 아무것도 전송. <code>field</code> 이름은 <code>field</code>, <code>status</code>는 400입니다.</td>
<td>예</td>
</tr>
<tr>
<td><code>MailConnectionError</code></td>
<td>DNS, 거부 또는 재설정 연결, TLS 또는 인증서. <code>cause</code> 소켓 오류를 보유합니다.</td>
<td>아무 것도, STARTTLS 없이 서버와 같은 구성 문제를 제외하고는</td>
</tr>
<tr>
<td><code>MailTimeoutError</code></td>
<td><code>phase</code>은 타임아웃을 펼쳤습니다. <code>phase</code>과 <code>timeoutMs</code>가 있습니다.</td>
<td>아니요</td>
</tr>
<tr>
<td><code>MailSmtpError</code></td>
<td>SMTP 오류 응답. <code>code</code>, <code>enhancedCode</code>, <code>command</code> 및 <code>response</code>가 있습니다.</td>
<td>5xx 답글</td>
</tr>
<tr>
<td><code>MailRecipientsRejectedError</code></td>
<td>서버는 한 명 이상의 수신자를 거부하고 아무것도 전송되지 않았습니다. <code>rejected</code>은 그들을 목록으로 만듭니다. <code>MailSmtpError</code>를 확장합니다.</td>
<td>모든 refusal이 5xx일 때</td>
</tr>
<tr>
<td><code>MailTemplateError</code></td>
<td>템플릿은 누락되거나 컴파일되지 않습니다, 또는 템플릿 엔진없이 템플릿을 메일 이름. 파일에 문제가있는 템플릿, 파일, 라인 및 열이 있습니다.</td>
<td>예</td>
</tr>
<tr>
<td><code>MailProviderError</code></td>
<td>HTTP <code>provider</code>는 요청을 거부했습니다. <code>code</code> (HTTP 상태), <code>provider</code>, <code>providerCode</code> 및 <code>retryAfterMs</code>가 응답이 유효 <code>Retry-After</code>를 가질 때.</td>
<td>4xx를 제외한 408, 409 및 429</td>
</tr>
</tbody></table>
`,
  en: `<p><code>@nestjs/mail</code> sends email from a Nest application: mail classes rendered from escaped HTML templates, sent over SMTP or an email API, and read back in tests.</p>
<blockquote>
<p><strong>Hint</strong> To send email from a queue in a complete application, with retries and no duplicate sends, follow <a href="#/tutorials/background-jobs">Send emails and run background jobs in Node.js</a>.</p>
</blockquote>
<p>When a customer places an order at an online store for cat food and supplies, they expect a confirmation email within a minute: the items, the total, a link to the order, and the invoice as a PDF. Sending that email well takes more than a call to an SMTP library:</p>
<ul>
<li><strong>The HTML must be safe.</strong> A product name or a customer name ends up in the markup. Unescaped, a name like <code>&lt;script&gt;</code> or a stray <code>&amp;</code> breaks the layout, or worse.</li>
<li><strong>The mail must survive failures.</strong> Mail servers greylist, rate-limit and go down. A send that fails inside the request either fails an order that already committed, or loses the email.</li>
<li><strong>Tests must see what was sent.</strong> A test for "the customer gets a confirmation with a link to the order" needs the rendered mail and its links, not a mocked method call.</li>
</ul>
<p><code>@nestjs/mail</code> covers these. Mail classes are injectable providers that render a subject and a body from typed data, so they can inject your other providers, such as a repository or a PDF renderer. The body comes from an HTML template file, rendered by a small built-in engine that escapes every value it inserts, or by Handlebars or any other engine you plug in. Transports deliver the result: SMTP, written on <code>node:net</code> and <code>node:tls</code>, and Resend, Postmark, SendGrid and Amazon SES over their HTTP APIs. Tests swap the transport for an in-memory one and read the mails it received. The package has no dependencies beyond Nest itself.</p>
<p>In this tutorial, you'll add order confirmation emails to the store's order API:</p>
<ul>
<li>Development writes every mail to an <code>.eml</code> file instead of sending it.</li>
<li>The confirmation is a mail class that renders an HTML template, in a layout that every mail shares, with the invoice attached and the logo inline.</li>
<li>A preview route shows the mail in a browser without sending it.</li>
<li>Mail goes out after the order commits, through the outbox, with retries and dead letters.</li>
<li>Production sends through SMTP or Resend, picked by an environment variable.</li>
</ul>
<h2 id="installation">Installation</h2>
<p>To get started, install the required dependency:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/mail</code></pre>
<h2 id="register-the-mail-module">Register the mail module</h2>
<p>Register <code>MailModule</code> in the root module, next to <code>DrizzleModule</code>. The mail tutorial needs the database for the customers and their orders, and for the outbox's tables, through which the mail is <a href="#/application/mail#send-after-the-order-commits">sent after the order commits</a>. In development, <code>FileMailTransport</code> writes each mail to a file in <code>var/mail</code> instead of sending it, and <code>FileTemplateEngine</code> renders the mail bodies from HTML files in <code>mail/templates</code>. The feature modules it imports are built in the following sections:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { DrizzleModule } from '@nestjs/drizzle';
import { FileMailTransport, FileTemplateEngine, MailModule } from '@nestjs/mail';
import { drizzle } from 'drizzle-orm/node-postgres';
import { join } from 'node:path';
import * as schema from './database/schema.js';
import { NotificationsModule } from './notifications/notifications.module.js';
import { OrdersModule } from './orders/orders.module.js';

@Module({
  imports: [
    DrizzleModule.forRootAsync({
      // A pg pool on DATABASE_URL: the customers and orders, and the outbox's tables
      useFactory: () =&gt; ({ drizzle, connection: process.env.DATABASE_URL!, schema }),
    }),
    MailModule.forRoot({
      // Development: every mail becomes an .eml file in var/mail instead of leaving the machine
      transport: new FileMailTransport({ directory: 'var/mail' }),
      // Mail bodies are HTML files in mail/templates, wrapped in mail/templates/layout.html
      templates: new FileTemplateEngine({
        dir: join(import.meta.dirname, 'mail/templates'),
        layout: 'layout',
        // Development reads the files for every mail, so edits show up without a restart
        cache: process.env.NODE_ENV === 'production',
      }),
      from: 'Orders &lt;orders@example.com&gt;',
    }),
    OrdersModule,
    NotificationsModule,
  ],
})
export class AppModule {}</code></pre>
<ul>
<li><code>transport</code>: how mail leaves the application. Every transport extends the abstract <code>MailTransport</code> class, which is also its injection token, so tests replace it with <code>overrideProvider(MailTransport)</code>. <code>FileMailTransport</code> is for development: open the <code>.eml</code> files in any mail client to see exactly what would be sent. It writes to the local disk and reaches nobody, so <a href="#/application/mail#send-in-production">in production</a> the application switches to SMTP or Resend.</li>
<li><code>templates</code>: renders the mails that name a template. <code>FileTemplateEngine</code> reads <code>.html</code> files from <code>dir</code>, and wraps every mail in the <code>layout</code> template, <code>mail/templates/layout.html</code>. A relative <code>dir</code> is resolved against the working directory; built from <code>import.meta.dirname</code>, it points next to the compiled <code>app.module.js</code>, wherever the application is started. Compiled templates are cached. With <code>cache</code> off, as here outside production, every mail reads the files again, so an edited template shows up in the next mail without a restart.</li>
<li><code>from</code>: the default sender. A message can override it.</li>
</ul>
<p>The TypeScript compiler doesn't copy HTML files to <code>dist</code>. Add the templates to the <a href="#/cli/monorepo#assets">assets</a> in <code>nest-cli.json</code>, so they land in <code>dist/mail/templates</code>, next to the compiled <code>app.module.js</code>:</p>
<pre data-lang="json"><code>{
  "compilerOptions": {
    "assets": ["mail/templates/**/*"],
    "watchAssets": true
  }
}</code></pre>
<p>With <code>watchAssets</code>, <code>nest start --watch</code> copies a template to <code>dist</code> whenever you save it.</p>
<blockquote>
<p><strong>Hint</strong> The tutorial reads <code>process.env</code> directly, to stay short. In an application, load the environment through <a href="#/application/configuration"><code>@nestjs/config</code></a> with a validation schema, so a missing <code>DATABASE_URL</code> or <code>SMTP_URL</code> stops the application at startup, and read the values from <code>ConfigService</code> in the factories.</p>
</blockquote>
<p><code>MailModule</code> is global and provides <code>Mailer</code>, which sends mail, and <code>MailEvents</code>, which reports what was sent and what failed. A missing <code>transport</code> or an invalid <code>from</code> stops the application at startup, with a message that names the option.</p>
<h2 id="write-the-order-confirmation-mail">Write the order confirmation mail</h2>
<p>The mail's body is an HTML template. Values go between double braces, and a block such as <code>#each</code> repeats its part of the template for every item of a list:</p>
<pre data-lang='html title="mail/templates/order-confirmation.html"'><code>&lt;p&gt;Hi {{ customer.name }},&lt;/p&gt;
&lt;p&gt;thank you for your order! We are packing it now.&lt;/p&gt;
&lt;table&gt;
  &lt;tr&gt;&lt;th&gt;Product&lt;/th&gt;&lt;th&gt;Qty&lt;/th&gt;&lt;th&gt;Price&lt;/th&gt;&lt;/tr&gt;
  {{#each items}}
  &lt;tr&gt;
    &lt;td&gt;{{ name }}&lt;/td&gt;
    &lt;td&gt;{{ quantity }}&lt;/td&gt;
    &lt;td&gt;{{ price }}&lt;/td&gt;
  &lt;/tr&gt;
  {{/each}}
&lt;/table&gt;
&lt;p&gt;&lt;strong&gt;Total: {{ total }}&lt;/strong&gt;&lt;/p&gt;
&lt;p&gt;&lt;a href="{{ orderUrl }}"&gt;View your order&lt;/a&gt;&lt;/p&gt;</code></pre>
<p>Every mail is wrapped in the layout. It places the rendered mail with triple braces around <code>body</code>, and includes the signature, a partial that lives in <code>mail/templates/partials/signature.html</code>:</p>
<pre data-lang='html title="mail/templates/layout.html"'><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;body&gt;
{{{ body }}}
{{&gt; signature}}
&lt;/body&gt;
&lt;/html&gt;</code></pre>
<pre data-lang='html title="mail/templates/partials/signature.html"'><code>&lt;p&gt;The customer care team&lt;/p&gt;</code></pre>
<p>A mail class implements <code>Mailable&lt;TData&gt;</code>. Its <code>render()</code> method gets the data and returns the subject, the template's name and its context, the values the template reads:</p>
<pre data-lang='typescript title="notifications/order-confirmation.mail"'><code>import { Injectable } from '@nestjs/common';
import type { Mailable } from '@nestjs/mail';
import type { Customer } from '../customers/customers.repository.js';
import type { Order } from '../orders/order.js';

export interface OrderConfirmation {
  order: Order;
  customer: Customer;
}

const SHOP_URL = process.env.SHOP_URL ?? 'https://shop.example.com';

@Injectable()
export class OrderConfirmationMail implements Mailable&lt;OrderConfirmation&gt; {
  render({ order, customer }: OrderConfirmation) {
    const price = (cents: number) =&gt; \`$\${(cents / 100).toFixed(2)}\`;
    return {
      subject: \`Your order #\${order.number}\`,
      // mail/templates/order-confirmation.html, wrapped in the layout
      template: 'order-confirmation',
      // The values the template shows, ready to insert: prices formatted, the link built
      context: {
        customer,
        items: order.items.map((item) =&gt; ({
          name: item.name,
          quantity: item.quantity,
          price: price(item.price * item.quantity),
        })),
        total: price(order.total),
        orderUrl: \`\${SHOP_URL}/orders/\${order.id}\`,
      },
    };
  }
}</code></pre>
<p>The template is logic-less. It has values, <code>#if</code>, <code>#unless</code> and <code>#each</code> blocks, partials and comments, but no helpers and no expressions: what needs code, such as formatting a price or building a link, happens in the mail class, in TypeScript, where it's typed and tested. The syntax is a subset of Handlebars (see <a href="#/application/mail#template-syntax">Template syntax</a>), so the templates move to <a href="#/application/mail#use-another-template-engine">another engine</a> as they are.</p>
<p>Double braces escape the value. A product named <code>Feather wand toy &lt;limited edition&gt;</code> becomes <code>Feather wand toy &amp;lt;limited edition&amp;gt;</code>, and the customer's name can't inject markup. Two rules make it hard to get wrong:</p>
<ul>
<li>Escaping protects element content and quoted attribute values, so those are the only places a double-braced value may go. A value inside a tag anywhere else is a compile error: <code>href=</code> followed directly by the value, or a value standing between attributes. Escaping can't protect either place (unquoted, a space in the value would start a new attribute). Quote attribute values, as the link above does.</li>
<li>Triple braces insert a value as it is, for HTML you produced yourself. In this tutorial, only the layout's <code>body</code> needs them.</li>
</ul>
<p>A missing value renders as nothing, as in Handlebars. Inside <code>#each</code>, <code>this</code> is the item, <code>@index</code>, <code>@first</code> and <code>@last</code> describe its position, and a name the item doesn't have is looked up in the template's context, so a row can show a value from outside the list. A template that doesn't compile fails the mail with a permanent <code>MailTemplateError</code>, which names the file and the position:</p>
<pre data-lang="text"><code>order-confirmation.html:5:3: {{#each items}} is never closed (expected {{/each}})</code></pre>
<p>There is no text template. The mailer derives the plain-text part from the HTML: paragraphs, table rows, and links as <code>View your order (https://shop.example.com/orders/…)</code>. Mail clients that don't show HTML, and spam filters, read that part. To write it yourself, add <code>order-confirmation.txt</code> next to the HTML: the engine renders it as the text part, with the same syntax, without escaping.</p>
<p>Register the class as a provider, like any other injectable:</p>
<pre data-lang='typescript title="notifications/notifications.module"'><code>import { Module } from '@nestjs/common';
import { OrderConfirmationMail } from './order-confirmation.mail.js';

@Module({
  providers: [OrderConfirmationMail],
})
export class NotificationsModule {}</code></pre>
<p>Then send it when an order is placed. <code>mailer.send()</code> takes the mail class and the recipient, and the type of <code>data</code> comes from the class's <code>render()</code>:</p>
<pre data-lang='typescript title="orders/orders.service"'><code>async placeOrder({ customerId, items }: PlaceOrderDto): Promise&lt;Order&gt; {
  const customer = await this.customersRepository.findById(customerId);
  if (!customer) {
    throw new BadRequestException(\`Unknown customer "\${customerId}"\`);
  }
  if (!items?.length) {
    throw new BadRequestException('An order needs at least one item');
  }

  const order = await this.db.transaction((tx) =&gt; this.insertOrder(tx, customerId, items));

  // After the commit: never inside the transaction, which would stay open, holding its
  // connection and locks, for as long as the mail server takes to answer
  await this.mailer.send(OrderConfirmationMail, {
    to: { name: customer.name, address: customer.email },
    data: { order, customer },
  });
  return order;
}</code></pre>
<p>The recipient is an object with a <code>name</code> and an <code>address</code>, so a name with a comma or quotes stays one display name. A string works too, as in <code>'Ada Lovelace &lt;ada@example.com&gt;'</code>, but a string must hold exactly one address: a comma-separated list throws, so a name typed by a user can never add a recipient. Lists of recipients are arrays.</p>
<p>Place an order and a file appears in <code>var/mail</code>. This works, but it sends the mail from the request, after the commit. <a href="#/application/mail#send-after-the-order-commits">Send after the order commits</a> explains why that isn't good enough, and fixes it.</p>
<p><strong>Mails written inline.</strong> A mail small enough to write in TypeScript doesn't need a template file. <code>render()</code> returns <code>html</code> in place of <code>template</code> and <code>context</code>, built with the <code>html</code> tagged template:</p>
<pre data-lang='typescript title="notifications/order-confirmation.mail"'><code>return {
  subject: \`Your order #\${order.number}\`,
  html: html\`
    &lt;p&gt;Hi \${customer.name},&lt;/p&gt;
    &lt;p&gt;thank you for your order! We are packing it now.&lt;/p&gt;
    &lt;table&gt;
      \${order.items.map(
        (item) =&gt; html\`
          &lt;tr&gt;
            &lt;td&gt;\${item.name}&lt;/td&gt;
            &lt;td&gt;\${item.quantity}&lt;/td&gt;
            &lt;td&gt;\${price(item.price * item.quantity)}&lt;/td&gt;
          &lt;/tr&gt;\`,
      )}
    &lt;/table&gt;
    // ...
};</code></pre>
<p><code>html</code> escapes every value you interpolate, by the same rules as a template: a value inside a tag must be in a quoted attribute value, or it throws. Nested <code>html</code> templates and arrays of them, like the table rows, are inserted as they are, and <code>unsafeHtml()</code> inserts HTML you produced yourself; the name is the warning. <code>mailer.send()</code> takes <code>html</code> too, for a message sent without a mail class.</p>
<h2 id="attach-the-invoice-and-preview-the-mail">Attach the invoice and preview the mail</h2>
<p>The invoice is a PDF, rendered by a small provider. It writes the PDF by hand with a built-in font, to keep the example free of dependencies. A real application uses a PDF library or a rendering service here. The mail only needs the bytes:</p>
<pre data-lang='typescript title="notifications/invoice-pdf.ts"'><code>@Injectable()
export class InvoicePdf {
  render(order: Order, customer: Customer): Buffer {
    const money = (cents: number) =&gt; \`$\${(cents / 100).toFixed(2)}\`;
    const lines = [
      \`Invoice \${order.number}\`,
      \`Date: \${order.placedAt.slice(0, 10)}\`,
      \`Bill to: \${customer.name}\`,
      '',
      ...order.items.map((item) =&gt; \`\${item.quantity} x \${item.name}  \${money(item.price * item.quantity)}\`),
      '',
      \`Total: \${money(order.total)}\`,
    ];
    // ...
  }
}</code></pre>
<p><code>render()</code> returns attachments along with the template. The invoice is a regular attachment. The logo is an inline image: its <code>cid</code> makes it part of the HTML, which references it as <code>cid:logo@example.com</code>. The logo heads every mail, so the reference goes in the layout:</p>
<pre data-lang='html title="mail/templates/layout.html"'><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;body&gt;
&lt;p&gt;&lt;img src="cid:logo@example.com" alt="Logo" width="120" height="32"&gt;&lt;/p&gt;
{{{ body }}}
{{&gt; signature}}
&lt;/body&gt;
&lt;/html&gt;</code></pre>
<p>The mail class attaches the logo and the invoice:</p>
<pre data-lang='typescript title="notifications/order-confirmation.mail"'><code>const LOGO = join(import.meta.dirname, 'assets/logo.png');

@Injectable()
export class OrderConfirmationMail implements Mailable&lt;OrderConfirmation&gt; {
  constructor(private readonly invoicePdf: InvoicePdf) {}

  render({ order, customer }: OrderConfirmation) {
    // ...
    return {
      subject: \`Your order #\${order.number}\`,
      // mail/templates/order-confirmation.html, wrapped in the layout
      template: 'order-confirmation',
      // ...
      attachments: [
        // Inline: the layout's &lt;img&gt; references it by its cid
        { cid: 'logo@example.com', path: LOGO },
        { filename: \`invoice-\${order.number}.pdf\`, content: this.invoicePdf.render(order, customer) },
      ],
    };
  }
}</code></pre>
<p>Every mail rendered in this layout attaches the logo the same way, or its header shows a broken image. The template gets one more line after the link, <code>&lt;p&gt;Your invoice is attached.&lt;/p&gt;</code>.</p>
<p>An attachment's content is a <code>Buffer</code>, a string, or a stream, or it's read from a local <code>path</code> when the mail is sent. The content type comes from the file name, and a non-ASCII file name is encoded so that every mail client shows it. The mailer arranges the parts the way mail clients expect: the logo sits next to the HTML, so a client that shows the text version doesn't list it as an attachment.</p>
<blockquote>
<p><strong>Warning</strong> Never build an attachment <code>path</code> from user input. The file at that path is attached, whatever it is. URLs are refused, not fetched.</p>
</blockquote>
<p>While you work on the template, you don't want to place an order for every change. <code>mailer.render()</code> renders a mail class without sending it. A development-only route shows the result in the browser. With the template cache off, it shows an edited template on the next refresh:</p>
<pre data-lang='typescript title="notifications/mail-preview.controller"'><code>import { Controller, Get, Header } from '@nestjs/common';
import { Mailer } from '@nestjs/mail';
import { OrderConfirmationMail, type OrderConfirmation } from './order-confirmation.mail.js';

const SAMPLE: OrderConfirmation = {
  customer: {
    id: 'sample',
    name: 'Ada Lovelace',
    email: 'ada@example.com',
    // ...
  },
  order: {
    id: '00000000-0000-4000-8000-000000000000',
    number: 1001,
    customerId: 'sample',
    items: [
      { productId: 'salmon-kibble-2kg', name: 'Salmon kibble, 2 kg', quantity: 2, price: 2499 },
      { productId: 'feather-wand', name: 'Feather wand toy', quantity: 1, price: 799 },
    ],
    total: 5797,
    placedAt: '2026-09-22T10:00:00.000Z',
  },
};

@Controller('dev/mail')
export class MailPreviewController {
  constructor(private readonly mailer: Mailer) {}

  /** Renders the mail with sample data, without sending it: GET /dev/mail/order-confirmation */
  @Get('order-confirmation')
  @Header('content-type', 'text/html; charset=utf-8')
  async orderConfirmation() {
    const message = await this.mailer.render(OrderConfirmationMail, { data: SAMPLE });

    // Browsers don't resolve cid: references; inline the images as data: URLs instead
    let body = message.html ?? '';
    for (const { cid, contentType, content } of message.attachments) {
      if (cid) {
        body = body.replaceAll(\`cid:\${cid}\`, \`data:\${contentType};base64,\${content.toString('base64')}\`);
      }
    }
    return body;
  }
}</code></pre>
<p><code>render()</code> returns the finished <code>MailMessage</code>: the subject, the HTML and the derived text, the attachments, and <code>toMime()</code> for the raw message. Recipients are optional here. <code>render()</code> also takes a message written inline, such as a subject, a <code>template</code> and its <code>context</code>, to preview a template without a mail class. Register the controller only outside production:</p>
<pre data-lang='typescript title="notifications/notifications.module"'><code>@Module({
  // The preview route renders mail with sample data; production doesn't need it
  controllers: process.env.NODE_ENV === 'production' ? [] : [MailPreviewController],
  providers: [OrderConfirmationMail, InvoicePdf],
})
export class NotificationsModule {}</code></pre>
<h2 id="send-after-the-order-commits">Send after the order commits</h2>
<p><a href="#/application/mail#write-the-order-confirmation-mail">Write the order confirmation mail</a> sends the mail from the request, after the order commits. Three things go wrong there:</p>
<ul>
<li><strong>A crash between the commit and the send loses the mail.</strong> A deploy that restarts the process at the wrong moment leaves a paid order without a confirmation.</li>
<li><strong>A mail server outage fails a request that already succeeded.</strong> The order is saved, but the customer sees a 500 and may order again.</li>
<li><strong>The customer waits for the mail server.</strong> An SMTP exchange takes hundreds of milliseconds, and a slow server takes the request's time with it.</li>
</ul>
<p>This is the dual-write problem from the <a href="#/reliability/outbox">outbox tutorial</a>, and the outbox (<code>@nestjs/outbox</code>, installed and set up in that tutorial) fixes it. The order and an <code>order.placed</code> message commit in one transaction, and a relay hands the message to a handler that sends the mail. If the send fails, the relay retries it with backoff, and it moves messages that never succeed to the dead-letter table. The outbox keeps its messages in the application's PostgreSQL database, next to the orders, through its store, <code>PostgresOutboxStore</code> from <code>@nestjs/outbox/postgres</code>, on the database that <a href="#/data/drizzle"><code>@nestjs/drizzle</code></a> registers. The store creates its tables, in a schema of their own, when the application starts; <a href="#/reliability/outbox#keep-messages-in-your-database">Keep messages in your database</a> in the outbox tutorial covers them, and how to apply their migrations in production.</p>
<p>This section shows the order transaction twice: first with Drizzle, which is the tutorial's path, and then, under "With TypeORM" at the end of the section, the same transaction for an application whose ORM is TypeORM. Take one of the two.</p>
<p>Register <code>OutboxModule</code>, and the store as a provider of the root module: a factory that injects the Drizzle database and the <code>OutboxStorage</code> registry, which the store registers itself with. Without it, the outbox would keep its messages in memory, and lose them on restart:</p>
<pre data-lang='typescript title="app.module.ts"'><code>@Module({
  imports: [
    // ...
    OutboxModule.forRootAsync({
      useFactory: () =&gt; ({
        relay: { enabled: process.env.OUTBOX_RELAY !== 'off' },
        // A mail server that is down for a while doesn't lose the confirmation
        retry: { attempts: 10, backoff: { delay: '10s', maxDelay: '10m' } },
      }),
    }),
    // ...
  ],
  providers: [
    {
      // Messages and inbox records in your database, in a schema of their own (nest_outbox)
      provide: PostgresOutboxStore,
      inject: [getDrizzleToken(), OutboxStorage],
      useFactory: (db: Database, outboxStorage: OutboxStorage) =&gt;
        new PostgresOutboxStore({ executor: fromDrizzle(db) }, outboxStorage),
    },
  ],
})
export class AppModule {}</code></pre>
<p><code>OrdersService</code> adds the message instead of sending the mail, with Drizzle's <code>tx</code>, so the message commits or rolls back with the order:</p>
<pre data-lang='typescript title="orders/orders.service"'><code>async placeOrder({ customerId, items }: PlaceOrderDto): Promise&lt;Order&gt; {
  if (!(await this.customersRepository.findById(customerId))) {
    throw new BadRequestException(\`Unknown customer "\${customerId}"\`);
  }
  if (!items?.length) {
    throw new BadRequestException('An order needs at least one item');
  }

  const order = await this.db.transaction(async (tx) =&gt; {
    const order = await this.insertOrder(tx, customerId, items);
    // Same transaction: the confirmation mail is queued only if the order commits
    await this.outbox.add(tx, { topic: 'order.placed', payload: order });
    return order;
  });

  this.outbox.notify(); // send now instead of at the next poll
  return order;
}</code></pre>
<p>The handler sends the mail:</p>
<pre data-lang='typescript title="notifications/order-mails.handler"'><code>import { Injectable } from '@nestjs/common';
import { MailError, Mailer } from '@nestjs/mail';
import { NonRetryableMessageError, OnOutboxMessage, type OutboxHandlerContext } from '@nestjs/outbox';
import { CustomersRepository } from '../customers/customers.repository.js';
import type { Order } from '../orders/order.js';
import { OrderConfirmationMail } from './order-confirmation.mail.js';

@Injectable()
export class OrderMailsHandler {
  constructor(
    private readonly mailer: Mailer,
    private readonly customersRepository: CustomersRepository,
  ) {}

  // Runs after the order committed. The inbox skips messages this consumer already handled.
  @OnOutboxMessage('order.placed', { consumer: 'order-confirmation-mail' })
  async sendConfirmation(order: Order, { message, signal }: OutboxHandlerContext) {
    const customer = await this.customersRepository.findById(order.customerId);
    if (!customer) {
      throw new NonRetryableMessageError(\`Customer \${order.customerId} not found\`);
    }

    try {
      await this.mailer.send(OrderConfirmationMail, {
        to: { name: customer.name, address: customer.email },
        data: { order, customer },
        // Over SMTP, a redelivery of this message keeps its Message-ID; Resend gets the
        // key as its Idempotency-Key and refuses the duplicate
        idempotencyKey: message.id,
        signal,
        // The outbox retries with its own backoff, and dead-letters what never succeeds
        retry: false,
      });
    } catch (error) {
      // A refused address or sender won't be accepted later: dead-letter it now
      if (error instanceof MailError &amp;&amp; error.permanent) {
        throw new NonRetryableMessageError(error.message, { cause: error });
      }
      throw error;
    }
  }
}</code></pre>
<p>Register the handler in <code>NotificationsModule</code>, which imports <code>CustomersModule</code> for the repository:</p>
<pre data-lang='typescript title="notifications/notifications.module"'><code>@Module({
  imports: [CustomersModule],
  // The preview route renders mail with sample data; production doesn't need it
  controllers: process.env.NODE_ENV === 'production' ? [] : [MailPreviewController],
  providers: [OrderConfirmationMail, InvoicePdf, OrderMailsHandler],
})
export class NotificationsModule {}</code></pre>
<p>Each option of the <code>send()</code> call has a job:</p>
<ul>
<li><strong><code>idempotencyKey</code>.</strong> The outbox delivers at least once: a relay that crashes after sending, before recording it, sends again. The key identifies the mail across those deliveries. The <code>Message-ID</code> header is derived from it, so over SMTP a duplicate carries the same id, which Gmail and other receivers use to drop it. <code>ResendTransport</code> sends the key as Resend's <code>Idempotency-Key</code>, and Resend refuses the duplicate for 24 hours. Postmark, SendGrid and SES assign their own <code>Message-ID</code> and have no idempotency keys, so with them a redelivery can reach the customer twice.</li>
<li><strong><code>signal</code>.</strong> The relay aborts it when the handler outlives <code>publishTimeout</code>. The mailer stops the SMTP exchange or the HTTP request.</li>
<li><strong><code>retry: false</code>.</strong> The mailer retries transient failures three times by default, with backoff. Here the outbox already retries, over minutes instead of seconds, so the mailer makes one attempt per delivery. Retries at both layers would multiply.</li>
</ul>
<p>Every error the package throws extends <code>MailError</code>, and its <code>permanent</code> flag says whether sending the same message again can succeed. A 4xx SMTP reply (greylisting, a full mailbox), a 429 from an HTTP provider, a timeout or a dropped connection is transient: the handler rethrows it, and the outbox retries. A 5xx reply, such as <code>550 5.1.1 User unknown</code>, is permanent: the handler throws <code>NonRetryableMessageError</code>, and the outbox dead-letters the message at once instead of trying ten more times.</p>
<p>When SMTP refuses one of several recipients, the transaction is reset before the message is sent, so an error always means nobody received it, and the outbox's retry can't deliver twice. The one exception: the connection drops after the message was transmitted, before the server answers. The mailer can't know whether the server kept it, reports a transient error, and the retry sends it again, with the same <code>Message-ID</code>.</p>
<p><strong>With TypeORM.</strong> The same order transaction for an application whose ORM is TypeORM. Drizzle stays the tutorial's path: take this code instead of the Drizzle code above, not next to it. The outbox keeps its messages through the same store, on TypeORM's data source, as the outbox tutorial's <a href="#/reliability/outbox#keep-messages-in-your-database">Keep messages in your database</a> shows. The example application keeps this version in <code>src/typeorm</code>, next to the tutorial's Drizzle code, with the customers, products and orders as entities.</p>
<p><code>TypeOrmModule</code> takes the place of <code>DrizzleModule</code> in the root module, with the options the TypeORM CLI shares, and the store's factory injects its <code>DataSource</code>, through <code>fromTypeOrm()</code>:</p>
<pre data-lang='typescript title="typeorm/app.module"'><code>@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      // The entities and migrations the CLI uses; migrations run on deploy (\`migration:run\`)
      useFactory: () =&gt; ({ ...dataSourceOptions, url: process.env.DATABASE_URL }),
    }),
    // ...
    OutboxModule.forRootAsync({
      useFactory: () =&gt; ({
        relay: { enabled: process.env.OUTBOX_RELAY !== 'off' },
        // A mail server that is down for a while doesn't lose the confirmation
        retry: { attempts: 10, backoff: { delay: '10s', maxDelay: '10m' } },
      }),
    }),
    // ...
  ],
  providers: [
    {
      // Messages and inbox records in your database, in a schema of their own (nest_outbox)
      provide: PostgresOutboxStore,
      inject: [DataSource, OutboxStorage],
      useFactory: (dataSource: DataSource, outboxStorage: OutboxStorage) =&gt;
        new PostgresOutboxStore({ executor: fromTypeOrm(dataSource) }, outboxStorage),
    },
  ],
})
export class AppModule {}</code></pre>
<p><code>OrdersService</code> opens its transaction with the data source, and passes the transaction's entity manager to <code>outbox.add()</code>, next to its own writes. The outbox's type parameter is TypeORM's <code>EntityManager</code>:</p>
<pre data-lang='typescript title="typeorm/orders.service"'><code>@Injectable()
export class OrdersService {
  constructor(
    private readonly dataSource: DataSource,
    private readonly customersRepository: CustomersRepository,
    private readonly outbox: Outbox&lt;EntityManager&gt;,
  ) {}

  async placeOrder({ customerId, items }: PlaceOrderDto): Promise&lt;Order&gt; {
    // ... check the customer and the items, as in the Drizzle version

    const order = await this.dataSource.transaction(async (manager) =&gt; {
      const order = await this.insertOrder(manager, customerId, items);
      // The transaction's EntityManager: the confirmation mail is queued only if the order commits
      await this.outbox.add(manager, { topic: 'order.placed', payload: order });
      return order;
    });

    this.outbox.notify(); // send now instead of at the next poll
    return order;
  }

  private async insertOrder(manager: EntityManager, customerId: string, items: PlaceOrderDto['items']): Promise&lt;Order&gt; {
    const found = await manager.findBy(ProductEntity, { id: In(items.map((item) =&gt; item.productId)) });
    // ... price the lines and total them, as in the Drizzle version
    // The database numbers the order from its sequence: 1001, 1002, ...
    const { generatedMaps } = await manager.insert(OrderEntity, { id, customerId, items: lines, total, placedAt });
    const { number } = generatedMaps[0] as Pick&lt;OrderEntity, 'number'&gt;;
    return { id, number, customerId, items: lines, total, placedAt: placedAt.toISOString() };
  }
}</code></pre>
<p><code>OrderEntity</code> declares <code>number</code> as an identity column (<code>generated: 'identity'</code>), so <code>manager.insert()</code> returns the number the database assigned in <code>generatedMaps</code>. An entity can't state where the sequence starts, so the example's seed migration restarts it at 1001, next to the customers and products it inserts. The handler and <code>NotificationsModule</code> stay as they are; <code>CustomersRepository</code> reads the customer with TypeORM, like the rest of the application.</p>
<h2 id="send-in-production">Send in production</h2>
<p>Development writes files, to a local disk that a container loses when it's replaced; production needs a real transport. Pick it from the environment, so the same build runs everywhere:</p>
<pre data-lang='typescript title="mail-transport.ts"'><code>import { FileMailTransport, ResendTransport, SmtpTransport, type MailTransport } from '@nestjs/mail';
import { readFileSync } from 'node:fs';

/**
 * The transport for this environment: \`file\` in development (the default), \`smtp\` or
 * \`resend\` in production. Missing settings fail at startup, naming the variable.
 */
export function mailTransport(env: NodeJS.ProcessEnv = process.env): MailTransport {
  switch (env.MAIL_TRANSPORT ?? 'file') {
    case 'file':
      return new FileMailTransport({ directory: env.MAIL_DIRECTORY ?? 'var/mail' });
    case 'smtp':
      return new SmtpTransport({
        url: required(env, 'SMTP_URL'), // smtp://user:password@smtp.example.com:587
        pool: true,
        // A private CA, e.g. for a relay inside the company network
        ...(env.SMTP_CA_FILE &amp;&amp; { tls: { ca: readFileSync(env.SMTP_CA_FILE) } }),
      });
    case 'resend':
      return new ResendTransport({ apiKey: required(env, 'RESEND_API_KEY') });
    default:
      throw new Error(\`MAIL_TRANSPORT must be "file", "smtp" or "resend" (got "\${env.MAIL_TRANSPORT}")\`);
  }
}

function required(env: NodeJS.ProcessEnv, name: string): string {
  const value = env[name];
  if (!value) {
    throw new Error(\`\${name} is required when MAIL_TRANSPORT is "\${env.MAIL_TRANSPORT}"\`);
  }
  return value;
}</code></pre>
<p>Build the transport in <code>forRootAsync()</code>. The factory runs at startup, so a typo in <code>MAIL_TRANSPORT</code> or a missing <code>SMTP_URL</code> stops the application there instead of failing the first mail:</p>
<pre data-lang='typescript title="app.module.ts"'><code>MailModule.forRootAsync({
  // Runs at startup: a bad MAIL_TRANSPORT or a missing SMTP_URL stops the app there
  useFactory: () =&gt; ({
    transport: mailTransport(),
    templates: new FileTemplateEngine({
      dir: join(import.meta.dirname, 'mail/templates'),
      layout: 'layout',
      cache: process.env.NODE_ENV === 'production',
    }),
    from: process.env.MAIL_FROM ?? 'Orders &lt;orders@example.com&gt;',
  }),
}),</code></pre>
<p><strong>SMTP.</strong> <code>SmtpTransport</code> speaks SMTP itself, on <code>node:net</code> and <code>node:tls</code>:</p>
<ul>
<li><strong>Encryption.</strong> On port 587 it upgrades with STARTTLS, and a server that doesn't offer STARTTLS is refused rather than sent to in plaintext. <code>startTls: 'opportunistic'</code>, the default for localhost, upgrades only when the server offers it, and <code>'never'</code> stays in plaintext, for a relay on a trusted network. On port 465 (<code>smtps://</code>) it uses TLS from the first byte. Certificates are verified against the host name; <code>tls.ca</code> adds a private CA. Credentials are never sent over an unencrypted connection, except to localhost.</li>
<li><strong>Authentication.</strong> It uses AUTH PLAIN or LOGIN, whichever the server offers, and <code>authMethod</code> forces one. For Gmail and Microsoft 365, pass an OAuth access token as <code>accessToken</code> in <code>auth</code> for XOAUTH2. OAuth access tokens expire, typically after an hour, so <code>accessToken</code> can also be a function that returns one, or a promise of one: it's called for every new connection, and can fetch a fresh token. <code>name</code> sets the name the transport introduces itself with in <code>EHLO</code>; the default is the machine's host name when it's fully qualified, else its IP address.</li>
<li><strong>Pooling.</strong> <code>pool: true</code> keeps up to five connections open and reuses them, instead of a TCP and TLS handshake per mail. An object sets the limits: <code>maxConnections</code> (default 5; further sends wait for a free connection), <code>maxMessages</code> (default 100, after which a connection is replaced) and <code>idleTimeout</code> (default <code>'30s'</code>, after which an idle connection is closed). Every connection says <code>QUIT</code> when the application shuts down.</li>
<li><strong>Replies.</strong> A 4xx reply is a transient <code>MailSmtpError</code>, a 5xx reply a permanent one. Both carry the reply <code>code</code>, the enhanced code (such as <code>5.1.1</code>) and the server's text.</li>
</ul>
<p>To sign mail with DKIM when your SMTP server doesn't, add <code>dkim</code> with the domain (<code>domainName</code>), the selector (<code>keySelector</code>) and the private key (<code>privateKey</code>, PEM or a <code>KeyObject</code>). An RSA key signs with <code>rsa-sha256</code>, an Ed25519 key with <code>ed25519-sha256</code> (RFC 8463); not every receiver verifies Ed25519 signatures yet, and the transport signs with one key, so RSA is the safe choice unless you know your recipients' servers do. The signature covers From, Reply-To, To, Cc, Subject, Date, Message-ID and the MIME headers, plus the message's custom headers; <code>dkim.headers</code> replaces that list. From is always signed, and listed once more than it occurs in the message, so a second From added below the signature breaks it. HTTP providers sign with your verified domain themselves.</p>
<p><strong>HTTP providers.</strong> <code>ResendTransport</code>, <code>PostmarkTransport</code>, <code>SendGridTransport</code> and <code>SesTransport</code> call the providers' APIs with <code>fetch</code>, and need no SDK. The <code>fetch</code> option replaces the global one, to go through a proxy or to stub the API in a test. <code>SesTransport</code> signs its requests with AWS Signature Version 4, and accepts the AWS SDK's credential providers, such as instance roles, as <code>credentials</code>. Of the four, only Resend supports idempotency keys. Resend and SendGrid need at least one <code>to</code> recipient: a mail with only <code>cc</code> or <code>bcc</code> fails with <code>MailMessageError</code> before the request.</p>
<p><strong>Internationalized addresses.</strong> A domain with non-ASCII characters (<code>zoë@kočka.example</code>) is converted to its ASCII form (IDNA, <code>xn--...</code>) for every transport, so no server has to support it. A non-ASCII local part, before the <code>@</code>, can't be converted: over SMTP it needs the server's SMTPUTF8 extension. <code>SmtpTransport</code> uses SMTPUTF8 when the server offers it, and otherwise fails with a permanent <code>MailConnectionError</code> before sending anything: <code>The SMTP server ... doesn't support SMTPUTF8, which an address with non-ASCII characters needs</code>. The HTTP providers get the address as it is, and whether they accept it is up to the provider.</p>
<p>Use <code>app.enableShutdownHooks()</code> in <code>main.ts</code>, so a deploy lets the relay finish the mails it is sending, and closes the SMTP pool afterwards.</p>
<h2 id="send-it-in-the-customers-language">Send it in the customer's language</h2>
<p>The store sells in English and Polish. Customers choose a language when they sign up, and the <code>customers</code> table stores it in a <code>locale</code> column: <code>en</code> or <code>pl</code>. The mailer hands the locale of each send to the template engine, which picks the template for it.</p>
<p>Translate the template: add <code>order-confirmation.pl.html</code> next to the English one.</p>
<pre data-lang='html title="mail/templates/order-confirmation.pl.html"'><code>&lt;p&gt;Cześć {{ customer.name }},&lt;/p&gt;
&lt;p&gt;dziękujemy za zamówienie! Właśnie je pakujemy.&lt;/p&gt;
&lt;table&gt;
  &lt;tr&gt;&lt;th&gt;Produkt&lt;/th&gt;&lt;th&gt;Ilość&lt;/th&gt;&lt;th&gt;Cena&lt;/th&gt;&lt;/tr&gt;
  {{#each items}}
  &lt;tr&gt;
    &lt;td&gt;{{ name }}&lt;/td&gt;
    &lt;td&gt;{{ quantity }}&lt;/td&gt;
    &lt;td&gt;{{ price }}&lt;/td&gt;
  &lt;/tr&gt;
  {{/each}}
&lt;/table&gt;
&lt;p&gt;&lt;strong&gt;Razem: {{ total }}&lt;/strong&gt;&lt;/p&gt;
&lt;p&gt;&lt;a href="{{ orderUrl }}"&gt;Zobacz zamówienie&lt;/a&gt;&lt;/p&gt;
&lt;p&gt;Fakturę znajdziesz w załączniku.&lt;/p&gt;</code></pre>
<p>For the locale <code>pl</code>, <code>FileTemplateEngine</code> renders <code>order-confirmation.pl.html</code>, and for any other locale, or none, <code>order-confirmation.html</code>. A regional locale tries itself first, then its language: for <code>pt-BR</code>, the engine looks for <code>order-confirmation.pt-BR.html</code>, then <code>order-confirmation.pt.html</code>. Partials and the layout are looked up the same way, so the layout stays shared, and the Polish signature is a partial of its own:</p>
<pre data-lang='html title="mail/templates/partials/signature.pl.html"'><code>&lt;p&gt;Zespół obsługi klienta&lt;/p&gt;</code></pre>
<p>A mail's copy is prose, so it's translated a file at a time: the translator sees the whole mail, and writes Polish sentences instead of filling in keys one by one. What the mail class computes still depends on the locale: the subject, the invoice's file name and the prices. They come from <code>@nestjs/i18n</code>, which the <a href="#/application/i18n">internationalization chapter</a> covers in depth. Add a catalog for the mail, one per language:</p>
<pre data-lang='json title="i18n/en/mail.json"'><code>{
  "orderConfirmation": {
    "subject": "Your order #{number}",
    "invoiceFile": "invoice-{number}.pdf"
  }
}</code></pre>
<pre data-lang='json title="i18n/pl/mail.json"'><code>{
  "orderConfirmation": {
    "subject": "Twoje zamówienie #{number}",
    "invoiceFile": "faktura-{number}.pdf"
  }
}</code></pre>
<p>Register the catalogs' shape, so keys are checked at compile time, and register <code>I18nModule</code> next to <code>MailModule</code>:</p>
<pre data-lang='typescript title="i18n/translations.ts"'><code>import type mail from './en/mail.json';

export interface Translations {
  mail: typeof mail;
}

declare module '@nestjs/i18n' {
  interface I18nTypes {
    translations: Translations;
  }
}</code></pre>
<pre data-lang='typescript title="app.module.ts"'><code>@Module({
  imports: [
    // ...
    I18nModule.forRoot({
      defaultLocale: 'en',
      supportedLocales: ['en', 'pl'],
      loader: new JsonI18nLoader({ path: join(import.meta.dirname, 'i18n') }),
    }),
    MailModule.forRootAsync({
      // ...
    }),
    // ...
  ],
})
export class AppModule {}</code></pre>
<p>Add the catalogs to the assets in <code>nest-cli.json</code> too (<code>i18n/**/*.json</code>), as the internationalization chapter shows.</p>
<p>The mail class is a provider, so it injects <code>I18nService</code> next to the invoice renderer. <code>render()</code> gets a second argument, the render context, whose <code>locale</code> is the one passed to <code>send()</code>, and the one the mailer hands to the template engine. Its <code>to</code> holds the parsed recipients, and is empty for a preview rendered without them:</p>
<pre data-lang='typescript title="notifications/order-confirmation.mail"'><code>type Key = keyof Translations['mail']['orderConfirmation'];

const SHOP_URL = process.env.SHOP_URL ?? 'https://shop.example.com';
const LOGO = join(import.meta.dirname, 'assets/logo.png');

@Injectable()
export class OrderConfirmationMail implements Mailable&lt;OrderConfirmation&gt; {
  constructor(
    private readonly i18nService: I18nService,
    private readonly invoicePdf: InvoicePdf,
  ) {}

  render({ order, customer }: OrderConfirmation, { locale }: MailRenderContext) {
    // Mail is sent outside the customer's request, so the locale is always passed explicitly
    const t = (key: Key, args?: Record&lt;string, unknown&gt;) =&gt;
      this.i18nService.t(\`mail.orderConfirmation.\${key}\`, { locale, args });
    const price = (cents: number) =&gt;
      this.i18nService.formatNumber(cents / 100, { locale, style: 'currency', currency: 'USD' });
    return {
      subject: t('subject', { number: order.number }),
      // order-confirmation.pl.html for Polish, else order-confirmation.html
      template: 'order-confirmation',
      // ...
      attachments: [
        // Inline: the layout's &lt;img&gt; references it by its cid
        { cid: 'logo@example.com', path: LOGO },
        { filename: t('invoiceFile', { number: order.number }), content: this.invoicePdf.render(order, customer) },
      ],
    };
  }
}</code></pre>
<p>The context doesn't change: the same values fill either template. <code>Key</code> is <code>keyof Translations['mail']['orderConfirmation']</code>, so a misspelled key is a compile error. Prices are formatted for the locale: <code>$25.98</code> in English, <code>25,98 USD</code> in Polish. The invoice's file name comes from the catalog: <code>invoice-1001.pdf</code> or <code>faktura-1001.pdf</code>.</p>
<blockquote>
<p><strong>Warning</strong> Pass the locale explicitly. <code>I18nService</code> falls back to the current request's locale, and mail is often sent outside the recipient's request: from an outbox handler, as here, or from a request made by someone else, such as an admin. That request's locale is the wrong one.</p>
</blockquote>
<p>The outbox handler passes the customer's locale when sending:</p>
<pre data-lang='typescript title="notifications/order-mails.handler"'><code>await this.mailer.send(OrderConfirmationMail, {
  to: { name: customer.name, address: customer.email },
  data: { order, customer },
  locale: customer.locale,
  // ...
});</code></pre>
<p>A Polish subject or recipient name can't go into a mail header as it is: headers are ASCII. The mailer encodes non-ASCII header text as RFC 2047 encoded-words, such as <code>=?UTF-8?Q?Twoje_zam=C3=B3wienie_=231001?=</code>, and the body as quoted-printable, so every server carries the message unchanged and mail clients show <code>Twoje zamówienie #1001</code>.</p>
<p>The preview takes the language from the query string, so both versions can be checked in a browser:</p>
<pre data-lang='typescript title="notifications/mail-preview.controller"'><code>/** Renders the mail with sample data, without sending it: GET /dev/mail/order-confirmation?locale=pl */
@Get('order-confirmation')
@Header('content-type', 'text/html; charset=utf-8')
async orderConfirmation(@Query('locale') locale = 'en') {
  const message = await this.mailer.render(OrderConfirmationMail, { data: SAMPLE, locale });
  // ...
}</code></pre>
<h2 id="use-another-template-engine">Use another template engine</h2>
<p><code>FileTemplateEngine</code> implements <code>MailTemplateEngine</code>, an abstract class with one method: <code>render()</code> takes the template's name, the context and the locale, and returns the HTML, or an object with <code>html</code> and <code>text</code>, or a promise of either. Extend it to render with Handlebars, EJS or anything else. An engine for Handlebars templates in <code>.hbs</code> files:</p>
<pre data-lang='typescript title="mail/handlebars-template.engine"'><code>import { MailTemplateEngine, MailTemplateError, type MailTemplateRenderOptions } from '@nestjs/mail';
import Handlebars from 'handlebars';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

const TEMPLATES = join(import.meta.dirname, 'templates');

/** Renders order-confirmation.pl.hbs, else order-confirmation.hbs, with Handlebars. */
export class HandlebarsTemplateEngine extends MailTemplateEngine {
  private readonly templates = new Map&lt;string, ReturnType&lt;typeof Handlebars.compile&gt; | undefined&gt;();

  async render(name: string, context: object, { locale }: MailTemplateRenderOptions) {
    // Only a language code goes into a file name, never whatever the locale holds
    const localized = locale &amp;&amp; /^[a-z]{2}$/.test(locale) ? [\`\${name}.\${locale}.hbs\`] : [];
    for (const file of [...localized, \`\${name}.hbs\`]) {
      const template = await this.load(file);
      if (template) {
        return template(context);
      }
    }
    throw new MailTemplateError(\`No template "\${name}" in \${TEMPLATES}\`, { template: name });
  }

  private async load(file: string) {
    if (!this.templates.has(file)) {
      const source = await readFile(join(TEMPLATES, file), 'utf8').catch(() =&gt; undefined);
      // compat: plain paths fall back to outer contexts, as in FileTemplateEngine
      this.templates.set(file, source === undefined ? undefined : Handlebars.compile(source, { compat: true }));
    }
    return this.templates.get(file);
  }
}</code></pre>
<p>Pass it as <code>templates</code> in place of <code>FileTemplateEngine</code>: an instance, or the class, which Nest instantiates, so it can inject configuration or other providers. As with the transport, a class goes at the top level of <code>forRootAsync()</code>, next to <code>useFactory</code>, and the factory returns instances.</p>
<p>The mailer sends the HTML as the engine returns it, so escaping is the engine's job: Handlebars escapes double-braced values, as <code>FileTemplateEngine</code> does. <code>compat: true</code> makes names inside <code>#each</code> fall back to the outer context, so the templates of this tutorial render under Handlebars as they are. Handlebars doesn't know about the <code>partials/</code> folder and the layout: register the partials with <code>Handlebars.registerPartial()</code>, and render the layout around the mail yourself. For <a href="https://mjml.io">MJML</a>, convert the rendered MJML with <code>mjml2html()</code> before returning the HTML. Throw <code>MailTemplateError</code> for a template that is missing or broken: it's permanent, so the outbox dead-letters the mail instead of retrying it.</p>
<h2 id="write-your-own-transport">Write your own transport</h2>
<p>For a provider the package doesn't ship a transport for, extend <code>MailTransport</code>. Its <code>send()</code> gets the finished message and resolves once the provider has accepted it. A transport for Mailgun, whose <code>messages.mime</code> endpoint takes the message as MIME, the way <code>SesTransport</code> sends it to SES:</p>
<pre data-lang='typescript title="mail/mailgun.transport"'><code>import {
  MailProviderError,
  MailTransport,
  type MailMessage,
  type MailTransportResult,
  type MailTransportSendOptions,
} from '@nestjs/mail';

export interface MailgunTransportOptions {
  domain: string;
  apiKey: string;
  /** \`https://api.eu.mailgun.net\` for a domain in the EU region. */
  baseUrl?: string;
}

/** Sends the finished MIME message through Mailgun's \`messages.mime\` endpoint. */
export class MailgunTransport extends MailTransport {
  readonly #apiKey: string;
  private readonly url: string;

  constructor({ domain, apiKey, baseUrl = 'https://api.mailgun.net' }: MailgunTransportOptions) {
    super();
    this.#apiKey = apiKey;
    this.url = \`\${baseUrl}/v3/\${encodeURIComponent(domain)}/messages.mime\`;
  }

  async send(message: MailMessage, { signal }: MailTransportSendOptions): Promise&lt;MailTransportResult&gt; {
    const form = new FormData();
    // The envelope names every recipient; the MIME message leaves Bcc out
    form.append('to', message.envelope.to.join(','));
    form.append('message', new Blob([new Uint8Array(message.toMime())]), 'message.eml');

    // An abort rejects with signal.reason; a network error is transient, so the mailer retries it
    const response = await fetch(this.url, {
      method: 'POST',
      headers: { authorization: \`Basic \${Buffer.from(\`api:\${this.#apiKey}\`).toString('base64')}\` },
      body: form,
      signal: AbortSignal.any([signal, AbortSignal.timeout(30_000)]),
    });

    if (!response.ok) {
      const retryAfter = Number(response.headers.get('retry-after'));
      // Permanent for 4xx except 408, 409 and 429: those and 5xx are retried
      throw new MailProviderError({
        provider: 'mailgun',
        status: response.status,
        detail: await response.text(),
        ...(retryAfter &gt; 0 &amp;&amp; { retryAfterMs: retryAfter * 1_000 }),
      });
    }

    const { id } = (await response.json()) as { id?: string };
    return { accepted: message.envelope.to, providerMessageId: id };
  }
}</code></pre>
<p>Pass an instance as <code>transport</code>, as with the built-in transports. <code>send(message, options)</code> gets:</p>
<ul>
<li><strong><code>message</code>.</strong> A <code>MailMessage</code>, validated and frozen: <code>from</code>, <code>to</code>, <code>cc</code>, <code>bcc</code>, <code>replyTo</code>, <code>subject</code>, <code>html</code>, <code>text</code>, <code>attachments</code>, <code>headers</code> and <code>messageId</code>. <code>envelope</code> holds the SMTP envelope, with every recipient once, Bcc included, and <code>toMime()</code> returns the message as MIME, without the Bcc header. It's the same object on every attempt.</li>
<li><strong><code>signal</code>.</strong> Aborts when the caller cancels the send, such as the outbox relay when a handler outlives its timeout. Stop the request, and reject with <code>signal.reason</code>; the mailer doesn't retry an abort.</li>
<li><strong><code>idempotencyKey</code>.</strong> The caller's key, the same on every attempt and every redelivery. Send it to a provider that deduplicates requests, as <code>ResendTransport</code> does; the <code>Message-ID</code> is already derived from it.</li>
<li><strong><code>attempt</code>.</strong> 1 for the first attempt, 2 for the first retry.</li>
</ul>
<p>It resolves to <code>accepted</code>, the envelope recipients the provider took (all of them when left out), <code>providerMessageId</code> and <code>response</code>, which the mailer's <code>send()</code> resolves to in turn.</p>
<p>What it throws decides whether the mailer retries. Throw a <code>MailError</code> whose <code>permanent</code> says whether sending the same message again can succeed: <code>MailProviderError</code> for an HTTP API's refusal, which is permanent for a 4xx status other than 408, 409 and 429 unless you pass <code>permanent</code> yourself, <code>MailConnectionError</code> and <code>MailTimeoutError</code> for a failed or slow request. Any other error counts as transient, unless it has <code>permanent: true</code> or a 4xx <code>status</code>, so a network error from <code>fetch</code> is retried. An error with <code>retryAfterMs</code> makes the mailer wait at least that long before the next attempt, up to <code>maxDelay</code>.</p>
<p>A transport that holds connections or a client implements <code>close()</code>, which runs on application shutdown, after the sends in flight have finished.</p>
<h2 id="try-it">Try it</h2>
<p>Apply the migrations, which also add two customers and four products:</p>
<pre data-lang="bash"><code>$ export DATABASE_URL=postgres://localhost:5432/store
$ npx drizzle-kit migrate</code></pre>
<p>Start the application with the defaults: the file transport, and the relay running. Place an order for Ada:</p>
<pre data-lang="bash"><code>$ curl -X POST localhost:3000/orders \\
    -H 'Content-Type: application/json' \\
    -d '{"customerId":"ada","items":[{"productId":"salmon-kibble-2kg","quantity":2},{"productId":"feather-wand","quantity":1}]}'
{"id":"fd2bfc1c-db5c-455c-8876-bf7331a1029c","number":1001,"customerId":"ada","items":[{"productId":"salmon-kibble-2kg","name":"Salmon kibble, 2 kg","quantity":2,"price":2499},{"productId":"feather-wand","name":"Feather wand toy","quantity":1,"price":799}],"total":5797,"placedAt":"2026-09-25T10:59:00.173Z"}</code></pre>
<p>The response comes back before any mail is sent. A moment later, the relay's handler renders the mail and the file transport writes it:</p>
<pre data-lang="bash"><code>[Nest] 37252  - 09/25/2026, 12:59:00 PM     LOG [FileMailTransport] "Your order #1001" to ada@example.com written to var/mail/2026-09-25T10-59-00-199Z--LtIZd5B_AiZek3-x8nOt88YfUYjgkZi-42ff80.eml</code></pre>
<p>The file is the message exactly as SMTP would transmit it. Its headers and text part:</p>
<pre data-lang="bash"><code>$ head -33 var/mail/*.eml
From: Orders &lt;orders@example.com&gt;
To: Ada Lovelace &lt;ada@example.com&gt;
Subject: Your order #1001
Date: Fri, 25 Sep 2026 10:59:00 +0000
Message-ID: &lt;-LtIZd5B_AiZek3-x8nOt88YfUYjgkZi@example.com&gt;
MIME-Version: 1.0
Content-Type: multipart/mixed; boundary="=_bTCd1MQ5LoxTNFNN0nLRwu8d"

--=_bTCd1MQ5LoxTNFNN0nLRwu8d
Content-Type: multipart/alternative; boundary="=_9HVDyVBGuLsAaijTpu4Y2_XU"

--=_9HVDyVBGuLsAaijTpu4Y2_XU
Content-Type: text/plain; charset=utf-8
Content-Transfer-Encoding: quoted-printable

Hi Ada Lovelace,

thank you for your order! We are packing it now.

Product Qty Price
Salmon kibble, 2 kg 2 $49.98
Feather wand toy 1 $7.99

Total: $57.97

View your order (https://shop.example.com/orders/fd2bfc1c-db5c-455c-8876-bf=
7331a1029c)

Your invoice is attached.

The customer care team
--=_9HVDyVBGuLsAaijTpu4Y2_XU
Content-Type: multipart/related; boundary="=_u7PgKDXrb-x3mIz35ZArIBAa"</code></pre>
<p>A few things to notice:</p>
<ul>
<li>The <code>Message-ID</code> is derived from the outbox message's id, not random. A redelivery would carry the same one.</li>
<li>The text part was derived from the HTML, with the link written out.</li>
<li>The body is quoted-printable, which keeps every line short enough for any mail server: the <code>=</code> at the end of the link's first line joins it with the next.</li>
</ul>
<p>The HTML, the logo and the invoice follow:</p>
<pre data-lang="bash"><code>$ grep -E '^Content-(Type|Disposition|ID):' var/mail/*.eml | tail -5
Content-Type: image/png; name="logo.png"
Content-Disposition: inline; filename="logo.png"
Content-ID: &lt;logo@example.com&gt;
Content-Type: application/pdf; name="invoice-1001.pdf"
Content-Disposition: attachment; filename="invoice-1001.pdf"</code></pre>
<p>Open the file in a mail client to see the rendered mail. To work on the template, open the preview in a browser instead. The response is the mail's HTML, the template in the layout, with the logo inlined as a <code>data:</code> URL (shortened here):</p>
<pre data-lang="bash"><code>$ curl localhost:3000/dev/mail/order-confirmation</code></pre>
<pre data-lang="html"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;body&gt;
&lt;p&gt;&lt;img src="data:image/png;base64,…" alt="Logo" width="120" height="32"&gt;&lt;/p&gt;
&lt;p&gt;Hi Ada Lovelace,&lt;/p&gt;
&lt;p&gt;thank you for your order! We are packing it now.&lt;/p&gt;
&lt;table&gt;
  &lt;tr&gt;&lt;th&gt;Product&lt;/th&gt;&lt;th&gt;Qty&lt;/th&gt;&lt;th&gt;Price&lt;/th&gt;&lt;/tr&gt;
  &lt;tr&gt;
    &lt;td&gt;Salmon kibble, 2 kg&lt;/td&gt;
    &lt;td&gt;2&lt;/td&gt;
    &lt;td&gt;$49.98&lt;/td&gt;
  &lt;/tr&gt;
  &lt;tr&gt;
    &lt;td&gt;Feather wand toy&lt;/td&gt;
    &lt;td&gt;1&lt;/td&gt;
    &lt;td&gt;$7.99&lt;/td&gt;
  &lt;/tr&gt;
&lt;/table&gt;
&lt;p&gt;&lt;strong&gt;Total: $57.97&lt;/strong&gt;&lt;/p&gt;
&lt;p&gt;&lt;a href="https://shop.example.com/orders/00000000-0000-4000-8000-000000000000"&gt;View your order&lt;/a&gt;&lt;/p&gt;
&lt;p&gt;Your invoice is attached.&lt;/p&gt;

&lt;p&gt;The customer care team&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
<p>Next, order a product that doesn't exist:</p>
<pre data-lang="bash"><code>$ curl -X POST localhost:3000/orders \\
    -H 'Content-Type: application/json' \\
    -d '{"customerId":"ada","items":[{"productId":"salmon-kibble-2kg","quantity":1},{"productId":"catnip-mouse","quantity":1}]}'
{"message":"Unknown product \\"catnip-mouse\\"","error":"Bad Request","statusCode":400}</code></pre>
<p>The transaction rolls back, the <code>order.placed</code> message with it, and no mail is written.</p>
<p>Finally, see <a href="#/application/mail#send-it-in-the-customers-language">the customer's language</a> at work. Place an order for Zofia, who chose Polish at sign-up:</p>
<pre data-lang="bash"><code>$ curl -X POST localhost:3000/orders \\
    -H 'Content-Type: application/json' \\
    -d '{"customerId":"zofia","items":[{"productId":"feather-wand","quantity":1}]}'
{"id":"7fa5ce1f-9ef3-49b0-8de9-a2d98056c299","number":1002,"customerId":"zofia","items":[{"productId":"feather-wand","name":"Feather wand toy","quantity":1,"price":799}],"total":799,"placedAt":"2026-09-25T10:59:00.424Z"}</code></pre>
<pre data-lang="bash"><code>[Nest] 37252  - 09/25/2026, 12:59:00 PM     LOG [FileMailTransport] "Twoje zamówienie #1002" to zofia@example.com written to var/mail/2026-09-25T10-59-00-453Z-GnMdyKUxVa0FRBJ6wZ2k5snIWsdQmwC2-697a51.eml</code></pre>
<p>The body comes from <code>order-confirmation.pl.html</code>. The Polish subject and Zofia's name reach the file as encoded-words, and her invoice is <code>faktura-1002.pdf</code>:</p>
<pre data-lang="bash"><code>$ head -3 var/mail/2026-09-25T10-59-00-453Z-GnMdyKUxVa0FRBJ6wZ2k5snIWsdQmwC2-697a51.eml
From: Orders &lt;orders@example.com&gt;
To: =?UTF-8?Q?Zofia_W=C3=B3jcik?= &lt;zofia@example.com&gt;
Subject: =?UTF-8?Q?Twoje_zam=C3=B3wienie_=231002?=</code></pre>
<h2 id="testing">Testing</h2>
<p>Replace the transport with <code>InMemoryMailTransport</code>. It keeps every mail it receives, and has helpers that find one and read it:</p>
<pre data-lang='typescript title="test/order-confirmation.e2e-spec"'><code>import { PGlite } from '@electric-sql/pglite';
import { getDrizzleToken } from '@nestjs/drizzle';
import { InMemoryMailTransport, MailSmtpError, MailTransport } from '@nestjs/mail';
import { OutboxDeadLetters, OutboxRelay } from '@nestjs/outbox';
import { Test, type TestingModule } from '@nestjs/testing';
import { drizzle } from 'drizzle-orm/pglite';
import { migrate } from 'drizzle-orm/pglite/migrator';
import { fileURLToPath } from 'node:url';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { AppModule } from '../src/app.module.js';
import { OrderConfirmationMail } from '../src/notifications/order-confirmation.mail.js';
import { OrdersService } from '../src/orders/orders.service.js';

describe('Order confirmation mail', () =&gt; {
  const client = new PGlite(); // PostgreSQL in-process
  const mailbox = new InMemoryMailTransport();
  let moduleRef: TestingModule;
  let orders: OrdersService;
  let relay: OutboxRelay;

  beforeAll(async () =&gt; {
    const db = drizzle({ client });
    // Your migrations: the tables, and the seeded customers and products. The outbox's store
    // creates its own schema in init().
    await migrate(db, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
    process.env.OUTBOX_RELAY = 'off'; // no poll loop: the test drives the relay
    moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(getDrizzleToken())
      .useValue(db) // the outbox's store runs on it too
      .overrideProvider(MailTransport)
      .useValue(mailbox)
      .compile();
    await moduleRef.init();
    orders = moduleRef.get(OrdersService);
    relay = moduleRef.get(OutboxRelay);
  });

  afterAll(async () =&gt; {
    await moduleRef.close();
    await client.close();
  });

  beforeEach(() =&gt; mailbox.clear());

  it('confirms the order with the invoice and a link to it', async () =&gt; {
    const order = await orders.placeOrder({ customerId: 'ada', items: [{ productId: 'salmon-kibble-2kg', quantity: 1 }] });
    mailbox.assertNotSent(); // nothing until the relay publishes the committed order

    await relay.runOnce();

    const mail = mailbox.assertSent({ to: 'ada@example.com', mail: OrderConfirmationMail });
    expect(mail.subject).toBe(\`Your order #\${order.number}\`);
    expect(mail.attachment(\`invoice-\${order.number}.pdf\`).contentType).toBe('application/pdf');
    expect(mail.link('/orders/').pathname).toBe(\`/orders/\${order.id}\`);
  });

  it('dead-letters a confirmation the mail server refuses', async () =&gt; {
    mailbox.failNext(new MailSmtpError('RCPT TO', { code: 550, text: 'User unknown' }));
    await orders.placeOrder({ customerId: 'ada', items: [{ productId: 'salmon-kibble-2kg', quantity: 1 }] });

    await relay.runOnce();

    mailbox.assertNotSent();
    const [deadLetter] = await moduleRef.get(OutboxDeadLetters).list();
    expect(deadLetter).toMatchObject({ topic: 'order.placed', reason: 'rejected' });
  });
});</code></pre>
<ul>
<li><strong>Everything but the network is real.</strong> The mail class renders its templates, with the catalogs and the invoice provider, the outbox and its inbox run, and the message is fully built, headers and attachments included. Only delivery is replaced.</li>
<li><strong>The database is PostgreSQL, in-process.</strong> PGlite (<code>@electric-sql/pglite</code>, a dev dependency) runs your real migrations, and the test overrides the database <code>DrizzleModule</code> registers (its token comes from <code>getDrizzleToken()</code>) with it, so the repositories and the outbox store use it. There's no server to start, and each test file gets a fresh database.</li>
<li><strong><code>assertSent()</code></strong> returns the most recent mail that matches, by recipient (<code>to</code> matches to, cc and bcc), <code>subject</code>, mail class or <code>template</code>, or a predicate. When nothing matches, it throws an error that lists what was sent. <code>assertNotSent()</code>, <code>filter()</code>, <code>find()</code> and <code>mails</code> cover the rest. The helpers throw plain errors, so they work with any test runner.</li>
<li><strong><code>link()</code></strong> returns the first link in the mail that contains a string or matches a regular expression, as a <code>URL</code>. For a password reset or a magic link, that is the whole test: send the mail, then call <code>mail.link('/reset-password').searchParams.get('token')</code> and follow the link. Entities are decoded, so the <code>&amp;amp;</code> that escaping writes in a query string is <code>&amp;</code> again.</li>
<li><strong><code>failNext()</code></strong> makes the next send throw, here a permanent SMTP error, to test the error path.</li>
<li><strong><code>raw</code></strong> is the message as MIME, and <code>mailer.render()</code> renders a mail class or a template on its own, for unit tests of a template.</li>
</ul>
<h2 id="production-checklist">Production checklist</h2>
<ul>
<li>Configure SPF, DKIM and DMARC for the sending domain. HTTP providers sign with DKIM once the domain is verified with them; with SMTP, sign with the <code>dkim</code> option or at the relay.</li>
<li>Keep STARTTLS required, and certificate verification on. For a relay with a private CA, pass <code>tls.ca</code> instead of turning verification off.</li>
<li>Keep credentials in the environment or a secret store. Transports hold them in private fields, and error messages never contain them.</li>
<li>Send transactional mail after commit, through the outbox, with <code>retry: false</code> in the handler and the outbox's retry policy sized to how long your provider can be down.</li>
<li>Pass <code>idempotencyKey</code> for every mail sent from a handler that can run twice.</li>
<li>Turn permanent mail errors into dead letters, and alert on <code>dead-lettered</code> outbox events. A refused address usually means a typo at sign-up, or a mailbox that no longer exists.</li>
<li>Watch <code>MailEvents</code>, or the <code>nestjs:mail:sent</code> and <code>nestjs:mail:failed</code> diagnostics channels, for delivery failures and slow sends.</li>
<li>Send through <code>SmtpTransport</code> or an HTTP provider's transport in production. <code>FileMailTransport</code> writes to the local disk, which a container loses when it restarts or is replaced, and <code>LogMailTransport</code> only logs: both are for development, and <code>InMemoryMailTransport</code> is for tests. The module warns at startup when one of them runs with <code>NODE_ENV=production</code>.</li>
<li>Keep the outbox's messages in the application's database, through <code>PostgresOutboxStore</code> or another registered store, so a queued mail commits with its order and survives a restart. Without a store, the outbox refuses to start with <code>NODE_ENV=production</code>, and so does the store while its migrations aren't applied: apply them on deploy, as <a href="#/reliability/outbox#keep-messages-in-your-database">the outbox tutorial</a> shows.</li>
<li>Ship the templates to <code>dist</code> with the CLI's assets, and keep the template cache on in production, which is the default: <code>cache: false</code> rereads the files for every mail.</li>
<li>Don't register development-only routes, such as the preview, in production.</li>
<li>Use <code>app.enableShutdownHooks()</code>, so a deploy waits for the mails in flight and closes SMTP connections.</li>
</ul>
<h2 id="reference">Reference</h2>
<h3 id="module-options">Module options</h3>
<p><code>MailModule.forRoot()</code> takes these options, and a <code>forRootAsync()</code> factory returns them. With <code>useClass</code> or <code>useExisting</code> in place of <code>useFactory</code>, the class implements <code>MailOptionsFactory</code>, whose <code>createMailOptions()</code> returns them. <code>transport</code>, <code>templates</code>, <code>imports</code> and <code>isGlobal</code> also sit next to <code>useFactory</code>, <code>useClass</code> or <code>useExisting</code> in <code>forRootAsync()</code>. The resolved options are provided under the <code>MAIL_MODULE_OPTIONS</code> token.</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>transport</code></td>
<td><code>MailTransport</code> instance or class</td>
<td>none (required)</td>
<td>How mail leaves the application. A class is instantiated by Nest, so it can inject configuration. See <a href="#/application/mail#send-in-production">Send in production</a>.</td>
</tr>
<tr>
<td><code>templates</code></td>
<td><code>MailTemplateEngine</code> instance or class</td>
<td>none</td>
<td>Renders mail that names a <code>template</code>: <code>FileTemplateEngine</code>, or <a href="#/application/mail#use-another-template-engine">your own</a>. A class is instantiated by Nest. Without one, a mail with a template fails with <code>MailTemplateError</code>.</td>
</tr>
<tr>
<td><code>from</code></td>
<td>address</td>
<td>none</td>
<td>The default sender. A message without a sender fails with <code>MailMessageError</code>.</td>
</tr>
<tr>
<td><code>replyTo</code></td>
<td>address or array</td>
<td>none</td>
<td>The default Reply-To.</td>
</tr>
<tr>
<td><code>headers</code></td>
<td><code>Record&lt;string, string&gt;</code></td>
<td>none</td>
<td>Added to every message. A message's own headers win.</td>
</tr>
<tr>
<td><code>retry</code></td>
<td>number, <code>false</code> or retry options</td>
<td>3 attempts</td>
<td>Attempts per send, with backoff from <code>1s</code> doubling to <code>30s</code>, full jitter. <code>false</code> makes one attempt. See <a href="#/application/mail#send-after-the-order-commits">Send after the order commits</a>.</td>
</tr>
<tr>
<td><code>imports</code></td>
<td>modules</td>
<td>none</td>
<td>Modules whose exports a transport or template engine class injects.</td>
</tr>
<tr>
<td><code>isGlobal</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Registers <code>Mailer</code>, <code>MailEvents</code>, <code>MailTransport</code> and <code>MailTemplateEngine</code> globally.</td>
</tr>
</tbody></table>
<p>The retry options are <code>attempts</code> (total, including the first), <code>backoff</code> (an object with <code>delay</code>, <code>factor</code>, <code>maxDelay</code> and <code>jitter</code>, or a function of the attempt) and <code>retryIf</code> (can only narrow which transient errors are retried). When an HTTP provider answers with a <code>Retry-After</code> header, typically with a 429 or a 503, the error keeps it as <code>retryAfterMs</code>, and the mailer waits at least that long before the next attempt, up to <code>maxDelay</code> (<code>30s</code> with a backoff function). The <code>signal</code> still ends the wait. SMTP replies have no <code>Retry-After</code>, and an outbox handler with <code>retry: false</code> leaves the wait to the outbox's backoff.</p>
<h3 id="template-engine">Template engine</h3>
<p><code>FileTemplateEngine</code> takes:</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>dir</code></td>
<td><code>string</code></td>
<td>none (required)</td>
<td>The directory of the templates, with partials in its <code>partials/</code> folder. A relative path is resolved against the working directory.</td>
</tr>
<tr>
<td><code>layout</code></td>
<td><code>string</code></td>
<td>none</td>
<td>A template that wraps every mail's HTML, placing it with triple braces around <code>body</code>. A <code>.txt</code> version, if there is one, wraps the text.</td>
</tr>
<tr>
<td><code>cache</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Keeps compiled templates, and which files exist, in memory. <code>false</code> reads the files for every mail, to see edits in development.</td>
</tr>
</tbody></table>
<p><code>template: 'order-confirmation'</code> with the locale <code>pt-BR</code> renders the first file that exists of <code>order-confirmation.pt-BR.html</code>, <code>order-confirmation.pt.html</code> and <code>order-confirmation.html</code>, and the first of the same names with <code>.txt</code> as the text part, if any. Template names are letters, digits, <code>-</code> and <code>_</code>, in folders separated by <code>/</code>. Other names, and locales that aren't language tags, fail with <code>MailTemplateError</code>, so neither can reach a file outside <code>dir</code>.</p>
<h3 id="template-syntax">Template syntax</h3>
<p>The syntax is a subset of Handlebars:</p>
<table>
<tr>
<th>Syntax</th>
<th>Renders</th>
</tr>
<tr>
<td><code>{{ customer.name }}</code></td>
<td>The value, HTML-escaped. Paths use dots, and <code>items.0</code> is an array's first item. A missing value renders as nothing. In a <code>.txt</code> template, the value as it is.</td>
</tr>
<tr>
<td><code>{{{ body }}}</code></td>
<td>The value as it is, for HTML you produced yourself. HTML built with the <code>html</code> tag is inserted as it is between double braces too.</td>
</tr>
<tr>
<td><code>{{#if paid}} … {{else}} … {{/if}}</code></td>
<td>The first part when the value is truthy, else the <code>else</code> part, which is optional. <code>false</code>, <code>0</code>, an empty string, an empty list and a missing value are falsy. <code>{{else if pending}}</code> chains another condition.</td>
</tr>
<tr>
<td><code>{{#unless paid}} … {{/unless}}</code></td>
<td>The opposite of <code>#if</code>, with an optional <code>else</code> part.</td>
</tr>
<tr>
<td><code>{{#each items}} … {{else}} … {{/each}}</code></td>
<td>The first part once for every item of a list, or every value of an object; the <code>else</code> part for an empty or missing list.</td>
</tr>
<tr>
<td><code>this, @index, @first, @last, @key</code></td>
<td>Inside <code>#each</code>: the item, its position from 0, whether it's the first or the last, and an object's key. A name the item doesn't have is looked up in the outer contexts.</td>
</tr>
<tr>
<td><code>../number, @root.shop</code></td>
<td>The context outside the current <code>#each</code>, and the template's context.</td>
</tr>
<tr>
<td><code>{{&gt; signature}}</code></td>
<td>The partial <code>partials/signature.html</code> (<code>.txt</code> in a text template), in the mail's locale, with the context where it's included.</td>
</tr>
<tr>
<td><code>{{! note }}, {{!-- note --}}</code></td>
<td>Comments, left out of the output. The second form may contain double braces.</td>
</tr>
<tr>
<td><code>\\{{</code></td>
<td>Literal double braces.</td>
</tr>
</table>
<p>There are no helpers and no expressions. Values are read from the context's own properties, never from a prototype, and functions aren't called. Anything else between double braces, a block that is never closed, and a double-braced value inside a tag but outside a quoted attribute value fail with <code>MailTemplateError</code>, which has the <code>file</code>, the <code>line</code> and the <code>column</code>.</p>
<h3 id="send-options">Send options</h3>
<p><code>mailer.send(MailClass, options)</code> and <code>mailer.send(message)</code> take:</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>to</code>, <code>cc</code>, <code>bcc</code></td>
<td>One address or an array. An address is a string holding exactly one address, or an object with <code>name</code> and <code>address</code>. <code>bcc</code> goes only into the SMTP envelope.</td>
</tr>
<tr>
<td><code>data</code></td>
<td>The mail class's data, typed from its <code>render()</code>.</td>
</tr>
<tr>
<td><code>locale</code></td>
<td>Passed to <code>render()</code> in the render context, and to the template engine, which picks the template for it. See <a href="#/application/mail#send-it-in-the-customers-language">Send it in the customer's language</a>.</td>
</tr>
<tr>
<td><code>from</code>, <code>replyTo</code></td>
<td>Override the module's defaults.</td>
</tr>
<tr>
<td><code>subject</code>, <code>html</code>, <code>text</code></td>
<td>The content, for a message written inline. <code>text</code> is derived from <code>html</code> when omitted.</td>
</tr>
<tr>
<td><code>template</code>, <code>context</code></td>
<td>The template the body is rendered from, and the values it reads, in place of <code>html</code> and <code>text</code>. A mail class's <code>render()</code> returns them the same way.</td>
</tr>
<tr>
<td><code>attachments</code></td>
<td>Each has <code>filename</code>, <code>content</code> (a <code>Buffer</code>, string or stream) or a local <code>path</code>, and optionally <code>contentType</code> and <code>cid</code>. See <a href="#/application/mail#attach-the-invoice-and-preview-the-mail">Attach the invoice and preview the mail</a>.</td>
</tr>
<tr>
<td><code>headers</code></td>
<td>Custom headers, such as <code>List-Unsubscribe</code>.</td>
</tr>
<tr>
<td><code>retry</code></td>
<td>Overrides the module's <code>retry</code> for this send.</td>
</tr>
<tr>
<td><code>signal</code></td>
<td>An <code>AbortSignal</code> that stops the send and any wait between attempts.</td>
</tr>
<tr>
<td><code>idempotencyKey</code></td>
<td>Identifies the mail across redeliveries. The <code>Message-ID</code> is derived from it.</td>
</tr>
</tbody></table>
<p><code>mailer.render(MailClass, options)</code> and <code>mailer.render(message)</code> take the same without the delivery options, and resolve to the <code>MailMessage</code>, which records its <code>template</code> and <code>locale</code>. <code>send()</code> resolves to <code>messageId</code>, <code>providerMessageId</code> (when the provider has one), <code>accepted</code> (the accepted envelope recipients), <code>response</code> (the final SMTP reply) and <code>attempts</code>.</p>
<h3 id="transports">Transports</h3>
<table>
<thead>
<tr>
<th>Transport</th>
<th>Options</th>
<th>Idempotency key</th>
</tr>
</thead>
<tbody><tr>
<td><code>SmtpTransport</code></td>
<td><code>url</code> or <code>host</code>, <code>port</code>, <code>secure</code>, <code>startTls</code> (<code>required</code>, <code>opportunistic</code> or <code>never</code>; <code>required</code> by default, <code>opportunistic</code> for localhost), <code>auth</code> (<code>user</code> with <code>pass</code> or <code>accessToken</code>), <code>authMethod</code> (<code>PLAIN</code>, <code>LOGIN</code> or <code>XOAUTH2</code>), <code>name</code>, <code>tls</code>, <code>pool</code>, <code>timeouts</code>, <code>dkim</code> (<code>domainName</code>, <code>keySelector</code>, <code>privateKey</code>, <code>headers</code>)</td>
<td>derived <code>Message-ID</code> only</td>
</tr>
<tr>
<td><code>ResendTransport</code></td>
<td><code>apiKey</code>, <code>baseUrl</code>, <code>timeout</code>, <code>fetch</code></td>
<td><code>Idempotency-Key</code>, 24 hours</td>
</tr>
<tr>
<td><code>PostmarkTransport</code></td>
<td><code>serverToken</code>, <code>messageStream</code> (default <code>outbound</code>), <code>baseUrl</code>, <code>timeout</code>, <code>fetch</code></td>
<td>none</td>
</tr>
<tr>
<td><code>SendGridTransport</code></td>
<td><code>apiKey</code>, <code>baseUrl</code>, <code>timeout</code>, <code>fetch</code></td>
<td>none</td>
</tr>
<tr>
<td><code>SesTransport</code></td>
<td><code>region</code>, <code>credentials</code>, <code>configurationSetName</code>, <code>endpoint</code>, <code>timeout</code>, <code>fetch</code></td>
<td>none</td>
</tr>
<tr>
<td><code>FileMailTransport</code></td>
<td><code>directory</code>, <code>log</code></td>
<td>development only</td>
</tr>
<tr>
<td><code>LogMailTransport</code></td>
<td><code>body</code>, <code>logger</code></td>
<td>development only</td>
</tr>
<tr>
<td><code>InMemoryMailTransport</code></td>
<td>none</td>
<td>tests only, see <a href="#/application/mail#testing">Testing</a></td>
</tr>
</tbody></table>
<p><code>InMemoryMailTransport.mails</code> lists every mail received, oldest first, as a <code>SentMail</code>, which <code>filter()</code>, <code>find()</code> and <code>assertSent()</code> return too. A <code>SentMail</code> has the message's <code>messageId</code>, <code>from</code>, <code>to</code>, <code>cc</code>, <code>bcc</code>, <code>subject</code>, <code>html</code>, <code>text</code>, <code>attachments</code>, <code>headers</code>, <code>mail</code> (the mail class), <code>template</code> and <code>locale</code>, plus <code>sentAt</code> (when the transport received it), <code>raw</code> (the MIME source), <code>links</code> (every link, from the HTML, then the ones only the text part has), <code>link()</code>, <code>attachment()</code> and <code>message</code>, the <code>MailMessage</code> itself. <code>clear()</code> forgets them all.</p>
<p>With <code>pool: true</code>, <code>SmtpTransport</code> keeps up to 5 connections, sends up to 100 messages per connection, and closes a connection after 30 seconds idle; an object with <code>maxConnections</code>, <code>maxMessages</code> and <code>idleTimeout</code> as <code>pool</code> changes those limits. Its default timeouts are <code>30s</code> to connect, <code>30s</code> for the greeting, <code>1m</code> per command and <code>5m</code> for the data. HTTP providers time out after <code>30s</code> per request.</p>
<h3 id="events">Events</h3>
<p><code>MailEvents.events$</code> emits one event per send, after its retries. Each event is also published on a <code>node:diagnostics_channel</code> channel.</p>
<table>
<thead>
<tr>
<th>Event type</th>
<th>Channel</th>
<th>When</th>
<th>Payload</th>
</tr>
</thead>
<tbody><tr>
<td><code>sent</code></td>
<td><code>nestjs:mail:sent</code></td>
<td>The transport accepted the message.</td>
<td><code>messageId</code>, <code>mail</code>, <code>recipients</code>, <code>subject</code>, <code>transport</code>, <code>attempts</code>, <code>durationMs</code>, <code>providerMessageId</code></td>
</tr>
<tr>
<td><code>failed</code></td>
<td><code>nestjs:mail:failed</code></td>
<td>The send failed after its retries, or its <code>signal</code> aborted before the first attempt (<code>attempts</code> is 0).</td>
<td>The same fields without <code>providerMessageId</code>, plus <code>error</code> and <code>permanent</code></td>
</tr>
</tbody></table>
<p>A message that fails validation throws before any event.</p>
<h3 id="errors">Errors</h3>
<p>Every error extends <code>MailError</code>, which has <code>permanent</code> (whether sending the same message again can't succeed) and <code>code</code> (the SMTP reply code or the provider's HTTP status). The mailer retries only errors that aren't permanent. See <a href="#/application/mail#send-after-the-order-commits">Send after the order commits</a>.</p>
<table>
<thead>
<tr>
<th>Error</th>
<th>When</th>
<th>Permanent</th>
</tr>
</thead>
<tbody><tr>
<td><code>MailMessageError</code></td>
<td>The message is invalid, before anything is sent. <code>field</code> names the field, <code>status</code> is 400.</td>
<td>Yes</td>
</tr>
<tr>
<td><code>MailConnectionError</code></td>
<td>DNS, a refused or reset connection, TLS or a certificate. <code>cause</code> holds the socket error.</td>
<td>No, except configuration problems such as a server without STARTTLS when it's required</td>
</tr>
<tr>
<td><code>MailTimeoutError</code></td>
<td>A phase outlived its timeout. Has <code>phase</code> and <code>timeoutMs</code>.</td>
<td>No</td>
</tr>
<tr>
<td><code>MailSmtpError</code></td>
<td>An SMTP error reply. Has <code>code</code>, <code>enhancedCode</code>, <code>command</code> and <code>response</code>.</td>
<td>For 5xx replies</td>
</tr>
<tr>
<td><code>MailRecipientsRejectedError</code></td>
<td>The server refused one or more recipients, and nothing was sent. <code>rejected</code> lists them. Extends <code>MailSmtpError</code>.</td>
<td>When any refusal is 5xx</td>
</tr>
<tr>
<td><code>MailTemplateError</code></td>
<td>A template is missing or doesn't compile, or a mail names a template without a template engine. Has <code>template</code>, and <code>file</code>, <code>line</code> and <code>column</code> for a problem in a file.</td>
<td>Yes</td>
</tr>
<tr>
<td><code>MailProviderError</code></td>
<td>An HTTP provider refused the request. Has <code>code</code> (the HTTP status), <code>provider</code>, <code>providerCode</code>, and <code>retryAfterMs</code> when the response had a valid <code>Retry-After</code>.</td>
<td>For 4xx except 408, 409 and 429</td>
</tr>
</tbody></table>
`
})
