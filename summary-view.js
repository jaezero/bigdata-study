window.renderSummaryWeeks=({weeks,week,refs,btn,esc})=>{
 const table=(title,headers,rows)=>`<div class="table-wrap lesson-table" tabindex="0" role="region" aria-label="${esc(title)}"><table><caption>${esc(title)}</caption><thead><tr>${headers.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map((cell,i)=>i?`<td>${cell}</td>`:`<th scope="row">${cell}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
 const picture=(t)=>t.id==='kernel'?window.renderSourcePictures(1,refs,'os-structure.png'):t.id==='process'?window.renderSourcePictures(1,refs,'process-states.png'):t.id==='charts'?window.renderSourcePictures(4,refs):'';
 const lesson=(t,i)=>{
  const l=window.BEGINNER_LESSONS[t.id];
  const caution=t.id==='types'?'2주차 p14는 CSV를 반정형 예로 제시합니다. 파일 이름만으로 유형을 단정하지 말고, 실제 값이 고정된 행·열 규칙을 따르는지 함께 살펴보세요.':t.caution;
  return `<section class="topic lesson" id="topic-${t.id}" aria-labelledby="lesson-${t.id}">
   <p class="eyebrow">개념 ${String(i+1).padStart(2,'0')}</p><h3 id="lesson-${t.id}">${t.title}</h3>
   <p class="lesson-intro">${l.intro}</p>
   <h4>먼저 알아둘 말</h4><dl class="term-list">${l.terms.map(([term,meaning])=>`<div><dt>${esc(term)}</dt><dd>${esc(meaning)}</dd></div>`).join('')}</dl>
   <div class="worked-example"><h4>${l.example}</h4><ol>${l.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol><p class="example-result"><strong>이렇게 이해하면 됩니다</strong>${l.result}</p></div>
   ${picture(t)}
   ${window.renderProfessorNotes(t,refs,esc)}
   <h4>강의 내용 연결하기</h4><p>${t.detail}</p>
   ${table('구분해서 기억하기',['구분','뜻','판단 기준·예시'],t.compare)}
   ${t.code?`<h4>코드와 실행 흐름</h4><pre><code>${esc(t.code)}</code></pre><ol class="code-steps">${l.lines.map((line,n)=>`<li><strong>${n+1}번째 줄</strong> ${esc(line)}</li>`).join('')}</ol><p class="code-caption">${t.codeExplanation}</p>`:''}
   ${t.extra?`<p class="supplement">${t.extra}</p>`:''}
   <div class="lesson-caution"><h4>암기·주의 포인트</h4><p>${caution}</p></div>
   <p class="lesson-takeaway"><strong>한 문장으로 복습</strong> ${t.core}</p>
   ${refs(t.refs)}
   <button type="button" class="text-button" data-action="lesson-contents">이 주차 목차로 ↑</button>
  </section>`;
 };
 return weeks.filter(w=>!week||w.week===week).map(w=>`<article class="week-article" id="week-${w.week}">
  <div class="week-heading"><span class="week-number">${w.badge||String(w.week).padStart(2,'0')}</span><div><p class="eyebrow">${w.badge&&w.badge===w.label?'기말 추가 범위':(w.label||w.week+'주차')}</p><h2>${w.title}</h2><p class="muted">${w.subtitle}</p></div></div>
  <p>처음 읽는다면 아래 주제 순서대로 따라가세요. 용어 뜻부터 예시·비교·주의점까지 모두 펼쳐져 있습니다.</p>
  <p class="notice">${w.notice||`교수님 추가 요약과 수업 필기 반영 · ${w.emphasisTopics.length}개 주제에 수업 강조 표시를 붙였습니다. 강조 표시는 전달받은 필기 기준이며 실제 출제 확정은 아닙니다. 추가 PDF의 장 번호를 주차로 간주하지 않고 내용이 맞는 주제에 연결했습니다.`}</p>
  <p class="muted lesson-source-guide">뜻풀이와 새 예시는 이해를 돕는 보충 설명입니다. 강의의 조건과 주의사항은 각 주제에 함께 적었습니다. PDF는 원문을 확인하고 싶을 때만 열어도 됩니다.</p>
  <nav class="lesson-nav" aria-label="${w.label||w.week+'주차'} 주제 바로가기">${w.topics.map((t,i)=>btn(`${i+1}. ${t.title}`,'lesson-jump',`data-id="${t.id}"`,'text-button')).join('')}</nav>
  <h3 class="section-label">한눈에 보는 핵심 요약</h3>${window.renderCoreTable(w,()=> '')}
  <h3 class="section-label">용어부터 차근차근 이해하기</h3>${w.topics.map(lesson).join('')}
  <h3 class="section-label">그림으로 전체 흐름 복습</h3>${window.renderVisualNotes(w.week,refs)}
  <p class="notice">학습 우선순위 추정 · ${w.priority}</p>
  <div class="jump-row">${btn('이 주차 문제 풀기 →','goto-practice',`data-week="${w.week}"`,'primary')} ${btn('이 주차 모의고사 →','week-exam',`data-week="${w.week}"`)}</div>
 </article>`).join('');
};
