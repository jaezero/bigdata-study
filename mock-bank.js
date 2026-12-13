(() => {
const C=window.COURSE;
C.practiceIds=C.questions.map(q=>q.id);
C.examSets=[1,2,3,4].map(w=>({id:`week-${w}`,title:`${w}주차 모의고사`,subtitle:C.weeks[w-1].title,ids:[]}));
C.examSets.push({id:'comprehensive',title:'전 범위 모의고사',subtitle:'1–4주차 · 넷플릭스까지 · 별도 출제',ids:[]});
window.addMockQuestions=(group,week,topic,source,pages,raw)=>{
 const set=C.examSets.find(s=>s.id===group);
 for(const line of raw.trim().split('\n').filter(Boolean)){
  const segments=line.split('|').map(s=>s.trim());
  if(segments.length<7)throw Error('문항 필드 오류: '+line);
  const fields=[...segments.slice(0,6),segments.slice(6).join('|')];
  const [prompt,right,...rest]=fields, explanation=rest.pop();
  const authored=[{text:right,reason:explanation,correct:true},...rest.map(s=>{const [text,reason]=s.split('~');if(!reason)throw Error('선지 해설 누락: '+s);return {text,reason,correct:false};})];
  const index=set.ids.length, shift=(index+week)%5, options=authored.map((_,i)=>authored[(i+shift)%5]);
  const id=`mock-${group}${group==='comprehensive'&&index>=20?'-4w':''}-${String(index+1).padStart(2,'0')}`;
  C.questions.push({id,week,topic,bank:'mock',examSet:group,difficulty:prompt.startsWith('[보충')?'심화':index%3===0?'기초':'적용',prompt,options,answer:options.findIndex(o=>o.correct),explanation,refs:[{id:source,pages}]});
  set.ids.push(id);
 }
};
})();
