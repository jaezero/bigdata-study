(() => {
const C=window.COURSE, U=8, R=(id,pages)=>({id,pages});
C.weeks.push({week:U,label:'실습',badge:'실습',title:'하둡·스파크 설치와 WordCount 실행',
 subtitle:'Docker 컨테이너로 Hadoop(HDFS·YARN)과 Spark를 띄우고, 설정·기동·검증·WordCount·성능 비교까지 따라가기',
 priority:'설치 실습은 명령을 외우기보다 “어떤 데몬이 어디서 무엇을 하는가 → 어떤 설정이 그것을 정하는가 → 어떻게 확인하는가”의 연결을 묻기 좋습니다. 세 자료(9-2, 하둡설치, 12-1)에 공통으로 나오는 NameNode 최초 1회 포맷, fs.defaultFS·dfs.replication·mapreduce.framework.name·mapreduce_shuffle, jps·웹 UI 확인, Streaming 명령 구조와 출력 폴더 규칙을 우선 복습하세요(학습 우선순위 추정).',
 notice:'수업에서 직접 설치·실행한 실습 자료(9-2 Hadoop 설치, 하둡설치, 12-1주차 Hadoop-spark 설치)를 정리한 단원입니다. 교수님 구두 범위는 처음부터 맵리듀스까지이므로 Spark는 설치·실행·시간 비교 실습으로만 다루고 Spark 내부 이론은 넣지 않았습니다. 포트·경로는 실습마다 다르니 어느 자료의 값인지 함께 기억하세요.',
 emphasisTopics:['u8-boot','u8-streaming'],
 topics:[
{id:'u8-roles',title:'클러스터 구성: 컨테이너와 데몬의 역할',
 core:'HDFS는 NameNode(파일 이름·블록 위치 관리)와 DataNode(실제 블록 저장), YARN은 ResourceManager(클러스터 자원 배정)와 NodeManager(노드별 작업 실행)로 나뉘고, HistoryServer는 끝난 MapReduce 작업 기록을 보여 주며, 12-1 실습은 여기에 Spark master·worker 컨테이너를 더합니다.',
 detail:'9-2 실습의 docker-compose.yml은 같은 이미지(build: .)로 namenode, datanode1~3, resourcemanager, nodemanager1~3, historyserver, python-client 컨테이너를 만들고 환경 변수 HADOOP_NODE_TYPE으로 역할을 지정합니다(w9b p3–6). bootstrap.sh는 이 값을 읽어 hdfs·yarn·mapred 명령의 --daemon start로 해당 데몬 하나만 띄운 뒤 tail -f /dev/null로 컨테이너를 유지합니다(w9b p6–7). 하둡설치.pdf의 Windows 실습은 컨테이너 3개에 역할을 겹쳐 배치합니다. hdfs1은 NameNode·DataNode·ResourceManager·NodeManager·HistoryServer, hdfs2는 DataNode·SecondaryNameNode·NodeManager, hdfs3은 DataNode·NodeManager를 실행합니다(hinst p3, p14–15, p34). 12-1 실습은 Hadoop 컨테이너 옆에 apache/spark:3.5.3 이미지의 spark-master(포트 7077·8080 게시)와 spark-worker-1~3을 두고, 워커는 spark://spark-master:7077 주소로 마스터에 접속합니다(w12 p4–6). 모든 컨테이너가 한 PC 위에 있으므로 복제 계수가 3이어도 PC 자체의 장애는 견디지 못합니다(hinst p3, p34).',
 compare:[['NameNode / DataNode','HDFS: 파일 이름·블록 위치(메타데이터) 관리 / 실제 블록 저장','“어디에 있나”는 NameNode, “데이터 자체”는 DataNode'],['ResourceManager / NodeManager','YARN: 클러스터 자원 배정 / 각 노드에서 작업 실행','실습에서 RM은 1개, NM은 3개'],['SecondaryNameNode','하둡설치 실습의 hdfs2에서 체크포인트 담당(hdfs2:9868)','NameNode 대체 서버로 오해하지 않기'],['HistoryServer','끝난 MapReduce 작업 기록 조회(웹 19888)','실행 중 작업은 YARN 화면에서 확인'],['Spark master / worker','12-1 실습: 마스터(7077) / 마스터 주소로 접속하는 워커 3개','워커 command 인자가 spark://spark-master:7077']],
 caution:'SecondaryNameNode는 체크포인트(hdfs2:9868, /data/hdfs/checkpoint)를 맡는 데몬이며, 하둡설치 자료는 NameNode 고가용성을 포함하지 않는다고 밝힙니다(hinst p11, p34–35). python-client는 데몬 없이 작업을 제출하는 클라이언트 컨테이너입니다. 자료 표현: 9-2 자료의 jps 주석은 namenode 컨테이너에서 “NameNode, ResourceManager”가, datanode1에서 “DataNode, NodeManager”가 보여야 한다고 쓰지만, 같은 자료의 compose에서는 ResourceManager·NodeManager가 별도 컨테이너이므로 주석을 일반화하지 말고 bootstrap.sh가 그 컨테이너에서 무엇을 띄우는지로 판단하세요(w9b p5–7, p10–11).',
 refs:[R('w9b',[3,4,5,6,7]),R('hinst',[3,14,15,34,35]),R('w12',[4,5,6])],
 code:['NODE_TYPE=${HADOOP_NODE_TYPE:-"namenode"}','if [ "$NODE_TYPE" = "namenode" ]; then','  $RUN_AS_HADOOP "$HADOOP_HOME/bin/hdfs --daemon start namenode"','elif [ "$NODE_TYPE" = "datanode" ]; then','  $RUN_AS_HADOOP "$HADOOP_HOME/bin/hdfs --daemon start datanode"','elif [ "$NODE_TYPE" = "resourcemanager" ]; then','  $RUN_AS_HADOOP "$HADOOP_HOME/bin/yarn --daemon start resourcemanager"','elif [ "$NODE_TYPE" = "nodemanager" ]; then','  $RUN_AS_HADOOP "$HADOOP_HOME/bin/yarn --daemon start nodemanager"','elif [ "$NODE_TYPE" = "historyserver" ]; then','  $RUN_AS_HADOOP "$HADOOP_HOME/bin/mapred --daemon start historyserver"','fi','tail -f /dev/null'].join('\n'),
 codeExplanation:'9-2 실습 bootstrap.sh 발췌(포맷 부분과 echo 줄은 생략, w9b p6–7). 같은 스크립트가 모든 컨테이너에서 실행되지만 HADOOP_NODE_TYPE 값에 따라 서로 다른 데몬을 띄웁니다. HDFS 데몬은 hdfs, YARN 데몬은 yarn, HistoryServer는 mapred 명령으로 시작하는 점을 구별하세요.',
 extra:'12-1 compose의 Spark 컨테이너는 core-site.xml·hdfs-site.xml·yarn-site.xml을 /opt/spark/conf에 읽기 전용(:ro)으로 연결해 Hadoop 클러스터 주소를 공유합니다(w12 p5). 수업 WordCount 시뮬레이션 페이지로 데이터 흐름을 함께 보세요: <a href="sources/mapreduce_wordcount_simulation_v1.0.0.html" target="_blank" rel="noopener">WordCount 시뮬레이션 열기</a>',
 examples:['쉽게 말하면: 같은 이미지로 만든 컨테이너에 “너는 NameNode, 너는 DataNode”라는 역할 이름표(HADOOP_NODE_TYPE)를 붙여 실행합니다.','처리 흐름: compose가 HADOOP_NODE_TYPE 지정 → bootstrap.sh가 값 확인 → hdfs/yarn/mapred --daemon start로 데몬 1개 기동 → tail -f /dev/null로 컨테이너 유지','꼭 구별할 점: 9-2·12-1은 역할마다 컨테이너 1개, 하둡설치.pdf는 컨테이너 3개(hdfs1~3)에 여러 역할을 겹쳐 배치합니다.']},
{id:'u8-config',title:'설정 파일 4종: 무엇을 어디에 정하나',
 core:'core-site.xml은 기본 파일시스템 주소(fs.defaultFS), hdfs-site.xml은 복제 수(dfs.replication)와 NameNode·DataNode 저장 경로, mapred-site.xml은 MapReduce를 YARN 위에서 실행(mapreduce.framework.name=yarn), yarn-site.xml은 ResourceManager 위치와 셔플 보조 서비스(mapreduce_shuffle)를 정합니다.',
 detail:'9-2 실습에서 core-site.xml은 fs.defaultFS를 hdfs://namenode:9000으로 둡니다(w9b p8). hdfs-site.xml은 dfs.replication=3, dfs.namenode.name.dir=file:/hadoop-data/dfs/namenode, dfs.datanode.data.dir=file:/hadoop-data/dfs/datanode, dfs.permissions.enabled=false, NameNode 웹 주소 0.0.0.0:9870을 정합니다(w9b p8). mapred-site.xml은 mapreduce.framework.name=yarn과 AM·map·reduce 실행 환경의 HADOOP_MAPRED_HOME=/opt/hadoop을 넣고(w9b p9), yarn-site.xml은 yarn.resourcemanager.hostname=resourcemanager, 웹 0.0.0.0:8088, yarn.nodemanager.aux-services=mapreduce_shuffle, NodeManager 웹 0.0.0.0:8042를 정합니다(w9b p9–10). hadoop-env.sh에는 JAVA_HOME을 적습니다(w9b p10). 하둡설치 실습은 같은 속성 이름을 쓰되 값이 다릅니다. fs.defaultFS=hdfs://hdfs1:8020, dfs.blocksize=134217728(128MB), SecondaryNameNode 웹 hdfs2:9868, ResourceManager hdfs1:8032·8088, JobHistory hdfs1:10020·19888, NodeManager 메모리 1536MB, map·reduce 메모리 512MB, workers 파일에 hdfs1~hdfs3이 있습니다(hinst p10–13). 12-1 실습의 spark-defaults.conf는 spark.hadoop.fs.defaultFS를 hdfs://namenode:9000으로 두어 Spark도 같은 HDFS를 쓰게 합니다(w12 p10).',
 compare:[['core-site.xml','fs.defaultFS: 경로에 주소를 생략할 때 접속할 HDFS','9-2·12-1 hdfs://namenode:9000 / 하둡설치 hdfs://hdfs1:8020'],['hdfs-site.xml','dfs.replication, dfs.namenode.name.dir, dfs.datanode.data.dir, 웹 주소','복제 3 · 메타데이터 경로와 블록 경로 구별'],['mapred-site.xml','mapreduce.framework.name=yarn, HADOOP_MAPRED_HOME 환경','MapReduce 작업을 YARN에 제출'],['yarn-site.xml','yarn.resourcemanager.hostname, yarn.nodemanager.aux-services=mapreduce_shuffle','RM 위치 · NodeManager 셔플 서비스']],
 caution:'포트와 호스트 이름은 실습마다 다릅니다(9000 대 8020, namenode 대 hdfs1). 시험에서 값을 물으면 어느 자료의 값인지 확인하세요. dfs.namenode.name.dir(메타데이터)과 dfs.datanode.data.dir(블록)을 혼동하지 마세요. 설정 파일은 Dockerfile의 COPY로 이미지에 들어가므로 conf 파일을 고친 뒤에는 이미지를 다시 빌드해야 반영됩니다(w9b p3, hinst p7, p32의 --build 안내). 보충 설명: mapreduce_shuffle은 NodeManager가 Map 출력을 Reduce 쪽으로 넘겨주는 보조 서비스 이름이며, dfs.permissions.enabled=false는 실습 편의를 위해 HDFS 권한 검사를 끄는 설정입니다.',
 refs:[R('w9b',[7,8,9,10]),R('hinst',[10,11,12,13]),R('w12',[10])],
 code:['<name>fs.defaultFS</name><value>hdfs://namenode:9000</value>','<name>dfs.replication</name><value>3</value>','<name>dfs.namenode.name.dir</name><value>file:/hadoop-data/dfs/namenode</value>','<name>dfs.datanode.data.dir</name><value>file:/hadoop-data/dfs/datanode</value>','<name>mapreduce.framework.name</name><value>yarn</value>','<name>yarn.resourcemanager.hostname</name><value>resourcemanager</value>','<name>yarn.nodemanager.aux-services</name><value>mapreduce_shuffle</value>','export JAVA_HOME=/usr/lib/jvm/java-11-openjdk-amd64'].join('\n'),
 codeExplanation:'9-2 실습의 conf 파일 네 개와 hadoop-env.sh에서 핵심 속성만 한 줄씩 모은 발췌입니다(property 태그 생략, w9b p8–10). 1줄 core-site, 2–4줄 hdfs-site, 5줄 mapred-site, 6–7줄 yarn-site, 8줄 hadoop-env.sh입니다.',
 extra:'하둡설치 실습은 노드 간 SSH 포트를 2222로 바꾸기 위해 sshd-lab.conf에 Port 2222, hadoop-env.sh에 HADOOP_SSH_OPTS="-p 2222"를 함께 둡니다(hinst p10, p13).',
 examples:['쉽게 말하면: core는 “HDFS 주소”, hdfs는 “몇 벌 복제하고 어디 저장”, mapred는 “YARN에서 돌려라”, yarn은 “RM은 누구, 셔플 서비스 켜라”입니다.','처리 흐름: conf 파일 작성 → Dockerfile COPY로 이미지에 포함 → 컨테이너 기동 시 데몬이 설정을 읽음 → 클라이언트는 fs.defaultFS로 NameNode에 접속','꼭 구별할 점: 같은 속성 이름이라도 9-2(namenode:9000)와 하둡설치(hdfs1:8020)의 값은 다릅니다.']},
{id:'u8-boot',title:'설치·기동 순서와 NameNode 최초 1회 포맷',
 core:'이미지 빌드 → (SSH 키 초기화) → NameNode 최초 1회 포맷 → 노드 기동 → 상태 확인 순서로 진행하며, 포맷을 다시 하면 기존 HDFS 데이터와 메타데이터가 맞지 않아 데이터가 손실될 수 있습니다.',
 detail:'하둡설치 자료는 PowerShell에서 compose 구문 검사(config --quiet) → build → up key-init → format-namenode.sh 실행(run --rm --no-deps --entrypoint) → up -d → ps 순서로 한 줄씩 실행하게 합니다(hinst p18–22). 이전에 docker version에서 Client와 Server가 모두 나오는지 확인해야 하며, 구문 검사 성공은 엔진 정상의 증거가 아닙니다(hinst p4–5). format-namenode.sh는 hdfs1에서만, 기존 /data/hdfs/name/current가 없을 때만 포맷하고, hdfs1의 시작 스크립트는 VERSION 파일이 없으면 “Format NameNode once before docker compose up -d.”를 출력하고 종료합니다(hinst p14–15). 이후 다시 시작할 때는 up -d만 실행하고, down --volumes는 저장 데이터와 SSH 키를 지우므로 실행하지 않습니다(hinst p22). 9-2·12-1 실습의 bootstrap.sh는 /hadoop-data/dfs/namenode/current 디렉터리가 없을 때만 자동으로 hdfs namenode -format을 실행하며, namenode-data 볼륨이 남아 있으면 포맷을 건너뜁니다(w9b p4, p6–7; w12 p1). 9-2 자료의 설치 명령은 docker compose --profile build build와 docker compose up -d이고, 실패 시 docker compose down과 docker builder prune -f로 초기화합니다(w9b p10).',
 compare:[['최초 설치(하둡설치)','config 검사 → build → up key-init → 포맷 1회 → up -d → ps','한 줄씩 완료 확인 후 다음 단계'],['재시작','up -d만 실행','포맷·키 초기화를 반복하지 않음'],['9-2·12-1 자동 포맷','namenode/current 폴더가 없을 때만 포맷','볼륨이 있으면 건너뜀'],['위험한 명령','down --volumes(-v), NameNode 재포맷','데이터·SSH 키 삭제 / 메타데이터 불일치']],
 caution:'자료 표현 차이: 12-1 자료 p11은 docker-compose down -v, docker system prune -a --volumes -f, docker compose build --no-cache, docker compose up -d로 모든 것을 지우고 새로 설치하는 절차를 보여 줍니다. 이 절차는 볼륨(HDFS 데이터)까지 지우는 “처음부터 다시 설치”용입니다. 하둡설치 자료는 운영 중인 클러스터에서 down --volumes를 실행하지 말라고 하므로 두 상황을 구별하세요(hinst p22, w12 p11). 보충 설명: 포맷은 NameNode의 이름 공간(메타데이터)을 새로 만드는 작업이므로, 기존 DataNode 블록과 새 메타데이터가 서로를 알아보지 못하게 됩니다.',
 refs:[R('hinst',[4,5,14,15,18,19,20,21,22]),R('w9b',[4,6,7,10]),R('w12',[1,11])],
 code:['docker compose -f .\\compose.windows.yaml config --quiet','docker compose -f .\\compose.windows.yaml build','docker compose -f .\\compose.windows.yaml up key-init','docker compose -f .\\compose.windows.yaml run --rm --no-deps --entrypoint /usr/local/bin/format-namenode.sh hdfs1','docker compose -f .\\compose.windows.yaml up -d','docker compose -f .\\compose.windows.yaml ps'].join('\n'),
 codeExplanation:'하둡설치 6절의 PowerShell 명령(hinst p18–22). 4번째 줄의 포맷은 처음 클러스터를 만들 때 한 번만 실행하고, 이후 재시작은 5번째 줄 up -d만 사용합니다.',
 extra:'',
 examples:['쉽게 말하면: 포맷은 새 공책의 목차를 만드는 일입니다. 이미 글이 적힌 공책에 목차를 새로 만들면 기존 내용을 찾을 수 없게 됩니다.','처리 흐름: docker version 확인 → config --quiet → build → key-init → 포맷(최초 1회) → up -d → ps로 hdfs1~3 실행 확인','꼭 구별할 점: 9-2·12-1은 bootstrap.sh가 조건부로 자동 포맷하고, 하둡설치는 별도 format-namenode.sh를 사람이 한 번 실행합니다.']},
{id:'u8-verify',title:'정상 동작 확인: jps·웹 UI·보고서·복제',
 core:'데몬이 떴는지는 jps로, 클러스터 상태는 웹 UI와 hdfs dfsadmin -report·yarn node -list로, 파일 복제는 hdfs dfs -stat %r·hdfs fsck로 확인하며, 웹 화면이 열리는 것과 분산 작업이 정상인 것은 별개입니다.',
 detail:'9-2 자료는 docker exec -it namenode bash -lc "jps", docker exec -it datanode1 bash -lc "jps", docker exec -it resourcemanager jps로 각 컨테이너의 자바 데몬을 보고, 브라우저에서 NameNode http://localhost:9870과 YARN http://localhost:8088을 엽니다(w9b p10–11). 하둡설치 자료의 verify-windows.sh는 세 노드에 2222 포트 SSH 접속, dfsadmin -report의 Live datanodes (3), yarn node -list -states RUNNING의 Total Nodes 3, 세 DataNode 웹 응답, 입력 파일 업로드 후 -stat %r 결과 3, fsck -files -blocks -locations, Streaming WordCount 실행, 결과의 hadoop 4·the 5를 차례로 확인하고 PASS를 출력합니다(hinst p16–17, p30). 하둡설치의 웹 주소는 NameNode 9870, DataNode 9864·9865·9866, YARN 18087(컨테이너 내부 8088), JobHistory 19888입니다(hinst p30). 실패하면 logs hdfs1 hdfs2 hdfs3와 hdfs dfsadmin -report로 원인을 보고, 파일이 작아도 복제본이 부족하면 DataNode 시작·볼륨·네트워크를 점검합니다(hinst p30–31). NameNode 화면의 Download가 “hdfs2의 DNS 주소를 찾을 수 없습니다”로 실패하면 결과가 없는 것이 아니라 브라우저가 hdfs2 이름을 해석하지 못한 것이므로 hosts 파일에 127.0.0.1 hdfs1 hdfs2 hdfs3을 추가합니다. 이 문제로 포맷하거나 재빌드하지 않습니다(hinst p33).',
 compare:[['jps','컨테이너 안에서 실행 중인 자바 데몬 이름','기대한 데몬이 없으면 기동 실패 의심'],['hdfs dfsadmin -report','Live / Dead DataNode 수','하둡설치 정상값 Live datanodes (3)'],['hdfs dfs -stat %r · hdfs fsck','파일 복제 수 · 블록과 위치','복제 3인지, 블록이 어느 노드에 있는지'],['웹 UI','9870 NameNode · 8088 YARN(하둡설치는 18087) · 19888 JobHistory','화면이 열려도 작업 성공은 따로 검증']],
 caution:'하둡설치의 YARN 화면은 호스트 18087 → 컨테이너 8088로 게시되고, 9-2의 DataNode 웹은 호스트 19864·19865·19866 → 컨테이너 9864입니다(hinst p8, p30; w9b p4). 자료 표현: 하둡설치 p9의 compose 원문에는 hdfs3의 DATANODE_HTTP_PORT가 9869로 적혀 있지만, 같은 자료의 검증 스크립트(p16)와 웹 주소 표·7.1절(p30–31)은 9866을 씁니다. 최종 ZIP 기준 설명은 9866이므로 9866으로 기억하되 자료 내부 불일치임을 알아 두세요. JobHistory 화면은 작업 종료 후 표시가 늦을 수 있습니다(hinst p30).',
 refs:[R('w9b',[10,11]),R('hinst',[9,16,17,30,31,32,33])],
 code:['docker exec -it namenode bash -lc "jps"','docker exec -it datanode1 bash -lc "jps"','hdfs dfsadmin -report','yarn node -list -states RUNNING','hdfs dfs -stat \'%r\' "$input/input.txt"','hdfs fsck "$input/input.txt" -files -blocks -locations','docker compose -f compose.windows.yaml exec hdfs1 /usr/local/bin/verify-windows.sh'].join('\n'),
 codeExplanation:'1–2줄은 9-2 실습(w9b p10–11), 3–7줄은 하둡설치 검증 스크립트와 실행 명령에서 핵심만 뽑은 것입니다(hinst p16–17, p30). 원래 스크립트에서는 runuser -u hadoop -- /opt/hadoop/bin/... 형태로 hadoop 계정이 실행합니다.',
 extra:'웹 상태 화면이 열려도 분산 작업 정상 여부는 별개이므로 검증 스크립트를 다시 실행해 HDFS 복제·YARN·MapReduce를 확인하라는 것이 자료의 원칙입니다(hinst p32).',
 examples:['쉽게 말하면: jps는 “직원이 출근했나”, dfsadmin -report는 “창고 몇 개가 살아 있나”, -stat %r은 “이 상자를 몇 벌 보관했나”를 확인합니다.','처리 흐름: jps로 데몬 확인 → 웹 UI(9870·8088/18087·19888) → dfsadmin -report·yarn node -list → -stat %r·fsck → WordCount 결과 확인 → PASS','꼭 구별할 점: 웹 링크 Download 실패는 이름 해석(hosts) 문제일 수 있으며, 이를 이유로 NameNode를 포맷하지 않습니다.']},
{id:'u8-hdfs',title:'HDFS 명령과 파일 옮기기',
 core:'PC에서 컨테이너로는 docker cp, 컨테이너의 로컬 파일을 HDFS로는 hdfs dfs -put으로 옮기며, HDFS 안의 조회·관리는 hdfs dfs -ls·-cat·-mkdir -p·-rm -r·-get 등으로 합니다.',
 detail:'9-2 자료는 docker exec -it -u hadoop namenode bash로 컨테이너에 들어가고, docker cp 100.csv [hadoop_docker-name]:/home/hadoop/로 PC 파일을 컨테이너에 복사합니다(w9b p11–12). 이어 hdfs dfs -mkdir -p /user/hadoop/input으로 입력 폴더를 만들고, hdfs dfs -put -f /home/hadoop/input.txt /user/hadoop/input/으로 업로드합니다(w9b p12). 결과는 hdfs dfs -cat /user/hadoop/output/part-00000으로 보고, 출력 폴더는 hdfs dfs -rm -r로 지웁니다(w9b p14, p17–18). p18–19의 표는 -ls, -mkdir(-p), -put, -get, -cat, -rm, -rm -r, -mv, -cp, -du -s -h, -chmod, -chown의 뜻과 예시를 정리합니다. 하둡설치 자료는 docker compose cp로 Windows의 jobs 파일을 hdfs1의 /opt/hadoop/lab/jobs로 복사하고, exec -u hadoop hdfs1 test -r로 hadoop 계정이 읽을 수 있는지 확인합니다. test -r은 성공하면 아무것도 출력하지 않으며 $LASTEXITCODE 0이 정상입니다(hinst p23–24). 12-1 K-means 스크립트는 hdfs dfs -getmerge로 여러 part 파일을 로컬 파일 하나로 합칩니다(w12 p14).',
 compare:[['-put / -get','로컬 → HDFS 업로드 / HDFS → 로컬 다운로드','방향을 혼동하지 않기'],['-mkdir -p','상위 디렉터리까지 함께 생성','/user/hadoop/input을 한 번에'],['-rm / -rm -r','파일·빈 디렉터리 삭제 / 디렉터리와 내용 재귀 삭제','출력 폴더 정리는 -rm -r'],['-cat / -ls / -du -s -h','파일 내용 출력 / 목록 / 전체 크기(읽기 쉬운 단위)','결과는 part-00000을 -cat'],['docker cp / hdfs dfs -put','PC ↔ 컨테이너 파일 복사 / 컨테이너 로컬 → HDFS','서로 다른 계층의 복사']],
 caution:'docker cp가 끝났다고 HDFS에 파일이 있는 것이 아닙니다. 컨테이너 파일시스템과 HDFS는 다른 저장소입니다. 자료 표현: 12-1 K-means 스크립트 주석은 hdfs dfs -put -f에 “이미 있다면 건너뜀”이라고 적었지만, 보충 설명으로 -f는 대상이 있어도 덮어쓰는 옵션입니다(w12 p13). 9-2 자료의 [hadoop_docker-name]은 실제 컨테이너 이름으로 바꿔 넣는 자리입니다(w9b p12).',
 refs:[R('w9b',[11,12,14,17,18,19]),R('hinst',[23,24]),R('w12',[13,14])],
 code:['docker cp 100.csv [hadoop_docker-name]:/home/hadoop/','hdfs dfs -mkdir -p /user/hadoop/input','hdfs dfs -put -f /home/hadoop/input.txt /user/hadoop/input/','hdfs dfs -ls /user/hadoop','hdfs dfs -cat /user/hadoop/output/part-00000','hdfs dfs -get /user/hadoop/output/part-00000 .','hdfs dfs -rm -r /user/hadoop/output-100-1','hdfs dfs -du -s -h /user/hadoop'].join('\n'),
 codeExplanation:'9-2 실습 본문과 HDFS 명령어 표에서 모은 명령입니다(w9b p12, p14, p17–19). 첫 줄만 Docker 명령이고 나머지는 컨테이너 안에서 실행하는 HDFS 명령입니다.',
 extra:'',
 examples:['쉽게 말하면: docker cp는 “내 PC → 컨테이너 책상”, -put은 “컨테이너 책상 → HDFS 창고”, -get은 “HDFS 창고 → 책상”입니다.','처리 흐름: docker cp 100.csv → hdfs dfs -mkdir -p /user/hadoop/input → hdfs dfs -put → 작업 실행 → hdfs dfs -cat part-00000 → 필요하면 -rm -r로 출력 삭제','꼭 구별할 점: -rm은 파일 또는 비어 있는 디렉터리만 지우고, 내용이 있는 디렉터리는 -rm -r로 지웁니다.']},
{id:'u8-streaming',title:'Hadoop Streaming WordCount 실행과 로컬 시험',
 core:'hadoop jar hadoop-streaming-*.jar에 -files(코드 전달)·-mapper·-reducer·-input·-output을 주어 Python Mapper·Reducer를 YARN에서 실행하며, -output 폴더는 미리 존재하면 안 됩니다.',
 detail:'9-2 자료의 mapper.py는 표준 입력을 줄 단위로 읽어 공백으로 나눈 단어마다 “단어 탭 1”을 출력하고, reducer.py는 정렬된 입력에서 같은 단어가 이어지는 동안 개수를 더하다가 단어가 바뀌면 이전 단어의 합계를 출력합니다(w9b p12–14). 실행 명령은 hadoop jar $HADOOP_HOME/share/hadoop/tools/lib/hadoop-streaming-*.jar에 -D mapreduce.job.name, -files mapper.py,reducer.py, -mapper "python3 mapper.py", -reducer "python3 reducer.py", -input, -output을 붙이고, 결과는 hdfs dfs -cat .../part-00000으로 확인합니다(w9b p14). 출력 폴더가 이미 있으면 오류가 나므로 새 output 폴더를 지정해야 합니다(w9b p17). 하둡설치 자료는 분산 실행 전에 mapper 출력에 sort와 reducer를 파이프로 이어 로컬에서 시험합니다. 이때 sort는 Hadoop의 Shuffle·Sort를 흉내 내는 단순화이며 YARN에 작업을 제출하지 않습니다(hinst p24–25, p27–29). 열 문장 입력에 소문자·영문 정규화 Mapper(wordcount_mapper.py)를 쓰면 hadoop 4, the 5가 나오고, 공백 분리만 하는 mapper.py를 쓰면 Hadoop과 hadoop이 다른 단어로 집계될 수 있습니다(hinst p24, p28, p30). 검증 스크립트는 실행마다 새 출력 경로를 써서 출력 폴더 충돌을 피합니다(hinst p16, p30).',
 compare:[['-files','mapper.py,reducer.py를 작업과 함께 전달','자료 명령은 -files(쉼표로 여러 파일)'],['-mapper / -reducer','각 단계에서 실행할 명령','"python3 mapper.py" / "python3 reducer.py"'],['-input / -output','HDFS 입력 경로 / 새로 만들어질 HDFS 출력 디렉터리','출력 폴더가 이미 있으면 오류'],['로컬 파이프 시험','mapper &lt; 입력파일, sort, reducer를 파이프로 연결','코드 확인용 · YARN 제출 아님']],
 caution:'Reducer는 같은 키가 연속으로 들어온다고 가정하므로 로컬 시험에서 sort를 빼면 같은 단어가 여러 줄로 나뉘어 출력될 수 있습니다(hinst p29). Shuffle·Sort를 별도 Python 파일로 작성하지 않습니다(hinst p27, p29). 결과 파일 이름은 part-00000입니다. 과제나 다른 자료에서 -file(단수)을 볼 수 있지만, 이 실습 자료의 명령은 모두 -files입니다. 보충 설명: -D mapreduce.job.name은 YARN 화면에 보이는 작업 이름만 정합니다.',
 refs:[R('w9b',[12,13,14,17]),R('hinst',[16,17,24,25,27,28,29,30])],
 code:['hadoop jar $HADOOP_HOME/share/hadoop/tools/lib/hadoop-streaming-*.jar \\','    -D mapreduce.job.name="Python WordCount" \\','    -files mapper.py,reducer.py \\','    -mapper "python3 mapper.py" \\','    -reducer "python3 reducer.py" \\','    -input /user/hadoop/input/input.txt \\','    -output /user/hadoop/output','hdfs dfs -cat /user/hadoop/output/part-00000','python3 wordcount_mapper.py < ten-sentences.txt | sort | python3 reducer.py'].join('\n'),
 codeExplanation:'1–8줄은 9-2 실습의 Streaming 실행·확인 명령(w9b p14), 9줄은 하둡설치 자료의 로컬 파이프라인 시험입니다(hinst p25, p29). 줄 끝의 역슬래시는 한 명령을 여러 줄로 이어 쓴다는 뜻입니다.',
 extra:'과일 예제 apple banana apple / banana cherry / apple cherry banana를 로컬 파이프라인에 넣으면 apple 3, banana 3, cherry 2가 나옵니다(hinst p26–27). 수업 WordCount 시뮬레이션 페이지에서 같은 흐름을 볼 수 있습니다: <a href="sources/mapreduce_wordcount_simulation_v1.0.0.html" target="_blank" rel="noopener">WordCount 시뮬레이션 열기</a>',
 examples:['쉽게 말하면: Streaming은 “표준 입력으로 읽고 표준 출력으로 쓰는 Python 프로그램”을 Hadoop이 Mapper·Reducer로 대신 돌려 주는 방식입니다.','처리 흐름: 입력을 HDFS에 put → hadoop jar ... -files -mapper -reducer -input -output → Hadoop이 Shuffle·Sort → part-00000 생성 → hdfs dfs -cat','꼭 구별할 점: 로컬 파이프 시험의 sort는 분산 Shuffle·Sort의 흉내일 뿐이며, 같은 -output 경로로 다시 실행하면 오류가 납니다.']},
{id:'u8-perf',title:'성능 실험과 Hadoop MR·Spark K-means 비교 실습',
 core:'입력 크기를 바꿔 생성·HDFS 업로드·MapReduce 시간을 따로 재고, 12-1 실습에서는 같은 HDFS 데이터로 Hadoop Streaming K-means(반복마다 MR 작업 1회)와 spark-submit으로 제출한 Spark K-means의 시간을 비교합니다.',
 detail:'9-2 자료는 과일 이름 15개씩 무작위로 담은 CSV를 create_csv.py로 만들고(예: 100.csv) HDFS에 올린 뒤 새 출력 폴더로 WordCount를 실행해, 1000·10000·100000줄 수행 시간 비교표를 만들게 합니다(w9b p15–19). 하둡설치 자료는 열 문장을 반복해 입력을 만들고 benchmark_wordcount.py로 generate_s, upload_s, mapreduce_s, total_s를 CSV에 기록한 뒤 plot_benchmark.py로 누적 막대 SVG를 그립니다(hinst p36–44). 작은 파일에서는 작업 시작·YARN 컨테이너 기동 같은 고정 비용의 비중이 크고, 3회 이상 반복해 평균을 비교하며, 한 PC의 컨테이너 3개 실험은 실제 3대 서버의 성능이나 선형 확장성을 입증하지 않습니다(hinst p36, p44). 12-1 자료의 run_kmeans.sh는 K=2, MAX_ITERATIONS=10으로 반복마다 이전 출력 폴더를 지우고 Streaming 작업을 실행한 뒤, Reducer 결과를 getmerge로 합쳐 다음 중심점 파일로 HDFS에 올립니다(w12 p13–15). Mapper는 가장 가까운 중심점 ID와 “x,y,1”을, Reducer는 ID별 평균 좌표를 출력합니다(w12 p15–19). Spark 쪽은 python-client에 클러스터와 같은 pyspark 3.5.3을 설치하고, spark-submit --master spark://spark-master:7077 compare_kmeans.py로 같은 HDFS 경로의 데이터를 읽어 K-means를 실행합니다(w12 p12, p20–22).',
 compare:[['Hadoop MR K-means','run_kmeans.sh가 반복마다 Streaming 작업 실행 → getmerge → 다음 중심점 put','time ./run_kmeans.sh로 전체 시간 측정(자료의 수동 입력값 173.0초)'],['Spark K-means','spark-submit --master spark://spark-master:7077 compare_kmeans.py','time.time()으로 kmeans.fit 구간만 측정'],['WordCount 크기 실험','1천·1만·10만 줄 등 입력별 단계 시간','작은 입력은 고정 비용 비중이 큼']],
 caution:'자료 표현: compare_kmeans.py는 K_CLUSTERS=10으로 학습하면서 Hadoop(K=2) 결과와 중심점 두 개만 나란히 출력하고, Hadoop 시간은 이전 실행 값을 수동으로 입력합니다(w12 p23–24). Spark는 fit 구간만, Hadoop은 스크립트 전체(반복별 작업 기동·HDFS 읽기·쓰기 포함)를 재므로 측정 조건이 같지 않습니다. 시간 차이를 그대로 일반화하지 말고 조건을 함께 적으세요. 두 플랫폼의 중심점 번호는 다를 수 있어 X좌표 기준으로 정렬해 비교합니다(w12 p21, p24). 9-2 p19의 “1000, 10000, 100000, 100000”은 자료 표기 그대로이며 중복 표기로 보입니다. Spark 내부 동작 이론은 이 단원 범위 밖입니다.',
 refs:[R('w9b',[15,16,17,19]),R('hinst',[36,43,44]),R('w12',[12,13,14,15,17,18,21,22,23,24])],
 code:['hdfs dfs -rm -r ${CURRENT_OUTPUT_DIR} || true','hadoop jar $HADOOP_HOME/share/hadoop/tools/lib/hadoop-streaming-*.jar \\','    -files ${LOCAL_MAPPER_FILE},${LOCAL_REDUCER_FILE},hdfs://namenode:9000${INPUT_CENTROIDS_HDFS_PATH}#centroids.txt \\','    -input ${HDFS_DATA_PATH} -output ${CURRENT_OUTPUT_DIR} \\','    -mapper "python3 mapper.py" -reducer "python3 reducer.py"','hdfs dfs -getmerge ${CURRENT_OUTPUT_DIR}/part-* ${TEMP_CENTROIDS_FILE}','hdfs dfs -put -f ${TEMP_CENTROIDS_FILE} ${NEXT_CENTROIDS_HDFS_PATH}','time ./run_kmeans.sh','spark-submit --master spark://spark-master:7077 compare_kmeans.py'].join('\n'),
 codeExplanation:'1–7줄은 run_kmeans.sh 반복문 안의 핵심(w12 p14–15, -D 작업 이름 줄은 생략하고 옵션을 줄여 정리), 8–9줄은 두 플랫폼의 시간 측정 명령입니다(w12 p21–22).',
 extra:'하둡설치 성능 실험의 계산: 열 문장 원본은 약 368바이트이고, 줄 수가 10의 배수이면 hadoop 집계는 줄 수 × 4 ÷ 10, the는 줄 수 × 5 ÷ 10입니다. 복제 계수 3이므로 DataNode 저장 공간은 입력보다 훨씬 많이 필요합니다(hinst p44).',
 examples:['쉽게 말하면: 같은 숙제(K-means)를 Hadoop 방식(매 반복마다 작업을 새로 제출)과 Spark 방식(spark-submit 한 번)으로 풀고 시간을 재 보는 실습입니다.','처리 흐름: 데이터 HDFS 업로드 → run_kmeans.sh 10회 반복(작업 실행 → getmerge → 새 중심점 put) → time 측정 → spark-submit compare_kmeans.py → 중심점·시간 비교표','꼭 구별할 점: 자료의 비교는 측정 구간과 K값이 다르므로 공정한 벤치마크라고 단정하지 않습니다.']}
 ]});

Object.assign(window.BEGINNER_LESSONS,{
'u8-roles':{
 intro:'하둡 클러스터는 일을 나눠 맡는 여러 프로그램(데몬)의 모임입니다. 실습에서는 이 데몬들을 Docker 컨테이너 안에서 실행했습니다. 컨테이너는 한 PC 안에 만든 작은 독립 컴퓨터처럼 생각하면 됩니다. 어떤 컨테이너가 어떤 데몬을 실행하는지 알면 설정·확인·문제 해결이 모두 쉬워집니다.',
 terms:[['데몬','백그라운드에서 계속 실행되며 서비스를 제공하는 프로그램입니다. NameNode, DataNode 등이 모두 데몬입니다.'],['컨테이너·이미지','이미지는 설치가 끝난 설계도, 컨테이너는 그 설계도로 실제 실행한 환경입니다. 9-2 실습은 한 이미지로 여러 컨테이너를 만듭니다.'],['NameNode·DataNode','HDFS의 관리자와 저장소입니다. NameNode는 파일이 어떤 블록으로 어디에 있는지 기록하고, DataNode는 블록을 실제로 저장합니다.'],['ResourceManager·NodeManager','YARN의 자원 관리자와 노드별 실행자입니다. RM이 자원을 배정하면 각 노드의 NM이 작업을 실행합니다.'],['HistoryServer','끝난 MapReduce 작업의 기록을 웹(19888)으로 보여 주는 데몬입니다.'],['Spark master·worker','12-1 실습에서 추가한 Spark 컨테이너입니다. 워커는 spark://spark-master:7077 주소로 마스터에 접속합니다.']],
 example:'보충 예시 · 9-2 실습 컨테이너 이름표 읽기',
 steps:['compose에서 datanode2 서비스의 environment를 봅니다. HADOOP_NODE_TYPE=datanode입니다.','컨테이너가 시작되면 bootstrap.sh가 이 값을 읽고 datanode 분기로 들어갑니다.','hdfs --daemon start datanode가 실행되어 DataNode 데몬이 뜹니다.','tail -f /dev/null이 컨테이너를 계속 살아 있게 유지합니다.'],
 result:'컨테이너 이름이 아니라 HADOOP_NODE_TYPE 값이 실행할 데몬을 정합니다. 하둡설치 실습은 hdfs1에 여러 데몬을 겹쳐 둔다는 점도 함께 기억하세요.',
 lines:['HADOOP_NODE_TYPE 값을 NODE_TYPE에 담습니다. 값이 없으면 namenode로 봅니다.','값이 namenode인지 확인합니다.','hadoop 계정으로 NameNode 데몬을 백그라운드로 시작합니다.','값이 datanode인지 확인합니다.','DataNode 데몬을 시작합니다. HDFS 데몬이므로 hdfs 명령을 씁니다.','값이 resourcemanager인지 확인합니다.','YARN의 ResourceManager를 yarn 명령으로 시작합니다.','값이 nodemanager인지 확인합니다.','YARN의 NodeManager를 시작합니다.','값이 historyserver인지 확인합니다.','MapReduce HistoryServer는 mapred 명령으로 시작합니다.','조건문을 끝냅니다.','데몬이 백그라운드로 돌기 때문에, 이 줄로 컨테이너가 종료되지 않게 붙잡아 둡니다.']},
'u8-config':{
 intro:'하둡은 XML 설정 파일을 읽고 “HDFS 주소는 어디인지, 몇 벌 복제할지, 작업은 무엇으로 실행할지”를 정합니다. 파일마다 맡은 영역이 다르므로 “어떤 질문의 답이 어느 파일에 있나”로 외우면 쉽습니다.',
 terms:[['core-site.xml','하둡 공통 설정입니다. fs.defaultFS로 기본 HDFS 주소를 정합니다.'],['hdfs-site.xml','HDFS 설정입니다. dfs.replication(복제 수), NameNode·DataNode 저장 경로, 웹 주소를 정합니다.'],['mapred-site.xml','MapReduce 설정입니다. mapreduce.framework.name=yarn으로 YARN 위에서 실행하게 합니다.'],['yarn-site.xml','YARN 설정입니다. ResourceManager 호스트, NodeManager 보조 서비스(mapreduce_shuffle)를 정합니다.'],['hadoop-env.sh','하둡 실행 환경 변수 파일입니다. JAVA_HOME 등을 적습니다.']],
 example:'보충 예시 · hdfs dfs -ls /user/hadoop 은 어디로 갈까?',
 steps:['명령에 hdfs:// 주소가 없습니다.','하둡은 core-site.xml의 fs.defaultFS를 읽습니다. 9-2 실습 값은 hdfs://namenode:9000입니다.','그래서 namenode 컨테이너의 9000 포트로 접속해 /user/hadoop 목록을 받습니다.','하둡설치 실습이라면 같은 명령이 hdfs://hdfs1:8020으로 갑니다.'],
 result:'설정 이름은 같아도 값은 실습마다 다릅니다. 이름(무엇을 정하나)과 값(어느 실습의 숫자인가)을 나눠서 기억하세요.',
 lines:['core-site: 기본 파일시스템을 namenode의 9000 포트 HDFS로 정합니다.','hdfs-site: 블록을 3벌 복제합니다.','hdfs-site: NameNode 메타데이터를 저장할 로컬 경로입니다.','hdfs-site: DataNode가 블록을 저장할 로컬 경로입니다.','mapred-site: MapReduce 작업을 YARN 위에서 실행합니다.','yarn-site: ResourceManager가 있는 호스트 이름입니다.','yarn-site: NodeManager가 MapReduce 셔플 보조 서비스를 제공하게 합니다.','hadoop-env.sh: 하둡이 사용할 자바 설치 경로입니다.']},
'u8-boot':{
 intro:'설치는 순서가 중요합니다. 이미지가 있어야 컨테이너를 만들 수 있고, NameNode가 포맷되어 있어야 HDFS를 시작할 수 있습니다. 특히 포맷은 처음 한 번만 하는 작업이라 재시작 때 반복하면 안 됩니다.',
 terms:[['docker compose build','Dockerfile대로 이미지를 만듭니다. 자바·하둡 설치와 conf 복사가 이때 일어납니다.'],['key-init','하둡설치 실습에서 노드별 SSH 키를 만들고 공개키를 서로 등록하는 1회성 서비스입니다.'],['NameNode 포맷','hdfs namenode -format으로 HDFS 이름 공간(메타데이터)을 새로 만듭니다. 최초 1회만 합니다.'],['up -d / ps','up -d는 컨테이너를 백그라운드로 시작하고, ps는 실행 상태를 보여 줍니다.'],['볼륨','컨테이너를 지워도 남는 저장 공간입니다. NameNode 메타데이터와 DataNode 블록이 볼륨에 있습니다.'],['down --volumes','컨테이너와 함께 볼륨까지 지웁니다. HDFS 데이터와 SSH 키가 사라집니다.']],
 example:'보충 예시 · 다음 날 실습실에서 다시 시작할 때',
 steps:['어제 설치한 클러스터라면 볼륨에 메타데이터와 블록이 남아 있습니다.','build, key-init, 포맷 단계는 건너뜁니다.','docker compose ... up -d만 실행하고 ps로 hdfs1~3이 실행 중인지 봅니다.','만약 포맷을 다시 하면 새 메타데이터와 기존 블록이 맞지 않아 데이터 손실 위험이 생깁니다.'],
 result:'“처음 한 번”과 “매번”을 구별하세요. 포맷과 키 초기화는 처음 한 번, up -d는 매번입니다.',
 lines:['compose 파일의 구문만 검사합니다. 컨테이너는 시작하지 않습니다.','Dockerfile.windows로 이미지를 빌드합니다.','key-init 서비스를 실행해 SSH 키를 준비합니다.','hdfs1에서 format-namenode.sh를 한 번만 실행해 NameNode를 포맷합니다.','세 노드를 백그라운드로 시작합니다. 재시작 때는 이 줄만 씁니다.','hdfs1·hdfs2·hdfs3이 실행 중인지 확인합니다.']},
'u8-verify':{
 intro:'설치 명령이 오류 없이 끝났다고 클러스터가 정상인 것은 아닙니다. 데몬이 실제로 떠 있는지, DataNode가 살아 있는지, 파일이 정말 3벌 복제됐는지, 작업 결과가 맞는지를 단계별로 확인해야 합니다.',
 terms:[['jps','실행 중인 자바 프로세스 이름을 보여 줍니다. NameNode, DataNode 같은 데몬 이름이 보여야 합니다.'],['hdfs dfsadmin -report','HDFS 전체 보고서입니다. Live datanodes 수로 살아 있는 DataNode를 셉니다.'],['yarn node -list','YARN에 등록된 NodeManager 목록입니다. -states RUNNING으로 실행 중인 노드만 봅니다.'],['hdfs dfs -stat %r','파일의 복제 수를 출력합니다. 실습 기대값은 3입니다.'],['hdfs fsck','파일의 블록 상태와 위치를 검사합니다. -files -blocks -locations로 자세히 봅니다.'],['hosts 파일','컴퓨터 이름을 IP로 바꾸는 Windows 설정 파일입니다. 브라우저가 hdfs2 같은 이름을 찾게 해 줍니다.']],
 example:'보충 예시 · 웹 화면은 열리는데 검증이 실패할 때',
 steps:['http://localhost:9870이 열리므로 NameNode는 떠 있습니다.','dfsadmin -report를 보니 Live datanodes가 2개뿐입니다.','복제 3을 채울 DataNode가 부족하므로 -stat %r 검사가 실패할 수 있습니다.','logs hdfs1 hdfs2 hdfs3로 멈춘 DataNode의 시작·볼륨·네트워크를 확인합니다.'],
 result:'웹 화면은 “보이는지”, 검증 스크립트는 “제대로 일하는지”를 확인합니다. 둘을 따로 확인하세요.',
 lines:['9-2 실습: namenode 컨테이너 안에서 jps로 자바 데몬 목록을 봅니다.','9-2 실습: datanode1 컨테이너의 데몬 목록을 봅니다.','살아 있는 DataNode와 죽은 DataNode 수를 확인합니다.','실행 중인 NodeManager 목록과 총 개수를 확인합니다.','업로드한 입력 파일의 복제 수를 출력합니다. 3이어야 합니다.','입력 파일의 블록과 각 블록이 저장된 위치를 검사합니다.','하둡설치 실습: hdfs1에서 전체 검증 스크립트를 실행합니다. 정상이면 PASS가 나옵니다.']},
'u8-hdfs':{
 intro:'실습에는 저장 공간이 세 겹 있습니다. 내 PC(Windows), 컨테이너의 리눅스 파일시스템, 그리고 HDFS입니다. 파일을 옮길 때 어느 층에서 어느 층으로 가는지 먼저 정하면 명령을 고르기 쉽습니다.',
 terms:[['docker cp','PC와 컨테이너 사이에서 파일을 복사합니다. HDFS에는 넣지 않습니다.'],['hdfs dfs -put / -get','-put은 로컬 파일을 HDFS로 올리고, -get은 HDFS 파일을 로컬로 내려받습니다.'],['hdfs dfs -mkdir -p','HDFS에 디렉터리를 만듭니다. -p는 상위 디렉터리까지 만듭니다.'],['hdfs dfs -cat / -ls','-cat은 파일 내용을 화면에 출력하고, -ls는 목록을 보여 줍니다.'],['hdfs dfs -rm -r','디렉터리와 그 안의 모든 내용을 재귀적으로 지웁니다.'],['part-00000','MapReduce 작업이 출력 폴더에 만드는 결과 파일 이름입니다.']],
 example:'보충 예시 · 100.csv를 HDFS에서 처리하기까지',
 steps:['PC에서 docker cp 100.csv 컨테이너이름:/home/hadoop/로 컨테이너에 복사합니다.','컨테이너 안에서 hdfs dfs -mkdir -p /user/hadoop/input으로 폴더를 만듭니다.','hdfs dfs -put 100.csv /user/hadoop/input/으로 HDFS에 올립니다.','hdfs dfs -ls /user/hadoop/input으로 업로드를 확인합니다.'],
 result:'docker cp는 컨테이너까지, -put은 HDFS까지입니다. 두 단계를 모두 거쳐야 MapReduce가 HDFS에서 입력을 읽을 수 있습니다.',
 lines:['PC의 100.csv를 컨테이너의 /home/hadoop/으로 복사합니다. 대괄호 부분은 실제 컨테이너 이름으로 바꿉니다.','HDFS에 입력 폴더를 상위 폴더까지 함께 만듭니다.','컨테이너 로컬 파일을 HDFS 입력 폴더로 올립니다. -f는 이미 있으면 덮어씁니다.','HDFS의 /user/hadoop 목록을 봅니다.','작업 결과 파일 내용을 화면에 출력합니다.','HDFS 결과 파일을 현재 로컬 폴더(.)로 내려받습니다.','출력 디렉터리와 그 안의 내용을 모두 지웁니다.','/user/hadoop 전체 크기를 읽기 쉬운 단위로 보여 줍니다.']},
'u8-streaming':{
 intro:'Hadoop Streaming을 쓰면 자바 대신 Python으로 Mapper와 Reducer를 작성할 수 있습니다. 두 프로그램은 표준 입력으로 줄을 읽고 표준 출력으로 “키 탭 값”을 씁니다. 그 사이의 정렬·묶기(Shuffle·Sort)는 Hadoop이 대신 해 줍니다.',
 terms:[['Hadoop Streaming','표준 입출력 프로그램을 Mapper·Reducer로 실행하게 해 주는 하둡 도구(hadoop-streaming-*.jar)입니다.'],['-files','작업에 함께 보낼 파일 목록입니다. mapper.py,reducer.py를 쉼표로 나열합니다.'],['-mapper / -reducer','Map 단계와 Reduce 단계에서 실행할 명령입니다.'],['-input / -output','HDFS 입력 경로와 결과를 만들 HDFS 출력 디렉터리입니다. 출력 디렉터리는 없어야 합니다.'],['로컬 파이프 시험','mapper 출력 → sort → reducer를 파이프로 이어 한 컨테이너에서 코드만 시험하는 방법입니다.'],['정규화 Mapper','wordcount_mapper.py처럼 소문자로 바꾸고 영문자만 뽑아 Hadoop과 hadoop을 같은 단어로 세는 Mapper입니다.']],
 example:'보충 예시 · 과일 세 문장 WordCount',
 steps:['입력: apple banana apple / banana cherry / apple cherry banana (단어 8개)','Map: 단어마다 (apple,1), (banana,1) …처럼 8쌍을 출력합니다.','Shuffle·Sort: apple → [1,1,1], banana → [1,1,1], cherry → [1,1]로 묶입니다.','Reduce: 각 목록을 더해 apple 3, banana 3, cherry 2를 출력합니다.'],
 result:'Mapper는 최종 개수를 세지 않고 “한 번 나왔다”는 기록만 남깁니다. 합계는 같은 단어가 모인 뒤 Reducer가 계산합니다.',
 lines:['Hadoop Streaming jar로 작업을 시작합니다. 역슬래시는 다음 줄로 이어진다는 뜻입니다.','작업 이름을 Python WordCount로 붙입니다.','Mapper와 Reducer 파일을 작업과 함께 보냅니다.','Map 단계에서 python3 mapper.py를 실행합니다.','Reduce 단계에서 python3 reducer.py를 실행합니다.','HDFS의 입력 파일 경로입니다.','결과를 만들 HDFS 출력 폴더입니다. 이미 있으면 오류가 납니다.','결과 파일 part-00000의 내용을 확인합니다.','하둡설치 로컬 시험: Mapper 출력을 sort로 정렬한 뒤 Reducer에 넣습니다. YARN 작업이 아닙니다.']},
'u8-perf':{
 intro:'설치가 끝나면 “얼마나 빠른가”를 재 봅니다. 하둡설치·9-2 자료는 입력 크기를 늘려 가며 WordCount 시간을 재고, 12-1 자료는 같은 K-means 문제를 Hadoop MapReduce와 Spark로 풀어 시간을 비교합니다. 핵심은 숫자보다 “무엇을 어떤 조건에서 쟀는가”입니다.',
 terms:[['고정 비용','입력 크기와 상관없이 매번 드는 시간입니다. 작업 시작, YARN 컨테이너 기동 등이 해당됩니다.'],['K-means','점들을 K개 무리로 나누는 반복 알고리즘입니다. 중심점 배정과 중심점 갱신을 반복합니다.'],['getmerge','HDFS 폴더의 여러 part 파일을 로컬 파일 하나로 합쳐 내려받는 명령입니다.'],['spark-submit','Spark 프로그램을 클러스터에 제출하는 명령입니다. --master spark://spark-master:7077로 마스터를 지정합니다.'],['time','명령 전체 실행 시간을 재는 셸 명령입니다. time ./run_kmeans.sh처럼 씁니다.']],
 example:'보충 예시 · Hadoop K-means 한 번의 반복',
 steps:['centroids_0.txt(초기 중심점 2개)를 -files로 작업에 함께 보냅니다.','Mapper가 각 점에 가장 가까운 중심점 ID와 “x,y,1”을 출력합니다.','Reducer가 ID별로 x·y 합과 개수를 모아 평균 좌표(새 중심점)를 출력합니다.','getmerge로 결과를 합쳐 centroids_1.txt로 HDFS에 올리고, 다음 반복을 시작합니다.'],
 result:'Hadoop 방식은 반복마다 작업을 새로 제출하고 HDFS를 거칩니다. 자료의 Spark 측정은 fit 구간만 재므로, 두 시간을 비교할 때는 측정 범위가 다르다는 점을 함께 말해야 합니다.',
 lines:['이번 반복의 출력 폴더가 남아 있으면 지웁니다. 폴더가 없어 실패해도 스크립트가 멈추지 않게 합니다.','Hadoop Streaming 작업을 시작합니다.','Mapper·Reducer와 HDFS의 현재 중심점 파일을 centroids.txt라는 이름으로 함께 보냅니다.','입력 데이터 경로와 이번 반복의 출력 폴더를 지정합니다.','Mapper와 Reducer 실행 명령입니다.','Reducer 결과 part 파일들을 로컬 임시 파일 하나로 합칩니다.','합친 파일을 다음 반복용 중심점 파일로 HDFS에 올립니다.','Hadoop K-means 스크립트 전체 실행 시간을 잽니다.','Spark 마스터(7077)에 비교 프로그램을 제출합니다.']}
});
for(const t of C.weeks.at(-1).topics){const l=window.BEGINNER_LESSONS[t.id];t.professorNotes=t.professorNotes||[];t.beginnerText=[l.intro,l.terms.flat().join(' '),l.example,...l.steps,l.result,...(l.lines||[])].join(' ');}

const Q=(id,topic,difficulty,prompt,opts,answer,explanation,refs)=>({id,week:U,topic,difficulty,prompt,options:opts.map(([text,reason],i)=>({text,reason,correct:i===answer})),answer,explanation,refs});
C.questions.push(
Q('f8-p01','u8-roles','기초','하둡설치.pdf의 3노드 Windows 실습에서 hdfs1 컨테이너가 실행하는 데몬 조합으로 옳은 것은?',[
 ['DataNode, SecondaryNameNode, NodeManager','hdfs2의 조합입니다.'],
 ['NameNode, DataNode, ResourceManager, NodeManager, HistoryServer','정답. hdfs1은 제어 서비스와 DataNode를 함께 실행합니다.'],
 ['DataNode, NodeManager','hdfs3의 조합입니다.'],
 ['NameNode, ResourceManager만','hdfs1도 DataNode와 NodeManager를 실행합니다.'],
 ['spark-master, spark-worker','Spark 컨테이너는 12-1 실습의 구성입니다.']],1,
 'hinst p3 표와 p34 그림 1, start-windows-node.sh(p14–15)에 따르면 hdfs1은 NameNode·DataNode·ResourceManager·NodeManager·HistoryServer를 실행합니다.',[R('hinst',[3,14,15,34])]),
Q('f8-p02','u8-config','적용','9-2 실습의 python-client 컨테이너에서 hdfs dfs -ls /user/hadoop처럼 주소 없이 명령을 실행했는데 namenode:9000으로 접속했다. 이 동작을 정한 설정은?',[
 ['hdfs-site.xml의 dfs.replication','복제 수 설정입니다.'],
 ['yarn-site.xml의 yarn.resourcemanager.hostname','YARN ResourceManager 위치입니다.'],
 ['mapred-site.xml의 mapreduce.framework.name','MapReduce 실행 프레임워크(yarn) 설정입니다.'],
 ['core-site.xml의 fs.defaultFS','정답. 기본 파일시스템을 hdfs://namenode:9000으로 정합니다.'],
 ['hdfs-site.xml의 dfs.namenode.http-address','NameNode 웹 UI 주소(9870)입니다.']],3,
 'w9b p8의 core-site.xml은 fs.defaultFS=hdfs://namenode:9000입니다. 경로에 스킴·주소가 없으면 이 기본 파일시스템을 사용합니다.',[R('w9b',[8])]),
Q('f8-p03','u8-boot','심화','하둡설치 클러스터를 운영하던 학생이 WordCount 결과가 이상하다며 format-namenode.sh를 다시 실행하려 했다. 자료를 근거로 가장 알맞은 판단은?',[
 ['재포맷은 기존 HDFS 데이터와 메타데이터를 어긋나게 해 데이터 손실 위험이 있고, 스크립트도 기존 current가 있으면 포맷을 거부한다','정답. hinst p15·p22의 내용입니다.'],
 ['포맷하면 Mapper 코드가 초기화되어 결과가 바로 고쳐진다','포맷은 NameNode 메타데이터 작업으로 코드와 무관합니다.'],
 ['포맷은 매번 up -d 전에 해야 하므로 문제없다','재시작은 up -d만 실행합니다.'],
 ['포맷 대신 down --volumes를 실행하면 안전하다','down --volumes는 데이터와 SSH 키를 지워 더 위험합니다.'],
 ['포맷하면 복제 계수가 1로 바뀌어 결과가 정확해진다','복제 계수는 hdfs-site.xml 설정이며 결과 정확성과 무관합니다.']],0,
 'format-namenode.sh는 /data/hdfs/name/current가 있으면 “formatting refused”로 종료하고(hinst p15), 자료는 재포맷 시 기존 HDFS 데이터와 메타데이터가 맞지 않아 손실될 수 있다고 경고합니다(p22). 결과 이상은 입력·Mapper를 먼저 확인합니다(p26).',[R('hinst',[15,22,26])]),
Q('f8-p04','u8-verify','적용','하둡설치 검증 스크립트에서 [[ "$(hdfs dfs -stat \'%r\' "$input/input.txt")" == 3 ]] 줄이 확인하는 것은?',[
 ['입력 파일의 줄 수가 3인지','줄 수가 아니라 복제 수를 출력합니다.'],
 ['DataNode 웹 UI가 3개 열렸는지','웹 응답은 curl로 따로 검사합니다.'],
 ['WordCount 결과가 3행인지','결과는 grep으로 hadoop 4, the 5를 확인합니다.'],
 ['NodeManager가 3개인지','yarn node -list의 Total Nodes로 확인합니다.'],
 ['업로드한 입력 파일의 HDFS 복제 수가 3인지','정답. %r은 복제 수를 뜻합니다.']],4,
 'verify-windows.sh는 업로드 직후 -stat %r 결과가 3인지 비교하고, 이어서 fsck로 블록 위치를 출력합니다(hinst p17). dfs.replication=3 설정(p11)이 실제로 적용됐는지 보는 단계입니다.',[R('hinst',[11,17])]),
Q('f8-p05','u8-hdfs','적용','HDFS의 /user/hadoop/output/part-00000을 컨테이너의 현재 로컬 폴더로 내려받는 명령은?',[
 ['hdfs dfs -put /user/hadoop/output/part-00000 .','-put은 로컬에서 HDFS로 올리는 방향입니다.'],
 ['hdfs dfs -cat /user/hadoop/output/part-00000 .','-cat은 내용을 화면에 출력할 뿐 파일을 만들지 않습니다.'],
 ['hdfs dfs -get /user/hadoop/output/part-00000 .','정답. HDFS → 로컬 다운로드입니다.'],
 ['docker cp /user/hadoop/output/part-00000 .','docker cp는 HDFS 경로를 알지 못합니다.'],
 ['hdfs dfs -cp /user/hadoop/output/part-00000 .','-cp는 HDFS 내부 복사입니다.']],2,
 'w9b p18 HDFS 명령어 표: -get &lt;HDFS경로&gt; &lt;로컬경로&gt;, 예시 hdfs dfs -get /user/hadoop/output/part-00000 .',[R('w9b',[18,19])]),
Q('f8-p06','u8-streaming','심화',"printf 'apple banana apple\\nbanana cherry\\napple cherry banana\\n' | python3 wordcount_mapper.py | sort | python3 reducer.py 의 출력은?",[
 ['apple 3, banana 3, cherry 2 (각 행은 단어와 숫자를 탭으로 구분)','정답. 정렬 후 같은 단어가 연속되어 합산됩니다.'],
 ['apple 1, banana 1, cherry 1','Reducer가 1을 합산하므로 출현 수가 나옵니다.'],
 ['apple 1이 3행, banana 1이 3행, cherry 1이 2행','Reducer를 거치기 전 Mapper·sort 단계의 모습입니다.'],
 ['8 한 행','단어별이 아니라 전체 합을 내는 코드가 아닙니다.'],
 ['apple 3, banana 2, cherry 3','banana는 3회, cherry는 2회입니다.']],0,
 'hinst p26–27의 과일 예제: Map이 (단어,1)을 8개 내고, sort가 같은 단어를 연속 배치하며, reducer.py가 합산해 apple 3, banana 3, cherry 2를 출력합니다.',[R('hinst',[26,27])]),
Q('f8-p07','u8-streaming','적용','9-2 실습에서 100.csv를 처리하려고 Streaming 명령에 -input /user/hadoop/input/100.csv -output /user/hadoop/input 을 주었다. 결과로 가장 알맞은 것은?',[
 ['정상 실행되고 결과가 input 폴더에 추가된다','출력 폴더는 새로 만들어져야 하므로 추가되지 않습니다.'],
 ['input 폴더가 자동으로 비워진 뒤 결과가 저장된다','하둡은 기존 출력 폴더를 지우지 않습니다.'],
 ['Mapper만 실행되고 Reducer는 생략된다','출력 경로 문제와 Reducer 실행은 무관합니다.'],
 ['출력 폴더가 이미 존재하므로 오류가 난다. 새 output 폴더(예: /user/hadoop/output-100-1)를 지정해야 한다','정답. w9b p17의 주의 사항입니다.'],
 ['결과가 로컬 /home/hadoop에 저장된다','-output은 HDFS 경로입니다.']],3,
 'w9b p17: output 폴더가 존재할 경우 오류가 발생하므로 신규 output 폴더를 지정해야 합니다. /user/hadoop/input은 이미 업로드 때 만든 폴더입니다(p12, p17).',[R('w9b',[12,17])]),
Q('f8-p08','u8-perf','심화','12-1 실습 Hadoop K-means의 Mapper가 값으로 “x,y,1”을 출력하는 이유로 가장 알맞은 것은?',[
 ['Spark에 넘길 형식을 맞추기 위해','Spark K-means는 HDFS 원본 data.txt를 직접 읽습니다.'],
 ['Reducer가 중심점 ID별 x·y 합과 점 개수를 모아 평균(새 중심점)을 계산하기 위해','정답. 마지막 1이 개수로 누적됩니다.'],
 ['K값이 1임을 표시하기 위해','K는 스크립트 설정 K=2입니다.'],
 ['반복 횟수를 세기 위해','반복은 셸 스크립트의 i 변수로 셉니다.'],
 ['점이 Pass 라벨인지 표시하기 위해','Mapper는 Pass/Fail 라벨을 무시합니다.']],1,
 'mapper는 가장 가까운 중심점 ID와 “x,y,1”을 출력하고(w12 p17), reducer는 같은 ID의 sum_x·sum_y·point_count를 누적한 뒤 평균을 “id 탭 x,y”로 출력해 다음 반복의 중심점 파일이 되게 합니다(p18–19).',[R('w12',[17,18,19])])
);
C.practiceIds.push('f8-p01','f8-p02','f8-p03','f8-p04','f8-p05','f8-p06','f8-p07','f8-p08');

C.examSets.push({id:`week-${U}`,title:'실습 모의고사',subtitle:'Hadoop·Spark 설치, 설정, 검증, HDFS 명령, Streaming WordCount, 성능 비교 · 예상 문제 30문항',ids:[]});
const add=(topic,source,pages,rows)=>window.addMockQuestions(`week-${U}`,U,topic,source,pages,rows);
add('u8-roles','w9b',[3,4,5,6,7],`
9-2 실습 docker-compose.yml에서 같은 이미지로 만든 컨테이너들이 서로 다른 데몬을 실행하게 만드는 설정은?|environment의 HADOOP_NODE_TYPE 값|container_name의 철자~이름은 식별용이며 bootstrap.sh는 HADOOP_NODE_TYPE을 읽는다|ports에 적은 포트 번호~포트 게시는 외부 접속용이고 역할을 정하지 않는다|volumes의 볼륨 이름~볼륨은 데이터 보존 위치일 뿐 실행할 데몬과 무관하다|Dockerfile의 FROM 줄~모든 하둡 서비스가 build: . 로 같은 이미지를 쓴다|bootstrap.sh가 NODE_TYPE에 HADOOP_NODE_TYPE 값을 담아 namenode·datanode 등 분기를 실행한다(w9b p4–7).
9-2 실습 bootstrap.sh 마지막 줄 tail -f /dev/null의 목적은?|데몬을 백그라운드로 띄운 뒤 컨테이너가 종료되지 않도록 붙잡아 둔다|로그를 실시간으로 HDFS에 업로드한다~/dev/null은 빈 장치이며 업로드 기능이 없다|NameNode 포맷이 끝날 때까지 기다린다~포맷은 앞의 namenode 분기에서 이미 처리된다|컨테이너 메모리를 비운다~출력을 계속 기다리는 명령일 뿐 메모리 정리와 무관하다|SSH 서비스를 시작한다~SSH는 첫 부분의 service ssh start가 담당한다|--daemon start는 백그라운드 실행이라 스크립트가 끝나면 컨테이너도 끝난다. 자료 주석도 “컨테이너가 종료되지 않도록 유지”다(w9b p7).
9-2 실습에서 끝난 MapReduce 작업 기록을 19888 포트 웹으로 보여 주는 컨테이너가 실행하는 명령은?|mapred --daemon start historyserver|yarn --daemon start nodemanager~NodeManager는 노드별 작업 실행을 맡는다|hdfs --daemon start datanode~DataNode는 HDFS 블록 저장을 맡는다|yarn --daemon start resourcemanager~ResourceManager의 웹은 8088이다|hdfs namenode -format~포맷은 NameNode 최초 1회 초기화 명령이다|historyserver 컨테이너는 19888을 게시하고 mapred 명령으로 HistoryServer를 띄운다(w9b p5–7).
`);
add('u8-roles','hinst',[3,11,15],`
하둡설치.pdf 3노드 구성에서 SecondaryNameNode가 실행되는 컨테이너는?|hdfs2|hdfs1~hdfs1은 NameNode·DataNode·ResourceManager·NodeManager·HistoryServer를 실행한다|hdfs3~hdfs3은 DataNode와 NodeManager만 실행한다|key-init~key-init은 SSH 키를 만들고 끝나는 초기화 서비스다|세 노드 모두~시작 스크립트는 role이 hdfs2일 때만 secondarynamenode를 시작한다|hinst p3 표와 start-windows-node.sh(p15). 체크포인트 웹 주소도 hdfs2:9868이다(p11).
`);
add('u8-roles','w12',[4,5,6],`
12-1주차 compose에서 spark-worker 컨테이너가 Spark 마스터를 찾아 접속하는 방법은?|Worker 실행 command 인자로 spark://spark-master:7077을 준다|HADOOP_NODE_TYPE 환경 변수로 역할을 준다~Spark 컨테이너는 하둡 bootstrap.sh 분기를 쓰지 않는다|9870 포트로 NameNode에 등록한다~9870은 NameNode 웹 UI 포트다|8088의 YARN 화면에 등록한다~워커 command는 YARN이 아니라 spark-master 주소를 가리킨다|workspace 볼륨을 공유해 찾는다~워커 정의에는 workspace 볼륨이 없고 접속 주소는 command에 있다|spark-class org.apache.spark.deploy.worker.Worker spark://spark-master:7077 (w12 p5–6).
`);
add('u8-config','w9b',[8,9,10],`
9-2 실습 core-site.xml의 fs.defaultFS 값 hdfs://namenode:9000이 뜻하는 것은?|경로에 주소를 생략했을 때 기본으로 접속할 HDFS(NameNode) 주소|NameNode 웹 UI 주소~웹 UI는 dfs.namenode.http-address의 9870이다|DataNode 블록 저장 폴더~블록 저장 경로는 dfs.datanode.data.dir이다|YARN ResourceManager 주소~RM 위치는 yarn-site의 yarn.resourcemanager.hostname이다|HistoryServer 주소~HistoryServer는 19888 포트로 따로 게시된다|그래서 hdfs dfs -ls /user/hadoop처럼 스킴 없이 써도 namenode:9000으로 접속한다(w9b p8).
9-2 실습 mapred-site.xml의 mapreduce.framework.name=yarn 설정의 의미는?|MapReduce 작업을 YARN의 자원 관리 위에서 실행한다|MapReduce 결과를 yarn이라는 폴더에 저장한다~결과 위치는 -output으로 준 HDFS 경로다|YARN을 끄고 MapReduce만 실행한다~반대로 MapReduce가 YARN에 작업을 제출한다|Mapper를 자바로만 작성하게 한다~Streaming으로 Python Mapper를 쓸 수 있다|NodeManager 수를 정한다~NodeManager 수는 compose의 컨테이너 수로 정해진다|w9b p9. 같은 파일에 HADOOP_MAPRED_HOME=/opt/hadoop 실행 환경도 들어 있다.
9-2 hdfs-site.xml에서 NameNode 메타데이터 저장 경로를 정하는 속성은?|dfs.namenode.name.dir|dfs.datanode.data.dir~DataNode 블록 저장 경로다|fs.defaultFS~기본 파일시스템 주소이며 core-site.xml에 있다|dfs.namenode.http-address~NameNode 웹 UI 주소다|dfs.replication~블록 복제 수다|값은 file:/hadoop-data/dfs/namenode이고 compose의 namenode-data 볼륨이 이 경로에 연결된다(w9b p4, p8).
`);
add('u8-config','hinst',[11,12],`
9-2와 하둡설치 자료의 yarn-site.xml이 공통으로 yarn.nodemanager.aux-services에 넣은 값은?|mapreduce_shuffle|mapreduce_sort~자료에 없는 값이다|yarn_shuffle~자료에 없는 값이다|spark_shuffle~두 자료의 yarn-site에는 Spark 설정이 없다|hdfs_replication~복제는 hdfs-site.xml의 dfs.replication이 정한다|두 자료 모두 mapreduce_shuffle이다(hinst p11, w9b p10). 보충 설명: NodeManager가 Map 출력을 Reduce 쪽에 넘기는 셔플 보조 서비스다.
`);
add('u8-boot','hinst',[14,15,18,19,20,21,22],`
하둡설치 자료가 NameNode 포맷을 처음 클러스터를 만들 때 한 번만 하라고 강조하는 이유는?|다시 포맷하면 기존 HDFS 데이터와 메타데이터가 맞지 않아 데이터가 손실될 수 있어서|포맷하면 Docker 이미지가 지워져서~포맷은 이미지가 아니라 NameNode 메타데이터 디렉터리를 초기화한다|포맷하면 SSH 키가 바뀌어서~SSH 키는 key-init이 별도 볼륨에 만든다|포맷 명령이 Windows에서만 동작해서~포맷은 hdfs1 컨테이너 안에서 실행된다|포맷하면 복제 계수가 1로 바뀌어서~복제 계수는 hdfs-site.xml 설정이다|hinst p22의 주의 문구. format-namenode.sh도 기존 current가 있으면 포맷을 거부한다(p15).
하둡설치 자료 6절의 첫 실행 순서로 옳은 것은?|config 검사, build, up key-init, NameNode 포맷, up -d, ps|up -d, build, 포맷, key-init~컨테이너 기동 전에 이미지·키·포맷이 준비되어야 한다|포맷, build, up -d, key-init~포맷 스크립트도 이미지 안에 있으므로 빌드가 먼저다|build, up -d, 포맷, key-init~hdfs1 시작 스크립트는 포맷 흔적이 없으면 종료한다|key-init, up -d, build, 포맷~빌드 전에는 실행할 이미지가 없다|hinst p18–22의 순서다. 각 단계 완료를 확인한 뒤 다음으로 넘어간다.
이미 만든 하둡설치 클러스터를 PC 재부팅 후 다시 시작할 때 자료가 지시하는 것은?|compose 파일을 지정한 docker compose up -d만 실행한다|up -d 후 NameNode를 다시 포맷한다~재포맷은 데이터 손실 위험이 있다|docker compose down --volumes 후 처음부터 설치한다~볼륨의 데이터와 SSH 키가 삭제된다|up key-init부터 다시 실행한다~키 초기화는 처음 실행할 때 수행한다|format-namenode.sh만 실행한다~기존 메타데이터가 있으면 포맷이 거부되고 노드도 시작되지 않는다|hinst p22: 이후 다시 시작할 때는 5단계의 up -d만 실행한다.
hdfs1 시작 스크립트가 “Format NameNode once before docker compose up -d.”를 출력하고 종료했다. 원인은?|/data/hdfs/name/current/VERSION 파일이 없어 NameNode 포맷이 아직 안 됐다|DataNode가 3개보다 적다~그 검사는 검증 스크립트의 Live datanodes 확인이다|SSH 공개키가 등록되지 않았다~그 경우 SSH keys not initialized로 종료한다|YARN 8088 포트가 사용 중이다~포트 충돌 메시지가 아니다|hdfs2에서 실행했다~VERSION 검사는 hdfs1 분기에서만 한다|start-windows-node.sh(hinst p14). 최초 설치라면 4단계 포맷을 먼저 실행한다(p20).
`);
add('u8-verify','w9b',[3,4,5,10,11],`
9-2 실습에서 datanode1 컨테이너 안의 자바 데몬을 확인하는 명령은?|docker exec -it datanode1 bash -lc "jps"|hdfs dfs -ls datanode1~HDFS 경로 목록 명령이며 데몬 확인이 아니다|docker cp datanode1 jps~docker cp는 파일 복사 명령이다|docker compose build datanode1~이미지를 만드는 명령이다|curl localhost:9870/jps~웹 UI에 그런 확인 경로는 없다|jps는 실행 중인 자바 프로세스(데몬) 이름을 보여 준다(w9b p10–11).
9-2 실습에서 브라우저로 NameNode 상태와 YARN 상태를 볼 주소의 짝은?|http://localhost:9870 과 http://localhost:8088|localhost:9000 과 localhost:8088~9000은 HDFS RPC 포트로 웹 화면이 아니다|localhost:9870 과 localhost:19888~19888은 MapReduce HistoryServer다|localhost:7077 과 localhost:8080~12-1 실습 Spark 마스터 쪽 포트다|localhost:19864 과 localhost:9000~19864는 datanode1 웹, 9000은 HDFS RPC다|w9b p3–5의 게시 포트와 p11의 웹 인터페이스 안내.
`);
add('u8-verify','hinst',[8,16,17,30],`
하둡설치 검증 스크립트 verify-windows.sh가 PASS를 출력하기 전에 하는 일이 아닌 것은?|NameNode를 다시 포맷해 메타데이터를 새로 만든다|세 노드에 SSH 공개키로 접속해 본다~ssh -p 2222로 hdfs1~3 접속을 확인한다|Live datanodes (3)을 확인한다~dfsadmin -report 결과로 확인한다|입력 파일 복제 수가 3인지 확인한다~-stat %r 결과를 3과 비교한다|WordCount 결과의 hadoop 4와 the 5를 확인한다~grep으로 두 행을 확인한다|검증 스크립트는 포맷을 하지 않는다(hinst p16–17, p30).
하둡설치 실습에서 Windows 브라우저로 YARN ResourceManager 화면을 여는 주소는?|http://localhost:18087|http://localhost:8088~8088은 컨테이너 내부 포트이며 호스트에는 18087로 게시된다|http://localhost:9870~NameNode 화면이다|http://localhost:19888~MapReduce JobHistory 화면이다|http://localhost:9000~하둡설치의 HDFS 주소는 8020이며 9000은 9-2 실습 값이다|compose의 127.0.0.1:18087:8088 게시(hinst p8)와 p30 웹 주소 표.
`);
add('u8-verify','hinst',[33],`
NameNode 화면에서 WordCount 결과의 Download를 눌렀더니 “hdfs2의 DNS 주소를 찾을 수 없습니다”가 떴다. 자료가 안내한 판단은?|결과가 없는 것이 아니라 브라우저가 hdfs2 이름을 해석하지 못한 것이므로 hosts 파일에 127.0.0.1 hdfs1 hdfs2 hdfs3을 추가한다|결과가 생성되지 않았으므로 작업을 다시 제출한다~결과 파일은 있고 이름 해석 문제다|NameNode를 다시 포맷한다~자료가 이 문제로 포맷하지 말라고 한다|Docker 이미지를 다시 빌드한다~자료가 재빌드하지 말라고 한다|복제 계수를 1로 낮춘다~복제와 무관한 DNS 문제다|hinst p33. 내용만 확인하려면 hdfs1에서 hdfs dfs -cat으로 읽는다.
`);
add('u8-hdfs','w9b',[12,17,18,19],`
PC에 있는 100.csv를 HDFS의 /user/hadoop/input/에 넣는 9-2 실습의 흐름으로 알맞은 것은?|docker cp로 컨테이너에 복사한 뒤 컨테이너 안에서 hdfs dfs -put으로 업로드한다|hdfs dfs -get으로 바로 HDFS에 올린다~-get은 HDFS에서 로컬로 내려받는 명령이다|docker cp 한 번으로 HDFS까지 저장된다~docker cp는 컨테이너 파일시스템까지만 복사한다|hdfs dfs -cat으로 파일을 쓴다~-cat은 내용을 화면에 출력한다|hdfs dfs -mv로 PC에서 옮긴다~-mv는 HDFS 내부의 이동·이름 변경이다|w9b p12의 docker cp와 p17의 hdfs dfs -put 100.csv /user/hadoop/input/.
hdfs dfs -mkdir -p /user/hadoop/input 에서 -p 옵션의 역할은?|상위 디렉터리가 없으면 함께 만든다|권한을 모두에게 연다~권한 변경은 -chmod다|같은 이름 폴더가 있으면 비운다~그런 기능이 없다|모든 DataNode에 폴더를 복제한다~복제 옵션이 아니다|결과를 페이지 단위로 보여 준다~출력 형식 옵션이 아니다|w9b p18 표: -p 옵션을 쓰면 상위 디렉터리도 만든다.
내용이 들어 있는 HDFS 디렉터리 /user/hadoop/old_dir을 통째로 지우는 명령은?|hdfs dfs -rm -r /user/hadoop/old_dir|hdfs dfs -rm /user/hadoop/old_dir~-rm은 파일 또는 비어 있는 디렉터리만 지운다|hdfs dfs -du -s -h /user/hadoop/old_dir~전체 크기를 보는 명령이다|hdfs dfs -mv /user/hadoop/old_dir /user/hadoop/new_dir~이동·이름 변경일 뿐 삭제가 아니다|hdfs dfs -chown user:group /user/hadoop/old_dir~소유자 변경 명령이다|w9b p18–19 표의 -rm과 -rm -r 비교.
`);
add('u8-streaming','w9b',[14,17],`
9-2 Streaming 명령의 -files mapper.py,reducer.py 옵션의 역할은?|Mapper·Reducer 스크립트를 작업과 함께 보내 작업이 실행되는 곳에서 쓸 수 있게 한다|HDFS 입력 파일을 지정한다~입력은 -input으로 지정한다|결과를 로컬 파일로 저장한다~결과는 -output의 HDFS 디렉터리에 저장된다|파이썬 버전을 지정한다~버전은 -mapper·-reducer 명령의 python3로 드러난다|작업 이름을 정한다~작업 이름은 -D mapreduce.job.name이다|w9b p14. 보충 설명: 실행 노드에 스크립트가 없으면 -mapper 명령을 실행할 수 없다.
같은 Streaming 명령을 -output /user/hadoop/output-100-1 그대로 한 번 더 실행하면?|출력 폴더가 이미 있어 오류가 나므로 새 output 폴더를 지정하거나 -rm -r로 지운 뒤 실행한다|기존 결과 뒤에 이어서 기록된다~하둡은 기존 출력 폴더에 이어 쓰지 않는다|기존 결과를 자동으로 덮어쓴다~자동 덮어쓰기가 아니라 오류가 난다|part-00001 파일이 추가된다~새 파일을 추가하지 않는다|입력 파일이 삭제된다~입력 경로는 영향을 받지 않는다|w9b p17–18: output 폴더가 존재하면 오류가 나므로 신규 폴더를 지정하고, 필요하면 hdfs dfs -rm -r로 지운다.
`);
add('u8-streaming','hinst',[24,26,27,28,29,30],`
하둡설치 로컬 시험 명령에서 mapper와 reducer 사이에 sort가 꼭 필요한 이유는?|reducer.py가 같은 단어가 연속으로 들어온다고 가정하고 단어가 바뀔 때 합계를 출력하기 때문|sort가 대문자를 소문자로 바꾸기 때문~소문자 변환은 wordcount_mapper.py가 한다|sort가 결과를 HDFS에 저장하기 때문~로컬 파이프라인이며 HDFS를 쓰지 않는다|sort가 단어 수를 미리 합산하기 때문~sort는 정렬만 한다|sort가 YARN에 작업을 제출하기 때문~이 시험은 YARN에 제출하지 않는다|hinst p27, p29. 실제 하둡 작업에서는 프레임워크가 Shuffle·Sort를 수행한다.
ten-sentences.txt에 공백 분리만 하는 기본 mapper.py를 쓰면 원문의 대문자 단어 Hadoop은 어떻게 집계되나?|소문자로 바뀌지 않아 Hadoop이라는 별도 키로 집계된다|소문자 hadoop으로 합쳐진다~소문자 변환은 정규화 Mapper(wordcount_mapper.py)에서만 한다|집계에서 빠진다~공백 분리는 단어를 버리지 않는다|형식 오류로 작업이 중단된다~탭 구분 출력 형식은 정상이다|Hadoop과 hadoop으로 절반씩 나뉜다~원문의 Hadoop은 모두 대문자로 시작한다|hinst p28: 기본 mapper.py는 대소문자와 문장부호를 보존하므로 Hadoop과 hadoop이 다른 단어로 집계될 수 있다.
하둡설치 자료가 로컬 Python 파이프라인 시험과 verify-windows.sh 실행을 구분하라고 한 이유는?|로컬 파이프라인은 한 컨테이너 안의 순차 실행이고, 검증 스크립트는 HDFS·YARN 분산 MapReduce까지 실행하기 때문|두 명령의 집계값이 항상 다르기 때문~같은 입력·코드면 둘 다 hadoop 4, the 5다|로컬 시험은 root 계정으로만 가능하기 때문~runuser -u hadoop으로 hadoop 계정이 실행한다|검증 스크립트는 Mapper를 쓰지 않기 때문~wordcount_mapper.py를 -files로 보낸다|로컬 시험이 NameNode를 포맷하기 때문~어떤 시험도 포맷하지 않는다|hinst p24, p26, p30.
`);
add('u8-perf','w12',[13,14,15],`
12-1 run_kmeans.sh가 반복마다 hdfs dfs -rm -r로 CURRENT_OUTPUT_DIR을 먼저 지우는 이유는?|Streaming 작업의 -output 디렉터리가 이미 있으면 작업이 실패하기 때문|중심점 파일을 초기화하려고~중심점은 centroids 디렉터리에 따로 저장된다|입력 데이터를 지우려고~입력은 /kmeans_mr/data에 그대로 둔다|Spark가 같은 경로에 결과를 쓰기 때문~Spark 비교 코드는 data.txt만 읽는다|NameNode 메타데이터를 정리하려고~출력 폴더 삭제는 일반 HDFS 파일 작업이다|w12 p14 주석: 이전 출력 디렉터리가 있다면 삭제. 출력 폴더 규칙은 9-2 p17과 같다.
12-1 Hadoop K-means에서 한 반복의 Reducer 결과가 다음 반복에 쓰이는 방식은?|part 파일들을 getmerge로 로컬에 합친 뒤 다음 번호의 centroids 파일로 HDFS에 put한다|Reducer가 결과를 Spark 마스터로 바로 보낸다~Hadoop 스크립트는 Spark를 쓰지 않는다|Mapper 출력이 그대로 다음 반복 입력이 된다~다음 반복 입력 데이터는 같은 data.txt다|NameNode가 자동으로 중심점을 갱신한다~갱신은 셸 스크립트가 명령으로 한다|중심점을 바꾸지 않고 같은 값으로 반복한다~매 반복 새 중심점 파일을 만든다|w12 p14–15: getmerge로 temp_centroids.txt를 만들고 centroids_(i+1).txt로 put한다.
`);
add('u8-perf','w12',[21,22,23,24],`
12-1 compare_kmeans.py의 Spark 시간과 Hadoop 시간 비교에 대한 해석으로 옳은 것은?|Spark는 kmeans.fit 구간만 재고 Hadoop 173.0초는 이전 스크립트 전체 실행을 수동 입력한 값이라 측정 조건이 같지 않다|두 값 모두 같은 스크립트에서 자동으로 측정된다~Hadoop 값은 HADOOP_MR_TIME_SECONDS에 수동 입력한다|Spark 시간에 HDFS 업로드 시간이 포함된다~start_time과 end_time 사이에는 fit만 있다|Hadoop 시간은 반복 1회의 시간이다~time ./run_kmeans.sh로 최대 10회 반복 전체를 잰다|두 플랫폼 모두 K=2로 학습했다~compare_kmeans.py는 K_CLUSTERS=10이다|w12 p21–24. 시간 차이를 일반화하기 전에 측정 범위와 K값을 확인한다.
`);
add('u8-perf','hinst',[36,44],`
하둡설치 성능 실험에서 입력이 작을 때 WordCount 시간이 입력 크기만큼 줄지 않는 이유로 자료가 든 것은?|작업 시작과 YARN 컨테이너 기동 같은 고정 비용 비중이 크기 때문|HDFS가 작은 파일을 압축하지 못하기 때문~자료에 없는 설명이다|작은 파일은 복제 계수가 자동으로 1이 되기 때문~복제 계수는 설정값 3 그대로다|Python이 작은 파일을 읽지 못하기 때문~작은 입력도 정상 처리된다|DataNode가 하나만 켜지기 때문~노드 수는 입력 크기와 무관하다|hinst p44. 또 한 PC의 컨테이너 3개 실험은 실제 3대 서버의 선형 확장성을 입증하지 않는다(p36).
`);

const addF=(topic,source,pages,rows)=>window.addMockQuestions('final-comprehensive',U,topic,source,pages,rows);
addF('u8-perf','hinst',[44],`
하둡설치 실험에서 열 문장을 반복해 100,000줄 입력을 만들고 정규화 WordCount를 실행하면 the의 집계값은?|50000|40000~줄 수 × 4 ÷ 10은 hadoop의 집계값이다|5~열 문장 한 묶음일 때의 값이다|100000~the는 열 문장에 5번 나온다|500000~줄 수 × 5가 아니라 줄 수 × 5 ÷ 10이다|hinst p44: 줄 수가 10의 배수이면 the는 줄 수 × 5 ÷ 10이다.
`);
addF('u8-roles','hinst',[3,34],`
하둡설치 3노드 실습에서 복제 계수를 3으로 설정했어도 견디지 못하는 장애는?|세 컨테이너가 함께 돌아가는 Windows PC 자체의 장애|DataNode 컨테이너 하나의 블록 손실~다른 컨테이너의 사본이 남도록 복제한다|같은 블록 사본 한 개의 손상~복제 계수 3은 사본 여러 개를 두는 설정이다|한 컨테이너의 DataNode 웹 화면 오류~웹 화면 오류는 저장 데이터 손실이 아니다|브라우저의 hdfs2 이름 해석 실패~hosts 설정 문제로 데이터와 무관하다|hinst p3, p34: 모두 한 PC에 있으므로 호스트 장애까지 견디는 구성은 아니다.
`);
addF('u8-config','hinst',[10,13],`
하둡설치 자료에서 하둡 스크립트가 노드 간 SSH 접속에 2222 포트를 쓰도록 맞춘 설정의 짝은?|sshd-lab.conf의 Port 2222와 hadoop-env.sh의 HADOOP_SSH_OPTS="-p 2222"|core-site.xml의 fs.defaultFS와 workers 파일~HDFS 주소와 노드 목록이다|yarn-site.xml의 8032와 mapred-site.xml의 10020~ResourceManager와 JobHistory 주소다|compose의 18087과 19888~웹 화면 게시 포트다|hdfs-site.xml의 9868과 9870~SecondaryNameNode와 NameNode 웹 주소다|hinst p10의 sshd-lab.conf와 p13의 hadoop-env.sh.
`);
addF('u8-config','w12',[9,10],`
12-1 실습 spark-defaults.conf의 spark.hadoop.fs.defaultFS hdfs://namenode:9000 설정이 하는 일은?|Spark 작업이 기본으로 쓸 파일시스템을 하둡 클러스터의 namenode:9000 HDFS로 지정한다|Spark 마스터 주소를 지정한다~마스터 주소는 spark://spark-master:7077이다|이벤트 로그를 끈다~같은 파일의 spark.eventLog.enabled는 true다|워커 수를 3개로 정한다~워커 수는 compose 서비스 수로 정해진다|Python 실행 파일을 지정한다~PYSPARK_PYTHON=python3은 spark-env.sh에 있다|w12 p10. 이벤트 로그 경로도 hdfs:///spark-events로 HDFS에 둔다.
`);
addF('u8-perf','w12',[12],`
12-1 실습에서 python-client에 pip3 install pyspark==3.5.3을 실행하는 이유로 자료가 든 것은?|클러스터 Spark 이미지(3.5.3)와 같은 버전의 PySpark를 쓰기 위해|최신 PySpark가 Python을 지원하지 않아서~자료에 없는 설명이다|spark-submit을 지우기 위해~설치 후 spark-submit --version으로 확인한다|numpy를 대신하기 위해~numpy는 5단계에서 따로 설치한다|jps 명령을 쓰기 위해~jps는 자바 도구다|w12 p12: 클러스터 버전과 동일한 PySpark를 설치한다. compose의 Spark 이미지는 apache/spark:3.5.3이다(p4).
`);
addF('u8-perf','w12',[12],`
python-client에서 pip로 PySpark를 설치한 뒤 spark-submit 명령을 찾지 못할 때 12-1 자료의 해결 방법은?|.bashrc에 export PATH=$HOME/.local/bin:$PATH를 추가하고 source ~/.bashrc로 적용한다|NameNode를 다시 포맷한다~HDFS 메타데이터와 무관한 PATH 문제다|spark-master 컨테이너를 삭제한다~클라이언트의 실행 경로 문제다|hdfs dfs -put으로 spark-submit을 올린다~HDFS에 올려도 셸 명령 경로가 되지 않는다|pip3 install --upgrade pip만 다시 실행한다~pip 업그레이드는 PATH를 바꾸지 않는다|w12 p12 3단계: pip가 설치한 실행 파일 경로 ~/.local/bin을 PATH에 등록한다.
`);
addF('u8-boot','hinst',[4,5],`
하둡설치 사전 준비에서 docker version 결과에 Client만 나오고 Server 대신 HTTP 500 오류가 보였다. 자료의 판단은?|엔진이 준비되지 않은 상태이므로 하둡 이미지 빌드를 시작하지 않고 Docker Desktop 상태부터 확인한다|compose config --quiet가 통과하면 진행해도 된다~구문 검사 성공은 엔진 정상 작동의 증거가 아니다|Reset to factory defaults를 바로 실행한다~자료가 임의로 실행하지 말라고 한다|NameNode를 먼저 포맷한다~엔진이 없으면 컨테이너도 실행할 수 없다|정상 상태이므로 build를 진행한다~Server 정보가 함께 나와야 정상이다|hinst p4–5.
`);
addF('u8-config','w9b',[8],`
9-2 실습 hdfs-site.xml에서 dfs.permissions.enabled를 false로 둔 설정의 효과로 가장 알맞은 것은?|실습 편의를 위해 HDFS 파일 권한 검사를 끈다|블록 복제를 끈다~복제 수는 dfs.replication=3이다|NameNode 웹 UI를 끈다~웹 주소는 dfs.namenode.http-address 0.0.0.0:9870으로 켜 둔다|DataNode 저장 경로를 비활성화한다~저장 경로는 dfs.datanode.data.dir이다|YARN 작업 제출을 막는다~YARN 설정이 아니라 HDFS 설정이다|w9b p8. 보충 설명: 권한 검사를 끄면 사용자 계정이 달라도 HDFS 쓰기 권한 오류를 피할 수 있다.
`);

window.EXTRA_VISUALS[U]=(refs,K)=>
 K.figure('설치에서 검증까지 한 줄로 보기',K.flow([['엔진 확인','docker version에 Client·Server 모두 표시'],['구성 검사·빌드','config --quiet → build (conf를 이미지에 COPY)'],['키·포맷(최초 1회)','up key-init → NameNode 포맷 1회'],['기동','up -d → ps (재시작은 up -d만)'],['데몬·상태 확인','jps · dfsadmin -report · yarn node -list · 웹 UI'],['작업 검증','-put → Streaming WordCount → -cat part-00000 → hadoop 4 · the 5']]),'하둡설치 6–7절과 9-2 실습의 순서를 묶은 흐름도입니다. 포맷과 키 초기화는 처음 한 번만, up -d는 매번 실행합니다.',K.R('hinst',[4,5,18,19,20,21,22,30]),refs)+
 K.figure('하둡설치 3노드: 컨테이너별 역할',K.svg('Windows PC 한 대 위의 hdfs1, hdfs2, hdfs3 컨테이너와 각 컨테이너의 데몬 배치',
  K.box(15,20,205,40,'hdfs1 · 제어+데이터','filled')+K.box(238,20,205,40,'hdfs2 · 데이터+체크포인트')+K.box(461,20,205,40,'hdfs3 · 데이터')+
  '<text x="117" y="88" text-anchor="middle">NameNode · DataNode</text><text x="117" y="112" text-anchor="middle">ResourceManager</text><text x="117" y="136" text-anchor="middle">NodeManager · HistoryServer</text>'+
  '<text x="340" y="88" text-anchor="middle">DataNode</text><text x="340" y="112" text-anchor="middle">SecondaryNameNode</text><text x="340" y="136" text-anchor="middle">NodeManager</text>'+
  '<text x="563" y="88" text-anchor="middle">DataNode</text><text x="563" y="112" text-anchor="middle">NodeManager</text>'+
  K.arrow(190,165,290,165)+K.arrow(390,165,515,165)+
  '<text x="340" y="200" text-anchor="middle">블록 사본 3개 = 서로 다른 컨테이너 (PC 장애는 못 견딤)</text><text x="340" y="232" text-anchor="middle">웹: 9870 NameNode · 18087→8088 YARN · 19888 JobHistory</text>'),
  '하둡설치 p3 표와 p34 그림 1을 다시 그렸습니다. 9-2·12-1 실습은 같은 역할을 컨테이너마다 하나씩 나눠 두며, 12-1은 spark-master(7077)와 worker 3개를 더합니다.',K.R('hinst',[3,34]),refs)+
 K.table('명령·주소 한눈에',['목적','명령 또는 주소','기억할 점 (출처)'],[
  ['데몬 확인','docker exec -it namenode bash -lc "jps"','컨테이너별로 실제 띄운 데몬을 봄 (9-2 p10–11)'],
  ['HDFS 상태','hdfs dfsadmin -report','Live datanodes (3) (하둡설치 p16)'],
  ['복제 확인','hdfs dfs -stat %r · hdfs fsck … -files -blocks -locations','기대값 3 (하둡설치 p17)'],
  ['PC → 컨테이너','docker cp 100.csv 컨테이너:/home/hadoop/','HDFS가 아니라 컨테이너까지 (9-2 p12)'],
  ['컨테이너 → HDFS','hdfs dfs -mkdir -p … → hdfs dfs -put','-get은 반대 방향 (9-2 p12, p18)'],
  ['Streaming 실행','hadoop jar …hadoop-streaming-*.jar -files -mapper -reducer -input -output','출력 폴더는 새 이름 (9-2 p14, p17)'],
  ['결과·정리','hdfs dfs -cat …/part-00000 · hdfs dfs -rm -r 출력폴더','-rm은 빈 디렉터리까지만 (9-2 p18–19)'],
  ['Spark 제출','spark-submit --master spark://spark-master:7077 compare_kmeans.py','12-1 p22'],
  ['웹 주소(9-2)','9870 NameNode · 8088 YARN · 19888 History · 19864~19866 DataNode','HDFS RPC는 9000 (9-2 p3–5)'],
  ['웹 주소(하둡설치)','9870 · 18087→8088 · 19888 · 9864/9865/9866','HDFS RPC는 8020 (하둡설치 p8, p10, p30)']])+
 refs([R('w9b',[3,4,5,10,11,12,14,17,18,19]),R('hinst',[3,8,10,16,17,30,34]),R('w12',[4,22])]);
})();
