art();
const modal = $('dialog');
const input = $('input');
const items = [...document.querySelectorAll('nav a')];
const closeMenu = () => document.body.classList.remove('open');
$('#menu').innerHTML = icon('menu', 22);
$('#menu').onclick = () => document.body.classList.add('open');
$('#veil').onclick = closeMenu;
$('nav .active').scrollIntoView({block:'nearest'});
$('#theme').innerHTML = icon('moon', 22);
try { document.body.classList.toggle('dark', localStorage.dark === 'true'); } catch {}
$('#theme').onclick = () => {
    const dark = document.body.classList.toggle('dark');
    try { localStorage.dark = dark; } catch {}
};
$('#search').innerHTML = icon('search') + '<span>강의 검색</span><kbd>Ctrl K</kbd>';
input.oninput = () => {
    const query = input.value.trim().toLowerCase();
    const results = $('#results');
    results.replaceChildren();
    items.forEach((a,i) => {
        if (searchData[i].toLowerCase().includes(query)) results.append(a.cloneNode(true));
    });
    if (!results.childElementCount) results.textContent = '검색 결과가 없습니다.';
};
$('#search').onclick = () => {
    input.value = '';
    input.oninput();
    modal.showModal();
    input.focus();
};
modal.onclick = e => { if (e.target === modal) modal.close(); };
document.onkeydown = e => {
    if (e.key === 'Escape') closeMenu();
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        $('#search').click();
    }
};
for (const pre of document.querySelectorAll('pre')) {
    const block = document.createElement('section');
    block.className = 'code';
    const bar = document.createElement('div');
    bar.textContent = pre.querySelector('code')?.className.replace('language-', '') || 'Code';
    const button = document.createElement('button');
    const label = icon('copy', 16) + '복사';
    button.innerHTML = label;
    button.onclick = async () => {
        try {
            await navigator.clipboard.writeText(pre.textContent.trimEnd());
            button.textContent = '복사됨';
        } catch {
            const range = document.createRange();
            range.selectNodeContents(pre);
            window.getSelection().removeAllRanges();
            window.getSelection().addRange(range);
            button.textContent = 'Ctrl+C로 복사';
        }
        setTimeout(() => button.innerHTML = label, 2000);
    };
    bar.append(button);
    pre.replaceWith(block);
    block.append(bar, pre);
}
