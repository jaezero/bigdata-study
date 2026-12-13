(() => {
const C=window.COURSE, U=5, R=(id,pages)=>({id,pages});
C.weeks.push({week:U,label:'4장',badge:'4장',title:'하둡의 원리와 분산 파일시스템 실습 환경',
 subtitle:'빅데이터 아키텍처의 변화 · 하둡 에코시스템 · HDFS 구조와 블록·복제 · YARN · Docker 의사분산 실습 · 네트워크 설정',
 priority:'우선순위 추정: 4장 요약(13쪽)과 퀴즈(13~14쪽)가 보조 네임노드의 실제 역할, 데이터 보관 주체, Hadoop 3.x 포트, -setrep을 직접 묻고, 본문의 [AI 함정] 상자(3·5쪽)가 포트와 랙 배치를 반복 강조하므로 NameNode/DataNode/보조 네임노드 역할 → 블록·복제·랙 인식 → 설정값·포트 → YARN 구성요소 순으로 복습하는 것이 좋습니다.',
 notice:'교재 4장 전체(1~15쪽)와 9주차 수업자료 「하둡 아키텍처」 1~17쪽을 묶은 단원입니다. 교수님 구두 범위(처음부터 맵리듀스까지) 중 맵리듀스 동작 원리(9주차 18~21쪽)는 5장 단원에서 다룹니다.',
 emphasisTopics:['u5-hdfs-roles','u5-block-replica','u5-lab-config'],
 topics:[
 {id:'u5-evolution',title:'빅데이터 아키텍처의 시간적 진화',
  core:'RDBMS·데이터 웨어하우스 → GFS·MapReduce → 하둡 에코시스템 → 실시간 처리(Spark·Kafka) → 클라우드 객체 스토리지로, 앞 단계의 한계를 다음 단계가 보완하며 발전했습니다.',
  detail:'9주차 자료는 빅데이터 아키텍처를 다섯 단계로 정리합니다. 1980~90년대에는 RDBMS와 데이터 웨어하우스가 ETL로 정형 데이터를 통합했지만 대규모 저장 비용이 크고 실시간 분석에 부적합했습니다. 2003년 Google이 GFS, 2004년 MapReduce를 발표하면서 데이터를 블록으로 나눠 여러 노드에 복제·분산 저장하고 Map과 Reduce로 병렬 처리하는 개념이 등장했습니다. 2006년 Apache Hadoop이 이 개념을 오픈 소스로 구현했고 Hive·Pig·HBase·ZooKeeper가 더해져 에코시스템이 되었지만 여전히 배치 처리 중심이었습니다. 이후 메모리 기반 Spark와 Kafka 스트리밍이 실시간 처리를 열었고, 2020년대에는 Amazon S3 같은 객체 스토리지와 Hadoop 쪽 Apache Ozone, 멀티 클라우드 전략이 등장했습니다.',
  compare:[['초기(RDBMS·DW)','정형 데이터를 표로 저장, ETL 표준화','확장성 제한·비용 상승, 실시간 분석 부적합'],['분산 파일 시스템(GFS·MapReduce)','블록 분산 저장 + 복제, 병렬 처리','배치 중심, 대화형·실시간 처리 부족'],['하둡 에코시스템','HDFS+MapReduce에 Hive·Pig·HBase·ZooKeeper 추가','실시간·스트리밍 분석 한계, 높은 지연'],['실시간 처리·클라우드','Spark(메모리)·Kafka, S3·Ozone 객체 스토리지','시스템 복잡성·호환성, 보안·비용 관리 필요']],
  caution:'연도 짝을 혼동하지 마세요: GFS 2003년, MapReduce 2004년, Hadoop 2006년(자료 표현). 하둡은 GFS·MapReduce 개념을 바탕으로 만든 오픈 소스이지 Google이 만든 제품이 아닙니다. 자료의 "2014년 Spark 도입"은 자료 표현이며, 이 단원에서 Spark는 역사적 흐름으로만 다룹니다.',
  refs:[R('w9',[3,4,5,6])],code:'',codeExplanation:'',
  extra:'보충 설명: 각 단계의 "한계" 항목이 다음 단계의 "등장 이유"가 된다는 연결 구조로 외우면 순서 문제와 장단점 문제를 함께 풀 수 있습니다.',
  examples:['쉽게 말하면 한 대의 비싼 DB에서 여러 대의 값싼 서버로, 다시 배치에서 실시간과 클라우드로 옮겨 간 역사입니다.','처리 흐름 예: RDBMS 비용 문제 → GFS가 블록 분산 저장 → 하둡이 오픈 소스화 → 배치 한계 → Spark·Kafka → 저장 관리 부담 → 객체 스토리지','꼭 구별할 점: GFS는 저장(파일 시스템), MapReduce는 처리(프로그래밍 모델)이며 하둡은 둘을 HDFS와 MapReduce로 구현했습니다.']},
 {id:'u5-ecosystem',title:'하둡 에코시스템 구성 요소와 역할',
  core:'HDFS는 저장, YARN은 자원 관리, MapReduce는 처리, Hive는 SQL 유사 질의, HBase는 실시간 NoSQL, ZooKeeper는 조정, Ozone은 객체 스토리지, Kudu는 컬럼형 저장소, Impala는 SQL 쿼리 엔진입니다.',
  detail:'9주차 2장은 각 구성 요소를 "필요성 → 역할 → 장단점" 순으로 설명합니다. HDFS는 데이터를 블록으로 나눠 여러 서버에 저장하고 복제로 내결함성을 확보하며, 작업을 데이터가 있는 서버에서 실행해 네트워크 병목을 줄입니다. Hive는 HiveQL을 MapReduce 작업으로 변환해 BI 분석에 쓰이고, HBase는 HDFS 위에서 동작하는 분산 열 기반 NoSQL로 실시간 읽기·쓰기를 지원합니다. ZooKeeper는 앙상블(다수 서버)로 구성되어 분산 시스템의 상태·설정을 일관되게 유지하고, Ozone은 S3 호환 API를 주는 객체 스토리지입니다. Kudu는 실시간 분석용 컬럼형 저장소이고 Impala는 Kudu와 연동하는 SQL 기반 분산 쿼리 엔진입니다.',
  compare:[['Hive','HiveQL(SQL 유사) → MapReduce 변환','BI 분석 적합 / 실시간·대화형 쿼리 비효율'],['HBase','HDFS 위 분산 열 기반 NoSQL','실시간 읽기·쓰기 / 관계형 쿼리 제한'],['ZooKeeper','상태·구성 정보 관리와 동기화','앙상블로 고가용성 / 다중 서버 유지 비용'],['Ozone','하둡의 S3 호환 객체 스토리지','페타바이트 규모 관리 / 설정 복잡'],['Kudu · Impala','컬럼형 저장소 · SQL 쿼리 엔진','둘을 연동해 실시간 분석']],
  caution:'Hive(SQL 질의, 배치)와 HBase(NoSQL, 실시간 읽기·쓰기)를 바꿔 쓰는 실수가 가장 흔합니다. Kudu는 "컬럼형 저장소", Impala는 "쿼리 엔진"으로 역할 층이 다릅니다. HDFS의 단점으로 자료는 "작은 파일 처리 비효율"과 "데이터 삭제 시 즉각 반영 어려움"을 듭니다(자료 표현).',
  refs:[R('w9',[6,7,8,9])],code:'',codeExplanation:'',
  extra:'보충 설명: 저장(HDFS·HBase·Ozone·Kudu), 자원(YARN), 처리·질의(MapReduce·Hive·Impala), 조정(ZooKeeper)의 네 층으로 묶어 외우면 선지 판별이 쉬워집니다.',
  examples:['쉽게 말하면 HDFS는 창고, YARN은 작업 배정 관리자, MapReduce·Hive·Impala는 일하는 방식, ZooKeeper는 단체 일정 조정자입니다.','예시: SNS 타임라인처럼 빠르게 바뀌는 데이터의 실시간 조회는 HBase, 월간 매출 집계 SQL은 Hive, Kudu 데이터의 빠른 SQL 분석은 Impala','꼭 구별할 점: HBase도 Kudu도 "열(컬럼)" 단어가 나오지만 HBase는 NoSQL DB, Kudu는 실시간 분석용 컬럼형 저장소로 소개됩니다.']},
 {id:'u5-hdfs-roles',title:'NameNode · DataNode · 보조 NameNode의 역할과 상호작용',
  core:'NameNode는 메타데이터(네임스페이스·블록 목록)를 메모리에 두고, DataNode는 블록을 저장하며 하트비트·블록 리포트를 보내고, 보조 NameNode는 fsimage와 edits를 병합하는 체크포인트 담당입니다.',
  detail:'HDFS는 단일 마스터가 메타데이터를, 다수 슬레이브가 실제 데이터를 맡는 마스터-슬레이브 구조입니다. 메타데이터는 작고 자주 접근되므로 메모리에, 실제 데이터는 크고 순차 접근이 많으므로 여러 노드의 디스크에 둡니다. NameNode는 블록 위치 정보를 디스크에 저장하지 않고 기동 시 DataNode의 블록 리포트로 재구성하며, 영구 상태는 fsimage와 edits 로그로 유지합니다. 하트비트가 끊긴 DataNode는 장애로 간주하고 복제본이 부족한 블록은 다른 노드로 복제를 지시합니다. 클라이언트의 읽기·쓰기는 NameNode를 거치지 않고 DataNode와 직접 이루어지므로 NameNode는 전송량의 병목이 되지 않습니다.',
  compare:[['NameNode','네임스페이스·파일별 블록 목록을 메모리에 유지, 위치 안내','RPC 8020 · 웹 UI 9870, 파일 수 한계는 힙 메모리'],['DataNode','블록을 로컬 파일로 저장, 하트비트·블록 리포트 전송','데이터 전송 9866 · 웹 UI 9864 · IPC 9867'],['보조 NameNode','fsimage + edits 병합(체크포인트), 대기 서버 아님','웹 9868, 기본 주기 3600초'],['스탠바이 NameNode','고가용성(HA) 구성에서 체크포인트를 겸함','HA 구성에서는 보조 NameNode 대신 사용']],
  caution:'보조 NameNode는 이름과 달리 "백업 서버·자동 failover 서버"가 아닙니다(교재 [AI 함정]). 클러스터가 보관할 수 있는 파일·블록 총수를 제한하는 것은 DataNode 디스크가 아니라 NameNode의 힙 메모리입니다. 블록 위치는 fsimage에 영구 저장되지 않고 블록 리포트로 재구성된다는 점도 자주 혼동됩니다.',
  refs:[R('ch4',[2,3,13,14])],code:'',codeExplanation:'',
  extra:'보충 설명: "메타데이터 경로(클라이언트 ↔ NameNode)"와 "데이터 경로(클라이언트 ↔ DataNode)"를 두 개의 다른 화살표로 그려 보면 왜 NameNode가 대역폭 병목이 아닌지 바로 보입니다.',
  examples:['쉽게 말하면 NameNode는 도서관 목록 카드, DataNode는 실제 책이 꽂힌 서가, 보조 NameNode는 목록 변경 메모를 주기적으로 정리해 새 카드철을 만드는 사람입니다.','처리 흐름: 클라이언트가 NameNode에 블록 위치 질의 → 위치 목록 수신 → DataNode와 직접 데이터 송수신, 그동안 DataNode는 하트비트·블록 리포트 전송','꼭 구별할 점: edits가 무한히 커지면 NameNode 재기동이 느려지므로 병합이 필요한 것이지, 보조 NameNode가 NameNode 장애를 대신 처리하는 것이 아닙니다.']},
 {id:'u5-block-replica',title:'블록 분할 · 복제 계수 · 랙 인식 배치와 쓰기 파이프라인',
  core:'기본 블록은 128MB(134217728바이트), 기본 복제 계수는 3이며, 기본 배치는 로컬 랙 1개·원격 랙 2개이고, 쓰기는 첫 DataNode에만 보내 노드 간 연쇄 전달 후 ACK가 역순으로 돌아옵니다.',
  detail:'HDFS 블록을 로컬 파일시스템(4KB 내외)보다 훨씬 크게 잡는 이유는 탐색 시간 비중을 낮추기 위해서이며, 블록 크기는 상한일 뿐 작은 파일은 실제 크기만큼만 디스크를 씁니다. 블록을 작게 하면 맵 태스크 병렬성이 커지지만 메타데이터 객체 수와 태스크 기동 오버헤드가 늘고, 크게 하면 그 반대입니다(10GB·복제 3 가정: 128MB → 블록 80개·메타데이터 객체 240개). 복제 계수 3에서 BlockPlacementPolicyDefault는 1번째 복제본을 기록자 노드, 2번째를 원격 랙 노드, 3번째를 같은 원격 랙의 다른 노드에 두어 랙 장애 내성과 랙 간 대역폭 사이 균형을 잡습니다. 랙 매핑은 net.topology.script.file.name 스크립트가 IP를 랙 경로로 바꾸며, 없으면 모든 노드가 /default-rack입니다. HDFS는 큰 파일 순차·배치 처리에 맞고, 작은 파일이 많거나 낮은 지연의 임의 갱신이 중심이면 불리합니다.',
  compare:[['작은 블록(예 64MB)','블록·맵 태스크 수 증가 → 병렬성 증가','메타데이터 객체·태스크 기동 오버헤드 증가'],['큰 블록(예 512MB)','메타데이터 부담 감소','병렬성 감소, 실패 시 재처리량 증가'],['랙 배치(복제 3)','로컬 랙 1 + 원격 랙 2','랙 간 전송 1회, 랙 장애 견딤'],['로컬 FS vs HDFS','4KB·임의 갱신·밀리초 응답 vs 128MB·한 번 쓰고 여러 번 읽기·처리량 우선','소파일은 NameNode 메모리를 소모해 HDFS에 불리']],
  caution:'생성형 AI가 자주 틀리는 "로컬 랙 2개, 원격 랙 1개"는 반대입니다(교재 [AI 함정]). 쓰기 때 클라이언트는 세 노드에 각각 보내지 않고 첫 노드에만 보냅니다. 메타데이터 객체 수 = 블록 수 × 복제 계수라는 식은 교재가 그림 4-2에서 쓴 이론 계산 가정입니다(자료 표현). 기록자가 클러스터 밖이면 첫 복제본은 무작위 노드에 놓입니다.',
  refs:[R('ch4',[4,5,6,7,12])],
  code:['#!/usr/bin/env bash','while [ $# -gt 0 ]; do','  case "$1" in','    10.10.1.*) echo "/rack-a" ;;','    10.10.2.*) echo "/rack-b" ;;','    *)         echo "/default-rack" ;;','  esac','  shift','done','# net.topology.script.file.name 에 이 스크립트 경로를 지정'].join('\n'),
  codeExplanation:'교재 코드 4-6(2/2)의 랙 매핑 스크립트 발췌입니다. 하둡이 DataNode IP들을 인자로 넘기면 각 IP를 랙 경로로 출력합니다. 마지막 주석 줄은 교재의 XML 설정(net.topology.script.file.name)을 한 줄로 요약한 것입니다.',
  extra:'보충 설명: 300MB 파일은 128MB 블록이면 128+128+44MB의 3개, 64MB 블록이면 64×4+44MB의 5개 블록이 됩니다(교재 코드 4-5 설명). 마지막 블록은 44MB만 차지합니다.',
  examples:['쉽게 말하면 큰 파일을 128MB 상자로 나눠 세 곳에 복사해 두되, 한 상자는 내 랙에, 두 상자는 다른 랙에 둡니다.','쓰기 흐름: create()·addBlock() → NameNode가 블록 ID와 DataNode 목록 반환 → 첫 노드에만 패킷 전송 → 노드 간 연쇄 전달 → ACK 역순 → complete()','꼭 구별할 점: 블록을 키우면 메타데이터 부담은 줄지만 병렬 맵 태스크 수도 함께 줄어드는 트레이드오프입니다.']},
 {id:'u5-yarn',title:'YARN: ResourceManager · NodeManager · ApplicationMaster',
  core:'YARN은 Hadoop 1.x에서 MapReduce가 함께 맡던 자원 관리를 분리해, ResourceManager가 클러스터 자원을, NodeManager가 노드별 컨테이너를, ApplicationMaster가 애플리케이션별 자원 요청을 맡게 한 자원 관리 계층입니다.',
  detail:'Hadoop 1.x에서는 MapReduce가 자원 관리와 데이터 처리를 모두 맡아 자원 활용이 비효율적이었습니다. Hadoop 2.x에서 도입된 YARN은 이를 분리해 MapReduce 외에 Spark·Tez·Flink 같은 엔진을 한 클러스터에서 동시에 운영하게 했습니다. ResourceManager는 Scheduler(자원 할당, 실행 순서 제어는 하지 않음)와 Application Manager(애플리케이션 시작·모니터링·종료 관리)를 가집니다. NodeManager는 각 노드에서 컨테이너의 생성·종료와 자원 사용을 관리해 ResourceManager에 보고하고, ApplicationMaster는 애플리케이션마다 하나씩 생성되어 자원을 요청·재요청하고 종료 시 반환합니다. 자료는 YARN 1.0(자원 관리와 처리 분리, ApplicationMaster 도입)과 YARN 2.0(세밀한 스케줄링, GPU 등 추가 자원, Docker 같은 컨테이너화된 서비스)으로 구분합니다.',
  compare:[['ResourceManager','클러스터 전체 자원 관리·스케줄링','장점: 자원 효율·다양한 엔진 / 단점: 단일 장애점 가능성'],['NodeManager','노드별 자원·컨테이너 라이프사이클 관리','ResourceManager와의 네트워크 통신에 의존'],['ApplicationMaster','애플리케이션별 자원 요청·상태 모니터링·반환','RM과 빈번한 통신, 애플리케이션별 자원 소모'],['YARN 1.0 vs 2.0(자료 구분)','분리·AM 도입 vs 세밀한 스케줄링·GPU·컨테이너화','활용도 증가 vs 고성능 작업·안정적 운영']],
  caution:'Scheduler는 자원을 할당할 뿐 작업 실행 순서는 제어하지 않는다고 자료는 설명합니다. ApplicationMaster는 클러스터에 하나가 아니라 애플리케이션마다 하나입니다. "YARN 1.0/2.0"이라는 버전 구분과 "NodeManager가 컨테이너를 다른 노드로 이동"한다는 적용 예시(14쪽)는 수업자료의 표현이므로 그대로 일반화하지 마세요.',
  refs:[R('w9',[7,10,11,12,13,14,15])],code:'',codeExplanation:'',
  extra:'보충 설명: ResourceManager 웹 UI 포트는 8088로 자료 16쪽에 나오며, 4장 퀴즈 3번에서도 8088이 NameNode 포트의 오답 선지로 쓰였습니다.',
  examples:['쉽게 말하면 ResourceManager는 공장장, NodeManager는 각 작업장 반장, ApplicationMaster는 주문 하나를 책임지는 프로젝트 매니저입니다.','처리 흐름 예: 분석 애플리케이션 제출 → 전용 ApplicationMaster 생성 → 단계별 자원을 RM에 요청 → NodeManager가 컨테이너 실행·보고 → 완료 시 자원 반환','꼭 구별할 점: HDFS의 NameNode/DataNode는 저장, YARN의 ResourceManager/NodeManager는 계산 자원을 관리합니다.']},
 {id:'u5-lab-config',title:'Docker Compose 의사분산 클러스터와 core-site.xml · hdfs-site.xml',
  core:'실습은 컨테이너로 NameNode·DataNode·보조 NameNode를 한 호스트에 띄우는 의사분산 모드이며, DataNode가 1대라 dfs.replication=1, fs.defaultFS=hdfs://namenode:8020으로 설정하고 hdfs getconf -confKey로 실제 적용값을 확인합니다.',
  detail:'하둡은 POSIX 셸·리눅스 권한 모델을 전제하므로 리눅스가 표준 환경이며, 교재는 가상머신 대신 컨테이너를 고릅니다(호스트 커널 공유로 가볍고, 이미지 태그·Compose 파일이 곧 환경 명세이며, 이후 DevOps·CI/CD 실습과 이어짐). 의사분산 모드는 한 호스트에서 데몬을 별도 프로세스로 실행해 논리 구조는 다중 서버와 같습니다. 설정은 *-default.xml의 기본값을 *-site.xml이 덮어쓰며, fs.defaultFS 기본값 file:///을 그대로 두면 hdfs dfs 명령이 로컬 파일시스템에 작동해 "명령은 성공했는데 웹 UI에 파일이 없다"가 됩니다. dfs.blocksize와 dfs.replication은 클라이언트 측 설정이라 기존 파일에 소급되지 않으며 기존 파일은 hdfs dfs -setrep으로 바꿉니다. 블록 크기 변경 후에는 재기동만 하고 namenode -format을 반복하지 않습니다(클러스터 ID 불일치로 DataNode 기동 실패).',
  compare:[['fs.defaultFS (core-site)','기본 file:/// → 실습 hdfs://namenode:8020','안 바꾸면 로컬 파일시스템을 대상으로 동작'],['dfs.replication (hdfs-site)','기본 3 → 실습 1','DataNode 1대에서 3이면 복제본 부족을 계속 보고'],['dfs.blocksize (hdfs-site)','134217728(128MB), STEP 5에서 67108864(64MB)로 변경','새로 쓰는 파일부터 적용'],['dfs.namenode.checkpoint.period','3600초','보조 NameNode의 체크포인트 주기'],['정상 판정','Live Nodes/Live datanodes 1, fsck Status: HEALTHY','Configured Capacity가 0보다 커야 함']],
  caution:'Compose v2는 하이픈 없는 docker compose로 호출하며, 파일에 version 키가 남아 있으면 구버전 문법입니다(코드 4-7). docker compose down은 볼륨을 남기고 down -v는 볼륨까지 지웁니다. dfs.permissions.enabled=false와 hadoop.http.staticuser.user=root는 실습 편의용으로 운영 환경에서 쓰지 않습니다. 교재 경로 이름이 ~/bdp/ch03처럼 ch03으로 되어 있는 것은 자료 표현입니다.',
  refs:[R('ch4',[6,7,8,9,10,11,12,13])],
  code:['docker compose up -d','docker compose ps','docker compose exec namenode jps','docker compose exec namenode hdfs dfsadmin -report','docker compose exec namenode hdfs dfsadmin -safemode get','docker compose exec namenode hdfs getconf -confKey fs.defaultFS','docker compose exec namenode hdfs getconf -confKey dfs.replication',"sed -i 's|<value>134217728</value>|<value>67108864</value>|' conf/hdfs-site.xml",'docker compose restart namenode datanode secondarynamenode','hdfs dfs -put -f /tmp/sample.bin /lab/ch03/sample.bin','hdfs fsck /lab/ch03/sample.bin -files -blocks','docker compose down'].join('\n'),
  codeExplanation:'교재 코드 4-3~4-6에서 기동 → 점검 → 설정 변경·재기동 → 블록 확인 → 정리 순으로 발췌했습니다. put·fsck 두 줄은 원문에서 docker compose exec namenode bash -c 안에서 실행됩니다.',
  extra:'보충 설명: NameNode 컨테이너는 /hadoop/dfs/name/current가 없을 때만 포맷하도록 command가 작성되어 있고, healthcheck(curl 9870)가 통과해야 depends_on 조건에 따라 DataNode와 보조 NameNode가 시작됩니다(코드 4-2).',
  examples:['쉽게 말하면 노트북 한 대 안에 컨테이너 세 개로 작은 하둡 클러스터를 흉내 내는 실습입니다.','처리 흐름: 디렉터리·이미지 준비 → 설정 3파일 작성 → up -d·웹 UI 9870 → jps·dfsadmin -report → blocksize 변경·restart → fsck로 블록 수 비교 → down','꼭 구별할 점: 설정 변경 반영은 restart, 포맷은 최초 1회뿐이며 기존 파일 복제 계수는 설정이 아니라 -setrep으로 바꿉니다.']},
 {id:'u5-network',title:'하둡 네트워크 구성 · 포트 · 보안 설정',
  core:'내부 네트워크는 NameNode–DataNode 통신(고대역폭·저지연), 외부 네트워크는 클라이언트·외부 시스템 접근이며, 고정 IP·호스트네임으로 노드를 식별하고 방화벽·SSL/TLS로 보호합니다.',
  detail:'9주차 6장은 하둡 설정과 관련된 네트워크 개념을 정리합니다. 내부 네트워크에서는 DataNode가 NameNode에 상태와 메타데이터를 지속적으로 보고하므로 높은 대역폭과 낮은 지연이 필요하고, 외부 네트워크는 분석 결과 제공이나 외부 데이터 적재에 쓰이며 방화벽·ACL이 필요합니다. NameNode와 DataNode에는 고정 IP를 주어 재부팅 뒤에도 서로 인식하게 하고, 설정 파일에 호스트네임을 등록해 IP가 바뀌어도 통신을 유지합니다. 포트로는 NameNode 웹, DataNode 웹, YARN ResourceManager 웹(8088)을 소개하며, 보안으로는 허용 IP만 들이는 방화벽과 전송 데이터의 무결성·기밀성을 지키는 SSL/TLS를 듭니다. 4장 실습의 Compose 파일도 hostname과 hdfsnet 브리지 네트워크로 namenode라는 이름을 씁니다.',
  compare:[['내부 네트워크','NameNode–DataNode 간 통신','대역폭·지연 관리, 데이터 전송 최적화'],['외부 네트워크','외부 시스템·클라이언트 접근','방화벽·ACL로 안전한 외부 접근'],['고정 IP · 호스트네임','안정적 연결 · 노드 식별자','설정 파일에 호스트네임 등록'],['포트(웹 UI)','Hadoop 3.x: NN 9870 · DN 9864 · SNN 9868 / 2.x: 50070 · 50075 · 50090','YARN RM 웹 8088'],['방화벽 · SSL/TLS','접근 제어 · 전송 암호화','데이터 보호 규정 준수']],
  caution:'9주차 자료 16쪽은 NameNode 50070, DataNode 50075를 적고 있지만 이는 Hadoop 2.x 기준이며, 교재 4장(Hadoop 3.4.x)은 9870, 9864로 바뀌었다고 명시합니다. 문제에 "Hadoop 3.x"가 붙으면 9870/9864/9868, 수업자료 표현을 그대로 묻는다면 50070/50075일 수 있으니 버전 조건을 먼저 확인하세요.',
  refs:[R('w9',[15,16,17]),R('ch4',[3,13])],code:'',codeExplanation:'',
  extra:'보충 설명: NameNode RPC 포트 8020(fs.defaultFS)은 웹 UI가 아니라 클라이언트·데몬 RPC용입니다. 웹 UI(9870)와 RPC(8020)를 구별하세요.',
  examples:['쉽게 말하면 내부망은 클러스터 직원 전용 통로, 외부망은 손님 출입구, 방화벽은 경비원, SSL/TLS는 봉인된 택배 상자입니다.','예시: 관리자가 9870으로 HDFS 상태를, 8088로 YARN 작업 진행을 보고, 방화벽에서는 허용 IP만 이 포트에 접근하게 합니다.','꼭 구별할 점: 같은 NameNode 웹 UI라도 Hadoop 2.x는 50070, 3.x는 9870입니다.']}
 ]});

Object.assign(window.BEGINNER_LESSONS,{
 'u5-evolution':{intro:'빅데이터 기술은 한 번에 생긴 것이 아니라, 앞 시대 기술의 한계를 메우며 차례로 등장했습니다. 이 흐름을 알면 하둡이 왜 필요했고 왜 이후 기술이 또 나왔는지 이해할 수 있습니다.',
  terms:[['ETL','데이터를 추출(Extract)·변환(Transform)·적재(Load)하는 표준 절차'],['데이터 웨어하우스','여러 소스의 데이터를 모아 분석하기 좋게 저장한 저장소'],['GFS','2003년 Google이 발표한 분산 파일 시스템, 블록 분산 저장과 복제'],['MapReduce','2004년 발표된 Map과 Reduce 단계의 병렬 처리 모델'],['객체 스토리지','S3·Ozone처럼 데이터를 객체 단위로 저장하는 클라우드형 저장소']],
  example:'보충 예시 · 동네 서점(RDBMS)이 책이 너무 많아지자 창고를 여러 개로 나눠 쓰기 시작했고(GFS·하둡), 주문을 즉시 처리하는 시스템(Spark·Kafka)을 붙였으며, 결국 클라우드 물류센터(객체 스토리지)를 빌려 쓰게 된 흐름과 비슷합니다.',
  steps:['1980~90년대: RDBMS와 데이터 웨어하우스가 ETL로 정형 데이터를 관리했지만 비용과 실시간성에 한계가 있었습니다.','2003·2004년: GFS와 MapReduce가 블록 분산 저장과 병렬 처리 개념을 제시했습니다.','2006년: Apache Hadoop이 이를 오픈 소스로 구현했고 Hive·Pig·HBase·ZooKeeper로 에코시스템이 넓어졌습니다.','2010년대 이후: Spark·Kafka로 실시간 처리가, 2020년대에는 S3·Ozone 같은 객체 스토리지와 멀티 클라우드가 등장했습니다.'],
  result:'이렇게 이해하면 됩니다: 각 단계의 한계가 다음 단계의 등장 이유이고, 하둡은 GFS·MapReduce 개념을 오픈 소스로 만든 배치 처리 중심 단계입니다.'},
 'u5-ecosystem':{intro:'하둡은 하나의 프로그램이 아니라 저장, 자원 관리, 처리, 질의, 조정을 맡는 여러 프로젝트의 모음입니다. 각 이름이 어느 역할 층에 속하는지부터 잡으면 됩니다.',
  terms:[['Hive','HiveQL(SQL 유사 언어)을 MapReduce 작업으로 바꿔 실행하는 데이터 웨어하우스'],['HBase','HDFS 위의 분산 열 기반 NoSQL DB, 실시간 읽기·쓰기'],['ZooKeeper','분산 시스템의 상태·설정을 맞춰 주는 조정 서비스(앙상블 구성)'],['Ozone','하둡의 S3 호환 객체 스토리지'],['Kudu / Impala','실시간 분석용 컬럼형 저장소 / SQL 기반 분산 쿼리 엔진']],
  example:'보충 예시 · 쇼핑몰이라면 원본 로그는 HDFS에, 실시간 장바구니 조회는 HBase에, 월간 매출 SQL 집계는 Hive로, 여러 서버의 설정 동기화는 ZooKeeper가 맡는 식으로 나눌 수 있습니다.',
  steps:['저장 층: HDFS(파일), HBase(NoSQL), Ozone(객체), Kudu(컬럼형)로 나눕니다.','자원 층: YARN이 클러스터의 CPU·메모리를 배분합니다.','처리·질의 층: MapReduce, Hive, Impala가 데이터를 계산하거나 SQL로 조회합니다.','조정 층: ZooKeeper가 분산 구성 정보와 동기화를 관리합니다.'],
  result:'이렇게 이해하면 됩니다: "SQL이면 Hive·Impala, 실시간 읽기·쓰기 DB면 HBase, 조정이면 ZooKeeper, S3 호환이면 Ozone"으로 역할을 짝지으면 됩니다.'},
 'u5-hdfs-roles':{intro:'HDFS는 "무엇이 어디에 있는지"를 아는 서버와 "실제 데이터를 가진" 서버를 분리했습니다. 이 분리가 하둡 저장 구조의 핵심입니다.',
  terms:[['메타데이터','데이터에 관한 데이터: 파일 이름, 권한, 소유자, 블록 목록, 복제 계수'],['fsimage','네임스페이스 전체를 저장한 이미지 파일'],['edits','fsimage 이후의 변경 이력 로그'],['하트비트','DataNode가 살아 있음을 NameNode에 주기적으로 알리는 신호'],['블록 리포트','DataNode가 가진 블록 목록 보고, 블록 위치 정보 재구성에 사용'],['체크포인트','fsimage와 edits를 병합해 새 fsimage를 만드는 작업']],
  example:'보충 예시 · 택배 회사 본사(NameNode)는 "어느 물건이 어느 창고에 있는지" 장부만 들고 있고, 고객은 본사에서 창고 위치를 들은 뒤 창고(DataNode)에 직접 가서 물건을 받습니다. 매일 밤 장부 수정 메모를 정리해 새 장부를 만드는 직원이 보조 NameNode입니다.',
  steps:['클라이언트가 NameNode에 파일의 블록 위치를 묻습니다.','NameNode가 메모리의 메타데이터로 DataNode 목록을 알려 줍니다.','클라이언트가 DataNode와 직접 데이터를 주고받습니다.','DataNode는 하트비트·블록 리포트를 보내고, 끊기면 NameNode가 부족한 복제본을 다른 노드에 복제하게 합니다.','보조 NameNode는 주기적으로(기본 3600초) fsimage와 edits를 병합합니다.'],
  result:'이렇게 이해하면 됩니다: NameNode는 메타데이터와 위치 안내, DataNode는 블록 저장과 보고, 보조 NameNode는 체크포인트이며 대기 서버가 아닙니다.'},
 'u5-block-replica':{intro:'HDFS는 큰 파일을 커다란 블록으로 잘라 여러 노드에 복사해 둡니다. 블록 크기와 복제 위치를 어떻게 정하느냐가 성능과 안전성을 함께 바꿉니다.',
  terms:[['dfs.blocksize','블록 크기 설정, 기본 134217728바이트(128MB)'],['dfs.replication','복제 계수 설정, 기본 3'],['랙(rack)','같은 스위치·전원을 공유하는 서버 묶음'],['랙 인식','IP를 랙 경로로 바꿔 복제본을 랙 단위로 분산하는 기능'],['파이프라인','첫 DataNode가 받은 패킷을 다음 노드로 연쇄 전달하는 쓰기 방식']],
  example:'보충 예시 · 300MB 동영상을 올리면 128MB 설정에서는 128·128·44MB 세 블록이 됩니다. 각 블록은 내 랙에 1개, 다른 랙의 두 서버에 2개 복사되므로, 내 랙 전체가 정전돼도 다른 랙에 사본이 남습니다.',
  steps:['파일을 dfs.blocksize 크기 블록으로 나눕니다(마지막 블록은 실제 크기만 차지).','NameNode가 블록 ID와 복제본을 둘 DataNode 목록을 정합니다: 기록자 노드 → 원격 랙 노드 → 같은 원격 랙의 다른 노드.','클라이언트는 첫 DataNode에만 전송하고, 노드끼리 다음 노드로 전달합니다.','ACK가 마지막 노드부터 역순으로 클라이언트에 돌아오고, 끝나면 complete()로 파일을 닫습니다.'],
  result:'이렇게 이해하면 됩니다: 큰 블록은 메타데이터 절약·병렬성 감소, 작은 블록은 그 반대이며, 복제 3은 로컬 랙 1 + 원격 랙 2로 배치됩니다.',
  lines:['bash로 실행되는 스크립트임을 선언합니다.','하둡이 넘겨준 인자(IP)가 남아 있는 동안 반복합니다.','현재 인자($1)의 IP 패턴으로 분기합니다.','10.10.1.로 시작하는 IP는 /rack-a로 출력합니다.','10.10.2.로 시작하는 IP는 /rack-b로 출력합니다.','그 밖의 IP는 /default-rack으로 출력합니다.','case 분기를 끝냅니다.','다음 인자로 넘어갑니다.','반복을 끝냅니다.','이 스크립트 경로를 net.topology.script.file.name 설정값으로 지정해야 랙 인식이 동작합니다.']},
 'u5-yarn':{intro:'HDFS가 "어디에 저장할까"를 맡는다면 YARN은 "누가 CPU·메모리를 얼마나 쓸까"를 맡습니다. Hadoop 2.x에서 자원 관리를 처리 엔진과 분리한 것이 핵심 변화입니다.',
  terms:[['YARN','Yet Another Resource Negotiator, 하둡의 자원 관리 계층'],['ResourceManager','클러스터 전체 자원 관리·스케줄링(Scheduler + Application Manager)'],['NodeManager','각 노드에서 컨테이너 생성·종료와 자원 사용을 관리·보고'],['ApplicationMaster','애플리케이션마다 생성되어 자원을 요청·조율·반환'],['컨테이너','작업이 실제로 실행되는 자원 할당 단위']],
  example:'보충 예시 · 공유 주방에서 주방장(ResourceManager)이 화구와 재료를 배분하고, 각 조리대 담당(NodeManager)이 자기 조리대 사용 상황을 보고하며, 주문마다 붙는 담당 셰프(ApplicationMaster)가 필요한 화구를 요청하고 다 쓰면 반납합니다.',
  steps:['Hadoop 1.x의 한계: MapReduce가 자원 관리와 처리를 모두 맡아 비효율적이었습니다.','YARN 도입(Hadoop 2.x): 자원 관리를 분리해 Spark·Tez·Flink 등 여러 엔진을 함께 돌립니다.','애플리케이션이 제출되면 전용 ApplicationMaster가 생겨 RM에 자원을 요청합니다.','NodeManager가 컨테이너를 실행·모니터링해 RM에 보고하고, 끝나면 자원을 해제합니다.','자료 구분상 YARN 2.0은 GPU 같은 추가 자원과 Docker 같은 컨테이너화된 서비스를 지원합니다.'],
  result:'이렇게 이해하면 됩니다: RM은 클러스터 하나에 대한 총괄, NM은 노드마다, AM은 애플리케이션마다 존재합니다.'},
 'u5-lab-config':{intro:'4장 실습은 노트북 한 대에서 Docker 컨테이너로 하둡 클러스터를 흉내 내는 것입니다. 어떤 설정을 왜 바꾸는지, 상태를 어떤 명령으로 확인하는지가 핵심입니다.',
  terms:[['의사분산 모드','한 호스트에서 데몬을 별도 프로세스로 실행, 논리 구조는 다중 서버와 동일'],['core-site.xml','파일시스템 종류·공통 입출력 설정(fs.defaultFS 등)'],['hdfs-site.xml','HDFS 저장 경로·복제·블록 크기·주소 설정'],['*-default.xml','배포판의 기본값 정의, *-site.xml이 같은 키로 덮어씀'],['hdfs getconf -confKey','기본값과 덮어쓴 값을 합친 실제 적용값 출력'],['hdfs dfs -setrep','이미 저장된 파일의 복제 계수 변경']],
  example:'보충 예시 · fs.defaultFS를 바꾸지 않은 채 hdfs dfs -put을 하면 명령은 성공하지만 파일은 로컬 디스크에 들어가 웹 UI(9870)에는 보이지 않습니다. 실습 초반 가장 흔한 실수입니다.',
  steps:['작업 디렉터리와 conf/를 만들고 apache/hadoop:3.4.1 이미지를 받습니다.','docker-compose.yml, core-site.xml, hdfs-site.xml을 작성합니다(replication 1, defaultFS hdfs://namenode:8020).','docker compose up -d로 기동하고 9870 웹 UI의 Live Nodes가 1인지 봅니다.','jps, dfsadmin -report, getconf로 데몬과 설정값을 점검합니다.','blocksize를 64MB로 바꿔 restart(포맷 금지)하고 fsck로 블록 수(3개 → 5개)를 비교한 뒤 down으로 정리합니다.'],
  result:'이렇게 이해하면 됩니다: 설정은 site가 default를 덮어쓰고, 실제 값은 getconf로 확인하며, 변경 반영은 재기동·기존 파일은 -setrep입니다.',
  lines:['클러스터를 백그라운드로 기동합니다.','컨테이너 상태(healthy 여부)를 확인합니다.','NameNode 컨테이너의 자바 프로세스 목록으로 데몬 실행을 확인합니다.','HDFS 관리 보고서에서 Live datanodes와 Configured Capacity를 봅니다.','안전 모드(safemode) 상태를 조회합니다.','fs.defaultFS의 실제 적용값이 hdfs://namenode:8020인지 확인합니다.','dfs.replication의 실제 적용값이 1인지 확인합니다.','hdfs-site.xml의 블록 크기 값을 128MB에서 64MB(67108864)로 바꿉니다.','포맷 없이 세 데몬을 재기동해 설정을 반영합니다.','300MB 시험 파일을 HDFS 경로에 적재합니다(-f는 덮어쓰기).','fsck로 그 파일이 몇 개의 블록으로 나뉘었는지 확인합니다.','컨테이너를 정리하되 볼륨은 남깁니다.']},
 'u5-network':{intro:'하둡 노드들은 네트워크로 계속 대화하므로, 누가 누구와 어떤 통로·번호(포트)로 이야기하고 그 통로를 어떻게 지키는지 알아야 설정과 장애 분석이 가능합니다.',
  terms:[['내부 네트워크','NameNode–DataNode 간 통신망, 고대역폭·저지연 필요'],['외부 네트워크','클라이언트·외부 시스템이 클러스터에 접근하는 망'],['호스트네임','노드를 식별하는 이름, 설정 파일에 등록'],['포트','서비스를 구별하는 번호(예 NN 웹 9870, YARN 웹 8088)'],['SSL/TLS','전송 데이터의 무결성·기밀성을 지키는 암호화']],
  example:'보충 예시 · 4장 실습의 docker-compose.yml은 hostname: namenode와 hdfsnet 브리지 네트워크를 쓰기 때문에, core-site.xml에서 IP 대신 hdfs://namenode:8020이라는 이름으로 NameNode를 가리킬 수 있습니다.',
  steps:['내부망(노드 간)과 외부망(클라이언트·외부 시스템)을 구분합니다.','NameNode·DataNode에 고정 IP를 주고 호스트네임을 설정 파일에 등록합니다.','웹 UI 포트를 확인합니다: Hadoop 3.x 기준 NN 9870·DN 9864·SNN 9868, YARN RM 8088.','방화벽으로 허용 IP만 접근하게 하고, SSL/TLS로 전송을 암호화합니다.'],
  result:'이렇게 이해하면 됩니다: 식별(고정 IP·호스트네임) → 접속(포트) → 보호(방화벽·SSL/TLS)의 세 단계이며, 포트 번호는 하둡 버전을 먼저 확인합니다.'}
});
for(const t of C.weeks.at(-1).topics){const l=window.BEGINNER_LESSONS[t.id];t.professorNotes=t.professorNotes||[];t.beginnerText=[l.intro,l.terms.flat().join(' '),l.example,...l.steps,l.result,...(l.lines||[])].join(' ');}

const P=(id,topic,difficulty,prompt,opts,answer,explanation,refs)=>({id,week:U,topic,difficulty,prompt,options:opts.map(([text,reason],i)=>({text,reason,correct:i===answer})),answer,explanation,refs});
C.questions.push(
 P('f5-p01','u5-hdfs-roles','기초','HDFS 클러스터를 처음 기동했을 때 NameNode가 "어느 블록이 어느 DataNode에 있는지"를 알게 되는 방법으로 교재 설명과 일치하는 것은?',[
  ['fsimage 파일에 저장된 블록 위치를 읽어 들인다','교재는 블록 위치 정보를 디스크에 영구 저장하지 않는다고 설명합니다.'],
  ['보조 NameNode가 블록 위치 목록을 전송해 준다','보조 NameNode는 fsimage와 edits 병합(체크포인트)만 담당합니다.'],
  ['각 DataNode가 보내는 블록 리포트로 재구성한다','블록 위치는 기동 시 DataNode들의 블록 리포트로 메모리에 재구성됩니다.'],
  ['클라이언트가 마지막으로 쓴 위치를 NameNode에 알려 준다','클라이언트는 위치를 받아 가는 쪽이지 위치 정보의 원천이 아닙니다.'],
  ['ResourceManager가 노드별 블록 목록을 보고한다','ResourceManager는 YARN의 계산 자원 관리자로 HDFS 블록 위치와 무관합니다.']],2,
  'NameNode의 영구 상태는 fsimage와 edits이지만, 블록의 위치 정보는 영구 저장하지 않고 DataNode의 블록 리포트로 재구성합니다.',[R('ch4',[2])]),
 P('f5-p02','u5-block-replica','적용','복제 계수 3, 기본 블록 배치 정책(BlockPlacementPolicyDefault)에서 클러스터 내부 노드(랙 A)가 파일을 쓸 때 복제본 배치로 옳은 것은?',[
  ['랙 A의 기록자 노드 1개, 랙 B의 서로 다른 두 노드에 2개','교재 그림 4-3과 요약의 "로컬 랙 1개, 원격 랙 2개" 배치입니다.'],
  ['랙 A의 서로 다른 노드 2개, 랙 B의 노드 1개','교재가 [AI 함정]으로 지적한 반대 서술입니다.'],
  ['랙 A, 랙 B, 랙 C에 각각 1개씩','세 랙에 흩으면 랙 간 트래픽이 늘어나므로 기본 정책이 아닙니다.'],
  ['랙 A의 기록자 노드 한 곳에 3개 모두','같은 노드에 복제본을 모두 두면 노드 장애 하나로 모두 잃습니다.'],
  ['NameNode가 있는 랙에 1개, 나머지 2개는 무작위 노드','무작위 배치는 기록자가 클러스터 외부일 때 첫 복제본에만 해당합니다.']],0,
  '첫 복제본은 기록자 노드, 두 번째는 원격 랙 노드, 세 번째는 같은 원격 랙의 다른 노드입니다. 랙 간 전송은 1회만 발생합니다.',[R('ch4',[4,5])]),
 P('f5-p03','u5-block-replica','적용','블록 크기를 128MB에서 512MB로 키우는 결정을 검토 중이다. 교재의 트레이드오프 설명에 비춰 함께 일어나는 변화로 옳은 것은?',[
  ['블록 수가 늘어 맵 태스크 병렬성이 커진다','블록을 키우면 블록 수는 줄어듭니다.'],
  ['NameNode 메타데이터 부담과 병렬성이 모두 커진다','메타데이터 부담은 줄고 병렬성도 줄어듭니다.'],
  ['작은 파일도 512MB만큼 디스크를 점유하게 된다','블록 크기는 상한일 뿐 작은 파일은 실제 크기만큼만 점유합니다.'],
  ['DataNode 디스크 용량 한계로 저장 가능한 파일 수가 줄어든다','파일·블록 총수의 한계는 NameNode 힙 메모리가 정합니다.'],
  ['메타데이터 부담은 줄지만 병렬 맵 태스크 수와 실패 시 재처리 단위도 함께 바뀐다(병렬성 감소, 재처리량 증가)','교재 설명대로 블록을 키우면 메타데이터 부담은 줄고 병렬성은 낮아지며 실패 시 재처리량이 커집니다.']],4,
  '10GB·복제 3 가정에서 512MB 블록은 20개 블록·60개 메타데이터 객체로 줄지만 병렬 맵 태스크도 20개로 줄어듭니다.',[R('ch4',[4])]),
 P('f5-p04','u5-lab-config','적용','실습 중 hdfs dfs -put 명령은 오류 없이 끝났는데 http://localhost:9870 웹 UI의 파일 브라우저에는 파일이 보이지 않는다. 교재가 지목한 가장 흔한 원인은?',[
  ['dfs.replication을 1로 낮췄기 때문','복제 계수 1은 단일 DataNode 실습의 정상 설정입니다.'],
  ['core-site.xml의 fs.defaultFS가 기본값 file:///로 남아 있기 때문','기본값 file:///이면 hdfs dfs 명령이 로컬 파일시스템을 대상으로 동작합니다.'],
  ['보조 NameNode가 아직 체크포인트를 수행하지 않았기 때문','체크포인트 여부는 파일 표시와 무관하며 웹 UI는 NameNode 메모리 상태를 보여 줍니다.'],
  ['dfs.blocksize가 128MB보다 작기 때문','블록 크기는 분할 개수에만 영향을 줍니다.'],
  ['웹 UI 포트가 50070이 아니라 9870이기 때문','Hadoop 3.x의 NameNode 웹 UI는 9870이 맞습니다.']],1,
  '교재 3.1절은 fs.defaultFS 기본값 file:///을 그대로 두는 것이 "명령은 성공했는데 웹 UI에 파일이 보이지 않는" 상황의 가장 흔한 원인이라고 설명합니다.',[R('ch4',[7])]),
 P('f5-p05','u5-yarn','기초','9주차 자료가 설명한 YARN 구성 요소 중 "애플리케이션마다 고유하게 생성되어 자원을 요청·재요청하고 종료 시 자원을 반환"하는 것은?',[
  ['ResourceManager','클러스터 전체 자원을 총괄하는 하나의 관리자입니다.'],
  ['NodeManager','노드마다 컨테이너의 생성·종료와 자원 사용을 관리합니다.'],
  ['Scheduler','ResourceManager 안에서 자원을 할당하는 기능입니다.'],
  ['ApplicationMaster','애플리케이션별로 생성되어 자원 요청 조율·상태 모니터링·자원 반환을 담당합니다.'],
  ['보조 NameNode','HDFS의 체크포인트 담당으로 YARN 구성 요소가 아닙니다.']],3,
  'ApplicationMaster는 애플리케이션 단위로 생성되며 RM과 통신해 자원을 요청하고 작업 종료 시 반환합니다.',[R('w9',[11])]),
 P('f5-p06','u5-lab-config','심화','데이터노드 1대 실습 클러스터에 이미 저장된 /lab/a.csv의 복제 계수를 2로 바꾸고 싶다. hdfs-site.xml의 dfs.replication만 2로 고치고 재기동했을 때의 결과와 올바른 방법을 바르게 짝지은 것은?',[
  ['기존 파일은 그대로 1이며, 기존 파일은 hdfs dfs -setrep으로 바꿔야 한다','dfs.replication은 클라이언트 측 설정으로 기록 시점에만 적용되고 소급되지 않습니다.'],
  ['재기동 시 모든 기존 파일이 자동으로 2로 바뀐다','교재는 이미 저장된 파일에는 소급되지 않는다고 명시합니다.'],
  ['hdfs namenode -format을 다시 하면 기존 파일에 적용된다','포맷 반복은 클러스터 ID 불일치로 DataNode 기동 실패를 일으킵니다.'],
  ['기존 파일은 1로 남고, hdfs dfs -touchz로 바꿔야 한다','-touchz는 빈 파일 생성 명령입니다.'],
  ['보조 NameNode의 다음 체크포인트 때 2로 바뀐다','체크포인트는 fsimage·edits 병합일 뿐 복제 계수를 바꾸지 않습니다.']],0,
  '설정 변경은 새로 쓰는 파일에만 적용됩니다. 기존 파일은 -setrep을 써야 하며, DataNode가 1대뿐이면 복제본 2개는 채워지지 못해 복제 부족 상태가 됩니다(보충 설명).',[R('ch4',[7,8,14])]),
 P('f5-p07','u5-ecosystem','적용','실시간으로 빠르게 바뀌는 소셜 미디어 타임라인 데이터를 HDFS 위에서 저장하고 즉시 읽어야 한다. 9주차 자료 기준 가장 적합한 구성 요소는?',[
  ['Hive','HiveQL을 MapReduce로 변환하는 배치 지향 데이터 웨어하우스로 실시간 처리가 불가하다고 자료가 적습니다.'],
  ['ZooKeeper','분산 시스템의 상태·설정 조정용입니다.'],
  ['HBase','HDFS 위에서 동작하는 분산 열 기반 NoSQL로 실시간 읽기·쓰기와 타임라인 예시가 자료에 나옵니다.'],
  ['Ozone','S3 호환 객체 스토리지로 대규모 객체 관리가 목적입니다.'],
  ['YARN','저장소가 아니라 자원 관리 계층입니다.']],2,
  '자료 8쪽은 HBase의 역할로 실시간 데이터 저장·읽기와 소셜 미디어 타임라인 같은 빠르게 변하는 데이터 처리를 듭니다.',[R('w9',[7,8,9])]),
 P('f5-p08','u5-network','적용','팀원이 Hadoop 3.4.1 실습 클러스터에서 NameNode 웹 UI에 접속하려고 http://localhost:50070을 입력했다가 접속에 실패했다. 가장 적절한 조언은?',[
  ['8088로 접속해야 NameNode 웹 UI가 열린다','8088은 YARN ResourceManager 웹 UI 포트입니다.'],
  ['8020으로 접속하면 웹 UI가 열린다','8020은 NameNode RPC(fs.defaultFS) 포트입니다.'],
  ['9864로 접속해야 한다','9864는 DataNode 웹 UI 포트입니다.'],
  ['50075로 접속하면 된다','50075도 Hadoop 2.x 기준 DataNode 웹 포트입니다.'],
  ['50070은 Hadoop 2.x 기준이므로 Hadoop 3.x 기본값인 9870으로 접속해야 한다','교재는 Hadoop 3.0부터 NameNode 웹 UI 기본 포트가 9870으로 바뀌었다고 설명합니다.']],4,
  '9주차 자료 16쪽의 50070은 2.x 기준 표기이고, 교재 4장과 실습 Compose 파일은 9870을 사용합니다.',[R('ch4',[3,11]),R('w9',[16])])
);
C.practiceIds.push('f5-p01','f5-p02','f5-p03','f5-p04','f5-p05','f5-p06','f5-p07','f5-p08');
C.examSets.push({id:`week-${U}`,title:'4장 모의고사',subtitle:'하둡 아키텍처 · HDFS · YARN · Docker 의사분산 실습 · 30문항',ids:[]});
const add=(topic,source,pages,rows)=>window.addMockQuestions(`week-${U}`,U,topic,source,pages,rows);
add('u5-evolution','w9',[3,4,5,6],`
9주차 자료의 빅데이터 아키텍처 진화에서 2003년 Google이 발표해 데이터를 블록으로 나눠 여러 노드에 분산 저장하는 개념을 제시한 것은?|GFS(Google File System)|Apache Kafka~2010년대 실시간 스트리밍 플랫폼으로 소개됩니다.|Apache Ozone~2020년대 하둡의 객체 스토리지입니다.|ETL~1980~90년대 데이터 웨어하우스의 수집·변환·적재 절차입니다.|HiveQL~Hive의 SQL 유사 질의어입니다.|자료 4쪽: 2003년 GFS 발표, 2004년 MapReduce 발표, 2006년 Apache Hadoop 개발 순서입니다.
초기 데이터 아키텍처(RDBMS·데이터 웨어하우스)의 한계로 9주차 자료가 든 것은?|대규모 데이터 저장·처리 비용이 높고 실시간 분석에 부적합하다|비정형 데이터만 저장할 수 있다~자료는 반대로 구조화된 데이터만 저장 가능하다고 씁니다.|ETL 절차가 표준화되지 않았다~자료는 ETL로 수집·변환·로드가 표준화되었다고 설명합니다.|SQL 기반 분석을 지원하지 않는다~SQL 기반 분석 지원은 장점으로 제시됩니다.|객체 스토리지 의존으로 보안 이슈가 크다~클라우드 기반 아키텍처의 단점입니다.|자료 3·6쪽은 초기 아키텍처의 단점으로 확장성 제한, 대규모 처리 비용 상승, 느린 처리 속도를 듭니다.
2020년대 클라우드 기반 아키텍처에 대한 9주차 자료 설명으로 옳지 않은 것은?|객체 스토리지는 데이터 중복 저장을 하지 않아 비용이 낮다|Amazon S3 같은 객체 스토리지가 널리 사용된다~자료 5쪽 내용과 일치합니다.|Apache Ozone은 S3 호환 API를 제공한다~자료 5쪽 내용과 일치합니다.|멀티 클라우드 전략으로 단일 클라우드 의존을 줄인다~자료 5쪽 내용과 일치합니다.|데이터 보안과 비용 관리에 주의가 필요하다~자료 6쪽의 한계와 일치합니다.|자료는 객체 스토리지가 데이터 중복 저장과 높은 내구성을 제공한다고 설명하므로 "중복 저장을 하지 않는다"는 틀린 설명입니다.
`);
add('u5-ecosystem','w9',[6,7,8,9],`
9주차 자료에 따르면 HiveQL로 작성한 질의가 하둡에서 처리되는 방식은?|MapReduce 작업으로 변환되어 분산 환경에서 처리된다|HBase의 실시간 읽기 API로 직접 실행된다~HBase는 별도의 NoSQL DB입니다.|ZooKeeper 앙상블이 질의를 나눠 실행한다~ZooKeeper는 상태·설정 조정용입니다.|Ozone의 S3 API로 변환되어 실행된다~Ozone은 객체 스토리지입니다.|NameNode가 메모리에서 바로 계산한다~NameNode는 메타데이터만 관리합니다.|자료 7쪽: Hive는 HiveQL로 SQL 방식 접근을 지원하고 MapReduce 작업으로 변환되어 처리됩니다.
분산 클러스터의 상태와 구성 정보를 관리하고 다수 서버(앙상블)로 구성되어 높은 가용성을 보장하는 구성 요소는?|ZooKeeper|Impala~SQL 기반 분산 쿼리 엔진입니다.|Kudu~실시간 분석용 컬럼형 저장소입니다.|Hive~SQL 유사 질의용 데이터 웨어하우스입니다.|HDFS~분산 파일 시스템입니다.|자료 8쪽: ZooKeeper는 구성 정보 관리와 동기화를 지원하며 앙상블로 고가용성·내결함성을 보장합니다.
9주차 자료의 장단점 비교표에서 HDFS의 단점으로 제시된 것은?|작은 파일 처리 시 비효율적이고 데이터 삭제가 즉각 반영되기 어렵다|S3 호환 API를 제공하지 않아 클라우드 연동이 불가능하다~자료에 없는 서술이며 S3 호환은 Ozone 설명입니다.|관계형 쿼리 기능이 제한적이다~HBase의 단점입니다.|복잡한 쿼리에서 성능이 저하된다~Impala의 단점입니다.|다중 서버 유지 비용이 발생한다~ZooKeeper의 단점입니다.|자료 9쪽 비교표의 HDFS 단점은 작은 파일 처리 비효율과 데이터 삭제 시 즉각 반영 어려움입니다.
실시간 분석을 위한 컬럼형 저장소(A)와, 그와 연동해 빠른 SQL 쿼리를 제공하는 분산 쿼리 엔진(B)의 짝으로 옳은 것은?|A: Kudu, B: Impala|A: HBase, B: Hive~HBase는 NoSQL DB, Hive는 MapReduce로 변환되는 배치 지향 질의 도구입니다.|A: Impala, B: Kudu~역할이 서로 바뀌었습니다.|A: Ozone, B: YARN~Ozone은 객체 스토리지, YARN은 자원 관리 계층입니다.|A: HDFS, B: ZooKeeper~ZooKeeper는 쿼리 엔진이 아닙니다.|자료 8~9쪽: Kudu는 실시간 분석용 컬럼형 저장소, Impala는 Kudu와 연동해 실시간 분석을 지원하는 SQL 쿼리 엔진입니다.
`);
add('u5-hdfs-roles','ch4',[2,3],`
HDFS에서 클라이언트가 파일 데이터를 읽을 때 실제 데이터 바이트가 오가는 경로로 옳은 것은?|클라이언트가 NameNode에서 블록 위치를 받은 뒤 DataNode와 직접 주고받는다|NameNode가 DataNode에서 데이터를 모아 클라이언트에 전달한다~교재는 읽기·쓰기가 NameNode를 거치지 않는다고 명시합니다.|보조 NameNode가 데이터를 캐시해 클라이언트에 전달한다~보조 NameNode는 체크포인트만 담당합니다.|ResourceManager가 데이터 전송을 중계한다~ResourceManager는 YARN 자원 관리자입니다.|클라이언트가 fsimage 파일을 직접 읽는다~fsimage는 네임스페이스 이미지이지 사용자 데이터가 아닙니다.|메타데이터 경로와 데이터 경로가 분리되어 있어 NameNode는 데이터 전송량의 병목이 되지 않습니다(그림 4-1).
보조 NameNode(Secondary NameNode)가 주기적으로 수행하지 않으면 생기는 문제로 교재가 설명한 것은?|edits 로그가 계속 커져 NameNode 재기동 시간이 급격히 길어진다|NameNode 장애 시 자동 전환할 대기 서버가 사라진다~보조 NameNode는 대기 서버가 아니라는 것이 교재의 핵심 주의점입니다.|DataNode의 하트비트가 끊긴다~하트비트는 DataNode가 NameNode에 직접 보냅니다.|블록 복제 계수가 1로 떨어진다~복제 계수와 체크포인트는 무관합니다.|클라이언트 쓰기 파이프라인이 끊긴다~쓰기 파이프라인은 DataNode 사이에서 이뤄집니다.|보조 NameNode는 fsimage와 edits를 병합하는 체크포인트를 수행하며, 이것이 없으면 edits가 무한히 커집니다.
NameNode가 특정 DataNode의 하트비트를 더 이상 받지 못했을 때 교재가 설명한 동작은?|그 노드를 장애로 간주하고 복제본이 부족해진 블록을 다른 노드로 복제하도록 지시한다|보조 NameNode를 NameNode로 승격한다~보조 NameNode는 대기 서버가 아닙니다.|클러스터 전체를 즉시 포맷한다~포맷은 초기 설정 작업이며 장애 대응이 아닙니다.|해당 노드의 블록을 영구 삭제 처리하고 복구하지 않는다~복제본으로 복구하는 것이 HDFS의 내결함성입니다.|클라이언트에게 해당 블록 데이터를 직접 다시 업로드하게 한다~복제 지시는 NameNode가 DataNode들에게 내립니다.|하트비트가 끊긴 DataNode는 장애로 간주되고, 복제 계수에 미달한 블록은 다른 노드로 복제됩니다(교재 2쪽).
HDFS 클러스터가 보관할 수 있는 파일과 블록의 총수를 직접 제한하는 요소로 교재가 든 것은?|NameNode의 힙 메모리 크기|DataNode 디스크의 총용량~교재는 디스크 용량이 아니라고 명시합니다.|보조 NameNode의 체크포인트 주기~재기동 시간과 관련됩니다.|클라이언트의 상향 대역폭~쓰기 파이프라인 설명과 관련됩니다.|랙의 개수~랙 수는 복제본 배치와 관련됩니다.|NameNode가 메타데이터를 메모리에 상주시키므로 파일·블록 총수의 한계는 NameNode 힙 메모리가 정합니다.
`);
add('u5-block-replica','ch4',[4,5,6,7],`
Hadoop 3.4.x 기본 설정에서 300MB 파일을 HDFS에 저장하면 생기는 블록 구성으로 옳은 것은?|128MB, 128MB, 44MB의 3개 블록|128MB 블록 3개로 마지막 블록도 128MB를 점유한다~블록 크기는 상한이며 마지막 블록은 실제 크기만 차지합니다.|64MB 블록 5개~64MB는 STEP 5에서 바꾼 설정값일 때의 결과입니다.|300MB 블록 1개~기본 블록 크기는 128MB입니다.|4KB 블록 약 76,800개~4KB는 로컬 파일시스템의 블록 크기입니다.|기본 dfs.blocksize는 134217728바이트(128MB)이므로 300MB는 3개 블록이 되고 마지막 블록은 44MB만 점유합니다.
교재 그림 4-2의 가정(10GB 단일 파일, 복제 계수 3)에서 블록 크기를 64MB로 설정하면 NameNode 메타데이터 객체 수는?|480개|160개~160개는 블록 수(= 맵 태스크 수)입니다.|240개~128MB 기본값일 때의 메타데이터 객체 수입니다.|120개~256MB일 때의 값입니다.|60개~512MB일 때의 값입니다.|블록 수 = 10GB ÷ 64MB = 160, 메타데이터 객체 수 = 160 × 3 = 480(교재의 이론 계산치)입니다.
HDFS 쓰기 경로에서 확인 응답(ACK)이 전달되는 방향으로 교재 그림 4-4와 일치하는 것은?|마지막 DataNode부터 역순으로 전파되어 클라이언트에 도달한다|클라이언트가 세 DataNode 각각에서 따로 ACK를 받는다~클라이언트는 첫 노드에만 전송하고 ACK도 파이프라인을 따라 돌아옵니다.|NameNode가 모든 DataNode의 ACK를 모아 전달한다~데이터 경로에서 NameNode는 관여하지 않습니다.|첫 DataNode만 ACK를 보내고 나머지는 보내지 않는다~ACK는 마지막 노드부터 역순으로 전파됩니다.|보조 NameNode가 ACK를 기록한 뒤 전달한다~보조 NameNode는 체크포인트만 담당합니다.|패킷은 첫 노드 → 둘째 → 셋째로 전달되고, ACK는 마지막 노드부터 역순으로 클라이언트에 돌아옵니다.
net.topology.script.file.name을 설정하지 않은 HDFS 클러스터에 대한 설명으로 옳은 것은?|모든 노드가 /default-rack으로 간주되어 랙 인식이 동작하지 않는다|NameNode가 기동에 실패한다~설정이 없어도 기동은 되며 랙 인식만 동작하지 않습니다.|복제 계수가 강제로 1이 된다~복제 계수는 dfs.replication으로 정해집니다.|블록이 모두 첫 랙에만 저장되지 않도록 자동 분산된다~랙 정보가 없으므로 랙 단위 분산이 불가능합니다.|DataNode 하트비트가 차단된다~하트비트와 랙 설정은 무관합니다.|교재 5·12쪽: 랙 매핑 스크립트가 없으면 모든 노드가 /default-rack으로 보고됩니다.
작은 파일이 매우 많고 낮은 지연의 임의 갱신이 중심인 서비스에 대해 교재 2.3절의 판단으로 옳은 것은?|NameNode 메타데이터와 블록 처리 비용이 커지므로 HDFS 전환 신호로 보기 어렵다|블록 크기가 크므로 작은 파일일수록 HDFS가 유리하다~소파일은 NameNode 메모리를 소모해 불리합니다.|HDFS는 임의 위치 갱신에 최적화되어 있어 적합하다~HDFS는 한 번 쓰고 여러 번 읽기, append 위주입니다.|밀리초 단위 응답이 필요하면 HDFS가 가장 적합하다~HDFS는 처리량 우선으로 낮은 지연에 부적합합니다.|파일 수와 관계없이 노드만 늘리면 해결된다~파일 수 한계는 NameNode 메모리에서 생깁니다.|교재는 HDFS가 큰 파일의 순차·배치 처리에 적합하며 작은 파일·임의 갱신 중심이면 비용이 커진다고 설명합니다.
`);
add('u5-yarn','w9',[10,11,12,13],`
9주차 자료가 YARN이 필요해진 이유로 든 Hadoop 1.x의 문제는?|MapReduce가 자원 관리와 데이터 처리를 모두 담당해 자원 활용이 비효율적이었다|HDFS가 블록 복제를 지원하지 않았다~블록 복제는 HDFS의 기본 기능입니다.|Hive가 SQL을 지원하지 않았다~YARN 도입 이유와 무관합니다.|NameNode 웹 UI 포트가 50070이었다~포트 번호는 YARN 도입 이유가 아닙니다.|GPU 자원만 관리할 수 있었다~GPU 자원 관리는 자료에서 YARN 2.0의 추가 기능으로 소개됩니다.|자료 10쪽: Hadoop 1.x에서는 MapReduce가 자원 관리와 처리를 모두 맡아 비효율적이었고, Hadoop 2.x의 YARN이 이를 분리했습니다.
ResourceManager의 Scheduler에 대한 9주차 자료의 설명으로 옳은 것은?|애플리케이션에 자원을 할당하지만 작업의 실행 순서 제어는 하지 않는다|애플리케이션을 시작·모니터링·종료까지 관리한다~이는 Application Manager의 기능입니다.|각 노드에서 컨테이너를 생성하고 종료한다~이는 NodeManager의 역할입니다.|애플리케이션마다 하나씩 생성된다~애플리케이션마다 생성되는 것은 ApplicationMaster입니다.|fsimage와 edits를 병합한다~HDFS 보조 NameNode의 체크포인트입니다.|자료 10쪽은 Scheduler를 "자원 할당 수행, 작업의 실행 순서 제어는 하지 않음"으로 설명합니다.
YARN 구성 요소 비교표에서 "단일 장애점 발생 가능성"이 단점으로 적힌 구성 요소는?|ResourceManager|NodeManager~단점은 ResourceManager와의 네트워크 통신 의존입니다.|ApplicationMaster~단점은 RM과의 빈번한 통신, 애플리케이션별 자원 소모입니다.|DataNode~HDFS 구성 요소이며 비교표 대상이 아닙니다.|Scheduler~ResourceManager 내부 기능으로 비교표에 별도 행이 없습니다.|클러스터 전체 자원을 총괄하는 ResourceManager는 스케줄링 설정이 복잡하고 단일 장애점이 될 수 있습니다(자료 11쪽).
9주차 자료가 YARN 2.0의 추가 기능으로 든 것이 아닌 것은?|ApplicationMaster의 최초 도입|더 세밀한 자원 할당과 스케줄링~YARN 2.0 기능으로 소개됩니다.|CPU·메모리 외 GPU 같은 추가 자원 할당~YARN 2.0 기능으로 소개됩니다.|Docker 같은 컨테이너 플랫폼과의 통합~컨테이너화된 서비스로 소개됩니다.|애플리케이션의 격리된 실행 환경~컨테이너화된 서비스의 효과로 소개됩니다.|자료 13쪽 비교표에서 ApplicationMaster 도입은 YARN 1.0의 주요 기능입니다.
`);
add('u5-yarn','w9',[14,15],`
대규모 데이터 분석 애플리케이션이 여러 단계로 실행되던 중 특정 단계에서 자원이 부족해졌다. 9주차 자료의 적용 예시에서 ResourceManager와 협력해 자원을 재요청하는 주체는?|해당 애플리케이션의 ApplicationMaster|NameNode~HDFS 메타데이터 관리자입니다.|보조 NameNode~HDFS 체크포인트 담당입니다.|ZooKeeper~구성 정보 동기화 서비스입니다.|Hive~SQL 유사 질의 도구입니다.|자료 14~15쪽: ApplicationMaster는 실행 중 자원 부족이나 장애를 확인하고 RM과 협력해 자원을 재요청하며, 완료 시 자원을 반환합니다.
`);
add('u5-lab-config','ch4',[6,7,8],`
본 과목이 하둡 실습 환경으로 가상머신 대신 컨테이너를 선택한 근거로 교재에 없는 것은?|컨테이너가 게스트 운영체제를 별도로 부팅해 격리가 더 강하다|호스트 커널을 공유해 기동 시간과 메모리 사용이 작다~교재의 첫째 근거입니다.|이미지 태그와 Compose 파일이 곧 환경 명세가 된다~교재의 둘째 근거입니다.|DevOps·CI/CD 실습이 같은 컨테이너 기반 위에서 이어진다~교재의 셋째 근거입니다.|노트북 한 대에서 세 데몬을 동시에 띄우기에 유리하다~첫째 근거에서 함께 설명됩니다.|컨테이너는 호스트 커널을 공유하므로 게스트 OS를 따로 부팅하지 않습니다. 별도 부팅은 가상머신의 특징입니다.
의사분산 실습에서 dfs.replication을 기본값 3이 아니라 1로 설정하는 이유로 교재가 든 것은?|DataNode가 1대뿐이라 3이면 NameNode가 복제본 부족을 계속 보고해 헬스 체크 해석이 어려워진다|복제 계수 1이 운영 환경의 권장값이기 때문이다~교재 기본값과 운영 권장은 3입니다.|블록 크기를 128MB로 유지하려면 복제 계수가 1이어야 한다~블록 크기와 복제 계수는 독립 설정입니다.|보조 NameNode는 복제 계수가 1일 때만 체크포인트를 수행한다~체크포인트와 복제 계수는 무관합니다.|복제 계수 3은 Hadoop 2.x 전용 설정이기 때문이다~3은 Hadoop 3.4.x에서도 기본값입니다.|교재 7쪽: 데이터노드가 하나이므로 복제 계수를 1로 두며, 3으로 두면 복제본 부족 상태가 계속 보고됩니다.
*-default.xml과 *-site.xml의 관계에 대한 교재 설명으로 옳은 것은?|*-site.xml에 같은 이름의 항목을 쓰면 *-default.xml의 기본값을 덮어쓴다|*-default.xml이 *-site.xml의 값을 덮어쓴다~우선순위가 반대입니다.|*-site.xml만 읽으면 모든 실제 동작 값을 알 수 있다~교재는 기본값 문서를 확인하지 않으면 실제 값을 알 수 없다고 경고합니다.|두 파일 중 나중에 수정된 파일이 우선한다~수정 시각이 아니라 파일 종류로 우선순위가 정해집니다.|*-default.xml은 사용자가 직접 작성해야 한다~기본값 정의는 배포판에 포함되어 있습니다.|교재 7쪽: *-default.xml은 배포판의 기본값이고, *-site.xml이 같은 키로 덮어씁니다. 실제 적용값은 hdfs getconf -confKey로 확인합니다.
`);
add('u5-lab-config','ch4',[11,12,13],`
STEP 5에서 dfs.blocksize를 67108864로 바꾼 뒤 hdfs namenode -format을 다시 실행하면 안 되는 이유는?|포맷을 반복하면 DataNode의 클러스터 ID가 어긋나 DataNode가 기동에 실패한다|포맷하면 블록 크기가 다시 128MB로 고정된다~블록 크기는 설정 파일로 정해집니다.|포맷은 보조 NameNode에서만 실행할 수 있다~포맷은 NameNode 명령입니다.|포맷하면 웹 UI 포트가 50070으로 돌아간다~포트는 설정과 버전으로 정해집니다.|포맷 후에는 docker compose down -v를 반드시 해야 한다~교재가 든 이유가 아닙니다.|설정 파일만 교체했으므로 재기동만 하면 되며, 포맷을 반복하면 클러스터 ID 불일치가 생긴다고 교재 11~12쪽은 설명합니다.
생성형 AI가 만든 docker-compose.yml을 검증할 때 교재 코드 4-7이 제시한 점검 항목이 아닌 것은?|DataNode 디스크의 SMART 상태 점검|포트가 9870·9864·9868·8020인지 50070·50075·50090인지 확인~코드 4-7의 1번 항목입니다.|version 키가 남아 있는지로 Compose 문법 세대 확인~코드 4-7의 2번 항목입니다.|getconf로 설정 키의 실재 여부 확인~코드 4-7의 3번 항목입니다.|docker compose config --quiet로 문법 검증~코드 4-7의 4번 항목입니다.|교재는 포트 번호, Compose 문법 세대, 설정 키 실재 여부, 구성 문법을 가장 빈번한 오류 지점으로 점검합니다.
`);
add('u5-network','w9',[15,16,17],`
9주차 자료가 하둡 내부 네트워크에 요구되는 특성으로 든 것은?|높은 대역폭과 낮은 지연 시간|외부 클라이언트 접근을 위한 포트 포워딩 전용 구성~외부 접근 관련 내용입니다.|DHCP로 수시로 바뀌는 IP~자료는 고정 IP를 권장합니다.|SSL/TLS를 쓰지 않는 평문 전송 의무~자료와 무관하며 보안상 부적절합니다.|낮은 대역폭과 높은 지연 허용~요구 특성이 반대입니다.|자료 15쪽: 내부 네트워크는 DataNode–NameNode 통신을 담당하며 높은 대역폭과 낮은 지연이 필요합니다.
NameNode와 DataNode에 고정 IP를 할당하고 설정 파일에 호스트네임을 등록하는 목적으로 9주차 자료와 일치하는 것은?|재부팅이나 IP 변경 뒤에도 노드가 서로를 안정적으로 인식하고 통신하게 하려고|데이터 전송을 암호화하려고~암호화는 SSL/TLS의 역할입니다.|블록 크기를 줄이려고~블록 크기는 dfs.blocksize 설정입니다.|YARN 작업 스케줄링 순서를 정하려고~네트워크 식별과 무관합니다.|외부 IP를 모두 차단하려고~차단은 방화벽의 역할입니다.|자료 16쪽: 고정 IP는 재부팅 후에도 IP가 변하지 않게 하고, 호스트네임은 IP가 바뀌어도 지속적 통신을 보장합니다.
클러스터 내 작업 진행 상태와 자원 할당 상태를 웹에서 확인하는 ResourceManager 웹 인터페이스 포트로 9주차 자료가 제시한 번호는?|8088|9870~Hadoop 3.x NameNode 웹 UI 포트입니다.|8020~NameNode RPC 포트입니다.|50075~자료가 적은 DataNode 웹 포트(2.x 기준)입니다.|9868~보조 NameNode 웹 포트입니다.|자료 16쪽: YARN 포트(8088)는 ResourceManager 웹 인터페이스로 작업 진행과 자원 할당 상태를 모니터링합니다.
`);
add('u5-network','ch4',[3],`
Hadoop 3.x로 넘어오며 바뀐 기본 웹 포트의 짝으로 교재 [AI 함정] 설명과 일치하는 것은?|NameNode 50070 → 9870, DataNode 50075 → 9864, 보조 NameNode 50090 → 9868|NameNode 50070 → 8020, DataNode 50075 → 9866, 보조 NameNode 50090 → 9867~8020·9866·9867은 RPC·데이터 전송·IPC 포트입니다.|NameNode 50070 → 8088, DataNode 50075 → 9864, 보조 NameNode 50090 → 9868~8088은 YARN ResourceManager 웹 포트입니다.|NameNode 9870 → 50070, DataNode 9864 → 50075, 보조 NameNode 9868 → 50090~변경 방향이 반대입니다.|NameNode 50070 → 9868, DataNode 50075 → 9864, 보조 NameNode 50090 → 9870~NameNode와 보조 NameNode 포트가 서로 바뀌었습니다.|교재 3쪽: Hadoop 3.0부터 기본 포트가 50070·50075·50090에서 9870·9864·9868로 바뀌었습니다.
`);
const addF=(topic,source,pages,rows)=>window.addMockQuestions('final-comprehensive',U,topic,source,pages,rows);
addF('u5-hdfs-roles','ch4',[2,3,13],`
4장 기준으로 HDFS의 메타데이터 경로와 데이터 경로를 분리한 설계에서 얻는 이점을 가장 정확히 설명한 것은?|NameNode가 데이터 전송량의 병목이 되지 않는다|DataNode 수와 관계없이 저장 용량이 일정해진다~DataNode를 늘리면 저장 용량도 늘어납니다.|보조 NameNode가 자동으로 장애 전환을 수행할 수 있다~보조 NameNode는 장애 전환 서버가 아닙니다.|블록 위치 정보를 fsimage에 영구 저장할 수 있다~블록 위치는 영구 저장하지 않습니다.|클라이언트가 NameNode 없이 파일을 찾을 수 있다~블록 위치는 NameNode에 질의해서 얻습니다.|NameNode는 어느 노드에 접근할지 알려 주기만 하고 실제 전송은 클라이언트와 DataNode가 직접 수행하므로 대역폭 병목이 되지 않습니다.
HDFS 메타데이터에 포함되는 항목으로 교재 [개념] 정의에 없는 것은?|블록에 저장된 실제 파일 내용 바이트|파일 이름~교재 정의에 포함됩니다.|권한과 소유자~교재 정의에 포함됩니다.|파일을 구성하는 블록의 순서 있는 목록~교재 정의에 포함됩니다.|복제 계수~교재 정의에 포함됩니다.|메타데이터는 데이터에 관한 데이터이며, 실제 파일 내용은 DataNode의 블록에 저장되는 데이터 자체입니다.
`);
addF('u5-block-replica','ch4',[4,5,13],`
복제 계수 3의 기본 배치(로컬 랙 1 + 원격 랙 2)에서 블록 하나를 쓸 때 랙 간 전송이 몇 번 일어나는지에 대한 교재 설명으로 옳은 것은?|복제본 2를 원격 랙으로 보낼 때 1회만 발생한다|복제본마다 1회씩 총 3회 발생한다~복제본 1은 기록자 노드, 복제본 3은 원격 랙 내부 전송입니다.|복제본 2와 3을 보낼 때 각각 1회씩 총 2회 발생한다~복제본 3은 랙 B 내부에서 채워집니다.|랙 간 전송은 전혀 발생하지 않는다~복제본 2를 원격 랙으로 보낼 때 1회 발생합니다.|랙 수만큼 발생하므로 클러스터 규모에 따라 다르다~교재는 기본 배치에서 1회라고 설명합니다.|그림 4-3 설명: 랙 간 전송은 복제본 2를 보낼 때 1회만 발생하고 복제본 3은 랙 B 내부 전송으로 채워집니다.
`);
addF('u5-lab-config','ch4',[7,8,11],`
Docker Compose 의사분산 실습에서 hdfs dfsadmin -report 결과를 정상으로 판단하는 교재의 기준은?|Live datanodes가 1이고 Configured Capacity가 0보다 크다|Live datanodes가 3이고 복제 부족 블록이 있다~실습 DataNode는 1대입니다.|Configured Capacity가 0이고 safemode가 ON이다~용량이 0이면 DataNode가 등록되지 않은 상태입니다.|Live datanodes가 0이어도 NameNode 웹 UI만 열리면 된다~DataNode가 살아 있어야 합니다.|fs.defaultFS가 file:///로 출력된다~그 값은 getconf로 보며 실습 설정은 hdfs://namenode:8020입니다.|교재 STEP 4: dfsadmin -report의 Live datanodes 값이 1이고 Configured Capacity가 0보다 커야 정상입니다.
4장 표 4-3에서 실습 설정값이 기본값과 다르게 바뀐 항목으로만 묶인 것은?|fs.defaultFS, io.file.buffer.size, dfs.replication|dfs.blocksize, dfs.namenode.checkpoint.period~두 항목은 기본값과 실습 설정값이 같습니다.|dfs.namenode.http-address, dfs.namenode.handler.count~두 항목 모두 기본값을 그대로 씁니다.|dfs.replication, dfs.blocksize~dfs.blocksize는 134217728로 기본값과 같습니다.|io.file.buffer.size, dfs.namenode.checkpoint.period~체크포인트 주기는 3600 그대로입니다.|fs.defaultFS(file:/// → hdfs://namenode:8020), io.file.buffer.size(4096 → 131072), dfs.replication(3 → 1)이 바뀌었고 hadoop.tmp.dir와 저장 경로도 실습용으로 지정됩니다.
`);
addF('u5-yarn','w9',[7,10,11],`
하둡에서 HDFS와 YARN의 역할 분담을 바르게 짝지은 것은?|HDFS는 데이터를 블록으로 분산 저장하고, YARN은 클러스터의 계산 자원을 할당·관리한다|HDFS는 계산 자원을 할당하고, YARN은 블록을 저장한다~역할이 서로 바뀌었습니다.|HDFS와 YARN 모두 SQL 질의를 처리한다~SQL 유사 질의는 Hive·Impala의 역할입니다.|YARN은 Hadoop 1.x부터 MapReduce 안에 포함된 기능이다~자료는 YARN이 Hadoop 2.x에서 자원 관리를 분리하며 도입되었다고 설명합니다.|HDFS의 NameNode가 YARN 컨테이너를 실행한다~컨테이너 실행은 NodeManager가 담당합니다.|자료 6~7·10쪽: HDFS는 분산 저장과 복제, YARN은 ResourceManager·NodeManager·ApplicationMaster로 자원을 관리합니다.
`);
addF('u5-evolution','w9',[4,5],`
Apache Hadoop의 기원에 대한 9주차 자료 설명으로 옳은 것은?|2006년 GFS와 MapReduce 개념을 바탕으로 오픈 소스로 개발되었다|2003년 Google이 상용 제품으로 출시했다~2003년은 GFS 논문 발표 시점이며 하둡은 Apache 오픈 소스입니다.|Spark의 메모리 처리를 디스크 기반으로 바꾸려고 만들었다~Spark는 하둡 이후 등장한 기술입니다.|S3 호환 객체 스토리지로 처음 설계되었다~S3 호환은 Ozone의 특징입니다.|Kafka 스트리밍을 저장하기 위해 2014년에 만들어졌다~연도와 목적이 모두 다릅니다.|자료 4쪽: 2006년 Apache Hadoop이 GFS와 MapReduce 개념을 바탕으로 오픈 소스로 개발되었고 HDFS와 MapReduce가 핵심입니다.
`);
addF('u5-network','w9',[17],`
하둡 클러스터의 클라이언트–서버 간 전송 데이터의 무결성과 기밀성을 지키기 위해 9주차 자료가 제시한 보안 설정은?|SSL/TLS 암호화|호스트네임 등록~노드 식별을 위한 설정입니다.|블록 복제 계수 증가~가용성·내결함성을 위한 설정입니다.|보조 NameNode 체크포인트~메타데이터 병합 작업입니다.|dfs.permissions.enabled=false~실습 편의를 위해 권한 검사를 끄는 설정으로 보안 강화와 반대입니다.|자료 17쪽: 네트워크 전송 시 SSL/TLS 암호화를 적용해 데이터의 무결성과 기밀성을 유지합니다.
`);

window.EXTRA_VISUALS[U]=(refs,K)=>
 K.figure('HDFS 클러스터 구성: 메타데이터 경로와 데이터 경로',K.svg('클라이언트가 NameNode에서 위치를 받고 DataNode와 직접 데이터를 주고받으며, DataNode는 하트비트를 보내고 보조 NameNode는 체크포인트를 수행하는 구성도',
  K.box(20,95,120,56,'클라이언트')+K.box(270,15,150,56,'NameNode','filled')+K.box(520,15,145,56,'보조 NameNode')+
  K.box(200,180,120,56,'DataNode 1')+K.box(370,180,120,56,'DataNode 2')+K.box(540,180,120,56,'DataNode 3')+
  K.arrow(140,110,266,50)+K.arrow(140,140,196,198)+K.arrow(424,43,516,43)+K.arrow(260,178,320,75)+
  '<text x="150" y="62" text-anchor="middle">① 위치 질의</text><text x="100" y="215" text-anchor="middle">② 직접 읽기·쓰기</text><text class="point-label" x="470" y="32" text-anchor="middle">fsimage·edits</text><text x="335" y="130" text-anchor="start">하트비트·블록 리포트</text>'),
  '교재 그림 4-1을 단순화해 다시 그렸습니다. NameNode는 위치만 알려 주고 실제 데이터는 클라이언트와 DataNode가 직접 주고받습니다.',K.R('ch4',[2,3]),refs)+
 K.figure('HDFS 쓰기 파이프라인(복제 계수 3)',K.flow([['① create()·addBlock()','클라이언트가 NameNode에 파일 생성과 블록 할당 요청'],['② 목록 반환','블록 ID와 복제본 DataNode 목록(로컬 랙 1 · 원격 랙 2)'],['③ 첫 노드 전송','클라이언트는 첫 DataNode에만 패킷 전송'],['④ 연쇄 전달','DN1이 기록하며 DN2로, DN2가 DN3로 전달'],['⑤ ACK 역순','마지막 노드부터 클라이언트까지 확인 응답'],['⑥ complete()','NameNode가 최소 복제본 수 확인 후 파일 닫기']]),
  '교재 그림 4-4의 여섯 단계입니다. 클라이언트가 세 노드에 각각 보내지 않아 상향 대역폭이 절약됩니다.',K.R('ch4',[4,5]),refs)+
 K.table('헷갈리는 구성 요소 한눈에 비교',['구성 요소','하는 일','하지 않는 일 · 주의'],[['NameNode','네임스페이스·블록 목록(메모리), 위치 안내','데이터 바이트 중계 안 함, 블록 위치는 영구 저장 안 함'],['DataNode','블록 저장, 하트비트·블록 리포트','메타데이터 관리 안 함'],['보조 NameNode','fsimage + edits 병합(기본 3600초)','대기·백업 서버 아님'],['ResourceManager','클러스터 자원 관리·스케줄링','Scheduler는 실행 순서 제어 안 함(자료 표현)'],['NodeManager','노드별 컨테이너 생성·종료·보고','클러스터 전체 배분 안 함'],['ApplicationMaster','애플리케이션별 자원 요청·반환','클러스터에 하나가 아니라 애플리케이션마다 하나']])+
 K.table('포트 번호: 버전부터 확인하기',['서비스','Hadoop 3.x(교재 4장)','Hadoop 2.x(9주차 자료 표기)'],[['NameNode 웹 UI','9870','50070'],['DataNode 웹 UI','9864','50075'],['보조 NameNode 웹','9868','50090(교재 [AI 함정])'],['NameNode RPC','8020 (fs.defaultFS)','-'],['YARN ResourceManager 웹','8088 (9주차 자료)','8088']])+
 refs([R('ch4',[2,3,4,5]),R('w9',[10,11,16])]);
})();
