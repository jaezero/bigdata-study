(() => {
const C=window.COURSE, R=(id,pages)=>({id,pages});
window.COMMAND_GROUPS=window.COMMAND_GROUPS||[];
// opts: 첫 항목이 정답. at: 정답을 놓을 위치(0~4).
const Q=(o)=>{const {opts,at,...rest}=o;const list=opts.slice(1).map(([text,reason])=>({text,reason,correct:false}));list.splice(at,0,{text:opts[0][0],reason:opts[0][1],correct:true});C.questions.push({bank:'command',difficulty:'적용',...rest,options:list,answer:at});};
const examSet=C.examSets.find(s=>s.id==='command-22');

window.COMMAND_GROUPS.push({
 id:'linux', title:'리눅스·자원 진단 명령',
 intro:'빅데이터 도구는 결국 리눅스 운영체제 위에서 프로세스·메모리·디스크를 쓰며 돈다. 느리거나 실패할 때 어느 자원이 문제인지, 지금 누구 계정으로 어디에 쓸 수 있는지를 확인하는 기본 명령을 정리한다.',
 cards:[
  {cmd:'ps', what:'지금 실행 중인 프로세스(실행되는 프로그램)를 확인한다. 1주차에서 배운 "메모리에 올라와 실행 중인 동적인 프로그램"을 눈으로 보는 명령이다.', when:'작업이 느릴 때 어떤 프로세스가 CPU를 많이 쓰는지 살펴보는 진단의 시작점으로 쓴다.', example:'원문: 리눅스에서 ps, free, df로 프로세스·메모리·디스크 공간을 확인한다.', caution:'ps에서 CPU 사용률이 높게 보여도 계산 병목의 "단서"일 뿐이다. 한 번 본 수치만으로 원인을 확정하지 않는다.', refs:[R('professor',[10]),R('w1',[32])]},
  {cmd:'free', what:'메모리(RAM)를 얼마나 쓰고 있고 얼마나 남았는지 확인한다.', when:'계산 중 메모리가 부족해 중간 데이터를 디스크에 기록하는지 의심될 때 확인한다.', example:'원문: free에서 메모리 여유가 적으면 메모리 압박을 의심한다.', caution:'메모리 여유가 적다는 것은 "메모리 압박을 의심"할 근거이지 확정이 아니다. RAM 부족은 네트워크 증설로 해결되지 않는다.', refs:[R('professor',[10]),R('w1',[41])]},
  {cmd:'df', what:'디스크(파일시스템)의 전체·사용·여유 공간을 확인한다.', when:'결과 파일 저장이 실패하거나 작업이 중간에 멈출 때 디스크가 가득 찼는지 확인한다.', example:'원문: df에서 여유 공간이 거의 없으면 결과 파일 저장 실패를 의심한다.', caution:'ps·free·df는 진단의 시작점이지 원인 확정 도구가 아니다. 셋 중 무엇이 프로세스·메모리·디스크인지 짝을 헷갈리지 말 것(ps=프로세스, free=메모리, df=디스크).', refs:[R('professor',[10])]},
  {cmd:'whoami / pwd -P / test -w . && echo writable', what:'whoami는 현재 계정 이름, pwd -P는 실제 작업 폴더 경로를 보여 준다. test -w .는 현재 폴더(.)에 쓰기 권한이 있는지 검사하고, 성공했을 때만 && 뒤의 echo writable이 실행된다.', when:'hdfs dfs -get 등으로 파일을 내려받다 Permission denied가 나올 때, 또는 실습 시작 전에 hadoop 계정·쓰기 가능한 폴더인지 확인할 때.', example:'cd /home/hadoop/week05\nwhoami\npwd -P\ntest -w . && echo writable', caution:'whoami가 hadoop이고 writable이 표시되어야 한다. 아무것도 안 나오면 쓰기 권한이 없다는 뜻이다. 오류 시 자료는 whoami, pwd, ls -ld ., test -w . 순서로 계정과 폴더 권한을 확인하라고 한다.', refs:[R('ch5',[5,6])]},
  {cmd:'chmod +x mapper.py reducer.py', what:'파일에 실행 권한(+x)을 준다. Streaming의 mapper·reducer 스크립트를 실행 가능한 프로그램으로 만든다.', when:'Hadoop Streaming 제출이나 로컬 파이프 검증 전에 mapper.py·reducer.py를 실행할 수 있게 할 때. 하둡설치 자료에서는 SSH 키 폴더·파일 권한을 chmod 700 / 600 / 644로 맞춘다.', example:'chmod +x mapper.py reducer.py\ncat data/corpus.txt | python3 mapper.py | sort -k1,1 | python3 reducer.py | head -n 10', caution:'chmod는 권한(읽기·쓰기·실행)을 바꾸는 명령이고, 파일 주인을 바꾸는 것은 chown이다(ch5에서 docker compose cp 뒤 chown -R hadoop:hadoop 사용). 하둡설치 자료의 SSH 키는 디렉터리 700, 개인키·authorized_keys 600, 공개키(.pub) 644로 서로 다르게 지정된다.', refs:[R('ch6',[8]),R('hinst',[14]),R('ch5',[5])]},
  {cmd:'time -p bash run_wordcount.sh 입력경로 출력경로', what:'뒤에 오는 명령 전체의 실행 시간을 재서 real·user·sys 세 값을 초 단위로 출력한다(-p는 이 형식으로 출력).', when:'입력 크기(10,000행·100,000행·1,000,000행)별 WordCount 실행 시간을 비교할 때. 12-1주차에서는 time ./run_kmeans.sh로 Hadoop K-Means 시간을 잰다.', example:'time -p bash run_wordcount.sh /user/hadoop/week05/input/wc-input-10000.txt /user/hadoop/week05/output-10000-01', caution:'비교 지표는 real(시작부터 종료까지 실제 흐른 시간)이다. user는 사용자 모드 CPU 시간, sys는 파일·프로세스 등 운영체제 작업을 위해 커널 모드에서 쓴 CPU 시간이라 경과 시간이 아니다. real과 합산하지 않고, 실패한 실행의 값은 기록하지 않는다.', refs:[R('ch5',[8]),R('w12',[21])]}
 ],
 ids:[]
});

Q({id:'cmd-linux-01',cmdGroup:'linux',week:1,topic:'process',difficulty:'기초',
 prompt:'교수 요약 자료에서 리눅스로 "프로세스 → 메모리 → 디스크 공간"을 확인할 때 쓰는 명령을 순서대로 바르게 짝지은 것은?',
 at:2, opts:[
  ['ps → free → df','ps는 프로세스, free는 메모리, df는 디스크 공간을 확인한다. 자료 문장 그대로의 짝이다.'],
  ['df → free → ps','순서가 뒤집혔다. df는 디스크, ps는 프로세스를 본다.'],
  ['free → ps → df','free는 프로세스가 아니라 메모리 여유를 본다.'],
  ['ps → df → free','df와 free의 역할이 바뀌었다. df가 디스크, free가 메모리다.'],
  ['top → free → du','자료에 나온 세 명령은 ps, free, df다. 자료에 없는 명령으로 바꾸면 안 된다.']],
 explanation:'자료(1~3장 요약 10쪽)는 "리눅스에서 ps, free, df로 프로세스·메모리·디스크 공간을 확인한다"고 적는다. ps는 실행 중인 프로세스, free는 메모리의 사용·여유량, df는 디스크(파일시스템)의 여유 공간을 보여 준다. 이 세 명령은 병목이 CPU·RAM·디스크 중 어디인지 찾는 진단의 출발점이다.',
 refs:[R('professor',[10])]});
Q({id:'cmd-linux-02',cmdGroup:'linux',week:1,topic:'memory',
 prompt:'분석 작업 중 free를 실행했더니 메모리 여유가 거의 없었다. 자료에 맞는 해석은?',
 at:0, opts:[
  ['메모리 압박을 의심할 단서이며, 원인 확정 전 다른 지표와 함께 확인한다','자료는 free에서 여유가 적으면 "메모리 압박을 의심"하라고 하며, 이 명령은 진단의 시작점이지 원인 확정 도구가 아니라고 한다.'],
  ['디스크가 가득 차 결과 파일 저장이 실패했다고 확정한다','디스크 여유는 df로 본다. free는 메모리를 보여 준다.'],
  ['네트워크 대역폭을 늘리면 해결된다','자료는 RAM 부족을 네트워크 증설로 해결할 수 없다고 분명히 적는다.'],
  ['CPU 계산 병목이 확정되었다','CPU 사용률은 ps로 보는 단서다. free 결과로 CPU 병목을 확정할 수 없다.'],
  ['한 번의 수치로 곧바로 노드를 8배로 늘려야 한다','한 번의 수치로 결론을 내리지 말라는 것이 자료의 요지이고, 노드를 늘린다고 그만큼 빨라지지도 않는다.']],
 explanation:'free는 메모리(RAM)의 사용·여유량을 보여 주는 명령이다. 여유가 적으면 계산 중 중간 데이터를 디스크에 기록하는 등 메모리 압박을 "의심"할 수 있다. 자료는 ps·free·df 모두 진단의 시작점일 뿐 원인 확정 도구가 아니며, RAM 부족은 네트워크 증설로 해결되지 않는다고 강조한다.',
 refs:[R('professor',[10])]});
Q({id:'cmd-linux-03',cmdGroup:'linux',week:1,topic:'disk',difficulty:'기초',
 prompt:'작업은 끝까지 돌았는데 결과 파일 저장이 실패했다. 자료 기준으로 먼저 확인할 명령과 그 이유는?',
 at:4, opts:[
  ['df — 디스크 여유 공간이 거의 없으면 결과 파일 저장 실패를 의심할 수 있다','자료: "df에서 여유 공간이 거의 없으면 결과 파일 저장 실패를 의심한다."'],
  ['ps — 프로세스 CPU 사용률로 저장 공간을 알 수 있다','ps는 프로세스 상태를 보며 디스크 공간은 보여 주지 않는다.'],
  ['free — 메모리 여유가 디스크 여유와 같다','메모리와 디스크는 다른 자원이다. free는 RAM만 본다.'],
  ['chmod +x — 실행 권한을 주면 저장 공간이 늘어난다','chmod는 권한을 바꿀 뿐 공간과 무관하다.'],
  ['time -p — real 값이 크면 디스크가 가득 찬 것이다','time -p는 실행 시간을 잴 뿐 디스크 상태를 알려 주지 않는다.']],
 explanation:'df는 디스크(파일시스템)의 전체·사용·여유 공간을 보여 준다. 결과를 쓰는 단계에서 실패했다면 디스크가 가득 찼을 가능성을 df로 먼저 확인한다. 다만 자료는 이것도 "의심"의 근거일 뿐이며 권한 문제(Permission denied) 같은 다른 원인도 있을 수 있다고 본다.',
 refs:[R('professor',[10])]});
Q({id:'cmd-linux-04',cmdGroup:'linux',week:1,topic:'process',difficulty:'심화',
 prompt:'ps를 한 번 실행했더니 한 프로세스의 CPU 사용률이 매우 높았다. 자료가 권하는 판단은?',
 at:1, opts:[
  ['계산 병목의 단서일 수 있으나 한 번의 수치만으로 결론 내리지 않는다','자료 원문 그대로다. 높은 CPU 사용률은 단서이지 결론이 아니다.'],
  ['곧바로 분산 시스템으로 옮겨야 한다고 결론 내린다','자료의 판단 순서는 정확성 → 크기·시간 측정 → 병목 확인 → 비용 비교 → 단일 노드로 안 될 때 분산 검토다.'],
  ['메모리 부족이 확정되었다','메모리 압박은 free로 의심하는 것이다.'],
  ['디스크 공간 부족으로 저장이 실패한 것이다','디스크 공간은 df로 확인한다.'],
  ['해당 프로세스는 이미 완료 상태다','CPU를 쓰고 있다면 실행 상태다. 완료 상태의 프로세스는 PCB를 반납하고 끝난다.']],
 explanation:'ps는 실행 중인 프로세스를 보여 준다. 1주차에서 배운 대로 프로세스는 실행 중인 프로그램이고, CPU를 얻어 일하는 동안은 실행 상태다. 자료(요약 10쪽)는 높은 CPU 사용률이 계산 병목의 단서일 수 있지만, 한 번의 수치만으로 결론 내리지 말고 여러 번·다른 지표와 함께 보라고 한다.',
 refs:[R('professor',[10]),R('w1',[38])]});
Q({id:'cmd-linux-05',cmdGroup:'linux',week:6,topic:'u6-run',
 prompt:'hdfs1 컨테이너에서 test -w . && echo writable 을 실행했는데 아무것도 출력되지 않았다. 의미는?',
 at:3, opts:[
  ['현재 폴더에 쓰기 권한이 없어 && 뒤의 echo가 실행되지 않았다','test -w .가 실패하면 &&로 이어진 echo writable은 실행되지 않는다. 즉 쓰기 불가 상태다.'],
  ['쓰기 권한이 있다는 정상 결과다','정상이라면 writable이 출력되어야 한다.'],
  ['현재 계정이 hadoop이라는 뜻이다','계정은 whoami로 확인한다. test -w는 권한만 검사한다.'],
  ['HDFS에 폴더가 생성되었다는 뜻이다','test -w는 로컬 폴더 권한 검사일 뿐 HDFS에 아무것도 만들지 않는다.'],
  ['echo 명령이 설치되어 있지 않다는 뜻이다','echo는 기본 명령이다. 출력이 없는 이유는 앞 조건이 실패했기 때문이다.']],
 explanation:'test -w .는 "현재 폴더(.)에 쓸 수 있는가"를 검사하고, &&는 앞 명령이 성공했을 때만 뒤 명령을 실행한다. 자료는 whoami가 hadoop이고 writable이 표시되어야 한다고 한다. 출력이 없으면 root 소유 폴더 등에서 작업 중일 수 있으니 PowerShell에서 exec -u 0 ... chown -R hadoop:hadoop으로 실습 폴더 소유자를 고친 뒤 다시 확인한다.',
 refs:[R('ch5',[5])]});
Q({id:'cmd-linux-06',cmdGroup:'linux',week:7,topic:'u7-streaming',difficulty:'기초',
 prompt:'ch6 Streaming 실습에서 클러스터 제출 전에 chmod +x mapper.py reducer.py 를 실행하는 이유는?',
 at:2, opts:[
  ['mapper.py와 reducer.py에 실행 권한을 주어 실행 가능한 스크립트로 만든다','+x는 실행(execute) 권한을 추가한다는 뜻이다.'],
  ['두 파일의 소유자를 hadoop 계정으로 바꾼다','소유자 변경은 chown이다.'],
  ['두 파일을 HDFS에 업로드한다','업로드는 hdfs dfs -put이다.'],
  ['두 파일의 내용을 키 순으로 정렬한다','정렬은 sort -k1,1이 맡는다.'],
  ['두 파일을 하나로 합친다','파일을 합치는 기능이 아니다.']],
 explanation:'chmod는 파일 권한을 바꾸는 명령이고, +x는 실행 권한을 더한다는 뜻이다. 자료는 이어서 cat data/corpus.txt | python3 mapper.py | sort -k1,1 | python3 reducer.py | head -n 10 으로 로컬 파이프 검증을 한 뒤 HDFS에 입력을 올린다. 소유자를 바꾸는 chown과 헷갈리지 말 것.',
 refs:[R('ch6',[8])]});
Q({id:'cmd-linux-07',cmdGroup:'linux',week:6,topic:'u6-scale',difficulty:'심화',
 prompt:'time -p bash run_wordcount.sh … 결과로 real, user, sys가 출력됐다. 입력 크기별 실행 시간 비교표에 기록할 값은?',
 at:4, opts:[
  ['정상 완료된 실행의 real 값','자료: real은 시작부터 종료까지 실제로 흐른 시간이며 이 실습의 비교 지표다.'],
  ['user + sys + real을 모두 더한 값','user·sys는 경과 시간이 아니므로 real과 단순 합산하지 않는다.'],
  ['user 값','user는 사용자 모드 CPU 사용 시간으로 경과 시간이 아니다.'],
  ['sys 값','sys는 커널 모드 CPU 사용 시간이다. 성능표의 경과 시간 대신 적지 않는다.'],
  ['오류로 끝난 실행의 real 값도 함께 평균 낸 값','오류로 종료된 명령도 세 값을 출력하지만, 실패한 값은 기록하지 않는다.']],
 explanation:'time -p는 뒤 명령 전체의 실행 시간을 초 단위 real·user·sys로 출력한다. real은 실제 경과 시간, user는 프로그램이 사용자 모드에서 쓴 CPU 시간, sys는 운영체제 작업을 위해 커널 모드에서 쓴 CPU 시간이다. 병렬 작업에서는 CPU 시간이 경과 시간보다 클 수도 있다. run_wordcount.sh는 제출부터 결과 출력까지 하므로 real은 순수 YARN 처리 시간이 아니라 전체 명령의 경과 시간이다.',
 refs:[R('ch5',[8])]});
Q({id:'cmd-linux-08',cmdGroup:'linux',week:1,topic:'kernel',difficulty:'심화',
 prompt:'time -p 출력의 sys 값을 1주차 운영체제 개념과 연결해 가장 바르게 설명한 것은?',
 at:0, opts:[
  ['파일·프로세스 같은 운영체제 작업을 위해 커널 모드에서 CPU를 쓴 시간으로, 프로그램이 시스템 호출로 커널에 일을 부탁한 부분이다','ch5는 sys를 커널 모드 CPU 시간으로, 1주차는 시스템 호출을 응용프로그램이 운영체제에 작업을 부탁하는 통로로 설명한다.'],
  ['명령 시작부터 종료까지 실제로 흐른 시간이다','그것은 real이다.'],
  ['사용자 프로그램이 직접 하드웨어에 접근한 시간이다','시스템 호출은 응용프로그램이 하드웨어에 직접 접근하지 못하게 막는 장치다.'],
  ['메모리가 부족해 디스크로 쫓겨난 프로세스의 수다','시간 값이지 개수가 아니며, 가상메모리 개념과도 다르다.'],
  ['Mapper 태스크가 사용자 모드에서 계산한 시간이다','사용자 모드 CPU 시간은 user다.']],
 explanation:'1주차 자료에서 시스템 호출은 사용자나 응용프로그램이 하드웨어에 직접 접근하지 못하게 막고, 운영체제에 작업을 부탁할 때 쓰는 함수 집합이다. ch5의 time -p 설명에서 sys는 파일·프로세스 등 운영체제 작업을 위해 커널 모드에서 CPU를 사용한 시간이다. 즉 sys는 커널이 대신 일해 준 몫이고, user는 프로그램 자신의 계산 몫, real은 실제 흐른 시간이다.',
 refs:[R('w1',[20]),R('ch5',[8])]});
window.COMMAND_GROUPS.at(-1).ids.push('cmd-linux-01','cmd-linux-02','cmd-linux-03','cmd-linux-04','cmd-linux-05','cmd-linux-06','cmd-linux-07','cmd-linux-08');

Q({id:'cmd-exam-linux-01',cmdGroup:'linux',examSet:'command-22',week:6,topic:'u6-run',
 prompt:'hdfs dfs -get으로 결과를 내려받다가 Permission denied가 났다. ch5 자료가 안내하는 확인 명령 묶음은?',
 at:3, opts:[
  ['whoami, pwd, ls -ld ., test -w .','자료 원문: Permission denied가 나오면 whoami, pwd, ls -ld ., test -w .로 계정과 현재 폴더의 쓰기 권한을 확인한다.'],
  ['ps, free, df','이 셋은 프로세스·메모리·디스크 자원 진단용이다. 권한 문제를 직접 보여 주지 않는다.'],
  ['chmod +x mapper.py reducer.py','스크립트 실행 권한 부여이지 현재 계정·폴더 쓰기 권한 확인이 아니다.'],
  ['time -p bash run_wordcount.sh','실행 시간 측정 명령이다.'],
  ['hdfs dfs -mkdir -p /user/hadoop/week05/input','HDFS 폴더를 만드는 명령으로, 로컬 폴더 쓰기 권한 문제와 무관하다.']],
 explanation:'hdfs dfs -get은 HDFS 파일을 컨테이너의 로컬 폴더에 저장하므로, 현재 계정이 그 폴더에 쓸 수 있어야 한다. whoami(누구인가) → pwd(어디인가) → ls -ld .(폴더 소유자·권한) → test -w .(쓰기 가능 여부) 순으로 확인한다. hadoop 계정으로 /home/hadoop/week05에서 실행해야 하며, /opt/hadoop/lab/jobs 같은 root 소유 폴더에서는 파일 생성이 거부될 수 있다.',
 refs:[R('ch5',[6])]});
examSet.ids.push('cmd-exam-linux-01');

window.COMMAND_GROUPS.push({
 id:'pandas', title:'넷플릭스 분석 코드',
 intro:'4주차 넷플릭스 실습은 불러오기 → 결측치 처리 → 변환 → 탐색 → 시각화 → 추천 → 회귀 순서로 진행된다. 각 코드 한 줄이 무엇을 바꾸고 무엇을 출력하는지 알아야 결과 해석 문제를 풀 수 있다.',
 cards:[
  {cmd:'df = pd.read_csv(file_name) / df.head() / df.shape / df.info()', what:'CSV 파일을 데이터프레임으로 읽고, head()로 위 5개 행, shape로 (행, 열) 크기, info()로 열별 자료형과 결측이 아닌 값의 개수를 본다.', when:'분석을 시작할 때 데이터 구조와 규모, 결측치 존재 여부를 처음 파악할 때.', example:'df = pd.read_csv(file_name)\ndf.head()\nprint(f"이 데이터는 총 {df.shape[0]}개의 콘텐츠 정보와 {df.shape[1]}개의 특성...")\ndf.info()', caution:'shape는 괄호 없는 속성이고 head()·info()는 함수다. shape[0]은 행 수, shape[1]은 열 수다.', refs:[R('w4',[9,10])]},
  {cmd:'print(df.isnull().sum())', what:'각 칸이 결측(NaN)인지 True/False로 바꾼 뒤 열마다 더해 열별 결측치 개수를 출력한다.', when:'결측치 처리 전후로 어느 열에 빈 값이 얼마나 있는지 비교할 때.', example:'print("### 1. 처리 전 결측치 현황 ###")\nprint(df.isnull().sum())', caution:'결과는 행별이 아니라 열(컬럼)별 개수다. 처리 후 다시 실행해 0이 되었는지 확인한다.', refs:[R('w4',[11])]},
  {cmd:"df['director'] = df['director'].fillna('Unknown')", what:"결측치를 'Unknown'이라는 글자로 채운다. director·cast·country 세 열에 적용한다.", when:'결측이 많아 행을 지우면 데이터 손실이 큰 열을 살릴 때.', example:"df['director'] = df['director'].fillna('Unknown')\ndf['cast'] = df['cast'].fillna('Unknown')\ndf['country'] = df['country'].fillna('Unknown')", caution:"채운 'Unknown'은 실제 감독 이름이 아니다. 감독별 작품 수 분석에서는 'Unknown'을 제외하고 센다. 결과를 다시 df['director']에 대입해야 반영된다(자료는 FutureWarning 방지를 위해 이 방식으로 수정).", refs:[R('w4',[11,17])]},
  {cmd:"df.dropna(subset=['date_added', 'rating'], inplace=True)", what:'date_added나 rating 중 하나라도 결측인 행을 삭제한다. inplace=True라서 df 자체가 바뀐다.', when:'결측치가 매우 적은 열은 채우기보다 해당 행을 지우는 편이 간단할 때.', example:"# 결측치가 매우 적은 행 제거\ndf.dropna(subset=['date_added', 'rating'], inplace=True)\nprint(f\"\\n처리 후 데이터 크기: {df.shape}\")", caution:'subset을 빼면 어느 열이든 결측이 있는 행이 모두 지워진다. fillna(채움)와 dropna(행 삭제)를 헷갈리지 말 것.', refs:[R('w4',[11])]},
  {cmd:"df['date_added'] = df['date_added'].str.strip()\ndf['date_added'] = pd.to_datetime(df['date_added'])", what:'문자열 앞뒤 공백을 제거한 뒤 날짜 자료형으로 변환한다.', when:'date_added처럼 문자열로 저장된 날짜로 연도별·월별 분석을 하려 할 때.', example:"# [수정] ValueError를 방지하기 위해 날짜 변환 전, 앞뒤 공백 제거\ndf['date_added'] = df['date_added'].str.strip()\ndf['date_added'] = pd.to_datetime(df['date_added'])", caution:'순서가 중요하다. 공백을 먼저 지우지 않으면 to_datetime에서 ValueError가 날 수 있다는 것이 자료의 수정 이유다.', refs:[R('w4',[13])]},
  {cmd:"df['added_year'] = df['date_added'].dt.year\ndf['added_month'] = df['date_added'].dt.month", what:'날짜 열에서 연도와 월(숫자)을 뽑아 새 열(파생변수)을 만든다.', when:'연도별·월별 콘텐츠 추가량 분석, 히트맵·선 그래프를 그릴 때.', example:"df['added_year'] = df['date_added'].dt.year\ndf['added_month'] = df['date_added'].dt.month", caution:'.dt는 to_datetime으로 날짜형이 된 뒤에만 쓸 수 있다. 원본 열을 바꾸지 않고 새 열을 추가한다.', refs:[R('w4',[13])]},
  {cmd:"df['duration'].apply(lambda x: int(x.split()[0]))\ndf['duration'].apply(lambda x: x.split()[1].replace('s',''))", what:"'90 min'이나 '2 Seasons' 같은 문자열을 공백으로 나눠 앞은 숫자(duration_value), 뒤는 단위(duration_unit)로 분리한다.", when:'영화 상영 시간과 TV 쇼 시즌 수를 숫자로 분석할 때.', example:"df['duration_value'] = df['duration'].apply(lambda x: int(x.split()[0]))\n# 'Seasons' -> 'Season'으로 단위를 통일하여 정돈\ndf['duration_unit'] = df['duration'].apply(lambda x: x.split()[1].replace('s',''))", caution:"split()[0]은 첫 조각, split()[1]은 둘째 조각이다. 주석은 'Seasons'를 'Season'으로 통일한다고 적지만, replace('s','')는 모든 소문자 s를 지우므로 코드 그대로 실행하면 'Seasons'는 'Seaon'이 된다. 'min'은 그대로 'min'이다.", refs:[R('w4',[13])]},
  {cmd:"genres = df['listed_in'].str.split(', ').explode()\nprint(genres.value_counts().head(10))", what:"쉼표+공백으로 묶인 장르 문자열을 리스트로 나누고(str.split(', ')), explode()로 리스트 원소마다 한 행씩 펼친 뒤, value_counts()로 장르별 개수를 세어 상위 10개를 출력한다.", when:'한 칸에 여러 값이 들어 있는 listed_in(장르), cast(배우) 등을 개별 값 기준으로 셀 때.', example:"genres = df['listed_in'].str.split(', ').explode()\nprint(\"\\n### 3. 장르별 콘텐츠 수 (Top 10) ###\")\nprint(genres.value_counts().head(10))", caution:"explode 없이 value_counts를 하면 'Dramas, International Movies' 같은 조합 문자열 자체를 센다. 구분자는 쉼표 뒤 공백까지 포함한 ', '이다.", refs:[R('w4',[17,19,39,40])]},
  {cmd:"df['added_year'].value_counts().sort_index()", what:'값별 개수를 센 뒤, 개수 순이 아니라 인덱스(연도·월) 순서로 다시 정렬한다.', when:'월별·연도별처럼 시간 순서대로 봐야 하는 집계, 선 그래프 입력을 만들 때.', example:"line_data = df['added_year'].value_counts().sort_index()\nsns.lineplot(x=line_data.index, y=line_data.values, marker='o')", caution:"value_counts()는 기본적으로 개수가 많은 순으로 정렬된다. 시간 순서가 필요하면 sort_index()를 붙인다. 제작 연도 실습은 sort_index(ascending=False).head(15)로 최신 연도부터 본다.", refs:[R('w4',[18,21,34])]},
  {cmd:"print(df.describe()) / print(df.describe(include='object'))", what:"describe()는 숫자형 열의 개수·평균·표준편차·최솟값·사분위수·최댓값을, include='object'는 문자형 열의 개수·고유값 수·최빈값·최빈값 빈도를 요약한다.", when:'EDA 첫 단계에서 전체 윤곽(기초 통계량)을 볼 때.', example:"print(\"### 1. 숫자형 데이터 기술 통계 ###\")\nprint(df.describe())\nprint(\"\\n### 2. 문자형 데이터 기술 통계 ###\")\nprint(df.describe(include='object'))", caution:'옵션 없이 describe()만 쓰면 문자형 열은 요약에 나오지 않는다.', refs:[R('w4',[17,20])]},
  {cmd:"tfidf_matrix = tfidf.fit_transform(df['soup'])\ncosine_sim = cosine_similarity(tfidf_matrix, tfidf_matrix)\nuser_item_matrix.corr(method='pearson', min_periods=2)", what:"콘텐츠 기반 추천: 장르·감독·배우·줄거리를 합친 soup를 TF-IDF 벡터로 바꾸고 작품끼리 코사인 유사도를 계산한다. 협업 필터링: 사용자-아이템 평점 행렬에서 영화(열)끼리 피어슨 상관계수를 계산한다.", when:'특정 작품과 비슷한 작품을 추천할 때(내용 기반은 코사인, 평점 기반은 상관계수).', example:"sim_scores = sorted(sim_scores, key=lambda x: x[1], reverse=True)\nsim_scores = sim_scores[1:11]", caution:'sim_scores[1:11]은 0번(자기 자신, 유사도 가장 높음)을 빼고 다음 10개를 고른다. 상관계수는 -1~1 범위이며 1에 가까울수록 사용자들이 두 영화에 비슷한 평점을 줬다는 뜻이다.', refs:[R('w4',[59,60,61,65])]},
  {cmd:'X_train_tfidf = tfidf.fit_transform(X_train)\nX_test_tfidf = tfidf.transform(X_test)\nmae = mean_absolute_error(y_test, predictions)', what:'학습 데이터로 TF-IDF 어휘·가중치를 배우면서 변환(fit_transform)하고, 테스트 데이터는 배운 기준으로 변환만(transform) 한다. Ridge 회귀로 release_year(제작 연도)를 예측하고 MAE(평균 절대 오차)로 평가한다.', when:'텍스트 피처로 회귀 모델을 학습·평가할 때.', example:"X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)\nmodel = Ridge(alpha=1.0)\nmodel.fit(X_train_tfidf, y_train)\npredictions = model.predict(X_test_tfidf)", caution:'테스트 데이터에 fit_transform을 쓰면 테스트 정보로 기준을 다시 배우게 되어 공정한 평가가 아니다. MAE는 작을수록 좋고 단위는 예측 대상과 같은 "년"이다. 개선 모델 MAE가 자료 안에서 다르다: 코드 출력 문장은 약 4.19년, 7-2 분석표는 4.83년(이전 모델 6.22년).', refs:[R('w4',[69,70,71])]}
 ],
 ids:[]
});

Q({id:'cmd-pandas-01',cmdGroup:'pandas',week:4,topic:'workflow',difficulty:'기초',
 prompt:'넷플릭스 데이터를 불러온 뒤 print(df.shape)의 출력이 (행 수, 열 수) 형태로 나왔다. df.shape[0]이 뜻하는 것은?',
 at:1, opts:[
  ['콘텐츠(행)의 개수','shape는 (행, 열)이므로 [0]은 행 수, 즉 콘텐츠 수다. 자료도 df.shape[0]을 "콘텐츠 정보 개수"로 출력한다.'],
  ['열(특성)의 개수','열 수는 shape[1]이다.'],
  ['결측치의 총 개수','결측치는 isnull().sum()으로 센다.'],
  ['첫 번째 행의 내용','첫 행 내용은 head()나 iloc으로 본다.'],
  ['파일의 용량(바이트)','shape는 표의 모양이지 파일 크기가 아니다.']],
 explanation:'df.shape는 괄호 없이 쓰는 속성으로 (행 수, 열 수) 튜플을 돌려준다. 자료는 print(f"이 데이터는 총 {df.shape[0]}개의 콘텐츠 정보와 {df.shape[1]}개의 특성...")처럼 [0]을 콘텐츠 수, [1]을 특성(열) 수로 출력한다.',
 refs:[R('w4',[9])]});
Q({id:'cmd-pandas-02',cmdGroup:'pandas',week:4,topic:'clean',difficulty:'기초',
 prompt:"넷플릭스 실습의 print(df.isnull().sum()) 출력 한 줄이 'director  2389' 형태였다. 이 숫자의 의미는?",
 at:3, opts:[
  ['director 열에서 값이 비어 있는(결측) 행의 개수','isnull()로 결측 여부를 True/False로 만든 뒤 sum()이 열별 True 개수를 더한다.'],
  ['director 열의 고유한 감독 수','고유값 수는 nunique()나 describe(include=\'object\')의 unique로 본다.'],
  ['director 열의 전체 행 수','전체 행 수는 shape[0]이다.'],
  ["director 열에서 'Unknown'인 행의 개수","fillna('Unknown') 전의 출력이며, 결측은 'Unknown' 글자가 아니라 NaN이다."],
  ['가장 많이 등장한 감독의 작품 수','최빈값 빈도는 value_counts()나 describe의 freq로 본다.']],
 explanation:'isnull()은 각 칸이 결측(NaN)이면 True로 바꾸고, sum()은 열마다 True를 1로 세어 더한다. 그래서 출력은 "열 이름 + 그 열의 결측치 개수"다. 자료는 처리 전과 처리 후에 이 코드를 두 번 실행해 결측치가 사라졌는지 비교한다. (숫자 2389는 출력 형태를 설명하기 위한 예시다.)',
 refs:[R('w4',[11])]});
Q({id:'cmd-pandas-03',cmdGroup:'pandas',week:4,topic:'clean',
 prompt:"넷플릭스 전처리에서 director·cast·country는 fillna('Unknown')로 채우고, date_added·rating은 dropna로 행을 지운다. 자료가 밝힌 이유에 가장 맞는 것은?",
 at:0, opts:[
  ['date_added·rating은 결측치가 매우 적어 해당 행을 지워도 손실이 작기 때문','자료 주석: "결측치가 매우 적은 행 제거". 결측이 많은 열은 채워서 행을 살린다.'],
  ["date_added·rating은 'Unknown'이라는 글자를 넣을 수 없는 숫자 열이기 때문",'rating은 등급 문자열이다. 자료가 든 이유는 결측치의 양이다.'],
  ['director 결측은 오류이고 date_added 결측은 정상이기 때문','자료에 그런 구분은 없다.'],
  ['dropna는 열 전체를 삭제하는 함수이기 때문','dropna(subset=[...])는 해당 열에 결측이 있는 "행"을 지운다.'],
  ["fillna('Unknown')는 결측 행을 자동으로 삭제하기 때문",'fillna는 채우기만 하고 행을 지우지 않는다.']],
 explanation:"fillna('Unknown')는 빈 칸을 'Unknown' 글자로 채워 행을 살리고, dropna(subset=['date_added', 'rating'], inplace=True)는 그 두 열 중 하나라도 비어 있는 행을 지운다. 결측이 많은 열(director 등)을 행 삭제로 처리하면 데이터가 크게 줄기 때문에 채우고, 결측이 아주 적은 열은 행을 지우는 것이 간단하다.",
 refs:[R('w4',[11])]});
Q({id:'cmd-pandas-04',cmdGroup:'pandas',week:4,topic:'clean',
 prompt:"df.dropna(subset=['date_added', 'rating'], inplace=True) 에서 subset과 inplace=True의 뜻을 바르게 설명한 것은?",
 at:4, opts:[
  ['subset: 두 열만 보고 결측이 있는 행을 지운다 / inplace=True: 새 객체를 돌려주지 않고 df 자체를 바꾼다','subset은 검사할 열 범위, inplace=True는 원본 직접 수정이다.'],
  ['subset: 두 열을 삭제한다 / inplace=True: 삭제한 행을 복사본에 저장한다','열 삭제가 아니라 행 삭제이며, inplace=True는 원본을 바꾼다.'],
  ['subset: 두 열의 결측치를 0으로 채운다 / inplace=True: 결과를 파일로 저장한다','채우기는 fillna, 저장은 to_csv 계열이다.'],
  ['subset: 두 열 중 결측이 없는 행을 지운다 / inplace=True: 결과를 화면에 출력한다','결측이 "있는" 행을 지우며, 출력 기능이 아니다.'],
  ['subset: 모든 열을 검사한다 / inplace=True: 실행을 취소할 수 있게 한다','subset을 주면 그 열만 검사한다. 취소 기능은 없다.']],
 explanation:'dropna는 결측치가 있는 행을 삭제한다. subset=[...]을 주면 그 목록의 열만 보고 판단하므로 다른 열의 결측 때문에 행이 지워지지 않는다. inplace=True는 결과를 새로 돌려주지 않고 df 자체를 고친다. 그래서 자료에서는 df = 로 다시 대입하지 않는다. 바로 다음 줄 print(f"\\n처리 후 데이터 크기: {df.shape}")로 줄어든 크기를 확인한다.',
 refs:[R('w4',[11])]});
Q({id:'cmd-pandas-05',cmdGroup:'pandas',week:4,topic:'clean',
 prompt:'넷플릭스 날짜 변환 코드를 자료 순서대로 바르게 나열한 것은?',
 at:2, opts:[
  ["str.strip() → pd.to_datetime() → .dt.year / .dt.month","공백 제거 → 날짜형 변환 → 연·월 파생변수 순서다."],
  ["pd.to_datetime() → str.strip() → .dt.year / .dt.month",'공백이 남은 채로 변환하면 ValueError가 날 수 있어 자료는 strip을 먼저 하도록 수정했다.'],
  [".dt.year / .dt.month → str.strip() → pd.to_datetime()",'.dt는 날짜형이 된 뒤에만 쓸 수 있다.'],
  ["str.strip() → .dt.month → pd.to_datetime()",'.dt.month가 날짜 변환보다 앞설 수 없다.'],
  ["pd.to_datetime() → .dt.year → str.strip()",'날짜형으로 바꾼 뒤에는 str.strip을 할 이유가 없고, 순서도 자료와 다르다.']],
 explanation:"자료 13쪽의 수정된 코드: df['date_added'] = df['date_added'].str.strip() (앞뒤 공백 제거, ValueError 방지) → df['date_added'] = pd.to_datetime(df['date_added']) (날짜형 변환) → df['added_year'] = df['date_added'].dt.year, df['added_month'] = df['date_added'].dt.month (연·월 파생변수). .dt 접근자는 날짜형 열에서만 동작한다.",
 refs:[R('w4',[13])]});
Q({id:'cmd-pandas-06',cmdGroup:'pandas',week:4,topic:'clean',difficulty:'기초',
 prompt:"df['added_month'] = df['date_added'].dt.month 를 실행하면 added_month 열에는 무엇이 들어가는가?",
 at:1, opts:[
  ['넷플릭스에 추가된 날짜의 월(1~12 숫자)','.dt.month는 날짜형 열에서 월 숫자를 뽑는다.'],
  ["'September' 같은 월 이름 문자열",'.dt.month는 이름이 아니라 숫자를 돌려준다.'],
  ['제작 연도(release_year)','제작 연도는 원래 있는 release_year 열이다.'],
  ['추가된 연도','연도는 .dt.year로 만드는 added_year다.'],
  ['해당 월에 추가된 콘텐츠 개수','개수는 value_counts()로 따로 세야 한다.']],
 explanation:'to_datetime으로 날짜형이 된 date_added에 .dt 접근자를 붙이면 날짜의 구성 요소를 꺼낼 수 있다. .dt.year는 연도, .dt.month는 월(1~12 정수)이다. 이렇게 만든 열을 파생변수라 부르며, 이후 월별 추가량 분석과 연도×월 히트맵에 쓰인다.',
 refs:[R('w4',[13])]});
Q({id:'cmd-pandas-07',cmdGroup:'pandas',week:4,topic:'clean',
 prompt:"duration 값이 '90 min'인 행에 int(x.split()[0])와 x.split()[1].replace('s','')를 적용한 결과(duration_value, duration_unit)는?",
 at:3, opts:[
  ["90, 'min'","split()은 공백으로 ['90', 'min']을 만들고, [0]을 int로 바꾸면 90, [1]은 s가 없어 'min' 그대로다."],
  ["'90', 'min'","int()로 감쌌으므로 문자열 '90'이 아니라 정수 90이다."],
  ["90, 'mi'","'min'에는 소문자 s가 없어 replace('s','')로 바뀌는 글자가 없다."],
  ["'min', 90",'[0]과 [1]의 순서가 바뀌었다. 앞 조각이 숫자다.'],
  ["90 min, 없음",'split()으로 두 조각으로 나뉘므로 값과 단위가 각각 저장된다.']],
 explanation:"x.split()은 공백 기준으로 문자열을 나눠 리스트를 만든다. '90 min' → ['90', 'min']. split()[0]은 첫 조각 '90'이고 int()로 숫자 90이 된다. split()[1]은 둘째 조각 'min'이고, replace('s','')는 소문자 s를 지우는데 'min'에는 s가 없으므로 그대로다. 참고로 'Seasons'에 같은 코드를 적용하면 모든 소문자 s가 지워져 'Seaon'이 된다(주석의 'Season' 통일 의도와 실제 결과가 다르다).",
 refs:[R('w4',[13])]});
Q({id:'cmd-pandas-08',cmdGroup:'pandas',week:4,topic:'eda',
 prompt:"listed_in 값이 'Dramas, International Movies'인 한 행에 str.split(', ').explode()를 적용하면 어떻게 되는가?",
 at:0, opts:[
  ["'Dramas'와 'International Movies' 두 행으로 펼쳐진다",'split이 두 원소 리스트를 만들고, explode가 원소마다 한 행으로 펼친다.'],
  ["'Dramas, International Movies' 한 행 그대로 남는다",'explode는 리스트를 펼치는 함수라 한 행이 두 행이 된다.'],
  ["'Dramas'만 남고 나머지는 버려진다","첫 장르만 남기는 것은 split(',')[0] 방식(국가 처리 등)이다."],
  ['장르별 개수가 바로 출력된다','개수는 이어서 value_counts()를 해야 나온다.'],
  ["'Dramas,International Movies'처럼 공백만 제거된다",'공백 제거는 replace나 strip의 일이다.']],
 explanation:"listed_in에는 여러 장르가 쉼표로 묶여 있다. str.split(', ')는 쉼표+공백을 기준으로 나눠 ['Dramas', 'International Movies'] 리스트를 만들고, explode()는 리스트 원소마다 행을 하나씩 만든다. 그 뒤 genres.value_counts().head(10)으로 장르별 작품 수 상위 10개를 센다. 자료는 장르–등급 히트맵에서도 같은 방식(explode('genre'))을 쓴다.",
 refs:[R('w4',[17,39,40])]});
Q({id:'cmd-pandas-09',cmdGroup:'pandas',week:4,topic:'eda',
 prompt:"월별 콘텐츠 추가량을 1월부터 12월 순서로 보려 할 때 df['added_month'].value_counts() 뒤에 붙여야 하는 것은?",
 at:4, opts:[
  ['.sort_index()','value_counts 결과의 인덱스(월)를 기준으로 정렬해 1~12월 순서가 된다. 자료 힌트도 sort_index()를 권한다.'],
  ['.head(10)','상위 10개만 자를 뿐 월 순서로 정렬하지 않는다.'],
  ['.explode()','리스트를 펼치는 함수로, 월 정렬과 무관하다.'],
  ['.dropna()','결측 제거 함수다.'],
  ['.dt.month','이미 월 숫자이며, value_counts 결과에 .dt를 쓸 수 없다.']],
 explanation:'value_counts()는 기본적으로 개수가 많은 순서로 정렬된다. 월·연도처럼 시간 순서가 필요한 집계는 .sort_index()로 인덱스(월 번호) 순서로 다시 정렬한다. 자료 실습 힌트: "added_month 컬럼에 .value_counts()를 적용한 후, 월 순서대로 보기 좋게 .sort_index()로 정렬해 보세요."',
 refs:[R('w4',[21])]});
Q({id:'cmd-pandas-10',cmdGroup:'pandas',week:4,topic:'eda',difficulty:'기초',
 prompt:"넷플릭스 EDA에서 print(df.describe())와 print(df.describe(include='object'))의 차이는?",
 at:2, opts:[
  ["앞은 숫자형 열의 통계(평균·표준편차·사분위수 등), 뒤는 문자형 열의 요약(개수·고유값 수·최빈값 등)","자료 출력 제목도 '숫자형 데이터 기술 통계'와 '문자형 데이터 기술 통계'다."],
  ['앞은 문자형, 뒤는 숫자형 열을 요약한다','반대다.'],
  ['둘 다 같은 결과이고 include는 출력 형식만 바꾼다','include=\'object\'는 요약 대상 열 자체를 바꾼다.'],
  ['앞은 결측치 개수, 뒤는 중복 행 개수를 센다','결측치는 isnull().sum()으로 센다.'],
  ["include='object'는 결측치를 'Unknown'으로 채운다",'채우기는 fillna다.']],
 explanation:"describe()는 기본적으로 숫자형 열(예: release_year)만 골라 count·mean·std·min·사분위수·max를 보여 준다. include='object'를 주면 문자형 열을 대상으로 count·unique(고유값 수)·top(최빈값)·freq(최빈값 빈도)를 보여 준다. EDA 첫 단계인 '4-1. 기초 통계량 확인'에서 두 줄을 함께 쓴다.",
 refs:[R('w4',[17])]});
Q({id:'cmd-pandas-11',cmdGroup:'pandas',week:4,topic:'charts',
 prompt:"line_data = df['added_year'].value_counts().sort_index() 다음에 sns.lineplot(x=line_data.index, y=line_data.values, marker='o')를 그렸다. x축과 y축은 각각 무엇인가?",
 at:2, opts:[
  ['x: 넷플릭스 추가 연도(오름차순), y: 그 연도에 추가된 콘텐츠 수','value_counts 결과의 index는 연도, values는 개수이며 sort_index로 연도 순서가 된다.'],
  ['x: 콘텐츠 수, y: 추가 연도','index와 values의 역할이 바뀌었다.'],
  ['x: 제작 연도, y: 상영 시간','added_year는 추가 연도이고, 상영 시간은 duration_value다.'],
  ['x: 개수가 많은 연도부터, y: 콘텐츠 수','sort_index를 했으므로 개수 순이 아니라 연도 순이다.'],
  ['x: 월, y: 연도','월×연도 표는 히트맵 실습이다.']],
 explanation:"value_counts()는 '값 → 개수' 시리즈를 만든다. 여기서 index는 added_year(연도), values는 개수다. sort_index()로 연도 순서로 정렬해야 선 그래프가 시간 흐름대로 이어진다. 자료는 이어서 plt.title('연도별 넷플릭스 콘텐츠 추가량 추이'), plt.grid(True), plt.savefig(save_path, dpi=300), plt.close()로 그림을 저장한다.",
 refs:[R('w4',[34])]});
Q({id:'cmd-pandas-12',cmdGroup:'pandas',week:4,topic:'recommend',difficulty:'심화',
 prompt:'콘텐츠 기반 추천 함수에서 sim_scores를 유사도 내림차순으로 정렬한 뒤 sim_scores[1:11]로 자르는 이유는?',
 at:3, opts:[
  ['0번째는 기준 작품 자기 자신(유사도 최고)이므로 빼고 다음 10개를 추천한다','자기 자신과의 코사인 유사도가 가장 높아 맨 앞에 오므로 1번부터 10개를 고른다.'],
  ['파이썬 인덱스가 1부터 시작하기 때문이다','파이썬 인덱스는 0부터 시작한다.'],
  ['유사도가 가장 낮은 작품을 제외하기 위해서다','내림차순이므로 0번은 가장 "높은" 유사도다.'],
  ['11개를 추천하기 위해서다','[1:11]은 1~10번, 즉 10개다.'],
  ['결측치가 있는 첫 행을 제거하기 위해서다','결측 처리는 앞에서 fillna(\'\')로 끝냈다.']],
 explanation:"tfidf.fit_transform(df['soup'])로 각 작품의 장르·감독·배우·줄거리를 TF-IDF 벡터로 만들고, cosine_similarity(tfidf_matrix, tfidf_matrix)로 모든 작품 쌍의 유사도를 구한다. 기준 작품의 행 cosine_sim[idx]를 enumerate해 (번호, 점수) 쌍을 만든 뒤 sorted(..., key=lambda x: x[1], reverse=True)로 내림차순 정렬하면 0번은 자기 자신이다. 그래서 [1:11]로 다음 10개를 추천한다.",
 refs:[R('w4',[60,61])]});
Q({id:'cmd-pandas-13',cmdGroup:'pandas',week:4,topic:'recommend',
 prompt:"협업 필터링 예제의 item_similarity = user_item_matrix.corr(method='pearson', min_periods=2) 가 계산하는 것은?",
 at:1, opts:[
  ['영화(열)끼리 사용자 평점 패턴이 얼마나 비슷한지 나타내는 피어슨 상관계수 행렬','pivot_table로 행=사용자, 열=영화를 만들었으므로 corr()는 열(영화) 쌍의 상관계수를 낸다.'],
  ['사용자끼리의 코사인 유사도 행렬','corr는 열 간 상관을 계산하고, 여기서 열은 영화이며 방법도 피어슨이다.'],
  ['영화 줄거리의 TF-IDF 벡터','TF-IDF는 콘텐츠 기반 추천의 방법이다.'],
  ['각 영화의 평균 평점','평균은 mean()이다.'],
  ['평점이 2점 이상인 영화 목록','min_periods=2는 평점 기준이 아니라 계산에 필요한 최소 관측 수다.']],
 explanation:"user_item_matrix는 ratings_df.pivot_table(index='user', columns='title', values='rating')으로 만든 표(행=사용자, 열=영화, 값=평점)다. corr(method='pearson')은 열끼리, 즉 영화끼리 피어슨 상관계수를 구한다. 값은 -1~1이며 1에 가까울수록 두 영화를 모두 본 사용자들이 비슷한 평점을 줬다는 뜻이다. min_periods=2는 함께 평가된 값이 최소 2개 있어야 상관계수를 계산한다는 조건이다.",
 refs:[R('w4',[65])]});
Q({id:'cmd-pandas-14',cmdGroup:'pandas',week:4,topic:'regression',difficulty:'심화',
 prompt:'제작 연도 예측 모델에서 X_train에는 tfidf.fit_transform을, X_test에는 tfidf.transform만 쓰는 이유는?',
 at:4, opts:[
  ['학습 데이터로 배운 어휘·가중치 기준을 테스트에 그대로 적용해야 공정한 평가가 되기 때문','fit은 학습 데이터에서만 하고, 테스트는 같은 기준으로 변환만 해야 열(단어)이 일치하고 테스트 정보가 섞이지 않는다.'],
  ['transform이 fit_transform보다 정확도가 높기 때문','정확도 차이가 이유가 아니라 기준을 학습 데이터에서만 배우기 위함이다.'],
  ['테스트 데이터에는 결측치가 없기 때문','결측과는 관계가 없다.'],
  ['테스트 데이터는 숫자이고 학습 데이터는 문자이기 때문','둘 다 soup 문자열이다.'],
  ['transform은 벡터화를 건너뛰고 원문을 그대로 넘기기 때문','transform도 TF-IDF 벡터로 변환한다. 다만 새로 학습하지 않는다.']],
 explanation:"fit_transform(X_train)은 학습 데이터에서 어휘 목록과 IDF 가중치를 배우고(fit) 동시에 벡터로 바꾼다(transform). transform(X_test)는 이미 배운 기준으로 변환만 한다. 테스트에서 다시 fit하면 단어 목록이 달라져 모델 입력 열이 맞지 않고, 테스트 정보가 기준에 섞여 평가가 부풀려진다. 그 뒤 Ridge(alpha=1.0)로 fit → predict → mean_absolute_error로 평가한다.",
 refs:[R('w4',[70])]});
window.COMMAND_GROUPS.at(-1).ids.push('cmd-pandas-01','cmd-pandas-02','cmd-pandas-03','cmd-pandas-04','cmd-pandas-05','cmd-pandas-06','cmd-pandas-07','cmd-pandas-08','cmd-pandas-09','cmd-pandas-10','cmd-pandas-11','cmd-pandas-12','cmd-pandas-13','cmd-pandas-14');

Q({id:'cmd-exam-pandas-01',cmdGroup:'pandas',examSet:'command-22',week:4,topic:'workflow',difficulty:'기초',
 prompt:'넷플릭스 데이터를 read_csv로 불러온 직후 df.info()를 실행하는 주된 목적은?',
 at:2, opts:[
  ['열별 자료형과 결측이 아닌 값의 개수를 보고 결측치 존재 여부를 파악한다','자료: "df.info(): 데이터의 기술적 요약 정보를 확인하여 결측치 존재..." 파악.'],
  ['데이터의 맨 위 5개 행을 출력한다','그것은 df.head()다.'],
  ['숫자형 열의 평균·표준편차를 계산한다','그것은 df.describe()다.'],
  ["결측치를 'Unknown'으로 채운다","그것은 fillna('Unknown')다."],
  ['장르별 작품 수를 센다','그것은 str.split(\', \').explode().value_counts()다.']],
 explanation:"자료 4-1~4-3은 df.head()(상단 5개 행으로 구조 파악) → df.shape(행·열 규모) → df.info()(열별 자료형·non-null 개수로 결측치 존재 확인) 순서로 데이터를 처음 살핀다. info()에서 행 수보다 non-null 개수가 적은 열(director, cast, country 등)이 결측치가 있는 열이며, 이것이 다음 단계 결측치 처리의 근거가 된다.",
 refs:[R('w4',[9,10])]});
Q({id:'cmd-exam-pandas-02',cmdGroup:'pandas',examSet:'command-22',week:4,topic:'regression',
 prompt:'mae = mean_absolute_error(y_test, predictions) 로 구한 개선 모델의 MAE가 4.83년이고 이전 모델이 6.22년이었다(7-2 분석표 기준). 바른 해석은?',
 at:4, opts:[
  ['개선 모델의 예측 제작 연도가 실제와 평균적으로 약 4.83년 차이 나며, 이전보다 오차가 줄었다','MAE는 |실제 - 예측|의 평균이고 작을수록 좋다. 6.22 → 4.83년으로 약 1.4년 감소했다.'],
  ['개선 모델의 정확도가 4.83%다','MAE는 백분율 정확도가 아니라 예측 대상과 같은 단위(년)의 오차다.'],
  ['MAE가 클수록 좋으므로 이전 모델이 더 낫다','오차 지표이므로 작을수록 좋다.'],
  ['모든 예측이 정확히 4.83년씩 틀렸다','평균값일 뿐 개별 오차는 1년, 3년 등 다양하다(자료 예측 샘플).'],
  ['테스트 데이터 중 4.83%를 맞혔다','맞힌 비율이 아니다.']],
 explanation:"mean_absolute_error(y_test, predictions)는 실제 release_year와 예측값 차이의 절댓값을 평균한 것이다. 단위가 '년'이며 작을수록 좋다. 7-2 분석표는 줄거리만 쓴 초기 모델 6.22년 → 장르·감독·배우·국가를 더한 개선 모델 4.83년(약 1.4년, 약 22% 감소)이라고 정리한다. 주의: 같은 자료의 코드 print 문장은 개선 모델 오차를 '약 4.19년'이라고 적어 분석표와 다르므로, 이 문항은 7-2 분석표 기준이다.",
 refs:[R('w4',[70,71])]});
Q({id:'cmd-exam-pandas-03',cmdGroup:'pandas',examSet:'command-22',week:4,topic:'eda',
 prompt:"genres = df['listed_in'].str.split(', ').explode() 다음 줄 print(genres.value_counts().head(10))의 출력은?",
 at:1, opts:[
  ['개별 장르 이름과 그 장르에 속한 작품 수를 많은 순서로 10개','explode로 장르 하나당 한 행이 된 뒤 value_counts가 개수를 많은 순으로 세고 head(10)이 상위 10개를 고른다.'],
  ["'Dramas, International Movies' 같은 장르 조합 상위 10개",'explode 전이라면 조합을 세지만, 이미 펼쳤으므로 개별 장르를 센다.'],
  ['장르 이름을 알파벳 순서로 10개','정렬 기준은 개수다. 이름 순은 sort_index()를 써야 한다.'],
  ['데이터프레임의 첫 10개 행','head(10)은 value_counts 결과에 붙었으므로 개수 상위 10개다.'],
  ['장르 열의 결측치 개수 10개','결측치는 isnull().sum()으로 센다.']],
 explanation:"str.split(', ')는 쉼표+공백으로 장르를 나눠 리스트로 만들고, explode()는 리스트 원소마다 한 행으로 펼친다. value_counts()는 값별 개수를 많은 순서로 정렬하고, head(10)은 그중 상위 10개만 보여 준다. 결과는 '장르 이름 → 작품 수' 형태의 상위 10개 목록이다(자료 출력 제목: '장르별 콘텐츠 수 (Top 10)').",
 refs:[R('w4',[17])]});
examSet.ids.push('cmd-exam-pandas-01','cmd-exam-pandas-02','cmd-exam-pandas-03');
})();
