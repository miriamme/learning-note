registerDocument("/docs/pages/api-reference/adapters/testing-adapters", {
  ko: `<p>Next.js는 어댑터를 검증하는 테스트 하네스를 제공합니다. 배포를 위한 end-to-end 테스트를 실행합니다.</p>
<p>GitHub Actions 워크플로우</p>
<pre data-lang='yaml title=".github/workflows/test-e2e-deploy.yml"'><code>name: test-e2e-deploy

on:
  workflow_dispatch:
    inputs:
      nextjsRef:
        description: 'Next.js repo ref (branch/tag/SHA)'
        default: 'canary'
        type: string
  # schedule:
  #   - cron: '0 2 * * *'

jobs:
  build:
    name: Build Next.js + adapter
    runs-on: ubuntu-latest
    timeout-minutes: 30
    steps:
      - uses: actions/checkout@v4
        with:
          path: adapter

      - uses: actions/checkout@v4
        with:
          repository: vercel/next.js
          ref: \${{ inputs.nextjsRef || 'canary' }}
          path: nextjs
          fetch-depth: 25

      - uses: actions/setup-node@v4
        with: { node-version: '20' }

      - name: Setup pnpm
        run: npm i -g corepack@0.31 &amp;&amp; corepack enable

      - name: Install &amp; build Next.js
        working-directory: nextjs
        run: pnpm install &amp;&amp; pnpm build &amp;&amp; pnpm install

      - name: Install Playwright
        working-directory: nextjs
        run: pnpm playwright install --with-deps chromium

      - name: Build adapter
        working-directory: adapter
        run: pnpm install &amp;&amp; pnpm build

      - uses: actions/cache/save@v4
        with:
          path: |
            nextjs
            adapter
            ~/.cache/ms-playwright
          key: build-\${{ github.sha }}-\${{ github.run_id }}

  test:
    name: Tests (\${{ matrix.group }})
    needs: build
    runs-on: ubuntu-latest
    timeout-minutes: 60
    strategy:
      fail-fast: false
      matrix:
        group:
          [
            1/16,
            2/16,
            3/16,
            4/16,
            5/16,
            6/16,
            7/16,
            8/16,
            9/16,
            10/16,
            11/16,
            12/16,
            13/16,
            14/16,
            15/16,
            16/16,
          ]
    steps:
      - uses: actions/cache/restore@v4
        with:
          path: |
            nextjs
            adapter
            ~/.cache/ms-playwright
          key: build-\${{ github.sha }}-\${{ github.run_id }}

      - uses: actions/setup-node@v4
        with: { node-version: '20' }

      - name: Setup pnpm
        run: npm i -g corepack@0.31 &amp;&amp; corepack enable

      - name: Ensure Playwright browser
        working-directory: nextjs
        run: pnpm playwright install chromium

      - name: Make scripts executable
        run: chmod +x adapter/scripts/e2e-deploy.sh
          adapter/scripts/e2e-logs.sh
          adapter/scripts/e2e-cleanup.sh

      - name: Run deploy tests
        working-directory: nextjs
        env:
          NEXT_TEST_MODE: deploy
          NEXT_E2E_TEST_TIMEOUT: 240000
          NEXT_EXTERNAL_TESTS_FILTERS: test/deploy-tests-manifest.json
          ADAPTER_DIR: \${{ github.workspace }}/adapter
          IS_TURBOPACK_TEST: 1
          NEXT_TEST_JOB: 1
          NEXT_TELEMETRY_DISABLED: 1

          # Change these to your adapter's scripts
          # Keep as-is if the scripts are in the adapter repository \`scripts\` directory
          NEXT_TEST_DEPLOY_SCRIPT_PATH: \${{ github.workspace }}/adapter/scripts/e2e-deploy.sh
          NEXT_TEST_DEPLOY_LOGS_SCRIPT_PATH: \${{ github.workspace }}/adapter/scripts/e2e-logs.sh
          NEXT_TEST_CLEANUP_SCRIPT_PATH: \${{ github.workspace }}/adapter/scripts/e2e-cleanup.sh
        run: node run-tests.js --timings -g \${{ matrix.group }} -c 2 --type e2e

      - name: Save test results
        if: always()
        uses: actions/upload-artifact@v4
        with:
          name: adapter-test-results-\${{ strategy.job-index }}
          path: '**/*.results.json'
          retention-days: 1

  upload-results:
    name: Report results to nextjs.org
    needs: test
    if: always()
    runs-on: ubuntu-latest
    permissions:
      contents: read
      # Minting a GitHub OIDC token to authenticate the results upload.
      id-token: write
    steps:
      - uses: actions/checkout@v4
        with:
          repository: vercel/next.js
          ref: \${{ inputs.nextjsRef || 'canary' }}
          path: nextjs

      - uses: actions/setup-node@v4
        with: { node-version: '20' }

      - uses: actions/download-artifact@v4
        with:
          pattern: adapter-test-results-*
          path: adapter-test-results
          merge-multiple: true

      - name: Upload adapter test results
        working-directory: nextjs
        run: node scripts/upload-adapter-test-results.mjs --results-root ../adapter-test-results</code></pre>
<h2 id="reporting-results-to-nextjsorg">nextjs.org에 대한 보고서 결과</h2>
<p><code>upload-results</code> 위의 작업은 어댑터 테스트-results 엔드포인트에 결과를 보냅니다. 이는 공급자 매트릭스에 의해 어댑터 지원에 전원을 공급합니다. <a href="#/docs/app/api-reference/adapters/supported-providers">↗ 공급자별 어댑터 지원 현황</a></p>
<p>GitHub Actions OIDC 토큰과의 업로드 인증은 위의 <code>id-token: write</code> 권한이 필요합니다. 비밀은 발행되거나 저장되지 않습니다. 공급자 이름과 커밋 SHA는 토큰 주장에서 파생되며, 이는 결과가 저장소 및 워크플로에만 생성될 수 있음을 의미합니다.</p>
<p>나열된 얻기: 매트릭스는 <a href="https://nextjs.org/ecosystem-working-group">Ecosystem Working Group</a>의 어댑터에 열려 있습니다. 검증된 어댑터와 작업 그룹이 작동하는 방법을 위한 플랫폼에 배포합니다. 저장소 및 워크플로우는 그 과정의 일부로 등록됩니다. 다음 작업 흐름이 실행된 후 매트릭스에 결과를 표시합니다. 그 후 업로드가 <code>403 Forbidden</code>을 반환합니다. <a href="#/docs/app/guides/deploying-to-platforms">↗ Deploying to Platforms</a></p>
<p>테스트 하네스는 이러한 환경 변수를 찾습니다:</p>
<ul>
<li><code>NEXT_TEST_DEPLOY_SCRIPT_PATH</code>: 빌드 및 격리된 테스트 앱 배포를 실행할 수 있는 실행 경로</li>
<li><code>NEXT_TEST_DEPLOY_LOGS_SCRIPT_PATH</code>: 빌드 및 실행 로그를 반환하는 실행 가능한 경로</li>
<li><code>NEXT_TEST_CLEANUP_SCRIPT_PATH</code>: 테스트 실행 후 배포를 찢는 옵션 실행에 경로</li>
</ul>
<h2 id="custom-deploy-script-contract">Custom deploy 스크립트 컨트랙트</h2>
<p>배포 스크립트 <code>NEXT_TEST_DEPLOY_SCRIPT_PATH</code>은 Next.js 테스트 하네스에 의해 생성 된 격리 된 임시 애플리케이션에 <code>cwd</code> 세트로 실행됩니다.</p>
<p>배포 스크립트는이 계약을 따르는 것을:</p>
<ul>
<li>실패에 비제로 코드를 가진 출구.</li>
<li>배포 URL을 <code>stdout</code>로 인쇄합니다. 배포를 확인하는 데 사용됩니다. <code>stdout</code>에 다른 것을 작성하지 마십시오.</li>
<li><code>stderr</code> 또는 작업 디렉터리 내부 파일에 진단 출력을 작성합니다.</li>
</ul>
<p>배포 스크립트 및 로그 스크립트는 별도의 프로세스로 실행되므로, ID 또는 서버 로그를 빌드하고 싶은 모든 데이터는 작업 디렉터리 내부의 파일에 대해 persisted해야 합니다.</p>
<p>예제 배포 스크립트</p>
<pre data-lang='bash title="scripts/e2e-deploy.sh"'><code>#!/usr/bin/env bash
set -euo pipefail

# Install the adapter, build the app, and deploy or start it.
node -e "
const pkg=JSON.parse(require('fs').readFileSync('package.json','utf8'));
pkg.dependencies=pkg.dependencies||{};
pkg.dependencies['adapter']='file:\${ADAPTER_DIR}';
require('fs').writeFileSync('package.json',JSON.stringify(pkg,null,2));
" &gt;&amp;2

# Set the adapter path so that the app uses it.
export NEXT_ADAPTER_PATH="\${ADAPTER_DIR}/dist/index.js"

# Build the app
pnpm build

# Write any metadata needed later to files in the working directory.
BUILD_ID="$(cat .next/BUILD_ID)"
DEPLOYMENT_ID="my-adapter-local"
# If your adapter enables immutable static assets, set this to "1".
NEXT_SUPPORTS_IMMUTABLE_ASSETS="0"

{
  echo "BUILD_ID: $BUILD_ID"
  echo "DEPLOYMENT_ID: $DEPLOYMENT_ID"
  echo "NEXT_SUPPORTS_IMMUTABLE_ASSETS: $NEXT_SUPPORTS_IMMUTABLE_ASSETS"
} &gt;&gt; .adapter-build.log

# Start or deploy the app. Capture the URL at this point or make the script output the URL to stdout.
provider-cli-to-deploy

# Example URL output:
# echo "http://127.0.0.1:3000"</code></pre>
<h2 id="custom-logs-script-contract">Custom logs 스크립트 컨트랙트</h2>
<p>logs script <code>NEXT_TEST_DEPLOY_LOGS_SCRIPT_PATH</code>는 다음에 만든 격리된 임시 앱으로 <code>cwd</code>로 실행됩니다.js 테스트 하네스.</p>
<p>또한 <code>NEXT_TEST_DIR</code>과 <code>NEXT_TEST_DEPLOY_URL</code>를 환경변수로 수신합니다.</p>
<p>출력은 다음과 같이 줄을 포함해야 합니다:</p>
<ul>
<li><code>BUILD_ID:</code></li>
<li><code>DEPLOYMENT_ID:</code></li>
<li><code>NEXT_SUPPORTS_IMMUTABLE_ASSETS:</code></li>
</ul>
<p>그 마커가 끝난 후 로그 스크립트는 추가 빌드 또는 서버 로그를 출력할 수 있으므로 디버그 실패를 돕습니다.</p>
<pre data-lang='bash title="scripts/e2e-logs.sh"'><code>#!/usr/bin/env bash
set -euo pipefail

if [ -f ".adapter-build.log" ]; then
  cat ".adapter-build.log"
fi

if [ -f ".adapter-server.log" ]; then
  echo "=== .adapter-server.log ==="
  cat ".adapter-server.log"
fi</code></pre>
<p>한 패턴은 배포 스크립트 <code>.adapter-build.log</code> 및 <code>.adapter-server.log</code>를 작성하는 것입니다. 그런 파일을 다시 로그 스크립트가 있으므로 마구가 필요한 마커를 추출 할 수 있습니다. 이것은 하나의 옵션이며, 각 플랫폼은 로그를 얻는 다른 방법이 있습니다.</p>
<h2 id="custom-cleanup-script-contract">Custom Cleanup 스크립트 컨트랙트</h2>
<p>Cleanup 스크립트 <code>NEXT_TEST_CLEANUP_SCRIPT_PATH</code>는 Next.js 테스트 하네스에 의해 생성된 격리된 임시 앱으로 설정됩니다.</p>
<p>또한 <code>NEXT_TEST_DIR</code>과 <code>NEXT_TEST_DEPLOY_URL</code>를 환경변수로 수신합니다.</p>
<p>클린업 스크립트는 배포 스크립트에 의해 생성 된 모든 리소스를 청소하는 데 사용할 수 있습니다. 그것은 테스트가 완료 된 후 실행됩니다.</p>
`,
  en: `<p>Next.js provides a test harness for validating adapters. Running the end-to-end tests for deployment.</p>
<p>Example GitHub Actions workflow:</p>
<pre data-lang='yaml title=".github/workflows/test-e2e-deploy.yml"'><code>name: test-e2e-deploy

on:
  workflow_dispatch:
    inputs:
      nextjsRef:
        description: 'Next.js repo ref (branch/tag/SHA)'
        default: 'canary'
        type: string
  # schedule:
  #   - cron: '0 2 * * *'

jobs:
  build:
    name: Build Next.js + adapter
    runs-on: ubuntu-latest
    timeout-minutes: 30
    steps:
      - uses: actions/checkout@v4
        with:
          path: adapter

      - uses: actions/checkout@v4
        with:
          repository: vercel/next.js
          ref: \${{ inputs.nextjsRef || 'canary' }}
          path: nextjs
          fetch-depth: 25

      - uses: actions/setup-node@v4
        with: { node-version: '20' }

      - name: Setup pnpm
        run: npm i -g corepack@0.31 &amp;&amp; corepack enable

      - name: Install &amp; build Next.js
        working-directory: nextjs
        run: pnpm install &amp;&amp; pnpm build &amp;&amp; pnpm install

      - name: Install Playwright
        working-directory: nextjs
        run: pnpm playwright install --with-deps chromium

      - name: Build adapter
        working-directory: adapter
        run: pnpm install &amp;&amp; pnpm build

      - uses: actions/cache/save@v4
        with:
          path: |
            nextjs
            adapter
            ~/.cache/ms-playwright
          key: build-\${{ github.sha }}-\${{ github.run_id }}

  test:
    name: Tests (\${{ matrix.group }})
    needs: build
    runs-on: ubuntu-latest
    timeout-minutes: 60
    strategy:
      fail-fast: false
      matrix:
        group:
          [
            1/16,
            2/16,
            3/16,
            4/16,
            5/16,
            6/16,
            7/16,
            8/16,
            9/16,
            10/16,
            11/16,
            12/16,
            13/16,
            14/16,
            15/16,
            16/16,
          ]
    steps:
      - uses: actions/cache/restore@v4
        with:
          path: |
            nextjs
            adapter
            ~/.cache/ms-playwright
          key: build-\${{ github.sha }}-\${{ github.run_id }}

      - uses: actions/setup-node@v4
        with: { node-version: '20' }

      - name: Setup pnpm
        run: npm i -g corepack@0.31 &amp;&amp; corepack enable

      - name: Ensure Playwright browser
        working-directory: nextjs
        run: pnpm playwright install chromium

      - name: Make scripts executable
        run: chmod +x adapter/scripts/e2e-deploy.sh
          adapter/scripts/e2e-logs.sh
          adapter/scripts/e2e-cleanup.sh

      - name: Run deploy tests
        working-directory: nextjs
        env:
          NEXT_TEST_MODE: deploy
          NEXT_E2E_TEST_TIMEOUT: 240000
          NEXT_EXTERNAL_TESTS_FILTERS: test/deploy-tests-manifest.json
          ADAPTER_DIR: \${{ github.workspace }}/adapter
          IS_TURBOPACK_TEST: 1
          NEXT_TEST_JOB: 1
          NEXT_TELEMETRY_DISABLED: 1

          # Change these to your adapter's scripts
          # Keep as-is if the scripts are in the adapter repository \`scripts\` directory
          NEXT_TEST_DEPLOY_SCRIPT_PATH: \${{ github.workspace }}/adapter/scripts/e2e-deploy.sh
          NEXT_TEST_DEPLOY_LOGS_SCRIPT_PATH: \${{ github.workspace }}/adapter/scripts/e2e-logs.sh
          NEXT_TEST_CLEANUP_SCRIPT_PATH: \${{ github.workspace }}/adapter/scripts/e2e-cleanup.sh
        run: node run-tests.js --timings -g \${{ matrix.group }} -c 2 --type e2e

      - name: Save test results
        if: always()
        uses: actions/upload-artifact@v4
        with:
          name: adapter-test-results-\${{ strategy.job-index }}
          path: '**/*.results.json'
          retention-days: 1

  upload-results:
    name: Report results to nextjs.org
    needs: test
    if: always()
    runs-on: ubuntu-latest
    permissions:
      contents: read
      # Minting a GitHub OIDC token to authenticate the results upload.
      id-token: write
    steps:
      - uses: actions/checkout@v4
        with:
          repository: vercel/next.js
          ref: \${{ inputs.nextjsRef || 'canary' }}
          path: nextjs

      - uses: actions/setup-node@v4
        with: { node-version: '20' }

      - uses: actions/download-artifact@v4
        with:
          pattern: adapter-test-results-*
          path: adapter-test-results
          merge-multiple: true

      - name: Upload adapter test results
        working-directory: nextjs
        run: node scripts/upload-adapter-test-results.mjs --results-root ../adapter-test-results</code></pre>
<h2 id="reporting-results-to-nextjsorg">Reporting results to nextjs.org</h2>
<p>The <code>upload-results</code> job above sends your results to the adapter test-results endpoint, which powers the <a href="#/docs/app/api-reference/adapters/supported-providers">Adapter Support by Provider</a> matrix.</p>
<p>The upload authenticates with a GitHub Actions OIDC token, so it needs the <code>id-token: write</code> permission shown above. No secret is issued or stored: the provider name and commit SHA are derived from the token claims, which means results can only be attributed to the repository and workflow that produced them.</p>
<p><strong>Getting listed:</strong> the matrix is open to adapters in the <a href="https://nextjs.org/ecosystem-working-group">Ecosystem Working Group</a>. See <a href="#/docs/app/guides/deploying-to-platforms">Deploying to Platforms</a> for how verified adapters and the working group operate. Your repository and workflow are registered as part of that process. Your results appear on the matrix after your next workflow run. Until then the upload returns <code>403 Forbidden</code>.</p>
<p>The test harness looks for these environment variables:</p>
<ul>
<li><code>NEXT_TEST_DEPLOY_SCRIPT_PATH</code>: Path to the executable that builds and deploys the isolated test app</li>
<li><code>NEXT_TEST_DEPLOY_LOGS_SCRIPT_PATH</code>: Path to the executable that returns build and runtime logs for that deployment</li>
<li><code>NEXT_TEST_CLEANUP_SCRIPT_PATH</code>: Path to the optional executable that tears the deployment down after the test run</li>
</ul>
<h2 id="custom-deploy-script-contract">Custom deploy script contract</h2>
<p>The deploy script <code>NEXT_TEST_DEPLOY_SCRIPT_PATH</code> is executed with <code>cwd</code> set to the isolated temporary app created by the Next.js test harness.</p>
<p>The deploy script must follow this contract:</p>
<ul>
<li>Exit with a non-zero code on failure.</li>
<li>Print the deployment URL to <code>stdout</code>. This will be used to verify the deployment. Avoid writing anything else to <code>stdout</code>.</li>
<li>Write diagnostic output to <code>stderr</code> or to files inside the working directory.</li>
</ul>
<p>Because the deploy script and logs script run as separate processes, any data you want to use later, such as build IDs or server logs, should be persisted to files inside the working directory.</p>
<p>Example deploy script:</p>
<pre data-lang='bash title="scripts/e2e-deploy.sh"'><code>#!/usr/bin/env bash
set -euo pipefail

# Install the adapter, build the app, and deploy or start it.
node -e "
const pkg=JSON.parse(require('fs').readFileSync('package.json','utf8'));
pkg.dependencies=pkg.dependencies||{};
pkg.dependencies['adapter']='file:\${ADAPTER_DIR}';
require('fs').writeFileSync('package.json',JSON.stringify(pkg,null,2));
" &gt;&amp;2

# Set the adapter path so that the app uses it.
export NEXT_ADAPTER_PATH="\${ADAPTER_DIR}/dist/index.js"

# Build the app
pnpm build

# Write any metadata needed later to files in the working directory.
BUILD_ID="$(cat .next/BUILD_ID)"
DEPLOYMENT_ID="my-adapter-local"
# If your adapter enables immutable static assets, set this to "1".
NEXT_SUPPORTS_IMMUTABLE_ASSETS="0"

{
  echo "BUILD_ID: $BUILD_ID"
  echo "DEPLOYMENT_ID: $DEPLOYMENT_ID"
  echo "NEXT_SUPPORTS_IMMUTABLE_ASSETS: $NEXT_SUPPORTS_IMMUTABLE_ASSETS"
} &gt;&gt; .adapter-build.log

# Start or deploy the app. Capture the URL at this point or make the script output the URL to stdout.
provider-cli-to-deploy

# Example URL output:
# echo "http://127.0.0.1:3000"</code></pre>
<h2 id="custom-logs-script-contract">Custom logs script contract</h2>
<p>The logs script <code>NEXT_TEST_DEPLOY_LOGS_SCRIPT_PATH</code> is executed with <code>cwd</code> set to the isolated temporary app created by the Next.js test harness.</p>
<p>Additionally it receives <code>NEXT_TEST_DIR</code> and <code>NEXT_TEST_DEPLOY_URL</code> as environment variables.</p>
<p>Its output must include lines starting with:</p>
<ul>
<li><code>BUILD_ID:</code></li>
<li><code>DEPLOYMENT_ID:</code></li>
<li><code>NEXT_SUPPORTS_IMMUTABLE_ASSETS:</code></li>
</ul>
<p>After those markers, the logs script can print any additional build or server logs that would help debug failures.</p>
<pre data-lang='bash title="scripts/e2e-logs.sh"'><code>#!/usr/bin/env bash
set -euo pipefail

if [ -f ".adapter-build.log" ]; then
  cat ".adapter-build.log"
fi

if [ -f ".adapter-server.log" ]; then
  echo "=== .adapter-server.log ==="
  cat ".adapter-server.log"
fi</code></pre>
<p>One pattern is to have the deploy script write <code>.adapter-build.log</code> and <code>.adapter-server.log</code>, then have the logs script replay those files so the harness can extract the required markers. This is one option, each platform has different ways to get the logs.</p>
<h2 id="custom-cleanup-script-contract">Custom cleanup script contract</h2>
<p>The cleanup script <code>NEXT_TEST_CLEANUP_SCRIPT_PATH</code> is executed with <code>cwd</code> set to the isolated temporary app created by the Next.js test harness.</p>
<p>Additionally it receives <code>NEXT_TEST_DIR</code> and <code>NEXT_TEST_DEPLOY_URL</code> as environment variables.</p>
<p>The cleanup script can be used to clean up any resources created by the deploy script. It runs after the tests have completed.</p>
`
})
