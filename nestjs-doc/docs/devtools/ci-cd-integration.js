registerDocument("/devtools/ci-cd-integration", {
  ko: `<blockquote>
<p><strong>Hint</strong> 이 장은 Nest Framework와 Nest <a href="https://devtools.nestjs.com">Devtools</a> 통합을 다룹니다. Devtools 애플리케이션을 찾고 있다면 Devtools 웹 사이트를 방문하십시오. CI/CD 통합은 기업 계획에 사용할 수 있습니다.</p>
</blockquote>
<p>로컬 사용은 당신이 그것을 구축으로 애플리케이션을 탐구에 대 한 좋은, 하지만 실제 payoff는 Devtools가 배달 파이프라인의 일부가 될 때 온다. CI/CD 통합은 모든 빌드에서 애플리케이션의 그래프의 스냅샷을 게시합니다. 건축이 진화하는 방식의 실행 역사를 얻을, 더 중요하게, 모든 풀 요청에 대한 자동 보고서는 정확히 무슨 변화 구조적으로 보여줍니다. 재공장을 쌓는 것은 아무 것도 끊지 않고 그것을 알지 못했습니다.</p>
<p>왜 팀은 선적하기 전에 건축 편류를 잡기 위하여 CI/CD 통합에 의존합니다:</p>
<figure>

</figure>
<h2 id="publishing-graphs">출판 그래프</h2>
<p>먼저, 애플리케이션의 bootstrap 파일 (<code>main.ts</code>)를 와이어로 <code>GraphPublisher</code> 클래스를 사용하려면 <code>@nestjs/devtools-integration</code>에서 내보내기 (지금 설치하지 않은 경우 Devtools 개요 참조 참조) : <a href="#/devtools/overview">↗ Devtools overview</a></p>
<pre data-lang="typescript"><code>async function bootstrap() {
  const shouldPublishGraph = process.env.PUBLISH_GRAPH === 'true';

  const app = await NestFactory.create(AppModule, {
    snapshot: true,
    preview: shouldPublishGraph,
  });

  if (shouldPublishGraph) {
    await app.init();

    const publishOptions = { ... } // NOTE: this options object will vary depending on the CI/CD provider you're using
    const graphPublisher = new GraphPublisher(app);
    await graphPublisher.publish(publishOptions);

    await app.close();
  } else {
    await app.listen(3000);
  }
}</code></pre>
<p><code>GraphPublisher</code>은 중앙화된 레지스트리에 일관되게 된 그래프를 밀어줍니다. <code>PUBLISH_GRAPH</code>는 CI/CD 게시를 구분하는 사용자 정의 환경 변수는 일반 애플리케이션 부트 스트랩에서 실행됩니다. <code>preview</code>를 <code>true</code>에 설정하면 <code>preview</code> 모드의 애플리케이션을 부팅합니다. 이는 컨트롤러, 강화기 및 프로바이더가 실행되지 않는 구성 요소와 수명주기 후크를 의미합니다. 이것은 필요하지 않지만 CI가 빠르고 간단한 작업을 유지 (예를 들어 데이터베이스 연결이 필요하지 않음).</p>
<p><code>publishOptions</code>의 모양은 CI/CD 프로바이더에 달려 있습니다. 아래의 섹션은 가장 인기있는 것들을 커버합니다. 프로바이더가 목록으로 만들어진다면, 아래 필드는 모두 동일합니다. 그래서 분에 구성을 조정할 수 있습니다.</p>
<p>그래프가 성공적으로 게시되면 워크플로우 로그에서 출력을 볼 수 있습니다.</p>
<figure><img alt="CI/CD integration" loading="lazy" src="assets/devtools/graph-published-terminal.png"/></figure>
<p>모든 출판된 그래프는 프로젝트의 페이지에 새로운 항목으로 보여줍니다.</p>
<figure><img alt="CI/CD integration" loading="lazy" src="assets/devtools/project.png"/></figure>
<h2 id="reports">보고서</h2>
<p>Devtools는 매 빌드에 대한 보고서를 생성하고, 매칭 스냅 샷이 이미 레지스트리에 존재합니다. <code>master</code>과 <code>master</code>의 그래프에 대한 풀 요청을 열면 이미 출판 된 Devtools는 차이점을 감지하고 보고서를 자동으로 빌드합니다. 그렇지 않으면 아직 비교할 수 없습니다.</p>
<p>프로젝트 페이지에 대한 보고서를 찾으십시오 (단체 참조). <a href="https://devtools.nestjs.com/organizations">↗ organizations</a></p>
<figure><img alt="CI/CD integration" loading="lazy" src="assets/devtools/report.png"/></figure>
<p>Devtools는 실제로 그 유지를 적립하는 곳입니다. 코드 검토를 슬립 변경을 잡습니다. 누군가가 조용히 깊이 배열 된 프로바이더의 범위를 변경합니다. 그것은 diff에 놓고, 보고에서 놓칠 수 없는 것. endpoint에서 경비를 제거하고 즉시 영향을받는 변화로 보여줍니다. 통합 또는 e2e 테스트가 그 경로에 포함되지 않았다면, 너무 늦었을 때까지 통지가되지 않을 수 있습니다. Devtools는 대신 검토 시간에 잡습니다.</p>
<p>같은 큰 코디베이스에 대 한 간다: 모듈 세계를 만들, 당신은 즉시 그래프에 착륙 얼마나 많은 새로운 가장자리를 볼, 일반적으로 뭔가 두 번째 보기 필요한 강한 신호.</p>
<p>보고서는 또한 당신의 풀 요청에 대한 링크에 큰 artifact입니다. "이 청구 모듈 만 접촉 할 수 있다는 것을 보증하는 대신," 당신은 변경 된 노드와 가장자리의 정확한 세트에 포인트 할 수 있습니다, 건축 청구를 몇 초에서 확인할 수 있는 무언가로 돌리.</p>
<h2 id="build-preview">미리보기</h2>
<p>모든 출판된 그래프를 재생할 수 있습니다: 미리 보기를 클릭하고 그 시점에서 정확히 볼 수 있습니다. 보고서가 사용할 때, 차이점은 그래프에서 직접 강조됩니다.</p>
<ul>
<li>추가된 요소를 나타내는 녹색 노드</li>
<li>light white nodes는 업데이트된 요소를 나타냅니다.</li>
<li>red 노드가 삭제 된 요소를 나타냅니다.</li>
</ul>
<p>다음은 다음과 같은 것 :</p>
<figure><img alt="CI/CD integration" loading="lazy" src="assets/devtools/nodes-selection.png"/></figure>
<p>반복 및 비교 그래프가 잘못 해결되지 않고, 변경 및 언제든 추측하지 않고, 문제 해결을 할 수 있습니다. 모든 풀 요청 (또는 모든 커밋)이 레지스트리에서 자신의 스냅 샷을 얻을 수 있도록 설정, 당신은 항상 따라 명확한 흔적을 가질 것이다. Devtools의 생각 버전 제어로 Nest가 애플리케이션을 조립하는 방법을 이해하고, 그냥 설명하는 대신 차이를 보여줄 수 있습니다.</p>
<h2 id="integrations-github-actions">통합 설명: GitHub Actions.</h2>
<p><code>.github/workflows</code>의 새로운 워크플로 파일을 만듭니다 (예를 들어, <code>publish-graph.yml</code>) 다음 내용으로:</p>
<pre data-lang="yaml"><code>name: Devtools

on:
  push:
    branches:
      - master
  pull_request:
    branches:
      - '*'

jobs:
  publish:
    if: github.actor != 'dependabot[bot]'
    name: Publish graph
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '22'
          cache: 'npm'
      - name: Install dependencies
        run: npm ci
      - name: Setup Environment (PR)
        if: \${{ github.event_name == 'pull_request' }}
        shell: bash
        run: |
          echo "COMMIT_SHA=\${{ github.event.pull_request.head.sha }}" &gt;&gt;\\\${GITHUB_ENV}
      - name: Setup Environment (Push)
        if: \${{ github.event_name == 'push' }}
        shell: bash
        run: |
          echo "COMMIT_SHA=\\\${GITHUB_SHA}" &gt;&gt; \\\${GITHUB_ENV}
      - name: Publish
        run: PUBLISH_GRAPH=true npm run start
        env:
          DEVTOOLS_API_KEY: CHANGE_THIS_TO_YOUR_API_KEY
          REPOSITORY_NAME: \${{ github.event.repository.name }}
          BRANCH_NAME: \${{ github.head_ref || github.ref_name }}
          TARGET_SHA: \${{ github.event.pull_request.base.sha }}</code></pre>
<blockquote>
<p>더 나은 보안을 위해, <code>DEVTOOLS_API_KEY</code>을 하드 코딩 대신 GitHub 비밀으로 저장합니다. 저장소에 대한 비밀을 생성하십시오. <a href="https://docs.github.com/en/actions/security-guides/encrypted-secrets#creating-encrypted-secrets-for-a-repository">↗ Creating secrets for a repository</a></p>
</blockquote>
<p>이 워크플로우는 모든 풀 요청에 따라 실행되며 <code>master</code>에 직접 푸시됩니다. 프로젝트의 요구에 적응; 하나의 요구 사항은 <code>GraphPublisher</code>가 의존하는 환경 변수를 제공하는 것입니다.</p>
<p>워크플로우가 실행되기 전에, 나머지 변수를 채우십시오: <code>DEVTOOLS_API_KEY</code>. API 키 페이지에 프로젝트에 대한 전용 API 키를 생성하십시오.</p>
<p>마지막으로 <code>main.ts</code>로 돌아가서 <code>publishOptions</code> 객체를 작성하면 먼저 빈번하게 남아 있습니다.</p>
<pre data-lang="typescript"><code>const publishOptions = {
  apiKey: process.env.DEVTOOLS_API_KEY,
  repository: process.env.REPOSITORY_NAME,
  owner: process.env.GITHUB_REPOSITORY_OWNER,
  sha: process.env.COMMIT_SHA,
  target: process.env.TARGET_SHA,
  trigger: process.env.GITHUB_BASE_REF ? 'pull' : 'push',
  branch: process.env.BRANCH_NAME,
};</code></pre>
<p>가장 부드러운 경험을 위해, 우리는 또한 "Integrate GitHub 앱"을 클릭하여 프로젝트에 GitHub 애플리케이션을 설치하는 것이 좋습니다. (아래 참조). 그것은 선택적이지만, 잘 가치가 있습니다.</p>
<figure><img alt="CI/CD integration" loading="lazy" src="assets/devtools/integrate-github-app.png"/></figure>
<p>앱이 설치되어, 미리 알림과 보고서 생성을 풀 요청 안에 볼 수 있습니다.</p>
<figure><img alt="CI/CD integration" loading="lazy" src="assets/devtools/actions-preview.png"/></figure>
<h2 id="integrations-gitlab-pipelines">통합 설명 : Gitlab Pipelines.</h2>
<p>다음 정의로 프로젝트 루트에서 <code>.gitlab-ci.yml</code> 파일을 만듭니다:</p>
<pre data-lang="yaml"><code>image: node:22

stages:
  - build

cache:
  key:
    files:
      - package-lock.json
  paths:
    - node_modules/

workflow:
  rules:
    - if: $CI_PIPELINE_SOURCE == "merge_request_event"
      when: always
    - if: $CI_COMMIT_BRANCH == "master" &amp;&amp; $CI_PIPELINE_SOURCE == "push"
      when: always
    - when: never

install_dependencies:
  stage: build
  script:
    - npm ci

publish_graph:
  stage: build
  needs:
    - install_dependencies
  script: npm run start
  variables:
    PUBLISH_GRAPH: 'true'
    DEVTOOLS_API_KEY: 'CHANGE_THIS_TO_YOUR_API_KEY'</code></pre>
<blockquote>
<p><strong>Hint</strong> As with GitHub, 대신 CI/CD 비밀으로 <code>DEVTOOLS_API_KEY</code>을 저장하는 것이 좋습니다.</p>
</blockquote>
<p>이 파이프라인은 모든 합병 요청에 실행하고 <code>master</code>에 직접 푸시. 프로젝트에 맞게 조정, 하지만 <code>GraphPublisher</code>가 항상 존재한다는 환경 변수를 확인합니다.</p>
<p>이 정의에서 하나의 변수는 실제 값이 필요합니다. <code>DEVTOOLS_API_KEY</code>. API 키 페이지에 프로젝트에 대한 전용 API 키를 생성.</p>
<p>마지막으로 <code>main.ts</code>로 돌아가서 <code>publishOptions</code> 객체를 작성하면 먼저 빈번하게 남아 있습니다.</p>
<pre data-lang="typescript"><code>const publishOptions = {
  apiKey: process.env.DEVTOOLS_API_KEY,
  repository: process.env.CI_PROJECT_NAME,
  owner: process.env.CI_PROJECT_ROOT_NAMESPACE,
  sha: process.env.CI_COMMIT_SHA,
  target: process.env.CI_MERGE_REQUEST_DIFF_BASE_SHA,
  trigger: process.env.CI_MERGE_REQUEST_DIFF_BASE_SHA ? 'pull' : 'push',
  branch:
    process.env.CI_COMMIT_BRANCH ??
    process.env.CI_MERGE_REQUEST_SOURCE_BRANCH_NAME,
};</code></pre>
<h2 id="other-cicd-tools">다른 CI/CD 도구</h2>
<p>통합은 GitHub 또는 GitLab에 의존하지 않습니다. 모든 <code>GraphPublisher</code>은 현재 빌드를 설명하는 값의 손이 충실합니다 (분기점이 무엇인지, 어떤 트리거), 그래서 <a href="https://bitbucket.org/product/features/pipelines">Bitbucket Pipelines</a>, <a href="https://circleci.com/">CircleCI</a> 등을 포함한 모든 프로바이더와 함께 작동합니다.</p>
<p>여기에 전체 <code>publishOptions</code> 모양이며 각 필드가 나타내는 것은, 그래서 당신은 어떤 파이프라인을 와이어 할 수 있습니다.</p>
<pre data-lang="typescript"><code>const publishOptions = {
  apiKey: process.env.DEVTOOLS_API_KEY, // This is your Nest Devtools API key
  repository: '?', // This is your repository name, for example, "my-api-repository"
  owner: '?', // This is your organization/team name, for example, "nestjs" OR in case of personal projects - your username
  sha: '?', // This represents the "current" commit SHA that triggered the workflow/pipeline
  target: '?', // This represents the "target" commit SHA (e.g., the last commit SHA of the "master" branch)
  // New build will be compared to the "target" build to generate a report
  // NOTE: Some CI/CD tools don't provide you with this information so instead, you can use the "targetBranch" property.
  // NOTE: In this case, the "target" commit SHA will be automatically resolved to the last commit SHA of the "targetBranch" stored in the database.
  // targetBranch: "master",
  trigger: isPr ? 'pull' : 'push', // Depending on whether the pipeline is triggered by a pull request or a regular push commit, you should set "pull" or "push"
  branch: '?', // This is the current branch name, for example, "develop" OR "feat/my-new-feature"
};</code></pre>
<p>이러한 값의 대부분은 CI/CD 프로바이더의 내장 환경 변수에서 사용할 수 있습니다. CircleCI 내장 환경 변수와 Bitbucket 변수와 secrets references를 시작점으로 참조하세요. <a href="https://circleci.com/docs/variables/#built-in-environment-variables">↗ CircleCI built-in environment variables</a> <a href="https://support.atlassian.com/bitbucket-cloud/docs/variables-and-secrets/">↗ Bitbucket variables and secrets</a></p>
<p>파이프라인 방아쇠를 위해, 우리는 뒤에 오는 체제를 추천합니다:</p>
<ul>
<li><code>push</code>: 배포 환경을 나타내는 분만, 예를 들어, <code>master</code>, <code>main</code>, <code>staging</code>, <code>production</code>.</li>
<li><code>pull request</code>: 항상, 또는 적어도 대상 지점이 배포 환경 (위 참조) 때.</li>
</ul>
<p>이 조합은 <code>master</code>의 모든 배치 가능한 상태의 스냅 샷으로 기록 된 것을 유지하면서 여전히 모든 Pull 요청에 대한 보고서를 생성하는 동안. 즉, 쌍은 첫 번째 장소에서 유용한 보고서를 만드는 것입니다.</p>
`,
  en: `<blockquote>
<p><strong>Hint</strong> This chapter covers the Nest Devtools integration with the Nest framework. If you are looking for the Devtools application, visit the <a href="https://devtools.nestjs.com">Devtools</a> website. CI/CD integration is available on the <strong><a href="https://devtools.nestjs.com/settings">Enterprise</a></strong> plan.</p>
</blockquote>
<p>Local usage is great for exploring your application as you build it, but the real payoff comes when Devtools becomes part of your delivery pipeline. CI/CD integration publishes a snapshot of your application's graph on every build. You get a running history of how your architecture evolves and, more importantly, an automatic report on every pull request that shows exactly what changed structurally. It's the difference between hoping a refactor didn't break anything and knowing it didn't.</p>
<p>See why teams rely on CI/CD integration to catch architectural drift before it ships:</p>
<figure>

</figure>
<h2 id="publishing-graphs">Publishing graphs</h2>
<p>First, wire up the application bootstrap file (<code>main.ts</code>) to use the <code>GraphPublisher</code> class, exported from <code>@nestjs/devtools-integration</code> (see the <a href="#/devtools/overview">Devtools overview</a> if you haven't installed it yet):</p>
<pre data-lang="typescript"><code>async function bootstrap() {
  const shouldPublishGraph = process.env.PUBLISH_GRAPH === 'true';

  const app = await NestFactory.create(AppModule, {
    snapshot: true,
    preview: shouldPublishGraph,
  });

  if (shouldPublishGraph) {
    await app.init();

    const publishOptions = { ... } // NOTE: this options object will vary depending on the CI/CD provider you're using
    const graphPublisher = new GraphPublisher(app);
    await graphPublisher.publish(publishOptions);

    await app.close();
  } else {
    await app.listen(3000);
  }
}</code></pre>
<p>Here, <code>GraphPublisher</code> pushes your serialized graph to the centralized registry. <code>PUBLISH_GRAPH</code> is a custom environment variable that distinguishes a CI/CD publish run from a regular application bootstrap. Setting <code>preview</code> to <code>true</code> bootstraps the application in preview mode, which means the constructors and lifecycle hooks of your controllers, enhancers, and providers don't execute. This isn't <strong>required</strong>, but it keeps CI runs fast and simple (no database connection needed, for example).</p>
<p>The shape of <code>publishOptions</code> depends on your CI/CD provider. The sections below cover the most popular ones. If your provider isn't listed, the underlying fields are the same everywhere, so you can adapt the configuration in minutes.</p>
<p>Once your graph publishes successfully, you'll see output like this in your workflow logs:</p>
<figure><img alt="CI/CD integration" loading="lazy" src="assets/devtools/graph-published-terminal.png"/></figure>
<p>Every published graph shows up as a new entry on the project's page:</p>
<figure><img alt="CI/CD integration" loading="lazy" src="assets/devtools/project.png"/></figure>
<h2 id="reports">Reports</h2>
<p>Devtools generates a report for every build, <strong>as long as</strong> a matching snapshot already exists in the registry. If you open a pull request against <code>master</code> and a graph for <code>master</code> was already published, Devtools detects the differences and builds a report automatically. Otherwise, there's nothing to compare against yet.</p>
<p>Find your reports on the project's page (see <a href="https://devtools.nestjs.com/organizations">organizations</a>).</p>
<figure><img alt="CI/CD integration" loading="lazy" src="assets/devtools/report.png"/></figure>
<p>This is where Devtools really earns its keep: catching changes that slip past code review. Say someone quietly changes the scope of a <strong>deeply nested provider</strong>. That's easy to miss in a diff, and impossible to miss in a report. Remove a guard from an endpoint, and it shows up as an affected change immediately. If integration or e2e tests didn't cover that route, you might not have noticed until it was too late. Devtools catches it at review time instead.</p>
<p>The same goes for <strong>large codebases</strong>: make a module global, and you immediately see how many new edges landed on the graph, usually a strong signal that something needs a second look.</p>
<p>Reports are also a great artifact to link in your pull request description. Instead of asking a reviewer to trust that "this only touches the billing module," you can point them at the exact set of nodes and edges that changed, turning an architectural claim into something they can verify in seconds.</p>
<h2 id="build-preview">Build preview</h2>
<p>You can replay every published graph: click <strong>Preview</strong> to see exactly how it looked at that point in time. When a report is available, differences are highlighted directly on the graph:</p>
<ul>
<li>green nodes represent added elements</li>
<li>light white nodes represent updated elements</li>
<li>red nodes represent deleted elements</li>
</ul>
<p>Here's what that looks like:</p>
<figure><img alt="CI/CD integration" loading="lazy" src="assets/devtools/nodes-selection.png"/></figure>
<p>Being able to rewind and compare graphs makes troubleshooting straightforward, with no more guessing what changed and when. Set things up so that every pull request (or even every commit) gets its own snapshot in the registry, and you'll always have a clear trail to follow. Think of Devtools as version control that understands how Nest assembles your application, and can <strong>show you</strong> the difference instead of just describing it.</p>
<h2 id="integrations-github-actions">Integrations: GitHub Actions</h2>
<p>Create a new workflow file in <code>.github/workflows</code> (for example, <code>publish-graph.yml</code>) with the following content:</p>
<pre data-lang="yaml"><code>name: Devtools

on:
  push:
    branches:
      - master
  pull_request:
    branches:
      - '*'

jobs:
  publish:
    if: github.actor != 'dependabot[bot]'
    name: Publish graph
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '22'
          cache: 'npm'
      - name: Install dependencies
        run: npm ci
      - name: Setup Environment (PR)
        if: \${{ github.event_name == 'pull_request' }}
        shell: bash
        run: |
          echo "COMMIT_SHA=\${{ github.event.pull_request.head.sha }}" &gt;&gt;\\\${GITHUB_ENV}
      - name: Setup Environment (Push)
        if: \${{ github.event_name == 'push' }}
        shell: bash
        run: |
          echo "COMMIT_SHA=\\\${GITHUB_SHA}" &gt;&gt; \\\${GITHUB_ENV}
      - name: Publish
        run: PUBLISH_GRAPH=true npm run start
        env:
          DEVTOOLS_API_KEY: CHANGE_THIS_TO_YOUR_API_KEY
          REPOSITORY_NAME: \${{ github.event.repository.name }}
          BRANCH_NAME: \${{ github.head_ref || github.ref_name }}
          TARGET_SHA: \${{ github.event.pull_request.base.sha }}</code></pre>
<blockquote>
<p><strong>Hint</strong> For better security, store <code>DEVTOOLS_API_KEY</code> as a GitHub secret instead of hardcoding it. See <a href="https://docs.github.com/en/actions/security-guides/encrypted-secrets#creating-encrypted-secrets-for-a-repository">Creating secrets for a repository</a>.</p>
</blockquote>
<p>This workflow runs on every pull request and on direct pushes to <code>master</code>. Adapt it to your project's needs; the one requirement is to provide the environment variables that <code>GraphPublisher</code> relies on.</p>
<p>Before the workflow can run, fill in the one remaining variable: <code>DEVTOOLS_API_KEY</code>. Generate a dedicated API key for your project on the <strong><a href="https://devtools.nestjs.com/settings/manage-api-keys">API keys page</a></strong>.</p>
<p>Finally, go back to <code>main.ts</code> and fill in the <code>publishOptions</code> object we left empty earlier:</p>
<pre data-lang="typescript"><code>const publishOptions = {
  apiKey: process.env.DEVTOOLS_API_KEY,
  repository: process.env.REPOSITORY_NAME,
  owner: process.env.GITHUB_REPOSITORY_OWNER,
  sha: process.env.COMMIT_SHA,
  target: process.env.TARGET_SHA,
  trigger: process.env.GITHUB_BASE_REF ? 'pull' : 'push',
  branch: process.env.BRANCH_NAME,
};</code></pre>
<p>For the smoothest experience, we also recommend installing the <strong>GitHub application</strong> for your project by clicking "Integrate GitHub app" (see below). It's optional, but well worth it.</p>
<figure><img alt="CI/CD integration" loading="lazy" src="assets/devtools/integrate-github-app.png"/></figure>
<p>With the app installed, you see the status of your preview and report generation right inside the pull request:</p>
<figure><img alt="CI/CD integration" loading="lazy" src="assets/devtools/actions-preview.png"/></figure>
<h2 id="integrations-gitlab-pipelines">Integrations: Gitlab Pipelines</h2>
<p>Create a <code>.gitlab-ci.yml</code> file in your project root with the following definition:</p>
<pre data-lang="yaml"><code>image: node:22

stages:
  - build

cache:
  key:
    files:
      - package-lock.json
  paths:
    - node_modules/

workflow:
  rules:
    - if: $CI_PIPELINE_SOURCE == "merge_request_event"
      when: always
    - if: $CI_COMMIT_BRANCH == "master" &amp;&amp; $CI_PIPELINE_SOURCE == "push"
      when: always
    - when: never

install_dependencies:
  stage: build
  script:
    - npm ci

publish_graph:
  stage: build
  needs:
    - install_dependencies
  script: npm run start
  variables:
    PUBLISH_GRAPH: 'true'
    DEVTOOLS_API_KEY: 'CHANGE_THIS_TO_YOUR_API_KEY'</code></pre>
<blockquote>
<p><strong>Hint</strong> As with GitHub, we recommend storing <code>DEVTOOLS_API_KEY</code> as a CI/CD secret instead of committing it.</p>
</blockquote>
<p>This pipeline runs on every merge request and on direct pushes to <code>master</code>. Adjust it to fit your project, but make sure the environment variables that <code>GraphPublisher</code> needs are always present.</p>
<p>One variable in this definition still needs a real value: <code>DEVTOOLS_API_KEY</code>. Generate a dedicated API key for your project on the <strong><a href="https://devtools.nestjs.com/settings/manage-api-keys">API keys page</a></strong>.</p>
<p>Finally, go back to <code>main.ts</code> and fill in the <code>publishOptions</code> object we left empty earlier:</p>
<pre data-lang="typescript"><code>const publishOptions = {
  apiKey: process.env.DEVTOOLS_API_KEY,
  repository: process.env.CI_PROJECT_NAME,
  owner: process.env.CI_PROJECT_ROOT_NAMESPACE,
  sha: process.env.CI_COMMIT_SHA,
  target: process.env.CI_MERGE_REQUEST_DIFF_BASE_SHA,
  trigger: process.env.CI_MERGE_REQUEST_DIFF_BASE_SHA ? 'pull' : 'push',
  branch:
    process.env.CI_COMMIT_BRANCH ??
    process.env.CI_MERGE_REQUEST_SOURCE_BRANCH_NAME,
};</code></pre>
<h2 id="other-cicd-tools">Other CI/CD tools</h2>
<p>The integration doesn't depend on GitHub or GitLab. All <code>GraphPublisher</code> needs is a handful of values that describe the current build (what triggered it, which commit, which branch), so it works with any provider, including <a href="https://bitbucket.org/product/features/pipelines">Bitbucket Pipelines</a>, <a href="https://circleci.com/">CircleCI</a>, and more.</p>
<p>Here's the full <code>publishOptions</code> shape and what each field represents, so you can wire up any pipeline:</p>
<pre data-lang="typescript"><code>const publishOptions = {
  apiKey: process.env.DEVTOOLS_API_KEY, // This is your Nest Devtools API key
  repository: '?', // This is your repository name, for example, "my-api-repository"
  owner: '?', // This is your organization/team name, for example, "nestjs" OR in case of personal projects - your username
  sha: '?', // This represents the "current" commit SHA that triggered the workflow/pipeline
  target: '?', // This represents the "target" commit SHA (e.g., the last commit SHA of the "master" branch)
  // New build will be compared to the "target" build to generate a report
  // NOTE: Some CI/CD tools don't provide you with this information so instead, you can use the "targetBranch" property.
  // NOTE: In this case, the "target" commit SHA will be automatically resolved to the last commit SHA of the "targetBranch" stored in the database.
  // targetBranch: "master",
  trigger: isPr ? 'pull' : 'push', // Depending on whether the pipeline is triggered by a pull request or a regular push commit, you should set "pull" or "push"
  branch: '?', // This is the current branch name, for example, "develop" OR "feat/my-new-feature"
};</code></pre>
<p>Most of these values are available in your CI/CD provider's built-in environment variables. See the <a href="https://circleci.com/docs/variables/#built-in-environment-variables">CircleCI built-in environment variables</a> and <a href="https://support.atlassian.com/bitbucket-cloud/docs/variables-and-secrets/">Bitbucket variables and secrets</a> references as a starting point.</p>
<p>For your pipeline triggers, we recommend the following setup:</p>
<ul>
<li><code>push</code>: only for branches that represent a deployment environment, e.g., <code>master</code>, <code>main</code>, <code>staging</code>, or <code>production</code>.</li>
<li><code>pull request</code>: always, or at least when the <strong>target branch</strong> is a deployment environment (see above).</li>
</ul>
<p>This combination keeps your registry populated with a snapshot of every deployable state of <code>master</code>, while still generating a report on every pull request that targets it. That pairing is what makes reports useful in the first place.</p>
`
})
