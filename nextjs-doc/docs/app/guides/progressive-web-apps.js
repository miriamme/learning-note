registerDocument("/docs/app/guides/progressive-web-apps", {
  ko: `<p>Progressive Web Application (PWAs)는 네이티브 모바일 앱의 기능과 사용자 경험과 결합된 웹 애플리케이션의 가용성과 접근성을 제공합니다. Next.js를 사용하면 여러 코드베이스 또는 앱 스토어 승인이 필요없는 모든 플랫폼에서 원활하고 앱처럼 경험을 제공 할 수 있습니다.</p>
<p>PWAs가 당신을 허용하도록</p>
<ul>
<li>앱 스토어 승인 없이 즉시 업데이트</li>
<li>단일 codebase를 가진 cross-platform 신청을 창조하십시오</li>
<li>홈 화면 설치 및 푸시 알림과 같은 기본 기능 제공</li>
</ul>
<h2 id="creating-a-pwa-with-nextjs">다음으로 PWA 만들기.js</h2>
<h3 id="1-creating-the-web-app-manifest">1. 웹 앱 만들기</h3>
<p>Next.js는 App Router를 사용하여 웹 앱이 나타날 수 있도록 내장된 지원을 제공합니다. 정적 또는 동적 표시 파일 중 하나를 만들 수 있습니다. <a href="#/docs/app/api-reference/file-conventions/metadata/manifest">↗ web app manifest</a></p>
<p>예를 들어, <code>app/manifest.ts</code> 또는 <code>app/manifest.json</code> 파일을 만듭니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/manifest.ts"'><code>import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Next.js PWA',
    short_name: 'NextPWA',
    description: 'A Progressive Web App built with Next.js',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#000000',
    icons: [
      {
        src: '/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/manifest.js"'><code>export default function manifest() {
  return {
    name: 'Next.js PWA',
    short_name: 'NextPWA',
    description: 'A Progressive Web App built with Next.js',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#000000',
    icons: [
      {
        src: '/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}</code></pre>
<p>이 파일은 이름, 아이콘에 대한 정보를 포함해야하며, 사용자 장치의 아이콘으로 표시되어야합니다. 이것은 사용자가 가정 화면에 PWA를 설치 할 수 있도록하며, 기본 앱과 같은 경험을 제공합니다.</p>
<p>다른 아이콘 세트를 만들고 <code>public/</code> 폴더에서 생성 된 파일을 만들 수있는 favicon 발전기와 같은 도구를 사용할 수 있습니다. <a href="https://realfavicongenerator.net/">↗ favicon generators</a></p>
<h3 id="2-implementing-web-push-notifications">2. 웹 푸시 알림 구현</h3>
<p>웹 푸시 알림은 다음과 같은 모든 현대 브라우저와 함께 지원됩니다.</p>
<ul>
<li>iOS 16.4+ 홈 화면에 설치된 애플리케이션</li>
<li>macOS 13 이상 Safari 16</li>
<li>Chromium 기반 브라우저</li>
<li>Firefox</li>
</ul>
<p>PWA는 기본 앱에 사용할 수 있는 대안을 만듭니다. 그렇지만 오프라인 지원 없이 프롬프트를 트리거할 수 있습니다.</p>
<p>웹 푸시 알림은 앱을 사용하여 적극적으로 사용할 때도 재사용 사용자를 다시 사용할 수 있습니다. 다음은 Next.js 애플리케이션에서 구현하는 방법 :</p>
<p>먼저 <code>app/page.tsx</code>의 메인 페이지 컴포넌트을 만들 수 있습니다. 더 나은 이해를 위해 더 작은 부분으로 끊을 것입니다. 먼저, 우리는 우리가 필요로 할 가져오기 및 유틸리티의 일부를 추가 할 것입니다. 참조된 Server Actions가 아직 존재하지 않는 것이 좋습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang="tsx"><code>'use client'

import { useState, useEffect } from 'react'
import { subscribeUser, unsubscribeUser, sendNotification } from './actions'

function urlBase64ToUint8Array(base64String: string) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4)
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/')

  const rawData = window.atob(base64)
  const outputArray = new Uint8Array(rawData.length)

  for (let i = 0; i &lt; rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i)
  }
  return outputArray
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang="jsx"><code>'use client'

import { useState, useEffect } from 'react'
import { subscribeUser, unsubscribeUser, sendNotification } from './actions'

function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4)
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/')

  const rawData = window.atob(base64)
  const outputArray = new Uint8Array(rawData.length)

  for (let i = 0; i &lt; rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i)
  }
  return outputArray
}</code></pre>
<p>이제 하위를 관리 할 컴포넌트를 추가하자, unsubscribing, 그리고 푸시 알림을 전송.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang="tsx"><code>function PushNotificationManager() {
  const [isSupported, setIsSupported] = useState(false)
  const [subscription, setSubscription] = useState&lt;PushSubscription | null&gt;(
    null
  )
  const [message, setMessage] = useState('')

  useEffect(() =&gt; {
    if ('serviceWorker' in navigator &amp;&amp; 'PushManager' in window) {
      setIsSupported(true)
      registerServiceWorker()
    }
  }, [])

  async function registerServiceWorker() {
    const registration = await navigator.serviceWorker.register(
      new URL('../lib/service-worker.js', import.meta.url),
      {
        scope: '/',
        updateViaCache: 'none',
      }
    )
    const sub = await registration.pushManager.getSubscription()
    setSubscription(sub)
  }

  async function subscribeToPush() {
    const registration = await navigator.serviceWorker.ready
    const sub = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(
        process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!
      ),
    })
    setSubscription(sub)
    const serializedSub = JSON.parse(JSON.stringify(sub))
    await subscribeUser(serializedSub)
  }

  async function unsubscribeFromPush() {
    await subscription?.unsubscribe()
    setSubscription(null)
    await unsubscribeUser()
  }

  async function sendTestNotification() {
    if (subscription) {
      await sendNotification(message)
      setMessage('')
    }
  }

  if (!isSupported) {
    return &lt;p&gt;Push notifications are not supported in this browser.&lt;/p&gt;
  }

  return (
    &lt;div&gt;
      &lt;h3&gt;Push Notifications&lt;/h3&gt;
      {subscription ? (
        &lt;&gt;
          &lt;p&gt;You are subscribed to push notifications.&lt;/p&gt;
          &lt;button onClick={unsubscribeFromPush}&gt;Unsubscribe&lt;/button&gt;
          &lt;input
            type="text"
            placeholder="Enter notification message"
            value={message}
            onChange={(e) =&gt; setMessage(e.target.value)}
          /&gt;
          &lt;button onClick={sendTestNotification}&gt;Send Test&lt;/button&gt;
        &lt;/&gt;
      ) : (
        &lt;&gt;
          &lt;p&gt;You are not subscribed to push notifications.&lt;/p&gt;
          &lt;button onClick={subscribeToPush}&gt;Subscribe&lt;/button&gt;
        &lt;/&gt;
      )}
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang="jsx"><code>function PushNotificationManager() {
  const [isSupported, setIsSupported] = useState(false)
  const [subscription, setSubscription] = useState(null)
  const [message, setMessage] = useState('')

  useEffect(() =&gt; {
    if ('serviceWorker' in navigator &amp;&amp; 'PushManager' in window) {
      setIsSupported(true)
      registerServiceWorker()
    }
  }, [])

  async function registerServiceWorker() {
    const registration = await navigator.serviceWorker.register(
      new URL('../lib/service-worker.js', import.meta.url),
      {
        scope: '/',
        updateViaCache: 'none',
      }
    )
    const sub = await registration.pushManager.getSubscription()
    setSubscription(sub)
  }

  async function subscribeToPush() {
    const registration = await navigator.serviceWorker.ready
    const sub = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(
        process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY
      ),
    })
    setSubscription(sub)
    const serializedSub = JSON.parse(JSON.stringify(sub))
    await subscribeUser(serializedSub)
  }

  async function unsubscribeFromPush() {
    await subscription?.unsubscribe()
    setSubscription(null)
    await unsubscribeUser()
  }

  async function sendTestNotification() {
    if (subscription) {
      await sendNotification(message)
      setMessage('')
    }
  }

  if (!isSupported) {
    return &lt;p&gt;Push notifications are not supported in this browser.&lt;/p&gt;
  }

  return (
    &lt;div&gt;
      &lt;h3&gt;Push Notifications&lt;/h3&gt;
      {subscription ? (
        &lt;&gt;
          &lt;p&gt;You are subscribed to push notifications.&lt;/p&gt;
          &lt;button onClick={unsubscribeFromPush}&gt;Unsubscribe&lt;/button&gt;
          &lt;input
            type="text"
            placeholder="Enter notification message"
            value={message}
            onChange={(e) =&gt; setMessage(e.target.value)}
          /&gt;
          &lt;button onClick={sendTestNotification}&gt;Send Test&lt;/button&gt;
        &lt;/&gt;
      ) : (
        &lt;&gt;
          &lt;p&gt;You are not subscribed to push notifications.&lt;/p&gt;
          &lt;button onClick={subscribeToPush}&gt;Subscribe&lt;/button&gt;
        &lt;/&gt;
      )}
    &lt;/div&gt;
  )
}</code></pre>
<p>마지막으로 iOS 기기에 대한 메시지를 표시하는 컴포넌트를 만들고 가정 화면에 설치하도록 지시하고, 앱이 이미 설치되지 않은 경우만 표시하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang="tsx"><code>function InstallPrompt() {
  const [isIOS, setIsIOS] = useState(false)
  const [isStandalone, setIsStandalone] = useState(false)

  useEffect(() =&gt; {
    setIsIOS(
      /iPad|iPhone|iPod/.test(navigator.userAgent) &amp;&amp; !(window as any).MSStream
    )

    setIsStandalone(window.matchMedia('(display-mode: standalone)').matches)
  }, [])

  if (isStandalone) {
    return null // Don't show install button if already installed
  }

  return (
    &lt;div&gt;
      &lt;h3&gt;Install App&lt;/h3&gt;
      &lt;button&gt;Add to Home Screen&lt;/button&gt;
      {isIOS &amp;&amp; (
        &lt;p&gt;
          To install this app on your iOS device, tap the share button
          &lt;span role="img" aria-label="share icon"&gt;
            {' '}
            ⎋{' '}
          &lt;/span&gt;
          and then "Add to Home Screen"
          &lt;span role="img" aria-label="plus icon"&gt;
            {' '}
            ➕{' '}
          &lt;/span&gt;
          .
        &lt;/p&gt;
      )}
    &lt;/div&gt;
  )
}

export default function Page() {
  return (
    &lt;div&gt;
      &lt;PushNotificationManager /&gt;
      &lt;InstallPrompt /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang="jsx"><code>function InstallPrompt() {
  const [isIOS, setIsIOS] = useState(false)
  const [isStandalone, setIsStandalone] = useState(false)

  useEffect(() =&gt; {
    setIsIOS(/iPad|iPhone|iPod/.test(navigator.userAgent) &amp;&amp; !window.MSStream)

    setIsStandalone(window.matchMedia('(display-mode: standalone)').matches)
  }, [])

  if (isStandalone) {
    return null // Don't show install button if already installed
  }

  return (
    &lt;div&gt;
      &lt;h3&gt;Install App&lt;/h3&gt;
      &lt;button&gt;Add to Home Screen&lt;/button&gt;
      {isIOS &amp;&amp; (
        &lt;p&gt;
          To install this app on your iOS device, tap the share button
          &lt;span role="img" aria-label="share icon"&gt;
            {' '}
            ⎋{' '}
          &lt;/span&gt;
          and then "Add to Home Screen"
          &lt;span role="img" aria-label="plus icon"&gt;
            {' '}
            ➕{' '}
          &lt;/span&gt;
          .
        &lt;/p&gt;
      )}
    &lt;/div&gt;
  )
}

export default function Page() {
  return (
    &lt;div&gt;
      &lt;PushNotificationManager /&gt;
      &lt;InstallPrompt /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>이제이 파일 호출을 Server Actions를 만들 수 있습니다.</p>
<h3 id="3-implementing-server-actions">3. Server Actions 구현</h3>
<p><code>app/actions.ts</code>에서 작업을 포함 할 새 파일을 만듭니다. 이 파일은 구독, 삭제 구독 및 알림을 처리 할 것입니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/actions.ts"'><code>'use server'

import webpush from 'web-push'

webpush.setVapidDetails(
  '&lt;mailto:your-email@example.com&gt;',
  process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!,
  process.env.VAPID_PRIVATE_KEY!
)

let subscription: PushSubscription | null = null

export async function subscribeUser(sub: PushSubscription) {
  subscription = sub
  // In a production environment, you would want to store the subscription in a database
  // For example: await db.subscriptions.create({ data: sub })
  return { success: true }
}

export async function unsubscribeUser() {
  subscription = null
  // In a production environment, you would want to remove the subscription from the database
  // For example: await db.subscriptions.delete({ where: { ... } })
  return { success: true }
}

export async function sendNotification(message: string) {
  if (!subscription) {
    throw new Error('No subscription available')
  }

  try {
    await webpush.sendNotification(
      subscription,
      JSON.stringify({
        title: 'Test Notification',
        body: message,
        icon: '/icon.png',
      })
    )
    return { success: true }
  } catch (error) {
    console.error('Error sending push notification:', error)
    return { success: false, error: 'Failed to send notification' }
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/actions.js"'><code>'use server'

import webpush from 'web-push'

webpush.setVapidDetails(
  '&lt;mailto:your-email@example.com&gt;',
  process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY,
  process.env.VAPID_PRIVATE_KEY
)

let subscription = null

export async function subscribeUser(sub) {
  subscription = sub
  // In a production environment, you would want to store the subscription in a database
  // For example: await db.subscriptions.create({ data: sub })
  return { success: true }
}

export async function unsubscribeUser() {
  subscription = null
  // In a production environment, you would want to remove the subscription from the database
  // For example: await db.subscriptions.delete({ where: { ... } })
  return { success: true }
}

export async function sendNotification(message) {
  if (!subscription) {
    throw new Error('No subscription available')
  }

  try {
    await webpush.sendNotification(
      subscription,
      JSON.stringify({
        title: 'Test Notification',
        body: message,
        icon: '/icon.png',
      })
    )
    return { success: true }
  } catch (error) {
    console.error('Error sending push notification:', error)
    return { success: false, error: 'Failed to send notification' }
  }
}</code></pre>
<p>알림을 보내면 서비스 작업자가 처리됩니다.</p>
<p>생산 환경에서 서버 재시작을 통해 지속되는 데이터베이스에 가입을 저장하고 여러 사용자의 구독을 관리 할 수 있습니다.</p>
<h3 id="4-generating-vapid-keys">4. VAPID 열쇠 생성</h3>
<p>Web Push API를 사용하려면 <a href="https://vapidkeys.com/">VAPID</a> 키를 생성해야 합니다. 가장 간단한 방법은 웹 푸시 CLI를 직접 사용하는 것입니다.</p>
<p>첫째, 글로벌 웹 푸시를 설치:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add -g web-push</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install -g web-push</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn global add web-push</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add -g web-push</code></pre>
<p>실행하여 VAPID 키를 생성:</p>
<pre data-lang='bash title="Terminal"'><code>web-push generate-vapid-keys</code></pre>
<p>출력을 복사하고 <code>.env</code> 파일로 키를 붙여 넣으십시오.</p>
<pre data-lang=""><code>NEXT_PUBLIC_VAPID_PUBLIC_KEY=your_public_key_here
VAPID_PRIVATE_KEY=your_private_key_here</code></pre>
<h3 id="5-creating-a-service-worker">5. 서비스 노동자 만들기</h3>
<p>서비스 노동자를 위한 <code>lib/service-worker.js</code> 파일을 만드십시오:</p>
<pre data-lang='js title="lib/service-worker.js"'><code>self.addEventListener('push', function (event) {
  if (event.data) {
    const data = event.data.json()
    const options = {
      body: data.body,
      icon: data.icon || '/icon.png',
      badge: '/badge.png',
      vibrate: [100, 50, 100],
      data: {
        dateOfArrival: Date.now(),
        primaryKey: '2',
      },
    }
    event.waitUntil(self.registration.showNotification(data.title, options))
  }
})

self.addEventListener('notificationclick', function (event) {
  console.log('Notification click received.')
  event.notification.close()
  event.waitUntil(clients.openWindow('&lt;https://your-website.com&gt;'))
})</code></pre>
<p>이 서비스 노동자는 사용자 정의 이미지 및 알림을 지원합니다. 그것은 들어오는 푸시 이벤트와 알림 클릭을 처리합니다.</p>
<ul>
<li><code>icon</code> 및 <code>badge</code> 속성을 사용하여 알림에 대한 사용자 정의 아이콘을 설정할 수 있습니다.</li>
<li><code>vibrate</code> 패턴은 지원되는 장치에 맞춤 진동 경고를 만들 수 있습니다.</li>
<li><code>data</code> 속성을 사용하여 추가 <code>data</code>을 사용하여 알림에 첨부할 수 있습니다.</li>
</ul>
<p>다른 장치와 브라우저에서 예상대로 행동을 보장하기 위해 서비스 작업자를 완전히 테스트하십시오. 또한, <code>'https://your-website.com'</code> 링크를 업데이트하려면, 귀하의 애플리케이션에 적합한 URL에 알림 이벤트 청취자에 링크하십시오.</p>
<h3 id="6-adding-to-home-screen">6. 홈 화면에 추가</h3>
<p>단계 2에서 정의 된 <code>InstallPrompt</code> 컴포넌트는 iOS 기기에 대한 메시지를 보여줍니다. 가정 화면에 설치하도록 지시합니다.</p>
<p>애플리케이션을 모바일 홈 화면에 설치할 수 있도록, 당신은해야 합니다:</p>
<ol>
<li>유효한 웹 앱이 나타났습니다 (단계 1)</li>
<li>HTTPS를 통해 제공된 웹 사이트</li>
</ol>
<p>현대 브라우저는 이러한 표준이 충족 될 때 사용자에게 설치 프롬프트를 자동으로 표시합니다. <a href="https://developer.mozilla.org/en-US/docs/Web/API/Window/beforeinstallprompt_event">beforeinstallprompt</a>을 가진 사용자 지정 설치 버튼을 제공 할 수 있지만, 우리는이 브라우저와 플랫폼 (도 Safari iOS에서 작동하지 않습니다)를 교차하지 않는 것이 좋습니다.</p>
<h3 id="7-testing-locally">로컬 테스트 7.</h3>
<p>로컬로 알림을 볼 수 있도록, 그를 보장합니다:</p>
<ul>
<li>로컬에서 HTTPS로 실행하는 것 <a href="#/docs/app/api-reference/cli/next#using-https-during-development">↗ running locally with HTTPS</a><ul>
<li>테스트에 대한 <code>next dev --experimental-https</code> 사용</li>
</ul>
</li>
<li>브라우저(Chrome, Safari, Firefox)는 알림을 활성화했습니다.<ul>
<li>현지에서 신속하게 사용할 수 있는 권한은 알림을 사용할 수 있습니다.</li>
<li>알림은 전 세계 브라우저에 대한 책임을 지지 않습니다.</li>
<li>아직 알림을 보지 않는 경우, 다른 브라우저를 사용하여 디버그를 시도하십시오.</li>
</ul>
</li>
</ul>
<h3 id="8-securing-your-application">8. 당신의 신청을 Securing</h3>
<p>보안은 PWAs에 대한 웹 애플리케이션의 중요한 측면입니다. Next.js는 <code>next.config.js</code> 파일을 사용하여 보안 헤더를 구성 할 수 있습니다. 예를 들어:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
      {
        source: '/sw.js',
        headers: [
          {
            key: 'Content-Type',
            value: 'application/javascript; charset=utf-8',
          },
          {
            key: 'Cache-Control',
            value: 'no-cache, no-store, must-revalidate',
          },
          {
            key: 'Content-Security-Policy',
            value: "default-src 'self'; script-src 'self'",
          },
        ],
      },
    ]
  },
}</code></pre>
<p>이 옵션의 각을 따라 가자 :</p>
<ol>
<li>Global Headers (모든 경로에 적용):<ol>
<li><code>X-Content-Type-Options: nosniff</code>: MIME 유형 스니핑 방지, 악성 파일 업로드의 위험을 감소.</li>
<li><code>X-Frame-Options: DENY</code>: iframe에 내장 된 사이트에서 사이트를 방지하여 clickjacking 공격에 대한 보호.</li>
<li><code>Referrer-Policy: strict-origin-when-cross-origin</code>: 얼마나 많은 참조 정보를 요청, 보안 및 기능을 균형으로 포함 하는 제어.</li>
</ol>
</li>
<li>Service Worker Specific Headers<ol>
<li><code>Content-Type: application/javascript; charset=utf-8</code>: 서비스 노동자가 JavaScript로 올바르게 해석됩니다.</li>
<li><code>Cache-Control: no-cache, no-store, must-revalidate</code>: 서비스 노동자의 캐싱을 방지, 사용자가 항상 최신 버전을 얻을 수 있도록.</li>
<li><code>Content-Security-Policy: default-src 'self'; script-src 'self'</code>: 서비스 노동자를 위한 엄격한 내용 보안 정책을 시행하고, 동일한 근원에서 스크립트를 허용하는.</li>
</ol>
</li>
</ol>
<p>Next.js와 <a href="#/docs/app/guides/content-security-policy">Content Security Policies</a>를 정의하는 방법에 대해 자세히 알아보십시오.</p>
<h2 id="extending-your-pwa">PWA를 확장</h2>
<ol>
<li>PWA Capabilities: PWA는 고급 기능을 제공하기 위해 다양한 웹 API를 활용할 수 있습니다. 배경 동기화, 주기적인 배경 동기화, 또는 파일 시스템 액세스 API와 같은 기능을 탐구하여 애플리케이션을 향상시킵니다. PWA 기능에 대한 영감과 최신 정보를 원하시면, 오늘 PWA Can Do와 같은 리소스를 참조할 수 있습니다. <a href="https://whatpwacando.today/">↗ What PWA Can Do Today</a></li>
<li>Static Exports: 애플리케이션이 서버를 실행하지 않으면 파일의 정적 내보내기을 사용한다면, 이 변경을 활성화하기 위해 Next.js 구성을 업데이트할 수 있습니다. Next.js Static Export 문서에서 자세히 알아보세요. 그러나 Server Actions에서 외부 API를 호출하고 정의된 헤더를 프록시로 이동해야 합니다. <a href="#/docs/app/guides/static-exports">↗ Next.js Static Export documentation</a></li>
<li>오프라인 지원: Next.js는 <a href="#/docs/app/api-reference/functions/use-offline">useOffline</a> 후크 실험을 제공하고 <a href="#/docs/app/api-reference/config/next-config-js/useOffline">experimental.useOffline</a> 구성을 일치하여 장애된 항법 및 서버 동작 요청의 자동적인 리핑을 제공합니다. 풀 서비스 기반 오프라인 캐싱을 위해, 하나의 옵션은 <a href="https://github.com/serwist/serwist/tree/main/examples/next-turbo-basic">Turbopack</a> 및 웹팩 모두에 대한 Next.js 통합 예제를 제공하는 <a href="https://github.com/serwist/serwist">Serwist</a>입니다. <a href="https://github.com/serwist/serwist/tree/main/examples/next-basic">↗ webpack</a></li>
<li>보안 고려 사항: 서비스 작업자가 제대로 안전된다는 것을 보증합니다. 이것은 HTTPS를 사용하여 푸시 메시지의 소스를 검증하고 적절한 오류 처리를 구현합니다.</li>
<li>사용자 경험: 프로그레시브 향상 기술을 구현하여 앱이 사용자의 브라우저에서 지원되지 않을 때도 잘 작동하도록 합니다.</li>
</ol>
<ul>
<li>appear.json: appear.json 파일을 위한 API 참고. <a href="#/docs/app/api-reference/file-conventions/metadata/manifest">↗ manifest.json</a></li>
</ul>
`,
  en: `<p>Progressive Web Applications (PWAs) offer the reach and accessibility of web applications combined with the features and user experience of native mobile apps. With Next.js, you can create PWAs that provide a seamless, app-like experience across all platforms without the need for multiple codebases or app store approvals.</p>
<p>PWAs allow you to:</p>
<ul>
<li>Deploy updates instantly without waiting for app store approval</li>
<li>Create cross-platform applications with a single codebase</li>
<li>Provide native-like features such as home screen installation and push notifications</li>
</ul>
<h2 id="creating-a-pwa-with-nextjs">Creating a PWA with Next.js</h2>
<h3 id="1-creating-the-web-app-manifest">1. Creating the Web App Manifest</h3>
<p>Next.js provides built-in support for creating a <a href="#/docs/app/api-reference/file-conventions/metadata/manifest">web app manifest</a> using the App Router. You can create either a static or dynamic manifest file:</p>
<p>For example, create a <code>app/manifest.ts</code> or <code>app/manifest.json</code> file:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/manifest.ts"'><code>import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Next.js PWA',
    short_name: 'NextPWA',
    description: 'A Progressive Web App built with Next.js',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#000000',
    icons: [
      {
        src: '/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/manifest.js"'><code>export default function manifest() {
  return {
    name: 'Next.js PWA',
    short_name: 'NextPWA',
    description: 'A Progressive Web App built with Next.js',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#000000',
    icons: [
      {
        src: '/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}</code></pre>
<p>This file should contain information about the name, icons, and how it should be displayed as an icon on the user's device. This will allow users to install your PWA on their home screen, providing a native app-like experience.</p>
<p>You can use tools like <a href="https://realfavicongenerator.net/">favicon generators</a> to create the different icon sets and place the generated files in your <code>public/</code> folder.</p>
<h3 id="2-implementing-web-push-notifications">2. Implementing Web Push Notifications</h3>
<p>Web Push Notifications are supported with all modern browsers, including:</p>
<ul>
<li>iOS 16.4+ for applications installed to the home screen</li>
<li>Safari 16 for macOS 13 or later</li>
<li>Chromium based browsers</li>
<li>Firefox</li>
</ul>
<p>This makes PWAs a viable alternative to native apps. Notably, you can trigger install prompts without needing offline support.</p>
<p>Web Push Notifications allow you to re-engage users even when they're not actively using your app. Here's how to implement them in a Next.js application:</p>
<p>First, let's create the main page component in <code>app/page.tsx</code>. We'll break it down into smaller parts for better understanding. First, we’ll add some of the imports and utilities we’ll need. It’s okay that the referenced Server Actions do not yet exist:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang="tsx"><code>'use client'

import { useState, useEffect } from 'react'
import { subscribeUser, unsubscribeUser, sendNotification } from './actions'

function urlBase64ToUint8Array(base64String: string) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4)
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/')

  const rawData = window.atob(base64)
  const outputArray = new Uint8Array(rawData.length)

  for (let i = 0; i &lt; rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i)
  }
  return outputArray
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang="jsx"><code>'use client'

import { useState, useEffect } from 'react'
import { subscribeUser, unsubscribeUser, sendNotification } from './actions'

function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4)
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/')

  const rawData = window.atob(base64)
  const outputArray = new Uint8Array(rawData.length)

  for (let i = 0; i &lt; rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i)
  }
  return outputArray
}</code></pre>
<p>Let’s now add a component to manage subscribing, unsubscribing, and sending push notifications.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang="tsx"><code>function PushNotificationManager() {
  const [isSupported, setIsSupported] = useState(false)
  const [subscription, setSubscription] = useState&lt;PushSubscription | null&gt;(
    null
  )
  const [message, setMessage] = useState('')

  useEffect(() =&gt; {
    if ('serviceWorker' in navigator &amp;&amp; 'PushManager' in window) {
      setIsSupported(true)
      registerServiceWorker()
    }
  }, [])

  async function registerServiceWorker() {
    const registration = await navigator.serviceWorker.register(
      new URL('../lib/service-worker.js', import.meta.url),
      {
        scope: '/',
        updateViaCache: 'none',
      }
    )
    const sub = await registration.pushManager.getSubscription()
    setSubscription(sub)
  }

  async function subscribeToPush() {
    const registration = await navigator.serviceWorker.ready
    const sub = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(
        process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!
      ),
    })
    setSubscription(sub)
    const serializedSub = JSON.parse(JSON.stringify(sub))
    await subscribeUser(serializedSub)
  }

  async function unsubscribeFromPush() {
    await subscription?.unsubscribe()
    setSubscription(null)
    await unsubscribeUser()
  }

  async function sendTestNotification() {
    if (subscription) {
      await sendNotification(message)
      setMessage('')
    }
  }

  if (!isSupported) {
    return &lt;p&gt;Push notifications are not supported in this browser.&lt;/p&gt;
  }

  return (
    &lt;div&gt;
      &lt;h3&gt;Push Notifications&lt;/h3&gt;
      {subscription ? (
        &lt;&gt;
          &lt;p&gt;You are subscribed to push notifications.&lt;/p&gt;
          &lt;button onClick={unsubscribeFromPush}&gt;Unsubscribe&lt;/button&gt;
          &lt;input
            type="text"
            placeholder="Enter notification message"
            value={message}
            onChange={(e) =&gt; setMessage(e.target.value)}
          /&gt;
          &lt;button onClick={sendTestNotification}&gt;Send Test&lt;/button&gt;
        &lt;/&gt;
      ) : (
        &lt;&gt;
          &lt;p&gt;You are not subscribed to push notifications.&lt;/p&gt;
          &lt;button onClick={subscribeToPush}&gt;Subscribe&lt;/button&gt;
        &lt;/&gt;
      )}
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang="jsx"><code>function PushNotificationManager() {
  const [isSupported, setIsSupported] = useState(false)
  const [subscription, setSubscription] = useState(null)
  const [message, setMessage] = useState('')

  useEffect(() =&gt; {
    if ('serviceWorker' in navigator &amp;&amp; 'PushManager' in window) {
      setIsSupported(true)
      registerServiceWorker()
    }
  }, [])

  async function registerServiceWorker() {
    const registration = await navigator.serviceWorker.register(
      new URL('../lib/service-worker.js', import.meta.url),
      {
        scope: '/',
        updateViaCache: 'none',
      }
    )
    const sub = await registration.pushManager.getSubscription()
    setSubscription(sub)
  }

  async function subscribeToPush() {
    const registration = await navigator.serviceWorker.ready
    const sub = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(
        process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY
      ),
    })
    setSubscription(sub)
    const serializedSub = JSON.parse(JSON.stringify(sub))
    await subscribeUser(serializedSub)
  }

  async function unsubscribeFromPush() {
    await subscription?.unsubscribe()
    setSubscription(null)
    await unsubscribeUser()
  }

  async function sendTestNotification() {
    if (subscription) {
      await sendNotification(message)
      setMessage('')
    }
  }

  if (!isSupported) {
    return &lt;p&gt;Push notifications are not supported in this browser.&lt;/p&gt;
  }

  return (
    &lt;div&gt;
      &lt;h3&gt;Push Notifications&lt;/h3&gt;
      {subscription ? (
        &lt;&gt;
          &lt;p&gt;You are subscribed to push notifications.&lt;/p&gt;
          &lt;button onClick={unsubscribeFromPush}&gt;Unsubscribe&lt;/button&gt;
          &lt;input
            type="text"
            placeholder="Enter notification message"
            value={message}
            onChange={(e) =&gt; setMessage(e.target.value)}
          /&gt;
          &lt;button onClick={sendTestNotification}&gt;Send Test&lt;/button&gt;
        &lt;/&gt;
      ) : (
        &lt;&gt;
          &lt;p&gt;You are not subscribed to push notifications.&lt;/p&gt;
          &lt;button onClick={subscribeToPush}&gt;Subscribe&lt;/button&gt;
        &lt;/&gt;
      )}
    &lt;/div&gt;
  )
}</code></pre>
<p>Finally, let’s create a component to show a message for iOS devices to instruct them to install to their home screen, and only show this if the app is not already installed.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang="tsx"><code>function InstallPrompt() {
  const [isIOS, setIsIOS] = useState(false)
  const [isStandalone, setIsStandalone] = useState(false)

  useEffect(() =&gt; {
    setIsIOS(
      /iPad|iPhone|iPod/.test(navigator.userAgent) &amp;&amp; !(window as any).MSStream
    )

    setIsStandalone(window.matchMedia('(display-mode: standalone)').matches)
  }, [])

  if (isStandalone) {
    return null // Don't show install button if already installed
  }

  return (
    &lt;div&gt;
      &lt;h3&gt;Install App&lt;/h3&gt;
      &lt;button&gt;Add to Home Screen&lt;/button&gt;
      {isIOS &amp;&amp; (
        &lt;p&gt;
          To install this app on your iOS device, tap the share button
          &lt;span role="img" aria-label="share icon"&gt;
            {' '}
            ⎋{' '}
          &lt;/span&gt;
          and then "Add to Home Screen"
          &lt;span role="img" aria-label="plus icon"&gt;
            {' '}
            ➕{' '}
          &lt;/span&gt;
          .
        &lt;/p&gt;
      )}
    &lt;/div&gt;
  )
}

export default function Page() {
  return (
    &lt;div&gt;
      &lt;PushNotificationManager /&gt;
      &lt;InstallPrompt /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang="jsx"><code>function InstallPrompt() {
  const [isIOS, setIsIOS] = useState(false)
  const [isStandalone, setIsStandalone] = useState(false)

  useEffect(() =&gt; {
    setIsIOS(/iPad|iPhone|iPod/.test(navigator.userAgent) &amp;&amp; !window.MSStream)

    setIsStandalone(window.matchMedia('(display-mode: standalone)').matches)
  }, [])

  if (isStandalone) {
    return null // Don't show install button if already installed
  }

  return (
    &lt;div&gt;
      &lt;h3&gt;Install App&lt;/h3&gt;
      &lt;button&gt;Add to Home Screen&lt;/button&gt;
      {isIOS &amp;&amp; (
        &lt;p&gt;
          To install this app on your iOS device, tap the share button
          &lt;span role="img" aria-label="share icon"&gt;
            {' '}
            ⎋{' '}
          &lt;/span&gt;
          and then "Add to Home Screen"
          &lt;span role="img" aria-label="plus icon"&gt;
            {' '}
            ➕{' '}
          &lt;/span&gt;
          .
        &lt;/p&gt;
      )}
    &lt;/div&gt;
  )
}

export default function Page() {
  return (
    &lt;div&gt;
      &lt;PushNotificationManager /&gt;
      &lt;InstallPrompt /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>Now, let’s create the Server Actions which this file calls.</p>
<h3 id="3-implementing-server-actions">3. Implementing Server Actions</h3>
<p>Create a new file to contain your actions at <code>app/actions.ts</code>. This file will handle creating subscriptions, deleting subscriptions, and sending notifications.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/actions.ts"'><code>'use server'

import webpush from 'web-push'

webpush.setVapidDetails(
  '&lt;mailto:your-email@example.com&gt;',
  process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!,
  process.env.VAPID_PRIVATE_KEY!
)

let subscription: PushSubscription | null = null

export async function subscribeUser(sub: PushSubscription) {
  subscription = sub
  // In a production environment, you would want to store the subscription in a database
  // For example: await db.subscriptions.create({ data: sub })
  return { success: true }
}

export async function unsubscribeUser() {
  subscription = null
  // In a production environment, you would want to remove the subscription from the database
  // For example: await db.subscriptions.delete({ where: { ... } })
  return { success: true }
}

export async function sendNotification(message: string) {
  if (!subscription) {
    throw new Error('No subscription available')
  }

  try {
    await webpush.sendNotification(
      subscription,
      JSON.stringify({
        title: 'Test Notification',
        body: message,
        icon: '/icon.png',
      })
    )
    return { success: true }
  } catch (error) {
    console.error('Error sending push notification:', error)
    return { success: false, error: 'Failed to send notification' }
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/actions.js"'><code>'use server'

import webpush from 'web-push'

webpush.setVapidDetails(
  '&lt;mailto:your-email@example.com&gt;',
  process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY,
  process.env.VAPID_PRIVATE_KEY
)

let subscription = null

export async function subscribeUser(sub) {
  subscription = sub
  // In a production environment, you would want to store the subscription in a database
  // For example: await db.subscriptions.create({ data: sub })
  return { success: true }
}

export async function unsubscribeUser() {
  subscription = null
  // In a production environment, you would want to remove the subscription from the database
  // For example: await db.subscriptions.delete({ where: { ... } })
  return { success: true }
}

export async function sendNotification(message) {
  if (!subscription) {
    throw new Error('No subscription available')
  }

  try {
    await webpush.sendNotification(
      subscription,
      JSON.stringify({
        title: 'Test Notification',
        body: message,
        icon: '/icon.png',
      })
    )
    return { success: true }
  } catch (error) {
    console.error('Error sending push notification:', error)
    return { success: false, error: 'Failed to send notification' }
  }
}</code></pre>
<p>Sending a notification will be handled by our service worker, created in step 5.</p>
<p>In a production environment, you would want to store the subscription in a database for persistence across server restarts and to manage multiple users' subscriptions.</p>
<h3 id="4-generating-vapid-keys">4. Generating VAPID Keys</h3>
<p>To use the Web Push API, you need to generate <a href="https://vapidkeys.com/">VAPID</a> keys. The simplest way is to use the web-push CLI directly:</p>
<p>First, install web-push globally:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add -g web-push</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install -g web-push</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn global add web-push</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add -g web-push</code></pre>
<p>Generate the VAPID keys by running:</p>
<pre data-lang='bash title="Terminal"'><code>web-push generate-vapid-keys</code></pre>
<p>Copy the output and paste the keys into your <code>.env</code> file:</p>
<pre data-lang=""><code>NEXT_PUBLIC_VAPID_PUBLIC_KEY=your_public_key_here
VAPID_PRIVATE_KEY=your_private_key_here</code></pre>
<h3 id="5-creating-a-service-worker">5. Creating a Service Worker</h3>
<p>Create a <code>lib/service-worker.js</code> file for your service worker:</p>
<pre data-lang='js title="lib/service-worker.js"'><code>self.addEventListener('push', function (event) {
  if (event.data) {
    const data = event.data.json()
    const options = {
      body: data.body,
      icon: data.icon || '/icon.png',
      badge: '/badge.png',
      vibrate: [100, 50, 100],
      data: {
        dateOfArrival: Date.now(),
        primaryKey: '2',
      },
    }
    event.waitUntil(self.registration.showNotification(data.title, options))
  }
})

self.addEventListener('notificationclick', function (event) {
  console.log('Notification click received.')
  event.notification.close()
  event.waitUntil(clients.openWindow('&lt;https://your-website.com&gt;'))
})</code></pre>
<p>This service worker supports custom images and notifications. It handles incoming push events and notification clicks.</p>
<ul>
<li>You can set custom icons for notifications using the <code>icon</code> and <code>badge</code> properties.</li>
<li>The <code>vibrate</code> pattern can be adjusted to create custom vibration alerts on supported devices.</li>
<li>Additional data can be attached to the notification using the <code>data</code> property.</li>
</ul>
<p>Remember to test your service worker thoroughly to ensure it behaves as expected across different devices and browsers. Also, make sure to update the <code>'https://your-website.com'</code> link in the <code>notificationclick</code> event listener to the appropriate URL for your application.</p>
<h3 id="6-adding-to-home-screen">6. Adding to Home Screen</h3>
<p>The <code>InstallPrompt</code> component defined in step 2 shows a message for iOS devices to instruct them to install to their home screen.</p>
<p>To ensure your application can be installed to a mobile home screen, you must have:</p>
<ol>
<li>A valid web app manifest (created in step 1)</li>
<li>The website served over HTTPS</li>
</ol>
<p>Modern browsers will automatically show an installation prompt to users when these criteria are met. You can provide a custom installation button with <a href="https://developer.mozilla.org/en-US/docs/Web/API/Window/beforeinstallprompt_event"><code>beforeinstallprompt</code></a>, however, we do not recommend this as it is not cross browser and platform (does not work on Safari iOS).</p>
<h3 id="7-testing-locally">7. Testing Locally</h3>
<p>To ensure you can view notifications locally, ensure that:</p>
<ul>
<li>You are <a href="#/docs/app/api-reference/cli/next#using-https-during-development">running locally with HTTPS</a><ul>
<li>Use <code>next dev --experimental-https</code> for testing</li>
</ul>
</li>
<li>Your browser (Chrome, Safari, Firefox) has notifications enabled<ul>
<li>When prompted locally, accept permissions to use notifications</li>
<li>Ensure notifications are not disabled globally for the entire browser</li>
<li>If you are still not seeing notifications, try using another browser to debug</li>
</ul>
</li>
</ul>
<h3 id="8-securing-your-application">8. Securing your application</h3>
<p>Security is a crucial aspect of any web application, especially for PWAs. Next.js allows you to configure security headers using the <code>next.config.js</code> file. For example:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
      {
        source: '/sw.js',
        headers: [
          {
            key: 'Content-Type',
            value: 'application/javascript; charset=utf-8',
          },
          {
            key: 'Cache-Control',
            value: 'no-cache, no-store, must-revalidate',
          },
          {
            key: 'Content-Security-Policy',
            value: "default-src 'self'; script-src 'self'",
          },
        ],
      },
    ]
  },
}</code></pre>
<p>Let’s go over each of these options:</p>
<ol>
<li>Global Headers (applied to all routes):<ol>
<li><code>X-Content-Type-Options: nosniff</code>: Prevents MIME type sniffing, reducing the risk of malicious file uploads.</li>
<li><code>X-Frame-Options: DENY</code>: Protects against clickjacking attacks by preventing your site from being embedded in iframes.</li>
<li><code>Referrer-Policy: strict-origin-when-cross-origin</code>: Controls how much referrer information is included with requests, balancing security and functionality.</li>
</ol>
</li>
<li>Service Worker Specific Headers:<ol>
<li><code>Content-Type: application/javascript; charset=utf-8</code>: Ensures the service worker is interpreted correctly as JavaScript.</li>
<li><code>Cache-Control: no-cache, no-store, must-revalidate</code>: Prevents caching of the service worker, ensuring users always get the latest version.</li>
<li><code>Content-Security-Policy: default-src 'self'; script-src 'self'</code>: Implements a strict Content Security Policy for the service worker, only allowing scripts from the same origin.</li>
</ol>
</li>
</ol>
<p>Learn more about defining <a href="#/docs/app/guides/content-security-policy">Content Security Policies</a> with Next.js.</p>
<h2 id="extending-your-pwa">Extending your PWA</h2>
<ol>
<li><strong>Exploring PWA Capabilities</strong>: PWAs can leverage various web APIs to provide advanced functionality. Consider exploring features like background sync, periodic background sync, or the File System Access API to enhance your application. For inspiration and up-to-date information on PWA capabilities, you can refer to resources like <a href="https://whatpwacando.today/">What PWA Can Do Today</a>.</li>
<li><strong>Static Exports:</strong> If your application requires not running a server, and instead using a static export of files, you can update the Next.js configuration to enable this change. Learn more in the <a href="#/docs/app/guides/static-exports">Next.js Static Export documentation</a>. However, you will need to move from Server Actions to calling an external API, as well as moving your defined headers to your proxy.</li>
<li><strong>Offline Support</strong>: Next.js provides an experimental <a href="#/docs/app/api-reference/functions/use-offline"><code>useOffline</code></a> hook and matching <a href="#/docs/app/api-reference/config/next-config-js/useOffline"><code>experimental.useOffline</code></a> config for connectivity-aware UI and automatic retries of failed navigation and Server Action requests. For full service-worker-based offline caching, one option is <a href="https://github.com/serwist/serwist">Serwist</a>, which provides Next.js integration examples for both <a href="https://github.com/serwist/serwist/tree/main/examples/next-turbo-basic">Turbopack</a> and <a href="https://github.com/serwist/serwist/tree/main/examples/next-basic">webpack</a>.</li>
<li><strong>Security Considerations</strong>: Ensure that your service worker is properly secured. This includes using HTTPS, validating the source of push messages, and implementing proper error handling.</li>
<li><strong>User Experience</strong>: Consider implementing progressive enhancement techniques to ensure your app works well even when certain PWA features are not supported by the user's browser.</li>
</ol>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/manifest">manifest.json</a>: API Reference for manifest.json file.</li>
</ul>
`
})
