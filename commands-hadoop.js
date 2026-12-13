(() => {
const C=window.COURSE, R=(id,pages)=>({id,pages});
window.COMMAND_GROUPS=window.COMMAND_GROUPS||[];
const Q=(o)=>{C.questions.push({bank:'command',difficulty:'적용',...o});};
// 정답 위치를 0~4에 고르게 배치: ok=[정답,이유], no=[[오답,이유]x4]
const POS=[0,3,1,4,2];let n=0;
const M=(o)=>{const at=POS[n++%5];const options=o.no.map(([text,reason])=>({text,reason,correct:false}));options.splice(at,0,{text:o.ok[0],reason:o.ok[1],correct:true});const {ok,no,...rest}=o;return {...rest,options,answer:at};};

window.COMMAND_GROUPS.push({
 id:'hdfs', title:'HDFS 파일 명령',
 intro:'컨테이너 안의 리눅스 파일과 HDFS 안의 파일은 서로 다른 저장소입니다. 파일을 어디에서 어디로 옮기는지, 결과를 어떻게 확인하는지를 명령 단위로 정확히 구분해야 실습 문제와 시험 문제를 풀 수 있습니다.',
 cards:[
  {cmd:'hdfs dfs -mkdir -p <HDFS경로>', what:'HDFS 안에 디렉터리를 만듭니다. -p를 붙이면 없는 상위 디렉터리까지 한 번에 만듭니다.', when:'데이터를 올리기 전에 /user/hadoop/input 같은 입력 폴더를 준비할 때.', example:'docker exec -it namenode bash -lc "hdfs dfs -mkdir -p /user/hadoop/input"', caution:'앞에 hdfs dfs 없이 mkdir -p만 쓰면 컨테이너의 리눅스 폴더가 생길 뿐 HDFS에는 아무 변화가 없습니다. MapReduce 출력 폴더(-output)는 미리 만들면 안 됩니다.', refs:[R('w9b',[12,18])]},
  {cmd:'hdfs dfs -put <로컬경로> <HDFS경로>', what:'컨테이너(로컬) 파일을 HDFS로 복사(업로드)합니다. 로컬 원본은 그대로 남습니다.', when:'MapReduce 입력 데이터를 HDFS에 올릴 때.', example:'hdfs dfs -put 100.csv /user/hadoop/input/', caution:'순서는 항상 "로컬 → HDFS"입니다. 반대 방향(HDFS → 로컬)은 -get입니다. Windows PC의 파일은 먼저 docker cp로 컨테이너 안에 넣어야 -put할 수 있습니다.', refs:[R('w9b',[17,18])]},
  {cmd:'hdfs dfs -put -f <로컬경로> <HDFS경로>', what:'-put과 같지만 -f를 붙이면 HDFS에 같은 이름 파일이 이미 있어도 덮어써서 올립니다.', when:'같은 실습을 여러 번 다시 실행해도 업로드 단계에서 멈추지 않게 할 때(9-2 실습, 12-1 K-means 스크립트, ch4 블록 실험).', example:'docker exec -it namenode bash -lc "hdfs dfs -put -f /home/hadoop/input.txt /user/hadoop/input/"\nhdfs dfs -put -f ${LOCAL_DATA_FILE} ${HDFS_DATA_PATH}', caution:'-f는 "덮어쓰기"이지 폴더를 만들어 주는 옵션이 아닙니다. 대상 폴더는 -mkdir -p로 먼저 만듭니다.', refs:[R('w9b',[12]),R('w12',[13]),R('ch4',[12])]},
  {cmd:'docker cp <PC파일> <컨테이너>:<경로>  vs  hdfs dfs -put', what:'docker cp는 Windows PC → 컨테이너의 리눅스 파일시스템으로 복사하고, hdfs dfs -put은 컨테이너 리눅스 파일 → HDFS로 올립니다. 서로 다른 두 단계입니다.', when:'PC에서 만든 CSV·Python 파일을 HDFS 작업에 쓰려면 docker cp → (컨테이너 안에서) hdfs dfs -put 순서로 진행합니다.', example:'docker cp 100.csv [hadoop_docker-name]:/home/hadoop/\ndocker compose -f .\\compose.windows.yaml cp .\\jobs\\wordcount_mapper.py hdfs1:/opt/hadoop/lab/jobs/wordcount_mapper.py', caution:'docker cp만 하면 파일은 컨테이너 디스크에만 있고 HDFS에는 없습니다. 하둡설치 자료의 compose cp로 넣은 mapper.py는 HDFS가 아니라 -files 옵션으로 작업에 전달되는 코드 파일입니다.', refs:[R('w9b',[11,12]),R('hinst',[23,24])]},
  {cmd:'hdfs dfs -ls <HDFS경로>', what:'HDFS 경로 안의 파일·디렉터리 목록을 보여 줍니다.', when:'업로드가 됐는지, 출력 폴더가 생겼는지 확인할 때.', example:'hdfs dfs -ls /user/hadoop', caution:'내용을 보여 주지 않습니다(내용은 -cat). 앞에 hdfs dfs 없이 ls만 치면 컨테이너 리눅스 폴더 목록이 나옵니다.', refs:[R('w9b',[18])]},
  {cmd:'hdfs dfs -cat <HDFS파일>', what:'HDFS 파일 내용을 터미널 화면에 출력합니다.', when:'MapReduce 결과 파일 part-00000의 내용을 바로 확인할 때.', example:'hdfs dfs -cat /user/hadoop/output-100-1/part-00000', caution:'출력 "폴더"가 아니라 그 안의 파일(part-00000)을 지정합니다. 화면 출력일 뿐 로컬에 파일이 생기지 않습니다(하둡설치 자료는 | tee /tmp/wordcount-result.txt로 따로 저장).', refs:[R('w9b',[17,19]),R('hinst',[17])]},
  {cmd:'hdfs dfs -get <HDFS경로> <로컬경로>', what:'HDFS 파일을 로컬(컨테이너) 파일시스템으로 복사(다운로드)합니다.', when:'결과 파일을 로컬로 가져와 다른 도구로 열거나 보관할 때.', example:'hdfs dfs -get /user/hadoop/output/part-00000 .', caution:'마지막 . 은 "현재 로컬 폴더"를 뜻합니다. -cat은 보기만, -get은 파일로 내려받기입니다. 12-1 K-means는 여러 part 파일을 하나로 합쳐 받는 hdfs dfs -getmerge ${CURRENT_OUTPUT_DIR}/part-* ${TEMP_CENTROIDS_FILE}를 썼습니다.', refs:[R('w9b',[18]),R('w12',[14])]},
  {cmd:'hdfs dfs -rm -r <HDFS경로>', what:'HDFS 디렉터리와 그 안의 모든 내용을 재귀적으로 삭제합니다. -r 없는 -rm은 파일 또는 비어 있는 디렉터리만 지웁니다.', when:'이미 존재하는 출력 폴더 때문에 MapReduce 작업이 실패할 때, 다시 실행하기 전에 지웁니다.', example:'hdfs dfs -rm -r /user/hadoop/output-100-1\nhdfs dfs -rm -r ${CURRENT_OUTPUT_DIR} || true', caution:'9-2 자료: output 폴더가 존재하면 오류가 나므로 새 output 폴더를 지정하거나 지운 뒤 실행합니다. 하둡설치 검증 스크립트는 실행할 때마다 시각을 붙인 새 출력 경로를 써서 충돌을 피합니다.', refs:[R('w9b',[17,18,19]),R('w12',[14]),R('hinst',[30])]},
  {cmd:'hdfs dfs -stat \'%r\' <HDFS파일>', what:'HDFS 파일의 복제 계수(replication)를 숫자로 출력합니다.', when:'dfs.replication=3 설정대로 파일이 3벌 복제됐는지 확인할 때(하둡설치 검증 스크립트).', example:'hdfs dfs -stat \'%r\' "$input/input.txt"   → 3', caution:'출력 3은 "복제본 3개"라는 뜻이지 블록 3개나 DataNode 3개가 살아 있다는 뜻이 아닙니다. DataNode 수는 hdfs dfsadmin -report로 봅니다.', refs:[R('hinst',[17])]},
  {cmd:'hdfs fsck <HDFS경로> -files -blocks -locations', what:'파일이 어떤 블록으로 나뉘었고 각 블록의 복제본이 어느 DataNode에 있는지, 파일시스템이 건강한지 점검합니다.', when:'블록 분할·복제본 배치를 눈으로 확인할 때. ch4는 블록 크기 변경 실험(-files -blocks)과 전체 점검(/ -files -blocks -locations)에 썼습니다.', example:'hdfs fsck "$input/input.txt" -files -blocks -locations\ndocker compose exec namenode hdfs fsck / -files -blocks -locations', caution:'ch4 기준 출력이 Status: HEALTHY이면 정상입니다. 300MB 파일은 128MB 블록에서 3개, 64MB 블록에서 5개로 나뉩니다. 설정값 자체를 보려면 hdfs getconf를 씁니다.', refs:[R('hinst',[17]),R('ch4',[12])]},
  {cmd:'hdfs getconf -confKey <설정키>', what:'기본값(*-default.xml)과 덮어쓴 값(*-site.xml)을 합친 "실제 적용값"을 출력합니다.', when:'설정 파일을 바꾼 뒤 dfs.replication·dfs.blocksize·fs.defaultFS가 정말 반영됐는지 확인할 때(ch4).', example:'docker compose exec namenode hdfs getconf -confKey dfs.replication\ndocker compose exec namenode hdfs getconf -confKey fs.defaultFS', caution:'XML 파일을 cat으로 읽는 것은 "적어 둔 값"이고, getconf는 "적용된 값"입니다. 이 명령은 ch4 자료에 나오며 9-2·하둡설치 자료에는 없습니다.', refs:[R('ch4',[11,13])]}
 ],
 ids:[]
});

Q(M({id:'cmd-hdfs-01',cmdGroup:'hdfs',week:8,topic:'u8-hdfs',difficulty:'기초',
 prompt:'HDFS 안에 /user/hadoop/input 폴더를 상위 폴더까지 한 번에 만들 때 9-2 자료가 사용한 명령은?',
 ok:['hdfs dfs -mkdir -p /user/hadoop/input','hdfs dfs는 HDFS를 다루는 명령이고, -mkdir은 디렉터리 생성, -p는 없는 상위 폴더(/user, /user/hadoop)까지 함께 만듭니다.'],
 no:[['mkdir -p /user/hadoop/input','hdfs dfs가 없으므로 컨테이너의 리눅스 폴더가 만들어질 뿐 HDFS에는 생기지 않습니다.'],
     ['hdfs dfs -ls /user/hadoop/input','-ls는 목록 조회 명령이라 폴더를 만들지 않습니다.'],
     ['hdfs dfs -put /user/hadoop/input','-put은 로컬 파일을 HDFS로 올리는 명령이며 폴더 생성 명령이 아닙니다.'],
     ['hdfs dfs -rm -r /user/hadoop/input','-rm -r은 폴더와 내용을 지우는 명령으로 정반대 동작입니다.']],
 explanation:'hdfs dfs -mkdir -p /user/hadoop/input 에서 hdfs dfs는 "HDFS 파일시스템 명령", -mkdir는 "디렉터리 생성", -p는 "부모 폴더까지 생성", 마지막 경로는 HDFS 안의 경로입니다. 9-2 자료는 이 명령을 docker exec -it namenode bash -lc "..." 안에 넣어 namenode 컨테이너에서 실행했습니다.',
 refs:[R('w9b',[12,18])]}));

Q(M({id:'cmd-hdfs-02',cmdGroup:'hdfs',week:8,topic:'u8-hdfs',difficulty:'기초',
 prompt:'컨테이너 안에서 `hdfs dfs -put 100.csv /user/hadoop/input/` 을 실행하면 일어나는 일은?',
 ok:['컨테이너 현재 폴더의 100.csv가 HDFS의 /user/hadoop/input/ 아래로 복사(업로드)된다','-put은 "로컬 → HDFS" 업로드이며 로컬 원본은 그대로 남습니다.'],
 no:[['HDFS의 100.csv가 컨테이너의 /user/hadoop/input/ 폴더로 내려받아진다','HDFS → 로컬 방향은 -get입니다.'],
     ['Windows PC의 100.csv가 컨테이너 안으로 복사된다','PC → 컨테이너 복사는 docker cp의 역할입니다.'],
     ['100.csv의 내용이 터미널에 출력된다','내용 출력은 -cat입니다.'],
     ['로컬 100.csv는 삭제되고 HDFS로 이동된다','-put은 복사이므로 로컬 원본을 지우지 않습니다. HDFS 안 이동은 -mv입니다.']],
 explanation:'hdfs dfs -put <로컬경로> <HDFS경로> 형식입니다. 앞의 100.csv는 명령을 실행한 컨테이너(로컬)의 파일, 뒤의 /user/hadoop/input/ 은 HDFS 안의 대상 폴더입니다. 9-2 자료는 create_csv.py로 만든 100.csv를 이 명령으로 올린 뒤 Streaming 작업의 -input으로 썼습니다.',
 refs:[R('w9b',[17,18])]}));

Q(M({id:'cmd-hdfs-03',cmdGroup:'hdfs',week:8,topic:'u8-hdfs',difficulty:'적용',
 prompt:'9-2 자료는 `hdfs dfs -put -f /home/hadoop/input.txt /user/hadoop/input/` 처럼 -put에 -f를 붙였다. -f의 역할로 옳은 것은?',
 ok:['HDFS에 같은 이름 파일이 이미 있어도 덮어써서 업로드한다','-f는 덮어쓰기(force)라서 같은 실습을 다시 실행해도 업로드 단계가 "이미 존재" 오류로 멈추지 않습니다.'],
 no:[['대상 HDFS 폴더가 없으면 상위 폴더까지 만들어 준다','폴더 생성은 -mkdir -p의 역할이며, 그래서 자료도 -mkdir -p를 먼저 실행했습니다.'],
     ['업로드한 파일의 복제 계수를 3으로 강제한다','복제 계수는 dfs.replication 설정으로 정해지며 -f와 무관합니다.'],
     ['업로드가 끝나면 로컬 원본 파일을 지운다','-put은 -f가 있어도 복사이므로 원본은 남습니다.'],
     ['파일 대신 폴더 전체를 재귀적으로 올린다','재귀 삭제의 -r과 혼동한 설명입니다. -f는 덮어쓰기입니다.']],
 explanation:'-put -f 는 "있으면 덮어쓴다"입니다. 12-1 K-means 스크립트(hdfs dfs -put -f ${LOCAL_DATA_FILE} ${HDFS_DATA_PATH})와 ch4 블록 실험(hdfs dfs -put -f /tmp/sample.bin /lab/ch03/sample.bin)도 반복 실행을 위해 -f를 붙였습니다.',
 refs:[R('w9b',[12]),R('w12',[13]),R('ch4',[12])]}));

Q(M({id:'cmd-hdfs-04',cmdGroup:'hdfs',week:8,topic:'u8-hdfs',difficulty:'적용',
 prompt:'Windows PC에 있는 100.csv를 HDFS에서 쓰려고 한다. 9-2 자료 흐름에 맞는 두 단계는?',
 ok:['`docker cp 100.csv [hadoop_docker-name]:/home/hadoop/` 로 컨테이너에 넣은 뒤, 컨테이너 안에서 `hdfs dfs -put 100.csv /user/hadoop/input/`','PC → 컨테이너는 docker cp, 컨테이너 → HDFS는 hdfs dfs -put으로 두 번 옮겨야 합니다.'],
 no:[['PC의 PowerShell에서 바로 `hdfs dfs -put 100.csv /user/hadoop/input/` 한 번만 실행','PC에는 hdfs 명령과 HDFS 설정이 없으므로 컨테이너 안에서 실행해야 합니다.'],
     ['`docker cp 100.csv [hadoop_docker-name]:/home/hadoop/` 만 실행하면 HDFS에 저장된다','docker cp는 컨테이너의 리눅스 디스크에 복사할 뿐 HDFS에는 올리지 않습니다.'],
     ['`hdfs dfs -put` 으로 먼저 올린 뒤 `docker cp` 로 컨테이너에 넣는다','순서가 반대입니다. 컨테이너 안에 파일이 있어야 -put할 수 있습니다.'],
     ['`hdfs dfs -get 100.csv /user/hadoop/input/` 후 `docker cp`','-get은 HDFS → 로컬 다운로드라 방향이 틀립니다.']],
 explanation:'파일이 지나가는 길은 Windows PC → (docker cp) → 컨테이너 리눅스 파일 → (hdfs dfs -put) → HDFS입니다. docker cp 100.csv [hadoop_docker-name]:/home/hadoop/ 에서 대괄호 부분은 실제 컨테이너 이름(예: namenode)으로 바꾸며, 콜론 뒤는 컨테이너 안 경로입니다.',
 refs:[R('w9b',[12,17])]}));

Q(M({id:'cmd-hdfs-05',cmdGroup:'hdfs',week:8,topic:'u8-hdfs',difficulty:'기초',
 prompt:'Streaming 작업이 -output /user/hadoop/output-100-1 로 끝났다. 결과 내용을 터미널에서 바로 보는 9-2 자료의 명령은?',
 ok:['hdfs dfs -cat /user/hadoop/output-100-1/part-00000','출력 폴더 안의 결과 파일 part-00000을 -cat으로 화면에 출력합니다.'],
 no:[['hdfs dfs -ls /user/hadoop/output-100-1/part-00000','-ls는 파일 이름·크기 같은 목록 정보만 보여 줍니다.'],
     ['hdfs dfs -get /user/hadoop/output-100-1/part-00000 .','-get은 로컬로 내려받는 명령이라 화면에 내용을 바로 보여 주지 않습니다.'],
     ['cat /user/hadoop/output-100-1/part-00000','hdfs dfs 없는 cat은 컨테이너 리눅스 파일을 찾으므로 HDFS 경로를 읽지 못합니다.'],
     ['hdfs dfs -cat /user/hadoop/output-100-1','-cat에는 폴더가 아닌 결과 파일을 지정해야 합니다.']],
 explanation:'MapReduce는 -output으로 지정한 "폴더"를 만들고 그 안에 Reducer 결과를 part-00000 같은 파일로 씁니다. 그래서 hdfs dfs -cat <출력폴더>/part-00000 형태로 읽습니다.',
 refs:[R('w9b',[17,19])]}));

Q(M({id:'cmd-hdfs-06',cmdGroup:'hdfs',week:8,topic:'u8-hdfs',difficulty:'적용',
 prompt:'`hdfs dfs -get /user/hadoop/output/part-00000 .` 과 `hdfs dfs -cat /user/hadoop/output/part-00000` 의 차이로 옳은 것은?',
 ok:['-get은 HDFS 파일을 현재 로컬 폴더(.)에 파일로 복사하고, -cat은 내용을 터미널에 출력만 한다','-get은 다운로드, -cat은 보기입니다. 마지막 . 은 현재 로컬 디렉터리입니다.'],
 no:[['-get은 내용을 화면에 출력하고, -cat은 로컬로 내려받는다','두 명령의 역할을 서로 바꿔 말한 설명입니다.'],
     ['두 명령 모두 HDFS의 원본 파일을 지운다','둘 다 읽기·복사만 하며 HDFS 원본은 그대로입니다. 삭제는 -rm입니다.'],
     ['-get의 . 은 HDFS의 루트 폴더를 뜻한다','. 은 로컬(명령을 실행한 곳)의 현재 폴더입니다.'],
     ['-get은 로컬 파일을 HDFS로 올리는 명령이다','로컬 → HDFS 업로드는 -put입니다.']],
 explanation:'9-2 자료 HDFS 명령표: -get <HDFS경로> <로컬경로>는 HDFS 파일을 로컬로 복사(다운로드), -cat <HDFS파일>은 HDFS 파일 내용을 터미널에 출력합니다. 결과를 잠깐 확인할 때는 -cat, 파일로 보관할 때는 -get을 씁니다.',
 refs:[R('w9b',[18,19])]}));

Q(M({id:'cmd-hdfs-07',cmdGroup:'hdfs',week:8,topic:'u8-hdfs',difficulty:'적용',
 prompt:'같은 `-output /user/hadoop/output-100-1` 로 Streaming 작업을 다시 실행했더니 출력 폴더가 이미 있어 실패했다. 9-2 자료에 맞는 대처는?',
 ok:['`hdfs dfs -rm -r /user/hadoop/output-100-1` 로 기존 출력 폴더를 지우거나 새 output 폴더 이름을 지정한다','자료는 "output 폴더가 존재할 경우 오류가 발생하므로 신규 output 폴더를 지정해야 한다"고 하고 삭제 명령으로 -rm -r을 보여 줍니다.'],
 no:[['`hdfs dfs -mkdir -p /user/hadoop/output-100-1` 로 출력 폴더를 미리 만든다','출력 폴더가 존재하는 것이 실패 원인이므로 미리 만들면 반드시 다시 실패합니다.'],
     ['`hdfs dfs -put -f` 로 출력 폴더를 덮어쓰게 한다','-put -f는 업로드 덮어쓰기 옵션이며 MapReduce 출력 충돌과 무관합니다.'],
     ['`hdfs namenode -format` 으로 HDFS를 초기화한다','재포맷은 HDFS 전체 메타데이터를 잃게 하는 위험한 조치이며 출력 폴더 하나 때문에 할 일이 아닙니다.'],
     ['`hdfs dfs -rm /user/hadoop/output-100-1` 처럼 -r 없이 지운다','-r 없는 -rm은 파일이나 비어 있는 디렉터리만 지우므로 결과 파일이 든 출력 폴더는 지워지지 않습니다.']],
 explanation:'hdfs dfs -rm -r 에서 -rm은 삭제, -r은 "안의 내용까지 재귀적으로"입니다. 하둡설치 검증 스크립트는 아예 실행 시각을 붙인 새 출력 경로(/lab/wordcount-$run_id)를 만들어 이 충돌을 피합니다.',
 refs:[R('w9b',[17,18,19]),R('hinst',[16,30])]}));

Q(M({id:'cmd-hdfs-08',cmdGroup:'hdfs',week:8,topic:'u8-hdfs',difficulty:'기초',
 prompt:'9-2 자료의 HDFS 명령어 표에 따른 `hdfs dfs -rm` 과 `hdfs dfs -rm -r` 의 차이는?',
 ok:['-rm은 파일 또는 비어 있는 디렉터리를, -rm -r은 디렉터리와 그 안의 모든 내용을 재귀적으로 삭제한다','표의 설명 그대로입니다. 내용이 든 폴더는 -r이 있어야 지워집니다.'],
 no:[['-rm은 로컬 파일을, -rm -r은 HDFS 파일을 지운다','둘 다 hdfs dfs 명령이므로 모두 HDFS 경로를 대상으로 합니다.'],
     ['-rm -r의 -r은 "읽기 전용 파일만" 지운다는 뜻이다','-r은 재귀(recursive)입니다.'],
     ['-rm은 휴지통으로 옮기고 -rm -r은 복구 가능하게 이름만 바꾼다','자료에 그런 설명은 없습니다. 이름 변경은 -mv입니다.'],
     ['두 명령은 같고 -r은 결과를 화면에 보여 주는 옵션이다','두 명령은 삭제 범위가 다릅니다.']],
 explanation:'예시: hdfs dfs -rm /user/hadoop/old_file.txt (파일 하나), hdfs dfs -rm -r /user/hadoop/old_dir (폴더 통째로). MapReduce 출력 폴더는 part-00000 등 파일이 들어 있으므로 항상 -rm -r로 지웁니다.',
 refs:[R('w9b',[19])]}));

Q(M({id:'cmd-hdfs-09',cmdGroup:'hdfs',week:8,topic:'u8-hdfs',difficulty:'기초',
 prompt:'HDFS의 /user/hadoop 아래에 어떤 파일과 폴더가 있는지 목록으로 확인하는 명령은?',
 ok:['hdfs dfs -ls /user/hadoop','-ls <경로>는 지정 경로의 파일·디렉터리 목록을 보여 줍니다.'],
 no:[['hdfs dfs -du -s -h /user/hadoop','-du -s -h는 경로 전체 크기를 사람이 읽기 쉬운 단위로 보여 줄 뿐 목록을 보여 주지 않습니다.'],
     ['ls /user/hadoop','hdfs dfs 없는 ls는 컨테이너 리눅스 폴더를 보여 줍니다.'],
     ['hdfs dfs -cat /user/hadoop','-cat은 파일 내용 출력용이며 폴더 목록을 보여 주지 않습니다.'],
     ['hdfs dfs -chmod 755 /user/hadoop','-chmod는 권한 변경 명령입니다.']],
 explanation:'hdfs dfs -ls /user/hadoop 은 "HDFS의 /user/hadoop 안을 나열하라"는 뜻입니다. 업로드 직후나 작업 후 출력 폴더가 생겼는지 확인할 때 씁니다.',
 refs:[R('w9b',[18,19])]}));

Q(M({id:'cmd-hdfs-10',cmdGroup:'hdfs',week:8,topic:'u8-verify',difficulty:'적용',
 prompt:'하둡설치 검증 스크립트에서 `hdfs dfs -stat \'%r\' "$input/input.txt"` 가 3을 출력했다. 이 3의 의미는?',
 ok:['input.txt 파일의 복제 계수가 3이다(블록이 3벌 저장되도록 설정됨)','%r은 replication, 즉 복제 계수를 출력하는 형식입니다. 스크립트는 이 값이 3인지 검사합니다.'],
 no:[['input.txt가 블록 3개로 나뉘었다','블록 수는 hdfs fsck ... -files -blocks로 확인합니다.'],
     ['살아 있는 DataNode가 3개다','DataNode 수는 hdfs dfsadmin -report의 Live datanodes로 확인합니다.'],
     ['input.txt가 3줄이다','-stat %r은 줄 수를 세지 않습니다.'],
     ['YARN NodeManager가 3개 실행 중이다','NodeManager 수는 yarn node -list로 확인합니다.']],
 explanation:'hdfs dfs -stat \'%r\' <파일>: -stat은 파일 정보 출력, \'%r\'은 그중 복제 계수만 출력하는 형식 지정입니다. 하둡설치 자료는 dfs.replication=3이므로 결과가 3이어야 PASS로 이어집니다.',
 refs:[R('hinst',[11,17])]}));

Q(M({id:'cmd-hdfs-11',cmdGroup:'hdfs',week:8,topic:'u8-verify',difficulty:'적용',
 prompt:'`hdfs fsck "$input/input.txt" -files -blocks -locations` 로 확인할 수 있는 내용으로 가장 알맞은 것은?',
 ok:['파일이 어떤 블록으로 나뉘었고, 각 블록 복제본이 어느 DataNode에 놓였는지와 상태','-files는 파일, -blocks는 블록 목록, -locations는 복제본 위치까지 보여 줍니다.'],
 no:[['파일의 내용 전체','내용 출력은 hdfs dfs -cat입니다.'],
     ['컨테이너마다 실행 중인 자바 데몬 목록','데몬 목록은 jps입니다.'],
     ['YARN에 등록된 NodeManager 수','yarn node -list의 역할입니다.'],
     ['설정 파일에 적힌 dfs.replication 원래 문장','설정 적용값은 hdfs getconf -confKey dfs.replication으로 봅니다.']],
 explanation:'fsck는 파일시스템 점검(file system check)입니다. ch4 자료는 출력이 Status: HEALTHY이면 정상이라고 하며, 블록 크기를 128MB→64MB로 바꾸면 300MB 파일의 블록이 3개→5개로 늘어나는 것도 fsck로 확인했습니다.',
 refs:[R('hinst',[17]),R('ch4',[12])]}));

Q(M({id:'cmd-hdfs-12',cmdGroup:'hdfs',week:5,topic:'u5-lab-config',difficulty:'심화',
 prompt:'ch4 자료에서 설정 파일을 바꾼 뒤 클러스터에 실제 적용된 복제 계수 값을 확인할 때 쓴 명령은?',
 ok:['docker compose exec namenode hdfs getconf -confKey dfs.replication','getconf -confKey는 기본값과 덮어쓴 값을 합친 실제 적용값을 출력합니다.'],
 no:[['docker compose exec namenode hdfs dfsadmin -report','dfsadmin -report는 DataNode 수·용량 같은 클러스터 상태 보고서입니다.'],
     ['cat conf/hdfs-site.xml','파일에 적어 둔 값일 뿐, 기본값과 합쳐진 실제 적용값은 아닙니다.'],
     ['docker compose exec namenode jps','jps는 실행 중인 자바 프로세스 목록입니다.'],
     ['hdfs dfs -stat \'%r\' /lab/ch03/sample.bin','이미 올린 파일 하나의 복제 계수이지 현재 설정값 확인 명령이 아닙니다.']],
 explanation:'docker compose exec namenode 는 namenode 서비스 컨테이너 안에서 실행, hdfs getconf -confKey dfs.replication 은 dfs.replication의 적용값 출력입니다. ch4는 같은 방식으로 dfs.blocksize, fs.defaultFS도 확인했습니다.',
 refs:[R('ch4',[11])]}));

Q(M({id:'cmd-hdfs-13',cmdGroup:'hdfs',week:8,topic:'u8-hdfs',difficulty:'적용',
 prompt:'9-2 실습에서 입력을 HDFS에 올리고 WordCount 결과를 보기까지 HDFS 관련 명령의 순서로 옳은 것은?',
 ok:['hdfs dfs -mkdir -p → hdfs dfs -put → hadoop jar ... -output 새폴더 → hdfs dfs -cat .../part-00000','폴더 준비 → 업로드 → 작업 실행 → 결과 확인 순서입니다.'],
 no:[['hdfs dfs -put → hdfs dfs -mkdir -p → hdfs dfs -cat → hadoop jar','대상 폴더를 만들기 전에 올리고, 작업 전에 결과를 읽는 순서라 틀립니다.'],
     ['hdfs dfs -mkdir -p (출력 폴더까지) → hdfs dfs -put → hadoop jar → hdfs dfs -cat','출력 폴더를 미리 만들면 작업이 실패합니다.'],
     ['hadoop jar → hdfs dfs -put → hdfs dfs -get','입력을 올리기 전에 작업을 돌릴 수 없습니다.'],
     ['hdfs dfs -get → hadoop jar → hdfs dfs -put','-get은 다운로드이므로 입력 준비 단계가 아닙니다.']],
 explanation:'자료 흐름: hdfs dfs -mkdir -p /user/hadoop/input → hdfs dfs -put(-f) ... /user/hadoop/input/ → hadoop jar ...hadoop-streaming-*.jar -input ... -output /user/hadoop/output-100-1 → hdfs dfs -cat /user/hadoop/output-100-1/part-00000. 출력 폴더는 작업이 직접 만듭니다.',
 refs:[R('w9b',[12,17])]}));

Q(M({id:'cmd-hdfs-14',cmdGroup:'hdfs',week:8,topic:'u8-streaming',difficulty:'기초',
 prompt:'Streaming 작업의 출력 폴더 안에서 결과 내용이 담긴 파일로, 9-2·하둡설치 자료가 모두 -cat으로 읽은 파일 이름은?',
 ok:['part-00000','Reducer 결과가 기록되는 결과 파일입니다. hdfs dfs -cat <출력폴더>/part-00000 형태로 읽습니다.'],
 no:[['input.txt','입력 파일 이름입니다.'],
     ['output-100-1','결과 파일이 아니라 -output으로 지정한 출력 폴더 이름입니다.'],
     ['/tmp/wordcount-result.txt','하둡설치 스크립트가 tee로 컨테이너 로컬에 저장한 사본이지 HDFS 결과 파일이 아닙니다.'],
     ['reducer.py','-files로 전달한 Reducer 코드 파일입니다.']],
 explanation:'9-2: hdfs dfs -cat /user/hadoop/output/part-00000, 하둡설치: hdfs dfs -cat "$output/part-00000" | tee /tmp/wordcount-result.txt. 12-1 K-means처럼 part 파일이 여러 개일 수 있을 때는 hdfs dfs -getmerge ${CURRENT_OUTPUT_DIR}/part-* 로 합쳐 받았습니다.',
 refs:[R('w9b',[14]),R('hinst',[17]),R('w12',[14])]}));

window.COMMAND_GROUPS.at(-1).ids.push(...Array.from({length:14},(_,i)=>`cmd-hdfs-${String(i+1).padStart(2,'0')}`));

const EX='command-22';
Q(M({id:'cmd-exam-hdfs-01',cmdGroup:'hdfs',examSet:EX,week:8,topic:'u8-hdfs',difficulty:'적용',
 prompt:'하둡설치 자료의 `docker compose -f .\\compose.windows.yaml cp .\\jobs\\wordcount_mapper.py hdfs1:/opt/hadoop/lab/jobs/wordcount_mapper.py` 에 대한 설명으로 옳은 것은?',
 ok:['Windows의 jobs 폴더 파일을 실행 중인 hdfs1 컨테이너의 리눅스 경로로 복사할 뿐, HDFS에 올리는 명령은 아니다','compose cp는 docker cp와 같은 "PC ↔ 컨테이너" 복사입니다. HDFS 업로드는 hdfs dfs -put입니다.'],
 no:[['wordcount_mapper.py를 HDFS의 /opt/hadoop/lab/jobs 경로에 업로드한다','/opt/hadoop/lab/jobs는 컨테이너의 리눅스 경로이며 HDFS가 아닙니다.'],
     ['Windows의 원본 파일을 컨테이너로 옮기고 원본은 삭제한다','자료는 로컬 폴더의 파일이 보존되고 컨테이너 쪽은 검증용 사본이라고 설명합니다.'],
     ['hdfs1 컨테이너의 파일을 Windows로 내려받는다','인자 순서가 Windows 경로 → hdfs1:경로이므로 PC에서 컨테이너로 복사합니다.'],
     ['파일을 복사한 뒤 MapReduce 작업까지 자동으로 실행한다','복사만 합니다. 작업 실행은 verify-windows.sh나 hadoop jar가 맡습니다.']],
 explanation:'-f .\\compose.windows.yaml 은 사용할 Compose 파일 지정, cp 는 복사, 앞 인자 .\\jobs\\wordcount_mapper.py 는 Windows 경로, 뒤 인자 hdfs1:/opt/... 은 "서비스이름:컨테이너 안 경로"입니다. 복사한 Mapper는 hadoop jar의 -files 옵션으로 작업에 전달됩니다.',
 refs:[R('hinst',[23,24,17])]}));

Q(M({id:'cmd-exam-hdfs-02',cmdGroup:'hdfs',examSet:EX,week:8,topic:'u8-hdfs',difficulty:'기초',
 prompt:'`hdfs dfs ____ /user/hadoop/output/part-00000 .` 가 HDFS 결과 파일을 현재 로컬 폴더로 내려받는 명령이 되려면 빈칸에 들어갈 옵션은?',
 ok:['-get','-get <HDFS경로> <로컬경로>가 HDFS → 로컬 다운로드입니다.'],
 no:[['-put','-put은 로컬 → HDFS 업로드로 방향이 반대입니다.'],
     ['-cat','-cat은 화면 출력이며 로컬 경로 인자(.)를 받지 않습니다.'],
     ['-cp','-cp는 HDFS 안에서 HDFS로 복사합니다.'],
     ['-mv','-mv는 HDFS 안에서 이동·이름 변경을 합니다.']],
 explanation:'9-2 자료 HDFS 명령표 예시가 바로 hdfs dfs -get /user/hadoop/output/part-00000 . 입니다. 마지막 . 은 명령을 실행한 로컬의 현재 폴더를 뜻합니다.',
 refs:[R('w9b',[18])]}));

Q(M({id:'cmd-exam-hdfs-03',cmdGroup:'hdfs',examSet:EX,week:8,topic:'u8-hdfs',difficulty:'기초',
 prompt:'HDFS 안에서 /user/hadoop/old.txt 의 이름을 /user/hadoop/new.txt 로 바꾸는 9-2 자료의 명령은?',
 ok:['hdfs dfs -mv /user/hadoop/old.txt /user/hadoop/new.txt','-mv <소스> <대상>은 HDFS 내에서 파일을 이동하거나 이름을 바꿉니다.'],
 no:[['hdfs dfs -cp /user/hadoop/old.txt /user/hadoop/new.txt','-cp는 복사라서 old.txt가 그대로 남습니다.'],
     ['hdfs dfs -put /user/hadoop/old.txt /user/hadoop/new.txt','-put은 로컬 파일을 HDFS로 올리는 명령입니다.'],
     ['hdfs dfs -get /user/hadoop/old.txt /user/hadoop/new.txt','-get은 HDFS 파일을 로컬로 내려받습니다.'],
     ['mv /user/hadoop/old.txt /user/hadoop/new.txt','hdfs dfs가 없으면 컨테이너 리눅스 파일을 대상으로 합니다.']],
 explanation:'9-2 자료 표: -mv <소스> <대상> "HDFS 내에서 파일을 이동하거나 이름을 변경", -cp <소스> <대상> "HDFS 내에서 파일을 복사". 같은 표에 -du -s -h(크기), -chmod(권한), -chown(소유자)도 있습니다.',
 refs:[R('w9b',[19])]}));

Q(M({id:'cmd-exam-hdfs-04',cmdGroup:'hdfs',examSet:EX,week:8,topic:'u8-verify',difficulty:'적용',
 prompt:'업로드한 파일 하나의 블록이 어느 DataNode들에 놓였는지 직접 확인하려고 한다. 알맞은 명령은?',
 ok:['hdfs fsck "$input/input.txt" -files -blocks -locations','-locations까지 주면 블록별 복제본이 놓인 DataNode 위치가 나옵니다.'],
 no:[['hdfs dfs -stat \'%r\' "$input/input.txt"','복제 계수 숫자(예: 3)만 출력하고 위치는 보여 주지 않습니다.'],
     ['hdfs dfsadmin -report','클러스터 전체의 DataNode 상태 보고서이지 특정 파일의 블록 위치가 아닙니다.'],
     ['hdfs dfs -ls "$input"','파일 목록만 보여 줍니다.'],
     ['hdfs dfs -du -s -h "$input"','전체 크기만 보여 줍니다.']],
 explanation:'하둡설치 검증 스크립트는 -stat \'%r\'로 복제 계수가 3인지 확인한 뒤, fsck ... -files -blocks -locations로 블록 배치를 출력합니다. -stat은 "몇 벌인지", fsck -locations는 "어디에 있는지"를 답합니다.',
 refs:[R('hinst',[17])]}));

Q(M({id:'cmd-exam-hdfs-05',cmdGroup:'hdfs',examSet:EX,week:8,topic:'u8-perf',difficulty:'심화',
 prompt:'12-1 K-means 스크립트는 반복마다 hadoop jar 직전에 `hdfs dfs -rm -r ${CURRENT_OUTPUT_DIR} || true` 를 실행한다. 이 줄의 이유로 옳은 것은?',
 ok:['남아 있는 출력 폴더가 있으면 작업이 실패하므로 먼저 지우고, 폴더가 없어 rm이 실패해도 || true로 스크립트를 계속 진행한다','set -e 스크립트에서 rm 실패로 전체가 멈추지 않도록 || true를 붙였습니다.'],
 no:[['HDFS 전체를 초기화해 이전 중심점 파일까지 모두 지운다','지우는 대상은 이번 반복의 출력 폴더 하나뿐입니다.'],
     ['-r은 "rm이 실패하면 재시도"라는 뜻이다','-r은 재귀 삭제입니다. 실패 무시는 || true가 담당합니다.'],
     ['출력 폴더를 미리 만들어 두기 위한 준비 단계다','삭제 명령이며, 출력 폴더는 hadoop jar가 직접 만듭니다.'],
     ['|| true는 삭제 결과를 화면에 출력하라는 뜻이다','|| true는 앞 명령이 실패해도 성공으로 처리하는 셸 문법입니다.']],
 explanation:'자료 주석 "이전 출력 디렉터리가 있다면 삭제" 그대로입니다. ${CURRENT_OUTPUT_DIR}는 /kmeans_mr/output/iter_${i}이고, 스크립트 첫머리의 set -e는 오류 시 중단이므로 || true가 필요합니다. 작업 뒤에는 hdfs dfs -getmerge로 part-* 결과를 합쳐 다음 중심점 파일을 만듭니다.',
 refs:[R('w12',[13,14])]}));

C.examSets.find(s=>s.id===EX).ids.push('cmd-exam-hdfs-01','cmd-exam-hdfs-02','cmd-exam-hdfs-03','cmd-exam-hdfs-04','cmd-exam-hdfs-05');

window.COMMAND_GROUPS.push({
 id:'cluster', title:'클러스터 기동·확인',
 intro:'Docker Compose로 하둡 클러스터를 만들고, 띄우고, 정상인지 확인하는 명령입니다. 자료(9-2, 하둡설치, ch4, 12-1)마다 컨테이너 이름·포트·포맷 방식이 달라서 어느 자료 기준인지 구분하는 것이 핵심입니다.',
 cards:[
  {cmd:'docker compose build', what:'Dockerfile에 따라 Java·Hadoop이 설치된 이미지를 만들고 conf·scripts 파일을 이미지에 복사합니다.', when:'처음 설치할 때, 또는 Dockerfile·설정을 바꿔 이미지를 다시 만들 때.', example:'docker compose --profile build build   (9-2)\ndocker compose -f .\\compose.windows.yaml build   (하둡설치)\ndocker compose build --no-cache   (12-1)', caution:'build는 이미지만 만들고 컨테이너를 실행하지 않습니다. 실행은 up -d입니다. 하둡설치 자료는 build 전에 docker compose -f .\\compose.windows.yaml config --quiet로 Compose 문법을 먼저 검사합니다.', refs:[R('w9b',[10]),R('hinst',[19]),R('w12',[11])]},
  {cmd:'docker compose up -d  /  docker compose ps', what:'up -d는 Compose 파일의 서비스(컨테이너)들을 백그라운드(-d)로 시작하고, ps는 컨테이너들이 실행 중인지 보여 줍니다.', when:'build 후 클러스터를 띄울 때, 이후 다시 시작할 때(하둡설치: 재시작은 up -d만).', example:'docker compose up -d\ndocker compose -f .\\compose.windows.yaml up -d\ndocker compose -f .\\compose.windows.yaml ps', caution:'컨테이너가 실행 중(ps)이라고 하둡 데몬이 모두 정상인 것은 아닙니다. 데몬은 jps, HDFS 상태는 dfsadmin -report로 따로 확인합니다. 하둡설치 ps에서 key-init이 종료 상태로 보이는 것은 정상입니다.', refs:[R('w9b',[10]),R('hinst',[21,22]),R('ch4',[11])]},
  {cmd:'hdfs namenode -format (최초 1회)', what:'NameNode의 메타데이터 저장소를 처음 만드는 초기화입니다.', when:'클러스터를 처음 만들 때 단 한 번. 9-2는 bootstrap.sh가 /hadoop-data/dfs/namenode/current가 없을 때만 자동 실행하고, 하둡설치는 format-namenode.sh를 따로 한 번 실행합니다.', example:'$RUN_AS_HADOOP "$HADOOP_HOME/bin/hdfs namenode -format"   (9-2)\ndocker compose -f .\\compose.windows.yaml run --rm --no-deps --entrypoint /usr/local/bin/format-namenode.sh hdfs1   (하둡설치)', caution:'다시 포맷하면 하둡설치 기준 기존 HDFS 데이터와 메타데이터가 맞지 않아 데이터 손실, ch4 기준 DataNode의 클러스터 ID가 어긋나 DataNode 기동 실패가 납니다. 설정만 바꿨을 때는 포맷하지 않고 재기동만 합니다.', refs:[R('w9b',[6,7]),R('hinst',[15,20,22]),R('ch4',[11,12])]},
  {cmd:'docker compose down  /  down --volumes(-v)', what:'down은 컨테이너를 정리하고 볼륨(데이터)은 남깁니다. --volumes(-v)를 붙이면 볼륨까지 삭제합니다.', when:'down: 실습을 멈추거나 9-2의 "실패시 초기화"(docker compose down → docker builder prune -f). -v: 데이터를 완전히 지우고 처음부터 할 때만.', example:'docker compose down          # 컨테이너 정리, 볼륨은 유지\ndocker compose down -v       # 볼륨까지 삭제할 때만 사용', caution:'하둡설치 자료는 docker compose down --volumes가 저장 데이터와 SSH 키를 삭제하므로 실행하지 말라고 합니다. 12-1 자료는 docker-compose down -v와 docker system prune -a --volumes -f로 완전 초기화하는 절차를 보여 줍니다.', refs:[R('ch4',[12]),R('hinst',[22]),R('w9b',[10]),R('w12',[11])]},
  {cmd:'docker exec -it <컨테이너> bash', what:'실행 중인 컨테이너 안에 대화형 터미널(-i 입력 유지, -t 터미널 할당)로 bash 셸을 엽니다. -u hadoop을 넣으면 hadoop 사용자로 들어갑니다.', when:'컨테이너 안에서 hdfs·hadoop 명령을 직접 치거나 파일을 확인할 때.', example:'docker exec -it -u hadoop namenode bash   (9-2)\ndocker exec -it python-client bash   (12-1)\ndocker exec -it namenode bash -lc "jps"   (한 명령만 실행)', caution:'bash -lc "명령"은 셸을 열어 두지 않고 그 명령만 실행하고 끝납니다. 하둡설치 자료는 같은 역할로 docker compose -f .\\compose.windows.yaml exec -u hadoop hdfs1 ... 을 씁니다(exec 뒤에 서비스 이름).', refs:[R('w9b',[10,11,12]),R('w12',[12]),R('hinst',[24])]},
  {cmd:'jps', what:'그 컨테이너(노드)에서 실행 중인 자바 프로세스, 즉 하둡 데몬 이름을 보여 줍니다.', when:'up -d 뒤 각 노드에 맡은 데몬이 떴는지 확인할 때.', example:'docker exec -it namenode bash -lc "jps"\n# NameNode, ResourceManager 보여야 정상\ndocker exec -it datanode1 bash -lc "jps"\n#DataNode, NodeManager 확인', caution:'자료마다 노드 배치가 다릅니다. 하둡설치: hdfs1=NameNode·DataNode·ResourceManager·NodeManager·HistoryServer, hdfs2=DataNode·SecondaryNameNode·NodeManager, hdfs3=DataNode·NodeManager. jps는 한 노드만 보므로 클러스터 전체 DataNode 수는 dfsadmin -report로 봅니다.', refs:[R('w9b',[10,11]),R('hinst',[34]),R('ch4',[11])]},
  {cmd:'hdfs dfsadmin -report', what:'NameNode가 보는 HDFS 전체 상태 보고서(Live datanodes 수, Configured Capacity 등)를 출력합니다.', when:'DataNode가 NameNode에 몇 개 등록됐는지 확인할 때, 실패 원인을 찾을 때.', example:'docker compose exec namenode hdfs dfsadmin -report   (ch4: Live datanodes 1)\nreport에서 \'Live datanodes (3)\' 확인   (하둡설치 검증 스크립트)', caution:'기대값이 자료마다 다릅니다: ch4 단일 DataNode 구성은 Live datanodes 1, 하둡설치 3노드 구성은 Live datanodes (3). ch4는 Configured Capacity가 0보다 커야 정상이라고 합니다.', refs:[R('ch4',[11]),R('hinst',[16,30])]},
  {cmd:'yarn node -list -states RUNNING', what:'ResourceManager에 등록되어 RUNNING 상태인 NodeManager 목록과 개수(Total Nodes)를 보여 줍니다.', when:'YARN 쪽 계산 노드가 모두 붙었는지 확인할 때(하둡설치 검증 스크립트).', example:'yarn_nodes="$(runuser -u hadoop -- /opt/hadoop/bin/yarn node -list -states RUNNING ...)"\n→ Total Nodes: 3 확인', caution:'HDFS 저장 노드(DataNode)는 dfsadmin -report, YARN 계산 노드(NodeManager)는 yarn node -list로 따로 확인합니다. 웹에서는 YARN UI(하둡설치 localhost:18087)의 RUNNING NodeManager 3개로 봅니다.', refs:[R('hinst',[16,30])]},
  {cmd:'웹 UI: 9870 / 8088(18087) / 19888 / 9864', what:'NameNode(9870), YARN ResourceManager(8088), MapReduce JobHistory(19888), DataNode(9864) 웹 화면 포트입니다.', when:'브라우저로 Live Nodes, 실행 중 작업, 끝난 작업 기록을 볼 때.', example:'9-2: http://localhost:9870, http://localhost:8088, 19888:19888, DataNode 19864/19865/19866→9864\n하둡설치: http://localhost:9870, http://localhost:18087(내부 8088), http://localhost:19888, http://localhost:9864·9865·9866', caution:'YARN UI는 9-2에서 localhost:8088, 하둡설치에서 localhost:18087(컨테이너 내부 8088)입니다. ch4 기준 Hadoop 2.x 포트 50070/50075/50090은 3.x에서 9870/9864/9868로 바뀌었습니다. 웹 화면이 열려도 분산 작업이 정상인 것은 별개입니다.', refs:[R('w9b',[3,4,5,11]),R('hinst',[8,30]),R('ch4',[3])]},
  {cmd:'설정 키 4종: fs.defaultFS · dfs.replication · mapreduce.framework.name · yarn.nodemanager.aux-services', what:'core-site.xml의 fs.defaultFS(HDFS 주소), hdfs-site.xml의 dfs.replication(복제 계수), mapred-site.xml의 mapreduce.framework.name=yarn(YARN 위에서 실행), yarn-site.xml의 yarn.nodemanager.aux-services=mapreduce_shuffle(셔플 보조 서비스)입니다.', when:'클러스터 구성 파일을 읽거나 "이 값은 어느 파일에?" 문제를 풀 때.', example:'<name>fs.defaultFS</name><value>hdfs://namenode:9000</value>   (9-2)\n<name>fs.defaultFS</name><value>hdfs://hdfs1:8020</value>   (하둡설치)\n<name>dfs.replication</name><value>3</value>\n<name>mapreduce.framework.name</name><value>yarn</value>\n<name>yarn.nodemanager.aux-services</name><value>mapreduce_shuffle</value>', caution:'fs.defaultFS 포트가 9-2는 9000, 하둡설치는 8020(ch4 표의 NameNode RPC 기본 포트 8020)입니다. ch4: fs.defaultFS 기본값은 file:///이라 지정하지 않으면 hdfs dfs가 HDFS가 아닌 로컬을 가리키고, dfs.replication 기본값은 3입니다.', refs:[R('w9b',[8,9,10]),R('hinst',[10,11,12]),R('ch4',[3,4,7])]}
 ],
 ids:[]
});

Q(M({id:'cmd-cluster-01',cmdGroup:'cluster',week:8,topic:'u8-boot',difficulty:'기초',
 prompt:'Compose 파일에 정의된 하둡 컨테이너들을 백그라운드에서 시작하는 명령은?',
 ok:['docker compose up -d','up은 서비스 시작, -d는 백그라운드(detached) 실행입니다.'],
 no:[['docker compose build','이미지만 만들고 컨테이너를 시작하지 않습니다.'],
     ['docker compose ps','실행 상태 조회 명령입니다.'],
     ['docker compose down','컨테이너를 정리(중지·삭제)하는 명령입니다.'],
     ['docker exec -it namenode bash','이미 실행 중인 컨테이너에 들어가는 명령입니다.']],
 explanation:'9-2·ch4·12-1은 docker compose up -d, 하둡설치는 docker compose -f .\\compose.windows.yaml up -d 를 썼습니다. -f는 사용할 Compose 파일 지정입니다. 하둡설치 자료는 이때 각 컨테이너의 start-windows-node.sh가 자동 실행되어 HDFS·YARN 서비스가 시작된다고 설명합니다.',
 refs:[R('w9b',[10]),R('hinst',[21])]}));

Q(M({id:'cmd-cluster-02',cmdGroup:'cluster',week:8,topic:'u8-boot',difficulty:'기초',
 prompt:'9-2 자료의 `docker compose --profile build build` 와 `docker compose up -d` 를 비교한 설명으로 옳은 것은?',
 ok:['build는 Dockerfile로 이미지를 만들고, up -d는 그 이미지로 컨테이너들을 백그라운드 실행한다','설치 단계(이미지 생성)와 기동 단계(컨테이너 실행)는 다른 명령입니다.'],
 no:[['build는 컨테이너를 실행하고 up -d는 이미지를 지운다','두 명령의 역할을 잘못 설명했습니다.'],
     ['up -d를 하면 NameNode가 매번 다시 포맷된다','9-2 bootstrap.sh는 namenode/current 폴더가 없을 때만 포맷합니다.'],
     ['build는 HDFS에 데이터를 올리는 명령이다','HDFS 업로드는 hdfs dfs -put입니다.'],
     ['두 명령은 같고 --profile build만 다르다','build와 up은 하는 일이 다른 하위 명령입니다.']],
 explanation:'9-2 "2. 도커 이미지 다운로드 및 설치"는 docker compose --profile build build → docker compose up -d 순서이며, 실패 시 초기화로 docker compose down 과 docker builder prune -f(빌드 캐시 정리)를 제시합니다.',
 refs:[R('w9b',[10])]}));

Q(M({id:'cmd-cluster-03',cmdGroup:'cluster',week:8,topic:'u8-boot',difficulty:'심화',
 prompt:'하둡설치 자료에서 클러스터를 처음 만들 때의 순서로 옳은 것은?',
 ok:['config --quiet → build → up key-init → run --rm ... format-namenode.sh hdfs1 → up -d → ps','문법 검사 → 이미지 빌드 → SSH 키 초기화 → NameNode 1회 포맷 → 3노드 시작 → 상태 확인 순서입니다.'],
 no:[['up -d → build → format-namenode.sh → up key-init → ps','이미지를 만들기 전에 컨테이너를 실행할 수 없습니다.'],
     ['build → up -d → format-namenode.sh → up key-init → ps','start 스크립트는 NameNode가 포맷되지 않았으면 "Format NameNode once before docker compose up -d."로 멈춥니다.'],
     ['config --quiet → build → up -d → down --volumes → up -d','down --volumes는 데이터와 SSH 키를 지우므로 실행하지 말라고 했습니다.'],
     ['build → up key-init → up -d → 매번 format-namenode.sh 실행','포맷은 처음 한 번만입니다.']],
 explanation:'docker compose -f .\\compose.windows.yaml config --quiet(문법 검사), ... build(이미지), ... up key-init(노드 간 SSH 키), ... run --rm --no-deps --entrypoint /usr/local/bin/format-namenode.sh hdfs1(1회 포맷: --rm 실행 후 임시 컨테이너 삭제, --no-deps 의존 서비스 미기동, --entrypoint 시작 스크립트 교체), ... up -d(시작), ... ps(확인).',
 refs:[R('hinst',[14,19,20,21,22])]}));

Q(M({id:'cmd-cluster-04',cmdGroup:'cluster',week:8,topic:'u8-boot',difficulty:'적용',
 prompt:'하둡설치 클러스터를 이미 한 번 만든 뒤, PC를 껐다 켜서 다시 시작하려 한다. 자료가 안내한 행동은?',
 ok:['docker compose -f .\\compose.windows.yaml up -d 만 실행한다','자료: "이후 다시 시작할 때는 5단계의 up -d만 실행한다."'],
 no:[['format-namenode.sh로 NameNode를 다시 포맷한 뒤 up -d 한다','재포맷하면 기존 HDFS 데이터와 메타데이터가 맞지 않아 데이터가 손실될 수 있습니다.'],
     ['docker compose down --volumes 후 처음부터 다시 설치한다','저장 데이터와 SSH 키가 삭제되므로 실행하지 말라고 했습니다.'],
     ['up key-init으로 SSH 키를 매번 새로 만든다','key-init은 처음 실행할 때 수행하는 단계입니다.'],
     ['hdfs dfs -rm -r / 로 HDFS를 비우고 시작한다','재시작에 HDFS를 비울 이유가 없으며 데이터를 모두 잃습니다.']],
 explanation:'포맷과 키 초기화는 "처음 한 번" 작업이고, 재시작은 up -d뿐입니다. format-namenode.sh도 /data/hdfs/name/current가 이미 있으면 "formatting refused"로 거부하도록 만들어져 있습니다.',
 refs:[R('hinst',[15,22])]}));

Q(M({id:'cmd-cluster-05',cmdGroup:'cluster',week:8,topic:'u8-boot',difficulty:'적용',
 prompt:'NameNode를 한 번 더 포맷하고 재기동했더니 DataNode가 기동에 실패했다. ch4 자료가 설명한 원인은?',
 ok:['포맷을 반복해 DataNode의 클러스터 ID가 NameNode와 어긋났다','ch4: "포맷을 반복하면 데이터노드의 클러스터 ID가 어긋나 데이터노드가 기동에 실패한다."'],
 no:[['dfs.replication이 3에서 1로 자동 변경됐다','포맷이 복제 계수 설정을 바꾸지 않습니다.'],
     ['YARN의 aux-services가 지워졌다','aux-services는 yarn-site.xml 설정이며 포맷과 무관합니다.'],
     ['9870 포트가 50070으로 바뀌었다','포트는 버전·설정으로 정해지며 포맷과 무관합니다.'],
     ['출력 폴더 part-00000이 남아 있다','MapReduce 출력 충돌은 작업 실패 원인이지 DataNode 기동 실패 원인이 아닙니다.']],
 explanation:'ch4는 설정 파일만 바꾼 경우 hdfs namenode -format을 다시 하지 않고 docker compose restart namenode datanode secondarynamenode로 재기동하라고 합니다. ch4 Compose는 [ -d /hadoop/dfs/name/current ] || hdfs namenode -format -force -nonInteractive 로 메타데이터가 없을 때만 포맷합니다.',
 refs:[R('ch4',[9,11,12])]}));

Q(M({id:'cmd-cluster-06',cmdGroup:'cluster',week:8,topic:'u8-boot',difficulty:'적용',
 prompt:'하둡설치 자료가 `docker compose down --volumes` 를 실행하지 말라고 한 이유는?',
 ok:['볼륨에 저장된 HDFS 데이터와 SSH 키까지 삭제되기 때문','--volumes는 컨테이너와 함께 이름 있는 볼륨을 지웁니다.'],
 no:[['이미지 빌드 캐시만 지워져 다음 build가 느려지기 때문','빌드 캐시 정리는 docker builder prune -f입니다.'],
     ['컨테이너가 백그라운드로 다시 실행되기 때문','down은 실행이 아니라 정리 명령입니다.'],
     ['NameNode를 자동으로 다시 포맷하기 때문','down은 포맷 명령을 실행하지 않습니다.'],
     ['복제 계수가 1로 바뀌기 때문','설정값과 무관합니다.']],
 explanation:'down은 컨테이너만 정리하고 볼륨(name1, data1~3, ssh1~3 등)은 남기지만, --volumes를 붙이면 볼륨까지 삭제됩니다. 하둡설치 Compose는 NameNode 메타데이터·DataNode 블록·SSH 키를 모두 볼륨에 보관합니다.',
 refs:[R('hinst',[8,22,34])]}));

Q(M({id:'cmd-cluster-07',cmdGroup:'cluster',week:8,topic:'u8-boot',difficulty:'기초',
 prompt:'ch4 코드 4-6의 주석 기준 `docker compose down` 과 `docker compose down -v` 의 차이로 옳은 것은?',
 ok:['down은 컨테이너만 정리하고 볼륨은 유지, down -v는 볼륨까지 삭제한다','주석: "컨테이너 정리, 볼륨은 유지" / "볼륨까지 삭제할 때만 사용".'],
 no:[['down은 볼륨을 지우고 down -v는 컨테이너만 지운다','반대로 설명했습니다.'],
     ['-v는 자세한 로그(verbose)를 보여 주는 옵션이다','이 자료에서 -v는 볼륨 삭제입니다.'],
     ['down -v는 컨테이너를 백그라운드로 다시 띄운다','다시 띄우는 것은 up -d입니다.'],
     ['두 명령 모두 HDFS 데이터를 보존한다','down -v는 HDFS 데이터가 든 볼륨을 지웁니다.']],
 explanation:'일상적인 정리는 docker compose down, 완전히 처음부터 다시 할 때만 down -v입니다. 12-1 자료도 초기화 절차로 docker-compose down -v 와 docker system prune -a --volumes -f 를 보여 줍니다.',
 refs:[R('ch4',[12]),R('w12',[11])]}));

Q(M({id:'cmd-cluster-08',cmdGroup:'cluster',week:8,topic:'u8-verify',difficulty:'기초',
 prompt:'9-2 자료에서 `docker exec -it datanode1 bash -lc "jps"` 를 실행했을 때 자료 주석이 확인하라고 한 데몬은?',
 ok:['DataNode, NodeManager','자료 주석: "#DataNode, NodeManager 확인".'],
 no:[['NameNode, ResourceManager','자료는 namenode 컨테이너의 jps 주석에 이 둘을 적었습니다.'],
     ['SecondaryNameNode만','datanode1 주석에 없는 데몬입니다.'],
     ['ResourceManager만','resourcemanager 컨테이너의 jps에서 확인하라고 한 데몬입니다.'],
     ['9870, 8088','데몬 이름이 아니라 웹 UI 포트 번호입니다.']],
 explanation:'docker exec -it datanode1 은 datanode1 컨테이너 안에서 실행, bash -lc "jps" 는 로그인 셸 환경을 불러온 뒤 jps 한 명령만 실행한다는 뜻입니다. 9-2 출력 예에는 NameNode, SecondaryNameNode, ResourceManager, DataNode, NodeManager가 나옵니다.',
 refs:[R('w9b',[10,11])]}));

Q(M({id:'cmd-cluster-09',cmdGroup:'cluster',week:8,topic:'u8-verify',difficulty:'적용',
 prompt:'`jps` 와 `hdfs dfsadmin -report` 의 차이로 옳은 것은?',
 ok:['jps는 명령을 실행한 컨테이너의 자바 데몬 목록을, dfsadmin -report는 NameNode가 보는 HDFS 전체 상태(Live datanodes 등)를 보여 준다','jps는 한 노드의 프로세스, dfsadmin -report는 클러스터 단위 보고서입니다.'],
 no:[['jps는 HDFS 파일 목록, dfsadmin -report는 YARN 작업 목록을 보여 준다','파일 목록은 hdfs dfs -ls, YARN 노드는 yarn node -list입니다.'],
     ['두 명령 모두 웹 브라우저에서만 실행된다','둘 다 컨테이너 터미널에서 실행하는 명령입니다.'],
     ['jps로 다른 컨테이너의 DataNode 수까지 모두 셀 수 있다','jps는 자기 컨테이너 프로세스만 봅니다.'],
     ['dfsadmin -report는 NameNode를 포맷하는 명령이다','포맷은 hdfs namenode -format입니다.']],
 explanation:'ch4 STEP 4: docker compose exec namenode jps / datanode jps / secondarynamenode jps 로 각 컨테이너 데몬을 보고, docker compose exec namenode hdfs dfsadmin -report 로 Live datanodes와 Configured Capacity를 확인합니다.',
 refs:[R('ch4',[11])]}));

Q(M({id:'cmd-cluster-10',cmdGroup:'cluster',week:8,topic:'u8-verify',difficulty:'적용',
 prompt:'하둡설치 검증 스크립트는 `hdfs dfsadmin -report` 결과에 어떤 문자열이 있어야 다음 단계로 넘어가는가?',
 ok:["'Live datanodes (3)'",'3노드 구성이므로 살아 있는 DataNode가 3개여야 합니다.'],
 no:[["'Live datanodes (1)'",'ch4 단일 DataNode 구성의 기대값입니다.'],
     ["'Total Nodes: 3'",'yarn node -list 결과에서 찾는 문자열입니다.'],
     ["'Status: HEALTHY'",'hdfs fsck 출력에서 확인하는 문자열입니다(ch4).'],
     ["'PASS'",'스크립트 전체가 끝난 뒤 마지막에 출력하는 문자열입니다.']],
 explanation:'스크립트는 report="$(... hdfs dfsadmin -report ...)" 로 보고서를 받아 *\'Live datanodes (3)\'* 이 있는지, yarn node -list -states RUNNING 결과에 Total Nodes: 3 이 있는지를 함께 검사합니다. 실패하면 docker compose ... exec hdfs1 hdfs dfsadmin -report 로 원인을 보라고 합니다.',
 refs:[R('hinst',[16,30]),R('ch4',[11])]}));

Q(M({id:'cmd-cluster-11',cmdGroup:'cluster',week:8,topic:'u8-verify',difficulty:'적용',
 prompt:'하둡설치 자료에서 YARN NodeManager 3개가 RUNNING 상태로 등록됐는지 터미널로 확인한 명령은?',
 ok:['yarn node -list -states RUNNING','RUNNING 상태 노드만 나열하고 Total Nodes 개수를 보여 줍니다.'],
 no:[['hdfs dfsadmin -report','HDFS DataNode 상태 보고서입니다.'],
     ['jps','한 컨테이너의 데몬 목록만 보여 줍니다.'],
     ['docker compose -f .\\compose.windows.yaml ps','컨테이너 실행 여부이지 YARN 등록 여부가 아닙니다.'],
     ['hdfs dfs -stat \'%r\' "$input/input.txt"','파일 복제 계수 확인입니다.']],
 explanation:'yarn node -list 는 ResourceManager에 등록된 NodeManager 목록, -states RUNNING 은 실행 중인 것만 거르는 옵션입니다. 스크립트는 결과가 Total Nodes: 3 인지 검사합니다. 웹에서는 http://localhost:18087의 RUNNING NodeManager 3개로 같은 내용을 봅니다.',
 refs:[R('hinst',[16,30])]}));

Q(M({id:'cmd-cluster-12',cmdGroup:'cluster',week:8,topic:'u8-verify',difficulty:'적용',
 prompt:'하둡설치 자료 기준으로 Windows 브라우저에서 YARN 화면(RUNNING NodeManager와 작업)을 열 주소는?',
 ok:['http://localhost:18087','Compose가 127.0.0.1:18087:8088로 게시하므로 PC에서는 18087, 컨테이너 안에서는 8088입니다.'],
 no:[['http://localhost:8088','9-2 자료 기준 주소입니다. 하둡설치는 18087로 게시했습니다.'],
     ['http://localhost:9870','NameNode 화면입니다.'],
     ['http://localhost:19888','MapReduce JobHistory 화면입니다.'],
     ['http://localhost:9864','DataNode 화면입니다.']],
 explanation:'하둡설치 웹 주소표: 9870 NameNode(Live Nodes 3개), 9864·9865·9866 각 DataNode, 18087 YARN(컨테이너 내부 포트 8088), 19888 JobHistory(작업 종료 후 표시 지연 가능). 9-2는 8088:8088로 게시해 localhost:8088을 씁니다.',
 refs:[R('hinst',[8,30]),R('w9b',[5,11])]}));

Q(M({id:'cmd-cluster-13',cmdGroup:'cluster',week:8,topic:'u8-config',difficulty:'기초',
 prompt:'MapReduce 작업이 YARN 위에서 실행되도록 mapred-site.xml에 넣은 설정은?',
 ok:['mapreduce.framework.name = yarn','MapReduce 실행 프레임워크를 YARN으로 지정합니다(9-2·하둡설치 공통).'],
 no:[['yarn.nodemanager.aux-services = mapreduce_shuffle','yarn-site.xml의 셔플 보조 서비스 설정입니다.'],
     ['fs.defaultFS = hdfs://namenode:9000','core-site.xml의 기본 파일시스템 주소입니다.'],
     ['dfs.replication = 3','hdfs-site.xml의 복제 계수입니다.'],
     ['yarn.resourcemanager.webapp.address = 0.0.0.0:8088','yarn-site.xml의 YARN 웹 UI 주소입니다.']],
 explanation:'파일과 키를 짝지어 기억합니다: core-site.xml → fs.defaultFS, hdfs-site.xml → dfs.replication, mapred-site.xml → mapreduce.framework.name=yarn, yarn-site.xml → yarn.nodemanager.aux-services=mapreduce_shuffle.',
 refs:[R('w9b',[8,9,10]),R('hinst',[12])]}));

Q(M({id:'cmd-cluster-14',cmdGroup:'cluster',week:8,topic:'u8-config',difficulty:'심화',
 prompt:'core-site.xml의 fs.defaultFS 값을 자료별로 바르게 짝지은 것은?',
 ok:['9-2: hdfs://namenode:9000, 하둡설치: hdfs://hdfs1:8020','9-2는 namenode 컨테이너 9000번, 하둡설치는 hdfs1의 8020번(ch4 표의 NameNode RPC 기본 포트)입니다.'],
 no:[['9-2: hdfs://namenode:8020, 하둡설치: hdfs://hdfs1:9000','두 자료의 포트를 바꿔 적었습니다.'],
     ['9-2: http://localhost:9870, 하둡설치: http://localhost:18087','웹 UI 주소이지 파일시스템 주소가 아닙니다.'],
     ['두 자료 모두 file:///','file:///은 ch4가 말한 기본값으로, 그대로 두면 hdfs dfs가 HDFS를 가리키지 않습니다.'],
     ['두 자료 모두 hdfs://localhost:50070','50070은 Hadoop 2.x NameNode 웹 UI 포트입니다.']],
 explanation:'fs.defaultFS는 "hdfs dfs 명령이 기본으로 붙을 파일시스템 주소"입니다. 형식은 hdfs://<NameNode 호스트>:<RPC 포트>. 자료끼리 포트가 다르므로(9000 vs 8020) 문제에 나온 자료가 무엇인지 먼저 확인합니다. 12-1 Spark 설정도 spark.hadoop.fs.defaultFS hdfs://namenode:9000을 씁니다.',
 refs:[R('w9b',[8]),R('hinst',[10]),R('ch4',[3,7]),R('w12',[10])]}));

window.COMMAND_GROUPS.at(-1).ids.push(...Array.from({length:14},(_,i)=>`cmd-cluster-${String(i+1).padStart(2,'0')}`));

Q(M({id:'cmd-exam-cluster-01',cmdGroup:'cluster',examSet:EX,week:8,topic:'u8-roles',difficulty:'기초',
 prompt:'9-2 자료의 `docker exec -it -u hadoop namenode bash` 에서 각 부분의 의미로 옳은 것은?',
 ok:['실행 중인 namenode 컨테이너에 hadoop 사용자로 대화형 터미널(-it)의 bash 셸을 연다','exec=실행 중 컨테이너에서 명령 실행, -it=대화형 터미널, -u hadoop=사용자 지정, namenode=컨테이너 이름, bash=실행할 셸.'],
 no:[['namenode 이미지를 새로 빌드하고 hadoop 사용자를 만든다','빌드는 docker compose build, 사용자 생성은 Dockerfile의 useradd입니다.'],
     ['PC의 파일을 namenode 컨테이너의 /home/hadoop으로 복사한다','파일 복사는 docker cp입니다.'],
     ['namenode 컨테이너를 백그라운드로 시작한다','컨테이너 시작은 docker compose up -d입니다.'],
     ['-u hadoop은 HDFS에 hadoop 폴더를 업로드한다는 뜻이다','-u는 컨테이너 안에서 명령을 실행할 사용자 지정입니다.']],
 explanation:'9-2 "파일 이동 및 접근" 단계의 명령입니다. 12-1은 같은 형태로 docker exec -it python-client bash 를 써서 python-client 컨테이너에 들어갔습니다. 하둡설치는 docker compose -f .\\compose.windows.yaml exec -u hadoop hdfs1 ... 처럼 서비스 이름으로 들어갑니다.',
 refs:[R('w9b',[11]),R('w12',[12])]}));

Q(M({id:'cmd-exam-cluster-02',cmdGroup:'cluster',examSet:EX,week:8,topic:'u8-config',difficulty:'기초',
 prompt:'yarn-site.xml의 `yarn.nodemanager.aux-services` 에 9-2·하둡설치 자료가 공통으로 넣은 값은?',
 ok:['mapreduce_shuffle','NodeManager가 MapReduce 셔플(맵 출력 전달) 보조 서비스를 제공하도록 하는 값입니다.'],
 no:[['yarn','mapreduce.framework.name의 값입니다.'],
     ['3','dfs.replication의 값입니다.'],
     ['hdfs://namenode:9000','9-2 fs.defaultFS의 값입니다.'],
     ['0.0.0.0:8088','9-2 yarn.resourcemanager.webapp.address의 값입니다.']],
 explanation:'<name>yarn.nodemanager.aux-services</name><value>mapreduce_shuffle</value>. Map 결과를 Reducer로 넘기는 셔플 단계를 NodeManager가 지원하게 하는 설정이라, 없으면 MapReduce 작업이 셔플 단계에서 진행되지 못합니다.',
 refs:[R('w9b',[10]),R('hinst',[11])]}));

Q(M({id:'cmd-exam-cluster-03',cmdGroup:'cluster',examSet:EX,week:8,topic:'u8-verify',difficulty:'기초',
 prompt:'MapReduce 작업이 끝난 뒤 JobHistory(HistoryServer) 웹 화면을 보려면 9-2·하둡설치 자료 공통으로 어느 포트를 여는가?',
 ok:['19888','두 자료 모두 19888:19888로 게시하고 mapreduce.jobhistory.webapp.address도 19888입니다.'],
 no:[['9870','NameNode 웹 UI입니다.'],
     ['8088','YARN ResourceManager 웹 UI(컨테이너 내부)입니다.'],
     ['9864','DataNode 웹 UI입니다.'],
     ['9000','9-2 fs.defaultFS의 HDFS RPC 포트입니다.']],
 explanation:'HistoryServer는 9-2에서는 별도 historyserver 컨테이너, 하둡설치에서는 hdfs1에서 mapred --daemon start historyserver로 실행됩니다. 하둡설치 자료는 작업 종료 후 표시가 늦을 수 있다고 덧붙입니다.',
 refs:[R('w9b',[5,7]),R('hinst',[12,15,30])]}));

Q(M({id:'cmd-exam-cluster-04',cmdGroup:'cluster',examSet:EX,week:8,topic:'u8-roles',difficulty:'심화',
 prompt:'하둡설치 3노드 구성에서 hdfs2 컨테이너에 jps를 실행하면, 자료의 시스템 도식 기준으로 보여야 할 데몬 조합은?',
 ok:['DataNode, SecondaryNameNode, NodeManager','도식: hdfs2 · data + checkpoint = DataNode · SecondaryNameNode · NodeManager.'],
 no:[['NameNode, DataNode, ResourceManager, NodeManager, HistoryServer','hdfs1의 조합입니다.'],
     ['DataNode, NodeManager','hdfs3의 조합입니다.'],
     ['NameNode, SecondaryNameNode','NameNode는 hdfs1에서만 실행됩니다.'],
     ['ResourceManager, NodeManager','ResourceManager는 hdfs1에서 실행됩니다.']],
 explanation:'start-windows-node.sh: 모든 노드가 datanode와 nodemanager를 시작하고, hdfs1만 namenode·resourcemanager·historyserver를, hdfs2만 secondarynamenode를 추가로 시작합니다(if [[ "$role" == hdfs2 ]]; then ... --daemon start secondarynamenode).',
 refs:[R('hinst',[14,15,34])]}));

C.examSets.find(s=>s.id===EX).ids.push('cmd-exam-cluster-01','cmd-exam-cluster-02','cmd-exam-cluster-03','cmd-exam-cluster-04');
})();
