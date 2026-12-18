registerDocument("/docs/pages/getting-started/deploying", {
  ko: `<p>Next.js는 Node.js 서버, Docker 컨테이너, 정적 내보내기으로 배포되거나 다른 플랫폼에서 실행하도록 설계되었습니다.</p>
<table>
<thead>
<tr>
<th>Deployment Option</th>
<th>기능 지원</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/pages/getting-started/deploying#nodejs-server">Node.js 서버에서</a></td>
<td>모두</td>
</tr>
<tr>
<td><a href="#/docs/pages/getting-started/deploying#docker">Docker 컨테이너</a></td>
<td>모두</td>
</tr>
<tr>
<td><a href="#/docs/pages/getting-started/deploying#static-export">Static export</a></td>
<td>(주)</td>
</tr>
<tr>
<td><a href="#/docs/pages/getting-started/deploying#adapters">어댑터</a></td>
<td>Varies (<a href="#/docs/pages/getting-started/deploying#verified-adapters">verified</a> adapters는 테스트 스위트를 실행합니다)</td>
</tr>
</tbody></table>
<h2 id="nodejs-server">Node.js 서버에서</h2>
<p>Next.js는 Node.js를 지원하는 모든 공급자에 배포할 수 있습니다. <code>package.json</code>을 <code>"build"</code> 및 <code>"start"</code> 스크립트를 보장합니다.</p>
<pre data-lang='json title="package.json"'><code>{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  }
}</code></pre>
<p>그런 다음 <code>npm run build</code>을 실행하여 애플리케이션과 <code>npm run start</code>를 빌드하여 Node.js 서버를 시작합니다. 이 서버는 모든 Next.js 기능을 지원합니다. 필요한 경우 사용자 정의 서버로 이젝션할 수도 있습니다. <a href="#/docs/app/guides/building">↗ build your application</a> <a href="#/docs/app/guides/custom-server">↗ custom server</a></p>
<p>Node.js 배포는 다음 기능을 지원합니다. 인프라를 구성하는 방법을 알아보세요. <a href="#/docs/app/guides/self-hosting">↗ configure them</a></p>
<h3 id="templates">템플릿</h3>
<ul>
<li><a href="https://github.com/nextjs/deploy-flightcontrol">Flightcontrol</a></li>
<li><a href="https://github.com/nextjs/deploy-railway">철도</a></li>
<li><a href="https://github.com/nextjs/deploy-replit">Replit</a></li>
<li><a href="https://github.com/hostinger/deploy-nextjs">Hostinger</a></li>
</ul>
<h2 id="docker">Docker</h2>
<p><a href="https://docs.docker.com/guides/nextjs">Next.js</a>는 <a href="https://www.docker.com/">Docker</a> 컨테이너를 지원하는 모든 공급자에 배포할 수 있습니다. 이에는 Kubernetes 또는 Docker를 실행하는 클라우드 공급자와 같은 컨테이너 오케스트라가 포함되어 있습니다. 앱을 컨테이너화하는 최고의 관행을 위해 Docker의 공식 Next.js 및 <a href="https://docs.docker.com/guides/reactjs">React.js</a> 가이드를 참조하세요.</p>
<p>Docker 배포는 다음 기능을 지원합니다. 귀하의 인프라를 구성하는 방법을 알아보세요. <a href="#/docs/app/guides/self-hosting">↗ configure them</a></p>
<blockquote>
<p>개발의 노트</p>
<p>Docker는 생산 배포에 탁월하지만, Mac 및 Windows에서 개발하는 동안 Docker 대신 로컬 개발 (<code>npm run dev</code>)을 사용하는 것이 좋습니다. 현지 개발을 최적화하는 데 대해 자세히 알아보세요. <a href="#/docs/app/guides/local-development">↗ Learn more about optimizing local development</a></p>
</blockquote>
<h3 id="templates-1">템플릿</h3>
<p>다음 예제는 Next.js 애플리케이션을 컨테이너화하기위한 모범 사례를 보여줍니다.</p>
<ul>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/with-docker">Docker Standalone Output</a> - <code>output: "standalone"</code>을 사용하여 Next.js 애플리케이션을 배포하여 필요한 실행 파일과 의존성으로 최소한의 생산-ready Docker 이미지를 생성합니다.</li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/with-docker-export-output">Docker Export Output</a> - <code>output: "export"</code>을 사용하여 완벽한 정적 Next.js 애플리케이션을 배포하여 경량 컨테이너 또는 정적 호스팅 환경에서 제공 할 수 있는 최적화 된 HTML 파일을 생성합니다.</li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/with-docker-multi-env">Docker Multi-Environment</a> - 다른 환경 변수와 개발, staging, 생산 환경에 대한 별도의 Docker 구성을 관리합니다.</li>
</ul>
<p>또한, 호스팅 제공 업체는 다음을 배포하는 지침을 제공합니다.js:</p>
<ul>
<li><a href="https://github.com/nextjs/deploy-digitalocean">DigitalOcean</a></li>
<li><a href="https://github.com/nextjs/deploy-fly">Fly.io</a></li>
<li><a href="https://github.com/nextjs/deploy-google-cloud-run">Google Cloud Run</a></li>
<li><a href="https://github.com/nextjs/deploy-render">이름 *</a></li>
<li><a href="https://github.com/nextjs/deploy-sst">SST</a></li>
</ul>
<h2 id="static-export">Static export</h2>
<p>Next.js는 정적 사이트 또는 단일 페이지 애플리케이션 (SPA)로 시작을 가능하게하며, 나중에 서버가 필요한 기능을 사용하기 위해 업그레이드 할 수 있습니다. <a href="#/docs/app/guides/single-page-applications">↗ Single-Page Application (SPA)</a></p>
<p>Next.js는 정적 내보내기을 지원하므로 HTML/CSS/JS 정적 자산을 제공 할 수 있는 웹 서버에서 배포 및 호스팅 할 수 있습니다. 이 도구는 AWS S3, Nginx 또는 Apache와 같은 도구가 포함되어 있습니다. <a href="#/docs/app/guides/static-exports">↗ static exports</a></p>
<p>정적 내보내기으로 실행하면 다음을 지원하지 않습니다.js는 서버가 필요로하는 기능. 자세히 알아보기. <a href="#/docs/app/guides/static-exports">↗ static export</a> <a href="#/docs/app/guides/static-exports#unsupported-features">↗ 더 알아보기</a></p>
<h3 id="templates-2">템플릿</h3>
<ul>
<li><a href="https://github.com/nextjs/deploy-github-pages">GitHub Pages</a></li>
</ul>
<h2 id="adapters">어댑터</h2>
<p>Next.js는 다른 플랫폼에서 인프라 기능을 지원하도록 조정할 수 있습니다. <a href="#/docs/app/api-reference/config/next-config-js/adapterPath">Deployment Adapter API</a>는 Next.js 애플리케이션이 내장되어 배포되는 방법을 사용자 정의 할 수 있습니다.</p>
<h3 id="verified-adapters">검증된 어댑터</h3>
<p>인증된 어댑터는 오픈 소스이며, 전체 Next.js 호환성 테스트 제품군을 실행하고 Next.js GitHub 조직에서 호스팅됩니다. Next.js 팀은 주요 출시 전에 이러한 플랫폼과 테스트를 조정합니다. 각 어댑터에 대한 공개적으로 눈에 보이는 테스트 결과가 곧 출시됩니다. 검증된 어댑터에 대해 자세히 알아보세요. <a href="#/docs/app/api-reference/adapters/testing-adapters">↗ Next.js compatibility test suite</a> <a href="https://github.com/nextjs">↗ Next.js GitHub organization</a> <a href="#/docs/app/guides/deploying-to-platforms#verified-adapters">↗ Learn more about verified adapters</a></p>
<ul>
<li><a href="https://vercel.com/docs/frameworks/full-stack/nextjs">Vercel</a></li>
<li><a href="https://bun.com/docs/guides/ecosystem/nextjs">Bun</a></li>
</ul>
<p>Cloudflare 및 Netlify는 어댑터 API에 내장 된 검증 된 어댑터에서 작동합니다. 그러니 그 동안, 그들은 다음을 제공합니다.js 통합 (아래 참조).</p>
<h3 id="other-platforms">다른 플랫폼</h3>
<p>다음 플랫폼은 다음의 자체를 제공합니다.js 통합. 이 공개 어댑터 API에 내장되지 않고 Next.js 팀에 의해 확인되지 않습니다. 그래서 기능 지원 및 호환성이 다를 수 있습니다. 각 공급자의 문서에 대한 자세한 내용은: <a href="#/docs/app/api-reference/config/next-config-js/adapterPath">↗ Adapter API</a></p>
<ul>
<li><a href="https://appwrite.io/docs/products/sites/quick-start/nextjs">Appwrite Sites</a></li>
<li><a href="https://docs.amplify.aws/nextjs/start/quickstart/nextjs-app-router-client-components">AWS Amplify 호스팅</a></li>
<li><a href="https://developers.cloudflare.com/workers/frameworks/framework-guides/nextjs">Cloudflare</a></li>
<li><a href="https://docs.deno.com/examples/next_tutorial">Deno Deploy</a></li>
<li><a href="https://firebase.google.com/docs/app-hosting/get-started">Firebase App Hosting</a></li>
<li><a href="https://docs.netlify.com/frameworks/next-js/overview/#next-js-support-on-netlify">Netlify</a></li>
</ul>
<p>다음의 경우.js 기능에는 특정 플랫폼 기능이 필요합니다. 플랫폼에 배포하십시오. <a href="#/docs/app/guides/deploying-to-platforms">↗ Deploying to Platforms</a></p>
`,
  en: `<p>Next.js can be deployed as a Node.js server, Docker container, static export, or adapted to run on different platforms.</p>
<table>
<thead>
<tr>
<th>Deployment Option</th>
<th>Feature Support</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/pages/getting-started/deploying#nodejs-server">Node.js server</a></td>
<td>All</td>
</tr>
<tr>
<td><a href="#/docs/pages/getting-started/deploying#docker">Docker container</a></td>
<td>All</td>
</tr>
<tr>
<td><a href="#/docs/pages/getting-started/deploying#static-export">Static export</a></td>
<td>Limited</td>
</tr>
<tr>
<td><a href="#/docs/pages/getting-started/deploying#adapters">Adapters</a></td>
<td>Varies (<a href="#/docs/pages/getting-started/deploying#verified-adapters">verified</a> adapters run the test suite)</td>
</tr>
</tbody></table>
<h2 id="nodejs-server">Node.js server</h2>
<p>Next.js can be deployed to any provider that supports Node.js. Ensure your <code>package.json</code> has the <code>"build"</code> and <code>"start"</code> scripts:</p>
<pre data-lang='json title="package.json"'><code>{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  }
}</code></pre>
<p>Then, run <code>npm run build</code> to <a href="#/docs/app/guides/building">build your application</a> and <code>npm run start</code> to start the Node.js server. This server supports all Next.js features. If needed, you can also eject to a <a href="#/docs/app/guides/custom-server">custom server</a>.</p>
<p>Node.js deployments support all Next.js features. Learn how to <a href="#/docs/app/guides/self-hosting">configure them</a> for your infrastructure.</p>
<h3 id="templates">Templates</h3>
<ul>
<li><a href="https://github.com/nextjs/deploy-flightcontrol">Flightcontrol</a></li>
<li><a href="https://github.com/nextjs/deploy-railway">Railway</a></li>
<li><a href="https://github.com/nextjs/deploy-replit">Replit</a></li>
<li><a href="https://github.com/hostinger/deploy-nextjs">Hostinger</a></li>
</ul>
<h2 id="docker">Docker</h2>
<p>Next.js can be deployed to any provider that supports <a href="https://www.docker.com/">Docker</a> containers. This includes container orchestrators like Kubernetes or a cloud provider that runs Docker. For best practices on containerizing your app, refer to Docker's official <a href="https://docs.docker.com/guides/nextjs">Next.js</a> and <a href="https://docs.docker.com/guides/reactjs">React.js</a> guides.</p>
<p>Docker deployments support all Next.js features. Learn how to <a href="#/docs/app/guides/self-hosting">configure them</a> for your infrastructure.</p>
<blockquote>
<p><strong>Note for development:</strong></p>
<p>While Docker is excellent for production deployments, consider using local development (<code>npm run dev</code>) instead of Docker during development on Mac and Windows for better performance. <a href="#/docs/app/guides/local-development">Learn more about optimizing local development</a>.</p>
</blockquote>
<h3 id="templates-1">Templates</h3>
<p>The following examples demonstrate best practices for containerizing Next.js applications:</p>
<ul>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/with-docker">Docker Standalone Output</a> - Deploy a Next.js application using <code>output: "standalone"</code> to generate a minimal, production-ready Docker image with only the required runtime files and dependencies.</li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/with-docker-export-output">Docker Export Output</a> - Deploy a fully static Next.js application using <code>output: "export"</code> to generate optimized HTML files that can be served from a lightweight container or any static hosting environment.</li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/with-docker-multi-env">Docker Multi-Environment</a> - Manage separate Docker configurations for development, staging, and production environments with different environment variables.</li>
</ul>
<p>Additionally, hosting providers offer guidance on deploying Next.js:</p>
<ul>
<li><a href="https://github.com/nextjs/deploy-digitalocean">DigitalOcean</a></li>
<li><a href="https://github.com/nextjs/deploy-fly">Fly.io</a></li>
<li><a href="https://github.com/nextjs/deploy-google-cloud-run">Google Cloud Run</a></li>
<li><a href="https://github.com/nextjs/deploy-render">Render</a></li>
<li><a href="https://github.com/nextjs/deploy-sst">SST</a></li>
</ul>
<h2 id="static-export">Static export</h2>
<p>Next.js enables starting as a static site or <a href="#/docs/app/guides/single-page-applications">Single-Page Application (SPA)</a>, then later optionally upgrading to use features that require a server.</p>
<p>Since Next.js supports <a href="#/docs/app/guides/static-exports">static exports</a>, it can be deployed and hosted on any web server that can serve HTML/CSS/JS static assets. This includes tools like AWS S3, Nginx, or Apache.</p>
<p>Running as a <a href="#/docs/app/guides/static-exports">static export</a> <strong>does not</strong> support Next.js features that require a server. <a href="#/docs/app/guides/static-exports#unsupported-features">Learn more</a>.</p>
<h3 id="templates-2">Templates</h3>
<ul>
<li><a href="https://github.com/nextjs/deploy-github-pages">GitHub Pages</a></li>
</ul>
<h2 id="adapters">Adapters</h2>
<p>Next.js can be adapted to run on different platforms to support their infrastructure capabilities. The <a href="#/docs/app/api-reference/config/next-config-js/adapterPath">Deployment Adapter API</a> lets platforms customize how Next.js applications are built and deployed.</p>
<h3 id="verified-adapters">Verified Adapters</h3>
<p>Verified adapters are open source, run the full <a href="#/docs/app/api-reference/adapters/testing-adapters">Next.js compatibility test suite</a>, and are hosted under the <a href="https://github.com/nextjs">Next.js GitHub organization</a>. The Next.js team coordinates testing with these platforms before major releases. Publicly visible test results for each adapter are coming soon. <a href="#/docs/app/guides/deploying-to-platforms#verified-adapters">Learn more about verified adapters</a>.</p>
<ul>
<li><a href="https://vercel.com/docs/frameworks/full-stack/nextjs">Vercel</a></li>
<li><a href="https://bun.com/docs/guides/ecosystem/nextjs">Bun</a></li>
</ul>
<p>Cloudflare and Netlify are working on verified adapters built on the Adapter API. In the meantime, they offer their own Next.js integrations (see below).</p>
<h3 id="other-platforms">Other Platforms</h3>
<p>The following platforms offer their own Next.js integrations. These are not built on the public <a href="#/docs/app/api-reference/config/next-config-js/adapterPath">Adapter API</a> and are not verified by the Next.js team, so feature support and compatibility may vary. Refer to each provider's documentation for details:</p>
<ul>
<li><a href="https://appwrite.io/docs/products/sites/quick-start/nextjs">Appwrite Sites</a></li>
<li><a href="https://docs.amplify.aws/nextjs/start/quickstart/nextjs-app-router-client-components">AWS Amplify Hosting</a></li>
<li><a href="https://developers.cloudflare.com/workers/frameworks/framework-guides/nextjs">Cloudflare</a></li>
<li><a href="https://docs.deno.com/examples/next_tutorial">Deno Deploy</a></li>
<li><a href="https://firebase.google.com/docs/app-hosting/get-started">Firebase App Hosting</a></li>
<li><a href="https://docs.netlify.com/frameworks/next-js/overview/#next-js-support-on-netlify">Netlify</a></li>
</ul>
<p>For details on which Next.js features require specific platform capabilities, see <a href="#/docs/app/guides/deploying-to-platforms">Deploying to Platforms</a>.</p>
`
})
