window.renderCommandsView=({groups,cmd,btn,esc,refs,setSize})=>{
 const shown=cmd.group==='all'?groups:groups.filter(g=>g.id===cmd.group);
 const total=groups.reduce((n,g)=>n+g.ids.length,0);
 const chips=`<div class="weekbar" id="cmd-groups" role="group" aria-label="명령어 분야 선택">${btn(`전체 ${total}`,'cmd-group','data-group="all" aria-pressed="'+(cmd.group==='all')+'"',cmd.group==='all'?'selected':'')}${groups.map(g=>btn(`${esc(g.title)} ${g.ids.length}`,'cmd-group',`data-group="${g.id}" aria-pressed="${cmd.group===g.id}"`,cmd.group===g.id?'selected':'')).join('')}</div>`;
 const card=c=>`<article class="cmd-card"><pre class="cmd-line"><code>${esc(c.cmd)}</code></pre><dl class="cmd-facts"><div><dt>하는 일</dt><dd>${esc(c.what)}</dd></div><div><dt>언제 쓰나</dt><dd>${esc(c.when)}</dd></div><div><dt>자료 속 예시</dt><dd><code class="cmd-example">${esc(c.example)}</code></dd></div><div class="cmd-caution"><dt>헷갈리는 점</dt><dd>${esc(c.caution)}</dd></div></dl>${refs(c.refs)}</article>`;
 return `<p class="notice">기말 22문항 대비 · 명령어 카드 ${groups.reduce((n,g)=>n+g.cards.length,0)}개, 연습문제 ${total}개, 모의고사 화면의 「명령어 집중 22문항」 세트 ${setSize}문항. 모든 명령과 값은 수업 자료(9-2·하둡설치·12-1 실습, 4~6장, 1~4주차)에 나온 것만 다루며, 자료마다 다른 값은 어느 자료 기준인지 적었습니다. 예상 문제이며 실제 출제를 확정하지 않습니다.</p>${chips}<div class="actions cmd-top-actions">${btn('바로 문제 풀기 ↓','cmd-jump','','primary')}</div>`+
 shown.map(g=>`<section class="panel cmd-group" aria-labelledby="cmd-${g.id}"><h2 id="cmd-${g.id}">${esc(g.title)}</h2><p class="muted">${esc(g.intro)}</p><div class="cmd-grid">${g.cards.map(card).join('')}</div></section>`).join('');
};
