// Node.js 20+ / 외부 패키지 설치 없이 실행
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from './vendor/marked.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));
const content = path.join(root, 'content');
const output = path.join(root, 'dist');
const read = file => fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
const escape = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const template = read(path.join(root, 'theme', 'page.html'));
const markup = /(?<comment><!--[\s\S]*?-->)|(?<keyword><\/?!?[\w:-]+|\/?>)|(?<type>[\w:-]+(?=\s*=))|(?<string>"[^"]*"|'[^']*')/g;
const source = /(?<comment>\/\/.*|\/\*[\s\S]*?\*\/)|(?<string>"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(?<annotation>@\w+)|(?<keyword>\b(?:package|import|using|namespace|public|private|protected|static|final|readonly|class|interface|implements|extends|record|void|int|long|boolean|bool|string|return|new|if|else|throw|throws|this|for|foreach|in|var|async|await|get|set|try|catch)\b)|(?<number>\b(?:true|false|null|\d+[Ll]?)\b)|(?<type>\b[A-Z]\w*)|(?<method>\b\w+(?=\s*\())/g;
const patterns = new Map([
    ['html', markup], ['xml', markup], ['java', source], ['csharp', source],
    ['cmd', /(?<comment>^rem .*)|(?<keyword>^[\w.-]+)|(?<type>%\w+%|(?<=\s)(?:--?[\w.-]+|\/[ad])\b)|(?<string>"(?:\\.|[^"\\\n])*"|https?:\/\/\S+)/gim],
    ['sql', /(?<comment>--.*|\/\*[\s\S]*?\*\/)|(?<string>N?'(?:''|[^'])*')|(?<keyword>\b(?:select|from|where|order|by|asc|desc|group|as|join|on|and|or|insert|into|values|update|set|delete|create|alter|database|table|primary|key|identity|default|not|null|constraint|use|go|if|exists|begin|end|top|offset|fetch|next|rows|only)\b)|(?<type>\b(?:int|bigint|nvarchar|varchar|datetime2?|bit)\b)|(?<number>\b\d+\b)|(?<method>\b\w+(?=\s*\())/gi],
    ['json', /(?<type>"(?:\\.|[^"\\])*"(?=\s*:))|(?<string>"(?:\\.|[^"\\])*")|(?<number>true|false|null|-?\d+(?:\.\d+)?)/g],
    ['properties', /(?<comment>^[#!].*)|(?<type>^[\w.-]+(?=\s*[:=]))|(?<string>[:=].*)/gm]
]);
const renderer = new marked.Renderer();
const renderCode = renderer.code;
renderer.code = function (token) {
    const pattern = patterns.get(token.lang);
    if (!pattern || token.escaped) return renderCode.call(this, token);
    // 강조 태그를 제외한 모든 원문은 HTML로 이스케이프합니다.
    let text = '', offset = 0;
    for (const match of token.text.matchAll(pattern)) {
        const kind = Object.keys(match.groups).find(key => match.groups[key] !== undefined);
        text += escape(token.text.slice(offset, match.index))
            + '<span class="tok-' + kind + '">' + escape(match[0]) + '</span>';
        offset = match.index + match[0].length;
    }
    text += escape(token.text.slice(offset));
    return renderCode.call(this, {...token, text, escaped:true});
};
const files = fs.readdirSync(content, { withFileTypes: true })
    .filter(entry => entry.isFile() && /\.md$/i.test(entry.name))
    .map(entry => entry.name)
    .sort((a, b) => a.localeCompare(b, 'ko', { numeric: true }));

if (!files.length) throw Error('content 폴더에 Markdown 파일이 없습니다.');
const used = new Set(['index.html']);
const pages = files.map((file, i) => {
    const name = file.slice(0, -3) + '.html';
    if (used.has(name.toLowerCase())) throw Error('중복 또는 예약 파일명: ' + name);
    used.add(name.toLowerCase());
    const md = read(path.join(content, file)).trim();
    const titleLine = md.match(/^#\s+([^\n]+)/);
    if (!titleLine) throw Error(file + ' 첫 줄에 # 강의 제목을 입력하세요.');
    const body = md.slice(titleLine[0].length).trim();
    const tokens = marked.lexer(body, { gfm:true });
    const intro = tokens[0]?.type === 'paragraph' ? tokens.shift().text : '';
    // Markdown 내부의 로컬 강의 링크도 HTML 주소로 변환합니다.
    marked.walkTokens(tokens, token => {
        if (token.type === 'link' && !/^(?:[a-z]+:|\/)/i.test(token.href)) {
            token.href = token.href.replace(/\.md(?=#|$)/i, '.html');
        }
    });
    return {
        name, href: encodeURIComponent(name), title: escape(titleLine[1].trim()),
        number: file.match(/^\d+/)?.[0] ?? String(i+1).padStart(2,'0'),
        intro: marked.parseInline(intro), html: marked.parser(tokens, {renderer}), search: md
    };
});

fs.mkdirSync(output, { recursive:true });
const write = (name, text) => fs.writeFileSync(path.join(output, name), text, 'utf8');
// 이전 빌드에서 생성한 페이지 중 원본이 삭제된 것만 정리합니다.
const marker = '<!-- generated: spring-notes -->';
for (const e of fs.readdirSync(output, {withFileTypes:true})) {
    if (e.isFile() && e.name.endsWith('.html') && !used.has(e.name.toLowerCase())
        && read(path.join(output, e.name)).startsWith(marker)) fs.unlinkSync(path.join(output,e.name));
}
for (const asset of ['art.js', 'site.js', 'style.css'])
    fs.copyFileSync(path.join(root, 'theme', asset), path.join(output, asset));
if (fs.existsSync(path.join(content,'images')))
    fs.cpSync(path.join(content,'images'), path.join(output,'images'), {recursive:true});
write('search.js', 'const searchData = ' + JSON.stringify(pages.map(p => p.search)) + ';\n');

pages.forEach((page, i) => {
    const menu = pages.map((p,j) =>
        '<a href="' + p.href + '"' + (i===j ? ' class="active" aria-current="page"' : '') +
        '><b>' + p.number + '</b>' + p.title + '</a>').join('\n');
    const link = (p, label) => p ? '<a href="' + p.href + '">' + label + ' · ' + p.title + '</a>' : '';
    const fields = {...page, menu, total: pages.length,
        prev:link(pages[i-1],'이전'), next:link(pages[i+1],'다음')};
    const html = marker + '\n' + template.replace(/{{(\w+)}}/g, (_, key) => fields[key]);
    write(page.name, html);
    if (!i) write('index.html', html);
    console.log(files[i], '=>', page.name);
});
console.log('Built ' + pages.length + ' lessons in dist.');
