(() => {
const C=window.COURSE, activeSources=new Set(['w1','w2','w3','w4']);
C.weeks=C.weeks.filter(w=>w.week<=4);
C.sources=C.sources.filter(s=>activeSources.has(s.id));
for(const w of C.weeks)for(const t of w.topics)t.refs=t.refs.filter(r=>activeSources.has(r.id));
C.questions=C.questions.filter(q=>q.week<=4);
C.practiceIds=C.practiceIds.filter(id=>C.questions.some(q=>q.id===id));
C.examSets=C.examSets.filter(s=>s.id==='comprehensive'||['week-1','week-2','week-3','week-4'].includes(s.id));
C.unassigned=[];
C.scopeVersion=2;
})();
