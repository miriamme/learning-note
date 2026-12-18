registerDocument("/docs/pages/guides/forms", {
  ko: `<p>양식은 웹 애플리케이션에서 데이터를 생성하고 업데이트할 수 있습니다. Next.js는 API Routes를 사용하여 데이터 mutations를 처리하는 강력한 방법을 제공합니다. 이 가이드는 서버의 양식 제출을 처리하는 방법을 통해 수행됩니다.</p>
<h2 id="server-forms">Server Forms</h2>
<p>서버에서 양식 제출을 처리하려면 데이터를 안전하게 mutates API 엔드포인트를 만듭니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="pages/api/submit.ts"'><code>import type { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const data = req.body
  const id = await createItem(data)
  res.status(200).json({ id })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="pages/api/submit.js"'><code>export default function handler(req, res) {
  const data = req.body
  // call your database, etc.
  // const id = await createItem(data)
  // ...
  res.status(200).json({ data })
}</code></pre>
<p>그런 다음, 이벤트 핸들러와 클라이언트에서 API Route를 호출합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/index.tsx"'><code>import { SubmitEvent } from 'react'

export default function Page() {
  async function onSubmit(event: SubmitEvent&lt;HTMLFormElement&gt;) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const response = await fetch('/api/submit', {
      method: 'POST',
      body: formData,
    })

    // Handle response if necessary
    const data = await response.json()
    // ...
  }

  return (
    &lt;form onSubmit={onSubmit}&gt;
      &lt;input type="text" name="name" /&gt;
      &lt;button type="submit"&gt;Submit&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/index.jsx"'><code>export default function Page() {
  async function onSubmit(event) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const response = await fetch('/api/submit', {
      method: 'POST',
      body: formData,
    })

    // Handle response if necessary
    const data = await response.json()
    // ...
  }

  return (
    &lt;form onSubmit={onSubmit}&gt;
      &lt;input type="text" name="name" /&gt;
      &lt;button type="submit"&gt;Submit&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li>API Route는 CORS 헤더를 지정하지 않으며 기본적으로 동일한 라이진을 의미합니다. <a href="https://developer.mozilla.org/docs/Web/HTTP/CORS">↗ do not specify CORS headers</a></li>
<li>API Routes가 서버에서 실행되기 때문에 클라이언트에 만료하지 않고 <a href="#/docs/pages/guides/environment-variables">환경 변수</a>를 통해 민감한 값(API 키와 같은)을 사용할 수 있습니다. 이것은 애플리케이션의 보안에 중요합니다.</li>
</ul>
</blockquote>
<h2 id="form-validation">Form validation</h2>
<p>기본 클라이언트 측 양식 검증을 위해 <code>required</code> 및 <code>type="email"</code>와 같은 HTML 검증을 사용하는 것이 좋습니다.</p>
<p>더 고급 서버 측 검증을 위해 <a href="https://zod.dev/">Zod</a> 또는 <a href="https://valibot.dev/">Valibot</a>와 같은 스키마 검증 라이브러리를 사용하여 데이터를 mutating하기 전에 양식 필드를 검증 할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="pages/api/submit.ts"'><code>import type { NextApiRequest, NextApiResponse } from 'next'
import { z } from 'zod'

const schema = z.object({
  // ...
})

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const parsed = schema.parse(req.body)
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="pages/api/submit.js"'><code>import { z } from 'zod'

const schema = z.object({
  // ...
})

export default async function handler(req, res) {
  const parsed = schema.parse(req.body)
  // ...
}</code></pre>
<h3 id="error-handling">오류 처리</h3>
<p>React state를 사용하여 양식 제출이 실패할 때 오류 메시지를 표시할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/index.tsx"'><code>import React, { useState, SubmitEvent } from 'react'

export default function Page() {
  const [isLoading, setIsLoading] = useState&lt;boolean&gt;(false)
  const [error, setError] = useState&lt;string | null&gt;(null)

  async function onSubmit(event: SubmitEvent&lt;HTMLFormElement&gt;) {
    event.preventDefault()
    setIsLoading(true)
    setError(null) // Clear previous errors when a new request starts

    try {
      const formData = new FormData(event.currentTarget)
      const response = await fetch('/api/submit', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        throw new Error('Failed to submit the data. Please try again.')
      }

      // Handle response if necessary
      const data = await response.json()
      // ...
    } catch (error) {
      // Capture the error message to display to the user
      setError(error.message)
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    &lt;div&gt;
      {error &amp;&amp; &lt;div style={{ color: 'red' }}&gt;{error}&lt;/div&gt;}
      &lt;form onSubmit={onSubmit}&gt;
        &lt;input type="text" name="name" required /&gt;
        &lt;button type="submit" disabled={isLoading}&gt;
          {isLoading ? 'Loading...' : 'Submit'}
        &lt;/button&gt;
      &lt;/form&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/index.jsx"'><code>import React, { useState } from 'react'

export default function Page() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  async function onSubmit(event) {
    event.preventDefault()
    setIsLoading(true)
    setError(null) // Clear previous errors when a new request starts

    try {
      const formData = new FormData(event.currentTarget)
      const response = await fetch('/api/submit', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        throw new Error('Failed to submit the data. Please try again.')
      }

      // Handle response if necessary
      const data = await response.json()
      // ...
    } catch (error) {
      // Capture the error message to display to the user
      setError(error.message)
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    &lt;div&gt;
      {error &amp;&amp; &lt;div style={{ color: 'red' }}&gt;{error}&lt;/div&gt;}
      &lt;form onSubmit={onSubmit}&gt;
        &lt;input type="text" name="name" required /&gt;
        &lt;button type="submit" disabled={isLoading}&gt;
          {isLoading ? 'Loading...' : 'Submit'}
        &lt;/button&gt;
      &lt;/form&gt;
    &lt;/div&gt;
  )
}</code></pre>
<h2 id="displaying-loading-state">표시 선적 국가</h2>
<p>React state를 사용하여 서버에서 양식을 제출할 때 로딩 상태를 표시할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/index.tsx"'><code>import React, { useState, SubmitEvent } from 'react'

export default function Page() {
  const [isLoading, setIsLoading] = useState&lt;boolean&gt;(false)

  async function onSubmit(event: SubmitEvent&lt;HTMLFormElement&gt;) {
    event.preventDefault()
    setIsLoading(true) // Set loading to true when the request starts

    try {
      const formData = new FormData(event.currentTarget)
      const response = await fetch('/api/submit', {
        method: 'POST',
        body: formData,
      })

      // Handle response if necessary
      const data = await response.json()
      // ...
    } catch (error) {
      // Handle error if necessary
      console.error(error)
    } finally {
      setIsLoading(false) // Set loading to false when the request completes
    }
  }

  return (
    &lt;form onSubmit={onSubmit}&gt;
      &lt;input type="text" name="name" /&gt;
      &lt;button type="submit" disabled={isLoading}&gt;
        {isLoading ? 'Loading...' : 'Submit'}
      &lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/index.jsx"'><code>import React, { useState } from 'react'

export default function Page() {
  const [isLoading, setIsLoading] = useState(false)

  async function onSubmit(event) {
    event.preventDefault()
    setIsLoading(true) // Set loading to true when the request starts

    try {
      const formData = new FormData(event.currentTarget)
      const response = await fetch('/api/submit', {
        method: 'POST',
        body: formData,
      })

      // Handle response if necessary
      const data = await response.json()
      // ...
    } catch (error) {
      // Handle error if necessary
      console.error(error)
    } finally {
      setIsLoading(false) // Set loading to false when the request completes
    }
  }

  return (
    &lt;form onSubmit={onSubmit}&gt;
      &lt;input type="text" name="name" /&gt;
      &lt;button type="submit" disabled={isLoading}&gt;
        {isLoading ? 'Loading...' : 'Submit'}
      &lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<h3 id="redirecting">Redirecting</h3>
<p><a href="#/docs/pages/building-your-application/routing/api-routes#response-helpers">redirect</a> 으로 뮤테이션 후 다른 경로로 사용자를 원하면 <code>redirect</code> 을 절대 또는 상대 URL로 할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="pages/api/submit.ts"'><code>import type { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const id = await addPost()
  res.redirect(307, \`/post/\${id}\`)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="pages/api/submit.js"'><code>export default async function handler(req, res) {
  const id = await addPost()
  res.redirect(307, \`/post/\${id}\`)
}</code></pre>
`,
  en: `<p>Forms enable you to create and update data in web applications. Next.js provides a powerful way to handle data mutations using <strong>API Routes</strong>. This guide will walk you through how to handle form submission on the server.</p>
<h2 id="server-forms">Server Forms</h2>
<p>To handle form submissions on the server, create an API endpoint that securely mutates data.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="pages/api/submit.ts"'><code>import type { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const data = req.body
  const id = await createItem(data)
  res.status(200).json({ id })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="pages/api/submit.js"'><code>export default function handler(req, res) {
  const data = req.body
  // call your database, etc.
  // const id = await createItem(data)
  // ...
  res.status(200).json({ data })
}</code></pre>
<p>Then, call the API Route from the client with an event handler:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/index.tsx"'><code>import { SubmitEvent } from 'react'

export default function Page() {
  async function onSubmit(event: SubmitEvent&lt;HTMLFormElement&gt;) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const response = await fetch('/api/submit', {
      method: 'POST',
      body: formData,
    })

    // Handle response if necessary
    const data = await response.json()
    // ...
  }

  return (
    &lt;form onSubmit={onSubmit}&gt;
      &lt;input type="text" name="name" /&gt;
      &lt;button type="submit"&gt;Submit&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/index.jsx"'><code>export default function Page() {
  async function onSubmit(event) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const response = await fetch('/api/submit', {
      method: 'POST',
      body: formData,
    })

    // Handle response if necessary
    const data = await response.json()
    // ...
  }

  return (
    &lt;form onSubmit={onSubmit}&gt;
      &lt;input type="text" name="name" /&gt;
      &lt;button type="submit"&gt;Submit&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>API Routes <a href="https://developer.mozilla.org/docs/Web/HTTP/CORS">do not specify CORS headers</a>, meaning they are same-origin only by default.</li>
<li>Since API Routes run on the server, we're able to use sensitive values (like API keys) through <a href="#/docs/pages/guides/environment-variables">Environment Variables</a> without exposing them to the client. This is critical for the security of your application.</li>
</ul>
</blockquote>
<h2 id="form-validation">Form validation</h2>
<p>We recommend using HTML validation like <code>required</code> and <code>type="email"</code> for basic client-side form validation.</p>
<p>For more advanced server-side validation, you can use a schema validation library like <a href="https://zod.dev/">Zod</a> or <a href="https://valibot.dev/">Valibot</a> to validate the form fields before mutating the data:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="pages/api/submit.ts"'><code>import type { NextApiRequest, NextApiResponse } from 'next'
import { z } from 'zod'

const schema = z.object({
  // ...
})

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const parsed = schema.parse(req.body)
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="pages/api/submit.js"'><code>import { z } from 'zod'

const schema = z.object({
  // ...
})

export default async function handler(req, res) {
  const parsed = schema.parse(req.body)
  // ...
}</code></pre>
<h3 id="error-handling">Error handling</h3>
<p>You can use React state to show an error message when a form submission fails:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/index.tsx"'><code>import React, { useState, SubmitEvent } from 'react'

export default function Page() {
  const [isLoading, setIsLoading] = useState&lt;boolean&gt;(false)
  const [error, setError] = useState&lt;string | null&gt;(null)

  async function onSubmit(event: SubmitEvent&lt;HTMLFormElement&gt;) {
    event.preventDefault()
    setIsLoading(true)
    setError(null) // Clear previous errors when a new request starts

    try {
      const formData = new FormData(event.currentTarget)
      const response = await fetch('/api/submit', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        throw new Error('Failed to submit the data. Please try again.')
      }

      // Handle response if necessary
      const data = await response.json()
      // ...
    } catch (error) {
      // Capture the error message to display to the user
      setError(error.message)
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    &lt;div&gt;
      {error &amp;&amp; &lt;div style={{ color: 'red' }}&gt;{error}&lt;/div&gt;}
      &lt;form onSubmit={onSubmit}&gt;
        &lt;input type="text" name="name" required /&gt;
        &lt;button type="submit" disabled={isLoading}&gt;
          {isLoading ? 'Loading...' : 'Submit'}
        &lt;/button&gt;
      &lt;/form&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/index.jsx"'><code>import React, { useState } from 'react'

export default function Page() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  async function onSubmit(event) {
    event.preventDefault()
    setIsLoading(true)
    setError(null) // Clear previous errors when a new request starts

    try {
      const formData = new FormData(event.currentTarget)
      const response = await fetch('/api/submit', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        throw new Error('Failed to submit the data. Please try again.')
      }

      // Handle response if necessary
      const data = await response.json()
      // ...
    } catch (error) {
      // Capture the error message to display to the user
      setError(error.message)
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    &lt;div&gt;
      {error &amp;&amp; &lt;div style={{ color: 'red' }}&gt;{error}&lt;/div&gt;}
      &lt;form onSubmit={onSubmit}&gt;
        &lt;input type="text" name="name" required /&gt;
        &lt;button type="submit" disabled={isLoading}&gt;
          {isLoading ? 'Loading...' : 'Submit'}
        &lt;/button&gt;
      &lt;/form&gt;
    &lt;/div&gt;
  )
}</code></pre>
<h2 id="displaying-loading-state">Displaying loading state</h2>
<p>You can use React state to show a loading state when a form is submitting on the server:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/index.tsx"'><code>import React, { useState, SubmitEvent } from 'react'

export default function Page() {
  const [isLoading, setIsLoading] = useState&lt;boolean&gt;(false)

  async function onSubmit(event: SubmitEvent&lt;HTMLFormElement&gt;) {
    event.preventDefault()
    setIsLoading(true) // Set loading to true when the request starts

    try {
      const formData = new FormData(event.currentTarget)
      const response = await fetch('/api/submit', {
        method: 'POST',
        body: formData,
      })

      // Handle response if necessary
      const data = await response.json()
      // ...
    } catch (error) {
      // Handle error if necessary
      console.error(error)
    } finally {
      setIsLoading(false) // Set loading to false when the request completes
    }
  }

  return (
    &lt;form onSubmit={onSubmit}&gt;
      &lt;input type="text" name="name" /&gt;
      &lt;button type="submit" disabled={isLoading}&gt;
        {isLoading ? 'Loading...' : 'Submit'}
      &lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/index.jsx"'><code>import React, { useState } from 'react'

export default function Page() {
  const [isLoading, setIsLoading] = useState(false)

  async function onSubmit(event) {
    event.preventDefault()
    setIsLoading(true) // Set loading to true when the request starts

    try {
      const formData = new FormData(event.currentTarget)
      const response = await fetch('/api/submit', {
        method: 'POST',
        body: formData,
      })

      // Handle response if necessary
      const data = await response.json()
      // ...
    } catch (error) {
      // Handle error if necessary
      console.error(error)
    } finally {
      setIsLoading(false) // Set loading to false when the request completes
    }
  }

  return (
    &lt;form onSubmit={onSubmit}&gt;
      &lt;input type="text" name="name" /&gt;
      &lt;button type="submit" disabled={isLoading}&gt;
        {isLoading ? 'Loading...' : 'Submit'}
      &lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<h3 id="redirecting">Redirecting</h3>
<p>If you would like to redirect the user to a different route after a mutation, you can <a href="#/docs/pages/building-your-application/routing/api-routes#response-helpers"><code>redirect</code></a> to any absolute or relative URL:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="pages/api/submit.ts"'><code>import type { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const id = await addPost()
  res.redirect(307, \`/post/\${id}\`)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="pages/api/submit.js"'><code>export default async function handler(req, res) {
  const id = await addPost()
  res.redirect(307, \`/post/\${id}\`)
}</code></pre>
`
})
