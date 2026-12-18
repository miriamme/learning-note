registerDocument("/docs/pages/guides/testing/jest", {
  ko: `<p>Jest와 React Testing Library는 Unit Testing and Snapshot Testing을 자주 사용합니다. 이 가이드는 Next.js를 사용하여 Jest를 설정하고 첫 번째 테스트를 작성하는 방법을 보여줍니다.</p>
<blockquote>
<p>알아 두기</p>
<p><code>async</code> Server 컴포넌트는 React 생태계에 새로운 기능이므로 현재 Jest는 지원하지 않습니다. 비동기 서버 및 클라이언트 컴포넌트의 단위 테스트를 실행할 수 있지만 <code>async</code> 컴포넌트에 대한 E2E 테스트를 사용하는 것이 좋습니다.</p>
</blockquote>
<h2 id="quickstart">Quickstart</h2>
<p>다음을 사용하여 <code>create-next-app</code>을 사용할 수 있습니다.js <a href="https://github.com/vercel/next.js/tree/canary/examples/with-jest">with-jest</a> 예제를 사용하여 빠르게 시작하십시오.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm create next-app --example with-jest with-jest-app</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npx create-next-app@latest --example with-jest with-jest-app</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn create next-app --example with-jest with-jest-app</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun create next-app --example with-jest with-jest-app</code></pre>
<h2 id="manual-setup">수동 설정</h2>
<p><a href="https://nextjs.org/blog/next-12">Next.js 12</a>의 릴리스 이후, Next.js는 이제 Jest에 대한 내장 구성을 가지고 있습니다.</p>
<p>Jest를 설정하려면 <code>jest</code> 및 dev 의존으로 다음 패키지를 설치하십시오.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add -D jest jest-environment-jsdom @testing-library/react @testing-library/dom @testing-library/jest-dom ts-node @types/jest</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install -D jest jest-environment-jsdom @testing-library/react @testing-library/dom @testing-library/jest-dom ts-node @types/jest</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add -D jest jest-environment-jsdom @testing-library/react @testing-library/dom @testing-library/jest-dom ts-node @types/jest</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add -D jest jest-environment-jsdom @testing-library/react @testing-library/dom @testing-library/jest-dom ts-node @types/jest</code></pre>
<p>다음 명령을 실행하여 기본 Jest 구성 파일을 생성:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm create jest@latest</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm init jest@latest</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn create jest@latest</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun create jest@latest</code></pre>
<p>이 프로젝트의 Jest를 설정하기 위해 일련의 프롬프트를 통해 <code>jest.config.ts|js</code> 파일을 자동으로 생성합니다.</p>
<p><code>next/jest</code>을 사용하려면 config 파일을 업데이트하십시오. 이 변압기는 Next.js와 함께 일하기 위해 Jest에 필요한 모든 구성 옵션을 가지고 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="jest.config.ts"'><code>import type { Config } from 'jest'
import nextJest from 'next/jest.js'

const createJestConfig = nextJest({
  // Provide the path to your Next.js app to load next.config.js and .env files in your test environment
  dir: './',
})

// Add any custom config to be passed to Jest
const config: Config = {
  coverageProvider: 'v8',
  testEnvironment: 'jsdom',
  // Add more setup options before each test is run
  // setupFilesAfterEnv: ['&lt;rootDir&gt;/jest.setup.ts'],
}

// createJestConfig is exported this way to ensure that next/jest can load the Next.js config which is async
export default createJestConfig(config)</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="jest.config.js"'><code>const nextJest = require('next/jest')

/** @type {import('jest').Config} */
const createJestConfig = nextJest({
  // Provide the path to your Next.js app to load next.config.js and .env files in your test environment
  dir: './',
})

// Add any custom config to be passed to Jest
const config = {
  coverageProvider: 'v8',
  testEnvironment: 'jsdom',
  // Add more setup options before each test is run
  // setupFilesAfterEnv: ['&lt;rootDir&gt;/jest.setup.ts'],
}

// createJestConfig is exported this way to ensure that next/jest can load the Next.js config which is async
module.exports = createJestConfig(config)</code></pre>
<p>후드 아래에 <code>next/jest</code>은 자동으로 Jest를 구성하는 것입니다.</p>
<ul>
<li><a href="#/docs/architecture/nextjs-compiler">Next.js 컴파일러</a>를 사용하여 <code>transform</code>을 설정한다.</li>
<li>자동 조이 스타일 시트 (<code>.css</code>, <code>.module.css</code> 및 그들의 scs 변형), 이미지 가져 오기 및 <a href="#/docs/app/api-reference/components/font">next/font</a>.</li>
<li><code>.env</code> (모든 변형)를 <code>process.env</code>로 로딩합니다.</li>
<li>테스트 해결 및 변환에서 <code>node_modules</code>을 무시합니다.</li>
<li>테스트 해결에서 <code>.next</code>을 무시합니다.</li>
<li>SWC 변환을 가능하게 하는 플래그에 대한 <code>next.config.js</code> 로드.</li>
</ul>
<blockquote>
<p>알아 두기</p>
<p>환경 변수를 직접 테스트하려면 별도 설정 스크립트 또는 <code>jest.config.ts</code> 파일에서 수동으로로드하십시오. 자세한 내용은 <a href="#/docs/app/guides/environment-variables#test-environment-variables">Test Environment 변수</a>를 참조하십시오.</p>
</blockquote>
<h2 id="setting-up-jest-with-babel">Jest 설정 (Bubl 포함)</h2>
<p><a href="#/docs/architecture/nextjs-compiler">Next.js Compiler</a>를 선택하고 대신 Babel을 사용하십시오. Jest를 수동으로 구성하고 위의 패키지에 <code>babel-jest</code> 및 <code>identity-obj-proxy</code>를 설치해야 합니다.</p>
<p>다음을 위해 Jest를 구성하는 권장 옵션입니다.js:</p>
<pre data-lang='js title="jest.config.js"'><code>module.exports = {
  collectCoverage: true,
  // on node 14.x coverage provider v8 offers good speed and more or less good report
  coverageProvider: 'v8',
  collectCoverageFrom: [
    '**/*.{js,jsx,ts,tsx}',
    '!**/*.d.ts',
    '!**/node_modules/**',
    '!&lt;rootDir&gt;/out/**',
    '!&lt;rootDir&gt;/.next/**',
    '!&lt;rootDir&gt;/*.config.js',
    '!&lt;rootDir&gt;/coverage/**',
  ],
  moduleNameMapper: {
    // Handle CSS imports (with CSS modules)
    // https://jestjs.io/docs/webpack#mocking-css-modules
    '^.+\\\\.module\\\\.(css|sass|scss)$': 'identity-obj-proxy',

    // Handle CSS imports (without CSS modules)
    '^.+\\\\.(css|sass|scss)$': '&lt;rootDir&gt;/__mocks__/styleMock.js',

    // Handle image imports
    // https://jestjs.io/docs/webpack#handling-static-assets
    '^.+\\\\.(png|jpg|jpeg|gif|webp|avif|ico|bmp|svg)$': \`&lt;rootDir&gt;/__mocks__/fileMock.js\`,

    // Handle module aliases
    '^@/components/(.*)$': '&lt;rootDir&gt;/components/$1',

    // Handle @next/font
    '@next/font/(.*)': \`&lt;rootDir&gt;/__mocks__/nextFontMock.js\`,
    // Handle next/font
    'next/font/(.*)': \`&lt;rootDir&gt;/__mocks__/nextFontMock.js\`,
    // Disable server-only
    'server-only': \`&lt;rootDir&gt;/__mocks__/empty.js\`,
  },
  // Add more setup options before each test is run
  // setupFilesAfterEnv: ['&lt;rootDir&gt;/jest.setup.js'],
  testPathIgnorePatterns: ['&lt;rootDir&gt;/node_modules/', '&lt;rootDir&gt;/.next/'],
  testEnvironment: 'jsdom',
  transform: {
    // Use babel-jest to transpile tests with the next/babel preset
    // https://jestjs.io/docs/configuration#transform-objectstring-pathtotransformer--pathtotransformer-object
    '^.+\\\\.(js|jsx|ts|tsx)$': ['babel-jest', { presets: ['next/babel'] }],
  },
  transformIgnorePatterns: [
    '/node_modules/',
    '^.+\\\\.module\\\\.(css|sass|scss)$',
  ],
}</code></pre>
<p><a href="https://jestjs.io/docs/configuration">Jest docs</a>에서 각 구성 옵션에 대해 자세히 알아볼 수 있습니다. 또한 Next.js가 Jest를 구성하는 방법을 확인하기 위해 <code>next/jest</code> 구성을 검토하는 것이 좋습니다. <a href="https://github.com/vercel/next.js/blob/e02fe314dcd0ae614c65b505c6daafbdeebb920e/packages/next/src/build/jest/jest.ts">↗ next/jest configuration</a></p>
<h3 id="handling-stylesheets-and-image-imports">Stylesheets 및 이미지 가져오기</h3>
<p>Stylesheets and images aren't used in the tests 하지만 그(것)들을 가져올 수 있습니다 오류, 그래서 그들은 조롱 해야 합니다.</p>
<p>위의 구성에 참조 된 모의 파일을 생성 - <code>fileMock.js</code> 및 <code>styleMock.js</code> - <code>__mocks__</code> 디렉터리 내부 :</p>
<pre data-lang='js title="__mocks__/fileMock.js"'><code>module.exports = 'test-file-stub'</code></pre>
<pre data-lang='js title="__mocks__/styleMock.js"'><code>module.exports = {}</code></pre>
<p>정적 자산을 취급하는 방법에 대한 자세한 내용은 <a href="https://jestjs.io/docs/webpack#handling-static-assets">Jest Docs</a>를 참조하시기 바랍니다.</p>
<h2 id="handling-fonts">관련사이트</h2>
<p>글꼴을 처리하려면 <code>__mocks__</code> 디렉터리 내부 <code>nextFontMock.js</code> 파일을 만들고 다음 구성을 추가하십시오.</p>
<pre data-lang='js title="__mocks__/nextFontMock.js"'><code>module.exports = new Proxy(
  {},
  {
    get: function getter() {
      return () =&gt; ({
        className: 'className',
        variable: 'variable',
        style: { fontFamily: 'fontFamily' },
      })
    },
  }
)</code></pre>
<h2 id="optional-handling-absolute-imports-and-module-path-aliases">선택 사항: 절대 가져오기 및 모듈 경로 Aliases 처리</h2>
<p>프로젝트가 <a href="#/docs/app/getting-started/installation#set-up-absolute-imports-and-module-path-aliases">Module Path Aliases</a>를 사용한다면, <code>jest.config.js</code> 파일에서 <code>moduleNameMapper</code> 옵션을 사용하여 <code>jsconfig.json</code> 파일에 경로 옵션을 일치하여 가져 오기를 해결해야 할 것입니다. 예를 들어:</p>
<pre data-lang='json title="tsconfig.json or jsconfig.json"'><code>{
  "compilerOptions": {
    "module": "esnext",
    "moduleResolution": "bundler",
    "baseUrl": "./",
    "paths": {
      "@/components/*": ["components/*"]
    }
  }
}</code></pre>
<pre data-lang='js title="jest.config.js"'><code>moduleNameMapper: {
  // ...
  '^@/components/(.*)$': '&lt;rootDir&gt;/components/$1',
}</code></pre>
<h2 id="optional-extend-jest-with-custom-matchers">선택: 주문 matchers를 가진 Jest를 확장하십시오</h2>
<p><code>@testing-library/jest-dom</code>은 <code>.toBeInTheDocument()</code>와 같은 편리한 사용자 정의 일치기를 포함합니다. 테스트 쓰기가 쉽게. Jest 구성 파일에 다음 옵션을 추가하여 모든 테스트에 대한 사용자 정의 일치를 가져올 수 있습니다. <a href="https://github.com/testing-library/jest-dom#custom-matchers">↗ custom matchers</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="jest.config.ts"'><code>setupFilesAfterEnv: ['&lt;rootDir&gt;/jest.setup.ts']</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="jest.config.js"'><code>setupFilesAfterEnv: ['&lt;rootDir&gt;/jest.setup.js']</code></pre>
<p>그런 다음 <code>jest.setup</code> 내부는 다음과 같은 가져오기을 추가합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="jest.setup.ts"'><code>import '@testing-library/jest-dom'</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="jest.setup.js"'><code>import '@testing-library/jest-dom'</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>extend-expect</code>은 <code>v6.0</code>에서 제거되었으므로 버전 6 전에 <code>@testing-library/jest-dom</code>을 사용한다면 <code>@testing-library/jest-dom/extend-expect</code>를 대신 가져야합니다. <a href="https://github.com/testing-library/jest-dom/releases/tag/v6.0.0">↗ extend-expect was removed in v6.0</a></p>
</blockquote>
<p>각 테스트 전에 더 많은 설정 옵션을 추가하려면 위의 <code>jest.setup</code> 파일에 추가 할 수 있습니다.</p>
<h2 id="add-a-test-script-to-packagejson"><code>package.json</code>에 대한 테스트 스크립트 추가</h2>
<p>마지막으로, <code>package.json</code> 파일에 Jest <code>test</code> 스크립트를 추가하십시오.</p>
<pre data-lang='json highlight={6-7} title="package.json"'><code>{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "test": "jest",
    "test:watch": "jest --watch"
  }
}</code></pre>
<p><code>jest --watch</code>은 파일이 변경 될 때 재 실행 테스트합니다. 더 많은 Jest CLI 옵션을 위해 <a href="https://jestjs.io/docs/cli#reference">Jest Docs</a>를 참조하십시오.</p>
<h3 id="creating-your-first-test">첫 번째 테스트</h3>
<p>프로젝트는 이제 테스트를 실행할 준비가 되어 있습니다. 프로젝트의 루트 디렉터리에서 <code>__tests__</code>라는 폴더를 만듭니다.</p>
<p>예를 들어, <code>&lt;Home /&gt;</code> 컴포넌트가 성공적으로 헤드링을 렌더링하는 경우 테스트가 추가될 수 있습니다.</p>
<pre data-lang='jsx filename="pages/index.js'><code>export default function Home() {
  return &lt;h1&gt;Home&lt;/h1&gt;
}</code></pre>
<pre data-lang='jsx title="__tests__/index.test.js"'><code>import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import Home from '../pages/index'

describe('Home', () =&gt; {
  it('renders a heading', () =&gt; {
    render(&lt;Home /&gt;)

    const heading = screen.getByRole('heading', { level: 1 })

    expect(heading).toBeInTheDocument()
  })
})</code></pre>
<p>선택적으로, 스냅 샷 테스트가 컴포넌트의 예기치 않은 변경을 계속하려면: <a href="https://jestjs.io/docs/snapshot-testing">↗ snapshot test</a></p>
<pre data-lang='jsx title="__tests__/snapshot.js"'><code>import { render } from '@testing-library/react'
import Home from '../pages/index'

it('renders homepage unchanged', () =&gt; {
  const { container } = render(&lt;Home /&gt;)
  expect(container).toMatchSnapshot()
})</code></pre>
<blockquote>
<p>알아 두기</p>
<p>테스트 파일은 페이지 라우터 내부의 모든 파일이 경로로 간주되기 때문에 페이지 라우터 내부에 포함되지 않아야합니다.</p>
</blockquote>
<h2 id="running-your-tests">테스트 실행</h2>
<p>그런 다음, 테스트 실행을 위해 다음 명령을 실행하십시오.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm test</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm run test</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn test</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun run test</code></pre>
<h2 id="additional-resources">추가 리소스</h2>
<p>더 읽기를 위해, 당신은 도움이 이러한 리소스를 찾을 수 있습니다:</p>
<ul>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/with-jest">Next.js와 Jest 예제</a></li>
<li><a href="https://jestjs.io/docs/getting-started">Jest Docs</a></li>
<li><a href="https://testing-library.com/docs/react-testing-library/intro/">React Testing Library Docs</a></li>
<li><a href="https://testing-playground.com/">Testing Playground</a> - 요소와 일치하기 좋은 테스트 관행을 사용합니다.</li>
</ul>
`,
  en: `<p>Jest and React Testing Library are frequently used together for <strong>Unit Testing</strong> and <strong>Snapshot Testing</strong>. This guide will show you how to set up Jest with Next.js and write your first tests.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Since <code>async</code> Server Components are new to the React ecosystem, Jest currently does not support them. While you can still run <strong>unit tests</strong> for synchronous Server and Client Components, we recommend using an <strong>E2E tests</strong> for <code>async</code> components.</p>
</blockquote>
<h2 id="quickstart">Quickstart</h2>
<p>You can use <code>create-next-app</code> with the Next.js <a href="https://github.com/vercel/next.js/tree/canary/examples/with-jest">with-jest</a> example to quickly get started:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm create next-app --example with-jest with-jest-app</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npx create-next-app@latest --example with-jest with-jest-app</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn create next-app --example with-jest with-jest-app</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun create next-app --example with-jest with-jest-app</code></pre>
<h2 id="manual-setup">Manual setup</h2>
<p>Since the release of <a href="https://nextjs.org/blog/next-12">Next.js 12</a>, Next.js now has built-in configuration for Jest.</p>
<p>To set up Jest, install <code>jest</code> and the following packages as dev dependencies:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add -D jest jest-environment-jsdom @testing-library/react @testing-library/dom @testing-library/jest-dom ts-node @types/jest</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install -D jest jest-environment-jsdom @testing-library/react @testing-library/dom @testing-library/jest-dom ts-node @types/jest</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add -D jest jest-environment-jsdom @testing-library/react @testing-library/dom @testing-library/jest-dom ts-node @types/jest</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add -D jest jest-environment-jsdom @testing-library/react @testing-library/dom @testing-library/jest-dom ts-node @types/jest</code></pre>
<p>Generate a basic Jest configuration file by running the following command:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm create jest@latest</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm init jest@latest</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn create jest@latest</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun create jest@latest</code></pre>
<p>This will take you through a series of prompts to set up Jest for your project, including automatically creating a <code>jest.config.ts|js</code> file.</p>
<p>Update your config file to use <code>next/jest</code>. This transformer has all the necessary configuration options for Jest to work with Next.js:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="jest.config.ts"'><code>import type { Config } from 'jest'
import nextJest from 'next/jest.js'

const createJestConfig = nextJest({
  // Provide the path to your Next.js app to load next.config.js and .env files in your test environment
  dir: './',
})

// Add any custom config to be passed to Jest
const config: Config = {
  coverageProvider: 'v8',
  testEnvironment: 'jsdom',
  // Add more setup options before each test is run
  // setupFilesAfterEnv: ['&lt;rootDir&gt;/jest.setup.ts'],
}

// createJestConfig is exported this way to ensure that next/jest can load the Next.js config which is async
export default createJestConfig(config)</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="jest.config.js"'><code>const nextJest = require('next/jest')

/** @type {import('jest').Config} */
const createJestConfig = nextJest({
  // Provide the path to your Next.js app to load next.config.js and .env files in your test environment
  dir: './',
})

// Add any custom config to be passed to Jest
const config = {
  coverageProvider: 'v8',
  testEnvironment: 'jsdom',
  // Add more setup options before each test is run
  // setupFilesAfterEnv: ['&lt;rootDir&gt;/jest.setup.ts'],
}

// createJestConfig is exported this way to ensure that next/jest can load the Next.js config which is async
module.exports = createJestConfig(config)</code></pre>
<p>Under the hood, <code>next/jest</code> is automatically configuring Jest for you, including:</p>
<ul>
<li>Setting up <code>transform</code> using the <a href="#/docs/architecture/nextjs-compiler">Next.js Compiler</a>.</li>
<li>Auto mocking stylesheets (<code>.css</code>, <code>.module.css</code>, and their scss variants), image imports and <a href="#/docs/app/api-reference/components/font"><code>next/font</code></a>.</li>
<li>Loading <code>.env</code> (and all variants) into <code>process.env</code>.</li>
<li>Ignoring <code>node_modules</code> from test resolving and transforms.</li>
<li>Ignoring <code>.next</code> from test resolving.</li>
<li>Loading <code>next.config.js</code> for flags that enable SWC transforms.</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>To test environment variables directly, load them manually in a separate setup script or in your <code>jest.config.ts</code> file. For more information, please see <a href="#/docs/app/guides/environment-variables#test-environment-variables">Test Environment Variables</a>.</p>
</blockquote>
<h2 id="setting-up-jest-with-babel">Setting up Jest (with Babel)</h2>
<p>If you opt out of the <a href="#/docs/architecture/nextjs-compiler">Next.js Compiler</a> and use Babel instead, you will need to manually configure Jest and install <code>babel-jest</code> and <code>identity-obj-proxy</code> in addition to the packages above.</p>
<p>Here are the recommended options to configure Jest for Next.js:</p>
<pre data-lang='js title="jest.config.js"'><code>module.exports = {
  collectCoverage: true,
  // on node 14.x coverage provider v8 offers good speed and more or less good report
  coverageProvider: 'v8',
  collectCoverageFrom: [
    '**/*.{js,jsx,ts,tsx}',
    '!**/*.d.ts',
    '!**/node_modules/**',
    '!&lt;rootDir&gt;/out/**',
    '!&lt;rootDir&gt;/.next/**',
    '!&lt;rootDir&gt;/*.config.js',
    '!&lt;rootDir&gt;/coverage/**',
  ],
  moduleNameMapper: {
    // Handle CSS imports (with CSS modules)
    // https://jestjs.io/docs/webpack#mocking-css-modules
    '^.+\\\\.module\\\\.(css|sass|scss)$': 'identity-obj-proxy',

    // Handle CSS imports (without CSS modules)
    '^.+\\\\.(css|sass|scss)$': '&lt;rootDir&gt;/__mocks__/styleMock.js',

    // Handle image imports
    // https://jestjs.io/docs/webpack#handling-static-assets
    '^.+\\\\.(png|jpg|jpeg|gif|webp|avif|ico|bmp|svg)$': \`&lt;rootDir&gt;/__mocks__/fileMock.js\`,

    // Handle module aliases
    '^@/components/(.*)$': '&lt;rootDir&gt;/components/$1',

    // Handle @next/font
    '@next/font/(.*)': \`&lt;rootDir&gt;/__mocks__/nextFontMock.js\`,
    // Handle next/font
    'next/font/(.*)': \`&lt;rootDir&gt;/__mocks__/nextFontMock.js\`,
    // Disable server-only
    'server-only': \`&lt;rootDir&gt;/__mocks__/empty.js\`,
  },
  // Add more setup options before each test is run
  // setupFilesAfterEnv: ['&lt;rootDir&gt;/jest.setup.js'],
  testPathIgnorePatterns: ['&lt;rootDir&gt;/node_modules/', '&lt;rootDir&gt;/.next/'],
  testEnvironment: 'jsdom',
  transform: {
    // Use babel-jest to transpile tests with the next/babel preset
    // https://jestjs.io/docs/configuration#transform-objectstring-pathtotransformer--pathtotransformer-object
    '^.+\\\\.(js|jsx|ts|tsx)$': ['babel-jest', { presets: ['next/babel'] }],
  },
  transformIgnorePatterns: [
    '/node_modules/',
    '^.+\\\\.module\\\\.(css|sass|scss)$',
  ],
}</code></pre>
<p>You can learn more about each configuration option in the <a href="https://jestjs.io/docs/configuration">Jest docs</a>. We also recommend reviewing <a href="https://github.com/vercel/next.js/blob/e02fe314dcd0ae614c65b505c6daafbdeebb920e/packages/next/src/build/jest/jest.ts"><code>next/jest</code> configuration</a> to see how Next.js configures Jest.</p>
<h3 id="handling-stylesheets-and-image-imports">Handling stylesheets and image imports</h3>
<p>Stylesheets and images aren't used in the tests but importing them may cause errors, so they will need to be mocked.</p>
<p>Create the mock files referenced in the configuration above - <code>fileMock.js</code> and <code>styleMock.js</code> - inside a <code>__mocks__</code> directory:</p>
<pre data-lang='js title="__mocks__/fileMock.js"'><code>module.exports = 'test-file-stub'</code></pre>
<pre data-lang='js title="__mocks__/styleMock.js"'><code>module.exports = {}</code></pre>
<p>For more information on handling static assets, please refer to the <a href="https://jestjs.io/docs/webpack#handling-static-assets">Jest Docs</a>.</p>
<h2 id="handling-fonts">Handling Fonts</h2>
<p>To handle fonts, create the <code>nextFontMock.js</code> file inside the <code>__mocks__</code> directory, and add the following configuration:</p>
<pre data-lang='js title="__mocks__/nextFontMock.js"'><code>module.exports = new Proxy(
  {},
  {
    get: function getter() {
      return () =&gt; ({
        className: 'className',
        variable: 'variable',
        style: { fontFamily: 'fontFamily' },
      })
    },
  }
)</code></pre>
<h2 id="optional-handling-absolute-imports-and-module-path-aliases">Optional: Handling Absolute Imports and Module Path Aliases</h2>
<p>If your project is using <a href="#/docs/app/getting-started/installation#set-up-absolute-imports-and-module-path-aliases">Module Path Aliases</a>, you will need to configure Jest to resolve the imports by matching the paths option in the <code>jsconfig.json</code> file with the <code>moduleNameMapper</code> option in the <code>jest.config.js</code> file. For example:</p>
<pre data-lang='json title="tsconfig.json or jsconfig.json"'><code>{
  "compilerOptions": {
    "module": "esnext",
    "moduleResolution": "bundler",
    "baseUrl": "./",
    "paths": {
      "@/components/*": ["components/*"]
    }
  }
}</code></pre>
<pre data-lang='js title="jest.config.js"'><code>moduleNameMapper: {
  // ...
  '^@/components/(.*)$': '&lt;rootDir&gt;/components/$1',
}</code></pre>
<h2 id="optional-extend-jest-with-custom-matchers">Optional: Extend Jest with custom matchers</h2>
<p><code>@testing-library/jest-dom</code> includes a set of convenient <a href="https://github.com/testing-library/jest-dom#custom-matchers">custom matchers</a> such as <code>.toBeInTheDocument()</code> making it easier to write tests. You can import the custom matchers for every test by adding the following option to the Jest configuration file:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="jest.config.ts"'><code>setupFilesAfterEnv: ['&lt;rootDir&gt;/jest.setup.ts']</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="jest.config.js"'><code>setupFilesAfterEnv: ['&lt;rootDir&gt;/jest.setup.js']</code></pre>
<p>Then, inside <code>jest.setup</code>, add the following import:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="jest.setup.ts"'><code>import '@testing-library/jest-dom'</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="jest.setup.js"'><code>import '@testing-library/jest-dom'</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><a href="https://github.com/testing-library/jest-dom/releases/tag/v6.0.0"><code>extend-expect</code> was removed in <code>v6.0</code></a>, so if you are using <code>@testing-library/jest-dom</code> before version 6, you will need to import <code>@testing-library/jest-dom/extend-expect</code> instead.</p>
</blockquote>
<p>If you need to add more setup options before each test, you can add them to the <code>jest.setup</code> file above.</p>
<h2 id="add-a-test-script-to-packagejson">Add a test script to <code>package.json</code></h2>
<p>Finally, add a Jest <code>test</code> script to your <code>package.json</code> file:</p>
<pre data-lang='json highlight={6-7} title="package.json"'><code>{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "test": "jest",
    "test:watch": "jest --watch"
  }
}</code></pre>
<p><code>jest --watch</code> will re-run tests when a file is changed. For more Jest CLI options, please refer to the <a href="https://jestjs.io/docs/cli#reference">Jest Docs</a>.</p>
<h3 id="creating-your-first-test">Creating your first test</h3>
<p>Your project is now ready to run tests. Create a folder called <code>__tests__</code> in your project's root directory.</p>
<p>For example, we can add a test to check if the <code>&lt;Home /&gt;</code> component successfully renders a heading:</p>
<pre data-lang='jsx filename="pages/index.js'><code>export default function Home() {
  return &lt;h1&gt;Home&lt;/h1&gt;
}</code></pre>
<pre data-lang='jsx title="__tests__/index.test.js"'><code>import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import Home from '../pages/index'

describe('Home', () =&gt; {
  it('renders a heading', () =&gt; {
    render(&lt;Home /&gt;)

    const heading = screen.getByRole('heading', { level: 1 })

    expect(heading).toBeInTheDocument()
  })
})</code></pre>
<p>Optionally, add a <a href="https://jestjs.io/docs/snapshot-testing">snapshot test</a> to keep track of any unexpected changes in your component:</p>
<pre data-lang='jsx title="__tests__/snapshot.js"'><code>import { render } from '@testing-library/react'
import Home from '../pages/index'

it('renders homepage unchanged', () =&gt; {
  const { container } = render(&lt;Home /&gt;)
  expect(container).toMatchSnapshot()
})</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Test files should not be included inside the Pages Router because any files inside the Pages Router are considered routes.</p>
</blockquote>
<h2 id="running-your-tests">Running your tests</h2>
<p>Then, run the following command to run your tests:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm test</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm run test</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn test</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun run test</code></pre>
<h2 id="additional-resources">Additional Resources</h2>
<p>For further reading, you may find these resources helpful:</p>
<ul>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/with-jest">Next.js with Jest example</a></li>
<li><a href="https://jestjs.io/docs/getting-started">Jest Docs</a></li>
<li><a href="https://testing-library.com/docs/react-testing-library/intro/">React Testing Library Docs</a></li>
<li><a href="https://testing-playground.com/">Testing Playground</a> - use good testing practices to match elements.</li>
</ul>
`
})
