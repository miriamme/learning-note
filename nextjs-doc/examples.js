const examples = {
  installation: ['run-the-development-server', '첫 화면 바꾸기', 'app/page.tsx를 다음 코드로 바꾸고 저장하세요. 브라우저에 세 개의 학습 주제가 순서대로 나타납니다.', `export default function Home() {
  const topics = ['라우팅', '서버 컴포넌트', '데이터 가져오기']
  return (
    <main>
      <h1>나의 학습 노트</h1>
      <ol>{topics.map(topic => <li key={topic}>{topic}</li>)}</ol>
    </main>
  )
}`],
  'layouts-and-pages': ['creating-a-dynamic-segment', '주소에서 노트 번호 읽기', 'app/notes/[id]/page.tsx를 만들고 /notes/42로 이동하세요. 주소의 마지막 값이 제목에 표시됩니다.', `export default async function Note({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <h1>노트 {id}</h1>
}`],
  'server-and-client-components': ['when-to-use-server-and-client-components', '클릭 횟수 세기', 'app/Counter.tsx에 저장하세요. app/page.tsx에서 이 컴포넌트를 가져와 <Counter />를 렌더링하면 버튼만 클라이언트 상태를 관리합니다.', `'use client'

import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)
  return (
    <button onClick={() => setCount(n => n + 1)}>
      복습 {count}회
    </button>
  )
}`],
  'route-handlers': ['', '검색어를 JSON으로 반환하기', 'app/api/search/route.ts에 저장하고 /api/search?q=next를 열어 보세요. q가 비어 있으면 상태 코드 400을 반환합니다.', `export function GET(request: Request) {
  const q = new URL(request.url).searchParams.get('q')?.trim()
  if (!q) return Response.json({ error: '검색어가 필요합니다' }, { status: 400 })
  return Response.json({ query: q })
}`]
}
