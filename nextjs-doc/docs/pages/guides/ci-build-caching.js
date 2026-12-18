registerDocument("/docs/pages/guides/ci-build-caching", {
  ko: `<p>빌드 성능을 향상하려면 Next.js는 빌드 사이에 공유되는 <code>.next/cache</code>에 캐시를 저장합니다.</p>
<p>연속 통합 (CI) 환경에서이 캐시를 활용하려면 CI 워크플로우가 빌드간에 캐시를 올바르게 인식하도록 구성해야 합니다.</p>
<blockquote>
<p>CI가 빌드 사이에 persist <code>.next/cache</code>에 구성되지 않으면 Cache 감지 오류가 없습니다. <a href="https://nextjs.org/docs/messages/no-cache">↗ No Cache Detected</a></p>
</blockquote>
<p>다음은 일반적인 CI 공급자를 위한 몇몇 예 시렁 윤곽입니다:</p>
<h2 id="vercel">Vercel</h2>
<p>Next.js 캐싱은 자동으로 당신을 위해 구성됩니다. 귀하의 부분에 필요한 작업이 없습니다. Vercel에서 Turborepo를 사용하는 경우, 여기를 클릭하십시오. <a href="https://vercel.com/docs/monorepos/turborepo">↗ learn more here</a></p>
<h2 id="circleci">CircleCI</h2>
<p><code>.circleci/config.yml</code>에서 <code>save_cache</code> 단계로 <code>.next/cache</code>를 포함:</p>
<pre data-lang="yaml"><code>steps:
  - save_cache:
      key: dependency-cache-{{ checksum "yarn.lock" }}
      paths:
        - ./node_modules
        - ./.next/cache</code></pre>
<p><code>save_cache</code> 키가 없다면, 빌드 캐싱을 설정하려면 CircleCI의 문서를 따르십시오. <a href="https://circleci.com/docs/2.0/caching/">↗ documentation on setting up build caching</a></p>
<h2 id="travis-ci">Travis CI</h2>
<p><code>.travis.yml</code>에 다음을 추가하거나 합병하십시오.</p>
<pre data-lang="yaml"><code>cache:
  directories:
    - $HOME/.cache/yarn
    - node_modules
    - .next/cache</code></pre>
<h2 id="gitlab-ci">GitLab CI</h2>
<p><code>.gitlab-ci.yml</code>에 다음을 추가하거나 합병하십시오.</p>
<pre data-lang="yaml"><code>cache:
  key: \${CI_COMMIT_REF_SLUG}
  paths:
    - node_modules/
    - .next/cache/</code></pre>
<h2 id="netlify-ci">Netlify CI</h2>
<p>Netlify 플러그인을 <a href="https://www.npmjs.com/package/@netlify/plugin-nextjs">@netlify/plugin-nextjs</a>로 사용합니다. <a href="https://www.netlify.com/products/build/plugins/">↗ Netlify Plugins</a></p>
<h2 id="aws-codebuild">AWS CodeBuild</h2>
<p><code>buildspec.yml</code>에 따라 (또는 합병) 추가:</p>
<pre data-lang="yaml"><code>cache:
  paths:
    - 'node_modules/**/*' # Cache \`node_modules\` for faster \`yarn\` or \`npm i\`
    - '.next/cache/**/*' # Cache Next.js for faster application rebuilds</code></pre>
<h2 id="github-actions">GitHub Actions</h2>
<p>GitHub의 작업/현금 사용, 워크플로우 파일에서 다음 단계를 추가: <a href="https://github.com/actions/cache">↗ actions/cache</a></p>
<pre data-lang="yaml"><code>uses: actions/cache@v4
with:
  # See here for caching with \`yarn\`, \`bun\` or other package managers https://github.com/actions/cache/blob/main/examples.md or you can leverage caching with actions/setup-node https://github.com/actions/setup-node
  path: |
    ~/.npm
    \${{ github.workspace }}/.next/cache
  # Generate a new cache whenever packages or source files change.
  key: \${{ runner.os }}-nextjs-\${{ hashFiles('**/package-lock.json') }}-\${{ hashFiles('**/*.js', '**/*.jsx', '**/*.ts', '**/*.tsx') }}
  # If source files changed but packages didn't, rebuild from a prior cache.
  restore-keys: |
    \${{ runner.os }}-nextjs-\${{ hashFiles('**/package-lock.json') }}-</code></pre>
<h2 id="bitbucket-pipelines">Bitbucket Pipelines</h2>
<p>상단 레벨에서 <code>bitbucket-pipelines.yml</code>에 따라 추가하거나 합병하십시오. (스프롤로 동일한 레벨):</p>
<pre data-lang="yaml"><code>definitions:
  caches:
    nextcache: .next/cache</code></pre>
<p>그런 다음 파이프라인 <code>step</code>의 <code>caches</code> 섹션에서 참조하십시오.</p>
<pre data-lang="yaml"><code>- step:
    name: your_step_name
    caches:
      - node
      - nextcache</code></pre>
<h2 id="heroku">Heroku</h2>
<p>Heroku의 사용자 정의 캐시를 사용하여 <code>cacheDirectories</code> 배열을 상단 레벨 패키지에 추가하십시오. json : <a href="https://devcenter.heroku.com/articles/nodejs-support#custom-caching">↗ custom cache</a></p>
<pre data-lang='json title="package.json"'><code>{
  "cacheDirectories": [".next/cache"]
}</code></pre>
<h2 id="azure-pipelines">Azure Pipelines</h2>
<p>Azure Pipelines' Cache 작업을 사용하여 <code>next build</code>을 실행하는 작업 이전에 파이프라인 yaml 파일에 다음 작업을 추가하십시오. <a href="https://docs.microsoft.com/en-us/azure/devops/pipelines/tasks/utility/cache">↗ Cache task</a></p>
<pre data-lang="yaml"><code>- task: Cache@2
  displayName: 'Cache .next/cache'
  inputs:
    key: next | $(Agent.OS) | yarn.lock
    path: '$(System.DefaultWorkingDirectory)/.next/cache'</code></pre>
<h2 id="jenkins-pipeline">Jenkins (Pipeline)</h2>
<p>Jenkins의 작업 Cacher 플러그인을 사용하여 <code>Jenkinsfile</code>에 <code>next build</code> 단계를 추가하면 <code>next build</code> 또는 <code>npm install</code>을 정상적으로 실행할 수 있습니다. <a href="https://www.jenkins.io/doc/pipeline/steps/jobcacher/">↗ Job Cacher</a></p>
<pre data-lang="yaml"><code>stage("Restore npm packages") {
    steps {
        // Writes lock-file to cache based on the GIT_COMMIT hash
        writeFile file: "next-lock.cache", text: "$GIT_COMMIT"

        cache(caches: [
            arbitraryFileCache(
                path: "node_modules",
                includes: "**/*",
                cacheValidityDecidingFile: "package-lock.json"
            )
        ]) {
            sh "npm install"
        }
    }
}
stage("Build") {
    steps {
        // Writes lock-file to cache based on the GIT_COMMIT hash
        writeFile file: "next-lock.cache", text: "$GIT_COMMIT"

        cache(caches: [
            arbitraryFileCache(
                path: ".next/cache",
                includes: "**/*",
                cacheValidityDecidingFile: "next-lock.cache"
            )
        ]) {
            // aka \`next build\`
            sh "npm run build"
        }
    }
}</code></pre>
`,
  en: `<p>To improve build performance, Next.js saves a cache to <code>.next/cache</code> that is shared between builds.</p>
<p>To take advantage of this cache in Continuous Integration (CI) environments, your CI workflow will need to be configured to correctly persist the cache between builds.</p>
<blockquote>
<p>If your CI is not configured to persist <code>.next/cache</code> between builds, you may see a <a href="https://nextjs.org/docs/messages/no-cache">No Cache Detected</a> error.</p>
</blockquote>
<p>Here are some example cache configurations for common CI providers:</p>
<h2 id="vercel">Vercel</h2>
<p>Next.js caching is automatically configured for you. There's no action required on your part. If you are using Turborepo on Vercel, <a href="https://vercel.com/docs/monorepos/turborepo">learn more here</a>.</p>
<h2 id="circleci">CircleCI</h2>
<p>Edit your <code>save_cache</code> step in <code>.circleci/config.yml</code> to include <code>.next/cache</code>:</p>
<pre data-lang="yaml"><code>steps:
  - save_cache:
      key: dependency-cache-{{ checksum "yarn.lock" }}
      paths:
        - ./node_modules
        - ./.next/cache</code></pre>
<p>If you do not have a <code>save_cache</code> key, please follow CircleCI's <a href="https://circleci.com/docs/2.0/caching/">documentation on setting up build caching</a>.</p>
<h2 id="travis-ci">Travis CI</h2>
<p>Add or merge the following into your <code>.travis.yml</code>:</p>
<pre data-lang="yaml"><code>cache:
  directories:
    - $HOME/.cache/yarn
    - node_modules
    - .next/cache</code></pre>
<h2 id="gitlab-ci">GitLab CI</h2>
<p>Add or merge the following into your <code>.gitlab-ci.yml</code>:</p>
<pre data-lang="yaml"><code>cache:
  key: \${CI_COMMIT_REF_SLUG}
  paths:
    - node_modules/
    - .next/cache/</code></pre>
<h2 id="netlify-ci">Netlify CI</h2>
<p>Use <a href="https://www.netlify.com/products/build/plugins/">Netlify Plugins</a> with <a href="https://www.npmjs.com/package/@netlify/plugin-nextjs"><code>@netlify/plugin-nextjs</code></a>.</p>
<h2 id="aws-codebuild">AWS CodeBuild</h2>
<p>Add (or merge in) the following to your <code>buildspec.yml</code>:</p>
<pre data-lang="yaml"><code>cache:
  paths:
    - 'node_modules/**/*' # Cache \`node_modules\` for faster \`yarn\` or \`npm i\`
    - '.next/cache/**/*' # Cache Next.js for faster application rebuilds</code></pre>
<h2 id="github-actions">GitHub Actions</h2>
<p>Using GitHub's <a href="https://github.com/actions/cache">actions/cache</a>, add the following step in your workflow file:</p>
<pre data-lang="yaml"><code>uses: actions/cache@v4
with:
  # See here for caching with \`yarn\`, \`bun\` or other package managers https://github.com/actions/cache/blob/main/examples.md or you can leverage caching with actions/setup-node https://github.com/actions/setup-node
  path: |
    ~/.npm
    \${{ github.workspace }}/.next/cache
  # Generate a new cache whenever packages or source files change.
  key: \${{ runner.os }}-nextjs-\${{ hashFiles('**/package-lock.json') }}-\${{ hashFiles('**/*.js', '**/*.jsx', '**/*.ts', '**/*.tsx') }}
  # If source files changed but packages didn't, rebuild from a prior cache.
  restore-keys: |
    \${{ runner.os }}-nextjs-\${{ hashFiles('**/package-lock.json') }}-</code></pre>
<h2 id="bitbucket-pipelines">Bitbucket Pipelines</h2>
<p>Add or merge the following into your <code>bitbucket-pipelines.yml</code> at the top level (same level as <code>pipelines</code>):</p>
<pre data-lang="yaml"><code>definitions:
  caches:
    nextcache: .next/cache</code></pre>
<p>Then reference it in the <code>caches</code> section of your pipeline's <code>step</code>:</p>
<pre data-lang="yaml"><code>- step:
    name: your_step_name
    caches:
      - node
      - nextcache</code></pre>
<h2 id="heroku">Heroku</h2>
<p>Using Heroku's <a href="https://devcenter.heroku.com/articles/nodejs-support#custom-caching">custom cache</a>, add a <code>cacheDirectories</code> array in your top-level package.json:</p>
<pre data-lang='json title="package.json"'><code>{
  "cacheDirectories": [".next/cache"]
}</code></pre>
<h2 id="azure-pipelines">Azure Pipelines</h2>
<p>Using Azure Pipelines' <a href="https://docs.microsoft.com/en-us/azure/devops/pipelines/tasks/utility/cache">Cache task</a>, add the following task to your pipeline yaml file somewhere prior to the task that executes <code>next build</code>:</p>
<pre data-lang="yaml"><code>- task: Cache@2
  displayName: 'Cache .next/cache'
  inputs:
    key: next | $(Agent.OS) | yarn.lock
    path: '$(System.DefaultWorkingDirectory)/.next/cache'</code></pre>
<h2 id="jenkins-pipeline">Jenkins (Pipeline)</h2>
<p>Using Jenkins' <a href="https://www.jenkins.io/doc/pipeline/steps/jobcacher/">Job Cacher</a> plugin, add the following build step to your <code>Jenkinsfile</code> where you would normally run <code>next build</code> or <code>npm install</code>:</p>
<pre data-lang="yaml"><code>stage("Restore npm packages") {
    steps {
        // Writes lock-file to cache based on the GIT_COMMIT hash
        writeFile file: "next-lock.cache", text: "$GIT_COMMIT"

        cache(caches: [
            arbitraryFileCache(
                path: "node_modules",
                includes: "**/*",
                cacheValidityDecidingFile: "package-lock.json"
            )
        ]) {
            sh "npm install"
        }
    }
}
stage("Build") {
    steps {
        // Writes lock-file to cache based on the GIT_COMMIT hash
        writeFile file: "next-lock.cache", text: "$GIT_COMMIT"

        cache(caches: [
            arbitraryFileCache(
                path: ".next/cache",
                includes: "**/*",
                cacheValidityDecidingFile: "next-lock.cache"
            )
        ]) {
            // aka \`next build\`
            sh "npm run build"
        }
    }
}</code></pre>
`
})
