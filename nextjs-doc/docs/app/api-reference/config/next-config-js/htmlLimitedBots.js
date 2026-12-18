registerDocument("/docs/app/api-reference/config/next-config-js/htmlLimitedBots", {
  ko: `<p><code>htmlLimitedBots</code> config는 사용자 에이전트가 Metadata 대신 Metadata를 차단할 수 있는 override를 제공합니다. <a href="#/docs/app/api-reference/functions/generate-metadata#streaming-metadata">↗ streaming metadata</a></p>
<p><a href="#/docs/app/api-reference/functions/generate-metadata">generateMetadata</a>의 메타데이터가 초기 HTML을 준비하지 않을 때, Next.js는 초기 UI 이후에 클라이언트에 스트림합니다. 일부 간단한 봇은 초기 HTML <code>&lt;head&gt;</code>에서 제시 할 메타 데이터를 필요로하고 나중에 스트림 태그를 읽지 못합니다. 이 HTML 제한 봇에서 요청을 위해 Next.js는 응답을 보내기 전에 메타 데이터를 기다릴 수 있으므로 초기 <code>&lt;head&gt;</code>에서 태그가 보장됩니다.</p>
<p>Next.js는 regex에 대한 요청의 <code>User-Agent</code> 헤더와 일치하여이 봇을 식별합니다. 기본 목록은 일반적인 HTML 제한 봇을 다룹니다. 대부분의 애플리케이션은이 옵션을 설정하지 않아야합니다. <a href="#/docs/app/api-reference/config/next-config-js/htmlLimitedBots#default-list">↗ default list</a></p>
<h2 id="when-to-override">과도하게 할 때</h2>
<p>봇이 기본 목록에서 지원이 누락되고 초기 HTML <code>&lt;head&gt;</code>의 메타데이터가 필요하면 <code>htmlLimitedBots</code>만 설정됩니다. <a href="#/docs/app/api-reference/config/next-config-js/htmlLimitedBots#default-list">↗ default list</a></p>
<p>봇이 미리 도구를 제공하면 신선한 스크랩을 트리거 할 수 있습니다. 메타데이터를 미스하면 HTML 제한 봇을 표시할 수 있지만 초기 HTML <code>&lt;head&gt;</code>의 메타데이터가 추가되기 전에 확인해야 합니다.</p>
<p>모든 알려진 봇을 나열하지 않고 크롤러이기 때문에 봇을 추가하지 마십시오. <code>Googlebot</code>, 예를 들어, 목록에 속하지 않습니다 : Next.js는 <code>Googlebot</code>이 스트림 된 메타 데이터를 읽는 것으로 확인했기 때문에 느린 힘을 발휘하고, 이익을 차단하는 응답을 강화합니다. <a href="#/docs/app/api-reference/functions/generate-metadata#streaming-metadata">↗ verified</a></p>
<blockquote>
<p>알아 두기</p>
<p>사용자 에이전트에 일치 하는 비용. 일치 요청은 <code>generateMetadata</code>을 기다리는 응답 시작 전에 해결하기 위해 스트리밍을 시작하므로 더 넓은 패턴은 모든 요청에 대한 느린 응답을 의미합니다. 또한 많은 그룹과 큰 regex 패턴은 모든 요청을 느리게 할 수 있습니다. 심지어 일치하지 않는 요청.</p>
</blockquote>
<h2 id="usage">사용법</h2>
<p><code>htmlLimitedBots</code> 구성은 기본 목록을 대체합니다. 두 개의 병합되지 않습니다. 아래 구성은 <code>MyMetadataBot</code> 또는 <code>MySimpleCrawler</code> 만 Metadata 차단을 받게됩니다. <a href="#/docs/app/api-reference/config/next-config-js/htmlLimitedBots#default-list">↗ default list</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const config: NextConfig = {
  // Replaces the default list entirely: only MyMetadataBot or MySimpleCrawler are matched
  htmlLimitedBots: /MyMetadataBot|MySimpleCrawler/,
}

export default config</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  // Replaces the default list entirely: only MyMetadataBot or MySimpleCrawler are matched
  htmlLimitedBots: /MyMetadataBot|MySimpleCrawler/,
}</code></pre>
<h2 id="default-list">기본 목록</h2>
<p>Next.js는 Bingbot, Twitterbot, Slackbot 등과 같은 사용자 에이전트와 HTML 제한 봇의 기본 regex를 포함합니다. <a href="https://github.com/vercel/next.js/blob/canary/packages/next/src/shared/lib/router/utils/html-bots.ts">↗ default regex of HTML-limited bots</a></p>
<h2 id="disabling">Disabling</h2>
<p>완전히 Metadata를 해제하려면:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const config: NextConfig = {
  // Replaces the default list entirely so that every user agent matches
  htmlLimitedBots: /.*/,
}

export default config</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  // Replaces the default list entirely so that every user agent matches
  htmlLimitedBots: /.*/,
}</code></pre>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td>15.2.0</td>
<td><code>htmlLimitedBots</code> 옵션이 도입되었습니다.</td>
</tr>
</tbody></table>
`,
  en: `<p>The <code>htmlLimitedBots</code> config lets you override which user agents must receive blocking metadata instead of <a href="#/docs/app/api-reference/functions/generate-metadata#streaming-metadata">streaming metadata</a>.</p>
<p>When metadata from <a href="#/docs/app/api-reference/functions/generate-metadata"><code>generateMetadata</code></a>
isn't ready with the initial HTML, Next.js streams it to the client after the
initial UI. Some simple bots require metadata to be present in the initial
HTML <code>&lt;head&gt;</code> and never read the tags streamed afterward. For requests from
these <strong>HTML-limited bots</strong>, Next.js waits for metadata to resolve before
sending the response, so the tags are guaranteed in the initial <code>&lt;head&gt;</code>.</p>
<p>Next.js identifies these bots by matching the request's <code>User-Agent</code> header
against a regex. The <a href="#/docs/app/api-reference/config/next-config-js/htmlLimitedBots#default-list">default list</a> covers common
HTML-limited bots, so most applications should not set this option.</p>
<h2 id="when-to-override">When to override</h2>
<p>Only set <code>htmlLimitedBots</code> if a bot you need to
support is missing from the <a href="#/docs/app/api-reference/config/next-config-js/htmlLimitedBots#default-list">default list</a> and is known to require metadata
in the initial HTML <code>&lt;head&gt;</code>.</p>
<p>If the bot provides a preview tool, use it to trigger a fresh scrape.
Missing metadata may indicate an HTML-limited bot, but confirm that it
requires metadata in the initial HTML <code>&lt;head&gt;</code> before adding it.</p>
<p>Do not try to list every known bot,
and do not add a bot just because it is a crawler. <code>Googlebot</code>, for example,
does not belong in the list: Next.js has
<a href="#/docs/app/api-reference/functions/generate-metadata#streaming-metadata">verified</a>
that Googlebot reads streamed metadata, so matching it only forces a slower,
blocking response with no benefit.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Matching a user agent has a cost. Matched requests wait for
<code>generateMetadata</code> to resolve before the response starts streaming, so a
broader pattern means slower responses for every request it matches. Also, large
regex patterns with many groups can slow down every request, even requests that don't match.</p>
</blockquote>
<h2 id="usage">Usage</h2>
<p>Configuring <code>htmlLimitedBots</code> replaces the <a href="#/docs/app/api-reference/config/next-config-js/htmlLimitedBots#default-list">default list</a>. The two are not merged.
The config below means only <code>MyMetadataBot</code> or <code>MySimpleCrawler</code> will receive blocking metadata:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const config: NextConfig = {
  // Replaces the default list entirely: only MyMetadataBot or MySimpleCrawler are matched
  htmlLimitedBots: /MyMetadataBot|MySimpleCrawler/,
}

export default config</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  // Replaces the default list entirely: only MyMetadataBot or MySimpleCrawler are matched
  htmlLimitedBots: /MyMetadataBot|MySimpleCrawler/,
}</code></pre>
<h2 id="default-list">Default list</h2>
<p>Next.js includes a <a href="https://github.com/vercel/next.js/blob/canary/packages/next/src/shared/lib/router/utils/html-bots.ts">default regex of HTML-limited bots</a> with user agents such as Bingbot, Twitterbot, Slackbot, etc.</p>
<h2 id="disabling">Disabling</h2>
<p>To fully disable streaming metadata:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const config: NextConfig = {
  // Replaces the default list entirely so that every user agent matches
  htmlLimitedBots: /.*/,
}

export default config</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  // Replaces the default list entirely so that every user agent matches
  htmlLimitedBots: /.*/,
}</code></pre>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td>15.2.0</td>
<td><code>htmlLimitedBots</code> option introduced.</td>
</tr>
</tbody></table>
`
})
