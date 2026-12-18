registerDocument("/docs/app/api-reference/file-conventions/src-folder", {
  ko: `<p>프로젝트의 루트에 특별한 Next.js <code>app</code> 또는 <code>pages</code> 디렉터리를 가지고하는 대안으로 Next.js는 <code>src</code> 폴더 아래에 응용 코드 배치 일반적인 패턴을 지원합니다.</p>
<p>프로젝트 구성 파일에서 응용 코드가 분리되어 대부분 프로젝트의 뿌리에 살고, 어떤 개인과 팀에 선호하는.</p>
<p><code>src</code> 폴더를 사용하려면 <code>app</code> 라우터 폴더 또는 <code>pages</code> 라우터 폴더를 <code>src/app</code> 또는 <code>src/pages</code>로 이동하십시오.</p>
<p><img alt="An example folder structure with the \`src\` folder" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/project-organization-src-directory.png"/></p>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>/public</code> 디렉터리는 프로젝트의 루트에 남아 있어야 합니다.</li>
<li><code>package.json</code>, <code>next.config.js</code> 및 <code>tsconfig.json</code> 같은 Config 파일은 프로젝트의 뿌리에 남아 있어야합니다.</li>
<li><code>.env.*</code> 파일은 프로젝트의 뿌리에 남아 있어야한다.</li>
<li><code>src/app</code> 또는 <code>src/pages</code>는 <code>app</code> 또는 <code>pages</code>가 루트 디렉터리에 존재하는 경우 무시됩니다.</li>
<li><code>src</code>을 사용한다면, <code>/components</code> 또는 <code>/lib</code>와 같은 다른 애플리케이션 폴더를 이동할 수 있습니다.</li>
<li>프록시를 사용한다면 <code>src</code> 폴더 안에 설치됩니다.</li>
<li>Tailwind CSS를 사용한다면, <code>/src</code> 접두사를 <code>tailwind.config.js</code> 파일에 추가해야 합니다. <a href="https://tailwindcss.com/docs/content-configuration">↗ content section</a></li>
<li><code>@/*</code>과 같은 가져오기에 대한 TypeScript <code>paths</code>를 사용하는 경우 <code>tsconfig.json</code>의 <code>paths</code> 객체를 <code>src/</code>를 포함해야 합니다.</li>
</ul>
</blockquote>
<ul>
<li><a href="#/docs/app/getting-started/project-structure">프로젝트 구조</a> — Next.js의 폴더 및 파일 규칙을 이해하고 프로젝트를 구성합니다.</li>
</ul>
`,
  en: `<p>As an alternative to having the special Next.js <code>app</code> or <code>pages</code> directories in the root of your project, Next.js also supports the common pattern of placing application code under the <code>src</code> folder.</p>
<p>This separates application code from project configuration files which mostly live in the root of a project, which is preferred by some individuals and teams.</p>
<p>To use the <code>src</code> folder, move the <code>app</code> Router folder or <code>pages</code> Router folder to <code>src/app</code> or <code>src/pages</code> respectively.</p>
<p><img alt="An example folder structure with the \`src\` folder" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/project-organization-src-directory.png"/></p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>The <code>/public</code> directory should remain in the root of your project.</li>
<li>Config files like <code>package.json</code>, <code>next.config.js</code> and <code>tsconfig.json</code> should remain in the root of your project.</li>
<li><code>.env.*</code> files should remain in the root of your project.</li>
<li><code>src/app</code> or <code>src/pages</code> will be ignored if <code>app</code> or <code>pages</code> are present in the root directory.</li>
<li>If you're using <code>src</code>, you'll probably also move other application folders such as <code>/components</code> or <code>/lib</code>.</li>
<li>If you're using Proxy, ensure it is placed inside the <code>src</code> folder.</li>
<li>If you're using Tailwind CSS, you'll need to add the <code>/src</code> prefix to the <code>tailwind.config.js</code> file in the <a href="https://tailwindcss.com/docs/content-configuration">content section</a>.</li>
<li>If you are using TypeScript paths for imports such as <code>@/*</code>, you should update the <code>paths</code> object in <code>tsconfig.json</code> to include <code>src/</code>.</li>
</ul>
</blockquote>
<ul>
<li><a href="#/docs/app/getting-started/project-structure">Project Structure</a>: Learn the folder and file conventions in Next.js, and how to organize your project.</li>
</ul>
`
})
