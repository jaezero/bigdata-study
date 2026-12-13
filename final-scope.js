/* Final-exam scope: weeks 1–4 (midterm) + textbook chapters 4–6 and class practice, through MapReduce.
   Chapter numbers are labels, not week numbers: units 5–8 are internal ordering keys only. */
(() => {
const C=window.COURSE;
C.sources.push(
 {id:'ch4',file:'4장 하둡의 원리와 분산 파일시스템 실습 환경.pdf',pages:15,week:'4장 · 기말',topics:'하둡 구성 · HDFS 블록·복제 · NameNode/DataNode · YARN · 실습 환경'},
 {id:'ch5',file:'5장 Hadoop Streaming Map Shuffle Reduce 실습.pdf',pages:10,week:'5장 · 기말',topics:'Hadoop Streaming · Map → Shuffle/Sort → Reduce · 표준 입출력 파이썬 실습'},
 {id:'ch6',file:'6장 맵리듀스 프로그래밍.pdf',pages:14,week:'6장 · 기말',topics:'맵리듀스 프로그래밍 모델 · 키-값 설계 · Combiner/Partitioner · 응용 패턴'},
 {id:'w9',file:'9주차 하둡 아키텍처.pdf',pages:21,week:'9주차 수업',topics:'빅데이터 아키텍처의 변화 · HDFS · YARN · 네트워크 보안 · MapReduce 원리'},
 {id:'w9b',file:'9-2 Hadoop 설치.pdf',pages:19,week:'9주차 실습',topics:'Docker Hadoop 설치 · 설정 파일 · HDFS 명령 · WordCount · 성능 테스트'},
 {id:'hinst',file:'하둡설치.pdf',pages:44,week:'실습 자료',topics:'Windows 3노드 Hadoop 실습 · NameNode 포맷 · 웹 UI · WordCount 검증 · 성능 측정'},
 {id:'w12',file:'12-1주차 Hadoop-spark 설치.pdf',pages:26,week:'12주차 실습',topics:'Hadoop + Spark 컨테이너 설치 · K-means MapReduce와 Spark 비교'},
 {id:'spark',file:'아파치 스파크 개요.pdf',pages:68,week:'역색인 MR(p2–16)만 범위',topics:'역색인 MapReduce(p2–16). p17 이후 스파크 본론은 맵리듀스 이후 내용이라 범위 밖'}
);
C.examSets.push({id:'final-comprehensive',title:'기말 전 범위 모의고사',subtitle:'1~4주차 + 4·5·6장 + 설치·WordCount 실습 · 새 문제',defaultCount:40,ids:[]});
C.scopeVersion=3;
window.EXTRA_VISUALS=window.EXTRA_VISUALS||{};
})();
